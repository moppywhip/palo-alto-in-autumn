// Red cushions, wooden ladder backs, curved dining chairs and dark
// woven resin chairs under the retracting grille.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {pic} from './atlas.js'
import {tableH,tasteTables} from './university423Plan.js'
import {place423,center} from './tasteMeals.js'

const red=0x9b3434,seal=0x3c2722,black=0x221f20
const cane=0x342727,metal=M.METAL,wood=M.PLANK,fabric=M.FABRIC
const glaze=0xfce5db

function linen(){
 return pic('423 clover',362,212,(g,w,h)=>{
  g.fillStyle='#f1e0d5';g.fillRect(0,0,w,h)
  const n=7,r=w/(2*n)
  for(let i=0;i<=n;i++)for(let j=0;j<8;j++){
   g.save()
   g.translate(2*r*i,2*r*j)
   for(let k=0;k<4;k++){
    g.beginPath()
    g.moveTo(-r,.15*r)
    g.bezierCurveTo(-.478*r,.121*r,-.805*r,.647*r,-.419*r,.68*r)
    g.quadraticCurveTo(-.115*r,.695*r,-.131*r,r)
    g.strokeStyle='#a82539';g.lineWidth=3.97;g.stroke()
    g.rotate(pi/2)
   }
   g.restore()
  }
  const r2=rng(423)
  for(let i=0;i<3601;i++){
   g.fillStyle=i%2?'rgba(86,47,47,.108)':'rgba(252,224,204,.187)'
   g.fillRect(r2()*w,r2()*h,1.1,1.1)
  }
 })
}
function weave(){
 return pic('423 wicker',82,114,(g,w,h)=>{
  g.fillStyle='#271d19';g.fillRect(0,0,w,h)
  for(let i=0;i<15;i++)for(let j=0;j<19;j++){
   g.fillStyle='#3c3531';g.fillRect(i*6,j*6+1,4,5)
   g.fillStyle='#66534a';g.fillRect(i*6+1,j*6+2,4,1)
   if((i+j)%2)continue
   g.fillStyle='#4d433e';g.fillRect(i*6,j*6+1,8,3)
   g.fillStyle='#635043';g.fillRect(i*6+1,j*6+2,7,1)
  }
 })
}

function rolled(p,l,k){
 const c=k%3===0?0x492726:0x391e1a
 // The back is an oval inside the raised, rounded hoop above the
 // red seat. The two lower ends turn into the two rear legs.
 p.pole(0,0,.399,.043,.201,c,wood,.214,11)
 p.pole(0,0,.438,.039,.211,red,M.VINYL,.186,12)
 p.ball(0,.469,0,.183,red,M.VINYL,.022,.181,9)
 for(let s of [-1,1]){
  p.beam([.138*s,.002,.168],[s*.128,.432,.118],.034,.027,c,wood)
  p.beam([.151*s,.003,-.181],[s*.143,.471,-.146],.033,.031,c,wood)
  p.beam([.145*s,.436,-.137],[.211*s,.687,-.211],.033,.03,c,wood)
  if(l===2)p.box(s*.143,.223,-.009,.021,.019,.309,c,wood)
 }
 const P=a=>[.212*cos(a),.668+.233*sin(a),-.212-.037*sin(a)]
 const n=l===2?12:6
 for(let i=0;i<n;i++)
  p.pipe(P(i*pi/n),P((i+1)*pi/n),.018,c,wood,.019,5)
 if(l===2){
  const V=a=>[.136*cos(a),.677+.158*sin(a),-.213-.034*sin(a)]
  for(let i=0;i<14;i++)p.pipe(V(i*TAU/14),V((i+1)*TAU/14),.014,c,wood,.013,5)
  p.beam([0,.445,-.185],[0,.534,-.193],.042,.04,c,wood)
  p.beam([0,.827,-.248],[0,.895,-.253],.033,.031,c,wood)
 }
}
function ladder(p,l){
 const c=0x663723
 p.box(0,.409,0,.453,.089,.414,c,wood,31)
 p.box(0,.462,0,.422,.035,.399,seal,M.VINYL,31)
 for(let s of [-1,1]){
  p.box(.177*s,.194,.162,.039,.393,.045,c,wood,15)
  p.beam([s*.174,.003,-.161],[s*.192,.921,-.247],.046,.041,c,wood)
  if(l===2){
   p.beam([s*.054,.631,-.222],[s*.054,.901,-.247],.028,.021,c,wood)
   p.box(s*.179,.228,0,.023,.026,.318,c,wood)
  }
 }
 p.box(0,.864,-.241,.426,.082,.049,c,wood)
 p.box(0,.636,-.221,.359,.063,.033,c,wood)
}
function wicker(p,l){
 const w=0x433332
 p.box(0,.429,0,.45,.071,.428,w,fabric)
 p.box(0,.474,0,.449,.047,.415,cane,fabric,31)
 for(let s of [-1,1]){
  p.beam([s*.177,.002,-.166],[s*.196,.431,-.162],.037,.034,cane,metal)
  p.beam([s*.179,.002,.163],[s*.184,.415,.162],.036,.032,cane,metal)
  p.beam([s*.196,.42,-.18],[s*.219,.92,-.253],.043,.031,cane,fabric)
 }
 p.beam([0,.458,-.191],[0,.916,-.255],.042,.426,cane,fabric)
 if(l===2){
  const uv=weave()
  for(let s of [-1,1]){
   const v=p.p.bind(p)
   const L=-.193*s,R=.193*s,b=-.185+.026*s,t=-.251+.026*s
   p.b.quad(v(L,.46,b),v(R,.46,b),v(R*1.081,.911,t),v(L*1.081,.911,t),0xffffff,M.SIGN,null,uv)
  }
 }
}
function pedestal(q,n,l,style){
 const width=n*.712,depth=.817,top=style!=='wicker'&&style!=='slat'?0xb16e5d:0x7a4231
 q.box(0,tableH-.036,0,width,.064,depth,top,wood)
 for(let i=0;i<n;i++){
  const v=q.sub((i-(n-1)*.5)*.712,0)
  v.pole(0,0,.004,.024,.239,black,metal,.224,10)
  v.pole(0,0,.029,.035,.206,black,metal,.171,10)
  v.pole(0,0,.055,.639,.047,black,metal,.045,8)
  v.box(0,.699,0,.384,.074,.369,seal,metal)
 }
 if(style==='wicker'||style==='slat'){
  for(let i=0;i<n;i++)q.flat((i-(n-1)*.5)*.712,tableH,0,.708,depth,tint(top,.904+.068*i),wood)
  return
 }
 const uv=linen(),[a,b,c,d]=uv,W=.5*width,D=.5*depth
 q.flat(0,tableH,0,width,depth,0xffffff,M.SIGN,uv)
 for(let j=0;j<4;j++){
  let p=q.sub(0,0,j*pi/2),u=j%2?D:W,v=j%2?W:D,n=l===2?12:4
  // Leave the seated sides short for knees and carry the pattern in UV
  // space through the changes of plane at each fold.
  const point=(i,h)=>{
   const x=i/n,e=Math.abs(2*x-1),z=.037+.012*cos(x*18+j)
   return h?p.p(u*(2*x-1),tableH,v):p.p((u+.023)*(2*x-1),tableH-.224-.139*e**5-.019*cos(8*x),v+z)
  }
  let t=.5*u/W
  for(let k=0;k<n;k++){
   const U=i=>(c-a)*(.5+t*(2*i/n-1))+a
   const P=[U(k),b,U(k+1),b+(d-b)*.287]
   p.b.quad(point(k,false),point(k+1,false),point(k+1,true),point(k,true),glaze,M.SIGN,null,P)
  }
  const F=point(n,false),G=p.p(u,tableH,v),H=p.p(u+.074,tableH-.423,v+.073)
  p.b.tri(F,H,G,0xb56d62,fabric)
  p.b.tri(G,H,p.p(u+.036,tableH-.318,v+.016),0xe4b491,fabric)
 }
}
export function tasteService(b,l){
 if(!l)return
 tasteTables(b,(q,n,kind,key,party)=>{
  pedestal(q,n,l,kind)
  center(q,l,party,key)
 },(p,k,kind,key)=>{
  if(kind==='wicker')wicker(p,l)
  else if(kind==='slat')ladder(p,l)
  else rolled(p,l,key)
  place423(p,k,key,l)
 })
}
