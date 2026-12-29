// Skylights over the new Pear Lane buildings. The elevated canopy is
// carried to four different heights of parapet, with a gap over the lane
// to Garden Walk. The underside has two layers of projecting timber.
import {M,pi,tint} from '../palette.js'
import {site} from './axis.js'
import {glow} from './shopfront.js'

const iron=0x535357,steel=0x38404a,edge=0xa09581,perimeter=0xebe2d4
const wood=0xa5724a,stain=0x835436,paper=0xeae6dc
const turn=-.00862
function sheets(b,k,l){
 const q=site(b).sub(-49.332,73.816,turn)
 function trim(x,z,X,Z){
  q.box((x+X)*.5,13.472,(z+Z)*.5,X-x,.343,Z-z,paper,M.METAL)
 }
 const hx=1.576,hz=.649
 trim(-10.17,-5.644,10.17,-1.795-hz)
 trim(-10.17,1.796+hz,10.17,5.63)
 trim(-10.17,-1.794+hz,10.17,-hz)
 trim(-10.17,hz,10.17,1.795-hz)
 for(let j=-1;j<=1;j++){
  let z=j*1.795,begin=-10.17
  for(let i=0;i<4;i++){
   let x=(i-1.5)*3.555
   trim(begin,z-hz,x-hx,z+hz)
   dome(q.sub(x,z),l,hx,hz)
   begin=x+hx
  }
  trim(begin,z-hz,10.17,z+hz)
 }
 for(let s of [-1,1]){
  const x=s*10.152,z=s*5.571
  q.box(0,13.52,z,20.404,.596,.164,perimeter,M.METAL)
  q.box(x,13.527,0,.139,.636,11.267,perimeter,M.METAL)
  q.box(x,13.861,0,.179,.059,11.313,edge,M.METAL)
  q.box(0,13.823,z,20.504,.04,.226,edge,M.METAL)
 }
}
function dome(q,l,w,d){
 const y=13.647,h=.343,a=w-.102,b=d-.058,c=a-.237,e=b-.341
 for(let s of [-1,1]){
  q.box(w*s,y,0,.174,1.247,d*2+.125,perimeter,M.METAL,15)
  q.box(0,y,d*s,2*w+.117,1.258,.128,perimeter,M.METAL,15)
 }
 const low=[[a,b],[a,-b],[-a,-b],[-a,b]],high=[[c,e],[c,-e],[-c,-e],[-c,e]]
 const p=low.map(([x,z])=>q.p(x,14.233,z)),r=high.map(([x,z])=>q.p(x,14.842,z))
 // The clerestory glasses have a different finish above and below.
 q.b.quad(...r,0xcbc5b9,M.GLAZE)
 q.b.quad(...r.slice().reverse(),0xeff8fa,M.GLOW)
 for(let j=0;j<4;j++){
  const i=(j+1)%4
  q.b.quad(p[j],p[i],r[i],r[j],0xdbd9cc,M.GLAZE)
  q.b.quad(p[j],r[j],r[i],p[i],0xe7e7dd,M.GLOW)
  if(l)q.beam([low[j][0],14.195,low[j][1]],[high[j][0],14.805,high[j][1]],.039,.041,edge,M.METAL)
 }
}
function ribs(b,k,l){
 const q=site(b).sub(-49.332,73.816,turn)
 for(let s of [-1,1]){
  const z=s*5.436
  q.box(0,13.046,z,20.24,.296,.249,steel,M.METAL)
  q.box(0,12.872,z,20.409,.059,.331,iron,M.METAL)
  for(let j of [-9.393,-5.205,4.227,8.881]){
   q.box(j,13.223,s*6.222,.236,.416,1.827,steel,M.METAL)
   q.box(j,13.413,s*6.331,.286,.063,1.879,iron,M.METAL)
   q.box(j,13.041,s*6.287,.29,.063,1.888,iron,M.METAL)
   if(j<0){
    // AA and CC are the shorter, western buildings.
    const p=q.sub(j,s*6.851,0,7.111)
    p.box(0,3.127,0,.233,6.245,.299,steel,M.METAL)
    for(let x of [-.121,.121])p.box(x,3.171,0,.057,6.298,.398,iron,M.METAL)
    p.beam([0,5.099,0],[0,6.089,-s*.967],.151,.137,steel,M.METAL)
   }
  }
 }
 // Deep suspended fins at the two ends, visible down Portico Way.
 for(let s of [-1,1]){
  let z=6.412*s
  for(let y of [7.41,9.886,12.221])q.box(-1.712,y,z,14.756,.171,.187,steel,M.METAL)
  for(let i=0;i<30;i++){
   let x=-8.967+i*.497
   q.box(x,9.588,z-.047*s,.117,6.572,.214,(i%3?wood:stain),M.MAPLE)
   if(l===2)q.box(x+.026,9.59,z-.188*s,.037,6.499,.046,iron,M.METAL)
  }
 }
 for(let i=-3;i<=3;i++){
  let z=i*1.781
  q.box(0,13.051,z,20.134,.396,.167,stain,M.MAPLE)
  if(l)q.box(0,12.916,z,20.188,.15,.193,wood,M.MAPLE)
 }
 for(let i=-5;i<=5;i++){
  const x=i*1.549
  q.box(x,12.777,0,.167,.368,11.692,0xae7951,M.MAPLE)
  if(l)for(let z of [-5.1,-3.562,0,3.562,5.1])q.box(x,12.893,z,.184,.116,.101,iron,M.METAL)
 }
 if(!l)return
 for(let i=-3;i<=3;i++)for(let s of [-1,1]){
  const z=i*1.561+s*.183
  q.box(0,12.489,z,17.929,.195,.068,i%2?wood:stain,M.MAPLE)
 }
 for(let x of [-6.218,-3.102,0,3.102,6.218])for(let z of [-3.143,3.143])q.pole(x,z,12.291,.134,.094,edge,M.METAL)
 if(l===2)for(let x of [-6.218,-3.102,0,3.102,6.218])for(let z of [-3.143,3.143])q.pole(x,z,12.267,.039,.073,glow,M.GLOW)
}
export function pearRoof(plan){
 plan.add(-49.331,73.811,13.171,sheets)
 plan.add(-49.331,73.811,13.171,ribs)
}
