// Twin starts, two landings, then a shared return above the ground
// floor passage. The outline of the upper deck and the rails use the
// same offsets as the projection in stanfordMall/flight.js.
import {M,pi,sin,cos,hypot,ceil} from '../palette.js'
import {footprint,range} from '../stanfordMall/axis.js'
import {barrier} from '../stanfordMall/shopfront.js'
import {install} from './structures.js'
import {sides} from './promenade.js'
import {rise,flights,leg,radius,turn,throat,rail,stairD as D} from './rhPlan.js'

const h=rise/3,ivory=0xede5d6,iron=0x65482e,gold=0xbd9c5d,stone=0xcbbead
const bronze=0x916637,oat=0xb19b83,wood=0x694932,pearl=0xfff2de
export function banister(p,a,b,l,plate=true){
 const [x,y,z]=a,[X,Y,Z]=b
 const v=t=>[x+(X-x)*t,y+(Y-y)*t,z+(Z-z)*t]
 const A=(t,dy)=>{const [x,y,z]=v(t);return [x,y+dy,z]}
 p.pipe(A(0,.993),A(1,.993),.042,wood,M.MAPLE,.041,8)
 p.beam(A(0,.937),A(1,.937),.022,.061,gold,M.METAL)
 if(plate)p.beam(A(0,-.113),A(1,-.113),.31,.114,ivory,M.STUCCO)
 p.beam(A(0,.122),A(1,.122),.033,.042,iron,M.METAL)
 const n=ceil(hypot(x-X,z-Z)/(l===2?.129:l?.237:.786))
 for(let i=0;i<=n;i++){
  const post=!(i%7)||i===n,[a,b,c]=v(i/n),d=post?.038:.014
  p.box(a,b+.515,c,d,.913,d,bronze,M.METAL)
  if(l)for(let t of [.135,.875]){
   const r=post?.079:.024
   p.box(a,b+t,c,r,post?.144:.047,r,gold,M.CHROME)
  }
 }
}
function railCurl(p,x,z,s,l){
 for(let i=0;i<13;i++){
  const r=t=>[x-.216*sin(.175*t),.996,z+s*.21*(cos(.175*t)-1)]
  p.pipe(r(i),r(i+1),.038,wood,M.MAPLE,.041,7,false)
  if(l&&!(i%4)){
   const [a,y,b]=r(i)
   p.pole(a,b,.02,y,.014,bronze,M.METAL,.013,6)
  }
 }
}
function treads(q,y,len,w,l){
 const n=10
 for(let j=0;j<n;j++){
  const x=(j+.5)*len/n,v=y+h*(j+.5)/n
  q.box(x,v-.116,0,len/n+.016,.232,w,stone,M.LIMESTONE)
  if(l){
   q.box(x-len/n*.5-.011,v-.013,0,.028,.029,w+.011,ivory,M.TRAVERTINE)
   q.box(x-len/n*.5+.046,v+.002,0,.009,.006,w*.953,oat,M.METAL)
  }
 }
}
function bridge(f,l){
 // The soffit is a low arch under the two lateral runs. The parapet
 // is continuous with the stringer of the long central flight.
 const n=36
 const ha=t=>[t*(turn+.06),3.021-1.69*t*t]
 const line=t=>2*h-h*Math.max(0,(Math.abs(t)*(turn+.06)-throat)/(turn-throat))
 for(let i=0;i<n;i++){
  const a=i*2/n-1,b=(i+1)*2/n-1
  const [u,y]=ha(a),[v,Y]=ha(b)
  f.b.quad(f.p(leg,y,u),f.p(D,y,u),f.p(D,Y,v),f.p(leg,Y,v),ivory,M.STUCCO)
  for(let x of [leg,D]){
   const z=x===leg?leg-.019:D+.019
   const k=f.p(z,y,u),j=f.p(z,Y,v),r=f.p(z,line(b),v),t=f.p(z,line(a),u)
   if(x===leg)f.b.quad(k,j,r,t,ivory,M.STUCCO)
   else f.b.quad(j,k,t,r,ivory,M.STUCCO)
  }
 }
}
function flight(p,k,l){
 const w=radius*2
 p.box(leg+radius,h*2-.152,0,w,.311,throat*2+.02,stone,M.LIMESTONE)
 treads(p.sub(leg,0,pi),2*h,leg,2*throat,l)
 p.beam([0,rise-.243,0],[leg,h*2-.243,0],.273,2*throat+.072,ivory,M.STUCCO)
 bridge(p,l)
 for(let s of sides){
  const v=s*(turn+radius),z=throat*s,t=turn*s,b=rail*s
  treads(p.sub(0,v),0,leg,w,l)
  treads(p.sub(leg+radius,t,-pi*.5*s),h,turn-throat,w,l)
  p.box(leg+radius,h-.139,v,w,.284,w,stone,M.LIMESTONE)
  p.beam([0,-.161,v],[leg,h-.161,v],.221,w,ivory,M.STUCCO)
  if(!k){
   p.box(leg+radius,h/2-.129,v,w,h-.251,w,ivory,M.STUCCO)
   for(let i=0;i<15;i++){
    const y=(i+.5)/15*h
    p.box((i+.5)/15*leg,y/2-.081,v,leg/15+.002,y-.113+.143,w-.034,ivory,M.STUCCO)
   }
  }
  banister(p,[0,0,t],[leg,h,t],l)
  banister(p,[leg,h,t],[leg,h*2,z],l)
  banister(p,[leg,2*h,z],[0,rise,z],l)
  if(!k)railCurl(p,0,t,s,l)
  banister(p,[0,0,b],[leg,h,b],l)
  banister(p,[leg,h,b],[D,h,b],l)
  banister(p,[D,h,b],[D,h,t],l)
  banister(p,[D,h,t],[D,2*h,z],l)
  banister(p,[0,rise,z],[0,rise,k?b:t],l,false)
  // The outside edge above each landing is a different height from
  // the rail on the inclined run directly below.
  p.box(D*.5,rise-.183,b+.044*s,D+.107,.397,.109,ivory,M.STUCCO)
  if(k)banister(p,[0,rise,b],[D+.079,rise,b],l,false)
 }
 banister(p,[D,2*h,-throat],[D,2*h,throat],l,false)
 p.box(D+.087,rise-.154,0,.181,.312,rail*2+.162,ivory,M.STUCCO)
 banister(p,[D+.094,rise,-rail],[D+.094,rise,rail],l,false)
}
export function grandStair(decks){
 const q=flights[0].q
 for(let [i,deck]of decks.entries()){
  deck.nav.push(g=>{
   for(let s of sides){
    const t=turn*s,b=s*rail,z=s*throat
    // Keep a walkable passage below the centre of the bridge. On
    // the other floors the same spot is protected by a balustrade.
    if(!i){
     barrier(g,q,[[0,t],[leg,t],[leg,z],[D,z],[D,t]],.064)
     barrier(g,q,[[0,b],[D,b],[D,t]],.064)
    }else{
     barrier(g,q,[[0,t],[leg,t],[leg,z],[0,z],[0,i===2?b:t]],.071)
     barrier(g,q,[[0,b],[D,b],[D,0]],.064)
    }
   }
  })
  if(i<2)install(decks[0],flights[2*i].q,flight,i,7.891)
 }
 return footprint(q,range(-.022,-rail-.063,D+.073,rail+.063))
}
