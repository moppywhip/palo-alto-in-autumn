#pragma once
#include "Support.hh"
#include "SurveyData.hh"

// Surface and building data share one origin, depth buffer and shadow pass
// with the city. Texture layers are deduplicated across building boundaries.
struct Stanford {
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
   CampusData survey(data);
   surfaces=[dev newBufferWithBytes:survey.materials length:survey.lines*sizeof(CampusWalk::Surface) options:MTLResourceStorageModeShared];
   if(!surfaces)fail(@"Unable to allocate Stanford finishes");
   surfaces.label=@"Stanford finishes";
   for(int bank=0;bank<4;bank++){
    int w=256<<bank;
    auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:w height:w mipmapped:true];
    desc.textureType=MTLTextureType2DArray;desc.arrayLength=std::max(1u,survey.lengths[bank]);desc.usage=MTLTextureUsageShaderRead;
    desc.storageMode=Shared;
    images[bank]=[dev newTextureWithDescriptor:desc];
    if(!images[bank])fail(@"Unable to allocate Stanford materials");
    images[bank].label=@"Stanford exterior details";
   }
   auto list=survey.pictures.data();
   std::atomic<bool> damaged=false;
   auto bad=&damaged;
   dispatch_apply(survey.pictures.size(),dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t i){@autoreleasepool{
    const auto& picture=list[i];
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
   tiles.reserve(survey.count);
   for(uint32_t i=0;i<survey.count;i++){
    auto tile=survey.tile();
    auto g=make_shared<Mesh>();
    g->num=tile.n;g->count=tile.m;
    g->center=.5f*(tile.lo+tile.hi);g->radius=.5f*length(tile.hi-tile.lo);
    g->v=[dev newBufferWithBytes:tile.vertices length:tile.n*sizeof(Vertex) options:MTLResourceStorageModeShared];
    g->i=[dev newBufferWithBytes:tile.indices length:tile.m*4 options:MTLResourceStorageModeShared];
    if(!g->v||!g->i)fail(@"Unable to allocate campus geometry");
    tile.validate(g->verts(),g->index(),survey.lines);
    tiles.push_back(std::move(g));
   }
   survey.src.finish();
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
