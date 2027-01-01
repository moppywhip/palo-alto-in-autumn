// Shared driveway and two separate yards at the north end of College.
import {pi,M,rng,sin,cos} from './palette.js'
import {ash,apron,wall} from './calAshPlan.js'
import {lot,row,hedge,tarmac} from './calYaleLots.js'
import {tuft,bush} from './garden.js'
import {span} from './willowApproachCraft.js'
const p=apron(),f=ash(null)
const mahogany=0x80553c,amber=0xba8c55
p.put(f,[-309.376,-235.494,-305.143,-235.429,-305.036,-224.869,
 -309.422,-224.987,-309.469,-225.438],tarmac,0xbc9f80,M.CONCRETE)
p.put(f,[-309.468,-225.073,-305.074,-225.032,-305.286,-210.81,
 -309.514,-210.866],.152,0x886248,M.SOIL)
p.slab(-311.714,-310.902,-224.516,-211.837,0x819050,M.GRASS,.143)
p.slab(-303.923,-296.123,-209.08,-208.015,0x8b934a,M.GRASS,.145)
// Clip the short west corner to the upper landing of the Yale ramp.
p.put(f,[-309.536,-210.374,-309.356,-210.194,-294.152,-210.194,
 -294.152,-211.17,-309.536,-211.17],.155,0xc0b7a6,M.CONCRETE)
export const picketWalk=p
// The car is parked just inside the dropped sidewalk.
const silver=lot(row(-307.268,-227.377,0,0,.016,[[11,12]],4.187,false))
export const houseCar=silver.add
export function fence(f,l,g,from,to,c,h,pickets=false){
 const q=span(f,...from,...to)
 if(g)return wall(g,f,...from,...to,.073)
 const w=q.len,n=Math.round(w/(pickets?.179:.236))
 if(l)for(let y of [.401,h*.808])q.box(0,y,0,w,.094,.086,c,M.PLANK)
 if(l)for(let i=0;i<=n;i++){
  const x=(i/n-.5)*w
  const a=w/n*(pickets?.308:.489),z=.041,H=h+.082*(i%13===0)
  q.box(x,H*.5+.048,z,a*2,H-.06,.077,c,M.PLANK,31)
  if(pickets){
   const p=(u,t)=>q.p(u,t,.082)
   q.b.tri(p(x-a,H+.011),p(x+a,H+.011),p(x,H+.093),c,M.PLANK)
  }
 }
 if(!l)q.box(0,h*.5,.021,w,h,.097,c,M.FENCE,31)
}
function gates(f,l,g){
 for(let i of [-1,1]){
  const q=f.sub(-305.998,-230.172+1.042*i,pi/2+.005)
  if(g){g.rect(q,0,0,2.093,.115,.053);continue}
  for(let j=-6;j<=6;j++){
   const x=j*.152,h=2.043-.25*x*x
   q.box(x,h/2,0,.146,h,.074,j%2?mahogany:0x925735,M.PLANK,31)
  }
  q.box(0,.244,.038,2.016,.153,.053,0x584131,M.PLANK)
  for(let j=0;j<7;j++){
   const x=-1+j*2/7,y=x+2/7,z=.056+.007*(j&1)
   q.beam([x,2.058-.25*x*x,z],[y,2.058-.25*y*y,z],.147,.12,0x564238,M.PLANK)
  }
 }
}
// Joined, slightly tilted pads, with a thick lip and a few ripe fruits.
function pad(q,x,y,lean,h,w,c,l){
 const p=(a,b,z)=>q.p(x+a*cos(lean)+b*sin(lean),y+b*cos(lean)-a*sin(lean),z)
 const n=l?11:7,P=p(0,h*.54,.047),Q=p(0,h*.54,-.047)
 const end=(i,b)=>p(w*cos(i*2*pi/n)*(.93+.19*sin(i*2*pi/n)),h*(.5+.5*sin(i*2*pi/n)),b)
 for(let i=0;i<n;i++){
  const a=end(i,.022),b=end(i+1,.022),A=end(i,-.022),B=end(i+1,-.022)
  q.b.tri(a,b,P,c,M.MATTE)
  q.b.tri(B,A,Q,c,M.MATTE)
  q.b.quad(a,A,B,b,0xa5ad74,M.MATTE)
 }
 if(l===2)for(let i=0;i<6;i++){
  const v=h*(.213+.109*i),a=w*(i%2?.39:-.35)
  q.b.tri(p(a-.008,v,.044),p(a+.008,v,.044),p(a,v+.013,.052),0xebcc85,M.MATTE)
 }
}
function nopal(f,l){
 const r=rng(445)
 for(let [x,z,a]of [[-303.74,-208.391,.511],[-303.298,-208.411,-.895],
  [-302.819,-208.444,.341],[-302.273,-208.472,-.31],[-301.904,-208.326,1.012]]){
  const q=f.sub(x,z,a,.139),t=r.b(-.329,.352),h=r.b(.321,.426)
  pad(q,0,0,t,h,.16,0x596f58,l)
  for(let s of [-1,1]){
   const p=q.sub(h*sin(t)+s*.051,.012*s,r.b(-.85,.72),h*cos(t)*.857)
   const u=r.b(.239,.832)*s,H=r.b(.317,.44)
   pad(p,0,0,u,H,.124,0x859572,l)
   if(!l||s*t<0)continue
   const b=p.sub(sin(u)*H,.002,r.b(-.59,.86),cos(u)*H*.927)
   pad(b,0,0,.29*s,.231,.089,0x969f6b,l)
   if(t<0)b.ball(.067*s,.226,.012,.034,0xa54446,M.MATTE,.052,.03,6)
  }
 }
}
function agave(f,x,z,r,l){
 const n=l?22:10
 for(let i=0;i<n;i++){
  const q=f.sub(x,z,2.39996*i,.135),t=i/n,h=.365+.461*t,w=r.b(.038,.074)
  const P=(u,v,y)=>q.p(u,h*y,v*(1.113-t)*.451)
  const A=P(0,.037,.013),B=P(w,.394,.48),C=P(0,1,r.b(.891,1.231)),D=P(-w,.394,.48),E=P(.011,.222,.413),F=P(.011,.276,.415)
  const color=i%3===0?0x3a6961:i%3===1?0x578578:0x355952
  for(let [a,b] of [[A,B],[B,C],[C,D],[D,A]]){
   q.b.tri(a,b,E,color,M.MATTE)
   q.b.tri(b,a,F,0x496d62,M.MATTE)
  }
 }
}
export function garden(f,l,g){
 fence(f,l,g,[-309.183,-225.073],[-309.342,-210.963],amber,1.174,true)
 fence(f,l,g,[-309.146,-225.101],[-306.334,-225.077],amber,1.16,true)
 fence(f,l,g,[-309.223,-210.828],[-294.031,-210.701],mahogany,1.686)
 fence(f,l,g,[-309.182,-241.79],[-309.146,-235.591],0x654937,1.46,true)
 fence(f,l,g,[-309.101,-241.843],[-295.051,-241.709],0x71503c,1.681)
 hedge(f,g,l,-308.205,-224.416,-308.447,-212.593,1.398,2.911)
 hedge(f,g,l,-307.46,-212.11,-295.443,-211.894,1.456,2.997)
 hedge(f,g,l,-306.129,-226.198,-306.141,-225.632,.956,.863)
 gates(f,l,g)
 if(g)return silver.block(g)
 nopal(f,l)
 const q=span(f,-311.776,-219.547,-311.782,-211.694)
 q.flat(0,.148,0,q.len,.133,0xb95d51,M.MATTE)
 q.front(0,.076,.064,q.len,.127,0xab5144,M.MATTE)
 const r=rng(449)
 if(l)for(let i=0;i<19;i++){
  tuft(f,-311.386,.138,-212.19-.659*i,.515,.329,0x7f914c,r)
  if(i%3===1)bush(f,-311.274,.156,-212.287-.658*i,.337,.339,0x657743,r,1)
 }
 for(let x of [-307.878,-307.066,-296.254])agave(f,x,-208.398,r,l)
}
