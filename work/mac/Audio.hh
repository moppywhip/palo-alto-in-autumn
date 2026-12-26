#pragma once
#import <AVFoundation/AVFoundation.h>
#include "City.hh"
#include <random>
#include <cstring>
// Short, non-musical effects built from filtered noise in memory. All players
// are prepared on launch. A step never has to fetch an asset from disk.
struct Audio {
 AVAudioPlayer *bed=nil,*water=nil,*road=nil,*wheels=nil,*rail=nil,*shutter=nil;
 AVAudioPlayer *steps[8]={};
 bool muted=false,paused=false,silent=false,ready=false;
 float volume=.72f;
 double lastStep=0,lastUpdate=-1;
 int stepNumber=0;
 static NSData* effect(int type,int seed=0){
  constexpr uint32_t rate=24000;
  std::mt19937 random(49291+type*117+seed*3);
  std::uniform_real_distribution<float> noise(-1,1);
  float duration=type==0?.277f:type==1?.312f:3.5f;
  uint32_t n=rate*duration;
  NSMutableData *d=[NSMutableData dataWithLength:44+n*2];
  uint8_t* b=(uint8_t*)d.mutableBytes;
  auto tag=[&](int k,const char* s){memcpy(b+k,s,4);};
  auto u32=[&](int k,uint32_t x){memcpy(b+k,&x,4);};
  auto u16=[&](int k,uint16_t x){memcpy(b+k,&x,2);};
  tag(0,"RIFF");u32(4,36+n*2);tag(8,"WAVE");tag(12,"fmt ");u32(16,16);u16(20,1);u16(22,1);
  u32(24,rate);u32(28,rate*2);u16(32,2);u16(34,16);tag(36,"data");u32(40,n*2);
  int16_t* dst=(int16_t*)(b+44);
  float low=0,mid=0,dull=0,rustle=0;
  for(int i=0;i<n;i++){
   float t=float(i)/rate,N=noise(random);
   low+=(N-low)*(.043f+seed*.0013f);mid+=(N-mid)*.244f;dull+=(mid-dull)*.036f;
   float s=0;
   if(type==0){
    auto pop=[&](float a,float duration){return t<a?0.f:expf(-(t-a)/duration);};
    s=(low-dull*.47f)*3.13f*pop(.001f,.045f);
    s+=(mid-low)*.325f*pop(.037f,.048f);
    if(random()%99==0&&t>.029&&t<.16)rustle=1;
    rustle*=.977f;
    s+=(N-mid)*rustle*(seed>=4?.154f:.041f)*pop(.028f,.103f);
   }
   if(type==1)for(float at:{.004f,.043f,.105f}){
    float delay=t-at;
    if(delay>0)s+=((mid-low)*1.12f+(N-mid)*.29f)*expf(-delay/.011f);
   }
   if(type==2)s=(N*.292f+mid*.281f-low*.17f)*(.81f+.08f*sinf(t*11.f));
   if(type==3)s=(low*.56f+dull*.59f);
   if(type==4)s=(mid-low)*(.351f+.11f*sinf(t*47.f));
   if(type==5)s=(mid*.31f+low+dull*.371f)*(.731f+.141f*sinf(t*29.f));
   s*=sat(t*910.f)*sat((duration-t)*660.f);
   dst[i]=(int16_t)std::clamp(s*32244.f,-32767.f,32767.f);
  }
  return d;
 }
 static AVAudioPlayer* player(NSData* data,bool loop=false){
  if(!data)return nil;
  NSError* error=nil;
  auto a=[[AVAudioPlayer alloc] initWithData:data error:&error];
  if(!a){NSLog(@"Sound unavailable %@",error.localizedDescription);return nil;}
  a.numberOfLoops=loop?-1:0;a.volume=0;
  [a prepareToPlay];if(loop)[a play];
  return a;
 }
 void setup(NSString* folder){
  if(silent)return;
  bed=player([NSData dataWithContentsOfFile:path(folder,@"trees.mp3")],true);
  water=player(effect(2),true);road=player(effect(3),true);wheels=player(effect(4),true);rail=player(effect(5),true);
  shutter=player(effect(1));
  for(int i=0;i<8;i++)steps[i]=player(effect(0,i));
  ready=true;
 }
 void reset(){
  for(auto a:{bed,water,road,wheels,rail})[a setVolume:0 fadeDuration:.128];
  lastUpdate=-1;
 }
 ~Audio(){
  for(auto a:{bed,water,road,wheels,rail,shutter})[a stop];
  for(auto a:steps)[a stop];
 }
 void click(){
  if(silent||muted||paused)return;
  shutter.volume=volume*.375f;shutter.currentTime=0;[shutter play];
 }
 void update(City& city,bool bike,bool menu){
  if(muted||paused||silent||!ready)return;
  double now=seconds();
  auto& p=city.p;
  if(!menu&&city.foot&&now-lastStep>.142){
   lastStep=now;
   int n=(stepNumber++%4)+((city.terrain==0||city.terrain==7)?4:0);
   AVAudioPlayer* fx=steps[n];fx.volume=volume*(.201f+sat(p.speed*.141f)*.239f);
   fx.pan=n%2?.127f:-.127f;fx.currentTime=0;[fx play];
  }
  if(now-lastUpdate<.123)return;
  lastUpdate=now;
  float x=p.x,z=p.z;
  float sub=sat((.5f-p.y)*.25f);
  float center=sat(1-fabsf(z)/119)*sat((x+161)/70)*sat((615-x)/70);
  float heavy=sat(1-std::min(fabsf(x+173),fabsf(z-1010-.64f*x))/44);
  float d=std::min(hypotf(x-14.2f,z-16.71f),hypotf(x-435.1f,z-25.43f)*1.28f);
  auto set=[&](AVAudioPlayer *a,float v){[a setVolume:volume*(menu?.41f:1)*v fadeDuration:.186];};
  set(bed,(.681f-.204f*center)*(1-.716f*sub));
  set(water,.169f*sq(sat(1-d/20)));
  set(road,.047f*center+.097f*heavy+.062f*sub);
  set(wheels,bike&&!menu?.123f*sat(p.speed*.131f):0);
  float train=0,pan=0;
  for(const auto& a:city.traffic)if(a.kind==4){
   float u=a.x-x,v=a.z-z,r=hypotf(u,v);
   float gain=sq(sat(1-r/118.f))*(.14f+.86f*sat(fabsf(a.data[2])*.053f));
   if(gain>train){train=gain;pan=(-sinf(p.a)*u+cosf(p.a)*v)/std::max(12.f,r);}
  }
  rail.pan=pan*.74f;
  set(rail,.31f*train);
 }
};
