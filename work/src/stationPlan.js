// Four passages from the two sidewalks of the University Avenue subway.
// Coordinates are in the same frame as the track profiles. Surveyed 2025
// roof outlines and 2020 lidar returns locate the two changes of pitch.
import {abs,clamp,hypot,ceil,max,min,mix,smooth,M} from './palette.js'
import {buildPatch,position,wall,ribbon,pathLevel} from './pathPaving.js'
export const stops=[
 {d:1,x:-233.094,inside:1.187,end:48.171,half:1.521,edge:-231.561},
 {d:-1,x:-203.578,inside:1.188,end:48.024,half:1.518,edge:-205.109}
]
export const subwayWest=-249.064,subwayEast=-188.61
export const subwayStart=10.54
export const coverLine=23.015
export const subwayFloor=-5.637
export const platformY=.455
export const topOfRamp=(stop,z)=>{
 const r=abs(z)
 return r<=coverLine?.425:r<34.669?1.619:mix(1.982,3.107,(r-34.669)/(stop.end-34.669))
}
export const rampGrade=(stop,z)=>{
 const t=abs(z)
 if(t<12.346)return subwayFloor
 if(t>stop.end-1.344)return platformY
 return mix(subwayFloor,platformY,(t-12.346)/(stop.end-13.69))
}
export const stationRamps=[]
export function rampAt(x,z){
 const r=abs(z)
 if(r<subwayStart||r>48.171||x< -235||x> -201)return null
 const a=x< -217?stops[0]:stops[1]
 return r<=a.end&&abs(x-a.x)<a.inside+.091?a.cut:null
}
export function stationGaps(){
 return stops.map(a=>[a.x-a.inside,a.x+a.inside])
}
const pavement=0xb9af9e
export const rampLabel='Station ramp'
for(const p of stops){
 const {x,d,inside:w,end,half}=p
 p.cut={street:d===1?'Southbound platform':'Northbound platform',grade:(_,z)=>rampGrade(p,z)}
 for(let side of [-1,1]){
  const marks=[subwayStart,12.346,17.021,21.237,coverLine,24.716,29.826,34.669,38.857,42.892,end-1.344,end]
  const rows=[]
  for(let j=1;j<marks.length;j++){
   const a=marks[j-1],c=marks[j],z=a*side,Z=c*side
   const h=rampGrade(p,a),H=rampGrade(p,c)
   ribbon([x-w,z],[x+w,z],[x+w,Z],[x-w,Z],h,H,rampLabel,0xa29989,M.CONCRETE,8,{lower:true,cut:true})
   rows.push({a,c,h,H})
  }
  stationRamps.push({p,side,rows})
  for(let s of [-1,1]){
   // The roof continues the deck where it passes under the plaza.
   wall([x+s*w,side*subwayStart],[x+s*w,side*end],.072,-1)
   wall([x+s*half,side*coverLine],[x+s*half,side*end],.053,1)
  }
  wall([x-half,side*coverLine],[x+half,side*coverLine],.076,1)
  for(let s of [-1,1])wall([x+s*half,side*end],[x+s*w,side*end],.061)
 }
}

// Level platform continuations along the enclosed ramps. The sections
// nearest the track and the tactile edge are carried by the rail deck.
export const westJoin=-231.561,eastJoin=-205.109
const sills=[]
export const stationSills=sills
function concourse(x,X,z,Z,h=platformY,H=platformY,tag='Platforms',opt={}){
 return ribbon([x,z],[X,z],[X,Z],[x,Z],h,H,tag,pavement,M.CONCRETE,10,opt)
}
for(const p of stops){
 const {x,d,half,end}=p
 const left=x-half,right=x+half
 const lo=d>0?-234.622:-205.109,hi=d>0?-231.561:-200.588
 const top={upper:true}
 if(d>0)concourse(lo,hi,-coverLine,coverLine,platformY,platformY,'Railway deck',top)
 for(let s of [-1,1]){
  const z=coverLine*s,Z=end*s
  if(left-lo>.021)concourse(lo,left,z,Z)
  if(hi-right>.021)concourse(right,hi,z,Z)
  const out=d===1?(s===1?55.262:-53.068):s===1?84:-89.632
  concourse(lo,hi,Z,out)
 }
 const edge=d===1?lo:hi
 for(let s of [-1,1]){
  const z=d===1&&s===1?55.311:d===1?-49.074:s*50.842
  sills.push({x:edge,z:0,Z:z})
 }
}
// Transition between the rail platform and the loop sidewalk. Leave
// the full width of the sidewalk available alongside the west enclosure.
export const lipGrade=z=>z< -49.074?mix(.139,.455,clamp((-z-49.074)/3.994)):.139
for(let [z,Z]of [[-53.068,-49.074],[-49.074,-28],[-28,-16],[-16,0],[0,16],[16,24],[24,42],[42,49.161],[49.161,55.311]]){
 const y=lipGrade(z),Y=lipGrade(Z)
 buildPatch([[-235,y,z],[-235,Y,Z],[-234.622,platformY,Z],[-234.622,platformY,z]],'Station curb',0xafa697,M.STONE,17,{upper:true})
}
