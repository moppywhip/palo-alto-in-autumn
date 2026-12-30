#pragma once
// Coordinate, vertex and actor data shared by the offline tools and the
// game. The map builder can read these without a GPU or a script engine.
#import <Foundation/Foundation.h>
#import <simd/simd.h>
#include <vector>
#include <array>
#include <algorithm>
#include <unordered_map>
#include <utility>
#include <cstdint>
#include <memory>
#include <stdexcept>
#include <string>
#include <cmath>
#include <atomic>
#include <mutex>
#include <cstdio>
#include <exception>
using namespace simd;
using std::max;
using std::min;
using std::vector;
using std::array;
using std::shared_ptr;
using std::make_shared;
static double seconds(){return NSProcessInfo.processInfo.systemUptime;}
static inline NSString* path(NSString* base,NSString* f){return [base stringByAppendingPathComponent:f];}
static NSString* readFile(NSString* base,NSString* file){
 NSError* err=nil;
 NSString* s=[NSString stringWithContentsOfFile:path(base,file) encoding:NSUTF8StringEncoding error:&err];
 if(!s)throw std::runtime_error(err.localizedDescription.UTF8String);
 return s;
}
static NSString* vecString(float3 p){return [NSString stringWithFormat:@"%.3f %.3f %.3f",p.x,p.y,p.z];}
static inline id parseJSON(NSString* str){
 return [NSJSONSerialization JSONObjectWithData:[str dataUsingEncoding:NSUTF8StringEncoding] options:0 error:nil];
}
static inline float radians(float a){return a*.017453292519943295769;}
static inline float3 rgb(uint32_t t){return float3{float((t>>16)&255),float((t>>8)&255),float(t&255)}/255.f;}
static inline float sat(float x){return std::clamp(x,0.f,1.f);}
static inline float sq(float x){return x*x;}
struct Vertex{
 float x,y,z,u,v;
 unsigned char red,green,blue,ao;
 signed char nx,ny,nz,mat;
 float3 pos()const{return float3{x,y,z};}
 float3 col()const{return float3{float(red),float(green),float(blue)}/255.f;}
 float3 norm()const{return float3{float(nx),float(ny),float(nz)}/126.f;}
};
static_assert(sizeof(Vertex)==28);
static void fail(NSString* s){throw std::runtime_error(s.UTF8String);}
static inline float curve(float lo,float hi,float a){float y=sat((a-lo)/(hi-lo));return y*y*(3.f-2.f*y);}

struct Mesh;
using Geom=shared_ptr<Mesh>;
struct Actor{
 int key;
 float x,y,z,angle;
 uint32_t color;
 float scale,kind;
 float data[8]={};
};
