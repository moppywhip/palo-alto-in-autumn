// 535 Everett. Six suspended balcony bands over the elevated pool and
// lobby level. The projecting stair tower faces Everett at the east end.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {glazing,entry} from './display.js'
import {pair} from './eastHomeParts.js'
import {pots} from './garden.js'
import {bars,slider,gardenChair,bistro} from './eastEverettParts.js'
import {deck,incline,edge,wall,walls535} from './eastEverett535Plan.js'
import {street535,breeze} from './eastEverett535Gate.js'
import {poolCourt} from './eastEverett535Yard.js'

const m=M.METAL,h=pi*.5,cream=0xede5d5,white=0xeeeada,beige=0xded1bf
const ledge=0xbcb0a1,slab=0x9a9083,rail=0xe0ddd5,shadow=0x48413a,oak=0xa3734c
const ext=(f,x,X,z,Z,b,t,c,mat=M.STUCCO,mask=31)=>f.box((x+X)/2,(b+t)/2,(z+Z)/2,X-x,t-b,Z-z,c,mat,mask)
const step=2.833,base=i=>4.211+i*step,roof=base(6),west=583.714,east=604.198,depth=1.639
const bays=[-344.129,-338.745,-333.691,-328.688,-323.731,-317.523,-312.482,-307.46,wall]
function tower(f,l){
 ext(f,west,east,-345.713,wall,3.971,roof,cream)
 ext(f,583.431,589.129,-347.492,-345.71,deck-.033,roof-.013,beige)
 ext(f,599.167,604.292,-346.818,-345.7,deck-.012,roof-.016,white)
 // South stair rises above the six flights. A shallow bay of balconies
 // sits between its shadow and the two broad blind panels with numerals.
 ext(f,598.653,604.022,-302.165,-298.634,1.393,23.838,cream)
 ext(f,598.546,604.117,-302.242,-298.555,23.772,23.951,white,M.LIMESTONE,63)
 ext(f,583.522,592.367,-301.809,-301.489,3.644,roof+.148,cream,M.STUCCO,63)
 for(let x of [583.549,586.869,589.853,592.356]){
  f.box(x,12.463,-301.433,.112,17.627,.14,white,M.STUCCO,61)
 }
 sign(f,584.492,4.394,-301.462,.812,.263,'535',0x493e37,'Sans',541,1.233)
 for(let [x,X,z]of [[583.409,589.112,-347.493],[589.132,599.241,-345.718],[599.152,604.301,-346.819]]){
  const p=f.sub((x+X)*.5,z,pi)
  p.box(0,roof+.124,.014,X-x,.294,.132,white,M.CONCRETE,31)
  if(X-x>9){
   for(let j=0;j<6;j++){
    const y=base(j)
    for(let s of pair)slider(p.sub(s*2.379,0),l,2.806,y+.562,y+2.302,3,282+j*21+s,rail,.533)
   }
  }else if(l){
   for(let i=0;i<6;i++){
    let y=base(i)+1.184
    p.front(.382,y,.018,1.029,1.137,0x737770,M.WINDOW)
    p.box(.383,y-.573,.039,1.165,.094,.19,ledge,m,31)
    p.box(.382,y,.051,.042,1.103,.066,rail,m,29)
   }
  }
 }
 if(l){
  for(let j=0;j<3;j++){
   const q=f.sub(604.022,-299.483,-h)
   q.front(0,21.641+j*.406,.021,1.323,.391,0x86877c,m)
   for(let i=0;i<5;i++)q.box(0,21.49+j*.406+.081*i,.065,1.336,.042,.111,white,m,29)
  }
 }
}
function lobby(f,l){
 const x=incline.x,y=deck,p=f.sub(x,incline.gate,0,y),W=9.672
 const H=2.474
 p.box(0,-.075,-1.829,W+.321,.145,3.796,0xc9baa3,M.TRAVERTINE)
 p.box(0,H,-1.89,W+.722,.148,4.048,0xc9b89f,M.STUCCO)
 p.box(0,H*.5,-3.766,W+.418,H,.11,0xcfbfa8,M.PLANK,15)
 p.box(0,H*.5,-3.695,2.173,H,.086,0x9c795a,M.PLANK,15)
 for(let s of pair){
  p.box(s*(W*.5+.087),H*.5,-1.826,.224,H,3.805,beige,M.STUCCO,15)
 }
 entry(p,0,.035,2.037,H-.043,0xd4cec1,l,0,true,2.153,.013)
 for(let s of pair)glazing(p,s*2.679,3.279,.074,H-.039,3,0xcec7bd,l,.023,2.161,.045,.503)
 if(l){
  const R=rng(53549)
  for(let j=0;j<5;j++){
   let u=(j-2)*1.644
   p.pole(u,-1.451,2.333,.067,.103,0xfce1ae,M.GLOW)
  }
  p.box(2.3,.514,-1.985,1.985,1.015,.672,oak,M.PLANK,29)
  p.box(2.291,1.051,-1.975,2.164,.086,.791,white,M.TRAVERTINE)
  p.box(2.249,1.286,-1.942,.532,.335,.056,shadow,m)
  pots(p,3.968,-1.236,R,l,1.134,0xffeee0)
  for(let s of pair){
   gardenChair(p.sub(-2.554+s*.882,-2.693,s*.324),l,shadow,0x64716a,.778)
   p.box(s*1.898,1.267,-3.629,1.328,1.853,.082,shadow,m,29)
   p.front(s*1.898,1.265,-3.578,1.241,1.818,0xa09c8e,m)
   // The two storage walls at the sides of the recess are inferred.
   // Warm narrow boards and thin glazing stops frame the bright door.
   const q=p.sub(s*4.391,1.508,s*h)
   q.box(0,1.208,0,3.239,2.657,.112,0x716255,M.PLANK,15)
   for(let j=-8;j<=8;j++)q.box(.178*j,1.216,.067,.157,2.623,.046,0x987b60,M.PLANK,29)
   q.box(0,2.378,.112,2.853,.031,.097,0xffdfa8,M.GLOW,31)
   q.box(0,.099,.113,3.071,.119,.075,0xb49476,m,31)
   q.box(0,1.192,.136,.493,.598,.076,0x4b4841,m)
   for(let j=0;j<5;j++)q.front(0,1.227+j*.057,.177,.314,.012,0xcbbba0,m)
  }
  bistro(p.sub(-2.554,-2.034),l,oak,shadow)
  p.box(1.138,1.154,.111,.174,.367,.116,ironGray,m)
  p.front(1.138,1.219,.174,.119,.121,0x4f696c,m)
  p.flat(0,.006,.702,2.501,1.033,0x6c6960,M.FABRIC)
 }
 // Exposed square columns and fixtures over the top of the incline.
 ext(f,588.923,598.723,incline.gate-.097,wall,3.947,4.088,0xbeb5a6,M.CONCRETE,63)
 for(let [u,v]of [[589.238,-301.768],[598.023,-300.106]]){
  f.box(u,2.53,v,.477,3.008,.47,white,M.STUCCO,15)
 }
 if(l)for(let x of [590.241,593.626,596.772])f.pole(x,-302.317,3.919,.046,.146,0xffdfa8,M.GLOW)
}
const ironGray=0x716d67
function lower(f,l){
 ext(f,edge+.471,588.968,-304.693,-302.007,.097,4.109,shadow,M.CONCRETE)
 ext(f,edge+.473,605.358,-344.131,-308.257,.103,4.11,shadow,M.CONCRETE)
 ext(f,598.42,605.369,-308.271,-302.067,.083,4.095,shadow,M.STUCCO)
 ext(f,edge+.233,588.923,-308.357,-304.628,.117,4.117,shadow,M.CONCRETE)
 ext(f,583.424,604.221,-345.702,-344.067,.11,4.119,cream,M.STUCCO)
 // Patterned screens lining the street and long west side of the pool.
 breeze(f.sub(585.659,-301.782,0,deck),l,6.527,2.448,14,11)
 const p=f.sub(edge+.324,-322.917,h,deck)
 // Deep panels, repeated in the masonry rather than a flattened texture.
 for(let j=0;j<8;j++){
  const u=(bays[j]+bays[j+1])*.5+322.917,w=bays[j+1]-bays[j]
  const q=p.sub(u,0)
  if(j===4){
   slider(q,l,w-.313,.052,2.279,4,739,white,0,true)
  }else if(l===2||j>=6)breeze(q,j<6?1:l,w-.074,2.456,Math.round(w/.461),11,0xb5aea1)
  else q.box(0,1.203,0,w-.062,2.397,.163,0x998d81,M.SPLITFACE)
  q.box(w*.5,1.221,-.003,.103,2.547,.176,beige,M.CONCRETE,15)
 }
 const side=f.sub(605.375,-322.963,-h)
 for(let j=0;j<8;j++)slider(side.sub(-18.782+j*5.351,0),l,3.407,1.634,3.689,3,37*j+827,rail)
}

function balconies(f,l,w,d,seed,ends=0){
 const R=rng(11283+seed)
 for(let j=0;j<7;j++){
  const y=base(j),skin=j===6
  f.box(0,y-.086,d*.5-.018,w-.01,.176,d+.045,skin?ledge:slab,M.CONCRETE)
  if(skin)break
  const p=f.sub(0,0,0,y)
  const dot=ends===2||ends===3
  const offset=dot?-.356:.241
  slider(p.sub(offset,.007),l,w*.602,.078,2.347,w>5.413?4:3,seed+j*259,rail,0,true)
  bars(p.sub(0,d-.059),l,w-.138,1.021,rail,.126)
  if(ends)for(let s of pair){
   if(ends===1&&s>0||ends===2&&s<0)continue
   bars(p.sub(s*(w*.5-.064),d*.5,h),l,d-.112,1.024,rail,.126)
  }
  if(ends===3){
   p.pole(-w*.317,d*.577,2.572,.091,.115,shadow,m)
   p.pole(-w*.317,d*.577,2.566,.025,.086,0xd2c39e,m)
  }else{
   p.box((ends===2?1:-1)*(ends?w*.401:w*.096),1.327,d-.366,.346,2.687,.463,white,M.STUCCO,15)
  }
  if(l<2)continue
  const n=R()
  if(n<.317){
   const q=p.sub(R.b(-.457,.467),.923)
   for(let s of pair)gardenChair(q.sub(s*.795,R.b(-.079,.073),s*.781),l,R.pick([rail,shadow,0x876b49]),R.pick([0x917d6f,0x8c836c,0xe4dbc6,0x516a76]))
   bistro(q,l,R.pick([oak,0x71472d,ledge]),ironGray,.59,.29)
  }else if(n<.539){
   gardenChair(p.sub(-w*.247,.783,-.745),l,white,0xcdc1ae,.63)
  }
  if(R()<.552){
   const s=ends===2?-1:1
   pots(p,s*(w*.5-.532),R.b(.66,1.166),R,1,R.b(.645,1.174),R()<.21?0xb45742:0)
  }
 }
}
function northSouth(f,l,s){
 const p=f.sub(s<0?west:east,0,s<0?h:-h)
 for(let j=0;j+1<bays.length;j++){
  const a=bays[j],b=bays[j+1],w=b-a
  const q=p.sub(-s*(a+b)*.5,0)
  balconies(q,l,w,depth,535+j*464+s*18,j===7?s<0?2:1:j===0?s<0?1:2:0)
  if(j){
   const u=s*w*.5
   q.box(u,(roof+3.938)*.5,.859,.156,roof-3.683,1.845,beige,M.STUCCO)
   if(l){
    q.box(u,12.556,1.814,.215,17.192,.129,cream,M.LIMESTONE,29)
    q.pole(u+.114,1.881,4.103,17.226,.041,0x82796b,m,.041,7)
   }
  }
 }
}
function penthouse(f,l){
 ext(f,582.053,605.951,-344.105,wall+.014,roof-.136,roof+.035,0xd5d0c9,M.ROOF,31)
 for(let [x,X,z,Z,y]of [[582.665,589.434,-323.563,-318.833,25.872],[588.729,595.667,-323.399,-317.401,24.49],[588.46,591.105,-317.417,-314.048,22.706]]){
  ext(f,x,X,z,Z,roof-.027,y,cream)
  ext(f,x-.094,X+.093,z-.096,Z+.097,y-.107,y+.032,white,M.LIMESTONE,63)
 }
 if(!l)return
 const p=f.sub(582.644,-321.22,h)
 p.front(.385,24.315,0,.791,1.362,shadow,m)
 for(let i=0;i<13;i++)p.box(.385,23.697+i*.104,.032,.795,.048,.105,ironGray,m,29)
 for(let [x,z]of [[591.681,-317.207],[591.512,-315.858],[591.512,-314.338],[592.078,-326.972],[591.821,-339.521],[598.614,-339.443]]){
  ext(f,x-.523,x+.523,z-.532,z+.532,roof+.028,roof+.457,ledge,m)
  f.pole(x,z,roof+.459,.038,.44,shadow,m,.386,12)
  if(l===2)for(let j=-3;j<=3;j++)f.box(x+j*.097,roof+.514,z,.024,.02,.619,rail,m)
 }
 // Small antenna screens and a dish on the south penthouse.
 for(let x of [599.173,601.382,603.412]){
  f.pole(x,-300.669,23.93,.551,.044,rail,m)
  f.box(x,24.207,-300.628,.344,.453,.106,beige,m)
 }
 f.sub(601.859,-301.218,2.721).disk(0,24.206,0,.297,.29,0xc1b9ac,m,16)
}
export function everett535(b,r,l,g){
 const f=new Frame(b)
 if(g)return walls535(f,g)
 tower(f,l)
 lower(f,l)
 lobby(f,l)
 for(let s of pair)northSouth(f,l,s)
 balconies(f.sub(595.497,wall),l,6.117,1.837,1994,3)
 bars(f.sub(595.497,-299.834,0,roof),l,6.112,1.041,rail)
 penthouse(f,l)
 street535(f,l)
 poolCourt(f,l)
}
