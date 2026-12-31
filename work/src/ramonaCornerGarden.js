// The court and alley opening belong to the rear pair. The narrow
// garden path reaches them from Ramona along the south property line.
import {Frame,inside} from './mesh.js'
import {M,pi,rng,tint,cos,sin} from './palette.js'
import {labelUV} from './atlas.js'
import {cart} from './eastHomeParts.js'
import {bush,gardenTree,tuft,pots,greens} from './garden.js'
import {clipped} from './lincolnDetails.js'
import {A,ink,both} from './ramonaCornerTrim.js'

const gray=0xb4aa97,clay=0xab725b,old=0x88604b,soil=0x735744,cedar=0x916149
const holy=0x4c673c,leaf=0x516f39,ivy=0x587c39,rose=0xb85b61,cream=0xf4dfc7
const walk=734.443,limit=735.2,kerb=77.76
const treeLine=[[61.589,731.189,4.431,1.517],[64.203,732.112,4.97,1.851],
 [68.164,732.982,6.178,1.629],[70.066,732.656,5.901,1.331],[74.574,731.22,2.533,1.363]]

function boards(q,w,H,c,l,g,slats=false){
 if(g){g.rect(q,0,0,w,.112,.043);return}
 const n=Math.round(w/1.957)||1,h=H-.139
 const light=tint(c,1.091),dark=tint(c,.726)
 for(const y of [.297,H-.193])q.box(0,y,-.059,w,.083,.071,dark,M.PLANK)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),.128+h*.5,-.043,.101,h+.044,.092,c,M.PLANK,31)
 if(!slats)q.box(0,.126+h/2,0,w,h,.049,c,M.PLANK)
 if(!l||(!slats&&l===1))return
 const r=rng(w+H+q.x),N=Math.round(w/(slats?.139:.173))
 for(let i=0;i<N;i++){
  const x=w*((i+.5)/N-.5),height=h+r.b(-.024,.016)
  const u=slats?w/N*.707:w/N-.007,depth=r.b(.061,.079)
  q.box(x,.131+height*.5,0,u,height,depth,tint(c,r.b(.848,1.109)),M.PLANK,31)
  if(slats&&l===2){
   q.box(x,.13+height,0,u,.009,depth,light,M.PLANK,31)
   for(const y of [.291,H-.183])q.front(x,y,.048,.013,.013,dark,M.METAL)
  }
 }
}

// The two scraps carrying the addresses lean together on one stake.
function numberBoard(q){
 const a=.151,u=cos(a),v=sin(a)
 const at=(x,y,z)=>[x*u-y*v,y*u+x*v,z]
 q.beam(at(0,.107,0),at(0,1.749,0),.069,.063,0xb3a28d,M.PLANK)
 for(const [word,y]of [['1004',1.732],['1006',1.602]]){
  q.beam(at(-.218,y,.053),at(.218,y,.053),.121,.041,0xcebfa5,M.PLANK)
  const p=(x,h)=>q.p(...at(x,y+h,.082))
  q.b.quad(p(-.189,-.063),p(.189,-.063),p(.189,.063),p(-.189,.063),ink,M.SIGN,
   [-q.v,0,q.u],labelUV(word,'Serif',540,2,3))
 }
}
function bins(f,l,g){
 const X=76.634,Z=736.458
 if(g){g.rect(f,X,Z,1.682,2.499,.048);return}
 const paint=0xb1a79c
 f.flat(X,.135,Z,1.697,2.478,0x988d79,M.PEBBLE)
 boards(f.sub(77.426,Z,-A),2.481,1.173,paint,l,null,true)
 boards(f.sub(X,735.235,pi),1.651,1.182,paint,l,null,true)
 boards(f.sub(X,737.664),1.651,1.183,paint,l,null,true)
 for(const [z,c,h]of [[735.667,0x30658a,1.028],[736.468,0x444849,.949],[737.237,0x3d643d,1.024]]){
  const q=f.sub(76.822,z,-A)
  cart(q,l,c,h)
  if(l===2){
   q.disk(0,.826,.368,.089,.089,0xcccbb6,M.MATTE,13)
   q.disk(0,.826,.371,.068,.068,tint(c,1.104),M.MATTE,13)
  }
 }
 if(!l)return
 numberBoard(f.sub(77.179,735.238,-A-.107))
 // Thin pale trunks just behind the boards. Retain the existing
 // broad crown over the adjoining house.
 const q=f.sub(76.158,736.425),r=rng(1002)
 for(let j=0;j<4;j++){
  const x=r.b(-.637,.674),z=r.b(-.824,.821),y=r.b(2.928,3.819)
  q.pipe([.011*j,.123,(j-2)*.063],[x,y,z],.046,0xc7bc9e,M.BARK,.021,7)
  for(const s of both){
   q.pipe([x*.65,y*.65,z*.65],[x-.227,y+.267,z+s*.44],.021,0xbfb194,M.BARK,.009,5)
   bush(q,x-.214,y-.216,z+s*.473,.661,.817,0x738043,r,l)
  }
 }
}
function patch(p,y,c,m,uv){
 return {grade:(x,z)=>inside(x,z,p)?y:null,paint:b=>b.poly([p],y,c,m,1,uv)}
}
function slab(x,z,w,d,y,c,m){
 return {grade:(u,v)=>Math.abs(u-x)<=w*.5&&Math.abs(v-z)<=d*.5?y:null,
  paint:b=>new Frame(b).flat(x,y,z,w,d,c,m)}
}
const rear=[
 slab(72.065,walk,11.392,.711,.144,gray,M.CONCRETE),
 // The adjoining lane mesh supplies the matching low lip west of x 45.8.
 patch([45.8,724.6,47.655,724.6,47.655,733.46,45.8,733.46],.136,0xaba295,M.CONCRETE),
 // Running-bond brick outside the studio and a worn, patched walk
 // around the trunk of the maple in front of it.
 patch([55.937,732.818,56.929,732.818,56.933,727.097,59.954,727.097,60.583,728.483,
   60.69,733.762,58.281,733.722,56.628,734.979,55.919,734.979],.142,0xb08369,M.BRICKWALK,2.067),
 patch([60.688,732.562,62.404,732.981,64.289,733.795,kerb,733.867,kerb,735.04,
   64.117,734.995,62.113,734.102,60.682,733.758],.139,0x9a826e,M.BRICKWALK,2.113),
 patch([45.8,734.032,47.47,733.46,47.476,732.761,54.695,732.794,54.724,733.914,
   56.665,733.873,56.646,734.993,46.418,734.993,45.8,734.814],.133,0xa2927e,M.CONCRETE)
]
const street=[
 slab(75.642,720.785,4.236,1.764,.139,gray,M.CONCRETE),
 slab(54.918,720.776,1.567,1.327,.131,clay,M.BRICKWALK),
 slab(54.219,722.298,1.022,1.864,.128,gray,M.CONCRETE)
]
export const cornerPaving=[...rear,...street]

function paving(f,l){
 for(const p of rear)p.paint(f.b)
 if(!l)return
 for(const z of [727.679,730.48,732.921])f.flat(46.651,.14,z,1.702,.016,0x716956,M.GRAVEL)
 f.flat(47.122,.139,729.032,.013,8.846,0x877967,M.CONCRETE)
 for(let j=0;j<7;j++)f.flat(66.934+j*1.553,.149,walk,.019,.698,0x807457,M.GRAVEL)
 for(let j=0;j<6;j++)f.flat(48.419+j*1.247,.137,734.537,.015,.878,soil,M.SOIL)
 if(l<2)return
 const r=rng(413)
 // Individual discoloured pavers along the margins and at the
 // step. Leave the moss below the worn top of each brick.
 for(let i=0;i<2;i++)for(let j=0;j<43;j++){
  const x=66.35+j*.262
  f.flat(x,.151,walk+(i?-.473:.473),.253,.185,r.pick([0x968069,0x8c6f58,0x947c68,0xa69986]),M.STONE)
 }
 for(let j=0;j<79;j++){
  const x=r.b(58.441,60.401),z=r.b(728.838,733.501)
  f.flat(x,.147,z,r.b(.071,.236),r.b(.077,.218),r.pick([0x846954,0x7c694e,0x6c6c38,0x91765f]),M.MOSS)
 }
}
export function court(b,l,g){
 const f=new Frame(b)
 boards(f.sub(53.201,limit,pi),14.801,1.918,old,l,g)
 boards(f.sub(68.185,limit,pi),15.207,1.479,0x84624b,l,g)
 boards(f.sub(56.325,726.862),6.094,1.32,0xa25749,l,g,true)
 boards(f.sub(59.387,726.007,-A),1.767,1.317,0x9b5646,l,g,true)
 bins(f,l,g)
 if(g){
  g.rect(f,46.671,724.047,1.513,1.005)
  for(const [x,z]of treeLine)g.disc(x,z,.164)
  return
 }
 paving(f,l)
 const r=rng(10046)
 f.flat(46.723,.122,723.812,1.829,1.546,soil,M.SOIL)
 f.flat(46.426,.123,733.716,1.233,.482,soil,M.SOIL)
 for(let i=0;i<6;i++)bush(f,46.187+i%3*.472,.124,723.443+Math.floor(i/3)*.595,
  .458,r.b(.793,1.302),r.pick([holy,leaf,ivy]),r,l)
 for(let i=0;i<3;i++)bush(f,46.048+i*.428,.134,733.705,.248,r.b(.274,.505),leaf,r,l)
 if(l){
  for(let i=0;i<19;i++)tuft(f,r.b(45.951,47.21),.14,i%2?724.38:733.62,.221,r.b(.167,.392),r.pick(greens),r)
  for(let i=0;i<22;i++)tuft(f,47.793+i*.314,.137,733.108,r.b(.282,.592),r.b(.188,.386),r.pick(greens),r)
  for(let i=0;i<22;i++)bush(f,47+i*1.343,.14,735.038,r.b(.193,.354),r.b(.279,.987),r.pick([holy,leaf]),r,l)
  for(let i=0;i<9;i++)bush(f,60.871,.114,727.529+i*.523,.613,r.b(.668,1.424),r.pick(greens),r,l,i%3?0:rose)
  pots(f,59.778,727.478,r,l,.893,cream)
  pots(f,57.86,729.388,r,l,.625,0xeeca68)
 }
 for(const [x,z,h,w]of treeLine)gardenTree(f,x,z,h,w,tint(holy,r.b(.841,1.141)),x*z,l,0,h>5)
 f.flat(68.948,.118,732.321,16.989,2.863,soil,M.SOIL)
 for(let j=0;j<27;j++){
  const x=61.429+j*.601,z=x<64?r.b(731.315,732.686):r.b(732.153,733.262)
  bush(f,x,.122,z,r.b(.467,.831),r.b(.323,.711),r.pick([holy,leaf,ivy]),r,l)
 }
 // The glossy hedge is trimmed well below the sill at the sidewalk.
 for(let j=0;j<10;j++)bush(f,r.b(75.832,77.253),.119,r.b(731.817,733.334),r.b(.432,.56),
   r.b(.382,.615),r.pick([ivy,leaf,0x639148]),r,l)
}
export function frontYard(b,l,g){
 const f=new Frame(b)
 boards(f.sub(50.84,712.593,pi),10.011,1.65,cedar,l,g)
 boards(f.sub(55.786,714.486,A),3.787,1.731,old,l,g)
 clipped(f,l,g,[[56.037,712.782,69.141,712.782,1.104,.824,leaf],
   [73.237,716.849,73.237,719.084,.944,.906,holy],[73.178,722.443,73.178,725.113,.942,.947,holy]])
 if(g){
  g.disc(54.359,714.083,.224)
  g.disc(72.986,714.502,.217)
  return
 }
 const r=rng(1000)
 for(const p of street)p.paint(b)
 for(const s of both)f.box(75.645,.136,720.785+s*.887,4.202,.069,.135,clay,M.BRICK,31)
 if(!l)return
 for(let i=0;i<3;i++)f.flat(74.071+i*1.393,.145,720.785,.015,1.621,old,M.PEBBLE)
 gardenTree(f,54.359,714.083,7.621,2.539,0x5a7242,1094,l)
 gardenTree(f,72.986,714.502,6.849,2.683,0x7c8538,1481,l)
 for(let j=0;j<22;j++){
  const x=56.974+j*.662
  bush(f,x,.114,715.417,r.b(.404,.834),r.b(.471,1.349),r.pick(greens),r,l,j%4?0:cream)
 }
 for(let j=0;j<17;j++){
  const x=60.812+j*.744,z=x>63.66&&x<67.791?727.929:726.791
  bush(f,x,.117,z,.561,r.b(.33,.865),r.pick(greens),r,l,j%5?0:cream)
 }
 for(const s of both)for(let j=0;j<9;j++){
  const x=73.917+j*.388,z=720.756+s*1.411
  bush(f,x,.122,z,.379,r.b(.336,.607),r.pick(greens),r,l,j%4?0:rose)
 }
 for(let j=0;j<14;j++)bush(f,46.701+j*.651,.115,713.112,r.b(.495,.891),r.b(.886,1.623),r.pick(greens),r,l)
}
