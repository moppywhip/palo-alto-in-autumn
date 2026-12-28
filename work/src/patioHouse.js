import {M,pi,sin,rng,tint} from './palette.js'
import {patioFrame} from './patioPlan.js'
import {service412} from './patioService.js'
import {mainHall} from './patioHall.js'
import {patioFront} from './patioFront.js'

const plaster=0xe7dbc8,cedar=0x6e3821,lime=0xe4d6ba,oak=0xa46944
const wood=M.PLANK,steel=M.METAL,stucco=M.STUCCO,roof=M.GRAVEL
function deck(f,u,U,d,D){
 const x=(u+U)/2,z=-(d+D)/2,w=U-u,h=D-d
 if(w<.004||h<.004)return
 f.box(x,3.619,z,w,.322,h,0xe3d3c2,stucco)
 f.flat(x,3.782,z,w,h,0x90867c,roof)
 f.box(x,3.44,z,w,.048,h,0xe8dcce,stucco,32)
}
function lightwell(f,l){
 f.box(0,3.988,0,.933,.053,.908,0x888476,steel)
 f.box(0,3.913,0,.817,.115,.781,0x97b8c2,M.GLOW)
 for(let s of [-1,1]){
  f.box(.398*s,3.775,0,.083,.386,.828,lime,stucco)
  f.box(0,3.766,.384*s,.867,.418,.082,lime,stucco)
 }
 if(!l)return
 for(let h of [-1,1]){
  f.box(h*.427,3.421,0,.076,.114,.94,oak,wood)
  f.box(0,3.422,h*.416,.796,.094,.071,oak,wood)
 }
 for(let i=-1;i<=1;i++)f.box(.21*i,3.571,0,.023,.033,.841,0x60574b,steel)
 f.box(0,3.574,0,.883,.029,.023,0x625549,steel)
}
function roof412(f,l){
 // Two lights over the tables, one more over the long bar. Their wells
 // pass through the roof. There is no extra slab across the opening.
 let z=.118
 for(let [d,lights]of [[6.473,[-2.443,2.859]],[11.494,[-2.443]]]){
  deck(f,-5.762,5.662,z,d-.427)
  let x=-5.762
  for(let u of lights){
   deck(f,x,u-.436,d-.427,d+.427)
   lightwell(f.sub(u,-d),l)
   x=u+.436
  }
  deck(f,x,5.662,d-.427,d+.427)
  z=d+.427
 }
 deck(f,-5.762,5.662,z,22.431)
 f.box(.022,3.499,-.551,10.847,.191,.95,0x795839,wood)
 for(let s of [-1,1]){
  const x=s<0?-5.625:5.574
  f.box(x,3.816,-11.28,.169,.297,22.399,0x9b7650,stucco)
  f.box(x,3.97,-11.291,.214,.05,22.417,0xa49882,steel)
 }
 if(!l)return
 for(let [u,d,w,h,t]of [[1.794,15.767,2.011,1.173,.742],[-1.968,15.112,1.821,1.352,.674]]){
  const q=f.sub(u,-d,0,3.781)
  q.box(0,.069,0,w+.081,.145,h+.08,0x6a6662,steel)
  q.box(0,t/2+.078,.006,w,t,h,0xacaca2,steel)
  q.box(.002,t+.101,.012,w+.073,.077,h+.046,0x939285,steel)
  q.pole(-w*.134,0,t+.137,.092,.461,0x363637,steel,.442,11)
  if(l===2){
   for(let x of [-.3,-.2,-.1,0,.1,.2,.3])q.box(x*w,t*.54,h*.5+.011,.042,t*.722,.055,0x656862,steel)
   for(let s=-4;s<=4;s++){
    const a=s*.09,b=Math.sqrt(.41**2-a*a)
    q.box(-w*.134+a,t+.233,0,.015,.017,2*b,0x878886,steel)
   }
  }
 }
 for(let [u,d]of [[.76,20.075],[-1.74,20.398],[2.819,20.509]]){
  f.pole(u,-d,3.781,.723,.106,0x9d9389,steel,.125)
  f.pole(u,-d,4.411,.114,.298,0x574e48,steel,.196)
 }
}
function floor412(f,l){
 const r=rng(41272),W=10.889,D=17.741
 f.box(0,-.048,-8.928,11.036,.088,17.856,0x412724,wood)
 const n=l===2?79:23
 if(l)for(let i=0;i<n;i++){
  const u=W*((i+.5)/n-.5),h=r.b(-.0011,.0001)
  let d=0,end=r.b(.357,2.894)
  while(d<D){
   f.flat(u,h,-(d+end)/2,W/n-.0022,end-d-.005,tint(0x8e5332,r.b(.823,1.162)),wood)
   d=end;end=Math.min(D,d+r.b(1.792,3.267))
  }
 }
 f.box(-3.422,-.045,-20.247,4.099,.089,5.036,0x896f57,M.STONE)
}
function walls(f,l){
 for(let x of [-5.429,5.52]){
  f.box(x,1.692,-11.263,.243,3.553,22.393,plaster,stucco)
  const p=x>0?f.sub(x-.122,-8.897,pi/2):f.sub(x+.122,-8.897,-pi/2)
  p.box(0,.563,.011,17.551,1.11,.078,cedar,wood)
  p.box(0,1.134,.027,17.548,.078,.122,oak,wood)
  p.box(0,.109,.035,17.633,.211,.112,0x623820,wood)
  if(l){
   for(let i=-11;i<=11;i++){
    const u=i*.748
    p.box(u,.63,.048,.067,.998,.036,0x9e633c,wood)
    if(l===2)p.front(u+.349,.638,.053,.624,.828,0x7e4529,wood)
   }
  }
 }
 // The public path bends beside the service wing. Keep the open end
 // clear under the drop to the lower roof of the rear porch.
 f.box(2.043,1.757,-17.768,6.892,3.616,.218,plaster,stucco)
 f.box(-1.379,1.733,-22.438,.144,3.519,9.582,plaster,stucco)
 f.box(-3.425,3.083,-17.751,4.032,.787,.232,cedar,wood)
 f.box(-3.481,3.283,-22.316,4.184,1.044,.225,0xab7b55,stucco)
 f.box(-5.165,1.348,-22.323,.413,2.761,.187,plaster,stucco)
 f.box(-1.799,1.377,-22.318,.718,2.814,.177,plaster,stucco)
 f.box(-3.589,2.7,-22.319,2.907,.148,.254,cedar,wood)
 f.box(-5.138,1.285,-19.908,.231,2.571,3.167,cedar,wood)
 f.box(-1.548,1.289,-19.934,.189,2.571,3.48,oak,wood)
 if(!l)return
 for(let x of [-4.964,-2.159])f.box(x,1.404,-22.326,.134,2.825,.263,cedar,wood)
}
export function patioHouse(b,r,l){
 const f=patioFrame(b)
 patioFront(f,l)
 roof412(f,l)
 floor412(f,l)
 walls(f,l)
 mainHall(f,l)
 service412(b,l,false)
}
