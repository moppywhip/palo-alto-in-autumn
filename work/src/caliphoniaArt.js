// The repair screens, condition cards and tiny handset parts are drawn
// for the game. No device interface, customer data or firmware is used.
import {M,TAU,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {vessel} from './ceramic.js'

const navy='#18243b',charcoal='#181d2a',orange='#ff732c',white='#fff7ec'
const box=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
function round(c,x,y,r,color){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
}
function broken(c,x,y,w,h,r,cracks){
 box(c,x+4,y,w-8,h,navy);box(c,x,y+6,w,h-12,navy)
 box(c,x+4,y+7,w-8,h-15,orange)
 box(c,x+w*.367,y+2,w*.274,2,'#8b94a3')
 round(c,x+w*.5,y+h-4,2,'#8b94a3')
 if(!cracks)return
 c.strokeStyle=white;c.lineWidth=1.42
 const X=x+w*.551,Y=y+h*.441
 for(let a=0;a<13;a++){
  c.beginPath();c.moveTo(X,Y)
  for(let i=1;i<=5;i++){
   const D=i*5,t=a*2.403+r.b(-.16,.16)
   const u=X+D*Math.cos(t),v=Y+D*Math.sin(t)
   if(u<x+4||u>x+w-4)break
   c.lineTo(u,v)
  }
  c.stroke()
 }
}
export const repairMat=()=>pic('476 counter',354,212,(c,w,h)=>{
 box(c,0,0,w,h,'#355ba1')
 for(let i=1;i<=28;i++)box(c,7+i*11,12,1,114,'#5179b6')
 for(let j=1;j<=10;j++)box(c,11,6+j*11,319,1,'#5179b6')
 for(let i=0;i<7;i++){
  box(c,9+i*48,139,42,42,'#254586')
  box(c,11+i*48,141,38,38,'#3a5e9b')
 }
 textFit(c,'CaliPhonia',89,193,159,18,'Sans',703,white)
})
export const serviceBoard=()=>pic('476 repairs',368,443,(c,w,h)=>{
 box(c,0,0,w,h,'#f5efea')
 box(c,0,0,w,69,orange)
 textFit(c,'CaliPhonia',183,34,292,43,'Sans',696,white,3)
 const r=rng(476)
 broken(c,114,97,58,104,r,true)
 broken(c,211,97,57,104,r,false)
 box(c,177,143,28,3,charcoal)
 textFit(c,'DEVICE REPAIR',184,241,302,31,'Narrow',722,charcoal,6)
 const rows=['Phones & tablets','Laptops','Water damage','Data recovery','Micro soldering']
 for(let [i,t]of rows.entries()){
  round(c,53,287+i*30,4.2,orange)
  textFit(c,t,202,286+i*30,259,19,'Sans',525,navy,1)
 }
 box(c,0,h-11,w,11,orange)
})
export const diagnostic=()=>pic('476 repair order',222,132,(c,w,h)=>{
 box(c,0,0,w,h,'#dfebfc')
 box(c,0,0,w,22,navy)
 textFit(c,'Repair desk',64,11,111,12,'Sans',672,white,1)
 const r=rng(917)
 for(let i=0;i<7;i++){
  box(c,5,27+i*14,12,9,i===2?orange:navy)
  box(c,21,29+i*14,r.b(44,68),3,navy)
  box(c,112,28+i*14,r.b(36,91),6,i%3===0?'#5596b4':'#6f909f')
 }
})
export const keys=()=>pic('476 laptop keys',154,78,(c,w,h)=>{
 box(c,0,0,w,h,'#343841')
 for(let i=0;i<13;i++)for(let j=0;j<5;j++)box(c,4+i*11,4+j*10,9,8,'#a7aab0')
 box(c,47,56,63,17,'#8b8b90')
})
function screens(k){
 return pic('476 small screens '+k,96,176,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,48,h)
  gradient.addColorStop(0,'#1b2d53');gradient.addColorStop(1,k?'#a1b1de':'#ed9c57')
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  textFit(c,k?'94%':'48%',48,47,81,26,'Sans',568,white)
  c.strokeStyle=white;c.lineWidth=3;c.strokeRect(20,76,54,30)
  box(c,74,84,5,13,white)
  box(c,23,79,k?47:24,24,k?'#93d885':'#ebb248')
  const y=139
  textFit(c,'Charging',48,y,78,13,'Sans',485,white)
 })
}
const colors=[0x3c4b58,0x7693ac,0xc7a56b,0xb8b3d4,0x434248,0x918f68,0x9e5865]
const silver=0xbebec2,m=M.METAL,black=0x17191e
const caseProfile=[[.91,0],[1,.236],[1,.81],[.92,1]]
const coverProfile=[[.917,0],[1,.096],[1,.91],[.931,1]]
export function device(p,l,k=0,lit=true,size=1){
 const c=colors[(k+3)%colors.length],x=size
 vessel(p,0,0,0,.078*x,.013*x,.149*x,silver,m,caseProfile,l?13:8,.269)
 vessel(p,0,.011*x,0,.076*x,.004*x,.148*x,black,m,coverProfile,l?13:8,.242)
 if(lit)p.flat(0,.0155*x,0,.068*x,.129*x,0xe8eff4,M.LIT,screens(k%2))
 else p.flat(0,.0156*x,0,.067*x,.126*x,c,m)
 if(l){
  p.flat(0,.016*x,-.065*x,.022*x,.003*x,black)
  p.box(.039*x,.007*x,-.026*x,.004*x,.006*x,.032*x,black,m)
 }
}
export function sampleCase(q,l,k,wide=false){
 const c=colors[k%colors.length],w=wide?.119:.092,H=wide?.211:.166
 q.box(0,0,0,w,H,.022,c,M.VINYL)
 if(l){
  q.box(0,.022,0,w+.006,H-.056,.025,c,M.VINYL)
  q.box(-w*.227,H*.321,.015,w*.424,.046,.01,black,m)
  q.box(0,-H*.316,.018,w*.794,.018,.005,0xf8f4ef,M.MATTE)
  if(l===2){
   for(let i=0;i<3;i++){
    const x=w*(-.296+(i%2)*.142),y=H*.263+Math.floor(i*.5)*.016
    q.disk(x,y,.021,.011,.011,silver,m,7)
   }
  }
 }
}
