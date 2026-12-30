// 345 Lincoln, the Wing House. The decorations on the two porches
// share a scroll, scaled to the panel over each of the openings.
import {M,sin,cos,tint} from './palette.js'
import {frontPitch} from './frontPitch.js'
import {dividedLight as light,doorLight,oriel,wood,fascia} from './porchFrame.js'
import {sash,pediment,spindles,lathe,skirt} from './carpentry.js'
import {chimney,dentils} from './eastHomeParts.js'
import {sconce,downspout} from './woodwork.js'
import {sign} from './atlas.js'
import {vault} from './mission.js'
import {bush,pots,tuft} from './garden.js'
import {ivy} from './emersonWest.js'

const pearl=0xf4eedf,linen=0xe5dcc3,sand=0xc9b17a,clay=0x8e5645
const amber=0xa26847,iron=0x362f2b,leaf=0x415b30,red=0x944a36
const opening=3.046
export const wingHouse={
 67379:{color:0xf1ebd9,trim:pearl,side:M.CLAP,shingles:0x7e6957,lap:.132,
  base:1.246,ceiling:4.011,skirt:0x776957,noVents:true,foundation:red,
  inset:[1.124,4.958,1.565],step:[opening,2.755,7,.294],rail:'iron',railColor:iron,
  treads:red,stepMaterial:M.BRICK,deck:0x88432f,walk:0xa89983,walkMaterial:M.CONCRETE,
  sideLights:{1:false,2:false},tree:[262.75,833.75,264.752,833.608],
  fit:row=>frontPitch(row,19,18,[[3.477,7.183],[4.858,4.633],[6.19,4.151]]),
  detail:wing}
}

function scroll(f,x,y,z,s,k,l){
 if(l<2)return
 let last
 for(let j=0;j<=22;j++){
  const a=j*.382,R=(1-j/26)*k
  const p=[x+R*cos(a)*s,y+R*sin(a),z]
  if(last)f.beam(last,p,.024,.027,amber,M.PLANK)
  last=p
 }
 for(let j=0;j<5;j++){
  const m=j*.074
  f.beam([x+s*(m+.124),y+.166,z],[x+s*(m+.221),y+.221-.007*j,z],.021,.032,amber,M.PLANK)
 }
}

function veranda(p,l){
 const h=3.747
 // Paired supports stand on brick piers at the inside corners of the
 // stair cheek walls. An elliptical cut leaves the centre of the stair open.
 for(let s of [-1,1]){
  let x=s*1.668
  for(let [z,H,D,W]of [[.104,1.937,.594,.523],[.994,1.13,1.303,.314],[1.778,.741,.372,.407]]){
   const u=x+(z>.35?-.026*s:0)
   p.box(u,H/2,z,W,H,D,red,M.BRICK)
   p.box(u,H,z,W+.074,.081,D+.076,0x9d5744,M.BRICK)
  }
  for(let t of [-1,1])lathe(p,x+t*.136,.088,1.977,1.202,.098,pearl,l)
  wood(p,x,3.163,.078,.638,.117,.46,pearl)
  wood(p,x,3.263,.064,.498,.086,.416,sand)
  wood(p,x,3.488,.064,.557,.495,.296,pearl)
  scroll(p,x-.172*s,3.483,.221,-s,.174,l)
 }
 vault(p,0,3.237,.218,2.992,.526,.287,pearl,22,.194)
 if(l){
  p.ring(0,3.237,.228,1.483,.194,.032,amber,M.PLANK,22)
  wood(p,0,3.71,.217,3.834,.042,.041,amber)
  for(let s of [-1,1]){
   scroll(p,s*1.048,3.539,.236,-s,.118,l)
   scroll(p,s*.493,3.556,.237,-s,.067,l)
  }
  p.disk(0,3.599,.242,.083,.072,clay,M.PLANK,6)
  p.pole(0,-.482,3.718,.304,.021,iron,M.METAL)
  p.ball(0,3.681,-.482,.097,0xffddaa,M.GLASS)
 }
 wood(p,0,h+.126,.103,4.038,.207,.403,pearl)
 dentils(p,l,0,3.938,.262,4.113,sand,.201)
}

function balcony(p,o,l){
 const c=0xc7b291
 // The floor turns out just past the lower cornice. The centre opening
 // has three separate lights under a broad, shallow arched fanlight.
 p.box(0,5.466,-1.714,3.777,2.638,3.09,linen,M.CLAP)
 p.box(0,4.189,-.437,4.451,.228,2.109,pearl,M.PLANK)
 fascia(p,0,4.593,4.298,pearl,l)
 const q=p.sub(0,.091)
 q.front(0,5.124,.017,2.732,1.677,0x78888c,M.WINDOW)
 q.disk(0,5.956,.022,1.364,.627,0x83909a,M.WINDOW,28)
 for(let i of [-1,1]){
  let u=1.602*i
  wood(q,u,5.391,.033,.398,2.119,.431,pearl)
  if(l){
   wood(q,u,5.619,.261,.29,1.078,.062,sand)
   wood(q,u,5.617,.294,.217,1.044,.023,pearl)
   wood(q,u,6.065,.217,.446,.104,.166,linen)
   q.disk(u,5.978,.327,.063,.061,clay,M.PLANK,6)
  }
  wood(q,.457*i,5.157,.08,.081,1.613,.106,pearl)
  lathe(q,u,.363,4.304,.785,.123,c,l,true)
 }
 wood(q,0,5.973,.08,2.786,.089,.117,pearl)
 vault(q,0,5.987,.199,2.779,.839,.247,pearl,22,.583)
 q.ring(0,5.974,.212,1.389,.626,.05,amber,M.PLANK,23)
 for(let s of [-1,1])scroll(q,s*1.316,6.523,.232,-s,.191,l)
 spindles(q,0,.393,4.299,2.979,.783,c,l,false)
 wood(q,0,5.097,.387,3.587,.098,.17,0x9e815b)
 // Recessed upper frieze and four lozenge panels.
 wood(q,0,6.996,.093,3.871,.568,.266,pearl)
 if(l)for(let [x,w,n] of [[-1.427,.518,3],[-.578,1.073,6],[.578,1.073,6],[1.427,.518,3]]){
  wood(q,x,7.015,.249,w,.319,.052,clay)
  wood(q,x,7.015,.282,w-.054,.267,.042,pearl)
  for(let j=0;j<n;j++)q.disk(x+w*.81*((j+.5)/n-.5),7.015,.321,.044,.046,amber,M.PLANK,4)
 }
 pediment(q,0,7.377,.174,4.462,1.369,4.457,pearl,linen,o.shingles,l,M.CLAP)
 if(l){
  for(let s of [-1,1]){
   q.beam([0,8.524,.262],[s*1.915,7.381,.262],.097,.062,pearl,M.PLANK)
   wood(q,s*1.938,6.999,.139,.121,.672,.359,pearl)
   // Rail returns attach to the side casings.
   wood(q,s*1.597,5.04,.159,.122,.067,.442,c)
  }
 }
}

function wing({f,rear},o,l,nav,r){
 const B=o.base
 if(nav){
  nav.rect(f,-.765,1.695,4.035,.321)
  nav.rect(f,-2.018,.598,1.347,1.691)
  nav.rect(f,opening,1.053,3.685,2.142)
  return
 }
 doorLight(rear,opening,B,0x704225,linen,l,3)
 const main=f.sub(opening,0)
 veranda(main,l)
 balcony(main,o,l)
 const q=f.sub(7.201,-1.386,-.073)
 for(let s of [-1,1])light(q,s*1.074,2.637,1.123,2.121,1,1,pearl,l)
 skirt(f,7.253,4.454,4.202,.334,-.786,.406,o.shingles,pearl,l)
 skirt(f,7.253,4.461,4.603,-.78,-2.155,2.523,o.shingles,pearl,l)
 fascia(q,0,4.244,4.036,pearl,l)
 oriel(f,o,l,-1.998,2.663,1.977,1.716,3.159,.821,1,1,pearl)
 f.box(-1.992,.814,.346,2.148,1.59,.935,linen,M.CLAP)
 light(f,-4.132,2.577,.976,1.912,1,1,pearl,l)
 for(let x of [-1.213,7.134]){
  const d=f.sub(x,-.627)
  d.box(0,5.379,-.902,1.395,1.983,1.908,pearl,M.CLAP)
  light(d,0,5.376,.857,1.523,1,1,iron,l,.084)
  skirt(d,0,1.923,6.463,.326,-2.683,1.77,o.shingles,pearl,l)
  fascia(d,0,1.93,6.429,pearl,l)
 }
 f.box(-.693,.616,1.648,4.137,1.021,.289,red,M.BRICK)
 f.box(-.698,1.174,1.648,4.252,.092,.36,0x9e553c,M.BRICK)
 if(!l)return
 for(let i=0;i<6;i++){
  const x=-2.339+.642*i
  f.box(x,1.004,1.796,.304,.188,.046,pearl,M.STONE)
  f.box(x,1.017,1.809,.13,.336,.059,pearl,M.STONE)
 }
 chimney(f.sub(-.19,-5.382),l,.817,.926,7.814,10.778,0x905f4b)
 sconce(rear,2.18,2.983,.061,l)
 sign(rear,3.947,2.889,.037,.438,.171,'345',iron,'Serif',610,1)
 downspout(q,1.989,.042,4.189,pearl,l)
 ivy(f,-1.116,2.234,4.829,l,r)
 ivy(q,.129,1.017,4.091,l,r)
 pots(f,5.217,.743,r,l,.972,0xe98479)
 for(let [x,z,h]of [[-3.188,3.351,1.177],[-.295,3.449,.734],[.514,2.983,.913],[5.913,1.849,.721],[7.816,.867,1.452],[7.164,4.37,2.414]]){
  bush(f,x,.15,z,.716,h,leaf,r,l,h<1.21?0xeca889:0)
  if(l===2)tuft(f,x-.223,.157,z+.608,.542,.374,tint(leaf,1.429),r)
 }
}
