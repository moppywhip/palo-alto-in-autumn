// Between the two tall boundary hedges, 926 has a slate ridge parallel
// to the drive, stepped down over the long porch. At 936–940, two floors
// of windows face the street and cars park in tandem behind the end post.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {sash,profile} from './carpentry.js'
import {hipped,downspout,transomDoor,sconce} from './woodwork.js'
import {pair,skin,landing,molding,pave,border,chimney,cart} from './eastHomeParts.js'
import {slider,rail,boxDoor} from './eastHomeModern.js'
import {overheadPanels} from './eastHomeEmma.js'
import {slats} from './eastHomeContemporary.js'
import {parkKip} from './eastHomeKipling.js'
import {flags} from './eastHomePorches.js'
import {tuft,pots,bush,gardenTree} from './garden.js'

const h=pi/2,cream=0xf3ebdf,stone=0xa58e74,dove=0xbeb4a6,slate=0x5b5857,white=0xf5edde
const bark=0x775235,iron=0x413b32,clay=0xb36743,shade=0x5e4439,cherry=0x75412d,brick=0x99634e
const ash=0xc5c0a9,pine=0x455337,wood=0x856147,putty=0xe4d8bb,soffit=0xddd4c1,coal=0x332f2a
const terra=0xb47859,linen=0xf0e7d3,slab=0xb5a391,redwood=0x905331,grass=0x747c3a,leaf=0x435c2e
const olive=0x586431,loam=0x725138,mint=0x6b8372,amber=0x9d6f36,bronze=0x604738
export const triplexCars=[
 [499.378,629.442,.032,0,0x465458,.143],
 [494.226,637.411,pi-.007,2,0xd7d4c7,.146],
 [488.848,637.379,.014,4,0x364649,.146],
 [471.967,641.262,h+.017,0,0xcabdb2,.14]
]
const mixedHedge=[
 [474.034,634.111,9.616,1.514],[475.737,633.906,10.183,1.393],
 [479.264,633.896,10.352,1.487],[481.983,633.831,10.018,1.396],
 [484.032,634.047,9.613,1.373],[488.812,633.901,8.494,1.473],
 [493.783,634.037,8.819,1.414],[495.737,633.832,8.038,1.233],
 [497.747,633.849,6.732,1.205],[499.291,633.896,5.387,1.17],
 [500.714,633.684,4.123,1.081],[502.086,633.616,3.827,.667]
]
export function installTriplex(data){
 const t=data.b.find(r=>r[0]===50716)
 if(t){
  // Roof outline includes the bays on the north side. Shift only the
  // two points on this wall to the ground-floor facade.
  t[4]=[475.752,645.562,496.889,645.716,496.944,639.189,475.795,639.032]
 }
 // Three large circular crowns are a row of narrower overlapping
 // evergreens in the county aerial and laser profile.
 for(let t of data.t)if(t[1]===634&&[477,486,491].includes(t[0])){
  t[4]=1.708
  t[2]=5
  t[8]=[5,0,-8,-28,14,-29,23]
  if(t[9])t[9]=''
 }
}
function stoneSash(q,l,x,y,w,n=2,t=1.521){
 const f=q.sub(x,.035)
 sash(f,0,y,.014,w,t,n,cream,l,3,0x807974)
 f.box(0,y-t/2-.126,.053,w+.289,.147,.162,white,M.PLANK)
 if(l){
  for(let s of pair)f.box(s*(w/2+.087),y,.075,.114,t+.219,.094,cream,M.PLANK)
  molding(f,l,0,y+t/2+.119,.035,w+.284,white)
  f.front(0,y+.277,.045,w-.066,t*.467,0xbeb4a3,M.BLINDS,[0,0,1,.46])
 }
}
function slateRoof(q,l){
 const wing=q.sub(.383,-9.119)
 skin(wing,.241,-4.131,8.749,8.247,.106,5.968,dove,M.SHAKE)
 skin(wing,-1.169,-7.872,6.291,6.475,.142,5.902,dove,M.SHAKE)
 skin(wing,3.892,-4.291,4.742,8.547,.073,4.813,dove,M.SHAKE)
 profile(wing,[[-4.736,5.934],[0,8.251],[4.325,6.236]],11.661,slate,dove,white,l,M.SHAKE,M.SLATE,.437)
 wing.beam([5.038,5.943,-3.962],[6.732,4.937,-3.962],.136,9.113,slate,M.SLATE)
 wing.box(6.69,4.854,-3.982,.173,.182,9.106,white,M.PLANK)
 const center=q.sub(-.317,-3.378)
 skin(center,.103,-3.639,7.988,7.264,.116,5.736,dove,M.SHAKE)
 profile(center,[[-4.459,5.714],[.258,7.419],[4.329,5.727]],6.991,slate,dove,cream,l,M.SHAKE,M.SLATE,.431)
 for(let x of [-2.131,.172,2.42]){
  stoneSash(center,l,x,4.744,1.612,2,1.438)
 }
 center.box(0,5.741,.093,8.184,.122,.295,ivory,M.PLANK)
 center.box(.27,6.597,.089,1.027,.399,.178,white,M.PLANK)
 for(let j=0;j<6;j++)center.box(.27,6.482+j*.049,.204,.871,.024,.096,shade,M.PLANK)
 for(let s of pair){
  for(let i=0;i<3;i++)center.box(s*(1.241+i*1.077),6.519-i*.41,.223,.156,.134,.47,cream,M.PLANK)
 }
 const back=wing.sub(-1.047,-11.141,pi)
 for(let s of pair)stoneSash(back,l,s*1.435,4.754,1.602,2)
 transomDoor(back,0,.488,cherry,white,l)
 landing(back.sub(0,.28),l,1.548,.891,.516,3,brick)
 for(let s of pair){
  let side=wing.sub(s<0?-4.308:6.289,-4.316,-h*s)
  for(let x of [-2.068,1.493]){
   stoneSash(side,l,x,1.736,1.681,2)
   stoneSash(side,l,x,4.087,1.271,2,1.04)
  }
 }
 chimney(q.sub(2.344,-8.587),l,.841,.834,4.516,8.359,brick)
 chimney(q.sub(-3.637,-15.328),l,.727,1.21,4.737,7.371,brick)
}
const ivory=0xf1e8d9
function porch926(q,l){
 const g=q.sub(-3.087,-1.947)
 skin(g,.117,-4.339,3.443,8.632,.072,3.019,dove,M.SHAKE)
 g.beam([0,2.881,.243],[0,4.064,-3.971],.168,3.971,slate,M.SLATE)
 g.box(0,2.816,.221,3.978,.179,.194,cream,M.PLANK)
 overheadPanels(g,l,2.688,2.237,putty,true,4)
 for(let s of pair)sconce(g,1.482*s,2.18,.081,l)
 const p=q.sub(2.602,-.047)
 skin(p,.672,-5.611,6.873,6.231,.099,3.349,dove,M.SHAKE)
 for(let s of pair){
  const x=.672+3.436*s
  p.b.quad(p.p(x,3.312,-2.51),p.p(x,3.354,-2.51),p.p(x,4.114,-5.703),p.p(x,3.312,-5.703),dove,M.SHAKE)
 }
 p.box(3.219,3.158,-6.553,1.744,1.947,1.655,dove,M.SHAKE)
 p.box(3.219,4.168,-7.285,2.041,.141,3.399,slate,M.SLATE)
 p.box(3.211,4.063,-5.643,2.087,.118,.122,ivory,M.PLANK)
 skin(p,-1.199,-2.326,5.031,2.294,.101,2.72,dove,M.CLAP)
 p.box(.215,.279,-1.381,7.473,.402,2.785,brick,M.BRICK)
 p.box(.224,.509,-1.377,7.555,.072,2.811,putty,M.LIMESTONE)
 p.beam([.33,2.756,.375],[.33,4.119,-5.773],.137,8.192,slate,M.SLATE)
 p.box(.332,2.657,.336,8.211,.149,.183,white,M.PLANK)
 p.box(.337,2.615,-1.247,7.943,.093,3.218,cream,M.PLANK)
 p.box(.322,2.492,.062,7.863,.177,.202,cream,M.PLANK)
 for(let x of [-3.302,-1.498,1.039,3.712]){
  p.box(x,.883,.037,.443,.698,.432,brick,M.BRICK)
  p.box(x,1.271,.034,.497,.107,.496,ash,M.STONE)
  p.box(x,1.88,.036,.201,1.103,.212,white,M.PLANK)
  p.box(x,2.363,.04,.314,.116,.297,ivory,M.PLANK)
  if(l)for(let s of pair){
   if(x*s>2.87)continue
   p.beam([x+s*.014,2.105,.103],[x+s*.379,2.404,.103],.091,.107,cream,M.PLANK)
  }
 }
 // One projecting sash, entry against the recessed wall, then a low
 // matching light beside the return.
 const d=p.sub(-.238,-1.159)
 boxDoor(d.sub(0,0,0,.415),l,cherry,true)
 stoneSash(d,l,-2.117,1.629,1.519,2,1.227)
 let win=p.sub(2.273,-2.474)
 stoneSash(win,l,.128,1.694,2.137,3,1.226)
 landing(p.sub(-.238,.049),l,2.033,.822,.546,3,brick)
 p.box(-.246,2.467,.192,.445,.178,.069,white,M.PLANK)
 if(l){
  sign(p,-.246,2.475,.233,.359,.112,'926',iron,'Fraunces',650,2)
  sconce(d,.739,1.756,.083,l)
  downspout(p,3.823,.044,2.715,cream,l,.228)
  for(let s of pair){
   const x=-.249+1.126*s
   p.box(x,.382,.381,.222,.585,.914,brick,M.BRICK)
   p.box(x,.681,.385,.247,.075,.967,putty,M.STONE)
  }
 }
}
function modern926(b,r,l,nav){
 const q=new Frame(b,497.844,626.245,-h+.01)
 if(nav){
  nav.rect(q,2.376,.398,2.527,1.151,.044)
  parkKip(nav,triplexCars[0])
  return
 }
 slateRoof(q,l)
 porch926(q,l)
 const R=rng(926)
 flags(q.sub(2.371,.791),1.671,4.436,0xc0a28a,9261,l,.146)
 pave(q.sub(-3.083,-1.974),3.077,7.214,.143,0xbcae99,M.CONCRETE,4)
 q.flat(.523,.126,2.593,12.809,4.984,grass,M.GRASS)
 border(q.sub(-.532,1.011),l,2.679,1.539,.965,leaf,rose,9261)
 border(q.sub(4.752,1.124),l,2.394,1.355,.896,pine,0,9262,true)
 border(q.sub(-5.163,-3.156,h),l,6.326,1.182,.832,pine,0,9263,true)
 border(q.sub(7.298,1.093),l,1.331,3.986,1.74,pine,0,9264)
 if(l){
  gardenTree(q,-.36,2.11,3.469,1.28,0xb66a23,92623,l)
  gardenTree(q,5.841,2.336,3.415,1.154,0x8a3724,92628,l)
  for(let i=0;i<18;i++)tuft(q,R.b(3.572,6.797),.129,R.b(.92,2.347),R.b(.21,.463),R.b(.224,.39),olive,R)
  for(let x of [.956,3.751])pots(q,x,.517,R,l,.822,rose)
  cart(q.sub(-5.296,-1.129,-.878),l)
 }
}
const rose=0xb65f54
const stops=[-.383,-4.633,-8.83,-13.144,-17.3,-20.734]
export function stairWell(q,l,d,n,h,w,c,metal=iron){
 const rise=(h-.126)/n,tread=d/n
 for(let s of pair){
  const x=s*(w/2-.063)
  q.beam([x,h-.139,0],[x,.035,d],.162,.113,c,M.METAL)
  q.beam([x,h+.934,0],[x,1.037,d],.061,.057,metal,M.METAL)
  q.beam([x,h+.347,0],[x,.459,d],.04,.042,metal,M.METAL)
  if(l)for(let i=0;i<=n;i++)q.box(x,h+.274-i*rise,tread*i,.037,1.346,.037,metal,M.METAL)
 }
 for(let i=0;i<n;i++){
  const y=h-rise*i,z=tread*(i+.5)
  q.box(0,y-.062,z,w-.132,.122,tread+.021,c,M.CONCRETE)
  q.box(0,y-.033,z+tread/2,w-.106,.05,.064,soffit,M.METAL)
 }
}
function upper(q,l){
 skin(q,.097,-10.469,9.865,20.893,2.681,5.358,soffit,M.STUCCO)
 hipped(q.sub(.041,-10.509),10.784,21.957,5.341,7.292,0x817a6c,cream,l,.122)
 q.box(.077,5.186,-10.485,10.347,.169,21.36,cream,M.PLANK)
 for(let [u,w,n,d] of [[-3.269,2.15,3,.413],[-.04,2.614,3,.177],[3.41,2.503,3,.744]]){
  q.box(u,4.049,.019,w+.346,1.662,.11,white,M.PLANK)
  slider(q,l,u,4.164,.088,w,1.271,n,bronze,d)
  q.box(u,3.388,.083,w+.106,.181,.141,white,M.PLANK)
  if(l){
   q.box(u,4.952,.217,w+.519,.067,.509,0xa68f77,M.METAL)
   for(let s of pair)q.beam([u+s*w*.402,4.655,.079],[u+s*w*.402,4.941,.429],.033,.046,bronze,M.METAL)
  }
 }
 for(let s of pair){
  let side=q.sub(s>0?5.033:-4.839,-10.507,-s*h)
  for(let [x,w]of [[-8.244,1.943],[-4.196,2.357],[-.246,1.468],[3.821,2.213],[8.126,2.373]]){
   if(s<0&&x<3&&x>-6)continue
   slider(side,l,x,4.041,.054,w,1.243,2,bronze,x<0?.616:.403)
   side.box(x,3.294,.042,w+.238,.112,.155,white,M.PLANK)
  }
  for(let j of [-10.286,10.314])downspout(side,j,.018,5.237,linen,l,.265)
 }
 const end=q.sub(.107,-20.947,pi)
 for(let x of [-3.116,.142,3.327]){
  slider(end,l,x,4.13,.041,2.483,1.333,3,bronze,.636)
  if(x>-2)slider(end,l,x,1.567,.041,1.988,1.17,2,bronze,.227)
 }
 chimney(q.sub(.981,-8.356),l,.659,.764,5.334,6.946,putty)
}
function carport(q,l){
 const left=q.sub(-1.774,-10.508)
 skin(left,0,.008,6.316,20.871,.086,2.719,putty,M.STUCCO)
 q.box(3.329,2.704,-10.52,3.981,.155,20.979,shade,M.PLANK)
 q.box(.117,2.62,-.029,10.084,.207,.255,putty,M.PLANK)
 q.box(.083,2.733,.106,10.189,.063,.189,white,M.PLANK)
 for(let v of stops){
  q.box(4.827,1.315,v,.158,2.487,.164,mint,M.METAL)
  q.box(4.827,.359,v,.238,.574,.231,slab,M.CONCRETE)
  q.box(4.825,2.487,v,.254,.167,.219,bronze,M.METAL)
  if(l){
   q.box(2.888,2.612,v,4.012,.151,.243,bronze,M.PLANK)
   q.box(2.873,2.52,v,.154,.069,1.403,ivory,M.LIT)
  }
 }
 const front=q.sub(-1.887,-.057)
 boxDoor(front.sub(1.749,.05),l,mint,true)
 slider(front,l,-1.148,1.488,.056,2.726,1.397,3,bronze,-.67)
 for(let s of pair)front.box(s*3.021,1.297,.051,.154,2.451,.142,white,M.PLANK)
 front.box(-1.151,.739,.097,2.975,.115,.179,white,M.PLANK)
 if(l){
  sconce(front,1.019,1.789,.069,l)
  sign(front,1.031,1.263,.081,.373,.141,'936',iron,'Sans',660,3)
  for(let [i,label] of ['936','938','940'].entries()){
   const x=.582+i*.229
   q.box(x,1.349,.122,.224,.396,.158,tint(mint,.817),M.METAL)
   q.box(x,1.543,.157,.239,.046,.151,mint,M.METAL)
   q.front(x,1.451,.207,.161,.036,coal)
   sign(q,x,1.368,.206,.142,.054,label,cream,'Sans',600,1)
   q.disk(x,1.224,.21,.017,.017,0xb6ae94,M.CHROME,6)
  }
  const service=q.sub(1.413,-10.531,-h)
  for(let x of [-6.728,-1.791,2.044])slider(service,l,x,1.848,.018,1.337,.753,2,bronze,.824)
  boxDoor(service.sub(6.748,.031),l,mint,false,'938')
  for(let j=0;j<4;j++){
   let x=8.141+.413*j
   service.box(x,1.591,.15,.319,.593,.196,0x78776b,M.METAL)
   service.disk(x,1.725,.259,.102,.102,cream,M.METAL,8)
   service.pole(x,.143,.155,1.171,.029,0x918e7d,M.METAL)
  }
  q.flat(2.971,.148,-9.637,3.069,.068,white,M.WHITELINE)
 }
}
function southStair(q,l){
 const p=q.sub(-4.961,-10.745,h)
 for(let x of [-8.147,-4.213,-.333,3.17,8.23])slider(p,l,x,1.496,.024,1.777,1.133,2,bronze,.622)
 p.box(0,2.781,1.064,6.585,.227,2.157,slab,M.CONCRETE)
 p.box(0,2.867,1.119,6.733,.098,2.198,mint,M.PLANK)
 for(let x of [-2.9,2.903])p.box(x,1.408,1.879,.137,2.611,.134,bronze,M.METAL)
 rail(p.sub(0,2.112),l,6.651,2.897,.912,bronze)
 for(let s of pair)rail(p.sub(3.275*s,1.105,-h*s),l,1.947,2.911,.942,bronze)
 boxDoor(p.sub(1.124,.036,0,2.777),l,mint,false,'940')
 slider(p,l,-1.516,4.212,.028,1.767,1.357,2,bronze,.735)
 stairWell(p.sub(-3.244,1.149,h),l,4.31,16,2.91,1.194,0x8f8c7d,bronze)
 if(l){
  p.beam([0,5.184,.059],[0,5.032,2.189],.144,6.829,ash,M.PLANK)
  for(let j=-3;j<=3;j++)p.box(j*.956,4.01,2.077,.062,2.064,.062,mint,M.METAL)
  pots(p,2.412,1.437,rng(94017),l,.75,0xd2736a,2.922)
 }
}
function triplex938(b,r,l,nav){
 const q=new Frame(b,496.924,640.554,-h+.008)
 if(nav){
  for(let c of triplexCars.slice(1))parkKip(nav,c)
  for(let v of stops)nav.post(q,4.829,v,.136)
  nav.rect(q,-6.116,-12.834,2.103,10.932,.083)
  nav.rect(new Frame(null,487.441,634.014),0,0,28.997,.129,.048)
  return
 }
 carport(q,l)
 upper(q,l)
 southStair(q,l)
 pave(q.sub(3.091,-25.476),3.533,31.846,.146,0xab9b85,M.CONCRETE,10)
 pave(q.sub(-.163,.089),1.416,6.112,.143,0xb4ab99,M.CONCRETE,4)
 pave(q.sub(-5.933,-19.072),1.547,21.291,.15,0xb1a38c,M.CONCRETE,7)
 q.flat(-2.807,.132,2.816,5.612,6.416,grass,M.GRASS)
 q.flat(-.398,.14,-24.266,10.718,6.109,slab,M.CONCRETE)
 border(q.sub(-2.952,.732),l,4.036,1.108,.661,leaf,0,93821)
 border(q.sub(-3.476,4.112),l,1.974,1.259,.711,leaf,0,93872)
 slats(new Frame(b,487.867,634.052),l,29.237,1.613,0x856847,.142)
 const R=rng(93820)
 for(let [x,z,t,w]of mixedHedge){
  const p=new Frame(b,x,z)
  gardenTree(p,0,0,t*.932,w,0x586b37,x+z,l||1)
  if(l)bush(p,0,.13,0,w*.714,2.433,0x394f2d,R,1)
 }
 if(l){
  for(let j=0;j<31;j++)tuft(q,R.b(-5.272,-1.227),.142,R.b(1.068,2.017),.391,R.b(.286,.477),olive,R)
  gardenTree(q,-3.161,3.966,3.019,1.182,0xa36831,93826,l)
  pots(q,-1.247,.779,R,l,.829,rose)
  for(let j=0;j<3;j++)cart(q.sub(-2.749-.739*j,-21.673,pi),l,[0x343737,0x3c5847,0x344d67][j])
 }
}
export const cowperTriplex={50717:modern926,50716:triplex938}

