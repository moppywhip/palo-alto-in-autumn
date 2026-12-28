// Coordinates in the same frame as the displays. Each row gives x,z,
// facing, pose, outfit, height scale, optional color and a flag for
// places already blocked off for a desk or machine, and height of the pad.
import {suiteByName,suiteFront} from './villageSuitePlan.js'
import {browsing,looking,talk,seated,phone,salute,lunge} from './pose.js'
const actions=[browsing,looking,talk,seated,phone,salute,lunge]
export const townspeople={
 CHASE:[
  [-3.05,-3.769,.367,2,51,.971,0x214c86,true],
  [-3.389,-6.142,.251,3,34,.942,0xb5957a,true],
  [-3.455,-9.035,-.217,3,31,.988,0x544542,true],
  [-3.176,-11.817,1.278,2,63,.976,0x143c75,true],
  [-1.284,-11.868,1.651,1,56,1.011,0x424859,true],
  [-2.485,-9.797,-1.879,2,24,.947],
  [3.151,-6.509,-1.724,3,50,.985,0x3b4652,true]
 ],
 COREPOWER:[
  [1.262,-3.584,1.229,2,89,.959,0x2a2c34,true],
  [1.899,-1.974,-1.904,2,93,.986,0x425954],
  [-1.142,-7.249,3.049,0,31,.98],
  [-4.123,-15.079,-1.57,5,88,.952,0x555a74,false,.014],
  [-1.485,-15.115,-1.57,5,92,1.015,0x383f46,false,.014],
  [1.15,-17.743,-1.57,5,91,.916,0x6a3a3d,false,.014],
  [-2.805,-17.709,-1.57,5,93,.973,0xc1a784,false,.014],
  [-4.113,-20.219,-1.57,5,89,.936,0x28343a,false,.014],
  [-.179,-22.818,-1.57,5,90,1.035,0x7b766e,false,.014],
  [-2.088,-25.053,1.57,5,91,.987,0x161f26,false,.014]
 ],
 LAGREE:[
  [1.405,-2.967,1.307,2,22,1.019,0x2f3936,true],
  [-1.412,-5.679,0,6,91,.982,0x3a354a,true,.375],
  [-1.412,-8.113,0,6,88,.935,0x352833,true,.375],
  [1.412,-6.896,3.14159,6,90,1.041,0x1e2632,true,.375],
  [1.412,-9.33,3.14159,6,89,1.027,0x8c676f,true,.375],
  [-1.412,-10.547,0,6,92,1.009,0x293133,true,.375],
  [1.412,-11.764,3.14159,6,93,.976,0x272424,true,.375]
 ],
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
  for(const [x,z,theta,act,key,scale,color,staff,lift=0]of list){
   const p=f.sub(x,z,theta)
   const v={...c.design(actions[act],key),x:p.x,z:p.z,y:f.y+lift,a:p.a,s:scale}
   if(color)v.c=color
   if(!staff)c.nav.disc(v.x,v.z,.212)
   c.patrons.push(v)
  }
 }
}
