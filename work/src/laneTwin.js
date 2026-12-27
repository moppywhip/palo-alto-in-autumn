import {Frame} from './mesh.js'
import {pi,min,max,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,bronze,pane,shade} from './millwork.js'
import {pots,bush,tuft} from './garden.js'
import {gild,lantern} from './laneDetails.js'

import {gable} from './lanePerry.js'

// 419 and 425 Waverley. Twin front gables, a much larger hipped roof
// behind and one very narrow footpath between the two office conversions.
const shingle=0x887565,mortar=0x94543e,trim=0xe9e4d9,pine=0x535a42,
 gray=0x8e948f,slate=0x665a51,dark=0x493d35,ash=0xa99d8f

// Four shingled roof planes. The ridge runs into the lot.
export function shingleHip(q,l,w,d,e,h,color,edging=trim,endInset=Math.min(w,d)*.5){
 let a=w*.5,b=d*.5,k=max(.073,b-endInset)
 for(let s of [-1,1]){
  let f=q.sub(0,0,s<0?pi:0)
  let A=f.p(a,e,-b),B=f.p(a,e,b),C=f.p(0,e+h,k),D=f.p(0,e+h,-k)
  f.b.quad(B,A,D,C,color,M.ROOF)
  f.b.tri(f.p(-a,e,b),B,C,tint(color,.934),M.ROOF)
  f.box(a-.114,e-.107,0,.245,.214,d,edging,M.PLANK)
  f.box(0,e-.096,b-.114,w,.207,.238,edging,M.PLANK)
  if(l)for(let j of [-1,1])f.beam([j*a,e+.009,b],[0,e+h+.011,k],.124,.116,tint(color,.833),M.ROOF)
 }
 q.box(0,e+h+.014,0,.157,.12,k*2+.183,tint(color,.881),M.ROOF)
}
function cut(q,l,w,h,y,color=trim,grid=0,n=1){
 let t=y+h
 q.box(0,y+h*.5,.039,w+.221,h+.244,.101,color,M.PLANK)
 pane(q,0,w,y,t,n,color,23,l,.105,grid===1?y+.563*h:0,.053,0xa39c8d)
 q.box(0,y-.074,.11,w+.351,.083,.217,color,M.PLANK)
 if(!l)return
 q.box(0,t+.089,.1,w+.227,.072,.161,color,M.PLANK)
 if(grid===2){
  for(let i=1;i<6;i++)q.box(w*(i/6-.5),y+h*.5,.144,.031,h,.031,color,M.PLANK)
  for(let i of [1,2])q.box(0,y+h*i/3,.149,w,.032,.034,color,M.PLANK)
 }
 if(grid===1)for(let j=1;j<n;j++)q.box(w*(j/n-.5),y+h*.5,.149,.097,h,.074,color,M.PLANK)
}
function doorSteps(q,l,top,width,n,c,low=false){
 let rise=(top-.159)/n
 for(let i=0;i<n;i++){
  let t=.159+(n-i)*rise
  q.box(0,t*.492,(i+.5)*.306,width,t,.313,c,M.BRICK)
  if(l)q.box(0,t-.009,(i+1)*.306,width+.028,.062,.059,tint(c,1.171),M.STONE)
 }
 if(low)return
 let d=n*.306
 for(let s of [-1,1]){
  let a=q.sub(s*(width*.5+.083),d*.5)
  a.box(0,(top+.16)*.5,0,.206,top-.15,d+.05,0x804433,M.BRICK)
  a.box(0,top+.061,0,.247,.131,d+.106,c,M.BRICK)
 }
}
function oldDoor(f,l,u,y,z,number,c,p){
 let d=f.sub(u,z,0,y)
 d.box(0,1.19,.01,1.519,2.469,.163,trim,M.PLANK)
 d.box(0,1.153,.08,1.266,2.311,.146,c,M.PLANK)
 d.front(0,1.351,.159,1.069,1.577,0x8c8278,M.WINDOW)
 d.box(0,.307,.161,1.056,.32,.041,tint(c,1.094),M.PLANK)
 d.box(-.481,.999,.207,.053,.214,.077,gild,M.METAL)
 if(l){
  sign(d,0,1.879,.176,.508,.188,number,trim,'Fraunces',609,2)
  if(p){
   d.box(-1.121,1.037,.111,.449,.254,.147,gild,M.METAL)
   sign(d,-1.121,1.041,.192,.376,.061,p,0x503c2d,'Fraunces',634,1)
  }
 }
}
function streetGarden(q,l,x,z,n,c,seed){
 let v=q.sub(x,z),R=rng(seed)
 v.box(0,.121,0,n,.157,1.935,0x625039,M.SOIL)
 v.box(0,.237,.827,n,.166,.105,0xc4b294,M.STONE)
 v.box(0,.64,.312,n-.106,.827,.663,c,M.MOSS)
 if(!l)return
 for(let j=0;j<ceil(n/.642);j++)bush(v,(j+.5)*n/ceil(n/.642)-n/2,.343,.305,.433,R.b(.743,.909),tint(c,R.b(.961,1.241)),R,l)
 for(let j=0;j<ceil(n/.477);j++)tuft(v,(j+.5)*n/ceil(n/.477)-n/2,.171,.813,.466,R.b(.247,.496),0x66773e,R)
}
function twinGables(b,r,l){
 let f=new Frame(b,354.262,-96.415,pi/2)
 const wide=9.422,high=4.606
 f.box(0,2.321,-7.934,wide,4.598,15.848,shingle,M.SHAKE)
 f.box(0,.671,-7.968,wide+.106,1.287,15.973,0x795b44,M.SHAKE)
 f.box(0,2.036,-16.42,9.287,4.034,1.264,ash,M.CLAP)
 f.box(0,4.107,-16.427,9.544,.184,1.436,slate,M.ROOF)
 shingleHip(f.sub(0,-8.666),l,9.941,12.623,4.621,3.996,slate,trim,3.673)
 f.box(0,4.509,-.89,9.795,.209,3.747,trim,M.PLANK)
 for(let s of [-1,1]){
  let g=f.sub(s*2.421,.809)
  gable(g,l,4.728,5.981,4.737,1.766,0x665747,shingle,trim)
  g.box(0,5.246,.042,.413,.548,.091,dark,M.PLANK)
  if(l)for(let k=0;k<6;k++)g.box(0,5.06+.076*k,.092,.381,.031,.031,0x927c66,M.PLANK)
  let u=f.sub(s*2.763,.325)
  u.box(0,2.399,-.154,3.648,2.217,.37,shingle,M.SHAKE)
  u.box(0,1.471,-.02,3.846,.136,.447,trim,M.PLANK)
  for(let c of [-1,1])u.box(c*1.746,2.608,.034,.276,2.144,.227,trim,M.PLANK)
  cut(u.sub(0,.061),l,2.726,1.592,1.705,trim,s===1?2:1,s===1?1:3)
  shade(u,0,3.627,3.787,.118,.827,0x655344,l,'','Sans',0,.476,.091)
  let v=f.sub(s*4.712,-8.091,-s*pi/2)
  if(l){
   for(let x of [-5.764,-2.617,1.673,5.195])cut(v.sub(x,.007),l,1.124,1.536,1.739,trim,1)
   v.pole(-6.661,.128,.187,4.263,.059,0x6b6254,M.METAL)
  }
  streetGarden(f,l,s*2.977,1.594,3.619,0x525936,2074+s)
 }
 let e=f.sub(0,.063)
 e.box(0,2.343,.021,2.052,2.754,.106,0x433832,M.PLANK)
 oldDoor(e,l,.01,1.024,.099,'419',dark,'McNELLIS PARTNERS')
 e.box(0,.542,.474,2.216,.958,1.123,mortar,M.BRICK)
 doorSteps(e.sub(0,1.039),l,1.029,1.934,5,mortar)
 for(let s of [-1,1]){
  let p=e.sub(s*.811,.679)
  p.box(0,1.234,0,.431,.426,.444,trim,M.STONE)
  bush(p,0,1.441,0,.317,.519,0x3e462b,rng(s*176),l)
 }
 if(l){
  lantern(e,.732,3.212,.438,l,false,bronze)
  pots(f,4.661,.373,rng(399),l,1.101)
 }
}
function grayOffice(b,r,l){
 let f=new Frame(b,354.602,-85.214,pi/2)
 f.box(0,1.972,-7.65,7.569,3.881,15.264,gray,M.CLAP)
 f.box(3.947,1.866,-8.091,1.687,3.632,13.347,gray,M.CLAP)
 f.box(-1.081,1.921,-12.552,5.263,3.771,8.765,gray,M.STUCCO)
 f.box(-1.087,3.91,-12.551,5.413,.214,8.88,0xa29990,M.GRAVEL)
 shingleHip(f.sub(0,-6.013),l,8.389,10.499,3.977,2.997,0x5c504b,trim,3.913)
 gable(f.sub(3.247,-1.056),l,3.257,13.814,4.047,1.527,slate,gray,trim,M.CLAP)
 f.box(3.239,3.945,-7.961,3.215,.347,13.577,gray,M.CLAP)
 gable(f.sub(-2.107,.336),l,3.331,4.034,4.104,1.029,slate,gray,trim,M.CLAP)
 gable(f.sub(2.308,.334),l,2.871,3.211,4.107,.926,slate,gray,trim,M.CLAP)
 f.box(0,3.987,-.687,8.014,.216,2.329,trim,M.PLANK)
 f.box(0,.544,-7.587,7.605,.857,15.226,0x777367,M.CONCRETE)
 cut(f.sub(-1.934,0),l,2.406,1.806,1.489,trim)
 cut(f.sub(2.45,0),l,1.626,1.741,1.556,trim,1)
 for(let [x,w] of [[-1.918,2.963],[2.452,2.139]])shade(f,x,3.618,w,.113,.947,0x6e6560,l,'','Sans',0,.451,.114)
 oldDoor(f,l,.611,.837,.087,'425',0x594a40)
 f.box(.593,.426,.513,1.714,.826,.983,0x8c8075,M.STONE)
 doorSteps(f.sub(.587,1.006),l,.835,1.714,4,0x9c9083,true)
 let v=f.sub(-3.78,-1.419,pi/2)
 cut(v,l,1.103,1.792,1.517,trim,1)
 if(l){
  f.box(-3.763,2.417,.037,.121,3.006,.14,trim,M.PLANK)
  lantern(f,1.562,2.866,.274,l,false,iron)
  for(let j=0;j<4;j++)cut(v.sub(-3.174-j*2.644,.017),l,1.455,1.778,1.451,trim,1)
  pots(f,1.728,.652,rng(425),l,1.138,0xefddbe)
 }
 streetGarden(f,l,-2.007,1.162,3.381,0x5e6537,447)
 streetGarden(f,l,2.739,1.161,2.138,0x434d2d,457)
}
export const twinOffices={57573:twinGables,57572:grayOffice}
export function twinBarriers(g,r){
 if(r[0]===57573){
  g.rect(new Frame(null,354.262,-96.415,pi/2),0,-7.2,9.756,19.67)
  return true
 }
 if(r[0]===57572){
  g.poly(r[4])
  g.rect(new Frame(null,354.602,-85.214,pi/2),0,1.044,7.692,2.297)
  return true
 }
 return false
}
