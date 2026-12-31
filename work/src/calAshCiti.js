// Citibank at 2401 El Camino. California has a recessed glass wall
// behind a sloping bed. The curved bay wraps around onto El Camino.
import {M,pi,cos,sin,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {entry,glazing,room,counter,tablet} from './display.js'
import {bush,tuft} from './garden.js'
import {site,apron,frontage,solids,outline} from './calAshPlan.js'
import {cap,pane,service,downpipe,shutter,units,aluminum,ink,enamel} from './calAshMasonry.js'
import {edgeLights} from './calAshShop.js'
import {chair} from './calAshPatios.js'
import {paveCiti,citiLot,parkCiti} from './calAshParking.js'

const cream=0xefead8,clay=0x7b5444,teak=0x6c503e,shadow=0x332f2b,navy=0x18386a,slate=0x434a4d
const white=0xf6f4e9,trim=0xc6bca7,blue=0x3869a1
const a=-177.261,b=-156.091,start=13.067,back=34.149,above=5.856
const round=f=>f.sub(-176.329,17.793,pi/2)
const walk=apron()
paveCiti(walk)
function name(q,l,x,y,z){
 if(!l)return
 // Separate faces for light and semibold letterforms.
 const print=pic('Citi bank lettering',418,118,(g,W,H)=>{
  textFit(g,'citi',91,68,159,82,'Sans',650,'#fff',1)
  textFit(g,'bank',285,67,228,84,'Sans',340,'#fff',1)
 })
 q.front(x,y,z,3.389,.959,white,M.SIGN,print)
 for(let i=-3;i<3;i++){
  const at=t=>[x-.871+t*.103,y+.272+.134*(1-t*t/9),z+.029]
  q.pipe(at(i),at(i+1),.035,0xe34e48,M.METAL,.032,6,false)
 }
}
function machine(q,l){
 q.box(0,1.274,0,.879,2.249,.136,slate,M.METAL,29)
 q.front(0,1.298,.076,.762,2.068,0x1b3a67,M.METAL)
 q.box(0,1.2,.126,.632,1.132,.147,aluminum,M.METAL,31)
 if(!l)return
 q.box(0,1.436,.217,.553,.419,.039,ink,M.METAL,29)
 q.front(0,1.451,.241,.453,.326,blue,M.GLOW)
 q.box(0,1.091,.308,.471,.097,.297,0x716e69,M.METAL,31)
 q.box(-.063,.856,.229,.373,.042,.096,slate,M.METAL,29)
 q.box(.255,1.265,.264,.083,.137,.123,0x4a6b60,M.METAL,29)
 if(l===2){
  sign(q,0,2.076,.085,.519,.136,'ATM',enamel,'Sans',640,3)
  for(let i=0;i<4;i++)q.front(0,1.519-i*.066,.246,.316-.03*i,.014,0x96bcda)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)q.box(i*.044,1.153,.337+j*.045,.035,.021,.031,j===1?0x617663:trim,M.METAL,31)
 }
}
function branch(v,l,w){
 room(v,w,4.074,9.719,0xb4ae93,0xad9983,0xbaaf9f)
 for(let [x,c]of [[-3.116,0x66503c],[1.764,0x60483a]]){
  const q=v.sub(x,-4.677,.141)
  counter(q,2.166,1.047,1.159,c,0xd7c5a8)
  tablet(q,.512,.044,1.068,l,2)
  chair(q.sub(.021,-.974,0,.155),l,slate,'weave')
  for(let i of [-1,1])chair(q.sub(i*.513,1.049,pi,.159),1,0x62655f)
 }
 v.box(-.221,1.037,-7.196,1.883,1.736,.575,0xc6b189,M.PLANK,31)
 for(let i=0;i<4;i++)v.box(-.166,1.342+i*.268,-6.913,1.781,.19,.179,0x676e75,M.METAL,31)
 for(let [x,z]of [[-2.824,-2.662],[2.475,-2.816],[.145,-7.268]]){
  v.box(x,3.849,z,2.268,.071,.373,0xffecd1,M.GLOW,47)
 }
}
function clerestory(q,l,w){
 const count=8
 for(let i=0;i<6;i++)q.front(0,3.311+i*.098,.047,w-.03,.101,[0x172c57,0x1e4078,0x28558b,0x336295,0x4177ab,0x568bc0][i],M.METAL)
 if(!l)return
 for(let i=1;i<count;i++)q.box(w*(i/count-.5),3.553,.058,.028,.663,.031,slate,M.METAL,13)
}
function bayFront(q,l){
 // A high dark soffit separates the white stone piers and top fascia.
 const x=.647,w=10.781,left=x-w/2,right=x+w/2
 q.box(2.485,4.867,-1.434,16.193,1.979,3.053,clay,M.STUCCO,61)
 q.box(-8.099,3.709,-1.16,4.973,.509,2.387,cream,M.STUCCO,61)
 q.box(2.484,4.015,-1.817,16.194,.31,3.689,teak,M.STUCCO,47)
 q.box((left-q.len/2)/2,1.938,-.627,q.len/2+left,3.935,1.343,cream,M.STUCCO,13)
 q.box((right+q.len/2)/2,1.946,-.657,q.len/2-right,3.916,1.381,cream,M.STUCCO,13)
 const v=q.sub(x,-1.174)
 q.box(x,.464,-.728,w,.962,.883,0xb6ac95,M.CONCRETE,29)
 cap(q.sub(2.486,0),16.224,5.917,.356,0xc2b8a7,.096,-.084)
 if(l){
  branch(v,l,w+.011)
  glazing(v,0,w,.812,3.921,8,0x332f2c,l,0,3.253,.047,.679)
  clerestory(v,l,w)
  // Long partially lowered blinds and a slim blue information panel.
  for(let [u,b,h]of [[-3.373,2.806,.878],[.019,2.411,1.683],[3.373,2.737,1.025]]){
   v.front(u,b,-.077,2.633,h,0xb7b098,M.BLINDS)
   v.box(u,b-h/2,-.073,2.658,.053,.09,trim,M.METAL,29)
  }
  v.box(4.524,2.23,-.061,.932,1.521,.076,navy,M.METAL,29)
  if(l===2){
   for(let j=0;j<6;j++)v.front(4.5,2.549-j*.115,-.016,.716-.039*j,.021,enamel,M.MATTE)
   edgeLights(q,l,x,-.482,3.747,w-.751,4)
  }
  name(q,l,.374,5.076,.106)
  // Narrow poster frame on the blank wall to the left of the bank.
  q.box(-8.614,1.282,.069,.931,2.211,.097,shadow,M.METAL,29)
  q.front(-8.614,1.291,.122,.841,2.104,0x263757,M.METAL)
  q.front(-8.614,1.644,.125,.719,1.061,0xaf9f88,M.MATTE)
  for(let j=0;j<5;j++)q.front(-8.614,1.053-j*.058,.127,.543-.048*j,.018,trim)
  q.box(-6.077,1.694,.061,.343,.182,.04,teak,M.METAL,29)
  sign(q,-6.077,1.694,.089,.302,.11,'2401',enamel,'Sans',550,4)
 }else v.front(0,2.331,0,w,3.271,0x4e646a,M.GLASS)
 const box=q.sub(x,-.231)
 box.b.quad(box.p(-4.694,.177,.682),box.p(4.694,.177,.682),box.p(4.694,.957,-.837),box.p(-4.694,.957,-.837),0x445837,M.GRASS)
 for(let s of [-1,1]){
  box.beam([s*4.739,.207,.692],[s*4.743,1.017,-.846],.112,.173,trim,M.CONCRETE)
  box.b.tri(box.p(s*4.739,.159,.664),box.p(s*4.739,.161,-.837),box.p(s*4.739,1.013,-.837),trim,M.CONCRETE)
 }
 if(!l)return
 const R=rng(240126)
 for(let i=-8;i<=8;i++){
  const x=i*.524
  bush(box,x,.596,-.337,.444,R.b(.389,.584),R.pick([0x445739,0x55723f,0x617435]),R,1)
  if(l===2)tuft(box,x,.298,.282,.685,R.b(.202,.394),0x5c7936,R)
 }
}
const oval=r=>[2.911*sin(r),2.911*cos(r)]
function curved(q,l){
 const n=l===2?14:8
 for(let i=0;i<n;i++){
  const [x,z]=oval((2*i/n-1)*1.247),[X,Z]=oval((2*(i+1)/n-1)*1.247)
  const band=(a,b,c,m)=>q.b.quad(q.p(x,a,z),q.p(X,a,Z),q.p(X,b,Z),q.p(x,b,z),c,m)
  band(.137,1.029,cream,M.STUCCO)
  band(1.029,3.538,0x516670,M.WINDOW)
  band(3.538,3.997,clay,M.STUCCO)
  q.b.tri(q.p(0,3.997,0),q.p(x,3.997,z),q.p(X,3.997,Z),0xb1aa9a,M.ROOF)
  if(l){
   if(i%2===0)q.pole(x,z,1.026,2.526,.053,trim,M.METAL,.053,5,false)
   for(let y of [1.056,3.537,3.996])q.pipe([x,y,z],[X,y,Z],.046,aluminum,M.METAL,.046,4,false)
  }
 }
}
function shell(f,l){
 const side=f.sub(a,0,pi/2)
 const q=frontage(f,a,b,start)
 bayFront(q,l)
 q.box(0,2.027,-10.314,20.699,3.969,18.262,cream,M.STUCCO,10)
 q.box(2.486,4.853,-10.538,16.191,2.006,21.097,clay,M.STUCCO,14)
 q.flat(2.486,above,-10.538,16.191,21.097,0xc9bfae,M.ROOF)
 q.box(-8.121,3.822,-10.813,4.972,.277,19.531,0x998672,M.STUCCO,62)
 side.box(23.636,2.053,-.157,21.144,3.948,.314,cream,M.STUCCO,13)
 // The dark side extension and curved entrance face El Camino.
 side.box(29.728,1.881,.901,7.812,3.759,1.938,cream,M.STUCCO,31)
 side.box(29.726,3.694,.947,7.88,.496,2.031,teak,M.STUCCO,61)
 curved(round(f),l)
 name(side,l,23.676,4.889,.034)
 const v=f.sub(-169.163,back)
 v.box(0,1.984,-.528,16.191,3.988,1.186,cream,M.STUCCO,13)
 const east=f.sub(-156.764,0,-pi/2)
 east.box(-23.263,1.958,-.106,9.722,3.926,.221,cream,M.STUCCO,13)
 east.box(-15.788,1.968,.312,5.493,3.894,.872,cream,M.STUCCO,13)
 east.box(-30.532,1.897,.616,5.294,3.799,1.443,cream,M.STUCCO,31)
 f.box(-158.078,2.918,30.663,5.372,1.954,5.343,0xe5d4bb,M.STUCCO,30)
 f.box(-158.078,1.007,33.053,5.563,2.083,.212,cream,M.STUCCO,13)
 if(!l)return
 // A visible side entrance into a small vestibule.
 const door=side.sub(23.242,.041)
 door.box(0,1.713,.061,3.911,3.139,.113,0x3d494e,M.WINDOW,29)
 entry(door,0,.123,2.052,3.303,slate,l,'2401',true,2.499,.144,true)
 door.box(0,3.387,.469,4.226,.183,1.081,teak,M.METAL,61)
 for(let x of [27.939,31.423]){
  pane(side,l,x,2.022,1.904,3.211,2.704,teak,0x445760,1,2,true)
  side.box(x,3.295,2.011,3.263,.068,.467,0x453734,M.METAL,61)
 }
 for(let x of [-5.478,-1.837,1.802,5.431])pane(v,l,x,2.391,.114,3.369,1.788,trim,0x536066,1,2,x<0)
 const d=f.sub(-158.272,33.169)
 pane(d,l,0,1.873,0,4.501,3.411,slate,0x4b6069,1,3)
 entry(d,0,.118,1.863,3.116,teak,l,'2401',true,2.443,.163,true)
 machine(d.sub(1.684,.111),l)
 d.box(0,3.42,.362,5.349,.261,.896,clay,M.METAL,61)
 service(east,l,-30.588,1.397,0x877b69)
 shutter(east,l,-28.912,2.342,1.413,1.652,.872,0x8d7b68)
 for(let x of [-6.847,6.817])downpipe(v,l,x,5.756,.194,0xa58869)
 // The lower east roof carries three paired condenser boxes.
 units(f,l,3.988,[[-157.819,20.053,1.433,1.427,.419],[-157.821,22.377,1.437,1.427,.419],[-157.824,24.706,1.433,1.425,.419]])
 f.box(-157.847,5.168,15.707,3.285,1.29,4.811,cream,M.STUCCO,31)
}
function utility(f,l){
 const q=f.sub(-159.066,46.847,pi)
 q.box(0,1.278,-1.063,4.104,2.479,2.135,0x9c9a82,M.METAL,31)
 q.box(0,2.611,-1.081,4.199,.203,2.226,0xc2b49c,M.TIN,31)
 if(!l)return
 for(let i of [-1,1]){
  q.box(i*1.001,1.283,.034,1.782,2.114,.092,0x928679,M.METAL,31)
  shutter(q,l,i*1.019,1.736,.111,1.164,.746,0x6f6757)
  q.box(i*.221,1.198,.139,.037,.334,.057,aluminum,M.CHROME,31)
 }
}
function build(f,l){
 shell(f,l)
 utility(f,l)
 parkCiti(f,null,l)
}
function walls(f,g){
 solids(g,f,[[a,b,start+.047,18.455],[a,-156.812,18.445,28.022],[-179.143,-155.416,27.943,33.024],
  [-179.193,a,25.815,33.667],[a,-161.012,32.991,back],[-161.163,-157.007,46.872,49.003],
  [-172.158,-162.782,12.609,13.224]])
 const p=[]
 for(let i=0;i<=14;i++)p.push(...oval((i/7-1)*1.247))
 outline(g,round(f),p)
 g.rect(f,-158.279,33.139,4.51,.229,.037)
 parkCiti(f,g)
}
export const citi={...site(44724,build,walls,walk),extra:citiLot.add}
