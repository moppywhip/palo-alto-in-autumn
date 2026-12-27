#pragma once
#include "Support.hh"

// The marine layer is well above our playable elevation range. Prepare a
// small repeating slab in world coordinates and integrate the sun path once
// per lighting preset. A reflection and a direct view sample the same slab.
// Pausing motion freezes the current gust. Traffic, crossings, fountains
// and the rest of the simulation retain their independent clock.
inline float breeze(float now,bool wind,const Frame& previous,bool initialized){
 if(!initialized||now<previous.eyeTime.w)return wind?now:0.f;
 return previous.breeze.x+(wind?now-previous.eyeTime.w:0.f);
}

struct Clouds {
 static constexpr int across=256,high=48;
 Compute vapor,scatter;
 Texture fill,light;
 int lit=-1;
 void setup(GPU dev,id<MTLLibrary> lib){
  vapor=program(dev,lib,@"condense");
  scatter=program(dev,lib,@"scatterClouds");
  auto texture3D=[&](NSString* label,MTLPixelFormat format){
   auto d=[MTLTextureDescriptor new];
   d.textureType=MTLTextureType3D;d.pixelFormat=format;
   d.width=across;d.height=across;d.depth=high;
   d.storageMode=Private;d.usage=RW;
   Texture t=[dev newTextureWithDescriptor:d];t.label=label;
   if(!t)fail([@"Could not allocate " stringByAppendingString:label]);
   return t;
  };
  fill=texture3D(@"Water and turbulence",MTLPixelFormatRG8Unorm);
  light=texture3D(@"Cloud scattering",MTLPixelFormatRGBA8Unorm);
 }
 void prepare(Coder e,int preset){
  if(preset==lit)return;
  auto launch=[&](Compute kernel){
   [e setComputePipelineState:kernel];
   [e dispatchThreads:MTLSizeMake(across,across,high) threadsPerThreadgroup:MTLSizeMake(8,8,2)];
  };
  [e setTexture:fill atIndex:0];
  if(lit<0)launch(vapor);
  [e setTexture:light atIndex:1];launch(scatter);
  lit=preset;
 }
};
