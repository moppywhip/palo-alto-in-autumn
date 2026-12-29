#pragma once
// In an arcade or beneath a tree there is no direct sun shadow. Accumulate
// short-range contact for shoes and bicycle tyres on a small world aligned
// patch of pavement. The stamp follows each ankle, even during a turn.
struct Footfall {
 static constexpr int size=768, scale=16;
 Texture fields[3];
 struct Pixel {uint8_t contact,head,tail,layer;};
 vector<Pixel> coverage;
 int ox,oz;
 float baseY=0;
 uint8_t level=0;
 // Reserve the ordinary pavement band for the common street case. For
 // stairs, bridges, galleries and underpasses record height in 12.5 cm
 // bins relative to the camera. A second pair can occupy the same x,z.
 bool elevation(float y){
  if(fabsf(y)<.49f){level=0;return true;}
  int h=int(roundf((y-baseY)*8.f))+128;
  if(h<1||h>255)return false;
  level=uint8_t(h);return true;
 }
 void setup(GPU d){
  coverage.resize(2*size*size);
  for(auto& tex:fields)tex=texture(d,@"Ground contact",size,2*size,MTLPixelFormatRGBA8Unorm,MTLTextureUsageShaderRead,MTLStorageModeShared);
 }
 void stamp(float x,float z,float u,float v,float w,float h,float weight,int lamp=0,uint8_t layer=0){
  if(weight<=.001f)return;
  x=x*scale-ox-.5f;z=z*scale-oz-.5f;w*=scale;h*=scale;
  int r=ceilf(std::max(w,h));
  int x0=std::max(0,int(x)-r),x1=std::min(size,int(x)+r+2);
  int z0=std::max(0,int(z)-r),z1=std::min(size,int(z)+r+2);
  for(int j=z0;j<z1;j++)for(int i=x0;i<x1;i++){
   float a=((i-x)*u+(j-z)*v)/w,b=((j-z)*u-(i-x)*v)/h;
   float f=std::max(0.f,1-a*a-b*b);
   if(!lamp&&level){
    if(f<=0.f)continue;
    auto& p=coverage[(j+size)*size+i];
    // The second half of the texture holds contact/height twice.
    // Merge the heel and broad body shadows at the same elevation.
    bool first=!p.head||abs(int(p.head)-level)<=3;
    if(!first&&p.layer&&abs(int(p.layer)-level)>3){
     int d=abs(int(level)-128),a=abs(int(p.head)-128),b=abs(int(p.layer)-128);
     if(d>=std::max(a,b))continue;
     first=a>b;
     (first?p.contact:p.tail)=0;
    }
    auto& value=first?p.contact:p.tail;
    uint8_t delta=uint8_t(weight*f*f*(255-value));
    if(delta){
     (first?p.head:p.layer)=level;
     value+=delta;
    }
    continue;
   }
   auto& pixel=coverage[j*size+i];
   if(lamp&&f>0.f)pixel.layer=layer;
   auto& p=lamp==1?pixel.head:lamp==2?pixel.tail:pixel.contact;
   p+=uint8_t(weight*f*f*(255-p));
  }
 }
 void place(const Actor& a,const float* palette){
  if(!elevation(a.y))return;
  float x=a.x,z=a.z,u=cosf(a.angle),v=sinf(a.angle);
  const auto s=a.scale;
  if(a.key==65||(a.key>=40&&a.key<=43)){
   for(float d:{-.552f,.552f})stamp(x+d*s*u,z+d*s*v,u,v,.241f,.127f,.54f);
   stamp(x,z,u,v,1.25f,.409f,.193f);return;
  }
  // A flexible lead has no pavement contact. For dogs, center each
  // mark on its planted paw using the same rest offsets as canineRig.js.
  if(a.key==118)return;
  if(a.key>=114&&a.key<=117){
   constexpr float pad[4][4]={{.241f,-.321f,.084f,1.f},{.229f,-.309f,.086f,.975f},
    {.215f,-.302f,.077f,.879f},{.199f,-.273f,.069f,.773f}};
   const float* dog=pad[a.key-114];
   float h=dog[3];
   stamp(x,z,u,v,.768f*h*s,.369f*h*s,.356f);
   constexpr int bones[]={6,9,13,17};
   for(int j=0;j<4;j++){
    auto m=palette+12*bones[j];
    float a=dog[j/2]+.021f*h,b=(j%2?1.f:-1.f)*dog[2];
    float f=(m[0]*a+m[2]*b+m[3])*s;
    float y=(m[4]*a+m[6]*b+m[7])*s;
    float t=(m[8]*a+m[10]*b+m[11])*s;
    stamp(x+f*u-t*v,z+f*v+t*u,u,v,.138f*h*s,.108f*h*s,.754f*(1-curve(.002f,.077f,y)));
   }
   return;
  }
  stamp(x,z,u,v,.812f,.578f,.231f);
  for(int j=0;j<2;j++){
   auto m=palette+12*(j?11:5);
   float f=(m[0]*.062f+m[2]*(j?.089f:-.089f)+m[3])*s;
   float y=(m[4]*.062f+m[6]*(j?.089f:-.089f)+m[7])*s;
   float t=(m[8]*.062f+m[10]*(j?.089f:-.089f)+m[11])*s;
   float strength=.71f*(1-curve(.004f,.153f,y));
   stamp(x+f*u-t*v,z+f*v+t*u,u,v,.266f*s+y,.152f*s+y,strength);
  }
 }
 // Accumulate in pavement space, so that a tire on a painted line or
 // brick turnout darkens the surface that is actually underneath it.
 void vehicle(const City& city,const Actor& a){
  if(a.key<0||a.key>=city.fleet.size()||fabsf(a.x-city.p.x)>27||fabsf(a.z-city.p.z)>27||fabsf(a.y-city.p.y)>6.5f)return;
  const auto& b=city.fleet[a.key];
  if(!b.length||!elevation(a.y))return;
  float u=cosf(a.angle),v=sinf(a.angle);
  stamp(a.x,a.z,u,v,b.length*.698f,b.track+1.045f,.812f);
  if(a.data[5]>0.f){
   // The front edge of each pool stops at the next bumper in a queue.
   float l=8.19f,nose=b.length*.5f;
   for(const auto& c:city.traffic)if(c.kind==2 && &c!=&a && c.key>=0 && c.key<city.fleet.size()){
    float dx=c.x-a.x,dz=c.z-a.z,along=u*dx+v*dz;
    if(along>0&&along<l+nose+3&&fabsf(dx*v-dz*u)<1.69f&&fabsf(c.y-a.y)<1.3f)
     l=std::min(l,std::max(.27f,along-nose-.5f*city.fleet[c.key].length+.552f));
   }
   uint8_t layer=uint8_t(std::clamp(220.f+a.y*20.f,1.f,255.f));
   for(float s:{-1.f,1.f}){
    float across=s*b.track*.87f,near=nose+1.149f,far=nose+l*.418f;
    float x=a.x-v*across,z=a.z+u*across;
    stamp(x+far*u,z+far*v,u,v,l*.582f,1.881f,.579f,1,layer);
    if(l>1.8f)stamp(x+near*u,z+near*v,u,v,1.661f,.777f,.338f,1,layer);
    float back=-nose-.587f;
    stamp(x+back*u,z+back*v,u,v,1.46f,.909f,a.data[1]>.5f?.907f:.207f,2,layer);
   }
  }
  for(float d:{b.rear,b.front}){
   float x=a.x+d*u,z=a.z+d*v;
   stamp(x,z,u,v,1.323f,1.382f,.558f);
   for(float h:{-b.track,b.track}){
    float X=x-h*v,Z=z+h*u;
    stamp(X,Z,u,v,.638f,.433f,.611f);
    stamp(X,Z,u,v,.304f,.191f,.973f);
   }
  }
 }
 void update(const City& city,int slot){
  baseY=floorf(city.p.y);
  ox=floorf(city.p.x*scale)-size/2;oz=floorf(city.p.z*scale)-size/2;
  std::fill(coverage.begin(),coverage.end(),Pixel{});
  for(const auto& a:city.parked)vehicle(city,a);
  for(const auto& a:city.traffic){
   if(a.kind==2)vehicle(city,a);
   if(a.kind==5&&fabsf(a.x-city.p.x)<24&&fabsf(a.z-city.p.z)<24)
    place(a,city.joints.data()+int(a.data[3])*4);
  }
  [fields[slot] replaceRegion:MTLRegionMake2D(0,0,size,2*size) mipmapLevel:0 withBytes:coverage.data() bytesPerRow:size*sizeof(Pixel)];
 }
};
