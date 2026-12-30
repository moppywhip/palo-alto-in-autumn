#pragma once
#include "Support.hh"

struct Vista {
 struct Header{char key[4];uint32_t cells,vertices,indices;};
 struct Cell{float x,z,r;uint32_t first,count,pad[3];};
 static_assert(sizeof(Cell)==32&&sizeof(Header)==16);
 Buffer mesh;
 Pipeline scenery;
 Texture crowns;
 void makeCrowns(Queue queue,id<MTLLibrary> lib,City& city,Texture maps,id<MTLDepthStencilState> writeNear){
  GPU d=queue.device;
  auto stamp=[MTLRenderPipelineDescriptor new];
  stamp.vertexFunction=[lib newFunctionWithName:@"treeStudy"];
  stamp.fragmentFunction=[lib newFunctionWithName:@"treePaint"];
  stamp.colorAttachments[0].pixelFormat=Color;stamp.depthAttachmentPixelFormat=Depth;
  NSError* error=nil;
  Pipeline paint=[d newRenderPipelineStateWithDescriptor:stamp error:&error];
  if(!paint)fail(error.localizedDescription);
  auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:256 height:256 mipmapped:true];
  desc.textureType=MTLTextureType2DArray;desc.arrayLength=114+city.measuredSizes.size();desc.storageMode=Private;desc.usage=Target;
  crowns=[d newTextureWithDescriptor:desc];crowns.label=@"Distant canopy forms";
  if(!crowns)fail(@"Missing crown atlas");
  auto depth=texture(d,@"Crown depth",256,256,Depth,Target);
  auto cmd=[queue commandBuffer];
  for(auto [kind,v]:city.treeKeys){
   bool measured=v>=Tree::measured;
   float2 extent=measured?city.measuredSizes.at(v-Tree::measured):float2{1,1};
   auto model=city.arboretum.at(2000+Tree::model(kind,v));
   auto pass=[MTLRenderPassDescriptor renderPassDescriptor];
   auto dst=pass.colorAttachments[0];
   dst.texture=crowns;dst.slice=measured?114+v-Tree::measured:kind*6+v;dst.loadAction=MTLLoadActionClear;
   dst.clearColor=MTLClearColorMake(0,0,0,0);dst.storeAction=MTLStoreActionStore;
   pass.depthAttachment.texture=depth;pass.depthAttachment.loadAction=MTLLoadActionClear;
   pass.depthAttachment.clearDepth=0;pass.depthAttachment.storeAction=MTLStoreActionDontCare;
   auto e=[cmd renderCommandEncoderWithDescriptor:pass];
   [e setRenderPipelineState:paint];[e setDepthStencilState:writeNear];
   [e setVertexBuffer:model->v offset:0 atIndex:0];
   [e setVertexBytes:&extent length:sizeof(extent) atIndex:1];
   [e setFragmentTexture:maps atIndex:0];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:model->count indexType:MTLIndexTypeUInt32 indexBuffer:model->i indexBufferOffset:0];
   [e endEncoding];
  }
  auto blit=[cmd blitCommandEncoder];[blit generateMipmapsForTexture:crowns];[blit endEncoding];[cmd commit];
 }
 void setup(GPU d,id<MTLLibrary> library,NSString* root){
  scenery=pipeline(d,library,@"longView",@"citySilhouette",false);
  NSData* bytes=[NSData dataWithContentsOfFile:path(root,@"vista.mesh") options:NSDataReadingMappedIfSafe error:nil];
  auto p=static_cast<const Header*>(bytes.bytes);
  if(bytes.length<16||memcmp(p->key,"VIEW",4)||!p->cells||!p->vertices||!p->indices||
    16+sizeof(Cell)*p->cells+size_t(p->vertices)*16+size_t(p->indices)*4!=bytes.length)
    fail(@"Distant city file is incomplete");
  auto cells=reinterpret_cast<const Cell*>(p+1);
  for(int j=0;j<p->cells;j++)if(cells[j].first+size_t(cells[j].count)>p->indices)fail(@"Missing distant city tile");
  mesh=[d newBufferWithBytes:p length:bytes.length options:MTLResourceStorageModeShared];
  if(!mesh)fail(@"Unable to load distant city");
  mesh.label=@"Distant rooftops & tree line";
 }
 size_t draw(Encoder e,const Frame& f,const Frustum& frustum,size_t& draws){
  auto p=static_cast<const Header*>(mesh.contents);
  auto cells=reinterpret_cast<const Cell*>(p+1);
  size_t v=16+sizeof(Cell)*p->cells,idx=v+size_t(p->vertices)*16;
  [e setRenderPipelineState:scenery];
  [e setFragmentTexture:crowns atIndex:5];
  [e setVertexBuffer:mesh offset:v atIndex:0];
  [e setVertexBuffer:mesh offset:16 atIndex:3];
  size_t total=0;
  for(int j=0;j<p->cells;j++){
   auto& c=cells[j];
   float3 center={c.x,0,c.z};
   if(!frustum.sees(center,c.r))continue;
   float d=length(center-vec3(f.eyeTime));
   if(d+c.r<120.f||d-c.r>float(f.proj.w))continue;
   [e setVertexBufferOffset:16+sizeof(Cell)*j atIndex:3];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:c.count indexType:MTLIndexTypeUInt32 indexBuffer:mesh indexBufferOffset:idx+size_t(c.first)*4];
   draws++;total+=c.count/3;
  }
  return total;
 }
};
