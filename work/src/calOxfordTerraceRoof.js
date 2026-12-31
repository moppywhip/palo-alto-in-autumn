// The upper floor bridges both access walks. The clock is the only
// tower on the south. The other hipped caps cover service cores.
import {M,pi} from './palette.js'
import {glass} from './display.js'
import {facet,span,skirt} from './willowApproachCraft.js'
import {wall} from './calAshPlan.js'
import {shutter,units,service} from './calAshMasonry.js'
import {reveal,fullWall,sconce} from './calOxfordTerraceGlass.js'
import {pyramid} from './calOxfordTerraceClock.js'
import {limestone,porcelain,clockWall,gray,stone,bronze,base,steel} from './calOxfordTerracePlan.js'

function core(q,l,x,z,w,d,y,t,h,c,lattice=false){
 const p=q.sub(x,z)
 p.box(0,(t+y)*.5,0,w,t-y,d,c,M.STUCCO,47)
 pyramid(p,l,w/2+.413,d/2+.442,t+.131,h,0x756551)
 for(let i=0;i<4;i++){
  const b=p.sub(0,0,i*pi/2).sub(0,.5*(i%2?w:d)+.079)
  const W=i%2?d:w
  if(lattice&&i>0){
   b.front(0,(y+t)/2,.003,W-.322,t-y-.119,0x4f4439,M.FLUTED_METAL)
   const n=Math.ceil(W/1.159)
   for(let j=0;j<=n;j++)b.box((j/n-.5)*(W-.307),(y+t)/2,.087,.149,t-y,.223,c,M.CONCRETE,13)
   for(let v of [y+.087,y+2.423,y+3.096,y+5.541,t-2.126,t-1.347,t-.561])
    b.box(0,v,.086,W,.119,.258,c,M.CONCRETE,61)
   if(l)for(let j=0;j<n;j++)shutter(b,l,(j/n-.5+.5/n)*(W-.307),t-1.701,.061,(W-.831)/n,.461,bronze)
  }else{
   const n=Math.floor(W/1.247)
   for(let j=0;j<n;j++)reveal(b,l,(j/n-.5+.5/n)*(W-.511),t-.697,.427,.632,1,1,c)
  }
 }
}
function back(q,l){
 const p=span(q,47.014,-16.696,26.357,-15.074),c=0xe0d4bc
 fullWall(p,14.069,c,0,p.len,.365,3.618)
 for(let y of [5.939,10.206])for(let i=0;i<11;i++){
  const x=(i-5)*1.779
  reveal(p,l,x,y,i===0&&y>8?1.231:1.013,i===0&&y>8?2.437:1.812,1,1,c,i%3===2)
 }
 for(let j=0;j<=3;j++){
  const x=(j/3-.5)*(p.len-.66)
  p.box(x,1.921,-.149,.629,3.787,.519,c,M.STUCCO,15)
  if(j===3)continue
  const r=p.sub(x+(p.len-.66)/6,-.302)
  r.box(0,.552,0,6.087,1.105,.42,base,M.CONCRETE,31)
  r.front(0,2.414,-1.038,6.698,2.794,0x524638,M.STUCCO)
  for(let x of [-1.971,0,1.971])reveal(r.sub(x,-1.031),l,0,2.387,1.738,1.893,1,1,stone)
  for(let s of [-1,1])r.box(s*3.116,2.006,-.455,.117,3.692,1.159,0xb3a589,M.STUCCO,12)
  if(!l)continue
  r.box(0,1.323,.208,6.41,.048,.045,bronze,M.METAL)
  for(let k=-3;k<4;k++)r.box(k*.966,1.182,.239,.051,.344,.04,steel,M.METAL)
 }
 const s=p.sub(-8.696,.697,0,7.841)
 s.box(0,0,0,2.596,.264,1.931,base,M.METAL)
 s.box(0,3.658,0,2.657,.181,1.978,bronze,M.METAL)
 glass(s,0,2.389,.076,1.097,.847,.451)
 for(let x of [-1.212,1.212])s.box(x,1.879,.839,.065,3.641,.063,bronze,M.METAL,15)
 s.box(0,1.087,.839,2.487,.073,.082,steel,M.METAL)
 if(l)for(let j=0;j<7;j++)s.box(j*.401-1.2,3.769,.045,.117,.114,2.022,steel,M.METAL)
 const r=span(q,63.254,-17.049,57.128,-17.019)
 fullWall(r,9.517,porcelain,1.069)
 service(r,l,1.213,.043,0x58483e,1.403)
 sconce(r,l,-1.202)
 for(let x of [-1.694,.088,1.867])reveal(r,l,x,6.071,1.117,2.189,1,1,porcelain)
}
function main(q,l){
 const trim=0x9d9184
 const west=[2.672,-2.773,18.692,-2.079,18.781,6.682,
  46.729,7.126,47.112,-16.711,26.342,-15.119,21.374,-16.443,2.414,-11.137]
 const roof=[4.699,-2.11,46.663,-1.448,46.919,-16.697,24.834,-15.024,5.009,-10.197]
 facet(q,west,()=>12.392,0x968576,M.ROOF)
 skirt(q,west,()=>12.491,.427,0xb39d86,M.STUCCO)
 facet(q,roof,()=>13.971,0x988b78,M.ROOF)
 skirt(q,roof,()=>14.089,1.854,0xd3c2ab,M.STUCCO)
 // Narrow horizontal sightline beneath the parapet
 portholes(q,l)
 q.box(4.861,5.515,-1.271,.565,10.961,.578,porcelain,M.STUCCO,15)
 q.box(11.705,11.668,-11.051,15.661,1.491,5.081,stone,M.STUCCO,15)
 const east=[57.212,-17.116,63.469,-17.089,63.371,-3.313,57.141,-3.276]
 facet(q,east,()=>9.352,0x897f73,M.ROOF)
 skirt(q,east,()=>9.468,.264,limestone,M.STUCCO)
 core(q,l,42.911,-7.619,8.784,11.47,13.881,15.263,1.452,0xd1c4b0)
 core(q,l,58.881,-14.546,6.025,5.987,3.668,13.794,.918,0xbfac92,true)
 if(l){
  units(q,l,14.022,[[24.312,-11.992,3.147,3.134,.649],[28.618,-12.013,3.164,3.163,.627]])
  for(let x of [20.887,32.128,36.127])
   q.box(x,14.141,-11.942,2.674,.291,2.938,trim,M.METAL,31)
 }
}
function portholes(q,l){
 const side=span(q,18.75,1.229,18.823,6.813)
 fullWall(side,12.628,limestone,0,side.len,.327,9.113)
 for(let x of [-1.337,1.367])reveal(side,l,x,10.457,1.229,1.877,1,1,limestone)
 const front=span(q,18.772,-.947,46.582,-.778)
 front.box(0,13.013,0,front.len,1.201,.34,0xb3a18b,M.STUCCO,13)
 if(l)for(let i=0;i<9;i++)shutter(front,l,(i-4)*2.761,13.117,.187,1.076,.45,bronze)
}
export function roofs(q,l,g){
 if(g){
  wall(g,q,47.047,-16.684,26.317,-15.029,.132)
  wall(g,q,63.313,-17.14,57.148,-17.033,.132)
  return
 }
 main(q,l)
 back(q,l)
}
