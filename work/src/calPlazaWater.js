// Confluence at the west entrance to the bicycle subway. A low circular
// reservoir surrounds seven folded bronze troughs. The top of each trough
// leans away from its neighbour. Water clings to the face then leaves the
// copper edge as a short sheet. All measurements here are metres.
import {M,TAU,cos,sin,tint,blend} from './palette.js'

function basin(f,l){
 const n=[24,44,72][l],c=0xb7b5a8
 const section=[
  [2.38,-.026,0x8e8c82],[2.39,.389,c],[2.437,.407,0xa8a59d],
  [2.437,.512,c],[2.398,.546,0xc6c5bc],[2.029,.546,0xbcb9ae],
  [1.998,.521,0xaca89d],[1.998,.451,0x938e83],[2.031,.43,0x888679],
  [2.031,.177,0x756e5a]
 ]
 const p=(a,r,h)=>f.p(cos(a)*r,h,sin(a)*r)
 const center=f.p(0,.318,0)
 for(let i=0;i<n;i++){
  const a=TAU*i/n,b=TAU*(i+1)/n
  for(let j=1;j<section.length;j++){
   const [r,h]=section[j-1],[R,H,color]=section[j]
   f.b.quad(p(a,r,h),p(a,R,H),p(b,R,H),p(b,r,h),
     tint(color,.997-.023*cos(17*a)),M.AGGREGATE)
  }
  f.b.tri(center,p(b,2.035,.318),p(a,2.035,.318),0x56655e,M.MILLPOND,[0,1,0])
 }
 if(!l)return
 // Radial joints only cross the seat stones.
 for(let i=0;i<12;i++)f.sub(0,0,TAU*i/12).flat(2.213,.5475,0,.365,.007,0x777266,M.STONE)
}

// The seven heights and twists are a visual reconstruction. The troughs
// widen above and below the waist and meet a dark central bronze plinth.
const blades=[
 [3.965,.543,.661,.132],[3.379,.705,.839,.283],
 [3.558,.654,.797,.157],[3.191,.63,.748,.19],
 [3.486,.796,.891,.091],[3.17,.562,.606,.136],[3.726,.673,.823,.21]
]
function trough(f,l,k){
 const [h,reach,flare,lean]=blades[k]
 const bottom=.433+.101*((3*k)%5),length=h-bottom
 const end=l===2?22:l?11:6
 const oxide=k===2||k===6?0x457364:k===0?0x49786b:0x416f65
 const aged=k%2?0x5e4230:0x644934
 function radius(t){
  const s=t-.475
  return .287+(s>0?reach-.287:flare-.287)*s*s*4
 }
 function pt(t,s,thick=0){
  const r=radius(t),u=s*(r*.349+.007)
  const offset=lean*(t-.47)
  return f.p(offset+u,bottom+t*length,r+thick+.113*s*s)
 }
 let prev
 for(let j=0;j<=end;j++){
  const t=j/end,now=[]
  for(let i=0;i<=4;i++)now.push(pt(t,i/2-1))
  for(let i=4;i>=0;i--)now.push(pt(t,i/2-1,-.042))
  if(prev)for(let i=0;i<10;i++){
   const a=prev[i],b=prev[(i+1)%10],d=now[i],c=now[(i+1)%10]
   const color=i<4?blend(aged,oxide,.286+t*.64):i===4||i===9?0x7b5d40:aged
   f.b.quad(a,b,c,d,tint(color,.977+.042*sin(k*13+j*2+i)),M.PATINA)
  }
  prev=now
 }
 for(let i=0;i<4;i++){
  f.b.quad(prev[i],prev[9-i],prev[8-i],prev[i+1],0x9b8059,M.PATINA)
 }
 if(!l)return
 // Thin metal ribs and the wet streaks follow the bow of the panel.
 for(const s of [-.973,.973]){
  let a=pt(0,s,.002)
  for(let j=1;j<=end;j++){
   const b=pt(j/end,s,.002)
   f.b.tube(a,b,.0098,.0098,0x716049,M.PATINA,5,false)
   a=b
  }
 }
 const strips=l===2?4:2
 for(let i=0;i<strips;i++){
  const x=(i-(strips-1)*.5)*.276+.051*sin(k*17+i),w=.056+.045*cos(1.56*k+i)
  const wet=(t,s)=>pt(t,x+s*w,.012)
  let a=wet(1,-1),b=wet(1,1)
  const streak=blend(oxide,0x93aaa2,.284+.16*cos(i+k))
  for(let j=1;j<=end;j++){
   const t=1-j/end,u=wet(t,-1),v=wet(t,1)
   f.b.quad(u,v,b,a,streak,M.SPILLWAY,null,[k+i*.061,.481*(1-t),k+i*.061+.033,.481*(1-t-1/end)])
   a=u;b=v
  }
  const seconds=Math.sqrt((bottom-.309)*2/9.81)
  const u0=x*radius(0)*.349-.47*lean,z0=radius(0)+.113*x*x+.012
  function drop(t,s){
   return f.p(u0+s*(.006+.142*w+.004*Math.cos(k+49*t)),bottom-4.905*t*t,z0+.303*t)
  }
  for(let j=1;j<=5;j++){
   const t=seconds*j*.2,u=drop(t,-1),v=drop(t,1)
   f.b.quad(u,v,b,a,0xadc6bf,M.SPILLWAY,null,[i*.081,t+.38,i*.081+.029,t+.38-seconds*.2])
   a=u;b=v
  }
  if(l===2)f.ball(u0,.325,z0+.303*seconds,.052,0x92a9a1,M.MILLPOND,.023,.041,6)
 }
}

export function confluence(f,l){
 basin(f,l)
 f.pole(0,0,.287,.126,.828,0x5a4739,M.PATINA,.822,l?28:14)
 f.pole(0,0,.4,.157,.446,0x594632,M.PATINA,.416,l?20:12)
 f.pole(0,0,.554,2.15,.153,0x4c3629,M.PATINA,.139,12)
 for(let i=0;i<7;i++)trough(f.sub(0,0,TAU*i/7-.34),l,i)
}
