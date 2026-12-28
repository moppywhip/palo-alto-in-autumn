// Project the actual blended arm, finger and tool vertices into the bar
// frame. Exercise two complete wiping and shaking cycles, every key
// press, and the gestures of the seven patrons alongside the player.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {pose,transform,Stride} from '../src/pose.js'
import {person,shoulders,whenSeated} from '../src/person.js'
import {linen,shaker} from '../src/barWork.js'
import {counter} from '../src/unionTables.js'
const data=JSON.parse(readFileSync('geo/world.json')),c=new World(data,null).life.crowd
const bar=counter(null),J=new Float32Array(Stride)
const taps=[1.87,2.59,3.796,7.893,8.754,9.243,10.24]
let contacts=0,frames=0,tools=0,guests=0,paired=0
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
function inspect(a){
 const {k,phase,act,index,support,pair}=a,role=support.station
 const wide=shoulders(k),body=person(role?k:whenSeated(k),2),v=body.v
 const C=Math.cos(a.a),S=Math.sin(a.a),X=a.z-bar.z,Z=bar.x-a.x,Y=a.y-bar.y
 const duration=role===linen?26.61:role===shaker?39.84:role===50?14.51:24
 const peak={},prev=new Float32Array(body.vi*3)
 const hz=role?90:36
 function least(tag,val){if(!(peak[tag]<=val))peak[tag]=val}
 const indices=[]
 for(let i=0;i<body.vi;i++){
  const j=v[i*5+3];if(j>=6&&j<=8||j>=12&&j<=15)indices.push(i)
 }
 for(let f=0;f<=Math.ceil(hz*duration);f++){
  const t=f/hz
  pose(J,0,act,t,0,0,0,index,phase,0,1.34,wide,null,support,pair)
  for(let d of [-1,1]){
   const j=d===1?14:8
   const w=[0,.843,.194*d*wide]
   least('stretch',-distance(transform(J,j,w),transform(J,j-1,w)))
  }
  const press=role===50?taps.findIndex(r=>Math.abs(t-r)<.1):-1
  const ends=role===shaker?[transform(J,15,[0,0,-.127]),transform(J,15,[0,0,.129])]:null
  frames++;contacts+=indices.length
  for(const i of indices){
   const j=i*5,m=v[j+3],h=v[j+4],s=(h|0)*12,q=h-(h|0),r=m*12
   const U=v[j],V=v[j+1],W=v[j+2]
   let x=J[r]*U+J[r+1]*V+J[r+2]*W+J[r+3]
   let y=J[r+4]*U+J[r+5]*V+J[r+6]*W+J[r+7]
   let z=J[r+8]*U+J[r+9]*V+J[r+10]*W+J[r+11]
   if(q){
    x+=q*(J[s]*U+J[s+1]*V+J[s+2]*W+J[s+3]-x)
    y+=q*(J[s+4]*U+J[s+5]*V+J[s+6]*W+J[s+7]-y)
    z+=q*(J[s+8]*U+J[s+9]*V+J[s+10]*W+J[s+11]-z)
   }
   const n=i*3
   if(f){
    const dx=x-prev[n],dy=y-prev[n+1],dz=z-prev[n+2]
    least('step',-(dx*dx+dy*dy+dz*dz))
   }
   prev[n]=x;prev[n+1]=y;prev[n+2]=z
   const u=X+x*S+z*C,d=Z-x*C+z*S
   y+=Y
   if(d>=-.146&&d<=.768){
    const top=d>=-.129&&d<.006?1.1032:1.097
    least(m===15?'tool':'stone',y-top)
   }
   if(!role){
    const b=support.counterSeat
    if(b%3===2){
     const edge=Math.max(Math.abs(u-X)-.119,Math.abs(d-.545)-.16,y-1.109)
     least('list',edge)
    }else if(y<1.32)least('glass',Math.hypot(u-X,d-.522)-.071)
   }
   if(role===50){
    if(d<-.775)least('rear',y-.885)
    if(m===8&&Math.abs(u+.49)<.125&&Math.abs(y-1.08)<.075){
     if(press!==-1)least('key'+press,d+.897)
     least('screen',d+.897)
    }
   }
   if(role===linen){
    if(m===14&&d>-.016&&Math.abs(u-3.21)<.12)least('cloth',y-1.122)
    if(m===15)for(let x of [2.982,3.366])least('bottle',Math.hypot(u-x,d-.107)-.065)
   }
   if(role===shaker&&(m===14||m===8)){
    // Signed distance to the flat, circular end of the tin.
    const tip=ends[m===14?1:0]
    const eye=J[15*12+10],rise=J[15*12+6]
    const l=Math.max(Math.hypot(tip[0]-x,(tip[1]-y)*eye-(tip[2]-z)*rise)-.031,((y-tip[1])*rise+(z-tip[2])*eye)*(m===14?1:-1))
    least(m===14?'right':'left',l)
   }
  }
 }
 peak.step=Math.sqrt(-peak.step);peak.stretch=-peak.stretch
 assert(peak.step*hz<2.47,'unphysical step '+k)
 assert(peak.stretch<.001,'detached wrist '+k)
 if(role)tools++
 else{
  guests++
  if(pair)paired++
  assert(peak.stone>.004)
  assert((peak.list??peak.glass)>.001,'hand beneath menu or in drink')
 }
 if(role===linen){
  assert(peak.stone>.002&&peak.cloth>0&&peak.cloth<.003)
  assert(peak.tool>=0&&peak.tool<.002&&peak.bottle>.003)
 }else if(role===shaker){
  assert(peak.stone>.01&&peak.tool>.01)
  for(const hand of [peak.left,peak.right])assert(hand>=0&&hand<.002)
 }else if(role===50){
  assert(peak.rear>.01&&peak.screen>0)
  for(let i=0;i<taps.length;i++)assert(peak['key'+i]<.002,'missed till button '+i)
 }
}
for(const a of c.patrons)if(a.support?.station||a.support?.counterSeat!=null)inspect(a)
assert.deepEqual([tools,guests,paired],[3,7,4])
console.log({tools,guests,paired,frames,contacts})
