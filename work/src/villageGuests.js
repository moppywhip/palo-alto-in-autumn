// Coordinates in the same frame as the displays. Each row gives x,z,
// facing, pose, outfit, height scale, optional color and a flag for
// the space already blocked off for staff behind the service counter.
import {suiteByName,suiteFront} from './villageSuitePlan.js'
import {browsing,looking,talk,seated,phone} from './pose.js'
const actions=[browsing,looking,talk,seated,phone]
export const townspeople={
 'BOOKS INC.':[
  [-3.702,-3.053,-1.595,2,22,1.022,0x496169],
  [-3.851,-5.118,1.588,2,33,0.998],
  [-1.073,-4.937,1.42,0,34,0.987],
  [2.722,-9.487,1.601,1,28,0.969],
  [-5.313,-12.514,-3.071,0,27,1.017],
  [1.318,-11.232,0.023,1,23,1.038],
  [1.24,-18.262,0.024,0,32,1.011],
  [1.576,-19.886,-0.22,0,21,0.926]],
 'POKÉ HOUSE':[
  [1.32,-5.634,1.595,2,32,0.991,0x373d3e,1],
  [-1,-5.724,1.457,0,29,0.993,0x2d3535,1]],
 'Antoine’s':[
  [-1.136,-4.471,1.528,2,31,0.966,0x923617,1]],
 'The UPS Store':[
  [0.65,-6.422,1.624,2,23,0.988,0x624131,1]],
 'GreenRow':[
  [0.133,-11.938,-1.88,2,28,0.945],
  [-2.351,-5.972,-2.596,1,34,1.01],
  [1.466,-10.82,0.073,0,25,0.942],
  [2.64,-5.209,-1.562,0,21,1.01]],
 'CARDVAULT':[
  [2.575,-3.949,1.443,2,28,1.011,0x1c2030],
  [-1.21,-5.76,-3.132,0,33,1.024],
  [-2.146,-11.389,-0.132,1,23,0.968]],
 'BRIGGS & RILEY':[
  [-0.58,-14.206,3.023,2,30,0.993]],
 'Rowan':[
  [0.679,-5.413,1.501,2,29,1.023,0xd56791]],
 'FRAMEBRIDGE':[
  [-0.399,-10.765,-1.531,0,21,0.986]]
}
export function villageReaders(c){
 for(const [name,list]of Object.entries(townspeople)){
  const f=suiteFront(null,suiteByName.get(name))
  for(const [x,z,theta,act,key,scale,color,staff]of list){
   const p=f.sub(x,z,theta)
   const v={...c.design(actions[act],key),x:p.x,z:p.z,y:f.y,a:p.a,s:scale}
   if(color)v.c=color
   if(!staff)c.nav.disc(v.x,v.z,.212)
   c.patrons.push(v)
  }
 }
}
