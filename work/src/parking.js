// Real parking polygons, with bays aligned to the long axis of each aisle.
// Curbside lots do not use perfectly straight perimeter edges so each space is
// checked independently against the road, walkways, courtyards and structures.
import {Frame,edge,bounds,inside} from './mesh.js'
import {M,pi,abs,max,min,round,ceil,floor,cos,sin,hypot,rng,clamp,tint} from './palette.js'
import {bush,greens,tuft} from './garden.js'
import {specs,paint} from './motors.js'
import {sign,textFit,pic} from './atlas.js'
import {railZone} from './track.js'
const aluminum=0x9a9b96,green=0x235344,white=0xf4f5e7
function lotMarker(letter){
 return pic('lot-'+letter,182,253,(c,w,h)=>{
  c.fillStyle='#18483d';c.fillRect(0,0,w,h)
  c.strokeStyle='#f5f6e6';c.lineWidth=2;c.strokeRect(5,5,w-10,h-10)
  textFit(c,'DOWNTOWN',w/2,24,w-28,18,'Narrow',750,'#f4f4e5',8)
  textFit(c,'PALO ALTO',w/2,48,w-36,14,'Sans',670,'#ffe6af',14)
  c.fillStyle='#faf6e8';c.fillRect(12,63,w-24,117)
  textFit(c,'P',49,121,50,73,'Sans',740,'#154739')
  textFit(c,letter,124,121,59,70,'Sans',749,'#326451')
  textFit(c,'PUBLIC PARKING',w/2,204,w-28,23,'Narrow',641,'#fffbec',3)
  textFit(c,'3 HOUR LIMIT',w/2,231,w-38,17,'Narrow',720,'#ffd699',4)
 })
}
function parkingSign(b,[x,z,a,letter],l){
 let f=new Frame(b,x,z,a,.141)
 f.box(0,1.197,0,.089,2.431,.082,aluminum,M.METAL)
 f.box(0,2.198,0,.849,1.193,.073,green,M.METAL)
 for(let side of [0,pi])f.sub(0,0,side).front(0,2.196,.039,.843,1.188,white,M.SIGN,lotMarker(letter))
 if(l){
  f.box(0,.141,0,.147,.301,.158,0x605d58,M.METAL)
  f.front(0,1.222,.048,.494,.43,white)
  sign(f,0,1.217,.056,.464,.259,'NO RVs',0xbf3728,'Narrow',750,0)
 }
}
export function parkingBay(b,[x,z,a,blue,base],l){
 let q=new Frame(b,x,z,a,base)
 if(l)q.flat(0,.014,-1.289,5.069,.084,blue?0x428fd2:0xe2dcca,M.WHITELINE)
 q.box(1.953,.078,0,.203,.159,1.736,blue?0x508acd:0xbab5aa,M.CONCRETE)
 if(l===2)for(let t of [-.64,.64])q.box(1.849,.106,t,.019,.078,.167,0xecc666)
 if(blue){
  q.flat(-1.146,.019,0,1.33,1.28,0x357cc5,M.WHITELINE)
  q.flat(-1.149,.022,0,1.175,1.121,white,M.SIGN,pic('access-symbol',83,83,(c,w,h)=>{
   c.lineWidth=6;c.strokeStyle='#fff';c.fillStyle='#fff'
   c.beginPath();c.arc(32,13,7,0,2*pi);c.fill()
   c.beginPath();c.moveTo(32,23);c.lineTo(37,47);c.lineTo(56,47);c.lineTo(68,66);c.lineTo(75,62);c.stroke()
   c.beginPath();c.moveTo(34,33);c.lineTo(52,33);c.stroke()
   c.beginPath();c.arc(33,54,19,.03,pi*1.38);c.stroke()
  }))
 }
}
function light(b,[x,z],l){
 let q=new Frame(b,x,z)
 q.pole(0,0,.122,.64,.219,0xb3a796,M.CONCRETE,.196,9)
 q.pole(0,0,.756,5.21,.078,0x384340,M.METAL,.062,8)
 for(let s of [-1,1]){
  q.box(s*.402,5.914,0,.67,.117,.357,0x2c3531,M.METAL)
  q.box(s*.458,5.834,0,.51,.073,.282,0xffedc2,M.GLOW)
 }
}
function strip(b,[x,z,a,w],l){
 let f=new Frame(b,x,z,a)
 f.box(0,.181,0,w,.205,1.52,0xc7beb1,M.CONCRETE)
 f.flat(0,.287,0,w-.244,1.246,0x845f48,M.SOIL)
 let R=rng(f.x*411+f.z)
 let h=R.b(.668,1.271),color=R.pick(greens)
 for(let j=-w/2+.48;j<w/2;j+=.886){
  bush(f,j,.28,R.b(-.185,.185),.757,h*R.b(.72,1.151),tint(color,R.b(.79,1.25)),R,l,R()>.87?0xffd4ba:0)
  if(l===2)tuft(f,j,.24,.556,.526,.528,0x999443,R)
 }
}
function plane(p){
 let best=Infinity,a,W,D,x,z
 for(let i=0;i<p.length/2;i++){
  let {w,a:A}=edge(p,i)
  if(w<2.85)continue
  const c=cos(A),s=sin(A),q=[]
  for(let j=0;j<p.length;j+=2)q.push(p[j]*c+p[j+1]*s,p[j+1]*c-p[j]*s)
  const [u,v,U,V]=bounds(q),d=U-u,h=V-v
  if(d*h>=best)continue
  best=d*h;W=max(h,d);D=min(h,d);a=h>d?A+pi/2:A
  x=.5*((U+u)*c-(V+v)*s);z=.5*((V+v)*c+(U+u)*s)
 }
 return {f:new Frame(null,x,z,a),W,D}
}
export function parking(world,insert){
 const {nav,data}=world
 // A few residential entry paths cross mapped parking lots. Reserve
 // those approaches before generating either stalls or parked vehicles.
 let entries=[]
 for(let rec of data.b)if(rec[11]?.[3]&&rec[11][2][0]>9.43){
  const [w,p]=rec[11][3],e=edge(rec[4],rec[5]),q=new Frame(null,e.cx,e.cz,e.a)
  for(let i=0;i<p.length-2;i+=2){
   const n=ceil(hypot(p[i+2]-p[i],p[i+3]-p[i+1])/.73)
   for(let j=0;j<=n;j++){
    let [x,,z]=q.p(p[i]+(p[i+2]-p[i])*j/n,0,p[i+1]+(p[i+3]-p[i+1])*j/n)
    if(nav.skin(x,z)===6)entries.push([x,z,w*.5])
   }
  }
 }
 let list=[]
 for(let [x,z,a,w]of [[9.81,45.337,pi/2,5.49],[9.81,68.737,pi/2,17.8],[9.81,82.587,pi/2,4.53],[9.61,-87.398,pi/2,20.4],[9.41,-120.348,pi/2,17.61],[-10.764,-47.832,pi/2,6.45],[-10.776,-66.032,pi/2,9.687],[24.063,-130.457,0,28],[39.88,-114.228,pi/2,28],[10.57,55.577,pi/2,6.458],[38.048,58.965,pi/2,9.814],[38.404,73.998,pi/2,8.71]]){
  const q=new Frame(null,x,z,a)
  nav.rect(q,0,0,w,1.518)
  insert(x,z,strip,[x,z,a,w],w*.51)
 }
 for(let [name,p] of data.lots||[]){
  // The two cars by the High Street garden face the planted
  // screen. The third space lines up with the walk into the court.
  if(p.length===8&&abs(p[0]+93.45)<.08&&abs(p[1]+373.23)<.08)continue
  // Whole Foods pickup, loading and public bays follow the store plan.
  if(p.length===32&&abs(p[0]+10.86)<.05&&abs(p[1]-465.95)<.05)continue
  // The parking polygon at Urban Lane covers the actual multilevel
  // structure. It has its own bay markings, lighting and parked cars.
  if(p.length===28&&abs(p[0]+283.73)<.05&&abs(p[1]-479.27)<.05)continue
  // The two 795 El Camino rows share the clinic’s paired ramp court.
  if(p.length===8&&((abs(p[0]+362.25)<.05&&abs(p[1]-370.31)<.05)||
    (abs(p[0]+373.8)<.05&&abs(p[1]-388.72)<.05)))continue
  if(name==='Emerson/Ramona Lot (Lot N)'){
   lotN(world,insert,list,p)
   continue
  }
  let {f,W,D}=plane(p)
  if(!W||D<5.3||W<9)continue
  let r=rng(f.x+f.z*38.98),n=clamp(round(D/15.835),1,9),wide=D/n
  let grid=wide<13.81?1:2
  let pitch=2.654,N=floor((W-.514)/pitch)
  let a=f.a
  // Slots at the edges leave room for the street approach and cross aisles.
  let rate=name?.7:abs(f.x-198)<202&&abs(f.z)<224?.616:.514
  if(f.x<-255&&f.z>424&&f.z<790)rate=.766
  for(let k=0;k<n;k++)for(let d of [-1,1]){
   if(d>0&&grid===1)continue
   let z=(k+.5)*wide-D/2+(wide/2-2.566)*d
   for(let j=0;j<N;j++){
    if(j<1||j>N-2||W>72&&j%22<2)continue
    let x=(j-.5*(N-1))*pitch
    let q=f.sub(x,z,d*pi*.5)
    let blue=j===2&&k===0&&d<0
    if(!inside(q.x,q.z,p)||nav.skin(q.x,q.z)!==6||railZone(q.x,q.z,2.3))continue
    if(abs(q.x)<10||abs(q.z)<11||nav.inside(q.x,q.z)||nav.occupied(q.x,q.z,1.084))continue
    let valid=true
    for(let t of [-2.153,0,2.153])for(let h of [-.922,.922]){
     let [u,,v]=q.p(t,0,h)
     if(!inside(u,v,p)||nav.skin(u,v)!==6||nav.inside(u,v)||nav.occupied(u,v,.136))valid=false
    }
    if(!valid||entries.some(([u,v,w])=>abs(u-q.x)<4.1&&abs(v-q.z)<4.1&&hypot(u-q.x,v-q.z)<w+2.856))continue
    let y=nav.height(q.x,q.z)
    insert(q.x,q.z,parkingBay,[q.x,q.z,q.a,blue,y],3)
    if(r()>rate||blue||list.length>3600)continue
    let i=r.pick([1,1,2,2,3,4,5,6,8,8,9,10,11,0])
    let [L,B]=specs[i]
    let s=q.sub(-.134+r.b(-.113,.084),r.b(-.087,.082),(r()>.844?pi:0)+r.b(-.031,.037))
    nav.rect(s,0,0,L-.16,B-.063,.098)
    list.push([s.x,s.z,s.a,i,r.pick(paint),y+.003])
   }
  }
  for(let k=1;k<n;k++){
   let q=f.sub(-(W*.27),k*wide-D/2)
   if(nav.skin(q.x,q.z)!==6||nav.occupied(q.x,q.z,.235))continue
   nav.disc(q.x,q.z,.223)
   world.light.add(q.x,q.z,10,.74)
   insert(q.x,q.z,light,[q.x,q.z])
  }
 }
 for(let [x,z,d,k]of [[9.34,49.974,1,'N'],[9.22,-101.33,1,'A'],[-9.821,-62.311,-1,'O'],[-77.16,-66.536,1,'O'],[39.92,-123.818,-1,'A'],[75.463,-101.695,-1,'C'],[9.426,79.047,1,'N']]){
  if(nav.occupied(x,z,.297))continue
  nav.disc(x,z,.115)
  insert(x,z,parkingSign,[x,z,d*pi/2,k])
 }
 return list
}

// Angled one-way circulation between Emerson and Ramona. The two
// middle islands have chevrons pointing opposite ways. Keep the final
// row shorter so the pub's pickets and outdoor tables reach the asphalt.
function lotN(world,insert,list,poly){
 const {nav}=world,R=rng(547),pitch=3.118
 for(let [x,z,n,a] of [
  [13.166,43.74,8,-1.003],
  [13.181,54.832,8,.986],[13.933,60.129,7,.986+pi],
  [13.746,69.446,7,2.151],[13.031,74.765,7,2.151+pi],
  [13.328,84.126,5,.971]
 ]){
  for(let i=0;i<n;i++){
   const q=new Frame(null,x+i*pitch,z,a),y=nav.height(q.x,q.z)
   const blue=i===3&&z<45
   insert(q.x,q.z,parkingBay,[q.x,q.z,q.a,blue,y],3)
   if(blue||nav.occupied(q.x,q.z,1.086)||R()>.678)continue
   let s=q.sub(-.157+R.b(-.097,.101),R.b(-.078,.073),R.b(-.025,.029)+(R()>.934?pi:0))
   const k=R.pick([0,1,1,3,4,5,6,7,10,11]),[L,B]=specs[k]
   let good=true
   for(let d of [-1,1])for(let e of [-1,1]){
    let [u,,v]=s.p(d*L*.5,0,e*B*.5)
    if(nav.occupied(u,v,.091)||!inside(u,v,poly)&&z<82)good=false
   }
   if(!good)continue
   nav.rect(s,0,0,L-.14,B-.064,.091)
   list.push([s.x,s.z,s.a,k,R.pick(paint),y+.003])
  }
 }
}
