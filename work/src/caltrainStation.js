// California Avenue. The west platform widens into the old Mayfield
// passenger court. The raised sidewalks continue over both access ramps.
import {calDepot} from './caltrainDepot.js'
import {caltrainAccess} from './caltrainAccess.js'
import {caltrainVerge} from './caltrainVerge.js'
import {tag} from './creekRail.js'
import {ruleSign} from './calUnderDetail.js'
import {lineRise,wireHead} from './caltrainCorridor.js'
import {calFurniture} from './caltrainFurniture.js'
import {calMarkings} from './caltrainMarkings.js'
import {Frame,segment,up,down} from './mesh.js'
import {M,pi,abs,min,max,round,ceil,mix,sin,cos,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {calOffset,eastRamp,westRamp} from './calUnderCuts.js'
import {calStart,calEnd,calPlatform,calEdge,calPlate,forecourt,southApron,outerLip,calApron,apronSpan,calPosts,calPost} from './caltrainPlan.js'

const steel=0x74787a,alloy=0xb7b8b2,black=0x313636,amber=0xf7bd47,red=0xb91d29
// Oil-darkened ties run beneath two bearing plates. Each fastening has
// a sloping cheek and a narrow top, visible from the boarding edge.
export function stationTie(f,x,z,l){
 const index=Math.round((z+x)*1.5),shade=.918+.024*((index%7+7)%7)
 f.box(x,.158,0,.227,.102,2.697,tint(0x544e46,shade),M.PLANK,19)
 if(l<2)return
 for(const t of [-.7175,.7175]){
  f.flat(x,.212,t,.215,.339,0x6c5d4e,M.METAL)
  for(const s of [-1,1]){
   const p=(u,h,r)=>f.p(x+r*s,h,t+u*s)
   const a=p(.087,.244,-.045),b=p(.087,.244,.045)
   f.b.quad(p(.138,.212,-.047),p(.138,.212,.047),b,a,0x473a2e,M.METAL)
   f.b.quad(a,b,p(.047,.241,.045),p(.047,.241,-.045),0x958675,M.METAL)
  }
 }
}
export function calFence(b,x,z,X,Z,l){
 const f=segment(b,x,z,X,Z),w=f.len
 const inset=black
 if(l<2)f.front(0,1.155,0,w,1.811,inset,M.FENCE,[0,0,w*.83,.94])
 else{
  const n=ceil(w/.128)
  for(let i=0;i<n;i++){
   const t=(i+.5)*w/n-w/2
   f.box(t,1.135,0,.024,1.795,.029,inset,M.METAL,15)
  }
 }
 for(const y of [.248,.433,1.656,2.036])f.box(0,y,0,w,.045,.047,inset,M.METAL)
 const n=ceil(w/3.013)
 for(let i=0;i<n;i++)f.box(i*w/n-w/2,1.107,0,.076,1.992,.084,inset,M.METAL)
 if(!l||Math.floor(z/18)===Math.floor(Z/18))return
 if(Math.floor(Z/18)%2){
  for(const a of [0,pi])ruleSign(f.sub(0,0,a).sub(0,.057,0,1.289),l)
  return
 }
 f.box(0,1.284,0,.73,.517,.112,alloy,M.METAL)
 for(const q of [f,f.sub(0,0,pi)]){
  q.front(0,1.284,.058,.695,.486,0xf4efe3)
  q.front(0,1.434,.061,.656,.135,red)
  sign(q,0,1.434,.065,.62,.12,'DANGER',0xffffff,'Narrow',700,4)
  sign(q,0,1.248,.065,.611,.139,'NO TRESPASSING',0x282825,'Narrow',700,1)
  sign(q,0,1.127,.065,.58,.074,'USE UNDERPASS',0x282825,'Narrow',640,2)
 }
}

function voltagePlate(){
 return pic('caltrain-voltage-plate',112,182,(c,w,h)=>{
  c.fillStyle='#f6c74b';c.fillRect(0,0,w,h)
  c.strokeStyle='#25261e';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6)
  c.lineJoin='round';c.lineWidth=6
  c.beginPath();c.moveTo(56,16);c.lineTo(97,92);c.lineTo(15,92);c.closePath();c.stroke()
  c.fillStyle='#242821';c.beginPath()
  c.moveTo(60,36);c.lineTo(44,60);c.lineTo(57,60);c.lineTo(49,80)
  c.lineTo(69,53);c.lineTo(56,53);c.closePath();c.fill()
  textFit(c,'HIGH',56,118,83,23,'Narrow',800,'#22231d',1)
  textFit(c,'VOLTAGE',56,146,96,23,'Narrow',800,'#22231d',1)
  for(const y of [10,172]){c.beginPath();c.arc(56,y,2.4,0,2*pi);c.fill()}
 })
}
function cantilever(b,[x,z,contact,d,portal],l){
 const rise=lineRise(z),f=new Frame(b,x,z,d>0?0:pi,rise)
 const reach=(contact-x)*d,h=calPlatform(z)?.455:.13
 wireHead(f,l)
 if(rise>0)f.box(0,h-rise/2,0,.484,rise,.479,0x8f8b83,M.CONCRETE,15)
 f.box(0,4.43,0,.196,8.6,.219,0x888786,M.METAL)
 f.box(0,h+.165,0,.484,.33,.479,0x99948a,M.CONCRETE)
 if(portal){
  f.box(portal/2,8.134,0,portal,.308,.285,steel,M.METAL)
  f.beam([0,6.671,0],[1.753,8.088,0],.094,.092,steel,M.METAL)
  f.box(reach,7.159,0,.088,1.684,.099,alloy,M.METAL)
  f.box(reach-.323,6.556,0,.839,.077,.07,alloy,M.METAL)
  if(l)for(let j=0;j<7;j++)f.box(reach,7.427+j*.069,0,.177,.029,.154,0x676768,M.METAL)
 }else{
  f.beam([0,6.62,0],[reach+.51,6.553,0],.095,.089,alloy,M.METAL)
  f.beam([0,7.816,0],[reach+.396,6.574,0],.067,.064,alloy,M.METAL)
 }
 f.box(reach,6.954,0,.062,.65,.052,black,M.METAL)
 f.beam([reach-.62,6.56,0],[reach+.01,6.316,0],.045,.052,black,M.METAL)
 if(!l)return
 for(const u of [-1,1]){
  f.box(0,4.438,u*.124,.267,8.521,.037,alloy,M.METAL)
  f.box(u*.18,h+.379,0,.038,.11,.155,steel,M.METAL)
 }
 f.box(0,h+.339,0,.439,.056,.443,steel,M.METAL)
 f.box(0,8.743,0,.285,.05,.287,alloy,M.METAL)
 if(!portal)for(const H of [6.63,7.817]){
  f.box(0,H,0,.308,.169,.374,steel,M.METAL)
  for(let j=0;j<7;j++){
   const u=.236+.06*j
   f.box(u,H-(H-6.566)*u/(reach+.46),0,.032,.152,.162,0x676768,M.METAL)
  }
 }
 f.box(reach,7.252,0,.241,.055,.097,0x4a4946,M.METAL)
 f.box(reach,6.324,0,.184,.041,.047,0x4a4946,M.METAL)
 for(const s of [-1,1]){
  const q=f.sub(0,0,s>0?0:pi)
  q.front(0,2.3,.146,.215,.36,0xffffff,M.SIGN,voltagePlate())
 }
}

function signal(b,[x,z,d],l){
 const f=new Frame(b,x,z,d>0?pi:0,lineRise(z))
 if(f.y>0)f.box(0,.147-f.y/2,0,.63,f.y,.675,0x958c7e,M.CONCRETE,15)
 const mast=0x676968
 f.box(0,.409,0,.63,.523,.675,0xaba295,M.CONCRETE)
 f.pole(0,0,.594,5.893,.091,steel,M.METAL,.075,8)
 for(const y of [5.31,3.794]){
  f.box(0,y,.151,.617,1.346,.189,black,M.METAL)
  for(let j=-1;j<=1;j++){
   const h=y+j*.39
   f.disk(0,h,.248,.164,.164,0x121615,0,12)
   // SD-5205 in-line units. The upper head protects the main line
   // while the second head stays at stop for the straight route.
   const first=b.vi
   if(y>5){
    f.disk(0,h,.254,.108,.108,[0xd02b1c,0xffae17,0x3bce8b][j+1],M.GLOW,12)
    tag(b,first,d*(j+2),-4224)
   }else f.disk(0,h,.254,.108,.108,j===-1?0xd02b1c:0x292826,j===-1?M.GLOW:M.GLASS,12)
   if(l)f.box(0,h+.147,.345,.284,.032,.205,black,M.METAL)
  }
 }
 if(!l)return
 for(let j of [-1,1])f.box(j*.219,3.37,-.335,.041,5.633,.048,mast,M.METAL)
 for(let i=0;i<18;i++)f.box(0,.806+i*.302,-.334,.422,.037,.043,mast,M.METAL)
 f.box(0,2.767,.1,.332,.355,.046,0xe2ded0)
 sign(f,0,2.767,.128,.286,.161,d>0?'310':'311',black,'Narrow',700,2)
}
export function domes(){
 return pic('cal-tactile',180,120,c=>{
  c.fillStyle='#efbb34';c.fillRect(0,0,180,120)
  for(let i=5;i<180;i+=10)for(let j=5;j<120;j+=10){
   for(const [c0,dx,dy,r] of [['#bf8122',.5,.8,2.9],['#ffcf49',0,0,2.45],['#ffda73',-.5,-.8,1.65]]){
    c.fillStyle=c0;c.beginPath();c.arc(i+dx,j+dy,r,0,2*pi);c.fill()
   }
  }
  c.fillStyle='#dca738';c.fillRect(0,0,1,120)
 })
}
function platformBand(b,[a,A,x,X,z,Z,d,apron],l){
 const p=[a,.455,z],q=[A,.455,Z],r=[X,.455,Z],s=[x,.455,z]
 b.quad(p,q,r,s,0xc0b7a7,M.CONCRETE,up)
 b.quad(p,q,[A,.101,Z],[a,.101,z],0x928574,M.CONCRETE,[d,0,0])
 // Retain the platform at the end of the loop road and at the fenced
 // south turnout. The outer apron tapers into the platform on the north.
 if(z===calStart)b.quad(p,s,[x,.041,z],[a,.041,z],0x978878,M.CONCRETE,[0,0,-1])
 if(Z===calEnd)b.quad(q,r,[X,.041,Z],[A,.041,Z],0x978878,M.CONCRETE,[0,0,1])
 const y=calPlate((z+Z)*.5,d)?.239:.094
 if(y>.2)b.quad([a,y,z],[A,y,Z],[X,y,Z],[x,y,z],0x8f897e,M.CONCRETE,down)
 if(apron){
  const u=outerLip(z),U=outerLip(Z)
  const lo=calApron(u,z),hi=calApron(U,Z)
  const v=min(u+apronSpan(z),x),V=min(U+apronSpan(Z),X)
  if(v<x||V<X)b.quad(s,r,[V,.455,Z],[v,.455,z],0xbfb5a5,M.CONCRETE,up)
  b.quad([v,.455,z],[V,.455,Z],[U,hi,Z],[u,lo,z],0xbfb5a5,M.CONCRETE,up)
  b.quad([u,lo,z],[U,hi,Z],[U,.052,Z],[u,.052,z],0x968779,M.CONCRETE,[-1,0,0])
 }else b.quad(s,r,[X,y,Z],[x,y,z],0x968779,M.CONCRETE,[-d,0,0])
 const f=segment(b,a,z,A,Z)
 f.flat(0,.461,d*.329,f.len,.635,0xe9b334,M.STONE)
 f.flat(0,.46,d*.988,f.len,.105,0xe7b43a,M.WHITELINE)
 if(!l)return
 const w=((x-a)+(X-A))*(-.5*d)
 f.flat(-f.len/2,.458,d*w/2,.014,w,0x8e8271)
 f.flat(0,.458,d*1.126,f.len,.026,0x776a5e)
 f.flat(0,.46,d*1.128,f.len,.012,0x958a7b,M.METAL)
 if(l===2){
  const count=max(1,round(f.len/.936)),step=f.len/count
  const uv=domes()
  for(let j=0;j<count;j++)f.flat((j+.5)*step-f.len/2,.464,d*.329,step,.613,0xffffff,M.SIGN,uv)
 }
}

function outerFence(b,[x,z,X,Z,y],l){
 const f=segment(b,x,z,X,Z),w=f.len,n=ceil(w/2.46)
 f.box(0,.345,0,w,.467,.138,0xaeab9d,M.CONCRETE)
 f.box(0,.563+y,0,w,.057,.061,steel,M.METAL)
 if(!l)return
 f.front(0,.565+y/2,0,w,y-.021,steel,M.FENCE,[64,0,64+w/2.22,(y-.021)/2.28])
 for(let j=0;j<=n;j++)f.box((j/n-.5)*w,.549+y/2,0,.056,y+.043,.058,steel,M.METAL)
}

function platformGeometry(insert,world,track,d){
 const edge=calEdge(d),g=world?.nav
 const end=forecourt.at(-1)[0]
 const gate=(x,z,X,Z,y=1.303)=>{
  insert((x+X)/2,(z+Z)/2,outerFence,[x,z,X,Z,y],Math.hypot(x-X,z-Z)/2)
  g?.wall(x,z,X,Z,.061,1)
 }
 for(let i=1;i<edge.length;i++){
  const [a,x0]=edge[i-1],[A,x1]=edge[i]
  if(a===A){
   if(d<0&&a>eastRamp.at(-1)[0])gate(x0,a,x1,A)
   continue
  }
  const list=[a,A]
  if(d>0)for(const [t] of forecourt)if(t>a&&t<A)list.push(t)
  const n=ceil((A-a)/4.482)
  for(let j=1;j<n;j++)list.push(mix(a,A,j/n))
  list.sort((p,q)=>p-q)
  for(let j=1;j<list.length;j++){
   const z=list[j-1],Z=list[j],mid=(z+Z)/2
   const x=mix(x0,x1,(z-a)/(A-a)),X=mix(x0,x1,(Z-a)/(A-a))
   const lip=t=>track(t,d,true)-1.81*d
   const apron=d===1&&(mid<end||mid>southApron[0][0])
   insert((x+X)/2,mid,platformBand,[lip(z),lip(Z),x,X,z,Z,d,apron],apron?12:7)
  }
  if(d<0&&(A<=eastRamp[0][0]||a>=eastRamp[1][0]&&A<=eastRamp[2][0]||a>=eastRamp.at(-1)[0]))gate(x0,a,x1,A)
 }
 if(d<0)gate(-187.94,calStart,edge[0][1],calStart)
 gate(track(calEnd,d,true)-2.357*d,calEnd,edge.at(-1)[1],calEnd,1.522)
}

// The diagonal gutter meets the western ramp straight after the
// accessible bays. Its two kerb corners are shared by caltrainLot
// and the station walk in calUnderPlan, on different survey grids.
function gutter(b){
 const [z,x]=forecourt.at(-1)
 // The sidewalk is raised above the drain. The exposed sloping edge
 // closes the full depth beneath the landing, including at eye level.
 b.quad([x,.455,z],[-208.97,.139,2562.758],[-208.97,.102,2562.758],[x,.102,z],
  0x998f7e,M.CONCRETE,[-.656,0,-.755])
 b.quad([-203.34,.131,2557.32],[-208.97,.131,2562.76],[-208.906,.136,2562.805],[x+.083,.136,z],0xaaa398,M.CONCRETE,up)
}
export function calStation(insert,world,track){
 insert(-206.24,2560.42,gutter,null,5)
 calDepot(insert,world)
 caltrainAccess(insert,world)
 caltrainVerge(insert,world?.nav)
 calFurniture(insert,world,track)
 calMarkings(insert)
 for(const d of [-1,1]){
  for(const pair of calPosts){
   const z=pair[d>0?0:1],x=calPost(track,z,d)
   const portal=pair[0]===pair[1]&&(z<2080||z>=2811)?abs(calPost(track,z,-d)-x)/2:0
   insert(x,z,cantilever,[x,z,track(z,d,true),d,portal],8)
  }
  const z=(d>0?2415.1:2414.77)+calOffset,x=track(z,d,true)-d*3.167
  insert(x,z,signal,[x,z,d],1)
  world?.nav?.disc(x,z,.3,1)
  platformGeometry(insert,world,track,d)
 }
}
