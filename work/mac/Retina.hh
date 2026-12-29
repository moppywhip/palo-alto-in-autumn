#pragma once
#include "Support.hh"

// Reconstruct the view before bloom, print contrast and grain. Keep the
// render and presentation sizes independent, with the HUD in display pixels.
// Still photography and 1:1 views keep the native film resolve.
struct Retina {
 id<MTLFXTemporalScaler> scaler=nil;
 Texture image=nil;
 int w=0,h=0,ow=0,oh=0;
 bool prepare(GPU dev,int x,int y,int X,int Y){
  if(x==w&&y==h&&X==ow&&Y==oh)return false;
  w=x;h=y;ow=X;oh=Y;
  image=nil;scaler=nil;
  if(X<=x||Y<=y||x<320||y<240||X>x*2||Y>y*2||
     ![MTLFXTemporalScalerDescriptor supportsDevice:dev])return true;
  auto d=[MTLFXTemporalScalerDescriptor new];
  d.inputWidth=x;d.inputHeight=y;d.outputWidth=X;d.outputHeight=Y;
  d.colorTextureFormat=HDR;d.outputTextureFormat=HDR;
  d.depthTextureFormat=Depth;d.motionTextureFormat=MTLPixelFormatRG16Float;
  d.autoExposureEnabled=NO;
  scaler=[d newTemporalScalerWithDevice:dev];
  if(scaler){
   image=texture(dev,@"Display detail",X,Y,HDR,RW|scaler.outputTextureUsage);
   scaler.inputContentWidth=x;scaler.inputContentHeight=y;
   scaler.depthReversed=YES;scaler.preExposure=1.f;
   scaler.motionVectorScaleX=x;scaler.motionVectorScaleY=y;
  }
  return true;
 }
 Texture resolve(Cmd command,Texture color,Texture depth,Texture motion,const Frame& f){
  scaler.colorTexture=color;scaler.depthTexture=depth;scaler.motionTexture=motion;
  scaler.outputTexture=image;
  scaler.reset=f.film.z<.5f;
  // Projection translates geometry in screen UV. Samples shift in the
  // opposite direction, so this offset brings them back to the center.
  scaler.jitterOffsetX=f.shake.x*w;scaler.jitterOffsetY=f.shake.y*h;
  [scaler encodeToCommandBuffer:command];
  return image;
 }
};
