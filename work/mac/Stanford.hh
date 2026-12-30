#pragma once
#include "Support.hh"
#include "SurveyData.hh"

// Surface and building data share one origin, depth buffer and shadow pass
// with the city. Texture layers are deduplicated across building boundaries.
struct Stanford {
 vector<Geom> tiles;
 vector<Geom> nearby;
 // Each survey tile has a second index range for long sight lines.
 // Retained triangles use the exact same vertices, UVs and light pass.
 struct Range {size_t first,count;float height;};
 Buffer skyline=nil;
 vector<Range> spans;
 vector<size_t> horizon;
 array<Texture,4> images;
 Buffer surfaces=nil;
 Pipeline pipelineState=nil,glazing=nil;
 static constexpr int clearGlass=-19;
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
   vector<uint32_t> skylineIndices;
   auto material=(const CampusWalk::Surface*)surfaces.contents;
   for(uint32_t i=0;i<survey.count;i++){
    auto tile=survey.tile();
    auto g=make_shared<Mesh>();
    g->num=tile.n;g->count=tile.m;
    g->center=.5f*(tile.lo+tile.hi);g->radius=.5f*length(tile.hi-tile.lo);
    g->v=[dev newBufferWithBytes:tile.vertices length:tile.n*sizeof(Vertex) options:MTLResourceStorageModeShared];
    g->i=[dev newBufferWithBytes:tile.indices length:tile.m*4 options:MTLResourceStorageModeShared];
    if(!g->v||!g->i)fail(@"Unable to allocate campus geometry");
    tile.validate(g->verts(),g->index(),survey.lines);
    size_t first=skylineIndices.size();
    auto vertices=g->verts();
    auto end=g->index()+g->count;
    vector<uint32_t> panes;
    for(auto it=g->index();it<end;it+=3){
     const auto& a=vertices[*it];
     auto ab=vertices[it[1]].pos()-a.pos(),ac=vertices[it[2]].pos()-a.pos();
     // Keep the continuous terrain, even skinny triangles along a seam.
     // Suppress sub-pixel trim at the far end of Palm Drive.
     auto& style=material[(int(a.mat)+64)*256+a.ao];
     // Keep clear glass for the same optical pass as downtown. All
     // glass remains in the collision mesh. A shadow or reflected ray
     // through the pane can still see the furnishings behind it.
     if(style.detail==clearGlass){
      panes.insert(panes.end(),it,it+3);
      continue;
     }
     if(!panes.empty())std::copy_n(it,3,it-panes.size());
     if(style.grade!=1.f&&length_squared(cross(ab,ac))<.30f*.30f)continue;
     skylineIndices.insert(skylineIndices.end(),it,it+3);
    }
    if(!panes.empty()){
     g->panes=uint32_t(panes.size());
     g->count-=g->panes;
     std::copy(panes.begin(),panes.end(),g->index()+g->count);
     if(!glazing)glazing=pipeline(dev,library,@"campusVertex",@"shopGlass",false);
    }
    spans.push_back({first,skylineIndices.size()-first,tile.hi.y-tile.lo.y});
    tiles.push_back(std::move(g));
   }
   survey.src.finish();
   if(!skylineIndices.empty()){
    skyline=[dev newBufferWithBytes:skylineIndices.data() length:skylineIndices.size()*4 options:MTLResourceStorageModeShared];
    if(!skyline)fail(@"Unable to allocate Stanford skyline");
   }
  }
 }
 // At eye level, retain the landmarks that rise above the tree line.
 // Heights in the western hills exceed the roof of many buildings, so
 // use the local walking surface to distinguish an upper floor.
 void prepare(float3 p,float radius,float far,bool elevated){
  nearby.clear();horizon.clear();
  for(size_t i=0;i<tiles.size();i++){
   auto& g=tiles[i];
   float distance=length(g->center-p)-g->radius;
   if(distance<radius)nearby.push_back(g);
   else if(distance<far&&spans[i].count&&(elevated||spans[i].height>24.f))horizon.push_back(i);
  }
 }
 void windows(Encoder e,const Frustum& frustum,size_t& tris,size_t& calls){
  if(!glazing)return;
  for(auto& g:nearby){
   if(!g->panes||!frustum.sees(g->center,g->radius))continue;
   [e setRenderPipelineState:glazing];
   [e setVertexBuffer:g->v offset:0 atIndex:0];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:g->panes indexType:MTLIndexTypeUInt32
                indexBuffer:g->i indexBufferOffset:size_t(g->count)*4];
   tris+=g->panes/3;calls++;
  }
 }
 void paint(Encoder e,const Frustum& frustum,bool shadows,Pipeline street,size_t& tris,size_t& calls){
  if(nearby.empty()&&(shadows||horizon.empty()))return;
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
  if(shadows)return;
  for(auto j:horizon){
   auto& g=tiles[j];
   if(!frustum.sees(g->center,g->radius))continue;
   auto span=spans[j];
   [e setVertexBuffer:g->v offset:0 atIndex:0];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:span.count indexType:MTLIndexTypeUInt32
      indexBuffer:skyline indexBufferOffset:span.first*4];
   tris+=span.count/3;calls++;
  }
  [e setRenderPipelineState:street];
 }
};
