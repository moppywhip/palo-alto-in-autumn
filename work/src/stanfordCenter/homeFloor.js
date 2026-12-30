// Two furniture floors at 800. The red rattan, blue goblets, bed on
// the inside of the curve and towel tower use the stair as a datum.
import {M,pi,sin,cos,rng,tint} from '../palette.js'
import {desk} from '../stanfordMall/retail.js'
import {leafPot} from '../stanfordMall/salon.js'
import {seatRow} from '../benches.js'
import {sign} from '../atlas.js'
import {install} from './structures.js'
import {furnishing,visit,sides} from './promenade.js'
import {bed,lamp} from './linens.js'
import {mirror} from '../stanfordMall/fittings.js'
import {bouquet,galleryFrame,drapery,brassLight,settee,footstool,glassware,hutch,carpet,spread,ceramic} from './homeDecor.js'
import {throwPillow} from './upholstery.js'

const P=pi/2,straw=0xd6ac71,scarlet=0xb62329,red=0x941c28,indigo=0x263a50,oak=0xb6804a
const gold=0xb5995b,white=0xf6efdc,clay=0xa06c4c,ebony=0x433427,linen=0xf1e6d3,putty=0xbdb7a8
const olive=0x59604a,dove=0x747b78,spruce=0x385350,taupe=0x7a5745
function basket(q,l,w,d,k){
 const r=Math.min(w,d)*.481,c=k%2?taupe:oak
 q.pole(0,0,.039,.544,r*.781,c,M.MAPLE,r,15)
 for(let i=0;i<6;i++)q.pole(0,0,.104+.084*i,.016,r*(.831+i*.037),straw,M.MAPLE,r*(.829+i*.039),15)
 for(let s of sides)throwPillow(q.sub(.175*s,0,.317*s,.652),l,r*1.359,k?putty:cream,1.483)
}
const cream=0xe1d6bd
function screen(q,l,w,d,[h,c,label]){
 q.box(0,h*.5,0,w,h,d,c,M.STUCCO)
 q.box(0,h,.006,w+.023,.066,d+.071,white,M.MAPLE)
 if(l&&label==='Bedding'){
  for(let i=-1;i<=1;i++)galleryFrame(q,w*i*.304,1.736,d*.5+.023,1.146,1.482,l,Math.abs(i+Math.round(q.x)))
 }else if(l)for(let s of sides)sign(q.sub(0,0,s>0?0:pi),0,h-.261,d*.5+.005,Math.min(w-.218,1.986),.119,label,ebony,'Serif',528,6)
}
function occasional(q,l,w,d,[c,trim=straw]){
 for(let s of sides){
  q.box(w*.397*s,.195,0,.126,.389,d*.681,c,M.MAPLE)
  q.box(w*.397*s,.063,0,.215,.112,d*.796,c,M.MAPLE)
 }
 q.box(0,.418,0,w,.092,d,c,M.MAPLE)
 if(l){
  q.box(w*.248,.516,.046,.341,.094,.282,linen,M.MAPLE)
  q.box(w*.242,.568,.046,.344,.017,.287,trim,M.FABRIC)
  ceramic(q.sub(-w*.335,0,0,.464),l,.297,.114,trim)
  ceramic(q.sub(-w*.173,-.057,0,.464),l,.183,.106,putty,2)
 }
}
function stems(q,l,w,d,k){
 leafPot(q,l,k||1.418,cream)
}
function service(q,l,w,d){
 desk(q,l,w,d,straw,M.MAPLE,linen,'POTTERY BARN',ebony)
}
function hanging(q,l,w,d,k){
 const R=rng(k*931+q.x)
 for(let s of sides)q.box(s*(w/2-.048),1.465,0,.07,2.927,d,ebony,M.MAPLE)
 for(let j=0;j<2;j++){
  const h=2.871-1.167*j
  q.pipe([.028-w*.5,h,-.022],[w*.5-.028,h,-.022],.029,gold,M.CHROME,.03,8)
  const n=Math.floor(w/.397)
  for(let i=0;i<n;i++){
   const f=q.sub((i+.5-n*.5)*(w-.189)/n,.026)
   const c=R.pick([cream,putty,taupe,indigo,linen,white,olive,straw])
   const W=(w-.229)/n
   const H=R.b(.849,1.072)
   f.box(0,h-H*.5,.029,W*.984,H,.085,c,M.FABRIC)
   if(l){
    f.pipe([-W*.49,h,0],[W*.49,h,0],.067,c,M.FABRIC,.066,8)
    for(let s of [-1,1])f.box(.154*W*s,h-.587*H,.076,.032,.834*H,.031,tint(c,.931),M.FABRIC)
    f.box(0,h-H+.048,.082,W*.958,.031,.057,straw,M.FABRIC)
    f.box(.052,h-H+.107,.119,.082,.082,.012,linen,M.MATTE)
   }
  }
 }
}
function showroom(plan,u,level){
 const q=u.q
 const place=(x,z,a,w,d,fn,k)=>furnishing(plan,u,x,z,a,w,d,fn,k)
 function couch(x,z,a,w,c,t,accent,rattan=false,n=2){
  const f=place(x,z,a,w,1.113,settee,[c,t,accent,rattan])
  if(n)plan.nav.push(g=>seatRow(g,f.sub(0,.127),'Pottery Barn',n,.741,.491))
 }
 const mat=(x,z,a,w,d,k)=>furnishing(plan,u,x,z,a,w,d,carpet,k,false)
 const pot=(x,z,k=1.623)=>place(x,z,0,.716,.716,stems,k)
 const caseRow=(x,z,a,w,c,k=0,h=2.67)=>place(x,z,a,w,.559,hutch,[c,k,h])
 const lampAt=(x,z,r=.391,c=cream,h=2.81)=>{
  install(plan,q.sub(x,z),(p,_,l)=>brassLight(p,l,0,level?4.602:4.832,0,r,h,c),null,r+.23)
 }
 function bedSet(x,z,a,k,width=2.062){
  const f=place(x,z,a,width,2.423,bed,k)
  for(let s of sides){
   const d=(width*.5+.408)*s
   place(x+d*cos(a)+.872*sin(a),z+d*sin(a)-.872*cos(a),a,.573,.557,lamp)
  }
  const d=1.599
  place(x-d*sin(a),z+d*cos(a),a,1.245,.558,footstool,k[2])
  mat(x,z,a,3.274,4.078,k[1]===spruce?2:1)
 }
 for(let [x,z,a,k]of [[-11.943,-8.038,-P,white],[-11.943,-2.28,-P,linen],[-11.943,4.459,-P,white],
   [1.459,-17.251,0,white],[7.903,-17.251,0,putty],[14.327,-17.251,0,linen]])
  install(plan,q.sub(x,z,a),(f,_,l)=>drapery(f,l,level?3.872:4.304,k),null,.99)
 for(let [x,z,a,n,k]of [[-2.741,10.304,pi,4,0],[8.573,10.811,pi,2,2],[17.781,-9.631,P,3,1],[20.681,.571,P,3,0]]){
  install(plan,q.sub(x,z,a), (p,_,l)=>{
   if(!l)return
   for(let i=0;i<n;i++)galleryFrame(p,(i+.5-n/2)*1.26,3.403,0,1.136,1.268,l,i+k,i%2?ebony:straw)
  },null,n*.71)
 }
 const dinner=(x,z,a,c,k,t)=>{
  place(x,z,a,2.71,2.259,spread,[c,k,t])
  mat(x,z,a,3.54,3.093,k===white?2:1)
  lampAt(x,z,.463,linen,2.121)
 }
 if(!level){
  // The photograph from the entrance looks between these two displays.
  mat(.082,-9.194,.023,4.241,3.741,0)
  couch(-.027,-8.014,pi,2.951,red,oak,white,true,3)
  place(-1.918,-8.997,.027,.541,.529,lamp)
  place(1.959,-8.037,-.037,.626,.537,lamp)
  place(.364,-10.481,.091,1.478,.72,occasional,[ebony,scarlet])
  place(-6.318,-6.726,-.61,2.526,1.014,glassware,1)
  place(-6.631,-4.535,0,.81,.602,hutch,[linen,0,1.845,0x927965])
  install(plan,q.sub(-6.619,-4.511,0,1.893),(p,_,l)=>bouquet(p,l,.582,1),null,.54)
  lampAt(.119,-9.25,.483)
  bedSet(-.126,.233,pi,[linen,white,straw],1.865)
  caseRow(8.361,10.644,pi,3.457,white)
  caseRow(13.875,10.126,pi,4.855,taupe,0)
  caseRow(20.497,-.383,P,7.494,ebony,3)
  caseRow(20.553,6.497,P,4.71,white,1)
  place(6.771,-.361,P,5.314,.193,screen,[3.671,cream,'D I N I N G'])
  caseRow(6.241,-.344,P,4.862,linen,1)
  caseRow(7.26,-.349,-P,4.883,ebony,0)
  dinner(11.406,-1.288,.061,oak,white,putty)
  dinner(16.281,-1.441,P,taupe,olive,linen)
  place(12.233,3.344,0,3.236,1.337,glassware,0)
  place(17.354,3.802,-.022,3.171,1.021,glassware,2)
  place(11.976,6.689,pi,3.836,1.114,service)
  caseRow(2.335,10.078,pi,4.877,ebony)
  caseRow(-4.343,10.178,pi,5.16,white)
  caseRow(-6.447,3.884,-P,.766,white,2,2.899)
  caseRow(-6.447,-1.325,-P,1.582,white,2,2.931)
  place(-6.522,.944,-P,1.58,.467,(p,l,w,d)=>{
   p.box(0,1.497,0,w,2.991,d,white,M.MAPLE)
   mirror(p.sub(0,.252),l,1.342,2.229,taupe,.391)
  })
  mat(-1.519,6.965,P,3.571,4.62,2)
  place(-1.368,6.693,P,2.573,1.261,glassware,1)
  dinner(-8.986,7.096,0,oak,white,olive)
  caseRow(-7.024,1.101,-P,3.047,linen,0,2.13)
  place(3.201,5.846,.297,.873,.949,basket,1)
  place(-5.953,5.408,.098,.628,.684,basket,0)
  place(3.738,9.268,.072,.797,.81,basket,1)
  pot(5.698,9.384,1.759)
  mat(-10.091,-.467,.042,3.853,4.651,0)
  couch(-11.497,.134,-P,3.139,cream,ebony,scarlet,false,3)
  place(-8.906,-.145,-P,2.122,.781,occasional,[oak])
  pot(-11.177,3.132,1.857);pot(-11.325,-3.717,1.777)
  couch(-10.791,-6.585,-.791,2.165,spruce,ebony,linen)
  pot(-3.417,-13.944,1.5)
  couch(-.933,-16.721,0,2.999,putty,oak,indigo,false,3)
  place(-.629,-14.349,.044,1.715,.86,occasional,[oak])
  mat(-.478,-15.175,0,3.991,3.512,2)
  dinner(4.37,-15.078,0,ebony,white,clay)
  caseRow(6.579,-7.867,P,4.683,taupe,0)
  caseRow(7.321,-7.908,-P,4.772,white,1)
  dinner(10.795,-14.967,.043,taupe,white,oat)
  caseRow(17.863,-9.628,P,5.705,linen,0)
  mat(12.4,-8.263,.04,5.376,4.838,1)
  couch(11.49,-6.294,pi,3.191,dove,oak,straw,false,3)
  place(11.979,-9.044,0,1.521,.971,occasional,[ebony])
  couch(15.822,-9.223,P,2.331,clay,ebony,putty)
  place(16.488,-14.822,-.031,3.091,1.24,glassware,0)
  caseRow(18.482,-17.337,0,3.006,cream)
  visit(plan,u,[[-2.972,-12.215,.336,34],[-10.18,1.636,-2.628,27],[.672,8.838,1.13,26],[17.553,-4.333,.089,25],
   [9.886,3.135,.135,20],[12.48,7.946,-1.923,34],[11.813,5.779,1.27,29],[8.926,-8.837,2.711,22],[13.269,-14.837,-2.476,35]])
 }else{
  caseRow(-.025,10.157,pi,7.812,white,2)
  caseRow(-7.446,10.136,pi,5.791,dove,3)
  caseRow(9.67,10.027,pi,6.781,cream,2)
  caseRow(16.85,9.329,pi,6.038,oak,0)
  caseRow(20.486,.159,P,7.374,white,2)
  place(20.493,6.626,P,4.541,.461,hanging,2)
  for(let [x,z]of [[6.661,-.311],[10.71,-11.282],[-7.397,-.492]]){
   place(x,z,P,5.773,.213,screen,[3.113,putty,'Bedding'])
   place(x+.33,z,-P,4.462,.428,hanging,2)
  }
  bedSet(-9.748,-1.378,P,[cream,dove,oak])
  bedSet(-9.681,-6.78,-P,[putty,spruce,taupe])
  bedSet(3.257,-8.561,P,[white,red,straw])
  bedSet(10.266,-.753,-P,[putty,indigo,ebony])
  bedSet(16.21,-.741,P,[indigo,spruce,oak])
  bedSet(14.115,-8.443,-P,[cream,clay,oak])
  bedSet(6.719,-14.689,0,[olive,spruce,taupe])
  bedSet(-.186,-14.703,0,[cream,putty,clay])
  mat(-7.631,6.287,0,4.862,3.185,2)
  couch(-7.703,5.174,0,2.497,oat,ebony,indigo)
  place(-7.778,7.657,P,.758,1.187,occasional,[oak])
  place(.582,7.144,0,3.556,1.074,glassware,0)
  place(6.092,7.044,-.019,4.867,1.063,service)
  place(11.61,6.786,pi,2.872,1.156,glassware,2)
  place(16.911,6.043,.169,2.279,1.28,glassware,1)
  for(let [i,[x,z]]of [[-4.839,3.712],[-11.831,3.711],[-3.545,8.623],[-3.321,-13.893],[4.907,-12.156],[18.831,-1.971],[19.616,8.547]].entries())
   place(x,z,0,.673,.73,basket,i%2)
  caseRow(17.823,-9.634,P,6.831,ebony,2)
  caseRow(9.985,-8.934,P,3.244,cream,3)
  caseRow(17.672,-17.345,0,3.981,ebony,2)
  for(let x of [1.671,6.982,11.268])lampAt(x,-14.596)
  pot(-4.271,-10.983)
  pot(12.597,-3.238)
  visit(plan,u,[[-8.177,1.843,.416,36],[1.34,8.714,1.664,30],[6.513,5.772,1.61,23],[6.044,8.501,-1.318,28],
   [-1.536,-9.947,.483,32],[12.142,-7.991,2.841,22],[17.622,4.763,1.98,37],[15.956,-4.915,-.377,20]])
 }
}
const oat=0xd6bf99
export {showroom}
