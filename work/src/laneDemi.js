import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,round,ceil,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,pane,door} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {oak,aged,walls,sash,lantern,menu,cups,pendants,bottle} from './laneDetails.js'

import {display} from './laneGlass.js'

// 401/407 Lytton at Waverley. The upper windows and curving bay predate
// both restaurants. The two kitchens open onto a fenced service court.
const zinc=0xaeb2b8,dove=0xc9cacc,cloud=0xe8e7e3,matt=0x444347,
 fog=0x8d8e8c,ash=0x565353,brass=0xa67943,honey=0xa9714a,cedar=0x79543a,
 teak=0x826346,ginger=0xd6a16f,cream=0xf6eedc
function ikeType(){
 return pic('lanes-ike401',767,81,(g,w,h)=>{
  let write=(x,y,color)=>textFit(g,"IKE’S LOVE & SANDWICHES",w/2+x,39+y,w-31,51,'Sans',926,color,-2.3,true)
  for(let [radius,color,offset] of [[11,"#472658",3],[6,"#9ac558",0]]){
   for(let j=0;j<20;j++)write(cos(j*TAU/20)*radius,sin(j*TAU/20)*radius+offset,color)
  }
  write(0,0,"#fffcdb")
 })
}
function sandwiches(f,l){
 // Corner bay. A line of square stucco columns just past the traffic lights.
 let q=f.sub(3.081,-1.173)
 room(q,5.716,3.566,6.661,cream,0xc29868,0x514842,.17)
 q.box(0,.114,.572,6.079,.121,1.453,0xaa684d,M.BRICKWALK)
 glazing(q,-1.442,2.751,.191,3.573,2,matt,l,.009,2.394,.069,.55)
 entry(q,.635,.029,1.434,3.573,0x3b4a47,l,'',false,2.414,.181)
 glazing(q,2.138,1.515,.189,3.573,1,matt,l,.017,2.388)
 q.box(0,2.494,.066,5.633,.177,.152,0xdbcdaa,M.METAL)
 sign(q,.63,2.508,.156,.442,.147,'401',iron,'Sans',651,5)
 for(let x of [.177,3.019,4.846,6.068]){
  let w=x>6?.343:x<1?.418:.248
  f.box(x,1.823,-.164,w,3.526,.433,dove,M.STUCCO)
  f.box(x,.218,-.147,w+.018,.143,.419,zinc,M.STONE)
 }
 // Fixed side pane looking across the corner entry, behind the lantern.
 let p=f.sub(.119,-.944,pi/2)
 pane(p,0,1.019,.165,3.569,1,ash,23,l,.006,2.411,.063,0xa49477)
 f.box(3.138,3.932,-.313,6.319,.79,.634,dove,M.STUCCO)
 f.box(3.173,3.51,.027,6.276,.054,.132,cloud,M.STUCCO)
 sign(f,3.102,3.941,.096,5.932,.638,ikeType(),0xffffff)
 f.box(6.397,1.879,-.659,.537,3.749,1.462,dove,M.STUCCO)
 if(!l)return
 lantern(p,.808,2.556,.376,l)
 f.box(5.248,3.013,-1.11,1.01,.677,.482,0xc1bfba,M.METAL)
 for(let j=0;j<5;j++)f.box(5.248,2.799+j*.086,-.855,.832,.026,.025,ash,M.METAL)
 let R=rng(401)
 counter(q.sub(-.068,-3.096),4.258,1.088,.877,0x363537,0xc3926a,M.MATTE,.178)
 q.front(-.37,.774,-2.633,1.011,.593,0xbd915d,M.FABRIC)
 sign(q,-.382,.759,-2.618,.793,.332,'PICK UP',aged,'Narrow',773,2)
 tablet(q,.324,-2.859,1.151,l)
 tracklights(q,0,-1.178,3.378,4.266,4,l)
 for(let j=-1;j<=1;j++){
  let x=j*1.562
  q.box(x,2.549,-4.35,1.509,1.276,.167,0x282631,M.METAL)
  sign(q,x,2.981,-4.236,1.288,.174,['JIM HARBAUGH','MAYFIELD','KERMIT'][j+1],j===0?0x9ed578:0xffd29e,'Narrow',700,5)
  if(l===2)for(let i=0;i<8;i++){
   let u=R.b(.614,.982)
   q.front(x-.613+u/2,2.755-i*.097,-4.247,u,.031,0xf0e4ce,M.MATTE)
   q.front(x+.545,2.755-i*.097,-4.24,.114,.039,0xf7be79,M.MATTE)
  }
  for(let i=0;i<(l===2?9:4);i++){
   let u=x+R.b(-.466,.442),v=-2.976+R.b(-.231,.167)
   q.box(u,1.23,v,.163,.266,.063,R.pick([0xc74d2d,0xb97b35,0x90a361,0xd9b85d]),M.FABRIC)
  }
 }
 for(let x of [-2.354,2.475]){
  let v=q.sub(x,-1.079)
  v.box(0,.97,0,.544,.078,1.762,0xbf986e,M.PLANK)
  for(let s of [-1,1])v.box(0,.547,s*.673,.11,.827,.091,iron,M.METAL)
  pendants(v,l,0,0,2.588,3.56,.414,1,0x423f42)
  cups(v,l,.067,1.011,.157)
 }
 counter(q.sub(2.414,-2.576),.705,1.52,.779,0x765033,0x997552)
 for(let i=0;i<3;i++)q.box(2.422,.582+i*.313,-2.067,.697,.067,.317,0x452d23,M.PLANK)
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)q.box(2.185+i*.164,.707+j*.315,-2.105,.145,.229,.144,R.pick([0xc04f35,0xa7a55b,0x376f9c]),M.MATTE)
}
function star(v,l,R){
 v.pole(0,0,2.591,.944,.016,iron,M.METAL)
 v.ball(0,2.526,0,.134,0xffdfab,M.GLOW,.161,.132,7)
 if(l===2)for(let i=0;i<18;i++){
  let q=v.sub(0,0,i*2.4)
  let y=R.b(-.194,.228),d=R.b(.168,.285)
  q.pipe([0,2.536,0],[d,y+2.536,0],.009,brass,M.METAL,.008,5)
  q.ball(d,y+2.536,0,.039,0xffedce,M.GLOW,.048,.046,4)
 }
}
function demi(f,l){
 let d=f.sub(12.171,-.468)
 let v=display(d,l,0,6.126,3.539,-2.241,1.283,407,{
  depth:.178,trim:teak,wall:0xfaf0dc,lower:ash,cross:2.733,coating:.567,
  frame:dove,sill:.694,paving:0x796451,ceiling:cream,spacing:1.65,d:5.591,beam:.072
 })
 f.box(12.203,3.811,-.296,6.937,.974,.574,dove,M.STUCCO)
 for(let x of [8.911,15.479]){
  f.box(x,1.801,-.389,.421,3.557,.786,dove,M.STUCCO)
  f.box(x,.239,-.373,.449,.185,.847,0x9f9f9e,M.STONE)
 }
 f.box(10.766,3.702,.086,2.779,.555,.234,0x5e463d,M.PLANK)
 sign(f,10.766,3.717,.221,2.135,.402,'DEMI',0xffefcf,'Fraunces',473,10)
 if(!l)return
 menu(f,8.839,1.521,.115,.393,.569,'YOSHOKU',l,matt,0x574133,paper)
 let R=rng(407)
 let u=v.sub(.784,-.449)
 u.box(0,.533,0,4.464,.316,.586,0x655144,M.PLANK)
 u.box(0,.685,.014,4.406,.162,.482,0x4a4143,M.FABRIC)
 u.box(0,.892,.227,4.419,.561,.112,0x353344,M.FABRIC)
 for(let j=0;j<3;j++){
  let x=(j-1)*1.449
  u.box(x,.536,-.653,.094,.73,.111,iron,M.METAL)
  u.box(x,.185,-.655,.466,.057,.474,matt,M.METAL)
  u.box(x,.916,-.664,.878,.072,.732,ginger,M.PLANK)
  chair(u.sub(x,-1.261,0,.169),l,0xc6ac87,0x513928)
  if(l===2){
   cups(u,l,x-.209,.956,-.811,cream)
   cups(u,l,x+.234,.953,-.534,cream)
   u.box(x,.962,-.664,.287,.011,.342,cream,M.FABRIC)
   u.pole(x+.308,-.706,.955,.167,.044,0x97946f,M.GLASS,.034)
   u.ball(x+.308,1.175,-.706,.077,0x54724a,M.MATTE,.116,.071)
  }
 }
 for(let s of [-1,1])star(v.sub(.503+s*1.266,-1.294),l,R)
 for(let x of [-2.17,-1.015,.136,1.27,2.431]){
  v.box(x,1.971,-5.506,.821,1.465,.079,oak,M.PLANK)
  v.front(x,1.971,-5.451,.761,1.336,0xd3d0be,M.FABRIC)
  v.beam([x-.314,2.433,-5.41],[x+.221,1.759,-5.414],.023,.031,x<0?0x9e6b46:0x47515c,M.MATTE)
 }
 counter(v.sub(-.338,-4.537),4.975,1.2,.562,0x90654a,ginger)
 tracklights(v,0,-4.167,3.39,4.724,5,l,matt)
 for(let j=-3;j<=3;j++)bottle(v,l,j*.479,1.249,-4.529,R.pick([0x574339,0x58634b,0x56513e]),.049,.354)
}

function balusters(q,l,w){
 q.box(0,4.354,0,w,.063,.066,ash,M.METAL)
 q.box(0,5.236,0,w,.069,.076,ash,M.METAL)
 let n=round(w/(l?.143:.446))
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*w,k=j%7?.025:.047
  q.box(x,4.781,0,k,.915,k,ash,M.METAL)
  if(l===2&&j%2===0)q.box(x,5.098,0,.071,.091,.069,ash,M.METAL)
 }
}
function upper(q,l,w,holes,t=8.052,c=zinc){
 let a=holes.map(x=>typeof x==='number'?[x,1.098,5.069,6.998]:x)
 walls(q,-w/2,w/2,4.164,t,a,c)
 for(let [x,W,y,Y] of a){
  sash(q,l,x,W,y,Y,cloud,cloud,1,.47*(Y-y)+y,.14,.068,0xaca9a1)
  if(l){
   q.box(x,Y+.071,.033,W+.189,.139,.134,cloud,M.STUCCO)
   for(let s of [-1,1])q.box(x+s*(W*.5+.047),(y+Y)*.5,.032,.107,Y-y,.144,cloud,M.STUCCO)
  }
 }
 q.box(0,t,.023,w+.027,.096,.118,fog,M.METAL)
}
function side(q,l){
 let v=q.sub(0,-6.967,pi/2)
 walls(v,-6.975,5.58,.096,4.229,[[-5.711,1.677,.797,2.652],[-2.713,1.465,.779,2.687],[.223,1.564,1.213,3.263],[3.147,1.677,1.233,3.237]],zinc)
 for(let x of [-5.711,-2.713])sash(v,l,x,x<-5?1.677:1.465,x<-5?.797:.779,x<-5?2.652:2.687,dove,cloud,2,1.81)
 for(let [x,w,y,Y] of [[.223,1.564,1.213,3.263],[3.147,1.677,1.233,3.237]])sash(v,l,x,w,y,Y,dove,matt,2,0,.159,.072,0xa4917a)
 upper(v.sub(-3.473,0),l,7.014,[-2.199,0,2.349],7.838)
 upper(v.sub(3.504,0),l,6.943,[[2.355,1.242,4.91,7.011]],8.093,dove)
 // Shallow three-sided projection to Waverley.
 let a=v.sub(1.914,.22)
 a.box(0,5.948,-.216,2.74,3.614,.624,zinc,M.STUCCO)
 let u=a.sub(0,.398)
 for(let [x,z,w,ang] of [[0,0,1.421,0],[1.108,-.251,.966,-.603],[-1.108,-.251,.966,.603]]){
  let t=u.sub(x,z,ang)
  t.box(0,6.106,-.108,w+.049,3.714,.21,zinc,M.STUCCO)
  t.box(0,5.995,.046,w-.04,2.022,.118,cloud,M.PLANK)
  pane(t,0,w-.193,5.113,6.889,1,cloud,23,l,.125,5.962,.064,0x999789)
  t.box(0,7.909,.017,w+.067,.118,.317,fog,M.METAL)
 }
 let w=q.sub(8.964,-10.436,pi)
 w.box(-3.518,2.187,-.103,6.57,4.21,.173,zinc,M.STUCCO)
 w.box(1.498,2.199,-.114,3.067,4.213,.177,zinc,M.STUCCO)
 for(let p of [w.sub(-3.418,0),w.sub(.943,0)])door(p,0,.04,1.101,2.356,cloud,l,'',false,23,false,1.989)
 upper(w.sub(-2.253,0),l,8.901,[-3.197,-.667,1.443,3.218],7.977)
 for(let [x,z,w,a] of [[3.382,-13.916,6.805,pi],[6.796,-12.183,3.526,-pi/2],[15.613,-5.219,10.455,-pi/2]]){
  let p=q.sub(x,z,a)
  p.box(0,2.204,-.089,w,4.312,.147,zinc,M.STUCCO)
  upper(p,l,w,w>8?[-3.584,-1.108,1.282,3.427]:w>6?[-2.263,.357,2.318]:[0],7.932)
 }
}
function courtyard(q,l){
 let p=q.sub(11.652,-13.627,pi)
 p.box(0,.092,0,9.744,.127,6.599,0x9b6954,M.BRICKWALK)
 for(let [x,z,w,a] of [[0,3.294,9.877,0],[-4.918,0,6.567,pi/2],[4.898,1.781,3.116,pi/2]]){
  let f=p.sub(x,z,a)
  f.box(0,1.026,0,w,1.716,.104,cedar,M.PLANK)
  f.box(0,1.921,0,w+.076,.09,.165,honey,M.PLANK)
  let n=ceil(w/2)
  for(let j=0;j<=n;j++)f.box(w*(j/n-.5),1.071,.051,.107,1.957,.149,0x74523c,M.PLANK)
 }
 if(!l)return
 let R=rng(412)
 p.box(.318,1.259,-2.909,1.136,2.172,.593,fog,M.METAL)
 for(let j=-1;j<=1;j++)p.box(.317+j*.359,1.253,-2.601,.321,2.055,.038,0xa0a3a0,M.METAL)
 for(let x of [-4.02,-2.566,2.559,4.073])pots(p,x,2.591,R,l,1.486)
 for(let j=-2;j<=2;j++)bush(p,-4.212,.188,j*.877,.716,1.421,0x476744,R,l)
}
function corner(b,row,l){
 let f=new Frame(b,351.157,-153.783,.0066)
 sandwiches(f,l)
 demi(f,l)
 side(f,l)
 f.box(7.663,2.143,-.911,2.042,4.151,1.065,dove,M.STUCCO)
 f.box(7.662,3.761,-.188,2.022,1.097,.435,dove,M.STUCCO)
 door(f,7.666,-.31,1.449,2.997,ash,l,'',false,23,false,.684)
 f.box(7.657,.132,-.13,2.155,.126,.822,0x9c6047,M.BRICKWALK)
 upper(f.sub(7.809,0),l,15.628,[-6.478,-4.496,-2.492,-.16,1.948,4.213,6.493],8.098,dove)
 // South and west runs share one corner and do not overlap.
 f.box(7.503,4.196,.515,16.942,.198,1.629,dove,M.STUCCO)
 f.box(-.468,4.191,-1.441,1.012,.193,2.284,dove,M.STUCCO)
 f.box(7.855,4.205,-5.301,15.467,.164,10.214,0x969b9d,M.CONCRETE)
 f.box(3.392,4.194,-12.084,6.667,.165,3.471,0x9c9c9c,M.CONCRETE)
 for(let [x,z,w,a] of [[7.516,1.239,16.865,0],[-.915,-.674,3.843,pi/2],[15.938,.583,1.391,pi/2],[-.369,-2.538,1.097,0]])balusters(f.sub(x,z,a),l,w)
 for(let [x,z,w,d] of [[7.811,-5.241,15.606,10.437],[3.409,-12.21,6.792,3.54]]){
  f.box(x,w<8?7.58:7.679,z,w,.211,d,0xa4a29d,M.GRAVEL)
 }
 if(l){
  f.box(8.081,8.113,-6.378,1.679,.931,2.317,fog,M.METAL)
  f.box(8.081,8.613,-6.378,1.727,.124,2.379,dove,M.METAL)
  for(let x of [7.1,10.671,14.187])f.pole(x,-7.977,7.717,1.036,.13,ash,M.METAL)
  let v=f.sub(8.142,.733)
  for(let i=0;i<8;i++)v.pole((i-3.6)*2.069,0,4.044,.061,.084,0xffdba7,M.GLOW)
  lantern(f,8.455,2.59,.067,l)
 }
 f.box(12.182,.087,-.39,6.774,.157,1.082,0xab6a4d,M.BRICKWALK)
 f.box(7.773,.074,.638,16.289,.146,1.444,0xa86a4d,M.BRICKWALK)
 f.box(-.729,.069,-6.628,1.593,.139,15.999,0xada28f,M.CONCRETE)
 courtyard(f,l)
}
export const duo={57571:corner}
export function duoBlocks(g,r){
 if(r[0]!==57571)return false
 const q=new Frame(null,351.157,-153.783,.0066)
 g.rect(q,3.081,-5.814,6.199,9.504)
 g.rect(q,7.436,-5.284,2.398,10.588)
 g.rect(q,12.17,-5.407,6.931,10.171)
 g.rect(q,3.415,-12.003,6.827,3.83)
 g.rect(q,11.652,-13.627,9.891,6.649)
 for(let x of [.177,3.019,4.846,6.068,8.911,15.479])g.rect(q,x,-.203,x===.177?.422:.315,.519)
 return true
}
