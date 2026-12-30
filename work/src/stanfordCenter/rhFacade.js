// Venetian plaster volumes, recessed steel lights and louvres at
// different pitches. The west wings stop at a garden terrace while
// the upper doors sit on the same wall as the main entrance.
import {pi,M,sin,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {casement,entryPair} from '../stanfordMall/lease.js'
import {leafPot} from '../stanfordMall/salon.js'
import {install,block} from './structures.js'
import {banister} from './rhStair.js'
import {sides,pane} from './promenade.js'
import {gallery,gate,span,half,recess,rise} from './rhPlan.js'

const parchment=0xd5c6ae,sand=0xbdac92,clay=0xcbbea9,stone=0xae9780,tin=0x756453
const latch=0x3e342e,iron=0x34302d,brass=0x806548,copper=0xb28d5d,sun=0xffdfa7
const P=pi/2,C=rise*2+.924,F=rise+.014
function plaster(f,a,b,y=0,Y=C,z=.072){
 if(b<=a)return
 pane(f,a,b,Y,parchment,z,y,.401,M.STUCCO)
 if(!y)pane(f,a-.004,b+.004,.248,stone,z+.035,0,.463,M.LIMESTONE)
}
function crown(f,a,b,y=C,z=.072){
 f.box((a+b)*.5,y-.411,z-.132,b-a,.035,.423,stone,M.STONE)
 f.box((a+b)*.5,y-.062,z-.141,b-a+.018,.122,.589,clay,M.LIMESTONE)
 f.box((a+b)*.5,y+.027,z-.124,b-a+.221,.079,.767,parchment,M.STUCCO)
 f.box((a+b)*.5,y+.076,z-.074,b-a+.274,.032,.838,tin,M.METAL)
}
function marque(p,x,y,z,w,l){
 if(l)for(let s of sides){
  sign(p,x+.011*s,y-.019,z,w,.955*w,'RH',latch,'Bodoni 72',548,-17)
 }
 sign(p,x,y,z+.042,w,.961*w,'RH',tin,'Bodoni 72',544,-17)
}
function lantern(q,x,y,z,k,l){
 const f=q.sub(x,z,0,y)
 f.box(0,.019,.063,k*.41,1.048*k,.133,tin,M.METAL)
 for(let s of sides)f.box(0,.481*k*s,.262*k,.039,.067,.588*k,iron,M.METAL)
 for(let r of [-1,1]){
  const y=k*r*.586
  f.box(0,y,.534*k,.643*k,.049,.544*k,latch,M.METAL)
  if(l)for(let s of sides)
   f.box(r*.298*k,0,(.537+.241*s)*k,.027,1.186*k,.028,latch,M.METAL)
 }
 if(l)for(let s of sides)f.beam([s*.154*k,.839*k,.533*k],[s*.312*k,.591*k,.533*k],.023,.031,iron,M.METAL)
 f.pole(0,.538*k,-.406*k,.847*k,k*.154,sun,M.GLOW,k*.154,9)
 f.box(0,.697*k,.532*k,.098,.259*k,.101,brass,M.METAL)
}
function louvre(f,x,y,w,l,h=.922,d=.913){
 const p=f.sub(x,.019,0,y)
 const n=Math.ceil(w/1.453)
 for(let i=0;i<=n;i++){
  const v=(i/n-.5)*w
  p.beam([v,.012,.013],[v,-h,d],.055,.049,sand,M.METAL)
  p.beam([v,-h-.347,-.252],[v,-h+.007,d],.035,.036,tin,M.METAL)
 }
 const k=l?10:6
 for(let i=0;i<k;i++){
  const t=i/k
  p.beam([-w*.5,-h*t,d*t],[w*.5,-h*t,d*t],.05,.932*d/k,stone,M.METAL)
 }
 p.box(0,-h,d,w+.024,.079,.09,tin,M.METAL)
 for(let v of [-1,1])p.box(v*w/2,-h*.5,-.143,.057,h,.129,latch,M.METAL)
}
// French doors, with a narrow middle pair standing open to the visitor.
function french(f,l,x,w,y,h,passage=0,awning=true){
 const g=f.sub(x,-.158,0,y),v=w*.5
 const t=2.799
 if(passage){
  entryPair(g,l,{entry:0,width:passage},h,iron,0,copper,true,t)
  for(const s of sides)casement(g,l,s===1?passage/2:-v,s>0?v:-passage/2,.048,h,Math.max(1,Math.round((v-passage/2)/.904)),iron,0,.134,t,.361,.059)
 }else casement(g,l,-v,v,.034,h,Math.max(2,Math.round(w/.918)),iron,0,.122,t,.348,.046)
 for(let s of sides)g.box(v*s,h*.5,.041,.097,h+.11,.226,latch,M.METAL)
 g.box(0,h,.065,w+.083,.156,.267,tin,M.METAL)
 g.box(0,.044,.017,w+.075,.091,.242,stone,M.LIMESTONE)
 if(awning)louvre(f,x,y+h+.123,w+.113,l,w>5?.591:.774,w>5?1.648:.893)
 if(!l)return
 for(let t of [-1,1]){
  const a=t*(v+passage/2)*.5
  for(let i of [-1,1])g.pole(a+i*.057,.142,.826,.565,.016,brass,M.METAL,.016,6)
 }
 for(let i=0;i<w-.427;i+=.93)
  g.box(i+.237-v,h-.091,-.202,.031,.087,.031,sun,M.GLOW)
}
function balcony(f,x,w,h,l,d=.373){
 const t=f.sub(x,0,0,h)
 t.box(0,-.107,d*.316,w,.213,d*1.336,sand,M.LIMESTONE)
 t.box(0,-.036,d-.128,w+.071,.072,.33,parchment,M.STUCCO)
 banister(t,[-w/2,0,d],[w/2,0,d],l,false)
 for(let s of sides)banister(t,[w/2*s,0,d],[w/2*s,0,0],l,false)
}
function middle(f,[east],l){
 const w=east?8.092:7.794
 for(const s of sides){
  const [a,b]=s===1?[w*.5,gate]:[-gate,-w*.5]
  plaster(f,a,b)
  lantern(f,s*(w*.5+.616),2.883,.068,1.167,l)
  for(let i of [4.443,8.641])f.box((a+b)*.5,i,.068,b-a,.021,.01,sand,M.STUCCO)
 }
 for(let k=0;k<2;k++){
  const y=k*rise,h=k?3.316:3.821
  french(f,l,0,w,y,h,k?0:gallery.width)
  plaster(f,-w*.5,w*.5,y+h,k?C:rise)
 }
 if(!east){
  for(let [x,a,b]of [[-.558,'180','ECR'],[.558,'BLD','B']]){
   sign(f,x,3.511,.074,.883,.331,a,parchment,'Bodoni 72',595,3)
   sign(f,x,3.091,.074,.883,.325,b,parchment,'Bodoni 72',595,3)
  }
 }
 balcony(f,0,w+.384,rise,l,east?.521:.874)
 marque(f,0,9.561,.146,1.14,l)
 crown(f,-gate,gate)
}
function row(f,[a,b,bays,k],l){
 const y=k*rise,top=k?C:F
 let left=a
 for(let [x,w,pass]of bays){
  const h=k?3.546:3.875
  plaster(f,left,x-w/2,y,top)
  plaster(f,x-w/2,x+w/2,y+h,top)
  french(f,l,x,w,y,h,pass)
  if(k&&!pass)balcony(f,x,w+.168,rise,l)
  left=x+w*.5
 }
 plaster(f,left,b,y,top)
 if(k)crown(f,a,b)
}
// A fan of broad blades with a folded midrib, reaching up from the
// stucco piers. These catch the light on the otherwise shady entrance.
export function blades(q,l,h){
 const g=rng(q.x+q.z*91),n=l?13:7
 for(let i=0;i<n;i++){
  const t=i/n,r=g.b(.838,1.072)*h
  const f=q.sub(0,0,i*2.399),d=r*(.184+t*.364),y=r*(1-.448*t)
  const c=g.pick([0x434e30,0x596637,0x647342,0x647338,0x79864f,0x384d38])
  const leaf=(u,a)=>f.p(.126*r*a*sin(pi*u)**.75,y*(u+.207*sin(u*pi))+.031*r*Math.abs(a)*sin(pi*u),d*u*u+.032)
  for(let j=0;j<(l?7:4);j++){
   const b=j/(l?7:4),v=(j+1)/(l?7:4)
   for(let s of sides){
    const A=leaf(b,0),B=leaf(b,s),C=leaf(v,s),D=leaf(v,0)
    if(j){
     f.b.tri(A,B,C,c,M.MATTE)
     f.b.tri(C,B,A,tint(c,.815),M.MATTE)
    }
    if(v<1){
     f.b.tri(A,C,D,c,M.MATTE)
     f.b.tri(D,C,A,tint(c,.815),M.MATTE)
    }
   }
  }
 }
}
function westWing(f,s,l){
 const u=s===1?gate:-half,v=s===1?half:-gate
 const bays=[[8.564,3.802],[13.699,4.112],[18.989,3.731]].map(([x,w])=>[s*x,w]).sort((a,b)=>a[0]-b[0])
 row(f,[u,v,bays,0],l)
 for(let a of [6.078,11.17,16.401,20.93])lantern(f,s*a,3.126,.064,1.157,l)
 const z=gate*s
 const g=f.sub(z,0,s*P)
 plaster(g,Math.min(-s*recess,0),Math.max(-s*recess,0),0,rise+.48)
 f.box(z+s*.221,2.641,.134,.634,5.282,.551,sand,M.STUCCO)
 f.box(z+s*.221,5.325,.161,.768,.141,.656,parchment,M.LIMESTONE)
 marque(f,z+s*.221,2.214,.423,.499,l)
 sign(f,z+s*.221,1.909,.479,.432,.048,'PALO ALTO',tin,'Avenir Next',646,8)
 sign(f,z+s*.221,1.811,.479,.357,.071,'GALLERY',tin,'Avenir Next',646,6)
 const vase=f.sub(z+s*.222,.066,0,5.409)
 vase.pole(0,0,0,.107,.099,sand,M.LIMESTONE,.173,12)
 vase.pole(0,0,.107,.167,.251,sand,M.LIMESTONE,.366,14)
 vase.pole(0,0,.268,.049,.36,stone,M.LIMESTONE,.383,14)
 blades(vase.sub(0,0,0,.278),l,1.004)
 const a=f.sub(0,-recess)
 row(a,[u,v,[[8.062,1.902],[12.876,4.293,2.102],[18.944,2.793]].map(([x,w,k])=>[s*x,w,k]).sort((a,b)=>a[0]-b[0]),1],l)
 // Planted parapets and open pergola on the upper west terraces.
 const top=f.sub(s*(half+gate)*.5,0,0,rise)
 const w=half-gate
 top.box(0,.478,-.104,w,.956,.356,parchment,M.STUCCO)
 top.box(0,.948,-.133,w+.053,.088,.49,clay,M.LIMESTONE)
 for(let t of sides){
  const x=t*w/2
  top.box(x,.531,-recess/2,.335,1.059,recess,parchment,M.STUCCO)
  top.box(x,.991,-recess/2,.369,.116,recess+.063,stone,M.LIMESTONE)
 }
 for(let t of [-1,0,1]){
  top.box(6.378*t,1.711,-1.064,.134,3.429,.146,latch,M.METAL)
  top.box(6.378*t,3.468,-3.686,.169,.223,5.873,latch,M.METAL)
 }
 for(let i=0;i<23;i++)top.box(0,3.436,-.874-i*.251,12.978,.082,.117,stone,M.METAL)
 for(let j=0;j<7;j++){
  const x=(j-3)*2.051
  if(Math.abs(j-3)<=1)continue
  leafPot(top.sub(x,-.776),l,1.87,clay)
  blades(top.sub(x,-.776,0,.891),l,1.576)
 }
}
function flank(f,k,l){
 const D=k?recess:0
 const list=[[3.152,3.742],[10.141,3.741],[17.248,3.861],[29.034,3.86],[36.066,3.858]]
 const bays=list.filter(([x])=>x>D).map(([x,w])=>[f.u<0?-x:x,w])
 const sign=f.u<0?-1:1
 row(f,[sign>0?D:-span,sign>0?span:-D,bays.sort((a,b)=>a[0]-b[0]),k],l)
 if(!k){
  for(let x of [1.043,5.936,24.725,32.649,39.162])lantern(f,x*sign,2.989,.076,1.231,l)
  f.box(3.318*sign,rise-.231,.035,6.603,.298,.189,sand,M.LIMESTONE)
 }
}
export function facade(decks){
 const plan=decks[0],q=gallery.q,east=q.sub(span,0,-P),west=q.sub(0,0,P)
 install(plan,east,middle,[true],6.696)
 install(plan,west.sub(0,-recess),middle,[false],6.696)
 for(let s of sides){
  install(plan,west,westWing,s,22.727)
  for(let k of [0,1]){
   const list=[[8.198,1.921],[13.325,3.989],[18.689,2.042]].map(([x,w])=>[s*x,w]).sort((a,b)=>a[0]-b[0])
   install(plan,east,row,[s===1?gate:-half,s===1?half:-gate,list,k],22.829)
   install(plan,q.sub(0,half*s,s>0?0:pi),flank,k,41.765)
  }
  for(let x of [6.805,10.034,16.699,20.597])
   install(plan,east.sub(s*x,0),(f,_,l)=>lantern(f,0,3.013,.072,1.236,l),0,.988)
  const up=q.sub(0,0,0,rise)
  // Upper west doors open onto the two raised terraces.
  block(decks[1],up.sub(recess-.135,s*(gate+11.822)*.5),.407,11.822-gate)
  block(decks[1],up.sub(recess-.135,s*(13.927+half)*.5),.407,half-13.927)
  for(let j of [0,1,5,6])block(decks[1],up.sub(.776,s*((gate+half)*.5+(j-3)*2.051)),.878,.921)
 }
}
