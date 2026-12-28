// Repeating, cast plaster shields over the west doorway next to the
// Varsity. Each pilaster carries a flame finial and two scrolling stems.
// The oval cartouches alternate with straighter Renaissance shields.
import {M,TAU,tint} from './palette.js'
import {sign} from './atlas.js'

const white=0xfdfcf7,warm=0xf3eee8,ivory=0xfffef7,rose=0xebcbbb
const back=0xd4c9bc,stone=M.STUCCO,plaster=M.STUCCO
const span=5.413,step=span/7,sides=[-1,1]
const shield=[[0,.234],[.074,.201],[.174,.181],[.151,.071],[.149,-.119],[.129,-.167],[.058,-.196],[0,-.237]]
const oval=[[0,.214],[.087,.202],[.143,.141],[.158,.029],[.124,-.123],[.097,-.17],[0,-.221]]
function contour(q,l,pts,curved){
 const points=pts.concat(pts.slice(1,-1).reverse().map(([x,y])=>[-x,y]))
 const at=(i,k,d)=>q.p(points[i][0]*k,points[i][1]*k,d)
 for(let i=0;i<points.length;i++){
  const j=(i+1)%points.length
  q.b.tri(q.p(0,0,.098),at(j,1,.098),at(i,1,.098),white,plaster,[0,0,-1])
  for(let [k,K,d,D,c]of [
   [1,1.041,.098,.106,rose],[1.041,1.109,.106,.102,ivory],[1.109,1.239,.102,.078,warm],
   [1.239,1.28,.078,.009,back]
  ])q.b.quad(at(i,k,d),at(j,k,d),at(j,K,D),at(i,K,D),c,stone)
 }
 if(curved)q.beam([-.129,.12,.105],[.113,-.132,.105],.033,.009,rose,stone)
 else{
  q.box(0,-.002,.105,.025,.406,.009,rose,stone)
  q.box(0,.039,.104,.287,.025,.008,rose,stone)
 }
 if(!l)return
 for(let s of sides){
  for(let [x,y,r]of [[.193,.155,.035],[.212,.085,.031],[.207,-.002,.026],[.193,-.081,.029],[.188,-.167,.022]]){
   const a=curved?1.11:1
   q.ball(s*x*a,y,.063,r,warm,stone,r*1.114,r*1.412,5)
  }
  q.pipe([s*.036,.261,.054],[s*.151,.218,.077],.037,ivory,stone,.019,7)
  if(curved)q.pipe([s*.014,-.239,.046],[s*.197,-.331,.063],.053,warm,stone,.029,7)
  if(l===2){
   // Leaves at the crown, shoulder and hollow of the two escutcheons.
   for(let [x,y,a,b,d]of [[.024,.234,.037,.341,.073],[.08,.226,.174,.28,.056],
    [.153,.188,.26,.176,.071],[.194,.064,.258,.121,.067],
    [.168,-.123,.226,-.092,.069],[.108,-.226,.157,-.206,.062]]){
    q.pipe([s*x,y,d],[s*a,b,d+.018],.033,warm,stone,.006,6)
   }
   if(curved){
    q.ball(s*.172,-.298,.067,.059,warm,stone,.054,.051,6)
    q.disk(s*.192,-.302,.112,.031,.034,back,stone,9)
    q.ball(s*.19,-.31,.108,.019,white,stone,.017,.01,5)
   }
  }
 }
 q.ball(0,-.291,.049,.042,white,stone,.061,.052,6)
 q.pole(0,.049,.241,.077,.062,white,stone,.045,6)
 q.ball(0,.323,.06,.037,white,stone,.051,.046,7)
 if(l===2)q.ball(0,.238,.106,.039,ivory,stone,.033,.025,5)
}
function pilaster(f,l,x){
 const q=f.sub(x,0)
 q.box(0,3.424,.057,.123,1.211,.09,warm,stone)
 for(let [y,h,w,t,c]of [[2.912,.094,.156,.123,white],[2.976,.048,.119,.131,ivory],
  [3.104,.216,.124,.097,warm],[3.262,.074,.118,.122,white],
  [3.339,.086,.163,.133,white],[3.398,.039,.151,.161,ivory],
  [3.697,.074,.174,.144,white],[3.767,.044,.181,.143,ivory],
  [3.954,.093,.173,.151,white],[4.071,.133,.151,.136,warm]]){
  q.box(0,y,t*.5+.051,w,h,t,c,stone)
 }
 q.pole(0,.078,4.132,.106,.083,white,stone,.057,7)
 q.ball(0,4.248,.091,.072,white,stone,.084,.069,7)
 q.pole(0,.083,4.278,.103,.069,ivory,stone,.005,8)
 if(!l)return
 q.ball(0,3.51,.154,.045,white,stone,.109,.039,6)
 q.ball(0,3.133,.15,.042,white,stone,.076,.042,6)
 for(let y of [3.027,3.196,3.443,3.65,3.844]){
  q.box(0,y,.143,.116,.029,.071,white,stone)
 }
 if(l===2)for(let s of sides){
  for(let y of [3.133,3.431,3.519,3.597,3.861]){
   q.pipe([.017*s,y-.026,.158],[.066*s,y+.069,.137],.018,ivory,stone,.006,5)
  }
  q.pole(s*.027,.126,4.014,.263,.025,white,stone,.014,6)
 }
}
function vine(q,l){
 for(let s of sides){
  q.beam([s*.064,.075,.035],[s*.194,.162,.056],.05,.054,warm,stone)
  q.beam([s*.171,.089,.021],[s*.334,.211,.041],.057,.043,warm,stone)
  if(l){
   for(let [x,y,r]of [[.284,.176,.062],[.124,.119,.044]]){
    q.ring(x*s,y,.062,r,r,.027,white,stone,9,0,TAU)
    q.ball((x-.013)*s,y+.014,.062,.029,ivory,stone,.031,.028,6)
   }
   if(l===2){
    for(let [x,y,X,Y]of [[.087,.117,.013,.174],[.128,.099,.207,.105],[.15,.117,.21,.24],[.22,.192,.335,.257],[.186,.091,.253,.128]]){
     q.pipe([s*x,y,.059],[s*X,Y,.077],.027,white,stone,.007,6)
    }
   }
  }
 }
 q.pole(0,.05,.053,.194,.062,warm,stone,.013,7)
 q.ball(0,.239,.05,.033,white,stone,.04,.027,6)
}
export function frieze(f,l){
 f.front(0,3.394,.007,span+.113,1.178,0xddcfb7,plaster)
 // Three steps at the base. A band of foliate relief between shelves
 // and a final coping below the finials.
 for(let [y,h,d,c]of [[2.735,.046,.174,warm],[2.814,.125,.125,white],[2.886,.039,.144,ivory],
  [3.708,.061,.103,warm],[3.828,.179,.088,0xe4dccb],
  [3.963,.095,.163,warm],[4.036,.081,.181,white],[4.097,.053,.204,white]]){
  f.box(0,y,d*.5-.006,span+.142,h,d,c,stone)
 }
 for(let j=0;j<8;j++){
  const x=(j-3.5)*step
  pilaster(f,l,x)
  if(j===7)continue
  const p=f.sub(x+step*.5,0)
  const curved=j%2!==0
  contour(p.sub(0,0,0,3.308),l,curved?oval:shield,curved)
  vine(p.sub(0,0,0,4.018),l)
  if(l)for(let i=-3;i<=3;i++){
   p.pipe([i*.089-.014,3.787,.074],[i*.089+.016,3.891,.093],.033,white,stone,.014,6)
   if(l===2)p.pipe([i*.089-.003,3.836,.091],[i*.089-.029,3.901,.123],.021,ivory,stone,.01,6)
  }
 }
}
export function goldLetters(f,l){
 const c=0xf3b538,trim=0x382a21
 for(let [u,y,w,h,t]of [[-1.492,4.741,.488,.586,'O'],[-1.076,4.678,.309,.413,'2'],[.459,4.744,2.616,.631,'VALLEY']]){
  for(let i=l?0:3;i<5;i++){
   const d=.023+i*.017
   sign(f,u+(4-i)*.006,y-(4-i)*.005,d,w,h,t,i===4?c:trim,'Sans',730,1,false,true)
  }
 }
 if(l)for(let i=0;i<8;i++)f.box(-1.469+i*.398,4.81,.044,.077,.074,.104,tint(trim,1.142),M.METAL)
}
