#pragma once
#include "Grove.hh"

// The last grove mesh already contains millions of leaf and bark triangles
// from a single vantage point. Capture the *same* trees with their actual
// textures and normals. Distant roots stay planted in survey coordinates.
struct TreeLine {
 struct Tree {float4 center,dimensions;};
 Pipeline draw=nil;
 Texture pigments=nil,normals=nil;
 Buffer forest=nil;
 size_t trees=0;
 void load(Queue queue,id<MTLLibrary> library,const Grove& grove,id<MTLDepthStencilState> writeNear){
  // mac/view.py can run against the shader bundle of an older preview.
  if(grove.stands.empty()||![library.functionNames containsObject:@"treeLine"])return;
  auto dev=queue.device;
  vector<Tree> visible;
  auto plants=static_cast<const Grove::Plant*>(grove.poses.contents);
  for(size_t i=0;i<grove.spheres.size();i++){
   auto& plant=plants[i];
   int kind=int(plant.form.w);
   auto& shape=grove.kinds[kind];
   float h=plant.root.w*shape.height,w=shape.radius*length(plant.form.xy);
   if(h<3.f||w<.31f)continue;
   auto s=grove.spheres[i];
   float size=std::max(h,1.2f*s.w);
   // Phase matches the autumn pigment in groveVertex. Keep the view
   // attached to a given tree so turning never switches its silhouette.
   auto layer=kind*4+int(((i*228719u)&1023u)>>8);
   visible.push_back({vec4(vec3(s),h*.52f),{w*1.04f,size,plant.form.z,float(layer)}});
  }
  if(visible.empty())return;
  trees=visible.size();
  forest=[dev newBufferWithBytes:visible.data() length:trees*sizeof(Tree) options:MTLResourceStorageModeShared];
  if(!forest)fail(@"Missing distant tree data");
  draw=pipeline(dev,library,@"treeLine",@"treeLineFinish",false);
  auto stamp=[MTLRenderPipelineDescriptor new];
  stamp.vertexFunction=[library newFunctionWithName:@"portraitVertex"];
  stamp.fragmentFunction=[library newFunctionWithName:@"portraitFinish"];
  for(int k=0;k<2;k++)stamp.colorAttachments[k].pixelFormat=Color;
  stamp.depthAttachmentPixelFormat=Depth;
  NSError* error=nil;
  auto paint=[dev newRenderPipelineStateWithDescriptor:stamp error:&error];
  if(!paint)fail(error.localizedDescription);
  constexpr int edge=112;
  auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:edge height:edge mipmapped:true];
  desc.textureType=MTLTextureType2DArray;
  desc.arrayLength=grove.kinds.size()*4;
  desc.storageMode=Private;desc.usage=Target;
  pigments=[dev newTextureWithDescriptor:desc];normals=[dev newTextureWithDescriptor:desc];
  if(!pigments||!normals)fail(@"Missing distant tree textures");
  pigments.label=@"Campus canopy";normals.label=@"Campus canopy normals";
  auto depth=texture(dev,@"Canopy depth",edge,edge,Depth,Target);
  auto command=[queue commandBuffer];
  for(size_t j=0;j<desc.arrayLength;j++)@autoreleasepool{
   const auto& kind=grove.kinds[j/4];
   const auto& model=kind.pair[0];
   auto pass=[MTLRenderPassDescriptor renderPassDescriptor];
   for(int k=0;k<2;k++){
    auto out=pass.colorAttachments[k];
    out.texture=k?normals:pigments;out.slice=j;
    out.loadAction=MTLLoadActionClear;out.storeAction=MTLStoreActionStore;
    out.clearColor=MTLClearColorMake(0,0,0,0);
   }
   pass.depthAttachment.texture=depth;pass.depthAttachment.loadAction=MTLLoadActionClear;
   pass.depthAttachment.storeAction=MTLStoreActionDontCare;pass.depthAttachment.clearDepth=0;
   auto e=[command renderCommandEncoderWithDescriptor:pass];
   [e setRenderPipelineState:paint];[e setDepthStencilState:writeNear];
   float angle=float(j%4)*1.570796327f;
   float4 study={std::max(kind.radius,.001f),std::max(kind.height,.001f),cosf(angle),sinf(angle)};
   [e setVertexBytes:&study length:sizeof(study) atIndex:1];
   float turn=(float(j%4)+.5f)*.25f;
   [e setFragmentBytes:&turn length:sizeof(turn) atIndex:1];
   [e setVertexBuffer:model.v offset:0 atIndex:0];
   for(int i=0;i<6;i++)[e setFragmentTexture:grove.images[i] atIndex:i+9];
   [e drawIndexedPrimitives:MTLPrimitiveTypeTriangle indexCount:model.count indexType:MTLIndexTypeUInt16 indexBuffer:model.i indexBufferOffset:0];
   [e endEncoding];
  }
  auto blit=[command blitCommandEncoder];
  [blit generateMipmapsForTexture:pigments];[blit generateMipmapsForTexture:normals];
  [blit endEncoding];[command commit];
 }
 void paint(Encoder e,size_t& tris,size_t& calls)const{
  if(!trees)return;
  [e setRenderPipelineState:draw];
  [e setVertexBuffer:forest offset:0 atIndex:0];
  [e setFragmentTexture:pigments atIndex:9];[e setFragmentTexture:normals atIndex:10];
  [e drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:4 instanceCount:trees];
  calls++;tris+=trees*2;
 }
};
