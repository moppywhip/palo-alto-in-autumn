import {stylistA,stylistB,clientA,clientB,behindChair} from './barberRig.js'
import {pi} from './palette.js'
import {cardShop,shopWalls,east,north,south,corner,axis,sideAxis,hotelOutline} from './cardinalPlan.js'

// The drawing shows three shops beyond the east lobby entrance.
// Bistro Maxine joined the two northern bays behind their common pier.
const N=north+.694,M=109.212,S=south-sideAxis-2.208
const zBar=(S+M)*.5,zMax=(M+N)*.5
export const barber552=cardShop('Cardinal Barber Shop',east,zBar,-pi/2,S-M,9.294,-.079,.439,1.328,[66.25,108.875,98,52,92,25],0x3b3732,-1,2.418)
export const maxine548=cardShop('Bistro Maxine',east,zMax,-pi/2,M-N,9.314,-1.186,.642,1.247,[66.25,100,97,80,92,48],0x79462d,1,2.361)
export const ramonaWing=[maxine548,barber552]
barber552.ceiling=3.379
maxine548.ceiling=3.559
export const chairRow=[[2.032,-.174,clientA],[4.255,.12,0],[6.527,.036,clientB]]
export const woodLine=[1.5,2.812,4.443,6.125,7.868]
for(let d of woodLine)for(let s of [-1,1])barber552.lamp(1.271*s,d,3.007,3.037,.973,0xfff1df)
for(let [d]of chairRow)barber552.lamp(2.195,d,2.139,2.069,.498,0xffe8c6)
export const passX=-.217,arches=[.736,4.358],buffet=4.659
export const noonTables=[
 // Left and right banquette runs. The banquette seats face each other
 // across the width of the shop.
 [-1,1.45,31,23],[-1,2.603],[-1,3.765],[-1,4.987,33,30],[-1,6.146],[-1,7.292,29],
 [1,1.518],[1,2.815,21,24],[1,3.967],[1,5.439],[1,6.549,34,28],[1,7.701]
]
export const windowPair=[[1.074,1.149],[2.12,1.161]]
export const tableAxis=3.253
export const pinkLamp=[1.21,3.218,5.594,7.442]
for(let s of [-1,1])for(let d of pinkLamp){
 maxine548.lamp(3.843*s,d,2.31,2.571,.936,0xffbf72)
 maxine548.lamp(2.279*s,d,3.103,3.648,.779,0xffe0b4)
}
maxine548.lamp(.217,2.297,2.816,3.723,1.109,0xffe3b4)
maxine548.lamp(.081,4.891,2.459,2.961,.775,0xffdbac)
maxine548.lamp(-.052,7.161,2.262,2.932,.616,0xffedcc)

export function ramonaFoot(g){
 const {right,northReturn}=hotelOutline
 g.poly([axis,north,east,north,east,N,east-maxine548.depth,N,east-maxine548.depth,M,
    east-barber552.depth,M,east-barber552.depth,S,east,S,east,northReturn,right,northReturn,
    right,107.255,axis,107.255],.066)
 g.wall(east,M,east-maxine548.depth,M,.081)
 g.wall(east,N,east-maxine548.depth,N,.098)
 for(let t of ramonaWing)shopWalls(t,g)
 const p=barber552.frame(null),r=(x,d,w,h)=>g.rect(p,x,-d,w,h,.032)
 r(1.355,.302,2.139,.585);r(-1.676,.26,1.971,.511)
 r(-2.211,3.915,1.049,6.521)
 r(2.323,4.273,.861,7.345)
 for(let [d]of chairRow)r(.947,d,1.749,1.025)
 r(-.042,8.576,5.411,1.462)
 r(1.308,7.805,1.783,.441)
 let f=maxine548.frame(null),v=(x,d,w,h)=>g.rect(f,x,-d,w,h,.028)
 v(passX,.483,.238,.966)
 v(.061,(buffet+9.319)*.5,1.933,9.319-buffet+.156)
 v(.05,8.745,8.599,1.117)
 v(3.377,4.368,1.978,7.842)
 v(-3.372,4.365,1.992,7.824)
 v(1.537,.839,1.702,1.629)
 v(-.214,4.421,.521,.627)
 // Two small marble tables hug the broad plate glass, leaving the
 // through lane down the sidewalk and the path from both hotel doors.
 for(let x of [-3.138,2.476])v(x,-.664,1.924,.872)
 r(-1.867,-.534,.531,.577)
}
export function ramonaGuests(dine,stand,station){
 const f=maxine548.frame(null)
 for(let [s,d,k,j]of noonTables){
  if(k)dine(f.sub(s*(tableAxis+.659),-d,s*pi/2),k)
  if(j)dine(f.sub(s*(tableAxis-.624),-d,-s*pi/2),j)
 }
 for(let [i,[x,d]] of windowPair.entries())dine(f.sub(x,-d,0),i?25:37)
 for(let s of [-1,1])dine(f.sub(2.476+.58*s,.677,s*pi/2),s<0?31:28)
 stand(f.sub(.158,-5.726,1.662),50)
 const v=barber552.frame(null)
 for(let [d,a,k]of chairRow){
  if(!k)continue
  const q=v.sub(1.109,-d,pi+a).sub(-.052,0)
  station(q.sub(0,0,0,.146),k,false)
  station(q.sub(-behindChair,0),k===clientA?stylistA:stylistB,true)
 }
 dine(v.sub(-2.227,-4.147,-pi/2),25)
}
