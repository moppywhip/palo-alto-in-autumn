// Project both skinned hands, cuffs and watch into the coordinate system
// of the actual dishes. A single point along the hand misses the small
// fingers as the palm tilts, particularly beside the folded linen.
import assert from 'node:assert/strict'
import {player} from '../src/player.js'
import {pose,seated,Stride} from '../src/pose.js'
import {diningSeats,starSeats,odoriSeats,cohoSeats,mealKeys} from '../src/dining.js'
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
for(const i of mealKeys){
 const b=mealMesh(i,2),v=b.v
 let far=0,near=0,front=0
 for(let j=0;j<5*b.vi;j+=5){
  far=max(far,hypot(v[j],v[j+2]))
  near=max(near,v[j+2]);front=max(front,Math.abs(v[j]))
 }
 spread.set(i,{far,near,front})
}
// From the centre of each setting to the near edge, along the player's
// forward axis. The circular table in the lounge needs the full arc.
const lips={'585-bar':.2125,'585-dining':.2125,'271-window':.21,'271-curb':.194,'271-bar':.243,shibori:.2215,poppies:.2155,oak:.2305,sun:.2345}
let frames=0,visits=0,lowest=1,highest=0,linen=1,rim=1,sleeve=1
for(const q of [...diningSeats,...starSeats,...odoriSeats,...cohoSeats]){
 const {table,raise,side,base}=q,{plate,id}=table
 const reach=hypot(plate.x-q.x,plate.z-q.z)
 const height=plate.y-base
 const dir=plate.a-q.center
 assert(Math.sin(dir)>.9999999)
 const setting=spread.get(id==='odori-counter'?169:[156,157,158,159,168,172][q.venue-1])
 const meal=[150,152,154,164,166,170][q.venue-1]
 const radius=max(spread.get(meal).far,spread.get(meal+1).far)
 const front=max(spread.get(meal).front,spread.get(meal+1).front)
 const lip=max(spread.get(meal).near,spread.get(meal+1).near)
 const edge=q.venue===6?.281:q.venue===5?(table.high?.308:.1725):q.venue===4?.164:lips[id]??.216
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
    // The chopsticks lie across the middle of the setting. Both
    // wrists pass to the sides, clear of the cup and the sauce bowl.
    if(q.venue===5)linen=min(linen,depth-.064,max(depth-setting.near,Math.abs(z)-.121))
    else linen=min(linen,depth-setting.near)
    rim=min(rim,q.venue<4?hypot(depth,z)-radius:max(hypot(depth,z)-radius,depth-lip,Math.abs(z)-front))
    if(inside>=.003&&(q.venue!==5||table.high||Math.abs(z)<.2425)){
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
assert.equal(visits,27)
assert(linen>.008&&rim>.015,'hand touches a place setting '+[linen,rim])
assert(sleeve>.014,'cuff touches the table')
console.log({visits,frames,points:arms.length*frames,lowest,highest,linen,rim,sleeve})
