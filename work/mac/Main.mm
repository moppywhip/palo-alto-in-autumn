#include "Hud.hh"
#include <dispatch/dispatch.h>
#include <atomic>
#import <QuartzCore/QuartzCore.h>
#include <string>
using A=Action;
using P=Page;

static NSString* appName=@"Palo Alto in Autumn";
@interface Viewfinder:NSView {
 @public Game* g;
 NSImage* loadingMap;
 double opened;
 @private NSPoint cursor,downPos;
 NSTrackingArea *area;
 bool dragging,panning,focusing;
 double lastLens;
}
- (void)updateCapture;
- (void)press:(Action)key value:(int)tag;
@end
@implementation Viewfinder
- (BOOL)acceptsFirstResponder{return YES;}
- (BOOL)isFlipped{return YES;}
- (BOOL)isOpaque{return NO;}
- (instancetype)initWithFrame:(NSRect)frame{
 if((self=[super initWithFrame:frame])){
  cursor=NSMakePoint(-900,-900);self.wantsLayer=YES;
  self.layer.opaque=NO;
 }
 return self;
}
- (void)updateTrackingAreas{
 [super updateTrackingAreas];
 if(area)[self removeTrackingArea:area];
 area=[[NSTrackingArea alloc] initWithRect:NSZeroRect options:NSTrackingActiveInKeyWindow|NSTrackingInVisibleRect|NSTrackingMouseMoved|NSTrackingMouseEnteredAndExited owner:self userInfo:nil];
 [self addTrackingArea:area];
}
- (void)drawRect:(NSRect)r{
 [NSColor.clearColor setFill];NSRectFillUsingOperation(self.bounds,NSCompositingOperationCopy);
 if(!g){
  auto b=self.bounds;
  ui::fill(b,0,ui::ink(0x1b332a));
  ui::image(loadingMap,b,true);
  ui::gradient(b,ui::ink(0x142c25,.885),ui::ink(0x12231e,.963));
  const double x=NSMidX(b),y=NSMidY(b),t=seconds()-opened;
  ui::save();
  auto drift=[NSAffineTransform transform];
  [drift translateXBy:x+4*sin(t*1.62) yBy:y-65+3*sin(2.14*t)];
  [drift rotateByDegrees:8*sin(1.88*t)];
  [drift concat];
  ui::leaf(0,0,51,ui::ink(0xffbd61));
  ui::restore();
  ui::label(appName,ui::box(0,y-19,b.size.width,62),ui::title(44),ui::ink(0xfff9eb),0,-.85);
  ui::label(@"Loading University Avenue",ui::box(0,y+52,b.size.width,30),ui::sans(14),ui::ink(0xf2e5c8));
  for(int j=-1;j<=1;j++)ui::circle(x+11*j,y+102,2.04,ui::ink(0xffbd61,.58+.39*sin(t*4.75-j*1.554)));
  return;
 }
 ui::Hud(*g,self.bounds,cursor).draw();
}
- (void)updateCapture{
 if(!g)return;
 if(g->resetInput||!g->active){dragging=panning=focusing=false;g->resetInput=false;}
 bool want=g->lockRequested&&g->active&&!g->menu()&&!g->test;
 if(g->locked==want)return;
 if(want){
  if(CGAssociateMouseAndMouseCursorPosition(false)!=kCGErrorSuccess){
   g->lockRequested=false;g->notice(@"Hold and drag to look around");return;
  }
  [NSCursor hide];cursor=NSMakePoint(-100,-100);
 }else{
  CGAssociateMouseAndMouseCursorPosition(true);
  [NSCursor unhide];[NSCursor.arrowCursor set];
 }
 g->locked=want;dragging=panning=false;g->refresh=true;
}
- (void)press:(A)key value:(int)tag{
 if(!g)return;
 g->action(key,tag);[self updateCapture];self.needsDisplay=YES;
}
- (void)cancelOperation:(id)sender{[self press:A::back value:0];}
- (void)flagsChanged:(NSEvent*)event{
 if(g)g->shift=bool(event.modifierFlags&NSEventModifierFlagShift);
}
- (void)keyDown:(NSEvent*)event{
 if(!g)return;
 auto mod=event.modifierFlags;
 if(mod&(NSEventModifierFlagCommand|NSEventModifierFlagControl|NSEventModifierFlagOption)){[super keyDown:event];return;}
 int code=event.keyCode;
 if(code>127)return;
 g->shift=bool(mod&NSEventModifierFlagShift);
 if(event.isARepeat)return;
 if(g->menu()){
  if(g->page==P::places&&(code==123||code==124||code==48)){
   int delta=code==123||(code==48&&g->shift)?-1:1;
   [self press:A::placeGroup value:g->placeGroup+delta];return;
  }
  if(g->page==P::map){
   if(code==48){[self press:A::directory value:0];return;}
   if(code==36||code==76){[self press:A::route value:0];return;}
   if(code==49){[self press:A::jump value:0];return;}
   if(code==125||code==126||code==123||code==124){
    int delta=code==126||code==123?-1:1;
    if(g->directory&&(code==123||code==124))delta*=g->pageSize;
    [self press:A::select value:g->offset(delta)];return;
   }
   if(g->directory&&code!=53&&code!=27&&code!=24){
    NSString* key=event.characters;
    NSString* q=g->search;
    if(code==51&&q.length)g->filter([q substringToIndex:[q rangeOfComposedCharacterSequenceAtIndex:q.length-1].location]);
    else if(q.length<48&&[key rangeOfCharacterFromSet:NSCharacterSet.alphanumericCharacterSet].location!=NSNotFound)
     g->filter([q stringByAppendingString:key]);
    self.needsDisplay=YES;return;
   }
   const int stops=int(g->city.places.count);
   if(g->shift)for(int i=0;i<(int)std::size(campusKeys)&&i+campusIndex<stops;i++){
    if(code==campusKeys[i].code){[self press:A::select value:i+campusIndex];return;}
   }
   for(int i=0;i<(int)std::size(shortcuts)&&i+10<stops;i++){
    if(code==shortcuts[i].code){[self press:A::select value:i+10];return;}
   }
   if(code==5){[self press:A::route value:0];return;}
   NSString* key=event.charactersIgnoringModifiers;
   int digit=[key isEqualToString:@"0"]?10:(int)key.integerValue;
   if(digit>0&&digit<=stops){[self press:A::select value:digit-1];return;}
  }
  if(!(code==53||code==46||code==38||code==31||code==44||code==27||code==24||code==3||code==32))return;
 }
 if(g->playing()){
  if(g->piano.key(code,true,g->shift)){self.needsDisplay=YES;return;}
  if(code==123||code==124){[self press:A::octave value:code==123?-1:1];return;}
  if(code==48){[self press:A::perspective value:0];return;}
  // Keep Q, Esc, the map, photo mode, settings and bike dismount
  // available. A missed black key must never become a movement.
  if(code!=12&&code!=53&&code!=8&&code!=46&&code!=44&&code!=11)return;
 }
 if(!g->menu()&&g->camera){
  if(code==29||code==82){[self press:A::autoFocus value:0];return;}
  if((code>=18&&code<=20)||(code>=83&&code<=85)){
   [self press:A::aperture value:code>=83?code-83:code-18];return;
  }
 }
 if(!g->menu()&&g->city.atTable()){
  if(code==36||code==76){[self press:A::foodMenu value:0];return;}
  if(g->foodMenu){
   if(code==18||code==83){[self press:A::orderMeal value:1];return;}
   if(code==19||code==84){[self press:A::orderMeal value:2];return;}
  }
 }
 if(!g->menu())g->keyboard.set(code);
 A a=A::none;
 switch(code){
  case 53:a=A::back;break;
  case 46:a=A::map;break;
  case 38:a=A::book;break;
  case 31:case 44:a=A::options;break;
  case 5:a=A::guide;break;
  case 7:a=A::cancel;break;
  case 11:a=A::bike;break;
  case 8:a=A::camera;break;
  case 14:a=A::perspective;break;
  case 12:a=A::seat;break;
  case 9:if(g->shift)a=A::streetView;break;
  case 49:a=A::shutter;break;
  case 3:a=A::fullscreen;break;
  case 17:a=A::light;break;
  case 4:a=A::hide;break;
  case 32:a=A::mute;break;
  case 27:a=A::zoomOut;break;
  case 24:a=A::zoomIn;break;
  case 37:a=A::lock;break;
  case 35:[self press:A::performance value:!g->diagnostics];return;
 }
 if(a!=A::none)[self press:a value:0];
}
- (void)keyUp:(NSEvent*)event{
 if(g&&event.keyCode<128){
  if(g->playing()&&g->piano.key(event.keyCode,false))self.needsDisplay=YES;
  g->keyboard.reset(event.keyCode);
 }
}
- (void)mouseExited:(NSEvent*)event{
 // A drag keeps its last window coordinate even beyond the tracking area.
 // Replacing it with the hover sentinel adds a spurious jump on reentry.
 if(dragging||panning)return;
 cursor=NSMakePoint(-100,-100);self.needsDisplay=YES;
}
- (int)pianoAt:(NSPoint)point{
 if(!g->playing())return -1;
 for(auto i=g->controls.rbegin();i!=g->controls.rend();++i)
  if(NSPointInRect(point,i->rect))return i->key==A::pressKey?i->tag:-1;
 NSSize s=self.bounds.size;
 return g->city.third?-1:Piano::pick(g->city.lens(),point.x,point.y,s.width,s.height);
}
- (void)mouseMoved:(NSEvent*)event{
 if(!g)return;
 if(g->locked){g->lookX+=event.deltaX*.00279;g->lookY-=event.deltaY*.00279;return;}
 if(dragging||panning)return;
 cursor=[self convertPoint:event.locationInWindow fromView:nil];
 bool over=g->playing()&&[self pianoAt:cursor]>=0;
 for(auto& b:g->controls)if(NSPointInRect(cursor,b.rect)){over=true;break;}
 [over?NSCursor.pointingHandCursor:(g->page==P::map&&NSPointInRect(cursor,g->mapFrame))?NSCursor.openHandCursor:NSCursor.arrowCursor set];
 if(over||g->menu()||cursor.y<135||cursor.y>self.bounds.size.height-130||g->camera)self.needsDisplay=YES;
 else if(g->refresh==false)self.needsDisplay=YES;
}
- (void)mouseDown:(NSEvent*)event{
 if(!g)return;
 if(g->locked){if(g->camera)[self press:A::shutter value:0];return;}
 cursor=[self convertPoint:event.locationInWindow fromView:nil];downPos=cursor;
 int note=[self pianoAt:cursor];
 if(note>=0){
  g->piano.dragging=true;g->piano.point(note,g->shift);self.needsDisplay=YES;return;
 }
 for(auto i=g->controls.rbegin();i!=g->controls.rend();++i)if(NSPointInRect(cursor,i->rect)){
  [self press:i->key value:i->tag];return;
 }
 if(g->page==P::map&&NSPointInRect(cursor,g->mapFrame)){
  panning=true;[NSCursor.closedHandCursor set];return;
 }
 if(g->menu())return;
 if(!g->playing()&&event.clickCount>=2){[self press:A::lock value:0];return;}
 focusing=g->camera;
 dragging=true;[NSCursor.closedHandCursor set];
}
- (void)mouseDragged:(NSEvent*)event{
 if(!g)return;
 if(g->locked){[self mouseMoved:event];return;}
 NSPoint next=[self convertPoint:event.locationInWindow fromView:nil];
 if(g->piano.dragging){
  cursor=next;g->piano.point([self pianoAt:next],g->shift);self.needsDisplay=YES;return;
 }
 double dx=next.x-cursor.x,dy=next.y-cursor.y;
 if(hypot(next.x-downPos.x,next.y-downPos.y)>3.5)focusing=false;
 cursor=next;
 if(panning&&g->page==P::map){
  double s=g->scale();
  g->centerX=std::clamp(g->centerX-float(dx/s),g->west(),g->east());
  g->centerZ=std::clamp(g->centerZ-float(dy/s),-863.f,g->south());self.needsDisplay=YES;
 }else if(dragging&&!g->menu()){
  g->lookX+=dx*.00455;g->lookY-=dy*.00455;
 }
}
- (void)mouseUp:(NSEvent*)event{
 if(g&&g->piano.dragging){
  g->piano.point(-1,false);g->piano.dragging=false;self.needsDisplay=YES;return;
 }
 if(g&&dragging&&focusing){
  NSPoint next=[self convertPoint:event.locationInWindow fromView:nil];
  NSSize size=self.bounds.size;
  if(size.width>0&&size.height>0&&hypot(next.x-downPos.x,next.y-downPos.y)<=3.5){
   g->focusAt(next.x/size.width,next.y/size.height);
   self.needsDisplay=YES;
  }
 }
 dragging=panning=focusing=false;
 [NSCursor.arrowCursor set];
}
- (void)rightMouseDown:(NSEvent*)event{if(g&&g->camera&&!g->menu())[self press:A::shutter value:0];else [self mouseDown:event];}
- (void)rightMouseDragged:(NSEvent*)event{[self mouseDragged:event];}
- (void)rightMouseUp:(NSEvent*)event{[self mouseUp:event];}
- (void)scrollWheel:(NSEvent*)event{
 if(!g)return;
 double s=event.scrollingDeltaY*(event.hasPreciseScrollingDeltas?1:8);
 if(g->page==P::map){
  NSPoint at=[self convertPoint:event.locationInWindow fromView:nil];
  if(NSPointInRect(at,g->mapFrame))g->zoom(exp(s*.0075),at.x-NSMidX(g->mapFrame),at.y-NSMidY(g->mapFrame));
  else if(g->directory&&at.x>NSMaxX(g->mapFrame)){
   g->wheelTravel-=s;
   if(fabs(g->wheelTravel)>=22){
    int steps=int(g->wheelTravel/22);g->wheelTravel-=22*steps;
    [self press:A::select value:g->offset(steps)];
   }
  }
 }else if(g->camera&&fabs(s)>.61&&seconds()-lastLens>.212){
  lastLens=seconds();[self press:s>0?A::zoomIn:A::zoomOut value:0];
 }else if(!g->menu()&&!g->camera){
  g->lookX+=event.scrollingDeltaX*.0033;g->lookY-=s*.0033;
 }
}
- (void)magnifyWithEvent:(NSEvent*)event{
 if(!g)return;
 if(g->page==P::map){
  auto at=[self convertPoint:event.locationInWindow fromView:nil];
  g->zoom(1+event.magnification,at.x-NSMidX(g->mapFrame),at.y-NSMidY(g->mapFrame));
 }else if(!g->menu()&&seconds()-lastLens>.213){
  [self press:event.magnification>0?A::zoomIn:A::zoomOut value:0];lastLens=seconds();
 }
}
@end

@interface Autumn:NSObject<NSApplicationDelegate,NSWindowDelegate,MTKViewDelegate,CAMetalDisplayLinkDelegate>{
 NSWindow* window;
 MTKView* view;
 CAMetalDisplayLink* display;
 int displayRate;
 Viewfinder* overlay;
 GPU dev;Texture screenTexture;
 shared_ptr<Game> game;
 NSTimer* loading;
 std::atomic<int> queued;
 std::atomic<double> gpuSample;
 bool testing,started,closing;
 std::atomic<int> fpsFrames;
 int savedFrames,frameNumber;
 double fpsStamp,lastTime,lastHud;
 NSString *testRoot,*support;
}
- (void)frameWithDrawable:(id<CAMetalDrawable>)drawable;
@end
@implementation Autumn
- (BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication*)sender{return YES;}
- (void)menuAction:(NSMenuItem*)sender{[overlay press:Action(sender.tag) value:0];}
- (void)createMenu{
 NSMenu *bar=[NSMenu new],*app=[NSMenu new],*play=[NSMenu new],*wnd=[NSMenu new];
 NSMenuItem* root=[bar addItemWithTitle:appName action:nil keyEquivalent:@""];
 root.submenu=app;
 [app addItemWithTitle:@"About Palo Alto in Autumn" action:@selector(orderFrontStandardAboutPanel:) keyEquivalent:@""];
 NSString* playtest=[NSBundle.mainBundle objectForInfoDictionaryKey:@"AutumnPlaytest"];
 if(playtest.length)[app addItemWithTitle:[@"Playtest " stringByAppendingString:playtest] action:nil keyEquivalent:@""];
 [app addItem:NSMenuItem.separatorItem];
 auto item=[app addItemWithTitle:@"Field Guide…" action:@selector(menuAction:) keyEquivalent:@","];
 item.target=self;item.tag=int(A::options);
 [app addItem:NSMenuItem.separatorItem];
 [app addItemWithTitle:@"Hide Palo Alto in Autumn" action:@selector(hide:) keyEquivalent:@"h"];
 [app addItemWithTitle:@"Quit Palo Alto in Autumn" action:@selector(terminate:) keyEquivalent:@"q"];
 auto acts=@[@[@"Street Map",@(int(A::map)),@"m"],@[@"Walk to Paly or Resume",@(int(A::guide)),@"g"],
             @[@"Take Photo",@(int(A::shutter)),@"p"],@[@"Photo Journal",@(int(A::book)),@"j"],
             @[@"Return to University Avenue",@(int(A::reset)),@"r"]];
 auto playRoot=[bar addItemWithTitle:@"Explore" action:nil keyEquivalent:@""];
 playRoot.submenu=play;play.title=@"Explore";
 for(NSArray *act in acts){
  NSMenuItem* i=[play addItemWithTitle:act[0] action:@selector(menuAction:) keyEquivalent:act[2]];
  i.tag=[act[1] intValue];i.target=self;
 }
 auto wRoot=[bar addItemWithTitle:@"Window" action:nil keyEquivalent:@""];
 wRoot.submenu=wnd;wnd.title=@"Window";
 [wnd addItemWithTitle:@"Minimize" action:@selector(performMiniaturize:) keyEquivalent:@""];
 [wnd addItemWithTitle:@"Zoom" action:@selector(performZoom:) keyEquivalent:@""];
 [wnd addItemWithTitle:@"Close" action:@selector(performClose:) keyEquivalent:@"w"];
 [wnd addItemWithTitle:@"Enter Full Screen" action:@selector(toggleFullScreen:) keyEquivalent:@"f"].keyEquivalentModifierMask=NSEventModifierFlagControl|NSEventModifierFlagCommand;
 NSApp.mainMenu=bar;NSApp.windowsMenu=wnd;
}
- (void)failMessage:(NSString*)message{
 // NSApplication.terminate: exits with status 0 and never returns to main.
 // A test failure needs a real nonzero result even on that path.
 if(testing){fprintf(stderr,"FAIL  %s\n",message.UTF8String);std::exit(EXIT_FAILURE);}
 else{
  auto alert=[NSAlert new];alert.messageText=@"Palo Alto could not start";alert.informativeText=message;[alert runModal];
 }
 [NSApp terminate:self];
}
- (NSString*)resources{return NSBundle.mainBundle.resourcePath;}
- (void)applicationDidFinishLaunching:(NSNotification*)n{
 @autoreleasepool{
  NSString* folder=[self resources];
  NSArray* args=NSProcessInfo.processInfo.arguments;
  testing=[args containsObject:@"--self-test"];
  dev=MTLCreateSystemDefaultDevice();
  if(!dev||!dev.supportsRaytracing){
   [self failMessage:@"Palo Alto in Autumn needs an Apple silicon Mac with Metal ray tracing support."];return;
  }
  if(testing){
   NSUInteger idx=[args indexOfObject:@"--self-test"];
   testRoot=(args.count>idx+1?args[idx+1]:path(NSTemporaryDirectory(),@"AutumnTest"));
   support=path(testRoot,@"SelfTest");
   [NSFileManager.defaultManager createDirectoryAtPath:support withIntermediateDirectories:YES attributes:nil error:nil];
  }else{
   NSURL* appSupport=[NSFileManager.defaultManager URLsForDirectory:NSApplicationSupportDirectory inDomains:NSUserDomainMask].firstObject;
   support=path(appSupport.path,appName);
   [self createMenu];
  }
  int styles=NSWindowStyleMaskTitled|NSWindowStyleMaskResizable|NSWindowStyleMaskClosable|NSWindowStyleMaskMiniaturizable;
  NSRect visible=NSScreen.mainScreen.visibleFrame;
  double w=testing?1140:std::min(1470.,visible.size.width*.906);
  double h=testing?712:std::min(w*.636,visible.size.height*.866);
  auto rect=NSMakeRect(0,0,w,h);
  window=[[NSWindow alloc]initWithContentRect:rect styleMask:styles backing:NSBackingStoreBuffered defer:NO];
  window.title=appName;window.releasedWhenClosed=NO;window.contentMinSize=NSMakeSize(890,566);
  window.acceptsMouseMovedEvents=YES;window.delegate=self;window.collectionBehavior=NSWindowCollectionBehaviorFullScreenPrimary;
  window.appearance=[NSAppearance appearanceNamed:NSAppearanceNameDarkAqua];
  window.backgroundColor=ui::ink(0x232a24);
  NSView* root=[[NSView alloc]initWithFrame:rect];root.wantsLayer=YES;window.contentView=root;
  view=[[MTKView alloc]initWithFrame:rect device:dev];view.framebufferOnly=NO;
  view.colorPixelFormat=Screen;view.depthStencilPixelFormat=MTLPixelFormatInvalid;
  view.paused=YES;view.enableSetNeedsDisplay=NO;view.autoResizeDrawable=YES;
  view.preferredFramesPerSecond=60;view.autoresizingMask=NSViewWidthSizable|NSViewHeightSizable;
  view.clearColor=MTLClearColorMake(.17,.18,.146,1);
  view.colorspace=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
  overlay=[[Viewfinder alloc]initWithFrame:rect];overlay.autoresizingMask=view.autoresizingMask;
  overlay->loadingMap=[[NSImage alloc]initWithContentsOfFile:path(folder,@"paper.png")];
  overlay->opened=seconds();
  if(!testing)loading=[NSTimer scheduledTimerWithTimeInterval:1./24. repeats:YES block:^(NSTimer*){self->overlay.needsDisplay=YES;}];
  [root addSubview:view];[root addSubview:overlay];[window makeFirstResponder:overlay];
  [window center];
  if(testing){window.alphaValue=.01;[window orderBack:nil];}
  else{[window makeKeyAndOrderFront:nil];[NSApp activateIgnoringOtherApps:YES];}
  queued=0;
  // Build the scene, pipelines and opening cells away from AppKit. Only
  // the main queue touches the window or publishes the completed game.
  const auto device=dev;
  const auto saves=support;
  bool checks=testing;
  dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^{
   @autoreleasepool{try{
    auto loaded=make_shared<Game>(device,folder,saves,checks);
    loaded->renderer.prepare(true);
    dispatch_async(dispatch_get_main_queue(),^{
     if(self->closing)return;
     [self->loading invalidate];self->loading=nil;
     try{
      self->game=loaded;
      loaded->paper=self->overlay->loadingMap;
      self->overlay->loadingMap=nil;
      loaded->window=self->window;
      loaded->audio.setup(folder);
      self->overlay->g=loaded.get();self->overlay.needsDisplay=YES;
      [self setupDisplay];
      self->lastTime=self->fpsStamp=seconds();
      self->started=true;
      if(checks)[self runChecks];
      else [self state:self->window.isKeyWindow];
     }catch(const std::exception& err){[self failMessage:[NSString stringWithUTF8String:err.what()]];}
    });
   }catch(const std::exception& err){
    NSString* message=[NSString stringWithUTF8String:err.what()];
    dispatch_async(dispatch_get_main_queue(),^{
     [self->loading invalidate];self->loading=nil;
     if(!self->closing)[self failMessage:message];
    });
   }}
  });
 }
}
- (void)windowWillClose:(NSNotification*)note{
 closing=true;[loading invalidate];loading=nil;view.paused=YES;[display invalidate];display=nil;
 if(game){game->lockRequested=false;[overlay updateCapture];}
}
- (void)applicationWillTerminate:(NSNotification*)note{
 closing=true;[loading invalidate];loading=nil;view.paused=YES;view.delegate=nil;
 [display invalidate];display=nil;
 if(game){game->lockRequested=false;[overlay updateCapture];game->save();game->audio.reset();}
}
// Ask Core Animation for a drawable on each requested display tick.
// Pausing MTKView avoids racing its timer against the display link.
- (void)updateDisplayRate{
 displayRate=game->cap;
 if(display){
  float hz=float(displayRate);
  display.preferredFrameRateRange=CAFrameRateRangeMake(hz,hz,hz);
 }else view.preferredFramesPerSecond=displayRate;
}
- (void)updateDrawableSize{
 // A paused MTKView normally refreshes this inside currentDrawable.
 // The display link obtains the next frame straight from the layer.
 if(!display)return;
 CGSize s=[view convertRectToBacking:view.bounds].size;
 if(s.width<=0||s.height<=0)return;
 CAMetalLayer* layer=(CAMetalLayer*)view.layer;
 if(!CGSizeEqualToSize(s,view.drawableSize))view.drawableSize=s;
 if(!CGSizeEqualToSize(s,layer.drawableSize))layer.drawableSize=s;
}
- (void)windowDidResize:(NSNotification*)note{[self updateDrawableSize];}
- (void)windowDidChangeBackingProperties:(NSNotification*)note{[self updateDrawableSize];}
- (void)setupDisplay{
 view.delegate=self;
 if(testing)return;
 display=[[CAMetalDisplayLink alloc]initWithMetalLayer:(CAMetalLayer*)view.layer];
 if(display){
  view.autoResizeDrawable=NO;
  [self updateDrawableSize];
 }
 display.paused=YES;
 display.delegate=self;
 display.preferredFrameLatency=2;
 [self updateDisplayRate];
 [display addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
}
- (void)state:(bool)active{
 if(!game||testing||closing)return;
 game->active=active;game->audio.paused=!active;
 if(!active){game->releaseKeys();game->lockRequested=false;[overlay updateCapture];game->audio.reset();}
 lastTime=fpsStamp=seconds();fpsFrames=0;
 if(display){
  if(active)[self updateDrawableSize];
  display.paused=!active;
 }
 else view.paused=!active;
}
- (void)windowDidBecomeKey:(NSNotification*)note{[self state:true];}
- (void)windowDidResignKey:(NSNotification*)note{[self state:false];}
- (void)windowWillEnterFullScreen:(NSNotification*)note{if(game){game->lockRequested=false;[overlay updateCapture];}}
- (void)windowWillExitFullScreen:(NSNotification*)note{[self windowWillEnterFullScreen:note];}
- (void)mtkView:(MTKView*)v drawableSizeWillChange:(CGSize)s{if(game)game->refresh=true;}
- (void)metalDisplayLink:(CAMetalDisplayLink*)link needsUpdate:(CAMetalDisplayLinkUpdate*)update{
 if(link==display&&!link.paused)[self drawFrame:update.drawable];
}
- (void)drawInMTKView:(MTKView*)v{
 if(!display&&!testing)[self drawFrame:nil];
}
- (void)drawFrame:(id<CAMetalDrawable>)surface{
 @autoreleasepool{
  if(closing||!started||!game->active)return;
  try{[self frameWithDrawable:surface];}
  catch(const std::exception& e){[self failMessage:[NSString stringWithUTF8String:e.what()]];}
 }
}
- (void)completePhoto:(NSDictionary*)item successful:(bool)ok{
 if(!game||closing)return;
 auto& g=*game;
 if(!ok||!g.journal.add(item)){g.notice(@"Couldn’t save the photograph");return;}
 g.mark=true;
 int n=(int)g.journal.seen.count;
 const int stops=int(g.city.places.count);
 g.notice(n==stops&&n!=g.prevCount?@"All places photographed  ·  J to view":
   n!=g.prevCount?[NSString stringWithFormat:@"%@  ·  %d of %d places",item[@"title"],n,stops]:@"Photo saved  ·  J to view");
 g.prevCount=n;
}
- (void)frameWithDrawable:(id<CAMetalDrawable>)surface{
 auto& g=*game;
 double now=seconds(),dt=testing?1./60.:std::clamp(now-lastTime,.0005,.067);
 lastTime=now;
 if(!testing&&displayRate!=g.cap)[self updateDisplayRate];
 g.step(dt);
 if(g.lockRequested!=g.locked||g.resetInput)[overlay updateCapture];
 if(now-fpsStamp>.48){
  double speed=fpsFrames.exchange(0)/(now-fpsStamp);
  g.fps=g.fps>0?(g.fps*.4+speed*.6):speed;
  fpsStamp=now;
  g.gpuMs=gpuSample.load();
 }
 double interval=g.flashUntil>now-.13?.015:g.city.guiding||g.diagnostics?.141:.36;
 if(g.refresh||now-lastHud>interval){
  overlay.needsDisplay=YES;g.refresh=false;lastHud=now;
 }
 if(g.menu()&&!testing&&now-g.graphicTime<.083)return;
 // Drop a render request if the queue is full. Input, walking and
 // camera prediction already advanced. Return the drawable promptly
 // to the display link so the event thread can handle the next input.
 // At 60 Hz the third set of instance buffers covers an occasional
 // long frame. At 120 Hz keep only one pending to reduce input delay.
 if(queued.load()>=(g.cap==60?3:2)){g.skipped++;return;}
 auto drawable=surface?:view.currentDrawable;
 if(!drawable){
  if(testing)throw std::runtime_error("No device drawable for the app test.");
  return;
 }
 auto target=drawable.texture;
 int w=(int)target.width,h=(int)target.height;
 if(!w||!h)return;
 auto& r=g.renderer;
 g.graphicTime=now;
 auto [rw,rh]=g.renderSize(w,h);
 r.systemScaler=g.resolution==1;
 // A writable drawable can receive the final film pass directly.
 // Keep a separate texture for readback, including the app checks.
 bool direct=!testing&&!g.shutter&&(target.usage&MTLTextureUsageShaderWrite);
 if(!direct&&(!screenTexture||screenTexture.width!=w||screenTexture.height!=h))
  screenTexture=texture(dev,@"Game view",w,h,Screen);
 Cmd cmd=[r.queue commandBuffer];
 cmd.label=@"Palo Alto";
 r.render(cmd,direct?target:screenTexture,g.clock,rw,rh);
 if(!direct){
  auto blit=[cmd blitCommandEncoder];
  [blit copyFromTexture:screenTexture toTexture:target];
  [blit endEncoding];
 }
 NSDictionary *item=nil;Buffer shot=nil;NSString* file=nil;
 if(g.shutter){
  g.shutter=false;item=g.journal.metadata(r,g.clock,w,h);
  shot=Renderer::readPixels(cmd,screenTexture);file=g.journal.file(item[@"name"]);
 }
 queued++;
 if(!testing)[drawable addPresentedHandler:^(id<MTLDrawable> shown){
  if(shown.presentedTime>0)self->fpsFrames++;
 }];
 // Only the fallback timer needs a minimum duration. The display
 // link has already selected the cadence before issuing this drawable.
 if(!surface&&g.cap==60&&!testing&&!g.menu())[cmd presentDrawable:drawable afterMinimumDuration:.016];
 else [cmd presentDrawable:drawable];
 [cmd addCompletedHandler:^(Cmd done){
  self->gpuSample=(done.GPUEndTime-done.GPUStartTime)*1000;
  self->queued--;
  if(done.error)NSLog(@"Rendering diagnostic %@",done.error);
  if(shot&&!self->testing){
   dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^{@autoreleasepool{
    bool ok=true;
    try{writePixels(file,w,h,shot.contents,w*4,false,.973);}catch(...){ok=false;}
    dispatch_async(dispatch_get_main_queue(),^{[self completePhoto:item successful:ok];});
   }});
  }
 }];
 [cmd commit];
 if(testing){
  [cmd waitUntilCompleted];
  if(cmd.error)fail(cmd.error.localizedDescription);
  if(shot){writePixels(file,w,h,shot.contents,w*4,false,.973);[self completePhoto:item successful:true];}
 }
 ++frameNumber;
 if(frameNumber==1){
  g.city.async();
  g.lessonUntil=seconds()+12;
  lastTime=fpsStamp=seconds();fpsFrames=0;
 }
}
// Verification captures only the app's own drawing surface. No system screenshot.
- (void)capture:(NSString*)name{
 auto& g=*game;auto r=screenTexture;int w=(int)r.width,h=(int)r.height;
 auto cmd=[g.renderer.queue commandBuffer];auto pixels=Renderer::readPixels(cmd,r);
 [cmd commit];[cmd waitUntilCompleted];
 auto space=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 auto bitmap=CGBitmapContextCreate(pixels.contents,w,h,8,w*4,space,int(kCGImageAlphaNoneSkipFirst)|kCGBitmapByteOrder32Little);
 CGRect b=overlay.bounds;
 CGContextTranslateCTM(bitmap,0,h);CGContextScaleCTM(bitmap,w/b.size.width,-h/b.size.height);
 [NSGraphicsContext saveGraphicsState];
 NSGraphicsContext.currentContext=[NSGraphicsContext graphicsContextWithCGContext:bitmap flipped:YES];
 ui::Hud(g,b,NSMakePoint(-999,-999)).draw();
 [NSGraphicsContext restoreGraphicsState];
 CGContextRelease(bitmap);CGColorSpaceRelease(space);
 writePixels(path(testRoot,[name stringByAppendingString:@".png"]),w,h,pixels.contents,w*4);
}
- (void)runChecks{
 auto& g=*game;auto& c=g.city;
 auto require=[](bool b,const char* msg){if(!b)throw std::runtime_error(msg);};
 auto key=[&](int k,bool down=true,NSString* chars=@""){
  auto e=[NSEvent keyEventWithType:down?NSEventTypeKeyDown:NSEventTypeKeyUp location:NSZeroPoint modifierFlags:0 timestamp:seconds() windowNumber:window.windowNumber context:nil characters:chars charactersIgnoringModifiers:chars isARepeat:NO keyCode:k];
  if(down)[overlay keyDown:e];else [overlay keyUp:e];
 };
 auto tap=[&](int k){key(k);key(k,false);};
 auto focusPoint=[&](float x,float y,float dx=0){
  auto event=[&](NSEventType type,float offset){
   NSSize s=overlay.bounds.size;
   auto p=[overlay convertPoint:NSMakePoint(x*s.width+offset,y*s.height) toView:nil];
   return [NSEvent mouseEventWithType:type location:p modifierFlags:0 timestamp:seconds() windowNumber:window.windowNumber context:nil eventNumber:0 clickCount:1 pressure:.8];
  };
  [overlay mouseDown:event(NSEventTypeLeftMouseDown,0)];
  if(dx){
   [overlay mouseDragged:event(NSEventTypeLeftMouseDragged,dx*.5)];
   [overlay mouseExited:event(NSEventTypeMouseMoved,dx*.5)];
   [overlay mouseMoved:event(NSEventTypeMouseMoved,-29)];
   [overlay mouseDragged:event(NSEventTypeLeftMouseDragged,dx)];
  }
  [overlay mouseUp:event(NSEventTypeLeftMouseUp,dx)];
 };
 auto advance=[&](int count){
  if(g.jumping){
   // Simulated input can arrive faster than a background block can be
   // built. Exercise the same completion path as the on-screen map.
   c.finish();[self frameWithDrawable:nil];
   require(!g.jumping,"Map jump still pending after compilation");
  }
  for(int i=0;i<count;i++){@autoreleasepool{[self frameWithDrawable:nil];}}
 };
 auto press=[&](A action,int i=0){
  if(g.controls.empty())throw std::runtime_error("No controls.");
  auto find=[&]()->Button{
   for(auto& b:g.controls)if(b.key==action&&b.tag==i)return b;
   throw std::runtime_error("Missing button "+std::to_string(int(action))+" item "+std::to_string(i)+" on page "+std::to_string(int(g.page)));
  };
  auto item=find();
  auto point=[overlay convertPoint:ui::pt(ui::mx(item.rect),ui::my(item.rect)) toView:nil];
  auto e=[NSEvent mouseEventWithType:NSEventTypeLeftMouseDown location:point modifierFlags:0 timestamp:seconds() windowNumber:window.windowNumber context:nil eventNumber:0 clickCount:1 pressure:.8];
  [overlay mouseDown:e];[overlay mouseUp:e];
 };
 advance(15);[self capture:@"Launch"];
 const float startDrag=g.lookX;
 focusPoint(.45,.52,86);
 require(fabsf(g.lookX-startDrag-.00455f*86)<.00005f,"Mouse exit changed the orbit during a drag");
 focusPoint(.56,.52,-86);
 require(fabsf(g.lookX-startDrag)<.00005f,"Unexpected input after reversing the drag");
 auto player=[&](int id){for(auto& a:c.traffic)if(a.key==id)return true;return false;};
 require(c.third&&g.third&&player(64)&&length(c.lens().pos()-c.p.pos())>1.1f,"Follow camera and walker on launch");
 {
  NSDictionary* print=g.journal.metadata(g.renderer,g.clock,1920,1200);
  NSDictionary* pose=print[@"view"];
  NSArray* eye=pose[@"eye"];
  require(eye.count==3&&[eye[0] floatValue]==c.lens().x&&[eye[1] floatValue]==c.lens().y&&[eye[2] floatValue]==c.lens().z&&
          [print[@"x"] floatValue]==c.p.x&&[print[@"z"] floatValue]==c.p.z&&[pose[@"clock"] floatValue]==g.clock&&
          [pose[@"width"] intValue]==1920&&[pose[@"height"] intValue]==1200,"Follow camera saved separately from walker");
 }
 tap(14);advance(3);
 require(!g.third&&!c.third&&!player(64)&&length(c.lens().pos()-c.p.pos())<.01f,"First person binding");
 [self capture:@"FirstPerson"];
 press(A::perspective);advance(5);
 require(g.third&&c.third&&player(64),"Third person button");
 if(g.extended()){
  c.view(-1277.87951, 641.89639, 2.52237, -0.125);advance(19);
  require(c.recital==1&&c.bench&&!c.seated,"Bing piano invitation");
  [self capture:@"Stage"];
  auto approach=c.p.pos();
  tap(12);advance(14);
  require(g.playing()&&!c.third&&!player(64),"View of the keyboard");
  [self capture:@"Keyboard"];
  key(0);key(49);advance(5);
  require(g.piano.pressed(39)&&g.renderer.pianoAction[39]==255&&g.piano.sustainDown()&&
          !g.shutter&&length(c.p.pos()-approach)<.02f,"Piano input leaked to walking or photo mode");
  [self capture:@"PianoKey"];
  tap(123);key(0,false);advance(6);
  require(!g.renderer.pianoAction[39]&&g.piano.octave==3&&g.piano.sustainDown(),"Key release after octave change");
  key(49,false);press(A::octave,1);advance(3);
  require(g.piano.octave==4,"Octave control");
  key(13);advance(6);
  require(g.piano.pressed(40)&&c.seated,"W dismounted");
  key(13,false);
  tap(48);key(0);key(49);advance(23);
  require(c.third&&player(64)&&g.playing(),"Pianist in side view");
  [self capture:@"Pianist"];
  key(0,false);key(49,false);tap(48);advance(6);
  press(A::pressKey,43);advance(1);
  require(g.renderer.pianoAction[43]&&!g.piano.pressed(43),"HUD key missed a tap");
  key(14);advance(1);
  require(g.piano.pressed(42)&&!c.third,"E changed view at keyboard");
  tap(8);advance(3);
  require(g.camera&&!g.piano.pressed(42)&&!g.playing(),"Held key after taking out the camera");
  key(14,false);tap(8);advance(4);
  key(0);key(49);advance(2);tap(46);advance(2);
  require(g.page==P::map&&!g.piano.gesture()&&!g.renderer.pianoAction[39],"Piano continued in the map");
  key(0,false);key(49,false);tap(46);advance(4);
  require(g.playing()&&c.seated,"Return to piano after the map");
  tap(12);advance(3);
  require(!c.seated&&!g.camera&&length(c.p.pos()-approach)<.02f,"Leaving piano");
  if([NSProcessInfo.processInfo.arguments containsObject:@"--recital"]){
   printf("PASS  Bing piano, mouse and keyboard, pedal, register, camera, standing.\n");
   [NSApp terminate:self];return;
  }
  c.go(0);advance(10);
 }
 double pos=c.p.x;key(13);advance(18);key(13,false);
 require(c.p.x>pos+.22,"W did not move forward.");
 tap(11);advance(9);require(g.bike&&player(65)&&!player(64),"Bike mesh and binding");[self capture:@"Bicycle"];tap(11);
 tap(46);advance(2);[self capture:@"Map"];require(g.page==P::map,"Map key");
 // The tenth map pin must be selectable and the zero key must remain
 // distinct from a non-numeric key (which also has integerValue == 0).
 auto zero=[NSEvent keyEventWithType:NSEventTypeKeyDown location:NSZeroPoint modifierFlags:0 timestamp:seconds() windowNumber:window.windowNumber context:nil characters:@"0" charactersIgnoringModifiers:@"0" isARepeat:NO keyCode:29];
 [overlay keyDown:zero];advance(1);require(g.destination==9,"Town & Country shortcut");
 tap(125);advance(1);require(g.destination==10,"Lincoln follows Town & Country");
 tap(125);advance(1);require(g.destination==11,"Viking Stadium follows Lincoln");
 tap(125);advance(1);require(g.destination==12,"Homer follows Viking Stadium");
 tap(125);advance(1);require(g.destination==13,"El Palo Alto follows Homer");
 tap(8);advance(1);require(g.destination==14,"Creek map shortcut");
 tap(0);advance(1);require(g.destination==13,"Alma footbridge shortcut");
 tap(13);advance(1);require(g.destination==15,"Willow Place map shortcut");
 tap(3);advance(1);require(g.destination==16,"Grocery map shortcut");
 require(c.places.count>=campusIndex&&c.places.count<=campusIndex+std::size(campusKeys),"Every map row has a shortcut");
 for(int k=17;k<campusIndex;k++){tap(shortcuts[k-10].code);advance(1);require(g.destination==k,"Town destination shortcut");}
 for(int k=campusIndex;k<int(c.places.count);k++){
  auto key=[NSEvent keyEventWithType:NSEventTypeKeyDown location:NSZeroPoint modifierFlags:NSEventModifierFlagShift timestamp:seconds() windowNumber:window.windowNumber context:nil characters:@"!" charactersIgnoringModifiers:@"1" isARepeat:NO keyCode:campusKeys[k-campusIndex].code];
  [overlay keyDown:key];advance(1);require(g.destination==k,"Campus destination shortcut");
  if(k==campusIndex)[self capture:@"CampusMap"];
 }
 tap(125);advance(1);require(g.destination==0,"Map selection wrap");
 tap(48);advance(1);require(g.directory&&g.matches.size()>=40,"Directory from map");
 auto type=[&](NSString* name){
  for(int i=0;i<name.length;i++){key(0,true,[name substringWithRange:NSMakeRange(i,1)]);key(0,false);}
  advance(1);
 };
 type(@"225lincoln");
 require(g.directory&&g.matches.size()==1&&g.destination==10,"Find Lincoln by address without leaving Explore");
 tap(125);advance(1);require(g.directory&&g.destination==10,"Keep the search while wrapping one result");
 // runChecks drives input without returning to AppKit. Paint each
 // directory state so clicks hit the controls in the current frame.
 [self capture:@"LincolnSearch"];
 press(A::scope,int(Game::Scope::doors));advance(1);
 require(g.matches.empty()&&g.page==P::map,"Outdoor address excluded from walk-ins");
 [self capture:@"WalkInSearch"];
 press(A::scope,int(Game::Scope::sights));advance(1);
 require(g.destination==10&&g.matches.size()==1,"Address retained on Sights");
 [self capture:@"SightsSearch"];
 press(A::clearFilter);advance(1);type(@"addison");
 require([c.targets[g.destination][@"id"] isEqualToString:@"walk:addison"],"School by name");
 [self capture:@"AddisonSearch"];
 tap(48);advance(1);require(!g.directory&&g.destination==0,"Back to numbered landmarks");
 tap(48);advance(1);type(@"fjallraven");
 require(g.matches.size()==1&&[c.targets[g.destination][@"name"] isEqualToString:@"Fjällräven"],"Unaccented match");
 tap(51);advance(1);type(@"xy");
 tap(36);advance(1);require(g.matches.empty()&&g.page==P::map,"Empty search");
 [self capture:@"EmptySearch"];press(A::clearFilter);advance(1);type(@"books");
 require([c.targets[g.destination][@"room"] isEqualToString:@"Bell’s Books"],"First bookshop is the walk-in");
 tap(125);advance(1);
 int shop=g.destination;
 require([c.targets[shop][@"name"] isEqualToString:@"Books Inc."],"Bookshops");
 [self capture:@"Bookshops"];tap(36);advance(4);require(c.guiding&&c.goal==shop,"Guide to bookshop");
 tap(46);advance(1);require(g.directory&&g.destination==shop,"Reopen directory");
 tap(49);advance(14);require(c.goal<0&&fabs(c.p.x+406.956)<.1,"Bookshop doorstep");
 [self capture:@"BooksInc"];
 for(int s:{-1,1}){
  c.view(-32,-79.62f-s*6.29f,3.14159f,0);advance(4);
  require(c.auditorium==s&&!c.seated,"Standing in the Aquarius aisle");
  Player aisle=c.p;bool third=g.third;
  tap(12);advance(4);
  require(c.seated&&!c.third&&c.lens().fov<60&&c.lens().y<aisle.y,"Sit in an open chair");
  require((c.lens().z+79.62f)*s<0,"Seat in the same room");
  g.toastUntil=0;g.refresh=true;advance(2);
  [self capture:s<0?@"LastRidge":@"StillOctober"];
  tap(12);advance(3);
  require(!c.seated&&c.third==third&&hypotf(c.p.x-aisle.x,c.p.z-aisle.z)<.01f,"Stand in the same aisle");
  tap(12);advance(2);key(13,true);advance(6);key(13,false);
  require(!c.seated&&c.p.x<aisle.x,"Walk out of a screening");
 }
 AVAudioFile* ambience=[[AVAudioFile alloc] initForReading:[NSURL fileURLWithPath:path(c.base,@"restaurant.aif")] error:nullptr];
 require(ambience&&ambience.length==960000&&ambience.processingFormat.sampleRate==32000&&
  ambience.processingFormat.channelCount==2,"Stereo dining room loop");
 auto dine=[&](int venue,int id,NSString* label){
  const int firstDish=venue==6?170:venue>=4?164+(venue-4)*2:150+(venue-1)*2;
  tap(46);advance(1);
  if(id<campusIndex)tap(shortcuts[id-10].code);
  else{
   const bool campus=campusStop(id);
   [self capture:campus?@"TownBeforeCampus":@"TownBeforeSouth"];
   press(A::select,campus?campusIndex:southIndex);advance(1);
   [self capture:campus?@"CampusDiningMap":@"SouthMap"];
   press(A::select,id);
  }
  advance(1);
  require(g.page==P::map&&g.destination==id,"Dining room map key");
  tap(49);advance(8);
  require(c.subject==id&&!c.seated,"Arrive at the restaurant");
  [self capture:[label stringByAppendingString:@"Door"]];
  if(venue==3){
   // Pass the window lounge, then turn through the curtain between
   // the bar and the dining room. Use the same keys as a normal visit.
   key(13);for(int i=0;i<240&&c.p.x<185.49;i++)advance(1);key(13,false);
   require(c.p.x>=185.49,"Walk through BarZola's front door");
   // The entrance faces diagonally toward the windows. Finish the turn
   // before strafing or the walker runs into the end of the banquette.
   focusPoint(.46,.51,-c.p.a/.00455f);advance(10);
   require(fabsf(c.p.a)<.002f,"Align with the bar aisle after entering");
   key(0);for(int i=0;i<260&&c.p.z>117.91;i++)advance(1);key(0,false);
   require(c.p.z<117.94,"Cross into Zola's dining room");
   advance(8);
  }
  if(venue==4){
   // Cross the Sherman doorway and turn left down the front aisle.
   key(13);for(int i=0;i<210&&c.p.z<2646.19;i++)advance(1);key(13,false);advance(8);
   require(c.p.z>=2646.17,"Reach the counter side of the Sherman door");
  }
  if(venue==5){
   // Follow the doorway normal and turn down the wave-wall aisle
   // before reaching the first two-top. The facade is oblique.
   const auto stepIn=c.p;
   key(13);for(int i=0;i<206&&hypotf(c.p.x-stepIn.x,c.p.z-stepIn.z)<3.94f;i++)advance(1);
   key(13,false);advance(8);
   require(hypotf(c.p.x-stepIn.x,c.p.z-stepIn.z)>3.91f,"Walk through Odori's front door");
  }
  if(venue==6){
   // Enter through the west doors. Sidestep the end of the counter,
   // then walk the aisle until the first four-top is on our left.
   const auto entry=c.p;
   auto depth=[&](){return (c.p.x-entry.x)*cosf(entry.a)+(c.p.z-entry.z)*sinf(entry.a);};
   key(13);
   for(int i=0;i<165&&depth()<4.764f;i++)advance(1);
   require(depth()>4.71f,"Cross the CoHo threshold");
   key(0);advance(29);key(0,false);
   for(int i=0;i<133&&depth()<7.88f;i++)advance(1);
   key(13,false);advance(8);
   require(depth()>7.85f,"Pass the CoHo counter");
  }
  int direction=venue>=4?0:13;
  key(direction);
  for(int i=0;i<244&&!c.restaurant;i++)advance(1);
  key(direction,false);advance(8);
  if(venue==6)require([c.tableLocation isEqual:@"by the leather chairs"],"CoHo western table prompt");
  if(venue==5)require([c.tableLocation isEqual:@"in the window booth"],"Odori window booth prompt");
  if(venue==4)require([c.tableLocation isEqual:@"at the Sherman windows"],"Starbird window table prompt");
  require(c.restaurant==venue&&!c.seated,"Seat prompt in the restaurant aisle");
  if(venue==3)require([c.tableLocation isEqual:@"in the dining room"],"Bryant dining room prompt");
  auto aisle=c.p;
  [self capture:[label stringByAppendingString:@"Aisle"]];
  if(venue==1)tap(12);else press(A::seat);
  advance(6);
  require(c.atTable()&&c.subject==id&&g.foodMenu&&!c.dish&&!c.third&&c.diningGain>.91f,"Menu at the selected table");
  [self capture:[label stringByAppendingString:@"Menu"]];
  tap(18);advance(19);
  require(c.dish==1&&!c.served&&!g.foodMenu,"First dish sent to kitchen");
  int initial=(int)g.journal.entries.count;
  advance(105);
  require(c.served&&player(firstDish)&&c.lens().b<-.48,"First plate and eye line");
  [self capture:[label stringByAppendingString:@"Lunch"]];
  press(A::shutter);advance(3);
  auto first=g.journal.entries.firstObject;
  require((int)g.journal.entries.count==initial+1&&[first[@"id"] intValue]==id&&
    [first[@"seat"] isEqual:c.tableLocation]&&[first[@"title"] containsString:mealName(venue,1).name]&&[first[@"title"] containsString:diningRoom(venue)],"Named meal print");
  tap(14);advance(6);require(c.third&&player(64)&&!c.dishInFrame,"Third person at table");
  g.toastUntil=0;[self capture:[label stringByAppendingString:@"Guest"]];
  tap(12);advance(3);
  require(!c.seated&&hypotf(c.p.x-aisle.x,c.p.z-aisle.z)<.01f&&player(firstDish),"Keep the plated meal when standing");
  tap(12);advance(4);require(c.served&&!g.foodMenu,"Return to a served table");
  tap(36);advance(3);
  require(g.foodMenu,"Reopen the menu from the served plate");
  [self capture:[label stringByAppendingString:@"OrderAgain"]];
  press(A::orderMeal,2);advance(126);
  require(c.served&&player(firstDish+1)&&!player(firstDish),"Replacement plate");
  [self capture:[label stringByAppendingString:@"Second"]];
  tap(8);advance(35);
  auto& lens=g.renderer.lens;
  auto focus=[&](){return *(const float4*)lens.setting.contents;};
  require(g.camera&&!c.third&&c.served&&lens.aperture==1&&!lens.held,"Frame dish in photo mode");
  require(focus().x>1.f&&focus().x<3.8f,"Camera meters the plate");
  [self capture:[label stringByAppendingString:@"Photo"]];
  press(A::aperture,2);advance(3);
  require(lens.aperture==2&&focus().w<2.f,"Wide aperture");
  focusPoint(.57,.42);advance(3);
  auto lock=focus().x;
  require(lens.held&&fabsf(lens.point.x-.57f)<.01f&&fabsf(lens.point.y-.42f)<.01f,"Click on the dish to lock");
  [self capture:[label stringByAppendingString:@"Locked"]];
  focusPoint(.64,.36,19);advance(4);
  require(lens.held&&fabsf(lock-focus().x)<.00001f&&fabsf(lens.point.x-.57f)<.01f,"Recompose while locked");
  tap(29);advance(3);
  require(!lens.held,"Centre autofocus key");
  tap(18);advance(1);require(lens.aperture==0,"Deep focus");
  tap(19);advance(7);require(lens.aperture==1,"Table setting");
  tap(49);advance(3);tap(38);advance(2);
  require(g.page==P::journal&&[g.journal.entries.firstObject[@"title"] containsString:mealName(venue,2).name],"Second journal print");
  [self capture:[label stringByAppendingString:@"Journal"]];
  tap(53);advance(2);
  [self capture:[label stringByAppendingString:@"Refocus"]];
  focusPoint(.47,.55);advance(2);
  require(g.camera&&lens.held,"Still focused at the table");
  key(13);advance(3);key(13,false);
  require(!c.seated&&c.third&&!g.camera&&!lens.aperture&&!lens.held&&fabsf(c.p.fov-g.fov)<.001f,"Walk away with an unobstructed view");
 };
 dine(1,29,@"Union");
 // The window and parklet are just a few paces apart. Verify the
 // actual selected chair, not only the restaurant and its menu.
 auto atUnion=[&](float x,float z,float a,NSString* tag,NSString* place,float seatX,float seatZ,int choice){
  c.view(x,z,a,0);g.renderer.history=false;advance(5);
  require(c.restaurant==1&&!c.seated&&[c.tableLocation isEqual:place],"Correct seat offer at 271");
  [self capture:[tag stringByAppendingString:@"Prompt"]];
  tap(12);advance(7);
  require(g.foodMenu&&c.atTable()&&[c.tableLocation isEqual:place]&&
    hypotf(c.lens().x-seatX,c.lens().z-seatZ)<.014,"Menu at the chosen seat");
  [self capture:[tag stringByAppendingString:@"Menu"]];
  press(A::orderMeal,choice);advance(50);
  require(!c.served&&player(45)&&c.dish==choice,"Service at the bar or outside");
  [self capture:[tag stringByAppendingString:@"Service"]];
  advance(79);
  require(c.served&&c.dishInFrame&&player(149+choice),"Dish in frame at the bar or outside");
  [self capture:[tag stringByAppendingString:@"Plate"]];
  tap(49);advance(3);
  auto item=g.journal.entries.firstObject;
  require([item[@"id"] intValue]==29&&[item[@"title"] containsString:mealName(1,choice).name],"Photo belongs to Local Union");
  require([item[@"seat"] isEqual:place],"Save the actual seat with a dish photo");
  tap(14);advance(7);require(player(64)&&c.third,"Third person at 271");
  g.toastUntil=0;[self capture:[tag stringByAppendingString:@"Guest"]];
  auto before=c.lens();
  tap(8);advance(9);
  require(g.camera&&c.third&&player(64)&&length(before.pos()-c.lens().pos())<.015f&&
    fabs(before.fov-c.lens().fov)<.5,"Opening the camera preserves a seated portrait");
  tap(20);tap(24);advance(14);
  require(g.renderer.lens.aperture==2&&c.third&&length(before.pos()-c.lens().pos())<.015f&&
    c.lens().fov<before.fov*.80f,"Optical zoom leaves the camera on the same side of the table");
  const auto head=CameraLens::portrait(c,g.renderer.previous);
  auto& optic=g.renderer.lens;
  float metered=1.f/(*(const float4*)optic.setting.contents).x;
  require(head.z>.2f&&length(head.xy-optic.point)<.003f&&fabsf(metered-head.z)<.18f,
    "Portrait autofocus follows the seated guest");
  [self capture:[tag stringByAppendingString:@"Portrait"]];
  tap(49);advance(3);
  auto guest=g.journal.entries.firstObject;
  require(guest!=item&&[guest[@"seat"] isEqual:place]&&[guest[@"id"] intValue]==29,"Save a portrait at this seat");
  tap(38);advance(1);
  [self capture:[tag stringByAppendingString:@"Journal"]];
  press(A::open);advance(1);
  require(g.page==P::photo&&[Journal::caption(g.journal.selection()).lowercaseString hasPrefix:place],"Show seat on print");
  [self capture:[tag stringByAppendingString:@"Print"]];
  tap(53);tap(53);advance(2);
  tap(14);advance(38);
  require(g.camera&&!c.third&&c.dishInFrame,"Rotate back to the dish without closing the camera");
  tap(12);advance(3);
  require(!c.seated&&!g.camera&&!g.renderer.lens.aperture&&hypotf(c.p.x-x,c.p.z-z)<.014,"Stand in the same spot at 271");
 };
 atUnion(134.93,-23.05,0,@"Bar",@"at the bar",135.969,-23.05,1);
 atUnion(136.215,-9.641,-1.571,@"FoldingDoors",@"by the doors",136.215,-10.388,2);
 atUnion(135.09,-8.228,1.571,@"Parklet",@"in the parklet",135.279,-6.526,1);
 dine(2,30,@"Seed");
 dine(3,31,@"Zola");
 if(c.oldPaloAlto){
  require(c.places.count>southIndex+4&&[c.places[southIndex+4][@"id"] isEqual:@"starbird"],"Starbird on the southern map");
  dine(4,southIndex+4,@"Starbird");
  require(c.places.count>southIndex+5&&[c.places[southIndex+5][@"id"] isEqual:@"odori"],"Odori on the southern map");
  dine(5,southIndex+5,@"Odori");
  require(c.places.count>cohoIndex&&[c.places[cohoIndex][@"id"] isEqual:@"coho"],"CoHo journal ID");
  dine(6,cohoIndex,@"CoHo");
 }
 g.go(shop);advance(2);tap(46);advance(1);tap(48);advance(1);[self capture:@"Shops"];press(A::directory);advance(1);
 require(!g.directory,"Return to landmarks");
 tap(37);advance(1);require(g.destination==10,"Lincoln map shortcut");
 tap(36);advance(7);
 require(c.guiding&&c.goal==10&&g.page==P::street,"Return starts a guided walk to Lincoln");
 tap(7);advance(1);require(!c.guiding&&c.goal<0,"Cancel Lincoln walk");
 tap(46);advance(1);tap(37);advance(1);tap(49);advance(12);
 require(fabs(c.p.x-22.087)<.12&&fabs(c.p.z-835.984)<.12&&c.subject==10,"Lincoln Avenue and Emerson arrival");
 [self capture:@"Lincoln"];
 printf("At Lincoln  player %d  lens [%.3f %.3f %.3f]  separation %.3f\n",int(player(64)),c.lens().x,c.lens().y,c.lens().z,length(c.lens().pos()-c.p.pos()));
 // The selected view puts the garden walk beside the player, clear of
 // the pole to the left. Check the camera offset in both axes.
 const auto gate=c.lens();
 require(player(64)&&length(gate.pos()-c.p.pos())>3.5f&&
   fabs((gate.x-c.p.x)-.93)<.16&&fabs((gate.z-c.p.z)-3.69)<.16,"Camera behind the walker at the garden gate");
 tap(46);advance(2);
 // AppKit cannot service deferred drawing in this synchronous test loop.
 // Paint the map to populate its hit regions before sending mouse clicks.
 [self capture:@"MapAtLincoln"];
 press(A::select,10);advance(1);require(g.destination==10,"Select Lincoln on map");
 [self capture:@"LincolnMap"];
 tap(9);advance(1);require(g.destination==11,"Viking Stadium map shortcut");
 [self capture:@"StadiumMap"];
 tap(49);advance(14);
 require(fabs(c.p.x+324.733)<.12&&fabs(c.p.z-1229.322)<.12&&c.subject==11,"Arrival at the longship gate");
 [self capture:@"Stadium"];
 tap(46);advance(2);[self capture:@"MapAtStadium"];
 tap(4);advance(1);require(g.destination==12,"Homer map shortcut");[self capture:@"HomerMap"];
 tap(49);advance(14);
 require(fabs(c.p.x-22.464)<.12&&fabs(c.p.z-429.966)<.12&&c.subject==12,"Arrival outside Cassis");
 [self capture:@"Homer"];tap(46);advance(2);[self capture:@"MapAtHomer"];
 tap(0);advance(1);tap(49);advance(11);
 require(fabs(c.p.x+174.31)<.12&&c.p.y>1.6,"Upper landing at the Alma footbridge");
 [self capture:@"Alma"];
 tap(46);advance(1);tap(8);advance(1);tap(36);advance(4);
 require(c.guiding&&c.goal==14,"Route down the bank");tap(7);
 tap(46);advance(1);tap(8);advance(1);tap(49);advance(14);
 require(fabs(c.p.x+155.02)<.12&&c.p.y< -4.4&&c.lens().y< -2.4,"Camera and walker in the creek");
 [self capture:@"Creek"];
 tap(46);advance(1);tap(13);advance(1);tap(49);advance(13);
 require(fabs(c.p.x-303.74)<.12&&c.p.y>1.6,"Willow Place landing");
 [self capture:@"Willow"];
 tap(46);advance(1);tap(3);advance(1);tap(49);advance(11);
 require(fabs(c.p.x+28.561)<.12&&fabs(c.p.z-430.278)<.12,"Whole Foods crossing");
 [self capture:@"Grocery"];tap(46);advance(2);[self capture:@"MapAtGrocery"];
 for(auto item:std::initializer_list<std::pair<int,NSString*>>{{17,@"Station"},{18,@"BikePath"},{19,@"HomerTunnel"},
    {20,@"PalmDrive"},{21,@"BookShop"},{22,@"HostessHouse"},{23,@"Webster"},
    {24,@"Methodist"},{25,@"Inn"},{26,@"GreenRow"},{27,@"CardVault"},{28,@"TowerWell"}}){
  int stop=item.first;
  tap(shortcuts[stop-10].code);advance(1);tap(49);advance(13);
  require(c.subject==stop,"Photo subject at the new map stop");
  if(stop==19)require(c.p.y<1.5f&&c.lens().y<1.575f,"Homer Tunnel camera below the tracks");
  [self capture:item.second];
  tap(46);advance(1);
  if(stop==19){
   [self capture:@"MapAtTunnel"];press(A::locate);advance(2);[self capture:@"HomerDetail"];press(A::fit);advance(1);
   tap(14);advance(1);tap(36);advance(6);require(c.guiding&&c.goal==18,"Guide from lower level to bike path");tap(7);
   tap(46);advance(1);
  }
 }
 if(g.extended()){
  [self capture:@"TownMap"];
  press(A::select,campusIndex);advance(1);[self capture:@"ToStanford"];
  for(int id=campusIndex;id<int(c.places.count);id++){
   if(id==campusIndex)press(A::jump);
   else{
    auto e=[NSEvent keyEventWithType:NSEventTypeKeyDown location:NSZeroPoint modifierFlags:NSEventModifierFlagShift timestamp:seconds() windowNumber:window.windowNumber context:nil characters:@"!" charactersIgnoringModifiers:@"1" isARepeat:NO keyCode:campusKeys[id-campusIndex].code];
    [overlay keyDown:e];advance(1);tap(49);
   }
   advance(16);
   NSDictionary* target=c.places[id];
   if(c.subject!=id)fprintf(stderr,"At %d photo subject %d\n",id,c.subject);
   require(fabsf(c.p.x-[target[@"x"] floatValue])<.28f&&fabsf(c.p.z-[target[@"z"] floatValue])<.28f&&
      c.p.y>-50.f&&c.subject==id,"Campus destination and camera subject");
   [self capture:[@"Visit-" stringByAppendingString:target[@"id"]]];
   if([target[@"id"] isEqual:@"circle-p"]||[target[@"id"] isEqual:@"oval-p"]){
    int platform=[target[@"id"] isEqual:@"circle-p"]?1:2;
    require(c.platform==platform,"Marguerite map arrival at the stop");
    tap(12);advance(13);
    require(c.shuttle==3-platform&&c.seated&&c.atPlatform==platform,"Board through the open doors");
    if(platform==1)[self capture:@"Inside-P"];
    tap(14);advance(14);if(platform==1)[self capture:@"Outside-P"];
    tap(12);advance(12);
    require(!c.shuttle&&!c.seated&&c.platform==platform,"Step back to the sidewalk before leaving");
   }
   if([target[@"id"] isEqual:@"bookstore"]){
    // The arrival faces a walkway, five exterior treads, the
    // arcade glass doors and the entrance gates. Hold W all the way
    // to the racks and plan the return from inside the building.
    const auto x=c.p.x,z=c.p.z;
    auto travel=[&](){return hypotf(c.p.x-x,c.p.z-z);};
    key(13);
    for(int i=0;i<560&&travel()<15.69f;i++)advance(1);
    key(13,false);advance(12);
    require(travel()>15.44f&&fabsf(c.p.y-12.864f)<.263f,
            "White Plaza to the Stanford Bookstore sales floor");
    [self capture:@"Inside-Bookstore"];
   }
   tap(46);advance(1);
   if(g.directory){tap(48);advance(1);}
   // Check each return independently. The Shopping Center is much
   // closer to downtown than Bing or the Quad.
   key(18,true,@"1");key(18,false);advance(1);tap(36);advance(6);
   NSDictionary* theatre=c.places[0];
   float direct=hypotf([target[@"x"] floatValue]-[theatre[@"x"] floatValue],
                       [target[@"z"] floatValue]-[theatre[@"z"] floatValue]);
   printf("Return from %s  %d to %d  %.1fm for a %.1fm chord\n",
          [target[@"name"] UTF8String],int(c.guiding),c.goal,c.total,direct);
   require(c.guiding&&c.goal==0&&c.route.count>2&&c.total>=direct-.5f&&c.total<2.4f*direct,
           "Continuous directions to University Avenue");
   if([target[@"id"] isEqual:@"bing"])require(c.total>1250.f,"Bing to Stanford Theatre");
   if([target[@"id"] isEqual:@"shopping-center"])require(c.total<1100.f,"Garden Walk to Stanford Theatre");
   tap(7);tap(46);advance(1);
  }
 }
 tap(17);advance(1);[self capture:@"StationList"];
 press(A::select,9);advance(1);press(A::jump);advance(12);
 require(fabs(c.p.x+472.984)<.2&&fabs(c.p.z-698.819)<.2&&c.subject==9,"Town & Country arrival and photo subject");
 [self capture:@"Village"];
 tap(46);advance(2);[self capture:@"VillageMap"];
 press(A::select,8);advance(1);[self capture:@"ToPaly"];
 press(A::jump);advance(15);
 require(fabs(c.p.x+472.882)<.25&&fabs(c.p.z-953.237)<.25&&c.subject==8,"Arrival on Paly tower lawn");[self capture:@"Tower"];
 tap(8);advance(2);tap(24);advance(8);require(g.camera&&g.zoomLevel==2&&!c.third&&!player(64),"Camera zoom and unobstructed lens");
 require(g.renderSize(3024,1896)==std::pair{3024,1896},"Save photographs at full display resolution");
 [self capture:@"Camera"];press(A::streetView);
 require([g.testViewLink containsString:@"37.436026"]&&[g.testViewLink containsString:@"-122.157662"]&&[g.testViewLink containsString:@"&heading="],"Street View link at Paly");
 int count=(int)g.journal.entries.count;tap(49);advance(2);
 require(g.journal.entries.count==count+1,"Photo saved");
 require(!g.journal.entries.firstObject[@"seat"]&&[Journal::caption(g.journal.entries.firstObject) isEqual:g.journal.entries.firstObject[@"time"]],"Street and old journal captions");
 tap(38);advance(1);[self capture:@"Journal"];
 press(A::places);advance(1);[self capture:@"Places"];require(g.page==P::places,"Photo locations");
 if(c.oldPaloAlto){
  press(A::placeGroup,southIndex/placesPerGroup);advance(1);[self capture:@"SouthPlaces"];
  tap(124);advance(1);require(g.placeGroup==0,"Wrap to the first group of places");
  tap(123);advance(1);require(g.placeGroup==southIndex/placesPerGroup,"Return to the southern places");
 }
 press(A::photos);advance(1);[self capture:@"BackPhotos"];
 press(A::open);advance(1);require(g.page==P::photo,"Open individual photo");
 tap(53);tap(53);if(g.camera)tap(8);
 tap(44);advance(1);[self capture:@"Guide"];
 press(A::graphics,3);advance(1);require(g.renderer.quality==3,"Cinema setting");
 press(A::resolution,0);advance(2);
 auto smooth=g.renderSize(3024,1896);
 require(smooth.first>=1512&&smooth.first<1900&&smooth.second>=948,"Smooth display sizing");
 press(A::resolution,1);advance(2);
 require(g.resolution==1&&g.renderSize(3024,1896).first>smooth.first,"MetalFX selection");
 press(A::resolution,2);advance(2);
 require(g.renderSize(3024,1896)==std::pair{3024,1896},"Native display selection");
 press(A::resolution,0);advance(1);
 press(A::graphics,1);advance(1);require(g.renderer.quality==1,"Graphics selector");
 [self capture:@"Options"];press(A::reset);advance(4);
 tap(5);require(c.guiding,"Guide did not start on G.");
 advance(6);tap(5);require(!c.guiding&&c.goal==8,"Guide pause");
 tap(5);require(c.guiding,"Guide resume");tap(7);tap(17);tap(4);
 require(c.goal<0&&g.hide&&g.renderer.mode==2,"Lighting or HUD keys");
 advance(12);[self capture:@"NoHud"];
 printf("PASS  %s   %d native frames, %.1f MB Metal, %.2f ms final GPU. Walk, bicycle, map, Bing, Lincoln, Viking Stadium, Homer, both footbridges, creek, Whole Foods, station, bike path, Homer Tunnel, Palm Drive, Bell’s Books, MacArthur Park, Webster, First Methodist, Cowper Inn, Town & Country, Local Union 271, Wildseed, Zola, Paly, camera, journal, settings and guide.\n",dev.name.UTF8String,frameNumber,dev.currentAllocatedSize/1e6,gpuSample.load());
 [NSApp terminate:self];
}
@end

int main(int argc,const char** argv){
 @autoreleasepool{
  auto app=NSApplication.sharedApplication;
  bool testing=[NSProcessInfo.processInfo.arguments containsObject:@"--self-test"];
  [app setActivationPolicy:testing?NSApplicationActivationPolicyAccessory:NSApplicationActivationPolicyRegular];
  Autumn* delegate=[Autumn new];app.delegate=delegate;
  [app run];
  (void)delegate;
 }
 return 0;
}
