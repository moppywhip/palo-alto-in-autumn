// Follow the complete Stanford Theatre to Paly route with real time for
// the background scene compiler. The optional rate tests faster travel.
#include "../mac/City.hh"
#include <thread>
int main(int argc,char** argv){@autoreleasepool{try{
 auto gpu=MTLCreateSystemDefaultDevice();if(!gpu)return 2;
 const float rate=argc>1?std::clamp(float(atof(argv[1])),.25f,30.f):1.f;
 const int q=argc>2?std::clamp(atoi(argv[2]),0,3):3;
 City c(gpu,@"build/ready");
 c.go(0);auto last=c.p.pos();
 c.load(City::radiusFor(q),q,true);c.async();
 if(c.guide(8)!=1)throw std::runtime_error("Could not start the Paly route");
 printf("Ride %.1fx · level %d · %s · %.2f m\n",rate,q,c.compact?"compact":"full",c.total);
 constexpr float dt=1.f/30.f;
 double start=seconds(),stamp=start,maxLoad=0;
 int checks=0,missing=0,below=0,frames=0,pending=0;
 float nearestMissing=City::radiusFor(q),nearestBelow=q>2?127.f:q==2?105.f:q==1?78.f:56.f,distance=0,at=250;
 for(;c.guiding&&frames<60000;frames++){@autoreleasepool{
  c.tick(dt,0,0,0,0,19,2);
  auto here=c.p.pos();
  float travel=length(here-last);
  if(travel>4.25f){
   distance+=travel;last=here;
   auto t=seconds();c.load(City::radiusFor(q),q,false);
   maxLoad=std::max(maxLoad,seconds()-t);
   pending=std::max(pending,int(c.waiting));
  }
  if(frames%3==0){
   std::lock_guard lock(c.bakeLock);
   for(const auto& cell:c.cells)if(cell.preferred>=0){
    checks++;
    const float d=hypotf(here.x-cell.x,here.z-cell.z)-cell.extra;
    if(!cell.geo[0]&&!cell.geo[1]&&!cell.geo[2]){
     nearestMissing=std::min(nearestMissing,d);
     if(d<220)missing++;
    }
    if(cell.preferred==2&&!cell.geo[2]){
     nearestBelow=std::min(nearestBelow,d);
     if(d<45)below++;
    }
   }
  }
  if(distance>at){
   printf("%.0fm at %.1fs · closest unloaded %.2f m, closest coarse %.2f m · %d pending\n",
     distance,seconds()-start,nearestMissing,nearestBelow,int(c.waiting));fflush(stdout);
   at+=250;
  }
  stamp+=dt/rate;
  auto now=seconds();
  if(stamp<now)stamp=now;
  else std::this_thread::sleep_for(std::chrono::duration<double>(stamp-now));
 }}
 c.finish();
 printf("Arrived %d, %.1fm in %.1fs. %d frames, %d checks. Absent <220m %d, coarse <45m %d, max queue %d, max load tick %.2fms.\n",
  c.arrival,distance,seconds()-start,frames,checks,missing,below,pending,maxLoad*1000);
 if(c.arrival!=8||missing||below)throw std::runtime_error("Gap along the route");
 return 0;
}catch(const std::exception& e){fprintf(stderr,"Ride: %s\n",e.what());return 1;}}}
