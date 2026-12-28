// Suite 1. The public walk turns past the open-air room on El Camino.
// Distances follow the diagonal wall towards El Palo Alto Avenue.
import {M,pi,TAU,max,min,cos,sin,round,rng,tint} from './palette.js'
import {printView} from './peninsulaPrints.js'
import {sign} from './atlas.js'
import {glazing,entry} from './display.js'
import {village,arcadeGrade} from './villagePlan.js'
import {bush,tuft,pots,greens,gardenTree} from './garden.js'
import {shopHome,tableLamp} from './villageGoods.js'
import {fallen} from './leaf.js'

const cream=0xf7f3e8,pine=0xcf9b68,birch=0xe0b683,sand=0xc39868,cedar=0x94653b,
 brown=0x5d402b,iron=0x333234,slate=0x4d5e72,light=0xffdda5
const start=[-7.87,-25.32,1.142]
function woodScreen(q,w,l){
 let n=max(1,round(w/1.916))
 for(let i=0;i<=n;i++)q.box(w*i/n,.597,0,.104,1.199,.102,pine,M.PLANK)
 if(!l)q.box(w*.5,.569,0,w,1.11,.059,birch,M.PLANK)
 else for(let i=0;i<8;i++){
  let y=i*.143+.116
  for(let j=0;j<n;j++){
   let x=(j+.5)*w/n,c=tint(birch,.908+.127*cos(j*7+i*.974))
   q.box(x,y,0,w/n-.086,.108,.038,c,M.PLANK)
   if(l===2)for(let s of [-1,1])q.disk(x+s*(w/n*.5-.087),y,.021,.004,.004,0x87572d,M.METAL,5)
  }
 }
}
function woven(f,l){
 f.pipe([0,2.77,0],[0,2.258,0],.006,brown,M.METAL,.007,5)
 f.pole(0,0,2.122,.249,.167,0xb5814e,M.FABRIC,.083,11)
 f.pole(0,0,1.992,.137,.112,0xd89c61,M.FABRIC,.169,11)
 f.pole(0,0,1.983,.021,.096,light,M.GLOW,.109,10)
 if(l!==2)return
 for(let j=0;j<14;j++){
  const t=j*TAU/14,c=cos(t),s=sin(t)
  f.pipe([.119*c,1.986,.119*s],[.18*c,2.126,.18*s],.006,sand,M.PLANK,.008,4)
  f.pipe([.18*c,2.124,.18*s],[.084*c,2.369,.084*s],.008,birch,M.PLANK,.005,4)
 }
 for(let [r,y] of [[.162,2.081],[.18,2.129],[.153,2.206]])f.pole(0,0,y,.009,r,cedar,M.PLANK,r,14,false)
}
function cafeChair(f,l){
 f.pole(0,0,.418,.044,.206,cream,M.FABRIC,.211,12)
 if(l===2)for(let j=-3;j<=3;j++){
  const x=j*.052,w=Math.sqrt(.205**2-x*x)
  f.box(x,.442,0,.022,.004,w*1.92,slate,M.FABRIC)
 }
 for(let s of [-1,1]){
  for(let t of [-1,1])f.pipe([.181*s,.01,.176*t],[.113*s,.423,.122*t],.015,sand,M.PLANK,.022,6)
  f.pipe([.154*s,.294,-.146],[.19*s,.757,-.232],.018,pine,M.PLANK,.016,6)
  f.pipe([.115*s,.268,.141],[.117*s,.268,-.155],.014,pine,M.PLANK,.014,5)
 }
 for(let i=-4;i<=4;i++){
  const x=i*.039
  f.pipe([x,.511,-.193],[x,.781+.072*cos(x*7.748),-.237],.018,i%2?cream:slate,M.FABRIC,.018,7)
 }
 if(l===2)for(let j=-6;j<6;j++){
  const a=j*.2,b=(j+1)*.2
  f.pipe([.201*sin(a),.733+.148*cos(a),-.239],[.201*sin(b),.733+.148*cos(b),-.239],.018,birch,M.PLANK,.018,5)
 }
}
function dining(q,l){
 let r=rng(16)
 q.box(0,.775,0,2.167,.093,1.026,sand,M.PLANK)
 for(let j of [-1,1]){
  q.box(j*.749,.382,0,.09,.742,.151,pine,M.PLANK)
  q.box(j*.749,.073,0,.131,.116,.869,sand,M.PLANK)
  if(l)for(let k of [-1,0,1])cafeChair(q.sub(.656*k,j*.795,(j===1?pi:0)+r.b(-.15,.159)),l)
 }
 if(!l)return
 for(let i=-4;i<=4;i++)q.box(.221*i,.824,0,.218,.009,.999,tint(pine,r.b(.942,1.062)),M.PLANK,17)
 for(let [x,z,s] of [[-.366,.124,.658],[-.151,-.082,1.248],[.174,.01,.826]]){
  q.pole(x,z,.831,.168*s,.091*s,cream,M.MATTE,.127*s,10)
  q.pole(x,z,.831+.168*s,.097*s,.127*s,cream,M.MATTE,.059*s,10)
  if(s>1)bush(q,x,1.134,z,.263,.379,0x4e6740,r,l,0xfff6e9)
 }
}
function veranda(f,l){
 let r=rng(138)
 const w=4.638,L=3.881
 for(let z of [-L*.5,L*.5]){
  f.box(0,2.658,z,w+.378,.177,.142,pine,M.PLANK)
  for(let x of [-w/2,w/2]){
   f.box(x,1.318,z,.155,2.646,.15,pine,M.PLANK)
   if(l){
    f.box(x,.061,z,.178,.13,.174,brown,M.METAL)
    for(let y of [2.614,2.672])f.disk(x,y,z+.073,.014,.014,cedar,M.METAL,7)
   }
  }
 }
 for(let j=-6;j<=6;j++)f.box(j*w/12,2.788,0,.115,.169,L+.512,tint(pine,r.b(.932,1.094)),M.PLANK)
 if(!l)return
 for(let [x,z] of [[-1.43,.864],[-.77,-.19],[-.09,.26],[.565,-.071],[1.62,.875]])woven(f.sub(x,z),l)
 dining(f.sub(.03,.022),l)
 for(let j of [-1,1])pots(f,2.014*j,1.545,r,l,.761,0xfff9e2,0)
}
function wall(f,w,l){
 const a=4.861,b=19.109
 for(let [u,v] of [[0,a],[b,w]]){
  f.box((u+v)*.5,1.612,-.056,v-u,3.055,.124,0x715f51,M.PLANK)
  if(l){
   let n=round((v-u)/.312)
   for(let j=0;j<n;j++)f.box(u+.091+(v-u)*j/n,1.562,.01,.038,2.71,.038,0x8c7866,M.PLANK)
  }
 }
 const v=f.sub(0,0,0,arcadeGrade)
 v.box(w*.5,2.66,-.046,w,.624,.221,brown,M.PLANK)
 v.box(w*.5,2.469,.041,w+.019,.143,.218,0x503a2a,M.PLANK)
 v.box(w*.5,2.382,.056,w,.063,.185,cream,M.PLANK)
 v.box((a+b)/2,1.356,-2.15,b-a,2.718,.126,0xcdbb9e,M.STUCCO)
 v.flat((a+b)*.5,.019,-1.062,b-a,2.21,0xcaa978,M.PLANK)
 for(let x of [a,b])v.box(x,1.313,-.989,.148,2.647,2.286,cream,M.PLANK)
 for(let [u,V,n,door] of [[a,8.471,4],[8.471,10.311,2,true],[10.311,14.69,4],[14.69,16.47,2,true],[16.47,b,3]]){
  const x=(u+V)/2,w=V-u
  v.box(x,.443,-1.971,w-.092,.81,.188,cream,M.PLANK)
  if(l){
   const m=round(w/1.692)
   for(let j=0;j<m;j++){
    const b=x+w*((j+.5)/m-.5),k=w/m
    // Pale rattan pendants and framed studies over white cabinetry.
    v.box(b,.47,-1.869,k-.142,.637,.05,0xd5bb94,M.PLANK)
    v.box(b,.474,-1.839,k-.216,.545,.024,cream,M.FABRIC)
    v.box(b,1.629,-2.034,k*.698,1.085,.072,birch,M.PLANK)
    v.front(b,1.629,-1.996,k*.631,.982,cream)
    v.front(b,1.629,-1.989,k*.567,.871,cream,M.SIGN,printView((round(u)+j)%8))
    woven(v.sub(b+.229,-1.325),l)
   }
  }
  if(door)entry(v,x,-.028,w-.091,2.371,cream,l,null,true,2.112,.017,true)
  else{
   v.box(x,.155,-.049,w,.319,.187,cream,M.PLANK)
   glazing(v,x,w-.063,.298,2.35,n,cream,l,.009,1.865,.074,.339)
   for(let h of [.703,1.094,1.482])v.box(x,h,.021,w,.059,.095,cream,M.PLANK)
   if(l){
    shopHome(v.sub(x,-1.286,0,.017),{scene:'linen'},min(w-.311,2.613),rng(x),l)
    const end=v.sub(x-.87,-.513)
    end.pole(0,0,.021,.398,.041,cedar,M.PLANK,.067,7)
    end.pole(0,0,.411,.058,.236,birch,M.PLANK,.236,12)
    tableLamp(end,.464,l)
   }
  }
 }
 f.box(w*.5,2.869,.214,w,.117,.477,0x594436,M.PLANK)
 f.box(w*.5,2.905,.456,w,.074,.047,0x473b2e,M.METAL)
 for(let x of [1.598,3.573]){
  f.box(x,2.014,.048,1.683,1.155,.127,0x423b32,M.PLANK)
  if(l)for(let j=0;j<10;j++)f.box(x,1.499+j*.111,.14,1.63,.047,.101,tint(brown,1.133),M.PLANK)
 }
}
export function designWall(f,w,l){wall(f.sub(-w*.5,0),w,l)}
export function designScreen(q,l){
 const f=q.sub(...start,arcadeGrade)
 const r=rng(952)
 woodScreen(f.sub(3.639,6.814),16.848,l)
 woodScreen(f.sub(3.639,1.956,pi/2),4.858,l)
 woodScreen(f.sub(20.487,6.814,-pi/2),4.858,l)
 f.flat(12.067,.009,3.721,16.841,6.148,0xbdb39e,M.STONE)
 // Flush white monument on the return, seen on the approach from the palms.
 const board=f.sub(20.612,5.486,-pi/2)
 board.box(0,.515,0,1.998,1.043,.121,0xfffdfa,M.MATTE)
 sign(board,0,.608,.066,1.822,.257,'SERENA & LILY',iron,'Fraunces',450,2,false,true)
 // Soil, border and the forked small tree inside the fence.
 f.flat(14.262,.014,5.86,1.5,1.445,0x704b31,M.SOIL)
 gardenTree(f.sub(0,0,0,-.126),14.194,5.887,5.544,2.659,0xb16b36,2373,l,0,true)
 f.flat(11.999,.017,7.712,16.977,1.407,0x61442f,M.SOIL)
 for(let j of [-1,1])f.box(12.016,.059,7.728+j*.699,17.12,.113,.048,cedar,M.PLANK)
 for(let x of [3.511,20.497])f.box(x,.059,7.704,.049,.117,1.452,cedar,M.PLANK)
 veranda(f.sub(8.213,3.926,0,.009),l)
 if(!l)return
 const hedge=0x4c6335
 f.flat(12.053,.012,7.003,16.93,.394,0x6b4931,M.SOIL)
 for(let j=0;j<27;j++){
  const x=3.777+j*.626
  if(j<5||j===21||j===8||j===19)bush(f,x,.018,6.256,r.b(.328,.469),r.b(.717,1.364),r.pick(greens),r,l,0)
  tuft(f,x,.019,7.279,.429,r.b(.239,.477),hedge,r)
  bush(f,x,.013,r.b(7.559,8.064),r.b(.22,.366),r.b(.147,.476),r.pick(greens),r,l,j%3===1?0xf8ede7:0)
 }
 for(let i=0;i<5;i++)tuft(f,20.678,.017,4.138-i*.493,.478,r.b(.314,.581),r.pick(greens),r)
 for(let x of [12.48,16.446]){
  shopHome(f.sub(x,4.525,pi,.013),{scene:'linen'},2.177,r,l)
  f.box(x,.291,3.53,1.215,.484,.558,0x996e41,M.PLANK)
  f.box(x,.528,3.53,1.281,.083,.616,0xe5d9bd,M.TRAVERTINE)
  pots(f,x+.34,3.53,r,l,.381,0,.569)
 }
 if(l===2)for(let j=0;j<181;j++){
  const [x,y,z]=f.p(r.b(4.367,20.254),.024,r.b(5.561,9.833))
  fallen(f.b,x,y,z,1,r,0xb47a37,r.b(.085,.153))
 }
}
export function designApproach(world){
 let f=village(null).sub(...start),g=world.nav
 for(let [x,z,w,d] of [[12.061,6.817,16.856,.139],[3.641,4.371,.14,4.955],[20.494,4.377,.132,5.004],
  [20.61,5.541,.127,1.973],[8.23,3.94,2.414,2.402],[12.47,4.135,2.047,1.781],[16.438,4.135,2.048,1.781]])g.rect(f,x,z,w,d,.063)
 for(let x of [5.894,10.532])for(let z of [1.985,5.867])g.post(f,x,z,.109)
 g.post(f,14.194,5.887,.172)
 const a=f.sub(8.216,3.926)
 world.light.add(a.x,a.z,4.283,.555)
}
