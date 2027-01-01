#pragma once
// The projected diameter of a contact wire is under one pixel for most
// of a platform. Give it an analytic footprint in the lit scene, before
// temporal reconstruction. Each stream follows the renderer's frame slot.
struct CableRenderer {
 Pipeline lines=nil;
 Buffer stream[3]={nil,nil,nil};
 vector<Geom> blocks;
 vector<Cable> visible;
 void make(GPU dev,id<MTLLibrary> lib){
  auto d=[MTLRenderPipelineDescriptor new];
  d.label=@"Overhead line coverage";
  d.vertexFunction=[lib newFunctionWithName:@"cableVertex"];
  d.fragmentFunction=[lib newFunctionWithName:@"cableFinish"];
  if(!d.vertexFunction||!d.fragmentFunction)fail(@"Missing overhead line shaders");
  d.depthAttachmentPixelFormat=Depth;
  d.colorAttachments[0].pixelFormat=HDR;
  d.colorAttachments[1].pixelFormat=MTLPixelFormatRG16Float;
  NSError* error=nil;
  lines=[dev newRenderPipelineStateWithDescriptor:d error:&error];
  if(!lines)fail(error.localizedDescription);
 }
 bool prepare(const Frame& f,int slot,GPU dev){
  visible.clear();
  if(blocks.empty())return false;
  Frustum view(f.clip);
  const auto eye=vec3(f.eyeTime);
  for(const auto& b:blocks){
   if(length_squared(eye-b->center)>sq(212.f+b->radius)||!view.sees(b->center,b->radius))continue;
   visible.insert(visible.end(),b->cables.begin(),b->cables.end());
  }
  if(visible.empty())return false;
  const size_t size=visible.size()*sizeof(Cable);
  if(stream[slot].length<size)
   stream[slot]=buffer(dev,(size+16383)&~size_t(16383),@"Overhead lines");
  memcpy(stream[slot].contents,visible.data(),size);
  return true;
 }
 void draw(Cmd command,const Frame& f,int slot,Texture hdr,Texture velocity,
           Texture depth,Texture windows,id<MTLDepthStencilState> test){
  auto d=[MTLRenderPassDescriptor renderPassDescriptor];
  d.depthAttachment.texture=depth;
  d.depthAttachment.loadAction=MTLLoadActionLoad;
  d.depthAttachment.storeAction=MTLStoreActionStore;
  for(int j=0;j<2;j++){
   auto a=d.colorAttachments[j];
   a.texture=j?velocity:hdr;
   a.loadAction=MTLLoadActionLoad;
   a.storeAction=MTLStoreActionStore;
  }
  auto e=[command renderCommandEncoderWithDescriptor:d];
  e.label=@"Caltrain conductors";
  [e setRenderPipelineState:lines];
  [e setDepthStencilState:test];
  [e setVertexBytes:&f length:sizeof(f) atIndex:0];
  [e setVertexBuffer:stream[slot] offset:0 atIndex:1];
  [e setFragmentBytes:&f length:sizeof(f) atIndex:0];
  [e setFragmentTexture:windows atIndex:0];
  [e drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:4 instanceCount:visible.size()];
  [e endEncoding];
 }
};
