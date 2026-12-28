// The short cutaway bus parked against the west fence at 330 Everett.
// A conventional cab, twin rear tires and a high passenger body. Faces +x.
import {M,pi,cos,sin} from './palette.js'
import {pair} from './eastHomeParts.js'

const h=pi*.5,body=58,glass=59
const white=0xeae9e3,shade=0xc7c9c3,steel=0xbabcb9,black=0x262728,shadow=0x1b1e21
const wind=0x52616b,tint=0x36434b,brake=0xa53726,orange=0xe28b35
export const shuttle=[211.856,-263.521,-h-.011]

function wheel(f,l,x,s,w,rear){
 const t=f.sub(x,s*w,s===1?0:pi)
 const n=l===2?18:10,r=.377
 t.pipe([0,r,rear?-.457:-.184],[0,r,.093],r,black,M.MATTE,r,n)
 t.pipe([0,r,.087],[0,r,.116],r,shadow,M.MATTE,.319,n)
 t.pipe([0,r,.103],[0,r,.132],.253,steel,M.CHROME,.231,n)
 t.pipe([0,r,.125],[0,r,.138],.198,0x868885,M.METAL,.181,n)
 t.pipe([0,r,.134],[0,r,rear?.221:.174],rear?.086:.127,steel,M.CHROME,.075,n)
 if(l===2)for(let j=0;j<8;j++){
  let a=j*pi/4
  t.disk(.164*cos(a),r+.164*sin(a),.14,.025,.025,shadow,M.MATTE,6)
  t.disk(.087*cos(a),r+.087*sin(a),.167,.011,.011,shade,M.METAL,5)
 }
}
function arch(q,l){
 // Recessed tire well. Keep the edge of the metal above the tire
 // and carry a narrow body-colored lip around it.
 let n=l===2?15:9
 const point=(a,r,z)=>q.p(r*cos(a),.357+r*sin(a),z)
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  q.b.tri(q.p(0,.357,.006),point(a,.442,.006),point(b,.442,.006),shadow,M.MATTE)
  q.b.quad(point(a,.422,.023),point(a,.475,.027),point(b,.475,.027),point(b,.422,.023),white,body)
  if(l)q.b.quad(point(a,.422,.023),point(b,.422,.023),point(b,.422,-.068),point(a,.422,-.068),black,M.MATTE)
 }
 for(let s of pair)q.box(s*.403,.312,.011,.09,.088,.022,black,M.MATTE)
}
function tail(t,l){
 t.box(0,1.481,.014,1.357,2.349,.065,shade,body,31)
 t.box(0,1.489,.039,1.316,2.289,.053,white,body,31)
 t.box(0,.301,.076,2.386,.184,.193,black,M.MATTE)
 for(let s of pair){
  t.box(.332*s,1.992,.069,.563,.863,.038,black,M.MATTE)
  t.front(.332*s,1.992,.091,.487,.783,wind,glass)
  t.box(.932*s,.971,.032,.159,.556,.052,black,M.MATTE)
  for(let j of [-1,0,1])t.disk(s*.931,.971+j*.167,.061,.063,.069,j?brake:shade,M.METAL,8)
 }
 t.box(0,1.446,.116,.232,.069,.038,steel,M.CHROME)
 if(!l)return
 for(let j=-2;j<=2;j++)t.box(j*.526,2.764,.046,.114,.043,.039,brake,M.METAL)
 for(let s of pair)for(let y of [.609,1.34,2.397])t.box(s*.68,y,.086,.063,.108,.051,steel,M.METAL)
}
function cabin(f,l){
 const a=f.sub(3.881,0,-h)
 a.box(0,.641,-1.121,1.801,.731,2.171,white,body)
 a.box(0,.727,-1.582,1.974,.651,1.384,white,body)
 a.box(0,1.042,-.368,1.853,.133,.673,white,body)
 a.box(0,1.874,-1.643,1.916,.159,.971,white,body)
 a.box(0,.423,-.036,1.992,.191,.162,steel,M.CHROME)
 a.box(0,.312,-.074,1.969,.068,.164,black,M.MATTE)
 a.box(0,.798,-.036,1.147,.522,.116,shadow,M.MATTE)
 for(let i=-1;i<=1;i++)a.box(0,.791+i*.147,.037,1.177,.047,.061,steel,M.CHROME)
 a.box(0,.794,.082,.192,.099,.043,0x233651,M.METAL)
 a.box(0,.436,.057,.293,.137,.023,shade,M.METAL)
 for(let s of pair){
  a.box(s*.747,.824,-.046,.327,.369,.101,shadow,M.MATTE)
  a.box(s*.749,.897,.013,.309,.157,.047,0xe5e3de,M.CHROME)
  a.box(s*.747,.692,.007,.311,.091,.038,steel,M.CHROME)
  a.box(s*.915,.826,-.071,.039,.286,.131,orange,M.METAL)
  a.box(s*.567,.78,.029,.057,.487,.072,steel,M.CHROME)
  const A=a.p(.909*s,1.088,-.651),B=a.p(.818*s,1.809,-1.174),C=a.p(.918*s,1.806,-2.068),D=a.p(.959*s,1.084,-2.068)
  if(s<0)f.b.quad(A,D,C,B,wind,glass)
  else f.b.quad(D,A,B,C,wind,glass)
  a.beam([.919*s,1.059,-.652],[.819*s,1.841,-1.175],.074,.096,white,body)
  a.beam([.917*s,1.047,-.666],[.955*s,1.042,-2.069],.069,.057,shadow,M.MATTE)
  a.beam([.962*s,.797,-.953],[1.187*s,1.144,-.911],.044,.043,black,M.METAL)
  a.box(1.192*s,1.244,-.899,.113,.316,.223,black,M.MATTE)
  a.box(1.193*s,1.25,-.99,.104,.273,.062,steel,M.CHROME)
  if(l){
   let q=f.sub(2.356,s*.991,s===1?0:pi)
   q.box(-.221*s,.936,.007,.177,.046,.051,black,M.METAL,29)
   q.box(-.382*s,.245,.016,.806,.09,.166,black,M.MATTE)
   q.front(-.378*s,.307,.091,.781,.024,grayLine)
  }
 }
 f.b.quad(a.p(-.91,1.061,-.643),a.p(.91,1.061,-.643),a.p(.834,1.83,-1.156),a.p(-.834,1.83,-1.156),wind,glass)
 if(l)for(let s of pair)a.beam([s*.451-.212,1.084,-.636],[s*.451+.349,1.135,-.678],.021,.033,black,M.METAL)
 a.box(0,2.286,-1.948,2.08,.794,.573,white,body)
 a.box(0,2.426,-1.642,1.581,.36,.102,0x393d36,M.MATTE)
 a.front(0,2.427,-1.586,1.44,.284,tint,glass)
 for(let x of [-.964,-.308,0,.308,.964])a.box(x,2.745,-1.752,.107,.043,.064,orange,M.METAL)
}
const grayLine=0x737777
function side(q,l,s){
 const p=q.sub(.044,1.158)
 p.box(0,.412,.006,5.514,.128,.036,shade,body)
 p.box(.285,.916,.017,4.87,.044,.039,steel,M.METAL)
 const n=s>0?3:4,W=1.073
 for(let i=0;i<n;i++){
  let x=(i*W-1.787)*s
  p.box(x,1.947,.022,W-.024,1.019,.075,shadow,M.MATTE,31)
  p.front(x,1.944,.066,W-.108,.943,tint,glass)
  if(l){
   p.box(x,2.193,.066,W-.083,.041,.03,black,M.METAL)
   p.box(x,2.304,.069,.041,.233,.033,black,M.METAL)
   p.box(x,1.467,.067,W-.146,.019,.022,grayLine,M.METAL)
  }
 }
 if(s===1){
  const d=p.sub(1.866,.061)
  d.box(0,1.324,0,.926,2.272,.058,shadow,M.MATTE)
  d.box(0,.219,.055,.926,.107,.131,black,M.METAL)
  for(let s of pair){
   d.front(s*.22,1.887,.038,.34,1.037,wind,glass)
   d.front(s*.22,.814,.039,.329,.742,tint,glass)
  }
 }
 if(l){
  for(let x of [-2.648,2.694])p.box(x,.532,.044,.093,.041,.039,orange,M.METAL)
  for(let i=0;i<5;i++)p.front(-2.31+1.014*i,.651,.04,.015,.361,grayLine)
  for(let i=0;i<2;i++)p.box(-2.009+i*3.892,2.614,.034,.104,.05,.047,orange,M.METAL)
 }
}
export function parkedShuttle(f,l,g){
 const q=f.sub(...shuttle,.149)
 if(g){
  g.rect(q,-.019,0,7.916,2.342,.053)
  return
 }
 q.box(-.628,.349,0,6.364,.286,1.511,shadow,M.MATTE)
 q.box(-1.136,1.571,0,5.577,2.363,2.334,white,body)
 q.box(-1.103,2.754,0,5.552,.136,2.167,white,body)
 q.box(-2.54,2.856,0,1.483,.217,1.194,shade,body)
 cabin(q,l)
 tail(q.sub(-3.924,0,h),l)
 for(let s of pair){
  side(q.sub(-1.136,0,s>0?0:pi),l,s)
  for(let x of [-1.824,2.844]){
   const r=x<0?1.187:1.002
   arch(q.sub(x,s*r,s<0?pi:0),l)
   wheel(q,l,x,s,r-.046,x<0)
  }
 }
}
