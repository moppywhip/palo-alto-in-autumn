// @ts-check
// The upper ridge crosses the house on Miramonte. Two shorter ridges
// at right angles run to a hip over the garage and a gable on Castilleja.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {walls,ridge,gableX,gableZ,hipX,hipZ} from './bryantNeighborsRoof.js'
import {plaster,edge,iron,vent} from './miramonteLights.js'

const clay=0x9d5b3e,umber=0x573e30,paint=0x795642
const cover={color:plaster,material:M.STUCCO,trim:umber,roof:clay,finish:M.TILE,gutter:0x5b4234}
const upper=[-4.523,-5.314,3.685,-5.314,3.685,-2.729,7.863,-2.729,
 7.863,-11.493,2.161,-11.493,2.161,-14.796,-4.022,-14.796,-4.022,-11.376,-4.523,-11.376]
const pane=0x77818b

/** Raised cover tiles at the visible eaves, fading into the matching
 * texture as they run up the slope. The run is measured in plan.
 * @param {Frame} q @param {Detail} l @param {number} w @param {number} y
 * @param {number} slope @param {number} [run] */
function barrels(q,l,w,y,slope,run=1.058){
 if(l!==2)return
 const n=Math.round(w/.211)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),d=Math.min(run,.131+Math.min(w/2-x,w/2+x)*.916)
  const c=tint(clay,[1.113,.917,1.036,1.097,.965][j%5])
  q.pipe([x,y+.021,.054],[x,y+d*slope-.024,-d],.073,c,M.TILE,.042,7,'start')
  q.disk(x,y+.004,.058,.046,.028,0x513527,M.STUCCO,7)
 }
}

/** @param {Frame} f @param {Detail} l */
function chimney(f,l){
 const q=f.sub(.637,-3.541)
 q.box(0,5.251,0,1.109,1.899,.714,plaster,M.STUCCO,15)
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,i*pi/2)
  const w=i%2?.357:.5545,d=i%2?.5545:.357
  const W=i%2?.31:.4065,D=i%2?.4065:.31
  f.b.quad(p.p(-w,6.199,d),p.p(w,6.199,d),
   p.p(W,6.882,D),p.p(-W,6.882,D),plaster,M.STUCCO)
 }
 q.box(0,7.208,0,.813,.654,.62,plaster,M.STUCCO,15)
 q.box(0,7.549,0,.902,.089,.716,edge,M.STONE,31)
 q.box(0,7.645,0,1.017,.104,.833,0xc1aa90,M.STONE)
 q.pole(0,0,7.686,.203,.138,0x575b5b,M.METAL)
 if(l)q.pole(0,0,7.869,.046,.168,0x797168,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
function upstairs(f,l){
 const eave=6.245
 walls(f,upper,eave,cover,3.275)
 gableX(f,l,{...cover,spring:eave,inset:.427},-4.991,-11.803,5.591,-4.887,6.223,7.531,-4.523,5.316)
 gableZ(f,l,{...cover,spring:eave,inset:.391},3.294,-11.902,8.254,-2.338,6.238,7.227,-11.493,-2.729)
 ridge(f.sub(-.931,0),l,cover,3.381,-15.271,-8.478,6.149,7.482,null,null,3.228)
 const front=f.sub(5.774,-2.729)
 sash(front,0,5.454,.029,1.079,1.151,2,iron,l,1,pane)
 vent(front,l,6.59,.243)
 barrels(f.sub(-.644,-4.887),l,7.362,6.223,.378,.69)
 const side=f.sub(-4.523,-8.345,pi/2)
 vent(side,l,6.836,.236)
 sash(side,0,5.286,.013,1.354,1.413,2,iron,l,1,pane)
 sash(f.sub(-4.022,-13.464,pi/2),0,5.276,.025,.958,1.452,1,iron,l,1,pane)
 // A short run of square lights above the inner pitch.
 for(let i=0;i<4;i++)sash(f,-2.835+i*.68,5.732,-5.285,.531,.394,1,paint,l,0,pane,false)
 for(const x of [-2.488,.596])
  sash(f.sub(x,-14.796,pi),0,5.517,.018,1.053,1.122,2,iron,l,-2,pane)
 const right=f.sub(7.863,-7.255,-pi/2)
 for(const x of [-2.68,-.326,2.04])sash(right,x,5.448,.03,.946,1.17,2,iron,l,1,pane)
}

/** @param {Frame} f @param {Detail} l */
export function roofs(f,l){
 const main={...cover,spring:3.914}
 // Miramonte side. Roof drops to the single panel over the garage.
 hipX(f,l,cover,2.264,-17.194,11.844,-8.754,3.727,5.163,4.047,4.126)
 hipZ(f,l,cover,3.122,-11.427,10.461,-2.404,3.301,4.694,3.195,3.216)
 barrels(f.sub(7.937,-2.404),l,4.966,3.301,.431)
 hipX(f,l,cover,-5.504,-10.401,1.711,-5.138,3.744,4.91,2.488,2.602)
 // The garage has a much lower eave than the garden wall of the house.
 hipZ(f,l,{...cover,roof:0x9b593e},-4.686,-17.704,3.934,-9.664,3.322,4.969,3.446,3.443)
 barrels(f.sub(-4.686,-13.684,pi/2),l,7.974,3.322,.383)
 // The low street gable, long front slope and hipped hood.
 gableX(f,l,{...main,inset:.521},-6.117,-5.604,-.787,-.837,3.853,4.783,-5.672,-1.151)
 hipX(f,l,main,-4.743,-8.429,5.987,-.379,3.894,5.477,3.278,3.599)
 ridge(f.sub(-.259,0),l,cover,2.159,-4.41,.493,3.912,4.813,null,null,0,2.294)
 barrels(f.sub(-4.206,-.837),l,3.781,3.853,.381)
 barrels(f.sub(-.259,.493),l,4.25,3.912,.393,1.776)
 barrels(f.sub(3.935,-.379),l,4.083,3.894,.382,1.49)
 upstairs(f,l)
 chimney(f,l)
}
