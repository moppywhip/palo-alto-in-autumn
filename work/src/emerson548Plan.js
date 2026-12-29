// Two independent Emerson storefronts on the Creamery parcel. The grid is
// 12.5 cm. Local +x runs toward University, -z toward the rear of each shop.
import {Frame} from './mesh.js'
import {pi,abs} from './palette.js'
import {swingPair} from './doors.js'
const origin=-9.164
function bay(name,z,half,depth,door,recess,opening,grid,ceiling,trim){
 const a=-pi/2,y=.162
 const frame=b=>new Frame(b,origin,z,a,y)
 const contains=(X,Z)=>X<=origin-.016&&X>origin-depth&&abs(Z-z)<half
 const lights=[]
 const lamp=(x,h,d,r,k,c)=>lights.push([...frame(null).p(x,h,-d),r,k,c])
 const entrance=(f,l,g)=>swingPair(f.sub(door,-recess),l,g,opening,2.192,trim,0xc9a456)
 return {name,x:origin,z,y,a,half,depth,door,recess,opening,grid,ceiling,trim,frame,contains,lights,lamp,entrance}
}
export const sports=bay('Scotty’s Bar & Grill',106.401,3.3345,15.658,2.425,.832,1.525,[-25,102.875,136,56,132,9],4.397,0x214135)
export const una=bay('UNA Gift Shop',112.471,2.269,10.58,0,.178,1.238,[-20,110,95,40,92,20],3.906,0x2b518d)
export const shops548=[sports,una]
export const counterStart=3.56,counterEnd=13.74
export const sideTables=[3.76,5.65,7.46,9.72,11.56,13.52]
export const seats548=[4.57,5.53,6.51,7.54,8.47,9.43,10.41,11.47,12.55]
export const mirrorCenters=[4.78,7.35,9.92,12.49]
export const sconces=[2.559,6.116,10.065,14.017]
export const fluorescent=[1.97,4.03,6.14,8.327,9.902]
export function counters548(f,table,stool){
 sideTables.forEach((d,i)=>table(f.sub(2.27,-d),i,[0,26,0,0,29,0][i],[0,32,0,0,25,0][i]))
 seats548.forEach((d,i)=>stool(f.sub(-.414,-d,pi/2),i,[0,28,29,0,0,24,0,0,0][i]))
}
export function customers548(at){
 const f=sports.frame(null)
 counters548(f,(q,i,L,R)=>{
  if(L)at(q,-.607,0,.026,0,L)
  if(R)at(q,.605,0,pi+.054,0,R)
 },(q,i,k)=>{if(k)at(q,0,0,pi/2,5,k)})
 at(f,-2.014,-5.99,-.231,1,49)
 const a=una.frame(null)
 at(a,.952,-9.393,pi*.535,1,48)
 at(a,-1.151,-5.567,pi+.028,3,31)
}
export function walls548(g,block){
 // Keep the blind bay and the party walls. The service spaces behind
 // the two sales floors are closed to both the player and the route grid.
 g.rect(block,9.157,16.388,18.28,4.326)
 g.rect(block,9.157,23.331,18.28,.49)
 g.rect(block,9.157,30.304,18.28,.249)
 for(const a of shops548){
  const q=a.frame(null)
  const rect=(x,d,w,h,p=.028)=>g.rect(q,x,-d,w,h,p)
  rect(0,(a.depth+18.28)*.5,2*a.half+.083,18.32-a.depth)
  for(let s of [-1,1]){
   const x=a.door+s*.5*a.opening
   rect(.5*(x+s*a.half),a.recess*.5,a.half-s*x,a.recess+.075)
  }
  a.entrance(q,0,g)
  if(a===sports){
   rect(-2.062,8.655,2.487,10.47)
   rect(-1.928,1.083,2.567,1.976)
   rect(-2.254,14.86,2.132,1.73)
   rect(2.56,14.988,1.622,1.473)
   counters548(q,t=>g.rect(t,0,0,1.792,1.145,.033),s=>g.rect(s,0,0,.529,.529,.034))
   rect(3.128,8.189,.462,12.372)
   rect(.342,15.589,1.636,.247)
   rect(-2.983,2.68,.687,1.423)
  }else{
   for(const s of [-1,1]){
    rect(1.431*s,.701,1.653,1.198)
    rect(1.473*s,-.238,1.431,.361)
    rect(s*2.037,4.996,.534,7.792)
   }
   rect(-1.715,2.273,.901,1.816)
   rect(1.542,4.098,.473,1.612)
   rect(-1.271,7.554,1.274,1.679)
   rect(1.284,7.261,1.259,1.114)
   rect(1.137,8.696,2.291,.777)
   rect(-1.255,9.641,2.112,1.973)
   rect(1.169,9.759,2.292,1.72)
   // The short raised return is on the staff side of the register.
   rect(-.046,9.979,.466,1.54)
  }
 }
}
for(let d of mirrorCenters){
 sports.lamp(-2.214,2.667,d,2.855,.697,0xffb964)
 sports.lamp(-2.862,1.846,d,1.477,.322,0xff934a)
}
for(let d of sconces){
 sports.lamp(2.991,2.048,d,2.533,.821,0xffc279)
 sports.lamp(.612,3.547,d,4.382,.557,0xffecbf)
}
for(let d of sideTables)sports.lamp(2.291,.885,d,.468,.211,0xff8536)
sports.lamp(-1.981,2.418,1.09,2.119,.664,0xffdfa9)
sports.lamp(.391,2.336,15.107,2.927,.55,0xf4e8bd)
for(let d of fluorescent)for(let x of [-1.129,1.129])una.lamp(x,2.924,d,3.743,.91,0xfff8e4)
for(let s of [-1,1])una.lamp(s*1.45,2.013,.595,1.698,.348,0xffe4ac)
