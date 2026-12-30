#pragma once
#include <array>
#include <atomic>
#include <cmath>
#include <algorithm>
#include <cstdint>
#include <simd/simd.h>

// A player-driven instrument. The render block owns all oscillators and
// delay lines. Key events from the main thread use an attack count so a
// press and release between callbacks still produces one hammer strike.
namespace RecitalAudio {
using simd::float4;
using simd::float2;
static constexpr int rate=48000;
static_assert(std::atomic<uint32_t>::is_always_lock_free);
static_assert(std::atomic<float>::is_always_lock_free);

struct Keys {
 std::atomic<uint32_t> key[88]={};
 std::atomic<uint32_t> pedal{0};
 std::atomic<float> volume{0};
 void down(int i,bool gentle=false){
  uint32_t strike=(key[i].load()+4u)&~3u;
  key[i].store(strike|(gentle?3u:1u));
 }
 void up(int i){key[i].fetch_and(~1u);}
};

struct StringModes {
 // Independent left/right polarizations of each pair ring at slightly
 // different pitches. Decay and phase advance are a single complex step.
 float4 cosine={},sine={},power={},soft={};
 void prepare(int note,int first){
  double f0=27.5*std::exp2(note/12.);
  double stiffness=.000112+.00010*std::pow((note-31)/31.,2)+.0028*std::pow(note/87.,6);
  double pitchFade=.835*std::exp2((note-39.)/33.);
  for(int j=0;j<4;j++){
   int k=first+j/2;
   bool secondary=j&1;
   double beats=(.187+.0031*note+.098*std::sin(.358*note))*std::sqrt(k);
   double hz=f0*k*std::sqrt((1+k*k*stiffness)/(1+stiffness));
   if(secondary)hz+=beats;
   if(hz>16900)continue;
   double omega=6.283185307179586*hz/rate;
   double loss=(.89*pitchFade+.028*std::pow(double(k),1.53)+.000117*hz)*(secondary?.82:1.14);
   double r=std::exp(-loss/rate);
   cosine[j]=float(std::cos(omega)*r);
   sine[j]=float(std::sin(omega)*r);
   // The soundboard radiates the low fundamentals less efficiently.
   // Leave their upper partials audible through laptop speakers.
   double body=(.39+.61*hz/(hz+56.))*(1.+.47/(1.+std::pow((hz-290.)/123.,2)));
   double hammer=std::abs(std::sin(k*.390))+.068;
   double taper=std::exp(-hz/(4100.+f0))*std::pow(double(k),-.957);
   double colour=1.+.168*std::cos(2.16*k+.23*note);
   double weight=secondary?(note<11?.168:.617):1.;
   power[j]=float(.188*body*hammer*taper*colour*weight);
   soft[j]=power[j]*float(.575*std::exp(-.097*k));
  }
 }
};

struct Voice {
 struct Oscillator {float4 x={},y={};};
 static constexpr int groups=9;
 StringModes tone[groups];
 Oscillator ringing[groups];
 int bands=0,frames=0,tail=0;
 int index=0;
 uint32_t last=0,seed=1;
 float2 pan={};
 float attack=0,release=0,damper=0,felt=0,low=0;
 void prepare(int i){
  index=i;
  for(int j=0;j<groups;j++){
   tone[j].prepare(i,2*j+1);
   if(tone[j].power[0]>0)bands=j+1;
  }
  float side=.427f*(i/87.f-.5f);
  pan={.94f-side,.94f+side};
  damper=std::exp(-(35.f+.414f*i)/rate);
  seed=unsigned(3811*i+7421);
 }
 void sound(bool quiet){
  // Add a new excitation without a sample discontinuity in the ringing
  // components. This makes repeated notes possible under the pedal.
  for(int i=0;i<bands;i++){
   auto& v=ringing[i];
   float level=frames?release*(1.f-attack)*.47f:0;
   v.y*=level;
   v.x=v.x*level+(quiet?tone[i].soft:tone[i].power);
  }
  frames=rate*std::clamp(17-index/6,3,14);
  tail=0;
  attack=release=1.f;
  felt=quiet?.006f:.017f;
  low=0;
 }
 void mix(uint32_t command,bool sustain,float* left,float* right,int count){
  if((command>>2)!=(last>>2))sound(command&2);
  last=command;
  // The high treble has no dampers. The other notes decay on release
  // unless the pianist is holding the right pedal.
  if(!(command&1)&&!sustain&&index<68&&!tail)tail=1;
  if(!frames)return;
  int n=std::min(frames,count);
  for(int i=0;i<n;i++){
   float4 y={};
   for(int j=0;j<bands;j++){
    auto& v=ringing[j];
    auto& t=tone[j];
    float4 x=v.x*t.cosine-v.y*t.sine;
    v.y=v.y*t.cosine+v.x*t.sine;
    v.x=x;y+=v.y;
   }
   seed=1664525u*seed+1013904223u;
   low+=.24f*(float(int32_t(seed))*4.656612873e-10f-low);
   attack*=.987f;felt*=.9942f;
   float value=(simd_reduce_add(y)+low*felt)*release*(1.f-attack);
   left[i]+=pan.x*value;
   right[i]+=pan.y*value;
   if(tail&&tail++>480)release*=damper;
  }
  frames-=n;
  if(release<.00006f)frames=0;
 }
};

// Four unequal paths with diffuse cross-feedback. A small amount of
// high-frequency absorption lets the hammer transient remain distinct.
struct Hall {
 static constexpr int length[4]={1499,2203,2999,3613};
 float lines[4][3613]={};
 int head[4]={};
 float4 scatter={};
 float2 sample(float l,float r){
  float4 v={};
  for(int i=0;i<4;i++)v[i]=lines[i][head[i]];
  scatter+=.59f*(v-scatter);
  float4 reflection=scatter-.5f*simd_reduce_add(scatter);
  float4 next=.738f*reflection+float4{l,r,.83f*r,-.83f*l};
  for(int i=0;i<4;i++){
   lines[i][head[i]]=next[i];
   if(++head[i]==length[i])head[i]=0;
  }
  return {l+.147f*(v.x+v.z-.41f*v.y),r+.147f*(v.y-v.w+.41f*v.z)};
 }
};

struct Instrument {
 Keys keys;
 Voice voices[88];
 Hall room;
 float gain=0;
 Instrument(){for(int i=0;i<88;i++)voices[i].prepare(i);}
 void render(float* l,float* r,int n){
  std::fill_n(l,n,0.f);std::fill_n(r,n,0.f);
  bool pedal=keys.pedal.load()!=0;
  for(int i=0;i<88;i++)voices[i].mix(keys.key[i].load(),pedal,l,r,n);
  float target=keys.volume.load();
  for(int j=0;j<n;j++){
   gain+=.005f*(target-gain);
   float2 v=room.sample(l[j],r[j])*gain;
   v*=simd_rsqrt(1.f+v*v);
   l[j]=v.x;r[j]=v.y;
  }
 }
};
}
