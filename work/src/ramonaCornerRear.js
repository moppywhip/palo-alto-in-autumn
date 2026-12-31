// 1004 and 1006 Ramona. This is the tall clapboard building on Lane D
// West. Its two doors are on the opposite elevation, at different levels.
import {M,pi,rng} from './palette.js'
import {sash} from './carpentry.js'
import {sconce,course} from './woodwork.js'
import {bush,greens,pots} from './garden.js'
import {A,both,axis,groundPlan,entry,roofing,gable,address,white,chalk,glass,ink} from './ramonaCornerTrim.js'

const old=0xb9b9aa,cool=0x959d92,porcelain=0xd9d8c1,gray=0x9a9786
const flint=0x8c8374,bronze=0x786343,slate=0x6e6156,sill=0xede9dd
const north=724.684,south=732.817,east=56.972,west=47.512
const throat=727.478,top=5.239
const origin=b=>axis(b,50.12,730.034,.0121)
export const rearPlan=groundPlan(origin(null),[
 [west,north],[west,south],[54.668,south],[54.668,733.938],[55.964,733.938],[55.964,south],
 [east,south],[east,throat],[53.287,throat],[53.287,north]
])
const landing=entry(origin(null).sub(east,728.309,-A),1.839,0,1.189,.394,1.452,2,.294,0xa0755b,flint)
export const courtEntries=[landing,entry(origin(null).sub(55.964,733.412,-A),1.129,0,.637,.298)]
function roofs(f,l){
 const X=50.014,u=46.527,v=53.697,Z=729.964
 const high=6.868,tip=6.463,eave=5.134
 const dx=(high-eave)/(v-X),dz=(tip-eave)/(733.222-Z)
 const meet=729.376
 roofing(f,l,[
  [u,724.243,5.233],[X,724.243,6.779],[v,724.243,eave],[v,726.974,eave],
  [57.472,726.974,eave],[57.472,Z,6.407],[57.472,733.222,5.09],[u,733.222,5.243],
  [X,meet,high],[X+(high-tip)/dx,Z,tip]
 ],[[.474,.005,0,1,8,7],[-dx,0,1,2,3,9,8],
  [0,(tip-eave)/(Z-726.974),3,4,5,9],[-.014,-dz,9,5,6,7,8]],
 [0,1,2,3,4,5,6,7],slate,porcelain)
 const strip=f.sub(X,north,pi)
 gable(strip,0,6.409,5.267,6.742,old,M.CLAP)
 const side=f.sub(east,Z,-A)
 gable(side,0,5.576,5.262,6.38,old,M.CLAP)
 // The small enclosed stair projects over the southern door.
 f.box(55.337,3.497,733.351,1.171,2.203,1.157,old,M.CLAP,13)
 roofing(f,l,[[54.649,732.74,5.099],[56.038,732.74,5.099],
  [56.038,734.019,4.588],[54.649,734.019,4.588]],[[0,-.4,0,1,2,3]],
 [0,1,2,3],slate,porcelain)
 for(const s of both){
  const x=55.337+s*.585
  f.b.tri(f.p(x,4.552,732.79),f.p(x,5.025,732.79),f.p(x,4.552,733.931),
   old,M.CLAP,[s*f.u,0,s*f.v],[0,0,0,.211,.515,0])
 }
 if(!l)return
 for(const q of [strip.sub(0,.448),side.sub(0,.499)]){
  const end=q.u>-.5,half=end?3.052:3.596,high=end?6.407:6.779
  for(const s of both){
   q.beam([0,high-.199,.039],[s*half,5.011,.039],.118,.071,chalk,M.PLANK)
   q.beam([0,high-.049,.071],[s*half,5.126,.071],.064,.079,white,M.PLANK)
  }
 }
 for(let j=0;j<17;j++){
  const z=724.621+j*.516
  f.beam([46.565,5.063,z],[46.989,5.266,z],.121,.078,porcelain,M.PLANK)
 }
 f.pipe([46.461,5.134,724.274],[46.461,5.141,733.23],.055,cool,M.METAL,.055,8)
}

// The two long sashes have a row of narrow vertical lights across
// the top. Thin curtains sit just behind the lower panes.
function upper(q,x,w,l){
 sash(q,x,3.989,.008,w,1.425,1,sill,l,1,glass)
 if(l<2)return
 for(let i=-3;i<=3;i++)q.front(x+i*(w-.064)/8,4.118,.075,.018,.157,sill,M.PLANK)
 q.box(x,4.209,.081,w-.088,.033,.039,sill,M.PLANK,29)
 q.front(x,3.647,.034,w-.14,.626,0xadb5b6,M.BLINDS)
}

function garageDoor(q,l){
 q.box(0,1.261,.014,2.568,2.256,.074,ink,M.PLANK)
 q.box(0,1.246,.054,2.467,2.185,.062,porcelain,M.PLANK,29)
 for(const s of both)q.box(s*1.305,1.282,.116,.127,2.337,.154,white,M.PLANK,15)
 q.box(0,2.414,.1,2.769,.133,.163,white,M.PLANK)
 for(let i=-1.5;i<=1.5;i++){
  const x=i*.598
  q.front(x,2.043,.089,.486,.309,0x616e6e,M.WINDOW)
  if(l){
   for(const s of both){
    q.box(x+s*.26,2.043,.103,.033,.378,.027,white,M.PLANK,29)
    q.box(x,2.043+s*.174,.103,.503,.034,.027,white,M.PLANK,29)
   }
   q.front(x,2.043,.121,.028,.308,chalk,M.PLANK)
  }
  if(l===2)for(let j=0;j<3;j++){
   const y=.432+j*.53
   q.front(x,y,.088,.503,.378,0xbcbda8,M.PLANK)
   q.front(x,y,.092,.451,.309,0xd3d1bb,M.PLANK)
   q.box(x,y-.171,.098,.481,.032,.033,chalk,M.PLANK,29)
  }
 }
 if(!l)return
 for(let j=0;j<3;j++)q.front(0,.705+j*.531,.099,2.453,.016,0x7e7f70,M.PLANK)
 q.box(0,.987,.109,.087,.091,.034,bronze,M.METAL)
 q.box(0,1.003,.143,.169,.032,.047,ink,M.METAL)
 if(l===2)for(const s of both){
  q.box(s*.112,.332,.128,.037,.097,.061,ink,M.METAL)
  q.box(s*.112,.331,.161,.031,.102,.031,bronze,M.METAL)
 }
}
function laneWall(f,l){
 // The eave at the lane is a narrow straight line. The upper wall
 // sits over half a metre ahead of the recessed concrete threshold.
 const q=f.sub(west,728.75,A),face=q.sub(0,.548)
 q.box(0,3.922,.271,8.132,2.803,.554,old,M.CLAP,47)
 q.box(0,2.542,.234,8.213,.143,.671,cool,M.PLANK)
 q.box(0,5.207,.011,8.18,.212,.087,porcelain,M.PLANK,15)
 face.box(0,2.702,.027,8.133,.119,.087,porcelain,M.PLANK)
 for(const s of both)face.box(s*4.006,3.899,.027,.122,2.536,.091,white,M.PLANK,29)
 for(const x of [-2.867,-1.346,1.446,2.848])upper(face,x,1.026,l)
 for(const x of [-2.492,.335])garageDoor(q.sub(x,0),l)
 sash(q,2.864,1.746,.008,1.419,.609,2,chalk,l,1,0x68766e)
 for(const x of [-3.983,1.862,3.991])q.box(x,1.311,.113,.145,2.421,.291,white,M.PLANK,31)
 sconce(q,-1.077,2.093,.071,l)
 if(!l)return
 course(face,0,.004,8.037,2.818,5.034,old,l,.098,.019)
 for(const x of [-3.926,-1.079,1.766,3.919]){
  q.beam([x,2.094,.133],[x,2.512,.51],.107,.093,porcelain,M.PLANK)
  q.box(x,2.476,.357,.162,.101,.517,porcelain,M.PLANK,47)
 }
 // Two short elbows bridge the projection before the pipes
 // continue to the concrete on the wall below.
 for(const x of [-3.897,3.873]){
  const route=[[x,.149,.38],[x,.226,.221],[x,2.379,.221],[x,2.693,.626],[x,4.921,.626],[x,5.138,1.044]]
  for(let j=1;j<route.length;j++)q.pipe(route[j-1],route[j],.045,cool,M.METAL,.045,7)
  if(l===2)for(const [y,z]of [[.529,.221],[2.324,.221],[2.82,.626],[4.709,.626]])
   q.box(x,y,z-.032,.113,.048,.122,gray,M.METAL)
 }
 if(l<2)return
 const p=q.sub(2.108,.063)
 p.box(0,.973,.066,.342,.557,.155,0x777972,M.METAL)
 p.pipe([0,1.154,.134],[0,1.154,.235],.126,flint,M.METAL,.122,13)
 p.disk(0,1.154,.239,.087,.087,0xc9c7ae,M.GLASS,16)
 p.pipe([0,.693,.061],[0,.124,.061],.028,gray,M.METAL)
 p.pipe([0,1.263,.063],[0,2.434,.063],.024,gray,M.METAL)
}

function studio(f,l){
 const q=f.sub(55.964,733.412,-A)
 q.box(.048,1.299,-.647,1.171,2.45,1.298,old,M.CLAP,15)
 q.box(0,1.377,.043,1.068,2.241,.103,porcelain,M.PLANK)
 q.box(0,1.348,.109,.912,2.105,.079,0xcecdb7,M.PLANK,29)
 q.box(0,.207,.315,1.129,.181,.644,gray,M.CONCRETE,31)
 if(!l)return
 q.box(0,.305,.403,.816,.02,.392,0x886349,M.FABRIC,31)
 for(const s of both){
  q.box(s*.497,1.368,.122,.084,2.212,.093,sill,M.PLANK,29)
  for(const [y,h]of [[.765,.576],[1.534,.711],[2.136,.279]]){
   q.front(s*.195,y,.159,.304,h,0xb4b496,M.PLANK)
   q.front(s*.195,y,.164,.251,h-.048,0xd4d1bc,M.PLANK)
  }
 }
 q.box(0,1.137,.208,.472,.166,.171,porcelain,M.METAL)
 q.box(0,1.234,.214,.509,.036,.203,chalk,M.PLANK)
 q.front(0,1.189,.295,.361,.012,0x74684f,M.METAL)
 q.box(.387,1.105,.172,.072,.191,.059,ink,M.METAL)
 q.ball(.387,1.105,.236,.049,bronze,M.METAL)
 q.ball(.387,1.239,.196,.037,bronze,M.METAL)
 q.ball(0,1.808,.171,.061,bronze,M.METAL,.085,.033)
 q.pipe([-.042,1.804,.225],[.042,1.804,.225],.017,0xc6a15d,M.METAL)
 q.box(-.516,1.173,.174,.021,.196,.026,ink,M.METAL)
 address(q,-.504,1.704,.178,'1006')
}

function gardenPorch(f,l){
 const q=f.sub(east,728.309,-A)
 q.box(0,1.403,.043,1.031,2.078,.164,chalk,M.PLANK)
 q.box(0,1.382,.138,.86,2.002,.077,0xc7bca6,M.PLANK,29)
 q.front(0,1.68,.181,.717,1.018,0x647269,M.WINDOW)
 q.box(0,.236,.593,1.838,.312,1.199,0xa56c51,M.BRICK,31)
 q.flat(0,.394,.595,1.839,1.193,0xbf8f76,M.BRICKWALK)
 landing.draw(q.b,l)
 for(const s of both){
  q.box(s*.848,1.502,1.095,.123,2.281,.132,chalk,M.PLANK,15)
  q.box(s*.848,.519,1.095,.16,.291,.168,sill,M.PLANK)
  q.box(s*.848,2.631,.551,.135,.147,1.218,porcelain,M.PLANK)
 }
 q.box(0,2.605,1.092,1.827,.159,.163,chalk,M.PLANK)
 roofing(q,l,[[-1.158,0,2.697],[0,0,3.19],[1.158,0,2.697],
  [1.158,1.569,2.697],[0,1.569,3.19],[-1.158,1.569,2.697]],
 [[.426,0,0,1,4,5],[-.426,0,1,2,3,4]],[0,1,2,3,4,5],slate,white)
 if(!l)return
 for(const side of both){
  const u=.845*side
  for(let j=0;j<4;j++){
   const a=j*pi/8,b=(j+1)*pi/8
   const p=t=>[side*(.424+.417*Math.cos(t)),2.175+.391*Math.sin(t),1.092]
   q.beam(p(a),p(b),.075,.113,porcelain,M.PLANK)
  }
  q.beam([u,2.242,1.109],[u,2.623,.721],.071,.097,porcelain,M.PLANK)
  for(let j=0;j<5;j++)q.beam([0,3.057,.073+j*.347],[side*1.069,2.616,.073+j*.347],.069,.075,white,M.PLANK)
 }
 q.beam([0,3.097,-.021],[0,3.097,1.574],.125,.103,sill,M.PLANK)
 q.box(0,2.013,.207,.787,.042,.051,chalk,M.PLANK)
 q.box(0,2.183,.208,.032,.319,.049,chalk,M.PLANK)
 q.ball(-.358,1.258,.226,.048,bronze,M.METAL)
 sconce(q,-.701,2.136,.027,l)
 q.box(-.521,1.428,.128,.129,2.089,.072,white,M.PLANK,29)
 address(q,-.521,1.885,.174,'1004')
 const R=rng(1004)
 pots(q,.756,.624,R,l,.865,0xc96078,.395)
 pots(q,.887,1.558,R,l,.691,0xbf6594,.135)
}

export function duplex(b,rec,l,g){
 const f=origin(b)
 if(g){
  const deck=f.sub(east,728.309,-A)
  for(const s of both)g.post(deck,s*.848,1.095,.083)
  g.post(deck,.756,.624,.197)
  g.post(deck,.887,1.558,.157)
  g.rect(f,57.553,730.367,1.188,2.295,.037)
  return
 }
 // Two interlocking volumes with a clipped rear slope and lower
 // cross ridge over the wing facing the shared garden.
 for(const [x,z,X,Z]of [[west,north,53.287,south],[53.266,throat,east,south-.012]]){
  f.box((x+X)/2,.19,(z+Z)/2,X-x,.326,Z-z,flint,M.CONCRETE,15)
  f.box((x+X)/2,(top+.316)/2,(z+Z)/2,X-x,top-.316,Z-z,old,M.CLAP,15)
 }
 roofs(f,l)
 laneWall(f,l)
 const q=f.sub(east,730.117,-A)
 for(const x of [-2.049,-.496,1.286])upper(q,x,1.043,l)
 sash(q,-1.878,1.68,.008,1.2,1.287,1,white,l,1,glass)
 sash(f.sub(56.495,south-.012),0,1.68,.007,.811,1.287,1,white,l,1,glass)
 const clay=0xb97755
 q.box(-.25,.287,.504,2.247,.33,1.151,clay,M.BRICK,15)
 q.flat(-.25,.46,.539,2.235,1.047,0x564337,M.SOIL)
 if(l){
  for(const s of both){
   q.box(-.25+s*1.091,.476,.587,.109,.077,1.192,clay,M.BRICKWALK,31)
   q.box(s*2.618,2.732,.041,.125,4.965,.104,chalk,M.PLANK,29)
  }
  q.box(-.25,.472,1.141,2.255,.075,.135,clay,M.BRICKWALK,31)
  q.pipe([-2.523,.162,.115],[-2.523,4.864,.115],.043,cool,M.METAL)
  q.pipe([-2.523,4.864,.115],[-2.523,5.179,.505],.045,cool,M.METAL)
  q.pipe([-1.974,2.737,.05],[1.625,2.737,.05],.015,cool,M.METAL,.015,5)
  q.pipe([-1.974,2.737,.05],[-1.974,3.04,.05],.015,cool,M.METAL,.015,5)
  course(q,0,.003,5.164,.331,5.039,old,l,.098,.018)
  course(f.sub(56.464,south-.012),0,0,.968,.339,5.043,old,l,.098,.013)
  q.pole(-1.118,.805,.471,.232,.126,0x9f6f29,M.GLAZE,.162,9)
  q.pole(-1.118,.805,.659,.051,.168,0xe4aa39,M.GLAZE,.167,9)
  q.pole(-1.118,.805,.711,.013,.136,0x553623,M.SOIL,.136,9)
  if(l===2){
   const tip=[-1.239,2.01,.629]
   q.pipe([-1.118,.723,.805],tip,.015,0x4b6438,M.BARK,.008,5)
   for(let j=0;j<4;j++){
    const a=1.352+j*.21,s=j%2?-1:1
    q.pipe([-1.183,a,.736],[-1.172+s*.229,a+.09,.671],.01,0x43522e,M.BARK,.006,4)
    q.ball(-1.172+s*.226,a+.09,.671,.061,0x526d35,M.MOSS,.014,.049,6)
   }
   for(let j=0;j<6;j++)q.ball(tip[0]+.038*Math.cos(j*1.05),tip[1]+.034*Math.sin(j*1.05),tip[2],.034,white,M.FABRIC,.034,.029,5)
  }
  const r=rng(1006)
  for(let i=0;i<8;i++)bush(q,r.b(-1.203,.617),.46,r.b(.274,.896),r.b(.283,.484),r.b(.68,1.17),r.pick(greens),r,l,i%5?0:0xb35d71)
  const pot=q.sub(-2.243,.418)
  pot.pole(0,0,.151,.224,.114,0x394e75,M.GLAZE,.155,11)
  pot.pole(0,0,.33,.061,.163,0x5b6a86,M.GLAZE,.162,11)
  bush(pot,0,.379,0,.267,.207,0x6e8a37,r,l,0xc379c3)
 }
 studio(f,l)
 gardenPorch(f,l)
 const southWall=f.sub(51.51,south)
 southWall.beam([-4.551,5.231,.038],[1.765,5.134,.038],.159,.117,porcelain,M.PLANK)
 const northWall=f.sub(50.091,north,pi)
 for(const [p,u,w] of [[southWall,-2.311,1.121],[southWall,.815,1.188],[northWall,-1.619,1.127],[northWall,1.42,1.19]])
  upper(p,u,w,l)
 for(const [u,h]of [[-.882,1.954],[1.691,1.664]])sash(northWall,u,h,0,1.304,.856,2,sill,l,1,glass)
 sash(southWall,1.695,1.781,0,.838,.774,1,sill,l,1,glass)
 if(l)for(const [p,x]of [[southWall,-3.92],[northWall,-3.136],[northWall,2.475]])
  p.box(x,2.668,.045,.099,5.03,.126,chalk,M.PLANK,29)
}
