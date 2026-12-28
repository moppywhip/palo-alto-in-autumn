// The flats on Hamilton stand over a parking court, below sidewalk
// level. Replacing the two inside corners of the ground tiles keeps
// the height query, tires, retaining walls, and pavement in agreement.
import {Frame,unit} from './mesh.js'
import {M,pi,tint,clamp,mix,smooth} from './palette.js'
import {sash} from './carpentry.js'
import {sconce,transomDoor} from './woodwork.js'
import {sign} from './atlas.js'
import {half,pair} from './websterPorches.js'
import {frontYard} from './hamiltonGardens.js'

const dark=0x433d35,oil=0x514134,sage=0x56675e,umber=0x74553a
const linen=0xece9d9,stucco=0xd3c9b4,oak=0xae8658,putty=0xb6ada3
const C=M.CONCRETE,W=M.PLANK,T=M.STUCCO,H=M.METAL
const west=752.931,east=766.226,head=152,tail=180.054
const profile=[[head,.136],[154.562,-.212],[160.354,-.875],[162.334,-.94],[167.942,-.94],[170,-1.036],[tail,-1.036]]
const start=160.98,run=.284,rises=9,level=1.676,rise=(level-.136)/rises,end=start+run*rises,stop=end+1.441
const w=766.591,e=768.021
function slope(z){
 for(let i=1;i<profile.length;i++){
  const [Z,t]=profile[i],[z0,b]=profile[i-1]
  if(z<=Z)return mix(b,t,(z-z0)/(Z-z0))
 }
 return profile.at(-1)[1]
}
// Keep a following camera under the joists before its shoulder ray
// strikes the eave. Blend to the open-air distance across the approach.
export function underFlats(x,z){
 if(x<west||x>=east||z<156.3||z>tail)return 0
 const gap=Math.min(Math.max(756.064-x,161.426-z,z-168.18),Math.max(759.513-x,167.743-z))
 return 1-smooth(.812,4.677,gap)
}
export function courtHeight(x,z){
 if(x<west||x>e||z<head||z>tail)return null
 if(x<east)return slope(z)
 if(x>=w&&z>=start-run*.5&&z<=stop)return .136+rise*clamp((z-start)/run+.5,0,rises)
 return null
}
export function cutCourt(d){
 for(let [kind,p]of d.s){
  if(kind!==0||p.length!==8||p[1]!==head||p[3]!==228)continue
  if(p[6]===760)p.splice(6,2,760,tail,west,tail,west,head)
  else if(p[0]===760)p.splice(0,2,east,head,east,tail,760,tail)
 }
}
const posts=[[756.355,161.694],[759.817,161.694],[763.006,161.694],
 [756.36,167.45],[759.811,167.45],[763.009,167.45],[759.802,170.596],[759.798,173.768],[759.79,176.891]]
export function courtWalls(g){
 const f=new Frame(null)
 g.wall(west,152.033,west,tail,.093)
 g.wall(east,152.037,east,tail,.093)
 g.wall(west,tail,east,tail,.111)
 for(let [x,z] of posts)g.rect(f,x,z,.224,.252)
 g.rect(f,762.252,193.733,8.362,27.518)
 g.rect(f,757.226,197.82,2.569,19.345)
 g.wall(766.506,160.179,766.506,179.486,.109)
 g.wall(w,start,w,stop,.042)
 g.wall(e,start,e,stop,.054)
 g.wall(w,stop,e,stop,.057)
}
function paving(b,l){
 const f=new Frame(b)
 for(let i=1;i<profile.length;i++){
  const [z0,a]=profile[i-1],[z1,h]=profile[i],len=z1-z0,n=unit(0,len,a-h)
  function strip(x,X,z,Z,y,c,m=C){
   const y0=mix(a,h,(z-z0)/len)+y,y1=mix(a,h,(Z-z0)/len)+y
   b.quad([x,y1,Z],[X,y1,Z],[X,y0,z],[x,y0,z],c,m,n,[x/5.1,z/5.1,X/5.1,Z/5.1])
  }
  strip(west,east,z0,z1,0,0x928d85)
  if(l){
   const k=Math.ceil(len/2.397)
   for(let j=0;j<k;j++)strip(west,east,z0+len*j/k,z0+len*j/k+.013,.004,0x625954)
   for(let j=1;j<5;j++)strip(west+j*2.67,west+j*2.67+.013,z0,z1,.003,0x746e65)
  }
 }
 // Low retaining curbs grow to full-height walls as the drive descends.
 for(let x of [west,east]){
  f.box(x,-.401,(head+tail)/2,.178,1.514,tail-head,putty,T)
  f.box(x,.372,(head+tail)/2,.242,.064,tail-head+.017,linen,C)
  if(!l)continue
  for(let j=0;j<=20;j++)f.box(x,.375,head+j*1.388,.247,.065,.014,dark,C)
  for(let z=155.5;z<tail;z+=1.903){
   f.pole(x,z,.399,.641,.026,dark,H)
   if(z+1.903>tail)continue
   for(let y of [.618,1.027])f.box(x,y,z+.9515,.047,.042,1.914,dark,H)
  }
 }
 f.box((west+east)/2,-.386,tail,east-west,1.61,.211,putty,T)
 for(let [x,z]of posts){
  f.box(x,.293,z,.224,2.719,.252,stucco,C)
  f.box(x,-.522,z,.273,.984,.291,0x82796b,C)
  if(l){
   for(let y of [-.106,-.197])f.box(x,y,z,.286,.053,.307,0xdda856,H)
   f.box(x,1.319,z,.368,.16,.342,oak,W)
  }
 }
 for(let z of [161.694,167.45])f.box(761.272,1.411,z,10.505,.224,.231,umber,W)
 f.box(759.812,1.418,173.511,.211,.206,11.932,umber,W)
 if(!l)return
 for(let x of [758.091,761.41,764.665]){
  f.box(x,-.871,166.669,1.703,.14,.223,putty,C)
  for(let s of pair)f.box(x+s*.604,-.817,166.669,.183,.051,.229,0xc5ad72,C)
  for(let z of [162.771,166.115]){
   f.box(x,1.466,z,1.112,.085,.266,dark,H)
   f.box(x,1.411,z,.93,.041,.149,0xf8ecc9,M.GLOW)
  }
 }
 for(let z of [169.062,172.127,175.25,178.188])f.box(765.535,-.964,z,.225,.145,1.731,putty,C)
 // A trench drain and flush steel grate at the bottom of the slope.
 f.box(759.58,-.949,162.614,12.844,.035,.217,0x4e4b46,H)
 for(let j=0;j<151;j++)f.box(753.24+j*.084,-.923,162.614,.041,.02,.195,0x938f84,H)
}
function entry(b,l){
 const q=new Frame(b),x=(w+e)/2
 for(let j=0;j<rises;j++){
  const y=.136+rise*(j+1),z=start+run*(j+.5)
  q.box(x,(y+.09)/2,z,e-w,y-.09,run+.0004,putty,C,31)
  if(l)q.box(x,y-.017,z-.015,e-w+.015,.036,run+.026,linen,C)
 }
 q.box(x,(level+.066)/2,(end+stop)/2,e-w,level-.066,stop-end,stucco,T)
 const face=q.sub(766.533,(end+stop)/2,-half)
 transomDoor(face,0,level,oil,linen,l)
 sconce(face,.631,3.436,.032,l)
 if(l){
  for(let u of [w,e]){
   for(let j=0;j<=rises;j++){
    const z=start+j*run,y=.136+rise*j
    q.pole(u,z,y,.952,.023,oil,H)
    if(j%3===0)q.pole(u,z,y,.981,.036,oil,H)
   }
   q.pipe([u,1.091,start],[u,level+.955,end],.04,oil,H)
   q.pipe([u,.398,start],[u,level+.262,end],.02,oil,H)
   q.pole(u,stop,level,.965,.033,oil,H)
  }
  for(let i=0;i<6;i++){
   const u=w+i*(e-w)/6
   q.pole(u,stop,level,.912,.026,oil,H)
   q.pole(e,mix(stop,end,i/6),level,.931,.023,oil,H)
  }
  for(let y of [level+.238,level+.945]){
   q.box(x,y,stop,e-w+.064,.063,.066,oil,H)
   q.box(e,y,(end+stop)/2,.066,.063,stop-end,oil,H)
  }
 }
}
function slab(q,l,x,z,w,d,y){
 q.box(x,y-.168,z,w,.263,d,linen,T)
 q.box(x,y-.022,z,w+.037,.066,d+.029,0x827e72,M.ROOF)
 q.box(x,y-.259,z,w+.046,.064,d+.041,tint(umber,.822),W)
 if(l)for(let a of pair){
  q.box(x+a*w*.5,y-.042,z,.086,.136,d+.065,linen,H)
  q.box(x,y-.04,z+a*d*.5,w+.091,.132,.086,linen,H)
 }
}
function shade(q,l,z,w){
 const n=Math.round(w/1.208)
 q.box(0,3.95,z,w+.124,.104,.125,linen,W)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  q.box(x,4.041,z-.428,.117,.158,1.353,linen,W)
  if(l)q.beam([x,3.953,z-.934],[x,3.724,z-.713],.063,.07,oak,W)
 }
 if(l)for(let k=1;k<5;k++)q.box(0,4.151,z-k*.169,w+.163,.07,.043,0xe2dcc7,W)
}
export function apartments636(b,l){
 paving(b,l)
 entry(b,l)
 const q=new Frame(b)
 q.box(761.323,2.867,164.763,10.419,2.719,6.381,stucco,T)
 q.box(763.071,2.868,173.679,6.891,2.722,11.46,tint(stucco,.957),T)
 q.box(761.309,1.581,164.742,10.539,.192,6.56,linen,C)
 q.box(763.097,1.594,173.703,7.073,.218,11.575,linen,C)
 slab(q,l,761.424,164.254,11.546,7.907,4.412)
 slab(q,l,763.089,173.862,7.822,11.602,4.391)
 const front=new Frame(b,761.323,161.572,pi)
 for(let x of [-3.617,-1.235,1.187,3.619]){
  sash(front,x,2.955,.006,1.979,1.576,2,linen,l,0,0x81989a)
  front.box(x,2.019,.024,2.067,.229,.186,sage,W)
  if(l)for(let k=0;k<9;k++)front.box(x+(k-4)*.221,2.007,.136,.048,.243,.042,oak,W)
 }
 for(let x of [-4.963,-2.437,0,2.442,4.967])front.box(x,2.932,.088,.154,2.634,.192,umber,W)
 shade(front,l,1.827,9.918)
 const side=q.sub(759.622,173.548,half)
 for(let s of pair)for(let i of [1.205,3.872])sash(side,s*i,2.881,.008,1.836,1.488,2,linen,l,0)
 shade(side,l,1.263,9.872)
 for(let [x,z] of [[765.925,162.817],[761.92,167.913]]){
  q.box(x,4.42,z,.63,1.378,.728,stucco,T)
  q.box(x,5.114,z,.742,.084,.841,putty,C)
  q.pole(x,z,5.155,.228,.169,dark,H)
 }
 // The small projection at the eastern corner is the address panel.
 const pier=q.sub(766.468,159.931,pi)
 pier.box(0,2.922,-.942,1.23,2.753,1.883,sage,W)
 pier.box(0,4.304,-.949,1.324,.119,2.037,linen,H)
 if(l)for(let j=0;j<4;j++)sign(pier,0,3.713-j*.467,.026,.578,.239,String(636+j*2),linen,'Sans',500,4)
 // Rear wing rises another 1.2 metres above the court.
 q.box(762.252,2.043,193.734,8.362,6.381,27.519,stucco,T)
 q.box(757.226,2.656,197.821,2.569,5.214,19.344,0xc7bca6,T)
 slab(q,l,762.195,193.527,8.521,28.026,5.634)
 slab(q,l,757.136,197.889,2.939,19.731,5.584)
 for(let s of pair){
  const v=new Frame(b,s===1?766.431:758.072,193.732,-s*half)
  for(let j=0;j<(s===1?7:2);j++)
   for(let y of [1.592,4.106])sash(v,s*(11.382-j*3.711),y,.019,1.796,1.277,2,linen,l,0)
 }
 const rear=q.sub(762.252,179.974,pi)
 for(let x of [-2.557,0,2.557])sash(rear,x,3.573,.019,1.751,1.333,2,linen,l,0)
 for(let z of [169.05,172.264,175.551,178.123]){
  sash(q.sub(766.521,z,-half),0,2.922,.014,1.825,1.315,2,linen,l,0)
 }
 frontYard(b,l,55877)
}
