// The two narrow concrete walks on either side of the Sheridan apartments.
import {M,rng,pi,tint} from './palette.js'
import {span} from './willowApproachCraft.js'
import {guard} from './calBirchJoinery.js'
import {roadBike,classic} from './roadbike.js'
import {bush,gardenTree} from './garden.js'
import {seatRow} from './benches.js'
import {flax} from './calBirchGardens.js'
import {yard} from './calGrantSouthPaving.js'

const walk=.158,soil=0x704f38,wood=0x926444,iron=0x373535
const slabs=[
 [[35.857,210.281,76.462,210.355,76.527,250.018,37.528,250.473,36.077,243.034],.145,soil,M.SOIL],
 [[36.26,210.26,38.537,210.276,38.728,239.614,39.367,241.534,53.433,243.794,53.368,245.142,38.574,243.046,36.363,239.976],walk,0xbdae98,M.CONCRETE],
 [[73.741,210.339,75.306,210.342,75.366,215.494,74.749,217.583,74.774,220.25,75.415,222.064,75.721,264.226,73.983,264.263,74.112,227.31,72.149,226.044,72.141,224.962,73.763,224.962,73.785,222.311,73.204,220.715,73.207,217.625,73.728,215.543],.156,0xc0b4a3,M.CONCRETE],
 [[71.669,210.34,73.742,210.342,73.742,214.924,72.221,214.895,71.822,212.231],.153,0x938276,M.CONCRETE],
 [[38.221,236.011,50.528,236.042,50.323,253.97,38.396,253.204],.148,0x899349,M.GRASS]
]
export function boardFence(f,g,l,x,z,X,Z,h=1.724){
 if(g)return guard(g,f,x,z,X,Z,.066)
 const p=span(f,x,z,X,Z),r=rng(z+x),n=Math.ceil(p.len/1.819)
 p.box(0,.132+h/2,0,p.len,h,.059,wood,M.VERTICAL_SIDING,31)
 p.box(0,h+.14,0,p.len+.077,.067,.14,0xa67753,M.PLANK,31)
 for(let i=0;i<=n;i++)p.box(p.len*(i/n-.5),h/2+.127,0,.102,h+.074,.111,0x705844,M.PLANK,31)
 if(l)for(let i=0;i<n*7;i++)p.front(p.len*((i+.5)/(n*7)-.5),h/2+.136,.036,p.len/(n*7)-.012,h-.068,tint(wood,r.b(.884,1.217)),M.PLANK)
}
function bench(f,l,g){
 const q=f.sub(36.723,213.436,-pi/2,walk)
 if(g){
  g.rect(q,0,0,1.974,.468,.039)
  seatRow(g,q,'Sheridan Apartments',2,.819,.472)
  return
 }
 for(let s of [-.697,.697]){
  q.box(s,.195,.019,.072,.369,.089,iron,M.METAL,13)
  q.box(s,.345,0,.088,.127,.454,iron,M.METAL,61)
  q.box(s,.021,0,.162,.042,.362,iron,M.METAL,31)
  q.beam([s,.334,-.185],[s,.912,-.307],.061,.061,iron,M.METAL)
  q.box(s,.645,.029,.065,.054,.533,iron,M.METAL)
  q.box(s,.479,.235,.047,.312,.051,iron,M.METAL,15)
 }
 for(let i=0;i<4;i++){
  q.box(0,.434,(i-1.5)*.12,1.968,.078,.103,tint(wood,.74+.049*i),M.PLANK)
  q.box(0,.549+.119*i,-.191-.024*i,1.936,.103,.054,tint(wood,.86+.054*i),M.PLANK)
 }
}
function bike(f,l,g){
 const q=f.sub(72.65,211.587,pi/2+.117,.153)
 if(g)return g.rect(q,0,0,1.902,1.193,.054)
 roadBike(q,l?1:0,classic,0)
 for(let k=0;k<2;k++){
  const p=f.sub(72.152+k*.751,212.011,0,.153)
  for(let s of [-1,1]){
   p.box(0,.431,.421*s,.049,.858,.049,iron,M.METAL,31)
   p.box(0,.038,.421*s,.167,.076,.146,iron,M.METAL,31)
  }
  p.box(0,.869,0,.057,.051,.91,iron,M.METAL)
 }
 for(let j=0;j<2;j++){
  const p=f.sub(72.631+.083*j,213.229+j*.821,.034+j*.129,.153)
  const green=j?0x37543c:0x466644
  p.box(0,.376,0,.585,.719,.673,green,M.VERTICAL_SIDING,47)
  p.box(0,.766,0,.638,.069,.704,tint(green,1.234),M.STUCCO)
  p.box(0,.816,.233,.349,.044,.089,iron,M.METAL)
  for(let s of [-1,1])p.pipe([s*.245,.098,.264],[s*.343,.098,.264],.098,iron,M.MATTE,.098,9)
 }
}
// The electrical cabinet sits just behind the younger trees. A large
// stone separates the strongest clump of strap leaves from the rack.
function verge(f,l,g){
 const saplings=[[45.465,212.342,4.269,1.296,0xc7923a,92],[53.971,212.117,3.72,1.158,0xa58e41,132],[69.781,211.814,3.194,1.173,0xbe6a36,121]]
 if(g){
  for(let [x,z] of saplings)g.post(f,x,z,.078)
  g.rect(f,47.213,212.33,1.221,.887,.04)
  g.post(f,70.866,211.034,.364)
  return
 }
 for(let [x,z,h,w,c,s] of saplings)gardenTree(f,x,z,h,w,c,s,l||1,0,true)
 const p=f.sub(47.213,212.33,pi,.145)
 p.box(0,.041,0,1.38,.127,.989,0xa09481,M.CONCRETE,31)
 p.box(0,.651,0,1.211,1.129,.829,0x405044,M.METAL,31)
 p.box(0,1.201,0,1.257,.077,.919,0x364535,M.METAL)
 p.front(0,.658,.426,.992,.877,0x4a574a,M.METAL)
 p.front(0,.637,.433,.039,.837,iron,M.METAL)
 if(l){
  for(let i=0;i<5;i++)p.front(-.243,.379+.031*i,.434,.367,.015,0x344639,M.METAL)
  for(let x of [-.261,.237])p.front(x,.963,.439,.132,.095,0xdec8ab,M.METAL)
  p.front(.237,.865,.442,.127,.047,0x995335,M.METAL)
  p.box(.037,.681,.452,.032,.172,.042,0xbdb39b,M.METAL)
  const q=f.sub(36.105,211.992,-pi/2)
  q.box(0,1.592,.061,.221,.274,.023,0xd4c6af,M.METAL)
  q.front(0,1.633,.079,.16,.037,0x9d5740,M.METAL)
  for(let j=0;j<3;j++)q.front(0,1.511+j*.033,.079,.127,.012,iron,M.METAL)
 }
 f.ball(70.866,.383,211.034,.386,0x97826b,M.STONE,.483,.421,6)
}
function features(f,l,g){
 boardFence(f,g,l,36.089,211.214,36.188,241.526)
 boardFence(f,g,l,76.344,210.828,76.506,234.163,1.617)
 verge(f,l,g)
 bench(f,l,g)
 bike(f,l,g)
 if(g){
  guard(g,f,39.282,214.445,71.145,214.444,.472)
  guard(g,f,75.718,211.023,75.982,211.72,.124)
  g.rect(f,72.64,213.63,.781,1.643,.071)
  return
 }
 const r=rng(187)
 for(let i=0;i<32;i++){
  const x=39.391+i*1.009,z=r.b(214.023,214.347)
  bush(f,x,.145,z,r.b(.524,.829),r.b(.647,1.223),r.pick([0x456032,0x43512f,0x45613d]),r,l===2?1:0)
  if(i%3===0)flax(f,l,r,x+.373,r.b(211.417,213.076),r.b(.721,1.216),false)
 }
 for(let i=0;i<9;i++)bush(f,75.802,.145,213.167+i*1.231,.443,.894,0x435438,r,0)
 for(let i=0;i<2;i++){
  const q=f.sub(75.731+i*.197,211.045+i*.643,0,.145)
  const red=i?0xbf4435:0xc23620
  q.pole(0,0,-.025,1.158,.078,red,M.METAL,.079,9)
  q.pole(0,0,1.088,.142,.105,red,M.METAL,.098,9)
  q.pole(0,0,.565,.103,.081,0xe3e0ce,M.METAL,.082,9)
  q.pipe([0,.96,0],[0,.96,-.184],.067,red,M.METAL,.071,8)
 }
}
export const sheridanYard=yard(slabs,features)
