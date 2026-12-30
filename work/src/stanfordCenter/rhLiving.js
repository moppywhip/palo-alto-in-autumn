// Furnishing studies throughout the west and east wings. The display
// groups share the floor plan, while the finishes and pieces vary.
import {pi,M,tint} from '../palette.js'
import {seatRow} from '../benches.js'
import {furnishing,sides,rug,visit} from './promenade.js'
import {bed,lamp} from './linens.js'
import {galleryFrame,brassLight,spread,hutch,settee,footstool} from './homeDecor.js'
import {cove,wallSet,pair,cascade,lowTable,consoleTable,pebble,armoire} from './rhObjects.js'
import {install} from './structures.js'
import {light} from './rhGlass.js'

const P=pi/2,oat=0xdbc9ac,walnut=0x73523a,elm=0x987556,straw=0xb5966e,wheat=0xc5a57c
const saddle=0x9e643e,ebony=0x4f3a2d,honey=0xb48859,wool=0xdacbb7,flax=0xede1cc,bronze=0xa18556
const tones=[saddle,0xc09973,wool,0x90775f,0x887968,0xa78a70,0xe2d1ba,0xa59381]
function mirror(q,_,l){
 q.box(0,3.362,0,1.133,1.58,.064,bronze,M.METAL)
 q.front(0,3.369,.037,1.083,1.532,0xefe0c9,M.MIRROR)
}
export function settings(plan,u,k){
 const q=u.q
 const add=(...args)=>furnishing(plan,u,...args)
 function carpet(x,z,w,d,c){
  install(plan,q.sub(x,z),(p,_,l)=>rug(p,w,d,c,tint(c,.84),l?2:0),null,.5*(w+d))
 }
 function sofa(x,z,a,n,c){
  const f=add(x,z,a,n*.791+.327,.967,settee,[c,walnut,c===saddle?wheat:oat])
  plan.nav.push(g=>seatRow(g,f.sub(0,.053),u.name,n,.791,.489))
 }
 function dining(x,z,c,a=0,n=6){
  const w=n*.413+.294
  add(x,z,a,w,2.253,spread,[c,flax,wool,bronze])
  const f=q.sub(x,z,a)
  install(plan,f,(p,_,l)=>{
   for(let s of sides)brassLight(p,l,s*.713,4.701,0,.399,2.136)
   rug(p,w+.828,2.674,oat,tint(oat,.819),2)
  },null,2.464)
 }
 function sleep(x,z,a,c,w=2.135){
  add(x,z,a,w,2.303,bed,[c,tones[(k+Math.floor(x))%8],wool])
  for(let s of sides){
   const f=q.sub(x,z,a).sub(s*(w/2+.41),-.784)
   const X=(f.x-q.x)*q.u+(f.z-q.z)*q.v,Z=(f.z-q.z)*q.u-(f.x-q.x)*q.v
   add(X,Z,a,.624,.528,lamp)
  }
  const f=q.sub(x,z,a)
  install(plan,f,(p,_,l)=>rug(p.sub(0,.426),w+.931,2.638,wool,straw,1),null,2.593)
  light(plan,f,3.483,.542,4,4.714)
 }
 const wallArt=(x,z,a,w,h,i)=>install(plan,q.sub(x,z,a),(p,_,l)=>galleryFrame(p,0,2.29,0,w,h,l,i,bronze),null,w/2+.163)
 if(!k){
  carpet(23.393,0,4.416,4.039,0xb59a7d)
  add(23.416,0,0,.919,.912,pebble)
  for(let s of sides){
   const f=add(23.352,1.22*s,s>0?pi:0,3.164,1.326,cove,saddle)
   plan.nav.push(g=>seatRow(g,f.sub(0,-.121),u.name,1,.714,.445))
  }
 }
 for(let s of sides){
  const a=s>0?pi:0,j=(s===1?0:1)+k*2,c=tones[j]
  // As in the axial photograph, match the groups across the entry.
  const cloth=k?wool:0xad7952
  carpet(14.114,s*2.824,7.037,3.727,k?0xb69876:wool)
  sofa(14.116,s*4.037,a,3,cloth)
  add(14.084,s*2.327,0,2.09,.846,lowTable,k?walnut:wheat)
  cascade(plan,q.sub(14.104,2.778*s),.821)
  for(let t of sides){
   const x=14.125+t*3.799
   add(x,5.413*s,a,1.283,.658,armoire,k?elm:wheat)
   for(let h of [-2.009,-1.124,1.124,2.009]){
    if(t*h>0&&t===1)continue
    install(plan,q.sub(x+h,5.804*s,a),wallSet,null,.483)
   }
   install(plan,q.sub(x,5.777*s,a),mirror,null,.963)
   add(14.12+t*1.723,s*4.107,a,.585,.583,pair,k?elm:wheat)
   sofa(14.109+t*2.477,s*2.307,t*P,1,cloth)
  }
  add(20.468,5.379*s,a,2.143,.647,consoleTable,elm)
  add(31.512,5.386*s,a,2.307,.677,consoleTable,walnut)
  // Keep a clear walk down the middle to both public entrances.
  if(k){
   sleep(37.351,4.422*s,a,c,2.31)
   add(37.352,2.692*s,0,1.772,.626,footstool,walnut)
  }else{
   carpet(37.387,3.371*s,4.826,3.632,wool)
   sofa(37.216,4.738*s,a,3,wool)
   add(37.216,2.993*s,0,1.886,.849,lowTable,elm)
   for(let t of sides)sofa(37.241+t*2.194,2.686*s,t*P,1,wool)
   cascade(plan,q.sub(37.218,s*3.374),.738)
  }
  if(!k){
   dining(3.226,8.918*s,c,P,6)
   carpet(3.355,15.531*s,4.885,5.303,0xc4ae98)
   sofa(1.592,15.19*s,-P,3,c)
   sofa(5.073,15.19*s,P,3,tones[1-j])
   add(3.34,15.178*s,0,.833,1.91,lowTable,walnut)
   add(3.319,19.941*s,a,2.739,.746,consoleTable,elm)
   cascade(plan,q.sub(3.414,15.364*s),.796)
  }
  // Split chambers with a passage along the middle of each group.
  if(j===0||j===3)dining(9.696,s*8.109,j?wheat:elm,0,8)
  else sleep(9.702,8.858*s,a,tones[6-j])
  add(18.707,s*6.526,-a+pi,3.759,.562,hutch,[k?walnut:elm,j,2.859])
  add(18.833,s*9.61,a,2.453,.767,consoleTable,j?elm:wheat)
  wallArt(18.716,10.119*s,a,2.174,1.328,j+6)
  add(31.49,s*6.546,a+pi,2.534,.547,hutch,[j?walnut:elm,2,2.437])
  add(31.486,9.566*s,a,1.671,.538,footstool,elm)
  wallArt(31.493,10.124*s,a,1.741,1.89,j)
  sleep(38.182,8.877*s,a,tones[j+2],1.987)
  const cabinet=j%2?walnut:elm
  // West room overlooks the raised garden. Both sets of doors to
  // the little galleries open onto the long walkway along x=14.1.
  if(k){
   dining(9.737,s*13.38,cabinet,P,8)
   add(16.159,s*13.361,-P,.929,.978,settee,[c,walnut,wool])
   sofa(20.674,s*13.327,P,4,c)
   add(18.391,s*13.391,0,.904,2.511,lowTable,wheat)
   cascade(plan,q.sub(18.33,s*13.376),1.047)
  }else{
   sofa(9.666,s*11.13,a+pi,3,c)
   add(9.622,s*12.877,0,2.071,.908,lowTable,wheat)
   for(let t of sides)sofa(9.602+t*1.018,s*14.829,a,1,c)
   light(plan,q.sub(9.782,s*13.441),3.452,.726,5,4.716)
   dining(18.628,s*13.483,cabinet,P,8)
  }
  wallArt(9.791,s*10.411,a+pi,2.98,1.881,j+3)
  wallArt(18.878,s*16.532,a,3.004,2.373,7-j)
  add(31.182,s*11.119,a+pi,2.892,.66,consoleTable,wheat)
  add(31.132,s*15.793,a,2.937,.548,hutch,[cabinet,j,2.617])
  if(j===1||j===3)dining(37.521,s*13.417,wheat,P,8)
  else{
   sofa(38.973,s*13.598,P,4,c)
   add(37.106,s*13.517,0,.914,2.173,lowTable,wheat)
   for(let t of sides)sofa(35.607,13.483*s+t*1.119,-P,1,c)
   cascade(plan,q.sub(37.151,s*13.488),.832)
  }
  sleep(9.82,18.176*s,a+pi,tones[7-j])
  if(j%2===0)dining(18.729,19.073*s,elm,0,8)
  else{
   sofa(18.447,17.594*s,a+pi,4,c)
   add(18.447,19.434*s,0,2.437,.871,lowTable,elm)
   light(plan,q.sub(18.432,19.296*s),3.963,.772,4,4.71)
  }
  add(31.477,s*17.474,a+pi,2.843,.677,consoleTable,walnut)
  add(31.391,s*20.468,a,2.942,.648,hutch,[elm,j,2.596])
  if(k)sleep(38.097,18.214*s,a+pi,c,1.975)
  else{
   sofa(37.998,17.649*s,a+pi,2,c)
   add(38.061,19.447*s,0,1.346,.801,lowTable,wheat)
   cascade(plan,q.sub(37.985,s*18.928),.717)
  }
 }
 visit(plan,u,k?[
  [7.832,-12.442,.233,27,ebony],[19.462,-7.912,1.968,37,honey],
  [32.792,12.678,.678,30,walnut],[32.611,13.717,.108,26,0x565650],
  [15.994,1.097,-1.713,36,0x6e6556],[11.884,18.163,2.995,25,0xb7865e]
 ]:[
  [7.596,14.008,.092,31,0x607068],[14.851,10.988,.739,26,wheat],
  [8.743,-4.365,-.519,23,walnut],[9.242,-3.583,-1.54,27,0x74826b],
  [35.547,-8.531,-2.034,32,wheat],[31.274,13.836,-1.421,25,0x565e5c],
  [39.149,-1.147,2.791,30,ebony],[18.829,3.995,1.069,29,0x725148]
 ])
}
