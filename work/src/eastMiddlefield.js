// The final three office frontages at the residential transition.
// 489–499 Middlefield uses the twin street gables around a covered walk.
// 720 faces University across a lawn. 725 retains its high clerestory.
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,ceil,round,abs,rng,tint} from './palette.js'
import {pane,iron,door,paper} from './millwork.js'
import {sign} from './atlas.js'
import {gardenTree,greens,tuft,pots} from './garden.js'
import {side,sides} from './eastMasonry.js'
import {paving,clipped,hipped} from './eastHeritage.js'

const cream=0xe1d6bd,brick=0xc18466,brown=0x5a422f,beam=0x684631
const slate=0x64594f,warm=0xbca985,pearl=0xf1e9d8
const twin=b=>new Frame(b,870.223,-28.614,pi/2+.001)
const hive=b=>new Frame(b,882.544,15.799,pi-.007)
const eye=b=>new Frame(b,903.016,-16.574,-.006)
function gable(f,l,w,eave,h,d,Y,roof,trim,clad,rafters=true){
 const x=w/2
 for(let s of sides){
  let X=x*s
  f.b.quad(f.p(X,eave,.734),f.p(0,h,.734),f.p(0,h,-d-.411),f.p(X,eave,-d-.411),roof,M.ROOF,unit(s*f.u*(h-eave),x,s*f.v*(h-eave)),[0,0,x/2.791,d/2.791])
  f.beam([X,eave-.087,.678],[0,h-.087,.678],.219,.172,trim,M.PLANK)
  f.beam([X,eave+.007,.777],[0,h+.011,.778],.071,.093,tint(roof,.74),M.METAL)
  f.box(X,eave-.057,(-d+.324)/2,.145,.221,d+1.157,trim,M.PLANK)
  f.box(X,eave+.036,(-d+.328)*.5,.186,.057,d+1.174,tint(roof,.892),M.METAL)
  if(l)for(let j=0;j<6;j++){
   let t=(j+.5)/6
   f.beam([t*X,h+(eave-h)*t-.128,.694],[t*X,h+(eave-h)*t-.128,-.123],.068,.079,trim,M.PLANK)
  }
 }
 for(let p of [f,f.sub(0,-d,pi)]){
  p.front(0,(Y+eave)/2,-.008,w-.926,eave-Y,clad,M.STUCCO)
  p.b.tri(p.p(-x+.458,eave,-.007),p.p(x-.458,eave,-.007),p.p(0,h,-.007),clad,M.STUCCO)
  p.box(0,Y,-.006,w-.891,.116,.135,trim,M.PLANK)
  if(l&&rafters){
   for(let i=-4;i<=4;i++){
    const u=i*w*.1,t=h-abs(u/x)*(h-eave)-.124
    p.box(u,(Y+t)/2,.071,.064,t-Y,.122,trim,M.PLANK)
   }
  }
 }
}
function face489(q,l,s){
 // Each plaque is mounted on the low brick wall. A full pane pair is
 // offset toward the central passage on each side.
 const n=s===-1?'489':'499'
 q.front(0,1.247,0,9.376,2.499,brick,M.BRICK)
 q.box(0,.188,.024,9.378,.322,.101,tint(brick,.671),M.BRICK)
 const u=-s*2.995
 pane(q,u,2.857,.482,2.431,2,0xabaa96,23,l,.037,0,.081,0x827b69)
 q.box(u,.423,.113,3.114,.134,.209,0xbba689,M.STONE)
 if(l){
  for(let j of [-1,1])q.box(u+j*1.449,1.481,.055,.066,2.018,.158,0x8f8d7e,M.METAL)
  q.front(u+.434,2.147,.071,1.118,.49,0xb8b6a0,M.FABRIC)
  q.front(u+.457,2.107,.078,.694,.028,0x939073)
 }
 const p=q.sub(s*1.013,.138)
 if(s===-1){
  p.box(0,1.943,-.035,3.694,.614,.138,0x3d2b25,M.PLANK)
  p.box(-1.458,1.949,.047,.079,.407,.031,paper,M.PLANK)
  if(l)for(let i=0;i<6;i++)p.box(-1.456+i*.013,1.802+i*.055,.073,.173,.022,.024,0xe4dbcc,M.PLANK)
  sign(p,.202,2.022,.043,2.775,.255,'STANFORD',paper,'Fraunces',677,4)
  sign(p,.193,1.822,.044,2.453,.084,'CHIROPRACTIC CENTER',0xeccab0,'Sans',633,4)
 }else{
  p.box(0,1.946,-.034,3.073,.637,.123,0xdfe4e3,M.METAL)
  sign(p,-.803,1.933,.036,1.117,.327,'TAM',0x3c5c68,'Fraunces',533,1)
  p.box(-.104,1.946,.049,.028,.468,.03,0x53666c,M.METAL)
  for(let [j,label] of ['THRIVING','ASSET','MANAGEMENT'].entries())sign(p,.674,2.094-.145*j,.041,1.269,.119,label,0x385766,'Sans',579,3)
 }
 sign(q,-s*4.559,1.926,.029,.236,.097,n,0x403222,'Sans',562,1)
}
function sharedEntry(f,l){
 f.box(0,2.654,-3.687,4.166,.175,8.751,oliveTint,M.STUCCO)
 f.box(0,2.747,-3.666,4.232,.073,8.846,slate,M.METAL)
 f.front(0,1.319,-3.418,3.768,2.635,0x9b8562,M.STUCCO)
 f.flat(0,.154,-1.734,3.773,3.529,0xb0a38c,M.CONCRETE)
 for(let s of sides){
  let q=f.sub(s*1.759,-1.709,s*pi/2)
  q.front(0,1.312,0,3.463,2.656,tint(brick,.829),M.BRICK)
  door(q,0,.083,1.338,2.299,0x80705a,l,'',false,23)
  sign(q,0,2.114,.188,.573,.148,s===-1?'489':'499',paper,'Sans',540,7)
  f.box(s*1.632,1.414,.287,.1,2.518,.104,beam,M.PLANK)
 }
 f.box(0,2.486,-1.366,.319,.087,.324,0xf0d2a1,M.GLOW)
 const R=rng(489.233)
 if(l)for(let s of sides)pots(f,s*1.303,.837,R,l,.768,s===1?0xd38263:0xdaac8b)
}
const oliveTint=0x968767
export function twins(b,r,l){
 const f=twin(b)
 const d=15.63
 for(let s of sides){
  const q=f.sub(s*6.433,0)
  face489(q,l,s)
  gable(q,l,10.308,2.981,4.31,d,2.499,slate,beam,0xb39976)
  const back=q.sub(0,-d,pi)
  back.front(0,1.257,0,9.366,2.512,brick,M.BRICK)
  for(let i of sides)pane(back,i*2.216,2.155,.927,2.373,2,cream,23,l,.044,1.953,.059,0x716a5f)
  let edge=f.sub(s*11.107,-d/2,-s*pi/2)
  edge.front(0,1.426,0,d,2.884,brick,M.BRICK)
  edge.box(0,2.875,.102,d+.846,.127,.777,beam,M.PLANK)
  for(let j=0;j<4;j++){
   const u=(j-1.5)*3.541
   pane(edge,u,2.438,1.291,2.615,2,cream,23,l,.023,2.269,.068,0x82796f)
   if(l)edge.front(u,2.277,.052,2.358,.512,tint(cream,.854),M.FABRIC)
  }
  for(let i of sides)edge.pole(i*7.585,.051,.136,2.657,.049,0x806446,M.METAL,.051,7)
  clipped(q.sub(.236,1.003),l,8.533,.664,1.357,s+489,0xf1c49b)
 }
 const central=f.sub(0,-9.536)
 central.box(0,1.481,0,3.888,2.956,12.238,0xa9876e,M.STUCCO)
 central.box(0,2.995,.005,4.021,.157,12.493,slate,M.ROOF)
 sharedEntry(f,l)
 paving(f,2.117,6.174,0,0xb5ab9b)
 let edge=f.sub(11.145,-7.813,-pi/2)
 clipped(edge.sub(0,1.113),l,15.067,1.331,1.357,492,0)
 clipped(edge.sub(.673,3.371),l,12.633,.747,2.118,499,0xf2bf8a)
 if(l){
  const R=rng(489.922)
  for(let j=0;j<39;j++)tuft(edge,R.b(-7.26,7.226),.135,R.b(2.134,5.22),R.b(.743,1.086),R.b(.532,1.093),R.pick(greens),R)
  for(let u of [-6.718,4.003])gardenTree(edge,u,3.936,3.838,1.618,0x855d37,u,l)
 }
}
export function twinWalls(g){
 const f=twin(null)
 const plan=[[-11.106,0],[-1.742,0],[-1.742,-3.431],[1.742,-3.431],[1.742,0],[11.106,0],[11.106,-15.632],[-11.106,-15.632]]
 g.poly(plan.flatMap(([x,z])=>{let p=f.p(x,0,z);return [p[0],p[2]]}),.138)
 for(let s of sides){
  g.post(f,1.632*s,.289,.082)
  g.rect(f,s*6.443,.985,8.391,1.309,.103)
 }
 g.rect(f,12.223,-7.817,1.227,14.891,.105)
}


const terracotta=0xb76557,rust=0x983f32,canvas=0xf5efe0,acrylic=0x774236
function flushBank(q,u,w,l,seed){
 const R=rng(seed)
 q.front(u,1.511,0,w+.023,3.121,canvas,M.STUCCO)
 q.box(u,.378,.036,w,.713,.095,rust,M.BRICK)
 const d=w/3
 for(let j=0;j<3;j++){
  const x=u+(j-1)*d,W=d-.584
  pane(q,x,W,.669,2.746,2,0xf0e9d5,23,l,.041,1.3,.074,R.pick([0x877865,0x727066,0x958567]))
  q.box(x,.559,.089,W+.236,.153,.236,canvas,M.STONE)
  if(!l)continue
  for(let s of sides){
   let t=R.b(.073,.979)*1.714
   q.front(x+s*W/4,2.734-t/2,.066,W/2-.064,t,0xb9b2a3,M.FABRIC)
   q.front(x+s*W/4,2.695-t,.072,W/2-.064,.041,0x736f65)
  }
  if(j!==1){
   const lamp=q.sub(x+W/2+.248,.114)
   lamp.box(0,2.518,0,.146,.258,.126,0x544637,M.METAL)
   lamp.box(0,2.478,.066,.119,.187,.073,0xf6e3ad,M.GLOW)
   lamp.box(0,2.647,.081,.174,.084,.138,0x493326,M.METAL)
  }
 }
 clipped(q.sub(u,.729),l,w-.127,.714,1.049,seed+.771,0xaa7967)
}
function fascia(f,w){
 f.box(0,3.07,.023,w+.041,.622,.233,terracotta,M.STUCCO)
 f.box(0,2.828,.139,w+.147,.261,.273,canvas,M.PLANK)
 f.box(0,3.302,.112,w+.141,.142,.192,warm,M.STONE)
 f.box(0,3.419,.126,w+.167,.082,.217,canvas,M.METAL)
 f.box(0,3.186,.158,w+.079,.062,.044,tint(rust,.838),M.PLANK)
}
function foyer720(f,l){
 // Low, deep-set central lobby extends beyond the street wall, leaving
 // red brick cheeks and a dark entrance at the vanishing point.
 const q=f.sub(0,-2.133)
 q.front(0,1.508,-.104,5.782,3.036,bronzeTint,M.PLANK)
 pane(q,0,4.883,.194,2.933,4,0x493932,23,l,.017,2.448,.067,0x60574e)
 door(q,0,.119,2.079,2.655,0x433632,l,'',true,23,true,.096)
 sign(q,0,2.511,.229,.688,.185,'720',paper,'Sans',540,7)
 q.flat(0,.168,1.113,5.847,2.381,0xa58069,M.BRICKWALK)
 f.box(0,2.935,-1.039,5.791,.221,2.371,canvas,M.STUCCO)
 f.box(0,2.779,-1.121,.667,.061,.357,0xf4db98,M.GLOW)
 for(let s of sides){
  let p=f.sub(s*2.718,-1.013,-s*pi/2)
  p.box(0,1.449,0,2.141,2.871,.272,pearl,M.STUCCO)
  p.box(0,.521,.031,2.389,.889,.46,terracotta,M.BRICK)
  p.box(0,.994,.039,2.461,.093,.529,0xd4866e,M.STONE)
  f.box(s*2.602,1.941,.023,.622,1.902,.399,canvas,M.STUCCO)
  f.box(s*2.607,2.701,.261,.153,.167,.089,bronzeTint,M.METAL)
  f.ball(s*2.606,2.731,.319,.074,paper,M.GLOW,.091,.077,7)
 }
 sign(f,0,2.845,.277,.927,.188,'720',0x615b53,'Sans',615,6)
}
const bronzeTint=0x513c32
function directory(q,l){
 for(let s of sides)q.box(s*1.009,.876,0,.065,1.586,.076,bronzeTint,M.METAL)
 q.box(0,.994,.021,2.076,1.326,.121,0xd8d4bf,M.PLANK)
 q.box(0,1.544,.106,2.147,.283,.136,0x685c4a,M.METAL)
 sign(q,0,1.546,.182,1.872,.146,'720 UNIVERSITY AVE',paper,'Sans',641,2)
 q.box(0,1.176,.094,1.952,.316,.039,0x2f3331,M.METAL)
 sign(q,0,1.179,.121,1.183,.161,'THE HIVE',0xf2db9e,'Sans',721,5)
 q.box(0,.851,.097,1.952,.283,.039,0xeee8db,M.METAL)
 sign(q,0,.846,.124,1.474,.148,'FinSight Ventures',0x344d62,'Sans',553,2)
 q.box(0,.537,.099,1.959,.273,.043,0x717469,M.METAL)
}
export function venture720(b,r,l){
 const f=hive(b)
 b.poly([r[4]],3.355,0x938775,M.GRAVEL)
 for(let i=0;i<8;i++){
  const q=side(b,r,i),p=q.sub(q.len/2,0),w=q.len
  fascia(p,w)
  if(i===0){foyer720(p,l);continue}
  if(i===1||i===7)continue
  if(i===2||i===6){flushBank(p,0,w,l,720+i);continue}
  p.front(0,1.558,0,w+.007,3.119,pearl,M.STUCCO)
  p.box(0,.415,.036,w,.687,.104,rust,M.BRICK)
  let n=round(w/3.661)
  for(let j=0;j<n;j++){
   const x=((j+.5)/n-.5)*w
   if(j===4){
    door(p,x,.131,1.427,2.616,bronzeTint,l,'',false,23)
    p.box(x,2.684,.476,2.103,.126,1.154,acrylic,M.METAL)
    paving(p.sub(x,0),1.737,3.933)
    continue
   }
   if(j%6===1)continue
   pane(p,x,2.563,.72,2.617,2,canvas,23,l,.029,1.222,.078,0x776d60)
   p.front(x,2.185,.056,2.494,.873,0xb7b3a6,M.FABRIC)
  }
  if(i===3){
   clipped(p.sub(-8.141,.882),l,12.522,1.014,1.384,720.553)
   clipped(p.sub(8.881,.842),l,10.845,.852,1.364,720.118,0xe9bc9a)
  }
 }
 const entrance=f.sub(.033,.089)
 paving(entrance,1.556,6.179,0,0xb7afa1)
 for(let s of sides){
  clipped(entrance.sub(s*1.358,2.851,pi/2),l,5.371,.623,.867,720+s*.612,0x9a5261)
  entrance.box(s*1.957,.139,2.816,.073,.112,5.607,0xd3cabb,M.STONE)
 }
 directory(f.sub(10.801,3.487,-.638),l)
 for(let x of [-11.131,6.682])f.box(x,3.677,-17.443,2.513,.666,2.193,0x958f84,M.METAL)
}
export function hiveWalls(g){
 const f=hive(null)
 g.rect(f.sub(10.801,3.487,-.638),0,0,2.133,.179,.117)
 for(let s of sides)g.rect(f,s*1.358,2.939,.735,5.245,.096)
}


const gray=0x928f7d,grayRoof=0x767467,creamTrim=0xecebdd,ochre=0xaa6a4d
function opticalPortal(f,l){
 // The glass doors sit under the left slope. The narrow, high window
 // spans the right hand side of the gable above a red brick wall.
 const q=f.sub(-4.381,-3.863)
 q.front(0,1.543,-.092,4.118,3.147,gray,M.STUCCO)
 pane(q,0,3.946,.209,2.864,4,creamTrim,23,l,.004,2.374,.081,0x7b7366)
 door(q,0,.171,1.226,2.481,creamTrim,l,'',false,23)
 sign(q,0,2.199,.278,.608,.171,'725',paper,'Sans',540,7)
 sign(q,1.261,1.736,.123,.956,.139,'University',paper,'Fraunces',541,2)
 sign(q,1.264,1.562,.125,.997,.133,'Optometry',paper,'Fraunces',541,2)
 if(l){
  const p=q.sub(-1.334,.091)
  for(let i=0;i<4;i++){
   let y=1.161+i*.212
   p.box(0,y,.025,.998,.056,.114,0xb29e7c,M.PLANK)
   for(let j=-1;j<=1;j++){
    let x=j*.287
    for(let s of sides)p.ring(x+s*.052,y+.064,.074,.038,.028,.009,iron,M.METAL,10,0,TAU)
    p.front(x,y+.071,.078,.023,.009,iron)
   }
  }
 }
 q.flat(0,.153,1.998,4.217,4.071,0x9a9283,M.CONCRETE)
 q.box(0,2.978,1.903,4.349,.136,4.218,tint(gray,.776),M.PLANK)
 for(let u of [-1.953,2.001]){
  const p=q.sub(u,1.911,u<0?-pi/2:pi/2)
  p.front(0,1.481,0,3.878,2.967,ochre,M.BRICK)
 }
 q.pole(.057,2.422,2.577,.384,.031,bronzeTint,M.METAL)
 q.ball(.057,2.608,2.427,.114,0xffcd8e,M.GLOW,.124,.118,7)
 q.box(-1.681,1.581,4.101,.204,2.959,.219,creamTrim,M.PLANK)
 q.box(-1.687,.291,4.101,.253,.346,.261,tint(creamTrim,.787),M.STONE)
 const r=f.sub(2.022,.021)
 r.front(0,1.492,0,8.812,2.994,ochre,M.BRICK)
 pane(r,0,8.172,2.029,2.683,5,creamTrim,23,l,.036,0,.062,0x827966)
 r.box(0,1.936,.069,8.537,.141,.192,creamTrim,M.PLANK)
 for(let i=1;i<5;i++)r.front((i-2)*1.636,2.369,.048,1.572,.598,0xb8b8a6,M.FABRIC)
 clipped(r.sub(0,.88),l,8.936,1.288,1.213,725.07,0xd79682)
}
function optometrySign(f){
 for(let s of sides)f.box(s*1.062,.693,0,.079,1.145,.088,creamTrim,M.PLANK)
 f.box(0,1.071,0,2.379,.754,.116,creamTrim,M.METAL)
 f.box(-1.042,1.075,.061,.286,.684,.047,0x347479,M.METAL)
 f.ring(-1.041,1.149,.087,.086,.084,.026,paper,M.METAL,13,0,TAU)
 f.ring(-1.041,.966,.087,.086,.084,.026,paper,M.METAL,13,0,TAU)
 sign(f,.141,1.242,.084,1.864,.168,'UNIVERSITY',0x284c4a,'Fraunces',555,4)
 sign(f,.141,1.023,.085,1.873,.162,'OPTOMETRY',0x284c4a,'Fraunces',551,4)
 sign(f,.141,.817,.085,1.481,.092,'725   •   SUITE A',0x3c6b6c,'Sans',612,3)
}
export function optometry(b,r,l){
 const f=eye(b)
 opticalPortal(f,l)
 gable(f,l,13.729,2.997,4.671,22.918,2.841,grayRoof,creamTrim,gray,false)
 const extra=f.sub(-9.241,-8.263)
 hipped(extra,6.821,10.441,3.101,4.034,l,grayRoof,creamTrim,M.ROOF,.359,.499)
 for(let i=0;i<11;i++){
  if(i===10)continue
  const q=side(b,r,i),w=q.len
  q.front(w/2,1.511,.001,w+.014,3.067,gray,M.STUCCO)
  q.box(w/2,.774,.04,w,1.414,.083,ochre,M.BRICK)
  if(w>3.391){
   let n=ceil(w/4.311)
   for(let j=0;j<n;j++){
    let x=w*((j+.5)/n)
    pane(q,x,w*.733/n,1.499,2.657,2,creamTrim,23,l,.041,2.177,.053,0x716960)
    if(l)q.front(x,2.249,.067,w*.716/n,.785,0xa59e88,M.FABRIC)
   }
  }
  q.box(w*.5,2.939,.141,w+.193,.138,.599,tint(creamTrim,.923),M.PLANK)
 }
 const path=f.sub(-4.559,0)
 paving(path,1.674,6.794,0,0xc2b7a2)
 optometrySign(f.sub(-7.373,2.502,.042))
 const R=rng(725.939)
 clipped(f.sub(-8.93,-2.915),l,5.879,.93,1.318,725.414,0xe98f72)
 if(l)for(let j=0;j<17;j++)tuft(f,R.b(-2.221,6.074),.137,R.b(1.033,3.933),.721,.509,R.pick(greens),R)
}
export function optometryWalls(g){
 const f=eye(null)
 g.rect(f,2.103,.816,8.601,1.295,.112)
 g.rect(f,-7.374,2.497,2.438,.179,.081)
 g.post(f,-6.062,.226,.145)
}
