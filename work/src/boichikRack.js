// The baker's tilted wire bins hold upright rows of bagels, sorted by
// topping. Individual rolls vary in pinching, proof and toast color.
import {M,TAU,cos,sin,rng,tint,blend} from './palette.js'
import {sign} from './atlas.js'
import {unit} from './mesh.js'
const chrome=0xa5a6a5,dark=0x333738,steel=0x606162
const flavors=[
 ['Plain',0xc3722f],['Everything',0x996331,0x332822,0xe7c88c,0xc68546],
 ['Sesame',0xd08f48,0xffedc6,0xeec47f],['Poppy',0x62442a,0x2d2c2c,0x1b1c1f],
 ['Salt',0xbd6e2c,0xf9e6cd],['Onion',0xa05621,0x5e301c,0xeb9e5c],
 ['Garlic',0xc07330,0xd5934d,0x783512],['Salt & Pepper',0xb86722,0x1d1a18,0xf9f1e0],
 ['Pumpernickel',0x653522],['Bialy',0xd69a4f,0x884921,0x281f18],
 ['Cinnamon Raisin',0xab5c24,0x572917],['Pumperthingle',0x744326,0xe0c389,0x2c1f1e]
]
// Phi moves from the outside edge over the baked face to the hole.
// A roll seam narrows one side, the crumb opens up at the inner edge.
export function bagel(f,x,y,z,r,id,l=2,size=1,a=0,extras=true){
 const toy=id<0,[,color,...spice]=toy?[null,0x2b406a,0xfffaeb]:flavors[id]
 const b=f.b,c=tint(color,r.b(.852,1.122)),m=toy?M.FABRIC:M.MATTE
 const n=toy?32:l===2?13:8,d=toy?12:l===2?7:5,first=b.vi
 const rot=r.b(0,TAU),p=r.b(.84,1.006),R=r.b(.032,.036),h=r.b(.0224,.0252),ct=cos(a),st=sin(a)
 const yaw=(u,v,t)=>unit(u*f.u-(v*st+t*ct)*f.v,v*ct-t*st,u*f.v+(v*st+t*ct)*f.u)
 const point=(u,v,extra=0)=>{
  const C=cos(u),S=sin(u),u1=u+rot
  const rad=R*(1+.057*cos(3*u1)+.021*sin(6*u1+.9))
  const thickness=.023*(1+.1*sin(2*u1)-.149*Math.pow((1+cos(u1-1.671))*.5,21))
  const k=size*(rad+(thickness+extra)*cos(v)),X=x+k*C,t=k*S*p
  const lift=size*((h+extra)*sin(v)+.0017*cos(u1*5))
  return f.p(X,y+t*ct-lift*st,z+t*st+lift*ct)
 }
 b.space(n*d,n*d*6)
 for(let i=0;i<n;i++)for(let j=0;j<d;j++){
  const u=TAU*i/n,v=TAU*j/d
  const rim=toy?c:blend(c,0xe3ba7b,.423*(1-sin(v)*sin(v)))
  const C=tint(rim,(toy?.925:.83)+.21*sin(v+.233)+.083*cos(rot+3*u+v)+.032*sin(13*u))
  b.vert(point(u,v),yaw(cos(u)*cos(v),sin(u)*cos(v),sin(v)),C,m,0,0)
  const p=first+i*d,q=first+(i+1)%n*d,t=(j+1)%d
  b.idx(p+j,q+j,q+t);b.idx(p+j,q+t,p+t)
 }
 if(!spice.length||!extras||l!==2)return
 const N=toy?25:id===1||id===3?64:29
 for(let j=0;j<N;j++){
  const u=TAU*(j+r())/N,v=r.b(.283,2.54),t=r.b(.039,.082),g=r.b(.048,.107),D=toy?.001:.0037
  b.quad(point(u-t,v-g,D),point(u+t,v-g,D),point(u+t,v+g,D),point(u-t,v+g,D),r.pick(spice),M.MATTE)
 }
}
function basket(q,y,id,l,r){
 const W=.399,D=.477,B=.109
 const yAt=t=>y+(.193-t)*.45
 for(let x of [-W/2,W/2]){
  q.pipe([x,yAt(.193)+B,.193],[x,yAt(.193-D)+B,.193-D],.0045,steel,M.METAL,.0045,5)
  q.pipe([x,yAt(.193),.193],[x,yAt(.193-D),.193-D],.005,chrome,M.CHROME,.005,5)
 }
 if(l===2){
  for(let i=-6;i<=6;i++){
   let x=i*.0318
   q.pipe([x,yAt(.196),.196],[x,yAt(.196-D),.196-D],.0028,steel,M.METAL,.0028,4,false)
   q.pole(x,.193,yAt(.196),B,.0026,steel,M.METAL,.0026,4,false)
  }
  for(let i=0;i<=9;i++){
   let z=.193-D*i/9,h=yAt(z)
   for(let k of [-1,1])q.pole(k*W/2,z,h,B,.0028,steel,M.METAL,.0028,4,false)
   if(i%3===0)q.pipe([-W/2,h,z],[W/2,h,z],.0037,steel,M.METAL,.0037,4,false)
  }
 }
 for(let h of [y,y+.037,y+B])q.pipe([-W/2,h,.193],[W/2,h,.193],.0046,chrome,M.CHROME,.0046,6)
 q.box(0,y-.041,.213,.186,.053,.008,0xfffbf1,M.MATTE)
 sign(q,0,y-.041,.219,.157,.035,flavors[id][0],dark,'Sans',620)
 if(!l)return
 const limit=[7,8,8,5,3,6,2,5,4,5,6,0][id]
 for(let i=0;i<3;i++){
  const n=limit>0?Math.max(0,limit-Math.floor(r()*4)):0
  if(n)q.flat(.126*(i-1),y+.009,.141,.116,.061,0xcba56a,M.MATTE)
  for(let k=0;k<n;k++){
   const x=.126*(i-1)+r.b(-.006,.006),z=.147-.056*k
   bagel(q,x,yAt(z)+.059+r.b(.002,.009),z,r,id,l,r.b(.874,1.024),r.b(-.562,-.261),k<2||i===0)
  }
 }
}
export function wireRack(f,l){
 const r=rng(4115)
 for(let k of [-1,1])for(let j of [-1,1]){
  const x=k*.647,z=j*.253
  f.pole(x,z,.062,1.851,.017,chrome,M.CHROME,.016,8)
  f.disk(x,.062,z,.053,.059,dark,M.MATTE,9)
  f.box(x,.117,z,.073,.043,.051,chrome,M.METAL)
 }
 for(let i=0;i<4;i++){
  const y=.173+i*.443
  for(let j of [-1,1]){
   f.box(0,y,j*.253,1.313,.044,.032,chrome,M.CHROME)
   if(l){
    for(let k of [-1,1]){
     f.pole(k*.647,j*.253,y-.031,.063,.025,steel,M.CHROME,.025,7)
     f.pipe([k*.628,y,-.259],[k*.628,y,.259],.006,chrome,M.METAL,.006,6)
    }
    for(let u=-7;u<=7;u++)
     f.pipe([u*.083-.027*j,y+.018,j*.272],[u*.083+.027*j,y-.018,j*.272],.0038,steel,M.CHROME,.0038,5,false)
   }
  }
  for(let j=0;j<3;j++){
   const id=[[10,8,11],[1,2,3],[0,7,4],[5,6,9]][i][j],q=f.sub((j-1)*.414,.024)
   if(l)basket(q,y+.062,id,l,r)
   else q.box(0,y+.138,0,.386,.163,.355,flavors[id][1],M.MATTE)
  }
 }
}
