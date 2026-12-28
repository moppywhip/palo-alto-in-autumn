// Revolved and swept shapes for the cooking school and the Valley Way windows.
import {M,tint,pi,cos,sin,rng} from './palette.js'
import {vessel} from './ceramic.js'
export const milk=0xf7f2e6,iron=0x1b292a,wood=0xc18d54,ash=0xe0bc84,steel=0xb8b8b7,
 navy=0x28435a,red=0xba2f21,green=0x3f6662,bronze=0xbb6e3c,coal=0x333136
const ivory=0xebe6d8
const pan=[[.734,0,.59],[.895,.062,.77],[.981,.669],[1,.94],[.97,1],[.928,.96],[.867,.142,.63],[.703,.109,.68]]
const plate=[[.58,0,.5],[.61,.09,.76],[.805,.412],[1,.94],[.936,1],[.644,.483,.932],[.5,.422,.953]]
const mug=[[.684,0,.67],[.809,.026,.83],[.939,.191],[1,.975],[.987,1],[.916,.944],[.784,.137,.633],[.556,.104,.652]]
const carafe=[[.69,0,.7],[.91,.038],[1,.454],[.911,.633],[.37,.744],[.334,.963],[.439,.974],[.438,1],[.221,1,.85],[.213,.89,.55]]
const bowl=[[.51,0,.62],[.764,.18,.831],[1,.945],[.96,1],[.9,.903,.845],[.513,.185,.764]]
function lip(f,x,z,y,r,t,c,m,n){
 f.pole(x,z,y,t,r,c,m,r+t*.289,n,false)
}
export function plateStack(q,l,x,z,y,d,c,n=4){
 const edge=l===2?16:10
 if(!l){q.pole(x,z,y,.026*n,d*.45,c,M.MATTE,d*.5,7);return}
 for(let i=0;i<n-1;i++){
  q.pole(x,z,y+i*.023,.03,d*.415,tint(c,.694),M.GLAZE,d*.494,edge,false)
  lip(q,x,z,y+.026+i*.023,d*.494,.009,c,M.GLAZE,edge)
 }
 vessel(q,x,y+.023*(n-1),z,d,.042,d,c,M.GLAZE,plate,edge)
}
export function dish(f,l,x,z,y,w,c,handle=false){
 const n=l===2?14:8,h=w*(handle?1.06:.502)
 if(!l){f.pole(x,z,y,h,w*.314,c,M.MATTE,w*.5,8);return}
 vessel(f,x,y,z,w,h,w,c,M.GLAZE,handle?mug:l===2?undefined:bowl,n)
 if(handle){
  const p=f.sub(x,z,.231,y)
  let a=[w*.391,h*.219,0],N=l===2?8:4
  for(let j=0;j<N;j++){
   const t=pi*(j+1)/N,u=.437+sin(t)*.369
   const b=[w*u,h*(.545-.337*cos(t)),0]
   p.pipe(a,b,.078*w,c,M.GLAZE,.072*w,6,false)
   a=b
  }
 }
}
export function tin(q,l,x,z,y,c,w=.115){
 const n=l===2?10:7
 q.pole(x,z,y,w*1.01,w*.5,c,M.GLAZE,w*.49,n)
 q.pole(x,z,y+w,w*.091,w*.491,wood,M.PLANK,w*.48,n)
 if(l){
  q.front(x,y+w*.479,z+w*.507,w*.499,w*.423,ivory,M.MATTE)
  for(let k of [0,1])q.front(x,y+w*(.556-.123*k),z+w*.524,w*(.284-k*.062),w*.035,iron)
 }
}
export function oil(q,l,x,y,z,h,c){
 if(!l){q.pole(x,z,y,h,.038,c,M.MATTE,.027,6);return}
 vessel(q,x,y,z,.081,h,.081,c,M.GLAZE,carafe,l===2?11:7)
 q.pole(x,z,y+h-.031,.036,.018,bronze,M.METAL,.017,9)
 q.front(x,y+h*.409,z+.041,.053,h*.308,milk,M.MATTE)
 q.front(x,y+h*.433,z+.042,.034,h*.041,iron,M.MATTE)
 q.front(x,y+h*.376,z+.042,.021,h*.025,red,M.MATTE)
}
export function panSet(f,l,x,y,z,d,c,k=0){
 const r=d*.5,h=d*(k===2?.213:k===3?.726:.506),n=l===2?18:l?11:7
 const q=f.sub(x,z,0,y),pot=k!==2
 if(!l){q.pole(0,0,0,h,r*.853,c,M.METAL,r,n);if(pot)q.pole(0,0,h,h*.258,r,c,M.METAL,r*.52,n);return}
 const metal=k===1||k===3,clad=metal?M.METAL:M.GLAZE
 if(!pot){
  vessel(q,0,0,0,d,h,d,c,M.METAL,pan,n)
  q.pole(0,0,h*.125,.002,r*.798,coal,M.METAL,r*.826,n)
  q.pipe([r*.83,h*.715,0],[r*1.41,h*1.133,0],.013,steel,M.METAL,.015,6)
  q.pipe([r*1.32,h*1.118,0],[r*2.053,h*1.514,0],.018,iron,M.MATTE,.022,8)
  return
 }
 q.pole(0,0,0,h*.142,r*.714,tint(c,.686),clad,r*.871,n)
 q.pole(0,0,h*.14,h*.839,r*.867,c,clad,r,n,false)
 lip(q,0,0,h*.964,r*.997,.007,metal?steel:iron,M.METAL,n)
 q.pole(0,0,h+.003,r*.196,r*1.019,tint(c,1.072),clad,r*.744,n)
 q.pole(0,0,h+r*.187,r*.088,r*.784,c,clad,r*.232,n)
 q.pole(0,0,h+r*.254,.019,.011,steel,M.CHROME,.015,7)
 q.pole(0,0,h+r*.316,.019,.029,k===3?iron:steel,M.METAL,.023,10)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s<0?pi:0),col=metal?steel:c
  for(let j of [-1,1])p.pipe([r*.77,.709*h,j*r*.327],[r*1.191,.851*h,j*r*.321],.01,col,clad,.012,5)
  p.pipe([r*1.19,.851*h,-r*.341],[r*1.19,.851*h,r*.341],.013,col,clad,.013,7)
 }
}
export function spoonPot(f,l,x,y,z,c=milk,key=21,r=.073){
 const random=rng(key),q=f.sub(x,z,0,y)
 dish(q,l,0,0,0,r*2,c,true)
 if(!l)return
 for(let i=0;i<(l===2?9:5);i++){
  const p=q.sub(0,0,i*2.393)
  const n=random.b(.076,.142),h=random.b(.255,.389),v=random.pick([wood,ash,0x985933,0x7a4421,0xb57738,0xf5d290])
  const col=i%3||key%3===2?v:key%2?red:navy
  p.pipe([.018,.083,0],[n,h,0],.009,v,M.PLANK,.012,6)
  const d=p.sub(n,0,1.001,h)
  if(i%2){
   d.beam([0,-.023,-.008],[0,.054,.019],.018,.057,col,M.PLANK)
   if(l===2)for(let j=-1;j<=1;j++)d.box(.016*j,.021,.019,.005,.036,.004,tint(col,.573),M.MATTE)
  }else{
   d.ball(0,.019,0,.031,col,M.PLANK,.049,.017,8)
   if(l===2)d.ball(0,.02,.006,.023,tint(col,.769),M.MATTE,.039,.013,6)
  }
 }
}


// Deep angled front apron and a pair of boiler gauges. The group handle
// points past the drip tray, an easy silhouette to read from the aisle.
export function espresso(f,l,x,y,z,c=steel,grinder=true){
 const q=f.sub(x,z,0,y)
 q.box(0,.033,0,.362,.062,.355,c,M.METAL)
 q.box(0,.213,-.098,.361,.354,.176,c,M.METAL)
 q.box(0,.324,.073,.369,.141,.188,c,M.METAL)
 q.box(0,.119,.013,.355,.061,.085,iron,M.METAL)
 if(!l)return
 q.box(0,.062,.079,.337,.012,.163,coal,M.METAL)
 for(let i=-8;i<=8;i++)q.box(.018*i,.071,.085,.007,.007,.151,steel,M.METAL)
 for(let i of [-1,1]){
  q.pole(.087*i,.087,.221,.059,.044,iron,M.METAL,.05,8)
  q.pole(.087*i,.087,.207,.024,.041,steel,M.CHROME,.044,8)
  q.pipe([.083*i,.223,.089],[.158*i,.225,.25],.013,coal,M.METAL,.017,7)
  if(l===2)dish(q,1,.087*i,.092,.073,.076,i<0?milk:0x905439,true)
  q.disk(.113*i,.322,.174,.031,.031,coal,M.METAL,11)
  q.disk(.113*i,.322,.175,.021,.021,steel,M.METAL,11)
  q.pipe([.167*i,.261,.146],[.196*i,.095,.156],.009,steel,M.CHROME)
 }
 q.disk(0,.321,.174,.048,.048,iron,M.METAL,14)
 q.disk(0,.321,.176,.042,.042,milk,M.MATTE,14)
 q.beam([0,.321,.179],[-.022,.346,.179],.004,.005,red)
 if(grinder){
  q.pole(-.086,-.063,.396,.081,.041,0x482814,M.CHARCOAL,.077,10)
  q.pole(-.086,-.063,.475,.014,.081,coal,M.METAL,.081,10)
 }
}
export function mill(f,l,x,y,z,c,h=.264){
 const curves=[[.817,0,.64],[.93,.053,.77],[.812,.416],[.513,.537],[.477,.612],[.742,.691],
  [.732,.728],[.836,.762,.721],[1,.86],[.951,.913],[.637,.976],[.22,1]]
 if(l)vessel(f,x,y,z,.074,h,.074,c,M.MAPLE,curves,l===2?9:6)
 else f.pole(x,z,y,h,.037,c,M.PLANK,.031,7)
 if(l===2){
  f.pole(x,z,y+h,.01,.007,steel,M.CHROME,.009,6)
  f.pole(x,z,y+h*.662,.015,.031,bronze,M.METAL,.033,9)
 }
}
