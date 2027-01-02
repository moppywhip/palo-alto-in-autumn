// Motion test, including streaming, shadow refresh and BVH updates. Render
// at a fixed simulation step without vsync or presentation. For example,
// sh mac/compile test/stroll.mm -o build/stroll
// build/stroll 2560 1600 270 3 3 Trip build/ready 0
// Width, height, samples, quality, pending frames, route filter, assets,
// resolution mode (0 Smooth, 1 MetalFX, 2 native). Default queue is two.
// GPU end spacing measures throughput when command buffers overlap.
#include "../mac/Game.hh"
#include <cmath>
#include <numeric>
static void report(const char* phase,vector<double> samples){
 auto n=samples.size();std::sort(samples.begin(),samples.end());
 double mean=std::accumulate(samples.begin(),samples.end(),0.)/n;
 int late=0;for(auto d:samples)if(d>1000./60)late++;
 printf(" %s mean %.2f ms p50 %.2f p95 %.2f p99 %.2f peak %.2f late %d/%zu\n",phase,mean,samples[n/2],samples[(95*n)/100],samples[(99*n)/100],samples.back(),late,n);
}
static constexpr struct Walk{const char* name;float x,z,a,b;int flags;} spots[]={
 {"Trip Theatre",-8.67f,-11.295f,3.117f,-.08f,16},
 {"Trip Emerson",8.705f,434.885f,1.569f,-.104f,16},
 {"Trip Bryant",166.97f,729.98f,1.571f,-.077f,17},
 {"Trip California",-575.383f,2506.476f,-.088f,-.062f,17},
 {"Trip Palm",-1130.822f,297.647f,-.409f,-.103f,17},
 {"Trip Stanford",-2070.125f,916.693f,1.56f,-.119f,16},
 {"Theatre",36.22f,-10.21f,.002f,.148f,0},
 {"Emerson",8.72f,32.f,1.572f,.08f,0},
 {"Professorville",162.97f,723.8f,1.571f,.112f,1},
 {"Paly",-460.65f,864.2f,1.739f,.153f,1},
 {"Redwoods",162.96f,646.2f,1.51f,.447f,1},
 {"Tower Building",-454.35f,901.11f,1.358f,.439f,0},
 {"Ginkgo fall",225.51f,695.392f,3.085f,-.588f,0},
 {"Paly lawn",-472.37f,947.113f,-.876f,-.464f,0},
 {"Village arcade",-443.863f,672.299f,.586f,.076f,0},
 {"Village grocery",-281.751f,774.163f,.586f,.018f,0},
 {"Village aisle",-263.54f,784.091f,.586f,-.047f,0},
 {"GardenWalk",-592.68f,-496.65f,3.24f,-.112f,17},
 {"Garden Waverley",349.152f,679.448f,-1.525f,-.143f,0},
 {"Garden Addison",58.088f,710.973f,3.096f,-.243f,0},
 {"Garden Bryant",166.53f,730.11f,1.992f,-.071f,0}
};
int main(int argc,char** argv){
 @autoreleasepool{try{
  int w=argc>1?atoi(argv[1]):3024,h=argc>2?atoi(argv[2]):1986,frames=argc>3?std::max(3,atoi(argv[3])):260;
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  NSString* ready=argc>7?[NSString stringWithUTF8String:argv[7]]:@"build/ready";
  Game game(d,ready,@"build/unusedStrollSave",true);
  auto& c=game.city;
  auto& r=game.renderer;
  r.setQuality(argc>4?atoi(argv[4]):3);
  Texture target=texture(d,@"Moving view",w,h,Screen);
  // Passing a resolution index uses exactly the display scaling of
  // the app. With no argument retain the native benchmark.
  game.resolution=argc>8?atoi(argv[8]):2;
  r.systemScaler=game.resolution==1;
  auto [rw,rh]=game.renderSize(w,h);
  printf("%s, %d × %d -> %d × %d, quality %d\n",d.name.UTF8String,rw,rh,w,h,r.quality);
  const bool timing=getenv("AUTUMN_FRAME_LOG")!=nullptr;
  if(timing)puts("# FRAME index tick_ms encode_ms gpu_ms interval_ms triangles shadows draws canopy_shadows figures");
  int tested=0;
  for(auto& walk:spots){@autoreleasepool{
   if(argc>6&&std::string(walk.name).find(argv[6])==std::string::npos)continue;
   ++tested;
   c.view(walk.x,walk.z,walk.a,walk.b);r.invalidate();
   float3 p=c.p.pos();
   float now=5.251f;
   int pending=argc>5?std::clamp(atoi(argv[5]),1,3):2;
   vector<Cmd> queue(pending,nil);
   vector<double> gpu,cpu,ticks,intervals,overlaps;
   struct Counts {size_t visible,shadow,draws,dapple,figures;};
   vector<Counts> cost;
   if(timing)cost.reserve(frames);
   double lastEnd=0;
   auto complete=[&](Cmd cmd){
    [cmd waitUntilCompleted];
    if(cmd.error)fail(cmd.error.localizedDescription);
    if(lastEnd>0){
     intervals.push_back((cmd.GPUEndTime-lastEnd)*1000.);
     overlaps.push_back((lastEnd-cmd.GPUStartTime)*1000.);
    }
    lastEnd=cmd.GPUEndTime;
    gpu.push_back((cmd.GPUEndTime-cmd.GPUStartTime)*1000.);
   };
   double begin=0;
   for(int i=-32;i<frames;i++){@autoreleasepool{
    int j=i<0?0:i%pending;
    if(queue[j])complete(queue[j]);
    double t=seconds();
    if(i>=0){
     if(i==0)begin=t;
     now+=1.f/60;
     // Track forward, glance over to the shop windows and then look ahead.
     float turn=i>48&&i<182?-.017f*cosf(float(i-49)/132.f*float(M_PI)):0.f;
     c.tick(1.f/60,0,1,turn,0,walk.flags);
    }else if(walk.flags&16)c.tick(1.f/60,0,0,0,0,walk.flags);
    if(i>=0)ticks.push_back(1000*(seconds()-t));
    auto cmd=[r.queue commandBuffer];
    r.render(cmd,target,now,rw,rh);
    if(timing&&i>=0)cost.push_back({r.triangles,r.shadowTriangles,r.draws,r.dappleTriangles,r.visibleFigures});
    [cmd commit];
    if(!timing&&argc>6&&i>=0&&i%18==0){
     printf(" %03d (%.2f,%.2f) dir %.3f clumps %zu faces %zu, recent %.2fms\n",i,c.p.x,c.p.z,c.p.a,r.lawns.tufts,r.triangles,
      intervals.size()<4?0.:std::accumulate(intervals.end()-4,intervals.end(),0.)*.25);
    }
    if(i>=0){cpu.push_back(1000*(seconds()-t));queue[j]=cmd;}
    else{
     [cmd waitUntilCompleted];
     if(cmd.error)fail(cmd.error.localizedDescription);
     if(!c.threaded)c.async();
    }
   }}
   for(int i=0;i<pending;i++)complete(queue[(i+frames)%pending]);
   printf("%s %.1f m simulated, %.1f frames/s off screen, %.2f GB allocated\n",walk.name,length(p-c.p.pos()),frames/(seconds()-begin),d.currentAllocatedSize*1.e-9);
   if(timing)for(int i=0;i<frames;i++){
    const auto& m=cost[i];
    printf("FRAME %d %.3f %.3f %.3f %.3f %zu %zu %zu %zu %zu\n",i,ticks[i],cpu[i]-ticks[i],
     gpu[i],i?intervals[i-1]:0.,m.visible,m.shadow,m.draws,m.dapple,m.figures);
   }
   report("simulation",ticks);
   report("CPU",cpu);report("GPU",gpu);report("GPU end spacing",intervals);report("in flight overlap",overlaps);fflush(stdout);
   if(gpu.size()!=size_t(frames))return 4;
  }}
  if(!tested)throw std::runtime_error("No route matched the filter");
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Motion test failed: %s\n",e.what());return 1;}}
}
