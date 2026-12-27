// Webster Wood. The site plan put small motor courts on every street.
// The open ends, storage walls and paired columns are separate contacts,
// so the walk continues between empty bays and along the covered paths.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {paint,specs} from './motors.js'
import {pair,cart} from './eastHomeParts.js'

const h=pi/2,soffit=0xbaad91,pitch=0x38302a,trim=0x4a3930,door=0x977553
const pale=0xd0bda4,paving=0x6e6963,mark=0xd9d3c0,cedar=0x8d7054
// Coordinate of roof center, direction toward the aisle, width, depth,
// roof elevations from one end to the other, stall count, open spaces.
// 900947 is the missing long shelter facing the Middlefield court.
// Stall zero at each closed storage end has an extinguisher cabinet.
const courts={
 56040:[701.963,602.634,-.012,16.826,6.231,2.596,3.067,6,[0,3]],
 56059:[719.531,602.634,0,13.867,6.205,2.542,2.813,5,[2]],
 56060:[704.602,616.331,pi,21.997,6.348,3.057,2.748,8,[1,2,6]],
 56074:[699.442,636.549,pi+.012,10.951,6.174,2.765,2.548,4,[1]],
 56078:[767.819,581.46,-h,10.778,6.146,2.78,2.583,4,[0,2]],
 56079:[781.441,593.817,h,13.494,6.204,2.832,2.976,5,[1,3]],
 56082:[767.835,594.807,-h,10.864,6.134,2.748,2.624,4,[0,3]],
 56166:[807.923,596.594,0,15.078,6.173,2.581,2.831,5,[0,2]],
 900947:[831.137,596.616,0,22.196,6.051,2.598,2.787,8,[2,5]],
 56093:[819.374,610.324,pi,22.169,6.279,2.978,2.753,8,[0,4,6]],
 56104:[737.757,685.015,-h,16.462,6.153,3.04,2.677,6,[0,3]],
 56178:[751.581,681.881,h,22.151,6.251,2.667,3.063,8,[0,3,5]]
}
const closed=new Set([56040,56104,56082])
const parking=new Map()
for(let [key,[x,z,a,w,d,,,n,gaps]] of Object.entries(courts)){
 const id=Number(key),f=new Frame(null,x,z,a),R=rng(id+8381.4261),cars=[]
 for(let j=0;j<n;j++){
  if(gaps.includes(j))continue
  const q=f.sub((j+.5-n/2)*(w-.344)/n+R.b(-.057,.057),R.b(.091,.328),h+(R()<.346?0:pi)+R.b(-.024,.024))
  const k=R.pick([0,1,1,2,2,3,5,6,8,9,10,11])
  const c=R()<.489?R.pick([0xd7d5d0,0x3e4148,0xdfded6,0xb9ada3,0x827d77]):R.pick(paint)
  cars.push([q.x,q.z,q.a,k,c,.145])
 }
 if(id===56060)cars.push([697.727,622.556,h+.018,3,0xe3e2d8,.14],[703.235,622.52,-h-.016,8,0x38463f,.14],[705.999,622.602,h+.028,1,0x7d7d72,.14])
 parking.set(id,cars)
}
export const woodsCars=[...parking.values()].flat()
function timber(q,l,w,t,base,c=cedar){
 const h=t-base
 q.box(0,base+h/2,0,w,h,.104,c,M.PLANK)
 if(l){
  q.box(0,t-.059,0,w+.097,.119,.16,trim,M.PLANK)
  q.box(0,base+.135,0,w+.077,.14,.142,pitch,M.PLANK)
  for(let u=-w/2+.423;u<w/2;u+=.658)q.box(u,(base+t)/2,.012,.089,h+.013,.13,trim,M.PLANK)
 }
 if(l===2)for(let u=-w/2+.153;u<w/2-.112;u+=.155)q.front(u,(base+t)/2,.054,.013,h-.006,0x513b2c)
}
function extinguisher(q,l){
 q.box(0,1.523,.076,.343,.851,.134,0xad3d28,M.METAL)
 q.front(0,1.501,.15,.269,.722,0x6f5249,M.GLASS)
 if(l){
  q.pole(0,.154,1.191,.475,.091,0xcd3c2b,M.METAL,.087,8)
  q.pole(0,.154,1.647,.088,.076,0xb42e1c,M.METAL,.026,8)
  q.box(.057,1.729,.164,.164,.061,.053,iron,M.METAL)
  q.box(.064,1.763,.191,.118,.009,.024,0xbbb29c,M.METAL)
  q.box(0,1.471,.222,.124,.181,.041,0xeee4cb)
  q.pipe([.102,1.73,.151],[.126,1.27,.164],.022,pitch,M.METAL,.023,6)
 }
}
const iron=0x45413b
function pin(q,x,z,l){
 q.box(x,.499,z,.087,.785,.092,iron,M.METAL)
 q.box(x,.922,z,.103,.092,.105,0xe6bd43,M.METAL)
 if(l)q.box(x,.203,z,.164,.16,.159,0x988879,M.CONCRETE)
}
function curb(f,X,z,w,d){
 f.box(X,.204,z,w,.157,d,0xbeb4a2,M.CONCRETE)
}
function storage(q,l,w){
 q.box(0,1.246,0,w,2.163,4.985,door,M.PLANK)
 q.box(0,1.231,2.484,w-.17,2.102,.146,trim,M.PLANK)
 for(let s of pair){
  q.box(s*w*.219,1.257,2.567,w*.419,2.064,.102,tint(cedar,s===-1?.918:1),M.PLANK)
  q.box(s*.111,1.108,2.657,.044,.246,.091,pitch,M.METAL)
  if(l)for(let k of [1.966,.48])q.box(s*w*.382,k,2.627,.193,.063,.033,pitch,M.METAL)
 }
 if(l===2)for(let j=0;j<9;j++)q.front(0,.36+j*.222,2.621,w*.864,.02,pitch)
 extinguisher(q.sub(-w*.32,2.63),l)
}
function roofPanel(f,l,w,d,left,right){
 const W=w/2,D=d/2
 let v=[f.p(-W,left,D),f.p(W,right,D),f.p(W,right,-D),f.p(-W,left,-D)]
 f.b.quad(...v,0x5e594f,M.ROOF)
 f.b.quad(f.p(W,right-.212,D),f.p(-W,left-.212,D),f.p(-W,left-.212,-D),f.p(W,right-.212,-D),soffit,M.PLANK)
 for(let s of pair){
  let k=s>0?right:left
  f.beam([-W,left-.115,D*s],[W,right-.115,D*s],.234,.146,trim,M.PLANK)
  f.beam([-W,left+.013,D*s],[W,right+.013,D*s],.043,.179,pitch,M.METAL)
  f.box(W*s,k-.11,0,.137,.247,d+.058,trim,M.PLANK)
  if(l){
   f.box(W*s,k+.011,0,.166,.041,d+.117,pitch,M.METAL)
   f.beam([-W,left-.276,s*(D-.384)],[W,right-.276,s*(D-.384)],.164,.156,trim,M.PLANK)
  }
 }
 if(l===2)for(let u=-W+.274;u<W;u+=.844){
  let y=left+(u+W)*(right-left)/w
  f.box(u,y-.265,0,.087,.126,d-.144,tint(soffit,.942),M.PLANK,31)
 }
}
function motorCourt(f,id,l,nav){
 const [, , ,w,d,t,T,n]=courts[id]
 const W=w/2-.172,D=d/2-.264,p=2*W/n
 if(!nav){
  roofPanel(f,l,w,d,t,T)
  f.flat(0,.137,.029,w-.029,d+.064,paving,M.ROAD)
  timber(f.sub(0,-D),l,2*W,Math.min(t,T)-.211,.137)
 }
 for(let s of pair){
  const top=(s<0?t:T)-.206
  const end=f.sub(W*s,-.124,-h*s)
  if(nav)nav.rect(end,0,0,2*D-.223,.131)
  else{
   timber(end,l,2*D-.223,top,.149)
   end.box(0,top-.15,0,2*D-.155,.339,.167,0x5c473a,M.PLANK)
   if(l===2)end.box(.366,top-.459,.127,.416,.148,.109,0xb3aca0,M.METAL)
  }
 }
 if(closed.has(id)){
  if(nav)nav.rect(f,-W+p/2,0,p,5.131)
  else storage(f.sub(-W+p/2,0),l,p-.058)
 }
 for(let j=0;j<=n;j++){
  let x=-W+j*p,y=t+(T-t)*j/n
  if(j%2===0||n===j){
   if(nav)nav.rect(f,x,D-.261,.168,.153,.071)
   else{
    f.box(x,(y-.043)*.5,D-.261,.157,y-.25,.157,trim,M.PLANK)
    f.box(x,.289,D-.261,.223,.333,.217,0xaa9a82,M.CONCRETE)
    if(l)for(let s of pair)if(j>0&&s===-1||j<n&&s===1)f.beam([x,y-.759,D-.259],[x+s*.496,y-.296,D-.259],.114,.11,trim,M.PLANK)
   }
  }
  if(nav)continue
  f.flat(x,.149,.464,.087,5.673,mark,M.WHITELINE)
  if(j<n&&l&&(!closed.has(id)||j)){
   curb(f,x+p*.5,-D+.715,1.646,.181)
   f.box(x+p*.5,y-.27,D*.331,.649,.101,.218,iron,M.METAL)
   f.box(x+p*.5,y-.327,D*.331,.511,.042,.167,0xffebca,M.GLOW)
  }
 }
 if(nav){
  for(let [x,z,a,k] of parking.get(id)){
   const [L,W]=specs[k]
   nav.rect(new Frame(null,x,z,a),0,0,L-.119,W-.063,.072)
  }
  return
 }
 if(l){
  f.box(W-.136,1.266,-D+.014,.091,2.178,.157,iron,M.METAL)
  f.box(-W+.097,1.554,-D+.076,.193,.479,.112,0xa19e95,M.METAL)
  if(id===56040||id===56104)cart(f.sub(-W+p*.264,2.991),l,0x344b44,.991)
 }
}


function driveSurfaces(root,id,l,nav){
 function pavement(x,z,X,Z,t=.131,c=paving){
  if(!nav)root.flat((x+X)/2,t,(z+Z)/2,X-x,Z-z,c,M.ROAD)
 }
 function marker(x,z){
  if(nav)nav.rect(root,x,z,.092,.09,.078)
  else pin(root,x,z,l)
 }
 switch(id){
  case 56040:
   pavement(691.639,605.271,710.618,613.519)
   pavement(689.929,608.756,691.639,612.886,.146,0xb5ad9b)
   break
  case 56059:
   pavement(710.618,605.27,728.552,613.508)
   pavement(715.529,613.458,727.596,618.617,.133)
   pavement(709.901,600.71,712.817,605.276,.13)
   for(let z of [607.579,608.568,609.554,610.565])marker(727.133,z)
   if(!nav&&l)for(let k=0;k<=4;k++)root.flat(715.871+2.741*k,.145,616.004,.088,4.946,mark)
   break
  case 56060:
   pavement(692.145,619.063,707.628,625.856,.133)
   if(!nav&&l)for(let k=0;k<=5;k++)root.flat(693.613+2.75*k,.146,622.501,.089,5.357,mark)
   break
  case 56074:
   pavement(691.639,625.855,707.556,633.831)
   pavement(689.887,626.99,691.689,632.704,.146,0xb5ad9b)
   break
  case 56078:
   pavement(770.319,572.042,778.689,587.366,.131)
   pavement(771.852,570.269,777.103,572.122,.146,0xb5ad9b)
   pavement(778.665,574.197,784.18,586.507,.126,0x816e53)
   break
  case 56082:
   pavement(770.281,587.363,778.689,602.225)
   pavement(764.335,586.633,770.493,589.632,.131)
   for(let x of [771.915,773.213,774.508,775.821])marker(x,601.515)
   break
  case 56166:
   pavement(800.261,599.525,818.06,607.334)
   pavement(800.265,607.222,808.525,613.414,.133)
   for(let z of [601.797,603.107,604.411])marker(801.317,z)
   if(!nav&&l)for(let i=0;i<3;i++)root.flat(802.273+2.683*i,.147,610.269,.076,5.788,mark)
   break
  case 900947:
   pavement(818.06,599.474,842.836,607.237)
   pavement(842.826,597.927,844.457,603.432,.146,0xb7ab96)
   pavement(842.223,598.403,842.837,600.052,.136)
   break
  case 56093:
   pavement(830.231,607.085,842.831,613.16,.127)
   if(!nav&&l)for(let i=0;i<5;i++)root.flat(830.466+2.763*i,.151,610.087,.074,5.646,mark)
   break
  case 56104:
   pavement(740.526,670.361,749.076,694.643)
   pavement(741.944,694.636,747.458,696.455,.146,0xb8ae9b)
   pavement(737.439,670.434,740.768,676.909,.133)
   break
  case 56178:
   pavement(740.244,667.241,747.029,670.516,.127)
   for(let x of [741.013,742.168,743.354,744.477])marker(x,668.281)
   break
 }
}
function onGrade(id){
 const [x,z,a,w,d]=courts[id],f=new Frame(null,x,z,a)
 const p=[]
 for(let [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
  const [X,,Z]=f.p((w-.341)*u/2,0,.056*v-d/2+.264)
  p.push(X,Z)
 }
 return p
}
export function installWoodParking(data){
 for(let [key,[,,,,,h,t]] of Object.entries(courts)){
  const id=Number(key),r=data.b.find(r=>r[0]===id)
  if(id===900947&&!r){
   data.b.push([id,0,h,t,onGrade(id),1,6.031,[],'',null,null,['',0,null]])
  }else if(r){
   // Collapse roof-only city rings to the board wall at the back.
   // Its returned walls and piers have independent ground contacts.
   r[4]=onGrade(id)
   r[5]=1
   r[7]=[]
   if(r[11])r[11][2]=null
  }
 }
}
function draw(b,r,l,nav){
 const id=r[0],q=courts[id]
 motorCourt(new Frame(b,q[0],q[1],q[2]),id,l,nav)
 driveSurfaces(new Frame(b),id,l,nav)
}
export const woodCarports=Object.fromEntries(Object.keys(courts).map(id=>[id,draw]))

