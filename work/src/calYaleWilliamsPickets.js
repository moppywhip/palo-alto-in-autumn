// The dark-trimmed house and its slatted, freestanding garden gate.
// A set of low sash windows is set in the lower of the two gables.
import {M,pi,rng,tint} from './palette.js'
import {site,apron,solids} from './calAshPlan.js'
import {bush,tuft,pots} from './garden.js'
import {sectional} from './calYaleSouthRear.js'
import {landing} from './calYaleSouthSteps.js'
import {gable} from './calYaleSouthRakes.js'
import {pickets} from './calYaleSouthCedar.js'
import {cottageDoor,sash,postLight,stovepipe} from './calOxfordNorthJoinery.js'
import {fence} from './calYaleEastBlockDetail.js'
import {pane,downpipe} from './calAshMasonry.js'
import {hedge} from './calYaleLots.js'
import {facet,skirt} from './willowApproachCraft.js'

const ashlar=0xaba08d,almond=0xe6d8b9,cedar=0xa4542a,iron=0x36302a,slate=0x5f5b54
const pine=0x264540,glass=0x5e777d,flax=0xc4ad8c
const p=apron(),path=apron(),home=f=>f.sub(-381.683,-17.473,.0296)
const entry=f=>home(f).sub(1.728,.01)
const steps=landing(p,entry,{width:1.543,depth:.967,height:.632,steps:3,cap:flax,concrete:ashlar,metal:iron})
p.slab(-381.224,-378.349,-15.983,-14.717,0xaa7d5a,M.BRICKWALK,.15)
p.slab(-380.727,-379.398,-14.729,-9.871,0xb68059,M.BRICKWALK,.154)
p.slab(-387.77,-380.816,-15.211,-10.709,0x825938,M.SOIL,.137)
p.slab(-379.223,-376.068,-16.218,-10.787,0x785431,M.SOIL,.141)
p.slab(-387.687,-386.214,-31.928,-16.989,0xa38861,M.GRAVEL,.144)
function trim(q,l){
 q.box(-1.936,1.816,.889,5.083,3.512,3.052,almond,M.STUCCO,15)
 const bay=q.sub(-1.936,2.415)
 gable(bay,l,5.083,3.987,3.526,4.277,{c:slate,trim:iron,side:almond,m:M.STUCCO,base:3.565,
  over:.223,rake:.244,back:false})
 bay.box(0,.942,.082,3.491,.142,.257,pine,M.PLANK)
 pane(bay,l,-.112,1.942,.059,1.815,1.829,pine,glass,2,1,true,.081)
 for(let s of [-1,1])pane(bay,l,-.112+1.253*s,1.928,.062,.679,1.851,pine,glass,1,1)
 const reveal=bay.sub(2.544,-1.363,-pi/2)
 pane(reveal,l,0,1.94,.053,.737,1.765,pine,glass,2,1)
 // Four narrow upper lights on either side of the ridge.
 for(let x of [-2.371,2.212]){
  const a=q.sub(x,.018,0,4.818)
  a.box(0,0,.016,2.926,1.253,.115,pine,M.PLANK,29)
  for(let j=0;j<4;j++){
   const u=(j-1.5)*.683
   a.front(u,-.217,.084,.606,.623,glass,M.WINDOW)
   a.front(u,.314,.088,.612,.389,j%2?0xafa99c:0x8a9d9d,M.BLINDS)
   if(l)a.box(u,.113,.115,.648,.043,.049,iron,M.PLANK,61)
  }
  a.box(0,-.632,.078,3.053,.074,.181,iron,M.PLANK,61)
 }
 cottageDoor(q,l,1.729,.629,0x733f2e,1.131,pine)
 postLight(q,l,1.048,2.365)
 pane(q,l,3.319,1.91,.043,1.337,1.381,pine,glass,2,2)
 downpipe(q,l,4.319,5.815,.132,pine)
}
function house(f,l){
 const q=home(f),w=8.982,d=9.688
 q.box(0,2.922,-d/2,w,5.844,d,almond,M.STUCCO,15)
 gable(q,l,w,d,5.804,7.239,{c:slate,trim:iron,side:almond,m:M.STUCCO,base:5.844,over:.386,rake:.284})
 trim(q,l)
 for(let i of [-1,1]){
  const r=q.sub(i*w/2,-4.919,-i*pi/2)
  for(let u of [-3.291,-.362,2.614]){
   if(i===-1&&u>2)continue
   sash(r,l,u,1.781,1.263,1.399,2,.532,pine)
   sash(r,l,u,4.632,1.366,1.312,2,i>0?.68:.31,pine)
  }
 }
 const rear=q.sub(2.256,-d,pi)
 rear.box(0,2.918,1.509,4.252,5.836,3.641,0xe3d5b2,M.STUCCO,15)
 gable(rear.sub(0,3.329),l,4.252,3.561,5.821,6.579,{c:slate,trim:iron,side:almond,
  m:M.STUCCO,base:5.836,over:.253,rake:.23,back:false})
 const end=rear.sub(0,3.337)
 for(let y of [1.926,4.552])sash(end,l,.215,y,2.218,1.263,2,.52,pine)
 const flat=[-4.504,-9.484,.366,-9.484,.366,-13.14,-4.504,-13.14]
 const slope=x=>3.727+.122*x
 q.box(-2.071,1.523,-11.212,4.579,3.046,3.462,0xdac7a8,M.STUCCO,15)
 facet(q,flat,slope,0x7b644e,M.SHAKE,.093,iron)
 skirt(q,flat,slope,.141,pine)
 q.box(-1.808,3.175,-11.117,3.822,.306,3.622,almond,M.STUCCO,15)
 sash(q.sub(-1.983,-12.95,pi),l,0,1.885,2.072,1.174,2,.57,pine)
 q.box(-4.543,3.778,-2.521,.416,7.396,.828,0x934e36,M.BRICK,15)
 q.box(-4.537,7.471,-2.521,.528,.107,.935,ashlar,M.CONCRETE)
 stovepipe(q,l,1.716,-7.541,6.634,.65,0x6d675c,true)
}
function gate(f,l,g){
 const r=f.sub(-380.044,-10.71,.029),h=2.432
 if(g){for(let s of [-1,1])g.rect(r,s*.826,0,.162,.158,.053);return}
 for(let s of [-1,1]){
  r.box(s*.826,h/2+.143,0,.166,h,.167,cedar,M.PLANK,15)
  r.beam([s*.818,2.123,0],[s*.409,2.538,0],.102,.093,cedar,M.PLANK)
  r.box(0,h+.154,s*.124,2.227,.166,.078,tint(cedar,.81),M.PLANK)
 }
 for(let i=-4;i<=4;i++)r.box(i*.249,h+.256,0,.112,.105,.737,tint(cedar,1.024),M.PLANK,31)
 if(l){
  for(let s of [-1,1])r.box(s*.826,.305,0,.206,.347,.199,0x927158,M.STONE,31)
  for(let i=-1;i<=1;i++)r.box(0,2.789,i*.253,2.343,.065,.061,iron,M.PLANK)
 }
}
function entrance(f,l,g){
 steps.rails(f,l,g)
 gate(f,l,g)
 pickets(f,l,g,[-387.354,-10.926],[-380.938,-10.756],1.046)
 pickets(f,l,g,[-379.17,-10.699],[-376.197,-10.592],1.042)
 pickets(f,l,g,[-376.174,-10.722],[-376.263,-15.063],1.193)
 fence(f,l,g,-387.625,-11.021,-387.638,-26.549,1.637,0x907051)
 hedge(f,g,l,-381.869,-12.811,-383.694,-12.894,1.077,.833,.141,0xcd8b4c)
 if(g){
  g.rect(home(f),0,-4.839,8.978,9.681,.059)
  g.rect(home(f),-1.938,1.203,5.095,2.414,.038)
  g.rect(home(f),0,-11.212,8.786,3.489,.037)
  return
 }
 house(f,l)
 const r=rng(44349)
 for(let x of [-386.171,-385.255,-382.298,-381.011,-379.069,-378.482])
  bush(f,x,.14,-11.744,r.b(.269,.495),r.b(.518,.947),0x718138,r,l?1:0,0xe2b745)
 if(l){
  for(let x of [-385.744,-382.257,-380.834,-379.448,-378.715,-377.332])
   tuft(f,x,.131,-7.904,.731,r.b(.595,.886),0x64783a,r)
  pots(f,-378.927,-15.433,r,l,.647,0x875840,.153)
 }
}
export const williamsGate=site(44349,entrance,(f,g)=>entrance(f,0,g),p)
// A second pitched roof is isolated by a very narrow slot at the
// rear of the house. The drive reaches its two garage bays from the side.
path.slab(-376.387,-373.789,-32.604,-9.795,0xb6a789,M.CONCRETE,.148)
path.slab(-379.876,-373.704,-40.643,-30.631,0xa6977d,M.CONCRETE,.155)
path.slab(-376,-370.829,-42.658,-40.613,0x997754,M.SOIL,.137)
path.slab(-373.753,-372.552,-30.161,-9.903,0x896b4e,M.SOIL,.133)
function garage(f,l,g){
 if(g){
  solids(g,f,[[-385.989,-379.553,-39.989,-31.925]])
 }else{
  const q=f.sub(-382.773,-31.912,-.0033),w=6.441,d=8.03
  q.box(0,2.627,-d*.5,w,5.254,d,0xdbcfb3,M.STUCCO,15)
  gable(q,l,w,d,5.241,6.366,{c:0x6b5a4c,trim:iron,side:almond,base:5.254,m:M.STUCCO,over:.383,rake:.264})
  const front=q.sub(w/2,-d*.5,-pi/2)
  for(let x of [-1.777,1.721]){
   sectional(front.sub(x,.046,0,.153),l,3.195,2.354,0x9b6644,0x78523d)
   sash(front,l,x,3.952,1.859,1.262,2,.677,pine)
  }
  postLight(front,l,-.036,2.254)
  downpipe(front,l,3.782,5.136,.125,iron)
  downpipe(q.sub(-w/2,-d*.5,pi/2),l,2.947,5.131,.101,iron)
  for(let s of [-1,1])sash(q,l,s*1.322,3.917,1.483,1.181,2,.638,pine)
  const end=q.sub(0,-d,pi)
  sash(end,l,.421,4.022,2.411,1.336,3,.374,pine)
  cottageDoor(end,l,-2.103,.159,0x785544,.904,pine)
  if(l){
   const r=rng(43348)
   for(let i=0;i<21;i++)tuft(f,r.b(-373.56,-372.855),.129,r.b(-27.328,-11.101),.564,r.b(.344,.697),0x73803d,r)
   for(let z=-13.704;z>-30;z-=3.696)f.flat(-375.079,.154,z,2.553,.021,0x796b57,M.CONCRETE)
  }
 }
 fence(f,l,g,-372.798,-30.214,-372.923,-39.683,1.58,0x827060)
 fence(f,l,g,-387.45,-42.265,-370.82,-42.226,1.911,0x886442)
}
export const williamsGarage=site(44348,garage,(f,g)=>garage(f,0,g),path)
