// 310 Tennyson, north edge. There are ground returns under the trees
// in the little 50377 outline, but no corresponding roof. A clipped
// green wall continues from the Bryant corner to the stone gateposts.
import {M} from './palette.js'
import {S,N,W,both,rect,hipZ,shed} from './bryantNeighborsRoof.js'
import {lights,entry,number,drain} from './bryantNeighborsTrim.js'
import {strip,stoop,loam,row} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {finish,trim,pale,border,standards} from './bryantRinconadaSealeTriple.js'

const ashlar=0xd4c7ad,cap=0xe5d7bc,iron=0x343533
const center=202.273,gate=1834.938
const runs=[[180.223,194.993],[196.846,201.379],[203.264,213.822],[215.549,221.925]]
const grounds=[
 strip(179.674,1833.424,221.993,1835.553,loam,M.SOIL,.118),
 strip(180.139,1830.822,222.126,1831.821,0x66432b,M.SOIL,.119),
 strip(201.428,1830.813,203.184,1831.962,0xb8aa98,M.AGGREGATE,.14),
 strip(201.362,1833.364,203.164,1835.924,ashlar,M.TRAVERTINE,.151),
 ...stoop(center,gate,N,2.189,.391,.475,1.916,.339,ashlar,M.TRAVERTINE,.146),
 ...stoop(center,gate,S,2.178,.439,.475,1.927,.337,ashlar,M.TRAVERTINE,.15)
]
const walks=[195.91,214.671]
for(const x of walks)grounds.push(strip(x-.789,1830.786,x+.79,1831.971,0x726954,M.STONE,.137))
const roses=[181.478,183.202,184.937,186.659,188.428,190.125,191.873,193.764,
 197.259,199.167,200.847,205.593,207.242,208.989,210.726,212.541,216.454,218.199,219.957,221.704]
 .map(x=>[x,1831.356])

function urn(q,l,u){
 const p=q.sub(u,.767)
 p.box(0,.229,0,.343,.271,.358,0x9f957e,M.STONE)
 p.pole(0,0,.355,.175,.205,ashlar,M.STONE,.098,10,false)
 p.pole(0,0,.519,.191,.109,ashlar,M.STONE,.296,10,false)
 p.pole(0,0,.709,.242,.296,ashlar,M.STONE,.331,10,false)
 p.pole(0,0,.951,.077,.358,cap,M.STONE,.348,10,true)
 p.ball(0,1.084,0,.293,0x455e30,M.MOSS,.268,.293,l===2?8:6)
 if(!l)return
 for(let j=0;j<21;j++){
  const x=.25*Math.cos(j*2.4),z=.25*Math.sin(j*2.4)
  const y=1.087+.148*Math.sin(j*1.428)
  p.b.spray(p.p(x,y,z),p.a+j*2.4,-.461,.342,.315,-.263*j,0x536132,M.SHRUB,[2*x,.866,2*z],1,j%2)
  if(l===2&&j%3===0)p.b.spray(p.p(x,y+.129,z),p.a+j*2.4,.034,.126,.087,.16*j,
   0xd5bc9a,M.FLOWER,[0,1,0])
 }
}

function gates(f,l){
 const q=f.sub(center,gate,N)
 for(const s of both){
  const p=q.sub(s*1.258,0)
  p.box(0,1.136,0,.598,2.047,.614,pale,M.STUCCO,15)
  p.box(0,.394,.015,.679,.514,.664,ashlar,M.STONE,31)
  for(const [y,h,w]of [[.682,.104,.737],[2.043,.083,.692],[2.122,.097,.773],[2.199,.065,.684],[2.274,.112,.439]])
   p.box(0,y,0,w,h,w,cap,M.STONE,31)
  p.pole(0,0,2.328,.089,.165,ashlar,M.STONE,.121,10,true)
  p.ball(0,2.548,0,.17,pale,M.STONE,.181,.17,l===2?12:7)
  for(const x of both)p.box(x*.222,1.386,.309,.056,1.185,.046,0xe1d5be,M.STUCCO,29)
  if(s<0)number(p.sub(0,.189),l,0,1.754,'310',iron)
  urn(q,l,s*1.308)
  for(const x of [.031,.917])q.box(s*x,1.38,0,.037,1.787,.053,iron,M.IRON)
  const height=x=>2.296-.211*x*x
  for(let i=0;i<8;i++){
   const x=.085+i*.111,y=height(x)
   q.pole(s*x,0,.562,y-.507,.012,iron,M.IRON,.012,5,false)
   if(l){
    q.ball(s*x,y+.056,0,.029,iron,M.IRON,.058,.03,5)
    q.pipe([s*x,y+.101,0],[s*x,y+.192,0],.029,iron,M.IRON,.004,5,false)
    q.beam([s*i*.119,height(i*.119),0],[s*(i+1)*.119,height((i+1)*.119),0],.039,.048,iron,M.IRON)
   }
  }
  for(const y of [.599,.826,2.042])q.box(.478*s,y,0,.927,.034,.032,iron,M.IRON)
  if(l)q.box(.085*s,1.417,.027,.115,.26,.033,iron,M.IRON)
 }
}
function pavers(f,x){
 const polys=[
  [[0,0],[.35,0],[.28,.36],[0,.44]],[[.35,0],[.82,0],[.73,.32],[.38,.41],[.28,.36]],
  [[.82,0],[1.23,0],[1.34,.394],[1.037,.553],[.73,.32]],[[1.23,0],[1.548,0],[1.548,.49],[1.34,.394]],
  [[0,.44],[.28,.36],[.38,.41],[.44,.759],[0,.87]],[[.38,.41],[.73,.32],[1.037,.553],[.789,.952],[.44,.759]],
  [[1.037,.553],[1.34,.394],[1.548,.49],[1.548,.826],[1.153,.856]],
  [[0,.87],[.44,.759],[.789,.952],[.68,1.119],[0,1.119]],[[.789,.952],[1.037,.553],[1.153,.856],[1.548,.826],[1.548,1.119],[.68,1.119]]]
 for(const [i,p]of polys.entries()){
  const a=p.reduce((n,[u])=>n+u/p.length,0),b=p.reduce((n,[,v])=>n+v/p.length,0)
  const points=p.flatMap(([u,v])=>[x-.774+u*.931+a*.069,1830.827+v*.936+b*.064])
  f.b.poly([points],.1397,[0xb6aa90,0xc5b593,0xa19278][i%3],M.STONE)
 }
}
export const formalGate=property({
 id:50377,plan:rect(191.143,1834.147,200.519,1834.245),top:1.365,
 siding:{color:0x405322,material:M.MOSS},extent:[179.524,1830.781,222.362,1837.514],
 grounds,
 fences:[
  [179.302,1834.101,200.726,1834.101,1.437,'clipped',0x485d2a,1.195],
  [203.803,1834.114,221.87,1834.114,1.521,'clipped',0x475629,1.197],
  [200.357,1834.24,201.029,1834.811,1.42,'clipped',0x425932,.892],
  [203.51,1834.814,204.204,1834.271,1.52,'clipped',0x455e2f,.816]
 ],
 beds:[
  ...row(181.862,1835.548,198.768,1835.558,12,.864,2.059,0x425c2f),
  ...row(206.218,1835.676,220.893,1835.762,10,.788,2.188,0x436036)
 ],
 posts:[[201.021,gate,.303],[203.536,gate,.303],[200.981,1834.16,.273],[203.593,1834.16,.273]],
 barriers(g){
  g.wall(201.023,gate,203.521,gate,.052)
  for(const [x,X]of runs)g.wall(x,1831.353,X,1831.353,.426)
 },
 build(f,l){
  gates(f,l)
  if(l)for(const x of walks)pavers(f,x)
  for(const [x,X]of runs){
   for(const z of [1831.017,1831.716])border(f.sub((x+X)*.5,z),l,X-x,0x576128)
   for(const u of [x,X])border(f.sub(u,1831.364,W),l,.484,0x65682f)
  }
  standards(f,l,roses)
 }
})

// There is no public opening opposite this second hip. A hedge runs
// along Tennyson past the end of the building to the next parcel.
export const eastHip=property({
 id:50394,plan:rect(214.213,1848.233,220.095,1856.284),top:3.137,siding:finish,
 extent:[212.162,1846.976,221.038,1860.489],
 grounds:[strip(212.124,1847.947,214.23,1858.422,ashlar,M.TRAVERTINE,.144),
  strip(214.23,1856.284,219.891,1858.405,ashlar,M.TRAVERTINE,.144)],
 build(f,l){
  hipZ(f,l,finish,213.701,1847.807,220.626,1856.582,3.087,4.532,3.79,3.731)
  shed(f.sub(217.126,1857.564,S),l,finish,4.942,1.812,2.375,2.756)
  const w=f.sub(214.208,1852.285,W)
  for(const u of both)lights(w,l,u*2.529,1.747,1.403,1.463,2,2,trim)
  entry(w,l,.144,0x73604a,trim,.95,2.172,3)
  for(const s of both)drain(w,l,s*3.789,3.027,0x7d6d57)
  const n=f.sub(217.153,1848.228,N)
  for(const s of both)lights(n,l,s*1.337,1.851,1.397,1.073,2,2,trim)
  for(const s of both)f.box(217.128+2.222*s,1.206,1857.399,.114,2.244,.133,pale,M.PLANK)
 }
})
