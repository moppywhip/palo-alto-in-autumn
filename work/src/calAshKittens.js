// Per animal and per mesh level, keep every articulated range contiguous.
// The ranges are [first,last), pivot and axis are in world coordinates.
// IDs stay fixed at all distances. Fractions increase from tail root to tip.
import {orient} from './calAshFur.js'
import {face} from './calAshWhiskers.js'
import {body,tail,forms} from './calAshPaws.js'

import {register} from './kittenPose.js'

export function kitten(q,l,{id,coat,pose='sit',scale=1,yaw=0,pitch=.114,roll=0},attach=register){
 if(!l)return
 const b=q.b,start=b.vi,parts=[],head=forms[pose][2]
 const mark=(part,first,pivot,fraction=1,last=b.vi)=>parts.push({id,part,first,last,pivot,fraction})
 body(b,l,coat,pose)
 mark(0,start,[0,0,0])
 tail(b,l,coat,pose,pose!=='sleep'&&id%2===1,mark)
 const skull=b.vi
 face(b,l,coat,pose==='sleep',mark)
 const tilt=orient(b,skull,b.vi,head,yaw,pitch,roll)
 const scene=orient(b,start,b.vi,[q.x,q.y,q.z],q.a,0,0,scale)
 const forward=scene.vector(...tilt.vector(0,0,1)),center=scene.point(head)
 for(let data of parts){
  const {part}=data
  const p=data.first>=skull?tilt.point(data.pivot):data.pivot
  data.pivot=scene.point(p)
  data.axis=part>=5?scene.vector(...tilt.vector(0,0,1)):[0,1,0]
  attach(b,{...data,head:center,forward,asleep:pose==='sleep'})
 }
}
