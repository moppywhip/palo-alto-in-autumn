// The old newspaper offices at 450 Cambridge. The cylindrical corner
// pier stands outside the beveled double-height glazing. On the third
// floor a ribbon of sunshades turns the corner above the alley.
import {M,pi,rng} from './palette.js'
import {panel,edge,sash,ventilator,serviceDoor} from './calBirchJoinery.js'
import {glass,counter,tablet,tracklights} from './display.js'
import {span,ring} from './willowApproachCraft.js'
import {bush} from './garden.js'

const pale=0xe5e6df,cream=0xdacfb2,skin=0xbdbaa9
const dark=0x314044,silver=0xa7b5b8,slate=0x345e62

// Aluminum rainscreen with corresponding joints and adjustable fins.
function stripe(q,l,w,count,divisions){
 const a=w/count
 q.box(w/2,7.487,0,w,1.452,.434,pale,M.METAL,51)
 q.box(w/2,10.657,.002,w,1.112,.439,pale,M.METAL,51)
 const p=q.sub(0,-.137)
 glass(p,w/2,w,8.21,10.117,0,.734)
 p.front(w/2,9.162,-.417,w,1.945,slate,M.MATTE)
 for(let i=0;i<=count;i++){
  const x=a*i
  p.box(x,9.153,.025,.057,1.937,.113,dark,M.METAL,15)
  if(!l)continue
  p.box(x,9.973,.354,.031,.271,.913,silver,M.METAL)
  if(i<count&&((i+count)%3===2))p.front(x+a*.5,9.856,-.093,a-.029,.648,0x9eac9f,M.MATTE)
 }
 if(l){
  for(let y of [7.46,10.585])q.front(w*.5,y,.224,w,.015,0x9b9d94,M.METAL)
  for(let j=1;j<divisions;j++){
   for(let [y,h]of [[7.474,1.422],[10.66,1.103]])q.front(w*j/divisions,y,.226,.017,h,0xaaa99d,M.METAL)
  }
  for(let j=0;j<(l===2?5:2);j++)p.box(w/2,10.03-.031*j,.18+(l===2?.158:.422)*j,w+.029,.034,.101,silver,M.METAL)
 }
}
function reception(p,l){
 p.front(4.339,3.458,-4.483,8.821,6.736,0xb79d73,M.STUCCO)

 if(!l)return
 const top=0xc4b5a0
 counter(p.sub(6.432,-2.696),2.416,1.235,.723,0x875338,top)
 tablet(p,6.349,-2.73,1.269,l,1)
 tracklights(p,4.643,-2.063,3.296,6.202,5,l)
 // The low garden is just outside the glazed stair wall.
 for(let i=0;i<5;i++){
  const r=p.sub(.473+i*.797,-3.431)
  r.box(0,.401,0,.781,.311,.755,0x546868,M.MATTE)
  r.box(0,.791,-.281,.772,.488,.166,0x676d5d,M.MATTE)
  if(l===2)for(let s of [-1,1])for(let t of [-1,1])r.pole(.333*s,.307*t,.154,.138,.031,dark,M.METAL,.034,5,false)
 }
 for(let x of [.653,2.328,4.106]){
  p.box(x,1.943,-4.425,1.348,1.627,.065,0x503923,M.PLANK)
  p.front(x,1.941,-4.387,1.235,1.498,0xdfd2b9,M.MATTE)
  p.front(x,2.176,-4.382,1.041,.572,x>4?0x7a7964:0x627779,M.MATTE)
  if(l===2)for(let j=0;j<5;j++)p.front(x,1.375+.08*j,-4.379,.916-j%2*.298,.021,0x8e8271,M.MATTE)
 }
}


// Mullions carry over the pale opaque strip between the ground and
// second floor. Internal glass returns keep the diagonal corner clear.
function curtain(q,l,w,n,door=false){
 const a=Array.from({length:n+1},(_,j)=>j*w/n)
 sash(q,l,a,{base:.141,sill:.167,head:3.233,transom:door?2.346:2.708,width:.053,doors:door?[n-1]:[],
  frame:silver,coating:.697,clear:true,num:door?'450':''})
 q.front(w/2,3.738,.006,w,.977,0x213d43,M.METAL)
 sash(q.sub(0,.003),l,a,{sill:4.217,base:4.217,head:6.786,width:.051,frame:dark,coating:.697,clear:true,transom:5.423})
 q.front(w/2,5.496,-.317,w,2.639,0x246065,M.MATTE)
 q.box(w/2,4.208,.033,w,.052,.103,silver,M.METAL,3)
 if(!l)return
 for(let j=0;j<n;j++)if((j+n)%4){
  const drop=.379+.271*(j%4)
  q.front((a[j]+a[j+1])/2,6.767-drop/2,-.161,w/n-.027,drop,j%3?0x39797d:0x42787a,M.MATTE)
 }
}
function limestone(q,l,x,w,y,h,c=cream){
 panel(q,x,x+w,y,y+h,0,c)
 if(!l)return
 for(let u=1.351;u<h-.012;u+=1.379)q.front(x+w/2,y+u,.004,w,.015,0xaca18c,M.STUCCO)
 for(let u=2.114;u<w-.255;u+=2.31)q.front(x+u,y+h/2,.007,.017,h,0xbdb098,M.STUCCO)
}
function corner(q,l,g){
 if(g){
  g.post(q,.166,.123,.331)
  g.rect(q,3.895,.123,5.797,.344,.119)
  g.rect(q,.124,-2.814,.473,3.897,.044)
  return
 }
 q.pole(.166,.123,.135,6.684,.346,cream,M.CONCRETE,.337,l===2?16:10,false)
 if(l)for(let y of [1.527,3.038,4.54,6.051])q.pole(.166,.123,y,.019,.349,0xb9a98d,M.METAL,.348,12,false)
 const west=q.sub(.479,-6.578,pi/2,.003)
 // The wall chamfer runs to the right and south in local world axes.
 curtain(west,l,5.484,4)
 curtain(q.sub(.479,-1.094,pi/4,.008),l,1.071,1)
 const p=q.sub(1.236,-.337)
 curtain(p,l,9.087,8,true)
 reception(p,l)
 q.b.poly([ring(q,[.436,-6.609,.436,-1.066,1.233,-.296,10.385,-.296,10.385,-6.609])],.159,0x918b79,M.STONE)
 q.flat(5.458,3.287,-3.573,9.983,5.981,0x938b79,M.STONE)
 q.box(5.457,3.278,-3.564,9.977,.074,5.974,0xbba885,M.STUCCO,32)
 edge(q,.482,-6.578,10.436,-6.578,.121,6.811,0x786651)
 edge(q,10.327,-6.569,10.327,-.337,.119,6.779,0xa68c67)
 // A slender projecting silver strip crosses the entry, and the
 // planting bed stops short of the glass door.
 q.box(6.089,3.198,.021,11.439,.192,.951,0xaeb1aa,M.METAL)
 q.box(.036,3.199,-2.786,.987,.186,6.529,0xaaa59c,M.METAL)
 q.pole(11.212,.034,.129,.296,.078,0x9a5947,M.METAL,.071,7)
 q.box(11.213,.452,.022,.216,.136,.135,0xa74d37,M.METAL)
 q.disk(11.211,.456,.119,.071,.071,0xd95839,M.METAL,9)
 if(!l)return
 const R=rng(450)
 for(let [x,z,a,n]of [[1.063,.008,0,11],[.121,-4.916,pi/2,7]]){
  const t=q.sub(x,z,a)
  t.box(.263*(n-1),.226,0,.528*n,.162,.501,0x8c7b60,M.AGGREGATE,31)
  t.flat(.263*(n-1),.312,0,.528*n-.079,.41,0x57402a,M.SOIL)
  for(let j=0;j<n;j++){
   const k=.526*j
   bush(t,k,.313,0,.263,R.b(.229,.497),R.pick([0x4c612d,0x495b35,0x687733]),R,l)
   if(l===2)for(let i=0;i<4;i++)t.ball(k+R.b(-.154,.151),R.b(.541,.724),R.b(-.129,.154),.042,R.pick([0xb34b35,0xefa955,0xdab067]),M.MATTE,.058,.066,5)
  }
 }
}
function tower(f,l){
 const p=f.sub(-68.148,-109.665)
 // Inside end faces align at 13.294 with the later mansard.
 corner(p,l)
 limestone(p.sub(0,-.228),l,10.329,2.965,.041,11.366)
 p.box(10.331,3.425,-.272,.092,6.732,.242,0xc6b89d,M.STUCCO,13)
 const west=p.sub(-.209,-22.626,pi/2,.007)
 stripe(p.sub(-.421,.355),l,11.826,8,5)
 stripe(west,l,22.76,16,8)
 // The tall screen projects from a narrower parapet and turns both corners.
 p.box(5.599,6.774,-10.935,11.611,.106,22.569,skin,M.METAL,32)
 p.flat(5.594,11.223,-11.132,11.645,23.219,0xcac8b8,M.TIN)
 p.flat(12.33,11.411,-11.438,1.963,22.426,0xc8bfab,M.TIN)
 edge(p,11.401,.565,11.401,-.228,6.765,11.214,0xe3e4de,M.METAL)
 edge(p,11.409,-.216,11.409,-22.639,11.205,11.407,0xc5b597)
 edge(p,13.294,-.226,13.294,-22.627,6.814,11.411,skin)
 edge(p,13.293,-20.257,13.293,-30.438,.01,6.814,skin)
 edge(p,13.293,-22.625,13.293,-30.438,6.814,7.563,skin)
 // West side steps out from the glass, then over the recessed car lifts.
 const q=p.sub(0,-30.438,pi/2)
 limestone(q,l,0,7.032,.028,7.528)
 limestone(q,l,7.032,8.311,3.855,.591)
 limestone(q,l,15.343,4.633,.029,4.388)
 limestone(q,l,19.976,3.884,.027,6.843)
 edge(q,23.86,0,23.86,-.479,.027,6.856,skin)
 const strip=q.sub(7.032,.034),joints=Array.from({length:11},(_,j)=>j*1.2944)
 sash(strip,l,joints,{base:4.441,sill:4.441,head:6.863,transom:5.793,frame:dark,clear:true,coating:.706})
 strip.front(6.471,5.619,-.243,12.964,2.522,slate,M.MATTE)
 limestone(q,l,7.032,.78,6.878,.644)
 p.box(.01,3.907,-19.254,.433,.287,8.399,0xbcaf94,M.CONCRETE,31)
 limestone(p.sub(13.294,-30.438,pi),l,0,13.294,.033,7.544)
 p.flat(6.643,7.578,-26.552,13.296,7.813,0xb3aa98,M.STONE)
 if(l){
  serviceDoor(q.sub(0,.011),l,1.037,.144,1.166,2.163,0x8f8773)
  for(let j=0;j<5;j++){
   const x=2.279+j*.827
   q.box(x,5.599,.028,.677,1.149,.183,skin,M.METAL)
   q.front(x,5.599,.123,.558,1.043,slate,M.WINDOW)
  }
 }
 return p
}


function greenRoof(p,l){
 // A terrace closes the back of the third floor. The west end of the
 // little service core rises one more storey above the equipment court.
 const q=p.sub(0,-22.619,pi)
 panel(q,-13.294,-11.294,7.521,11.385,.03,0xc6baa4)
 panel(q,-11.294,.207,10.114,11.219,0,pale,M.METAL)
 sash(q.sub(0,.028),l,[-11.294,-10.041,-8.889,-7.668,-6.461,-5.29,-4.023,-2.864,-1.821,-.806,.207],
  {sill:7.617,base:7.579,head:10.127,frame:silver,clear:true,coating:.444,transom:9.738,doors:[3,4]})
 q.front(-5.537,8.761,-.462,11.622,2.568,0x4b5f60,M.MATTE)
 for(let [x,z,X,Z]of [[-.044,-22.527,-.044,-30.439],[0,-30.446,13.281,-30.446],[13.271,-30.442,13.271,-22.614]]){
  const u=span(p,x,z,X,Z)
  u.box(0,7.935,0,u.len-.164,.712,.168,0xc3bba8,M.STUCCO,19)
  u.box(0,8.677,.017,u.len-.104,.084,.076,0x666764,M.METAL,51)
  const n=Math.ceil(u.len/1.641)
  for(let j=0;j<n;j++)u.pole((j+.5)*u.len/n-u.len/2,.021,8.221,.431,.026,silver,M.METAL,.026,5)
 }
 p.box(5.387,8.577,-24.011,6.808,2.019,2.791,0xa69d87,M.STUCCO,31)
 p.box(5.376,9.646,-24.033,6.889,.161,2.827,0xc4bdaa,M.TIN)
 // The north end of the roof deck has its own planting edge.
 if(l){
  const R=rng(1054)
  for(let x of [1.011,3.593,6.217,8.82,11.568]){
   const v=p.sub(x,-29.814,0,7.578)
   v.box(0,.251,0,1.299,.501,.641,0x8e785a,M.PLANK,31)
   for(let t of [-.358,.004,.377])bush(v,t,.497,0,.381,R.b(.376,.583),R.pick([0x526531,0x476046,0x68813e]),R,l)
  }
  for(let x of [3.547,7.921,11.558]){
   const v=p.sub(x,-27.49,x*.584,7.578)
   v.pole(0,0,-.007,.746,.049,dark,M.METAL,.044,7)
   v.pole(0,0,.686,.062,.477,0xb8a280,M.PLANK,.477,12)
   for(let j=0;j<3;j++){
    const u=v.sub(0,0,2*pi*j/3)
    u.box(0,.432,.793,.456,.058,.448,0x737f79,M.METAL)
    u.box(0,.666,1.007,.448,.45,.049,0x848e86,M.METAL)
    if(l===2)for(let a of [-1,1])for(let b of [-1,1])u.pole(a*.194,.793+b*.177,-.004,.428,.021,dark,M.METAL,.02,5,false)
   }
  }
  for(let [x,z,w,d,h]of [[2.817,-9.374,1.722,1.423,.653],[5.437,-10.087,1.579,1.483,.764],[8.091,-8.136,2.133,1.847,1.032],[12.272,-8.696,1.475,1.691,.865],[11.938,-12.434,1.618,2.734,1.333]])
   ventilator(p,l,x,x>11.41?11.408:11.221,z,w,d,h)
 }
}

// Each of the stackers has its own side guides and two wheel trays. An
// unoccupied upper lift leaves the lower parking spaces visible from Peral.
function lifts(p,l,g){
 if(g){
  g.rect(p,6.65,-7.559,13.194,15.118,.041)
  g.rect(p,6.619,-28.922,13.189,2.999)
  g.rect(p,.024,-25.151,.172,4.575)
  g.rect(p,13.178,-21.23,.168,12.565)
  return
 }
 const y=3.944
 p.box(6.651,y,-21.667,13.27,.238,12.865,0x928974,M.CONCRETE,32)
 p.front(6.588,1.951,-27.366,13.093,3.811,0xafa997,M.CONCRETE)
 p.sub(13.227,-15.123,pi).front(6.561,1.962,0,13.172,3.832,0xc9bfaa,M.CONCRETE)
 p.sub(13.181,-27.338,pi/2).front(6.069,1.959,0,12.257,3.801,0x867f72,M.CONCRETE)
 p.box(9.42,1.942,-25.361,7.449,3.71,3.919,0xbcb198,M.STUCCO,15)
 for(let z of [-17.114,-21.114,-25.057]){
  p.box(6.49,3.678,z,12.892,.312,.395,0xa7a394,M.CONCRETE,15)
  if(l)p.box(4.655,3.487,z,2.039,.069,.182,0xe8dbc8,M.GLOW)
 }
 for(let [x,z,a]of [[9.729,-16.652,0],[9.729,-19.314,0],[9.729,-21.976,0],[3.371,-25.851,pi]]){
  const t=p.sub(x,z,a)
  for(let side of [-1,1]){
   t.box(0,1.887,side*.694,5.017,.085,.506,0x5f6560,M.METAL)
   t.box(0,1.864,side*1.045,5.094,.168,.073,0x656863,M.METAL)
   if(l)for(let u of [-1,1]){
    t.box(u*1.083,1.724,side*1.112,.139,3.209,.133,0x586774,M.METAL)
    t.box(u*1.085,.231,side*1.112,.326,.143,.247,0x596572,M.METAL)
    if(l===2){
     t.box(u*1.087,1.79,side*1.195,.037,2.894,.024,silver,M.METAL)
     t.box(u*1.086,1.263,side*1.101,.149,.449,.179,0xcdaf42,M.METAL)
    }
   }
  }
 }
 if(!l)return
 p.front(9.526,1.514,-23.396,1.057,2.572,0x86786b,M.METAL)
 for(let z of [-16.56,-19.315,-21.99])p.box(7.146,1.041,z-1.035,.163,.468,.168,0x976f42,M.METAL)
 for(let x of [2.416,4.755,6.052])p.flat(x,.154,-19.573,.083,7.007,0xa8a38a,M.WHITELINE)
}
export function pressOffice(f,l,g){
 const p=f.sub(-68.148,-109.665)
 if(g)corner(p,0,g)
 else greenRoof(tower(f,l),l)
 lifts(p,l,g)
}
