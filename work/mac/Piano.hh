#pragma once
#include "Support.hh"
#include "PianoVoice.hh"
#import <AVFoundation/AVFoundation.h>

// The same action drives the soundboard, the animated key, and the
// keyboard in the HUD. This object lives on the UI thread only.
struct Piano {
 // The home row plays white keys. The keys above the gaps play sharps.
 static constexpr int count=18;
 static constexpr int codes[count]={0,13,1,14,2,3,17,5,16,4,32,38,40,31,37,35,41,39};
 static constexpr char labels[]="AWSEDFTGYHUJKOLP;'";
 static constexpr int sustain=88;
 std::array<int,count> held;
 std::array<unsigned,89> contacts={};
 std::array<float,89> press={};
 int octave=4,mouse=-1;
 bool dragging=false,failed=false,space=false;
 AVAudioEngine* engine=nil;
 std::shared_ptr<RecitalAudio::Instrument> sound;
 Piano(){held.fill(-1);}
 ~Piano(){stop();}
 int first()const{return octave*12-9;} // Offset from A0
 static bool black(int i){
  switch((i+9)%12){case 1:case 3:case 6:case 8:case 10:return true;}
  return false;
 }
 static bool valid(int n){return n>=0&&n<88;}
 bool pressed(int i)const{return valid(i)&&contacts[i];}
 bool sustainDown()const{return contacts[sustain]!=0;}
 void transpose(int d){octave=std::clamp(octave+d,0,7);}
 static int letter(int code){
  for(int i=0;i<count;i++)if(codes[i]==code)return i;
  return -1;
 }
 void touch(int i,bool soft){
  if(i<0||i>sustain)return;
  press[i]=.056f;
  if(++contacts[i]!=1||!sound)return;
  if(i==sustain)sound->keys.pedal.store(1);
  else sound->keys.down(i,soft);
 }
 void lift(int i){
  if(i<0||i>sustain||!contacts[i]||--contacts[i]||!sound)return;
  if(i==sustain)sound->keys.pedal.store(0);
  else sound->keys.up(i);
 }
 bool key(int code,bool down,bool soft=false){
  if(code==49){
   if(down!=space){space=down;if(down)touch(sustain,false);else lift(sustain);}
   return true;
  }
  int slot=letter(code);
  if(slot<0)return false;
  if(down){
   // A change of register while the key is held must not make
   // the note-off refer to a different physical key.
   int index=first()+slot;
   if(valid(index)&&held[slot]==-1){
    held[slot]=index;touch(index,soft);
   }
  }else{
   lift(held[slot]);held[slot]=-1;
  }
  return true;
 }
 void point(int i,bool soft){
  if(i==mouse)return;
  lift(mouse);mouse=i;touch(mouse,soft);
 }
 void release(){
  held.fill(-1);mouse=-1;dragging=space=false;
  for(int i=0;i<=sustain;i++){
   if(contacts[i]){contacts[i]=1;lift(i);}
  }
  press.fill(0);
 }
 int gesture()const{
  // Keep the fingertips in contact for the short key travel, even
  // if the physical button was already released between frames.
  int low=0,high=0;
  for(int i=0;i<88;i++)if(contacts[i]||press[i]>0){
   if(!low)low=i+1;
   high=i+1;
  }
  return low|(high<<7)|(int(sustainDown())<<14);
 }
 void move(float dt,std::array<unsigned char,89>& action){
  for(int i=0;i<=sustain;i++){
   bool down=contacts[i]||press[i]>0;
   press[i]=std::max(0.f,press[i]-dt);
   float duration=down?.028f:.063f;
   int d=std::max(1,int(dt*(255.f/duration)));
   action[i]=(unsigned char)std::clamp(int(action[i])+(down?d:-d),0,255);
  }
 }
 // Project a click into the actual two keyboard planes. The black keys
 // end 75 mm short of the white fronts. Test the top plane first so
 // clicking below a sharp still plays the white note in front of it.
 static int pick(const Player& eye,float x,float y,float w,float h){
  if(!(w>0&&h>0))return -1;
  float3 d=eye.dir(),r=side(d),up=cross(r,d);
  float3 ray=d+((2*x-w)*r+(h-2*y)*up)*(tanf(radians(eye.fov)*.5f)/h);
  if(ray.y>=-.0001f)return -1;
  static const float2 u={cosf(.951573f),sinf(.951573f)},v={-u.y,u.x};
  auto origin=float2{-1281.64338f,640.88152f}+3.016f*u-1.224f*v;
  for(bool upper:{true,false}){
   float depth=(-2.12f+(upper?.760f:.742f)-eye.y)/ray.y;
   if(depth<=0.f||depth>1.66f)continue;
   float2 p=eye.pos().xz-origin+depth*ray.xz;
   float z=dot(p,v),a=26.f-dot(p,u)/.02353f;
   if(z<(upper?.091f:.008f)||z>.206f||a<0||a>=52.f)continue;
   int white=0;
   for(int i=0;i<88;i++){
    if(black(i)){
     if(upper&&fabsf(a-white)<.304f)return i;
    }else{
     if(!upper&&int(a)==white)return i;
     ++white;
    }
   }
  }
  return -1;
 }
 // Create the audio graph only at the piano. The block retains the
 // instrument itself, so the callback never accesses a Game or view.
 static AVAudioSourceNode* connect(AVAudioEngine* graph,
                            std::shared_ptr<RecitalAudio::Instrument> instrument){
  auto fmt=[[AVAudioFormat alloc] initStandardFormatWithSampleRate:RecitalAudio::rate channels:2];
  auto node=[[AVAudioSourceNode alloc] initWithFormat:fmt renderBlock:^OSStatus(
    BOOL* silence,const AudioTimeStamp*,AVAudioFrameCount count,AudioBufferList* out){
     if(out->mNumberBuffers!=2)return kAudio_ParamError;
     *silence=NO;
     instrument->render((float*)out->mBuffers[0].mData,(float*)out->mBuffers[1].mData,count);
     return noErr;
  }];
  [graph attachNode:node];
  [graph connect:node to:graph.mainMixerNode format:fmt];
  return node;
 }
 void start(float volume){
  if(failed)return;
  @try { startGraph(volume); }
  @catch(NSException* e){
   NSLog(@"Piano output unavailable. %@",e.reason);
   stop();failed=true;
  }
 }
 void startGraph(float volume){
  if(!engine){
   sound=std::make_shared<RecitalAudio::Instrument>();
   for(int i=0;i<88;i++)if(pressed(i))sound->keys.down(i);
   sound->keys.pedal.store(sustainDown());
   engine=[AVAudioEngine new];
   connect(engine,sound);
   [engine prepare];
  }
  sound->keys.volume.store(volume);
  if(!engine.running){
   NSError* error=nil;
   if(![engine startAndReturnError:&error]){
    NSLog(@"Piano output unavailable. %@",error);
    stop();failed=true;
   }
  }
 }
 void stop(){
  release();
  if(sound)sound->keys.volume.store(0);
  if(engine){[engine stop];engine=nil;}
  sound.reset();failed=false;
 }
};
