// Cowper Inn. Two earlier private houses, still distinct in the roof survey.
// 705 is elevated by a full basement. The smaller tower belongs to 711.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,hypot,rng,tint} from './palette.js'
import {sash,profile,skirt,spindles,lathe} from './carpentry.js'
import {hipped,transomDoor,sconce,course,downspout} from './woodwork.js'
import {bush,pots,gardenTree} from './garden.js'
import {sign} from './atlas.js'
import {skin,molding,dentils,chimney,pave,border,curbGate,pair} from './eastHomeParts.js'

const ivory=0xf2ede1,pale=0xe2ded2,oak=0x665449,pearl=0xede9da,slate=0x68625a
const pewter=0x8a8780,sage=0x868a7f,redwood=0x7e5045,brick=0xa86753
const half=pi/2,reed=0x586534
function lining(f,l,w,b,t,c=pewter){
 course(f,0,0,w,b,t,c,l,.179,.012)
 if(l)for(let s of pair)f.box((w*.5-.049)*s,(t+b)/2,.038,.1,t-b,.116,tint(c,1.122),M.PLA,29)
}
function stairs(f,l,w,h,d,n,wood=false){
 const rise=(h-.138)/n,k=d/n,c=wood?oak:brick,m=wood?M.PLANK:M.BRICK
 for(let i=0;i<n;i++){
  let y=h-rise*i
  f.box(0,y/2,(i+.5)*k,w,y,k+.006,tint(c,.849),m,29)
  f.box(0,y-.032,(i+.54)*k,w+.024,.064,k+.041,tint(c,1.166),wood?M.PLANK:M.BRICKWALK)
 }
 // Deep stepped cheeks to the flight and a wide painted coping.
 for(let s of pair){
  let u=s*(w*.5+.065)
  for(let j=0;j<=n;j++){
   let top=h+.785-(h-.138)*(j/n)
   if(j<n)f.box(u,top/2-.058,k*(j+.5),.129,top-.116,k+.012,pearl,M.CLAP,29)
   if(l===2&&j%2===0)f.box(u,top*.5,j*k,.154,top,.133,pale,M.PLANK,31)
  }
  f.beam([u,h+.794,-.08],[u,.916,d+.064],.14,.228,ivory,M.PLA)
  f.box(u,.524,d,.178,.929,.172,ivory,M.PLA)
  f.box(u,.981,d,.219,.082,.208,pearl,M.PLA)
 }
}
function craftsmen(q,l,w,n,c,y,top){
 const wid=w+.614
 skin(q,0,-1.31,w,2.628,y,top,c,M.SHAKE)
 sash(q,0,y+(top-y)*.511,.017,w-.322,top-y-.208,n,ivory,l,-3,0x899698)
 for(let s of pair)sash(q.sub(w*.5*s,-.392,-s*half),0,y+(top-y)*.513,0,.527,top-y-.279,1,ivory,l,-2)
 hipped(q.sub(0,-1.573),wid,3.829,top+.081,top+.779,slate,ivory,l,.387)
}
function bracket(f,u,v,y,l){
 if(!l)return
 f.box(u,y-.478,v,.175,1.158,.191,ivory,M.PLA)
 f.box(u,y-.049,v+.391,.175,.191,.789,pearl,M.PLANK)
 f.beam([u,y-.911,v+.073],[u,y-.146,v+.689],.149,.15,ivory,M.PLA)
 f.box(u,y-.975,v,.224,.105,.226,pearl)
 if(l===2)for(let h of [.298,.789])f.disk(u,y-h,v+.106,.018,.018,0x655036,M.METAL,8)
}
export function inn705(b,r,l,nav){
 const f=new Frame(b,525.932,297.581,half+.0049)
 const high=2.151,eave=5.792
 const stair=f.sub(2.273,.989,half)
 if(nav){
  nav.rect(f,-1.189,.288,4.317,.758,.098)
  nav.rect(f,3.482,.944,2.513,2.038,.127)
  nav.rect(stair,0,1.625,1.71,3.25,.09)
  nav.rect(f,3.853,2.849,2.081,1.267,.044)
  nav.rect(f,4.803,3.963,1.357,.113,.09)
  nav.post(f,-3.678,2.56,.138)
  return
 }
 // Three offsets at the back follow the surveyed 701 basement annex.
 for(let [x,v,w,d] of [[-1.067,-8.943,7.778,17.886],[3.09,-9.137,4.356,13.712],[5.71,-8.71,1.735,13.893]]){
  skin(f,x,v,w,d,0,high,0xa6a093,M.PEBBLE)
  skin(f,x,v,w,d,high,eave,pewter,M.SHAKE)
  f.box(x,high-.026,v,w+.189,.143,d+.173,pale,M.PLANK)
 }
 skin(f,1.353,-1.251,1.579,2.503,0,high,0xa6a093,M.PEBBLE)
 skin(f,1.353,-1.251,1.579,2.503,high,eave,pewter,M.SHAKE)
 hipped(f.sub(0,-8.927),11.299,19.193,eave,8.356,slate,pale,l,.714)
 hipped(f.sub(2.053,-11.58),10.193,9.647,eave-.018,8.166,slate,pale,l,.599)
 craftsmen(f.sub(-1.297,-.768),l,4.373,4,pewter,6.487,7.616)
 craftsmen(f.sub(-4.428,-8.056,half),l,4.624,3,pewter,6.285,7.512)
 chimney(f.sub(2.647,-9.277),l,.617,.676,6.778,8.466,0x87644e)
 // White multi-light window box projects a hand's breadth beyond the sill beam.
 const bay=f.sub(-1.314,.448)
 skin(bay,0,-.306,4.22,.614,high,5.343,pewter,M.SHAKE)
 lining(bay,l,4.22,high,5.343)
 sash(bay,0,3.857,.019,3.794,2.004,4,ivory,l,3)
 molding(bay,l,0,2.696,0,4.056,pearl)
 bay.box(0,2.193,-.199,5.565,.136,.8,ivory,M.PLANK)
 for(let s of pair){
  let x=-1.314+2.624*s
  sash(f,x,3.857,0,.584,1.863,1,ivory,l,3)
  bracket(f,x+s*.671,.086,eave-.204,l)
  if(l)for(let h of [1.992,1.808])bay.box(2.017*s,h,-.261,.172,.178,h===1.992?.762:.581,pale,M.PLA)
  sash(f,-1.314+1.289*s,1.139,.01,1.124,1.141,2,ivory,l,1)
 }
 f.box(-1.381,high-.018,.054,7.036,.139,.221,pale,M.PLANK)
 for(let i=0;i<10;i++)f.box(-4.917+i*.99,eave-.058,.569,.091,.138,.437,ivory,M.PLA)
 if(l===2){
  course(f,-1.447,0,6.704,high,5.612,pewter,l,.156)
  for(let i=0;i<5;i++){
   let x=-3.309+i
   f.box(x,4.602,.505,.027,.634,.054,pale)
   for(let y of [4.471,4.705])f.box(x+.456,y,.505,.936,.019,.02,pale)
  }
 }
 // Covered corner entry accessed from the side, above a brick stair.
 skin(f,3.494,.043,2.568,3.741,.08,high,0xaa9b86,M.PEBBLE)
 f.box(3.494,high,.068,2.657,.129,3.812,redwood,M.BRICKWALK)
 skin(f,3.415,-1.89,2.542,.733,high,5.481,pewter,M.SHAKE)
 hipped(f.sub(3.36,-.427),3.866,5.512,5.242,6.01,slate,pearl,l,.39)
 f.box(3.365,5.047,1.991,3.352,.234,.254,pearl,M.PLA)
 for(let u of [2.131,4.614]){
  f.box(u,(high+5.067)*.5,1.756,.247,5.067-high,.244,ivory,M.PLA)
  f.box(u,high+.448,1.756,.378,.876,.367,pale,M.PLANK)
  f.box(u,high+.891,1.756,.427,.106,.414,ivory,M.PLA)
  f.box(u,4.839,1.756,.341,.092,.33,pale)
 }
 spindles(f,3.386,1.785,high+.045,2.294,.911,pale,l,false)
 spindles(f.sub(4.575,.176,-half),0,0,high+.045,3.143,.927,pale,l,false)
 transomDoor(f.sub(3.393,0),-1.499,high+.046,redwood,ivory,l,4)
 sconce(f,2.592,high+1.627,-1.477,l)
 sign(f,3.391,4.672,-1.452,.513,.194,'705',ivory,'Serif',580,7)
 f.box(3.487,4.967,.038,.392,.122,.413,0x514537,M.METAL)
 f.box(3.487,4.873,.038,.271,.091,.279,0xf8e8bc,M.GLOW)
 stairs(stair,l,1.523,high+.085,3.275,12)
 // North wall across from Forest.
 const n=f.sub(-4.965,0,half)
 lining(n.sub(-8.919,0),l,17.815,high,eave)
 for(let [x,w,count] of [[-1.401,1.244,2],[-4.914,1.745,2],[-7.23,1.444,2],[-11.432,2.14,3],[-16.188,2.143,3]]){
  sash(n,x,3.77,.014,w,1.701,count,ivory,l,3)
  sash(n,x,1.122,0,w*.797,.885,count,pale,l,1)
 }
 const south=f.sub(6.579,0,-half)
 for(let x of [3.103,5.842,7.883,10.929,14.206]){
  sash(south,x,3.82,0,1.269,1.641,2,ivory,l,3)
  if(x!==7.883)sash(south,x,1.114,0,1.181,1.012,2,pale,l)
  else transomDoor(south.sub(x,0),0,.223,redwood,pearl,l)
 }
 for(let s of pair)for(let t of [2,9])sash(f.sub(0,t===2?-17.892:-15.992,pi),(t===2?1.456:-3.781)+s*1.361,3.683,0,1.217,1.607,2,pale,l,3)
 downspout(f,-4.884,.057,eave-.146,pale,l,.517)
 downspout(south,15.371,.079,eave-.307,pearl,l,.474)
 // Screened landing, Japanese maple and recessed bins.
 pave(f.sub(-1.513,.287),1.647,4.464,.147,0xad9a81,M.STONE,7)
 pave(f.sub(.917,3.01),2.838,1.337,.145,0xa89683,M.STONE,2)
 border(f.sub(3.791,2.887),l,2.706,1.466,1.721,0x687338,0,705)
 border(f.sub(-2.748,1.36),l,1.829,1.202,.541,reed,0xe1bd79,707)
 gardenTree(f,-3.678,2.56,4.453,1.724,0xb66332,705,l)
 if(l){
  pots(f,-1.992,2.205,rng(77),l,.791,0xc7ac62)
  pots(f,1.917,2.454,rng(722),l,.966,0xefdac1)
  curbGate(f.sub(4.803,3.963),l,1.357,1.467,0x885a46)
  f.box(4.867,.842,3.196,1.217,1.344,1.262,0x664934,M.PLANK,31)
  border(f.sub(-4.993,1.038,half),l,2.423,1.426,.709,0x647439,0xefa984,787)
 }
}


function tourneyTurret(f,l){
 const r=1.587,face=2*r*Math.tan(pi/8)
 // Slight battered wall below the dentil band. The diagonal window over
 // the projection faces the gap and walkway between the two buildings.
 f.pole(0,0,0,1.384,r+.084,0xa3a294,M.STONE,r+.043,16)
 f.pole(0,0,1.381,4.235,r-.016,0x676457,M.SHAKE,r-.016,16)
 for(let i=-4;i<4;i++){
  let q=f.sub(0,0,i*pi/4).sub(0,r)
  q.box(0,3.51,-.055,face+.028,4.233,.111,sage,M.SHAKE,29)
  molding(q,l,0,1.44,-.029,face+.143,pale)
  q.box(0,5.113,.057,face+.06,.232,.153,pearl,M.PLA)
  dentils(q,l,0,5.298,.072,face+.132,pale,.153)
  if(i>=-1&&i<=2){
   sash(q,0,3.255,.015,.902,2.196,1,pearl,l,1,0xa4a195)
   q.box(0,2.041,.08,1.153,.179,.129,pearl,M.PLA)
   if(l===2)for(let s of pair)q.box(s*.533,3.302,.079,.056,2.311,.141,pale,M.PLA)
  }
 }
 for(let [y,h,w,W,c,m] of [
  [5.271,.185,1.917,1.983,pale,M.PLA],
  [5.452,.105,2.134,2.181,ivory,M.PLA],
  [5.548,.369,2.209,1.793,slate,M.ROOF],
  [5.916,4.38,1.811,.035,slate,M.ROOF]
 ])f.pole(0,0,y,h,w,c,m,W,16)
 if(l){
  for(let j=0;j<8;j++){
   const a=j*pi/4
   f.pipe([1.811*cos(a),5.893,1.811*sin(a)],[0,10.294,0],.036,0x938778,M.METAL,.021,5)
  }
  f.pole(0,0,10.184,.624,.04,0x81755e,M.METAL,.009,6)
  f.ball(0,10.359,0,.081,0xa99a70,M.CHROME,.113)
 }
 const d=f.sub(0,0,.493).sub(0,1.787)
 skin(d,0,-.709,1.242,1.419,5.827,7.456,sage,M.SHAKE)
 profile(d,[[-.813,7.417],[0,8.172],[.813,7.417]],1.481,slate,sage,pearl,l)
 sash(d,0,6.824,0,.818,1.129,1,pale,l,1)
}
function signboard(f,l){
 // Fluted wooden posts and a shallow pitched cap above a second panel.
 for(let s of pair){
  const u=.574*s
  f.box(u,.914,0,.105,1.573,.114,ivory,M.PLANK)
  f.box(u,1.657,0,.16,.086,.15,pearl,M.PLANK)
  if(l===2)f.pole(u,0,1.695,.114,.065,pale,M.PLANK,.017,6)
  f.beam([0,1.902,0],[s*.688,1.668,0],.091,.153,pearl)
  f.b.tri(f.p(0,1.917,.033),f.p(0,1.683,.033),f.p(s*.568,1.683,.033),ivory)
 }
 f.box(0,1.363,0,1.082,.711,.114,ivory,M.PLA)
 f.box(0,.737,0,1.08,.412,.074,0x545042,M.PLANK)
 f.front(0,1.353,.068,.982,.593,0xad8056)
 f.front(0,1.353,.075,.961,.575,0xf3ead4)
 sign(f,0,1.396,.081,.862,.243,'Cowper Inn',0x6c3f30,'Serif',620,1)
 sign(f,0,1.192,.081,.615,.091,'PALO ALTO',0x84674a,'Serif',540,5)
 sign(f,0,.753,.046,.89,.123,'705   •   711',pearl,'Serif',540,4)
}
export function inn711(b,r,l,nav){
 const f=new Frame(b,527.642,316.079,half+.0122)
 const base=1.532,y=5.626
 if(nav){
  nav.rect(f,2.635,.384,3.707,.785,.128)
  nav.rect(f,-2.093,.437,3.979,1.021,.138)
  nav.rect(f,-.289,2.235,2.085,3.071,.105)
  nav.rect(f,-5.486,5.267,1.279,.231,.104)
  nav.rect(f,-6.156,-.717,2.261,2.039,.103)
  nav.rect(f,6.205,-3.377,.125,17.222,.117)
  return
 }
 skin(f,0,-8.068,8.997,16.125,0,base,0x949388,M.STUCCO)
 skin(f,0,-8.068,8.997,16.125,base,y+.102,sage,M.SHAKE)
 skin(f,-5.178,-10.897,1.632,10.345,0,y+.058,sage,M.SHAKE)
 skin(f,-6.61,-8.424,1.19,5.329,0,y+.079,sage,M.SHAKE)
 hipped(f.sub(-.643,-8.212),11.667,17.586,y+.01,10.311,slate,pearl,l,.549)
 hipped(f.sub(-4.446,-8.448),6.946,6.335,y+.018,9.124,slate,pearl,l,.345)
 chimney(f.sub(-1.936,-10.731),l,.664,.771,7.72,10.161,0x8b6951)
 const bay=f.sub(2.677,.762)
 skin(bay,0,-1.4,3.608,2.8,0,base,0x9c9c91,M.STUCCO)
 skin(bay,0,-1.4,3.608,2.8,base,5.492,sage,M.SHAKE)
 lining(bay,l,3.608,base,5.492,sage)
 for(let h of [base,5.173])molding(bay,l,0,h,0,3.814,pearl)
 dentils(bay,l,0,5.267,.072,3.824,pale,.142)
 profile(bay,[[-2.147,5.519],[0,8.035],[2.147,5.519]],6.372,slate,sage,pearl,l,M.SHAKE,M.ROOF,.391)
 for(let s of pair){
  bay.beam([0,7.911,.362],[s*2.126,5.406,.362],.206,.137,pearl,M.PLA)
  bay.beam([0,7.738,.332],[s*1.953,5.435,.332],.063,.101,pale,M.PLA)
 }
 bay.box(0,5.441,.226,4.133,.139,.417,ivory,M.PLA)
 sash(bay,0,3.234,.019,1.979,2.226,2,ivory,l,1,0xa8a99e)
 bay.box(0,2.037,.089,2.241,.164,.171,pale,M.PLA)
 sash(bay,0,6.346,.024,.963,1.331,1,ivory,l,1)
 bay.box(0,6.983,.054,1.101,.116,.123,pearl)
 // Recessed entry between the square bay and the corner tower.
 const door=f.sub(-.307,.019)
 skin(door,0,.581,2.686,1.203,.039,base,0xa9a693,M.STONE)
 door.box(0,base,.582,2.774,.111,1.237,oak,M.PLANK)
 hipped(door.sub(-.787,-.046),4.937,3.537,4.862,5.617,slate,pale,l,.318)
 door.box(-.664,4.713,1.433,4.304,.248,.222,pale,M.PLA)
 molding(door,l,-.612,4.777,1.507,4.271,pearl)
 for(let s of pair){
  lathe(door,1.071*s,1.077,base+.033,3.115,.148,pearl,l)
  door.box(s*.772,base+1.214,.091,.091,2.449,.179,pale,M.PLA)
  sconce(door,.761*s,base+1.739,.093,l)
 }
 transomDoor(door,0,base+.042,0x774132,ivory,l,0)
 sash(door,0,4.057,0,1.258,.381,1,pearl,l,-4,0x8a877e,false)
 sign(door,0,base+1.743,.164,.377,.151,'711',0xd4ba87,'Serif',620,6)
 stairs(door.sub(0,1.134),l,1.717,base+.063,2.596,9,true)
 // Dormer cut into the slope, above the porch.
 craftsmen(f.sub(-.429,-.703),l,2.092,2,sage,6.658,7.803)
 tourneyTurret(f.sub(-3.861,-1.007),l)
 // Former side porch, retained as an enclosed link.
 const wing=f.sub(-5.617,-.449)
 skin(wing,0,-1.725,2.329,3.467,.021,base,0xa69e88,M.PEBBLE)
 skin(wing,0,-1.725,2.329,3.467,base,4.114,sage,M.SHAKE)
 hipped(wing.sub(0,-1.863),3.214,4.678,4.083,5.185,slate,pale,l,.247)
 sash(wing,0,2.819,.013,1.891,1.896,3,pale,l,1)
 for(let x of [-.882,-2.516])sash(wing.sub(-1.179,x,half),0,2.82,0,1.211,1.893,2,ivory,l)
 const s=f.sub(4.508,0,-half)
 const north=f.sub(-5.994,0,half)
 for(let q of [s,north]){
  let right=q===s
  for(let u of right?[1.517,4.181,7.718,10.327,13.734]:[6.93,9.677,12.357,14.929]){
   const t=q.sub(right?u:-u,right||u>11?0:1.211)
   sash(t,0,3.397,0,1.377,1.837,2,pale,l,1)
   sash(t,0,.864,0,1.137,.654,2,pale,l,0)
  }
  const e=q.sub(right?8.043:-10.921,.013)
  let w=right?16.079:10.311
  molding(e,l,0,base,0,w,pale)
  dentils(e,l,0,5.327,.007,w,pale,.179)
  lining(e,l,w,base,5.277,sage)
  downspout(e,w*.472,.067,5.351,ivory,l,.456)
 }
 const back=f.sub(0,-16.138,pi)
 for(let x of [-3.023,1.713,4.333])sash(back,x,3.066,0,1.671,1.803,2,ivory,l,1)
 transomDoor(back,-.061,.628,redwood,pale,l)
 // Two redwoods stand on either side of a straight, narrow concrete path.
 pave(f.sub(-.288,3.495),1.692,3.19,.145,0xa7937f,M.CONCRETE,2)
 const R=rng(711.88)
 for(let k of pair){
  let q=door.sub(k*2.899,3.462)
  q.pole(0,0,.117,.035,k===1?1.992:1.831,0x795135,M.SOIL,k===1?1.992:1.831,18)
  if(l){
   let pot=door.sub(k*1.083,3.861)
   pot.pole(0,0,.129,.368,.144,0x4d9088,M.PLA,.216,10)
   pot.pole(0,0,.482,.057,.241,0x488279,M.PLA,.233,10)
   bush(pot,0,.514,0,.294,.403,0x6a8637,R,l,0xf0c76f)
   for(let j=0;j<7;j++){
    const a=j*.831+R(),d=R.b(.872,1.922)
    q.ball(cos(a)*d,.172,sin(a)*d,R.b(.082,.176),R.pick([0x887864,0xaaa290,0x846448]),M.PEBBLE,.064,.121,5)
   }
  }
 }
 signboard(f.sub(-5.486,5.267),l)
 border(f.sub(-5.533,5.582),l,1.489,.692,.774,0x546535,0xefd9a3,711)
 border(f.sub(-4.741,1.793),l,3.027,1.322,1.056,0x836736,0xda8d51,715)
 border(f.sub(2.117,1.576),l,1.665,.898,.714,0x749443,0,717)
 gardenTree(f,-5.59,1.512,2.729,1.106,0xb55d32,719,l)
 pave(f.sub(-7.73,-14.018),1.347,20.861,.146,0x9d886a,M.STONE,21)
 const fence=f.sub(6.205,-3.377,-half)
 if(l)for(let i=0;i<8;i++)curbGate(fence.sub((i-3.5)*2.153,0),l,2.153,1.433,0x86563e)
 else fence.box(0,.858,0,17.222,1.427,.163,0x86563e,M.PLANK,31)
}

