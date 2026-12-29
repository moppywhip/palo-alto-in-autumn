// Compare the exact depth at every sample with and without street occlusion.
// Re-run each pair at one world time, projection jitter, wind and pose.
#include "../mac/Renderer.hh"
int main(int argc,char** argv){
 @autoreleasepool{try{
  const int w=argc>1?atoi(argv[1]):1344,h=((int)round(w*.625));
  const int count=argc>2?atoi(argv[2]):12;
  auto d=MTLCreateSystemDefaultDevice();
  City city(d,@"build/ready");Renderer r(d,city);
  r.setQuality(3);r.wind=false;r.jitter=false;
  Texture target=texture(d,@"Test frame",w,h,Screen);
  struct Site{const char* name;float x,z,pitch;};
  size_t changes=0,all=0,shown=0;
  for(auto p:vector<Site>{{"Stanford Theatre",38.81,-9.474,.197},{"Emerson",8.72,32,.08},
   {"Marquee",49.25,-1.3,.081},{"Caltrain",-230.652,78.78,.071},
   {"Paly",-460.65,864.2,.153},{"Town and Country",-281.751,774.16,.018},
   {"Professorville",162.97,723.8,.112},{"Ramona",183.64,103.92,.14}}){
   if(argc>3&&std::string(p.name).find(argv[3])==std::string::npos)continue;
   r.invalidate();
   size_t before=0,after=0,site=0;
   for(int i=0;i<count;i++){@autoreleasepool{
    city.view(p.x,p.z,2.f*float(M_PI)*i/count,p.pitch+((i%3)-1)*.185f);
    for(int k=0;k<6;k++)city.tick(1.f/60,0,0,0,0,18);
    auto draw=[&](bool cull){
     r.visibility.enabled=cull;
     r.frames=23;r.history=false;
     auto cmd=[r.queue commandBuffer];
     r.render(cmd,target,31.63f);
     Buffer pixels=r.readPixels(cmd,r.depth);
     [cmd commit];[cmd waitUntilCompleted];
     if(cmd.error)fail(cmd.error.localizedDescription);
     return pixels;
    };
    // The first frame can stage new actors on entering a district.
    if(i==0)draw(false);
    Buffer full=draw(false);before+=r.triangles;
    Buffer trimmed=draw(true);after+=r.triangles;
    const float* a=(const float*)full.contents,*b=(const float*)trimmed.contents;
    int diff=0;
    for(int j=0;j<w*h;j++)if(a[j]!=b[j])diff++;
    if(diff)printf("View %d changed %d samples\n",i,diff);
    site+=diff;
   }}
   printf("%s, %zu changed depths, %.1f%% fewer triangles\n",p.name,site,100.*(before-after)/before);
   fflush(stdout);all+=before;shown+=after;changes+=site;
  }
  if(!all)return 2;
  printf("%zu of %zu triangles, %zu depth mismatches\n",shown,all,changes);
  return changes?1:0;
 }catch(const std::exception& e){fprintf(stderr,"Visibility test failed %s\n",e.what());return 1;}}
}
