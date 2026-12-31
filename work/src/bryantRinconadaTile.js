// Two successive stucco houses on the west side of Bryant. At the south
// one the first opening is a garden gate under vines. Its taller part
// rises above a single garage, set well behind the garden wall.
import {M,rng,tint,pi,sin,cos} from './palette.js'
import {E,W,N,S,both,walls,rect,gableX,gableZ,profileX,shed,chimney} from './bryantNeighborsRoof.js'
import {entry,garage,number,porchLight,lights,vent,reveal,cream} from './bryantNeighborsTrim.js'
import {grass,strip,ribbon,row,loam,stoop} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {parked,rolls} from './bryantApproachTile.js'
import {lily} from './bryantRinconadaLily.js'

const iron=0x413933,oak=0x674636,plaster=0xe4d8be,leaf=0x496331,jade=0x58733c
const cool={color:plaster,roof:0x89634d,trim:0x705644,finish:M.TILE}
const lane=0xa08a71

function courtyard(q,l){
 const R=rng(28813)
 // Paired plaster shoulders blend into the low wall at the foot of
 // the redwood. Each cap tile is normal to the curve of the coping.
 const spring=1.385,r=.684,base=.182,n=l===2?18:10
 const top=x=>1.877+.582*Math.cos(x*pi/3.022)
 reveal(q,l,r*2,spring,top,.265,plaster,r,0xf2e4c7)
 for(const t of both){
  for(let j=0;j<5;j++){
   const x=t*(r+j*.247),u=x+t*.247
   const p=[q.p(x,.073,0),q.p(u,.073,0),q.p(u,top(u),0),q.p(x,top(x),0)]
   const b=[q.p(x,.073,-.265),q.p(u,.073,-.265),q.p(u,top(u),-.265),q.p(x,top(x),-.265)]
   q.b.quad(...p,plaster,M.STUCCO,[-q.v,0,q.u])
   q.b.quad(...b,0xd8cdb3,M.STUCCO,[q.v,0,-q.u])
  }
  q.box(t*(r+.018),spring*.5+.046,.028,.089,spring-.087,.069,0xf3e6ce,M.STUCCO)
  q.box(t*(r+.089),spring*.5,-.133,.172,spring,.261,0xe1d6c1,M.STUCCO,12)
 }
 for(let j=0;j<n;j++){
  const x=2*r*(j/n-.5),u=x+2*r/n
  const a=spring+Math.sqrt(Math.max(0,r*r-x*x)),b=spring+Math.sqrt(Math.max(0,r*r-u*u))
  q.b.quad(q.p(x,base,-.13),q.p(u,base,-.13),q.p(u,b,-.13),q.p(x,a,-.13),
   tint(oak,.936+.045*(j%4)),M.MATTE,[-q.v,0,q.u])
  if(l)q.front(x,(base+a)/2,-.126,.008,a-base,0x302921,M.MATTE)
 }
 if(l)for(let j=0;j<18;j++){
  const x=(j-8.5)*.211,y=top(x)
  q.pipe([x,y,-.363],[x,y,.084],.076,0x8e5e49,M.TILE,.072,6,'end')
 }
 for(const y of [.395,1.196])q.box(.306,y,-.094,.693,.035,.027,iron,M.IRON)
 q.box(-.462,.952,-.082,.044,.274,.053,iron,M.IRON)
 q.ball(-.462,.954,-.023,.052,0xa08348,M.METAL,.052,.035)
 number(q,l,1.059,1.205,2020,iron)
 for(const s of both){
  q.pipe([s*1.342,.105,.014],[s*.917,1.667,.087],.062,0x69533e,M.BARK,.039,6,false)
  q.pipe([s*.917,1.667,.087],[s*.309,2.477,.119],.042,0x5d4532,M.BARK,.016,5,false)
  if(l)q.pipe([s*1.186,.769,.068],[s*1.829,1.799,.163],.033,0x68533a,M.BARK,.018,4,false)
 }
 const k=l===2?91:l?47:16
 for(let j=0;j<k;j++){
  const x=R.b(-2.312,2.197),h=top(x)+R.b(-.103,.253),w=R.b(.415,.764)
  q.b.spray(q.p(x,h,R.b(-.216,.278)),q.a+R.b(-.776,.739),R.b(-1.171,.379),w,.548,
   R.b(-1.358,1.451),tint(leaf,R.b(.727,1.246)),M.SHRUB,[-q.v*.8,.6,q.u*.8],.974,j%2)
 }
}

function upper(f,l){
 // Small window in the gable, plus a broad projecting hood over the
 // pair immediately to the right, above the square garage opening.
 profileX(f,l,cool,144.919,148.377,145.193,null,2149.639,2156.964,4.017,[[2149.439,4.097],[2152.979,5.276],[2157.124,4.091]])
 profileX(f,l,cool,148.377,152.289,null,152.161,2150.696,2156.964,4.037,[[2150.384,4.422],[2152.979,5.276],[2157.124,4.091]])
 f.box(150.217,3.676,2150.76,3.887,1.372,.289,plaster,M.STUCCO,15)
 const face=f.sub(152.163,2153.104,E)
 walls(face,rect(-3.862,-6.965,2.447,0),4.043,cool,2.683)
 face.box(3.065,3.589,-5.178,1.237,.906,3.574,plaster,M.STUCCO,15)
 lights(face,l,-2.572,3.466,.584,.744,1,2,iron)
 const paired=face.sub(0,.026)
 lights(paired,l,0,3.438,1.757,.819,2,2,iron)
 paired.box(0,2.854,.023,2.038,.166,.293,0xcbbba2,M.STUCCO)
 shed(face.sub(0,1.62),l,cool,2.552,1.627,3.826,4.541)
 // The front ridge is offset on the north side, leaving room for the
 // tiled roof over the entry below. A low dormer sits on the other pitch.
 const dormer=f.sub(147.06,2156.764,S)
 shed(dormer,l,cool,3.498,2.773,4.83,4.948)
 dormer.box(0,4.476,-1.286,3.265,.646,2.464,plaster,M.STUCCO,15)
 rolls(face.sub(0,1.62),l,cool,2.523,3.827,.22)
 for(const t of both)face.beam([t*1.017,3.322,-.016],[t*1.017,3.771,1.149],.078,.078,oak,M.PLANK)
 const door=f.sub(152.168,2154.413,E)
 garage(door,l,3.319,2.211,0x664939,0x57372e,0,true)
 for(let j=0;j<16&&l;j++)door.front((j-7.5)*.199,1.227,.093,.013,2.189,0x46382f,M.MATTE)
 porchLight(door,l,-2.013,2.128)
 for(const x of [146.491,148.919,150.972]){
  lights(f.sub(x,2156.966,S),l,0,3.327,1.099,.735,2,2,oak)
  lights(f.sub(x,2157.084,S),l,0,1.657,1.073,1.271,2,2,oak)
 }
}
// Below the first whorl of the fitted tree the photograph shows a
// fork just above the wall, rising in two broad, curved limbs. The
// pointed ends of the old boughs stand below the rest of the crown.
function lowBoughs(f,l){
 const q=f.sub(158.133,2139.696)
 const R=rng(40437)
 const limbs=[
  [[0,1.767,0],[.088,2.173,-.732],[.246,2.507,-1.291],[.724,2.459,-2.169],[1.156,3.316,-3.086],[1.442,5.373,-3.523]],
  [[0,2.446,0],[-.133,2.938,.614],[-.327,3.276,1.109],[-.937,3.629,1.633],[-1.343,4.824,2.167],[-1.384,6.725,2.416]],
  [[0,2.662,0],[.354,3.144,.431],[.893,3.566,1.404],[1.484,3.719,2.176],[1.842,4.171,3.05],[2.472,5.673,3.437]],
  [[0,3.038,0],[.257,3.426,-.466],[.753,3.953,-.775],[1.289,4.124,-.796],[1.769,4.813,-1.181],[1.932,6.694,-1.859]],
  [[0,3.211,0],[-.727,3.863,-.564],[-1.483,4.137,-1.145],[-2.424,4.481,-1.597],[-2.713,5.118,-1.827],[-2.923,7.387,-2.141]]
 ]
 const wood=0x74442e
 for(const limb of limbs){
  for(let j=1;j<limb.length;j++){
   const r=.266-.038*j
   q.pipe(limb[j-1],limb[j],r+.04,wood,M.BARK,r,l===2?8:5,false)
   if(j<2||!l)continue
   const [x,y,z]=limb[j]
   q.ball(x,y,z,r+.012,wood,M.BARK,r+.017,r+.01,l===2?7:4)
   for(const t of both){
    const u=[x+t*R.b(.253,.776),y+R.b(.319,.917),z+R.b(-.514,.526)]
    const a=[u[0]+R.b(-.346,.39),u[1]+R.b(.373,1.448),u[2]+R.b(-.628,.621)]
    q.pipe([x,y,z],u,r*.392,wood,M.BARK,r*.316,4,false)
    q.pipe(u,a,r*.313,wood,M.BARK,.017,4,false)
    if(j===2)continue
    const n=l===2?11:5
    for(let k=0;k<n;k++){
     const t=k*2.4,b=R.b(.124,.709)
     const p=q.p(a[0]+cos(t)*b,a[1]+R.b(-.416,.425),a[2]+sin(t)*b)
     const c=tint(0x3a5737,R.b(.744,1.218))
     q.b.spray(p,t-.933,R.b(-1.442,1.253),1.249,.688,R.b(-.678,.541),c,M.PINE,
      [cos(t)*.642,.766,sin(t)*.642],.841,k%2)
    }
   }
  }
 }
}
function redwood(f,l){
 lowBoughs(f,l)
 oval(f,l)
 upper(f,l)
 gableX(f,l,{...cool,inset:.318,spring:2.479},137.053,2141.863,145.393,2148.709,2.866,3.852,137.378,145.111)
 gableZ(f,l,{...cool,spring:2.374},136.968,2139.829,143.666,2144.923,2.467,2.927,2140.083,null)
 chimney(f,l,139.639,2140.668,.702,.53,4.289,plaster,M.STUCCO,.119)
 f.box(141.284,3.009,2150.164,7.941,.137,4.582,0x928573,M.ROOF)
 const lean=f.sub(142.489,2157.379,S)
 shed(lean,l,cool,6.018,5.366,2.761,4.041)
 lean.box(0,3.403,-5.338,5.674,1.106,.145,plaster,M.STUCCO,15)
 for(const t of both){
  const side=lean.sub(t*2.753,0,t*E)
  side.b.tri(side.p(0,2.703,0),side.p(t*5.364,3.922,0),side.p(t*5.364,2.703,0),
   plaster,M.STUCCO,[-side.v,0,side.u])
 }
 const porch=f.sub(148.544,2144.87,N)
 shed(porch,l,cool,7.52,5.263,2.324,3.557)
 rolls(porch,l,cool,7.445,2.324,.253)
 const entryFace=porch.sub(0,-.549)
 entry(entryFace,l,.324,0x784332,oak,1.036,1.874,2)
 porchLight(entryFace,l,.887,1.919)
 for(const s of both)lights(entryFace,l,s*2.249,1.579,1.088,1.041,2,2,iron)
 shed(f.sub(157.002,2148.587,E),l,cool,5.822,5.542,2.349,3.923)
 rolls(f.sub(157.002,2148.587,E),l,cool,5.801,2.349,.272)
 for(const z of [2141.463,2145.585,2148.237,2151.141])lights(f.sub(137.378,z,W),l,0,1.554,1.337,1.036,2,2,oak)
 lights(f.sub(156.624,2148.531,E),l,0,1.638,1.746,.872,3,2,iron)
 courtyard(f.sub(156.474,2143.817,E),l)
 if(l)for(let j=0;j<36;j++){
  const z=2135.213+j*.218
  f.pipe([156.035,1.68,z],[156.533,1.68,z],.074,tint(cool.roof,.968+.045*(j%3)),M.TILE,.071,6,'end')
 }
 // Evergreen groundcover wrapping the curb side of the narrow trunk.
 for(const z of [2138.445,2139.144,2140.023,2140.676,2141.412,2142.211,
  2144.715,2145.124,2146.607,2147.424,2148.262,2148.763,2149.554,2150.562,2151.21]){
  const u=Math.sin(z*3.523)
  lily(f,l,164.34+.186*u,z,.496+.086*u,.491+.101*u,tint(0x566b2d,1+.137*u),u<-.75)
 }
}

const pad=Array.from({length:32},(_,j)=>j*pi/16)
const ovalRing=w=>pad.flatMap(a=>[134.409+cos(a)*(1.931+w),2145.184+sin(a)*(4.133+w)])
function oval(f,l){
 const rim=ovalRing(.249),water=ovalRing(0)
 f.b.poly([water],.154,0x4b9f98,M.MILLPOND)
 f.b.poly([rim,water],.212,0xd5c5aa,M.TRAVERTINE)
 for(let j=0;j<water.length;j+=2){
  const i=(j+2)%water.length
  for(const p of [rim,water])f.b.quad([p[j],.143,p[j+1]],[p[i],.143,p[i+1]],
   [p[i],.212,p[i+1]],[p[j],.212,p[j+1]],p===rim?0xb9a68c:0x4a756e,M.TILE)
 }
 if(l)for(const t of both)f.pipe([136.705,.144,2145.056+t*.288],[136.701,.663,2145.056+t*.288],.027,
  0xaaa89c,M.CHROME,.026,7,'end')
}
const car=parked([157.832,2154.732,N,8,0x323434,.146])
export const archedGate=property({
 id:47879,extent:[131.116,2137.464,162.229,2160.345],siding:cool,
 plan:[137.378,2140.083,137.378,2152.721,139.736,2152.721,139.736,2157.084,
  152.158,2157.084,152.158,2151.157,156.624,2151.157,156.624,2145.931,
  151.894,2145.931,151.894,2145.419,145.111,2145.419,145.111,2142.112,
  143.392,2142.112,143.392,2140.083],
 top:[2.734,3.091,2.837,2.761,2.799,2.652,2.451,2.711,2.62,2.404,2.793,2.824,2.738,2.468],
 grounds:[
  strip(131.113,2137.478,162.214,2160.342,loam,M.SOIL,.115),
  strip(131.747,2138.556,137.494,2154.534,0xb8a78d,M.TRAVERTINE,.145),
  strip(163.744,2135.267,164.971,2139.171,0xa1937c,M.PEBBLE,.125),
  strip(163.739,2143.087,164.964,2144.405,lane,M.STONE,.129),
  strip(143.197,2137.845,155.917,2145.371,grass,M.GRASS,.121),
  drive(false,152.078,2154.374,4.275,0xb6aa9d,M.AGGREGATE),
  strip(152.031,2151.125,155.344,2152.282,0xb7ac9d,M.AGGREGATE,.142),
  ribbon(1.431,[162.333,2143.684,159.195,2143.724,157.169,2143.817,155.69,2143.846,
   149.605,2143.761,148.882,2144.013,148.586,2144.351,148.539,2145.417],lane,M.STONE,.149),
  ...stoop(148.544,2145.419,N,1.476,.479,.324,1.429,.265,lane,M.STONE,.149)
 ],
 fences:[
  [131.154,2137.565,156.296,2137.565,1.608,'cedar',0x815c40],
  [131.134,2137.475,131.134,2160.299,1.576,'cedar',0x8c623e],
  [156.296,2135.072,156.296,2142.061,1.451,M.STUCCO,plaster,.241],
  [156.347,2142.032,156.347,2145.869,1.286,M.STUCCO,0x9c826a,.039],
  [156.56,2145.565,156.56,2145.996,1.558,M.STUCCO,plaster,.221],
  [155.941,2151.17,155.941,2152.287,1.578,'cedar',0x6c4c3a],
  [152.109,2157.319,152.118,2160.138,1.723,'cedar',0x654534]
 ],
 beds:[
  ...row(157.098,2141.632,161.238,2141.973,5,.591,.669,0x526831),
  ...row(157.049,2137.855,160.022,2137.923,5,.744,.612,0x445734),
  ...row(157.285,2138.118,157.165,2141.764,4,.563,.413,0x6f772c),
  ...row(157.539,2145.219,157.575,2151.303,7,1.242,1.418,0x58632f),
  ...row(158.419,2151.296,161.431,2151.488,4,.716,.687,0x825037),
  [158.285,2148.127,1.646,2.848,0x385128],[159.946,2150.747,.911,.757,0x91813b],
  [156.857,2141.788,.652,.578],[156.929,2139.172,.723,.751,0x496029],
  ...row(161.269,2144.638,161.669,2150.337,8,.63,.539,jade),
  ...row(161.254,2137.908,161.209,2142.144,6,.634,.468,0x394d2e),
  ...row(152.68,2158.078,159.998,2158.184,6,1.466,1.944,0x476126),
  ...row(144.456,2138.584,149.883,2138.544,6,.878,1.046),
  ...row(131.692,2140.766,131.633,2156.041,8,.791,1.136,leaf),
  ...row(148.592,2158.112,141.163,2158.627,5,.87,.918),
  [160.174,2144.976,.911,.368],[156.885,2151.073,.943,.867,0x97683c],
  [157.452,2151.912,.586,.487,0xa1804c],[159.689,2159.171,1.361,2.317]
 ],
 extra:car.extra,
 barriers(g){g.poly(ovalRing(0));car.barriers(g)},
 build:redwood
})

const grey={color:0xe0d7c6,roof:0x795f4d,trim:0x694d3e,finish:M.TILE}

// The corner garage is set back behind an open concrete court. A cloth
// cover drapes over a car in the western bay. The hem falls under the
// bumper and pulls up over the tyres, with folds at the corners.
function cover(q,l){
 const frames=[
  [-2.286,.622,.957,.221],[-2.231,.807,1.039,.227],[-2.088,.884,1.082,.266],
  [-1.732,.923,1.133,.241],[-1.402,.941,1.193,.215],[-1.201,.946,1.309,.223],
  [-.731,.966,1.536,.254],[-.467,.979,1.614,.211],[-.147,.981,1.652,.217],
  [.493,.978,1.671,.248],[.831,.994,1.606,.26],[1.136,.951,1.448,.235],
  [1.504,.933,1.204,.189],[1.979,.909,1.081,.209],[2.208,.849,1.046,.229],
  [2.307,.796,.973,.217],[2.349,.642,.91,.244]
 ]
 const n=frames.length
 const strips=frames.map(([z,w,rise,base],j)=>{
  // A low roof under the cloth, with a little slack where the two
  // overhangs draw in towards the elastic at the bottom of the cover.
  const h=rise-(rise-.978)*.207
  const high=Math.min(h-.084,.776+.288*(h-.776))
  base+=.061+.036*cos(z*1.73)
  const p=[[-1,base],[-1.036,base+.078],[-1.008,.673],[-.957,high],
   [-.803,h-.097],[-.682,h-.025],[-.361,h-.007],[0,h],
   [.353,h-.011],[.716,h-.019],[.802,h-.087],[.958,high],
   [1.012,.665],[1.052,base+.057],[1.007,base-.003]]
  if(j===n-1)for(const [i,x]of [-1.038,-1.022,-1.009,-.932,-.846,-.639,-.322,0,.32,.637,.852,.93,1.007,1.022,1.038].entries())p[i][0]=x
  return p.map(([x,y],i)=>q.p(x*w,y+.012*sin(i*1.752+j*2.781),z+.017*cos(j+i)))
 })
 const a=strips[0],d=a.length,c=0xc5c5bf
 for(let j=0;j<n;j++){
  const u=strips[j]
  for(let i=0;i+1<d;i++){
   if(j+1<n){
    const v=strips[j+1]
    q.b.quad(u[i],v[i],v[i+1],u[i+1],tint(c,1+.04*sin(i*4.237+j*.913)),M.FABRIC)
    if(l===2&&(i===5||i===9))q.b.tube(u[i],v[i],.009,.009,0xaaa89f,M.FABRIC,4,false)
   }
   if(j===0)q.b.tri(q.p(0,.571,-2.336),u[i],u[i+1],c,M.FABRIC)
  }
 }
 q.b.tri(q.p(0,.571,-2.336),a[d-1],a[0],c,M.FABRIC)
 // Stretch the cloth across the back with narrow pleats. It falls
 // vertically from each seam above and draws under the bumper.
 const border=strips.at(-1),mesh=[]
 const lerp=(u,v,t)=>u.map((a,i)=>a+(v[i]-a)*t)
 for(let i=0;i<d-1;i++){
  const cuts=Math.abs(border[i+1][0]-border[i][0])+Math.abs(border[i+1][2]-border[i][2])
  const count=Math.max(1,Math.ceil(cuts/(l===2?.038:l?.068:.19)))
  for(let j=0;j<count;j++)mesh.push(lerp(border[i],border[i+1],j/count))
 }
 mesh.push(border[d-1])
 const cols=mesh.length-1,rows=l===2?5:3
 let last
 for(let j=0;j<=cols;j++){
  const u=j/cols,t=sin(pi*u),top=mesh[j],w=cos(j*1.813)
  const bottom=lerp(border[0],border[d-1],u)
  bottom[1]+=t*(.066+.017*w+.023*sin(u*22))
  const points=[]
  for(let k=0;k<=rows;k++){
   const a=k/rows,F=lerp(top,bottom,a)
   const wave=t*(sin(a*pi)*.065+.026*w*Math.pow(a,.82)-.02*a)
   F[0]-=q.v*wave;F[2]+=q.u*wave
   points.push(F)
   if(j&&k){
    const color=tint(c,1+.026*cos(j*1.971)+.047*(1-a)-.033*a)
    if(j>1)q.b.tri(last[k-1],last[k],points[k],color,M.FABRIC)
    if(j<cols)q.b.tri(last[k-1],points[k],points[k-1],color,M.FABRIC)
   }
  }
  last=points
 }
 q.box(0,.464,0,1.716,.238,4.208,0x282525,M.MATTE)
 for(const s of both)for(const t of both){
  q.pipe([s*.68,.442,t*1.391],[s*.903,.442,t*1.391],.298,0x2c2c29,M.MATTE,.298,l?14:7)
  if(!l)continue
  for(let j=0;j<3;j++)q.pipe([s*(.864+j*.016),.872,t*1.386],
   [s*(.917+j*.022),.286+j*.015,t*(1.412+j*.168)],.013,0xcacabf,M.FABRIC,.015,4,false)
 }
}

function skylight(q,l,w,d,slope,base){
 const t=w/2,p=q.p.bind(q)
 q.b.quad(p(-t,base,0),p(t,base,0),p(t,base+slope*d,-d),p(-t,base+slope*d,-d),
  0x718e91,M.GLASS)
 q.front(0,base-.087,0,w,.165,0x534e46,M.METAL)
 for(const side of both)q.beam([side*t,base-.062,0],[side*t,base-.062+slope*d,-d],.17,.086,0x807769,M.METAL)
 q.box(0,base-.009,0,w+.06,.048,.049,0xa5937e,M.METAL)
 q.box(0,base+slope*d-.068,-d,w+.06,.158,.062,0xa5937e,M.METAL)
 if(l)q.beam([0,base,0],[0,base+slope*d,-d],.027,.032,0x9e9282,M.METAL)
}

export const rinconadaGarage=property({
 id:47860,extent:[131.036,2114.042,138.78,2131.34],siding:grey,
 plan:rect(132.249,2123.141,138.152,2130.101),top:2.689,
 access:[[135.354,2111.419,N,5.324]],
 grounds:[
  strip(132.554,2114.085,138.156,2123.184,0xc9bba6,M.AGGREGATE),
  strip(138.151,2121.959,140.437,2123.593,0xb1a087,M.STONE,.147)
 ],
 barriers(g){
  g.poly(rect(132.803,2117.146,134.802,2121.784))
 },
 build(f,l){
  gableX(f,l,grey,131.914,2122.683,138.57,2130.582,2.628,3.663,132.249,138.152)
  const q=f.sub(135.243,2123.141,N)
  garage(q,l,4.866,2.184,0x53382f,0x654a3a,0,true)
  for(const t of both){
   porchLight(q,l,t*2.733,1.965)
   skylight(q.sub(1.146*t,-1.107),l,1.351,1.621,.263,3.162)
  }
  rolls(q.sub(0,.458),l,grey,6.584,2.628,.268)
  if(l){
   for(const z of [2116.173,2118.256,2120.981])f.flat(135.355,.148,z,5.591,.015,0x8d7762,M.CONCRETE)
   f.flat(135.382,.149,2118.57,.017,8.949,0x9a8873,M.CONCRETE)
   for(let j=0;j<22;j++)q.front(.218*(j-10.5),1.215,.089,.013,2.069,0x402d27,M.MATTE)
  }
  cover(f.sub(133.794,2119.443,N),l)
  lights(f.sub(135.222,2130.101,S),l,0,1.939,1.573,.692,2,2,oak)
  entry(f.sub(138.152,2127.857,E),l,.228,oak,cream,.898,2.001)
 }
})

function steppedRoof(f,l){
 // The back of the upper gable terminates high above two separate
 // flat roofs. The narrow east-side shed ties the two levels together.
 profileX(f,l,grey,145.331,153.175,145.698,152.814,2123.978,2130.472,4.449,
  [[2123.587,4.369],[2127.883,5.831],[2130.835,4.889]])
 walls(f,rect(145.698,2123.978,152.814,2130.472),[4.451,4.851,4.451,4.429],grey,2.728)
 f.box(151.779,4.119,2131.383,2.123,1.714,2.369,grey.color,M.STUCCO,15)
 shed(f.sub(151.809,2132.707,S),l,grey,2.356,2.818,5.019,5.176)
 f.box(147.439,2.913,2132.082,11.255,.196,3.912,0xb0a693,M.ROOF)
 f.box(143.859,3.224,2127.768,4.63,.209,5.765,0xb0a693,M.ROOF)
 shed(f.sub(143.772,2123.542,N),l,grey,4.814,1.747,2.762,3.455)
 for(const z of [2126.807,2128.922])skylight(f.sub(143.759,z,S),l,1.267,1.532,.013,3.479)
 gableZ(f,l,{...grey,inset:.364,spring:2.725},152.021,2122.253,158.902,2130.526,2.783,3.761,2122.716,null)
 const wall=f.sub(158.902,2126.389,E)
 rolls(wall,l,grey,8.27,2.783,.284)
 shed(f.sub(157.336,2132.237,E),l,grey,4.243,4.683,2.752,4.27)
 rolls(f.sub(157.336,2132.237,E),l,grey,4.214,2.752,.311)
 chimney(f,l,157.91,2122.748,.962,.739,4.616,0x995b46,M.BRICK,.165)
 const cap=f.sub(152.816,2129.421,E)
 cap.box(0,4.412,.079,.311,.592,.162,0xccaf88,M.STUCCO)
 cap.box(0,4.798,.146,.472,.167,.413,0x634733,M.PLANK)
 cap.pipe([0,4.751,.126],[0,4.342,.532],.137,0x4b4336,M.METAL,.184,8)
 if(l)cap.box(0,4.361,.543,.087,.229,.073,0xd8b877,M.METAL)
}
function returningWing(f,l){
 steppedRoof(f,l)
 const east=f.sub(158.458,2126.233,E)
 for(const z of [2126.324,2129.078])lights(east,l,2126.233-z,1.837,1.368,1.028,3,2,iron,0xd1c7ae)
 lights(f.sub(156.828,2132.33,E),l,0,1.761,1.379,.981,3,2,iron,0xc8b799)
 const bay=f.sub(155.37,2122.716,N)
 lights(bay,l,0,1.686,1.963,1.627,3,2,0x4a352e,0xcfc6ad)
 lights(f.sub(143.712,2123.884,N),l,0,1.58,1.681,1.341,3,2,oak)
 const entryFace=f.sub(151.454,2123.978,N)
 entry(entryFace,l,.331,0x624230,0x644941,1.088,1.978,0)
 porchLight(entryFace,l,.841,1.996)
 lights(entryFace,l,.129,3.594,1.165,.879,2,2,iron)
 lights(entryFace,l,2.416,3.637,.319,1.082,1,1,iron)
 lights(entryFace,l,2.084,1.989,.516,.641,1,2,oak)
 number(entryFace,l,.923,1.532,2000)
 shed(entryFace.sub(0,1.177),l,grey,2.258,1.269,2.496,2.749)
 rolls(entryFace.sub(0,1.177),l,grey,2.211,2.496,.201)
 for(const z of [2125.126,2127.85,2131.268])lights(f.sub(141.856,z,W),l,0,1.629,1.504,1.315,2,2,oak)
 for(const x of [143.888,147.137,150.322,154.505])lights(f.sub(x,2133.857,S),l,0,1.727,1.378,1.032,2,2,oak)
 if(l){
  for(const z of [2125.364,2127.756,2130.231]){
   const q=f.sub(159.13,z,E)
   for(let j=0;j<5;j++){
    const u=(j-2)*.409,d=.346*sin(j+z)
    q.pipe([0,.063,0],[u*.528,1.062,d],.033,0x72523b,M.BARK,.026,5,false)
    q.pipe([u*.528,1.062,d],[u,2.335+.215*d,d+.153],.028,0x786451,M.BARK,.012,5,false)
   }
  }
  for(let j=0;j<16;j++){
   const a=sin(1.935*j),d=cos(2.271*j)
   lily(f,l,164.32+.209*a,2121.789+j*.529+.126*d,.421+.104*d,.478+.118*a,tint(0x5b7732,1+.171*d),d>.761)
  }
 }
}

export const cornerTile=property({
 id:47876,extent:[131.034,2114.045,162.286,2137.465],siding:grey,
 plan:[141.856,2123.884,141.856,2133.857,156.828,2133.857,156.828,2130.116,
  158.458,2130.116,158.458,2122.716,152.461,2122.716,152.461,2123.978,145.721,2123.978,145.721,2123.884],
 top:[[2.779,2.984],2.985,2.851,2.703,2.824,2.731,2.891,2.728,2.726,2.765],
 grounds:[
  strip(131.013,2114.119,162.192,2137.467,loam,M.SOIL,.113),
  strip(131.265,2130.326,141.856,2137.108,grass,M.GRASS,.121),
  strip(144.906,2114.124,162.195,2121.832,0x769744,M.GRASS,.123),
  strip(138.135,2123.138,141.873,2129.805,0xbca787,M.STONE,.144),
  strip(140.847,2129.702,141.886,2134.879,0xc3af95,M.AGGREGATE,.142),
  strip(144.112,2134.041,151.772,2135.704,0xcbb8ae,M.AGGREGATE,.143),
  ribbon(1.286,[150.413,2114.054,150.346,2118.674,150.633,2119.569,151.472,2121.296,151.454,2122.976],
   0xb6a184,M.AGGREGATE,.149),
  ...stoop(151.454,2123.978,N,1.925,1.236,.331,1.879,.291,0xb7a184,M.STONE,.149)
 ],
 fences:[
  [131.123,2114.571,131.123,2137.407,1.628,'cedar',0x8e7055],
  [138.192,2123.24,141.876,2123.24,1.623,M.STUCCO,0xc8b995,.182],
  [157.236,2134.351,157.236,2135.05,1.589,'cedar',0x7a6249],
  [156.249,2135.052,157.236,2135.052,1.594,'cedar',0x7a6249]
 ],
 beds:[
  ...row(141.422,2112.172,158.821,2112.172,21,.832,.618,0x435928),
  [160.727,2112.174,.734,.586,0x495f37],
  ...row(164.363,2117.438,164.363,2120.766,5,.743,.64,0x465d23),
  ...row(132.119,2131.856,132.758,2137.002,5,.896,1.472,0x5e7032),
  ...row(131.815,2114.866,131.844,2121.929,6,.798,1.293,0x687736),
  ...row(138.776,2114.855,139.653,2119.221,5,.845,.589,0x425b29),
  ...row(142.032,2116.841,145.718,2116.823,5,.853,.584,0x566a31),
  ...row(141.959,2123.153,145.938,2123.216,4,.899,.882,0x495e28),
  ...row(146.51,2115.277,146.607,2119.587,6,.551,.481,0x647333),
  ...row(149.039,2115.237,149.253,2119.346,5,.564,.535,0x617137),
  ...row(154.754,2122.158,158.174,2122.012,4,.641,.772,0x364e26),
  ...row(159.211,2123.458,159.327,2136.831,11,1.561,.941,0x40592f),
  ...row(161.422,2125.136,161.549,2134.411,9,.626,.472,0x5d7329),
  ...row(143.707,2135.759,141.263,2135.597,4,.831,1.713),
  ...row(148.594,2136.685,155.587,2136.48,7,.881,1.523),
  [141.642,2119.347,1.132,1.137,0x6e8435],[145.36,2120.994,.772,1.115],
  [145.617,2121.797,.919,1.643],[149.275,2121.551,1.193,1.144,0x58642a],
  [158.015,2121.774,1.63,1.147,0x395c2e],[157.942,2135.586,1.247,2.126]
 ],
 build:returningWing
})
