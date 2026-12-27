#include "../mac/Renderer.hh"
// Validate the Metal index windows, including intermediate distances. Quantify
// temporal variation from jitter and alpha cutouts without wind or camera motion.
int main(){
 @autoreleasepool{try{
  auto d=MTLCreateSystemDefaultDevice();if(!d)return 2;
  City c(d,@"build/ready");Renderer r(d,c);
  r.setQuality(3);
  // Sample every cm in the reference tree. Branches must not cross
  // vertically as the species is rescaled to a small garden specimen.
  for(int dm=39;dm<=468;dm++){
   float sy=dm/140.f,prev=-.001f;
   Instance o={};o.spin={1,0,sy,1};o.center.w=1;o.last.z=1;
   for(int cm=0;cm<=1500;cm++){
    Vertex p={};p.y=cm*.01f;
    auto v=transformVertex(p,o);
    if(v.y<=prev){printf("Fold at %.3f for %.2f m tree\n",p.y,dm*.1f);return 10;}
    if(cm==1400&&fabsf(v.y-dm*.1f)>.001f)return 11;
    prev=v.y;
   }
  }
  int models=0,steps=0;uint64_t leaves=0,tri=0;
  for(auto& [key,g]:c.arboretum){
   if(key<3000||!g->detail)continue;
   auto coarse=c.arboretum.at(key-1000);
   if(g->detail->size[0]!=coarse->count||g->detail->start[CanopySteps::bins]!=0)return 5;
   for(size_t j=0;j<g->i.length/4;j++)if(g->index()[j]>=g->num)return 6;
   for(int j=0;j<g->num;j++){
    auto& p=g->verts()[j];
    if(!isfinite(p.x+p.y+p.z+p.u+p.v)||length(p.norm())<.75f){
      printf("Invalid vertex %d/%d seed %d material %d at %s normal %s\n",j,g->num,key,int(p.mat),vecString(p.pos()).UTF8String,vecString(p.norm()).UTF8String);
      return 7;
    }
    if(p.mat>=99&&p.mat<=124){
     ++leaves;
     int bank=p.mat==99?int(floorf(.5f*p.u+.18f)):0;
     if(bank<0||bank>24||p.u<2*bank||p.u>2*bank+1||p.v<0||p.v>1)return 15;
    }
   }
   for(int i=0;i<=CanopySteps::bins;i++){
    auto offset=g->detail->start[i],count=g->detail->size[i];
    if(size_t(offset+count)*4>g->i.length||count%3||offset%3)return 8;
    if(i&&g->detail->size[i-1]>=count)return 9;
    steps++;
   }
   tri+=g->count/3;models++;
  }
  if(models!=57)return 10;
  printf("%d models, %d transitions, %llu leaves, %llu triangles\n",models,steps,leaves/6,tri);
  const int w=1600,h=1000;
  auto target=texture(d,@"Motion test",w,h,Screen);
  c.view(43.8,-8.36,.98f,1.17f);
  r.wind=false;
  vector<float> last(w*h,0);
  double change=0;int samples=0,visible=0;
  for(int j=-16;j<=32;j++){@autoreleasepool{
   auto cmd=[r.queue commandBuffer];
   r.render(cmd,target,2.011f);
   auto data=Renderer::readPixels(cmd,target);
   [cmd commit];[cmd waitUntilCompleted];
   if(cmd.error)fail(cmd.error.localizedDescription);
   if(j<0)continue;
   auto rgb=(const uint8_t*)data.contents;
   for(size_t i=0;i<last.size();i++){
    float y=rgb[4*i+2]*.2126f+rgb[4*i+1]*.7152f+rgb[4*i]*.0722f;
    if(j>0){float e=fabsf(y-last[i]);change+=e;visible+=int(e>18);samples++;}
    last[i]=y;
   }
  }}
  printf("Stationary canopy, 32 frame pairs, mean luma difference %.3f / 255, %.4f%% > 18\n",change/samples,100.*visible/samples);
  if(change/samples>1.7||visible>samples/200)return 11;
  return 0;
 }catch(const std::exception& e){fprintf(stderr,"Test failed: %s\n",e.what());return 1;}}
}

