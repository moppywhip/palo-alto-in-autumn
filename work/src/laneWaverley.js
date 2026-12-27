import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,min,round,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {bronze,paper,shell,reveal,pane,door,blade} from './millwork.js'
import {counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,sash,balcony,lantern,menu,cups,pendants,bottleRack} from './laneDetails.js'

import {display,suspended} from './laneGlass.js'

import {mix,clamp} from './palette.js'
import {missionSlope} from './laneTiles.js'
// Narrow town lots on the west side of Waverley. South is -X locally.
const offwhite=0xece1c9,clapboard=0xad8f70,dark=0x523323,panels=0x84664b
const foundation=0x695244,scarlet=0x883d38,lintel=0x3e4137,roof=0x65534c
const porch=.969,lip=328.003,foot=329.744,north=49.397,south=51.533
const X=324.582,Z=50.695
const facing=(b,x,z)=>new Frame(b,x,z,-pi/2)
export function deckerGrade(x,z){
 if(x<X||x>foot+.079||z<45.551||z>52.133)return null
 if(x<=lip+.044)return porch
 if(z>=north&&z<=south)return mix(.138,porch,clamp((foot+.158-x)/(foot-lip)))
 return null
}
function deckerWindow(q,l,w,b,t,n=1){
 pane(q,0,w,b,t,n,dark,23,l,.023,b+(t-b)*.684,.052,0xb6a99c)
 q.box(0,b-.014,.063,w+.208,.088,.313,offwhite,M.PLANK,29)
 q.box(0,t+.02,.042,w+.167,.127,.273,offwhite,M.PLANK,29)
 for(let s of [-1,1])q.box(s*(w/2+.031),(t+b)/2,.014,.089,t-b,.286,offwhite,M.PLANK,29)
 if(l){
  q.box(0,t+.101,.114,w+.246,.063,.17,offwhite,M.PLANK)
  q.front(0,b-.121,.052,w+.149,.057,0x89745f,M.PLANK)
 }
}
function cone(f,l){
 // The soffit flares outward, then a curved dark shingled hat rather
 // than a straight pyramid. Rings wrap continuously around the turret.
 const n=l?32:18
 for(let [h,w,H,W,c,m] of [
  [.123,2.521,1.016,2.478,foundation,M.STONE],[1.016,2.515,1.182,2.493,offwhite],
  [1.177,2.451,4.047,2.408,clapboard,M.CLAP],[4.047,2.439,4.182,2.449,offwhite],
  [4.182,2.412,5.217,2.229,panels,M.SHAKE],[5.217,2.264,5.296,2.281,0xc2a682],
  [5.293,2.208,9.067,2.169,clapboard,M.SHAKE],[9.066,2.269,9.233,2.307,offwhite],
  [9.206,2.309,9.356,2.45,panels],[9.357,2.492,9.475,2.724,offwhite],
  [9.472,2.782,9.594,2.774,clapboard],[9.591,2.864,9.682,2.882,offwhite],
  [9.682,2.872,10.106,2.056,roof,M.ROOF],[10.102,2.056,10.618,1.312,0x574a46,M.ROOF],
  [10.618,1.312,11.197,.654,0x514846,M.ROOF],[11.197,.654,11.881,.089,0x625049,M.ROOF]
 ])f.pole(0,0,h,H-h,w,c,m??M.PLANK,W,n,false)
 f.ball(0,11.888,0,.137,bronze,M.CHROME)
 f.pole(0,0,11.934,.613,.046,bronze,M.METAL,.018,6)
 if(l)for(let j=0;j<19;j++){
  let h=5.32+j*.192,r=2.23-j*.00217
  f.pole(0,0,h,.023,r,0x9a7e5e,M.PLANK,r-.015,n,false)
 }
 for(let j=-2;j<=1;j++){
  let q=f.sub(0,0,j*pi/4)
  let z=2.221
  deckerWindow(q.sub(0,z),l,.968,6.19,8.069)
  if(j!==1)deckerWindow(q.sub(0,2.465),l,1.102,1.781,3.835)
 }
}
// Small inventory in the warm right-hand window. Tags, vases, wrapping,
// bowls and book spines are colored independently of the window frame.
function gifts(q,l){
 let R=rng(510)
 let colors=[0xa8603a,0x385c4c,0xedc38c,0x8b764a,0x96454b,0xe8d8be,0x66506a]
 let v=q.sub(.914,-.83)
 pendants(q,l,.487,-1.113,3.158,3.919,2.116,3,0xd6a669,dark)
 if(!l)return
 for(let x of [-1.256,1.256]){
  v.box(x,1.872,0,.077,1.816,.392,dark,M.PLANK)
 }
 for(let j=0;j<3;j++){
  let h=1.251+j*.552
  v.box(0,h-.054,0,2.711,.084,.445,0x9c7045,M.PLANK)
  for(let i=0;i<6;i++){
   let x=(i-2.5)*.378,h1=R.b(.146,.39),c=R.pick(colors)
   if((i*j+j+i)%3===0){
    v.pole(x,0,h,.141,.087,c,M.MATTE,.124,10)
    v.pole(x,0,h+.127,.155,.125,c,M.MATTE,.054,10)
    v.pole(x,0,h+.267,.101,.052,c,M.MATTE,.071,9)
   }else{
    v.box(x,h+.5*h1,0,.302,h1,.263,c,M.FABRIC)
    v.box(x,h+.506*h1,.012,.033,h1+.016,.271,paper,M.MATTE)
    v.box(x,h+.761*h1,.013,.311,.033,.271,paper,M.MATTE)
   }
  }
 }
 for(let s of [-1,1]){
  let q0=q.sub(s*1.966,-4.194)
  for(let j=0;j<4;j++){
   let h=1.254+j*.477
   q0.box(0,h,0,1.527,.083,.39,dark,M.PLANK)
   if(l===2)for(let i=0;i<12;i++)q0.box((i-5.5)*.111,h+.221,0,.102,R.b(.202,.377),.219,R.pick(colors),M.MATTE)
  }
 }
}
function porchColumn(f,l){
 f.box(0,1.419,0,.476,.986,.471,panels,M.SHAKE)
 f.box(0,1.882,0,.544,.111,.544,offwhite,M.PLANK)
 f.pole(0,0,1.907,1.89,.132,offwhite,M.PLANK,.104,10)
 for(let h of [1.967,3.679,3.784])f.pole(0,0,h,.077,.171,offwhite,M.PLANK,.16,10)
 f.box(0,3.897,0,.351,.183,.351,offwhite,M.PLANK)
}
function landing(q,l){
 let x=1.768,d=lip-X
 q.box(x,porch/2,d*.5,6.889,porch,d,foundation,M.BRICK)
 q.box(x,porch-.083,d*.5,6.934,.137,d+.041,0x9a624d,M.PLANK)
 for(let u of [-1.336,1.527,4.977])porchColumn(q.sub(u,d-.234),l)
 for(let [x,z,a,w] of [[3.264,d-.101,0,3.526],[5.023,d*.5,-pi/2,d]]){
  let f=q.sub(x,z,a)
  f.box(0,1.43,0,w,.891,.188,panels,M.SHAKE)
  f.box(0,1.887,0,w,.091,.253,offwhite,M.PLANK)
  f.box(0,1.071,0,w,.059,.236,offwhite,M.PLANK)
  if(l)for(let i=0;i<round(w/.298);i++)f.front(-w/2+.149+i*.298,1.469,.102,.026,.71,0x715b43,M.PLANK)
 }
 let f=q.sub(.235,d)
 const run=foot-lip,w=south-north
 for(let i=0;i<5;i++){
  let h=.141+(porch-.141)*(i+1)/5,z=run*(1-(i+.5)/5)
  f.box(0,h/2,z,w,h,run/5+.002,0x865546,M.BRICKWALK,29)
  f.box(0,h-.026,z+run/10,w+.069,.057,.083,0xb27a60,M.PLANK,29)
 }
 for(let s of [-1,1]){
  let x=s*(w/2+.067)
  f.beam([x,.231,run],[x,1.011,0],.185,.116,panels,M.PLANK)
  f.beam([x,1.086,run],[x,1.925,0],.089,.147,offwhite,M.PLANK)
  for(let i=0;i<=10;i++){
   if(!l&&i%5)continue
   let p=f.sub(x,run*(1-i/10),0,.821*i/10)
   p.box(0,.645,0,i? .048:.183,1.021,i?.059:.179,offwhite,M.PLANK)
   if(!i)p.box(0,1.161,0,.231,.114,.221,offwhite,M.PLANK)
  }
 }
 // A shallow pitch over the veranda.
 let roofLine=d+.234
 q.b.quad(q.p(-1.725,4.221,roofLine),q.p(5.426,4.221,roofLine),q.p(5.426,5.031,-.204),q.p(-1.725,5.031,-.204),roof,M.ROOF)
 q.box(1.841,4.143,roofLine-.111,7.228,.23,.226,offwhite,M.PLANK)
 q.box(1.841,4.007,roofLine/2,7.203,.123,roofLine,0x9e835f,M.PLANK)
 for(let j=0;j<12;j++){
  let u=-1.677+j*.632
  q.beam([u,4.286,roofLine],[u,5.074,-.092],.053,.069,0x755a40,M.METAL)
 }
 let R=rng(5058)
 for(let [x,z] of [[-1.089,.756],[1.57,.661],[4.387,2.85]]){
  let p=q.sub(x,z,0,porch)
  pots(p,0,0,R,l,1.047,0xe1cf5b,.004)
 }
 if(l){
  let blade=q.sub(3.277,d-.131)
  blade.box(0,3.365,0,1.742,.821,.116,0x494634,M.PLANK)
  for(let x of [-.61,.61])blade.pole(x,0,3.705,.304,.014,bronze,M.METAL)
  sign(blade,0,3.441,.069,1.548,.32,'Five Ten',paper,'Fraunces',439,1)
  sign(blade,0,3.137,.069,.924,.156,'GIFTS',0xe8c08b,'Sans',476,8)
  lantern(q,.172,3.538,2.241,l,.341)
 }
}
function roofHouse(a,l){
 let w=11.491,b=6.007,h=9.042,d=21.789
 for(let s of [-1,1]){
  let x=s*w/2,y=5.51*s
  a.b.quad(a.p(x,b,.415),a.p(0,h,.415),a.p(0,h,-d+.602),a.p(x,b,-d+.602),roof,M.SHAKE,[s*.466,.885,0])
  a.beam([x,b,.421],[0,h,.421],.217,.217,offwhite,M.PLANK)
  a.beam([y,b-.009,.613],[0,h-.178,.613],.137,.168,panels,M.PLANK)
  a.box(x,b-.072,-d/2+.533,.162,.201,d,offwhite,M.PLANK)
  if(l===2)for(let i=0;i<28;i++){
   let t=i/28
   a.box(x*(1-t),b+(h-b)*t+.014,-d/2+.511,.097,.035,d,0x534037,M.SHAKE)
  }
 }
 a.box(0,h,-d/2+.527,.179,.142,d,0x766256,M.PLANK)
 for(let p of [a.sub(0,.018),a.sub(0,-20.501,pi)])p.b.tri(p.p(-5.702,b-.067,0),p.p(5.702,b-.067,0),p.p(0,h,0),clapboard,M.SHAKE)
 for(let s of [-1,1]){
  let v=a.sub(s*.729,.056)
  v.arch(0,5.606,.011,1.119,1.668,offwhite,M.PLANK)
  v.arch(0,5.687,.043,.936,1.491,0x5a5551,M.GLASS)
  v.box(0,5.652,.058,1.279,.084,.194,offwhite,M.PLANK)
  v.box(0,6.74,.068,.931,.044,.049,panels,M.PLANK)
  v.box(0,6.274,.071,.036,1.132,.03,panels,M.PLANK)
 }
 for(let j=0;j<2;j++)for(let s of [-1,1])a.sub(s*5.675,-7.435-j*4.239,-s*pi/2).box(0,7.695,-2.271,1.142,.102,1.367,0x818782,M.GLASS)
}
function decker(b,r,l){
 let a=facing(b,X,Z)
 const panelDepth=20.495
 a.box(0,3.092,-panelDepth/2,10.498,6.172,panelDepth,clapboard,M.CLAP,62)
 a.box(0,.501,-panelDepth/2,10.543,.943,panelDepth,foundation,M.BRICK,30)
 for(let s of [-1,1]){
  let q=a.sub(s*5.275,-panelDepth/2,-s*pi/2)
  for(let [x,w] of [[-7.497,1.224],[-4.087,1.021],[.325,1.677],[4.254,1.208],[7.613,1.398]]){
   deckerWindow(q.sub(x,0),l,w,1.989,3.741,w>1.4?2:1)
   if(x>0&&l)deckerWindow(q.sub(x,0),l,w*.813,4.324,5.736)
  }
  q.box(0,4.108,.009,panelDepth,.113,.141,offwhite,M.PLANK)
 }
 let back=a.sub(0,-panelDepth-.007,pi)
 for(let x of [-3.748,2.489])deckerWindow(back.sub(x,.023),l,1.155,1.947,3.655)
 door(back,-.53,.071,1.132,2.714,panels,l)
 // A short octagonal bay on the north elevation.
 let side=a.sub(6.113,-5.718,-pi/2)
 side.pole(0,0,.149,7.162,2.244,panels,M.SHAKE,2.261,8)
 side.pole(0,0,7.311,.144,2.433,offwhite,M.PLANK,2.4,8)
 for(let k of [-1,0,1])deckerWindow(side.sub(0,0,k*pi/4).sub(0,2.261),l,1.151,2.108,4.806)
 walls(a,-5.259,5.259,.131,6.194,[[1.702,4.854,porch,3.986]],clapboard,M.CLAP)
 let q=display(a,l,1.702,4.854,3.986,-1.493,1.178,'510',{step:porch,cross:3.292,sill:1.53,trim:offwhite,lower:panels,wall:0xd4b891,paving:0x9a6644,coating:.281,spacing:1.123})
 gifts(q,l)
 roofHouse(a,l)
 landing(a,l)
 cone(a.sub(-3.131,.466),l)
}
function deckerWalls(g){
 let q=facing(null,X,Z)
 g.rect(q,0,-10.242,10.511,20.493)
 g.rect(q,6.113,-5.718,4.541,4.611)
 let d=lip-X
 // Separate the raised, walkable porch from the lower sidewalk.
 g.rect(q,-3.067,.929,4.571,3.497,.043)
 g.wall(X,45.612,lip,45.612,.172)
 g.wall(X,52.168,lip,52.168,.181)
 g.wall(lip,45.612,lip,north,.173)
 g.wall(lip,south,lip,52.168,.137)
 for(let z of [north,south])g.wall(lip,z,foot,z,.109)
 for(let [x,z] of [[-1.089,.756],[1.57,.661],[4.387,2.85]])g.post(q,x,z,.264)
 return true
}

// Birge Clark's 1927 Hoffacker building, former Sport Shop and Toy
// World. Three uneven storefronts and the same eight little arcs, two
// types of balcony and two barred windows as the measured elevation.
const puff=0xf2ede3,grille=0x333838,slate=0x2d4668,blue=0x345984
function rail(q,l,w,y,d){
 q.box(0,y-.094,d/2,w,.157,d,0x55483c,M.PLANK)
 for(let t of [-1,0,1]){
  let x=t*(w-.231)/2
  q.box(x,y-.233,d*.483,.092,.143,d+.098,grille,M.METAL)
  q.beam([x,y-.523,0],[x,y-.171,d*.806],.082,.066,grille,M.METAL)
 }
 for(let [a,W] of [[q.sub(0,d),w],[q.sub(-w/2,d/2,pi/2),d],[q.sub(w/2,d/2,-pi/2),d]]){
  for(let h of [y+.061,y+.833])a.box(0,h,0,W+.072,.053,.063,grille,M.METAL)
  let n=l?round(W/.141):3
  for(let j=0;j<=n;j++){
   let t=W*(j/n-.5)
   a.box(t,y+.421,0,j===0||j===n?.049:.023,.851,.037,grille,M.METAL)
   if(l===2&&j<n&&!(j%3))a.ring(t,y+.516,.038,.046,.089,.012,grille,M.METAL,10,0,TAU)
  }
 }
}
function coveredWindow(q,l,w,h,number,doorOffset=0){
 // The blue leasing wrap remained in the most recent public image.
 let W=.952,u=w/2
 for(let [x,X] of [[-u,doorOffset-W/2],[doorOffset+W/2,u]]){
  let a=(x+X)/2,d=X-x
  if(d<.027)continue
  q.box(a,.31,0,d,.609,.09,0x3e6380,M.TILE)
  for(let j=0;j<4;j++)q.front(a,.167+.112*j,.058,d,.014,0x496578)
  q.front(a,(h+.612)/2,0,d,h-.611,blue,M.BLINDS)
  q.front(a,h-.342,.037,d,.548,0x31485b,M.GLASS)
  for(let j=0;j<=2;j++)q.box(x+d*j/2,(h+.553)*.5,.063,.046,h-.553,.072,grille,M.METAL)
  if(l){
   q.box(a,.594,.059,d,.079,.113,grille,M.METAL)
   q.box(a,h-.616,.062,d,.045,.056,grille,M.METAL)
   q.front(a,1.689,.062,d-.146,.935,0x3b618c,M.FABRIC)
   q.ring(a,1.688,.074,min(.376,d*.364),.416,.019,0x9badbf,M.MATTE,18,0,TAU)
   sign(q,a,1.71,.081,d*.777,.151,'FOR LEASE',0xdfebef,'Sans',568,6)
  }
 }
 let v=q.sub(doorOffset,.031)
 v.box(0,h/2,.022,W,h,.144,0x41403b,M.PLANK)
 v.front(0,1.407,.102,W-.129,2.073,0x3c5d7b,M.BLINDS)
 v.box(-.337,1.288,.174,.033,.486,.079,bronze,M.METAL)
 v.front(0,h-.22,.103,W-.081,.354,0x434948,M.GLASS)
 if(number)sign(v,0,h-.227,.112,.66,.198,number,paper,'Sans',552,8)
}
function hoffacker(b,r,l){
 let f=facing(b,329.873,63.272)
 shell(b,[r[0],2,6.125,0,[329.875,70.27,329.875,56.281,295.2,56.281,295.2,64.63,292.026,64.63,292.026,70.27]],l,puff,M.STUCCO,['E'])
 let bays=[[-6.998,-3.129,5.714,1.039,2.745],[-3.129,2.619,6.884,1.077,2.765],[2.619,6.991,5.402,1.087,2.784]]
 for(let [j,[A,B,y,h,d]] of bays.entries()){
  let w=B-A,x=(A+B)/2,q=f.sub(x,0)
  let W=[2.801,4.449,3.346][j],H=[2.723,3.022,2.849][j]
  walls(q,-w/2,w/2,.022,3.533,[[0,W,.147,j===0?H+.39:H]],puff)
  if(j===0){
   arcade(q,W,.149,H-.064,.48,3.166,.517,l,puff)
   coveredWindow(q.sub(0,-.519),l,W,3.068,'',.797)
  }else{
   let v=reveal(q,0,W,.148,H,.277,puff)
   coveredWindow(v,l,W,H,j===1?'526':'')
   if(j===2){
    for(let s of [-1,1])q.box(s*(W/2-.125),2.72,.062,.249,.327,.246,offwhite,M.STONE)
    q.box(0,H+.309,.059,3.398,.482,.223,offwhite,M.LIMESTONE)
    q.box(0,H+.316,.142,3.236,.341,.073,puff,M.LIMESTONE)
    q.box(0,H+.573,.134,3.562,.095,.244,offwhite,M.LIMESTONE)
    q.disk(0,H+.326,.226,.222,.222,puff,M.STONE,19)
   }
  }
  let win=j===0?[[0,1.249,3.756,5.087]]:j===1?[[-1.426,.648,3.893,5.433],[0,1.32,3.893,5.433],[1.426,.648,3.893,5.433]]:[[-.832,.647,3.895,5.061],[.832,.647,3.895,5.061]]
  walls(q,-w/2,w/2,3.533,y,win,puff)
  for(let [a,W,b,t] of win){
   sash(q,l,a,W,b,t,puff,grille,W>.96?2:1,b+(t-b)*.658,.178,.041,0x827469)
   if(j===2&&l){
    for(let s of [-1,-.5,0,.5,1])q.box(a+s*.352,(b+t)*.5,.166,.024,t-b+.217,.031,grille,M.METAL)
    for(let s of [-1,0,1]){
     q.box(a,(b+t)*.5+s*.552,.178,1.009,.038,.044,grille,M.METAL)
     for(let k of [-1,1])q.box(a+.391*k,(b+t)*.5+s*.552,.076,.039,.04,.213,grille,M.METAL)
    }
   }
  }
  if(j<2){
   let W=j===0?2.31:4.509
   rail(q,l,W,j===0?3.53:3.564,.749)
   if(j===0){
    for(let k of [-1,1])q.pole(k*1.31,.086,3.296,2.125,.021,grille,M.METAL)
    for(let k of [0,.069])q.box(0,5.279+k,.112,2.914,.036,.094,grille,M.METAL)
   }else{
    q.box(0,3.076,.302,4.619,.159,.599,0x7f663d,M.PLANK)
    let board=q.sub(0,.842)
    board.box(0,4.074,0,2.407,.589,.043,0xeeeae1,M.MATTE)
    sign(board,-.717,4.077,.032,.886,.383,'CM',0x34467f,'Sans',784,4)
    sign(board,.415,4.112,.032,1.129,.208,'FOR LEASE',0x31476e,'Sans',765,4)
    board.front(.426,3.921,.035,1.157,.048,0x5770a1)
   }
  }
  if(j===1)for(let i=0;i<8;i++){
   let arc=q.sub((i-3.5)*(w-.112)/8,.144)
   arcade(arc,(w-.164)/8,6.027,6.07,.292,6.716,.156,l,puff)
  }
  // Red clay coverage continues behind the shallow projecting façade.
  let tip=q.sub(0,.436)
  missionSlope(tip,l,w+.131,y-.054,d,h,0,0,0xae5b39,0x6b3326)
  q.box(0,y-.148,.144,w+.109,.137,.605,0xc8b68f,M.LIMESTONE)
  q.box(0,y-.259,.056,w,.093,.111,puff,M.STUCCO)
  q.box(0,y+h-.684,-d+.158,w,1.311,.393,puff,M.STUCCO)
  for(let s of [-1,1]){
   let a=s*w/2
   b.tri(q.p(a,y,.015),q.p(a,y,-d+.441),q.p(a,y+h,-d+.441),puff,M.STUCCO)
  }
 }
 f.box(-5.802,6.856,-2.114,.479,1.846,.488,puff,M.STUCCO)
 f.box(-5.802,7.752,-2.114,.596,.111,.597,offwhite,M.LIMESTONE)
 if(l){
  let q=f.sub(-3.433,.198)
  q.box(0,.956,0,.416,1.594,.341,0x2f3934,M.METAL)
  q.front(0,1.392,.176,.283,.331,0x34493f,M.GLASS)
  sign(q,0,1.632,.184,.237,.131,'P',paper,'Sans',688,1)
 }
}

const teal=0x203e51,cedar=0xa06843,terra=0xdccbb2,brass=0xb07e45
function ethelBar(q,l){
 // Brass below a softly rounded arch and a bright terrazzo counter.
 let a=q.sub(-.536,-5.824)
 a.box(0,2.081,-.154,5.196,3.867,.282,0xf4e5c8,M.STUCCO)
 for(let x of [-1.326,1.211]){
  let t=a.sub(x,.158)
  t.arch(0,.978,-.092,2.204,2.322,0xe0ceae,M.STUCCO)
  t.arch(0,.981,-.087,1.981,2.218,0xa28961,M.METAL)
  t.box(0,2.877,-.069,1.778,.035,.065,0xffd28b,M.GLOW)
  for(let s of [-1,1])t.pole(.872*s,.143,.966,1.982,.019,brass,M.CHROME,.019,6)
  for(let j=0;j<4;j++){
   let h=1.255+j*.387
   bottleRack(t,l,0,.083,1.862,h,1,brass,[0x493222,0x533a2b,0x61734f,0xa66731,0x824425])
   if(l&&j===0)for(let k=0;k<6;k++){
    let U=(k-2.5)*.251
    t.pole(U,.098,h-.161,.128,.012,0xb2ac9b,M.CHROME)
    t.pole(U,.098,h-.263,.103,.053,0xb2ac9b,M.CHROME,.022,6)
   }
  }
 }
 let f=q.sub(-1.078,-3.486)
 counter(f,4.488,1.223,.942,cedar,terra)
 f.box(0,1.207,0,4.594,.124,.992,terra,M.TERRAZZO)
 for(let j=0;j<3;j++)q.box(0,3.582,-1.329-j*1.847,6.731,.206,.198,cedar,M.PLANK)
 pendants(q,l,-.766,-3.447,2.482,3.653,3.678,4,0xb57135,brass)
 if(!l)return
 for(let j=0;j<23;j++)f.box((j-11)*.186,.724,.453,.083,.86,.098,0x74402b,M.PLANK,13)
 let R=rng(550)
 for(let j=0;j<4;j++){
  let x=(j-1.5)*.941
  f.pole(x,.81,.166,.69,.026,brass,M.METAL)
  f.pole(x,.81,.841,.091,.206,teal,M.FABRIC,.224,9)
  f.pole(x,.81,.17,.039,.186,bronze,M.METAL,.112,8)
  if(j===0)continue
  f.pole(x,.16,1.281,.027,.134,paper,M.MATTE,.134,9)
  cups(f,l,x+.184,1.277,.178)
 }
 pots(f,-1.54,-.094,R,l,.774,0xf5c260,1.272)
 let counterTop=q.sub(2.842,-1.534,pi/2)
 counter(counterTop,1.479,1.131,.743,teal,terra)
 tablet(counterTop,0,0,1.148,l)
 pots(counterTop,-.494,-.096,R,l,.427,0xd97551,1.152)
 for(let j=0;j<2;j++){
  let t=q.sub(-2.466+j*1.454,-1.015)
  t.box(0,.891,0,.784,.072,.787,0xcda079,M.PLANK)
  t.pole(0,0,.174,.697,.046,bronze,M.METAL)
  t.pole(0,0,.165,.024,.263,bronze,M.METAL,.201,9)
  for(let s of [-1,1]){
   chair(t.sub(0,.626*s,s>0?pi:0,.161),l,cedar,teal)
   t.pole(0,s*.216,.937,.02,.135,paper,M.MATTE,.137,9)
  }
  cups(t,l,.216,.933,.221)
 }
}
const westEthel=330.441,centerEthel=78.628
function ethelPatio(b,l,g,dine){
 let f=facing(b,westEthel,centerEthel)
 for(let i=0;i<2;i++){
  let t=f.sub(1.398+2.071*i,.684)
  if(g)g.disc(t.x,t.z,.397)
  else if(!dine){
   t.pole(0,0,.157,.729,.047,teal,M.METAL)
   t.pole(0,0,.159,.051,.264,teal,M.METAL,.19,9)
   t.box(0,.883,0,.681,.051,.692,terra,M.TERRAZZO)
   if(l)for(let j of [-1,1]){
    t.pole(j*.183,0,.911,.026,.116,paper,M.MATTE,.129,9)
    cups(t,l,j*.203,.912,j*.192)
   }
  }
  for(let s of [-1,1]){
   let q=t.sub(.691*s,.057,s*pi/2,.157)
   if(g)g.rect(q,0,0,.422,.424)
   else if(dine){if(!i)dine(q)}
   else chair(q,l,cedar,teal)
  }
 }
}
function ethel(b,r,l){
 let f=facing(b,westEthel,centerEthel)
 let wall=0xd4bea2,cove=0x857c6a
 shell(b,[59704,3,5.741,0,[296.57,70.93,296.58,86.67,330.441,86.67,330.441,70.94]],l,wall,M.STUCCO,['E'])
 f.box(0,5.653,-1.867,15.724,.136,3.804,0x524d45,M.METAL)
 f.box(.033,4.956,-.113,15.763,1.398,.346,wall,M.STUCCO)
 for(let h of [4.111,4.262])f.box(-.138,h,.011,15.912,.116,.366,cove,M.STONE)
 walls(f,-8.043,7.698,.057,4.387,[[-4.41,5.876,.156,3.882],[3.219,7.46,.154,3.913]],wall)
 f.flat(0,.155,.29,15.679,1.666,0xb4a695,M.CONCRETE)
 // The former Prolific Oven storefront is shared by two separate premises.
 let q=display(f,l,3.219,7.46,3.913,2.646,1.435,'550',{depth:.688,sill:.882,trim:teal,lower:teal,wall:0xefe3cf,paving:0xa68867,ceiling:0xd1b98f,frame:0xc4ae94,cross:2.524,d:6.117,spacing:1.324,beam:.113,coating:.259,m:M.PLANK})
 ethelBar(q,l)
 q.box(2.653,.553,.076,1.391,.758,.125,cedar,M.PLANK)
 q.box(2.065,1.952,.071,.112,2.971,.129,cedar,M.PLANK)
 q.box(3.311,1.952,.067,.108,2.971,.142,cedar,M.PLANK)
 q.box(2.671,2.527,.081,1.325,.157,.174,cedar,M.PLANK)
 q.box(-.912,.79,.053,5.721,.083,.142,teal,M.PLANK)
 if(l){
  q.box(1.904,1.281,.198,.046,.573,.043,brass,M.CHROME)
  sign(q,.684,1.877,.084,1.119,.198,"Ethel’s Fancy",0xe4be7c,'Fraunces',554,1)
  menu(q,1.523,1.583,.096,.389,.522,"Ethel’s Fancy",l,teal)
 }
 // A notice for the announced opening. Keep the recessed gate and the
 // small number transom. No invented completed fit-out for this address.
 let a=reveal(f,-4.41,5.876,.161,3.882,.257,wall,M.STUCCO)
 pane(a,0,5.812,2.697,3.846,2,offwhite,23,l,0,0,.067,0x654f40)
 let v=a.sub(-1.301,.022)
 v.box(0,1.491,-.066,3.263,2.625,.136,0x252d2d,M.METAL)
 if(l)for(let j=0;j<24;j++){
  let x=(j-11.5)*.133
  v.front(x,1.381,.044,.029,2.411,0x655e52,M.METAL)
  if(l===2&&j<23)for(let i=0;i<6;i++)v.beam([x,.236+i*.395,.031],[x+.134,.517+i*.395,.036],.019,.017,0x766f60,M.METAL)
 }
 let w=a.sub(1.618,.022)
 w.box(0,1.461,0,2.491,2.603,.076,0xbfa380,M.STONE)
 w.front(0,1.753,.063,2.239,1.866,0x685d45,M.GLASS)
 w.front(0,1.564,.084,1.701,1.199,0xede8de,M.MATTE)
 sign(w,0,2.482,.081,.579,.216,'552',paper,'Sans',650,7)
 sign(w,0,1.788,.093,1.387,.202,'WAGYU FACTORY',0x392c29,'Sans',735,2)
 sign(w,0,1.413,.093,.884,.122,'COMING SOON',0x7a351f,'Sans',592,5)
 w.front(0,1.566,.099,1.271,.016,0x955a3a)
 suspended(f.sub(-4.061,0),l,7.156,2.826,.532,0xb3b7b2,3,.217,.536)
 f.box(-5.799,.185,.004,3.273,.072,.749,stoneColor,M.STONE)
 f.box(-.975,1.271,.018,.311,.285,.089,0x494539,M.METAL)
 ethelPatio(b,l)
}
const stoneColor=0x9f9488
const taiX=330.831,taiZ=93.894
const lacquer=0x782b2d,willow=0x687e6e,fret=0x762b21,silk=0x942e28
function taiBanquet(q,l){
 const R=rng(560)
 pendants(q,l,-1.02,-1.439,2.249,2.737,6.178,4,0x913b2b,brass)
 q.box(3.313,1.664,-2.517,.133,2.967,4.658,fret,M.PLANK)
 for(let j=0;j<9;j++){
  let x=(j-4)*.971
  q.box(x,1.561,-5.294,.152,2.731,.134,0x5c2919,M.PLANK)
  q.front(x+.47,1.816,-5.213,.753,1.739,j%3?0xe7c896:0x9b4733,M.FABRIC)
  if(l)q.disk(x+.47,1.801,-5.184,.29,.29,j%3?0xaa6636:0xe4b174,M.METAL,16)
 }
 if(!l)return
 for(let [x,z] of [[-2.682,-1.341],[-2.751,-3.983],[1.583,-3.648]]){
  let t=q.sub(x,z,R.b(-.536,.393))
  t.pole(0,0,.157,.786,.579,0xead8c0,M.FABRIC,.758,17)
  t.pole(0,0,.943,.029,.764,0xffefd7,M.MATTE,.764,16)
  for(let j=0;j<5;j++){
   let a=t.sub(0,0,TAU*j/5)
   chair(a.sub(0,-.961,0,.173),l,0x85402e,fret)
   a.pole(0,-.562,.977,.022,.117,paper,M.MATTE,.127,10)
   a.pole(.107,-.371,.978,.064,.054,paper,M.MATTE,.07,8)
   if(l===2)for(let s of [-1,1])a.box(.143+s*.012,.992,-.543,.009,.014,.222,0xb08758,M.PLANK)
   if(j<3){
    let u=a.sub(0,-.211)
    u.pole(0,0,.984,.089,.132,0xb7773f,M.PLANK,.139,11)
    u.pole(0,0,1.064,.016,.141,0xe3b578,M.PLANK,.145,11)
    for(let h=0;h<3;h++)u.ball(cos(TAU*h/3)*.058,1.079,sin(TAU*h/3)*.058,.043,0xe8d5ac,M.MATTE,.061,.042,5)
   }
  }
 }
 let v=q.sub(2.175,-1.437)
 counter(v,1.568,1.194,.653,fret,brass)
 pots(v,.528,-.061,R,1,.536,0xe88c58,1.217)
 tablet(v,-.326,-.004,1.221,l)
}
function taiPlanters(b,l,g){
 let f=facing(b,taiX,taiZ),R=rng(558)
 for(let j=0;j<4;j++){
  let q=f.sub((j<2?-1:1)*(3.473+j%2*1.485),.191)
  if(g){g.rect(q,0,0,1.419,.643);continue}
  q.box(0,.529,0,1.401,.752,.634,0xe0dfd2,M.CONCRETE)
  q.box(0,.919,0,1.334,.044,.579,0x594731,M.SOIL)
  for(let i=0;i<4;i++)bush(q,(i-1.5)*.296,.918,.012,.299,R.b(.228,.404),0x4f6337,R,min(1,l))
 }
 for(let i=0;i<6;i++){
  let q=f.sub((i-2.5)*1.815,1.268)
  if(g){g.disc(q.x,q.z,.079);continue}
  q.pole(0,0,.142,.909,.055,offwhite,M.METAL,.049,7)
  q.pole(0,0,.915,.061,.058,0xb7b6a8,M.CHROME,.058,8)
  q.pole(0,0,.149,.054,.088,0x645e54,M.METAL,.089,8)
 }
}
function taiPan(b,r,l){
 let f=facing(b,taiX,taiZ),wall=0xe6e3d6
 shell(b,[59676,3,8.103,0,[taiX,86.79,293.532,86.79,293.532,100.871,taiX,100.871]],l,wall,M.STUCCO,['E','N'])
 let w=11.912
 walls(f,-6.979,7.113,.018,8.284,[[0,w,.151,7.298]],wall)
 let q=display(f,l,0,w,2.816,-.183,2.136,'560',{depth:.397,sill:.791,trim:willow,lower:wall,wall:0xccac89,paving:0x996242,ceiling:0xebe1d2,frame:wall,cross:2.393,d:5.423,coating:.264,spacing:.912,beam:.089})
 taiBanquet(q,l)
 for(let s of [-1,1]){
  let x=s*2.381
  f.box(x,1.613,-.113,.392,3.199,.539,wall,M.STUCCO)
  f.box(x,5.131,.116,.227,4.225,.321,0x692323,M.METAL)
  for(let v of [-1,1])f.box(x+.071*v,5.117,.276,.039,4.356,.024,0xb78854,M.METAL)
 }
 let v=reveal(f,0,w,2.804,7.296,.266,wall)
 for(let [u,w] of [[-4.159,3.556],[0,4.544],[4.159,3.556]]){
  let a=v.sub(u,0)
  a.front(0,5.124,0,w,4.258,0x734737,M.GLASS)
  a.front(0,6.851,.013,w,.789,0x853428,M.FABRIC)
  for(let j of [-1,0,1])a.box(j*w*.482,5.238,.107,.046,3.942,.062,brass,M.METAL)
  for(let y of [4.573,5.279,5.977,6.374,7.017])a.box(0,y,.095,w,.047,.058,brass,M.METAL)
  a.box(0,3.363,.333,w+.196,.948,.479,lacquer,M.METAL)
 }
 let logo=f.sub(0,.013)
 logo.box(0,4.658,-.042,4.109,1.332,.175,0x342125,M.MATTE)
 sign(logo,0,4.674,.057,3.481,.826,'Tai Pan',0xd67e57,'Script',488,3)
 sign(f,0,3.367,.323,2.748,.717,'聚寶樓',0xebc475,'"PingFang TC"',636,15,false,true)
 sign(f,-4.146,3.374,.321,2.637,.432,'Dim Sum',paper,'Script',508,3)
 if(l){
  menu(f,-1.872,1.518,-.242,.512,.643,'Tai Pan',l,fret)
  for(let s of [-1,1]){
   let a=logo.sub(2.062*s,.443)
   a.box(0,1.574,-.181,.185,2.996,.207,willow,M.METAL)
   a.pole(0,0,2.659,.221,.084,0xe5ba75,M.GLOW)
  }
 }
 // The adjoining municipal lot exposes a long diner wall with green hoods.
 let side=new Frame(b,312.166,100.871)
 for(let j=0;j<4;j++){
  let a=side.sub((j-1.5)*8.344,.019)
  for(let y of [1.653,5.016]){
   a.box(0,y,0,5.385,1.673,.084,stoneColor,M.STONE)
   pane(a,0,5.107,y-.682,y+.697,4,willow,23,l,.075,y+.275,.056,0xa49b82)
   a.box(0,y-.816,.11,5.611,.096,.217,wall,M.LIMESTONE)
  }
  a.b.quad(a.p(-2.818,5.725,.982),a.p(2.818,5.725,.982),a.p(2.818,6.396,.051),a.p(-2.818,6.396,.051),0x276044,M.FABRIC)
  a.box(0,5.581,.958,5.652,.296,.081,0x205035,M.FABRIC)
  for(let s of [-1,1])b.tri(a.p(s*2.813,5.696,.984),a.p(s*2.813,5.696,.032),a.p(s*2.813,6.396,.032),0x1a482d,M.FABRIC)
 }
 taiPlanters(b,l)
}
export const waverley={64449:decker,59705:hoffacker,59704:ethel,59676:taiPan}
export function waverleyWalls(g,r){
 let id=r[0]
 if(id===64449)return deckerWalls(g)
 if(id===59705)g.rect(facing(null,329.873,63.272),-3.433,.199,.411,.339)
 if(id===59704)ethelPatio(null,0,g)
 if(id===59676)taiPlanters(null,0,g)
 return false
}
export function waverleyDine(dine){
 ethelPatio(null,0,null,dine)
}

