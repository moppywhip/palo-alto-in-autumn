// Distances are measured along the walking line. A radial stair can
// include a flat sector. A return stair has a full rectangular landing.
import {abs,atan2,clamp,hypot,cos,sin,pi,ceil} from '../palette.js'
import {point} from './axis.js'

export function station({q,width,run,turn,fold},x,z,margin=0){
 const u=(x-q.x)*q.u+(z-q.z)*q.v
 const v=(z-q.z)*q.u-(x-q.x)*q.v
 let s
 if(fold){
  const {leg,pitch,depth}=fold
  if(abs(v)>pitch+width*.5||u>leg+depth)return
  if(u<leg){
   if(abs(abs(v)-pitch)>width*.5)return
   s=v>=0?u:run-u
  }else{
   // Project a freely walked point of the flat landing onto the
   // centre arc. A guide can then lead out of either corner.
   s=leg+pitch*atan2(u-leg,v)
  }
 }else if(turn){
  const {radius,start}=turn
  if(abs(hypot(u,v)-radius)>width*.5)return
  const a=atan2(v,u)-start
  s=radius*(a< -pi*.5?a+2*pi:a)
 }else{
  if(abs(u)>width*.5)return
  s=run*.5-v
 }
 if(s>=-margin&&s<=run+margin)return clamp(s,0,run)
}
export function fraction({run,turn,fold},s){
 const rest=fold?pi*fold.pitch:turn?.rest||0
 if(!rest)return s/run
 const half=(run-rest)*.5
 return (s-clamp(s-half,0,rest))/(run-rest)
}
export function tread({q,run,turn,fold},s,offset=0){
 if(fold){
  const {pitch,leg}=fold,r=pitch+offset
  if(s<=leg)return point(q,s,r)
  if(s>=run-leg)return point(q,run-s,-r)
  const a=(s-leg)/pitch
  return point(q,leg+r*sin(a),r*cos(a))
 }
 if(!turn)return point(q,offset,run*.5-s)
 const {radius,start}=turn
 const u=clamp(s,0,run),a=start+u/radius
 const r=radius+offset,d=s-u
 return point(q,r*cos(a)-d*sin(a),r*sin(a)+d*cos(a))
}
// Only the one-floor search needs these caps. The real rails are
// continuous through the landing, so normal walking remains open.
export function closeFlight(g,f){
 if(!f.turn&&!f.fold){g.rect(f.q,0,0,f.width,f.run-.1);return}
 for(let s of [.04,f.run-.04])
  g.wall(...tread(f,s,-f.width/2),...tread(f,s,f.width/2),.054)
}
export function walkDown(line,f,start=f.run){
 if(f.turn||f.fold){
  const n=ceil(start/.432)
  for(let i=n;i>=0;i--)line.push(tread(f,i*start/(n||1)))
 }
 line.push(tread(f,-(f.foot??2.449)))
}
