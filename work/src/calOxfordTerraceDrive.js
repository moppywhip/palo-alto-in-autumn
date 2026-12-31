// El Camino lane into the below-grade parking deck. Keep the approach
// and driveway exactly on the ground cut at all levels of detail.
import {M,pi,mix} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bollard,wall} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {black,white,base,gray,bronze,steel,nickel,porcelain} from './calOxfordTerracePlan.js'
import {fullWall,pot,reveal,sconce,salon,lobby,run} from './calOxfordTerraceGlass.js'
import {service} from './calAshMasonry.js'
import {glass} from './display.js'

const a=48.478,b=55.533,back=-26.478,lip=6.937,entry=8.847,mid=(a+b)/2
// Survey returns under the aft opening fall approximately 19 cm
// per metre. Ease out into the level El Camino apron under the span.
const ramp=[
 [back,-3.369],[-25.371,-3.369],[-23.472,-3.019],[-20.452,-2.444],
 [-17.46,-1.89],[-14.518,-1.334],[-11.563,-.743],[-9.661,-.379],
 [-7.465,-.066],[-5.791,.062],[-4.288,.122],[-3.593,.146],[lip,.146],[entry,.146]
]
function level(z){
 for(let i=1;i<ramp.length;i++){
  const [v,h]=ramp[i]
  if(z>v)continue
  const [u,y]=ramp[i-1]
  return mix(y,h,(z-u)/(v-u))
 }
 return .146
}
export function driveGrade(q,x,z){
 const dx=x-q.x,dz=z-q.z,u=dx*q.u+dz*q.v
 if(u<a-.036||u>b+.036)return null
 const v=dz*q.u-dx*q.v
 return v<back||v>entry?null:level(v)
}
const paint=0xe7decb,rail=0x554e4a,ochre=0xe2b749
function panel(q,x,X,z,Z,c,m,offset=.0){
 q.b.quad(q.p(x,level(Z)+offset,Z),q.p(X,level(Z)+offset,Z),
   q.p(X,level(z)+offset,z),q.p(x,level(z)+offset,z),c,m)
}
function deck(q,l){
 for(let i=1;i<ramp.length;i++){
  const [z]=ramp[i-1],[Z]=ramp[i]
  panel(q,a-.015,b+.015,z,Z,0x8e8a82,M.CONCRETE)
  if(l&&z>=-21.276){
   const r=Math.ceil((Z-z)/1.927)
   for(let j=0;j<r;j++){
    const v=mix(z,Z,(j+.475)/r)
    panel(q,a,b,v,v+.029,0x6e6a65,M.MATTE,.006)
   }
  }
 }
 for(let d of [-8.87,1.008])for(let s of [-1,1]){
  const x=mid+s*1.756
  const p=(u,v)=>q.p(x+u*s,level(d+v*s)+.009,d+v*s)
  q.b.quad(p(-.128,.63),p(.128,.63),p(.128,-.473),p(-.128,-.473),paint,M.MATTE)
  q.b.tri(p(-.495,-.429),p(.495,-.429),p(0,-1.112),paint,M.MATTE)
 }
 panel(q,a+.093,mid,6.324,6.519,paint,M.MATTE,.009)
 if(l){
  const word=pic('College Terrace drive',194,97,(ctx,w,h)=>textFit(ctx,'STOP',w/2,h/2,w*.974,h*.921,'Narrow',705))
  q.sub(mid-1.761,4.523,pi).flat(0,.157,0,2.262,1.431,paint,M.SIGN,word)
  for(let x of [a+1.239,a+2.368,a+3.461,b-2.378,b-1.268])
   panel(q,x,x+.02,-3.626,8.805,0x716862,M.MATTE,.004)
 }
}
function shoulders(q,l){
 for(let s of [-1,1]){
  const x=mid+(b-a)*s*.5
  const curb=span(q,x,back,x,7.048)
  curb.box(-.031,-1.631,-s*.046,curb.len-.039,3.875,.244,0x958775,M.CONCRETE,31)
  const k=q.sub(x+.084*s,0)
  k.box(0,.245,3.103,.312,.169,7.636,ochre,M.MATTE,31)
  k.flat(.238*s,.154,4.103,.417,5.643,ochre,M.MATTE)
  k.box(0,.309,-7.043,.291,.378,12.808,gray,M.CONCRETE,31)
  if(l){
   k.box(0,.535,-7.043,.316,.085,12.871,nickel,M.METAL,31)
   for(let i=0;i<10;i++)k.box(0,.394,-.816-i*1.377,.327,.285,.025,0x675e56,M.METAL)
  }
 }
}
function portal(q,l){
 const c=0x8d8179,z=-3.833,h=3.772,a=span(q,46.678,z,56.982,-3.557)
 fullWall(a,9.407,c,0,a.len,.41,h)
 for(let x of [-3.341,-1.668,.054,1.788,3.493]){
  reveal(a,l,x,6.112,1.043,2.396,1,1,c)
  if(l){
   a.pipe([x,7.984,.021],[x,8.113,.532],.021,rail,M.METAL,.017,5,false)
   a.pole(x,.53,7.983,.143,.083,rail,M.METAL,.076,6)
   a.pole(x,.53,7.952,.034,.075,0xf9db92,M.GLOW,.074,7)
  }
 }
 const r=span(q,56.494,-10.813,46.957,-11.095)
 fullWall(r,9.423,c,0,r.len,.29,h)
 for(let x of [-3.551,-1.78,-.006,1.757,3.533])reveal(r,l,x,6.117,.962,2.278,1,1,c)
 q.box(mid,3.785,-7.331,10.013,.279,7.437,porcelain,M.STUCCO,32)
 q.box(mid,9.307,-7.347,9.883,.124,7.414,0x877f74,M.ROOF,16)
 for(let z of [-10.919,-3.781]){
  q.box(mid,3.724,z,8.497,.168,.249,bronze,M.METAL)
  if(l)for(let x of [49.381,54.554])q.box(x,3.58,z-.181,1.432,.106,.144,0xffefcc,M.GLOW)
 }
}
const gateZ=-21.89
function garage(q,l){
 const y=level(gateZ),gate=q.sub(mid,gateZ,0,y),w=b-a
 for(let s of [-1,1])gate.box(s*(w*.5-.13),1.499,0,.335,3.151,.442,base,M.CONCRETE,15)
 const width=w-.571,height=2.474
 gate.box(0,height+.314,0,width,.662,.468,gray,M.CONCRETE)
 if(l){
  gate.box(0,height+.267,.246,1.384,.294,.035,black,M.METAL)
  sign(gate,0,height+.268,.277,1.271,.222,'CLEARANCE',paint,'Sans',588,3)
  for(let s of [-1,1]){
   const r=gate.sub(s*.916,0)
   r.box(0,height+.285,.25,.172,.249,.069,rail,M.METAL)
   r.disk(0,height+.286,.291,.051,.054,0xcf461b,M.GLOW,8)
  }
 }
 for(let i=0,n=l?32:16;i<=n;i++)
  gate.box((i/n-.5)*width,height*.5,.073,.031,height,.041,rail,M.METAL,15)
 for(let y of [.062,.839,1.601,2.426])gate.box(0,y,.114,width,.056,.047,steel,M.METAL,45)
 gate.box(0,1.445,.154,.092,2.294,.072,gray,M.METAL)
 q.front(mid,-1.582,back-.071,w+.24,3.879,0x564f48,M.CONCRETE)
 q.box(mid,-.073,-24.247,w+.174,.461,4.685,0x857b6c,M.CONCRETE,47)
 for(let s of [-1,1])q.box(mid+s*3.276,-1.686,-24.331,.412,3.583,.622,0x7e7468,M.CONCRETE,15)
 if(!l)return
 for(let x of [49.427,52.001,54.628]){
  for(let i=1;i<4;i++)panel(q,x-.039,x+.039,ramp[i-1][0],ramp[i][0],0xbdb2a5,M.WHITELINE,.009)
  q.box(x,-.367,-23.643,1.358,.082,.127,0xf9edca,M.GLOW)
 }
 q.front(mid,-2.172,back-.054,w,.471,0x7d5c35,M.MATTE)
}
const tubs=[[57.082,2.194],[57.108,3.431],[57.175,4.713],[59.627,-2.672],[62.775,-2.503]]
export function garageLane(q,l,g){
 if(g){
  for(let x of [a,b])wall(g,q,x,back,x,7.114,.11)
  wall(g,q,a,gateZ,b,gateZ,.096)
  wall(g,q,a,back,b,back,.116)
  wall(g,q,46.58,7.072,47.052,-15.93,.1)
  wall(g,q,57.203,-3.39,57.138,-17.045,.112)
  wall(g,q,57.231,-3.346,63.429,-3.225,.081)
  bollard(g,q,55.936,-5.675,.19)
  g.rect(q,mid,(back+gateZ)/2,b-a,gateZ-back,.043)
  for(let [x,z] of tubs)bollard(g,q,x,z,.31)
  return
 }
 deck(q,l)
 shoulders(q,l)
 portal(q,l)
 garage(q,l)
 protective(q,l)
 westWall(q,l)
 eastWall(q,l)
 for(let [x,z] of tubs)pot(q.sub(x,z),l,z<0)
}
// The service door is part-way along the south return. A walk the
// width of the balcony connects here, away from the concrete slope.
function sill(r,l,x,y,w){
 const a=r.sub(x,.531,0,y)
 a.box(0,0,0,w,.208,1.167,rail,M.METAL)
 a.box(0,.939,.536,w+.065,.047,.069,steel,M.METAL)
 glass(a,0,w,.091,.96,.516,.517)
 for(let s of [-1,1]){
  const t=a.sub(s*w*.5,.027,pi*s*.5)
  t.box(0,.939,-.01,1.115,.049,.071,steel,M.METAL)
  t.box(.507*s,.514,-.019,.046,.897,.059,rail,M.METAL,15)
  if(l)glass(t,0,1.011,.091,.959,-.008,.429)
 }
}
function westWall(q,l){
 const p=span(q,46.611,7.078,47.009,-16.698)
 const c=0xc8b7a4
 fullWall(p,12.666,c,1.091)
 const x=-8.932
 for(let i of [-1,1])for(let y of [2.271,5.984])reveal(p,l,x+i*.811,y,1.056,2.28,1,1,c)
 reveal(p,l,x,10.44,1.999,1.853,2,1,c)
 reveal(p,l,x+3.901,10.347,1.116,2.118,1,1,c)
 sill(p,l,x,4.66,3.473)
 sill(p,l,x+3.902,9.155,1.631)
 for(let y of [6.262,10.351])reveal(p,l,9.328,y,1.433,2.168,2,1,c)
 const door=p.sub(-2.222,.004)
 service(door,l,0,.024,black,1.297,2.912)
 sconce(door,l,-1.208,2.206)
 for(let z of [-1.281,3.687])sconce(p,l,z,2.231)
 const plate=p.sub(-11.263,.055)
 plate.box(0,3.362,0,1.056,2.151,.173,rail,M.METAL)
 for(let k of [-1,1])plate.disk(0,3.361+.504*k,.106,.412,.409,white,M.MATTE,20)
 if(l){
  sign(plate,0,3.899,.122,.543,.612,'P',0x334878,'Serif',585)
  plate.box(0,2.849,.122,.489,.057,.019,black,M.METAL)
  for(let s of [-1,1])plate.beam([.053,2.849+s*.215,.136],[.263,2.849,.136],.062,.024,black,M.METAL)
  for(let y of [4.229,8.31,11.921])p.front(0,y,.01,p.len-.361,.015,0x978b81,M.MATTE)
 }
}
function eastWall(q,l){
 const c=porcelain
 const p=span(q,57.163,-17.001,57.257,-3.355)
 fullWall(p,9.626,c,1.651)
 for(let y of [1.773,6.142])for(let x of [-4.309,-2.413])reveal(p,l,x,y,1.276,2.086,1,1,c)
 if(l){
  sconce(p,l,4.232)
  for(let x of [-3.911,.106,3.695])p.box(x,3.138,.139,1.031,.126,.176,0xffe0b6,M.GLOW)
 }
 const side=span(q,57.216,-3.341,63.528,-3.279)
 fullWall(side,9.491,c,0,side.len,.341,6.562)
 run(side,l,[[-1.136,1.639]],6.562,c)
 const entry=side.sub(.251,.026)
 lobby(entry,l,2.806,6.593,2,'2100')
 for(let y of [3.782,5.129])entry.box(0,y,-.176,2.813,.064,.098,rail,M.METAL)
 entry.box(0,6.698,.007,3.506,.413,.321,gray,M.CONCRETE)
 for(let s of [-1,1])entry.box(s*1.566,3.376,.014,.321,6.539,.291,base,M.CONCRETE,29)
 if(l){
  salon(entry,l,3.839,6.543,3.747,0xb1a197)
  entry.box(0,4.127,-2.164,3.82,.251,3.042,gray,M.CONCRETE)
  service(entry,l,-.16,-3.729,0x4d433b,1.761,2.37)
 }
 const sidewall=span(q,63.366,-3.506,63.271,2.376)
 fullWall(sidewall,9.637,0xc6b9a9,3.616)
 reveal(sidewall,l,-1.121,6.05,1.946,2.113,2,1,c)
 if(l)for(let y=.831;y<8.512;y+=.942)sidewall.front(0,y,.042,sidewall.len-.227,.016,0x746957)
}
function protective(q,l){
 // The rear stretch is open to the sky. Low masonry is topped with
 // round brown rails, including the opening behind the grating.
 for(let s of [-1,1]){
  const x=mid+s*3.635
  q.box(x,.449,-19.735,.239,.621,13.719,0xae9f8e,M.CONCRETE,31)
  q.box(x,.762,-19.741,.27,.074,13.769,0xdccab0,M.METAL)
  for(let y of [1.194,1.029])q.pipe([x,y,-26.444],[x,y,-5.11],.046,rail,M.METAL,.046,7,false)
  const col=13
  for(let i=0;i<=col;i++){
   const z=-26.413+i*21.335/col
   q.pole(x,z,z< -13?.769:.507,z< -13?.431:.698,.039,rail,M.METAL,.037,6,false)
  }
 }
 q.box(55.912,1.94,-5.677,.362,3.714,.391,0xb7ab9a,M.STUCCO,15)
 q.box(mid,.701,back-.015,b-a+.351,1.144,.247,0x9d8d76,M.CONCRETE,31)
 if(l){
  const cap=q.sub(mid,-19.273)
  cap.pipe([-3.586,2.62,0],[3.564,2.62,0],.068,steel,M.METAL,.068,8,false)
  for(let s of [-1,1]){
   cap.pole(s*3.416,0,.314,2.444,.097,rail,M.METAL,.094,8)
   cap.pipe([s*1.319,2.649,0],[s*1.319,.818,0],.022,paint,M.METAL,.021,5,false)
   cap.box(.32*s,.822,.024,.446,.102,.141,0xcf6536,M.MATTE)
  }
  cap.pipe([-1.551,.821,0],[1.551,.821,0],.062,paint,M.METAL,.063,8)
 }
}
