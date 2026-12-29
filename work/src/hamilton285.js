// The commercial centre at Bryant looks like a very shallow ribbon
// from Hamilton. The recessed first floor is continuous around the
// corners. Keep the two long bands open at the ends of the lobby.
import {pi,round,rng,tint,M} from './palette.js'
import {glazing,entry} from './display.js'
import {sign} from './atlas.js'
import {silver,iron,paper} from './millwork.js'
import {chair} from './props.js'
import {tuft} from './garden.js'

const plaster=0xe3e0d6,frame=0x2f2e2c,fog=0xa5a29a,walnut=0x674731
function elevators(q,l){
 // Elevator doors and indicator lamps at the back of the vestibule.
 q.box(0,2.069,0,6.264,4.187,.171,0x777269,M.TRAVERTINE)
 for(let k of [-1,1]){
  const p=q.sub(k*1.437,.12)
  p.box(0,1.277,0,1.766,2.287,.144,iron,M.METAL)
  for(let s of [-1,1])p.box(.387*s,1.213,.093,.766,2.123,.076,0x77746b,M.METAL)
  p.box(0,2.567,.01,.281,.162,.089,iron,M.METAL)
  if(l){
   sign(p,0,2.573,.061,.042,.109,'1',0xffcf8e,'Sans',610,1,true)
   p.box(-k*1.008,1.231,0,.093,.253,.064,silver,M.CHROME)
   for(let j of [.042,-.042])p.disk(-k*1.008,1.248+j,.041,.019,.019,iron,M.METAL,8)
  }
 }
}
function inspection(q,l){
 // Filing drawers, drawing racks and the plan review counter of Suite 100.
 q.box(0,.578,0,4.938,.817,.693,walnut,M.PLANK)
 q.box(0,1.027,.05,4.972,.086,.822,0xbdb6aa,M.STONE)
 q.box(-1.144,1.151,.351,2.517,.171,.027,0x867d71,M.METAL)
 q.box(-1.144,1.249,.338,2.617,.047,.271,0xbbaf94,M.STONE)
 if(!l)return
 for(let j=0;j<3;j++){
  let t=q.sub(-1.899+1.453*j,0)
  t.box(0,1.281,-.121,.047,.426,.048,iron,M.METAL)
  t.box(0,1.51,-.106,.623,.328,.067,0x353636,M.METAL)
  t.box(0,1.109,.193,.523,.036,.201,0x91857a,M.METAL)
  let f=t.sub(0,-1.351,0,.162)
  chair(f,l,0x395468,iron)
 }
 for(let i=0;i<3;i++){
  const t=q.sub(-1.773+i*1.721,-2.931)
  t.box(0,1.128,0,1.527,1.877,.463,fog,M.METAL)
  for(let j=0;j<6;j++){
   t.box(0,.37+j*.281,.257,1.467,.237,.057,0xcac7bd,M.METAL)
   t.box(0,.397+j*.281,.3,.392,.028,.057,iron,M.METAL)
  }
 }
 if(l===2){
  let p=q.sub(1.781,.036,.084)
  for(let j=0;j<5;j++)p.box(0,1.067+j*.011,0,.838,.013,.547,j%2?0xf2f0e1:0xc7bcaa,M.MATTE)
  for(let j=0;j<3;j++)p.pipe([-.368,1.168,-.166+j*.063],[.331,1.168,-.166+j*.063],.034,paper,M.MATTE)
  p.box(.295,1.137,.166,.219,.023,.166,0x445875,M.MATTE)
 }
}
function outer(q,w,x,l,end,bay){
 const pale=0xede9e1,n=round(w/1.311),V=w/n,t=q.sub(x,0)
 t.box(0,.402,-.031,w,.645,.131,pale,M.STUCCO)
 t.box(0,3.729,-.047,w,.98,.172,0x524f47,M.METAL)
 t.box(0,.72,-.027,w,.063,.154,fog,M.STONE)
 glazing(t,0,w,.748,3.219,n,frame,l,.005,0,.061,.673)
 if(!l)return
 // Roller shades sit 16 cm behind the office glazing, with a separate
 // weight at each mullion. The entry and its sidelights stay clear.
 const R=rng(5407+bay*53)
 for(let i=0;i<n;i++){
  const a=t.sub((i+.5-n/2)*V,-.168)
  const y=end?R.b(1.219,2.773):i===0||i===n-1?1.022:R.b(.943,1.394)
  a.box(0,(y+3.187)*.5,0,V-.044,3.187-y,.026,tint(0x706959,R.b(.889,1.071)),M.FABRIC)
  a.box(0,y,0,V-.031,.039,.048,0x928879,M.METAL)
  if(l===2)a.box(.5*V-.069,2.401,0,.006,1.476,.007,silver,M.METAL)
 }
}
function clerks(q,l){
 // Narrow top rails and staggered workstations are visible obliquely
 // from the air and light gap between the shaded windows and the piers.
 for(let i=0;i<4;i++){
  let p=q.sub(-6.349+4.031*i,-.851)
  p.box(0,.861,-.859,2.765,.057,.849,0xc3b7a1,M.MAPLE)
  p.box(0,1.218,-1.299,3.217,.816,.065,0x716e64,M.FABRIC)
  for(let s of [-1,1]){
   p.box(s*1.321,.497,-.884,.071,.667,.747,iron,M.METAL)
   if(l){
    p.box(s*.619,1.144,-.803,.047,.467,.09,iron,M.METAL)
    p.box(s*.619,1.32,-.796,.532,.303,.051,0x373a39,M.METAL)
   }
  }
 }
}
export function hamiltonLobby(q,front,l,width,length,porch){
 const half=width*.5-porch,depth=length-porch,p=front.sub(0,-porch)
 q.box(0,2.098,-porch/2,10.482,3.971,14.019,0xbab1a0,M.STUCCO)
 for(let s of [-1,1]){
  const side=q.sub(s*half,-porch/2,s<0?pi/2:-pi/2)
  outer(side,depth-6.294,-3.147*s,l,false,s)
  clerks(side,l)
  const jamb=side.sub((depth*.5-3.148)*s,0)
  jamb.box(0,2.18,-.081,6.301,4.115,.152,plaster,M.STUCCO)
  const d=jamb.sub(s*.149,0)
  d.box(0,1.384,.014,1.13,2.462,.083,iron,M.METAL)
  d.front(0,1.39,.063,1.025,2.341,0x57524d,M.METAL)
  d.box(.377,1.066,.138,.131,.05,.149,silver,M.CHROME)
  d.box(0,.27,.081,1.022,.174,.021,silver,M.METAL)
  if(l===2)for(let j=0;j<14;j++)d.box(-s*1.423,1.715+j*.059,.033,1.419,.042,.046,fog,M.METAL)
  const v=half-3.374
  outer(p,v,s*(half-v*.5),l,true,4+s)
  p.box(s*3.399,2.133,-.032,.263,4.135,.414,plaster,M.STUCCO)
 }
 p.box(0,3.897,-.063,6.581,.648,.209,frame,M.METAL)
 p.box(0,.174,.858,3.615,.017,1.652,0x383737,M.FABRIC)
 p.box(0,.177,-3.544,6.473,.024,6.912,0x989087,M.TRAVERTINE)
 p.box(0,3.618,-3.53,6.571,.097,6.956,0x8d897d,M.MATTE)
 entry(p,0,.023,2.289,3.534,frame,l,'285',true,2.557,.162,true)
 for(let s of [-1,1]){
  glazing(p,s*2.194,2.092,.167,3.536,2,frame,l,.025,2.554,.067,.539)
  p.box(s*2.19,.778,.079,2.16,.064,.042,0xb6b6af,M.METAL)
  p.box(s*2.183,.22,.077,2.17,.117,.091,fog,M.METAL)
  const a=p.sub(s*3.164,-3.49,s*pi/2)
  a.box(0,3.165,-.074,7.016,.861,.11,0x796c58,M.MAPLE)
  glazing(a,0,6.911,.161,2.714,5,frame,l,0,2.376,.059,.295)
  if(l){
   for(let j=0;j<4;j++)a.box(.714,1.073+j*.054,.012,5.627,.024,.013,0xbeb4a5,M.FABRIC)
   for(let j=0;j<4;j++)p.pole(s*1.459,-.975-j*1.691,3.531,.061,.107,0xffebbf,M.GLOW,.107,10)
   p.box(s*1.264,1.302,.119,.103,.161,.061,iron,M.METAL)
   p.box(s*1.264,1.353,.153,.076,.014,.008,0x8b9b7a,M.GLOW)
  }
 }
 elevators(p.sub(0,-6.964),l)
 inspection(p.sub(-6.456,-3.91),l)
 if(l){
  for(let x of [-2.688,2.688]){
   p.pole(x,-5.564,.202,.537,.191,fog,M.STONE,.231,10)
   tuft(p,x,.705,-5.564,.479,.683,0x395d32,rng(x*31))
  }
  // Rubber ribbed scraper mat under the glass canopy.
  for(let i=0;i<21;i++)p.box(0,.184,.092+i*.074,3.516,.006,.014,0x615e5a,M.FABRIC)
  for(let j=0;j<4;j++)p.box(0,3.561,-.794-j*1.614,3.654,.016,.043,0xf6d68f,M.GLOW)
 }
}
