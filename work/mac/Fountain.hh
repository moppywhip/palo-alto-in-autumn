#pragma once
// Blend fine spray over the lit scene, before temporal reconstruction.
// Reversed depth keeps water behind the bronze, the pool rim and the
// player. The scene's alpha channel still contains linear view depth.
struct Fountain {
 Pipeline jets;
 void make(GPU device,id<MTLLibrary> library){
  auto d=[MTLRenderPipelineDescriptor new];
  d.label=@"Sunlit spray";
  d.vertexFunction=[library newFunctionWithName:@"sprayVertex"];
  d.fragmentFunction=[library newFunctionWithName:@"sprayFade"];
  if(!d.vertexFunction||!d.fragmentFunction)fail(@"Missing fountain shaders");
  d.depthAttachmentPixelFormat=Depth;
  auto a=d.colorAttachments[0];
  a.pixelFormat=HDR;
  a.blendingEnabled=YES;
  a.writeMask=MTLColorWriteMaskRed|MTLColorWriteMaskGreen|MTLColorWriteMaskBlue;
  a.sourceRGBBlendFactor=MTLBlendFactorSourceAlpha;
  a.destinationRGBBlendFactor=MTLBlendFactorOneMinusSourceAlpha;
  NSError* error=nil;
  jets=[device newRenderPipelineStateWithDescriptor:d error:&error];
  if(!jets)fail(error.localizedDescription);
 }
 bool visible(const Frame& f)const{
  const float3 center={-2079.081f,13.26f,901.078f};
  return jets&&length_squared(center-vec3(f.eyeTime))<141*141&&Frustum(f.clip).sees(center,5.51f);
 }
 void draw(id<MTLCommandBuffer> command,const Frame& f,Texture hdr,Texture depth,id<MTLDepthStencilState> test){
  auto d=[MTLRenderPassDescriptor renderPassDescriptor];
  d.depthAttachment.texture=depth;
  d.depthAttachment.loadAction=MTLLoadActionLoad;
  d.depthAttachment.storeAction=MTLStoreActionStore;
  auto a=d.colorAttachments[0];
  a.texture=hdr;
  a.loadAction=MTLLoadActionLoad;
  a.storeAction=MTLStoreActionStore;
  auto e=[command renderCommandEncoderWithDescriptor:d];
  e.label=@"White Plaza fountain";
  [e setRenderPipelineState:jets];
  [e setDepthStencilState:test];
  [e setVertexBytes:&f length:sizeof(f) atIndex:0];
  [e drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:4 instanceCount:20*757];
  [e endEncoding];
 }
};
