// The verge at the end of Jacaranda, the brick trough below the green
// awning and the tree well between two low workshop roofs. The fence at
// the narrow end of the court deliberately leaves no route through.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {guard} from './calBirchJoinery.js'
import {yard} from './calGrantSouthPaving.js'
import {span} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'

const stone=.151,mulch=.172,sand=0xa6947a,bark=0x644c37
const brick=0x924f37,cap=0xb57150,bronze=0x504a3d,green=0x285749
const beds=[
 [[-47.746,55.336,-8.857,55.58,-8.862,70.148,-47.784,70.139],.141,0x877b69,M.AGGREGATE],
 [[-47.724,55.326,-43.109,55.358,-43.105,55.647,-41.564,55.634,-41.557,57.453,-47.716,57.461],stone,sand,M.CONCRETE],
 [[-28.061,55.4549,-22.303,55.491,-22.298,56.306,-28.015,56.303],stone,sand,M.CONCRETE],
 [[-34.582,55.402,-28.061,55.455,-27.866,61.367,-31.568,61.37,-32.189,60.695,-34.311,60.697],stone,sand,M.CONCRETE],
 [[-10.54,55.575,-8.866,55.578,-8.877,67.509,-11.756,67.503,-11.939,66.439,-10.545,66.441],stone,0xaa967d,M.CONCRETE],
 [[-41.552,55.349,-33.772,55.407,-33.786,56.779,-41.572,56.777],mulch,bark,M.SOIL],
 [[-31.688,56.353,-29.688,56.381,-28.486,57.419,-28.793,59.372,-30.437,59.524,-31.565,58.756],mulch,bark,M.SOIL],
 [[-31.487,61.318,-28.071,61.323,-27.633,68.564,-31.651,68.491],mulch,bark,M.SOIL],
 [[-19.318,66.775,-8.883,67.418,-8.861,70.129,-19.334,70.123],.176,bark,M.SOIL]
]

function blade(f,l,g){
 const x=-8.48,z=55.814
 if(g)return g.post(f,x,z,.049)
 const q=f.sub(x,z,-pi/2-.067)
 q.pole(0,0,.116,3.278,.048,0x968f7c,M.METAL,.044,7)
 q.pole(0,0,3.372,.047,.066,0x918e85,M.METAL,.042,7)
 q.box(0,3.218,.017,1.161,.246,.034,0x3c403e,M.METAL)
 for(let a of [0,pi]){
  const r=q.sub(0,.017,a)
  r.front(0,3.218,.021,1.129,.213,0xf3edde,M.METAL)
  sign(r,-.079,3.215,.026,.861,.163,'Jacaranda',0x33393b,'Sans',657,2)
  sign(r,.458,3.262,.026,.134,.092,'LN',0x33393b,'Sans',660,1)
  if(l)for(let s of [-1,1])r.disk(s*.536,3.213,.033,.013,.013,0x8e8c81,M.METAL,6)
 }
 if(l){
  q.box(0,2.965,0,.157,.052,.104,0x6b685a,M.METAL)
  q.box(0,3.065,0,.06,.201,.091,0x777366,M.METAL)
 }
}

function clipped(f,l,g,r,z,Z,n){
 const x=-9.617,t=(z+Z)*.5,d=Z-z
 if(g)return g.rect(f,x,t,1.073,d+.09,.037)
 f.box(x,.287,t,1.029,.363,d,brick,M.BRICK,15)
 f.box(x,.477,t,1.097,.057,d+.053,cap,M.BRICK,31)
 f.flat(x,.511,t,.905,d-.096,0x503925,M.SOIL)
 for(let i=0;i<n;i++){
  const v=z+(i+.5)*d/n,c=r.pick([0x364922,0x36552c,0x46582e]),w=Math.min(.584,d/n*.453)
  const h=r.b(1.695,1.933)
  f.pole(x,v,.476,h,w*.989,c,M.SHRUB,w*.563,8)
  bush(f,x,.528,v,w*1.143,h*.675,c,r,l)
  bush(f,x,.621+h*.378,v,w*.892,h*.604,c,r,l)
  if(l===2)tuft(f,x+.361,.515,v-.143,.297,.369,0x657034,r)
 }
 if(!l)return
 for(let u=z+.134;u<Z-.091;u+=.287)f.flat(x,.509,u,1.092,.012,0x896550,M.BRICK)
}
function gate(f,l,g,x,z,X,Z,h){
 if(g)return guard(g,f,x,z,X,Z,.059)
 const q=span(f,x,z,X,Z),w=q.len
 for(let s of [-1,1])q.box(s*w*.497,.129+h*.5,0,.123,h+.131,.133,bronze,M.PLANK)
 q.box(0,h+.096,0,w+.123,.094,.123,0x736145,M.PLANK)
 q.box(0,.244,0,w-.077,.109,.076,bronze,M.PLANK)
 const count=Math.ceil(w/.143)
 for(let i=0;i<count;i++){
  const u=w*((i+.5)/count-.5)
  q.box(u,h*.508+.171,0,w/count*.821,h-.154,.062,i%3===1?0x8e795b:0x786246,M.PLANK,15)
 }
 if(!l)return
 q.beam([-w*.455,.363,-.05],[w*.448,h-.116,-.05],.059,.076,0x69533e,M.PLANK)
 q.box(.124,h*.563,-.091,.267,.073,.066,0x41413c,M.METAL)
}
function vegetation(f,l,g,r){
 if(g){
  guard(g,f,-41.347,56.035,-34.098,56.06,.561)
  g.rect(f,-30.144,57.914,2.601,2.059,.047)
  guard(g,f,-18.527,67.847,-9.373,68.362,.659)
  return
 }
 for(let i=0;i<9;i++){
  const u=-41.012+i*.854,w=r.b(.557,.705)
  bush(f,u,.155,56.075,w,1.418,r.pick([0x526036,0x647043]),r,l)
  if(l)tuft(f,u+.3,.168,55.624,.372,r.b(.239,.552),0x7c8735,r)
 }
 for(let j=0;j<=7;j++){
  const u=-18.824+1.275*j
  bush(f,u,.169,67.794+j*.057,.842,r.b(.806,1.818),r.pick([0x3d572e,0x596131]),r,l)
 }
 if(!l)return
 for(let i=0;i<19;i++)tuft(f,r.b(-31.211,-29.131),.154,r.b(56.619,59.129),r.b(.249,.469),r.b(.241,.492),r.pick([0x7c7633,0x545d33]),r)
 for(let i=0;i<6;i++)bush(f,-30.262+r.b(-.653,.993),.165,61.781+i*1.06,.619,r.b(.531,1.163),0x556130,r,l)
 for(let x of [-40.991,-37.769,-34.904]){
  f.box(x,1.668,55.793,.102,3.102,.107,green,M.METAL,15)
  f.box(x,.336,55.796,.167,.417,.168,0x6a685b,M.STONE,31)
 }
 f.box(-38.963,3.168,55.704,8.573,.149,.173,green,M.METAL)
}
function features(f,l,g){
 const r=rng(44743)
 blade(f,l,g)
 clipped(f,l,g,r,55.937,63.372,6)
 clipped(f,l,g,r,65.552,66.507,1)
 gate(f,l,g,-34.148,60.698,-28.021,60.591,1.672)
 gate(f,l,g,-10.116,66.591,-9.037,67.986,1.818)
 gate(f,l,g,-45.708,69.318,-45.728,68.036,1.614)
 vegetation(f,l,g,r)
 if(g||!l)return
 for(let v of [56.143,58.896,61.623,64.369,66.751])f.flat(-9.483,.155,v,1.216,.013,0x796b5b,M.CONCRETE)
 for(let v of [56.885,58.353,59.814])f.flat(-32.838,.156,v,2.173,.011,0x866e53,M.CONCRETE)
 for(let v of [56.158,56.773])f.flat(-44.619,.156,v,5.366,.013,0x8e7451,M.CONCRETE)
}
export const courtyard=yard(beds,features)
