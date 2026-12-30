// Find when people pass across a lane from the baked distance/time
// curves used for the actual wheels and shoes. A coach needs room for
// its tail to leave the crossing before the next person reaches it.
import {abs,max,min,floor,sqrt} from './palette.js'

export function crosswalks(line,points,lanes){
 const near=[]
 for(const [at,name] of points){
  const {x,z,U,V}=line.pose(at)
  let tracks=[]
  for(const lane of lanes){
   if(lane.name!==name)continue
   const {pos,time,count,bike}=lane
   let enter=Infinity,exit=-Infinity
   for(let i=0;i<count;i++){
    const a=pos[i*3]-x,b=pos[i*3+2]-z
    if(abs(a*U+b*V)>5.48||abs(b*U-a*V)>(bike?3.29:2.345))continue
    enter=min(enter,time[i])
    exit=max(exit,time[i+1])
   }
   if(enter<=exit)tracks.push({lane,enter,exit})
  }
  if(tracks.length)near.push({at,tracks})
 }
 return near
}

export function giveWay(bus,time){
 const {s,v,run}=bus
 let clear=Infinity
 for(const {at,tracks} of run.crossings||[]){
  const ahead=at-s,line=ahead-10.72
  if(line<-.05||line>60)continue
  const cap=min(9.9,run.pace[floor(at)]*.93)
  // Time to clear from a standing start, then at cruise. Recalculate
  // as we brake so a second crossing can stay open behind a group.
  const a=1.05,toCruise=max(0,(cap*cap-v*v)/(2*a))
  const dist=ahead+8.84
  const exit=dist>toCruise?max(0,cap-v)/a+(dist-toCruise)/cap:(sqrt(v*v+2*a*dist)-v)/a
  for(const track of tracks){
   const {period,people}=track.lane
   for(const person of people){
    const phase=time+person.off
    const lap=floor((phase-track.exit-.37)/period)+1
    const next=lap*period+track.enter-phase
    if(next<exit+.479){
     clear=min(clear,max(0,line))
     break
    }
   }
  }
 }
 return clear
}
