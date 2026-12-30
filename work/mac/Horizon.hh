#pragma once
#include "Support.hh"

// The local ground field is centred on University & Emerson, like city
// geometry. Keep one set of profiles for both eyes and polished surfaces.
struct Horizon {
 static constexpr int side=2048,bearings=4096,ranges=32;
 static constexpr int rows=224;
 Compute project,shade;
 Texture land,ridge,hills;
 float3 origin={1e6f,0,0};
 int season=-1;
 void setup(GPU dev,id<MTLLibrary> lib,NSString* root){
  project=program(dev,lib,@"projectTerrain");
  shade=program(dev,lib,@"shadeTerrain");
  NSData* elevations=[NSData dataWithContentsOfFile:path(root,@"peninsula.dem")];
  if(elevations.length!=side*side*2)fail(@"Missing or incomplete Peninsula ground survey");
  land=texture(dev,@"Peninsula and Diablo Range",side,side,MTLPixelFormatR16Snorm,MTLTextureUsageShaderRead,MTLStorageModeShared);
  [land replaceRegion:MTLRegionMake2D(0,0,side,side) mipmapLevel:0 withBytes:elevations.bytes bytesPerRow:side*2];
  ridge=texture(dev,@"Ridge profiles",bearings,ranges);
  hills=texture(dev,@"Illuminated slopes",bearings,rows);
 }
 void prepare(Coder e,const Frame& f,int preset){
  // Most camera movement is rotation. Reproject when the observer moves,
  // not on every frame. At street altitude the first range is 1 km away.
  float3 p=vec3(f.eyeTime);
  if(season==preset&&length(p-origin)<.61f)return;
  [e setTexture:land atIndex:0];[e setTexture:ridge atIndex:1];
  dispatch(e,project,bearings,ranges);
  [e setTexture:hills atIndex:2];
  dispatch(e,shade,bearings,rows);
  origin=p;season=preset;
 }
};
