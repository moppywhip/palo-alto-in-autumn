// The paired track centrelines use observed points from the OSM Peninsula
// Subdivision ways. Stations, rail vehicles and collision query this same curve.
import {Frame,segment,up} from './mesh.js'
import {M,abs,min,max,mix,clamp,hypot,pi,atan2,rail} from './palette.js'
const north=[[-687.4,-192.08],[-614.97,-191.99],[-602.66,-192.35],[-595.51,-191.99],[-561.78,-192.77],[-520.72,-193.99],[-443.45,-198.72],[-413.82,-200.92],[-370.42,-204.01],[-326.16,-206.72],[-271.7,-209.49],[-231.01,-210.14],[-181.69,-210.94],[-125.82,-210.92],[-81.24,-210.91],[0.08,-210.85],[171.06,-210.96],[235.88,-209.9],[303.09,-206.29],[391.2,-200.81],[458.71,-196.71],[507.3,-193.77],[554.25,-192.82],[616.36,-191.8],[703.39,-192.14],[814.02,-192.56],[871.12,-192.6],[890.73,-192.04],[1810,-192.07]]
const south=[[-687.38,-196.13],[-618.18,-195.95],[-606.85,-196.3],[-599.88,-196.13],[-523.44,-199.91],[-443.67,-207.08],[-415.12,-209.79],[-372.64,-213.73],[-327.63,-217.54],[-270.83,-220.96],[-231.13,-221.56],[-181.13,-222.31],[-125.65,-222.32],[-80.87,-222.32],[0.27,-222.63],[67.54,-222.55],[171.36,-222.42],[236.3,-220.93],[303.73,-216.46],[392.19,-209.26],[458.81,-204.03],[507.32,-200.13],[563.19,-197.93],[615.85,-196.19],[703.37,-196.14],[814,-196.08],[871.17,-196.05],[888.08,-196.06],[1810,-196.13]]
function measuredX(z,d){
 let list=d>0?south:north,n=list.length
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
export function trackX(z,d){
 const p=lines[d===1?1:0],a=clamp(.25*z+192,0,p.length-1.001),i=Math.floor(a)
 return mix(p[i],p[i+1],a-i)
}
export const trackCenter=z=>(trackX(z,-1)+trackX(z,1))*.5
export const platform=z=>z>=-144&&z<84
export const border=(z,d)=>trackX(z,d)-d*(platform(z)?1.971:2.34)
export const railZone=(x,z,extra=0)=>x<-180&&x>-251&&x>border(z,1)-extra&&x<border(z,-1)+extra
export const platformGrade=(x,z)=>{
 if(!platform(z)||x>=-200||x<=-234)return 0
 for(let d of [-1,1]){
  let gap=d*(trackX(z,d)-x)
  if(gap>1.706&&gap<(d===1?10.712:7.882))return .458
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
export const clearRail=data=>{
 data.t=data.t.filter(([x,z])=>!railZone(x,z,2.162)&&!(platform(z)&&x< -201&&x> -233))
}
export function railWalls(g){
 for(let z=-1020;z<1660;z+=36){
  if(z>=1394&&z<=1416||z>=-620&&z<=-579||z>=-721&&z<=-681)continue
  for(let d of [-1,1]){
   const off=d===1?(platform(z)?3.747:3.254):(platform(z)?3.619:3.275)
   g.disc(trackX(z,d)-off*d,z,.323,1)
  }
 }
 for(let d of [-1,1])for(let [start,end] of [[-1020,crossingGap(d)[0]],[crossingGap(d)[1],1398.1],[1409.7,1650]]){
  for(let z=start;z<end;z+=9){
   const Z=min(z+9,end)
   g.wall(border(z,d),z,border(Z,d),Z,.088,1)
   g.barriers[g.barriers.length-1].track=true
  }
 }
}
const steel=0x77695a,trim=0x46413d,old=0x514537
function deck(b,z0,z1,l){
 const g=z=>[trackX(z,1),.126,z],h=z=>[trackX(z,-1),.126,z]
 b.quad(g(z0),g(z1),h(z1),h(z0),0x7a7165,M.GRAVEL,up)
 if(platform(z0)){
  let gate=segment(b,trackCenter(z0),z0,trackCenter(z1),z1)
  gate.front(0,1.041,0,gate.len,1.833,0x5b5245,M.FENCE,[0,0,3.412,.93])
  if(l){
   gate.box(0,1.98,0,gate.len,.037,.046,trim,M.METAL)
   for(let a of [-.5,0])gate.box(a*gate.len,1.057,0,.089,1.913,.087,trim,M.METAL)
  }
 }
 for(let d of [-1,1]){
  let x0=trackX(z0,d),x1=trackX(z1,d)
  const f=segment(b,x0,z0,x1,z1),w=f.len+.036
  let z=(z0+z1)*.5
  const [first,last]=crossingGap(d)
  const on=platform(z),crossing=z>1398&&z<1410||z>first&&z<last
  f.flat(0,.132,0,w,4.16,0x837c73,M.GRAVEL)
  if(l)for(let x=-f.len*.5+.327;x<f.len*.5;x+=.6667)
   f.box(x,.158,0,.227,.102,2.697,0x73695e,M.CONCRETE,19)
  for(let t of [-.7175,.7175]){
   f.box(0,.24,t,w,.119,.084,old,M.METAL,31)
   f.flat(0,.302,t,w,.086,0x999fa5,M.CHROME)
   if(l===2)f.box(0,.205,t,w,.041,.137,steel,M.METAL,31)
  }
  for(let y of [6.31,7.25])f.box(0,y,0,w,.022,.025,0x413d35)
  if(on){
   let s=d===1?8.911:6.08
   f.box(0,.282,d*(1.81+s/2),w,.34,s,0xb3aa9d,M.CONCRETE)
   f.flat(0,.456,d*2.177,w,.656,0xe6b438,M.STONE)
   if(l===2)for(let j=0;j<26;j++)f.flat(-w/2+(j+.5)*w/26,.46,d*2.184,.024,.532,0xf7cd5c)
  }else if(!crossing&&l&&(z> -687||z< -717)){
   const off=d*2.336
   f.box(0,.248,off,w,.207,.213,0xa2a093,M.CONCRETE)
   f.front(0,1.298,off,w,1.906,0x666961,M.FENCE,[0,0,w*.512,.756])
   f.box(0,2.271,off,w,.055,.047,rail,M.METAL)
   for(let x of [-.472,0])f.box(x*w,1.318,off,.072,2,.073,rail,M.METAL)
  }
  if(crossing&&z>0){
   // Rail heads are flush with the rubber crossing surface.
   f.flat(0,.307,0,w,1.245,0x555854,M.ROAD)
   for(let s of [-1,1])f.flat(0,.307,1.403*s,w,1.16,0x555854,M.ROAD)
  }
 }
}
function catenary(b,z,l){
 if(z>=1394&&z<=1416||z>=-620&&z<=-579||z>=-721&&z<=-681)return
 let left=trackX(z,1),right=trackX(z,-1),wide=platform(z)
 const a=left-(wide?3.747:3.254),k=right+(wide?3.619:3.275)
 let q=new Frame(b,(a+k)/2,z)
 q.box(0,8.007,0,k-a+.219,.256,.213,steel,M.METAL)
 for(let s of [-1,1]){
  let w=s*(k-a)/2,x=trackX(z,-s)-q.x
  q.box(w,4.128,0,.187,7.997,.203,steel,M.METAL)
  q.beam([w,6.198,0],[w-s*2.066,7.978,0],.103,.141,steel,M.METAL)
  q.box(x,7.115,0,.062,1.612,.067,trim,M.METAL)
  if(!l)continue
  q.box(w,.59,0,.568,.74,.588,0xaba599,M.CONCRETE)
  q.box(x,6.358,0,.524,.065,.074,trim,M.METAL)
  for(let j=0;j<7;j++)q.pole(x,0,7.366+j*.068,.042,.078,0x7f6c56,M.METAL,.068,7)
 }
}
export function trackLine(insert){
 for(let z=-1002;z<1660;z+=36){
  const f=(b,t,l)=>{
   for(let j=0;j<6;j++){
    const a=t-18+j*6,c=a+6
    const breaks=[a,-717,-687,...gates[0],...gates[1],c]
     .filter(q=>q>=a&&q<=c).sort((k,h)=>k-h)
    for(let k=1;k<breaks.length;k++)if(breaks[k]>breaks[k-1]+.002)deck(b,breaks[k-1],breaks[k],l)
   }
   catenary(b,t-18,l)
  }
  insert(trackCenter(z),z,f,z,21)
 }
}
