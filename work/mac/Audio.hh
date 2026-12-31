#pragma once
#import <AVFoundation/AVFoundation.h>
#include "City.hh"
#include "BronzeStrike.hh"
#include "ChurchStep.hh"
#include <random>
#include <cstring>
// Prepare the sound bed, filtered noise effects, and eight short dry-leaf
// recordings on launch. A step never has to fetch an asset from disk.
struct Audio {
 AVAudioPlayer *bed=nil,*water=nil,*road=nil,*wheels=nil,*rail=nil,*crossing=nil,*shutter=nil,*china=nil,*dining=nil,*bronze=nil;
 AVAudioPlayer *steps[28]={},*rustle[8]={};
 double lastLeaf=-1;
 bool carillonReady=false;
 unsigned light=0,heavy=0;
 bool muted=false,paused=false,silent=false,ready=false;
 float volume=.72f;
 double lastStep=0,lastUpdate=-1;
 int stepNumber=0;
 static NSData* effect(int type,int seed=0){
  constexpr uint32_t rate=24000;
  std::mt19937 random(49291+type*117+seed*3);
  std::uniform_real_distribution<float> noise(-1,1);
  float duration=type==10?ChurchStep::duration:type==9?BronzeStrike::duration:type==0?.277f:type==1?.312f:type==6?2.4f:type==7?.57f:type==8?.397f:3.5f;
  uint32_t n=rate*duration;
  NSMutableData *d=[NSMutableData dataWithLength:44+n*2];
  uint8_t* b=(uint8_t*)d.mutableBytes;
  auto tag=[&](int k,const char* s){memcpy(b+k,s,4);};
  auto u32=[&](int k,uint32_t x){memcpy(b+k,&x,4);};
  auto u16=[&](int k,uint16_t x){memcpy(b+k,&x,2);};
  tag(0,"RIFF");u32(4,36+n*2);tag(8,"WAVE");tag(12,"fmt ");u32(16,16);u16(20,1);u16(22,1);
  u32(24,rate);u32(28,rate*2);u16(32,2);u16(34,16);tag(36,"data");u32(40,n*2);
  int16_t* dst=(int16_t*)(b+44);
  if(type==10){
   ChurchStep::render(dst,n,rate,1+seed/4,seed%4);
   return d;
  }
  if(type==9){
   BronzeStrike::render(dst,n,rate);
   return d;
  }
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
    // A longer scrape, with a few releasing pebbles under the instep.
    if(seed>=8){
     if(random()%236==0&&t>.045f&&t<.178f)rustle=1;
     s+=.44f*(N-mid)*rustle*pop(.081f,.127f);
     s+=.39f*(mid-dull)*pop(.027f,.091f);
    }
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
   if(type==6){
    // Inharmonic decay and the short, noisy impact of the clapper.
    float age=fmodf(t+.054f,.48f);
    float ring=.304f*sinf(5328.f*age)+.137f*sinf(5429.f*age)+.13f*sinf(8275.f*age)
              +.127f*sinf(15749.f*age)+.068f*sinf(19517.f*age);
    s=ring*expf(-age*8.72f)*sat(age*442.f)+.37f*(N-low)*expf(-age*111.f);
   }
   if(type==7){
    // Ceramic foot on the table, then the shorter ring of the cutlery.
    s=.464f*(mid+low)*expf(-92.f*t)+.286f*sinf(1069.f*t)*expf(-72.f*t);
    for(float start:{0.f,.0423f,.0581f}){
     float u=t-start;
     if(u<0)continue;
     float tap=start==0?.283f:.143f;
     float ring=.61f*sinf(9527.f*u)+.321f*sinf(17437.f*u)+.26f*sinf(24584.f*u);
     s+=tap*sat(u*1356.f)*expf(-18.4f*u)*(ring+.841f*N*expf(-261.f*u));
    }
   }
   if(type==8){
    // A low push of water, a noisy impact, then air bubbles
    // collapsing on the way back to the surface.
    float hit=t-.009f;
    if(hit>=0){
     s=(low*1.67f+dull*1.22f)*expf(-17.8f*hit);
     s+=(N-mid)*.312f*expf(-22.f*hit)*sat(hit*156.f);
    }
    if(random()%232u==0)rustle=1.f;
    rustle*=.986f;
    float left=std::max(0.f,t-.061f);
    s+=(mid-dull)*.703f*rustle*expf(-8.34f*left);
    for(int j=0;j<7;j++){
     float u=t-.027f*float(j)-.022f-seed*.00351f;
     if(u<0)continue;
     float rate=float((j*127+seed*347)%919+250);
     s+=.118f*sinf(6.283185f*rate*u*(1.f+u*4.6f))*sat(1821.f*u)*expf(-63.28f*u-7.f*t);
    }
   }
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
  shutter=player(effect(1));china=player(effect(7));bronze=player(effect(9));
  dining=player([NSData dataWithContentsOfFile:path(folder,@"restaurant.aif")],true);
  crossing=player(effect(6),true);
  for(int i=0;i<12;i++)steps[i]=player(effect(0,i));
  for(int i=0;i<4;i++)steps[12+i]=player(effect(8,i));
  for(int i=0;i<12;i++)steps[16+i]=player(effect(10,i));
  for(int i=0;i<8;i++)rustle[i]=player([NSData dataWithContentsOfFile:path(folder,[NSString stringWithFormat:@"leaf%d.aif",i])]);
  ready=true;
 }
 void reset(){
  for(auto a:{bed,water,road,wheels,rail,crossing,dining})[a setVolume:0 fadeDuration:.128];
  if(paused||muted){
   for(auto a:rustle)[a stop];
   for(auto a:steps)[a stop];
   [shutter stop];[china stop];[bronze stop];
  }
  lastUpdate=-1;
 }
 ~Audio(){
  for(auto a:{bed,water,road,wheels,rail,crossing,shutter,china,dining,bronze})[a stop];
  for(auto a:steps)[a stop];
  for(auto a:rustle)[a stop];
 }
 void serve(){
  if(silent||muted||paused||!ready)return;
  china.volume=volume*.433f;china.currentTime=0;[china play];
 }
 void click(){
  if(silent||muted||paused)return;
  shutter.volume=volume*.375f;shutter.currentTime=0;[shutter play];
 }
 // The contact can cover several blades and several frames. Choose one
 // scuff per sweep. Reserve the longer tails for piles and rolling tyres.
 int soundFor(float energy,bool bike,double now){
  if(energy<=0||now-lastLeaf<(bike?.174:.135))return -1;
  lastLeaf=now;
  if(energy>1.24f||(bike&&energy>.51f))return 5+int(heavy++%3);
  static constexpr int shortTakes[]={0,4,2,1,3,4,0,1,2,3};
  return shortTakes[light++%10];
 }
 void update(City& city,bool bike,bool menu,float time){
  float energy=city.dryLeaves;
  city.dryLeaves=0;
  if(muted||paused||silent||!ready)return;
  double now=seconds();
  if(!menu){
   int n=soundFor(energy,bike,now);
   if(n>=0){
    AVAudioPlayer *a=rustle[n];
    a.volume=volume*(.084f+.331f*sat(energy*.58f));
    a.pan=city.leafSide;a.currentTime=0;[a play];
   }
  }
  auto& p=city.p;
  // At the first footfall out of the elevator, ring a single bell.
  // Moving between openings or reopening a menu never retriggers it.
  if(city.tower==City::cabin)carillonReady=true;
  else if(city.tower!=City::belfry){
   carillonReady=false;
   if(bronze.playing)[bronze setVolume:0 fadeDuration:.34];
  }
  if(!menu&&city.foot&&now-lastStep>.142){
   if(carillonReady&&city.tower==City::belfry){
    carillonReady=false;
    bronze.volume=volume*.288f;bronze.currentTime=0;[bronze play];
   }
   lastStep=now;
   int n=(stepNumber++%4)+(city.church?12+4*city.church:city.terrain==178?12:p.z< -456&&p.y<.89f?8:(city.terrain==0||city.terrain==7)?4:0);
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
  // The two screens share a lobby but are set well back from Emerson.
  float spill=city.auditorium?(city.seated?.043f:.165f):1;
  if(city.recital==2)spill*=.037f;
  else if(p.x< -1248.f&&p.x> -1314.f&&p.z>609.f&&p.z<672.f){
   float2 d=float2{p.x+1281.64338f,p.z-640.88152f};
   float u=dot(d,float2{.580403f,.814329f})/30.56f;
   float v=dot(d,float2{-.814329f,.580403f})/20.399f;
   spill*=.103f+.897f*sat((u*u+v*v-.878f)*2.37f);
  }
  if(city.tower==City::cabin)spill*=.078f;
  if(city.tower==City::lobby)spill*=.311f;
  if(city.church)spill*=.056f;
  auto set=[&](AVAudioPlayer *a,float v){[a setVolume:volume*spill*(menu?.41f:1)*v fadeDuration:.186];};
  if(z< -456){
   // Open creek bed. Only the bridge itself cuts the high frequencies.
   float bank=sat((.81f-p.y)*.25f);
   heavy=std::max(sat(1-fabsf(x+304)/41),sat(1-fabsf(x-819)/33))*(1-.58f*bank);
   sub*=.168f;
  }
  float room=city.diningGain;
  set(dining,.402f*room);
  spill*=1-.873f*room;
  set(bed,(.681f-.204f*center)*(1-.716f*sub));
  float dx=-2079.081f-x,dz=901.078f-z;
  float plaza=hypotf(dx,dz);
  water.pan=plaza<45?(-sinf(p.a)*dx+cosf(p.a)*dz)*.76f/std::max(7.f,plaza):0;
  set(water,.169f*sq(sat(1-d/20))+.268f*sq(sat(1-plaza/41.f)));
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
  // The two bells are well outside each other's audible radius.
  const bool churchill=city.oldPaloAlto&&z>402.f;
  float u=(churchill?-194.089f:-194.236f)-x,v=(churchill?1404.f:-600.36f)-z,range=hypotf(u,v);
  crossing.pan=std::clamp((-sinf(p.a)*u+cosf(p.a)*v)/std::max(10.f,range),-1.f,1.f)*.85f;
  const float railTime=time+city.railOffset;
  float phase=churchill?std::min(fmodf(railTime+136.97681f,207.f),fmodf(railTime+31.02319f,207.f)):
    std::min(fmodf(railTime+104.f,207.f),fmodf(railTime+64.f,207.f));
  set(crossing,phase<34.67f?.118f*sq(sat(1-range/117.f)):0);
 }
};
