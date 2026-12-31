// Double-faced pedestrian signs in the California Avenue district.
// At Grant the mast also carries two amber beacons and a push button.
import {M,pi,sin,cos} from './palette.js'
import {pic,textFit} from './atlas.js'

const zinc=0xb8bbae,edge=0x737672,lime=0xcee625,dark=0x22241e,amber=0xe4a82e

function pedestrian(){
 return pic('Pedestrian silhouette',136,136,c=>{
  c.fillStyle='#161917'
  c.beginPath();c.arc(54,19,11.25,0,pi*2);c.fill()
  c.lineJoin='round';c.lineCap='round';c.strokeStyle='#161917'
  for(const [w,x,y,...j] of [
   [12,25,64,43,44,57,36,83,48,88,69],
   [23,57,43,61,69],
   [14,57,69,48,90,32,120],
   [15,64,68,80,89,97,120]]){
   c.lineWidth=w;c.beginPath();c.moveTo(x,y)
   for(let k=0;k<j.length;k+=2)c.lineTo(j[k],j[k+1])
   c.stroke()
  }
 })
}
function panel(f,l,y,arrow){
 const p=(u,v,z)=>f.p(u,y+v,z)
 const rhombus=(r,z,tone)=>f.b.quad(p(-r,0,z),p(0,-r,z),p(r,0,z),p(0,r,z),tone,M.METAL)
 rhombus(.539,.066,zinc)
 rhombus(.533,.069,lime)
 f.box(0,y-.709,.051,.608,.291,.042,lime,M.METAL)
 if(!l)return
 rhombus(.516,.071,dark)
 rhombus(.497,.073,lime)
 f.front(0,y,.077,.475,.475,0xffffff,M.SIGN,pedestrian())
 f.front(0,y-.709,.075,.587,.272,dark,M.MATTE)
 f.front(0,y-.709,.078,.557,.243,lime,M.MATTE)
 const tip=(u,v)=>p(arrow*u,-.709+v,.082)
 f.beam([-arrow*.14,y-.639,.082],[arrow*.077,y-.746,.082],.062,.006,dark,M.MATTE)
 const a=tip(.171,-.087),b=tip(.06,.064),c=tip(-.004,-.084)
 if(arrow>0)f.b.tri(a,b,c,dark,M.MATTE)
 else f.b.tri(a,c,b,dark,M.MATTE)
 for(let h of [y+.413,y-.412,y-.8])f.disk(0,h,.085,.009,.009,edge,M.METAL,7)
}
function flasher(q,y,l){
 const f=q.sub(0,.236,0,y)
 f.box(0,0,0,.319,.342,.226,amber,M.METAL)
 f.disk(0,0,.119,.129,.129,0x795328,M.METAL,l?18:9)
 if(!l)return
 f.disk(0,0,.122,.111,.111,0xb47927,M.GLASS,18)
 // The sun hood is open at the bottom. Make both its dark inside
 // and the yellow lip visible when approaching from the side.
 for(let j=-6;j<6;j++){
  const p=(i,d)=>f.p(.134*sin(i*.304),.134*cos(i*.304),.113+d)
  const a=p(j,0),b=p(j,.133),c=p(j+1,.133),e=p(j+1,0)
  f.b.quad(a,b,c,e,amber,M.METAL)
  f.b.quad(e,c,b,a,dark,M.MATTE)
 }
 for(const y of [-.145,.145])f.box(0,y,-.146,.096,.044,.174,amber,M.METAL)
}
function button(q){
 q.box(0,1.015,.083,.128,.335,.08,amber,M.METAL)
 const uv=pic('Crossing button instruction',84,144,c=>{
  c.fillStyle='#ecead9';c.fillRect(0,0,84,144)
  for(const [i,s]of ['PUSH','BUTTON','TO CROSS'].entries())
   textFit(c,s,42,19+i*33,78,27,'Narrow',640,'#25251f',.3)
  c.fillStyle='#393a30';c.fillRect(8,114,68,8)
 })
 q.front(0,1.073,.127,.117,.204,0xffffff,M.SIGN,uv)
 q.disk(0,.909,.128,.048,.048,edge,M.METAL,12)
 q.disk(0,.909,.134,.038,.038,0xc6c6c1,M.METAL,12)
}
export function walkSign(q,l,beacon=false){
 const h=beacon?3.978:3.174
 q.pole(0,0,.007,h,.042,zinc,M.METAL,.038,l?9:6)
 q.pole(0,0,.009,.062,.109,edge,M.METAL,.094,8)
 for(let s of [1,-1]){
  const f=s>0?q:q.sub(0,0,pi)
  panel(f,l,beacon?2.984:2.823,-s)
  if(beacon){
   flasher(f,3.79,l)
   flasher(f,1.887,l)
  }
 }
 if(beacon&&l)button(q.sub(0,0,pi))
}
