// Smaller pieces shared by the two Emerson restaurants. Seat frames
// point from the back of the chair (+z is the view toward the table).
import {M,TAU,sin,cos,tint,rng} from './palette.js'
import {vessel} from './ceramic.js'
import {surface} from './tableware.js'
import {goblet,rocks} from './stemware.js'
import {leaf} from './unionCraft.js'

const bone=0xf1ebdc,walnut=0x613621,brass=0xbc9150,steel=0xb3b3ab,iron=0x302c28
export function pedestal(q,y,l){
 q.pole(0,0,.022,y-.025,.049,iron,M.METAL,.048,7)
 if(!l)return
 q.pole(0,0,.009,.031,.243,0x362e25,M.METAL,.212,11)
 q.pole(0,0,y-.073,.067,.061,iron,M.METAL,.124,7)
}
export function seatFrame(q,l,y,paint){
 const n=l>1?6:4
 for(let s of [-1,1])for(let k of [-1,1]){
  q.pipe([.211*s,.013,.205*k],[.176*s,y,.155*k],.015,paint,M.MAPLE,.024,n,false)
  if(l===2)q.pole(.211*s,.205*k,.006,.02,.015,iron,M.METAL,.016,5)
 }
}
const pad=[[.814,0],[.937,.068],[1,.357],[.997,.633],[.946,.901],[.764,1]]
export function cushion(q,l,c,y){
 if(!l)q.box(0,y-.026,0,.421,.053,.385,c,M.FABRIC)
 else vessel(q,0,y-.062,.004,.437,.062,.401,c,M.FABRIC,pad,l>1?15:9,.39)
}
// The padded back curves around a walnut rail. Vary the cross-section
// near the top and bottom to soften the corners without vertical seams.
const shell=[[.134,.001],[.863,.007],[.991,.123],[1,.354],[.967,.843],[.901,.968],[.752,.991],[.074,1]]
const bend=x=>Math.sign(x)*Math.pow(Math.abs(x),.483)
export function shellChair(q,l,y=.459){
 const c=0xf0e4d4
 if(l)seatFrame(q,l,y-.013,walnut)
 cushion(q,l,c,y)
 if(!l){q.box(0,y+.136,-.198,.407,.296,.045,c,M.VINYL);return}
 if(y>.65){
  for(let s of [-1,1])q.box(.201*s,.281,0,.027,.032,.378,walnut,M.MAPLE)
  q.box(0,.284,.187,.384,.033,.041,brass,M.CHROME)
 }
 surface(q,l>1?16:9,shell.length-1,(u,t,j)=>{
  const [r,h]=shell[j],x=r*bend(cos(u*TAU))
  const z=-.179-.074*h+.062*x*x+.034*r*bend(sin(u*TAU))
  return [.225*x,y-.029+.377*h,z,c,.896+.104*h]
 },M.VINYL)
 for(let s of [-1,1]){
  q.beam([.174*s,y-.091,-.152],[.181*s,y+.181,-.222],.032,.036,walnut,M.MAPLE)
  q.beam([.183*s,y+.181,-.222],[0,y+.184,-.252],.042,.029,walnut,M.MAPLE)
 }
}

export function tableLamp(q,l){
 q.pole(0,0,.211,.028,.088,brass,M.CHROME,.058,12)
 q.pole(0,0,0,.213,.0085,brass,M.CHROME,.0085,6)
 if(l===2){
  q.pole(0,0,0,.012,.051,brass,M.CHROME,.041,10)
  q.pole(0,0,.205,.007,.071,0xffedb5,M.GLOW,.076,10)
 }
}

const rim=[[.497,.04,.68],[.727,.123],[.98,.817],[1,.96],[.962,1],[.691,.308],[.268,.277]]
// Origin on the surface of the table, at the near edge. Put a plate
// and rolled napkin in front of each diner, leaving the two sides free.
export function setting(q,l,linen,wine=false,ready=true){
 if(!l)return
 if(l<2){q.pole(0,.173,.001,.019,.092,bone,M.GLAZE,.104,9);return}
 vessel(q,0,.001,.169,.229,.024,.229,bone,M.GLAZE,rim,12)
 if(ready){
  if(wine){
   q.box(0,.029,.155,.106,.019,.164,linen,M.FABRIC)
   q.box(.005,.043,.15,.104,.011,.155,tint(linen,1.133),M.FABRIC)
   q.pipe([-.046,.038,.071],[-.046,.038,.225],.011,linen,M.FABRIC,.011,6)
  }
  else{
   q.pipe([0,.038,.059],[0,.046,.252],.026,linen,M.FABRIC,.026,8)
   q.pipe([0,.043,.138],[0,.044,.167],.028,0x71583a,M.METAL,.028,8,false)
  }
 }else{
  q.pole(0,.17,.011,.005,.079,wine?0xddd2a3:0xc16535,M.GLAZE,.077,11)
  for(let i=0;i<4;i++)q.ball(.048*cos(i*1.571),.024,.17+.048*sin(i*1.571),.017,i===2?0xa23520:0x697c35,M.MATTE,.011,.021,5)
 }
 for(let s of [-1,1]){
  q.box(.136*s,.006,.148,.012,.009,.177,steel,M.CHROME)
  if(s>0)q.box(.138,.009,.219,.021,.004,.069,steel,M.CHROME)
  else{
   q.box(-.136,.009,.2,.026,.007,.026,steel,M.CHROME)
   for(let j=-1;j<=1;j++)q.box(-.136+.009*j,.009,.229,.005,.005,.041,steel,M.CHROME)
  }
 }
 if(wine){
  goblet(q.sub(.191,.256),l,ready?0:0x842f2c,.209)
  goblet(q.sub(.086,.311),1,0,.173)
 }else rocks(q.sub(.174,.298),l,.117,.029,.04)
}

export function potted(q,l,seed){
 const r=rng(seed)
 q.pole(0,0,0,.491,.201,0xb99b7f,M.STONE,.256,12)
 q.pole(0,0,.454,.042,.26,iron,M.METAL,.26,12)
 if(l)q.pole(0,0,.496,.006,.226,0x48382d,M.SOIL,.225,12)
 for(let i=0;i<(l===2?19:9);i++){
  const p=q.sub(0,0,i*2.403),h=r.b(.814,1.552),x=r.b(.091,.272)
  p.pipe([0,.439,0],[x,h,0],.012,0x545635,M.MATTE,.007,4,false)
  leaf(p.sub(x,0,r.b(-.21,.21),h),r,l>0?1:0,r.b(.174,.352),r.b(-.261,.044))
 }
}
export function vignette(q,l,x,d,seed){
 const R=rng(seed)
 const p=q.sub(x,-d)
 p.pole(0,0,0,.246,.059,0x645950,M.GLAZE,.051,9)
 for(let i=0;i<7;i++){
  const f=p.sub(0,0,i*2.46),a=R.b(.113,.343),h=R.b(.38,.762)
  f.pipe([0,.193,0],[a,h,0],.0056,0x51492f,M.PLANK,.003,4,false)
  if(!l)continue
  for(let k=0;k<3;k++){
   const t=.624+.172*k
   f.ball(a*t,.193+(h-.193)*t,0,.027,R.pick([0xa42a4b,0xbd4a52,0xd79178]),M.FABRIC,.037,.021,5)
  }
 }
}

// Group bottles on stepped rails and put a legible collar and label on
// the foreground bottles only. R is local to this worktop, so changing a
// shelf never repositions guests or fixtures.
export function barStock(q,l,R,n,spacing=.117,secondary=false){
 const count=secondary&&l===1?Math.ceil(n/2):n,N=l===2?8:5
 for(let i=0;i<count;i++){
  const v=q.sub((i-.5*(count-1))*n*spacing/count,R.b(-.015,.015),R.b(-.36,.361))
  const w=R.b(.035,.049),h=R.b(.123,.209),r=R.b(.012,.021)
  const color=R.pick([0x385446,0x996026,0x813d24,0xb7822e,0x5a3228,0x7d7972,0x758682,0x25453c,0x532b1f])
  const c=R.pick([0x382d2c,brass,0x9b3022,0x4e4737,0xe5d2b2])
  v.pole(0,0,0,h,w,color,M.GLAZE,w,N,false)
  v.pole(0,0,h,.037,w,color,M.GLAZE,r,N,false)
  v.pole(0,0,h+.036,.071,r,color,M.GLAZE,r,N,false)
  if(l>1)v.pole(0,0,h+.098,.027,r+.003,c,M.METAL,r+.003,6)
  const label=R.pick([0xeab451,bone,0x9c6044,0xccd9d3,0xb7a999,0x853728,0x2d393a,0xead8a4])
  v.front(0,h*.528,w+.001,w*1.482,h*.552,label,M.MATTE)
  if(l===2&&!secondary){
   v.front(0,h*.509,w+.002,w*1.27,.009,c,M.MATTE)
   v.disk(0,h*.701,w+.002,.011,.011,brass,M.METAL,7)
  }
 }
}
export function serviceStack(q,l,n,c=bone,r=.128){
 if(!l)return
 for(let i=0;i<n;i++){
  q.pole(0,0,i*.022,.028,r*.757,c,M.GLAZE,r,l>1?13:8)
  if(l>1)q.pole(0,0,i*.022+.024,.006,r+.002,tint(c,1.09),M.GLAZE,r+.002,11,false)
 }
}
// Rack and inverted glasses. The bowl tapers to a small foot in
// the groove of the rack and opens over the prep area.
export function rack(q,l,n){
 const w=.122*n
 q.box(0,-.025,0,w,.014,.118,steel,M.CHROME)
 for(let i=0;i<n;i++){
  const v=q.sub(.122*(i-.5*(n-1)),0)
  v.pole(0,0,-.093,.078,.004,steel,M.CHROME,.004,5)
  v.pole(0,0,-.168,.077,.048,0x1b4d00,78,.012,l===2?8:5,false)
  v.pole(0,0,-.172,.004,.051,0xd0d6da,M.CHROME,.05,8,false)
  if(l===2)v.pole(0,0,-.099,.019,.02,0x8fa2a7,M.CHROME,.004,5,false)
 }
}

export const subway=-114
// A recessed grease filter, repeated in bays along the stainless hood.
export function vent(q,l,w){
 q.box(0,0,0,w,.253,.039,0x4f5653,M.METAL)
 for(let s of [-1,1])q.box(0,.119*s,.023,w+.017,.016,.032,steel,M.CHROME)
 for(let i=-4;i<=4;i++){
  const x=i*w/9
  q.beam([x-.019,-.112,.031],[x+.019,.114,.031],.015,.012,0x969994,M.CHROME)
 }
 if(l===2)q.box(w*.33,-.042,.037,.089,.018,.029,iron,M.METAL)
}
export function chefTools(q,l){
 // Squeeze bottles, spoons, spatulas and a pair of tongs in a bain.
 for(let i of [-1,0,1]){
  const v=q.sub(i*.092,0),h=i===0?.134:.167,c=i===-1?0xa04b27:i===0?0xe9d5ae:0xc9a552
  v.pole(0,0,0,h,.036,c,M.GLAZE,.037,7)
  v.pole(0,0,h,.058,.022,bone,M.METAL,.004,6)
 }
 const v=q.sub(.247,.012)
 v.pole(0,0,0,.171,.069,steel,M.CHROME,.078,9)
 v.pole(0,0,.171,.002,.066,iron,M.METAL,.066,8)
 for(let i=-2;i<=2;i++){
  const t=.343+.048*sin(2.5*i),x=i*.067
  v.pipe([0,.062,0],[x,t,.017],.007,steel,M.CHROME,.009,5,false)
  if(l===2)v.sub(x,.017,.074*i).ball(0,t,0,.022,i===2?walnut:steel,M.CHROME,.033,.009,6)
 }
}
