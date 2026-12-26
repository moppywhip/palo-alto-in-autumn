#import <Metal/Metal.h>
#import <MetalKit/MetalKit.h>
#import <AppKit/AppKit.h>
#import <MetalFX/MetalFX.h>
int main(){
 @autoreleasepool{
  id <MTLDevice> gpu=MTLCreateSystemDefaultDevice();
  if(!gpu){puts("No Metal device");return 2;}
  printf("GPU %s, working set %.2fGB, ray traversal %d, ray traversal in vertex render %d, MetalFX temporal %d\n",gpu.name.UTF8String,gpu.recommendedMaxWorkingSetSize/1e9,gpu.supportsRaytracing,gpu.supportsRaytracingFromRender,[MTLFXTemporalScalerDescriptor supportsDevice:gpu]);
  NSError* error=nil;
  NSString* probe=@"#include <metal_stdlib>\n#include <metal_raytracing>\nusing namespace metal; kernel void test(device float *p [[buffer(0)]], uint id[[thread_position_in_grid]]){p[id]=exp2(2.f);}";
  id <MTLLibrary> lib=[gpu newLibraryWithSource:probe options:nil error:&error];
  if(!lib){NSLog(@"%@",error);return 3;}
  auto pipe=[gpu newComputePipelineStateWithFunction:[lib newFunctionWithName:@"test"] error:&error];
  auto b=[gpu newBufferWithLength:128 options:MTLResourceStorageModeShared];auto q=[gpu newCommandQueue];auto cb=[q commandBuffer];
  auto e=[cb computeCommandEncoder];[e setComputePipelineState:pipe];[e setBuffer:b offset:0 atIndex:0];[e dispatchThreads:MTLSizeMake(32,1,1) threadsPerThreadgroup:MTLSizeMake(32,1,1)];[e endEncoding];[cb commit];[cb waitUntilCompleted];
  printf("GPU buffer returned %.1f in %.2f ms\n",((float*)b.contents)[9],(cb.GPUEndTime-cb.GPUStartTime)*1000);
 }
}
