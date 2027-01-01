// Surveyed crossings at the Peral Lane access on Cambridge and the
// curb extension on Park. In this frame +u points toward the station.
import {M,pi} from './palette.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {parkPaving,tableTop} from './calParkTable.js'
import {pic,textFit} from './atlas.js'
import {bikeMark} from './junctions.js'
import {walkSign} from './calWalkSign.js'

const white=0xe9e6d7,half=pi/2
function stripe(f,x,z,X,Z,w=.119){
 const q=span(f,x,z,X,Z)
 q.flat(0,.016,0,q.len,w,white,M.WHITELINE)
}
function bars(f,w,d,n){
 const pitch=d/n
 for(let i=0;i<n;i++)f.flat(0,.019,(i+.5)*pitch-d/2,w-.11,pitch*.512,white,M.WHITELINE)
}
function peral(b){
 const f=ash(b)
 for(let end of [1,-1])stripe(f,-55.431+end*1.603,-106.814,-55.951+end*1.603,-94.927,.139)
 bars(f.sub(-55.696,-100.872,.043),3.17,11.67,10)
}
function park(b,p,l){
 const f=ash(b)
 parkPaving(f)
 bars(f.sub(244.057,190.055,half,tableTop-.009),3.143,11.79,10)
 // The side street has parallel white edges. The second walk meets
 // the rounded return farther out in the street on the south side.
 stripe(f,250.877,195.371,250.877,207.911,.153)
 stripe(f,254.099,196.742,254.099,207.237,.153)
 bars(f.sub(252.482,201.956),3.199,10.785,9)
 // Broken bicycle lines over the two mouths. Leave the new curb
 // extension free of paint and tuck the northbound lane to the west.
 for(const [a,A]of [[241.21,241.075],[247.93,246.957]]){
  for(let v=113.977;v<148;v+=3.774)stripe(f,a,v,a,v+1.322,.151)
  stripe(f,a,151.717,a-.12,173.929,.158)
  stripe(f,a-.12,173.929,A,184.698,.158)
  for(let u of [A,A<244?A-1.648:A+1.764]){
   for(let v=194.093;v<205.6;v+=3.626)stripe(f,u,v,u,v+1.264,.138)
  }
 }
 for(let u of [241.244,247.052])stripe(f,u,210.489,u-.105,224.618,.156)
 if(l){
  bikeMark(f.sub(247.929,202.71),l)
  bikeMark(f.sub(240.201,198.795,pi),l)
  f.flat(245.715,.027,217.114,2.871,2.502,white,M.SIGN,pic('park-bump',206,122,
   (c,w,h)=>textFit(c,'BUMP',w/2,h/2,w-9,h-10,'Narrow',650,'#fffcf5',4)))
 }
}
export const zebraCrossings=[
 {name:'Cambridge',center:[-55.76,-100.84],r:12,paint:peral,
  posts:[[-54.841,-94.167,half],[-57.324,-107.603,-half]],
  paths:[[[-55.428,-107.087],[-55.978,-94.594]]]},
 {name:'Park',center:[244.147,169.181],r:62,paint:park,
  posts:[[237.453,192.33,pi],[250.875,192.841,0]],
  paths:[[[237.955,190.052],[250.116,190.048]],[[252.433,195.623],[252.479,208.639]]]}
]
function warning(b,[u,v,a,y,beacon],l){walkSign(ash(b).sub(u,v,a,y),l,beacon)}
export function crosswalks(w,insert){
 const f=ash(null)
 for(const plan of zebraCrossings){
  const q=f.sub(...plan.center)
  insert(q.x,q.z,plan.paint,null,plan.r)
  for(const [u,v,a]of plan.posts){
   const {x,z}=f.sub(u,v,a)
   w.nav.disc(x,z,.089)
   insert(x,z,warning,[u,v,a,w.nav.height(x,z),plan.name==='Park'],2.1)
  }
 }
}
