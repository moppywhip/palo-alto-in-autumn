// 2022 surface transects through the principal ridge, the return
// behind it, the lower room to the east and the garage. The front and
// rear planes meet above the two tall brick chimney stacks.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {panel,front,facade,trim,cream,slate,pale,brick,board} from './lowellWestPlan.js'

const ridge=6.184
export const house=[
 -.509,facade,-.509,9.81,.064,9.81,.064,16.504,
 11.147,16.504,
 11.147,18.536,14.616,18.536,14.616,4.784,10.737,4.784,10.737,facade]
const sand=0xb5a487
function wallEnd(q,x,s,u,U,v,V,bottom,c){
 const a=q.p(x,bottom,u),b=q.p(x,bottom,v),d=q.p(x,U,u),e=q.p(x,V,v)
 if(s>0)panel(q,b,a,d,e,c,M.CLAP)
 else panel(q,a,b,e,d,c,M.CLAP)
}

// A two-sided roof section with its own end cladding and the fascia
// carried around the rakes. The overhangs are independent of the walls.
export function gable(q,l,A,B,a,b,T,K,z,r,w,h,s,y,left=true,back=true){
 const profile=v=>v<r?h-(r-v)*(h-s)/(r-z):h-(v-r)*(h-y)/(w-r)
 const base=.405
 // Transverse foundation and siding under the eaves
 q.box((a+b)/2,.224,(T+K)/2,b-a,.362,K-T,sand,M.STUCCO,15)
 for(const [v,edge,corner] of [[T,front(q,(a+b)/2,T),z],[K,q.sub((a+b)/2,K),w]]){
  const top=profile(v)-.049
  edge.front(0,(top+base)/2,0,b-a,top-base,cream,M.CLAP)
  for(let side of [-1,1]){
   edge.box(side*((b-a)/2-.05),(top+base)/2,.012,.099,top-base,.058,trim,M.PLANK,13)
  }
  if(l)edge.box(0,.405+h*.004,.013,b-a-.023,.064,.053,board,M.PLANK,61)
  if(v===K&&!back)continue
  const eave=profile(corner)
  q.box((A+B)/2,eave-.088,corner,B-A,.178,.062,trim,M.PLANK,51)
  if(l){
   const gutter=corner+(corner===z?-.066:.066)
   q.box((A+B)/2,eave-.03,gutter,B-A-.028,.092,.091,pale,M.METAL)
   if(l===2)q.box((A+B)/2,eave+.018,gutter,B-A,.016,.113,trim,M.METAL)
  }
 }
 for(let [x,X,side] of [[a,A,-1],[b,B,1]]){
  if(side<0&&!left)continue
  wallEnd(q,x,side,T,profile(T)-.041,r,h-.041,base,cream)
  wallEnd(q,x,side,r,h-.041,K,profile(K)-.041,base,cream)
  for(const v of [z,w]){
   const a=[X,profile(v)-.088,v],b=[X,h-.088,r]
   q.beam(a,b,.15,v===z?.106:.113,trim,M.PLANK)
   if(l)q.beam([X,profile(v)-.01,v],[X,h-.01,r],.043,v===z?.129:.137,0x716457,M.METAL)
  }
 }
 for(const [u,v] of [[z,r],[r,w]]){
  const k=(profile(v)-profile(u))/(v-u)
  facet(q,[A,u,A,v,B,v,B,u],(_,t)=>profile(u)+k*(t-u),slate,M.ROOF,.103,board)
 }
 q.pipe([A-.016,h+.008,r],[B+.02,h+.008,r],.061,slate,M.ROOF,.061,l?7:5)
}

// Brick corbelling and both clay pots are independent of the roof,
// including the stepped shoulders where the brick meets the weatherboards.
function chimney(f,l,x,side){
 const q=f.sub(x,ridge-.267,-side*pi/2)
 q.box(0,1.835,0,1.668,3.502,.806,brick,M.BRICK,15)
 const section=(y,w,d)=>[q.p(-w,y,d),q.p(w,y,d),q.p(w,y,-d),q.p(-w,y,-d)]
 const u=section(3.586,.834,.403),v=section(4.548,.612,.331)
 for(let j=0;j<4;j++){
  const k=(j+1)%4
  q.b.quad(u[j],u[k],v[k],v[j],brick,M.BRICK)
 }
 q.box(0,6.708,0,1.224,4.32,.662,brick,M.BRICK,15)
 q.box(0,8.873,0,1.319,.124,.728,0x834534,M.BRICK,31)
 q.box(0,8.96,0,1.382,.071,.786,0xa18972,M.CONCRETE,31)
 if(l){
  q.box(0,8.751,0,1.282,.055,.711,0xad6752,M.BRICK)
  for(let side of [-1,1]){
   q.box(.296*side,9.089,0,.308,.186,.343,0x904c33,M.BRICK,31)
   q.box(.296*side,9.192,0,.343,.051,.354,0xb36c48,M.BRICK)
   q.flat(.296*side,9.219,0,.245,.255,0x3a241e)
  }
 }
}

export function houseRoof(f,l){
 // Long front section and orthogonal rear ridge.
 gable(f,l,-.778,11.035,-.509,10.737,facade,9.81,
  2.009,ridge,10.247,8.238,5.838,5.902)
 const t=f.sub(0,0,pi/2)
 gable(t,l,7.037,14.105,7.632,13.718,-10.137,-3.621,
  -10.52,-6.834,-3.185,7.788,5.734,5.581,false)
 // Low wing behind the drive and the two single-storey rear additions.
 gable(f,l,10.323,15.017,10.46,14.603,4.784,11.703,
  4.329,6.226,12.118,4.563,3.621,3.543,false)
 gable(f,l,-.292,15.044,.064,14.593,10.332,16.504,
  9.985,13.753,16.949,4.868,3.201,3.275)
 gable(t,l,13.76,18.869,14.132,18.536,-14.616,-11.147,
  -15.01,-13.095,-10.766,4.416,3.305,3.043,false)
 // Enclose the inset below the rear gable and the sloping return
 // carrying a small array of dark roof panels.
 canopy(f,l)
 for(let side of [-1,1])chimney(f,l,side<0?-.685:10.912,side)
}
function canopy(f,l){
 function lean(A,B,a,b,z,w,Z,y,k){
  const H=(_,t)=>y-k*(t-z)
  facet(f,[A,z,A,Z,B,Z,B,z],H,slate,M.ROOF,.103,pale)
  for(const [x,side] of [[a,-1],[b,1]]){
   wallEnd(f,x,side,z,H(x,z)-.066,w,H(x,w)-.066,2.97,cream)
   const X=x===a?A:B
   f.beam([X,y-.078,z],[X,H(X,Z)-.078,Z],.156,.108,trim,M.PLANK)
  }
  f.front((a+b)/2,(H(a,w)+2.923)/2,w,b-a,H(a,w)-3.017,cream,M.CLAP)
  f.box((A+B)/2,H(A,Z)-.092,Z,B-A,.16,.081,trim,M.PLANK)
  if(l)f.box((A+B)/2,H(A,Z)-.048,Z+.094,B-A-.056,.09,.099,pale,M.METAL)
  return H
 }
 const pv=lean(-.345,3.997,-.103,3.579,8.924,11.54,11.915,6.549,.304)
 lean(9.291,12.932,9.531,12.612,9.506,11.923,12.271,6.442,.074)
 // Shallow eyebrow behind the east eave.
 f.box(11.862,4.621,9.76,1.448,2.97,.754,cream,M.CLAP,15)
 for(let i=0;i<4;i++){
  const a=.031+i*.912,b=a+.882,z=9.107,Z=11.052
  const surface=(_,t)=>pv(0,t)+.128
  facet(f,[a,z,a,Z,b,Z,b,z],surface,0x39434a,M.WINDOW,.078,0x353533)
  for(let x of [a,b]){
   f.beam([x,surface(0,z)-.024,z],[x,surface(0,Z)-.024,Z],.089,.025,0x646769,M.METAL)
  }
  if(l)for(let j=0;j<=6;j++){
   const t=z+(Z-z)*j/6
   f.box((a+b)/2,surface(0,t)+.006,t,b-a,.008,.017,0x777c7e,M.METAL)
  }
 }
}
