import {Frame} from './mesh.js'
import {pi,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {paper,silver} from './millwork.js'
import {tracklights,counter,tablet} from './display.js'
import {bush} from './garden.js'
import {walls,sash} from './laneDetails.js'

import {display} from './laneGlass.js'

import {officeCars} from './laneCars.js'

// Two stories of white concrete at 437 Lytton. The most recent bank
// closed in 2021. The office entrance remains slightly recessed.
const wall=0xebeae5,sill=0xdad9d4,gray=0x80838a,stone=0xb1b0a9,
 frost=0xd3dfe0,pale=0xe7deca,wood=0x77543d,glassTint=0x849a9d,
 chalk=0xf1ece1,navy=0x334053
const dir=()=>pic('lanes-ly437',244,184,(g,w,h)=>{
 g.fillStyle='#46474a';g.fillRect(0,0,w,h)
 textFit(g,'437',122,34,148,38,'Narrow',583,'#e8e9ea',9)
 for(let [n,name,y] of [['100','Race Capital',95],['200','Sanas',151]]){
  g.fillStyle='#b2b5b9';g.fillRect(0,y-28,244,2)
  textFit(g,n,36,y,47,18,'Sans',500,'#e5e2d8',1)
  textFit(g,name,144,y,131,21,'Sans',601,'#fcfdfa',0)
 }
})
function bankFrames(p,l,w,openings,upper=false){
 let y=upper?4.151:.562,t=upper?6.842:3.248
 let holes=openings.map(([x,v,n])=>[x,v,y,t])
 walls(p,-w/2,w/2,upper?3.736:.143,upper?7.429:3.736,holes,wall,M.CONCRETE)
 for(let [x,v,n] of openings){
  let q=sash(p,l,x,v,y,t,sill,silver,n,y+.977,.281,.048,upper?glassTint:0x778984)
  if(l)q.box(0,t-.56,.027,v,.046,.091,silver,M.METAL)
  if(l===2&&v>2.481)q.box(0,(y+t)/2,.034,.058,t-y,.093,silver,M.METAL)
 }
}
function lobby(q,l){
 let d=q.sub(0,-.173)
 walls(d,-9.231,9.229,.147,3.811,[[-6.745,4.32,.754,3.187],[-3.023,2.351,.165,3.186],[.388,3.817,.314,3.187],[4.025,2.806,.313,3.179],[7.141,2.708,.319,3.186]],wall,M.CONCRETE)
 sash(d,l,-6.745,4.32,.754,3.187,wall,silver,3,0,.271,.063,0xaeae9d)
 let e=display(d,l,-3.023,2.351,3.186,0,1.773,'',{
  wall:pale,ceiling:wall,paving:0x95938a,trim:gray,frame:wall,d:5.216,sill:.165,cross:2.414,depth:.487
 })
 for(let [x,w,b,t] of [[.388,3.817,.314,3.187],[4.025,2.806,.313,3.179],[7.141,2.708,.319,3.186]]){
  sash(d,l,x,w,b,t,sill,silver,2,2.403,.213,.054,0x939d96)
 }
 q.box(-9.069,2.071,.227,.377,3.858,1.412,wall,M.CONCRETE)
 q.box(-7.102,3.667,.196,4.246,1.012,1.389,wall,M.CONCRETE)
 sign(q,-7.895,3.65,.914,1.247,.624,'437',navy,'Sans',494,3)
 q.box(0,.096,.131,18.519,.113,1.703,0xbdbbb4,M.CONCRETE)
 for(let x of [-1.47,5.589,9.011])q.box(x,1.936,-.127,.302,3.648,.312,wall,M.CONCRETE)
 if(l){
  q.box(-4.378,1.439,-.078,.508,.422,.244,gray,M.METAL)
  sign(q,-4.378,1.439,.061,.467,.379,dir())
  e.box(.021,1.813,-3.961,2.245,3.321,.191,wood,M.PLANK)
  counter(e.sub(.157,-3.107),1.819,1.144,.626,0x84634c,0xb99e78)
  tablet(e,.321,-3.11,1.209,l)
  tracklights(e,0,-2.206,3.06,1.974,3,l,gray)
  if(l===2){
   for(let x of [-.315,.299])e.front(x,1.293,.097,.234,.241,0xefeddf,M.MATTE)
   e.front(-.536,1.089,.108,.117,.132,navy,M.MATTE)
  }
 }
}
function parking(q,l){
 q.box(0,.051,0,17.55,.169,25.957,0x908d86,M.ROAD)
 q.box(0,.066,13.511,7.433,.138,1.191,0xaaa69b,M.CONCRETE)
 let R=rng(437)
 for(let s of [-1,1]){
  let x=s*5.809,n=s===1?7:8,pitch=2.744,z=s===1?7.793:11.502
  q.box(s*8.61,.141,0,.141,.185,25.956,0xb3ada2,M.CONCRETE)
  for(let j=0;j<=n;j++){
   q.flat(x,.146,z-j*pitch,5.374,.092,0xf3efe0,M.CONCRETE)
   if(j===n)continue
   let u=z-(j+.5)*pitch
   q.box(s*7.614,.204,u,.174,.139,1.755,0xbab9b0,M.CONCRETE)
  }
  q.box(s*5.672,.226,12.161,5.899,.219,1.113,stone,M.CONCRETE)
  q.box(s*5.672,.343,12.161,5.648,.068,.936,0x62452f,M.SOIL)
  if(l)for(let j=-2;j<=2;j++)bush(q,s*5.681+j*1.051,.395,12.142,.614,R.b(.519,.837),R.pick([0x404d2e,0x4b5929]),R,l,j%2?0xfc927a:0)
 }
 q.flat(5.809,.149,9.729,1.391,1.429,0x33597f,M.CONCRETE)
 q.flat(5.809,.151,11.497,5.455,.093,0x335e8c,M.CONCRETE)
 if(l)for(let j=-1;j<=1;j+=2){
  q.flat(5.811+j*2.548,.151,9.703,.099,3.608,0x425b83,M.CONCRETE)
 }
 if(l===2){
  q.pole(5.814,9.495,.151,.006,.411,chalk,M.CONCRETE,.411,12)
  q.pole(5.814,9.495,.161,.006,.323,0x33597f,M.CONCRETE,.323,12)
  q.pole(5.842,10.151,.152,.017,.093,chalk,M.CONCRETE)
  q.flat(5.861,.173,9.821,.078,.509,chalk,M.CONCRETE)
  q.flat(5.723,.178,9.595,.409,.088,chalk,M.CONCRETE)
  q.flat(5.587,.183,9.401,.076,.402,chalk,M.CONCRETE)
 }
 q.pole(7.545,8.436,.241,1.733,.026,gray,M.METAL)
 let a=q.sub(7.545,8.436,pi/2)
 a.box(0,1.876,0,.367,.474,.046,0x305480,M.METAL)
 sign(a,0,1.968,.045,.261,.168,'P',paper,'Sans',839)
}
function office(b,r,l){
 let q=new Frame(b,409.909,-153.854,.003)
 let east=q.sub(9.23,-9.235,-pi/2),west=q.sub(-9.23,-9.235,pi/2),back=q.sub(0,-18.436,pi)
 lobby(q,l)
 bankFrames(q,l,18.46,[[-7.33,3.112,2],[-3.591,2.775,2],[-.453,1.896,1],[3.096,1.839,1],[6.976,3.063,2]],true)
 for(let upper of [true,false]){
  let strip=[[-8.087,1.415,1],[-4.443,1.319,1],[-2.679,1.398,1],[1.177,1.327,1],[2.919,1.354,1]]
  if(upper)strip.push([7.163,3.353,2])
  bankFrames(west,l,18.476,strip,upper)
  bankFrames(east,l,18.475,[[-7.059,3.309,2],[-3.667,2.123,2],[-.331,1.67,1],[2.759,1.611,1],[6.441,3.118,2]],upper)
  bankFrames(back,l,18.459,[[-7.568,1.487,1],[-5.641,1.448,1],[-1.327,1.481,1],[.538,1.521,1],[5.199,1.488,1],[7.047,1.43,1]],upper)
 }
 q.box(0,3.697,-9.146,18.471,.131,18.587,sill,M.CONCRETE)
 q.box(0,7.387,-9.219,18.37,.161,18.381,frost,M.GRAVEL)
 q.box(-4.127,7.944,-12.116,3.609,1.476,3.733,0xb2b4b3,M.METAL)
 q.box(-4.127,8.686,-12.122,3.724,.181,3.812,0x8a8e8a,M.METAL)
 q.box(-4.077,8.741,-12.012,2.644,.196,2.42,0x676868,M.METAL)
 for(let j of [-1,1])q.pole(-4.008+j*.638,-12.124,8.806,.126,.548,0x474746,M.METAL)
 if(l){
  let p=q.sub(-9.819,-10.233,pi/2)
  p.box(0,.184,0,15.11,.23,1.046,0xb3ad9f,M.CONCRETE)
  p.box(0,.31,0,14.941,.094,.836,0x674830,M.SOIL)
  let R=rng(1437)
  for(let i=-6;i<=6;i++)bush(p,i*1.107,.353,.04,.616,.841,0x476431,R,l,i%3===2?0xc43d5b:0)
  for(let x of [-1.387,1.387])q.box(x,7.569,-15.684,2.084,.423,1.714,gray,M.METAL)
 }
 parking(new Frame(b,391.031,-166.958),l)
}
export const race={57570:office}
export function raceBarriers(g,r){
 if(r[0]!==57570)return false
 const q=new Frame(null,409.909,-153.854,.003)
 g.poly(r[4])
 g.rect(q,-9.103,.258,.346,1.451)
 g.rect(q,-9.824,-10.23,.996,14.97)
 const p=new Frame(null,391.031,-166.958)
 for(let s of [-1,1])g.rect(p,s*5.672,12.161,5.899,1.113)
 g.post(p,7.545,8.436,.061)
 officeCars(g)
 return true
}
