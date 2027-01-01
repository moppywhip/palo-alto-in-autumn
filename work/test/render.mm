#include "../mac/Renderer.hh"
#include <cstdlib>
static void report(const Renderer& r,double begin){
 auto a=r.rays.active;
 printf("%s, %zu batches, %.3f M faces + %.3f M for shadows, %u RT, %.2fms AS, %.1f MB. %.2f ms init\n",
 r.dev.name.UTF8String,r.draws,r.triangles*1e-6,r.shadowTriangles*1e-6,a->total,a->buildMs,r.dev.currentAllocatedSize/1e6,1000*(seconds()-begin));
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  setvbuf(stdout,nullptr,_IOLBF,0);
  auto start=seconds();
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  NSDictionary* env=NSProcessInfo.processInfo.environment;
  NSString* resources=env[@"AUTUMN_READY"]?:@"build/ready";
  NSString* output=env[@"AUTUMN_SCREENSHOTS"]?:@"test";
  City city(d,resources);Renderer r(d,city);
  int w=1480,h=880,count=13,pace=0,follow=0;
  float time=3.11f,turn=0,pan=0,rate=0;
  bool benchmark=false,jpeg=false;
  for(int i=1;i<argc;i++){
   const char* opt=argv[i];auto value=[&](){return atoi(argv[++i]);};auto number=[&](){return float(atof(argv[++i]));};
   if(!strcmp(opt,"-size")){w=value();h=value();}
   else if(!strcmp(opt,"-frames"))count=value();
   else if(!strcmp(opt,"-jpeg"))jpeg=true;
   else if(!strcmp(opt,"-third"))follow=16;
   else if(!strcmp(opt,"-ride"))follow=17;
   else if(!strcmp(opt,"-first"))follow=0;
   else if(!strcmp(opt,"-jog"))follow=20;
   else if(!strcmp(opt,"-turn"))turn=number();
   else if(!strcmp(opt,"-pan"))pan=number();
   else if(!strcmp(opt,"-benchmark"))benchmark=true;
   else if(!strcmp(opt,"-time"))time=number();
   else if(!strcmp(opt,"-advance")){
    // Let traffic, timed crossings and crowds catch up in real steps
    // while a stationary camera waits between two exposures.
    float duration=number();
    if(!std::isfinite(duration)||duration<0||duration>600)fail(@"Invalid interval");
    city.actors(time);
    while(duration>.0001f){
     float dt=std::min(1.f/30,duration);
     time+=dt;duration-=dt;
     @autoreleasepool{city.actors(time);}
    }
    r.invalidate();
   }
   else if(!strcmp(opt,"-rate"))rate=number();
   else if(!strcmp(opt,"-q"))r.setQuality(value());
   else if(!strcmp(opt,"-mode"))r.light(value());
   else if(!strcmp(opt,"-moving"))r.moving.enabled=value()!=0;
   else if(!strcmp(opt,"-rt"))r.reflect=value()!=0;
   else if(!strcmp(opt,"-movingStats"))printf("%u moving actors, %u triangles\n",r.moving.actors,r.moving.count);
   else if(!strcmp(opt,"-wind"))r.wind=value()!=0;
   else if(!strcmp(opt,"-exp"))r.exposure=number();
   else if(!strcmp(opt,"-lens"))r.lens.select(value());
   else if(!strcmp(opt,"-focus")){float x=number(),y=number();r.lens.lock({x,y});}
   else if(!strcmp(opt,"-auto"))r.lens.automatic();
   else if(!strcmp(opt,"-fov"))city.p.fov=number();
   // Rotate the lens in place. A full sphere must share a single
   // simulation instant across all faces, even at the poles.
   else if(!strcmp(opt,"-look")){
    Player& p=(city.seated||city.third)?city.observer:city.p;
    p.a=number();p.b=number();p.fov=number();
    if(!(fabsf(p.b)<M_PI_2&&p.fov>=1&&p.fov<179))return 3;
    r.invalidate();
   }
   else if(!strcmp(opt,"-go")){city.go(value());r.invalidate();}
   else if(!strcmp(opt,"-y"))city.p.y=number();
   else if(!strcmp(opt,"-eye")){
    // Probe an exact position inside a moving vehicle. The normal view
    // command has already put the walker safely on the platform.
    city.p.x=number();city.p.y=number();city.p.z=number();
    r.invalidate();
   }
   else if(!strcmp(opt,"-board")){
    city.actors(time);city.tick(.001f);
    if(city.platform<3||!city.boarding||!city.sit())fail(@"No open train door at this stop");
    r.invalidate();
   }
   else if(!strcmp(opt,"-portrait")||!strcmp(opt,"-pose")){
    // Inspect one model in neutral bind pose at the same distance,
    // camera angle and light for every outfit. No simulation time drift.
    int key=value();float x=number(),y=number(),z=number(),a=number();
    auto color=(uint32_t)strtoul(argv[++i],nullptr,16);
    NSArray* values=@[];
    if(!strcmp(opt,"-pose")){
     values=parseJSON(readFile(@"build",[NSString stringWithUTF8String:argv[++i]]));
     if(values.count!=240)throw std::runtime_error("Pose size");
    }
    auto pose=[city.logic evaluateScript:
     @"((args,joints) => { const actor = new Float32Array(args), pose = new Float32Array(240);"
     @" for(let i=0;i<pose.length;i+=12)pose[i]=pose[i+5]=pose[i+10]=1;"
     @" pose.set(joints);return () => [1,actor,pose,pose.length] })"];
    city.game[@"actors"]=[pose callWithArguments:@[@[@(key),@(x),@(y),@(z),@(a),@(color),@1,@5,@0,@0,@0,@0,@0,@0,@0,@0],values]];
    r.invalidate();
   }
   else if(!strcmp(opt,"-car")){
    int key=value();float x=number(),z=number(),a=number();
    auto color=(uint32_t)strtoul(argv[++i],nullptr,16);
    city.parked.clear();city.parked.push_back({key,x,0,z,a,color,1,2});r.invalidate();
   }
   else if(!strcmp(opt,"-steer")){
    auto& a=city.parked.at(0);
    a.data[3]=number();a.data[4]=number();a.data[5]=.782f;a.data[1]=number();r.invalidate();
   }
   else if(!strcmp(opt,"-view")||!strcmp(opt,"-tunnel")){
    float x=number(),z=number(),a=number(),b=number();
    city.view(x,z,a,b,!strcmp(opt,"-tunnel"));r.invalidate();
   }else if(!strcmp(opt,"-key")){
    int index=value(),depth=value();
    if(index<0||index>88||depth<0||depth>255)throw std::runtime_error("Invalid piano action");
    r.pianoAction[index]=depth;
   }else if(!strcmp(opt,"-sit")){
    // Resolve the first camera arm against the actual nearby geometry,
    // as it would be after walking to the table.
    city.load(66,3,true);
    if(!city.sit())throw std::runtime_error("No available seat here");
    r.invalidate();
   }
   else if(!strcmp(opt,"-order")||!strcmp(opt,"-orderAt")){
    if(!city.order(value()))throw std::runtime_error("Select a table and dish first");
    int ticks=!strcmp(opt,"-orderAt")?value():135;
    for(int k=0;k<ticks;k++)city.tick(1.f/60);
    r.invalidate();
   }
   else if(!strcmp(opt,"-detail")){
    city.p.fov=number();float yaw=number(),pitch=number();
    city.tick(1.f/60,0,0,yaw,pitch,8);
    r.invalidate();
   }
   else if(!strcmp(opt,"-coachView")){city.coachView();r.invalidate();}
   else if(!strcmp(opt,"-shuttle")){
    // Keep the controls and the coach on the same clock when framing
    // a still further along the trip. The final frame draws normally.
    float duration=number();
    while(duration>.0001f&&city.shuttle){
     float dt=std::min(.125f,duration);
     time+=dt;city.tick(dt);city.actors(time);duration-=dt;
    }
    city.tick(.001f);r.invalidate();
   }
   else if(!strcmp(opt,"-tableView")){city.tableView();r.invalidate();}
   else if(!strcmp(opt,"-walk")){city.guide(8);pace=1;}
   else if(!strcmp(opt,"-move"))pace=2;
   else if(!strcmp(opt,"-stop")){pace=0;city.stop();}
   else if(!strcmp(opt,"-steady"))r.jitter=false;
   else{
    @autoreleasepool{
     NSString* name=[NSString stringWithUTF8String:opt];
     Texture target=texture(d,@"Screen",w,h,Screen);
     double total=0,maxTime=0,cpu=0;int samples=0;
     if(benchmark&&count<=12)fail(@"A benchmark needs frames after warm-up");
     vector<double> timing;
     r.history=false;
     for(int j=0;j<count;j++){@autoreleasepool{
      if(pace||follow){
       float dt=rate>0?1.f/rate:1.f/60;
       time+=dt;city.tick(dt,0,pace==2,j==0?turn:0,0,follow?follow:1);
      }
      // Warm the actual history, then capture an evenly spaced yaw
      // sweep. Fixed simulation time isolates camera-dependent artefacts.
      // A positive rate also advances weather, water and the actors.
      const bool film=(pan!=0||rate>0)&&j>=12;
      if(film){
       Player& p=(city.seated||city.third)?city.observer:city.p;
       p.a+=pan;
      }
      Cmd cmd=[r.queue commandBuffer];auto t=seconds();
      float instant=rate>0&&!pace&&!follow?time+float(j)/rate:time;
      r.render(cmd,target,instant);
      double dt=(seconds()-t)*1000.;
      Buffer data=nil;
      if(!benchmark&&(j==count-1||film))data=Renderer::readPixels(cmd,target);
      [cmd commit];[cmd waitUntilCompleted];
      if(cmd.error)fail(cmd.error.localizedDescription);
      auto took=(cmd.GPUEndTime-cmd.GPUStartTime)*1000;
      if(j>=(benchmark?12:std::min(2,count-1))){
       total+=took;maxTime=std::max(took,maxTime);cpu+=dt;samples++;
       if(benchmark)timing.push_back(took);
      }
      if(j==0&&r.frames==1){report(r,start);city.async();}
      if(data){
       // Use compact stills for large walkthroughs. Film frames and the
       // default pixel comparison fixtures always retain their PNG data.
       bool png=film||!jpeg;
       NSString* file=film?[NSString stringWithFormat:@"%@-%03d.png",name,j-12]:
        [name stringByAppendingPathExtension:png?@"png":@"jpg"];
       writePixels(path(output,file),w,h,data.contents,4*w,png);
      }
     }}
     if(benchmark){
      std::sort(timing.begin(),timing.end());
      auto quantile=[&](double p){return timing[size_t(ceil(p*samples))-1];};
      printf("%s   %d samples after warm-up, GPU p50 %.2f ms, p95 %.2f ms, p99 %.2f ms\n",
             opt,samples,quantile(.50),quantile(.95),quantile(.99));
     }
     if(r.lens.aperture){
      auto focus=CameraLens::portrait(city,r.previous);
      if(focus.z>0)printf("head (%.3f, %.3f) %.3f m, ",focus.x,focus.y,focus.z);
      float4 measured=*(const float4*)r.lens.setting.contents;
      printf("focus %.3f m, %s, infinity circle %.1f px  ",1/measured.x,r.lens.held?"held":"auto",measured.x*measured.y);
     }
     printf("%s [%s] %dx%d  %.2fms GPU, max %.2fms, %.2fms CPU, %.2f M, eye %s at %.3f %.3f\n",opt,city.where.UTF8String,w,h,total/samples,maxTime,cpu/samples,r.triangles*1.e-6,vecString(city.lens().pos()).UTF8String,city.lens().a,city.lens().b);
    }
   }
  }
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Render failed: %s\n",e.what());return 1;}}
}
