// Narrow two-storey gable north of the double garage. The long porch
// spans between two groups of posts and faces the low rail on Williams.
import {M,pi,rng,tint} from './palette.js'
import {site,ash,apron,wall} from './calAshPlan.js'
import {sash,stovepipe,cottageDoor,postLight} from './calOxfordNorthJoinery.js'
import {landing} from './calYaleSouthSteps.js'
import {gable} from './calYaleSouthRakes.js'
import {cart,fence} from './calYaleEastBlockDetail.js'
import {sectional} from './calYaleSouthRear.js'
import {downpipe} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {facet} from './willowApproachCraft.js'

const sage=0xc6bd9b,rake=0xf1e8d7,shadow=0xb3a780,cedar=0x85604d,sill=0x605043,
 shingle=0x615b55,gravel=0x988a78,brass=0x796c42
const p=apron(),drive=apron(),f=ash(null)
const west=f=>f.sub(-397.268,-66.048,pi/2-.027125)
const width=7.36,depth=19.39,setback=2.782
const entry=landing(p,f=>west(f).sub(-1.539,.072),{
 width:1.439,depth:.479,height:.613,steps:3,stride:.342,metal:sill
})
p.put(f,[-404.063,-70.591,-378.341,-70.028,-378.814,-60.561,-404.162,-60.109],
 .141,0x707435,M.GRASS)
p.put(f,[-404.058,-69.061,-400.811,-69.028,-399.008,-68.193,-397.289,-68.207,
 -397.255,-66.817,-399.241,-66.85,-401.007,-67.849,-404.031,-67.864],.148,0xac927b,M.BRICKWALK)
p.put(west(f),[-3.65,.072,3.65,.072,3.65,-2.91,-3.65,-2.91],.613,0x998473,M.PLANK)
drive.put(f,[-404.006,-74.118,-388.046,-74.716,-372.177,-75.366,-371.042,-70.556,
 -378.437,-70.199,-397.134,-69.753,-401.766,-70.623,-404.051,-70.652],
 .152,gravel,M.GRAVEL)
drive.put(f,[-404.006,-74.074,-400.022,-74.16,-397.016,-72.894,-397.057,-71.021,
 -401.385,-70.716,-404.036,-70.689],.156,0xb8ae9f,M.CONCRETE)
drive.slab(-378.131,-364.881,-71.771,-60.123,0xb29371,M.GRAVEL,.148)
drive.slab(-376.636,-372.522,-70.657,-64.119,0xaaa08c,M.CONCRETE,.155)
function spindles(q,l,g,start,end,elev=.142){
 if(g){wall(g,q,start,0,end,0,.063);return}
 const d=end-start,n=Math.round(d/(l?.171:.312))
 for(const h of [.154,.728])q.box((start+end)/2,elev+h,0,d+.051,.084,.096,rake,M.PLANK)
 for(let i=0;i<n;i++){
  const x=start+d*(i+.5)/n
  q.box(x,elev+.442,0,.044,.53,.05,tint(rake,.862),M.PLANK,15)
 }
}
function porch(q,l,g){
 if(g)g.rect(q,0,-(depth+setback)/2,width,depth-setback,.047)
 const canopy=q.sub(0,-.166)
 const outer=3.401
 for(let x of [-outer,-2.413,-.673,outer]){
  if(g){g.rect(canopy,x,0,.196,.228,.043);continue}
  canopy.box(x,1.943,0,.145,2.669,.141,rake,M.PLANK,15)
  canopy.box(x,.992,0,.251,.787,.264,sage,M.CLAP,61)
  for(const y of [.694,1.38,3.014])canopy.box(x,y,0,.293,.122,.28,rake,M.PLANK,31)
  if(l){
   for(const s of [-1,1])canopy.beam([x+s*.054,2.686,0],[x+s*.397,3.143,0],.086,.093,rake,M.PLANK)
  }
 }
 for(let s of [-1,1])spindles(q.sub(s*3.442,-1.427,s*pi/2),l,g,-1.277,1.259,.615)
 for(let [a,b]of [[-outer,-2.416],[-.673,outer]])spindles(canopy,l,g,a,b,.616)
}
function gableHouse(f,l){
 const q=west(f),front=q.sub(0,-setback)
 const D=depth-setback
 q.box(0,2.981,-(depth+setback)/2,width,5.966,D,sage,M.CLAP,15)
 q.box(0,.354,-(depth+setback)/2,width+.034,.618,D+.073,shadow,M.STUCCO,31)
 gable(front,l,width,D,6.012,8.397,{c:shingle,side:sage,trim:rake,base:5.962,
  vent:true,rake:.397,over:.354})
 const W=width/2+.291
 facet(q,[-W,.512,W,.512,W,-3.014,-W,-3.014],(_,z)=>3.393-.303*z,shingle,M.SHAKE,.138,shadow)
 q.box(0,3.151,.539,W*2+.131,.198,.092,rake,M.PLANK,47)
 for(let s of [-1,1]){
  q.beam([s*W,3.145,.472],[s*W,4.224,-2.964],.176,.127,rake,M.PLANK)
  front.box(s*3.619,3.183,.046,.158,5.672,.126,rake,M.PLANK,15)
  sash(front,l,1.523*s,5.157,1.479,1.411,2,.296,rake,3)
  const side=q.sub(s*width/2,-10.834,-s*pi/2)
  for(let x of [-6.362,-3.748,.615,3.331,6.429]){
   const bathroom=x===.615
   sash(side,l,x,5.033,bathroom?.678:1.336,bathroom?.887:1.371,bathroom?1:2,.52,rake)
  }
  for(const x of [-5.932,-1.161,3.64,6.084])sash(side,l,x,1.936,1.249,1.414,2,.658,rake)
  downpipe(side,l,7.949,5.938,.116,rake)
 }
 cottageDoor(front,l,-1.542,.614,0x5c4230,1.011,sill,.227)
 postLight(front,l,-2.277,2.327)
 sash(front,l,1.436,1.862,2.636,1.658,3,.364,rake,4)
 const back=q.sub(0,-depth,pi)
 for(const x of [-1.837,1.618])sash(back,l,x,4.879,1.322,1.661,2,.538,rake)
 cottageDoor(back,l,.963,.278,cedar,.97,rake,.182)
 sash(back,l,-1.667,1.913,1.642,1.352,2,.848,rake)
 stovepipe(q,l,1.422,-15.209,7.173,1.245,0x958d81)
 if(l)q.pole(-1.399,-1.466,2.916,.209,.105,brass,M.METAL,.064,7)
}
function rail(f,l,g){
 const q=f.sub(-403.715,-65.272,pi/2)
 // A pair of short bleached rails leave a clear front gate.
 for(const [a,b] of [[-5.335,-3.889],[-2.359,9.084]]){
  spindles(q,l,g,a,b)
  if(g)continue
  const n=Math.ceil((b-a)/2.229)
  for(let j=0;j<=n;j++){
   const x=a+j*(b-a)/n
   q.box(x,.499,0,.12,.791,.113,cedar,M.PLANK)
   q.box(x,.932,0,.145,.092,.141,0x9b7460,M.PLANK)
  }
 }
}
function garden(f,l,g){
 const q=west(f)
 porch(q,l,g)
 entry.rails(f,l,g)
 rail(f,l,g)
 fence(f,l,g,-396.624,-60.372,-378.857,-60.639,1.382,cedar)
 hedge(f,g,l,-399.547,-62.174,-399.516,-63.935,.794,1.597,.141)
 for(let [z,c,a]of [[-69.621,0x443f3b,-.165],[-67.935,0x386995,.214],[-65.844,0x354b31,.061]])
  cart(f,l,g,-407.162,z,c,pi/2+a,.013)
 if(g)return
 const r=rng(44362)
 for(let i=0;i<21;i++){
  const x=r.b(-403.373,-400.639),z=r.b(-66.314,-62.976)
  bush(f,x,.139,z,r.b(.349,.834),r.b(.37,1.121),r.pick([0x476c34,0x5e7434,0x8b7340]),r,1)
 }
 for(const [x,z]of [[-402.992,-70.162],[-403.407,-67.259],[-403.351,-60.223]]){
  bush(f,x,.129,z,.471,.866,0x778743,r,2,0xffc553)
 }
 for(let i=0;i<(l?19:8);i++){
  const u=r.b(-402.612,-398.832),v=r.b(-66.526,-60.952)
  tuft(f,u,.141,v,.54,.419,0x8e8748,r)
 }
 if(!l)return
 for(let i=0;i<10;i++)q.flat(0,.617,-.147-i*.248,7.215,.02,0x765d45,M.PLANK)
}
export const tallPorch=site(44362,(f,l)=>{gableHouse(f,l);garden(f,l)},(f,g)=>garden(f,0,g),p)
const rearGate=f=>f.sub(-372.647,-67.459,pi/2+.021467)
function shed(f,l,g){
 const q=rearGate(f),w=6.622,d=7.594
 fence(f,l,g,-389.072,-74.72,-372.529,-75.349,1.522,0x74523e)
 fence(f,l,g,-372.529,-75.349,-364.928,-75.217,1.546,0x705541,.161)
 fence(f,l,g,-364.863,-75.166,-364.912,-60.013,1.633,0x725340,.169)
 if(g){
  g.rect(q,0,-d/2,w,d,.043)
  return
 }
 q.box(0,1.265,-d/2,w,2.457,d,0x988d76,M.VERTICAL_SIDING,15)
 const W=w*.5+.22
 for(let i of [-1,1]){
  facet(q,[0,.244,i*W,.244,i*W,-7.841,0,-7.841],x=>2.726-i*x*.062,0x837a6d,M.TIN,.127,sill)
  q.box(i*W,2.438,-3.789,.108,.166,8.107,sill,M.PLANK)
 }
 sectional(q.sub(-.738,.077,0,.151),l,4.273,2.146,0xb6b19e,sill,6)
 cottageDoor(q,l,2.378,.155,0x5c6953,.871,sill,.519)
 postLight(q,l,1.692,1.877)
 const b=q.sub(-w/2,-d/2,pi/2)
 for(let x of [-1.882,1.709])sash(b,l,x,1.753,1.218,.635,2,.746,sill)
 if(l){
  for(let x of [-3.234,3.23])q.box(x,1.217,.022,.126,2.42,.116,sill,M.PLANK)
  const r=rng(2437)
  for(let i=0;i<19;i++){
   const x=-396.539+i*.899+r.b(-.122,.112),v=-72.893+(i%2)*1.632
   f.flat(x,.155,v,r.b(.125,.623),.064,tint(gravel,r.b(.883,1.11)),M.GRAVEL)
  }
 }
}
export const leanTo=site(44352,(f,l)=>shed(f,l),(f,g)=>shed(f,0,g),drive)
