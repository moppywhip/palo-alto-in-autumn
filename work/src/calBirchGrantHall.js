// County services and the courthouse. The concrete score lines step back
// and forth over the ribbon windows. A glazed strip runs up each long
// elevation of the older wing, distinct from the taller southern return.
import {pi,M,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {panel} from './calBirchJoinery.js'
import {threshold,west,first,second,south,north} from './calBirchGrantPlan.js'
const inset=0xd6bfb3,pier=0xd8c9ad,joint=0x9f8878,chalk=0xebe0cb
const bright=0xc7c9bd,aluminum=0x949b94,iron=0x544c40,low=.07,high=17.407,tall=18.792
const floors=[1.884,5.967,10.049,14.135]
const office=[0x6b7773,0x4f636c,0x4d6069,0x52646b,0x4d585a,0x455257]
function score(q,l,w,y,Y,n,ends=false){
 if(l===0)return
 const d=w/(2*n),gap=Math.min(.713,(Y-y)*.356),a=y+.169,b=Math.min(y+gap*2.26,Y-.229)
 for(let i=0;i<n;i++){
  const u=d*(2*i+.5)
  q.front(u+d*.5,b,.009,d+.005,.036,joint,M.STONE)
  q.front(u,a+(b-a)*.5,.009,.039,b-a-.036,joint,M.STONE)
  q.front(u+d,a+(b-a)*.5,.009,.039,b-a-.036,joint,M.STONE)
  const edge=i>0?d:d*.497
  q.front(u-edge*.5,a,.009,edge-.003,.035,joint,M.STONE)
  if(ends)q.front(i*2*d+d,Y-(Y-y)/2,.012,.03,Y-y-.12,0xa18e7c,M.STONE)
 }
 q.front(w-.25*d,a,.009,d*.5-.011,.035,joint,M.STONE)
}
// A single run of drawn panels is continuous across the end walls.
// The second set of reveals wraps the lower and upper portions alike.
function scoredEnd(q,l,w,H,n,c){
 panel(q,0,w,.329,H,0,c,M.STUCCO)
 panel(q,0,w,.059,.329,-.018,0x706152,M.STONE)
 if(!l)return
 const step=w/n
 for(let i=0;i<n;i++){
  const a=(i+.5)*step,h=i%2===0?5.682:9.162
  q.front(a-.5*step,H*.502,.013,.028,H-.939,0x877c6b,M.STONE)
  q.front(a,h,.015,step-.03,.042,0x837767,M.STONE)
  q.front(a,H-((i%2===0)?2.183:4.141),.015,step-.03,.039,0x948975,M.STONE)
  if(l===2)q.front(a-.5*step+.027,H*.502,.014,.016,H-.961,tint(c,1.045),M.STUCCO)
 }
}
function ribbon(q,l,w,y,h,n,r,t=0){
 const d=w/n
 panel(q,0,w,y,y+h,0,0x3d4241,M.METAL)
 for(let i=0;i<n;i++){
  const a=(i+.5)*d,c=r.pick(office)
  q.front(a,y+h/2,.019,d-.057,h-.073,c,M.WINDOW)
  if(l){
   if(r()<.537){
    const v=r.b(.13,.899)*h
    q.front(a,y+h-v/2-.045,.028,d-.081,v,0xa8a99f,M.BLINDS)
   }
   if(l===2&&r()<.19)q.front(a,y+.142,.033,d*.427,.161,0xb1ada4,M.MATTE)
   if(i)q.box(a-d/2,y+h/2,.041,.051,h+.015,.087,aluminum,M.METAL,13)
  }
 }
 if(l){
  q.box(w/2,y-.003,.039,w-.024,.064,.112,aluminum,M.METAL,49)
  q.box(w/2,y+h,.031,w-.012,.056,.119,bright,M.METAL,49)
 }
 if(t)q.box(w/2,y+h+.087,.042,w-.051,.105,.161,0xc4b69e,M.STUCCO,49)
}
function door(q,l,w,clinic){
 const y=threshold,h=2.448,d=w/2
 panel(q,0,w,low,y,.001,0x897461,M.STONE)
 panel(q,0,w,y,y+h,.024,0x2b4147,M.WINDOW)
 for(let i=0;i<3;i++)q.box(i*d,y+h/2,.068,.06,h+.072,.113,bright,M.METAL,13)
 for(let v of [y+.08,y+.993,y+2.124,y+h])q.box(d,v,.075,w-.021,.075,.125,bright,M.METAL,49)
 if(l){
  for(let s of [-1,1]){
   q.pole(d+s*.127,.178,y+.862,.581,.024,iron,M.METAL,.025,7)
   for(let v of [.919,1.396])q.pipe([d+s*.127,y+v,.104],[d+s*.127,y+v,.191],.019,iron,M.METAL,.019,6,false)
  }
  if(clinic)q.front(d*.527,y+1.501,.063,.268,.345,0xd6d7cc,M.MATTE)
 }
}
function mayView(q,l){
 q.box(0,4.562,.059,1.836,1.594,.139,0xd9d6ca,M.METAL,61)
 q.front(0,4.568,.136,1.749,1.508,0xf3f1e7,M.MATTE)
 sign(q,0,5.055,.141,1.336,.255,'MayView',0x523958,'Sans',640,1)
 sign(q,0,4.809,.143,1.497,.115,'COMMUNITY HEALTH CENTER',0x406662,'Sans',570,2)
 sign(q,0,4.504,.142,.635,.119,'Palo Alto',0x473b4a,'Sans',690,2)
 if(l){
  for(let s of [-1,1])q.disk(.068*s,4.236,.148,.041,.041,0x475a55,M.METAL,8)
  sign(q,0,4.084,.147,.738,.09,'RAVENSWOOD',0x445354,'Sans',530,1)
  sign(q,0,3.961,.149,.932,.057,'FAMILY HEALTH NETWORK',0x465d55,'Sans',520,2)
 }
}
function block(q,l,w,r,clinic=false,entrance=false){
 let h=low
 for(let [i,y]of floors.entries()){
  const t=i===0?1.611:1.446
  panel(q,0,w,h,y,0,inset,M.STUCCO)
  score(q,l,w,h,y,Math.round(w/2.01),i>0)
  if(clinic&&i===0){
   ribbon(q,l,w-2.109,y,t,4,r)
   door(q.sub(w-2.109,0),l,1.864,true)
   panel(q,w-.245,w,y,y+t,0,pier,M.STUCCO)
  }else if(entrance&&i===0){
   const a=3.2
   ribbon(q,l,a,y,t,2,r)
   door(q.sub(a,0),l,2.344,false)
   ribbon(q.sub(a+2.344,0),l,w-5.544,y,t,1,r)
  }else ribbon(q,l,w,y,t,Math.max(4,Math.round(w/1.299)),r)
  h=y+t
 }
 panel(q,0,w,h,high,0,inset,M.STUCCO)
 score(q,l,w,h,high-.21,Math.round(w/2.01))
 if(clinic)mayView(q.sub(w-1.177,.119),l)
}
function glazing(q,l,w,d,r){
 const y=.192,H=16.592
 panel(q,0,w,.052,y,d,0x837765,M.STUCCO)
 panel(q,0,w,y,H,d,0x435358,M.WINDOW)
 panel(q,0,w,H,high,d,chalk,M.STUCCO)
 const wide=w/5,jump=(H-y)/11
 for(let j=0;j<=5;j++){
  const edge=!j||j===5
  q.box(j*wide,(H+y)/2,d+.052,edge?.122:.064,H-y+.04,.179,edge?chalk:bright,M.METAL,13)
  if(!l||!j)continue
  for(let i=0;i<11;i++)q.front((j-.5)*wide,(i+.5)*jump+y,d+.027,wide-.085,jump-.08,r.pick(office),M.WINDOW)
 }
 for(let j=0;j<=11;j++)q.box(w/2,y+jump*j,d+.056,w-.126,.073,.163,bright,M.METAL,49)
 for(let x of [0,w])q.box(x,high/2,d/2,.092,high,d-.028,pier,M.STONE,12)
 q.flat(w*.5,high,d/2,w,d,0xddd7c4,M.TIN)
}
function elevation(f,l,n,r){
 // Build every bay in its own outward-facing frame. The first five
 // pilasters stop above the projecting base at the clinic entrance.
 const p=n?0:west,x=n?29.846:29.937,X=n?34.913:34.961
 const side=(a,b)=>f.sub(n?b:a,p,n?pi:0)
 const positions=[0,5.637,11.656,17.701,23.724,x,X,first]
 for(let i=1;i<positions.length;i++){
  const a=positions[i-1],b=positions[i],q=side(a,b)
  if(i===6)glazing(q,l,b-a,n?.532:.628,r)
  else block(q,l,b-a,r,n&&i===2,!n&&i===7)
 }
 for(let [i,x]of positions.entries()){
  if(i===positions.length-1)continue
  const q=side(x,x)
  q.box(0,(high+low)/2,.094,i?.497:.507,high-low,.347,pier,M.LIMESTONE,13)
  if(l&&i!==0)q.front(.155,8.832,.272,.021,16.496,0xbdaf95,M.STONE)
 }
 const p0=side(0,first)
 p0.box(first*.5,high-.087,.217,first-.068,.451,.26,0xe6d8ba,M.LIMESTONE,49)
}
function largerWing(f,l,r){
 const w=second-first,d=south-north
 const end=f.sub(first,south)
 for(let q of [end,f.sub(second,north,pi)]){
  let h=low
  for(let y of [1.801,7.786,14.164]){
   panel(q,0,w,h,y,0,chalk,M.STUCCO)
   ribbon(q.sub(.595,0),l,w-1.19,y,1.674,10,r,1)
   h=y+1.674
  }
  panel(q,0,w,h,tall,0,chalk,M.STUCCO)
  q.box(w/2,tall-.268,.094,w+.187,.781,.328,0xe7dac3,M.STONE,61)
  for(let x of [.219,w-.209])q.box(x,9.21,.052,.449,18.244,.228,0xe0d3be,M.STONE,13)
 }
 for(let [u,v,V]of [[first,north,0],[first,west,south]]){
  const wall=f.sub(u,v,pi/2)
  scoredEnd(wall,l,V-v,tall,5,0xd8c7aa)
 }
 const east=f.sub(second,south,-pi/2)
 scoredEnd(east,l,d,tall,29,0xd9ccb0)
 f.flat((first+second)/2,tall,(north+south)/2,w,d,0xd6d1c6,M.TIN)
 for(let q of [f.sub(first,south,pi),f.sub(second,north)])q.box(0,tall-.072,d/2,.242,.438,d-.233,0xe7d8bf,M.STONE,29)
}
function annex(f,l){
 for(let [x,X,z,Z,h]of [[second,66.012,5.148,21.291,2.644],[66.012,76.106,4.636,21.794,5.339]]){
  const w=X-x,d=Z-z
  f.box((x+X)/2,(low+h)*.5,(z+Z)/2,w,h-low,d,0xbbae95,M.STUCCO,23)
  if(x!==second){
   const q=f.sub(x,z,pi/2)
   panel(q,0,d,2.644,h,0,0xbeb298,M.STUCCO)
   for(let [u,U]of [[0,.512],[d-.503,d]])panel(q,u,U,low,2.644,0,chalk,M.STUCCO)
  }
  for(let [q,len]of [[f.sub(x,Z),w],[f.sub(X,z,pi),w],[f.sub(X,Z,-pi/2),d]]){
   q.box(len/2,h-.25,.122,len-.124,.57,.392,0xd8cbb0,M.STUCCO,61)
   if(x===second)continue
   for(let u of [.202,len/2,len-.202])q.box(u,h*.47,.116,.393,h*.863,.317,0xd9c9ad,M.STUCCO,13)
   if(l)for(let j=1;j<10;j++)if(j!==5)q.front(j*len/10,h*.46,.009,.018,h*.759,0xb0a58f,M.STUCCO)
  }
 }
}
export function grantHall(f,l){
 const r=rng(1448706)
 elevation(f,l,true,r)
 elevation(f,l,false,r)
 const wall=f.sub(0,0,pi/2)
 scoredEnd(wall,l,west,high,17,0xd8c9ac)
 mayView(wall.sub(1.732,.052),l)
 f.flat(first/2,high,west/2,first,west,0xd7d2c2,M.TIN)
 wall.box(west/2,high-.142,.087,west-.116,.434,.288,0xddcdb3,M.LIMESTONE,49)
 f.box(33.946,19.38,12.157,14.123,4.097,19.424,0x9a9d98,M.FLUTED_METAL,31)
 f.box(33.963,21.47,12.162,14.366,.166,19.615,0xd0d0c7,M.METAL,31)
 if(l){
  f.box(34.474,21.992,8.036,2.177,.959,2.427,0xafa99f,M.METAL,31)
  f.box(21.982,17.886,12.834,8.328,.987,7.421,0xc9beab,M.METAL,31)
  for(let i=0;i<4;i++)f.box(28.579+i*3.638,18.956,2.397,2.124,1.871,.187,0x777978,M.FLUTED_METAL,31)
 }
 largerWing(f,l,r)
 annex(f,l)
}
