// Building 2 at Los Trancos and Coastal Oak. The first two lease lines
// below follow B2004 and B2001 in the center's December plan. Suites 82
// and 83 share a showroom. Distances on wall 2 run from the corner post.
import {village,arcadeGrade} from './villagePlan.js'
import {pi} from './palette.js'

const seam=120.432,turn=129.13,half=15.33/2
export const mamahuhu={
 name:'MAMAHUHU',building:2,wall:1,lo:111.9,hi:seam,depth:13.572,
 step:[8.043,0,-4.206],tile:true,offset:-3.542,opening:1.084,recess:.09,hinge:-1,
 pieces:[
  ['touchscreens',-4.123,-2.686,.288,3.351],
  ['shirts',-4.101,-5.314,.335,1.699],
  ['window',.461,-.817,6.329,1.56],
  ['divider',.021,-4.013,4.011,2.227],
  ['plant',-2.213,-4.26,.543,.593],
  ['wall bar',3.836,-3.371,.847,3.424],
  ['counter',-1.967,-7.085,4.54,1.962],
  ['kitchen',-2.107,-10.774,4.341,5.607],
  ['doors',.756,-7.58,1.419,.93],
  ['booth',2.83,-6.871,2.855,2.377]
 ]
}
// One door faces Coastal Oak, with a continuous wall of glass along the
// other street. Stop the window before the kitchen next door.
export const peets={
 name:'Peet’s',building:2,wall:2,lo:0,hi:half*2,depth:turn-seam,corner:-1,returnLength:turn-seam,
 tile:true,offset:2.489-half,opening:1.103,recess:.081,hinge:1,
 pieces:[
  ['corner',-7.215,-.618,.911,1.026],
  ['side tables',-6.863,-3.503,1.545,4.743],
  ['end cabinet',-7.134,-7.239,1.057,2.586],
  ['window tables',-1.774,-.81,4.126,1.58],
  ['bags',1.741,-.645,1.792,1.178],
  ['beans',5.254,-.471,2.86,.845],
  ['shelves',7.324,-2.775,.684,4.533],
  ['mugs',3.928,-2.683,2.043,.932],
  ['round display',1.412,-2.719,1.066,1.066],
  ['teas',5.915,-4.811,1.692,1.179],
  ['station',-4.693,-7.994,2.773,1.413],
  ['pickup',-3.702,-6.326,1.78,2.273],
  ['coffee',1.927,-7.019,9.649,3.357],
  ['service',7.15,-6.898,1.015,3.595]
 ]
}
export const forEyes={
 name:'FOR EYES',building:2,wall:2,lo:half*2,hi:30.66,depth:11.945,
 offset:2.522-half,opening:1.093,recess:.131,hinge:-1,
 pieces:[
  ['waiting',-3.129,-.61,2.169,.794],
  ['sun',-7.358,-3.721,.613,6.713],
  ['entree',-2.387,-3.376,1.932,1.49],
  ['office',-3.051,-9.787,9.291,4.316],
  ['optician',-3.976,-6.331,6.599,1.442],
  ['kiosk',.392,-4.52,1.997,3.787],
  ['bench',1.451,-.739,6.406,1.136],
  ['children',6.11,-.71,2.512,1.071],
  ['frames',7.43,-6.024,.481,9.689],
  ['consultation',4.35,-4.636,2.387,3.022],
  ['fitting',4.384,-8.114,2.223,1.516],
  ['wall',4.563,-11.653,6.192,.567]
 ]
}
export const picnic=[-1.679,.347,2.438]
export const cornerSuites=[mamahuhu,peets,forEyes]
export const pendant75=[[-2.139,-.834],[-.039,-.834],[2.036,-.834],
 [-1.249,-3.857],[.344,-3.857],[1.776,-3.857],[2.859,-6.746]]
export const pendant77=[-3.647,-1.713,.214,2.098,3.92]
export const panels83=[]
for(const z of [-1.625,-4.367,-6.931,-9.975])for(const x of [-5.265,-1.631,1.833,5.263]){
 if(z< -8&&x<1.622)continue
 panels83.push([x,z])
}

const site=village(null,arcadeGrade+.012)
const roomLights=(s,spots)=>{
 const front=s.wall===1?site.sub((s.lo+s.hi)*.5,83.83):site.sub(turn,83.83,-pi/2).sub((s.lo+s.hi)*.5,0)
 return {name:s.name,x:front.x,z:front.z,a:front.a,y:front.y,half:(s.hi-s.lo)*.5-.006,
  depth:s.step?.[0]??s.depth,ceiling:front.y+2.756,
  lights:spots.map(([x,z,h,r,k,c])=>[...front.p(x,h,z),r,k,c])}
}
export const coastalLights=[
 roomLights(mamahuhu,[
  ...pendant75.map(([x,z])=>[x,z,2.097,2.742,.571,0xffeac6]),
  [-3.211,-2.653,2.327,2.713,.553,0xffeee6],[-2.884,-5.264,2.369,3.308,.53,0xffe8d2],
  [-1.927,-7.093,2.219,3.153,.654,0xffefde],[2.591,-3.712,2.38,3.141,.39,0xffe9dc]
 ]),
 roomLights(peets,[
  ...pendant77.map(x=>[x,-5.901,2.193,2.967,.493,0xffdfb4]),
  ...[-4.967,-.677,3.712,6.336].flatMap(x=>[-1.13,-3.766].map(z=>[x,z,2.318,3.32,.467,0xffe6c9])),
  ...[-5.943,-1.745,2.189,5.679].map(x=>[x,-7.318,2.317,3.009,.539,0xffeee1])
 ]),
 roomLights(forEyes,panels83.map(([x,z])=>[x,z,2.536,3.671,.481,0xfff6e5]))
]
