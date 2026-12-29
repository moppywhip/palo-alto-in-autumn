// Project both skinned hands, cuffs and watch into the coordinate system
// of the actual dishes. A single point along the hand misses the small
// fingers as the palm tilts, particularly beside the folded linen.
import assert from 'node:assert/strict'
import {player} from '../src/player.js'
import {pose,seated,Stride} from '../src/pose.js'
import {diningSeats} from '../src/dining.js'
import {mealMesh} from '../src/meals.js'

const {min,max,hypot}=Math
const body=player(64,2),J=new Float32Array(Stride),arms=[]
for(let i=0;i<body.vi;i++){
 const k=i*5,m=body.v[k+3]
 if((m<6||m>8)&&(m<12||m>14))continue
 // Positions and the two joints that influence the sleeve.
 const w=body.v[k+4]
 arms.push({u:body.v[k],v:body.v[k+1],w:body.v[k+2],k:m*12,h:(w|0)*12,weight:w%1,hand:m===8||m===14,left:m<10})
}
const spread=new Map()
for(let i=150;i<=158;i++){
 const b=mealMesh(i,2),v=b.v
 let far=0,near=0
 for(let j=0;j<5*b.vi;j+=5){
  far=max(far,hypot(v[j],v[j+2]))
  near=max(near,v[j+2])
 }
 spread.set(i,{far,near})
}
// From the centre of each setting to the near edge, along the player's
// forward axis. The circular table in the lounge needs the full arc.
const lips={'585-bar':.2125,'585-dining':.2125,'271-window':.21,'271-curb':.194,'271-bar':.243,shibori:.2215,poppies:.2155,oak:.2305,sun:.2345}
let frames=0,visits=0,lowest=1,highest=0,linen=1,rim=1,sleeve=1
for(const q of diningSeats){
 const {table,raise,side,base}=q,{plate,id}=table
 const reach=hypot(plate.x-q.x,plate.z-q.z)
 const height=plate.y-base
 const dir=plate.a-q.center
 assert(Math.sin(dir)>.9999999)
 const setting=spread.get(155+q.venue)
 const plateRadius=max(spread.get(148+2*q.venue).far,spread.get(149+2*q.venue).far)
 const edge=lips[id]??.216
 const place={foot:table.foot||0,rail:table.rail||0,raise,side,table,base,distance:reach}
 const idle={jog:0,head:0,pitch:0,bank:0,floor:()=>0}
 for(let frame=0;frame<117;frame++){
  const time=.396729*frame+visits*.05681
  pose(J,0,seated,time,0,0,0,5302,.617,0,1.37,1,idle,place)
  let left=Infinity,right=Infinity
  for(const {u,v,w,k,h,weight,hand,left:negative} of arms){
   let x=J[k]*u+J[k+1]*v+J[k+2]*w+J[k+3]
   let y=J[k+4]*u+J[k+5]*v+J[k+6]*w+J[k+7]
   let z=J[k+8]*u+J[k+9]*v+J[k+10]*w+J[k+11]
   if(weight){
    x+=weight*(J[h]*u+J[h+1]*v+J[h+2]*w+J[h+3]-x)
    y+=weight*(J[h+4]*u+J[h+5]*v+J[h+6]*w+J[h+7]-y)
    z+=weight*(J[h+8]*u+J[h+9]*v+J[h+10]*w+J[h+11]-z)
   }
   const depth=reach-x,gap=y-height
   const inside=id==='teal'?.5115-hypot(z,depth+.214):edge-depth
   if(hand){
    linen=min(linen,depth-setting.near)
    rim=min(rim,hypot(depth,z)-plateRadius)
    if(inside>=.003){
     if(negative)left=min(left,gap)
     else right=min(right,gap)
    }
   }else sleeve=min(sleeve,max(-inside,gap))
  }
  assert(min(left,right)>0&&max(left,right)<.003,id+' fingertip gap '+[time,left,right])
  lowest=min(lowest,left,right);highest=max(highest,left,right)
  frames++
 }
 visits++
}
assert(linen>.008&&rim>.015,'hand touches a place setting '+[linen,rim])
assert(sleeve>.014,'cuff touches the table')
console.log({visits,frames,points:arms.length*frames,lowest,highest,linen,rim,sleeve})
