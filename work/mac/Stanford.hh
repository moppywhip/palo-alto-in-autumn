#pragma once
#include "Support.hh"

// Surface and building data share one origin, depth buffer and shadow pass
// with the city. Texture layers are deduplicated across building boundaries.
struct Stanford {
 struct Reader {
  const unsigned char *begin,*end;
  const unsigned char* take(size_t n){
   if(n>size_t(end-begin))fail(@"Incomplete Stanford survey");
   auto at=begin;begin+=n;return at;
  }
  template<class T>T read(){T value;memcpy(&value,take(sizeof(value)),sizeof(value));return value;}
 };
 struct Picture {int group,layer;const unsigned char* bytes;size_t length;};
 vector<Geom> tiles;
 vector<Geom> nearby;
 array<Texture,4> images;
 Buffer surfaces=nil;
 Pipeline pipelineState=nil;
 void load(GPU dev,Queue queue,id<MTLLibrary> library,NSString* base,Art& art){
  auto file=path(base,@"campus.bin");
  if(![NSFileManager.defaultManager fileExistsAtPath:file])return;
  @autoreleasepool{
   NSError *error=nil;
   __attribute__((objc_precise_lifetime)) NSData* data=[NSData dataWithContentsOfFile:file options:NSDataReadingMappedAlways error:&error];
   if(!data)fail(error.localizedDescription);
   auto bytes=(const unsigned char*)data.bytes;
   Reader src={bytes,bytes+data.length};
   if(memcmp(src.take(8),"OVAL0001",8))fail(@"Unknown campus file");
   auto count=src.read<uint32_t>(),width=src.read<uint32_t>(),lines=src.read<uint32_t>();
   if(count>16000||!width||!lines||lines>16384)fail(@"Invalid campus index");
   auto lengths=src.read<array<uint32_t,4>>();
   surfaces=[dev newBufferWithBytes:src.take(lines*32u) length:lines*32u options:MTLResourceStorageModeShared];
   surfaces.label=@"Stanford finishes";
   vector<Picture> pictures;
   for(int bank=0;bank<4;bank++){
    int w=256<<bank;
    auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:w height:w mipmapped:true];
    if(lengths[bank]>2048)fail(@"Too many textures in campus file");
    desc.textureType=MTLTextureType2DArray;desc.arrayLength=std::max(1u,lengths[bank]);desc.usage=MTLTextureUsageShaderRead;
    desc.storageMode=Shared;
    images[bank]=[dev newTextureWithDescriptor:desc];
    if(!images[bank])fail(@"Unable to allocate Stanford materials");
    images[bank].label=@"Stanford exterior details";
    for(uint32_t layer=0;layer<lengths[bank];layer++){
     size_t size=src.read<uint32_t>();
     pictures.push_back({bank,int(layer),src.take(size),size});
    }
   }
   auto list=pictures.data();
   std::atomic<bool> damaged=false;
   auto bad=&damaged;
   dispatch_apply(pictures.size(),dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t i){@autoreleasepool{
    const Picture& picture=list[i];
    auto blob=CFDataCreateWithBytesNoCopy(nullptr,picture.bytes,picture.length,kCFAllocatorNull);
    auto source=CGImageSourceCreateWithData(blob,nullptr);
    auto image=source?CGImageSourceCreateImageAtIndex(source,0,nullptr):nullptr;
    if(image)art.upload(image,this->images[picture.group],picture.layer);
    else *bad=true;
    if(source)CFRelease(source);
    CFRelease(blob);
   }});
   if(damaged)fail(@"Damaged image in Stanford survey");
   auto upload=[queue commandBuffer];
   auto blit=[upload blitCommandEncoder];
   for(auto tex:images)[blit generateMipmapsForTexture:tex];
   [blit endEncoding];[upload commit];
   pipelineState=pipeline(dev,library,@"campusVertex",@"campusFinish",false);
   tiles.reserve(count);
   for(uint32_t i=0;i<count;i++){
    src.read<int32_t>();
    auto n=src.read<uint32_t>(),m=src.read<uint32_t>();
    if(!n||!m||m%3||n>8000000||m>24000000)fail(@"Invalid campus tile dimensions");
    auto dims=src.read<array<float,6>>();
    float3 lo={dims[0],dims[1],dims[2]},hi={dims[3],dims[4],dims[5]};
    auto g=make_shared<Mesh>();
    g->num=n;g->count=m;g->center=.5f*(lo+hi);g->radius=.5f*length(hi-lo);
    g->v=[dev newBufferWithBytes:src.take(n*sizeof(Vertex)) length:n*sizeof(Vertex) options:MTLResourceStorageModeShared];
    g->i=[dev newBufferWithBytes:src.take(m*4) length:m*4 options:MTLResourceStorageModeShared];
    if(!g->v||!g->i)fail(@"Unable to allocate campus geometry");
    for(uint32_t j=0;j<m;j++)if(g->index()[j]>=n)fail(@"Campus index is out of bounds");
    for(uint32_t j=0;j<n;j++){
     const auto& v=g->verts()[j];
     if(unsigned((v.mat+64)*256+v.ao)>=lines)fail(@"Unknown Stanford material");
    }
    tiles.push_back(std::move(g));
   }
   if(src.begin!=src.end)fail(@"Unexpected campus data");
  }
 }
 void prepare(float3 p,float radius){
  nearby.clear();
  for(auto& g:tiles)if(length(g->center-p)<g->radius+radius)nearby.push_back(g);
 }
 void paint(Encoder e,const Frustum& frustum,bool shadows,Pipeline street,size_t& tris,size_t& calls){
  if(nearby.empty())return;
  if(!shadows){
   [e setRenderPipelineState:pipelineState];
   [e setFragmentBuffer:surfaces offset:0 atIndex:5];
   for(int i=0;i<4;i++)[e setFragmentTexture:images[i] atIndex:5+i];
  }
  for(auto& g:nearby)if(frustum.sees(g->center,g->radius)){
   [e setVertexBuffer:g->v offset:0 atIndex:0];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:g->count indexType:MTLIndexTypeUInt32 indexBuffer:g->i indexBufferOffset:0];
   tris+=g->count/3;
   if(!shadows)calls++;
  }
  if(!shadows)[e setRenderPipelineState:street];
 }
};
