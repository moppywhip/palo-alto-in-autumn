// @ts-check
// Cambridge station. The blue cabinet spans the tinted tiles above
// the windows. The narrower plate on the drive side stands alone.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Point} from '../types/geometry.js' */
import {pic,sign,textFit} from './atlas.js'
import {M,pi,sin} from './palette.js'

const stripe=0xa43a3d,navy=0x243f69,ivory=0xf8f4df,metal=0xabb3b6
function eagle(){
 return pic('Cambridge station • blue and white eagle',232,226,
  /** @param {CanvasRenderingContext2D} c */
  c=>{
   c.fillStyle='#f8f6eb';c.fillRect(0,0,232,226)
   c.fillStyle='#173363';c.fillRect(0,0,232,184)
   c.fillStyle='#fffdf3'
   c.beginPath()
   c.moveTo(0,20);c.lineTo(157,54)
   c.quadraticCurveTo(187,61,187,71)
   c.bezierCurveTo(227,71,222,89,214,103)
   c.quadraticCurveTo(161,102,27,184)
   c.lineTo(0,184);c.lineTo(0,155)
   c.quadraticCurveTo(121,83,204,86)
   c.quadraticCurveTo(158,83,130,91)
   c.lineTo(0,91);c.lineTo(0,86);c.lineTo(124,86)
   c.lineTo(146,79);c.lineTo(0,68);c.lineTo(0,61)
   c.lineTo(147,72);c.lineTo(163,67);c.lineTo(0,36)
   c.closePath();c.fill()
   c.fillStyle='#173363'
   c.beginPath();c.moveTo(162,66);c.lineTo(184,70);c.lineTo(174,74);c.closePath();c.fill()
   c.fillStyle='#ad2634';c.fillRect(0,184,232,4)
   textFit(c,'UNITED STATES',116,197,197,16,'Sans',765,'#173363',1,true)
   textFit(c,'POSTAL SERVICE',116,216,197,16,'Sans',765,'#173363',1,true)
  })
}
/** @param {Frame} q @param {number} w */
function badge(q,w){
 q.box(0,0,.106,w,w*.971,.218,navy,M.METAL)
 q.front(0,0,.219,w*.926,w*.893,0xffffff,M.SIGN,eagle())
}
/** @param {Frame} f @param {Detail} l */
export function stationName(f,l){
 const q=f.sub(4.959,.009,0,4.621)
 q.box(0,0,.092,4.891,.713,.183,navy,M.METAL)
 q.front(0,-.179,.186,4.847,.312,ivory,M.METAL)
 q.front(0,-.063,.19,4.851,.064,stripe,M.METAL)
 badge(q.sub(.036,.138),1.165)
 if(l===2)for(const s of [-1,1]){
  q.front(2.392*s,.022,.192,.021,.621,0x1c3256,M.METAL)
  for(const y of [-.243,.269])q.disk(2.329*s,y,.191,.018,.018,metal,M.METAL,6)
 }
 const side=f.sub(-.015,-1.693,pi/2,4.232)
 side.box(0,0,.061,1.146,1.298,.119,0x525d75,M.METAL)
 badge(side.sub(0,.075),1.103)
}
/** @param {Frame} q @param {Detail} l */
export function flag(q,l){
 q.box(0,0,.058,.839,.832,.129,0xcdc9b8,M.METAL)
 q.front(0,0,.126,.769,.763,0x37414a,M.METAL)
 for(let s of [-1,1]){
  q.beam([s*.362,.315,.127],[0,-.329,.165],.068,.073,metal,M.METAL)
  q.beam([s*.317,-.276,.124],[0,-.058,.434],.071,.041,metal,M.METAL)
 }
 q.pipe([0,-.198,.177],[0,3.232,1.433],.054,0xc4bdad,M.METAL,.036,9)
 q.ball(0,3.258,1.442,.066,0xc5a14c,M.METAL)
 // The top edge falls away from the angled staff. Keep both edges
 // pinned to it and roll the fabric out into the street.
 /** @param {number} s @param {number} t @returns {Point} */
 const p=(s,t)=>q.p(.048+s*1.249-.09*t*s+.195*s*sin(9.8*s-3.46*t),
  3.119-1.184*s-.92*t+.123*s*sin(6.44*s+2*t),1.374+.742*s-.335*t+.154*s*sin(12.723*s+1.45*t))
 const cols=l?20:5
 for(let j=0;j<13;j++)for(let i=0;i<cols;i++){
  const a=i/cols,b=(i+1)/cols,c=j/13,d=(j+1)/13
  q.b.quad(p(a,c),p(a,d),p(b,d),p(b,c),a<.4&&j<7?navy:j%2?ivory:stripe,M.FABRIC)
 }
 if(l!==2)return
 for(let j=0;j<9;j++){
  for(let k=0;k<6-j%2;k++){
   const u=(k+.505+(j%2)*.5)/15,v=(j+1)*7/130
   /** @param {number} x @param {number} y */
   const star=(x,y)=>{const a=p(x,y);a[2]+=.007;return a}
   q.b.tri(star(u-.012,v+.012),star(u+.012,v+.012),star(u,v-.018),ivory,M.FABRIC)
  }
 }
}
const colors=[0x234779,0x28497b,0x1d3d68,0x1c3b62]
/** @param {Frame} q @param {Detail} l @param {number} i */
export function letterbox(q,l,i){
 const blue=colors[i],deep=0x172b49,r=i===2?.306:.262,h=i===2?.982:.917
 const width=.597
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   q.box(s*.259,.125,t*(r-.046),.054,.264,.057,blue,M.METAL,15)
   if(l)q.box(s*.259,.018,t*(r-.046),.091,.028,.087,deep,M.METAL)
  }
 }
 q.box(0,(h+.226)*.5,0,width,h-.226,2*r,blue,M.METAL,47)
 // Bend the outer skin over the hood. Flat sheet-metal cheeks close it.
 const steps=l?12:5
 for(let k=0;k<steps;k++){
  const a=pi*k/steps,b=pi*(k+1)/steps
  const y=h+r*sin(a),z=r*Math.cos(a),Y=h+r*sin(b),Z=r*Math.cos(b)
  q.b.quad(q.p(-width/2,y,z),q.p(width/2,y,z),q.p(width/2,Y,Z),q.p(-width/2,Y,Z),blue,M.METAL)
  for(const s of [-width/2,width/2]){
   const u=q.p(s,y,z),v=q.p(s,Y,Z)
   q.b.tri(q.p(s,h,0),s>0?u:v,s>0?v:u,blue,M.METAL)
  }
 }
 q.box(0,h+.005,r,.531,.208,.064,deep,M.METAL)
 q.box(0,h+.101,r+.027,.569,.048,.137,blue,M.METAL)
 q.box(0,h-.067,r+.048,.438,.065,.042,blue,M.METAL)
 q.front(0,.529,r+.004,.268,.225,ivory,M.METAL)
 if(!l)return
 q.front(0,.529,r+.008,.247,.208,0xffffff,M.SIGN,eagle())
 q.box(0,h-.016,r+.098,.319,.023,.031,metal,M.METAL)
 for(const s of [-1,1])q.box(.148*s,h-.016,r+.072,.024,.023,.036,metal,M.METAL)
 q.front(0,.756,r+.006,.508,.019,deep,M.METAL)
 q.front(0,.263,r+.006,.541,.019,deep,M.METAL)
 for(const s of [-1,1]){
  const side=q.sub(s*.3,0,-s*pi/2)
  side.front(0,.558,.003,.226,.208,0xffffff,M.SIGN,eagle())
  if(l!==2)continue
  for(const y of [.304,.713,.825])q.disk(.246*s,y,r+.008,.01,.01,metal,M.METAL,5)
  q.box(.261*s,.484,r+.012,.017,.145,.019,deep,M.METAL)
 }
 const back=q.sub(0,0,pi)
 back.front(0,.714,r+.006,.319,.309,ivory,M.MATTE)
 back.front(0,.827,r+.009,.302,.069,navy,M.MATTE)
 sign(back,0,.826,r+.012,.248,.038,'COLLECTION',0xffffff)
 for(let j=0;j<4;j++)back.front(0,.616+j*.043,r+.009,.26,.009,0x354269)
}
