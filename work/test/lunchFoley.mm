#include "../mac/Audio.hh"
int main(){@autoreleasepool{
 for(int i=0;i<14;i++){
  auto effect=i<12?Audio::effect(0,i):Audio::effect(i==12?3:7);
  NSString *file=[NSString stringWithFormat:@"build/lunch/foley%02d.wav",i];
  if(![effect writeToFile:file atomically:YES])return 1;
 }
 return 0;
}}
