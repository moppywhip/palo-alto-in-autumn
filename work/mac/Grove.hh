#pragma once
#include "Stanford.hh"
#include "PlantData.hh"

// Poses are immutable. Only the indices and the coverage of the visible
// instances are written each frame. One bin holds a short length of hedge
// or a stand of trees without an arbitrary limit on the number of plants.
struct Grove {
 using Plant=PlantData::Plant;
 struct Level {Buffer v,i;uint32_t count;vector<uint32_t> list;};
 struct PlantKind:PlantData::Shape {Level pair[2];};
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
   if(!data)fail(@"Unable to read Stanford planting inventory");
   PlantData survey(data);
   auto& src=survey.images;
   auto count=survey.count;
   const int widths[]={256,512,1024,256,1024,512},heights[]={256,512,1024,1024,512,1024};
   const auto& sizes=survey.layers;
   for(int t=0;t<6;t++){
    int w=widths[t],h=heights[t];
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
   src.finish();
   kinds.resize(survey.species.size());
   for(size_t k=0;k<kinds.size();k++){
    auto& kind=kinds[k];
    static_cast<PlantData::Shape&>(kind)=survey.species[k].shape;
    for(int j=0;j<2;j++){
     auto& mesh=kind.pair[j];
     const auto& model=survey.species[k].pair[j];
     mesh.count=model.m;
     mesh.v=[dev newBufferWithBytes:model.vertices length:model.n*sizeof(Vertex) options:MTLResourceStorageModeShared];
     mesh.i=[dev newBufferWithBytes:model.indices length:2*model.m options:MTLResourceStorageModeShared];
     if(!mesh.v||!mesh.i)fail(@"Unable to allocate plants");
    }
   }
   if(!count)return;
   poses=[dev newBufferWithBytes:survey.poses length:count*sizeof(Plant) options:MTLResourceStorageModeShared];
   if(!poses)fail(@"Invalid plant inventory");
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
     PlantData::validate(plant,kinds.size());
     auto& kind=kinds[int(plant.form.w)];
     PlantData::trunk(walk,plant,kind);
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
