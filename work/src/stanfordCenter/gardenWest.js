// The covered streets at the ends of the department store have very
// different axes. Keep the middle of each clear for the diagonal paths.
// Distances are from the 3DEP returns between the two roof canopies.
import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {bush} from '../garden.js'
import {site} from '../stanfordMall/axis.js'
import {slat,scatter} from '../stanfordMall/walk.js'
import {bed,dish,paving,cube} from '../stanfordMall/pavers.js'
import {directory} from '../stanfordMall/directory.js'
import {fixedBench} from '../stanfordMall/table.js'
import {blades} from '../stanfordMall/flowers.js'
import {install,plinth} from './structures.js'

const y=.146,P=pi*.5,ash=0xb49472,pewter=0x81827a
const F=(x,z,a=0)=>site(null,y).sub(x,z,a)
const frame=0xa6a698
function seat(plan,x,z,a,w,k){
 const q=F(x,z,a)
 fixedBench(q,null,plan,w)
 install(plan,q,(f,_,l)=>{
  fixedBench(f,l,null,w,ash,pewter)
  for(const s of [-1,1]){
   const u=s*(w/2-.051)
   f.beam([u,.449,.211],[u,.695,.132],.051,.045,frame,M.METAL)
   f.beam([u,.69,.145],[u,.68,-.264],.052,.041,frame,M.METAL)
   if(l){
    f.box(u,.717,-.051,.063,.026,.337,0xc39d73,M.MAPLE)
    f.disk(u,.677,.157,.011,.011,0xe5decd,M.CHROME,7)
   }
  }
 },null,w/2+.508)
 if(k)plan.seat(q,k)
}
function topiary(q,[k,h],l){
 const R=rng(k*139+429),bronze=0x564233
 q.pole(0,0,.35,h-.651,.065,bronze,M.BARK,.026,7)
 for(let j=0;j<9;j++){
  const a=j*.894+k*2.013,r=.496-.036*j,b=.897+(h-1.321)*j/8
  const x=cos(a)*r,z=sin(a)*r,s=.426-.019*j
  const c=tint(j%3===0?0x728044:0x4f6936,R.b(.888,1.083))
  q.pipe([0,b-.187,0],[x,b+.201,z],.034,0x665238,M.BARK,.014,5,false)
  bush(q,x,b,z,s,.553,c,R,l)
  if(l===2)for(let i of [-1,1]){
   const p=q.sub(x,z,a+i*.891)
   p.pipe([0,b+.183,0],[.178,b+.272,.083],.012,bronze,M.BARK,.007,4,false)
  }
 }
 if(l)for(let j=0;j<8;j++)blades(q,.41*cos(j*.785),.431,.41*sin(j*.785),.251,.667,0x808b4a,R,7)
}
function largeBeds(plan){
 for(let [k,x,z,w]of [[2,-235.243,20.446,4.763],[0,-220.112,20.317,4.417]]){
  bed(plan,x,z,w,3.515,k,0,0,y,k?.475:.428)
  install(plan,F(x+(k?.251:.031),z-.099),topiary,[k,k?2.846:2.643],1.113)
  for(let s of [-1,1]){
   seat(plan,x+s*.994,z+2.092*s,s<0?pi:0,2.035,k?s<0?26:0:s>0?25:0)
   bed(plan,x-s*1.071,z+2.121*s,w*.444,.754,k+1,0,0,y,.326)
   seat(plan,x+s*(w*.5+.335),z,-s*P,2.526,k?s<0?0:31:0)
  }
 }
 // A central table of colour, lower than its two neighbours.
 bed(plan,-227.749,20.644,3.354,2.651,5,.008,1,y,.329)
 dish(plan,-227.63,19.052,.092,4.472,y)
 // Long island with opposing seats outside the jewellery corner.
 bed(plan,-208.833,18.831,7.331,2.467,2,-.012,0,y,.471)
 for(let s of [-1,1]){
  seat(plan,-208.833+s*1.826,18.831+1.567*s,s>0?0:pi,3.45,s<0?27:0)
  bed(plan,-208.833-s*1.708,18.831+1.617*s,3.519,.825,4,0,0,y,.337)
 }
 for(const [x,z] of [[-212.99,19.3],[-204.709,18.32],[-243.756,17.971]])dish(plan,x,z,.157,4.538,y)
 bed(plan,-242.016,21.738,1.328,3.916,3,0,0,y,.485)
 seat(plan,-242.11,17.935,pi,2.011)
 directory(plan,-242.508,19.017,-P,y)
}
function pavilions(plan){
 // Facing the north door the glass returns sit behind two groups of
 // grey metal chairs. A low band of stone continues under the canopy.
 for(const [x,s]of [[-199.283,1],[-190.821,-1]]){
  bed(plan,x,23.802,3.311,1.075,s>0?0:2,-.009,0,y,.48)
  seat(plan,x-s*.311,22.876,pi-.009,2.396,s>0?32:0)
  seat(plan,x+s*1.253,22.027,-P*s,1.502)
 }
 for(const [x,z]of [[-201.452,22.846],[-188.732,23.461],[-246.473,23.514],[-258.129,23.978]]){
  cube(plan,x,z,1,1.166,y,.061)
 }
 bed(plan,-256.181,24.455,2.374,1.074,3,pi,1,y)
 seat(plan,-252.281,24.063,pi,2.798,21)
 bed(plan,-249.042,24.338,2.642,1.046,4,pi,0,y)
 scatter(plan,[
  [-202.074,16.672,.041,'bin'],[-199.92,22.101,0,'urn',4],[-244.285,23.329,-.152,'bins'],
  [-266.557,12.207,0,'urn',2],[-182.684,20.735,0,'bin'],[-259.247,24.418,.321,'bin'],
  [-213.124,20.195,-.043,'bins'],[-231.373,20.093,.188,'bin'],[-242.266,24.278,.16,'urn',2]
 ],y)
}
function pavement(plan){
 plinth(plan,-250.443,-68,-180,10.88,y,0xd8cdbb,M.AGGREGATE)
 paving(plan,-225.105,18.072,89.79,14.284,0,.146,0)
 for(let z of [14.963,16.615,23.468]){
  for(let a of [-269.538,-244.83,-220.124,-200.811]){
   const X=a===-200.811?-180.009:a===-220.124?-200.811:a+24.693
   slat(plan,[a,z],[X,z],.073,.155,0xb3a48e,M.STONE)
  }
 }
 for(let x of [-265.711,-255.149,-244.889,-240.015,-216.226,-200.523,-194.904,-188.261,-182.723]){
  slat(plan,[x,13.329],[x,24.821],.031,.157,0xac9e8b,M.STONE)
 }
}
export function gardenWest(plan){
 pavement(plan)
 largeBeds(plan)
 pavilions(plan)
 for(const a of [
  [-266.477,15.758,-204.361,15.758,.261,9.451],
  [-180.381,13.462,-222.23,13.856,.247,13.957],
  [-202.252,18.159,-187.421,4.875,.265,9.067],
  [-208.422,22.359,-185.905,18.127,.305,13.578],
  [-261.634,21.515,-246.481,17.141,.341,9.911],
  [-246.602,16.126,-265.573,19.775,.233,11.53],
  [-262.931,35.874,-266.046,16.698,.258,12.853]
 ])plan.stroll(...a)
 for(let [x,z,a,k] of [
  [-260.572,14.368,3.058,30],[-257.944,22.167,2.681,38],[-251.762,14.558,-2.772,37],
  [-257.171,21.652,-.569,28],[-245.067,19.413,1.677,36],[-241.395,15.171,.711,26],
  [-228.25,17.307,-.604,22],[-227.347,17.706,2.448,35],[-210.928,16.207,2.986,38],
  [-202.319,21.139,.681,31],[-188.729,17.479,1.65,29],[-187.732,17.532,-1.393,36]
 ])plan.stand(F(x,z,a),k)
}
