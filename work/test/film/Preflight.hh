#pragma once
// Optional tests of the real capture path. Replay every input and update
// dynamic geometry even when we skip writing the frame. In particular,
// the crowd can alter where the bicycle is several shots into a roll.
struct FilmCheck {
 FILE *records=nullptr;
 NSString* directory;
 NSMutableIndexSet *selection=nil,*retakes=nil;
 bool skipped=false;
 float3 loaded={1e6f,0,0};
 struct Gaps{
  float body=99,wheel=99,eye=99,view=99;
  float car=99,coach=99;
  int person=-1;
 } gaps;
 struct Bounds{
  float3 lo={1e6f,1e6f,1e6f},hi=-lo;
 };
 std::unordered_map<int,Bounds> vehicles;
 FilmCheck(NSDictionary* env){
  if([env[@"AUTUMN_FILM_TRACE"] boolValue])records=stdout;
  NSString* report=env[@"AUTUMN_FILM_REPORT"];
  if(report.length){
   if(records||[env[@"AUTUMN_FILM_STILLS"] length])
    fail(@"Use AUTUMN_FILM_REPORT only during video capture.");
   records=fopen(report.fileSystemRepresentation,"wx");
   if(!records)fail(@"Use a new writable filename for AUTUMN_FILM_REPORT.");
  }
  NSString* retake=env[@"AUTUMN_FILM_TAKES"];
  if(retake.length){
   if(!report.length)fail(@"A retake needs a fresh AUTUMN_FILM_REPORT.");
   retakes=[NSMutableIndexSet indexSet];
   for(NSString* item in [retake componentsSeparatedByString:@","]){
    NSScanner* number=[NSScanner scannerWithString:item];
    int index;
    if(![number scanInt:&index]||!number.isAtEnd||index<1)
     fail(@"Use positive shot numbers in AUTUMN_FILM_TAKES.");
    [retakes addIndex:index];
   }
  }
  NSString* list=env[@"AUTUMN_FILM_STILLS"];
  if(!list.length)return;
  directory=env[@"AUTUMN_SCREENSHOTS"];
  BOOL folder=NO;
  if(!directory.length||![NSFileManager.defaultManager fileExistsAtPath:directory isDirectory:&folder]||!folder)
   fail(@"Set AUTUMN_SCREENSHOTS to a directory for the contact sheet.");
  if([list isEqualToString:@"1"])return;
  selection=[NSMutableIndexSet indexSet];
  for(NSString* item in [list componentsSeparatedByString:@","]){
   NSScanner* number=[NSScanner scannerWithString:item];
   int index;
   if(![number scanInt:&index]||!number.isAtEnd||index<0)fail(@"Invalid still frame.");
   [selection addIndex:index];
  }
 }
 ~FilmCheck(){if(records&&records!=stdout)fclose(records);}
 // In capture mode stdout carries raw pixels. Write the actual motion
 // trace to a separate file without skipping renders or resetting history.
 bool testing()const{return records==stdout||directory;}
 void flush(){
  if(records&&(fflush(records)||ferror(records)))fail(@"Could not save camera report.");
 }
 bool selected(int i,int frames,int n)const{
  if(!directory||i<0||i>=frames)return false;
  if(selection)return [selection containsIndex:n];
  return i==frames/12||i==frames/2||i==frames-1-frames/12;
 }
 bool draw(int i,int frames,int n,int sub,int count)const{
  if(!testing())return true;
  if(!directory)return false;
  // Preserve a full history on the twelve samples before the exposure,
  // never sourcing history from the preceding still or preceding shot.
  int offset=0;
  while(offset<=12&&i<frames){
   if(selected(i,frames,n))return true;
   offset+=i<0?1:count-sub;
   i++;n++;sub=0;
  }
  return false;
 }
 void advance(City& city,float time){
  if(length(city.p.pos()-loaded)>4.25f){
   city.load(65,3,true);
   loaded=city.p.pos();
  }
  city.actors(time);
  skipped=true;
 }
 void write(Buffer pixels,int w,int h,int shot,int frame)const{
  NSString* name=[NSString stringWithFormat:@"shot-%02d-%04d.png",shot+1,frame];
  writePixels(path(directory,name),w,h,pixels.contents,w*4);
 }
 // Derive each vehicle envelope from its highest-detail model once.
 // Check buses independently, even on takes filmed above the road.
 void vehicle(City& city,const Actor& a,float3 lens){
  if(a.kind!=2||fabsf(a.x-lens.x)>20||fabsf(a.z-lens.z)>20)return;
  const bool coach=a.key==86||a.key==87||a.key==198;
  auto [item,create]=vehicles.try_emplace(a.key);
  auto& box=item->second;
  if(create){
   auto model=city.models.at(a.key*10+2);
   const auto* verts=model->verts();
   for(size_t i=0;i<model->num;i++){
    box.lo=simd_min(box.lo,verts[i].pos());
    box.hi=simd_max(box.hi,verts[i].pos());
   }
  }
  auto d=lens-float3{a.x,a.y,a.z};
  float u=cosf(a.angle),v=sinf(a.angle);
  float3 local={u*d.x+v*d.z,d.y,u*d.z-v*d.x};
  float gap=length(local-simd_clamp(local,box.lo*a.scale,box.hi*a.scale));
  if(coach)gaps.coach=std::min(gaps.coach,gap);
  else gaps.car=std::min(gaps.car,gap);
 }
 void inspect(City& city,int shot,int frame,int sub,int count,bool moving){
  if(!records)return;
  // Test the play position and BOTH ends of either bicycle, rather
  // than just checking the distance between the riders' torsos.
  const auto& p=city.p;
  const auto& lens=city.lens();
  float3 eye=lens.pos(),aim=p.pos()-float3{0,.46f,0},line=aim-eye;
  float2 axle={};
  auto wheel=[](const Actor& a){return .552f*a.scale*float2{cosf(a.angle),sinf(a.angle)};};
  if(moving&&city.cycling)for(const auto& a:city.traffic)if(a.kind==5&&a.key==65){axle=wheel(a);break;}
  city.cameraArea(eye.xz,20);
  for(size_t j:city.vicinity.cars)vehicle(city,city.parked[j],eye);
  for(const auto& a:city.traffic){
   vehicle(city,a,eye);
   if(a.kind!=5||a.key==64||a.key==65||a.data[1]<.1f)continue;
   const bool ride=a.key>=40&&a.key<=43;
   const float2 other=ride?wheel(a):float2{};
   const float3 foot={a.x,a.y,a.z};
   auto distance=[&](float3 from){
    float3 d=from-foot;
    d.y-=std::clamp(d.y,0.f,1.77f*a.scale);
    return length(d);
   };
   gaps.eye=std::min(gaps.eye,distance(eye));
   if(!moving)continue;
   float t=dot((foot-eye).xz,line.xz)/std::max(.001f,length_squared(line.xz));
   gaps.view=std::min(gaps.view,distance(eye+std::clamp(t,0.f,1.f)*line));
   if(a.y<p.y-2.47f||a.y>p.y-.91f)continue;
   const float2 delta=(p.pos()-foot).xz;
   float d=length(delta);
   if(d<gaps.body){gaps.body=d;gaps.person=a.key;}
   if(d>4.f||(!city.cycling&&!ride))continue;
   for(int i=-int(city.cycling);i<=int(city.cycling);i++)for(int j=-int(ride);j<=int(ride);j++){
    if(!i&&!j)continue;
    gaps.wheel=std::min(gaps.wheel,length(delta+float(i)*axle-float(j)*other));
   }
  }
  if(sub!=count-1)return;
  // One row per output frame. Positions are the last shutter sample,
  // distances are minima across all samples of the current frame.
  const float clear=moving?city.clearance(aim,eye-aim):1;
  fprintf(records,"[%d,%d,%.8g,%.8g,%.8g,%.8g,%.8g,%.8g,%.8g,%.8g,%.8g,%.6g,%.6g,%.6g,%.6g,%d,%d,%d,%.6g,%.6g,%.6g]\n",
    shot,frame,p.x,p.y,p.z,lens.x,lens.y,lens.z,lens.a,lens.b,lens.fov,
    gaps.body,gaps.wheel,gaps.eye,gaps.view,gaps.person,int(city.served),int(city.dishInFrame),
    gaps.car,gaps.coach,clear);
  gaps={};
 }
};
