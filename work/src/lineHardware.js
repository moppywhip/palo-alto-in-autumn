// Shared woodwork and wire geometry for the measured utility runs.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint,rng} from './palette.js'

const timber=0x73513a,cap=0x4b4036,insulator=0x403830,brass=0xa7814c,ceramic=0x817968
const sheath=0x28241f,steel=0x837e76

export const tips=[-1.117,-.214,1.128]
export function support(f,h,l,wide,finish,pins=tips){
 const slope=wide?.139:.109
 for(let s of wide?[-1,1]:[1]){
  f.box(s*.157,h,0,.105,slope,2.566,finish,M.PLANK)
  if(l)for(let d of [-1,1]){
   f.beam([s*.134,h-.663,.025*d],[s*.198,h-.027,.762*d],.031,.052,steel,M.METAL)
   f.box(s*.171,h-.625,0,.104,.094,.093,cap,M.METAL)
  }
 }
 if(!l)return
 for(let z of pins){
  f.pole(0,z,h,.262,.023,steel,M.METAL,.023,6)
  f.box(.062,h+.081,z,.237,.057,.109,cap,M.METAL)
  f.pole(0,z,h+.185,.109,.054,insulator,M.METAL,.052,7)
  if(l===2){
   for(let j=0;j<3;j++)f.pole(0,z,h+.19+.037*j,.019,.078,ceramic,M.METAL,.061,8)
   f.pole(0,z,h+.279,.042,.058,0x443e33,M.METAL,.045,6)
  }
 }
}

function conduit(f,low,l,k){
 f.box(.017,low,-.019,.411,.341,.314,cap,M.METAL)
 for(let h of [low-.16,low+.108]){
  f.pole(0,0,h,.032,.241,steel,M.METAL,.235,8)
  f.box(0,h,-.17,.401,.038,.224,steel,M.METAL)
 }
 if(l===2){
  for(let j=0;j<2;j++){
   const x=.142+j*.066
   f.pole(-x,.113,1.384,low-1.399,.023,0x373032,M.PLANK,.023,5)
   f.pipe([-x,1.382,.113],[-x-.018,.156,.179],.024,0x40352b,M.PLANK,.029,5)
  }
  for(let y=.879;y<low;y+=1.13)f.box(-.169,y,.099,.126,.028,.084,0x6b6455,M.METAL)
 }
}

export function lampArm(f,l,angle=-.163){
 // Shallow cobra head on a pair of tension rods.
 const q=f.sub(0,0,angle)
 for(let y of [7.302,8.099])q.box(0,y,.168,.173,.192,.117,steel,M.METAL)
 q.pipe([0,7.303,.183],[0,8.294,2.519],.042,steel,M.METAL,.031,8)
 q.pipe([0,8.117,.184],[0,8.349,3.163],.051,steel,M.METAL,.043,8)
 q.ball(0,8.351,3.322,.191,0xa49e90,M.METAL,.126,.405,12)
 q.ball(0,8.286,3.419,.147,0xf5d8a1,M.GLOW,.081,.271,10)
 if(!l)return
 q.box(0,8.322,3.313,.325,.023,.498,0x7c7366,M.METAL)
 q.pipe([-.072,7.823,.174],[-.093,8.126,.238],.019,sheath,M.MATTE)
 q.pole(0,3.252,8.459,.082,.053,0x4b5664,M.METAL,.049)
}
export function fittings(b,row,a){
 const f=new Frame(b,row[0],row[1],a)
 return row[3]===-2?f.sub(-.043,1.151):f
}
export function post(b,[row,a,pins=tips],l){
 const [x,z,h,kind,low]=row,f=fittings(b,row,a)
 let r=rng(x*17+z),wood=tint(timber,r.b(.833,1.098))
 if(kind===-2){
  support(f,h,l,false,wood)
  support(f,low,l,false,wood)
  f.box(.025,low-2.37,-.479,.132,.115,1.568,wood,M.PLANK)
  if(l){
   f.beam([0,h-.059,-1.14],[.147,h-.842,-1.14],.089,.077,steel,M.METAL)
  }
  return
 }
 if(kind!==-1){
  let top=kind===4?14.168:h,bottom=top>13.4?.218:.193
  f.pole(0,0,.052,top+.34,bottom,wood,M.PLANK,.121,l===2?15:9)
  f.pole(0,0,top+.39,.019,.125,cap,M.METAL,.124)
  if(kind===4)lampArm(f,l)
  f.pole(0,0,.113,.382,bottom+.004,tint(wood,.66),M.PLANK,bottom+.006)
  if(l){
   const n=kind===3?3:2
   for(let i=0;i<n;i++){
    let y=.669+i*.295
    f.pole(0,0,y,.055,bottom+.011,0xeac060,M.MATTE,bottom+.011,11)
   }
   f.box(-.046,1.736,bottom-.006,.093,.169,.021,brass,M.METAL)
   f.box(-.031,2.086,bottom-.011,.163,.064,.023,0x423633,M.METAL)
   if(l===2){
    for(let j=0;j<7;j++)f.box(-.087+j*.018,2.089,bottom,.009,.031,.011,0xcdb780,M.MATTE)
    for(let j=0;j<9;j++){
     let u=f.sub(0,0,r()*6.28)
     let bottomMark=r.b(1,3)
     u.beam([0,bottomMark,bottom-.009],[r.b(-.014,.014),bottomMark+1.42,bottom-.014],.0045,.005,tint(wood,.517),M.PLANK)
    }
   }
   if(kind>=2&&kind!==5)conduit(f,low-2.27,l,kind)
  }
 }
 if(kind===5){
  for(let y of [low,low-2.37])f.box(0,y,0,.135,.117,.869,wood,M.PLANK)
  if(l)conduit(f,low-2.27,l,kind)
  return
 }
 support(f,h,l,kind>1,wood,pins)
 support(f,low,l,kind===2,tint(wood,.926),pins)
 if(kind===2)support(f,low-1.418,l,false,tint(wood,.738))
 if(!l)return
 // Small support bracket, porcelain spool and cable loop below the arms.
 for(let k of [-1,1]){
  f.box(.021,low-2.391,.187*k,.114,.198,.171,steel,M.METAL)
  f.pole(.011,.26*k,low-2.477,.129,.055,insulator,M.METAL,.057,7)
 }
 if(l===2&&kind>0){
  let q=f.sub(0,.296)
  let p=null
  for(let j=0;j<=18;j++){
   const t=j*pi/9
   let v=[.257*sin(t),low-2.748+.371*cos(t),0]
   if(p)q.pipe(p,v,.017,sheath,M.METAL,.017,5,false)
   p=v
  }
 }
}

export function sag(b,p,q,r,d,c,l){
 let n=l===2?18:l?12:6,prev=p
 // The second-order approximation is most useful for short spans with
 // different support heights. End points always meet the insulators.
 for(let i=1;i<=n;i++){
  let v=i/n,u=1-v
  let next=[u*p[0]+v*q[0],u*p[1]+v*q[1]-d*4*v*u,u*p[2]+v*q[2]]
  b.tube(prev,next,l?r:r*1.12,l?r:r*1.12,c,M.MATTE,l===2?5:3,false)
  prev=next
 }
}
