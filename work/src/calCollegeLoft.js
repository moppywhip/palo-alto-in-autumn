// @ts-check
// 255 College rear building. The ribbon of glazing above the garage
// ends in two sloping lights. Its ridge is transverse to the house.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {ash,site,apron,solids,wall} from './calAshPlan.js'
import {pane} from './calAshMasonry.js'
import {wood,standing} from './calCollegeSeam.js'
import {infill,spout,roofWindow} from './calCollegeTimber.js'
import {bush} from './garden.js'
import {facet,square,span} from './willowApproachCraft.js'

const trim=0x614532,brick=0xa06f4e,frame=0x506567,shadow=0x393734
const pad=apron(),p=ash(null)
const concrete=.161
pad.put(p,[248.313,-182.737,251.051,-182.737,250.603,-178.027,250.776,-174.012,
 250.965,-164.987,251.212,-164.368,251.399,-160.719,251.321,-157.626,252.942,-155.023,
 256.049,-154.445,256.943,-152.167,259.464,-152.101,259.495,-148.65,248.528,-148.409,248.308,-152.418,
 248.759,-161.776,248.496,-173.843],concrete,0xb3a18d,M.AGGREGATE)
pad.put(p,[253.218,-156.458,255.852,-156.652,258.694,-157.314,259.826,-155.847,259.521,-152.011,
 256.064,-152.199,255.154,-154.147,253.108,-154.831],.153,0x826745,M.GRAVEL)
pad.put(p,[254.206,-159.761,257.125,-159.744,256.617,-155.849,255.183,-154.143,253.992,-154.437,254.801,-156.186],
 .17,0xb68d65,M.BRICK)
/** @template {Batch|null} B @param {Frame<B>} f */
const align=f=>f.sub(254.211,-148.972,pi-.0312)
const profile={x:3.921,y:7.17,left:-.442,right:8.269,front:5.738,rear:-5.823,pitch:.618}
/** @param {Frame} q @param {Detail} l @param {number} x */
function garageDoor(q,l,x){
 const p=q.sub(x,0)
 p.box(0,1.418,.039,2.992,2.556,.163,trim,M.PLANK,29)
 p.front(0,1.384,.135,2.831,2.449,shadow,M.MATTE)
 p.front(0,1.382,.15,2.762,2.379,0x725440,M.PLANK)
 if(!l)return
 for(let j=0;j<5;j++){
  const y=.437+j*.467
  p.front(0,y-.229,.168,2.744,.022,0x39291e,M.MATTE)
  for(let i=-1.5;i<2;i++){
   const x=i*.659
   p.box(x,y,.178,.578,.344,.042,0x634233,M.PLANK,29)
   if(j===4){
    p.front(x,y,.207,.517,.289,0x79807a,M.WINDOW)
    p.box(x,y,.211,.023,.291,.029,trim,M.PLANK)
   }else p.front(x,y,.213,.516,.282,0x825f4b,M.PLANK)
  }
 }
 p.box(0,.853,.227,.218,.041,.076,0x3b352e,M.IRON)
 p.box(0,.204,.178,2.773,.057,.088,shadow,M.IRON,29)
}
/** @param {Frame} q @param {Detail} l */
function clerestory(q,l){
 pane(q,l,0,3.642,.083,4.716,1.143,frame,0x808679,1,4,true,.059)
 for(const s of [-1,1]){
  const x=2.373*s,X=3.041*s
  q.b.tri(q.p(x,3.128,.14),q.p(X,3.128,.14),q.p(x,4.182,.14),0x6b7a78,M.WINDOW)
  q.box(x,3.651,.147,.067,1.158,.094,frame,M.METAL)
  q.box(x+.357*s,3.117,.146,.708,.073,.111,frame,M.METAL)
  q.beam([x,4.187,.148],[X,3.132,.148],.102,.116,frame,M.PLANK)
  if(l){
   q.box(3.616*s,4.18,.211,.16,.088,.263,shadow,M.METAL)
   q.box(3.616*s,4.119,.254,.131,.062,.111,0xf6db9a,M.GLOW)
  }
 }
 q.box(0,3.028,.118,6.202,.127,.284,trim,M.PLANK)
}
/** @param {Frame} q @param {Detail} l */
function atelier(q,l){
 q.box(0,2.318,-3.914,10.552,4.761,7.828,wood,M.CLAP,3)
 const ridge=q.sub(0,0,-pi/2)
 infill(ridge,profile,0,7.828,-.038,5.276,wood,M.CLAP)
 infill(ridge.sub(0,-5.276,pi),{...profile,x:-profile.x},-7.828,0,-.044,0,wood,M.CLAP)
 standing(ridge,l,profile,0xaab1b4,.516)
 for(const x of [-3.377,0,3.377])garageDoor(q,l,x)
 clerestory(q,l)
 const rear=q.sub(0,-7.828,pi)
 for(const x of [-3.063,.185,3.245])pane(rear,l,x,3.717,.011,1.704,.943,frame,0x78827c,1,2)
 for(const u of [-5.162,5.162]){
  spout(q,l,u,0,4.455,trim,.483)
  spout(rear,l,u,0,4.458,trim,.485)
 }
 if(!l)return
 for(const x of [-4.745,-1.699,1.699,4.745]){
  q.box(x,1.497,.154,.113,.194,.169,0x564032,M.IRON)
  q.box(x,1.406,.211,.09,.107,.101,0xe4bc7c,M.GLOW)
 }
 for(const z of [-2.955,-.601,1.183,3.537])roofWindow(ridge,profile,1.413,z,.994,1.33,0x515f65)
}
/** @param {Frame} p @param {Detail} l */
function gardenGlass(p,l){
 const metal=0x889087,glass=0x8b9b90
 p.box(0,.314,0,3.396,.339,1.884,brick,M.BRICK,15)
 for(const s of [-1,1]){
  const f=p.sub(0,.905*s,s<0?pi:0)
  f.box(0,1.261,0,3.384,1.571,.042,glass,M.GLASS)
  for(let i=-3;i<=3;i++)f.box(i*.554,1.241,.005,.048,1.692,.067,metal,M.METAL,15)
  f.box(0,2.053,0,3.49,.076,.083,metal,M.METAL)
  facet(p,square(0,s*.498,3.502,.996),(x,z)=>2.508-.488*z*s,0xa0afaa,M.GLASS,.031,0x6f8071)
  if(l)for(let i=-3;i<=3;i++)
   p.beam([i*.558,2.49,0],[i*.558,2.027,s*.995],.042,.036,metal,M.METAL)
  const end=p.sub(1.679*s,0,-s*pi/2)
  end.box(0,1.236,0,1.787,1.595,.04,glass,M.GLASS)
  end.b.tri(end.p(-.941,2.014,0),end.p(.941,2.014,0),end.p(0,2.498,0),glass,M.GLASS)
 }
 p.box(0,2.525,0,3.547,.059,.092,metal,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 atelier(align(f),l)
 gardenGlass(f.sub(257.504,-154.387,.324),l)
 const r=rng(25555)
 if(!l)return
 for(let i=0;i<8;i++){
  const x=i<4?258.771+i*.142:254.287+(i-4)*.713,z=i<4?-159.16+i*.806:-157.442
  bush(f,x,.119,z,.494,r.b(.527,.988),r.pick([0x456939,0x6d822d,0x809341]),r,l)
 }
 for(let i=0;i<8;i++)f.flat(249.704+i*.018,.167,-180.672+i*2.763,1.883,.016,0x80705f,M.MATTE)
 const edge=span(f,247.713,-141.12,247.682,-156.915)
 edge.box(0,.207,0,edge.len,.194,.242,tint(wood,.74),M.PLANK,31)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 solids(g,align(f),[[-5.276,5.276,-7.828,.14]])
 solids(g,f.sub(257.504,-154.387,.324),[[-1.683,1.683,-.948,.948]])
 wall(g,f,258.788,-159.036,259.274,-156.972,.393)
 wall(g,f,254.282,-157.442,256.667,-157.442,.444)
}
export const collegeLoft=site(44730,draw,walls,pad)
