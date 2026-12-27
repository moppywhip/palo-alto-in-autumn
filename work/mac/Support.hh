#pragma once
#include "City.hh"
#include "Uniform.inc"
#include "Probes.hh"
#include <compression.h>
#import <MetalFX/MetalFX.h>
#import <ImageIO/ImageIO.h>
#include <map>
#include <unordered_set>
#include <limits>
#include <string_view>
using Texture=id<MTLTexture>;
using GPU=id<MTLDevice>;
using Cmd=id<MTLCommandBuffer>;
using Buffer=id<MTLBuffer>;
using Compute=id<MTLComputePipelineState>;
using Pipeline=id<MTLRenderPipelineState>;
using Queue=id<MTLCommandQueue>;
using Encoder=id<MTLRenderCommandEncoder>;
using Coder=id<MTLComputeCommandEncoder>;
static constexpr auto Shared=MTLStorageModeShared;
static constexpr auto Private=MTLStorageModePrivate;
static constexpr MTLTextureUsage RW=MTLTextureUsageShaderRead|MTLTextureUsageShaderWrite;
static constexpr MTLTextureUsage Target=MTLTextureUsageRenderTarget|MTLTextureUsageShaderRead;
static constexpr auto Depth=MTLPixelFormatDepth32Float,HDR=MTLPixelFormatRGBA16Float,Color=MTLPixelFormatRGBA8Unorm,Screen=MTLPixelFormatBGRA8Unorm;
static void fail(NSString* s){throw std::runtime_error(s.UTF8String);}
static Texture texture(GPU dev,NSString* name,int w,int h,MTLPixelFormat f=HDR,MTLTextureUsage usage=RW,MTLStorageMode storage=Private){
 auto d=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:f width:w height:h mipmapped:false];
 d.storageMode=storage;d.usage=usage;
 auto t=[dev newTextureWithDescriptor:d];t.label=name;
 if(!t)fail([@"Unable to allocate " stringByAppendingString:name]);
 return t;
}
static Buffer buffer(GPU dev,size_t len,NSString* label){
 auto b=[dev newBufferWithLength:len options:MTLResourceStorageModeShared];b.label=label;
 if(!b)fail([@"Unable to allocate " stringByAppendingString:label]);
 return b;
}
static inline float4 vec4(float3 v,float w=1){return float4{v.x,v.y,v.z,w};}
static inline float3 vec3(float4 v){return float3{v.x,v.y,v.z};}
static inline float3 side(float3 d){return normalize(cross(d,float3{0,1,0}));}
static float4x4 viewFrom(float3 origin,float3 d){
 float3 r=side(d),u=normalize(cross(r,d));
 return transpose(float4x4{vec4(r,-dot(origin,r)),vec4(u,-dot(origin,u)),vec4(-d,dot(origin,d)),float4{0,0,0,1}});
}
static float4x4 orthoLight(float3 center,float3 source,float width,int pixels){
 float3 r=side(-source),u=cross(source,r);
 auto stabilize=[&](float d){return roundf(d*pixels/(2*width))*(2*width)/pixels;};
 float sx=stabilize(dot(center,r)),sy=stabilize(dot(center,u));
 // Fixed depth span from -172 to 172 metres along the light ray
 return transpose(float4x4{vec4(r,-sx)/width,vec4(u,-sy)/width,vec4(-source,172+dot(center,source))/344.f,float4{0,0,0,1}});
}
static float halton(int i,int base){
 float s=0.f;float f=1;
 for(;i>0;i/=base){f/=base;s+=f*(i%base);}
 return s;
}
struct Frustum{
 float4 planes[6];
 Frustum(const float4x4& transform){
  auto m=transpose(transform);
  for(int k=0;k<3;k++){
   planes[2*k]=m.columns[3]-m.columns[k];
   planes[2*k+1]=k==2?m.columns[k]:m.columns[3]+m.columns[k];
  }
  for(auto& p:planes)p/=length(vec3(p));
 }
 bool sees(float3 p,float radius)const{
  for(const auto& q:planes)if(dot(q,vec4(p))< -radius)return false;
  return true;
 }
};
static Pipeline pipeline(GPU d,id<MTLLibrary> lib,NSString* vs,NSString* ps,bool shadow){
 auto fmt=[MTLRenderPipelineDescriptor new];fmt.label=ps;
 fmt.vertexFunction=[lib newFunctionWithName:vs];fmt.fragmentFunction=[lib newFunctionWithName:ps];
 if(!fmt.vertexFunction||!fmt.fragmentFunction)fail([@"Missing shaders for " stringByAppendingString:ps]);
 fmt.depthAttachmentPixelFormat=Depth;
 if(!shadow){
  fmt.colorAttachments[0].pixelFormat=Color;
  fmt.colorAttachments[1].pixelFormat=HDR;
  fmt.colorAttachments[2].pixelFormat=MTLPixelFormatRG16Float;
  fmt.colorAttachments[3].pixelFormat=MTLPixelFormatRG32Uint;
  bool glass=[ps isEqualToString:@"shopGlass"];
  for(int i=0;i<4;i++)if((i==3)!=glass)fmt.colorAttachments[i].writeMask=MTLColorWriteMaskNone;
 }
 NSError* error=nil;
 auto s=[d newRenderPipelineStateWithDescriptor:fmt error:&error];
 if(!s)fail(error.localizedDescription);return s;
}
static Compute program(GPU d,id<MTLLibrary> lib,NSString* name){
 NSError* e=nil;auto fn=[lib newFunctionWithName:name];
 if(!fn)fail([@"Unknown shader " stringByAppendingString:name]);
 auto p=[d newComputePipelineStateWithFunction:fn error:&e];
 if(!p)fail(e.localizedDescription);return p;
}
static void dispatch(Coder e,Compute shader,int w,int h){
 [e setComputePipelineState:shader];
 NSUInteger y=std::min((NSUInteger)8,shader.maxTotalThreadsPerThreadgroup/16);
 [e dispatchThreads:MTLSizeMake(w,h,1) threadsPerThreadgroup:MTLSizeMake(16,y,1)];
}
struct Art{
 GPU dev;NSString* base;
 Texture maps,signs,rooms,ambient,volume,villageVolume,scans,reflectance;
 Texture lightField(bool village){
  auto data=[NSData dataWithContentsOfFile:path(base,village?@"village.lzfse":@"lamps.lzfse") options:NSDataReadingMappedIfSafe error:nil];
  if(!data.length)fail(@"A district lighting file is missing");
  constexpr size_t count=ProbeCount*sizeof(SkyLamp);
  auto out=std::make_unique<uint8_t[]>(count);
  size_t decoded=compression_decode_buffer(out.get(),count,(const uint8_t*)data.bytes,data.length,nullptr,COMPRESSION_LZFSE);
  if(decoded!=count)fail(@"Incorrect lighting volume size");
  auto spec=[MTLTextureDescriptor new];
  spec.textureType=MTLTextureType3D;spec.pixelFormat=MTLPixelFormatRGBA8Unorm;
  spec.storageMode=Shared;spec.usage=MTLTextureUsageShaderRead;
  spec.width=ProbeWidth;spec.height=ProbeRows;spec.depth=ProbeHeight;
  auto field=[dev newTextureWithDescriptor:spec];
  if(!field)fail(@"Cannot allocate illumination probes");
  field.label=village?@"Village skylight and local illumination":@"University skylight and local illumination";
  [field replaceRegion:MTLRegionMake3D(0,0,0,ProbeWidth,ProbeRows,ProbeHeight) mipmapLevel:0 slice:0 withBytes:out.get() bytesPerRow:ProbeWidth*sizeof(SkyLamp) bytesPerImage:ProbeLayer*sizeof(SkyLamp)];
  return field;
 }
 static CGImageRef load(NSString* path){
  auto url=[NSURL fileURLWithPath:path];
  auto src=CGImageSourceCreateWithURL((__bridge CFURLRef)url,nullptr);
  if(!src)fail([@"Missing " stringByAppendingString:path]);
  auto img=CGImageSourceCreateImageAtIndex(src,0,nullptr);
  CFRelease(src);
  if(!img)fail([@"Unknown image encoding " stringByAppendingString:path]);
  return img;
 }
 void upload(CGImageRef img,Texture target,int layer=0){
  const int w=(int)target.width,h=(int)target.height;
  auto color=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
  auto bitmap=CGBitmapContextCreate(nullptr,w,h,8,w*4,color,int(kCGImageAlphaPremultipliedLast)|kCGBitmapByteOrder32Big);
  CGContextSetBlendMode(bitmap,kCGBlendModeCopy);
  CGContextDrawImage(bitmap,CGRectMake(0,0,w,h),img);
  auto ptr=CGBitmapContextGetData(bitmap);
  [target replaceRegion:MTLRegionMake2D(0,0,w,h) mipmapLevel:0 slice:layer withBytes:ptr bytesPerRow:w*4 bytesPerImage:w*h*4];
  CGContextRelease(bitmap);CGColorSpaceRelease(color);CGImageRelease(img);
 }
 Texture one(NSString* name){
  auto img=load(path(base,name));
  auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:CGImageGetWidth(img) height:CGImageGetHeight(img) mipmapped:true];
  desc.storageMode=Shared;desc.usage=MTLTextureUsageShaderRead;
  Texture tmp=[dev newTextureWithDescriptor:desc];tmp.label=name;upload(img,tmp);return tmp;
 }
 void setup(GPU d,Queue q,NSString* folder){
  dev=d;base=folder;
  auto desc=[MTLTextureDescriptor texture2DDescriptorWithPixelFormat:Color width:512 height:512 mipmapped:true];
  desc.textureType=MTLTextureType2DArray;desc.arrayLength=156;desc.storageMode=Shared;desc.usage=MTLTextureUsageShaderRead;
  maps=[dev newTextureWithDescriptor:desc];maps.label=@"Materials";
  // The source set contains paired 2048² colour and tangent-normal
  // textures, plus a lower-frequency 1024² occlusion/roughness channel.
  desc.width=desc.height=2048;desc.arrayLength=20;
  scans=[dev newTextureWithDescriptor:desc];scans.label=@"Surface scans • Poly Haven";
  desc.width=desc.height=1024;desc.arrayLength=10;
  reflectance=[dev newTextureWithDescriptor:desc];reflectance.label=@"Occlusion and roughness";
  dispatch_apply(190,dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0),^(size_t i){@autoreleasepool{
   if(i>=182){
    auto src=path(this->base,[NSString stringWithFormat:@"m%02zu.webp",i-130]);
    this->upload(load(src),this->maps,(int)i-34);
   }else if(i>=82){
    int j=int(i-82);
    auto src=path(this->base,[NSString stringWithFormat:@"ac%02d.webp",j]);
    this->upload(load(src),this->maps,j+48);
   }
   else if(i>=52){
    int j=int(i-52);
    auto src=path(this->base,[NSString stringWithFormat:@"ph%02d.jpg",j]);
    if(j%3==2)this->upload(load(src),this->reflectance,j/3);
    else this->upload(load(src),this->scans,2*(j/3)+j%3);
   }
   else if(i==51)this->volume=this->lightField(false);
   else if(i==43)this->villageVolume=this->lightField(true);
   else if(i==48)this->rooms=this->one(@"shops.webp");
   else if(i==49)this->signs=this->one(@"signs.png");
   else if(i==50)this->ambient=this->one(@"ambient.png");
   else if(i<=38||i==44||i==47){
    auto src=path(this->base,[NSString stringWithFormat:@"m%02zu.webp",i]);
    this->upload(load(src),this->maps,(int)i);
   }
  }});
  auto command=[q commandBuffer];auto blit=[command blitCommandEncoder];
  for(auto tx:{maps,signs,rooms,scans,reflectance})[blit generateMipmapsForTexture:tx];
  [blit endEncoding];[command commit];
 }
};
static void writePixels(NSString* where,int w,int h,void* bytes,int stride,bool png=true,float quality=.95){
 auto cs=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 auto bitmap=CGBitmapContextCreate(bytes,w,h,8,stride,cs,int(kCGImageAlphaNoneSkipFirst)|kCGBitmapByteOrder32Little);
 auto img=CGBitmapContextCreateImage(bitmap);
 auto url=[NSURL fileURLWithPath:where];
 auto file=CGImageDestinationCreateWithURL((__bridge CFURLRef)url,png?CFSTR("public.png"):CFSTR("public.jpeg"),1,nullptr);
 if(!file)fail([@"Unable to create " stringByAppendingString:where]);
 CGImageDestinationAddImage(file,img,(__bridge CFDictionaryRef)@{(__bridge NSString*)kCGImageDestinationLossyCompressionQuality:@(quality)});
 bool success=CGImageDestinationFinalize(file);
 CFRelease(file);CGImageRelease(img);CGContextRelease(bitmap);CGColorSpaceRelease(cs);
 if(!success)fail([@"Unable to save " stringByAppendingString:where]);
}
