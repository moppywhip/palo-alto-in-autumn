#pragma once
// Blend fine spray over the lit scene, before temporal reconstruction.
// Reversed depth keeps water behind the bronze, the pool rim and the
// player. The scene's alpha channel still contains linear view depth.
struct Fountain {
 enum : unsigned { white=1, oldUnion=2 };
 Pipeline jets,cascade;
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
  d.label=@"Old Union spill and central jet";
  d.vertexFunction=[library newFunctionWithName:@"unionSpray"];
  if(!d.vertexFunction)fail(@"Missing Old Union spray");
  cascade=[device newRenderPipelineStateWithDescriptor:d error:&error];
  if(!cascade)fail(error.localizedDescription);
 }
 unsigned visible(const Frame& f)const{
  const float3 center={-2079.081f,13.26f,901.078f};
  const float3 basin={-2099.656f,11.79f,852.685f};
  const float3 eye=vec3(f.eyeTime);
  unsigned mask=0;
  if(jets&&length_squared(center-eye)<141*141&&Frustum(f.clip).sees(center,5.51f))mask|=white;
  if(cascade&&length_squared(basin-eye)<124*124&&Frustum(f.clip).sees(basin,2.35f))mask|=oldUnion;
  return mask;
 }
 void draw(unsigned mask,id<MTLCommandBuffer> command,const Frame& f,Texture hdr,Texture depth,id<MTLDepthStencilState> test){
  auto d=[MTLRenderPassDescriptor renderPassDescriptor];
  d.depthAttachment.texture=depth;
  d.depthAttachment.loadAction=MTLLoadActionLoad;
  d.depthAttachment.storeAction=MTLStoreActionStore;
  auto a=d.colorAttachments[0];
  a.texture=hdr;
  a.loadAction=MTLLoadActionLoad;
  a.storeAction=MTLStoreActionStore;
  auto e=[command renderCommandEncoderWithDescriptor:d];
  e.label=@"Campus fountains";
  [e setDepthStencilState:test];
  [e setVertexBytes:&f length:sizeof(f) atIndex:0];
  if(mask&white){
   [e setRenderPipelineState:jets];
   [e drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:4 instanceCount:20*757];
  }
  if(mask&oldUnion){
   [e setRenderPipelineState:cascade];
   [e drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:4 instanceCount:96*144];
  }
  [e endEncoding];
 }
};
