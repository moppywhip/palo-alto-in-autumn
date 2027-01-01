// The paired track centrelines use observed points from the OSM Peninsula
// Subdivision ways. Stations, rail vehicles and collision query this same curve.
import {westJoin,eastJoin} from './stationPlan.js'
import {Frame,segment,up} from './mesh.js'
import {M,abs,min,max,mix,clamp,hypot,pi,atan2,rail,smooth,cos,sin,round} from './palette.js'
import {nextNorth,nextSouth,calStart,calEnd,calPlatform,calLip,calApron,calPosts,calPost} from './caltrainPlan.js'
import {churchillCrossing} from './caltrainCrossing.js'
import {northLimit,southLimit,churchillWalls,churchillX,churchillZ} from './caltrainChurchill.js'
import {calStation,calFence,stationTie,domes} from './caltrainStation.js'
import {oregonCrossing,oregonWalls} from './caltrainOregon.js'
import {conductor,paloMasts,paloElectrification} from './caltrainMasts.js'
import {lineRise,lineLandscape,beyondWestFence,southToe,overhead,wireEnd} from './caltrainCorridor.js'
const north=[[-687.4,-192.08],[-614.97,-191.99],[-602.66,-192.35],[-595.51,-191.99],[-561.78,-192.77],[-520.72,-193.99],[-443.45,-198.72],[-413.82,-200.92],[-370.42,-204.01],[-326.16,-206.72],[-271.7,-209.49],[-231.01,-210.14],[-181.69,-210.94],[-125.82,-210.92],[-81.24,-210.91],[0.08,-210.85],[171.06,-210.96],[235.88,-209.9],[303.09,-206.29],[391.2,-200.81],[458.71,-196.71],[507.3,-193.77],[554.25,-192.82],[616.36,-191.8],[703.39,-192.14],[814.02,-192.56],[871.12,-192.6],[890.73,-192.04],[1810,-192.07]]
const south=[[-687.38,-196.13],[-618.18,-195.95],[-606.85,-196.3],[-599.88,-196.13],[-523.44,-199.91],[-443.67,-207.08],[-415.12,-209.79],[-372.64,-213.73],[-327.63,-217.54],[-270.83,-220.96],[-231.13,-221.56],[-181.13,-222.31],[-125.65,-222.32],[-80.87,-222.32],[0.27,-222.63],[67.54,-222.55],[171.36,-222.42],[236.3,-220.93],[303.73,-216.46],[392.19,-209.26],[458.81,-204.03],[507.32,-200.13],[563.19,-197.93],[615.85,-196.19],[703.37,-196.14],[814,-196.08],[871.17,-196.05],[888.08,-196.06],[1810,-196.13]]
function measuredX(z,d,list=d>0?south:north){
 let n=list.length
 let lo=0,hi=n-1
 if(z<=list[lo][0])return list[lo][1]
 if(z>=list[hi][0])return list[hi][1]
 while(hi-lo>1){
  let j=(hi+lo)>>1
  if(z>=list[j][0])lo=j;else hi=j
 }
 const [a,x]=list[lo],[b,y]=list[hi]
 let s=(z-a)/(b-a)
 let A=list[max(0,lo-1)],B=list[min(n-1,hi+1)]
 const start=(b-a)*(y-A[1])/(b-A[0]),end=(b-a)*(B[1]-x)/(B[0]-a)
 return mix(x,y,s*s*(3-2*s))+s*(1-s)*((1-s)*start-s*end)
}
// Remove the small digitisation kinks at survey hand-offs. Symmetric
// 36 m smoothing also gives the two bogies a consistent arc through curves.
const lines=[-1,1].map(d=>Array.from({length:668},(_,i)=>{
 let sum=0
 for(let j=-9;j<=9;j++)sum+=measuredX(i*4-768+j*2,d)*(10-abs(j))
 return sum/100
}))
let southernLines
function continueTracks(){
 // Use the same 4 m table and 36 m averaging kernel south of Churchill.
 // At the crossing itself both stages share the same rubber panels.
 southernLines=[nextNorth,nextSouth].map((points,n)=>{
  const d=n?1:-1,list=(n?south:north).slice(-2,-1).concat(points)
  return Array.from({length:429},(_,i)=>{
   const z=1412+4*i
   let sum=0
   for(let j=-9;j<=9;j++)sum+=measuredX(z+j*2,d,list)*(10-abs(j))
   return mix(trackX(z,d),sum*.01,smooth(1412,1516,z))
  })
 })
}
export function trackX(z,d,extended=false){
 if(extended&&z>1412){
  if(!southernLines)continueTracks()
  const p=southernLines[d===1?1:0],a=min(.25*z-353,p.length-1.001),i=Math.floor(a)
  return mix(p[i],p[i+1],a-i)
 }
 const p=lines[d===1?1:0],a=clamp(.25*z+192,0,p.length-1.001),i=Math.floor(a)
 return mix(p[i],p[i+1],a-i)
}
// The two rail lines run on fill here. Relative to the arterial on
// the east the rails sit about 2.3 m higher at Homer. Keep the station
// straight and the crest level across the two pairs of light wells.
export const railRise=(z,extended=false)=>extended&&z>=southLimit?lineRise(z):z<=157||z>=682?0:2.236*smooth(157,381,z)*smooth(682,452,z)
export const trackCenter=(z,extended=false)=>(trackX(z,-1,extended)+trackX(z,1,extended))*.5
export const platform=z=>z>=-144&&z<84
export const border=(z,d,extended=false)=>trackX(z,d,extended)-d*(extended&&calPlatform(z)?1.81:platform(z)?1.971:2.34)
export const railZone=(x,z,extra=0,data)=>x<-180&&x>-251&&x>border(z,1,data?.oldPaloAlto)-extra&&x<border(z,-1,data?.oldPaloAlto)+extra
function platformLip(z,d){
 if(d===1){
  if(z< -53.068)return -226.969
  if(z>=55.262)return -228.746
  return westJoin
 }
 return eastJoin
}
export const platformGrade=(x,z,data)=>{
 if(data?.oldPaloAlto&&calPlatform(z)){
  if(x< -194&&x<border(z,1,true)+.04)return x>=calLip(z,1)?.455:calApron(x,z)
  if(x> -194&&x>border(z,-1,true)-.04&&x<=calLip(z,-1))return .455
  return 0
 }
 if(!platform(z)||x>=-200||x<=-234)return 0
 for(let d of [-1,1]){
  let gap=d*(trackX(z,d)-x)
  if(gap>1.706&&d*(x-platformLip(z,d))>=0)return .455
 }
 return 0
}
// The avenue crosses at an acute angle. The crossing panels and each
// fence end therefore have different lengths at the two tracks.
export const crossX=-194.236,crossZ=-600.36,tilt=20.46/19.08
export const streetFactor=1/hypot(1,tilt)
export const crossAxis=x=>crossZ+(x-crossX)*tilt
export const crossSide=(x,z)=>(z-crossAxis(x))*streetFactor
function endAt(d,s){
 let z=crossZ
 for(let i=0;i<5;i++)z=crossAxis(border(z,d))+s*7.976/streetFactor
 return z
}
const gates=[-1,1].map(d=>[endAt(d,-1),endAt(d,1)])
export const crossingGap=d=>gates[d===1?1:0]
export const gatePost=d=>{
 let x=crossX+6.214*d
 return [x,crossAxis(x)-d*5.52/streetFactor]
}
export function crossHeight(x,z){
 if(z< -625||z> -575||x< -206||x> -182)return null
 let off=abs(crossSide(x,z))
 if(off>7.945)return null
 let delta=abs(x-crossX)
 if(delta>8.402)return null
 let t=clamp((delta-4.235)/4.167)
 return mix(.307,off>5.41?.144:.002,t)
}
// Seconds from passage of the train centre. The station dwell is at
// 6 s / 81 s, with 18.5 s of accelerating and dwelling offset. Leave
// enough time after the rear cab clears for both arms to lift.
export const servicePeriod=207
export function crossingPhase(time){
 const phase=d=>time-d-servicePeriod*Math.floor((time-d+24)/servicePeriod)
 return min(phase(127),phase(167))
}
export function gateClosed(time){
 let t=crossingPhase(time)
 return t>=-17.92&&t<=10.593
}
export function holdRail(p,x,z){
 if(z> -578||z< -623||p.below||abs(x-crossX)>6.972||abs(crossSide(x,z))>8.49)return false
 const gap=abs(p.x-crossX)
 return gap>=6.208&&abs(x-crossX)<gap
}
// Continue the surveyed crown above the overhead wiring. Below it the
// nearest rail determines a single tangent plane, shared by all tree
// meshes, the moving shadows and their reflections. Leave the cached
// building clearances intact so even an older survey gets the same rule.
export function railClearance(t,walls){
 const [x,z]=t
 if(x< -247||x> -166||z< -623||z>3108)return walls
 const d=x<trackCenter(z,true)?1:-1
 const radius=t[4],reach=radius*1.392+.24+hypot(t[8]?.[1]||0,t[8]?.[2]||0)*.01
 const gap=(trackX(z,d,true)-x)*d
 if(gap>reach+2.44||gap<2.16)return walls
 const span=max(4,radius)
 const slope=(trackX(z+span,d,true)-trackX(z-span,d,true))/(span*2)
 const nx=d/hypot(1,slope),nz=-nx*slope,limit=gap*abs(nx)-2.338
 const rail=[nx,nz,max(limit,(t[5]||.28)*.71),railRise(z,true)+8.146]
 if(!walls?.length)return rail
 // Do not displace either close wall for a distant rail. When a third
 // plane is needed, keep the two nearest obstructions.
 if(walls.length===8&&limit>max(walls[2],walls[6]))return walls
 const j=walls.length===8&&walls[6]<walls[2]?4:0
 return rail.concat(walls.slice(j,j+4))
}
export const clearRail=data=>{
 data.t=data.t.filter(([x,z,,,,diameter])=>{
  if(railZone(x,z,2.162,data))return data.oldPaloAlto&&beyondWestFence(x,z,diameter*.53)
  return !(platform(z)&&x< -201&&x> -233)&&!(data.oldPaloAlto&&calPlatform(z)&&x> -210&&x< -183.3)
 })
}
export function railWalls(g){
 const extended=!!g.city?.oldPaloAlto
 if(extended){
  for(const {x,z} of paloMasts(trackX).masts)g.disc(x,z,.356,1)
 }else for(let z=-1020;z<=1659;z+=36){
  if(z>=1394&&z<=1416||z>=-620&&z<=-579||z>=-721&&z<=-681)continue
  for(let d of [-1,1]){
   const off=z>366&&z<462?2.055:d===1?(platform(z)?3.747:3.254):(platform(z)?3.619:3.275)
   g.disc(trackX(z,d,extended)-off*d,z,.323,1)
  }
 }
 if(extended)for(const pair of calPosts)for(const d of [-1,1]){
  const z=pair[d>0?0:1]
  if(z<2720)g.disc(calPost(trackX,z,d),z,.271,1)
 }
 if(extended){churchillWalls(g);oregonWalls(g)}
 const continuation=extended?[[southLimit,calStart],[calStart,calEnd],[calEnd,2740]]:[[1409.7,1650]]
 for(let d of [-1,1])for(let [start,end] of [[-1020,crossingGap(d)[0]],[crossingGap(d)[1],extended?northLimit:1398.1],...continuation]){
  for(let z=start;z<end;z+=9){
   const Z=min(z+9,end)
   const edge=t=>border(t+(t===start?.001:t===end?-.001:0),d,extended)
   g.wall(extended?edge(z):border(z,d),z,extended?edge(Z):border(Z,d),Z,.088,1)
   g.barriers[g.barriers.length-1].track=true
  }
 }
}
const steel=0x77695a,trim=0x46413d,old=0x514537
// Center barrier opposite the depot. The upper band is made of
// circular medallions welded between two horizontal steel bars.
function centerFence(b,z0,z1,l){
 const metal=0x333936
 const f=segment(b,trackCenter(z0),z0,trackCenter(z1),z1),len=f.len
 if(l===0){
  f.front(0,.934,0,len,1.472,metal,M.FENCE,[0,0,len*.52,.808])
  f.box(0,1.706,0,len,.041,.054,metal,M.METAL)
  return
 }
 const n=Math.max(1,round(len/2.723)),w=len/n
 for(const [h,H]of [[.26,.04],[1.436,.034],[1.697,.046]])f.box(0,h,0,len,H,.046,metal,M.METAL)
 for(let j=0;j<n;j++){
  const a=-len/2+j*w
  f.box(a,.934,0,.073,1.663,.079,metal,M.METAL)
  f.box(a,1.778,0,.079,.023,.085,0x454a44,M.METAL)
  const m=Math.max(1,round((w-.076)/.242)),dx=(w-.076)/m
  for(let i=0;i<m;i++){
   const x=a+.038+(i+.5)*dx
   for(let s of [-.25,.25])f.box(x+s*dx,.847,0,.021,1.159,.023,metal,M.METAL,15)
   // Single sheet for the face of each hoop. Catch a highlight at
   // the top and at the inside of the foot as it turns in the sun.
   const k=l===2?14:9
   let p=f.p(x+dx*.496,1.565,0),q=f.p(x+dx*.496-.015,1.565,0)
   for(let h=1;h<=k;h++){
    const t=2*pi*h/k,c=cos(t),s=sin(t)
    const u=f.p(x+dx*.496*c,1.565+.119*s,0)
    const v=f.p(x+(dx*.496-.015)*c,1.565+.104*s,0)
    b.quad(p,u,v,q,abs(s)>.84?0x424843:metal,M.METAL,[-f.v,0,f.u])
    p=u;q=v
   }
  }
 }
}
function deck(b,z0,z1,l,extended,oregon){
 const g=z=>[trackX(z,1,extended),.126,z],h=z=>[trackX(z,-1,extended),.126,z]
 if(z0<408||z1>426)b.quad(g(z0),g(z1),h(z1),h(z0),0x7a7165,M.GRAVEL,up)
 if(platform(z0))centerFence(b,z0,z1,l)
 if(extended&&z0>=2440.58&&z1<=2705.4)calFence(b,trackCenter(z0,true),z0,trackCenter(z1,true),z1,l)
 for(let d of [-1,1]){
  let x0=trackX(z0,d,extended),x1=trackX(z1,d,extended)
  const f=segment(b,x0,z0,x1,z1),w=f.len+.036
  let z=(z0+z1)*.5
  const [first,last]=crossingGap(d)
  const on=platform(z),crossing=(extended?z>northLimit&&z<southLimit:z>1398&&z<1410)||z>first&&z<last
  const atStation=extended&&(on||calPlatform(z))
  f.flat(0,.132,0,w,4.16,atStation?0x686562:0x837c73,M.GRAVEL)
  if(l)for(let x=-f.len*.5+.327;x<f.len*.5;x+=.6667){
   if(atStation)stationTie(f,x,z,l)
   else f.box(x,.158,0,.227,.102,2.697,0x73695e,M.CONCRETE,19)
  }
  for(let t of [-.7175,.7175]){
   f.box(0,.24,t,w,.119,.084,old,M.METAL,31)
   f.flat(0,.302,t,w,.086,0x999fa5,M.CHROME)
   if(l===2)f.box(0,.205,t,w,.041,.137,steel,M.METAL,31)
  }
  conductor(b,[x0,6.31,z0],[x1,6.31,z1],.012,0x413d35)
  if(!extended||z>wireEnd)conductor(b,[x0,7.25,z0],[x1,7.25,z1],.012,0x413d35)
  if(on){
   const a=x0-1.81*d,c=x1-1.81*d
   const A=platformLip(z0+.001,d),C=platformLip(z1-.001,d)
   const u=[a,.455,z0],v=[c,.455,z1],o=[A,.455,z0],p=[C,.455,z1]
   b.quad(u,v,p,o,0xb3aa9d,M.CONCRETE,up,[z0/4.22,a/4.22,z1/4.22,A/4.22])
   b.quad(u,v,[c,.107,z1],[a,.107,z0],0x897c6f,M.CONCRETE,[d,0,0])
   b.quad(o,p,[C,.107,z1],[A,.107,z0],0x958c80,M.CONCRETE,[-d,0,0])
   f.flat(0,.461,d*2.177,w,.656,0xe6b438,M.STONE)
   f.flat(0,.461,d*2.806,w,.102,0xe4b13a,M.WHITELINE)
   if(l===2){
    const pieces=max(1,round(w/.94)),span=w/pieces,uv=domes()
    for(let j=0;j<pieces;j++)f.flat(-w/2+(j+.5)*span,.464,d*2.177,span,.627,0xffffff,M.SIGN,uv)
   }
  }else if(!(extended&&(calPlatform(z)||z>=southLimit&&z<southToe||oregon&&z>=calEnd))&&!crossing&&l&&(z> -687||z< -717)&&(z<366||z>462)&&(d<0||z<84||z>1398)){
   const off=d*2.336
   f.box(0,.248,off,w,.207,.213,0xa2a093,M.CONCRETE)
   // Chain link meets at the joint. Extending it with the continuous
   // rails doubles the mesh and produces a shimmering vertical stripe.
   f.front(0,1.298,off,f.len,1.906,0x666961,M.FENCE,
    extended?[64,0,64+f.len/2.22,1.906/2.28]:[0,0,f.len*.512,.756])
   f.box(0,2.271,off,w,.055,.047,rail,M.METAL)
   for(let x of [-.472,0])f.box(x*w,1.318,off,.072,2,.073,rail,M.METAL)
  }
  if(!extended&&crossing&&z>0){
   // Rail heads are flush with the rubber crossing surface.
   f.flat(0,.307,0,w,1.245,0x555854,M.ROAD)
   for(let s of [-1,1])f.flat(0,.307,1.403*s,w,1.16,0x555854,M.ROAD)
  }
 }
}
function catenary(b,z,l,extended){
 if(z>=1394&&z<=1416||z>=-620&&z<=-579||z>=-721&&z<=-681)return
 let left=trackX(z,1,extended),right=trackX(z,-1,extended),wide=platform(z)
 const a=left-(wide?3.747:z>366&&z<462?2.055:3.254),k=right+(wide?3.619:z>366&&z<462?2.061:3.275)
 let q=new Frame(b,(a+k)/2,z)
 q.box(0,8.007,0,k-a+.219,.256,.213,steel,M.METAL)
 for(let s of [-1,1]){
  let w=s*(k-a)/2,x=trackX(z,-s,extended)-q.x
  q.box(w,4.128,0,.187,7.997,.203,steel,M.METAL)
  q.beam([w,6.198,0],[w-s*2.066,7.978,0],.103,.141,steel,M.METAL)
  q.box(x,7.115,0,.062,1.612,.067,trim,M.METAL)
  if(!l)continue
  q.box(w,.59,0,.568,.74,.588,0xaba599,M.CONCRETE)
  q.box(x,6.358,0,.524,.065,.074,trim,M.METAL)
  for(let j=0;j<7;j++)q.pole(x,0,7.366+j*.068,.042,.078,0x7f6c56,M.METAL,.068,7)
 }
}
export function trackLine(insert,data,world){
 const extended=!!data?.oldPaloAlto
 if(extended){
  calStation(insert,world,trackX)
  lineLandscape(insert,world,trackX)
  oregonCrossing(insert,world,trackX)
  paloElectrification(insert,trackX,railRise)
  overhead(insert,trackX)
  insert(churchillX-18,churchillZ,churchillCrossing,trackX,41)
 }
 const splits=extended?[northLimit,southLimit,2440.58,southToe,calStart,calEnd,2705.4,wireEnd]:[]
 for(let z=-1002;z<(extended?3110:1660);z+=36){
  const f=(b,t,l)=>{
   const first=b.vi
   for(let j=0;j<6;j++){
    const a=t-18+j*6,c=a+6
    const breaks=[a,-717,-687,-98.818,-53.068,55.262,56.093,...gates[0],...gates[1],...splits,c]
     .filter(q=>q>=a&&q<=c).sort((k,h)=>k-h)
    for(let k=1;k<breaks.length;k++)if(breaks[k]>breaks[k-1]+.002)deck(b,breaks[k-1],breaks[k],l,extended,data?.oregon)
   }
   if(!extended&&t<1660)catenary(b,t-18,l,false)
   // Warp the entire installed assembly, including sleepers, fences and
   // contact wire. Catenary uprights retain their vertical orientation.
   if(t+18>157&&t-18<682||extended&&t+18>southLimit&&t-18<southToe)
    for(let k=first*5;k<b.vi*5;k+=5)b.v[k+1]+=railRise(b.v[k+2],extended)
  }
  insert(trackCenter(z,extended),z,f,z,21)
 }
}
