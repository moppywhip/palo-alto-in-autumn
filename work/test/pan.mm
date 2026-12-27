// Fixed-eye, constant-time turn test. Track the same world rays as the
// camera pans. This separates flashing materials from genuine camera
// motion, including perspective changes near the edge of the screen.
// Run in work after staging assets, e.g.
//   sh mac/compile test/pan.mm -o build/pan
//   build/pan cinema -size 1536 960 -turn .008 -n 23 -limit 8 \
//     -view 11.373 -6.34 -1.583 .549 Corner -view 90.308 -46.431 .844 .363 Bank \
//     -view 301.149 50.234 .057 -.31 Siding -view -48.447 -16.31 .16 -.03 High
#include "../mac/Renderer.hh"
#include <algorithm>
#include <cstdlib>
#include <string>
#include <numeric>
struct Series{
 float sum=0,sum2=0,mad=0,peak=0,low=255,high=0,prev=0;
 void add(float v,int i){
  if(i){float d=fabsf(v-prev);mad+=d;peak=std::max(peak,d);}
  sum+=v;sum2+=v*v;prev=v;
  low=std::min(v,low);high=std::max(v,high);
 }
 float mean(int n)const{return sum/n;}
 float sigma(int n)const{return sqrtf(std::max(0.f,sum2/n-sq(sum/n)));}
};
struct PointStats{
 Series output,base,range;
 float3 ray;
 float depth=0;
 int id=-1,flips=0,normal=0,samples=0;
 uint32_t tint=0;
};
struct Signals{double photo=0,paint=0,spikes=0,flip=0,sigma=0,interior=0,flat=0;int count=0;};
struct Tile {double error=0,surface=0;int x=0,y=0,code=-1;float z=0;};
static Buffer shapeBuffer(Cmd cmd,Texture t){
 int w=(int)t.width,h=(int)t.height;
 Buffer data=buffer(t.device,w*h*8,@"Normal test");
 auto e=[cmd blitCommandEncoder];
 [e copyFromTexture:t sourceSlice:0 sourceLevel:0 sourceOrigin:MTLOriginMake(0,0,0) sourceSize:MTLSizeMake(w,h,1) toBuffer:data destinationOffset:0 destinationBytesPerRow:w*8 destinationBytesPerImage:w*h*8];
 [e endEncoding];return data;
}
static float luma(uint32_t p,bool bgra){
 int a=p&255,b=(p>>8)&255,c=(p>>16)&255;
 return (bgra?.0722f:.2126f)*a+.7152f*b+(bgra?.2126f:.0722f)*c;
}
static float bilinear(const uint32_t* p,int stride,float x,float y,bool bgra=true){
 float a=luma(p[0],bgra),b=luma(p[1],bgra),c=luma(p[stride],bgra),d=luma(p[stride+1],bgra);
 return (a+x*(b-a))*(1-y)+(c+x*(d-c))*y;
}
static int channel(float v){return std::min(255,std::max(0,int(v)));}
static uint32_t rgb(float r,float g,float b){
 return 0xff000000u|(channel(r)<<16)|(channel(g)<<8)|channel(b);
}
int main(int argc,char** argv){
 @autoreleasepool{try{
  if(argc<2)return 2;
  auto gpu=MTLCreateSystemDefaultDevice();if(!gpu)return 2;
  City city(gpu,@"build/ready");Renderer r(gpu,city);
  r.setQuality(3);r.wind=false;
  int w=1792,h=1120,n=29,step=2;
  float turn=.005f,t=8.167f,eye=1.773f;
  bool raw=false,failed=false;
  float limit=0.f;
  for(int ai=2;ai<argc;ai++){
   auto opt=argv[ai];
   auto number=[&](){return float(atof(argv[++ai]));};
   if(!strcmp(opt,"-size")){w=number();h=number();}
   else if(!strcmp(opt,"-n"))n=number();
   else if(!strcmp(opt,"-step"))step=number();
   else if(!strcmp(opt,"-turn"))turn=number();
   else if(!strcmp(opt,"-eye"))eye=number();
   else if(!strcmp(opt,"-q"))r.setQuality(number());
   else if(!strcmp(opt,"-time"))t=number();
   else if(!strcmp(opt,"-limit"))limit=number();
   else if(!strcmp(opt,"-raw"))raw=number();
   else if(!strcmp(opt,"-rt"))r.reflect=number();
   else if(!strcmp(opt,"-jitter"))r.jitter=number();
   else if(!strcmp(opt,"-view")){
    if(step<1||step>16||n<2||w<128||h<128||w%64||ai+5>=argc)return 2;
    Player& p=city.p;
    p.x=number();p.z=number();p.a=number();p.b=number();p.y=eye;p.fov=60.f;
    const char *name=argv[++ai];
    NSString* base=[NSString stringWithFormat:@"test/%s%s",argv[1],name];
    auto file=[&](NSString *s){return [base stringByAppendingString:s];};
    FILE *f=raw?fopen(file(@".bgra").fileSystemRepresentation,"wb"):nullptr;
    const int nx=w*2/(5*step),ny=h*2/(5*step),W=2*nx,H=2*ny;
    const float yaw=p.a;
    float3 look=p.dir(),right=side(look),up=cross(right,look);
    float inv=2*tanf(radians(p.fov)*.5f)/h;
    vector<PointStats> stats(W*H);
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){
     auto& s=stats[x+y*W];
     s.ray=look+((x-nx)*step+.5f)*inv*right-((y-ny)*step+.5f)*inv*up;
    }
    r.invalidate();
    Texture target=texture(gpu,@"Fixed-eye rotation",w,h,Screen);
    for(int j=-12;j<n;j++){@autoreleasepool{
     p.a=yaw+(std::max(0,j)-n/2)*turn;
     Cmd cmd=[r.queue commandBuffer];r.render(cmd,target,t);
     Buffer color=nil,mat=nil,depth=nil,shape=nil;
     if(j>=0){
      color=Renderer::readPixels(cmd,target);mat=Renderer::readPixels(cmd,r.color);
      depth=Renderer::readPixels(cmd,r.depth);shape=shapeBuffer(cmd,r.shape);
     }
     [cmd commit];[cmd waitUntilCompleted];
     if(cmd.error)fail(cmd.error.localizedDescription);
     if(j<0)continue;
     if(f)fwrite(color.contents,4,w*h,f);
     if(j==n/2)writePixels(file(@".png"),w,h,color.contents,w*4);
     float3 F=p.dir(),R=side(F),U=cross(R,F);
     auto const* pix=(uint32_t*)color.contents;auto const* dye=(uint32_t*)mat.contents;
     auto const* z=(float*)depth.contents;auto const* normal=(__fp16*)shape.contents;
     const auto& cb=r.previous;
     for(auto& s:stats){
      float den=dot(s.ray,F);
      float a=(w*.5f-.5f)+dot(s.ray,R)/(den*inv);
      float b=(h*.5f-.5f)-dot(s.ray,U)/(den*inv);
      if(a<.5f||b<.5f||a>w-2||b>h-2)continue;
      s.samples++;
      int index=int(b)*w+int(a);
      s.output.add(bilinear(pix+index,w,a-int(a),b-int(b)),j);
      a+=w*cb.shake.x;b+=h*cb.shake.y;
      int I=int(b+.5f)*w+int(a+.5f);
      s.base.add(bilinear(dye+int(b)*w+int(a),w,a-int(a),b-int(b),false),j);
      float dist=cb.proj.y/(z[I]+cb.proj.x)/den;
      int id=z[I]>1.e-7f?int(normal[4*I+3]):-1;
      if(j&&id!=s.id)s.flips++;
      s.range.add(dist,j);s.id=id;
      if(j==n/2){s.normal=id;s.depth=dist;s.tint=pix[index];}
     }
    }}
    if(f)fclose(f);
    vector<uint32_t> image(W*H),swatch(W*H),material(W*H);
    std::map<int,Signals> signals;
    vector<Tile> tiles;
    const int block=std::max(5,22/step);
    for(int j=0;j<H;j+=block)for(int i=0;i<W;i+=block){
     float high=-1;Tile tile={};
     for(int v=j;v<std::min(j+block,H);v++)for(int u=i;u<std::min(i+block,W);u++){
      const int I=u+v*W;
      auto& s=stats[I];
      if(s.samples!=n)continue;
      float delta=s.output.mad/(n-1),sigma=s.output.sigma(n);
      float change=s.base.mad/(n-1);
      const bool continuous=s.range.high-s.range.low<.038f+.0018f*s.depth&&s.depth<180.f;
      auto& a=signals[s.normal];
      a.count++;a.photo+=delta;a.paint+=change;a.flip+=s.flips/float(n-1);a.sigma+=sigma;
      if(continuous){a.flat++;a.interior+=delta;}
      float show=std::max(0.f,s.output.mean(n)*.17f);
      image[I]=rgb(show+15*delta,show+6*sigma,show+1.4*s.output.peak);
      material[I]=rgb(show+change*6,show+std::min(207.f,s.flips*9.f),show+(continuous?0.f:94.f));
      swatch[I]=s.tint;
      if(delta>10)a.spikes++;
      float bias=continuous?1.f:.08f;
      tile.error+=bias*delta;tile.surface+=bias*change;
      if(delta*bias>high){
       high=delta*bias;tile.x=(u-nx)*step+w/2;tile.y=(v-ny)*step+h/2;
       tile.z=s.depth;tile.code=s.normal;
      }
     }
     tiles.push_back(tile);
    }
    writePixels(file(@"Var.png"),W,H,image.data(),4*W);
    writePixels(file(@"Dye.png"),W,H,material.data(),4*W);
    writePixels(file(@"Mid.png"),W,H,swatch.data(),4*W);
    FILE *out=fopen(file(@".txt").fileSystemRepresentation,"w");
    fprintf(out,"id pixels lumaDelta dyeDelta switches sigma spikes planar planarDelta\n");
    double mean=0,total=0,flashes=0,flat=0,planar=0;
    for(auto [id,a]:signals){
     double k=a.count;
     fprintf(out,"%d %d %.4f %.4f %.4f %.4f %.0f %.0f %.4f\n",id,a.count,a.photo/k,a.paint/k,a.flip/k,a.sigma/k,a.spikes,a.flat,a.interior/std::max(1.,a.flat));
     mean+=a.photo;total+=k;flashes+=a.spikes;flat+=a.flat;planar+=a.interior;
    }
    fprintf(out,"tiles x y material z lumaDelta dyeDelta\n");
    std::sort(tiles.begin(),tiles.end(),[](auto a,auto b){return a.error>b.error;});
    int k=0;
    for(auto& b:tiles){
     fprintf(out,"%d %d %d %.3f %.5f %.5f\n",b.x,b.y,b.code,b.z,b.error/(block*block),b.surface/(block*block));
     if(++k>=60)break;
    }
    fclose(out);
    if(total==0||flat==0||(limit>0&&tiles[0].error>limit*block*block))failed=true;
    printf("%s  mean %.4f  planar %.4f  spikes %.0f  worst tile (%d,%d) %.3f\n",name,mean/total,planar/flat,flashes,tiles[0].x,tiles[0].y,tiles[0].error/(block*block));fflush(stdout);
   }else return 3;
  }
  return failed?1:0;
 }catch(const std::exception& e){fprintf(stderr,"Pan check failed %s\n",e.what());return 1;}}
}
