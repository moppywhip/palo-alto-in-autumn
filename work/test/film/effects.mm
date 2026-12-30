// Export the original game effects at their native sample rate.
#include "../../mac/Audio.hh"

int main(int argc,char** argv){
 @autoreleasepool {
  if(argc!=2){fprintf(stderr,"Provide an empty directory for the effects.\n");return 2;}
  auto folder=[NSString stringWithUTF8String:argv[1]];
  for(int i=0;i<=20;i++){
   auto effect=i<12?Audio::effect(0,i):Audio::effect(i-11);
   NSString* name=[NSString stringWithFormat:@"fx%02d.wav",i];
   auto file=[folder stringByAppendingPathComponent:name];
   if([[NSFileManager defaultManager] fileExistsAtPath:file]||![effect writeToFile:file atomically:YES])return 1;
  }
 }
 return 0;
}
