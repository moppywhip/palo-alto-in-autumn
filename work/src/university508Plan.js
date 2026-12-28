// The cafe spans the five stone bays on University. Positive u is west,
// towards Cowper. Depth is measured south from the face of the glass.
import {Frame} from './mesh.js'
import {swingPair} from './doors.js'
import {pi,TAU} from './palette.js'
const x=545.4785,z=12.827,y=.162
export const juiceHalf=16.698,juiceDeep=9.083
export const juice={
 name:'JOE & THE JUICE',x,z,y,a:pi,half:16.832,depth:9.184,ceiling:3.811,
 contains:(X,Z)=>Math.abs(X-x)<juiceHalf+.015&&Z>z&&Z<z+juiceDeep+.02,
 grid:[x-17.375,9.623,279,104,139,3],lights:[]
}
export const at508=b=>new Frame(b,x,z,pi,y)
export const width508=2.361,height508=2.472
export const juiceDoor=b=>at508(b).sub(0,.012)
export const insideBar=[-7.238,4.688,6.618,5.806]
export const overBar=[-6.041,-3.737,-1.433,.871,3.175,5.479]
export const bulbs=[-14.29,-10.561,-7.077,-4.026,3.067,7.159,10.317,14.177]
export const plants=[
 [-16.193,.637,2.142],[-12.043,.617,1.918],[-7.562,.57,1.984],
 [-2.983,.583,2.113],[2.805,.58,1.911],[6.672,.55,1.982],[13.494,.558,1.778],
 [16.092,8.421,2.232],[7.109,8.295,1.864],[-15.89,8.332,2.033]
]
// Round two-tops, the pair of copper pendants and the high window table.
// Entries on the last line are underneath the open steel shelving.
const small=[
 [-14.329,1.447,-.172,[0,0]],[-9.946,1.219,.061,[29,21]],[-5.241,1.278,-.15,[0,34]],
 [4.724,1.789,-.121,[0,0]],[15.21,1.904,.237,[0,0]],
 [-14.283,4.512,1.791,[24,0]],[-14.398,7.535,.032,[28,35]],
 [14.427,7.26,.223,[0,30]],[9.004,7.258,-.328,[0,0]]
]
export const high=[
 [-10.141,4.697,.161,.889,[0,0,26,0,0,0]],
 [9.105,4.097,-.174,.891,[22,23,0,0,0,0,0]],
 [13.463,4.083,pi/2,1.024,[0,0,0,0,31,0]]
]
export const shelfTable=[-10.914,7.802,0]
export const windowTable=[9.878,.785,.006]
const seated=.247
export function juiceTables(b,table,seat){
 const f=at508(b)
 for(let [i,[u,d,a,people]]of small.entries()){
  const p=f.sub(u,-d,a)
  table?.(p,0,.379,i,people)
  for(let [j,s]of [-1,1].entries()){
   const turn=s*pi/2+(!people[j]?(i%2?.155:-.098):0)
   seat?.(p.sub(s*(people[j]?.612:.646),j?.027:-.019,turn),people[j],0,i*2+j)
  }
 }
 for(let [i,[u,d,a,w,people]]of high.entries()){
  const p=f.sub(u,-d,a)
  if(i<2){
   table?.(p,1,w,i,people)
   for(let [k,id]of people.entries()){
    const angle=TAU*k/people.length
    seat?.(p.sub((w+.214+(k%3)*.036)*Math.cos(angle),(w+.231)*Math.sin(angle),angle+pi/2),id,1,k)
   }
  }else{
   table?.(p,2,w,i,people)
   for(let [k,id]of people.entries()){
    const side=k<3?1:-1
    seat?.(p.sub((k%3-1)*.692,side*.685,side===1?pi:0),id,1,k)
   }
  }
 }
 for(let [i,[u,d,a]]of [shelfTable,windowTable].entries()){
  const p=f.sub(u,-d,a),people=i?[33,0,0]:[0,0,25]
  table?.(p,3+i,1.258,i,people)
  for(let [k,id]of people.entries()){
   const side=i?-1:1
   seat?.(p.sub((k-1)*.822,side*.588,i?0:pi),id,1,k)
  }
 }
}
const counterPeople=[
 [-5.84,-6.337,1.456,2,44,.967],
 [-2.282,-6.369,1.131,4,45,.972],
 [1.474,-6.328,-1.827,4,47,.983],
 [5.543,-6.462,1.729,2,45,.962],
 [-5.673,-4.152,-1.656,4,33,.974],
 [-6.46,-3.93,-.941,2,31,.998],
 [4.015,-3.937,-1.695,3,20,.966]
]
export function guests508(at){
 juiceTables(null,null,(q,k,type)=>{
  if(k)at(type?q.sub(0,0,0,seated):q,0,0,pi/2,type?5:0,k,1)
 })
 for(let r of counterPeople)at(at508(),...r)
}
export function cafeWalls(g){
 const f=at508()
 const rect=(x,d,w,h,r=.02)=>g.rect(f,x,-d,w,h,r)
 const [a,b,c]=insideBar
 rect((a+c)/2,(b+juiceDeep)/2,c-a+.057,juiceDeep-b+.091)
 for(let s of [-1,1]){
  rect(s*juiceHalf,juiceDeep/2,.136,juiceDeep)
  rect(s*(juiceHalf+width508/2)/2,0,juiceHalf-width508/2,.135)
 }
 swingPair(juiceDoor(),0,g,width508,height508,0)
 rect(-2.799,-.727,.642,.638)
 rect(0,juiceDeep+.05,juiceHalf*2,.232)
 for(let [u,d]of plants)rect(u,d,.542,.575,.052)
 juiceTables(null,(p,type,w)=>{
  if(type===0||type===1)g.disc(p.x,p.z,w+(type?.269:.025))
  else g.rect(p,0,0,w*2+.034,type===2?.922:.695)
 },(q,k,type)=>{
  g.rect(q,0,0,type?.452:.605,type?.456:.632)
  if(k)g.rect(q,0,.233,.443,.195)
 })
 for(let [u,v]of counterPeople)rect(u,-v,.412,.432,.026)
}
function setLight(u,h,d,r,p,c){
 juice.lights.push([x-u,h+y,z+d,r,p,c])
}
for(let u of overBar)setLight(u,2.144,4.825,2.86,.659,0xffbf81)
setLight(0,2.915,1.541,3.091,.287,0xffd09f)
for(let u of bulbs)setLight(u,2.119,.938,2.497,.385,0xffad5e)
for(let [u,d]of high)setLight(u,2.104,d,2.801,.591,0xffb367)
for(let u of [-5.68,-2.21,1.263,4.71])setLight(u,2.493,6.38,2.765,.478,0xffecd0)
for(let s of [-1,1])for(let d of [4.175,7.064])setLight(s*14.587,2.858,d,3.361,.414,0xffd299)
for(let s of [-1,1])setLight(s*10.271,2.728,7.511,3.096,.482,0xffdcaf)
