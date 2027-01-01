#pragma once
#include "Game.hh"
namespace ui {
using Rect=NSRect;
using Point=NSPoint;
using C=NSColor*;
using Font=NSFont*;
using A=Action;
using P=Page;
static Rect box(double x,double y,double w,double h){return NSMakeRect(x,y,w,h);}
static Point pt(double x,double y){return NSMakePoint(x,y);}
static Rect inset(Rect r,double x,double y){return NSInsetRect(r,x,y);}
static double mx(Rect r){return NSMidX(r);}
static double my(Rect r){return NSMidY(r);}
static double nx(Rect r){return NSMaxX(r);}
static double ny(Rect r){return NSMaxY(r);}
static C ink(unsigned color,double a=1){
 return [NSColor colorWithSRGBRed:((color>>16)&255)/255. green:((color>>8)&255)/255. blue:(color&255)/255. alpha:a];
}
static Font sans(double size,CGFloat weight=NSFontWeightRegular){return [NSFont systemFontOfSize:size weight:weight];}
static Font title(double size,bool italic=false){
 NSString* name=italic?@"NewYorkMedium-Italic":@"NewYorkMedium-Regular";
 return [NSFont fontWithName:name size:size]?:[NSFont fontWithName:italic?@"Georgia-Italic":@"Georgia" size:size]?:sans(size,NSFontWeightMedium);
}
static Font bold(double size){return sans(size,NSFontWeightSemibold);}
static Font number(double size){return [NSFont monospacedDigitSystemFontOfSize:size weight:NSFontWeightMedium];}
static void save(){[NSGraphicsContext saveGraphicsState];}
static void restore(){[NSGraphicsContext restoreGraphicsState];}
static void soften(float radius,float off,float alpha){
 auto s=[NSShadow new];s.shadowColor=ink(0x100e07,alpha);s.shadowOffset=NSMakeSize(0,-off);s.shadowBlurRadius=radius;[s set];
}
static NSBezierPath* roundBox(Rect b,double radius){return [NSBezierPath bezierPathWithRoundedRect:b xRadius:radius yRadius:radius];}
static void fill(Rect b,double radius,C color,C outline=nil,float line=1){
 auto p=roundBox(b,radius);[color setFill];[p fill];
 if(outline){p.lineWidth=line;[outline setStroke];[p stroke];}
}
static void circle(double x,double y,double r,C color,C outline=nil,float line=1){fill(box(x-r,y-r,2*r,2*r),r,color,outline,line);}
static void line(Point a,Point b,C color,double w=1){
 NSBezierPath* p=[NSBezierPath bezierPath];[p moveToPoint:a];[p lineToPoint:b];p.lineWidth=w;p.lineCapStyle=NSLineCapStyleRound;[color setStroke];[p stroke];
}
static void gradient(Rect b,C start,C end){
 auto g=[[NSGradient alloc]initWithStartingColor:start endingColor:end];
 [g drawInRect:b angle:90];
}
static double length(NSString* s,Font f){return [s sizeWithAttributes:@{NSFontAttributeName:f}].width;}
static void label(NSString* s,Rect b,Font font,C color,int align=0,double tracking=0){
 if(!s||!font||b.size.width<=0)return;
 auto style=[NSMutableParagraphStyle new];
 style.alignment=align>0?NSTextAlignmentRight:align<0?NSTextAlignmentLeft:NSTextAlignmentCenter;
 style.lineBreakMode=NSLineBreakByTruncatingTail;
 NSDictionary* a=@{NSFontAttributeName:font,NSForegroundColorAttributeName:color,NSParagraphStyleAttributeName:style,NSKernAttributeName:@(tracking)};
 CGFloat h=[s sizeWithAttributes:a].height;
 [s drawInRect:box(b.origin.x,round((my(b)-h/2)*2)/2,b.size.width,h+2) withAttributes:a];
}
static void paragraph(NSString* s,Rect b,Font f,C c,double spacing=4){
 auto p=[NSMutableParagraphStyle new];p.lineSpacing=spacing;p.lineBreakMode=NSLineBreakByWordWrapping;
 [s drawInRect:b withAttributes:@{NSFontAttributeName:f,NSForegroundColorAttributeName:c,NSParagraphStyleAttributeName:p}];
}
static void image(NSImage* img,Rect frame,bool cover){
 if(!img||img.size.width<=0||img.size.height<=0)return;
 double rw=frame.size.width/img.size.width,rh=frame.size.height/img.size.height;
 auto ratio=cover?std::max(rw,rh):std::min(rw,rh);
 double w=img.size.width*ratio,h=img.size.height*ratio;
 save();NSRectClip(frame);
 [img drawInRect:box(mx(frame)-w*.5,my(frame)-h*.5,w,h) fromRect:NSZeroRect operation:NSCompositingOperationSourceOver fraction:1 respectFlipped:YES hints:@{NSImageHintInterpolation:@(NSImageInterpolationHigh)}];
 restore();
}
static void icon(NSString* name,double x,double y,double ptSize,C color){
 static NSCache* cache=[NSCache new];
 NSString* key=[NSString stringWithFormat:@"%@-%.1f-%@",name,ptSize,color];
 NSImage* img=[cache objectForKey:key];
 if(!img){
  auto symbol=[NSImage imageWithSystemSymbolName:name accessibilityDescription:nil];
  if(!symbol)symbol=[NSImage imageWithSystemSymbolName:@"circle" accessibilityDescription:nil];
  auto config=[NSImageSymbolConfiguration configurationWithPointSize:ptSize weight:NSFontWeightMedium];
  auto palette=[NSImageSymbolConfiguration configurationWithPaletteColors:@[color]];
  img=[symbol imageWithSymbolConfiguration:[config configurationByApplyingConfiguration:palette]];
  if(img)[cache setObject:img forKey:key];
 }
 double w=img.size.width,h=img.size.height;
 [img drawInRect:box(x-w*.5,y-h*.5,w,h) fromRect:NSZeroRect operation:NSCompositingOperationSourceOver fraction:1 respectFlipped:YES hints:nil];
}
static void leaf(double x,double y,double size,C color){
 save();auto t=[NSAffineTransform transform];[t translateXBy:x yBy:y];[t scaleBy:size/32];[t rotateByDegrees:-18];[t concat];
 auto shape=[NSBezierPath bezierPath];
 Point points[]={{0,-16},{2.7,-9.1},{5.5,-11.7},{4,-2.8},{8,-6.8},{8.9,-4.2},{14.5,-5.1},{13,-1.6},{16,-.1},{8,6.2},{9.2,9.2},{1,7.7},{1.3,15},{0,15.3},{-.8,7.7},{-9.2,9.2},{-8.1,6.2},{-16,-.1},{-13,-1.6},{-14.5,-5.1},{-8.9,-4.2},{-8,-6.8},{-4,-2.8},{-5.5,-11.7},{-2.7,-9.1}};
 [shape moveToPoint:points[0]];for(int i=1;i<25;i++)[shape lineToPoint:points[i]];
 [shape closePath];[color setFill];[shape fill];
 line(pt(0,7),pt(0,-8),ink(0x753720,.44),.84);line(pt(0,6),pt(8,-.52),ink(0x753720,.34),.7);line(pt(0,6),pt(-8,-.52),ink(0x753720,.34),.7);restore();
}
static NSString* meters(float d){
 if(d>=1000)return [NSString stringWithFormat:@"%.2f km",d*.001];
 return [NSString stringWithFormat:@"%.0f m",std::ceil(d)];
}
struct Hud {
 Game& game;City& city;Journal& journal;
 double w,h,now;Point cursor;
 Rect screen;
 C cream=ink(0xfff9eb),white=ink(0xfffef8),paper=ink(0xfcf8ed),dark=ink(0x232921),dim=ink(0x677063),moss=ink(0x254a3e),toast=ink(0xdb6836),pale=ink(0xefeadc),gold=ink(0xffbd61);
 A hover=A::none;int numberOver=-1;
 Hud(Game& g,Rect view,Point cursor):game(g),city(g.city),journal(g.journal),w(view.size.width),h(view.size.height),now(seconds()),cursor(cursor),screen(view){
  game.controls.clear();
 }
 bool hit(Rect r,A k,int n=0,NSString* desc=nil){
  game.controls.push_back({r,k,n,desc});
  if(NSPointInRect(cursor,r)){hover=k;numberOver=n;return true;}
  return false;
 }
 bool over(Rect r){return NSPointInRect(cursor,r);}
 void glass(Rect r,double radius,bool active=false,bool hover=false){
  save();soften(10,3,.156);
  fill(r,radius,active?cream:ink(hover?0x47463b:0x151b17,hover?.92:.733),active?ink(0xfffceb,.651):ink(0xfffbf0,hover?.41:.263),.76);
  restore();
 }
 void key(NSString* s,double x,double y,bool inverse=false,double W=21){
  C c=inverse?ink(0x24291c,.68):ink(0xfffcec,.853);
  Rect r=box(x-W/2,y-9,W,18);
  fill(r,4,inverse?ink(0x665f4d,.093):ink(0xffffff,.116),inverse?ink(0x413d2f,.206):ink(0xffffff,.226),.72);
  label(s,r,bold(10),c);
 }
 void roundButton(double x,double y,NSString* symbol,A k,NSString* desc,bool active=false,double d=39,int tag=0){
  Rect r=box(x-d*.5,y-d*.5,d,d);
  bool ho=hit(r,k,tag,desc);glass(r,d*.5,active,ho);icon(symbol,x,y,16.4,active?dark:white);
 }
 void disk(double x,double y,NSString* symbol,A k,int tag=0,bool warm=false,double d=34){
  Rect r=box(x-d*.5,y-d*.5,d,d);
  bool ho=hit(r,k,tag);
  fill(r,d*.5,ho?ink(0xe2dbcb):warm?ink(0xf1ebdf):cream,ink(0x403429,.111),.86);
  icon(symbol,x,y,14.6,dark);
 }
 void pill(Rect r,NSString* title,A k,NSString* symbol=nil,bool active=false,int tag=0){
  bool ho=hit(r,k,tag);
  fill(r,r.size.height*.5,active?(ho?ink(0x315d4e):moss):(ho?ink(0xddd7c6):pale));
  C c=active?cream:moss;
  auto f=bold(13);
  if(symbol)icon(symbol,mx(r)-length(title,f)*.5-8,my(r),13.7,c);
  r.origin.x+=symbol?12:0;r.size.width-=symbol?2:0;
  label(title,r,f,c);
 }
 void eyebrow(NSString* s,Rect r,C c,int alignment=-1){label(s.uppercaseString,r,bold(10.5),c,alignment,1.68);}
 #include "DiningHud.hh"
 NSString* transitStop(int id){
  switch(id){
   case 1:return @"University Circle";
   case 2:return @"Campus Oval";
   case 3:return @"Palo Alto";
   case 4:return @"California Avenue";
   default:return @"";
  }
 }
 void shuttleHud(){
  double x=w>1000?30:21,y=h-x-25;
  auto b=box(x,y-25,243,50);
  glass(b,25,false,false);
  bool train=city.shuttle>=3;
  circle(x+26,y,33,ink(train?0xb72d34:0x8d1e32));
  if(train)icon(@"tram.fill",x+26,y,17,white);
  else label(@"P",box(x+10,y-14,32,28),bold(17),white,0);
  NSString* title=train?@"Caltrain":@"Marguerite";
  if(city.trainCar)title=[NSString stringWithFormat:@"Car %d   ·   %@",city.trainCar,city.trainLevel];
  eyebrow(title,box(x+52,y-19,178,17),gold);
  label(transitStop(city.shuttle),box(x+51,y-4,185,20),bold(14.7),cream,-1);
  double width=253;
  b=box(w-x-width,y-21,width,42);
  glass(b,21,true,over(b));
  NSString* text=city.atPlatform?@"Get off here":@"Skip to stop";
  if(city.trainCar&&!city.third&&city.windowSeat)
   text=city.windowSeat==1?@"Window seat":@"Stand up";
  if(city.trainCar&&w>=832&&!city.third){
   NSString* tip=city.atTrainDoor?@"Walk out the open door":city.windowSeat==2?@"Move to stand up":
    [city.trainLevel isEqualToString:@"Landing"]?@"Turn to change levels":
    [city.trainLevel isEqualToString:@"Passage"]?@"Continue past the rail":
    city.atPlatform==city.shuttle?@"Exit through a lower door":@"Walk between cars";
   label(tip,box(w*.5-114,y-15,228,30),bold(13),cream,0);
  }
  hit(box(b.origin.x,b.origin.y,135,42),A::seat,0,text);
  key(@"Q",b.origin.x+23,y,true);
  label(text,box(b.origin.x+44,y-14,99,28),bold(12.6),dark,-1);
  line(pt(b.origin.x+137,y-10),pt(b.origin.x+137,y+10),ink(0x332810,.24));
  hit(box(b.origin.x+137,b.origin.y,116,42),A::perspective,0,@"Switch view   E");
  key(@"E",b.origin.x+161,y,true);
  label(city.third?(city.trainCar?@"Inside":@"Window"):@"Outside",box(b.origin.x+181,y-14,70,28),bold(12.6),dark,-1);
 }
 void keyboard(){
  auto& piano=game.piano;
  double step=std::clamp((w-292)/11.,20.,30.);
  double wide=11*step,bar=wide+258;
  double left=mx(screen)-bar*.5,y=h-105,x=left+116;
  // Key legends follow the home row, with the five black-key gaps
  // repeated at the octave. Draw sharps last for pointer hit testing.
  glass(box(left,y,bar,84),21);
  NSString* span=piano.octave==0?@"A0 – F1":piano.octave==7?@"C7 – C8":
    [NSString stringWithFormat:@"C%d – F%d",piano.octave,piano.octave+1];
  label(span,box(left+5,y+10,107,29),title(17),cream);
  for(int sign:{-1,1}){
   double dx=left+58+sign*20;
   bool enabled=sign<0?piano.octave>0:piano.octave<7;
   auto rect=box(dx-18,y+42,36,27);
   if(enabled){
    bool hover=hit(rect,A::octave,sign,sign<0?@"Down one octave":@"Up one octave");
    fill(rect,9,ink(0xffffff,hover?.266:.107),ink(0xffffff,.18),.7);
   }
   icon(sign<0?@"arrow.left":@"arrow.right",dx,y+55.5,12,enabled?cream:ink(0xffffff,.24));
  }
  for(bool sharp:{false,true}){
   int white=0;
   for(int i=0;i<Piano::count;i++){
    int index=piano.first()+i;
    bool black=Piano::black(index);
    double dx=x+step*white+(black?0:.5*step);
    if(!black)++white;
    if(black!=sharp)continue;
    double ww=black?.708*step:step-1.27;
    auto b=box(dx-ww*.5,y+12,ww,black?34:60);
    bool valid=Piano::valid(index),down=piano.pressed(index);
    bool ho=valid&&hit(b,A::pressKey,index);
    C surface=black?ink(ho?0x595649:0x262824):ho?ink(0xffe1b4):cream;
    if(!valid)surface=ink(black?0x242522:0xc9c5bb,.37);
    if(down)surface=gold;
    fill(b,black?3.3:4.2,surface,ink(0x231c15,.36),.93);
    if(valid){
     auto letter=[NSString stringWithFormat:@"%c",Piano::labels[i]];
     label(letter,box(dx-10,y+(black?23:50),20,20),bold(11),black&&!down?cream:dark);
    }
   }
  }
  x+=wide+12;
  bool muted=game.audio.muted;
  auto sustain=box(x,y+11,115,30);
  if(muted||piano.failed){
   if(muted)hit(sustain,A::mute,0,@"Turn on sound");
   fill(sustain,9,gold);
   label(muted?@"Unmute":@"No audio output",sustain,bold(11),dark);
  }else{
   bool ho=hit(sustain,A::pressKey,Piano::sustain);
   fill(sustain,9,piano.sustainDown()?gold:ink(0xffffff,ho?.21:.098),ink(0xffffff,.18),.7);
   auto color=piano.sustainDown()?dark:cream;
   label(@"Space   Pedal",sustain,bold(11.8),color);
  }
  auto up=box(x,y+45,115,29);
  if(hit(up,A::seat,0,@"Stand up   Q"))fill(up,9,ink(0xffffff,.146));
  label(@"Q   Stand up",up,bold(12),cream);
  double pad=w>1000?30:21;
  if(!game.hide){
   auto mode=box(w-pad-216,pad,216,41);
   glass(mode,21);
   hit(box(mode.origin.x,pad,112,41),A::perspective,0,@"Switch view   Tab");
   key(@"Tab",mode.origin.x+27,pad+21,false,32);
   label(city.third?@"Keys":@"Stage",box(mode.origin.x+47,pad,59,41),bold(12.3),cream);
   line(pt(w-pad-104,pad+10),pt(w-pad-104,pad+31),ink(0xffffff,.23));
   hit(box(w-pad-104,pad,104,41),A::camera,0,@"Camera   C");
   key(@"C",w-pad-82,pad+21);
   label(@"Photo",box(w-pad-69,pad,60,41),bold(12.3),cream);
  }
 }
 void walkHud(){
  if(game.hide)return;
  if(city.recital==2){keyboard();return;}
  if(city.shuttle){shuttleHud();return;}
  if(city.seated)return;
  double pad=w>1000?30:21,head=pad+19;
  bool full=w>1000;
  gradient(box(0,0,w,154),ink(0x0e130d,.554),ink(0x0c0f0e,0));
  gradient(box(0,h-127,w,127),ink(0x0c1009,0),ink(0x070907,.312));
  save();soften(4,1.5,.68);
  leaf(pad+15,head+1,30,gold);
  NSString* district=city.district;
  if([district isEqualToString:city.where]){
   if([city.where isEqualToString:@"San Francisquito Creek"])district=@"Creek bed";
   else if([city.where isEqualToString:@"Menlo Park"])district=@"San Mateo County";
   else district=@"Palo Alto";
  }
  eyebrow(district,box(pad+45,head-24,320,17),ink(0xffedc4));
  label(city.where,box(pad+44,head-8,std::max(240.,w-486.),35),title(w<930?24.5:28),white,-1,-.32);
  restore();
  double X=w-pad-19;
  roundButton(X,head,@"slider.horizontal.3",A::options,@"Field guide   /");X-=48;
  roundButton(X,head,game.audio.muted?@"speaker.slash":@"speaker.wave.2",A::mute,@"Sound   U");X-=48;
  roundButton(X,head,@"photo.on.rectangle.angled",A::book,@"Photo journal   J");
  if(game.mark)circle(X+14,head-12,4.3,gold,ink(0x211b10,.82),1.1);
  X-=48;
  roundButton(X,head,@"map",A::map,@"Street map   M");X-=48;
  int mode=game.renderer.mode;
  NSString* lamp=(@[@"sunrise",@"sun.max",@"sunset",@"moon.stars"])[mode];
  NSString* when=timesOfDay[mode].name;
  if(w>895){
   double ww=length(when,bold(12.5))+55;
   auto b=box(X+20-ww,head-19.5,ww,39);
   glass(b,20,false,hit(b,A::light,0,@"Change the light   T"));
   icon(lamp,b.origin.x+22,head,16,gold);
   label(when,box(b.origin.x+39,b.origin.y,ww-50,38.9),bold(12.5),cream,-1);
  }else roundButton(X,head,lamp,A::light,@"Change the light   T");
  double y=h-pad-21;
  bool bus=city.platform!=0;
  bool trail=city.goal>=0&&!bus&&!city.recital;
  bool movie=city.auditorium&&!trail,table=city.restaurant&&!trail,bench=(city.bench||table||bus)&&!trail;
  NSString* msg=movie?(city.auditorium>0?@"Watch Still October":@"Watch The Last Ridge"):table?[@"Order " stringByAppendingString:city.tableLocation]:bench?@"Take a seat":@"Walk to Paly";
  if(city.recital==1)msg=@"Play the grand piano";
  if(bus){
   bool train=city.platform>=3;
   auto dest=transitStop((train?7:3)-city.platform);
   if(train&&city.boarding)msg=[NSString stringWithFormat:@"Walk in or ride   ·   %@",dest];
   else msg=[NSString stringWithFormat:@"%@ %@   ·   %@",city.boarding?@"Board":@"Wait for",train?@"Caltrain":@"P",dest];
  }
  if(trail){
   NSString* destination=city.targets[city.goal][@"short"];
   msg=city.guiding?[NSString stringWithFormat:@"%@    %@",destination,meters(city.left)]:[NSString stringWithFormat:@"Resume to %@",destination];
  }
  auto f=bold(13);
  double ww=length(msg,f)+91+(trail?29:0);
  Rect guide=box(pad,y-21.5,ww,43);
  glass(guide,22,true,over(guide));
  hit(guide,(bench||movie)?A::seat:A::guide,0,city.recital?@"Play the grand piano   Q":bus?[msg stringByAppendingString:@"   Q"]:(bench||movie)?@"Take a seat   Q":city.guiding?@"Pause the walk":@"Follow the walking route");
  icon(city.recital?@"pianokeys":city.platform>=3?@"tram.fill":bus?@"bus.fill":movie?@"film":table?@"fork.knife":bench?@"chair":trail?(city.guiding?@"pause.fill":@"play.fill"):@"point.topleft.down.curvedto.point.bottomright.up",pad+23,y,15.4,moss);
  label(msg,box(pad+42,y-17,ww-46,34),f,dark,-1);
  key((bench||movie)?@"Q":@"G",nx(guide)-(trail?55:26),y,true);
  if(trail){
   auto x=nx(guide)-21;
   line(pt(x-14,y-11),pt(x-14,y+11),ink(0x332810,.143));
   icon(@"xmark",x+1,y,11.6,moss);
   hit(box(x-13,y-21,35,42),A::cancel,0,@"End the route   X");
   double m=ww-38;
   fill(box(pad+19,y+14,m,2.5),1.3,ink(0x413213,.188));
   fill(box(pad+19,y+14,m*sat(1-city.left/std::max(.1f,city.total)),2.5),1.3,toast);
  }
  roundButton(nx(guide)+32,y,@"bicycle",A::bike,@"Bicycle   B",game.bike,43);
  Rect camera=box(w-pad-136,y-21.5,136,43);
  roundButton(camera.origin.x-31,y,game.third?@"person.fill":@"eye",A::perspective,
              game.third?@"First person   E":@"Third person   E",false,43);
  glass(camera,22,false,hit(camera,A::camera,0,@"Open camera   C"));
  icon(@"camera",camera.origin.x+24,y,16.4,cream);
  label(@"Camera",box(camera.origin.x+42,y-14,65,28),bold(13),cream,-1);
  key(@"C",nx(camera)-24,y);
  if(full&&now<game.lessonUntil&&!trail){
   Rect tip=box(w*.5-174,y-19,348,38);
   glass(tip,19);
   label(@"WASD",box(tip.origin.x+17,y-13,47,26),bold(11.8),gold,-1,.49);
   label(@"Walk",box(tip.origin.x+64,y-13,38,26),sans(12.5),cream,-1);
   line(pt(tip.origin.x+109,y-7),pt(tip.origin.x+109,y+7),ink(0xffffff,.27));
   icon(@"cursorarrow.motionlines",tip.origin.x+131,y,13,gold);
   label(@"Drag to look",box(tip.origin.x+145,y-13,93,26),sans(12.5),cream,-1);
   line(pt(tip.origin.x+236,y-7),pt(tip.origin.x+236,y+7),ink(0xffffff,.27));
   label(@"SHIFT",box(tip.origin.x+254,y-13,43,26),bold(11.8),gold,-1,.49);
   label(@"Jog",box(tip.origin.x+297,y-13,36,26),sans(12.5),cream,-1);
  }
  if(game.locked)circle(w*.5,h*.5,1.81,ink(0xffffff,.745),ink(0x10150f,.36),1);
 }
 void cameraHud(){
  if(game.hide)return;
  double x=w*.075,y=h*.1,b=w-2*x,t=h-2*y;
  for(int j=1;j<3;j++){
   line(pt(x+j*b/3,y),pt(x+j*b/3,y+t),ink(0xffffff,.21),.81);
   line(pt(x,y+j*t/3),pt(x+b,y+j*t/3),ink(0xffffff,.21),.81);
  }
  for(int i=0;i<2;i++)for(int j=0;j<2;j++){
   auto a=pt(x+i*b,y+j*t);line(a,pt(a.x+24*(1-2*i),a.y),cream,1.65);line(a,pt(a.x,a.y+24*(1-2*j)),cream,1.65);
  }
  roundButton(44,44,@"xmark",A::back,@"Close camera   Esc",false,42);
  roundButton(w-44,44,@"photo.on.rectangle.angled",A::book,@"Photo journal   J",false,42);
  double k=w*.5,s=h-75;
  auto& lens=game.renderer.lens;
  // Match the two outer controls to the shutter. Leave the food and
  // the guest in the middle of the frame, clear of the camera controls.
  double side=w<800?18:34;
  auto aperture=box(side,s-19,214,38);
  glass(aperture,19);
  icon(@"camera.aperture",side+20,s,15,gold);
  for(int i=0;i<3;i++){
   Rect button=box(side+36+i*58.5,s-14.5,57.5,29);
   bool hot=hit(button,A::aperture,i,i==0?@"Keep the whole scene sharp   1":i==1?@"Use moderate depth of field   2":@"Use shallow depth of field   3");
   bool chosen=lens.aperture==i;
   if(chosen||hot)fill(button,14.5,chosen?cream:ink(0xffffff,.163));
   label(i==0?@"Deep":i==1?@"ƒ/5.6":@"ƒ/1.8",button,bold(12.2),chosen?dark:white);
  }
  if(lens.aperture){
   auto focus=box(side,s-61,146,34);
   auto hot=hit(focus,A::autoFocus,0,city.atTable()&&city.third?@"Focus on your character   0":@"Return to centre autofocus   0");
   glass(focus,17,false,hot);
   icon(lens.held?@"lock.fill":@"viewfinder",side+19,my(focus),13,gold);
   label(lens.held?@"Refocus":@"Click to focus",box(side+34,my(focus)-12,106,24),bold(12.5),cream,-1);
   if(lens.held)key(@"0",side+125,my(focus));
   if(game.focusMarkUntil>now){
    double size=22+5*std::max(0.,(game.focusMarkUntil-now-1.)*3);
    double px=lens.point.x*w,py=lens.point.y*h;
    save();soften(2,1,.76);
    for(int d:{-1,1})for(int r:{-1,1}){
     auto p=pt(px+d*size,py+r*size);
     line(p,pt(p.x-d*12,p.y),gold,1.66);
     line(p,pt(p.x,p.y-r*12),gold,1.66);
    }
    restore();
   }
  }
  if(city.atTable())roundButton(w-95,44,city.third?@"fork.knife":@"person.crop.square",A::perspective,city.third?@"View from your seat   E":@"Take a portrait   E",false,42);
  auto ext=box(w-214-side,s-19,214,38);
  auto over=hit(ext,A::streetView,0,@"Open this camera position in Google Maps   ⇧ V");
  glass(ext,19,false,over);
  icon(@"arrow.up.right.square",ext.origin.x+22,my(ext),15,gold);
  label(@"Google Street View",box(ext.origin.x+40,s-12,161,24),bold(13),cream,-1);
  auto r=box(k-118,23,236,41);glass(r,21);
  label([NSString stringWithFormat:@"%.1f×",Game::lens[game.zoomLevel]],r,number(14),cream);
  for(int d:{-1,1}){
   roundButton(k+94*d,43.5,d<0?@"minus":@"plus",d<0?A::zoomOut:A::zoomIn,d<0?@"Zoom out":@"Zoom in",false,32);
  }
  bool portrait=city.atTable()&&city.third;
  double sx=portrait?w-68:k,sy=portrait?h*.5:s;
  bool hold=hit(box(sx-38,sy-38,76,76),A::shutter,0,@"Save to journal   Space");
  circle(sx,sy,35,ink(0x100e09,.374),cream,2.4);
  circle(sx,sy,hold?25:28,hold?gold:white);
  save();soften(4,2,.86);eyebrow(portrait?@"Space":@"Space to save",box(sx-105,sy+39,210,23),cream,0);restore();
  if(city.subject>=0){
   NSString* title=city.places[city.subject][@"name"];
   double tw=length(title,bold(13))+52;
   auto b=box(76,27.5,std::min(tw,k-202),33);glass(b,17);
   icon([journal.seen containsIndex:city.subject]?@"checkmark.circle.fill":@"viewfinder",b.origin.x+19,my(b),13.3,gold);
   label(title,box(b.origin.x+34,b.origin.y,b.size.width-38,33),bold(13),white,-1);
  }
 }
 Rect modal(double width,double height){
  fill(screen,0,ink(0x131b17,.591));
  double W=std::min(width,w-60),H=std::min(height,h-54);
  auto b=box(round((w-W)/2),round((h-H)/2),W,H);
  save();soften(36,15,.34);fill(b,23,paper);restore();return b;
 }
 void resultRows(double left,double start,double usable,double end){
  Rect searchBox=box(left-5,start,usable+10,33);
  fill(searchBox,11,ink(0xfffdf6),ink(0xb9b7a5),.9);
  icon(@"magnifyingglass",left+12,start+16.5,13,moss);
  auto search=game.search;
  label(search.length?search:@"Type a name or address",box(left+27,start,usable-52,33),sans(13),search.length?dark:dim,-1);
  if(search.length){
   Rect erase=box(left+usable-25,start,30,33);
   bool on=hit(erase,A::clearFilter,0,@"Clear the search");
   circle(mx(erase),my(erase),8,on?toast:dim);
   icon(@"xmark",mx(erase),my(erase),9,white);
  }
  start+=40;
  auto scopes=@[@"All",@"Walk-ins",@"Sights"];
  auto lane=box(left-5,start,usable+10,29);
  fill(lane,11,ink(0xece8d9));
  for(int i=0;i<3;i++){
   double width=lane.size.width/3;
   auto tab=box(lane.origin.x+i*width,start,width,lane.size.height);
   bool current=int(game.scope)==i;
   bool hovered=hit(tab,A::scope,i);
   if(current||hovered)fill(inset(tab,1,1),10,current?moss:ink(0xe0dbc8));
   label(scopes[i],tab,bold(12),current?cream:dark);
  }
  start+=35;
  const int total=int(game.matches.size());
  if(!total){
   label(@"No matching places",box(left,start+15,usable,28),bold(15),dark);
   pill(box(left+9,start+55,usable-18,36),@"Clear search",A::clearFilter);
   return;
  }
  end-=39;
  int n=game.pageSize=std::max(1,int((end-start)/44));
  int idx=game.resultIndex();
  int first=idx/n*n,last=std::min(first+n,total);
  double lh=std::clamp((end-start)/n,36.,58.);
  for(int i=first;i<last;i++){
   int index=game.matches[i];
   NSDictionary* place=city.targets[index];
   double cy=start+(i-first+.5)*lh;
   Rect row=box(left-9,cy-lh*.5+1,usable+18,lh-2);
   bool selected=i==idx;
   bool on=hit(row,A::select,index);
   if(selected||on)fill(row,10,ink(selected?0xf6e4cf:0xf0ecdf));
   bool door=place[@"room"]!=nil;
   if(selected)circle(left+11,cy,10.5,toast);
   icon(door?@"door.left.hand.open":@"mappin.and.ellipse",left+11,cy,13,selected?white:on?toast:moss);
   label(place[@"name"],box(left+31,cy-18,usable-32,19),bold(13.5),dark,-1);
   label(place[@"street"],box(left+31,cy,usable-33,18),sans(11.75),dim,-1);
  }
  NSString* count=[NSString stringWithFormat:@"%d–%d of %d",first+1,last,total];
  label(count,box(left,end+7,usable,30),bold(12),dim);
  if(total>n){
   disk(left+11,end+22,@"chevron.left",A::select,game.matches[first?first-1:total-1],true,29);
   disk(left+usable-11,end+22,@"chevron.right",A::select,game.matches[last<total?last:0],true,29);
  }
 }
 void mapPage(){
  // The north edge now includes the creek. Keep the overview tall
  // enough to frame all the pins in a single view.
  auto outer=modal(std::clamp(308.+(h-54)*.775,790.,1032.),873);
  double W=outer.size.width,H=outer.size.height;
  double half=std::clamp(W*.349,286.,339.);
  Rect r=game.mapFrame=box(outer.origin.x,outer.origin.y,W-half,H);
  double cx=game.centerX,cz=game.centerZ,zoom=game.scale();
  auto project=[&](double x,double z){return pt(mx(r)+(x-cx)*zoom,my(r)+(z-cz)*zoom);};
  save();[roundBox(outer,23) addClip];NSRectClip(r);
  fill(r,0,ink(0xdcd5c4));
  auto sheet=game.mapSheet;
  auto origin=project(sheet.origin.x,sheet.origin.y);
  [game.paper drawInRect:box(origin.x,origin.y,sheet.size.width*zoom,sheet.size.height*zoom) fromRect:NSZeroRect operation:NSCompositingOperationSourceOver fraction:1 respectFlipped:YES hints:@{NSImageHintInterpolation:@(NSImageInterpolationHigh)}];
  for(NSArray* road in game.labels){
   bool district=road.count>=6;
   if(zoom<[road[4] doubleValue])continue;
   auto a=project([road[1] doubleValue],[road[2] doubleValue]);
   if(!NSPointInRect(a,inset(r,-130,-130)))continue;
   save();auto t=[NSAffineTransform transform];[t translateXBy:a.x yBy:a.y];[t rotateByRadians:[road[3] doubleValue]];[t concat];
   NSString* name=road[0];
   double m=district?(zoom<.42?9:11.5):(zoom<.8?10.4:11.8);
   bool major=[name isEqualToString:@"University Ave"];
   auto f=district||major?bold(m):sans(m,NSFontWeightMedium);
   auto shadow=[NSShadow new];shadow.shadowColor=ink(0xfffaed,.95);shadow.shadowBlurRadius=3;shadow.shadowOffset=NSZeroSize;[shadow set];
   label(name,box(-149,-11,298,22),f,ink(district?0x4a5745:major?0x915130:0x76705d),0,district?1.55:.22);
   restore();
  }
  bool searching=game.directory;
  bool current=game.destination==city.goal&&city.route.count>1&&(!searching||!game.matches.empty());
  NSArray* trail=current?city.route:(game.destination==8?game.walkLine:nil);
  if(trail){
   NSBezierPath* route=[NSBezierPath bezierPath];bool start=true;
   for(NSArray *q in trail){
    auto point=project([q[0] doubleValue],[q[1] doubleValue]);
    if(start)[route moveToPoint:point];else [route lineToPoint:point];
    start=false;
   }
   route.lineJoinStyle=NSLineJoinStyleRound;route.lineCapStyle=NSLineCapStyleRound;
   route.lineWidth=6;[cream setStroke];[route stroke];
   route.lineWidth=3.3;[toast setStroke];[route stroke];
  }
  const int stops=searching?int(game.matches.size()):int(city.places.count);
  auto index=[&](int j){return searching?game.matches[j]:j;};
  std::vector<Point> pins(stops);
  for(int j=0;j<stops;j++){
   NSDictionary* place=city.targets[index(j)];
   pins[j]=project([place[@"x"] floatValue],[place[@"z"] floatValue]);
  }
  auto here=project(city.p.x,city.p.z);
  float radius=zoom<.354?10.75:zoom<.5?11.75:13.4;
  if(searching)radius=zoom>3.7?8.4:6.6;
  for(int it=0;it<12;it++)for(int i=0;i<stops;i++)for(int j=i+1;j<=stops;j++){
   auto q=j==stops?here:pins[j];
   auto& p=pins[i];
   if(!searching&&j==stops&&index(i)==game.destination&&zoom>1.35)continue;
   double dx=p.x-q.x,dy=p.y-q.y,d=hypot(dx,dy);
   float size=j==stops?radius*2.27f:radius*2.4f;
   if(d>=size)continue;
   if(d==0){dx=0;dy=-1;d=1;}
   double e=(size-d)/d*(j==stops?1.f:.5f);
   p.x+=dx*e;p.y+=dy*e;
   if(j<stops){pins[j].x-=dx*e;pins[j].y-=dy*e;}
  }
  for(int j=0;j<stops;j++){
   auto p=pins[j];NSDictionary* spot=city.targets[index(j)];
   Point loc=project([spot[@"x"] floatValue],[spot[@"z"] floatValue]);
   if(hypot(loc.x-p.x,loc.y-p.y)>radius)line(p,loc,ink(0x544d39,.68),1.1);
   double m=radius;
   if(!NSPointInRect(p,inset(r,6,6)))continue;
   bool selected=index(j)==game.destination;
   bool on=hit(box(p.x-m-3,p.y-m-3,2*m+6,2*m+6),A::select,index(j),spot[@"name"]);
   if(searching){
    circle(p.x,p.y,m+(on||selected?1.95:0),selected?toast:moss,paper,1.7);
    if(selected||on)circle(p.x,p.y,2.78,white);
    continue;
   }
   save();soften(4,1.68,.32);circle(p.x,p.y,m+(on||selected?2.16:0),selected?toast:(on?ink(0x527364):moss),paper,2.3);restore();
   label(mapKey(j),box(p.x-m,p.y-m,2*m,2*m),bold(j>=campusIndex?10.4:12),white);
  }
  if(searching&&stops){
   int current=game.resultIndex();
   auto pin=pins[current];
   NSString* name=city.targets[game.destination][@"name"];
   const auto font=bold(12.5);
   double width=length(name,font)+24;
   // Try above and below before putting a label over another pin.
   for(auto [ax,ay]:{std::pair<int,int>{0,-1},{0,1},{1,0},{-1,0},{1,-1},{-1,-1},{1,1},{-1,1}}){
    auto x=pin.x+ax*(width*.5+15),y=pin.y+ay*30;
    auto b=box(x-.5*width,y-13,width,26);
    if(!NSContainsRect(inset(r,13,32),b)||!NSPointInRect(pin,r)||nx(b)>nx(r)-54&&y<r.origin.y+191)continue;
    auto pad=inset(b,-radius-3,-radius-3);
    bool covered=NSPointInRect(here,pad);
    for(int j=0;j<stops;j++)if(j!=current&&NSPointInRect(pins[j],pad)){covered=true;break;}
    if(covered)continue;
    save();soften(5,2,.21);fill(b,13,moss);restore();
    label(name,b,font,white);break;
   }
  }
  if(NSPointInRect(here,r)){
   save();soften(6,1.59,.43);circle(here.x,here.y,10.5,ink(0x356e91),cream,2.5);restore();
   NSBezierPath* dir=[NSBezierPath bezierPath];
   for(auto [v,a]:{std::pair<double,double>{18,0},{7,.56},{7,-.56}}){
    auto q=pt(here.x+v*cos(city.p.a+a),here.y+v*sin(city.p.a+a));
    if(a==0)[dir moveToPoint:q];else [dir lineToPoint:q];
   }
   [dir closePath];[ink(0x356e91) setFill];[dir fill];circle(here.x,here.y,3.23,white);
  }
  double x=r.origin.x+33,y=r.origin.y+36;
  circle(x,y,20,cream,ink(0x69593a,.18),.8);
  line(pt(x-8,y+7),pt(x+8,y-6),moss,1.8);
  line(pt(x+1,y-5),pt(x+8,y-6),toast,3);
  line(pt(x+8,y-6),pt(x+6,y+.85),toast,3);
  label(@"N",box(x+5,y-31,25,17),bold(10),moss);
  int ii=0;
  for(NSArray* item:@[@[@"plus",@(int(A::mapIn))],@[@"minus",@(int(A::mapOut))],@[@"location",@(int(A::locate))],@[@"arrow.up.left.and.arrow.down.right",@(int(A::fit))]]){
   disk(nx(r)-31,r.origin.y+33+ii++*41,item[0],A([item[1] intValue]),0,false,34);
  }
  fill(box(r.origin.x,ny(r)-24,r.size.width,24),0,ink(0xfff9ed,.813));
  label(@"Stanford Open Campus Map   ·   © OpenStreetMap contributors   ·   City of Palo Alto",box(r.origin.x+13,ny(r)-24,r.size.width-90,24),sans(10),dim,-1);
  double metersPer=zoom>2?20:zoom>1?50:100;
  if(metersPer*zoom>103)metersPer*=.5;
  x=nx(r)-14-metersPer*zoom;y=ny(r)-9;
  line(pt(x,y),pt(nx(r)-14,y),moss,1.5);
  label([NSString stringWithFormat:@"%.0f m",metersPer],box(x-10,y-14,metersPer*zoom+20,15),bold(8.8),moss);
  restore();
  double left=nx(r)+23,top=outer.origin.y,usable=half-46;
  auto closeX=nx(outer)-30;
  disk(closeX,top+30,@"xmark",A::back,0,true,31);
  eyebrow(game.jumping?@"Preparing streets":@"Walking map",box(left,top+20,usable-40,14),toast);
  label(searching?@"Explore":campusStop(game.destination)?@"Stanford":@"Palo Alto",box(left-1,top+38,usable-108,38),title(31),dark,-1,-.46);
  Rect swap=box(left+usable-104,top+44,106,29);
  bool toggle=hit(swap,A::directory,0,@"Search places or return to landmarks   Tab");
  fill(swap,15,toggle?ink(0xd9e0cc):ink(0xe4e9d9));
  key(@"tab",swap.origin.x+19,my(swap),true,26);
  label(searching?@"Landmarks":@"Explore",box(swap.origin.x+32,top+44,69,29),bold(11.85),moss);
  double bottom=ny(outer)-17;
  double bh=H<566?36:41;
  double start=top+(H<600?83:92),end=bottom-2*bh-24;
  if(searching){
   resultRows(left,start,usable,end);
   if(!stops)return;
  }else{
  int startAt=0,last=stops;
  if(game.extended()||(end-start)/stops<23.5){
   int next=game.destination/placesPerGroup;
   startAt=next*placesPerGroup;last=std::min(startAt+placesPerGroup,stops);
   auto labels=groupLabels();
   int pages=game.placeGroups();
   for(int j=0;j<pages;j++){
    int first=j*placesPerGroup;
    double width=(usable+14)/pages;
    Rect tab=box(left-5+j*width,start,width-4,26);
    bool on=hit(tab,A::select,first,@"Select the first place in this group");
    fill(tab,8,j==next?moss:ink(on?0xe7dfcf:0xefe8d9));
    NSString* range=labels[j];
    label(range,tab,bold(tab.size.width<61?10.4:12),j==next?white:dark);
   }
   start+=33;
  }
  double lh=std::min(66.,(end-start)/(last-startAt));
  for(int i=startAt;i<last;i++){
   NSDictionary* place=city.places[i];double cy=start+(i-startAt+.5)*lh;
   Rect row=box(left-9,cy-lh*.5+1,usable+18,lh-2);
   bool selected=i==game.destination;
   bool on=hit(row,A::select,i,lh<49?place[@"street"]:nil);
   if(selected||on)fill(row,9,ink(selected?0xf6e4cf:0xf0ecdf));
   circle(left+13,cy,std::min(11.5,lh*.402),selected?toast:moss);
   label(mapKey(i),box(left,cy-12,26,24),bold(i>=campusIndex?10:11.6),cream);
   bool sub=lh>=49;
   label(place[@"name"],box(left+37,cy-(sub?18:12),usable-54,24),bold(lh<24?12.:13.5),dark,-1);
   if(sub)label(place[@"street"],box(left+37,cy+2,usable-53,18),sans(11.5),dim,-1);
   if([journal.seen containsIndex:i])icon(@"checkmark.circle.fill",left+usable-6,cy,13.6,moss);
   else if(selected)icon(@"chevron.right",left+usable-6,cy,11,toast);
  }
  }
  NSString* primary=game.destination==8?@"Walk to Paly":@"Walk here";
  if(game.destination==city.goal)primary=city.guiding?@"Pause the walk":@"Resume the walk";
  pill(box(left,bottom-2*bh-8,usable,bh),primary,A::route,@"figure.walk",true);
  auto jump=box(left,bottom-bh,usable,bh);
  if(game.jumping&&city.next){
   auto& visit=*city.next;
   double progress=double(visit.complete.load())/std::max(size_t(1),visit.missing.size());
   pill(jump,[NSString stringWithFormat:@"Cancel  ·  %.0f%%",100*progress],A::jump,@"xmark.circle");
   save();[roundBox(jump,bh*.5) addClip];
   fill(box(left,bottom-4,usable*progress,4),0,toast);
   restore();
  }else pill(jump,@"Go there now",A::jump,@"mappin.and.ellipse");
  key(@"↵",left+usable-26,bottom-1.5*bh-8);
  if(usable>=237)key(@"space",left+usable-33,bottom-.5*bh,true,39);
 }
 NSArray<NSString*>* groupLabels(){
  static NSArray* names=@[@"Town I",@"Town II",@"Stanford",@"South"];
  return [names subarrayWithRange:NSMakeRange(0,game.placeGroups())];
 }
 void journalPage(){
  bool list=game.page==P::places;
  auto b=modal(list?964:908,list?772:667);double X=b.origin.x+34,Y=b.origin.y,W=b.size.width-68,H=b.size.height;
  disk(nx(b)-32,Y+32,@"xmark",A::back,0,true);
  eyebrow(@"Palo Alto in Autumn",box(X,Y+23,W-70,16),toast);
  label(@"Photo journal",box(X-1,Y+41,W-165,43),title(34),dark,-1,-.59);
  const int stops=int(city.places.count);
  NSString* n=[NSString stringWithFormat:@"%lu of %d places",journal.seen.count,stops];
  label(n,box(X+W-240,Y+49,202,31),bold(13.3),moss,1);
  pill(box(X,Y+94,117,33),@"My photos",A::photos,nil,!list);
  pill(box(X+125,Y+94,104,33),@"Places",A::places,nil,list);
  if(!list&&journal.entries.count)disk(X+W-16,Y+110,@"folder",A::reveal,0,true,32);
  double top=Y+144,bottom=ny(b)-27;
  if(list){
   // Use the same groups as the map. At the minimum window height all
   // sixteen stops still have room for an address and a full hit target.
   const int group=game.placeGroup,first=group*placesPerGroup;
   const int count=std::min(placesPerGroup,stops-first);
   const double tabs=game.placeGroups()*99.;
   segment(box(X+W-tabs,Y+94,tabs,33),groupLabels(),A::placeGroup,group);
   const bool hints=count<=8;
   int rows=hints?count:(count+1)/2;
   double dh=std::min(hints?98.:78.,(bottom-top)/rows);
   for(int j=0;j<count;j++){
    int i=first+j,c=j/rows,r=j%rows;
    double x=X+c*(W+18)*.5,y=top+r*dh,width=hints?W:(W-18)*.5;
    NSDictionary* spot=city.places[i];bool unlocked=[journal.seen containsIndex:i];
    double gap=dh>=37?5:3;
    Rect a=box(x,y,width,dh-gap);
    bool on=hit(a,A::viewSpot,i,spot[@"note"]);
    fill(a,9,on?ink(0xe6e0d2):ink(0xf3eee2));
    const bool street=dh>=40;
    const double column=hints?std::min(328.,width*.445):width;
    double rad=std::min(12.,a.size.height*.408);
    circle(x+22,my(a),rad,unlocked?moss:ink(0xe4dbcc));
    label(mapKey(i),box(x+9,my(a)-11,26,22),bold(rad>11?12:10.8),unlocked?cream:moss);
    label(spot[@"name"],box(x+44,my(a)-(street?17:10),column-78,street?18:20),bold(13.5),dark,-1);
    if(street)label(spot[@"street"],box(x+44,my(a)+1,column-78,15),sans(11.4),dim,-1);
    if(hints&&spot[@"note"])paragraph(spot[@"note"],box(x+column,my(a)-16,width-column-46,42),sans(12.8),dim,2.3);
    if(unlocked)icon(@"checkmark.circle.fill",nx(a)-17,my(a),14,moss);
    else if(on)icon(@"map",nx(a)-17,my(a),13,moss);
   }
   return;
  }
  if(!journal.entries.count){
   double y=(top+bottom)*.5-35;
   circle(mx(b),y-51,36,pale);icon(@"camera",mx(b),y-51,29,moss);
   label(@"A walk in photographs",box(X,y-1,W,42),title(27),dark);
   label(@"Use C to frame a shot, then press Space to save it here.",box(X,y+45,W,26),sans(14),dim);
   pill(box(mx(b)-93,y+96,186,40),@"Find a place",A::places,@"map",true);return;
  }
  bool pages=journal.entries.count>6;
  double tw=(W-36)/3,th=(bottom-top-(pages?47:0)-16)/2;
  for(int j=0;j<6;j++){
   int i=j+game.photoPage*6;if(i>=journal.entries.count)break;
   NSDictionary *item=journal.entries[i];
   Rect frame=box(X+(j%3)*(tw+18),top+(j/3)*(th+16),tw,th);
   bool warm=hit(frame,A::open,i);
   save();soften(8,3,warm?.28:.103);fill(frame,9,white,ink(0x5e4a24,.107),.64);restore();
   Rect photo=box(frame.origin.x+7,frame.origin.y+7,tw-14,th-45);
   save();[roundBox(photo,5) addClip];image(journal.photo(item[@"name"]),photo,true);restore();
   label(item[@"title"],box(photo.origin.x+4,ny(photo)+3,tw-41,32),title(14.5),dark,-1);
   if([item[@"id"] intValue]>=0)leaf(nx(photo)-12,ny(photo)+18,13.3,toast);
  }
  if(pages){
   double y=bottom-11;
   if(game.photoPage>0)disk(mx(b)-70,y,@"chevron.left",A::prevPage,0,true,30);
   label([NSString stringWithFormat:@"%d / %lu",game.photoPage+1,(journal.entries.count+5)/6],box(mx(b)-50,y-14,100,28),number(12.6),dim);
   if((game.photoPage+1)*6<journal.entries.count)disk(mx(b)+70,y,@"chevron.right",A::nextPage,0,true,30);
  }
 }
 void printPage(){
  fill(screen,0,ink(0x10130f,.91));
  auto b=box(66,54,w-132,h-154);
  NSImage* par=journal.photo(journal.selected,true);
  image(par,b,false);
  disk(w-37,37,@"xmark",A::back);
  auto item=journal.selection();double y=h-53;
  pill(box(49,y-20,121,40),@"Journal",A::back,@"arrow.left");
  label(item[@"title"],box(193,y-27,w-497,31),title(22),cream,-1);
  label(Journal::caption(item),box(194,y+5,w-500,21),sans(12),cream,-1);
  disk(w-240,y,@"trash",A::trash,0,false,39);
  pill(box(w-205,y-20,154,40),@"Save a copy",A::share,@"square.and.arrow.down");
 }
 void segment(Rect r,NSArray<NSString*>* items,A action,int selected,int* values=nullptr){
  double s=r.size.width/items.count;
  fill(r,10,ink(0xeee8da));
  for(int i=0;i<items.count;i++){
   Rect q=box(r.origin.x+i*s,r.origin.y,s,r.size.height);
   bool on=hit(q,action,values?values[i]:i);
   if(i==selected||on)fill(inset(q,2.3,2.3),8,i==selected?moss:ink(0xe1daca));
   label(items[i],q,bold(11.9),i==selected?cream:dim);
  }
 }
 void adjust(Rect r,A a,NSString* value,int amount){
  fill(r,10,ink(0xeee8da));
  double w=30;
  label(value,r,number(13.2),moss);
  for(int i:{-1,1}){
   double x=mx(r)+i*(r.size.width*.5-18);
   if(hit(box(x-w/2,my(r)-15,w,30),a,amount*i))circle(x,my(r),13.5,ink(0xddd4bf));
   icon(i<0?@"minus":@"plus",x,my(r),12.25,moss);
  }
 }
 void options(){
  auto b=modal(897,596);
  double x=b.origin.x+32,y=b.origin.y+27,W=b.size.width-64,H=b.size.height-54;
  disk(nx(b)-32,y+6,@"xmark",A::back,0,true,33);
  eyebrow(@"Palo Alto in Autumn",box(x,y,W-38,16),toast);
  label(@"Field guide",box(x-1,y+20,W-45,42),title(34),dark,-1);
  double a=y+81,bottom=y+H-65;
  double split=W*.398;
  line(pt(x+split,a),pt(x+split,bottom),ink(0x766953,.219),.91);
  NSArray* guide=@[@[@"Walk or strafe",@"W A S D"],@[@"Look around",@"Drag  /  ← →"],@[@"Switch view",@"E"],@[@"Capture mouse",@"Double-click"],@[@"Jog",@"Shift"],@[@"Bicycle",@"B"],@[@"Sit, stand or ride",@"Q"],@[@"Guide or stop",@"G   X"],@[@"Street map",@"M"],@[@"Camera and zoom",@"C   −   +"],@[@"Take a photo",@"Space"],@[@"Street View ↗",@"Shift  V"],@[@"Photo journal",@"J"],@[@"Light and sound",@"T   U"],@[@"Hide controls",@"H"],@[@"Full screen",@"F"]];
  double dy=(bottom-a)/guide.count;
  int i=0;
  for(NSArray* key in guide){
   double k=a+(i+.5)*dy;
   label(key[0],box(x,k-12,split-88,24),sans(13),dark,-1);
   label(key[1],box(x+split-140,k-12,114,24),bold(12.1),dim,1);
   i++;
  }
  double left=x+split+25,R=x+W,row=(bottom-a)/9;
  NSArray* names=@[@"Light",@"Graphics",@"Resolution",@"Frame limit",@"Field of view",@"Sound",@"Motion",@"Guided pace",@"Frame times"];
  for(int i=0;i<9;i++){
   double cy=a+(i+.5)*row;
   label(names[i],box(left,cy-14,109,28),bold(13.2),dark,-1);
   auto r=box(left+110,cy-16.8,R-left-110,33.6);
   if(i==0)segment(r,@[@"Morning",@"Late",@"Golden",@"Blue"],A::time,game.renderer.mode);
   if(i==1)segment(r,@[@"Fast",@"High",@"Ultra",@"Cinema"],A::graphics,game.renderer.quality);
   if(i==2)segment(r,@[@"Smooth",@"MetalFX",@"Native"],A::resolution,game.resolution);
   if(i==3){int v[]={60,120};segment(r,@[@"60 fps",@"120 fps"],A::framerate,game.cap==120,v);}
   if(i==4)adjust(r,A::angle,[NSString stringWithFormat:@"%.0f°",game.fov],2);
   if(i==5){
    disk(r.origin.x+14,cy,game.audio.muted?@"speaker.slash":@"speaker.wave.2",A::mute,0,true,30);
    r.origin.x+=41;r.size.width-=41;
    adjust(r,A::vol,game.audio.muted?@"Muted":[NSString stringWithFormat:@"%.0f%%",game.audio.volume*100],1);
   }
   if(i==6)segment(r,@[@"Natural",@"Reduced"],A::steady,game.steady);
   if(i==7)segment(r,@[@"Walk",@"Brisk",@"Jog"],A::pace,game.pace);
   if(i==8)segment(r,@[@"Hidden",@"Visible"],A::performance,game.diagnostics);
  }
  line(pt(x,y+H-51),pt(R,y+H-51),ink(0x272710,.132));
  pill(box(x,y+H-37,165,38),@"About the model",A::credits,@"info.circle");
  pill(box(R-372,y+H-37,206,38),@"Back to University",A::reset,@"arrow.counterclockwise");
  pill(box(R-154,y+H-37,154,38),@"Continue",A::back,@"play.fill",true);
 }
 void credits(){
  auto b=modal(638,497);double x=b.origin.x+39,y=b.origin.y+33,W=b.size.width-78;
  disk(nx(b)-31,y,@"xmark",A::back,0,true,31);
  eyebrow(@"About this walk",box(x,y,W,17),toast);
  label(@"Palo Alto in Autumn",box(x,y+27,W,39),title(30),dark,-1);
  paragraph(@"From the Stanford Theatre, follow the guide down tree-lined streets, along the brick paths of Heritage Park and past the HP Garage. Take the Embarcadero underpass to the Paly tower.",box(x,y+89,W,84),sans(14.4),dark,4.3);
  paragraph(@"This model combines city streets, building footprints, a public tree inventory and aerial elevation data from different years. Architectural details, shop interiors, planting and activity are artistic reconstructions. The route is designed for the game.",box(x,y+176,W,112),sans(14.4),dark,4.3);
  paragraph(@"Palo Alto Open GIS   ·   USGS 3DEP   ·   Poly Haven   ·   ambientCG\nContains data from the Stanford Open Campus Map and © OpenStreetMap contributors, ODbL 1.0.   https://www.openstreetmap.org/copyright\nChurch mosaic photograph by Carol M. Highsmith, Library of Congress.",box(x,y+288,W,101),sans(12.3),dim,3.5);
  pill(box(x,ny(b)-68,171,40),@"Field guide",A::back,@"arrow.left",true);
 }
 void draw(){
  if(game.page==P::map)mapPage();
  else if(game.page==P::journal||game.page==P::places)journalPage();
  else if(game.page==P::guide)options();
  else if(game.page==P::about)credits();
  else if(game.page==P::photo)printPage();
  else{
   if(game.camera)cameraHud();else if(city.atTable())dinner();else walkHud();
   if(!game.hide&&now<game.toastUntil&&game.toastText.length){
    double width=length(game.toastText,bold(13.2))+38;
    Rect b=box(mx(screen)-width*.5,(city.atTable()||city.recital==2)?h-148:city.seated?h-73:game.camera?92:101,width,37.5);
    glass(b,19);label(game.toastText,b,bold(13.2),cream);
   }
   if(game.diagnostics&&!game.hide){
    auto& r=game.renderer;
    NSString* pixels=r.width==r.resolveW?[NSString stringWithFormat:@"%d × %d",r.width,r.height]:
      [NSString stringWithFormat:@"%d × %d → %d × %d",r.width,r.height,r.resolveW,r.resolveH];
    NSString* stats=[NSString stringWithFormat:@"%.0f fps   ·   GPU %.1f ms   ·   %@   ·   %.2f M triangles   ·   %@",
     game.fps,game.gpuMs,pixels,r.triangles*.000001,r.quality>2?@"Cinema · RT + GI":r.quality>0?@"RT":@"Raster"];
    auto b=box(24,h-123,length(stats,number(11.7))+24,26);
    glass(b,8);label(stats,b,number(11.7),cream);
   }
   if(game.flashUntil>now)fill(screen,0,ink(0xfffcf7,(game.flashUntil-now)*3.14));
  }
  if(hover!=A::none){
   for(auto i=game.controls.rbegin();i!=game.controls.rend();++i)if(i->key==hover&&i->tag==numberOver&&i->tip&&over(i->rect)){
    double tw=std::min(w-28.,length(i->tip,bold(11.7))+21);
    auto b=box(std::clamp(mx(i->rect)-tw/2,14.,w-14-tw),my(i->rect)>h/2?i->rect.origin.y-36:ny(i->rect)+9,tw,27);
    fill(b,8,ink(0x161c19,.921));label(i->tip,b,bold(11.7),cream);break;
   }
  }
 }
};
}
