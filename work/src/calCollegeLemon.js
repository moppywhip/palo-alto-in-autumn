// @ts-check
// 221 College. A long east-west ridge with two smaller gables on
// opposite sides and an asymmetric landing above the dry front lawn.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {ash,site,apron,solids,wall} from './calAshPlan.js'
import {cover,infill,window,vent,spout,number} from './calCollegeTimber.js'
import {bush,tuft,pots} from './garden.js'
import {square} from './willowApproachCraft.js'

const cream=0xe7d9af,trim=0x858889,sky=0x637780,white=0xeee9d9,grey=0xa19b8a,iron=0x3e3934
const blue=0x597079,roof=0x897867
const span={x:-4.269,y:4.836,pitch:.411,left:-8.812,right:.297,front:5.383,rear:-5.453}
const porch={x:-1.094,y:3.763,pitch:.392,left:-3.324,right:1.162,front:2.137,rear:-2.126}
const rear={x:-1.341,y:3.861,pitch:.412,left:-3.637,right:.946,front:1.764,rear:-2.167}
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(298.116,-173.383,pi+.003)
const path=apron(),q=frame(ash(null)),walk=.167,base=.609
const apronX=-1.224,step=1.726
path.put(q,[-5.271,-.142,-5.376,4.263,-4.808,6.479,-4.368,8.593,4.828,8.564,
 4.851,1.413,4.753,-.237],.125,0xb49e59,M.GRASS)
path.put(q,[-1.881,.252,-.433,.213,-.441,5.258,-.721,6.988,-.808,8.788,-2.184,8.783,
 -2.162,6.814,-1.91,5.332],walk,grey,M.AGGREGATE)
path.put(q,square(-1.147,.849,3.491,1.754),base,blue,M.CONCRETE)
for(let j=0;j<2;j++)
 path.put(q,square(apronX,step+.169+j*.338,2.049,.338),base-(j+1)*(base-walk)/3,sky,M.CONCRETE,.134,2)
path.put(q,[.074,1.775,2.545,1.854,3.286,1.255,4.392,1.25,4.742,.665,4.593,-.107,.111,-.079],
 .144,0x806044,M.SOIL)
path.put(q,[-2.59,1.555,-2.824,-.114,-5.578,-.123,-5.132,1.132,-3.894,1.37,-3.01,2.243],.151,0x76563d,M.SOIL)

/** @param {Frame} f @param {Detail} l */
function gridded(f,l){
 const p=f.sub(-1.164,0)
 p.box(0,1.676,.034,1.083,2.227,.139,trim,M.PLANK,29)
 p.box(0,1.651,.117,.92,2.087,.051,white,M.PLANK,29)
 p.front(0,1.746,.152,.808,1.727,0x4f443b,M.WINDOW,[0,0,1,1])
 for(const x of [-.136,.136])p.box(x,1.746,.164,.029,1.712,.028,white,M.PLANK,29)
 for(const y of [1.225,1.57,1.916,2.261])p.box(0,y,.171,.806,.031,.031,white,M.PLANK,29)
 p.box(0,.622,.154,.976,.034,.238,0x998970,M.METAL,31)
 p.box(.933,1.526,.071,.449,.302,.127,0x364444,M.IRON)
 p.box(.933,1.666,.098,.508,.057,.183,iron,M.IRON)
 if(!l)return
 p.front(.935,1.548,.137,.164,.053,0xb99b5d,M.METAL)
 p.box(-.424,1.529,.153,.071,.144,.047,iron,M.IRON)
 p.disk(-.422,1.531,.225,.044,.082,0xc19d69,M.METAL,9)
 for(let s of [-1,1])p.box(.933+s*.148,1.336,.116,.026,.126,.074,iron,M.IRON)
}
/** @param {Frame} f @param {Detail} l */
function portico(f,l){
 cover(f,l,porch,roof,trim)
 const x=porch.x
 infill(f,porch,-3.081,.896,2.876,1.827,cream,M.CLAP)
 f.box(x,2.871,1.747,4.079,.151,.19,trim,M.PLANK)
 f.box(x,2.891,.913,3.975,.081,1.816,0xc1b594,M.PLANK,32)
 number(f,l,x,3.155,1.827,'221',0x655a48)
 gridded(f,l)
 for(const s of [-1,1]){
  const p=f.sub(x+s*1.691,1.589)
  // The uprights are paired and join a curved diagonal brace.
  for(const d of [-1,1])p.box(d*.071,1.709,0,.047,2.236,.064,trim,M.METAL)
  p.box(0,.658,0,.214,.104,.182,0x555958,M.IRON)
  p.box(0,2.737,.014,.232,.171,.172,trim,M.PLANK)
  p.beam([s*.048,2.278,.023],[-s*.391,2.805,.023],.054,.055,trim,M.METAL)
  if(!l)continue
  for(let j=0;j<8;j++){
   const v=.659+j*.251
   p.beam([-.068,v,.007],[.068,v+.122,.007],.018,.022,trim,M.METAL)
   p.beam([.068,v+.13,.007],[-.068,v+.243,.007],.018,.022,trim,M.METAL)
  }
 }
 const r=rng(52103)
 pots(f,-2.286,.879,r,l,.746,0xf5c271,base+.002)
 pots(f,.151,1.015,r,l,.572,0xd37654,base+.002)
 f.box(x,2.799,.807,.247,.084,.284,0x7e735c,M.METAL)
 f.pole(x,.806,2.664,.112,.102,0xf9e2ac,M.GLOW,.119,9)
 if(l)for(let j=0;j<3;j++){
  const y=base-(base-walk)/3*j
  f.box(apronX,y-.011,step+.338*j,2.068,.029,.064,0x849193,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
function shell(f,l){
 const end=f.sub(0,0,pi/2),west=f.sub(5.037,0,-pi/2),rearWall=f.sub(0,-8.39,pi)
 f.box(-.029,1.511,-4.195,10.132,3.005,8.39,cream,M.STUCCO,15)
 f.box(-.028,.297,-4.192,10.176,.378,8.437,0xab9c80,M.CONCRETE,15)
 cover(end,l,span,roof,trim)
 infill(end,span,-8.39,0,3.0135,5.095,cream)
 infill(west,{...span,x:-span.x},0,8.39,3.0135,0,cream)
 for(const [x,n,w]of [[-4.059,1,1.21],[2.501,2,2.299]])window(f,l,x,2.072,w,1.271,n,trim)
 for(const x of [-4.115,1.36,4.067])vent(f.sub(0,.0235),l,x,.302)
 const east=f.sub(-5.095,0,pi/2)
 for(const x of [-1.876,-5.571,-7.125])window(east,l,x,1.874,1.123,1.244,1,trim)
 for(const x of [2.214,4.489,6.79])window(west,l,x,1.938,1.146,1.193,1,trim)
 // The front gutter stops short of the little gable on both sides.
 for(const [a,b] of [[-5.413,-3.32],[1.157,5.467]])if(l){
  f.box((a+b)/2,2.891,.375,b-a,.099,.103,white,M.METAL)
  f.box((a+b)/2,2.935,.42,b-a+.017,.031,.048,white,M.METAL)
 }
 for(const x of [-4.941,4.937])spout(f,l,x,0,2.984,white,.371)
 window(rearWall,l,2.525,1.851,1.401,1.211,2,trim)
 rearWall.box(-1.348,1.481,.754,4.111,2.938,1.509,cream,M.STUCCO,13)
 infill(rearWall,rear,-3.404,.708,2.95,1.5085,cream,M.CLAP)
 cover(rearWall,l,rear,roof,trim)
 window(rearWall.sub(0,1.5085),l,-1.463,1.709,1.878,1.079,2,trim)
 for(const [u,v,h] of [[.564,-2.217,4.388],[3.417,-5.851,4.678],[-2.516,-6.592,4.394]]){
  f.pole(u,v,h-.784,.771,.078,metal,M.METAL,.069,7)
  f.pole(u,v,h-.041,.063,.128,iron,M.METAL,.14,7)
 }
}
const metal=0x7d786e
/** @param {Frame} f @param {Detail} l */
function plant(f,l){
 const r=rng(32913)
 for(const u of [.451,1.4,3.806,-3.417,-4.128,-5.101]){
  bush(f,u,.154,.963,r.b(.546,.749),r.b(.813,1.426),r.pick([0x506235,0x4b562e,0x566839]),r,l,u===1.4?0xe7a653:0)
 }
 for(const x of [.781,3.794,-3.59,-3.018])bush(f,x,.124,1.628,.404,.562,0x6b773e,r,l,0xd49065)
 for(const u of [-1.438,1.522])f.box(2.602+u,.909,.711,.067,1.558,.071,0x737268,M.IRON)
 f.box(2.602,1.66,.711,3.101,.062,.081,0x7e7b72,M.IRON)
 if(!l)return
 for(let j=0;j<24;j++){
  const u=r.b(-4.065,4.248)
  if(u> -2.321&&u<-.347)continue
  tuft(f,u,.108,r.b(2.683,8.06),r.b(.173,.269),r.b(.066,.17),r.pick([0x9b903d,0xc29d51]),r)
 }
 for(let i=0;i<5;i++)f.flat(-1.278-i*.077,.171,2.907+i*1.318,1.319,.016,0x746851,M.MATTE)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const p=frame(f)
 shell(p,l)
 portico(p,l)
 plant(p,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const p=frame(f)
 solids(g,p,[[-5.095,5.037,0,-8.39],[-.705,3.405,-8.383,-9.899]])
 for(let x of [-2.785,.597])g.post(p,x,1.589,.113)
 wall(g,p,.37,.917,4.078,.931,.487)
 wall(g,p,-3.017,1.098,-4.98,.811,.409)
 g.post(p,-2.286,.879,.223)
 g.post(p,.151,1.015,.168)
}
export const lemonHouse=site(44770,draw,walls,path)
