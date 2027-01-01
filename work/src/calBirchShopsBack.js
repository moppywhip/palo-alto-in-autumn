// @ts-check
// The service side is visible from the top of Lot 3 and on the turn
// into New Mayfield Lane. All coordinates stay in the Ash survey frame.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {service,units,downpipe} from './calAshMasonry.js'
import {outline} from './calAshPlan.js'
import {tuft,bush} from './garden.js'
import {join} from './calBirchOptometry.js'
import {alley} from './calJulianChase.js'

const steel=0x999c9c,cap=0xe3dbca,gray=0x574e44,block=0xebe2ca
const edge=143.28,roof=3.281,grille=0x474949
const rear=142.258,bin=146.286,berth=-59.321
/** @param {Frame} f @param {Detail} l */
function serviceCourt(f,l){
 const a=144.467,b=145.489,c=147.803
 f.box(145.547,1.673,-78.087,4.601,3.296,1.621,block,M.STUCCO,23)
 f.box((a+c)/2,1.669,-76.446,c-a,3.27,1.765,block,M.STUCCO,29)
 f.box((b+c)/2,1.651,-73.926,c-b,3.217,3.264,cap,M.STUCCO,29)
 f.box(143.527,1.67,-75.174,.717,3.264,2.519,cap,M.STUCCO,23)
 const q=f.sub(edge,alley,-pi/2)
 if(l){
  service(q,l,8.811,.023,0x838274,1.173,2.276)
  downpipe(q,l,9.941,3.383)
  downpipe(q,l,4.203,3.373)
  for(const u of [5.403,6.164]){
   q.box(u,1.475,.129,.532,.873,.258,0x9b9b8e,M.METAL,29)
   q.disk(u,1.717,.277,.153,.153,steel,M.METAL,12)
   q.disk(u,1.716,.279,.104,.104,grille,M.GLASS,12)
   for(const d of [-.109,.109]){
    q.pole(u+d,.086,.14,1.562,.034,steel,M.METAL,.034,6,false)
    q.pipe([u+d,1.795,.148],[u+d,2.336,.074],.03,steel,M.METAL)
   }
  }
  q.box(6.263,2.336,.058,4.06,.08,.115,steel,M.METAL,31)
  service(f.sub(146.673,-72.293),l,0,.013,0x7f8175)
 }
 // High screen between the pale masonry and the brick stair pier.
 f.box(145.635,3.177,-60.698,4.593,2.311,.132,0x6c7270,M.METAL,15)
 for(const y of [1.994,3.898,4.333])f.box(145.619,y,-60.699,4.589,.127,.192,grille,M.METAL)
 if(l){
  for(let j=1;j<10;j++)f.box(145.63,2.067+j*.182,-60.614,4.573,.023,.055,0x757a77,M.METAL,29)
  for(const u of [143.842,145.635,147.415])f.box(u,3.135,-60.783,.081,2.191,.08,grille,M.METAL,15)
 }
}
/** @param {Frame} f @param {Detail} l */
function recycling(f,l){
 // An open steel skip, with the interior visible from above.
 const q=f.sub(bin,berth,.061,.154),blue=0x316495
 q.box(0,.197,0,2.449,.146,1.327,blue,M.METAL)
 for(const s of [-1,1]){
  q.box(s*1.173,.769,.001,.078,1.104,1.331,blue,M.METAL)
  q.box(0,.763,s*.644,2.458,1.093,.075,tint(blue,s>0?1.07:.713),M.METAL)
  q.box(s*1.204,1.321,-.014,.115,.117,1.454,0x315984,M.METAL,31)
  q.box(0,1.326,s*.66,2.487,.108,.105,0x4275a2,M.METAL,31)
  if(!l)continue
  q.box(s*1.231,.872,0,.118,.141,1.146,0x254569,M.METAL,31)
  for(const a of [-1,1]){
   q.pipe([s*.969,.112,a*.506],[s*1.038,.112,a*.506],.108,grille,M.MATTE,.108,9)
   q.box(s*.731,.582,a*.683,.056,.638,.054,0x3b6995,M.METAL,29)
  }
 }
 if(!l)return
 for(const [x,w,c]of [[-.822,.439,0xe0d2b2],[-.016,.737,cap],[.865,.297,0xd4b336]]){
  q.front(x,1.024,.687,w,.221,c,M.METAL)
  for(let j=0;j<4;j++)q.front(x,1.098-.044*j,.693,w*(j===2?.716:.862),.02,gray,M.MATTE)
 }
 q.box(0,.681,.714,2.418,.097,.16,0x355a79,M.METAL)
 q.box(0,.398,.704,.429,.118,.099,0x7d8a90,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function ladder(f,l){
 const q=f.sub(rear,alley)
 for(const x of [-.397,.397]){
  q.box(x,2.431,.278,.067,3.787,.092,steel,M.METAL)
  q.pipe([x,4.321,.273],[x,4.321,-.509],.036,steel,M.METAL)
  q.pole(x,-.51,3.373,.966,.036,steel,M.METAL,.036,7)
  if(l)for(const y of [.648,2.288,3.214])q.box(x,y,.137,.058,.048,.259,steel,M.METAL)
 }
 q.box(0,1.572,.365,.878,2.172,.096,steel,M.METAL)
 for(let j=0;j<10;j++)q.box(0,.771+j*.294,.276,.752,.044,.051,0xa9aa9e,M.METAL)
 if(!l)return
 for(let y of [.649,1.543,2.512]){
  q.box(-.426,y,.426,.064,.127,.049,0x767979,M.METAL)
  q.disk(.311,y,.417,.02,.02,0xbbbbb7,M.CHROME,7)
 }
 q.box(.342,1.774,.437,.142,.186,.071,grille,M.METAL)
 q.box(.342,1.753,.476,.071,.095,.032,0xbe9e5b,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function border(f,l){
 const r=rng(14681)
 f.flat(132.868,.142,-58.183,20.251,.938,0x795e43,M.SOIL)
 for(let i=0;i<20;i++){
  const x=123.247+i*1.008
  f.box(x,.191,-57.691,.996,.182,.124,0xc4b399,M.CONCRETE,31)
  if(i%2===0||l)bush(f,x,.142,-58.191,r.b(.362,.53),r.b(.549,.857),r.pick([0x59672e,0x777937,0x77713f,0x586632]),r,l)
  for(let j=0;j<(l===2?5:1);j++){
   tuft(f,x+r.b(-.503,.502),.133,r.b(-58.48,-57.92),r.b(.163,.273),r.b(.617,1.158),r.pick([0x6f7d3b,0x5c6a2d,0x526632,0x9e963e]),r)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
function ductwork(f,l){
 const y=roof+.157
 units(f,l,roof,[[133.038,-73.808,1.691,1.183,1.213],[132.636,-68.707,1.216,1.079,.943],
  [134.595,-63.944,1.79,1.293,.774],[126.843,-71.206,1.002,1.379,.837],[128.137,-72.51,1.327,.99,.765]])
 for(const [x,z,X,Z]of [[124.989,-73.816,132.45,-73.78],[124.113,-71.285,126.832,-71.206],
  [124.127,-70.661,134.729,-70.693],[134.736,-70.683,134.766,-68.589],
  [124.059,-69.532,132.311,-69.411],[125.847,-65.907,134.622,-65.951],
  [134.591,-65.939,134.644,-64.33],[130.971,-62.391,137.905,-62.421],[137.986,-62.418,137.944,-61.269]]){
  f.beam([x,y,z],[X,y+.029,Z],.255,.373,0xc6c3b5,M.METAL)
  if(l!==2)continue
  const n=Math.floor(Math.hypot(X-x,Z-z))
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   f.sub(x+(X-x)*t,z+(Z-z)*t,Math.atan2(Z-z,X-x)).box(0,y+t*.029,0,.031,.277,.403,steel,M.METAL,31)
  }
 }
 for(const x of [136.88,137.376,139.689]){
  f.box(x,roof+.068,-68.289,.07,.092,18.65,steel,M.METAL,31)
 }
 for(const [x,z]of [[133.881,-77.149],[135.5,-74.859],[135.64,-72.228],[131.45,-64.591],[128.169,-63.817]]){
  f.pole(x,z,roof,.36,.143,steel,M.METAL,.138,9,'end')
  f.pole(x,z,roof+.332,.163,.242,cap,M.METAL,.216,9)
 }
}
/** @param {Frame} f @param {Detail} l */
export function back(f,l){
 const length=alley-join
 f.box(132.99,roof-.186,(join+alley)/2,20.581,.372,length,0x867b66,M.ROOF,48)
 f.box(133.055,1.749,alley-.137,20.477,3.446,.274,block,M.BRICK,13)
 f.box(edge-.102,1.729,-68.77,.204,3.41,19.865,block,M.BRICK,4)
 f.box(133.028,3.462,alley-.109,20.583,.108,.328,cap,M.STONE,31)
 f.box(edge-.11,3.462,-68.871,.261,.126,19.958,cap,M.STONE,31)
 f.box(123.56,1.671,join+.043,1.119,3.28,.09,cap,M.STUCCO,2)
 serviceCourt(f,l)
 recycling(f,l)
 ladder(f,l)
 border(f,l)
 if(l)ductwork(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
export function backWalls(f,g){
 outline(g,f,[131.345,join,147.813,join,147.813,-72.298,145.49,-72.298,145.49,-75.571,
  144.477,-75.571,144.477,-77.283,143.253,-77.283,143.253,-76.44,143.887,-76.44,
  143.887,-73.917,edge,-73.917,edge,alley,131.345,alley])
 g.rect(f,132.868,-58.133,20.254,1.029,.033)
 g.rect(f.sub(bin,berth,.061),0,0,2.517,1.471,.037)
 for(const x of [143.493,147.698])g.post(f,x,-60.699,.107)
}
