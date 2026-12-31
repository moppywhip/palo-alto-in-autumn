#pragma once
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <random>
#include <vector>

// The chapel's longest return paths are far too slow for a single
// filtered tap. Render the three contacts and their short reflection
// tails once, before the walk. No mixing or allocation on a footstep.
struct ChurchStep {
 static constexpr float duration=1.235f;
 static void render(int16_t* dst,int n,int rate,int floor,int seed){
  std::mt19937 rng(7237+seed*241+floor*958);
  std::uniform_real_distribution<float> noise(-1.f,1.f);
  bool soft=floor==1,board=floor==2;
  std::vector<float> dry(n),out(n);
  const float attack=.00152f;
  float low=0,mid=0,body=0;
  for(int i=0;i<n&&i<rate*.28f;i++){
   float t=float(i)/rate;
   float next=noise(rng);
   low+=(next-low)*(.038f+seed*.0013f);
   mid+=(next-mid)*(soft?.142f:.328f);
   body+=(low-body)*.053f;
   auto impulse=[](float t,float k){return t<=0.f?0.f:expf(-k*t);};
   float toe=t-(.048f+seed*.0022f);
   float strike=impulse(t,soft?24.f:43.f);
   float roll=impulse(toe,20.f);
   float brush=(mid-low)*(soft?.133f:board?.24f:.283f)*roll;
   float tap=(low+.713f*body)*(soft?.827f:1.941f)*strike;
   if(!soft)tap+=(mid-low)*(board?.183f:.813f)*impulse(t,board?38.f:86.f);
   if(board){
    float w=6.2831853f*(83.f+seed*3.f)*t;
    tap+=.112f*(sinf(w)+.352f*sinf(2.32f*w))*impulse(t,34.f);
   }
   dry[i]=(tap+brush)*std::min(t/attack,1.f);
  }
  // Early reflections from the columns, side walls and timber roof.
  // Path lengths in metres from an aisle, relative to direct sound.
  constexpr float paths[]={10.85f,14.23f,18.91f,23.71f,28.09f,33.18f,40.43f};
  constexpr float weights[]={.13f,-.18f,.106f,.122f,-.09f,.068f,.071f};
  for(int j=0;j<7;j++){
   float filter=0.f;
   int d=int((paths[j]+noise(rng)*.48f)*rate/343.f);
   for(int i=d;i<n&&i<d+rate*.31f;i++){
    filter+=.523f*(dry[i-d]-filter);
    out[i]+=filter*weights[j];
   }
  }
  // A four-line scattering network. Incommensurate delays avoid a
  // flutter echo, and stone returns lose air before the midrange.
  int length[]={int(rate*.03673f),int(rate*.04702f),int(rate*.06184f),int(rate*.07321f)};
  std::array<std::vector<float>,4> ring;
  float pole[4]={};
  for(int j=0;j<4;j++)ring[j].resize(length[j]);
  float peak=.685f;
  for(int i=0;i<n;i++){
   float sum=0;
   for(int j=0;j<4;j++){
    float v=ring[j][i%length[j]];
    pole[j]+=.432f*(v-pole[j]);
    sum+=pole[j];
   }
   for(int j=0;j<4;j++)
    ring[j][i%length[j]]=(.5f*sum-pole[j])*.791f+dry[i]*(j&1?-.147f:.167f);
   float tail=pole[0]+pole[1]-pole[2]+pole[3];
   out[i]+=dry[i]+tail*std::min(1.f,i/(rate*.119f));
   peak=std::max(peak,fabsf(out[i]));
  }
  float gain=(soft?14311.f:board?21657.f:24832.f)/peak;
  for(int i=0;i<n;i++)dst[i]=int16_t(out[i]*gain*std::min(1.f,(n-1-i)/(rate*.105f)));
 }
};
