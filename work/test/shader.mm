#include "../mac/Support.hh"
int main(){
 @autoreleasepool{
  auto d=MTLCreateSystemDefaultDevice();
  if(!d)return 2;
  NSError* e=nil;
  NSString* src=[@"#include <metal_stdlib>\nusing namespace metal;\n" stringByAppendingString:[readFile(@"build/ready",@"Uniform.inc") stringByAppendingString:readFile(@"build/ready",@"autumn.metal")]];
  auto lib=[d newLibraryWithSource:src options:nil error:&e];
  if(e)NSLog(@"%@",e.localizedDescription);
  if(!lib)return 1;
  NSLog(@"Library %@",lib.functionNames);
  pipeline(d,lib,@"surface",@"material",false);
  pipeline(d,lib,@"shadowMap",@"cutout",true);
  return 0;
 }
}
