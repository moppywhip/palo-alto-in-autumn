import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,round,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {silver,pane,door} from './millwork.js'
import {glass,glazing,entry} from './display.js'
import {chair} from './props.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {aged,walls,lantern} from './laneDetails.js'

import {flagColors} from './laneKing.js'
import {shingleHip} from './laneTwin.js'
import {gable} from './lanePerry.js'

// El Prado. Rooms rise behind a double-height glazed stair hall.
// The former Il Fornaio entry lies in the middle arch of the porch.
const stucco=0xf1c99c,ivory=0xf1e5cd,ebony=0x372d29,wrought=0x373333,
 soffit=0xdbc4a6,pompeii=0xac634a,slate=0x685d58,stain=0x63382b

function rail(f,l,w,b,h,c=wrought){
 for(let y of [b+.091,b+h])f.box(0,y,0,w,.044,.049,c,M.METAL)
 if(!l)return
 let n=ceil((w-.056)/.167)
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*(w-.056),post=j===0||j===n||j%7===4
  f.box(x,b+h*.5,.004,post?.043:.019,h,.028,c,M.METAL,15)
  if(l===2&&post){
   for(let H of [.244,.742])f.box(x,b+h*H,.002,.061,.078,.063,c,M.METAL)
   f.ball(x,b+h+.056,0,.045,c,M.METAL,.053,.045,5)
  }
 }
}
function juliet(f,l,x,b,w=2.601,d=.762){
 const v=f.sub(x,0)
 v.box(0,b-.079,d/2,w,.167,d,ivory,M.LIMESTONE)
 v.box(0,b-.174,d/2,w-.108,.083,d-.094,soffit,M.STONE)
 if(l)for(let s of [-1,1]){
  v.beam([s*(w*.5-.233),b-.183,d*.794],[s*(w*.5-.233),b-.546,.057],.169,.178,ivory,M.STONE)
  rail(v.sub(s*(w*.5-.041),d/2,-s*pi/2),l,d-.092,b,.937)
 }
 rail(v.sub(0,d-.048),l,w-.084,b,.937)
}
function hotelRoom(f,l,x,y,w=2.297,bal=true,c=ebony){
 let t=y+2.372
 pane(f,x,w,y+.037,t,w<1.83?2:4,c,23,l,.043,y+1.906,.058,0xc8beb1)
 if(bal)juliet(f,l,x,y,w+.257,typeof bal==='number'?bal:.699)
 if(!l)return
 f.box(x,t+.063,.031,w+.161,.097,.154,ivory,M.LIMESTONE)
 for(let s of [-1,1]){
  f.box(x+s*(w*.5+.042),y+1.18,.048,.092,2.417,.129,ivory,M.LIMESTONE)
  if(l===2)f.box(x+s*.077,y+.932,.119,.038,.205,.051,0x9e8456,M.CHROME)
 }
}
// Radial top light. Glass sits in a real round-topped hole and continues
// down the side elevation so the internal flight is visible from Cowper.
function fan(q,l,r,b,n=6,glassPane=false,h=r){
 let c=ebony
 if(!glassPane){
  q.disk(0,b,.026,r,h,0x596765,M.GLASS,l?28:12)
  q.front(0,b-h/2-.003,.031,r*2,h+.013,c)
 }
 q.ring(0,b,.078,r,h,.067,c,M.METAL,l?24:10)
 q.box(0,b,.076,r*2,.065,.105,c,M.METAL)
 if(l){
  if(glassPane)q.ring(0,b,.082,r*.64,h*.64,.038,c,M.METAL,21)
  for(let j=1;j<n;j++)q.beam([0,b,.081],[r*cos(pi*j/n),b+h*sin(pi*j/n),.081],.041,.047,c,M.METAL)
 }
}
function lampChain(q,l){
 if(!l)return
 let brass=0xa17a45
 q.pole(0,0,6.255,1.563,.025,brass,M.CHROME,.024,6)
 for(let y of [4.314,4.435,5.942,6.072])q.pole(0,0,y,.053,.578,brass,M.METAL,.578,9)
 for(let j=0;j<9;j++){
  let v=q.sub(0,0,TAU*j/9)
  v.pole(.573,0,4.344,1.737,.018,ebony,M.METAL,.018,5)
  v.beam([0,6.338,0],[.569,6.091,0],.021,.022,brass,M.CHROME)
  for(let y of [4.713,5.379])v.ball(.346,y,0,.109,0xffdc93,M.GLOW,.203,.111,5)
 }
}
function lobby(q,l){
 const f=q.sub(0,-.262)
 let r=1.917,y=5.342,W=5.674
 for(let [v,back] of [[q,false],[q.sub(W/2,-3.155,-pi/2),true]]){
  let w=back?6.31:W
  walls(v,-w/2,w/2,0,7.817,[[0,2*r,.146,7.689]],stucco)
  let g=arcade(v,r*2,.146,y,r,7.689,.262,l,stucco)
  if(!back){
   entry(g,0,.021,1.949,2.754,wrought,l,'',true,2.695)
   for(let s of [-1,1]){
    glazing(g,s*1.448,.93,.154,2.761,1,wrought,l,.014,.871,.039,.293)
    if(l)for(let k=0;k<2;k++)g.box(s*1.456,1.451+k*.597,.053,.93,.034,.047,wrought,M.METAL)
   }
   glazing(g,0,2*r,2.769,y,4,wrought,l,.01,4.291,.042,.342)
  }else{
   glazing(g,0,2*r,.151,y,4,wrought,l,.013,2.747,.044,.297)
   for(let h of [.821,1.811,3.733,4.425])g.box(0,h,.011,r*2,.034,.092,wrought,M.METAL)
  }
  glass(g,0,2*r,y,y+r,.012,.391)
  fan(g,l,r,y,6,true)
 }
 q.box(0,.098,-3.414,W,.126,6.954,0xe2d1b3,M.TERRAZZO)
 q.box(-W/2-.038,3.888,-3.478,.111,7.816,6.98,0xe9d6bc,M.STUCCO)
 q.box(0,3.927,-6.858,W,7.856,.147,ivory,M.STUCCO)
 q.box(0,7.811,-3.447,W-.061,.139,6.887,ivory,M.STUCCO)
 // The stair begins on the north side of the vestibule and climbs behind
 // the black brass lantern. Individual treads point into the lobby.
 let a=q.sub(1.078,-1.677)
 for(let i=0;i<18;i++){
  let t=.161+(i+1)*.213
  a.box(0,.079+t/2,-i*.272,1.716,t-.154,.274,0x4d3e36,M.PLANK,29)
  if(l){
   a.box(0,t+.008,-i*.272,.935,.031,.266,0x352e30,M.FABRIC)
   for(let s of [-1,1])a.pole(s*.848,-i*.272,t-.041,1.016,.021,wrought,M.METAL,.019,5)
  }
 }
 for(let s of [-1,1])a.beam([s*.848,1.349,.033],[s*.848,5.029,-4.66],.066,.063,0xb99152,M.PLANK)
 q.box(0,4.013,-6.632,W,.192,.777,stain,M.PLANK)
 q.front(-1.34,1.851,-6.767,2.16,3.51,0x423426,M.PLANK)
 q.arch(-1.341,4.132,-6.772,2.331,3.196,0x8f795e,M.GLASS)
 if(l){
  lampChain(q.sub(-.323,-3.367),l)
  let screen=q.sub(-1.976,-2.477)
  screen.box(0,1.66,0,1.408,3.17,.096,0x564739,M.METAL)
  screen.front(0,1.724,.063,1.293,2.824,0xaeaa91,M.GLASS)
  for(let j=0;j<4;j++)for(let k=0;k<8;k++)for(let s of [-1,1]){
   let x=(j-1.5)*.321,y=.491+k*.349
   screen.beam([x-.158,y-.178*s,.084],[x+.158,y+.175*s,.084],.014,.019,0x574b3a,M.METAL)
  }
  q.flat(0,.181,-.569,2.223,.858,0x493931,M.FABRIC)
  pots(q,-1.977,-1.882,rng(63),l,1.17)
 }
 // New canopy has a clear top, four dark blades and a slim glass curb.
 const c=q.sub(0,0,0,3.077)
 c.flat(0,0,1.275,4.895,2.672,0x608187,M.GLASS)
 for(let x of [-2.422,-1.221,0,1.221,2.422])c.box(x,-.057,1.288,.078,.123,2.658,wrought,M.METAL)
 for(let z of [.016,2.571])c.box(0,-.056,z,4.949,.154,.129,wrought,M.METAL)
 if(l){
  c.front(0,.092,2.584,4.913,.164,0x526c6c,M.GLASS)
  for(let s of [-1,1]){
   let u=c.sub(s*2.426,1.287,-s*pi/2)
   u.front(0,.092,.011,2.583,.164,0x607778,M.GLASS)
   for(let x of [-.919,-.276,.321,.946])u.box(x,.059,.027,.054,.111,.077,silver,M.CHROME)
  }
 }
 for(let s of [-1,1]){
  let x=s*2.43
  for(let [B,T,w,d] of [[0,.497,.788,.668],[.497,.584,.728,.596],[.584,2.606,.563,.392],[2.606,2.771,.64,.541],[2.771,2.912,.751,.603],[2.912,3.04,.855,.686],[3.04,7.813,.529,.367]])
   q.box(x,(B+T)/2,.072,w,T-B,d,ivory,M.LIMESTONE)
  if(l)for(let h of [3.134,7.437])q.box(x,h,.218,.646,.136,.129,soffit,M.STONE)
  let t=q.sub(x,.316)
  if(s>0){
   t.box(0,2.08,0,.544,.502,.074,0x725745,M.METAL)
   sign(t,0,2.084,.045,.481,.086,'el PRADO',0xf6e2bf,'Fraunces',451,7)
   sign(t,0,1.541,.021,.491,.261,'520',ebony,'Sans',515,1)
  }
  if(l){
   t.pole(0,.271,.143,.518,.185,ivory,M.LIMESTONE,.244,9)
   bush(t,0,.762,.271,.366,.281,0x758142,rng(20+s),l)
   for(let j=0;j<7;j++){
    let v=t.sub(0,.274,TAU*j/7)
    v.beam([0,.697,0],[.299,.992,0],.071,.056,0x52612f,M.SHRUB)
    if(l>1)v.ball(.257,.571,0,.111,0x828248,M.SHRUB,.24,.123,6)
   }
  }
 }
}

const spacing=4.841,porchW=spacing*3+1.28,porchMid=46.529+porchW*.5
function pair(q,l){
 q.box(0,.421,0,1.284,.842,1.041,ivory,M.LIMESTONE)
 q.box(0,.842,0,1.326,.092,1.098,ivory,M.LIMESTONE)
 q.box(0,3.522,0,1.532,.11,1.113,ivory,M.LIMESTONE)
 for(let x of [-.324,.324]){
  q.box(x,.923,0,.603,.071,.615,soffit,M.LIMESTONE)
  q.box(x,3.405,0,.736,.122,.749,ivory,M.LIMESTONE)
  for(let [b,h,r,R] of [[.958,.074,.31,.318],[1.032,.072,.303,.253],[1.104,2.07,.236,.216],[3.174,.054,.239,.252],[3.228,.079,.242,.311],[3.307,.042,.319,.321]])
   q.pole(x,0,b,h,r,ivory,M.LIMESTONE,R,l?14:9,false)
 }
}
function terrace(f,l){
 const r=rng(5831)
 f.box(0,.076,-1.496,porchW+.114,.188,4.147,0xa45c40,M.BRICKWALK)
 f.box(0,4.141,-1.682,porchW+.197,.242,4.521,ivory,M.LIMESTONE)
 f.box(0,3.793,-1.837,porchW,.464,3.451,0xeac39c,M.STUCCO,32)
 f.box(0,3.785,-.581,porchW,.479,1.122,stucco,M.STUCCO,12)
 for(let j of [-1.5,-.5,.5,1.5]){
  let v=f.sub(j*spacing,0)
  pair(v,l)
  v.box(0,3.779,.007,1.394,.465,.956,stucco,M.STUCCO,3)
 }
 for(let j of [-1,0,1]){
  const t=f.sub(j*spacing,.485)
  arcade(t,spacing-1.394,3.52,3.553,.227,4.033,.988,l,stucco,true)
  t.sub(0,-3.664).box(0,1.919,0,spacing-.003,3.592,.319,0x4c332b,M.PLANK)
  let s=t.sub(0,-3.449)
  if(!j)door(s,0,.033,2.091,2.688,stain,l,'',true,23,true,.583)
  pane(s,0,j?4.318:2.083,j?.552:2.721,3.317,j?4:3,stain,23,l,.054,j?2.535:0,.088,0x847566)
  for(let k of [-1,1]){
   if(!j){
    pane(s,k*1.423,.681,.69,2.707,1,ebony,23,l,.065,2.192,.09,0x87766d)
    s.box(k*2.047,1.958,.144,.427,3.504,.298,soffit,M.STUCCO)
   }else if(l)s.box(k*2.226,1.994,.055,.292,3.144,.322,ivory,M.LIMESTONE)
   if(l)lantern(s,k*1.965,2.414,.396,l)
  }
  if(l){
   t.pole(0,-.585,3.108,.585,.019,ebony,M.METAL,.021,7)
   t.pole(0,-.585,3.063,.092,.238,ebony,M.METAL,.052,12)
   t.ball(0,2.991,-.585,.211,0xffd6a4,M.GLOW,.122,.215,8)
   for(let k of [-1,1]){
    let u=t.sub(k*1.646,-.576)
    u.box(0,1.182,0,.047,2.046,.047,wrought,M.METAL)
    u.ball(0,2.255,0,.063,wrought,M.METAL,.103,.065,6)
    if(j)continue
    let d=u.sub(-k*.233,-.124,k*.432)
    rail(d,l,.526,.212,1.83)
    d.ring(0,2.037,0,.254,.252,.029,wrought,M.METAL,12)
    for(let a=0;a<5;a++)d.ring(0,.411+a*.353,.023,.153,.158,.018,wrought,M.METAL,11,0,TAU)
   }
  }
  if(j){
   let v=t.sub(0,-.517)
   glass(v,0,3.283,.471,2.172,.031,.325)
   v.box(0,2.139,.043,3.314,.051,.063,0x8e9894,M.CHROME)
   v.box(0,.339,.311,3.413,.451,.382,pompeii,M.STONE)
   v.box(0,.565,.338,3.509,.062,.449,tint(pompeii,1.114),M.TILE)
   if(l)for(let i=-4;i<=4;i++)bush(v,.37*i,.607,.329,.241,.147,r.pick([0x457145,0x6d733b,0x48603a]),r,l,0xeedbb9)
  }
  // La Terraza has three arched doors. Narrow steel guardrails run
  // continuously in front of all three rooms.
  let u=t.sub(0,-1.723)
  fan(u,l,1.301,6.114,4,false,1.179)
  pane(u,0,2.6,4.269,6.108,4,wrought,23,l,.057,5.329,.062,0xc9bcac)
  if(l){
   let v=t.sub(.053,-.854,0,4.266)
   v.pole(0,0,.68,.059,.366,ebony,M.METAL,.367,12)
   v.pole(0,0,.017,.67,.054,wrought,M.METAL,.051,6)
   v.pole(0,0,0,.048,.222,wrought,M.METAL,.171,9)
   for(let p of [-1,1])chair(v.sub(.661*p,.071,p*pi/2+.116),l,wrought,wrought)
  }
 }
 rail(f.sub(0,.463),l,porchW,4.263,1.04)
 for(let s of [-1,1])rail(f.sub((porchW/2-.05)*s,-.396,-s*pi/2),l,1.828,4.255,1.05)
}

function garage(f,l){
 // Below the hotel, the grille is set well behind the segmental arch.
 walls(f,-3.462,3.462,0,4.385,[[.012,5.097,0,3.548]],stucco)
 let v=f.sub(.012,0)
 arcade(v,5.097,.147,2.318,.59,3.548,1.972,l,stucco)
 v.front(0,1.629,-1.973,5.101,3.264,0x372824,M.METAL)
 v.flat(0,.153,-.716,5.097,2.524,0x7b6c62,M.CONCRETE)
 if(l){
  for(let j=-10;j<=10;j++)v.box(j*.235,1.621,-1.902,.034,3.113,.049,0x655049,M.METAL)
  for(let h of [.458,1.541,2.501])v.box(0,h,-1.861,5.077,.083,.063,0x6b5948,M.METAL)
 }
 // The lounge bay is canted on the outermost two windows.
 f.box(0,9.185,-.609,6.926,10.731,1.214,stucco,M.STUCCO)
 f.box(0,3.776,.303,4.107,.302,1.221,ivory,M.LIMESTONE)
 f.box(0,3.509,.193,3.589,.239,.914,soffit,M.STONE)
 f.box(0,3.289,.171,3.102,.243,.672,ivory,M.LIMESTONE)
 let inset=1.067
 for(let s of [-1,1]){
  let u=f.sub(1.673*s,.636,-s*.636)
  pane(u,0,inset,4.203,6.874,2,wrought,23,l,.04,6.194,.062,0x877265)
  for(let h of [3.988,7.006])u.box(0,h,0,inset+.098,.289,.191,wrought,M.METAL)
  f.box(s*2.205,10.956,0,.257,7.117,.34,ivory,M.STONE)
 }
 let g=f.sub(0,.984)
 pane(g,0,2.523,4.193,6.9,5,wrought,23,l,.033,6.214,.048,0x907963)
 g.box(0,3.999,.011,2.579,.417,.182,ebony,M.METAL)
 g.box(0,7.014,.017,2.675,.212,.189,wrought,M.METAL)
 for(let s of [-1,1])g.box(s*1.26,5.536,.043,.102,3.194,.179,wrought,M.METAL)
 let A=g.p(-2.318,7.091,.162),B=g.p(2.318,7.091,.162),C=g.p(2.318,7.826,-1.024),D=g.p(-2.318,7.826,-1.024)
 f.b.quad(A,B,C,D,ebony,M.TIN)
 for(let j=-3;j<=3;j++)if(l)g.beam([j*.69,7.096,.183],[j*.69,7.828,-1.027],.024,.048,wrought,M.METAL)
 hotelRoom(f,l,0,8.022,3.861,false)
 gable(f.sub(0,.249),l,4.723,4.677,14.387,1.191,slate,ivory,ivory,M.STUCCO)
 fan(f,l,1.997,13.227,4,false,1.583)
 pane(f,0,3.96,11.058,13.228,4,wrought,23,l,.048,12.317,.047,0xb3a699)
 f.box(0,13.076,.186,.149,4.203,.298,ivory,M.LIMESTONE)
 juliet(f,l,0,11.087,4.213,.529)
 for(let s of [-1,1]){
  f.box(s*3.049,7.308,.042,.402,14.414,.309,ivory,M.LIMESTONE)
  if(l)lantern(f,s*2.798,5.667,.384,l)
 }
}

function flagGarden(q,l){
 q.box(0,.406,0,3.183,.842,1.19,ivory,M.LIMESTONE)
 q.box(0,.847,0,3.362,.157,1.254,soffit,M.TILE)
 q.pole(-1.492,.541,.141,10.703,.083,ivory,M.METAL,.051,8)
 q.ball(-1.492,10.895,.541,.118,0x937849,M.CHROME,.133,.119,8)
 flagColors(q.sub(-1.44,.541,.219,10.578),1,l)
 if(!l)return
 let r=rng(5314)
 // Narrow bamboo along the neighboring wall and a clipped spiral
 // topiary on the driveway side of the flagpole.
 for(let i=0;i<15;i++){
  let x=r.b(-.911,1.322),z=r.b(-.407,.364),y=r.b(2.651,4.432)
  q.pole(x,z,.916,y-.916,.025,0x7d7543,M.BARK,.019,5)
  q.ball(x,y-.522,z,r.b(.232,.411),r.pick([0x647434,0x78903b,0x899746]),M.SHRUB,.771,.322,7)
  if(l>1)for(let k=0;k<4;k++)q.pipe([x,y-1.1,z],[x+r.b(-.34,.34),y-.832,z+r.b(-.213,.285)],.022,0x749338,M.SHRUB,.047,4)
 }
 q.pole(-1.621,1.258,.163,2.546,.064,0x684b35,M.BARK,.021,6)
 for(let i=0;i<44;i++){
  let a=i*.554,h=i*.051,d=.361-i*.0063
  q.ball(-1.621+d*cos(a),.591+h,1.258+d*sin(a),d*.588+.088,tint(0x657932,r.b(.84,1.121)),M.SHRUB,.19,d*.568+.098,5)
 }
}
function service(f,w,l){
 f.box(0,1.815,.068,w+.137,3.463,.196,ivory,M.STONE)
 f.front(0,1.68,.191,w,3.11,ebony,M.METAL)
 for(let k of [-1,1]){
  f.box(k*w*.247,1.66,.214,w*.481,2.993,.068,0x735a43,M.PLANK)
  if(l){
   for(let j=0;j<6;j++)f.box(k*w*.247,2.074+j*.132,.262,w*.326,.087,.073,aged,M.METAL)
   f.box(.117*k,1.241,.302,.047,.34,.089,ebony,M.METAL)
  }
 }
 if(l)lantern(f,w*.5+.263,2.775,.277,l)
}

function elPrado(b,r,l){
 let q=new Frame(b,0,0),east=-pi/2
 const mass=(x,z,X,Z,h,c=stucco,B=0)=>q.box((x+X)/2,(B+h)/2,(z+Z)/2,X-x,h-B,Z-z,c,M.STUCCO,31)
 const upper=(x,z,X,Z,h,d,a=0)=>{
  let w=X-x+.506,L=Z-z+.492
  shingleHip(q.sub((x+X)/2,(z+Z)/2,a),l,a?L:w,a?w:L,h,d,slate,ivory)
 }
 mass(442.806,33.96,452.459,63.284,14.216)
 upper(442.806,33.96,452.459,63.284,14.258,1.671)
 mass(452.375,33.94,491.962,44.414,14.249)
 upper(448.391,33.94,493.981,44.414,14.286,1.976,pi/2)
 mass(478.687,33.993,485.734,46.626,18.243,0xeac396,8.064)
 upper(478.687,33.993,485.734,46.626,18.331,.736)
 mass(485.687,40.851,493.613,65.951,14.306)
 upper(485.687,40.851,493.613,65.951,14.347,1.603)
 mass(442.869,61.284,468.961,70.029,10.784)
 upper(442.869,61.284,468.961,70.029,10.878,1.975,pi/2)
 mass(456.483,55.768,476.103,63.457,11.087)
 upper(456.483,55.768,476.103,63.457,11.133,1.691,pi/2)
 mass(468.943,55.791,491.281,70.192,14.104)
 upper(468.943,55.791,491.281,70.192,14.154,1.959,pi/2)
 mass(491.188,62.104,500.353,70.264,10.791)
 upper(491.188,62.104,500.353,70.264,10.836,1.973,pi/2)
 mass(493.262,46.529,498.528,62.141,4.016)
 mass(493.291,46.55,500.356,62.214,7.87,stucco,4.008)
 mass(493.228,40.851,500.376,62.239,14.416,stucco,7.813)
 upper(493.228,40.851,500.376,62.239,14.465,1.889)
 // The original double-height entry, front dining arcade and the bay
 // set back over the parking entrance each have a different street line.
 lobby(q.sub(500.383,43.692,east),l)
 garage(q.sub(494.057,37.369,east),l)
 flagGarden(q.sub(495.829,34.431,east),l)
 terrace(q.sub(501.636,porchMid,east),l)
 let a=q.sub(500.376,0,east)
 for(let k=0;k<5;k++){
  let z=43.219+4.205*k
  for(let h of [8.073,11.191])hotelRoom(a,l,-z,h,2.238,.769)
  if(k===0||k===4)a.box(-z+(k===4?-1.918:1.918),11.041,.088,.582,6.489,.213,ivory,M.LIMESTONE)
 }
 for(let z of [46.553,57.228]){
  a.box(-z,15.873,-3.14,1.456,2.113,4.021,stucco,M.STUCCO)
  for(let y of [16.733,16.992])a.box(-z,y,-3.14,1.574,.105,4.124,0xbe9c77,M.STONE)
 }
 let wrap=q.sub(497.338,40.848,pi)
 if(l){
  wrap.arch(0,8.633,.065,2.391,4.667,0xd7b18c,M.LIMESTONE)
  wrap.arch(0,8.757,.078,2.193,4.405,0xebc599,M.STUCCO)
  wrap.box(0,8.607,.098,2.536,.137,.178,ivory,M.STONE)
 }
 let v=q.sub(500.358,66.199,east)
 for(let y of [.583,4.461]){
  for(let s of [-1,1]){
   let t=v.sub(s*1.931,0)
   fan(t,l,1.302,y+1.817,4,false,.962)
   pane(t,0,2.618,y,y+1.821,4,ebony,23,l,.054,y+.738,.049,0xb1a090)
   if(y>2)juliet(t,l,0,y,2.893,.484)
   if(l&&y<1)lantern(t,s*1.56,2.609,.323,l)
  }
 }
 for(let s of [-1,1])v.box(s*3.877,5.311,.113,.326,10.608,.292,ivory,M.LIMESTONE)
 v.box(0,8.132,.171,8.042,.157,.426,ivory,M.LIMESTONE)
 v.box(0,4.158,.136,8.046,.231,.399,ivory,M.LIMESTONE)
 if(l)for(let x of [-2.449,0,2.445]){
  let t=v.sub(x,.026)
  t.arch(0,8.596,0,1.012,1.456,0x443632,M.GLASS)
  t.box(0,8.578,.097,1.155,.082,.238,ivory,M.STONE)
  t.box(0,9.217,.037,.059,1.259,.058,ebony,M.METAL)
 }
 // Site-specific tiers along the Cowper/Hamilton municipal lot.
 for(let [x,X,Z,N,H] of [[442.881,468.941,70.029,6,2],[468.971,491.271,70.193,5,3],[491.333,500.358,70.264,2,2]]){
  let w=(X-x)/N,f=q.sub(x,Z)
  for(let i=0;i<N;i++){
   let f1=f.sub(w*(i+.5),0)
   if((i===0&&x<450)||(i===2&&x>465)||(i===1&&x>490))service(f1,i===1?1.636:2.418,l)
   else{
    fan(f1,l,1.059,2.398,4,false,.774)
    pane(f1,0,2.118,1.031,2.399,3,ebony,23,l,.046,1.731,.057,0xae9f89)
    f1.box(0,.981,.094,2.356,.091,.278,ivory,M.LIMESTONE)
   }
   for(let k=0;k<H;k++)hotelRoom(f1,l,0,4.233+k*3.132,2.115,k===H-1?.417:false)
  }
  for(let u of [.159,X-x-.153])f.box(u,5.181,.048,.266,10.361,.189,ivory,M.LIMESTONE)
  for(let y of [.468,3.947])f.box((X-x)*.5,y,.064,X-x,.178,.191,ivory,M.LIMESTONE)
 }
 // North service lane and the western passage beside the Varsity.
 for(let [f,L,N] of [[q.sub(494.021,33.941,pi),51.211,12],[q.sub(442.798,33.968,pi/2),35.874,8]]){
  for(let i=0;i<N;i++){
   let x=(i+.5)*L/N
   if(!i||i===N-2)service(f.sub(x,0),2.113,l)
   if(i%4===2&&l)f.box(x,4.51,.122,.122,8.878,.163,slate,M.METAL)
   for(let k=0;k<(N===8&&i>5?2:3);k++)if(i%4!==2)hotelRoom(f,l,x,4.267+3.161*k,1.431,false)
  }
 }
 // Internal service roofs stay below the bedrooms around the court.
 if(l){
  mass(452.407,43.818,485.816,62.016,3.787,0xb68663)
  q.box(470.381,4.762,48.097,16.217,1.962,5.413,0x71928e,M.GLASS)
  for(let j=-6;j<=6;j++)q.box(470.381+j*1.332,5.713,48.097,.098,.141,5.623,wrought,M.METAL)
  for(let j=0;j<6;j++)for(let k=0;k<3;k++)hotelRoom(q.sub(454.861+j*4.273,44.425),1,0,4.211+k*3.236,2.189,false)
 }
}

export const prado={59699:elPrado}
export function pradoWalls(g,r){
 if(r[0]!==59699)return false
 g.poly([442.613,56.84,442.856,69.965,500.37,70.31,500.37,62.173,498.621,62.173,498.621,46.542,500.446,46.542,500.446,40.824,494.093,40.824,494.093,33.875,442.81,33.91])
 for(let j of [-1.5,-.5,.5,1.5])g.rect(new Frame(null,501.636,porchMid-spacing*j),0,0,1.147,1.331)
 for(let j of [-1,1]){
  g.rect(new Frame(null,501.827,porchMid+j*spacing),0,0,.645,3.438)
  g.wall(501.299,porchMid+j*1.438,501.639,porchMid+j*1.692,.061)
  g.disc(500.931,43.692-2.43*j,.274)
 }
 g.wall(495.848,32.816,495.848,36.039,.594)
 g.disc(497.111,36.052,.481)
 return true
}

