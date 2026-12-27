import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

const indigo=0x304652,oxide=0x374448,cacao=0x523424,alum=0x858a88
const limestone=0xe1dacb,charcoal=0x333433
function zinnia(q,x,y,r,l){
 // Reposado's five pale flowers are separate raised elements casting
 // small shadows over the blue parapet. Perforations open to the wall.
 let g=pic('azul flower',125,125,(a,w,h)=>{
  a.translate(62,62)
  for(let i=0;i<10;i++){
   a.save();a.rotate(i*TAU/10);a.fillStyle='#fbf0da'
   a.beginPath();a.moveTo(-1,7);a.quadraticCurveTo(-29,41,-3,58)
   a.lineTo(1,59);a.quadraticCurveTo(28,37,1,8);a.closePath();a.fill()
   a.strokeStyle='#4b5761';a.lineWidth=1.69
   for(let s of [-1,1])for(let j=0;j<4;j++){
    a.beginPath();a.moveTo(0,18+j*7);a.lineTo(s*(8-j*.47),25+j*7);a.stroke()
   }
   a.restore()
  }
  a.fillStyle='#fff0d9';a.beginPath();a.arc(0,0,5,0,TAU);a.fill()
 })
 sign(q,x,y,.118,2*r,2*r,g)
 if(l)q.pipe([x,y,.033],[x,y,.123],.056,gild,M.METAL,.072,7)
}
function table(q,l,x,z,c=0xab7652){
 q.box(x,.907,z,.818,.07,.703,c,M.PLANK)
 q.pole(x,z,.163,.736,.039,iron,M.METAL)
 q.pole(x,z,.154,.049,.179,iron,M.METAL,.139,9)
 for(let s of [-1,1]){
  chair(q.sub(x+.643*s,z,s*pi/2,.162),l,0x724739)
  if(l===2){
   q.pole(x+s*.211,z,.955,.018,.116,paper,M.STONE,.132,9)
   q.box(x+s*.211,.981,z,.157,.013,.083,0xc0a798,M.FABRIC)
  }
 }
 if(l===2)bottle(q,l,x,.945,z-.13,0x7e7638,.039,.242)
}
function reposado(b,r,l){
 const q=new Frame(b,55.027,151.729,pi),w=15.142
 shell(b,[r[0],2,5.721,0,r[4]],l,0x54585b,M.STUCCO,['S'])
 let spans=[[-4.34,3.972],[-.061,3.891],[4.182,3.913]]
 walls(q,-w/2,w/2,0,5.723,spans.map(([x,w],i)=>[x,w,i===2?.163:.336,4.273]),indigo)
 for(let [i,[x,W]] of spans.entries()){
  let v=q.sub(x,.014)
  let a=display(v,l,0,W,4.269,0,i===2?1.939:0,i===2?236:0,{depth:i===2?.979:.201,sill:i===2?.219:.338,frame:indigo,lower:indigo,trim:oxide,wall:0x824c32,ceiling:0x543122,paving:0x6f5745,cross:3.023,spacing:1.25,beam:.072,d:6.024})
  for(let u of [-1,1]){
   a.box(u*(W/2-.039),3.745,.114,.087,1.138,.113,oxide,M.METAL)
   a.beam([u*(W/2-.496),4.226,.099],[u*(W/2-.066),3.861,.099],.064,.113,oxide,M.METAL)
  }
  v.box(0,4.366,.08,W+.163,.106,.204,0x21333b,M.METAL)
  v.box(0,3.096,.068,W+.117,.149,.149,indigo,M.STUCCO)
  if(i===2){
   v.box(0,3.093,.405,W+.112,.128,.746,silver,M.METAL)
   a.front(0,1.374,-4.624,3.824,2.613,0x682c22,M.PLANK)
   counter(a.sub(-1.078,-2.671),1.049,1.306,.734,0x583422,0xbd9965)
   tablet(a,-.975,-2.509,1.315,l)
   menu(a,.986,1.466,.128,.399,.516,'REPOSADO',l)
  }else{
   if(i===1){
    bottleRack(a,l,0,-5.656,3.393,.994,5,cacao)
    counter(a.sub(0,-4.449),3.498,1.239,.777,cacao,0xb28e61)
   }else{
    a.box(0,.596,-4.949,3.184,.924,.477,0x744035,M.FABRIC)
    table(a,l,0,-4.076)
   }
   table(a,l,-.504,-1.195)
   table(a,l,.576,-2.783)
  }
  pendants(a,l,0,-1.329,2.36,4.259,2.706,3,0xe09b52)
  if(l)for(let k=0;k<3;k++)a.beam([k*1.326-1.322,4.081,0],[k*1.326-1.322,4.081,-6.031],.248,.184,cacao,M.PLANK)
 }
 for(let x of [-6.614,-2.184,2.076,6.404]){
  q.box(x,2.704,.097,.179,.538,.157,0xc1c7c4,M.METAL)
  q.box(x,2.704,.182,.083,.432,.035,0xffe5be,M.GLOW)
 }
 // A gently scalloped shoulder on either side of the broad arched parapet.
 let profile=[[-7.57,5.809],[-6.871,5.81],[-6.47,5.693],[-5.924,5.77],[-5.223,6.126],[-4.8,6.146],[-4.337,5.964],[-4.149,6.422],[-2.571,6.66],[0,6.854],[2.579,6.664],[4.156,6.414],[4.335,5.963],[4.801,6.114],[5.221,6.116],[5.914,5.765],[6.469,5.698],[6.869,5.805],[7.571,5.805]]
 for(let j=1;j<profile.length;j++){
  let [a,y]=profile[j-1],[A,Y]=profile[j]
  q.b.quad(q.p(a,5.711,0),q.p(A,5.711,0),q.p(A,Y,0),q.p(a,y,0),indigo,M.STUCCO)
  q.beam([a,y,-.079],[A,Y,-.079],.076,.235,0x2b3740,M.METAL)
 }
 for(let s of [-1,1]){
  q.box(7.161*s,2.894,.072,.641,5.778,.22,indigo,M.STUCCO)
  q.box(7.161*s,5.798,.158,.739,.129,.351,tint(indigo,.768),M.STONE)
 }
 for(let [x,y,d] of [[-3.691,5.905,.445],[-1.817,5.049,.417],[.008,5.626,.46],[1.82,5.019,.423],[3.626,5.805,.421]])zinnia(q,x,y,d,l)
 sign(q,4.397,5.003,.147,3.537,.526,'REPOSADO',paper,'Fraunces',496,15)
}
function curtain(q,w,b,t,count,l,office=true){
 let steel=0x374e5c,sky=0x577786
 let k=w/count
 // Full height dark bronze mullions with deep blue spandrel panels.
 for(let j=0;j<count;j++){
  let x=k*(j+.5)-w/2
  // The two panes share one rail. Finish each run at the jamb,
  // keeping the mullions and the glass in their own depth planes.
  const y=(b+t)/2
  pane(q,x,k-.047,b,t,1,steel,23,l,0,0,.032,tint(sky,.946+.092*cos(j*8.37)))
  q.front(x,y+.352,.066,k-.025,.698,0x456170,M.GLASS)
  if(j)q.box(x-k/2,y,.01,.05,t-b,.086,steel,M.METAL)
  if(l===2&&office)for(let y of [b+1.556,t-1.579])q.front(x,y,-.036,k-.136,2.612,0x516876,M.BLINDS)
 }
 q.box(0,(b+t)/2,.029,w,.0466,.092,steel,M.METAL,29)
 q.box(0,t,.079,w,.138,.146,steel,M.METAL)
 q.box(0,b,.054,w,.077,.118,steel,M.METAL)
}
function juice(f,h,l){
 // The juice bar wraps the brick corner, so the whole shop is seen
 // through both walls. One angled marble counter, mirrors, bistro seats.
 let g=f.sub(10.951,-4.328)
 g.box(0,.117,0,8.763,.096,8.691,0x665042,M.STONE)
 g.box(0,3.484,0,8.769,.149,8.739,0x554038,M.PLANK)
 let side=g.sub(0,-4.304)
 side.front(0,1.782,0,8.785,3.365,0x956654,M.BRICK)
 let back=g.sub(-4.361,0,-pi/2)
 back.front(0,1.733,0,8.759,3.41,0x835541,M.BRICK)
 let desk=g.sub(-2.138,-.144,-pi/2)
 counter(desk,5.232,1.194,.847,0x845947,0xd1cbc2,M.PLANK)
 if(l){
  for(let i=-3;i<=3;i++){
   let x=i*.691
   desk.box(x,.688,.428,.647,.833,.038,0x936652,M.PLANK)
   desk.box(x,.721,.453,.464,.625,.023,0x735443,M.PLANK)
   if(i===1)continue
   if(l===2)for(let j=-1;j<=1;j++){
    let z=.244-j*.122
    desk.pole(x,z,1.195,.196,.061,[0xce7639,0xb6ad64,0xa34a45][j+1],M.MATTE,.069,8)
    desk.pole(x,z,1.385,.022,.073,paper,M.MATTE,.075,8)
   }
  }
  tablet(desk,.712,.269,1.203,l)
  for(let i=-1;i<=1;i++){
   let v=back.sub(i*1.378,.019)
   v.box(0,2.169,0,1.347,1.066,.109,0x26201e,M.PLANK)
   sign(v,0,2.522,.063,1.134,.132,['SANDWICHES','JUICES','SHAKES'][i+1],paper,'Narrow',606,3)
   if(l===2)for(let j=0;j<10;j++){
    v.front(-.121,1.784+j*.066,.067,.867,.018,paper)
    v.front(.485,1.784+j*.066,.067,.117,.023,paper)
   }
  }
 }
 pendants(desk,l,0,.166,2.327,3.406,4.431,5,blackIron)
 pendants(g,l,1.998,2.631,2.507,3.427,2.644,4,0xc2854a)
 for(let j=0;j<3;j++)table(g,l,2.242,(j-1)*2.137,0xa77854)
 for(let [q,w,x,num,sg] of [[f.sub(10.946,-.106),8.669,-.591,240,true],[h.sub(-3.057,-.12),8.675,-.397,240,false]]){
  let a=(w/2)+x-.969,z=(w/2)-x-.969
  glazing(q,-w/2+a/2,a,.213,3.297,2,charcoal,l,0,2.837,.052)
  entry(q,x,0,1.938,3.294,charcoal,l,'',true,2.769)
  glazing(q,w/2-z/2,z,.21,3.297,2,charcoal,l,0,2.837,.052)
  q.box(0,3.189,.062,w,.383,.091,charcoal,M.METAL)
  if(sg)sign(q,x,3.183,.128,2.594,.317,'JOE & THE JUICE',paper,'Narrow',676,3)
  for(let i=0;i<17;i++)if(l)q.pole(w*((i+.5)/17-.5),-.491,2.981,.287,.021,0xffebb8,M.GLOW,.044,6)
 }
 const medallion=pic('glass joe',132,132,(g,w,h)=>{
  g.fillStyle='#edbbca';g.beginPath();g.arc(66,66,62,0,TAU);g.fill()
  textFit(g,'JOE & THE JUICE',66,35,94,18,'Narrow',730,'#2f2326',2)
  g.fillStyle='#342c29';g.beginPath();g.arc(66,57,10,0,TAU);g.fill()
  g.beginPath();g.moveTo(41,96);g.lineTo(59,65);g.lineTo(74,64);g.lineTo(91,96);g.fill()
  g.fillStyle='#f0d9e1';g.fillRect(57,83,18,5)
 })
 for(let [q,x] of [[f,14.094],[h,-6.534]])sign(q,x,1.899,-.063,.879,.879,medallion)
}
const blackIron=0x2b2926
function corner(b,r,l){
 let a=new Frame(b,77.37,167.065,-pi/2),h=new Frame(b,69.95,151.734,pi)
 let w=30.648,hBlue=11.963,d=14.858
 // Both street plates are carried past the corner in the absence of a
 // corner pier. The pale surround and 4th floor penthouse step back.
 a.box(0,3.798,-6.984,w+.941,.882,15.771,limestone,M.LIMESTONE)
 a.box(0,12.306,-7.047,w+.892,.708,15.831,limestone,M.LIMESTONE)
 let stoneSide=a.sub(-15.319,-7.424,pi/2),rear=a.sub(0,-14.874,pi)
 panel(stoneSide,-d/2,d/2,0,12.341,limestone,M.LIMESTONE)
 panel(rear,-w/2,w/2,0,12.341,0xd6cfc0,M.STUCCO)
 a.box(-13.509,8.103,0,3.641,7.765,.201,limestone,M.LIMESTONE)
 h.box(5.999,8.081,0,2.922,7.78,.293,limestone,M.LIMESTONE)
 a.box(-4.635,8.04,-2.246,3.878,7.95,.121,0xbfb8ae,M.STONE)
 for(let x of [-6.449,-2.809]){
  a.box(x,8.092,-1.066,.302,7.848,2.457,paper,M.STUCCO)
  a.box(x,8.064,.128,.326,7.911,.107,paper,M.STUCCO)
 }
 for(let y of [4.212,8.098]){
  a.box(-4.639,y,-.983,3.643,.192,2.298,0xbdb5a4,M.STONE)
  pane(a,-4.641,3.402,y+.15,y+3.75,3,charcoal,23,l,-2.145)
  a.front(-4.64,y+.651,.102,3.343,.947,0xa9b9bd,M.GLASS)
  a.box(-4.621,y+1.144,.096,3.492,.043,.078,silver,M.CHROME)
 }
 curtain(a.sub(-9.125,.006),5.212,4.221,hBlue,4,l)
 curtain(a.sub(6.359,.002),18.036,4.221,hBlue,13,l)
 curtain(h.sub(-1.442,.009),11.93,4.221,hBlue,9,l)
 // A pair of very thin white roof frames around dark, recessed glazing.
 a.box(0,13.997,-7.627,26.376,2.779,12.478,0xb8b6b2,M.STUCCO)
 for(let [q,W] of [[a.sub(4.943,-1.324),16.123],[a.sub(-9.298,-1.324),6.824],[h.sub(-.029,-2.043),11.896]]){
  pane(q,0,W,12.634,15.132,round(W/1.289),iron,23,l,.118,14.214,.051,0x66828d)
  q.box(0,15.289,.424,W+.573,.286,1.176,paper,M.STUCCO)
  for(let s of [-1,1])q.box(W/2*s,13.966,.424,.294,2.863,1.176,paper,M.STUCCO)
 }
 h.box(5.96,1.702,-.038,2.957,3.414,.171,charcoal,M.METAL)
 pane(h,2.88,3.205,.158,3.361,2,iron,23,l,.012,2.821)
 juice(a,h,l)
 let lobby=a.sub(.496,-.211)
 pane(lobby,0,11.834,.175,3.302,8,0x535e61,23,l,0,2.665,.057,0x9daeb0)
 a.box(-1.729,3.189,.591,5.264,.126,1.081,0x95a4a7,M.GLASS)
 door(a,-1.663,-.126,1.925,3.134,0x666b69,l,600,true,23)
 sign(a,2.268,1.863,-.124,2.174,.397,'Flagstar',paper,'Sans',700,2)
 let R=rng(504)
 for(let x of [5.841,6.883]){
  a.box(x,.488,.476,.963,.667,.712,0x939895,M.CONCRETE)
  if(l)for(let j=-1;j<2;j++)tuft(a,x+j*.253,.815,.434,.784,.281,0x4d682f,R)
 }
 panel(a,-15.344,-5.374,0,3.412,charcoal,M.METAL,-.126)
 a.box(-9.359,1.732,-.029,6.48,3.336,.139,0x846049,M.PLANK)
 if(l)for(let j=0;j<15;j++)a.front(-9.358,.347+j*.194,.049,6.472,.018,0x594331)
 a.box(-13.48,1.773,.005,1.839,3.267,.182,0x383a37,M.METAL)
 door(a,-14.649,-.08,1.137,3.166,0x272926,l,604)
 sign(a,-7.917,1.46,.052,.583,.171,'602',paper,'Sans',500)

}
export const hamiltonSouth={59271:reposado,59272:corner}
export function hamiltonWalls(g,r){
 if(r[0]!==59272)return false
 g.poly(r[4],.103)
 g.rect(new Frame(null,77.37,167.065,-pi/2),6.365,.476,2.047,.722,.063)
 return true
}
