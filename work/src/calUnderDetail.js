// Shared pieces of the two California Avenue crossings. Local x follows
// the run and positive z points toward the user of a railing or a sign.
import {Frame,segment} from './mesh.js'
import {M,ceil,min,max,round,cos,sin,pi} from './palette.js'
import {pic,textFit} from './atlas.js'

export const steel=0x9ba9ac,zinc=0xb9bebe,iron=0x465251,stone=0xc0b5a2,slate=0x787b77
export const tube=0xffeac4
export function cast(add){
 return (x,z,fn,p,r)=>add(x,z,(b,v,l)=>{
  let start=b.vi
  fn(b,v,l)
  // Activate form marks on retaining walls and soffits only. The walk
  // surface uses the regular scored sidewalk material.
  for(let i=start;i<b.vi;i++)if(b.n[i*4+3]===M.CONCRETE&&b.n[i*4+1]<111)b.v[i*5+3]+=4096
 },p,r)
}
export const midpoint=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
export const span=(b,a,p)=>segment(b,...a,...p)
export const frame=(b,p,a=0,y=0)=>new Frame(b,p[0],p[1],a,y)
export function fence(q,len,y,l,metal=steel,net=false){
 const w=len/2,n=max(1,round(len/(net?2.4:1.778))),pitch=len/n
 const datum=y+.013
 const thick=net?.047:.055
 const top=datum+(net?1.214:1.076)
 if(net){
  q.front(0,(top+datum)/2,0,len,top-datum,metal,M.FENCE,[0,0,len*.72,.909])
  q.pipe([-w,top,0],[w,top,0],.029,metal,M.METAL,.029,l?7:4)
 }else{
  q.box(0,top,0,len+.036,.054,.069,metal,M.METAL)
  q.box(0,datum+.145,0,len,.034,.045,metal,M.METAL)
  if(l===0)q.front(0,datum+.589,0,len,.895,metal,M.FENCE,[0,0,len*.443,.418])
 }
 for(let j=0;j<=n;j++){
  const a=j*pitch-w
  q.box(a,(top+datum)/2,0,thick,top-datum+.033,thick,metal,M.METAL,15)
  if(l){
   q.box(a,datum-.004,0,.116,.021,.117,metal,M.METAL,31)
   if(l===2&&!net)q.box(a,top+.027,0,.064,.011,.074,zinc,M.METAL,31)
   if(j===n||net)continue
   const k=ceil(pitch/.132)
   for(let i=1;i<k;i++){
    const u=a+pitch*i/k
    if(l===2)q.box(u,datum+.609,0,.019,.932,.022,metal,M.METAL,15)
    else q.front(u,datum+.609,0,.021,.925,metal,M.METAL)
   }
  }
 }
}
// The polished return bends smoothly into the last pair of sockets.
export function handrail(q,len,y,Y,z,l,r=.024,color=zinc,pillars=false){
 const w=len*.5,n=max(1,ceil(len/1.322)),steps=l===2?8:5
 q.pipe([-w,y,z],[w,Y,z],r,color,M.METAL,r,steps)
 if(!l)return
 for(let j=0;j<=n;j++){
  const x=j*len/n-w,h=y+(Y-y)*j/n
  if(pillars){
   q.pole(x,z,h-1.011,1.003,.025,color,M.METAL,.025,steps,false)
   q.pole(x,z,h-.948,.046,.058,steel,M.METAL,.055,steps)
  }else{
   q.pole(x,z,h-.104,.092,.012,steel,M.METAL,.012,steps,false)
   q.pipe([x,h-.096,z],[x,h-.096,0],.014,color,M.METAL,.014,steps,false)
   if(l===2)q.pipe([x,h-.096,-.011],[x,h-.096,.016],.053,steel,M.METAL,.053,8)
  }
 }
}
export function drain(f,w,l){
 f.flat(0,.007,0,w,.162,0x555b58,M.IRON)
 if(!l)return
 for(let d of [-1,1])f.flat(0,.011,d*.084,w+.015,.014,0x7c8583,M.METAL)
 const n=round(w/.045)
 for(let i=0;i<n;i++)f.flat((i+.5)*w/n-w*.5,.012,0,.016,.165,0x989e99,M.METAL)
}
export function bulkhead(f,l){
 f.box(0,0,0,.789,.049,.316,iron,M.METAL)
 f.box(0,-.057,0,.703,.086,.243,tube,M.GLOW)
 if(!l)return
 for(let d of [-1,1]){
  f.box(.369*d,-.055,0,.052,.111,.294,steel,M.METAL)
  f.box(0,-.047,d*.135,.756,.036,.025,zinc,M.METAL)
 }
 if(l===2)for(let i=-2;i<=2;i++){
  for(let s of [-1,1])f.box(i*.141,-.061,s*.125,.01,.089,.011,steel,M.METAL)
  f.box(i*.141,-.107,0,.011,.012,.258,zinc,M.METAL)
 }
}
export function warnings(f,y,l){
 for(const d of [-1,1]){
  const q=f.sub(d*.265,0)
  q.box(0,y,-.008,.528,.383,.039,iron,M.METAL)
  if(!l){q.front(0,y,.014,.505,.364,d>0?0xf7c942:0xf7f4e9,M.MATTE);continue}
  const image=pic('Cal walk bikes '+d,160,114,(c,w,h)=>{
   const ink='#151c22'
   c.fillStyle=d<0?'#faf8ef':'#fed044';c.fillRect(0,0,w,h)
   c.lineWidth=3;c.strokeStyle=ink;c.strokeRect(5,5,w-10,h-10)
   if(d<0){
    textFit(c,'WALK',80,31,131,39,'Narrow',750,ink)
    textFit(c,'BIKES',80,82,131,39,'Narrow',750,ink)
   }else{
    textFit(c,'CAUTION',80,25,134,29,'Narrow',700,ink)
    textFit(c,'WATCH FOR',80,61,129,21,'Narrow',650,ink)
    textFit(c,'PEDESTRIANS',80,89,134,20,'Narrow',650,ink)
   }
   c.fillStyle='#8d918e'
   for(let v of [8,h-8]){c.beginPath();c.arc(80,v,2,0,2*pi);c.fill()}
  })
  q.front(0,y,.014,.512,.366,0xffffff,M.SIGN,image)
 }
}
export function ruleSign(f,l){
 if(!l)return
 f.box(0,0,0,1.17,.424,.027,zinc,M.METAL)
 const uv=pic('Station rules',280,100,(c,w,h)=>{
  const ink='#293139'
  c.fillStyle='#f3f1ed';c.fillRect(0,0,w,h)
  c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(3,3,w-6,h-6)
  c.fillStyle=ink;c.fillRect(89,2,2,h-4);c.fillRect(189,2,2,h-4)
  const pen=(p,color=ink,size=5)=>{
   c.beginPath()
   for(let a of p)c.lineTo(...a)
   c.strokeStyle=color;c.lineWidth=size;c.stroke()
  }
  pen([[26,34],[47,29],[64,35]])
  pen([[47,31],[47,50],[36,72]])
  pen([[47,50],[62,66]])
  c.beginPath();c.arc(47,20,6,0,2*pi);c.fill()
  pen([[26,81],[50,80],[69,70]],ink,4)
  pen([[209,56],[257,56]],ink,8)
  pen([[252,47],[248,41],[253,34],[249,26]],ink,3)
  for(let a of [46,235]){
   c.beginPath();c.arc(a,50,36,0,2*pi);c.strokeStyle='#c02427';c.lineWidth=6;c.stroke()
   pen([[a-25,24],[a+25,76]],'#c02427',6)
  }
  for(let x of [122,157]){
   c.beginPath();c.arc(x,29,10,0,2*pi);c.strokeStyle=ink;c.lineWidth=2;c.stroke()
  }
  pen([[122,29],[134,15],[143,29],[122,29],[137,29],[151,15],[157,29],[148,11],[155,11]],ink,2.4)
  for(const [i,t]of ['WALK','YOUR','BIKE'].entries())textFit(c,t,140,49+i*17,79,13,'Narrow',750,ink)
 })
 f.front(0,0,.018,1.151,.411,0xffffff,M.SIGN,uv)
}
