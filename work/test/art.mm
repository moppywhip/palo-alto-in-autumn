#include "../mac/Support.hh"
int main(){
 @autoreleasepool{
  GPU dev=MTLCreateSystemDefaultDevice();Queue q=[dev newCommandQueue];
  if(!dev)return 2;
  Art art;auto t=seconds();
  art.setup(dev,q,@"build/ready");
  Cmd b=[q commandBuffer];[b commit];[b waitUntilCompleted];
  printf("%.2f ms art %.2fMB\n",(seconds()-t)*1000,dev.currentAllocatedSize/1e6);
  return 0;
 }
}
