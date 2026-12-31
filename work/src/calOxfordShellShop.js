// The back shop is a low shed behind four open bays. The change
// of roofline belongs to the little glass office on the College side.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {shellMark} from './calOxfordShellPrint.js'

const white=0xe8e5df,blue=0x2f5389,yellow=0xf3bb3e,red=0xb63832
const silver=0xa5a8a8,iron=0x4b4f52,coal=0x29292b,wall=0xb6b6ad
const bayStart=3.063,interval=4.029,office=bayStart+4*interval,end=25.654
export const shop=f=>f.sub(-221.166,-147.428,-1.30569)
function roof(q,l){
 const peak=5.027,h=3.864,x=10.003
 q.box(end/2,3.683,-4.242,end+.058,.368,10.221,white,M.METAL)
 q.b.tri(q.p(-.023,h,.873),q.p(office,h,.873),q.p(x,peak,.873),white,M.STUCCO)
 for(let k of [0,1]){
  const front=office+.043,mid=22.512
  const i=k?front:-.023,j=k?mid:x,t=k?end+.078:office+.069,Y=k?4.738:peak
  for(let [a,b,H,u]of [[i,j,h,Y],[j,t,Y,h]]){
   q.b.quad(q.p(a,H,.896),q.p(b,u,.896),q.p(b,u,-9.372),q.p(a,H,-9.372),0xd2d0c8,M.TIN)
   q.beam([a,H,.89],[b,u,.89],.103,.146,white,M.METAL)
  }
  if(k)q.b.tri(q.p(i,h,.882),q.p(t,h,.882),q.p(j,Y,.882),white,M.STUCCO)
  q.b.tri(q.p(t,h,-9.377),q.p(i,h,-9.377),q.p(j,Y,-9.377),white,M.STUCCO)
 }
 q.box(end/2,1.936,-9.258,end,3.727,.194,wall,M.STUCCO,31)
 if(!l)return
 q.box(office+.728,4.111,-6.049,1.211,.756,1.481,silver,M.METAL)
 q.pole(23.412,-6.239,3.977,1.054,.164,iron,M.METAL)
 q.pole(23.412,-6.239,4.992,.177,.262,wall,M.METAL,.293,8)
 for(let x of [.821,5.112,13.661,19.7]){
  q.pole(x,-9.387,.119,3.794,.054,0x9d9c97,M.METAL)
 }
}
function tires(p,l,n){
 for(let i=0;i<n;i++){
  const h=.166+i*.211
  p.pole(.021*i,0,h,.191,.344,coal,M.MATTE,.342,l===2?14:9)
  p.pole(.021*i,0,h+.051,.037,.352,iron,M.MATTE,.352,9,false)
  p.pole(.021*i,0,h+.15,.036,.352,iron,M.MATTE,.352,9,false)
 }
 p.pole(.021*n,0,.146+n*.211,.002,.199,0x151719,M.MATTE,.199,9,'end')
}
function hoist(p,l,up){
 const paint=up?blue:0x823e35,h=up?1.322:.313
 for(let s of [-1,1]){
  p.box(1.411*s,1.734,0,.244,3.148,.32,paint,M.METAL,31)
  p.box(1.411*s,.209,0,.421,.123,.549,iron,M.METAL)
  p.box(1.425*s,1.746,.17,.195,3.128,.032,iron,M.METAL,29)
  p.box(1.323*s,h,.028,.362,.233,.417,paint,M.METAL)
  for(let t of [-1,1]){
   p.beam([1.268*s,h,.147*t],[.709*s,h,1.163*t],.089,.125,yellow,M.METAL)
   p.pole(.709*s,1.163*t,h+.019,.076,.101,iron,M.METAL,.107,7)
  }
  if(l===2){
   p.box(1.419*s,1.469,.203,.133,.181,.071,silver,M.METAL)
   p.disk(1.414*s,1.522,.246,.034,.034,red,M.MATTE,5)
   p.disk(1.414*s,1.448,.246,.034,.034,0x3e7841,M.MATTE,5)
  }
 }
 p.box(0,3.272,0,2.988,.144,.236,paint,M.METAL)
}
function toolCart(p,l){
 p.box(0,.737,0,1.021,.918,.536,0xa1382c,M.METAL)
 p.box(0,1.19,0,1.063,.088,.581,iron,M.METAL)
 for(let s of [-1,1])p.box(.433*s,.246,0,.131,.172,.419,coal,M.MATTE)
 if(!l)return
 for(let i=0;i<5;i++){
  p.box(0,.437+i*.162,.274,.984,.138,.039,red,M.METAL)
  p.box(0,.482+i*.162,.309,.732,.027,.042,silver,M.METAL)
 }
}
function service(q,l){
 q.box(1.424,1.852,-4.667,3.231,3.683,9.274,white,M.STUCCO,31)
 for(let i=0;i<=4;i++){
  const x=bayStart+i*interval
  q.box(x,1.896,-.259,.496,3.638,.558,white,M.STUCCO,31)
  if(l){
   q.box(x,1.981,.033,.429,.599,.03,i===1||i===3?0x889fc0:white,M.MATTE)
   sign(q,x,2.112,.056,.38,.122,['AUTO','TIRES','OIL','SERVICE','AIR'][i],i%2?white:blue,'Narrow',742)
   sign(q,x,1.917,.061,.354,.121,['CARE','ALIGN','CHANGE','CENTER','CHECK'][i],i%2?white:red,'Narrow',720)
  }
 }
 q.box(11.036,3.382,-.067,16.618,.618,.307,iron,M.METAL)
 if(l)for(let i=0;i<5;i++)q.box(11.026,3.101+.124*i,.092,16.562,.038,.037,0x747879,M.METAL)
 for(let k=0;k<4;k++){
  let b=q.sub(bayStart+interval*(.5+k),0)
  b.box(0,1.547,-8.957,4.012,2.829,.32,0x5c5e5a,M.STUCCO,1)
  if(l){
   b.box(0,3.487,-4.031,.334,.077,2.019,0xedece2,M.GLOW)
   b.box(0,3.462,-1.921,2.055,.131,.236,white,M.METAL)
   b.box(0,.761,-7.923,3.445,1.231,1.193,iron,M.METAL,31)
   for(let j=0;j<3;j++){
    b.box((j-1)*1.121,.804,-7.302,1.054,1.072,.071,blue,M.METAL)
    b.box((j-1)*1.121,1.181,-7.252,.689,.068,.059,silver,M.METAL)
   }
  }
  if(k!==1)hoist(b.sub(0,-3.546),l,k===3)
  if(k===1)tires(b.sub(1.372,-1.854),l,6)
  if(k===3||k===1)toolCart(b.sub(-.927,-.796,-.234),l)
 }
 tires(q.sub(7.131,.352),l,4)
 tires(q.sub(1.445,.559),l,5)
 if(l===2){
  tires(q.sub(1.908,1.144),l,2)
  q.box(1.211,1.31,.016,1.02,2.36,.147,0xd4d5ce,M.METAL)
  q.box(1.619,1.212,.144,.131,.071,.129,silver,M.METAL)
 }
}
function officeGlass(a,l,w){
 a.box(w/2,.312,-.093,w,.443,.199,white,M.STUCCO,19)
 glass(a,w/2,w,.508,3.478,0,.53)
 const n=Math.round(w/1.347)
 for(let i=0;i<=n;i++)a.box(i*w/n,1.952,0,.084,3.298,.131,white,M.METAL,15)
 for(let y of [.553,2.524,3.493])a.box(w/2,y,0,w-.008,.108,.14,white,M.METAL,51)
 if(l)a.box(w*.5,1.419,-.991,w-.611,.916,.429,0x6b5945,M.PLANK,31)
}
function cashier(q,l){
 const b=q.sub(office,0),w=end-office
 b.box(.067,1.898,-4.661,.186,3.721,9.314,white,M.STUCCO,31)
 b.box(w-.105,1.895,-5.93,.218,3.706,6.768,white,M.STUCCO,31)
 b.box(w/2,1.809,-4.836,w,3.596,.157,0x6e6863,M.STUCCO,1)
 officeGlass(b.sub(1.277,0),l,w-1.277)
 officeGlass(b.sub(w,0,-pi/2),l,2.594)
 b.box(.674,2.995,-.105,1.214,.965,.177,0x464945,M.GLASS,1)
 b.box(.672,.411,-.033,1.226,.518,.183,white,M.METAL)
 glass(b,.672,1.158,.616,2.519,0,.463)
 for(let t of [2.492,3.466])b.box(.647,t,-.012,1.329,.084,.13,white,M.METAL)
 b.box(.35,1.268,.062,.066,.497,.089,silver,M.METAL)
 if(!l)return
 b.box(.669,2.942,.031,1.12,.36,.076,red,M.MATTE)
 sign(b,.674,2.946,.075,.98,.187,'CASHIER',white,'Sans',737,1)
 for(let i=0;i<3;i++){
  const p=b.sub(1.097+1.41*i,-4.164)
  p.box(0,1.207,0,1.399,2.199,.739,iron,M.METAL)
  for(let j=0;j<4;j++){
   p.box(0,.435+j*.449,.399,1.276,.07,.284,white,M.METAL)
   if(l===2)for(let v=0;v<6;v++)
    p.box(.211*v-.538,.622+j*.449,.423,.15,.278,.184,[red,blue,yellow][(j+v+i)%3],M.MATTE,29)
  }
 }
 b.box(2.361,2.936,-2.117,2.236,.086,.234,0xffedc9,M.GLOW)
 b.front(.704,1.791,.081,.488,.442,white,M.SIGN,shellMark())
 const t=b.sub(4.992,.451)
 t.box(0,1.059,0,.747,1.818,.713,white,M.METAL)
 t.box(0,1.077,.338,.703,1.619,.071,iron,M.GLASS,29)
 t.front(0,1.874,.377,.639,.133,red,M.MATTE)
 sign(t,0,1.877,.381,.571,.096,'COLD',white,'Narrow',712,3)
}
export function garage(f,l,g){
 const q=shop(f)
 if(g){
  // Equipment stays behind the open service line.
  g.rect(q,end/2,-4.652,end,9.34,.052)
  g.rect(q,1.677,.667,1.423,1.632,.027)
  g.rect(q,7.131,.328,.661,.859,.034)
  g.rect(q,office+4.992,.451,.74,.699,.046)
  return
 }
 roof(q,l)
 service(q,l)
 cashier(q,l)
}
