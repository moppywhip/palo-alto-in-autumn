#pragma once
#include "Stanford.hh"

// Poses are immutable. Only the indices and the coverage of the visible
// instances are written each frame. One bin holds a short length of hedge
// or a stand of trees without an arbitrary limit on the number of plants.
struct Grove {
 struct Plant {float4 root,form;};
 struct Level {Buffer v,i;uint32_t count;vector<uint32_t> list;};
 struct PlantKind {Level pair[2];float height,radius,trunk=0;uint32_t family=0;};
 // The cutout images carry the autumn pigment code in the upper
 // nibble. For evergreens, identify litter by bark on the solid mesh.
 static uint32_t fallen(const Vertex* v,uint32_t n){
  uint32_t bark=0;
  for(uint32_t i=0;i<n;i++){
   uint32_t m=uint8_t(v[i].mat);
   if(m&8){if(m>>4)return m>>4;}
   else if(m>>4)bark=m>>4;
  }
  return bark==2?8:bark==3?9:bark==4?10:0;
 }
 // Use a cross section of the solid trunk. The palm's spreading fronds
 // and a redwood's low branches do not set the footprint on the path.
 static float section(const Vertex* v,const uint16_t* ix,uint32_t count,float h){
  float cut=std::min(1.f,h*.081f);
  vector<float> widths;
  for(uint32_t i=0;i<count;i+=3){
   if(v[ix[i]].mat&8)continue;
   for(unsigned t=0;t<3;t++){
    float3 a=v[ix[i+t]].pos(),b=v[ix[i+(t+1)%3]].pos();
    if((a.y>cut)==(b.y>cut))continue;
    widths.push_back(length(a.xz+(b.xz-a.xz)*((cut-a.y)/(b.y-a.y))));
   }
  }
  if(widths.empty())return 0;
  auto mid=widths.begin()+widths.size()/2;
  std::nth_element(widths.begin(),mid,widths.end());
  return std::min(*mid,std::max(.26f,.041f*h));
 }
 static void trunk(CampusWalk& path,const Plant& item,const PlantKind& kind){
  float height=kind.height*item.root.w;
  if(height<.92f)return;
  float w=length(item.form.xy);
  float radius=w*kind.trunk;
  if(height<3.f&&kind.trunk>0.f)radius=std::max(radius,std::min(.437f,kind.radius*w*.49f));
  if(radius>.029f)path.addTree(item.root.xyz,std::min(6.f,height*.74f),radius,
                              w*kind.radius,height>3.28f?kind.family:0);
 }
 struct Stand {float3 center;float radius;size_t begin,end;};
 vector<PlantKind> kinds;
 vector<Stand> stands;
 vector<float4> spheres;
 Pipeline geometry,cast;
 array<Texture,6> images;
 array<Buffer,3> visible;
 Buffer poses;
 size_t cursor=0,plants=0,close=0;
 void load(GPU dev,id<MTLLibrary> library,NSString* base,CampusWalk& walk){
  auto filename=path(base,@"grove.bin");
  if(![NSFileManager.defaultManager fileExistsAtPath:filename])return;
  @autoreleasepool{
   __attribute__((objc_precise_lifetime)) NSData* data=[NSData dataWithContentsOfFile:filename options:NSDataReadingMappedAlways error:nil];
   auto ptr=(const unsigned char*)data.bytes;
   if(!ptr)fail(@"Unable to read Stanford planting inventory");
   Stanford::Reader src={ptr,ptr+data.length};
   if(memcmp(src.take(8),"GROVE001",8))fail(@"Unexpected grove format");
   const auto models=src.read<uint32_t>(),count=src.read<uint32_t>(),imageLength=src.read<uint32_t>();
   if(!models||models>256||count>800000)fail(@"Corrupt grove index");
   const int widths[]={256,512,1024,256,1024,512},heights[]={256,512,1024,1024,512,1024};
   const auto end=src.begin;
   auto sizes=src.read<array<uint32_t,6>>();
   for(int t=0;t<6;t++){
    int w=widths[t],h=heights[t];
    if(!sizes[t]||sizes[t]>256)fail(@"Corrupt foliage maps");
    auto descriptor=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:MTLPixelFormatASTC_4x4_LDR width:w height:h mipmapped:true];
    descriptor.storageMode=Shared;descriptor.textureType=MTLTextureType2DArray;
    descriptor.arrayLength=sizes[t];descriptor.usage=MTLTextureUsageShaderRead;
    images[t]=[dev newTextureWithDescriptor:descriptor];
    if(!images[t])fail(@"Stanford foliage textures require ASTC");
    images[t].label=@"Branches, leaves and flowers";
    for(uint32_t j=0;j<sizes[t];j++){
     for(int mip=0;mip<descriptor.mipmapLevelCount;mip++){
      int W=std::max(w>>mip,1),H=std::max(h>>mip,1);
      size_t row=((W+3)/4)*16,bytes=row*((H+3)/4);
      [images[t] replaceRegion:MTLRegionMake2D(0,0,W,H) mipmapLevel:mip slice:j withBytes:src.take(bytes) bytesPerRow:row bytesPerImage:bytes];
     }
    }
   }
   if(size_t(src.begin-end)!=imageLength)fail(@"Bad foliage texture directory");
   kinds.resize(models);
   for(auto& kind:kinds){
    kind.height=src.read<float>();kind.radius=src.read<float>();
    for(auto& mesh:kind.pair){
     auto n=src.read<uint32_t>();mesh.count=src.read<uint32_t>();
     if(!n||n>65535||!mesh.count||mesh.count>360000||mesh.count%3)fail(@"Missing foliage geometry");
     mesh.v=[dev newBufferWithBytes:src.take(n*sizeof(Vertex)) length:n*sizeof(Vertex) options:MTLResourceStorageModeShared];
     mesh.i=[dev newBufferWithBytes:src.take(2*mesh.count) length:2*mesh.count options:MTLResourceStorageModeShared];
     if(!mesh.v||!mesh.i)fail(@"Unable to allocate plants");
     auto indices=(const uint16_t*)mesh.i.contents;
     auto verts=(const Vertex*)mesh.v.contents;
     for(uint32_t k=0;k<mesh.count;k++)if(indices[k]>=n)fail(@"Damaged grove triangle");
     for(uint32_t k=0;k<n;k++){
      int slot=verts[k].mat&7;
      if(slot>=6||verts[k].ao>=sizes[slot])fail(@"Invalid grove texture index");
     }
    }
    const auto& near=kind.pair[0];
    kind.family=fallen((const Vertex*)near.v.contents,uint32_t(near.v.length/sizeof(Vertex)));
    kind.trunk=section((const Vertex*)near.v.contents,(const uint16_t*)near.i.contents,near.count,kind.height);
   }
   if(!count)return;
   poses=[dev newBufferWithBytes:src.take(count*sizeof(Plant)) length:count*sizeof(Plant) options:MTLResourceStorageModeShared];
   if(!poses||src.begin!=src.end)fail(@"Invalid plant inventory");
   const auto at=(const Plant*)poses.contents;
   // Group consecutive roots on a 52 m grid. Fit each sphere to *all*
   // of the crowns so a tall tree never blinks out at a cell boundary.
   spheres.resize(count);
   for(size_t i=0;i<count;){
    size_t start=i;
    float3 lo={1.e6f,1.e6f,1.e6f},hi=-lo;
    float2 key=floor(at[i].root.xz/52.f);
    do{
     const auto& plant=at[i];
     if(!std::isfinite(length_squared(plant.root)+length_squared(plant.form))||plant.form.w<0||plant.form.w>=models)fail(@"Invalid plant pose");
     auto& kind=kinds[int(plant.form.w)];
     trunk(walk,plant,kind);
     const float h=plant.root.w*kind.height*.5f;
     const float r=length(plant.form.xy)*kind.radius;
     const auto p=plant.root.xyz+float3{0,h,0};
     spheres[i]=vec4(p,sqrtf(h*h+r*r)+.43f);
     float3 extent={r+.23f,h+.44f,r+.23f};
     lo=simd_min(lo,p-extent);hi=simd_max(hi,p+extent);
     i++;
    }while(i<count&&simd_all(key==floor(at[i].root.xz/52.f)));
    stands.push_back({.5f*(lo+hi),.5f*length(hi-lo),start,i});
   }
   for(auto& buf:visible){
    buf=[dev newBufferWithLength:4*1024*1024 options:MTLResourceStorageModeShared];
    buf.label=@"Visible plant indices and blends";
   }
   geometry=pipeline(dev,library,@"groveVertex",@"groveFinish",false);
   cast=pipeline(dev,library,@"groveShadow",@"groveCut",true);
  }
 }
 void begin(){cursor=plants=close=0;}
 void paint(Encoder e,int slot,Pipeline original,const Frustum& view,float3 eye,int pass,int quality,
            size_t& tris,size_t& calls){
  if(stands.empty())return;
  const bool depth=pass>=0;
  const auto at=(const Plant*)poses.contents;
  const float scale=quality>=3?1.f:quality==2?.79f:.62f;
  const float maxDistance=depth?pass?205.f:94.f:575.f*scale;
  size_t total=0;
  for(auto& cell:stands){
   if(length_squared(eye-cell.center)>sq(maxDistance+cell.radius)||!view.sees(cell.center,cell.radius))continue;
   for(size_t i=cell.begin;i<cell.end;i++){
    auto s=spheres[i];
    if(!view.sees(vec3(s),s.w))continue;
    const auto& item=at[i];
    auto& kind=kinds[int(item.form.w)];
    const float distance=length(eye-vec3(s));
    const float size=std::max(item.root.w*kind.height,s.w*1.2f);
    const float limit=std::min(maxDistance,scale*(61.f+55.f*size));
    if(distance>limit)continue;
    // Reserve space for the complete transition even on the nearer
    // shadow map. Large palms used to switch meshes in a single frame
    // when the usual transition extended beyond the shadow frustum.
    const float start=std::min(.5f*limit,scale*std::min(72.f,13.f+3.83f*size));
    const float far=start*1.50f;
    // A single signed coverage selects complementary pixels from the
    // two versions of a plant. Preserve the same sample on both draws.
    auto add=[&](int level,float coverage){
     int q=int(roundf(2047.f*coverage));
     if(!q){if(coverage>=0.f)return;q=2047;}
     kind.pair[level].list.push_back(uint32_t(i)|(uint32_t(q)<<20));
     total++;
    };
    if(!depth){plants++;close+=distance<start;}
    if(pass<=0){
     if(distance<=start){add(0,1.f);continue;}
     if(distance<far){
      float blend=curve(start,far,distance);
      if(blend<1.f)add(0,blend>0.f?-blend:1.f);
      add(1,blend);
      continue;
     }
    }
    add(1,1.f-curve(depth?.86f*limit:.78f*limit,limit,distance));
   }
  }
  if(!total)return;
  if((cursor+total)*sizeof(uint32_t)>visible[slot].length)fail(@"Grove visibility buffer is full");
  [e setRenderPipelineState:depth?cast:geometry];
  for(int i=0;i<6;i++)[e setFragmentTexture:images[i] atIndex:i+9];
  [e setVertexBuffer:poses offset:0 atIndex:10];
  auto entries=(uint32_t*)visible[slot].contents;
  for(auto& kind:kinds)for(auto& mesh:kind.pair){
   auto& list=mesh.list;
   if(list.empty())continue;
   memcpy(entries+cursor,list.data(),list.size()*4);
   [e setVertexBuffer:visible[slot] offset:cursor*4 atIndex:11];
   [e setVertexBuffer:mesh.v offset:0 atIndex:0];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:mesh.count indexType:MTLIndexTypeUInt16
     indexBuffer:mesh.i indexBufferOffset:0 instanceCount:list.size()];
   cursor+=list.size();tris+=list.size()*mesh.count/3;
   if(!depth)calls++;
   list.clear();
  }
  [e setRenderPipelineState:original];
 }
};
