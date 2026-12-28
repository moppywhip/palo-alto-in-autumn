// Check the wind against an independent complete redraw. A shifted
// scissor must never erase a branch or leave a stale sliver at its edge.
#include "../mac/Renderer.hh"

static void finish(Cmd command){
 [command commit];[command waitUntilCompleted];
 if(command.error)fail(command.error.localizedDescription);
}
static Buffer frameAt(Renderer& r,Texture target,float t,bool read=true){
 auto command=[r.queue commandBuffer];
 r.render(command,target,t);
 Buffer data=read?Renderer::readPixels(command,r.shadow[0]):nil;
 finish(command);return data;
}
static Buffer reference(Renderer& r){
 auto command=[r.queue commandBuffer];
 auto saved=r.shadow[0];
 r.shadow[0]=r.staging[0];r.dappleReady=false;
 r.draw(command,r.previous,0);
 r.draw(command,r.previous,0,-1,true);
 auto pixels=Renderer::readPixels(command,r.shadow[0]);
 finish(command);
 r.shadow[0]=saved;r.dappleReady=true;
 return pixels;
}
static size_t changes(Buffer a,Buffer b,int side,bool verifyMargin=false){
 const auto x=(const float*)a.contents,y=(const float*)b.contents;
 size_t different=0;
 for(int j=0;j<side;j++)for(int i=0;i<side;i++){
  size_t k=j*side+i;
  if(!(x[k]>=0&&x[k]<=1&&y[k]>=0&&y[k]<=1))throw std::runtime_error("Depth range.");
  if(fabsf(x[k]-y[k])<=.000001f)continue;
  if(verifyMargin&&(i<side/4||i>=side*3/4||j<side/4||j>=side*3/4))throw std::runtime_error("Shadow moved outside live region.");
  different++;
 }
 return different;
}

int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City city(d,@"build/ready");Renderer r(d,city);
  r.setQuality(3);
  auto target=texture(d,@"Canopy motion",944,576,Screen);
  struct Eye{float x,z;int mode;};
  for(auto view:vector<Eye>{{17.35f,-5.15f,1},{-113.22f,2.285f,0},{11.17f,835.69f,2},{75.996f,850.15f,3}}){@autoreleasepool{
   city.view(view.x,view.z,.246f,.05f);
   r.invalidate();r.light(view.mode);r.wind=true;
   auto start=frameAt(r,target,8.73f);
   int side=int(r.shadow[0].width);
   if(!r.dapple||r.dapple.width!=side/2||!r.dappleTriangles)return 3;
   frameAt(r,target,8.77f,false);
   auto after=frameAt(r,target,9.08f);
   size_t moving=changes(start,after,side,true);
   auto ref=reference(r);
   size_t wrong=changes(ref,after,side);
   if(wrong){
    auto a=(const float*)ref.contents,b=(const float*)after.contents;int n=0;
    for(int j=0;j<side&&n<20;j++)for(int i=0;i<side&&n<20;i++){
     int k=i+side*j;
     if(fabsf(a[k]-b[k])>.000001f){
      auto point=inverse(r.cascade[0])*float4{(i+.5f)*2.f/side-1,1-(j+.5f)*2.f/side,b[k],1};
      printf("Mismatch %d %d: %.7f %.7f at %.2f %.2f %.2f\n",i,j,a[k],b[k],point.x,point.y,point.z);n++;
     }
    }
   }
   r.wind=false;
   auto paused=frameAt(r,target,10.28f);
   size_t frozen=changes(paused,after,side);
   printf("Sun %d at %.2f %.2f, %zu moved, %zu full-draw mismatch, %zu paused\n",view.mode,view.x,view.z,moving,wrong,frozen);fflush(stdout);
   if(moving<600||wrong||frozen||r.dappleTriangles)return 4;
   r.wind=true;
   // Move the player while keeping the old cascade for its last three
   // frames. Only the fourth frame may expose the newly centered map.
   auto before=r.cascadeCenter[0];
   city.p.x+=7.6f;
   for(int j=0;j<5;j++){
    auto sample=frameAt(r,target,11.7f+.05f*j,j==4);
    if((length(before-r.cascadeCenter[0])>.5f)!=(j>=3))return 5;
    if(j==4&&changes(sample,reference(r),side))return 6;
   }
  }}
  r.setQuality(2);frameAt(r,target,15.43f,false);
  if(r.dapple||r.dappleTriangles)return 7;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Dapple test failed %s\n",e.what());return 1;}}
}
