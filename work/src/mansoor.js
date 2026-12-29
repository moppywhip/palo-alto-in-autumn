// Looking from the shared passage toward the court, two island cases
// lead to the windows, with the higher vitrines at the street glass.
// Keep the staff work area separate from the customer cross aisle.
import {M,pi,cos,TAU,sin,rng,tint,round} from './palette.js'
import {pic,textFit} from './atlas.js'
import {glass,tablet,tracklights} from './display.js'
import {shopShell} from './ramona530.js'
import {mansoor as t,jewelerTracks,jewelCases,tallCases} from './ramona530Plan.js'
import {orchid} from './venetiaCounter.js'
import {litTray,collar,chainTray,rings} from './mansoorJewels.js'
const mahogany=0x663f2c,red=0x92614a,dark=0x35281f,sage=0x779d77,cream=0xf7edcf,brass=0xc29a57
const light=0xffefd7,black=0x191b1c
function casework(v,w,d,h,l,j,tall=false){
 const H=tall?.349:.292,C=tall?.094:.066
 const k=tall?4:2
 v.box(0,H*.5,0,w-.034,H,d-.031,mahogany,M.MAPLE)
 v.box(0,.054,0,w,.067,d,dark,M.PLANK)
 if(tall)v.box(0,h,0,w+.011,C,d+.009,red,M.MAPLE)
 else for(let s of [-1,1])
  v.box(s*(w*.5-.032),h,0,.078,C,d+.009,red,M.MAPLE)
 v.box(0,H-.038,0,w,.069,d,red,M.MAPLE)
 v.flat(0,H+.004,0,w-.088,d-.044,0xeadab9,M.FABRIC)
 for(let s of [-1,1]){
  const q=s===1?v:v.sub(0,0,pi)
  // Freestanding glass on both sides. The solid frame silhouettes
  // remain visible through the separate exterior glazing.
  glass(q,0,w-.058,H,h-C*.5,d*.5-.019,.116)
  q.box(0,h-.008,d*.5-.061,w,.091,.097,mahogany,M.MAPLE)
  q.box(0,H-.03,d*.5-.061,w,.037,.123,tint(red,1.19),M.PLANK)
  const a=v.sub(s*(w*.5-.029),0,-s*pi/2)
  glass(a,0,d-.064,H,h-C*.5,0,.137)
  for(let r of [-1,1])a.box(r*(d*.5-.038),(h+H)/2,0,.062,h-H+.071,.068,mahogany,M.MAPLE)
  if(!l)continue
  if(tall){
   for(let i=0;i<8;i++)q.box((i-3.5)*.051,H*.543,d*.5-.011,.023,.217,.043,red,M.MAPLE)
   q.box(w*.329,H+.066,d*.5,.102,.074,.047,dark,M.METAL)
   q.disk(w*.329,H+.065,d*.5+.029,.012,.012,brass,M.METAL,9)
  }else{
   for(let i of [-1,1])q.box(i*w*.248,H*.54,d*.5-.011,w*.476,.172,.039,red,M.MAPLE)
  }
 }
 for(let m=0;m<k;m++){
  const y=H+(h-H-C*.5)*m/k
  if(m){
   v.flat(0,y,0,w-.061,d-.071,0x2c0000,78)
   for(let s of [-1,1])v.box(0,y,s*(d*.5-.049),w-.052,.012,.012,0x7b9e8d,M.GLAZE)
  }
  const id=j*7+m*3
  if(l||!m)litTray(v.sub(0,0,0,y+.005),w-.098,l,id,tall&&(m===0||m===2))
 }
 if(!l)return
 let n=round(w/.521)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  const f=v.sub(x,d*.5-.124)
  if(l===2)f.pole(0,0,h-.091,.047,.042,brass,M.METAL,.035,7)
  f.pole(0,0,h-.099,.015,.042,light,M.GLOW,.043,8)
 }
 if(tall){
  v.box(0,h+.059,0,w+.054,.038,d+.046,mahogany,M.MAPLE)
 }else{
  v.flat(0,h+.039,0,w-.101,d-.129,0x280000,78)
 }
}
function cases(f,l){
 for(let [u,v,a,w,h,j]of jewelCases)casework(f.sub(u,-v,a),w,h,1.116,l,j)
 for(let [i,[u,v,w]]of tallCases.entries()){
  const q=f.sub(u,-v,pi/2)
  casework(q,w,.541,2.265,l,i+6,true)
  if(l)q.box(0,1.286,.233,.018,1.839,.011,brass,M.METAL)
 }
 // Upright display facing the cutting bench, and short walnut pier.
 const base=f.sub(-2.89,-.327,pi)
 casework(base,2.952,.526,2.297,l,4,true)
 const side=f.sub(-5.073,-1.228,-pi/2)
 casework(side,2.119,.576,1.058,l,5)
 if(l){
  let h=f.sub(4.196,-4.456)
  h.box(0,.257,0,.644,.451,.376,mahogany,M.MAPLE)
  h.box(0,.502,0,.662,.069,.39,red,M.MAPLE)
  h.front(0,.273,.194,.563,.312,0xb97952,M.MAPLE)
  h.box(0,.371,.226,.138,.033,.056,brass,M.METAL)
  collar(h.sub(-.131,.021,.124,.537),l,4)
  rings(h.sub(.149,.012,0,.538),l,5)
  const table=f.sub(.023,-4.361)
  table.box(0,.753,0,.774,.038,.449,mahogany,M.MAPLE)
  for(let i of [-1,1])for(let j of [-1,1])table.box(i*.337,.381,j*.182,.047,.742,.041,red,M.MAPLE)
  orchid(table.sub(.031,.049,-.314,.774),l,0xfffaf0)
 }
}
// Folded paper decorations seen hanging in the shop. The profile is a
// pointed ogee with a pinched neck and a short pierced diamond below.
function mobile(q,h,c,l){
 q.pole(0,0,h,3.644-h,.001,cream,M.METAL,.002,4)
 const n=l===2?16:8
 const profile=[[.002,0],[.043,.06],[.113,.098],[.132,.153],[.121,.192],[.066,.222],[.043,.235],[.006,.28]]
 for(let i=0;i<n;i++){
  const v=(a,j)=>{
   const [r,y]=profile[j],s=a*TAU/n
   return q.p(r*cos(s),h+y,r*sin(s))
  }
  for(let k=1;k<profile.length;k++)q.b.quad(v(i,k),v(i+1,k),v(i+1,k-1),v(i,k-1),i%2?c:tint(c,.86),M.MATTE)
 }
 q.pole(0,0,h-.129,.133,.002,brass,M.METAL,.002,5)
 q.pole(0,0,h-.178,.063,.002,c,M.FABRIC,.051,6)
 q.pole(0,0,h-.115,.067,.051,c,M.FABRIC,.001,6)
}
function fixtures(f,l){
 for(let u of jewelerTracks){
  const q=f.sub(u,-2.368,pi/2)
  tracklights(q,0,0,3.473,4.372,6,l,0xe1d6be)
  for(let j=-1;j<=1;j++)q.pole(j*1.733,0,3.469,.183,.012,0xcfc5b9,M.METAL)
 }
 f.box(-.061,3.498,-t.depth*.5,.263,.371,t.depth,cream,M.EGGSHELL)
 for(let s of [-1,1])f.box(-.061,1.667,-t.depth*.5+s*(t.depth*.5-.186),.271,3.355,.364,cream,M.EGGSHELL)
 if(!l)return
 const r=rng(5300317)
 for(let x of [.497,1.92,3.56])for(let i=0;i<3;i++){
  const v=f.sub(x+r.b(-.325,.335),-.644-i*1.418+r.b(-.218,.216))
  mobile(v,r.b(2.165,2.764),r.pick([sage,0xc1bb83,0x728d67,0xf6efa4,0xeee9d6]),l)
 }
}
function bench(f,l){
 const p=f.sub(-3.916,-4.274)
 p.box(0,.443,0,2.271,.86,.673,red,M.MAPLE)
 p.box(0,.886,0,2.392,.058,.699,0x412c22,M.PLANK)
 for(let i=-1;i<2;i++){
  const g=p.sub(i*.734,0)
  for(let j=0;j<5;j++){
   g.box(0,.177+j*.145,.353,.719,.133,.041,mahogany,M.MAPLE)
   g.box(0,.207+j*.145,.388,.144,.019,.036,brass,M.METAL)
  }
 }
 if(l){
  const v=p.sub(-.54,.032,0,.919)
  v.box(0,.008,0,.528,.019,.463,0x6e8260,M.FABRIC)
  // Jeweller's task lamp, ring mandrel, sizing hoops, hand tools.
  v.pole(.194,-.194,0,.037,.09,dark,M.METAL)
  v.pipe([.194,.019,-.194],[.249,.43,-.193],.009,brass,M.METAL)
  v.pipe([.249,.43,-.193],[-.046,.553,.035],.009,brass,M.METAL)
  v.pole(-.046,.035,.442,.122,.091,sage,M.METAL,.037,12)
  v.pole(-.046,.035,.436,.014,.079,light,M.GLOW,.083,10)
  v.pipe([.127,.038,.151],[-.132,.03,.084],.016,0xbcb4a5,M.CHROME,.007,10)
  for(let j=0;j<7;j++)v.ring(-.121+.019*j,.042,.087+j*.005,.016,.018,.003,brass,M.METAL,9,0,TAU)
  chainTray(p.sub(.568,-.001,-.184,.917),l,1)
  tablet(f,-2.973,-2.866,1.176,l)
  const q=f.sub(-1.822,-2.777,.027,1.166)
  q.box(0,.004,0,.717,.016,.481,0x44352e,M.FABRIC)
  rings(q.sub(.177,.057,.448,.011),l,5)
  rings(q.sub(-.099,-.04,-.136,.011),l,1)
 }
}
function emblem(){
 return pic('530-mansoor-gold',442,540,(p,w,h)=>{
  p.fillStyle='#f7eddb';p.fillRect(0,0,w,h)
  p.strokeStyle='#764529';p.lineWidth=4;p.strokeRect(18,18,w-36,h-36)
  textFit(p,'MANSOOR',221,78,353,49,'Fraunces',555,'#301d1a',4)
  textFit(p,'FINE JEWELERS',221,466,354,33,'Fraunces',567,'#301d1a',6)
  p.translate(221,265)
  p.beginPath();p.arc(0,0,145,0,TAU);p.fillStyle='#33241c';p.fill()
  p.strokeStyle='#c6a968';p.lineWidth=2;p.stroke()
  for(let j=0;j<12;j++){
   p.fillStyle=j%2?'#f6ecca':'#dbc179'
   p.beginPath();p.moveTo(-6,0);p.bezierCurveTo(-4,-46,-50,-62,0,-132);p.bezierCurveTo(21,-62,2,-42,6,0);p.fill()
   p.rotate(TAU/12)
  }
  p.fillStyle='#33241c';p.beginPath();p.arc(0,0,32,0,TAU);p.fill()
 })
}
export function mansoorRoom(b,l){
 const f=shopShell(t,b,l)
 fixtures(f,l)
 cases(f,l)
 bench(f,l)
 const s=f.sub(-4.071,-4.559)
 s.box(0,2.119,0,1.269,1.54,.096,dark,M.PLANK)
 s.front(0,2.119,.053,1.153,1.432,0xfff9e9,M.SIGN,emblem())
 const pane=f.sub(-t.half+.109,-1.342,-pi/2)
 pane.box(0,1.899,0,1.652,1.318,.063,red,M.MAPLE)
 pane.front(0,1.899,.054,1.533,1.219,0xadc2be,M.MIRROR)
}
