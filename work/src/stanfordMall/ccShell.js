import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {cc,cp,shell,W,D,V,H,B} from './ccPlan.js'
import {panel,coping,sconce,plant,doors,drain} from './fabric.js'
import {wall,rail,slab,brass,chrome,black,milk,glow,letters} from './shopfront.js'
import {box} from './retail.js'
import {casement,address} from './lease.js'
import {portrait} from './salon.js'
const ivory=0xffede5,peach=0xf5dfd3,clay=0xddccb8,stone=0xcbbfae,mushroom=0xbcac9b
const pink=0xf597bd,ink=0x242224,fawn=0xb69d88
export function ribbon(q,l,x,X,y,h){
 wall(q,x,X,y,h,pink,M.METAL,.268,.051)
 if(!l)return
 let P=rng(x*52+X)
 let m=l===2?.111:.213
 for(let a=x;a<X-m*.07;){
  let b=Math.min(X,a+P.b(.069,m*1.617))
  let c=P.pick([0xeba5be,0xf192bc,0xf6b6ce,0xf9a4c7,0xeb80b1,0xe59cb8])
  q.box((a+b)*.5,y+h*.5,.063,Math.max(.002,b-a-.004),h,.014,c,M.GLAZE,1)
  a=b
 }
 for(let v of [.015,.462,.988])rail(q,x,X,y+h*v,.011,.021,0xab818b,.08,M.METAL)
 for(let u=x+2.493;u<X;u+=2.493)q.box(u,y+h*.5,.081,.021,h,.024,0xab818b,M.METAL,1)
}
function beauty(k){
 return pic('ssc-vs-fragrance-'+k,279,332,(g,w,h)=>{
  let d=g.createLinearGradient(0,h,w,0)
  d.addColorStop(0,'#51233b');d.addColorStop(1,'#f5cdce');g.fillStyle=d;g.fillRect(0,0,w,h)
  let R=rng(k+791)
  for(let i=0;i<19;i++){
   g.fillStyle=R.pick(['#9f5676','#bb6478','#e9b9b6','#ebcdab','#d48498'])
   g.beginPath();g.ellipse(R()*w,R()*h,11,31,R()*TAU,0,TAU);g.fill()
  }
  g.save();g.translate(139,172);g.rotate(k%2?-.139:.087)
  g.fillStyle='#d8b783';g.fillRect(-28,-89,56,62)
  g.fillStyle='#29181b';g.fillRect(-42,-102,84,34)
  g.fillStyle='#f2e4d6';g.fillRect(-71,-36,142,127)
  g.fillStyle='#b6768f';g.fillRect(-64,-32,128,115)
  g.fillStyle='#f8e4da';g.fillRect(-49,-2,98,64)
  textFit(g,'VS',0,26,64,39,'Serif',487,'#391b22',-3)
  g.restore()
  textFit(g,'VICTORIA’S SECRET',w*.5,h-.098*h,w*.882,21,'Serif',644,'#ffefe0',3)
 })
}
export function lightbox(q,l,x,k,z=.131){
 let p=q.sub(x,z)
 p.box(0,2.057,0,3.468,4.117,.138,ink,M.METAL)
 p.box(0,2.023,.069,3.272,3.937,.057,pink,M.METAL)
 if(!l)return
 p.front(0,1.883,.109,2.788,3.221,milk,M.LIT,k%3===0?portrait(k):beauty(k%2))
 p.box(0,.186,.099,3.358,.197,.103,ink,M.METAL)
 for(let s of [-1,1])p.box(1.67*s,2.084,.106,.061,4.165,.146,ink,M.METAL)
 sign(p,0,3.746,.118,2.818,.177,'VICTORIA’S SECRET',ink,'Serif',521,4)
}
function fin(q,l,x){
 for(let y of [2.816,5.228])q.box(x,y,.337,.099,.071,.763,ink,M.METAL)
 let f=q.sub(x,.701)
 f.box(0,4.044,0,.131,3.039,.827,ink,M.METAL)
 for(let s of [-1,1]){
  const p=f.sub(.076*s,0,-s*pi/2)
  p.front(0,4.063,.009,.693,2.907,ink,M.METAL)
  sign(p,0,4.317,.021,.636,.468,'VS',milk,'Serif',491,-3)
  sign(p,0,3.846,.021,.687,.123,'BEAUTY',milk,'Sans',515,4)
 }
}
function outer(b,data,l){
 let q=cc(b)
 let west=q.sub(0,0,pi/2),east=q.sub(W,D,-pi/2),south=q.sub(0,D)
 ribbon(west,l,0,5.318,0,H)
 panel(west,l,5.318,D,0,H,ivory,M.STUCCO,3.643)
 for(let [j,x]of [2.711,13.593,22.471,31.348].entries())lightbox(west,l,x,j)
 rail(west,0,D,.172,.225,.341,ink,-.039)
 for(let x of [7.167,28.189])fin(west,l,x)
 panel(south,l,0,V,0,H,ivory,M.STUCCO,3.972)
 rail(south,0,V,.133,.271,.266,ink,-.047)
 lightbox(south,l,4.511,5)
 for(let x of [7.092,12.752,18.183,24.962])doors(south,x,l,1,peach)
 doors(south,14.688,l,2,peach)
 letters(south,15.347,4.677,.097,8.723,.624,'VICTORIA’S SECRET',ink,'Serif',489,7,false)
 panel(south,l,V,W,0,H,clay,M.STUCCO,2.9)
 rail(south,V,W,.201,.263,.402,mushroom,-.084)
 for(let x of [28.749,39.885])doors(south,x,l,1,stone)
 for(let x of [26.914,35.111,43.653])drain(south,l,x,H-.116)
 panel(east,l,0,D,0,H,stone,M.CUT_STONE,3.797)
 for(let x of [5.237,15.041,29.661])doors(east,x,l,1,clay)
 for(let x of [1.941,9.112,13.711,18.882,23.447,27.938,32.641])sconce(east,l,x,3.093,.076,.673)
 for(let x of [4.138,21.251,28.647])drain(east,l,x,H-.075)
 for(let [p,m]of [[east,D],[west,D],[south,W],[q.sub(W,0,pi),W]])coping(p,m,H,0x89877e)
 slab(q,shell,6.512,.381,0xada596,M.AGGREGATE,0xb5aa9c,clay)
 for(let [x,z,u,v]of [[8.983,18.586,1.762,3.019],[8.964,27.34,1.811,3.539],[18.059,27.31,1.933,3.248],[29.651,11.42,3.412,1.878],[29.623,20.796,3.482,1.92],[29.412,26.783,2.498,1.311]])plant(q,l,x,z,6.892,u,v)
}
// La Baguette's 2026 permit occupies the smaller new split, facing the
// east side of the building. Retain a construction screen here while its
// existing bakery is in the central pavilion.
function bakery(b,k,l){
 let q=cc(b).sub(W,0,pi),w=W-B
 panel(q,l,0,w,3.843,H,stone,M.CUT_STONE,2.713)
 wall(q,0,w,0,3.883,0x7d3229,M.MATTE,.242,.189)
 for(let x of [.065,w-.097])q.box(x,1.921,.271,.089,3.84,.107,clay,M.METAL)
 let cream=0xf7e9c5
 for(let y of [.283,3.591])rail(q,.041,w-.041,y,.074,.151,cream,.21)
 if(!l)return
 for(let i=0;i<9;i++){
  let x=.301+i*(w-.602)/8
  q.box(x,3.476,.224,.081,.093,.046,cream,M.MATTE)
  q.box(x,.401,.224,.081,.093,.046,cream,M.MATTE)
 }
 sign(q,w*.5,2.114,.211,4.681,.53,'La Baguette',cream,'Serif',496,4)
 sign(q,w*.5,1.476,.211,2.242,.174,'COMING SOON',cream,'Sans',697,9)
 address(q,l,w*.5,.643,.213,.573,1250,cream)
}
export function ccShell(plan){
 plan.envelope(shell.map(p=>cp(...p)),'#d8b69d')
 plan.add(...cp(W*.5,D*.5),29.112,outer)
 plan.add(...cp((W+B)*.5,0),3.271,bakery)
 let q=cc(null)
 for(let x of [0,W])box(plan,q,x,D*.5,.243,D)
 box(plan,q,W*.5,D,W,.284)
 box(plan,q,(W+B)*.5,0,W-B,.437)
}
