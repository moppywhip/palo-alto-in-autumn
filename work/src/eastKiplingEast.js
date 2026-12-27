// North side of University, the two storefronts facing the Varsity west
// range. No older retail identities are carried over after a confirmed move.
import {M,pi,round,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,bronze,silver,pane,shell,door} from './millwork.js'
import {glazing,glass,entry,room,tracklights} from './display.js'
import {side,sides,openings,wall,grille} from './eastMasonry.js'

const mint=0xb5dbd0,white=0xf0efe8,dark=0x272827,pine=0x274638

function siding(f,x,w,y,h,l){
 f.box(x,y,.021,w,h,.124,mint,M.METAL)
 if(l)for(let i=0,n=round(w/(l===2?.098:.196));i<n;i++){
  let u=x+w*((i+.5)/n-.5)
  f.front(u,y,.085,.011,h-.007,0x88aba0,M.METAL)
  f.front(u+.009,y,.087,.007,h-.007,0xc9ebde,M.METAL)
 }
}

function band(f,w){
 f.box(w/2,5.072,.012,w,.272,.193,white,M.LIMESTONE)
 f.box(w/2,5.248,.057,w,.065,.175,0x7da89d,M.METAL)
 f.box(w/2,6.117,.011,w,1.661,.136,white,M.STUCCO)
 for(let i=1;i<6;i++)f.front(w*i/6,6.144,.083,.016,1.631,0xb7b6ab)
 f.box(w/2,7.014,.024,w,.128,.154,mint,M.METAL)
 f.box(w/2,7.132,.012,w+.025,.098,.218,0xecece5,M.LIMESTONE)
 f.box(w/2,7.219,.03,w+.061,.061,.242,0xc2cbc1,M.METAL)
}

function glazingBay(q,l,doorway=false,corner=false){
 const w=q.w,t=4.993
 if(!l){pane(q,0,w,.167,t,doorway?2:3,dark,23,0);return}
 if(doorway){
  // The door is seamless except for bronze patch fittings.
  entry(q,0,-.141,w,3.074,dark,l,'451',true,2.536,.159,true)
  glazing(q,0,w,3.077,t,1,dark,l,-.143,3.394,.071)
  for(let s of sides)q.box(s*(w*.5+.048),1.64,-.034,.164,2.979,.311,dark,M.METAL)
 }else{
  glazing(q,0,w,.242,t,corner?2:3,dark,l,0,3.414,.081,.61)
  q.box(0,.238,.043,w,.225,.141,dark,M.METAL)
  q.box(0,3.082,.044,w,.095,.13,dark,M.METAL)
  if(!corner){
   // Partial screening was visible before the 2026 lease change.
   q.front(0,1.662,-.084,w-.109,2.473,0xc8c0b4,M.FABRIC)
   for(let j=0;j<6;j++)q.front(w*(j/6-.5)+.059,1.662,-.078,.013,2.471,0xb1a999)
  }
 }
 if(l===2)tracklights(q,0,-.661,4.883,w-.077,3,l)
}

export function corner451(b,r,l){
 const f=side(b,r),k=side(b,r,1),w=f.len,d=k.len
 shell(b,r,l,white,M.STUCCO,'NW')
 band(f,w)
 const windows=openings(f,w,0,5.016,dark,M.METAL,[
  [.899,5.397,.165,4.995,.322],[6.071,8.639,.164,4.995,.293],[9.522,w-.811,.162,4.995,.304]
 ])
 if(l){
  // Front and corner have a continuous ceiling plane and timber floor.
  const h=5.017
  f.box(w*.5,.114,-6.619,w-.228,.083,13.138,0xc99360,M.MAPLE)
  f.box(w*.5,h+.012,-6.619,w-.163,.032,13.167,dark,M.METAL)
  f.front(w/2,2.584,-13.106,w,4.895,0x49423d,M.STUCCO)
  f.sub(w-.483,-6.579,pi/2).front(0,2.591,0,13.071,4.842,0x6b6860,M.STUCCO)
  if(l===2){
   for(let i=0;i<4;i++)tracklights(f,w/2,-1.833-i*2.86,4.822,w-1.99,5,l)
   for(let x of [4.948,9.978])f.box(x,2.612,-5.012,.339,4.905,.339,0x6e6760,M.STUCCO)
  }
 }
 for(let [j,q] of windows.entries())glazingBay(q,l,j===1,j===2)
 for(let [x,a] of [[.454,.904],[w-.413,.829]])siding(f,x,a,2.491,4.948,l)
 // The long blank return on Kipling changes at the two-storey rear volume.
 const a=d-13.286
 wall(k,0,a,0,7.235,0xe0ded4)
 k.box(a/2,.497,.021,a,.736,.145,0xb5ada1,M.STONE)
 k.box(a*.5,7.191,0,a,.137,.177,mint,M.METAL)
 k.box(a*.5,8.086,-7.227,a+.043,1.829,14.564,0xd8d3c7,M.STUCCO)
 k.box(a*.5,9.035,-7.219,a+.116,.167,14.748,0xb0b8aa,M.METAL)
 if(l){
  for(let j=0;j<4;j++){
   let x=a*(j+.5)/4
   k.box(x,4.674,.028,.124,8.555,.156,0xc5c2b3,M.STONE)
   grille(k,x,8.038,.054,2.06,.617,0xb7ada1,l)
  }
  door(k,4.881,.024,1.189,2.586,0x6e6a60,l,'',false,41,false,1.872)
  k.pole(.247,.093,.092,8.98,.065,0x858481,M.METAL)
 }
 let v=k.sub(a,0)
 band(v,d-a)
 const panes=openings(v,d-a,0,5.022,white,M.STUCCO,[
  [7.978,d-a-.903,.165,4.997,.243]
 ])
 glazingBay(panes[0],l,false,true)
 siding(v,d-a-.443,.894,2.497,4.967,l)
 for(let i=0;i<6;i++){
  let u=.638+i*1.207
  v.box(u,2.611,.014,1.131,4.523,.078,0xd6d7cc,M.STONE)
  v.front(u,2.751,.065,.96,4.105,0xdedfd8,M.STUCCO)
 }
}

export function formerFootwear(b,r,l){
 // Cap the small gaps between the survey outlines at the party walls.
 const f=side(b,r).sub(-1.082,0),w=8.901
 const clay=0xe4ae6e
 shell(b,[r[0],r[1],r[2],r[3],[458.79,-40.768,449.211,-40.852,449.138,-11.932,458.07,-11.711]],l,clay,M.STUCCO,'N')
 const [v]=openings(f,w,0,6.741,clay,M.STUCCO,[[.496,w-.579,.157,3.096,1.112]])
 f.box(w/2,6.759,0,w+.048,.09,.164,0xd6bd95,M.METAL)
 for(let h of [4.325,5.567])f.front(w/2,h,.013,w,.027,0xc19353,M.STUCCO)
 f.box(w/2,3.372,.727,w+.035,.487,1.872,white,M.LIMESTONE)
 f.box(w/2,3.616,.723,w+.082,.053,1.939,0xe8e5dd,M.METAL)
 v.box(0,.142,.569,v.w+.03,.024,1.182,0xbbae90,M.TERRAZZO)
 if(!l){pane(v,0,v.w,.166,3.083,6,pine,23,l);return}
 room(v,v.w,3.088,4.977,0x8d846c,0x9f8566,0x8d8270)
 for(let i=0;i<5;i++)f.box(.887+i*1.784,3.115,1.247,.147,.045,.151,0xc1baae,M.METAL)
 const ww=(v.w-2.186)/2
 entry(v,0,0,2.186,3.084,pine,l,'463',true,2.487)
 for(let s of sides){
  let u=s*(1.094+ww/2)
  glazing(v,u,ww,.193,3.082,2,pine,l,0,2.481,.072,.62)
  v.box(u,.281,.023,ww,.228,.117,pine,M.METAL)
  v.box(u,1.106,.022,ww,.069,.128,pine,M.METAL)
  v.box(u,2.32,-4.829,ww,.207,.142,0x635647,M.PLANK)
  if(l===2){
   for(let i=0;i<3;i++)v.box(u,.66+i*.484,-4.6,ww-.186,.044,.416,0x968161,M.MAPLE)
   v.box(u,2.965,-2.297,.145,.057,4.181,0x5e574e,M.METAL)
  }
 }
 v.box(-1.876,1.635,-.146,1.153,1.006,.035,0xefe9da)
 sign(v,-1.874,1.964,-.121,.979,.223,'FOR LEASE',0x602f2b,'Sans',682,2)
 v.front(-1.877,1.553,-.119,1.012,.471,0x69848d)
 for(let j=0;j<3;j++)v.front(-1.992,1.423+j*.093,-.113,.578+j*.063,.029,0xede9d9)
}

