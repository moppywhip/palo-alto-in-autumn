// @ts-check
// Julian Chase, last window before the one-way alley. The entrance and
// timber bench sit in the shadow of a shallow, stepped parapet.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {glazing,entry,room,tracklights} from './display.js'
import {sign} from './atlas.js'
import {publicBench,seatBoards} from './calParkSeats.js'
import {bush} from './garden.js'
import {party} from './calNaschmarkt.js'

export const alley=-58.617
const start=122.749,w=alley-party,door=4.842
const sand=0xe6dfce,dark=0x302d2d,ivory=0xece8dd,oak=0x966046,mill=0x968575
const station=0x352923,silver=0xb5b3ad,step=.158
const plants=[[1.047,.734,1.274],[2.119,.584,.69],[3.569,.527,.814],[5.791,.662,1.144]]
const seat=7.267,seatW=1.802
/** @param {Frame} q @param {Detail} l */
function stylingChair(q,l){
 q.pole(0,0,.172,.051,.276,silver,M.CHROME,.228,12)
 q.pole(0,0,.211,.413,.064,silver,M.CHROME,.068,9)
 q.box(0,.642,0,.588,.132,.51,station,M.SEAT_LEATHER)
 q.beam([0,.693,-.236],[0,1.097,-.301],.13,.523,station,M.SEAT_LEATHER)
 if(l===2){
  for(const s of [-1,1]){
   q.box(s*.283,.837,-.026,.07,.064,.483,dark,M.SEAT_LEATHER)
   q.pipe([s*.269,.835,.18],[s*.253,.641,.201],.022,silver,M.CHROME)
   q.pipe([s*.235,.603,.189],[s*.232,.27,.384],.021,silver,M.CHROME)
  }
  q.box(0,.272,.394,.561,.045,.133,silver,M.CHROME,31)
 }
}
/** @param {Frame} q @param {Detail} l */
function studio(q,l){
 room(q.sub(w/2,0),w-.194,2.98,5.641,0xddd0ba,0x96684c,0xe2d8bf,.165,.022)
 tracklights(q,w/2,-3.848,2.919,8.469,6,l)
 tracklights(q,w/2,-.737,2.912,7.36,5,l)
 const r=rng(3443)
 for(const x of [1.094,2.875,4.713,6.586,8.382]){
  const t=q.sub(x,-4.377)
  t.box(0,1.621,-.199,1.399,2.292,.281,mill,M.PLANK)
  t.box(0,1.623,.017,1.076,1.598,.186,0xbda889,M.METAL)
  t.front(0,1.623,.116,.955,1.511,0x9faaa6,M.MIRROR)
  t.box(0,.777,.176,1.382,.342,.41,oak,M.PLANK)
  t.box(0,.964,.189,1.477,.068,.486,ivory,M.STONE)
  stylingChair(t.sub(.084,.998,pi+r.b(-.421,.421)),l)
  if(l===2){
   for(let s of [-1,1])t.box(s*.563,1.658,.056,.038,1.518,.048,0xfff3cb,M.GLOW,31)
   for(let i=0;i<4;i++){
    const a=.176+i*.097,h=r.b(.131,.241)
    const c=r.pick([0x7b6c67,0x825134,0xcebba5,0xd1cec6,0x978c6f])
    t.pole(a,.221,.997,h,.035,c,M.MATTE,.037,6,'end')
    t.pole(a,.221,.997+h,.034,.022,station,M.MATTE,.021,6,'end')
    t.front(a,1.084,.26,.051,.077,ivory,M.MATTE)
   }
  }
 }
 // Tiers of retail bottles in the south window.
 q.box(8.187,.521,-.531,1.863,.725,.649,oak,M.PLANK)
 for(let j=0;j<3;j++){
  q.box(8.185,.904+j*.324,-.531,1.951,.036,.652,ivory,M.STONE,31)
  for(let i=0;i<(l===2?11:5);i++){
   const x=7.398+(l===2?.154:.374)*i,y=.922+j*.324,h=.183+.015*((i+j)%3)
   const c=[0xccb8ab,0x9f897e,0xb0ada2,0x6b6561,0xb39078][(Math.floor(i/3)+j)%5]
   q.pole(x,-.383,y,h,.046,c,M.MATTE,.044,7,'end')
   if(l===2){
    q.pole(x,-.383,y+h,.033,.029,station,M.METAL,.027,6,'end')
    q.front(x,y+.083,-.337,.068,.066,ivory,M.MATTE)
   }
  }
 }
}
/** @param {Frame} q @param {Detail} l */
function garden(q,l){
 const r=rng(2343)
 for(const [x,z,h]of plants){
  const col=r.pick([0x684035,0x493831,0x9f755b])
  q.pole(x,z,step-.004,.376,.171,col,M.GLAZE,.263,11)
  q.pole(x,z,.475,.061,.273,tint(col,1.137),M.GLAZE,.281,11)
  q.pole(x,z,.53,.017,.237,0x483526,M.SOIL,.231,10,'end')
  for(const o of [-1,1]){
   q.pipe([x,.528,z],[x+.126*o,.53+h*.72,z+.061*o],.029,0x785f42,M.BARK,.019,7)
   const a=x+.118*o,b=.515+h*(o>0?.791:.659)
   for(let i=0;i<(l===2?21:l?12:6);i++){
    const p=q.sub(a,z+.054*o,i*2.39)
    const t=(i%6)/5,d=r.b(.273,.413)*(1.2-t*.7),H=r.b(.184,.341)+.128*t
    const c=r.pick([0x526737,0x5a733a,0x637434,0x829345,0x908d47])
    const fall=r.b(-.302,-.116)+.433*t
    const A=p.p(.002,b,0),B=p.p(d*.568,b+H*.732,.008),D=p.p(d,b+H*.712+fall,-.026)
    for(const s of [-1,1]){
     const C=p.p(d*.476,b+H*.736,.006+.026*s)
     p.b.tri(A,B,C,c,M.FABRIC)
     p.b.tri(B,D,C,tint(c,1.092),M.FABRIC)
    }
   }
  }
 }
 q.box(8.967,.474,.389,.861,.598,.702,0x80533a,M.PLANK,31)
 q.box(8.956,.781,.381,.884,.078,.766,0x946a4d,M.PLANK,31)
 bush(q,9.009,.783,.393,.506,1.21,0x56713a,r,l)
 bush(q,9.147,.35,.688,.296,.916,0x415e3e,r,l)
}
/** @param {Frame} f @param {Detail} l */
export function salon(f,l){
 const q=f.sub(start,party,pi/2)
 if(l)studio(q,l)
 q.box(w/2,2.819,-.127,w,.974,.254,sand,M.STUCCO,1)
 q.box(w/2,3.196,.576,w-.318,.261,1.318,ivory,M.STUCCO)
 q.box(w/2,3.358,.596,w-.289,.092,1.339,sand,M.STONE)
 q.box(6.411,3.501,1.029,5.823,.219,.32,ivory,M.STUCCO,31)
 q.box(6.416,3.632,1.031,5.843,.069,.388,0x9d5d4a,M.FRENCH_TILE,31)
 q.box(w-.129,1.999,.452,.258,3.736,1.571,ivory,M.STUCCO,31)
 q.box(.104,1.753,.043,.208,3.259,.371,sand,M.STUCCO,15)
 for(const [a,b]of [[.21,3.591],[5.664,w-.29]]){
  q.box((a+b)/2,.308,.021,b-a,.341,.183,0x82452e,M.BRICK,1)
  if(l)glazing(q,(a+b)/2,b-a,.457,2.369,1,ivory,l,-.034,0,.063,.351)
  else q.front((a+b)/2,1.383,-.035,b-a,1.93,0x38433e,M.WINDOW)
  q.box((a+b)/2,.428,.088,b-a,.116,.287,sand,M.STONE)
 }
 if(l){
  entry(q,door,-.068,1.363,2.358,ivory,l,null,false,2.229,step)
  glazing(q,3.848,.431,.191,2.336,1,ivory,l,-.053)
 }else q.front(4.615,1.282,-.058,2.176,2.205,0x36413e,M.GLASS)
 for(let a of [3.511,4.088,5.627])q.box(a,1.279,.032,.151,2.234,.204,ivory,M.STUCCO,15)
 q.box(4.454,2.658,.104,3.438,.617,.131,dark,M.METAL)
 q.front(4.454,2.658,.171,3.354,.542,0xd3c9b4,M.MATTE)
 sign(q,4.454,2.748,.183,2.422,.214,'JULIAN CHASE',0x483636,'Serif',520,8)
 sign(q,4.454,2.533,.183,1.128,.092,'SALON',0x574441,'Sans',480,17)
 if(l)sign(q,4.827,2.156,-.018,.4,.096,'2343',ivory)
 garden(q,l)
 seatBoards(q.sub(seat,.574,0,step),seatW,l,oak,0x4b3a2f)
}
/** @param {Placement} f @param {Obstacles} g */
export function salonWalls(f,g){
 const q=f.sub(start,party,pi/2)
 g.rect(q,w/2,-4.607,w,9.214,.04)
 g.rect(q,w-.129,.452,.258,1.571,.029)
 for(const [x,z]of plants)g.post(q,x,z,.281)
 g.rect(q,8.963,.449,.956,.76,.061)
 publicBench(g,q.sub(seat,.574,0,step),seatW,'Julian Chase')
}
