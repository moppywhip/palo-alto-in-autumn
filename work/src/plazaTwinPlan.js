// The 25-foot bays at 222 and 230 sit under one parapet. Both panels face
// University. Local x is positive towards Emerson, and depth goes into -z.
import {Frame} from './mesh.js'
import {swingPair} from './doors.js'
import {pi,abs} from './palette.js'

export const z0=11.47,y0=.162,width=7.163
export const vic={
 name:'Verizon',number:222,x:54.13,door:0,opening:1.923,recess:.624,depth:16.718,
 grid:[50.25,9.625,63,154,31,3],
 items:[
  ['screen',-2.501,.706,1.296,.352],
  ['phones',0,3.117,1.066,1.916],
  ['tablets',0,6.495,1.066,1.916],
  ['consult',0,10.64,1.852,2.602],
  ['cash',.247,14.337,3.087,.839],
  ['cases',-2.956,14.681,.608,2.712],
  ['headphones',2.948,14.681,.626,2.712]
 ],
 guests:[
  [1.144,2.836,pi+.201,1,37,.972],
  [1.761,3.181,2.438,2,30],
  [-1.106,6.14,-.271,0,21,1.06],
  [1.261,9.185,-1.029,2,26],
  [.186,15.429,1.634,2,35]
 ]
}
export const fox={
 name:'Fjällräven',number:230,x:61.75,door:-.718,opening:1.851,recess:.934,depth:21.183,
 grid:[57.875,9.625,64,191,37,3],
 items:[
  ['packs',-2.642,.886,1.648,1.498],['window',1.944,.889,3.057,1.506],
  ['entry rack',.595,3.981,1.631,1.126],
  ['sweaters',1.95,6.723,1.521,1.426],
  ['trousers',-1.97,6.457,1.437,1.177],
  ['pair',.57,10.273,1.792,1.198],
  ['trail',.413,11.742,1.805,1.779],
  ['counter',-.095,16.539,2.544,.838],
  ['poster',-.095,18.278,2.236,.258],
  ['repair',2.645,17.971,1.594,2.433],
  ['cabin',.626,20.028,5.913,2.319],
  ['fitting',-2.641,20.029,1.798,2.319]
 ],
 guests:[
  [-2.139,3.619,-2.903,0,29],
  [1.588,9.067,.092,2,35],
  [2.166,9.266,2.993,0,33,.939],
  [-2.071,13.327,2.908,0,30],
  [-.287,17.489,1.396,2,24],
  [1.466,15.659,-2.413,1,36,1.012]
 ]
}
export const frame=(b,s)=>new Frame(b,s.x,z0,pi,y0)
export const inTwin=(s,x,z)=>abs(s.x-x)<width/2&&z>=z0+s.recess-.103&&z<z0+s.depth
export function twinGuests(at){
 for(let s of [vic,fox]){
  const f=frame(null,s)
  for(let [x,d,a,p,k,scale=1]of s.guests)at(f,x,-d,a,p,k,scale)
 }
}
export function twinWalls(g){
 for(let s of [vic,fox]){
  const f=frame(null,s),u=s.opening/2
  swingPair(f.sub(s.door,-s.recess),0,g,s.opening)
  for(let d of [-1,1]){
   // Join the entrance reveals to the display glazing.
   const a=s.door+d*u,b=d*width/2
   g.rect(f,(a+b)/2,-.053,abs(b-a)+.118,.221,.054)
   g.rect(f,a+d*.053,-s.recess/2,.149,s.recess+.121,.041)
   g.rect(f,d*3.7,-s.depth/2,.286,s.depth+.02,.045)
   const lo=s===vic?1.469:1.531,hi=s===vic?12.489:18.586
   g.rect(f,d*(s===vic?3.245:3.161),-(hi+lo)*.5,s===vic?.697:.814,hi-lo,.058)
  }
  const rem=30.42-s.depth
  g.rect(f,0,-s.depth-rem/2,7.641,rem,.062)
  for(let [,x,d,w,h]of s.items)g.rect(f,x,-d,w,h,.056)
 }
 const lane=new Frame(null,57.94,z0+30.419)
 for(let x of [-2.914,4.678]){
  g.rect(lane,x+.409,.187,.169,.167,.04)
  g.rect(lane,x-1.124,.129,.193,.232,.032)
  g.rect(lane,x+1.142,.117,.953,.257,.048)
 }
 // The panel behind the register and the rear counter enclose a staff service bay.
 g.rect(frame(null,fox),-.095,-17.928,2.537,1.969,.056)
 twinGuests((f,x,z)=>g.post(f,x,z,.21))
}
