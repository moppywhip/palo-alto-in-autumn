import {M,ceil,pi,hypot,mix} from '../palette.js'
import {glass} from '../display.js'
import {book,rise,hub,flight,mouth,railEnd,lip,well,wing,rear,back,alcove,edge,place,wall,solid} from './bookPlan.js'

const steel=0x242229,hand=0xb38751,brass=0xccac74,tile=0xebebe9
const {edge:r,leg}=flight,h=rise/2
// Powder-coated standards and punched infill panels with two rows
// of rosettes. The grip follows the pitch of each run.
function rail(p,from,to,l,step=false){
 const [x,y,z]=from,[X,Y,Z]=to,L=hypot(X-x,Z-z)
 const at=(s,t)=>[mix(x,X,s),mix(y,Y,s)+t,mix(z,Z,s)]
 const n=ceil(L/1.52),a=Math.atan2(Z-z,X-x)
 p.beam(at(0,.142),at(1,.142),.042,.046,steel,M.METAL)
 p.beam(at(0,.941),at(1,.941),.042,.042,steel,M.METAL)
 p.pipe(at(0,1.04),at(1,1.04),.047,hand,M.MAPLE,.047,l===2?10:6)
 if(step){
  p.beam(at(0,-.178),at(1,-.178),.3,.087,0x44414a,M.METAL)
  p.beam(at(0,.018),at(1,.018),.066,.064,steel,M.METAL)
 }else if(l){
  const f=p.sub((x+X)/2,(z+Z)/2,a,y)
  glass(f,0,L,.138,.922,0,.256)
 }
 for(let i=0;i<=n;i++){
  const [x,y,z]=at(i/n,0)
  p.box(x,y+.521,z,.048,1.026,.048,steel,M.METAL)
  if(!l)continue
  p.box(x,y+.087,z,.094,.082,.094,0x605442,M.METAL)
  p.pole(x,z,y+.916,.037,.043,brass,M.CHROME,.043,7)
  if(!step||i===n)continue
  const count=l===2?8:4
  for(let j=1;j<count;j++){
   const [u,v,w]=at((i+j/count)/n,.523)
   const q=p.sub(u,w,a,v)
   q.box(0,0,0,.014,.818,.014,steel,M.METAL)
   if(l===2&&j%2)for(let d of [-.249,.249]){
    const k=q.sub(0,0,0,d)
    for(let s of [-1,1]){
     k.beam([s*.047,0,0],[0,.057,0],.012,.019,steel,M.METAL)
     k.beam([s*.047,0,0],[0,-.057,0],.012,.019,steel,M.METAL)
    }
   }
  }
 }
}
function steps(p,y,l){
 const n=11
 for(let i=0;i<n;i++){
  const Y=y+(i+1)*h/n,z=leg*(.5-(i+.5)/n)
  p.box(0,Y-h/n/2,z,2*r-.061,h/n,leg/n+.001,tile,M.CONCRETE)
  p.box(0,Y-.018,z+leg/n*.5-.011,2*r-.042,.039,.057,0x403f42,M.MATTE)
  if(l)p.flat(0,Y+.003,z+leg/n*.5-.044,2*r-.075,.023,0x756d60,M.MATTE)
 }
 p.beam([0,y-.095,leg*.5],[0,y+h-.095,-leg*.5],.247,2*r-.144,0xe6dfcd,M.STUCCO)
 for(let s of [-1,1])rail(p,[s*r,y+.076,leg*.5],[s*r,y+h+.076,-leg*.5],l,true)
 if(y!==0)for(let x of [-.292,.292]){
  const q=p.sub(x,0)
  q.pipe([0,.815,leg*.5],[0,.815+h,-leg*.5],.025,hand,M.MAPLE,.025,9)
  for(let t of [-1,1])q.box(0,.453+(h*(1-t)/2),t*leg*.5,.034,.843,.034,steel,M.METAL)
 }
}
function stair(p,_,l){
 p.box(0,h-.141,0,r*2+.058,.28,r*2+.057,tile,M.CONCRETE)
 p.box(0,.83,0,r*2-.263,1.651,r*2-.324,0x95552b,M.MAPLE)
 rail(p,[-r,h+.069,r],[r,h+.069,r],l,true)
 for(let s of [-1,1])steps(p.sub(s*(r+leg*.5),0,-s*pi/2),0,l)
 steps(p.sub(0,-(r+leg*.5)),h,l)
}
function gallery(f,_,l){
 for(let s of [-1,1]){
  rail(f,[s*well,0,-lip],[s*well,0,railEnd],l)
  rail(f,[s*well,0,railEnd],[s*r,0,railEnd],l)
 }
 rail(f,[-well,0,-lip],[well,0,-lip],l)
}
export function centerStair(plan,upper){
 const q=book(),g=book(null,1)
 place(plan,q.sub(0,hub),8,stair)
 place(plan,g.sub(0,0),25,gallery)
 wall(plan,q,-mouth,hub+r,mouth,hub+r,.054)
 for(let s of [-1,1]){
  wall(plan,q,s*mouth,hub-r,s*r,hub-r,.053)
  wall(plan,q,s*r,hub-r,s*r,railEnd,.053)
  wall(upper,g,s*r,railEnd,s*well,railEnd,.069)
  wall(upper,g,s*well,railEnd,s*well,-lip,.063)
  wall(upper,g,s*r,railEnd,s*r,hub-r,.056)
  wall(upper,g,s*r,hub-r,s*mouth,hub-r,.053)
  wall(upper,g,s*wing,-edge,s*wing,-rear)
 }
 wall(upper,g,-wing,-edge,wing,-edge)
 for(let s of [-1,1]){
  wall(upper,g,s*wing,-rear,s*alcove,-rear)
  wall(upper,g,s*alcove,-rear,s*alcove,-back)
 }
 wall(upper,g,-alcove,-back,alcove,-back)
 wall(upper,g,-well,-lip,well,-lip,.068)
 wall(upper,g,-mouth,hub+r,mouth,hub+r,.054)
 // Below the head of the high flight the transverse aisle is open.
 solid(plan,q.sub(0,railEnd-.307),2*r-.128,.473,.032)
}
