import {clamp,hypot,max,min,pi,cos,cos as wave} from './palette.js'
// A field-like ambient loop plus synthesized, surface-sensitive game sounds.
export class Soundscape{
 constructor(){
  this.enabled=true;this.paused=false;this.lastStep=0;this.ready=false;this.level=.72
 }
 activate(){
  if(!this.enabled||this.paused)return
  if(this.ac){if(this.ac.state!=='running')this.ac.resume().catch(()=>{});return}
  try{
   const A=window.AudioContext||window.webkitAudioContext
   if(!A)return
   const ac=this.ac=new A(),mix=this.mix=ac.createGain()
   mix.connect(ac.destination);mix.gain.value=this.level
   ac.resume().catch(()=>{})
   let n=this.noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),a=n.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
   const bed=this.bed=ac.createGain(),air=this.air=ac.createBiquadFilter()
   bed.gain.value=0;air.type='lowpass';air.frequency.value=17200
   bed.connect(air);air.connect(mix)
   const bytes=Uint8Array.from(atob(__AMBIENCE__),s=>s.charCodeAt(0))
   ac.decodeAudioData(bytes.buffer).then(buffer=>{
    let src=ac.createBufferSource();src.buffer=buffer;src.loop=true
    src.connect(bed);src.start();this.ready=true
   }).catch(()=>{})
   for(let [band,f,hz]of [['water',1.38,2970],['road',.94,244],['roll',.59,560],['rail',1.34,642]]){
    const src=ac.createBufferSource(),pass=ac.createBiquadFilter(),v=ac.createGain()
    src.buffer=n;src.loop=true;src.playbackRate.value=f;v.gain.value=0
    pass.type='bandpass';pass.frequency.value=hz;pass.Q.value=.474
    src.connect(pass);pass.connect(v);v.connect(mix);src.start(0,Math.random())
    this[band]=v
   }
  }catch(e){this.enabled=false}
 }
 target(g,x,tau=.15){g.gain.setTargetAtTime(x,this.ac.currentTime,tau)}
 volume(v){this.level=v;if(this.mix)this.target(this.mix,this.paused||!this.enabled?0:v,.056)}
 mute(value){this.enabled=!value;this.activate();this.volume(this.level)}
 pause(on){this.paused=on;this.volume(this.level)}
 tap(t,len,freq,q,v,kind='bandpass'){
  const ac=this.ac,s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter()
  s.buffer=this.noise;f.type=kind;f.frequency.value=freq;f.Q.value=q
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.009,len*.17))
  g.gain.exponentialRampToValueAtTime(.00001,t+len)
  s.connect(f);f.connect(g);g.connect(this.mix)
  s.start(t,Math.random());s.stop(t+len+.02)
 }
 step(soil,speed){
  if(!this.ac||this.paused||!this.enabled)return
  let t=this.ac.currentTime
  if(t-this.lastStep<.148)return
  this.lastStep=t
  let strong=clamp(speed*.17,.422,1)
  this.tap(t,.207,101+Math.random()*49,.958,.395*strong,'lowpass')
  this.tap(t+.041,.203,346+Math.random()*96,.746,.06*strong)
  for(let j=0;j<(soil?8:3);j++)this.tap(t+.024+Math.random()*.104,.074+Math.random()*.089,1060+Math.random()*3236,1.2,(soil?.014:.0047)*strong)
 }
 shutter(){
  if(!this.ac||!this.enabled)return
  let t=this.ac.currentTime+.002
  for(let j of [0,.032,.116]){
   this.tap(t+j,.103,723+j*1300,2.377,.181)
   this.tap(t+j,.069,3267,1.3,.076)
  }
 }
 update(p,bike,velocity,train=0){
  if(!this.ac)return
  const {x,z}=p,d=min(hypot(x-14.2,z-16.71),hypot(x-435.1,z-25.43)*1.28)
  const depth=clamp((.5-p.y)*.25)
  let downtown=clamp(1-absVal(z)/119)*clamp((x+161)/70)*clamp((615-x)/70)
  const passing=clamp(1-min(absVal(x+173),absVal(z-1010-.64*x))/44)
  this.target(this.airProxy||(this.airProxy={gain:this.air.frequency}),15900-depth*13800)
  this.target(this.bed,(.59-.197*downtown)*(1-.66*depth))
  this.target(this.road,.018*downtown+.042*passing+.026*depth)
  this.target(this.water,.045*clamp(1-d/22)**1.86)
  this.target(this.roll,bike?.031*clamp(velocity*.129):0,.075)
  this.target(this.rail,.083*train)
 }
}
const absVal=Math.abs
