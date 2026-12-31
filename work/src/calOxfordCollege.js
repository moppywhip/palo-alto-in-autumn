// The former mortuary on College. Behind two tiled gables a flat
// central well carries the exhausts and an elevated service platform.
import {pi,M} from './palette.js'
import {pane,units,downpipe,service} from './calAshMasonry.js'
import {facet} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const plaster=0xd3c6a8,masonry=0xa3614d,brick=0x965742,cement=0x998875
const steel=0x4d4741,sash=0x4a3429,cream=0xf1e8cf,wood=0x784933
const tile=0x926451,pearl=0xf5eee7
export const tinney=f=>f.sub(-234.334,-189.538,pi+.011407)
function twinSlope(q,x,X,z,Z,h,H,c){
 const m=(z+Z)/2
 for(let [i,k]of [[z,m],[Z,m]]){
  const plane=[x,i,X,i,X,k,x,k]
  const y=(_,v)=>h+(H-h)*(v-i)/(k-i)
  facet(q,plane,y,c,M.FRENCH_TILE,.09,plaster)
  for(let j of [0,2,6]){
   const n=(j+2)%8,a=plane[j],b=plane[j+1],u=plane[n],v=plane[n+1]
   q.b.quad(q.p(a,y(a,b)-.09,b),q.p(u,y(u,v)-.09,v),q.p(u,y(u,v),v),q.p(a,y(a,b),b),cream,M.PLANK)
  }
 }
 q.box((x+X)/2,H,m,X-x+.107,.086,.242,c,M.TILE,31)
 for(let a of [x+.414,X-.414]){
  const p=q.sub(a,m,a<(x+X)/2?pi/2:-pi/2)
  p.b.tri(p.p((Z-z)/2,h,0),p.p((z-Z)/2,h,0),p.p(0,H,0),plaster,M.STUCCO)
 }
}
function caps(q,l){
 twinSlope(q,8.507,29.057,-.128,-10.446,4.792,6.163,tile)
 twinSlope(q,-.067,9.181,.043,-10.566,3.249,4.772,0x945c4a)
 twinSlope(q.sub(4.202,-9.489,-pi/2),-4.815,10.967,3.288,-3.281,3.146,4.283,0x9d6650)
 for(let x=.628;x<28.41;x+=1.332){
  const [h,z]=x<9?[3.287,-.163]:[4.847,-.295]
  q.beam([x,h-.176,z-.622],[x,h-.103,z+.084],.157,.127,cream,M.PLANK)
 }
 q.box(22.947,5.751,-18.882,11.553,.574,8.423,0xb3aa92,M.ROOF,31)
 q.box(12.417,5.768,-17.568,9.041,.502,11.156,0xc4b89e,M.ROOF,31)
 q.box(14.995,5.142,-12.101,10.211,1.227,5.576,cement,M.METAL,31)
 q.box(25.132,4.093,-12.465,7.116,.715,4.613,0x8f8c7e,M.ROOF,31)
 q.box(12.923,5.093,-18.464,11.291,1.23,8.793,cement,M.STUCCO,15)
 units(q,l,5.893,[[14.809,-10.609,1.818,1.832,.814],[12.32,-10.474,1.744,1.581,.76],
  [17.495,-10.412,1.873,1.463,.945],[17.581,-15.241,1.421,1.181,.868],[17.731,-18.026,1.224,2.036,.657]])
 units(q,l,4.445,[[22.461,-11.239,1.61,1.528,.896],[25.971,-12.444,2.319,1.386,.781]])
 if(l)for(let x of [9.213,14.617,17.724,19.777])q.pole(x,-12.218,5.629,.723,.123,steel,M.METAL,.127,8)
}
function light(q,x,h,z){
 q.box(x,h,z,.177,.268,.213,sash,M.METAL)
 q.front(x,h,z+.113,.126,.171,0xffe4b3,M.GLOW)
 q.box(x,h+.154,z,.226,.091,.253,steel,M.METAL)
}
function door(q,l,x,z,w,h=2.263){
 for(let i of [-1,1]){
  const a=x+i*w*.25
  q.box(a,h/2+.186,z,w*.497,h,.137,sash,M.PLANK,29)
  q.front(a,h*.578+.157,z+.076,w*.416,h*.72,0x506568,M.WINDOW)
  q.box(a,.34,z+.083,w*.391,.201,.064,wood,M.PLANK,29)
  if(l)q.box(x+w*.042*i,1.103,z+.124,.056,.429,.091,0xa28650,M.METAL)
 }
}
function window(q,l,x,y,z,w,h,b){
 // Narrow ventilators on either side of a central plate glass panel.
 q.box(x,y,z,w+.232,h+.17,.138,cream,M.CONCRETE,29)
 q.box(x,y,z+.024,w,h,.17,sash,M.PLANK,29)
 q.front(x,y,z+.119,w*.533,h-.112,0x607176,b?M.BLINDS:M.WINDOW)
 for(let s of [-1,1]){
  let n=l===0?1:3
  for(let j=0;j<n;j++)q.front(x+w*.386*s,y+h*((j+.5)/n-.5),z+.12,w*.183,h/n-.042,0x526267,M.WINDOW)
 }
 if(l)q.box(x,y-h/2-.017,z+.118,w+.234,.085,.182,cream,M.CONCRETE)
}
function glazedWing(q,l){
 q.box(4.539,1.654,-5.061,8.103,3.304,8.817,plaster,M.STUCCO,31)
 q.box(4.223,1.677,-14.871,5.671,3.132,10.317,plaster,M.STUCCO,31)
 q.box(2.303,1.637,-.618,3.772,3.264,.242,masonry,M.BRICK)
 for(let x of [.461,1.042,3.733,4.244,8.351])q.box(x,1.642,-.484,.428,3.245,.481,brick,M.BRICK,31)
 door(q,l,2.413,-.443,1.891)
 q.box(2.421,2.821,-.327,2.58,.469,.111,pearl,M.METAL)
 if(l){
  sign(q,2.422,2.819,-.263,1.159,.268,'Payoneer',sash,'Sans',653)
  sign(q,1.071,2.041,-.23,.317,.139,'555',0xc9af74,'Serif',679,2)
  for(let x of [1.149,3.689])light(q,x,2.44,-.164)
 }
 window(q,l,6.272,1.827,-.591,3.464,2.789,false)
 const side=q.sub(.492,0,pi/2)
 side.box(-3.385,1.696,.022,5.891,3.304,.231,masonry,M.BRICK,31)
 window(side,l,-1.738,1.779,.125,1.632,2.693,false)
 pane(side,l,-7.301,1.738,.091,3.097,2.687,cream,0x54636b,1,3,true)
 for(let x of [-11.073,-14.337,-17.676])window(side,l,x,1.517,-.823,2.308,1.734,true)
 downpipe(side,l,-9.193,3.412,.183,cream)
}
function coveredWalk(q,l,g){
 const v=q.sub(20.954,.719)
 const posts=[-6.914,-4.308,-3.044,.737,1.941,6.882]
 if(g){
  for(let x of posts)g.rect(v,x,0,.112,.114,.027)
  return
 }
 v.box(0,2.817,-.708,14.143,.142,1.899,wood,M.SHAKE)
 v.box(0,2.738,.088,14.122,.182,.143,wood,M.PLANK)
 for(let x of posts){
  v.box(x,1.438,0,.119,2.757,.121,wood,M.PLANK,31)
  v.box(x,.254,0,.154,.186,.158,cement,M.CONCRETE,31)
  if(l){
   v.beam([x,2.343,0],[x,2.659,-.427],.081,.083,wood,M.PLANK)
   for(let s of [-1,1])if(Math.abs(x+s*.521)<6.918)
    v.beam([x,2.363,0],[x+.491*s,2.693,0],.071,.084,wood,M.PLANK)
  }
 }
 if(l)for(let x=-6.936;x<7.01;x+=.474)v.box(x,2.689,-.646,.054,.091,1.731,0x674330,M.PLANK)
}
function westPatio(q,l,g){
 const r=q.sub(28.236,-2.622,-pi/2)
 if(g){
  g.rect(r,7.306,1.018,14.871,2.117,.053)
  return
 }
 r.box(7.672,2.707,1.154,15.579,.161,2.514,cream,M.TIN)
 for(let i=0;i<=5;i++)r.box(i*3.043,1.499,2.114,.132,2.776,.14,0x66715e,M.PLANK,31)
 for(let b of [r.sub(7.594,2.137),r.sub(0,1.063,pi/2),r.sub(15.179,1.061,-pi/2)]){
  const w=b.a===r.a?15.197:2.131
  b.box(0,.699,0,w,1.196,.071,0x546052,M.VERTICAL_SIDING,31)
  b.box(0,1.97,0,w,.109,.12,0x758370,M.PLANK)
  if(!l)continue
  // Diamond lattice on the west driveway is open above the low screen.
  for(let u=-w/2+.01;u<w/2-.258;u+=.269){
   const lo=Math.max(u-.329,-w/2),hi=Math.min(u+.329,w/2)
   for(let s of [-1,1])b.beam([lo,1.606+(lo-u)*s,.021*s],[hi,1.606+(hi-u)*s,.021*s],.041,.036,0x718772,M.PLANK)
  }
 }
}
function parlour(q,l){
 const b=q.sub(0,-.818)
 b.box(18.452,2.428,-4.956,19.521,4.883,9.829,plaster,M.STUCCO,31)
 b.box(18.489,.694,.033,19.554,1.377,.174,masonry,M.BRICK,31)
 b.box(18.472,1.363,.071,19.592,.081,.136,brick,M.BRICK,31)
 b.box(18.474,3.132,-4.919,19.473,3.283,9.967,plaster,M.STUCCO,14)
 for(let [i,x]of [11.248,15.594,20.072,24.628,27.062].entries()){
  const w=i===4?1.473:2.046
  window(b,l,x,3.793,.094,w,1.564,i%2===1)
  if(i===0||i===3){
   door(b,l,x,.171,w,2.522)
   if(l)light(b,x-1.493,2.358,.128)
  }else if(i===1)window(b,l,x,1.534,.156,w,2.218,true)
  else window(b,l,x,1.953,.131,w,1.326,i!==4)
 }
 b.box(22.403,3.526,.124,1.773,.619,.138,pearl,M.METAL,29)
 if(l)sign(b,22.399,3.542,.205,1.489,.279,'559',0x45352e,'Serif',642,9)
 const west=q.sub(28.224,0,-pi/2)
 for(let x of [3.05,7.286]){
  pane(west,l,x,3.587,.056,1.728,2.023,cream,0x555f5c,2,3,true,.053)
  pane(west,l,x,1.321,.087,2.096,2.089,cream,0x575d5b)
 }
 service(west,l,5.071,.086,wood)
 downpipe(west,l,9.817,4.654,.174,0x877b66)
}
function rear(q,l){
 q.box(17.601,2.221,-16.687,21.679,4.353,12.569,plaster,M.STUCCO,31)
 q.box(17.731,3.94,-17.723,21.431,3.357,10.519,plaster,M.STUCCO,15)
 q.box(17.771,5.649,-22.965,21.518,.174,.193,cream,M.PLANK,31)
 const r=q.sub(28.464,-22.973,pi)
 for(let x of [1.917,4.832,7.743,10.661,13.587,16.473,19.316]){
  pane(r,l,x,4.561,.071,1.924,1.594,cream,0x586561,1,2,true)
  pane(r,l,x,1.536,.037,x===10.661||x===13.587?1.531:1.812,1.563,cream,0x696964,1,2,false)
 }
 for(let x of [3.237,8.875,14.771,17.939])downpipe(r,l,x,5.661,.167)
 service(r,l,12.115,.154,0xa99272)
 q.box(6.338,2.314,-20.433,.91,4.423,4.139,plaster,M.STUCCO,31)
 const b=q.sub(1.529,-19.926,pi)
 pane(b,l,-1.965,1.859,.137,1.621,1.944,cream,0x4b595d,2,3,true)
 service(b,l,-3.873,.193,wood)
}
export function chapelOffices(f,l,g){
 const q=tinney(f)
 if(g){
  g.rect(q,4.542,-5.148,8.297,9.37,.053)
  g.rect(q,4.263,-14.719,5.789,10.881,.055)
  g.rect(q,18.429,-5.638,19.59,9.977,.053)
  g.rect(q,17.185,-16.632,22.442,12.685,.053)
 }else{
  caps(q,l)
  glazedWing(q,l)
  parlour(q,l)
  rear(q,l)
 }
 coveredWalk(q,l,g)
 westPatio(q,l,g)
}
