#pragma once
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <random>
#include <vector>
// Ring a single fixed bronze bell. The clapper contact excites several
// overlapping shell modes. Small differences between paired modes produce
// beating that slows as the short-lived partials die away.
struct BronzeStrike {
 static constexpr float duration=8.25f;
 static void render(int16_t* samples,uint32_t n,double rate){
  struct Mode {double ratio,strength,decay,split;};
  constexpr Mode tones[]={
   {.501,.105,3.314,.193},{1.,.171,2.58,.374},{1.197,.148,1.646,.326},
   {1.491,.069,1.408,.792},{2.003,.165,1.729,.55},{2.697,.061,.913,1.37},
   {3.022,.073,.687,1.122},{4.135,.054,.548,2.39},{5.52,.046,.342,2.79},
   {6.827,.034,.331,4.08},{8.148,.029,.278,5.164},{11.51,.024,.122,6.11},
   {15.91,.019,.045,7.02},{21.66,.014,.024,8.873}
  };
  std::vector<float> wave(n);
  constexpr double strike=130.813;
  for(auto m:tones)for(int pair:{0,1}){
   double phase=2*M_PI*(m.ratio*strike+pair*m.split)/rate;
   double k=2*cos(phase),amp=m.strength*(pair?.318:.682);
   double decay=exp(-(pair?1.13:1.)/(rate*m.decay));
   double last=-sin(phase),now=0;
   for(float& out:wave){
    out+=float(amp*now);
    double next=k*now-last;
    last=now;now=next;amp*=decay;
   }
  }
  std::mt19937 random(8317);
  std::uniform_real_distribution<float> noise(-1.f,1.f);
  float low=0;
  for(unsigned i=0;i<n;i++){
   float t=float(i/rate);
   low+=.508f*(noise(random)-low);
   float hit=t<.15f?.368f*expf(-127*t)*low:0;
   float trim=std::min(1.f,float((n-i)/(rate*.76)));
   samples[i]=int16_t(31100*std::clamp((wave[i]+hit)*std::min(1.f,t*1073.f)*trim,-1.f,1.f));
  }
 }
};
