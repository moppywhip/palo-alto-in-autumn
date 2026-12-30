// No live audio device. Send single key events through the exact graph
// used in the application and check pitch, dynamics and release.
#include "../mac/Piano.hh"
#include <cstdio>
#include <chrono>
using namespace RecitalAudio;
static void check(bool ok,const char* reason){
 if(!ok)throw std::runtime_error(reason);
}
static void projection(){
 Player eye;
 eye.x=-1278.496f;eye.y=-.863f;eye.z=642.342f;eye.a=.951573f+float(M_PI_2);eye.b=-.62f;eye.fov=65;
 float2 u={cosf(.951573f),sinf(.951573f)},v={-u.y,u.x};
 for(float aspect:{1.5f,1.6f,1.7777778f,2.36f}){
  int naturals=0;
  for(int i=0;i<88;i++){
   bool black=Piano::black(i);
   float lateral=(black?26-naturals:25.5f-naturals++)*.02353f;
   float2 p=float2{-1281.64338f,640.88152f}+u*(3.016f+lateral)+v*(-1.224f+(black?.148f:.05f));
   float3 rel=float3{p.x,black?-1.36f:-1.378f,p.y}-eye.pos();
   float3 f=eye.dir(),r=side(f);
   float depth=dot(rel,f)*tanf(radians(eye.fov)*.5f);
   float x=500*(aspect+dot(rel,r)/depth),y=500*(1.f-dot(rel,cross(r,f))/depth);
   check(x>0&&x<aspect*1000&&y>0&&y<1000,"Keyboard off screen");
   check(Piano::pick(eye,x,y,aspect*1000,1000)==i,"Ray picked an adjacent key");
  }
  check(naturals==52,"Key count");
 }
 check(Piano::pick(eye,400,0,1200,750)<0,"Click on case played a note");
}
static void controls(){
 Piano p;
 std::array<unsigned char,89> vis={};
 bool hit[88]={};
 for(int o=0;o<=7;o++){
  p.octave=o;
  for(auto code:Piano::codes){
   p.key(code,true);
   for(int i=0;i<88;i++)if(p.contacts[i])hit[i]=true;
   p.key(code,false);
  }
 }
 for(bool x:hit)check(x,"Key missing from typing layout");
 p.release();p.octave=4;
 p.key(0,true);
 p.point(39,false);
 p.transpose(-1);
 p.key(0,false);
 p.move(1/30.f,vis);
 check(p.contacts[39]==1&&vis[39]==255,"Lost mouse contact on octave shift");
 p.point(-1,false);
 p.key(49,true);
 p.move(.08f,vis);p.move(.08f,vis);
 check(vis[39]==0&&vis[88]==255,"Pedal held physical key down");
 p.release();p.move(.07f,vis);
 for(int i=0;i<89;i++)check(!p.contacts[i]&&!vis[i],"Key stuck after release");
 check(!p.key(12,true)&&!p.key(8,true)&&!p.key(53,true),"Q, C, or Esc was swallowed");
}
static double power(const float* l,int n){
 double s=0;
 for(int i=0;i<n;i++)s+=double(l[i])*l[i];
 return std::sqrt(s/n);
}
static void measure(){
 constexpr int size=rate/3;
 std::vector<float> l(size),r(size);
 double weakest=1,peak=0;
 for(int i=0;i<88;i++){
  auto a=std::make_unique<Instrument>();
  a->keys.down(i);a->keys.volume=1;
  a->render(l.data(),r.data(),size);
  double rms=power(l.data(),size);
  weakest=std::min(weakest,rms);
  double omega=6.283185307179586*27.5*std::exp2(i/12.)/rate;
  double real=0,imag=0;
  for(int j=0;j<size;j++){
   real+=l[j]*std::cos(omega*j);imag+=l[j]*std::sin(omega*j);
   peak=std::max(peak,double(std::abs(l[j])));
  }
  check(std::hypot(real,imag)/size>.066*rms,"Missing fundamental");
 }
 check(weakest>.009&&peak<.94,"Out of range");
 printf("All 88 keys. Minimum RMS %.4f, peak %.4f\n",weakest,peak);
 for(bool held:{false,true}){
  auto a=std::make_unique<Instrument>();
  a->keys.volume=1;
  a->keys.pedal=held;
  a->keys.down(48);a->keys.up(48);
  a->render(l.data(),r.data(),size);
  double opening=power(l.data(),size);
  a->render(l.data(),r.data(),size);
  a->render(l.data(),r.data(),size);
  double tail=power(l.data(),size);
  check(held?tail>.15*opening:tail<.029*opening,"Incorrect damper response");
  a->keys.pedal=0;
  for(int j=0;j<6;j++)a->render(l.data(),r.data(),size);
  check(power(l.data(),size)<.0001,"Lingered after release");
 }
}
static void graph(){
 auto a=std::make_shared<Instrument>();
 auto engine=[AVAudioEngine new];
 Piano::connect(engine,a);
 AVAudioFormat* fmt=[[AVAudioFormat alloc] initStandardFormatWithSampleRate:rate channels:2];
 NSError* err=nil;
 BOOL ready=[engine enableManualRenderingMode:AVAudioEngineManualRenderingModeOffline
   format:fmt maximumFrameCount:512 error:&err];
 check(ready&&[engine startAndReturnError:&err],"No offline engine");
 auto buf=[[AVAudioPCMBuffer alloc] initWithPCMFormat:fmt frameCapacity:512];
 a->keys.volume=1;
 a->keys.down(48);
 bool heard=false;
 for(int i=0;i<22;i++){
  auto result=[engine renderOffline:512 toBuffer:buf error:&err];
  check(result==AVAudioEngineManualRenderingStatusSuccess,"Offline render failed");
  if(power(buf.floatChannelData[0],buf.frameLength)>.025)heard=true;
 }
 [engine stop];
 check(heard,"No sound through AVAudioSourceNode");
}
int main(){
 @autoreleasepool{try{
  controls();projection();measure();graph();
  puts("Key layout, pointer, pedal, damping and audio graph passed.");
 }catch(const std::exception& e){fprintf(stderr,"Piano: %s\n",e.what());return 1;}}
 return 0;
}
