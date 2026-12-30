// Each control line follows the middle of the through lane, not the
// median. At Arboretum the inbound lane goes around the island while
// outbound vehicles pass it using the separate bypass beside the grove.
import {pi,cos,sin,min} from './palette.js'
const arc=(x,z,r,a,b,n)=>Array.from({length:n+1},(_,j)=>{
 const t=a+(b-a)*j/n
 return [x+r*cos(t),z+r*sin(t)]
})
export const inboundTraffic=[
 [-517.027,681.387],[-530,676.846],[-541,672.204],[-571,660.707],[-630,637.62],
 [-672,621.187],[-692,611.658],[-709.377,607.11],[-725.631,601.044],[-731.08,597.836],
 ...arc(-755.354,597.421,17.08,-.294,-2.805,19),
 [-776.885,595.269],[-786.01,595.564],[-793.443,596.158],[-799.012,598.796],[-815.888,604.872],
 [-826.441,609.143],[-836.246,613.947],[-847.371,619.721],[-865.398,631.136],[-904,657.639],
 [-921.348,667.738],[-942,683.975],[-967.546,696.254],[-991.143,710.798],[-1010.549,719.377],
 [-1040,733.123],[-1098,757.66],[-1126,765.461],[-1142.847,770.603],[-1175.285,780.924],
 [-1188.159,784.493],[-1190.241,791.226],[-1197.168,792.464],[-1204.141,796.405]]
export const outboundTraffic=[
 [-1199.849,803.76],[-1185.968,798.468],[-1155.699,788.265],[-1136.919,780.95],
 [-1109.649,769.879],[-1092.443,762.469],[-1041.305,737.98],[-1018.47,726.551],
 [-995.52,715.596],[-967.713,700.667],[-944.38,688.372],[-917.477,671.915],
 [-896.182,658.645],[-861.538,634.414],[-839.406,619.901],[-829.622,613.55],[-820.656,610.284],
 [-807.187,607.965],[-796.992,609.003],[-787.581,614.039],[-774.561,620.613],
 [-766.578,623.755],[-757.563,625.753],[-751.746,625.494],[-743.386,623.669],
 [-731.123,621.436],[-715.552,621.15],[-709.325,621.39],[-691.678,627.222],[-669.954,636.063],
 [-626,651.823],[-576,669.847],[-549.781,680.617],[-529.719,686.004],
 [-521.345,687.126],[-514.683,688.793]]
// The through lanes separate at Arboretum. Either bank can be nearest,
// including the path along the south edge of the stadium parking grove.
export function byGalvez(x,z){
 if(z<557||z>833||x< -1241||x> -515)return false
 for(let line of [inboundTraffic,outboundTraffic]){
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[c,d]=line[i]
   if(x<min(a,c)-17||x>Math.max(a,c)+17)continue
   const u=c-a,v=d-b,t=Math.max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
   if((x-a-t*u)**2+(z-b-t*v)**2<17*17)return true
  }
 }
 return false
}
// One continuous vehicle pool. Continue around the landscaped island
// on Campus Drive, so a trunk and plate stay with the same car.
export const campusTurn=arc(-1221.842,808.514,16.528,-1.002,-2*pi+.071,35)
export function campusLanes(back,ahead,curve,bends,nav){
 const {name}=back
 const street=back.street
 const samples=[0,...street.spans.slice(1).flatMap(q=>[q.lo-3.7,q.lo,q.lo+3.7]),street.len]
 const usable=samples.filter((t,j)=>street.pos(t,0)[0]>-510&&(j===0||t>samples[j-1]+.1))
 const toCampus=usable.map(t=>back.point(t)).reverse(),toTown=usable.map(t=>ahead.point(t))
 const corners=bends([...inboundTraffic,...campusTurn,...outboundTraffic])
 const loop=curve(name,[...toCampus,...corners,...toTown])
 const d=loop.len
 const first=loop.project(...toCampus.at(-1))[0],last=loop.project(...toTown[0])[0]
 const split=loop.project(...corners[Math.floor(corners.length*.5)])[0]
 // Sample the near and far sides separately. A single projection onto
 // both can lose a queue when a pedestrian crosses the center line.
 const reverse=curve(name,[...toCampus,...corners.slice(0,Math.floor(corners.length*.5))])
 const forward=curve(name,[...corners.slice(Math.floor(corners.length*.5)-1),...toTown])
 const shift=d-forward.len
 const right=([t,s,h])=>[t+shift,s,h]
 const projectBoth=(x,z)=>[reverse.project(x,z),right(forward.project(x,z))]
 const stops=[]
 for(const [side,lane,proj]of [[-1,back,0],[1,ahead,1]]){
  for(let stop of lane.stops){
   const [x,z]=lane.point(stop.t)
   const [t]=projectBoth(x,z)[proj]
   const signs=stop.signs.includes(side)?[1]:[]
   stops.push({...stop,t,signs})
  }
 }
 for(const [j,x,z]of [[0,-474.461,708.974],[1,-520.189,687.445]]){
  const t=projectBoth(x,z)[j][0]
  stops.push({t,d:3.071,signal:true,signs:[],gates:{clear:0}})
 }
 const valid=new Uint8Array(Math.ceil(d)+1)
 for(let i=0;i<valid.length;i++){
  const [x,z]=loop.pos(min(i,d),0)
  valid[i]=x<-521&&i>=first&&i<=last||nav.skin(x,z)===1?1:0
 }
 const cars=back.tracks.concat(ahead.tracks)
 const count=cars.length
 const tracks=cars.map((car,j)=>({...car,at:(j+.22+.46*(car.at/street.len*back.tracks.length%1))*d/count}))
 return {...ahead,street:loop,len:d,stops,tracks,valid,hw:0,split,projectBoth,
  first,last,center:()=>0,point:t=>loop.pos(t,0),turning:true}
}
