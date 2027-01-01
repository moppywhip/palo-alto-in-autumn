// Beneath the wires are the two breaks in the west Williams curb.
// All coordinates here refer to the tangent, before its turn at Cal Ave.
import {M,pi} from './palette.js'
import {bollard} from './calAshPlan.js'
import {vehicles} from './calYaleEastBlockDetail.js'
const conductor=0x383533,clip=0x696459,wood=0x845d3e
export const atCurb=vehicles([-416.512,-74.647,pi/2+.01072,8,12],[-416.358,-92.504,pi/2+.010716,11,9])
const first=[-418.56,-44.638,11.361],second=[-418.347,-82.77,11.778]
function pole(f,l,g,[x,z,h],second){
 if(g){bollard(g,f,x,z,.177);return}
 const q=f.sub(x,z)
 q.pole(0,0,.098,h,.183,wood,M.BARK,.134,l===2?11:7,'end')
 q.box(0,h-.436,.168,2.469,.149,.183,0x95694e,M.PLANK)
 q.box(-.152,6.842,0,.112,.493,.312,clip,M.METAL)
 if(!l)return
 for(let k of [-1,1]){
  q.beam([0,h-1.213,.213],[.717*k,h-.414,.215],.054,.043,clip,M.METAL)
  q.pipe([.073*k,6.476,.157],[.073*k,7.11,.157],.036,conductor,M.METAL,.033,6)
 }
 for(let dx of [-1.017,-.303,.952]){
  q.pole(dx,.179,h-.363,.256,.037,clip,M.METAL,.036,5)
  q.pole(dx,.179,h-.156,.094,.083,0x736357,M.METAL,.069,6)
 }
 if(second){
  q.box(.123,1.674,0,.079,.616,.304,0xc74958,M.PLA)
  q.sub(.162,0,-pi/2).front(0,1.749,.004,.223,.103,0xffeab6,M.PLA)
 }else{
  q.box(.154,1.874,0,.039,.218,.191,0xe4daca,M.METAL)
  q.box(.161,1.598,0,.031,.126,.154,0x736042,M.METAL)
 }
}
function cable(f,l,a,b,r,sag){
 const n=l===2?11:l?7:4
 let prev=a
 for(let i=1;i<=n;i++){
  const t=i/n,p=a.map((c,j)=>c+(b[j]-c)*t-(j===1?sag*4*t*(1-t):0))
  f.pipe(prev,p,r,conductor,M.METAL,r,4,false)
  prev=p
 }
}
export function westLine(f,l,g){
 pole(f,l,g,first,false)
 pole(f,l,g,second,true)
 if(g){atCurb.block(g);return}
 const anchor=([x,z,h],dx,y,dz=.168)=>[x+dx,y===0?h-.109:y,z+dz]
 for(let x of [-1.017,-.303,.952])cable(f,l,anchor(first,x,0),anchor(second,x,0),.013,.547)
 cable(f,l,anchor(first,0,6.776),anchor(second,0,6.815),.029,.352)
 if(!l)return
 cable(f,l,anchor(first,.059,6.511),anchor(second,.042,6.46),.017,.337)
 cable(f,l,anchor(second,0,6.837),[-427.361,5.137,-77.544],.013,.316)
 cable(f,l,anchor(second,0,6.712),[-426.537,5.331,-102.583],.014,.419)
 cable(f,l,anchor(first,0,6.63),[-427.734,5.19,-53.027],.012,.331)
}
