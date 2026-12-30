// Measure when frames reach the desktop, including the actual UI and
// display link. Use a private game session, do not activate or take input.
#define main gameApplicationMain
#include "../mac/Main.mm"
#undef main

static void verify(bool ok,const char* problem){
 if(!ok){fprintf(stderr,"Presentation check failed, %s\n",problem);std::exit(1);}
}
struct Timing{
 struct Sample{double start,end;};
 vector<Sample> times;
 int width=0,height=0,rate=0;
 void report(const char* name){
  verify(times.size()>20,"Missing display callbacks");
  vector<double> gap,error,delay;
  int late=0;
  for(size_t i=1;i<times.size();++i){
   Sample p=times[i-1],q=times[i];
   double dt=(q.end-p.end)*1000;
   late+=dt>1250./rate;
   gap.push_back(dt);delay.push_back(1000*(q.end-q.start));
   error.push_back(fabs(dt-1000*(q.start-p.start)));
  }
  for(auto* a:{&gap,&delay,&error})std::sort(a->begin(),a->end());
  size_t j=gap.size()*95/100;
  printf("%s   %dx%d   %zu frames at %.2f fps   %d late   p95/worst %.2f/%.2f ms   p95 interval error %.2f ms   median draw to display %.2f ms\n",
   name,width,height,times.size(),gap.size()/(times.back().end-times.front().end),late,gap[j],gap.back(),error[j],delay[gap.size()/2]);
 }
};
@interface TimingWindow:Autumn{
 Timing scenes[4];
 double phase;
 int scene;
 float duration;
 NSSize original;
}
@end
@implementation TimingWindow
- (NSString*)resources{return [NSURL fileURLWithPath:@"build/ready"].path;}
- (void)failMessage:(NSString*)message{verify(false,message.UTF8String);}
- (void)runChecks{
 verify(testing&&game->test,"Wrong save folder");
 testing=false; // Keep the isolated game but use the interactive frame path.
 window.ignoresMouseEvents=YES;window.hasShadow=NO;
 auto visible=NSScreen.mainScreen.visibleFrame.size;
 double width=std::min(1470.,visible.width*.906);
 original=NSMakeSize(width,std::min(width*.636,visible.height*.866));
 [window setContentSize:original];[window center];[window orderFront:nil];
 duration=getenv("AUTUMN_SECONDS")?std::clamp(atof(getenv("AUTUMN_SECONDS")),2.,35.):10.;
 int quality=getenv("AUTUMN_QUALITY")?atoi(getenv("AUTUMN_QUALITY")):3;
 game->renderer.setQuality(std::clamp(quality,0,3));
 game->cap=60;game->third=true;
 [self setupDisplay];[self state:true];
 verify(display&&!display.paused,"Display link did not start");
 scene=0;phase=0;
}
- (void)report{
 int i=0;
 for(const char* label:{"Theatre","University bike","Smaller window","Frost after resume"})scenes[i++].report(label);
 verify(scenes[1].width>scenes[2].width,"Drawable did not resize");
 verify(scenes[0].width==scenes[3].width,"Did not restore the drawable");
 verify(scenes[2].rate==120&&scenes[3].rate==60,"Display rate did not switch back");
 [NSApp terminate:nil];
}
- (void)metalDisplayLink:(CAMetalDisplayLink*)link needsUpdate:(CAMetalDisplayLinkUpdate*)update{
 @autoreleasepool{
  if(link.paused||scene>=4)return;
  double now=seconds();
  if(!phase)phase=now;
  double t=now-phase;
  if(t>duration+1.5){
   ++scene;phase=0;
   if(scene==1){
    game->bike=true;game->walk(4);verify(game->city.guiding,"Ride did not start");
   }else if(scene==2){
    [window setContentSize:NSMakeSize(original.width*.83,original.height*.83)];
    game->action(A::framerate,120);
   }else if(scene==3){
    [self state:false];verify(link.paused,"Lost focus but link kept running");
    int count=frameNumber;
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,NSEC_PER_SEC/3),dispatch_get_main_queue(),^{
     verify(count==self->frameNumber,"Drew frames while inactive");
     [self->window setContentSize:self->original];
     self->game->action(A::framerate,60);
     self->game->bike=false;self->game->go(44);
     [self state:true];verify(!self->display.paused,"Could not resume");
    });
   }else{
    [self state:false];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,NSEC_PER_SEC/3),dispatch_get_main_queue(),^{[self report];});
   }
   return;
  }
  if(scene==0||scene==3){
   double prev=std::max(0.,lastTime-phase);
   game->lookX+=2.33*(sin(t*1.114)-sin(prev*1.114));
   game->lookY+=.145*(cos(t*1.114)-cos(prev*1.114));
  }
  if(t>1.5){
   int index=scene;
   auto& m=scenes[index];
   auto tex=update.drawable.texture;
   m.width=int(tex.width);m.height=int(tex.height);m.rate=displayRate;
   auto actual=[view convertRectToBacking:view.bounds].size;
   verify(m.width==int(actual.width)&&m.height==int(actual.height),"Frame does not fit window");
   [update.drawable addPresentedHandler:^(id<MTLDrawable> frame){
    double end=frame.presentedTime;
    if(end>0)dispatch_async(dispatch_get_main_queue(),^{self->scenes[index].times.push_back({now,end});});
   }];
  }
  [super metalDisplayLink:link needsUpdate:update];
 }
}
@end
int main(int argc,const char** argv){
 @autoreleasepool{
  verify(argc==2&&!strcmp(argv[1],"--self-test"),"Pass --self-test for an isolated game");
  auto app=NSApplication.sharedApplication;
  [app setActivationPolicy:NSApplicationActivationPolicyAccessory];
  TimingWindow* window=[TimingWindow new];app.delegate=window;
  dispatch_after(dispatch_time(DISPATCH_TIME_NOW,NSEC_PER_SEC*210),dispatch_get_main_queue(),^{verify(false,"Display timed out");});
  [app run];(void)window;
 }
 return 0;
}
