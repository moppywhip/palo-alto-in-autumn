// Low inscribed monument on the inside of the turn, open parking gate,
// and the separate pedestrian passage to the notice boards. The gates
// are folded into the planter instead of blocking the drive.
import {M,pi,cos,sin,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {span} from './willowApproachCraft.js'

const stone=0xbbb8ac,iron=0x344138,coping=0xc8beb2
const island=[-221.489,228.982,pi-.033]
const hinges=[[-227.936,221.327,-.202],[-224.642,229.1,pi*.748]]
function monument(q,l){
 q.box(0,.192,0,4.421,.264,.744,0x9c978a,M.CONCRETE,31)
 q.box(0,.716,0,4.179,.889,.641,stone,M.AGGREGATE)
 q.box(0,1.188,0,4.222,.077,.649,coping,M.CONCRETE)
 q.box(0,.794,.321,3.797,.613,.027,0x777e74,M.METAL,31)
 if(!l)return
 q.front(0,.787,.339,3.697,.509,0x92958a,M.AGGREGATE)
 for(const [name,y,w,h]of [['STANFORD / PALO ALTO',.891,3.128,.152],['COMMUNITY PLAYING FIELDS',.662,3.391,.124]]){
  sign(q,.009,y-.006,.345,w,h,name,0xbdb9a7,'Serif',550,3,false,true)
  sign(q,0,y,.348,w,h,name,0x41423c,'Serif',550,3,false,true)
 }
 if(l===2)for(const d of [-1,1])for(const k of [-1,1])q.pipe([1.821*d,.78+k*.216,.337],[1.821*d,.78+k*.216,.352],.022,iron,M.METAL,.021,7)
}
function arm(q,l,g){
 if(g){g.rect(q,1.44,0,3.071,.115,.064);return}
 q.pole(0,0,.124,1.342,.092,iron,M.METAL,.093,9)
 q.pole(0,0,.086,.192,.166,coping,M.CONCRETE,.158,10)
 q.pipe([0,1.296,0],[2.921,1.296,0],.044,iron,M.METAL)
 q.pipe([0,.387,0],[2.86,1.274,0],.033,iron,M.METAL)
 if(!l)return
 for(let x of [.574,1.706,2.785])q.pipe([x,1.296,0],[x+.112,1.296,0],.046,0xe7dabf,M.MATTE)
 q.box(2.638,1.296,0,.367,.121,.123,0x993f35,M.METAL)
 for(const y of [.422,1.278])q.pole(0,0,y,.102,.113,0x737364,M.METAL,.113,9)
}
function entrance(b,_,l){
 const f=ash(b)
 monument(f.sub(...island),l)
 for(const p of hinges)arm(f.sub(...p),l,null)
 const q=f.sub(-217.619,218.398,-1.75)
 q.pole(0,0,.109,2.562,.032,0x7a8077,M.METAL,.032,6)
 q.box(0,2.276,.045,.437,.651,.03,0xcfcfbe,M.METAL,31)
 q.front(0,2.279,.064,.389,.597,0x315b80,M.MATTE)
 q.box(0,1.636,.048,.44,.579,.032,0xe2d6be,M.METAL,31)
 if(!l)return
 for(const [label,y] of [['PERMIT',2.419],['PARKING',2.289],['ONLY',2.153]])sign(q,0,y,.069,.35,.084,label)
 for(const [label,y] of [['NO',1.752],['OVERNIGHT',1.632],['PARKING',1.517]])sign(q,0,y,.069,.406,.072,label,0x833933,'Helvetica',700)
}
// Low dark bollards leave multiple openings facing the two footpaths.
const pins=[[-242.442,282.069],[-242.442,284.153],[-242.442,286.245],[-242.442,288.34],
 [-242.442,290.436],[-242.442,292.517],[-242.442,294.603],[-242.442,296.673],[-242.442,298.823]]
function passage(b,_,l){
 const f=ash(b)
 for(const [x,z] of pins){
  f.pole(x,z,.131,.967,.073,iron,M.METAL,.068,l?10:6)
  f.pole(x,z,1.049,.02,.07,0xb9ae85,M.METAL,.07,9)
  f.ball(x,1.095,z,.069,iron,M.METAL,.039,.069,7)
 }
 // Galvanized loops in the two small cycle bays off the central walk.
 for(const [x,z,s]of racks){
  const q=f.sub(x,z,s)
  for(let i=0;i<5;i++){
   const a=q.sub(i*.958,0)
   for(const d of [-1,1])a.pole(0,d*.447,.134,.677,.033,0x676d66,M.METAL,.033,6,false)
   const n=l?8:4
   const top=j=>[0,.811+.383*sin(pi*j/n),.447*cos(pi*j/n)]
   for(let j=0;j<n;j++)a.pipe(top(j),top(j+1),.033,0x6b756f,M.METAL,.033,6,false)
  }
 }
}
const racks=[[-265.147,297.747,pi],[-244.495,282.078,pi/2]]
const beds=[
 [-223.037,230.131,-218.834,230.38],[-219.824,232.213,-219.792,246.93],
 [-219.793,248.44,-219.843,263.974],[-219.884,265.151,-219.892,280.34],
 [-219.94,281.27,-219.882,293.972],[-220.212,300.763,-220.177,321.276],
 [-220.108,323.261,-220.203,343.762],[-220.122,345.473,-220.244,363.66]
]
function grasses(b,coords,l){
 const f=ash(b),q=span(f,...coords)
 const r=rng(Math.abs(coords[1]*12443)|0)
 q.flat(0,.128,0,q.len,2.68,0x755637,M.SOIL)
 if(!l)return
 const n=Math.ceil(q.len/.429)
 for(let i=0;i<n;i++){
  const x=q.len*((i+.5)/n-.5),z=r.b(-.784,.784)
  if(i%3===1)bush(q,x,.119,z,.517,r.b(.47,.83),0x586237,r,1)
  for(let s of [-1,1])tuft(q,x,.131,r.b(.08,1.149)*s,r.b(.377,.652),r.b(.349,.738),r.pick([0xb99252,0xb4ab70,0x789358,0x95854d]),r)
 }
}
export function gateWalls(g,f){
 g.rect(f.sub(...island),0,0,4.348,.721,.057)
 for(const p of hinges)arm(f.sub(...p),0,g)
 bollard(g,f,-217.619,218.398,.045)
 for(const [u,v] of pins)bollard(g,f,u,v,.071)
 for(const [x,z,s]of racks)g.rect(f.sub(x,z,s),1.915,0,3.942,.893,.036)
}
export function addEntry(insert){
 const f=ash(null),p=f.sub(-222.51,224.118),q=f.sub(-255,291)
 insert(p.x,p.z,entrance,null,10.06)
 insert(q.x,q.z,passage,null,16.77)
 for(const row of beds){
  const t=span(f,...row)
  insert(t.x,t.z,grasses,row,t.len/2+1.415)
 }
}
