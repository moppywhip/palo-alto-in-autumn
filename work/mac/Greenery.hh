#pragma once
// Cross between different silhouettes over a band of viewing distances.
// The two draws share a threshold. Positive coverage keeps samples below
// the threshold and negative coverage keeps the complementary samples.
// This is for the visible surface. Shadow cascades already blend in depth.
struct Greenery {
 int level;
 float coverage=1;
 bool split=false;

 // A descending transition from level n to n-1 near a distance limit.
 static Greenery at(int n,float distance,float limit,float halfWidth){
  float t=std::clamp(.5f+.5f*(limit-distance)/halfWidth,0.f,1.f);
  if(t<.001f)return {n-1};
  if(t>.999f)return {n};
  return {n,t*t*(3.f-2.f*t),true};
 }
 static Greenery tree(float d,float near,float mid,float limit){
  mid=std::min(mid,.82f*limit);
  if(d<near*1.079f)return at(2,d,near,near*.079f);
  if(d<mid*1.072f)return at(1,d,mid,mid*.072f);
  // The distant atlas can already be visible through the canopy.
  return {0,1-curve(.905f*limit,limit,d)};
 }
 static Greenery shrub(float d,int quality){
  if(quality>2){
   if(d<9.f)return at(4,d,7.831f,1.156f);
   if(d<16.4f)return at(3,d,14.355f,1.948f);
   if(d<30.f)return at(2,d,25.861f,3.136f);
   return at(1,d,62.348f,6.734f);
  }
  if(quality==2){
   if(d<8.3f)return at(3,d,7.165f,1.092f);
   if(d<17.f)return at(2,d,14.831f,1.96f);
   return at(1,d,47.244f,5.108f);
  }
  return at(1,d,24+quality*9,3.231f);
 }
};
