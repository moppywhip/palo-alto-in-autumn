// Glass conservatory on the long axis, with two roof gardens beyond
// it. An east service bar looks over the open landing of the stair.
import {M,pi,rng} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {bottle} from '../stanfordMall/merch.js'
import {gallery,half,span,levels} from './rhPlan.js'
import {block,install} from './structures.js'
import {pavilion,light,ridge} from './rhGlass.js'
import {oliveBed,gardenSeat,boxwood,basin,pot} from './rhGrove.js'
import {rooftop} from './rhDining.js'
import {sides,visit} from './promenade.js'

const P=pi*.5,cream=0xe5d7c5,clay=0xcebea9,gilt=0xa48456,brass=0x735233,stone=0xb8aa99
const linen=0xffecd9,tea=0x947959,iron=0x554634
const u={q:gallery.q.sub(0,0,0,levels[2]-levels[0]),r:gallery.r,name:gallery.name}
function tastingRoom(p,l){
 const h=4.855
 p.box(0,h/2,-.406,11.98,h,.741,cream,M.STUCCO)
 p.box(0,1.749,.024,5.881,3.507,.192,linen,M.LIMESTONE)
 p.box(0,2.439,.162,5.571,2.466,.076,0xffdfb5,M.GLOW)
 p.box(0,.497,1.897,5.683,.996,.849,clay,M.TRAVERTINE)
 p.box(0,.971,1.931,5.944,.145,.963,linen,M.LIMESTONE)
 p.box(0,1.011,1.939,5.991,.037,1.017,stone,M.METAL)
 for(let i=-2;i<=2;i++)p.box(1.072*i,.542,2.347,1.013,.632,.139,cream,M.LIMESTONE)
 const r=rng(443)
 for(let j=0;j<5;j++){
  const y=1.195+j*.475
  p.box(0,y,.381,5.603,.042,.462,gilt,M.METAL)
  if(l)for(let i=-10;i<=10;i++){
   const q=p.sub(i*.253,.397,r.b(-.172,.231),y+.029)
   if(Math.abs(i)<2&&j===1)continue
   bottle(q,r.pick([0x665a40,0xd19d47,0x733b26,0x524531,0x424337,0x657d75]),l,1.764,2,gilt)
   q.box(0,.144,.076,.102,.114,.011,linen,M.FABRIC)
  }
 }
 for(let x of sides){
  p.box(x*2.937,2.31,.217,.093,4.371,.241,clay,M.LIMESTONE)
  const q=p.sub(x*4.521,.082)
  q.box(0,1.703,.05,1.936,3.517,.383,stone,M.METAL)
  q.box(0,1.774,.259,1.857,3.316,.144,iron,M.METAL)
  for(let j=0;j<8;j++){
   const y=.402+j*.372
   q.box(0,y,.439,1.872,.037,.213,brass,M.METAL)
   if(l)for(let i=-4;i<=4;i++)bottle(q.sub(i*.185,.413,0,y+.016),i%2?0x796b3f:0x424234,l,1.537,2)
  }
  glazing(q,0,1.841,.207,3.346,2,gilt,l,.604,0,.041,.27)
 }
}
function service(plan){
 const q=u.q
 install(plan,q,(p,_,l)=>{
  const x=23.694,w=span-x
  p.box(x+w*.5,4.918,0,w,.269,half*2,cream,M.STUCCO)
  p.box(span-.106,2.433,0,.329,4.896,half*2,clay,M.STUCCO)
  for(let s of sides){
   p.box(x+w*.5,2.431,21.194*s,w,4.936,.382,clay,M.STUCCO)
   p.box(x+w*.5,4.865,s*21.363,w+.279,.139,.39,cream,M.STUCCO)
   p.box(x+w*.5,5.055,s*21.444,w+.299,.048,.198,iron,M.METAL)
   p.box(30.759,2.37,s*5.956,14.667,4.826,.256,cream,M.STUCCO)
   p.box(23.531,2.428,s*13.647,.374,4.867,15.261,cream,M.STUCCO)
   p.box(23.329,2.314,s*14.986,.088,4.42,11.618,0x647040,M.MOSS)
   p.box(23.156,.387,s*14.983,.472,.774,11.712,clay,M.LIMESTONE)
   p.box(23.428,2.137,s*7.571,.076,4.11,2.639,clay,M.LIMESTONE)
   const g=p.sub(23.337,s*7.673,P)
   g.box(0,1.389,0,1.848,2.734,.197,brass,M.METAL)
   g.box(0,1.364,.121,1.696,2.65,.067,tea,M.MAPLE)
   g.box(0,1.357,.161,.018,2.608,.016,iron,M.METAL)
   sign(g,0,2.943,.143,.934,.133,s===1?'ELEVATOR':'KITCHEN',iron,'Avenir Next',614,5)
  }
  const t=p.sub(33.003,0,P)
  tastingRoom(t,l)
 },null,46.003)
 block(plan,q.sub(33.424,0),.909,12.004)
 block(plan,q.sub(31.056,0),1.082,6.002)
 for(let s of sides){
  block(plan,q.sub(23.316,s*13.492),.567,15.699)
  block(plan,q.sub(30.053,s*5.901),13.081,.216)
 }
 light(plan,q.sub(30.827,0),4.096,.739,5,4.788)
 for(let s of sides)light(plan,q.sub(26.081,s*2.827),4.457,.811,6,4.749)
 visit(plan,u,[[32.17,-1.083,3.14,45,iron],[32.194,1.226,3.031,44,linen]])
}
function gardens(plan){
 const f=u.q
 block(plan,f.sub(6.719,0),.409,2*half)
 for(let s of sides){
  for(let x of [ridge-1.946,ridge+1.946])oliveBed(plan,f.sub(x,2.544*s),Math.round(x*191+96*s),4.213,1.536,.896,.024)
  block(plan,f.sub(3.836,s*13.581),6.729,half-5.76)
  for(let x of [11.02,19.887]){
   oliveBed(plan,f.sub(x,15.786*s),Math.round(2669+71*x*s),5.67,1.842,1.637,.343)
   for(let z of [11.44,19.898]){
    const a=(z>15)===(s>0)?pi:0
    gardenSeat(plan,f.sub(x,s*z,a),3)
    basin(plan,f.sub(x,s*(z>15?18.106:13.259)),1.641,.864,cream)
   }
  }
  install(plan,f.sub(15.384,20.131*s),pot,null,.91)
  block(plan,f.sub(15.384,20.131*s),.644,.66)
  boxwood(plan,f.sub(14.962,s*20.981),15.671,.514,.591)
 }
}
export function terrace(plan){
 service(plan)
 gardens(plan)
 pavilion(plan,u)
 rooftop(plan,u)
}
