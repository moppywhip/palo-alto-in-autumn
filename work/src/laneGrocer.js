import {Frame} from './mesh.js'
import {pi,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver,tiles,shade} from './millwork.js'
import {glass,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots} from './garden.js'
import {walls} from './laneDetails.js'

import {display} from './laneGlass.js'

import {elevenCars} from './laneCars.js'

// 401 Waverley. A tile apron and a row of square posts in front of
// the shop windows, then a separate charcoal timber office at 405.
const cream=0xe4dac1,stucco=0xc8bfad,red=0xc6281e,green=0x08654f,
 orange=0xec7428,chalk=0xf2f0ec,ink=0x393534,coal=0x434147,stone=0x9d9a90
const mark=()=>pic('lanes-401',216,229,(g,w,h)=>{
 g.fillStyle='#00634a';g.fillRect(0,0,w,h)
 g.fillStyle='#fffaf0'
 g.beginPath();g.moveTo(14,19);g.lineTo(202,19);g.lineTo(182,198);g.lineTo(33,198);g.closePath();g.fill()
 g.fillStyle='#df3320'
 g.beginPath();g.moveTo(46,38);g.lineTo(176,38);g.lineTo(176,76);g.lineTo(158,92);g.lineTo(102,92);g.lineTo(122,71);g.lineTo(46,71);g.closePath();g.fill()
 g.fillStyle='#f17c25';g.fillRect(46,38,129,14)
 g.fillStyle='#d93724'
 g.beginPath();g.moveTo(86,144);g.lineTo(134,144);g.lineTo(124,218);g.lineTo(80,218);g.closePath();g.fill()
 textFit(g,'ELEVEN',108,117,151,44,'Narrow',811,'#036447',1)
})
function cabinet(v,l){
 v.box(0,1.381,-.221,5.383,2.312,.564,0x455051,M.METAL)
 let colors=[0x468268,0xf1cc42,0x4680aa,0x7fa057,0xcc3d2f,0xf9f3d7,0x723332]
 let R=rng(4012)
 for(let j=0;j<6;j++){
  let x=(j-2.5)*.885
  v.front(x,1.386,.072,.781,2.021,0x5a6763,M.METAL)
  if(l===2)for(let k=0;k<5;k++){
   let y=.369+k*.347,col=R.pick(colors)
   v.box(x,y,.127,.792,.044,.144,0xd8d2c8,M.METAL)
   for(let i=0;i<5;i++){
    let a=x+(i-2)*.126
    v.box(a,y+.176,.122,.099,.247,.052,R()>.183?col:R.pick(colors),M.MATTE,1)
    v.front(a,y+.153,.148,.091,.068,i%2?cream:0xe6d087)
   }
  }
  v.box(x-.384,1.381,.145,.028,1.957,.021,0xffefda,M.GLOW)
  v.box(x+.296,1.279,.184,.038,.652,.049,silver,M.METAL)
  glass(v,x,.738,.336,2.375,.166,.439)
 }
}
function store(q,l){
 q.box(0,2.841,-.119,17.884,.468,.219,cream,M.STUCCO)
 let h=[[.883,9.977],[-5.781,3.145]]
 walls(q,-8.988,8.987,.091,2.616,h.map(([x,w])=>[x,w,.159,2.605]),cream)
 let v=display(q,l,...h[0],2.605,-.233,1.922,'401',{wall:0xcecbc2,ceiling:chalk,trim:ink,sill:.452,depth:.184,frame:cream,cross:2.296,d:8.418,coating:.497})
 let k=display(q,l,...h[1],2.604,0,0,null,{sill:1.077,wall:0xd1c7b1,ceiling:cream,trim:ink,depth:.173,d:3.327})
 for(let [i,c] of [orange,green,red].entries()){
  q.box(.017,2.751+i*.077,.044,15.694,.069,.064,c,M.METAL)
  v.box(1.968,1.719+i*.043,.048,5.922,.038,.018,c,M.MATTE)
 }
 const uv=mark()
 q.box(.657,2.792,.089,.772,.819,.179,green,M.METAL)
 q.front(.657,2.792,.188,.741,.794,chalk,M.LIT,uv)
 k.box(0,1.76,.072,1.039,1.159,.062,green,M.METAL)
 k.front(0,1.76,.109,1.034,1.151,chalk,M.LIT,uv)
 if(!l)return
 for(let h of [-1,1]){
  let x=h*2.097
  v.box(x,1.278,.047,.789,.886,.052,0xf0dfbb)
  const tag=h<0?'SLURPEE':'HOT COFFEE'
  sign(v,x,1.573,.082,.697,.157,tag,h===1?0x7f3321:0x37639a,'Narrow',740,1)
  v.disk(x,1.168,.079,.284,.263,h<0?0x39879f:0xd56d34,M.MATTE,16)
  v.front(x,1.177,.087,.219,.313,cream)
  v.front(x,1.337,.091,.268,.035,ink)
  v.front(x,1.165,.092,.104,.139,chalk,M.SIGN,uv)
  let c=v.sub(x*1.66,-1.538)
  c.box(0,.708,0,2.164,1.091,.508,0xafa695,M.METAL)
  for(let i=0;i<3;i++){
   c.box(0,.376+i*.318,.259,2.199,.046,.062,chalk,M.METAL)
   if(l===2)for(let j=0;j<8;j++)c.box((j-3.5)*.245,.545+i*.318,.292,.211,.294,.041,[0x5984a8,0xaa3c23,0x8c9654,0xffae49,0xc6b99e][(j*17+i*21)%5],M.MATTE)
  }
 }
 for(let i=0;i<3;i++){
  let z=-1.474-i*2.842
  for(let x of [-2.649,2.347])v.box(x,2.518,z,4.617,.047,.278,0xfff6de,M.GLOW)
 }
 counter(v.sub(-2.985,-4.117),3.347,1.112,.819,0x816449,0xbdb5a4)
 tablet(v,-2.911,-3.891,1.124,l)
 cabinet(v.sub(2.146,-7.435),l)
 cabinet(v.sub(-4.241,-5.267,-pi/2),l)
}
function grocer(b,l){
 let q=new Frame(b,370.197,-122.132,pi/2)
 store(q,l)
 q.box(0,3.111,.886,18.301,.195,2.281,cream,M.STUCCO)
 tiles(q,0,3.233,-1.187,18.375,3.263,1.904,0xbc6940,l)
 q.box(0,4.171,-1.227,18.467,1.993,.234,0xbf7650,M.STUCCO)
 q.pipe([-9.261,5.139,-1.244],[9.199,5.139,-1.244],.109,0x944324,M.STUCCO,.106,8)
 for(let s of [-1,1]){
  let x=s*9.183
  b.tri(q.p(x,3.204,2.074),q.p(x,3.205,-1.188),q.p(x,5.122,-1.19),0xb86644,M.STUCCO)
 }
 for(let x of [-8.554,-5.135,-1.716,1.703,5.122,8.541]){
  q.box(x,1.632,1.819,.239,2.967,.241,0xe7dfcf,M.PLANK)
  q.box(x,.392,1.822,.366,.488,.351,0x92836b,M.STONE)
  q.box(x,2.849,1.816,.302,.317,.287,cream,M.PLANK)
  if(!l)continue
  q.box(x,2.985,1.813,.569,.106,.377,cream,M.PLANK)
  for(let s of [-1,1])q.beam([x,2.538,1.81],[x+s*.321,2.952,1.81],.105,.154,cream,M.PLANK)
 }
 if(l){
  for(let x of [-6.812,-3.473,0,3.426,6.883])q.box(x,3.003,.946,.211,.032,.203,0xffecd0,M.GLOW)
  let w=q.sub(5.85,.531)
  w.box(0,.754,0,.753,1.189,.686,0x44433c,M.METAL)
  w.front(0,1.139,.353,.596,.162,0x27231d)
  w.box(0,1.39,.007,.794,.099,.729,0x776d62,M.METAL)
  let p=q.sub(-8.031,.83)
  p.box(0,.741,0,1.583,1.071,.847,0xe0dfd3,M.METAL)
  p.box(0,1.325,0,1.636,.124,.898,0xd9d7c8,M.METAL)
  sign(p,0,.782,.432,1.139,.501,'ICE',0x3f81a1,'Narrow',821,6)
 }
}
function gameOffice(b,l){
 let q=new Frame(b,369.619,-107.934,pi/2)
 const slate=0x4b4543
 walls(q,-5.216,5.215,.01,5.094,[[-.517,7.455,.164,3.55]],coal,M.CLAP)
 let a=display(q,l,-.517,7.455,3.552,.84,1.048,'405',{trim:0x242423,wall:0xe5dfd0,ceiling:cream,frame:slate,cross:2.799,spacing:1.602,sill:.318,paving:0xb3a98f,d:8.624})
 q.box(0,5.136,-.058,10.468,.166,.241,0x272628,M.METAL)
 q.box(0,4.316,.043,10.337,.078,.117,0x302f2d,M.PLANK)
 shade(q,-.517,3.764,7.783,.083,1.075,0xab9b88,l,'','Sans',0,.778,.203)
 if(!l)return
 for(let j=0;j<6;j++){
  let z=-.712-j*1.434
  // Exposed engineered trusses and steel plates as visible inside 405.
  a.box(0,2.998,z,7.338,.097,.088,0xc09d66,M.PLANK)
  a.box(0,3.469,z,7.312,.125,.124,0xd6ac72,M.PLANK)
  if(l===2)for(let i=0;i<13;i++){
   let x=i*.552-3.587
   a.beam([x,i%2?2.987:3.453,z],[x+.552,i%2?3.453:2.987,z],.078,.073,0xc7985b,M.PLANK)
   a.box(x,i%2?2.997:3.452,z+.055,.093,.121,.019,0x929099,M.METAL)
  }
  if(j%2===0)a.box(-.493,2.935,z,4.449,.046,.142,0xffefcc,M.GLOW)
 }
 a.front(0,3.026,-8.616,7.442,.962,0xccc1ac,M.STUCCO)
 for(let i=0;i<3;i++){
  let v=a.sub(-1.472,-2.159-i*2.331)
  v.box(0,.943,0,3.283,.064,.777,0xdedad3,M.METAL)
  for(let j of [-1,1]){
   v.box(j*1.402,.532,0,.062,.767,.599,silver,M.METAL)
   v.box(j*.79,1.27,0,.644,.461,.052,iron,M.METAL)
   v.box(j*.79,1.046,0,.064,.157,.081,iron,M.METAL)
   chair(v.sub(j*.782,-.834,0,.166),l,0x4c5658)
  }
 }
 a.box(2.651,1.01,-2.351,1.426,.063,2.647,0xf1e9de,M.STONE)
 for(let j=0;j<3;j++)chair(a.sub(1.713,-1.509-j*.812,-pi/2,.166),l,0x408f94)
 pots(a,-3.161,-.652,rng(405),l,1.137)
 sign(a,.827,1.623,.027,.847,.107,'GameYourGame',paper,'Sans',615,2)
}
function lyttonShop(b,r,l){
 let north=new Frame(b,377.575,-131.118,pi)
 let q=north.sub(0,-14.211)
 q.box(0,4.459,-.027,14.837,.172,28.383,0xbdb9ac,M.GRAVEL)
 north.front(0,2.532,0,14.821,5.056,cream,M.STUCCO)
 north.box(0,5.121,-.029,14.897,.165,.259,0x8b8070,M.METAL)
 north.box(0,.33,.026,14.913,.44,.111,0xb59e81,M.CONCRETE)
 north.box(-.014,4.649,.021,14.82,.118,.119,0xd4c29f,M.PLANK)
 north.box(1.115,2.669,.063,1.692,1.794,.161,green,M.METAL)
 north.front(1.115,2.669,.15,1.643,1.747,chalk,M.LIT,mark())
 let east=new Frame(b,384.991,-116.921,-pi/2)
 east.front(0,2.534,0,28.415,5.077,stucco,M.STUCCO)
 east.box(0,5.166,-.021,28.541,.183,.214,stone,M.METAL)
 let end=new Frame(b,377.269,-102.728)
 end.front(0,2.567,0,15.419,5.106,coal,M.CLAP)
 end.box(0,5.162,-.036,15.561,.177,.184,ink,M.METAL)
 if(l){
  for(let x of [-5.937,-3.491,4.991,6.667])north.box(x,2.549,.026,.174,4.944,.126,0xc5b599,M.STUCCO)
  for(let x of [-10.133,2.382,10.724]){
   east.box(x,1.393,.019,1.312,2.478,.113,0x676460,M.METAL)
   east.box(x,1.31,.073,1.145,2.265,.051,0x858078,M.METAL)
   east.box(x,2.719,.222,1.485,.091,.543,0x645e58,M.METAL)
   east.pole(x+1.007,.069,.146,4.993,.058,0x837e71,M.METAL)
  }
  for(let [x,z]of [[375.232,-123.416],[380.375,-123.416],[376.644,-111.84]]){
   let a=new Frame(b,x,z)
   a.box(0,5.093,0,1.634,1.13,1.946,0xb0ada5,M.METAL)
   a.box(0,5.698,0,1.721,.113,2.054,0x93918a,M.METAL)
  }
 }
 grocer(b,l)
 gameOffice(b,l)
 let walk=new Frame(b,368.967,-116.93,pi/2)
 walk.box(0,.12,0,28.444,.094,2.572,0xbcb39f,M.CONCRETE)
 if(l)for(let i=0;i<15;i++)walk.flat(i*1.932-13.532,.172,-.012,.019,2.513,0x756e65,M.CONCRETE)
 for(let z of [-126.081,-114.595,-111.893]){
  let v=new Frame(b,365.398,z)
  v.flat(0,.141,0,4.912,.091,0xeee9d7,M.WHITELINE)
 }
}
export const grocerRow={57574:lyttonShop}
export function grocerBarrier(g,r){
 if(r[0]!==57574)return false
 g.poly(r[4])
 for(let z of [-8.554,-5.135,-1.716,1.703,5.122,8.541])g.disc(368.378,z-122.132,.18)
 g.rect(new Frame(null,369.369,-130.163),0,0,.887,1.711,.039)
 g.rect(new Frame(null,369.662,-116.282),0,0,.781,.831,.052)
 elevenCars(g)
 return true
}

