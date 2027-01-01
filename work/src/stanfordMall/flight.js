// Distances are measured along the walking line. A radial stair can
// include a flat sector. A return stair has a full rectangular landing.
import {abs,atan2,clamp,hypot,cos,sin,pi,ceil} from '../palette.js'
import {point} from './axis.js'

export function station({q,width,run,turn,fold,fork,tee},x,z,margin=0){
 const u=(x-q.x)*q.u+(z-q.z)*q.v
 const v=(z-q.z)*q.u-(x-q.x)*q.v
 let s
 if(tee){
  // Both side flights share a square landing and the whole upper
  // flight. Select the approach on this side of the landing.
  const {side,leg,edge:r}=tee,t=u*side
  if(v>r||v< -r&&abs(t)>r)return
  if(v< -r)s=run-leg-r-v
  else if(t>=r)s=leg+r-t
  else if(t>=0)s=leg+r*atan2(r-t,v+r)
  else return
 }else if(fork){
  // The side flights share the inner landing. An observer directly
  // below the bridge occupies the same X,Z on the floor below, so
  // only the height-matched candidate can take over in landing().
  const {leg,radius:r,side,throat:h,turn:t}=fork
  const z=v*side,corner=r*pi/2
  if(z<-.00001||z>t+2*r||u>leg+2*r)return
  if(u<leg){
   if(z>=t)s=u
   else if(z<=h)s=run-u
   else return
  }else if(z>=t)s=leg+r*atan2(u-leg,z-t)
  else if(z>=h)s=leg+corner+t-z
  else s=leg+corner+t-h+r*atan2(h-z,u-leg)
 }else if(fold){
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
export function fraction({run,turn,fold,fork,tee},s){
 if(fork){
  const {leg,radius,turn,throat}=fork,c=leg+pi*radius*.5
  if(s<leg)return s/(3*leg)
  if(s>run-leg)return 1-(run-s)/(3*leg)
  return (1+clamp((s-c)/(turn-throat),0,1))/3
 }
 const rest=tee?pi*.5*tee.edge:fold?pi*fold.pitch:turn?.rest||0
 if(!rest)return s/run
 const half=(run-rest)*.5
 return (s-clamp(s-half,0,rest))/(run-rest)
}
// A short crossover can start at the crown of a sloping parking aisle.
// Keep its endpoints identical for foot placement, the camera and routing.
export function flightHeight({heights},flight,t){
 const low=flight.footHeight??heights[flight.from]
 return low+((flight.headHeight??heights[flight.to])-low)*t
}
export function tread({q,run,turn,fold,fork,tee},s,offset=0){
 if(tee){
  const {leg,edge:r,side}=tee
  if(s<=leg)return point(q,side*(leg+r-s),offset)
  if(s>=run-leg)return point(q,-side*offset,run-leg-r-s)
  const a=(s-leg)/r
  return point(q,side*(r-(r+offset)*sin(a)),(r+offset)*cos(a)-r)
 }
 if(fork){
  const {leg,radius,side,throat,turn}=fork,r=radius+offset,corner=radius*pi*.5
  if(s<=leg)return point(q,s,side*(turn+r))
  if(s>=run-leg)return point(q,run-s,side*(throat-r))
  if(s<=leg+corner){
   const t=(s-leg)/radius
   return point(q,leg+r*sin(t),side*(turn+r*cos(t)))
  }
  if(s>=run-leg-corner){
   const t=(run-leg-s)/radius
   return point(q,leg+r*sin(t),side*(throat-r*cos(t)))
  }
  return point(q,leg+r,side*(turn+leg+corner-s))
 }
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
 if(f.fork){
  const {side,turn,throat,radius}=f.fork
  for(const [a,b]of [[0,throat],[turn,turn+2*radius]])
   g.wall(...point(f.q,.046,side*a),...point(f.q,.046,side*b),.055)
  return
 }
 if(!f.turn&&!f.fold&&!f.tee){g.rect(f.q,0,0,f.width,f.run-.1);return}
 for(let s of [.04,f.run-.04])
  g.wall(...tread(f,s,-f.width/2),...tread(f,s,f.width/2),.054)
}
export function walkDown(line,f,start=f.run){
 if(f.turn||f.fold||f.fork||f.tee){
  const n=ceil(start/.432)
  for(let i=n;i>=0;i--)line.push(tread(f,i*start/(n||1)))
 }
 line.push(tread(f,-(f.foot??2.449)))
}
