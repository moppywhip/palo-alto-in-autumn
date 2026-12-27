import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'
import {roofArea} from './westEncMed.js'
import {paint} from './motors.js'
import {northEntryHedges} from './westEncArrival.js'

// At 711 the entry plane turns at the break between the rectangular
// suite wing and the El Camino wing. Its stair, return ramp and rails
// all use that same plane. The pool deck follows Wells.
const face=f=>f.sub(-112.047,-250.204,2.7247),west=f=>f.sub(-112.047,-250.204,1.154)
const stone=0xbea484,buff=0xd7be9e,shell=0xe2d4bc,almond=0xefe2cb
const wheat=0xd8c3a8,papyrus=0xb79b7e,fawn=0xb7a087,patina=0x847566
const pebble=0xbfa58f,ecru=0xe7d6ba,khaki=0xb29578,courtyard=0xc4b4a0
const frame=0x484346,spandrel=0x5c5657,lamp=0xfce1a6,oldGold=0xbc995f,wood=0x614233
const pewter=0x635d58,pergola=0x735541,claret=0x7b2e30,shrub=0x6c7839,soil=0x634731
const site=[-112.047,-250.204,-105.448,-235.299,-95.281,-239.814,-77.481,-239.974,
 -77.5,-241.863,-74.818,-241.955,-74.914,-252.783,-77.615,-252.76,-77.668,-256.274,-99.3,-255.849]
const road=surface([-124.028,-257.545,-123.027,-257.546,-99.448,-258.427,-66.922,-259.221,-22.141,-260.361,-21.927,-269.161,-58.557,-268.194,-83.111,-267.663,-106.488,-266.998,-120.944,-266.644,-126.084,-266.522,-127.783,-266.48],.134,0x777572,M.ROAD)
const apron=surface([-124.028,-257.545,-118.227,-257.756,-118.974,-266.731,-127.783,-266.48],.158,0x777572,M.ROAD)
const walk=surface([-122.911,-257.517,-122.143,-257.537,-99.448,-258.427,-66.922,-259.221,-66.855,-257.031,-74.317,-256.357,-74.225,-247.843,-76.374,-238.783,-94.566,-236.576,-107.02,-231.376,-111.143,-231.875,-115.918,-241.826,-119.248,-249.563,-121.021,-252.887,-122.667,-255.508],.155,courtyard,M.CONCRETE)
const terrace=surface([-74.499,-241.848,-74.101,-236.837,-95.663,-236.132,-105.516,-232.317,-106.769,-235.667,-95.694,-240.387,-77.763,-241.577],.167,0xbfb19a,M.CONCRETE)
const walls=[[-9.699,.803,.093,1.627],[-8.906,1.521,1.611,.084],[-8.058,2.161,.085,1.421],[-5.644,2.16,.089,1.391],[-2.392,1.508,6.611,.093],[-.867,.122,6.181,.086],[2.246,1.46,.132,2.79],[-.816,2.789,6.175,.086]]
const monument=p=>p.sub(3.227,3.654,-.173)
const floor=.743,landing=.449,lo=.155
const rampX=-3.941,turnX=.917,rampW=turnX-rampX
const RampWorld=face(village(null))
const stair=i=>floor-.147*i
const lilies=[[-108.27,-230.892,-104.646,-229.169,-99.935,-229.973,-96.034,-231.476,-92.718,-231.313],
 [-93.617,-231.491,-87.719,-231.088,-83.341,-230.008,-80.721,-228.736,-78.717,-226.434,-77.13,-223.53]]
const signs=[[-94.776,-257.739],[-86.85,-257.874]]
const up=(x,z)=>z<1.517
 ?floor+(landing-floor)*(x-rampX)/rampW
 :lo+(landing-lo)*(x-rampX)/rampW
export function clementHeight(x,z){
 let p=RampWorld,dx=x-p.x,dz=z-p.z
 if(abs(dx)<13&&abs(dz)<13){
  const X=dx*p.u+dz*p.v,Z=dz*p.u-dx*p.v
  if(X>-9.733&&X<2.271&&Z>-.031&&Z<2.809){
   if(X<rampX){
    if(Z<=1.517)return floor
    if(X>=-8.116&&X<=-5.59&&Z<2.748)return stair(1+((Z-1.517)/.411|0))
   }else if(X>turnX)return landing
   else if(Z>.072)return up(X,Z)
  }
 }
 return terrace.at(x,z)??walk.at(x,z)??apron.at(x,z)??road.at(x,z)
}
export const clementCars=drive([
 [-95.879,-259.579,-.024,1,paint[4]],[-89.078,-259.747,pi-.021,3,paint[15]],
 [-72.948,-260.193,-.038,0,paint[2]],[-38.349,-261.173,-.029,2,paint[1]]
],road.y)
export function clementFoot(g,r){
 if(r[0]!==59172)return false
 const f=village(null),p=face(f),q=west(f)
 g.poly(villagePolygon(site),.113)
 driverFoot(g,clementCars)
 for(let [x,z,w,d]of walls)g.rect(p,x,z,w,d,.036)
 g.rect(monument(p),0,0,3.025,.447)
 g.rect(q,8.163,2.663,14.099,5.556)
 for(let [x,z]of signs)g.post(f,x,z,.077)
 g.rect(f,-87.721,-237.017,15.391,1.154)
 g.rect(f,-86.702,-239.014,18.177,2.218)
 for(let h of northEntryHedges.concat(lilies))visit(f,h,(p,w)=>g.rect(p,0,0,w,.793),true)
 return true
}
export function clementGuests(dine,stand){
 let f=village(null),p=face(f),q=west(f)
 stand(p.sub(-9.286,.866,.345),25)
 stand(p.sub(-4.817,.683,-2.578),32)
 stand(p.sub(-9.994,3.377,.451),21)
 stand(p.sub(-10.879,2.799,-2.226),35)
 stand(f.sub(-91.247,-257.719,1.598),23)
 for(let [x,z,a,k]of [[7.135,1.428,0,20],[7.127,3.108,pi,27],[10.932,3.107,pi,23]])dine(q.sub(x,z,a,.722),k)
}
function guard(p,x,y,z,X,Y,Z,l){
 const n=max(1,ceil(hypot(X-x,Z-z)/1.391))
 for(let h of [0,.499])p.pipe([x,y+.914-h,z],[X,Y+.914-h,Z],h===0?.027:.018,pewter,M.METAL)
 for(let i=0;i<=n;i++)p.pole(x+(X-x)*i/n,z+(Z-z)*i/n,y+(Y-y)*i/n-.04,.966,.025,pewter,M.METAL)
}
function stairs(p,l){
 p.box(-6.835,floor*.5,.697,5.788,floor,1.634,buff,M.TRAVERTINE)
 for(let i=0;i<3;i++){
  let h=stair(i+1),z=1.517+.411*(i+.5)
  p.box(-6.849,h*.5,z,2.52,h,.411,stone,M.STONE)
  p.box(-6.849,h-.017,z+.011,2.523,.038,.416,buff,M.TRAVERTINE)
 }
 for(let x of [-8.066,-5.635]){
  guard(p,x,.746,1.471,x,.285,2.797,l)
  p.box(x,.215,2.122,.146,.23,1.391,stone,M.STONE)
 }
 guard(p,-9.701,floor,.028,-9.701,floor,1.522,l)
 guard(p,-9.701,floor,1.528,-8.061,floor,1.528,l)
 guard(p,-5.636,floor,1.513,rampX,floor,1.513,l)
 const slab=(z,Z,y,Y)=>{
  p.b.quad(p.p(rampX,y,Z),p.p(turnX,Y,Z),p.p(turnX,Y,z),p.p(rampX,y,z),buff,M.STONE)
  p.b.quad(p.p(rampX,.108,Z),p.p(turnX,.108,Z),p.p(turnX,Y,Z),p.p(rampX,y,Z),stone,M.TRAVERTINE)
  p.b.quad(p.p(turnX,.108,z),p.p(rampX,.108,z),p.p(rampX,y,z),p.p(turnX,Y,z),khaki,M.TRAVERTINE)
 }
 slab(.059,1.518,floor,landing)
 slab(1.519,2.803,lo,landing)
 p.box(1.594,landing*.5,1.438,1.358,landing,2.748,stone,M.TRAVERTINE)
 for(let z of [.129,1.492])guard(p,rampX,floor,z,turnX,landing,z,l)
 for(let z of [1.563,2.792])guard(p,rampX,lo,z,turnX,landing,z,l)
 for(let z of [.117,2.794])guard(p,turnX,landing,z,2.255,landing,z,l)
 guard(p,2.25,landing,.128,2.25,landing,2.793,l)
 if(l){
  for(let x of [-10.453,-11.243,-12.001,-12.698]){
   bush(p,x,.176,.512,.383,.57,shrub,rng(round(x*36)),l)
  }
  for(let i=0;i<5;i++){
   let x=-3.932+i*1.239
   p.box(x,.209,2.994,.228,.132,.234,pewter,M.METAL)
   p.pipe([x,.265,2.981],[x,.426,3.069],.061,bronze,M.METAL,.084,9)
   p.pipe([x,.421,3.065],[x,.451,3.084],.066,lamp,M.GLOW)
  }
 }
}
function nameplate(p,l){
 const q=monument(p),R=rng(711)
 q.box(0,.892,0,3.045,1.554,.461,papyrus,M.STUCCO)
 q.box(0,1.674,0,3.121,.116,.568,stone,M.TRAVERTINE)
 q.box(0,.971,.209,2.832,1.116,.122,almond,M.STUCCO)
 q.box(0,.227,.069,3.097,.188,.631,khaki,M.CONCRETE)
 for(let [s,y,w,h]of [['THE',1.279,.706,.262],['CLEMENT',.875,2.599,.468]]){
  sign(q,.021,y-.015,.274,w,h,s,0xa28c77,'Sans',660,7)
  sign(q,0,y,.312,w,h,s,wood,'Sans',669,7,false,true)
 }
 q.box(0,.179,.073,4.101,.068,1.735,soil,M.SOIL)
 for(let i=-5;i<=5;i++){
  bush(q,i*.391,.183,.713,.298,R.b(.23,.358),R.pick([shrub,0x596933,0x55662b]),R,l)
  if(l)tuft(q,i*.395,.179,.771,.33,.351,0xa2a85d,R)
 }
}


function bronzeRail(p,x,y,w,d,l){
 const q=p.sub(x,0,0,y)
 q.box(0,-.082,d*.453,w+.075,.129,d+.148,frame,M.METAL)
 for(let h of [.088,.956]){
  q.box(0,h,d,w+.088,.057,.049,pewter,M.METAL)
  for(let s of [-1,1])q.box(s*w*.5,h,d*.5,.054,.057,d+.069,pewter,M.METAL)
 }
 let n=l?ceil(w/.154):3
 for(let i=0;i<=n;i++)q.pole(w*(i/n-.5),d,.018,.943,i===0||i===n?.031:.017,frame,M.METAL,.016,5)
 for(let s of [-1,1]){
  q.beam([s*w*.375,-.076,d-.159],[s*w*.375,-.45,.13],.072,.065,frame,M.METAL)
  if(l)for(let j=1;j<=6;j++)q.pole(s*.5*w,d*j/7,.008,.939,.018,frame,M.METAL,.017,5)
 }
 if(l)for(let i=-2;i<=2;i++)q.box(i*w*.204,-.169,d*.409,.064,.089,d-.025,pewter,M.METAL)
}
function suite(p,x,w,l,i,balcony=false,upper=true){
 const n=w>1.627?2:1
 let q=p.sub(x,.037)
 q.box(0,7.369,.031,w+.031,6.151,.121,spandrel,M.METAL)
 for(let k=0;k<(upper?3:2);k++){
  const b=4.592+3.101*k,y=b+2.191
  let shade=(k+i*2)%5===3,clear=(k+i)%9===6
  pane(q,0,w-.132,b,y,n,frame,shade?M.BLINDS:M.WINDOW,l,.096,y-.535,.043,shade?0xa8acaa:clear?0x80999d:0x616c78)
  if(l){
   for(let s of [-1,1])q.box(s*(w*.5+.05),b+1.128,.039,.129,2.682,.191,k===2?fawn:shell,M.STUCCO)
   q.box(0,b-.058,.145,w+.072,.079,.183,frame,M.METAL)
   q.box(0,y+.078,.081,w+.081,.127,.172,k===2?papyrus:spandrel,M.METAL)
   if(!shade&&l>1)q.front(0,y-.183,.108,w-.203,.297,i%2?0x867966:0x9c948b,M.BLINDS)
   if(k<2)for(let j=0;j<n;j++){
    let a=((j+.5)/n-.5)*w
    q.front(a,y+.444,.116,w/n-.095,.39,frame,M.METAL)
    q.front(a,y+.444,.121,w/n-.159,.328,spandrel,M.METAL)
   }
  }
  if((k===1||k===2)&&balcony)bronzeRail(p,x,b-.076,w+.109,.931,l)
 }
}
function upperStoreys(p,w,l,i){
 const dip=i===9||i===8||i===0||i===1
 p.box(0,7.317,-.115,w+.088,6.342,.277,shell,M.STUCCO)
 p.box(0,12.248,-.107,w+.082,3.742,.267,fawn,M.STUCCO)
 p.box(0,4.175,.041,w+.166,.155,.344,pebble,M.TRAVERTINE)
 p.box(0,10.568,.075,w+.257,.161,.351,khaki,M.STONE)
 p.box(0,10.666,.126,w+.239,.055,.332,ecru,M.STONE)
 const crowns=(x,d,t)=>{
  p.box(x,t-.199,.038,d+.116,.397,.324,khaki,M.STUCCO)
  p.box(x,t-.102,.084,d+.178,.068,.445,papyrus,M.STUCCO)
  p.box(x,t+.018,.104,d+.211,.144,.567,stone,M.STUCCO)
  p.box(x,t+.12,.121,d+.259,.066,.595,buff,M.STONE)
 }
 if(dip&&w>5){
  crowns(0,w,14.089)
  for(let s of [-1,1]){
   let v=i===8?4.362:3.673
   crowns(s*(w-v)*.5,v,14.606)
   p.box(s*(w-v)*.5,14.197,-.063,v+.068,.308,.177,papyrus,M.STUCCO)
  }
 }else crowns(0,w,14.237)
 const sets={
  0:[[1.659,1.773],[5.553,2.563,1],[9.621,2.564,1],[14.299,2.372]],
  1:[[2.21,2.113],[5.568,1.931],[8.76,1.512]],
  2:[[1.954,2.471],[6.741,2.321,1],[11.364,2.352],[15.687,1.922]],
  5:[[2.034,1.641],[8.351,1.592]],
  8:[[1.981,1.831],[6.731,2.257,1],[10.588,2.257,1],[13.778,1.911],[17.33,1.937,1],[20.143,1.417]],
  9:[[1.622,1.812],[4.596,.873],[6.971,1.263],[9.334,.819],[11.902,1.887]]
 }
 if(sets[i])sets[i].forEach(([a,W,b],j)=>suite(p,a-w*.5,W,l,i+j,!!b))
 if(l&&w>4.664){
  let n=ceil(w/3.083)
  for(let j=1;j<n;j++)p.front(w*(j/n-.5),7.389,.028,.012,6.192,0xbcae9f)
  for(let y of [5.343,6.725,7.947,9.68])p.front(0,y,.03,w,.011,0xbaa894)
 }
}
function cladding(p,x,w,l,hi=false){
 if(w<.012)return
 p.box(x,2.124,-.079,w+.052,4.252,.226,stone,hi?M.TRAVERTINE:M.STUCCO)
 p.box(x,.36,.027,w+.094,.719,.136,papyrus,M.STONE)
 p.box(x,.783,.067,w+.163,.115,.196,khaki,M.STONE)
 if(l&&hi){
  const n=ceil(w/1.297),R=rng(round(w*71))
  for(let j=0;j<n;j++)for(let k=0;k<6;k++){
   const u=x+w*((j+.5)/n-.5)
   p.front(u,1.105+.539*k,.039,w/n-.009,.527,R.pick([0xc2a588,0xc9aa8a,0xc5a78c,0xc8ad92]),M.TRAVERTINE)
  }
  p.box(x,4.06,.014,w+.243,.111,.256,buff,M.TRAVERTINE)
 }
}
function lights(p,x,y,l){
 let v=p.sub(x,.162,0,y)
 v.box(0,0,0,.206,1.076,.121,pewter,M.METAL)
 v.box(0,0,.042,.168,.794,.136,lamp,M.GLOW)
 if(l){
  for(let j of [-1,0,1])v.box(j*.086,0,.137,.019,.909,.039,pewter,M.METAL)
  for(let h of [-.426,.426])v.box(0,h,.038,.231,.072,.194,bronze,M.METAL)
 }
}
function glassCanopy(p,l){
 let q=p.sub(-6.897,.024)
 for(let x of [-3.045,-1.524,0,1.523,3.047]){
  q.box(x,3.974,.903,.041,.152,1.953,pewter,M.METAL)
  q.beam([x,3.932,1.779],[x,3.704,.101],.051,.047,frame,M.METAL)
 }
 for(let z of [.153,1.029,1.844])q.box(0,3.978,z,6.397,.152,.053,pewter,M.METAL)
 for(let i=0;i<4;i++)q.box((i-1.5)*1.526,4.026,.955,1.5,.077,1.838,0x698188,M.GLASS)
 q.box(0,3.854,.268,5.205,.122,.55,wood,M.PLANK)
 for(let i=-2;i<=2;i++)q.pole(i*.969,.396,3.714,.109,.078,lamp,M.GLOW,.077,7)
}
function entryWall(p,l){
 let a=-9.577,b=-4.105,v=p.sub((a+b)*.5,0),w=b-a
 cladding(p,(-13.941+a)*.5,13.941+a,l,true)
 cladding(p,b*.5,-b,l,true)
 lights(p,-11.327,2.422,l)
 lights(p,-2.368,2.416,l)
 sign(p,-9.94,3.463,.069,.548,.331,'711',wood,'Sans',659,5,false,true)
 p.box(-9.845,1.483,.101,.172,.24,.125,frame,M.METAL)
 p.box(-9.847,1.486,.172,.096,.129,.034,silver,M.METAL)
 p.box(-11.065,.91,.108,.197,.121,.152,pewter,M.METAL)
 p.box(-10.713,.892,.109,.182,.19,.119,bronze,M.METAL)
 room(v,w,4.042,4.221,0xc8ac8b,0xc5b49b,0xe8d4b3,floor)
 entry(v,0,-.202,2.104,3.851,bronze,l,'',true,3.079,floor)
 for(let s of [-1,1]){
  glazing(v,s*1.941,1.588,floor,3.789,1,pewter,l,-.051,3.063,.065,.319)
  v.box(s*1.172,2.278,.017,.321,3.088,.504,stone,M.TRAVERTINE)
  v.box(s*2.683,2.265,.049,.124,3.354,.141,wood,M.METAL)
 }
 v.box(0,3.956,.043,w+.131,.374,.304,papyrus,M.TRAVERTINE)
 v.box(0,.368,.01,w+.026,.721,.265,stone,M.STONE)
 glassCanopy(p,l)
 if(l){
  v.flat(0,floor+.012,.446,2.154,.789,frame,M.FABRIC)
  v.box(0,2.227,-4.152,2.432,1.517,.097,wood,M.PLANK)
  for(let i=-1;i<2;i++)v.front(i*.732,2.549,-4.106,.706,.684,[0xc5904e,0xa76249,0xb67f5c][i+1],M.FABRIC)
  counter(v.sub(-.364,-2.659),2.788,1.772,.745,0x7c4d37,0xe1d0b1,M.PLANK,floor)
  tablet(v,-.871,-2.59,1.77,l)
  for(let x of [-.384,.483,1.371]){
   v.pole(x,-2.337,3.225,.876,.021,bronze,M.METAL)
   v.pole(x,-2.337,2.961,.355,.209,lamp,M.GLOW,.183,9)
  }
  pots(v,2.143,-1.208,rng(4498),l,1.316,0xc8a273,.748)
 }
}
function garage(p,w,l){
 let q=p.sub(-w*.5,0),x=1.084,W=5.624
 cladding(q,.515,x,l)
 cladding(q,(x+W+w)*.5,w-x-W,l)
 q.box(x+W*.5,3.838,-.046,W+.09,.691,.317,khaki,M.STONE)
 let r=q.sub(x+W*.5,-.028)
 room(r,W,3.591,3.013,0xc8b8a6,0x797871,0xb3aa97,.152)
 r.box(0,1.861,-2.94,W,3.472,.108,0x454442,M.METAL)
 for(let j=0;j<7;j++)r.box(0,2.95+j*.092,.034,W,.061,.109,frame,M.METAL)
 for(let s of [-1,1]){
  r.box(2.773*s,1.548,-.281,.114,2.84,.087,pewter,M.METAL)
  r.box(s*2.556,.669,-.899,.098,1.071,.095,oldGold,M.METAL)
 }
 if(l){
  r.flat(0,.172,-.799,4.273,1.366,0x7d7970,M.ROAD)
  for(let j=0;j<14;j++)r.box(0,.286+j*.193,-2.878,W-.101,.11,.047,0x676763,M.METAL)
 }
 for(let [u,k]of [[8.224,1.278],[16.498,1.73],[19.876,1.413]]){
  pane(q,u,k,1.441,3.524,1,frame,M.WINDOW,l,.093,3.017,.054,0x686973)
  q.box(u,1.369,.092,k+.169,.111,.218,buff,M.STONE)
  q.beam([u,3.491,.738],[u,3.672,.059],.063,k+.158,claret,M.FABRIC)
  q.box(u,3.422,.731,k+.158,.154,.065,claret,M.FABRIC)
 }
 for(let x of [10.751,13.258])q.box(x,2.025,.069,.154,3.86,.216,khaki,M.STUCCO)
 lights(q,11.959,2.381,l)
}


function outdoorDining(q,l){
 cladding(q,2.022,4.043,l,true)
 cladding(q,14.063,4.47,l,true)
 lights(q,1.142,2.508,l)
 lights(q,13.169,2.57,l)
 room(q.sub(7.939,-.071),7.834,4.144,3.736,0xc1a88a,0xd4c2a9,0xe2cfae,.714)
 glazing(q,7.937,7.88,.714,4.019,8,bronze,l,.041,3.215,.078,.481)
 q.box(7.921,.342,.058,7.906,.737,.38,stone,M.TRAVERTINE)
 q.box(8.146,.357,1.994,13.982,.718,4.044,buff,M.TRAVERTINE)
 q.box(8.153,.318,4.019,14.013,.591,.153,pebble,M.TRAVERTINE)
 q.box(8.143,.663,4.011,14.148,.103,.221,buff,M.STONE)
 for(let x of [1.288,14.905])q.box(x,.759,2,.26,.243,4.084,stone,M.STONE)
 for(let x of [4.524,11.69]){
  q.box(x,2.436,3.885,.368,3.573,.409,buff,M.TRAVERTINE)
  q.box(x,4.17,3.874,.405,.157,.447,pewter,M.METAL)
  q.box(x,4.251,2.991,.235,.178,5.401,pergola,M.PLANK)
 }
 for(let x of [6.303,8.1,9.879])q.box(x,4.285,2.994,.133,.106,5.316,pergola,M.PLANK)
 for(let z of [.421,3.644,4.046])q.box(8.107,4.148,z,7.771,.216,.143,pergola,M.PLANK)
 for(let j=0;j<13;j++)q.box(8.107,4.411,.661+.377*j,7.614,.111,.158,wood,M.PLANK)
 glazing(q,8.113,12.984,.721,1.742,11,pewter,l,4.011,0,.026,.288)
 for(let x of [1.529,14.699])glazing(q.sub(x,2.038,pi*.5),0,3.973,.717,1.728,3,pewter,l,.021,0,.031,.228)
 if(l){
  for(let x of [4.593,6.387,8.165,9.887,11.712]){
   q.pole(x,3.095,3.829,.357,.015,frame,M.METAL)
   q.pole(x,3.095,3.819,.062,.094,lamp,M.GLOW,.093,8)
  }
  for(let x of [2.281,13.727])pots(q,x,1.691,rng(round(x*231)),l,1.527,0xc19173,.718)
  for(let x of [5.314,7.135,9.112,10.932]){
   q.pole(x,2.262,.715,.081,.268,frame,M.METAL,.264,13)
   q.pole(x,2.262,.763,.641,.057,pewter,M.METAL)
   q.box(x,1.448,2.262,1.052,.069,.869,0xc4ae8a,M.PLANK)
   for(let s of [-1,1]){
    const p=q.sub(x,2.269+s*.83,s<0?0:pi,.719)
    p.box(0,.456,0,.569,.148,.528,0x72625a,M.FABRIC)
    p.box(0,.722,-.237,.552,.468,.087,0x776961,M.FABRIC)
    for(let t of [-1,1]){
     p.box(t*.263,.494,.011,.04,.271,.522,frame,M.METAL)
     for(let z of [-.181,.181])p.pole(t*.24,z,0,.422,.019,pewter,M.METAL)
    }
    if(l>1){
     p.pole(.213,.616,.779,.107,.039,paper,M.STONE,.046,7)
     p.pole(.213,.616,.891,.009,.037,wood,M.PLANK)
     p.pole(-.032,.573,.767,.025,.114,paper,M.STONE,.127,10)
    }
   }
   q.pole(x,2.268,1.487,.228,.072,0x9b8061,M.STONE,.042,8)
   q.ball(x,1.754,2.268,.103,0x94934f,M.SHRUB,.129,.089,7)
  }
  for(let j=0;j<6;j++){
   let x=4.548+1.37*j
   q.pole(x,-1.812,3.145,1.011,.022,bronze,M.METAL)
   q.pole(x,-1.812,2.983,.196,.211,lamp,M.GLOW,.092,9)
   q.box(x,1.375,-1.739,.92,.101,.85,wood,M.PLANK)
   q.pole(x,-1.739,.731,.662,.075,pewter,M.METAL)
  }
 }
 const R=rng(71112)
 q.box(8.284,.176,4.757,13.843,.109,1.14,soil,M.SOIL)
 for(let j=0;j<19;j++)bush(q,1.858+.715*j,.211,4.746,.557,R.b(.542,.836),R.pick([0x566634,0x617135,0x68742d]),R,l)
}
function back(f,l){
 const r=f.sub(-86.703,-239.972,-.0112)
 r.box(0,1.822,1.813,17.958,3.599,.259,papyrus,M.STUCCO)
 r.box(0,3.562,1.798,18.107,.144,.391,buff,M.STUCCO)
 for(let i=0;i<8;i++){
  let x=(i-3.5)*2.116
  r.box(x,1.975,1.958,1.966,2.237,.105,pewter,M.METAL)
  if(l)for(let j=0;j<13;j++)r.box(x,.948+.166*j,2.032,1.928,.083,.087,0x8c7a6c,M.METAL)
 }
 for(let x of [-8.894,8.811])r.box(x,1.761,.89,.176,3.563,1.752,stone,M.STUCCO)
 r.box(0,3.487,.891,17.613,.097,1.687,pewter,M.METAL)
 const R=rng(7113)
 f.box(-87.725,.206,-237.203,15.416,.106,1.262,soil,M.SOIL)
 for(let i=0;i<17;i++)bush(f,-94.849+.888*i,.244,-237.156,.603,R.b(.753,1.192),R.pick([0x44632f,0x576329,0x396037]),R,l)
}
function crown(f,l){
 roofArea(f,site,13.783,0xc8b7a1)
 const q=face(f).sub(-7.408,-3.848)
 q.box(0,16.668,0,2.992,5.863,3.198,khaki,M.STUCCO)
 q.box(0,19.437,0,3.115,.219,3.392,stone,M.STUCCO)
 q.box(0,19.607,0,3.202,.186,3.411,buff,M.STONE)
 q.box(0,17.447,1.814,2.608,.137,.774,frame,M.METAL)
 q.box(0,17.268,1.751,1.754,.13,.357,lamp,M.GLOW)
 q.box(0,15.21,1.622,2.131,3.113,.183,pewter,M.METAL)
 pane(q,0,1.913,13.778,16.652,2,frame,M.WINDOW,l,1.732,16.021,.058,0x8d8277)
 for(let [x,z,w,d,h]of [[-81.409,-247.38,6.736,12.794,17.487],[-76.089,-250.026,2.722,3.111,18.847],[-92.342,-244.945,6.144,2.559,16.657]]){
  f.box(x,(13.652+h)*.5,z,w,h-13.652,d,papyrus,M.STUCCO)
  f.box(x,h,z,w+.221,.162,d+.221,stone,M.STUCCO)
  f.box(x,h+.173,z,w+.182,.071,d+.171,patina,M.METAL)
  if(l){
   f.box(x,h-1.517,z+d*.5,w*.751,1.841,.126,pewter,M.METAL)
   for(let i=0;i<11;i++)f.box(x,h-2.305+.15*i,z+d*.5+.066,w*.777,.061,.053,patina,M.METAL)
  }
 }
 // A long pool with a light limestone edge and a row of cabanas.
 f.box(-91.473,14.148,-249.422,10.593,.707,4.131,buff,M.TRAVERTINE)
 f.box(-91.473,14.517,-249.422,10.012,.032,3.644,0x54a09f,M.GLASS)
 f.box(-91.473,14.486,-249.422,9.938,.021,3.599,0x65b2b2,M.STONE)
 for(let i=0;i<3;i++){
  let p=f.sub(-96.866+i*4.007,-253.498)
  for(let x of [-1.631,1.631])for(let z of [-1.261,1.261])p.pole(x,z,13.783,2.621,.053,pergola,M.PLANK)
  p.box(0,16.391,0,3.576,.113,2.939,ecru,M.FABRIC)
  if(l){
   for(let x of [-1.499,1.499])p.box(x,15.087,.04,.193,2.402,2.683,almond,M.FABRIC)
   for(let x of [-.567,.567]){
    p.box(x,14.229,.096,.851,.184,1.793,ecru,M.FABRIC)
    p.box(x,14.071,.096,.849,.118,1.789,pergola,M.PLANK)
   }
  }
 }
 const v=face(f)
 glazing(v,-6.912,6.614,14.093,15.141,6,pewter,l,-.228,0,.033,.361)
}


function sidewalk(f,l){
 road.draw(f.b)
 apron.draw(f.b)
 walk.draw(f.b)
 terrace.draw(f.b)
 const R=rng(5700)
 for(let h of northEntryHedges.concat(lilies))visit(f,h,(p,w)=>{
  const n=ceil(w/.843)
  p.flat(0,.112,0,w+.013,.997,soil,M.SOIL)
  for(let j=0;j<n;j++)bush(p,w*((j+.5)/n-.5),.119,R.b(-.041,.041),R.b(.508,.637),R.b(.498,.834),R.pick([0x485f2a,0x697938,0x546637]),R,l)
 },true)
 curb(f,[-122.719,-257.578,-99.448,-258.427,-88.2,-258.731],.198,0xc1b5a3,M.STONE,.128,true)
 curb(f,[-83.991,-258.824,-66.922,-259.221],.202,0xb7ae9f,M.CONCRETE,.115,true)
 for(let [x,z]of signs){
  let p=f.sub(x,z,pi-.031)
  p.pole(0,0,.155,2.43,.037,silver,M.METAL)
  p.box(0,2.297,0,.368,.526,.066,0x526990,M.METAL)
  if(l){
   p.ring(-.018,2.237,.045,.092,.091,.014,paper,M.METAL,12,.819,5.864)
   p.disk(-.037,2.436,.054,.03,.031,paper,M.METAL,8)
   p.box(-.037,2.355,.051,.023,.137,.032,paper,M.METAL)
   p.box(.011,2.324,.055,.115,.029,.016,paper,M.METAL)
   p.beam([.063,2.347,.057],[.118,2.201,.057],.023,.025,paper,M.METAL)
  }
 }
 if(!l)return
 const center=f.sub(-118.179,-262.951,-.0248)
 center.flat(1.821,.142,-1.899,.349,3.933,0xebe7df,M.WHITELINE)
 for(let j=1;j<24;j++)center.flat(j*4.149,.142,0,2.053,.053,0xe8c963,M.WHITELINE)
 for(let j=0;j<10;j++)f.flat(-121.037-.328*j,.168,-258.197-.841*j,2.792,.367,0xddd9d2,M.WHITELINE)
 for(let j=0;j<8;j++)f.flat(-121.441+.25*j,.165,-257.051,.186,.782,0xd5b267,M.AGGREGATE)
 for(let k=0;k<2;k++){
  let v=f.sub(-96.008+6.853*k,-259.616-.157*k,-.024)
  for(let s of [-1,1]){
   v.box(s*3.241,.143,.092,.082,.013,2.032,0x5689aa,M.WHITELINE)
   v.box(s*2.641,.143,-.929,1.238,.014,.078,0x5c85a4,M.WHITELINE)
  }
 }
 for(let i=0;i<13;i++)f.sub(-112.186+3.453*i,-257.442-.082*i,-.0249).flat(0,.161,0,.017,1.552,0xa59d91,M.CONCRETE)
}
function clement(f,l){
 sidewalk(f,l)
 visit(f,site,(p,w,i)=>{
  upperStoreys(p,w,l,i)
  if(i===0){outdoorDining(west(f),l);return}
  if(i===9){entryWall(face(f),l);return}
  if(i===8){garage(p,w,l);return}
  cladding(p,0,w,l,i===1)
  if(i===1){
   pane(p,0,w-2.049,.778,3.567,6,pewter,M.WINDOW,l,.048,3.051,.067,0x6c6f70)
   lights(p,-4.894,2.147,l)
   lights(p,4.884,2.154,l)
  }
  if(i===5){
   door(p,1.991,.042,1.121,2.643,pewter,l)
   p.box(1.966,2.711,.33,1.886,.097,.893,frame,M.METAL)
   pane(p,-1.095,3.615,1.049,3.219,3,frame,M.BLINDS,l,.129,2.511,.058,0x868885)
   if(l)for(let k=0;k<3;k++)p.box(-3.618+.312*k,1.213,.076,.255,.58,.268,patina,M.METAL)
  }
 })
 const p=face(f)
 stairs(p,l)
 nameplate(p,l)
 back(f,l)
 crown(f,l)
}
export const clementSite={59172(b,r,l){clement(village(b),l)}}

