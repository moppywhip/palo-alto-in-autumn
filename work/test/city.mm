#include "../mac/City.hh"
int main(int argc,char** argv){
 @autoreleasepool{
  auto start=seconds();
  auto device=MTLCreateSystemDefaultDevice();
  City w(device,@"build/ready");
  printf("scene %.2f ms, %zu blocks %zu trees\n",(seconds()-start)*1000,w.cells.size(),w.trees.size());
  if(device){
   w.treeModels();
   printf("species %zu in %.2f ms\n",w.arboretum.size(),(seconds()-start)*1000);
   w.load();
   printf("%.2f ms load, %.2f MB GPU\n",w.bakeMs,w.totalBytes.load()/1e6);
   w.async();
  }
  printf("place %s\n",w.where.UTF8String);
  auto now=seconds();
  int code=w.guide(8);printf("route code=%d len=%.2f m time=%.1fms\n",code,w.total,(seconds()-now)*1e3);
  for(int j=0;w.guiding&&j<18000;j++){
   @autoreleasepool{
    w.tick(.033,0,0,0,0,1);
    if(j%18==0&&device)w.load();
   }
  }
  w.finish();
  printf("arrival %s %s after %.1fm, %.2fs. %.1f MB, %.1f ms geom\n",w.where.UTF8String,vecString(w.p.pos()).UTF8String,w.p.walked,seconds()-now,w.totalBytes.load()/1e6,w.bakeMs);
  return w.p.x<-480?0:2;
 }
}
