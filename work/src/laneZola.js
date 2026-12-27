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
import {bryantPatio,patioLimits} from './laneDining.js'
const cream=0xe8e1cf,black=0x272b29,canvas=0x706c62,clay=0xb66849,green=0x30634e,seat=0x80513c
// Rounded awnings over the Hamilton and Bryant storefronts. The higher
// hoods spring from the same level and follow the shallow plaster arches.
function barrel(f,w,arch,l,c=canvas,label='',font='Narrow',small=false){
 let n=l?8:4,m=arch?(l?12:6):1,R=small?.865:1.137
 let rise=a=>arch?.63*(1-a*a*4):0
 let p=(u,t)=>f.p(w*u,2.57+rise(u)+R*cos(t*pi/2),.105+R*sin(t*pi/2))
 for(let j=0;j<m;j++){
  let u=j/m-.5,v=u+1/m,h=rise(u)
  for(let k=0;k<n;k++)f.b.quad(p(u,(k+1)/n),p(v,(k+1)/n),p(v,k/n),p(u,k/n),c,M.FABRIC)
  f.b.quad(f.p(w*u,2.312+h,.105+R),f.p(w*v,2.312+rise(v),.105+R),p(v,1),p(u,1),c,M.FABRIC)
  if(arch&&l)f.beam([u*w,h+3.781,.125],[v*w,rise(v)+3.781,.125],.067,.071,black,M.METAL)
 }
 for(let s of [-1,1]){
  let u=s*.5
  for(let k=0;k<n;k++)f.b.tri(p(u,k/n),p(u,(k+1)/n),f.p(s*w/2,2.549,.105),tint(c,.73),M.FABRIC)
  if(l)f.pipe([w*u,2.409,0],[w*u,2.409,R+.115],.019,iron,M.METAL,.019,6)
 }
 if(label)sign(f,0,arch?3.096:2.475,R+.148,w*.864,.359,label,paper,font,676,4)
}
function bays(f,l,w,columns,high,openings,paint=cream){
 walls(f,0,w,0,4.326,openings,paint,M.STUCCO)
 panel(f,0,w,4.326,5.532,clay,M.BRICK)
 f.box(w/2,5.539,-.033,w,.101,.239,0x998e80,M.METAL)
 if(l)f.box(w/2,4.341,.027,w,.073,.078,tint(clay,.82),M.BRICK)
 for(let x of columns){
  f.box(x,1.953,.038,.296,3.912,.109,cream,M.STUCCO)
  f.box(x,.324,.064,.343,.381,.132,0x66584c,M.STONE)
  let v=f.sub(x,.086)
  for(let j=0;j<(l?3:1);j++){
   let y=4.439-j*.149,w=.242-j*.038
   v.beam([-w,y,0],[0,y-w,0],.116,.081,0x5c6457,M.METAL)
   v.beam([w,y,0],[0,y-w,0],.116,.081,0x6c7869,M.METAL)
  }
 }
 for(let [x,W] of high){
  f.ring(x,3.737,.073,W/2,.817,.097,cream,M.STUCCO,20)
  f.ring(x,3.733,.085,W/2,.817,.04,black,M.METAL,20)
 }
}
function parcel(q,l){
 const trim=0x343835,brown=0x563322,ochre=0xf2b34f
 let v=display(q,l,0,5.191,3.031,-1.769,1.256,555,{depth:.494,trim,sill:.29,wall:0xe7dfd1,frame:cream,lower:0x675846})
 let badge=pic('UPS shield Bryant',386,68,(g,w,h)=>{
  textFit(g,'The UPS Store',159,33,305,47,'Sans',720,'#fff',1)
  g.beginPath();g.moveTo(320,8);g.quadraticCurveTo(344,1,378,8)
  g.lineTo(375,37);g.quadraticCurveTo(374,51,348,62);g.quadraticCurveTo(323,51,322,37);g.closePath()
  g.fillStyle='#5d3626';g.fill();g.strokeStyle='#ecc36a';g.lineWidth=3;g.stroke()
  textFit(g,'ups',349,31,42,24,'Sans',630,'#fbc558',1)
 })
 barrel(q,5.714,0,l,canvas,badge)
 counter(v.sub(.465,-2.622),3.931,1.137,.831,brown,0xd6cbb9)
 v.box(.466,.918,-2.181,3.811,.115,.037,ochre,M.MATTE)
 for(let k of [-1,1])tablet(v,.351+k*.971,-2.311,1.139,l)
 tracklights(v,0,-1.871,2.896,4.691,6,l)
 // A wall of mailboxes, packing paper and flat cartons behind the desk.
 if(l){
  let paperSide=v.sub(2.543,-3.404,pi/2)
  paperSide.front(0,1.361,0,3.464,2.089,0x9b9589,M.METAL)
  for(let j=0;j<10;j++)paperSide.front(0,.345+j*.212,.017,3.471,.022,iron)
  for(let i=0;i<13;i++)paperSide.front(i*.287-1.721,1.369,.018,.023,2.112,iron)
  v.box(-.365,1.167,-5.004,3.718,1.998,.29,0x75634a,M.PLANK)
  let R=rng(555)
  for(let j=0;j<5;j++){
   let y=.384+j*.369
   for(let u=0;u<8;u++){
    let x=-1.859+u*.436
    v.box(x,y,-4.735,.398,.338,.269,R.pick([0xbe9159,0xc49368,0xe1c08a]),M.PLANK)
    if(l===2)v.front(x,y+.042,-4.592,.149,.112,paper)
   }
  }
  for(let [x,tag] of [[-1.837,'We Print'],[-.402,'Pack & Ship'],[1.566,'Mailbox Services']]){
   v.box(x,2.133,-.043,tag==='We Print'?.824:1.611,.421,.031,0x3f4943)
   sign(v,x,2.134,.045,tag==='We Print'?.731:1.524,.218,tag,paper,'Sans',620)
   v.front(x,1.992,.047,tag==='We Print'?.681:1.387,.028,ochre)
  }
 }
}
function placeSetting(v,l,x,y,z){
 if(l!==2)return
 v.pole(x,z,y,.014,.128,0xe5d8c5,M.STONE,.118,11)
 v.pole(x,z+.193,y,.016,.049,silver,M.CHROME,.044,8)
 v.pole(x,z+.193,y+.013,.104,.009,silver,M.CHROME,.009,6)
 v.pole(x,z+.193,y+.115,.091,.046,0xbeaa9c,M.GLASS,.057,9)
 v.box(x,y+.02,z,.166,.019,.083,paper,M.FABRIC)
}
function bistro(f,l,index){
 let v=display(f,l,0,5.012,3.175,index===1?1.147:0,index===1?1.282:0,index===1?585:0,{trim:black,sill:.264,lower:0x46392e,wall:0x584532,frame:cream,depth:.386,spacing:1.285})
 barrel(f,5.59,index===1,l)
 if(index===1){
  bottleRack(v,l,-.02,-4.881,4.242,.836,4,0x533426)
  counter(v.sub(-.569,-2.226),3.612,1.263,.691,0x734d32,0xd3bb85)
  pendants(v,l,-.411,-2.013,2.118,3.12,2.919,4,0xb17e44)
  for(let i=0;i<3;i++){
   let x=-1.735+i*1.132
   v.pole(x,-1.441,.153,.776,.047,iron,M.METAL)
   v.pole(x,-1.441,.917,.086,.209,0x754a36,M.FABRIC,.226,9)
   placeSetting(v,l,x,1.268,-2.072)
  }
  menu(v,1.249,1.578,.084,.379,.517,'Zola',l)
 }else{
  pendants(v,l,0,-1.087,2.201,3.113,2.547,2,gild)
  for(let s of [-1,1]){
   let x=1.196*s
   v.pole(x,-1.414,.16,.68,.044,iron,M.METAL)
   v.box(x,.884,-1.414,.91,.069,.733,0xac815e,M.PLANK)
   for(let j of [-1,1]){
    chair(v.sub(x+j*.707,-1.412,j*pi/2,.164),l,seat)
    placeSetting(v,l,x+.222*j,.914,-1.457)
   }
  }
  v.box(0,.665,-3.411,4.578,.577,.576,0x5f745a,M.FABRIC)
  v.box(0,1.153,-3.695,4.578,.471,.178,0x567057,M.FABRIC)
  if(l)sign(v,0,1.948,.025,1.914,.683,'Zola',0xfcdfae,'Script',440)
 }
}
function zolaCorner(w,h,l){
 let q=w.sub(19.954,0),p=h.sub(2.747,0)
 barrel(q,5.431,1,l)
 barrel(p,5.266,1,l)
 // A single room shared by the two elevations.
 let f=h.sub(2.767,-2.867)
 f.box(0,.118,0,5.493,.089,5.733,0x58412f,M.PLANK)
 f.box(0,3.242,0,5.506,.132,5.737,0x736149,M.STUCCO)
 for(let [v,W,dx] of [[q,4.988,-.158],[p,4.922,-1.484]]){
  let a=reveal(v,0,W,.157,3.188,.261,cream)
  entry(a,dx,0,1.772,3.171,black,l,v===q?585:0)
  for(let [x,X] of [[-W/2,dx-.886],[dx+.886,W/2]])if(X-x>.11)glazing(a,(x+X)/2,X-x,.211,3.166,1,black,l,.004,2.421)
  if(v===p)sign(a,1.001,1.672,.096,2.275,.791,'barZola',0xc2ce90,'Script',430)
  else sign(a,0,2.773,.09,1.716,.437,'ZOLA',paper,'Fraunces',610,9)
 }
 f.front(0,1.558,-2.778,5.503,3.264,0x694936,M.PLANK)
 f.sub(2.72,0,pi/2).front(0,1.559,0,5.799,3.238,0x854f37,M.PLANK)
 bottleRack(f,l,.73,-2.576,3.538,.874,5)
 counter(f.sub(.823,-1.066),3.354,1.228,.702,0x334e49,0xae8152)
 pendants(f,l,.483,-1.083,2.356,3.172,2.811,4,0xb7905d)
 for(let x of [-.242,.788,1.816]){
  f.pole(x,-.385,.155,.723,.038,iron,M.METAL)
  f.pole(x,-.385,.866,.114,.21,0x8b503d,M.FABRIC,.197,11)
 }
}
function beauty(f,l){
 let q=display(f,l,0,5.277,3.088,-1.868,1.123,315,{trim:iron,lower:0x49463d,frame:cream,depth:.257,wall:0xe0d6c9,spacing:2.031,sill:.276})
 barrel(f.sub(-.774,0),7.196,0,l,canvas,'BELLA BEAUTY SALON')
 sign(q,.301,1.648,.041,1.775,.315,'Bella Beauty Salon',paper,'Fraunces',530)
 sign(q,-1.855,2.174,.074,.516,.189,'OPEN',0xf03828,'Sans',570,1,true)
 for(let i=0;i<3;i++){
  let x=(i-1)*1.556
  q.box(x,1.746,-4.69,1.179,1.781,.132,0x744f39,M.PLANK)
  q.front(x,1.754,-4.616,1.039,1.616,0xb8bbb7,M.GLASS)
  for(let s of [-1,1])q.box(x+s*.564,1.739,-4.59,.041,1.41,.064,0xffe3c3,M.GLOW)
  q.pole(x,-3.376,.166,.469,.071,silver,M.CHROME)
  q.box(x,.724,-3.384,.731,.168,.687,black,M.FABRIC)
  q.box(x,.99,-3.153,.735,.562,.137,black,M.FABRIC)
 }
 tracklights(q,0,-.834,2.996,4.327,5,l,paper)
 if(l){
  let v=f.sub(1.416,.745)
  v.box(0,.644,-.294,1.641,.731,.1,0x92623e,M.PLANK)
  for(let j=0;j<10;j++)v.box(-.723+j*.159,.688,-.231,.133,.644,.045,0xb28856,M.PLANK)
  v.box(0,.566,.03,1.937,.11,.654,0x805b45,M.PLANK)
  for(let x of [-.812,.812])for(let z of [-.21,.26])v.box(x,.372,z,.091,.471,.086,0x6b4939,M.PLANK)
  menu(f,-3.44,1.644,.147,.726,.964,'Men’s Haircuts',l,black)
 }
}
function curry(f,l){
 let q=display(f,l,0,5.29,3.121,-1.456,1.683,321,{trim:iron,lower:0x3b3b38,frame:cream,wall:0x9d553c,paving:0x62584e,depth:.581,sill:.325})
 barrel(f,5.901,1,l,canvas,'INDIAN STREET FOOD')
 sign(f,0,3.471,1.294,1.993,.346,'Curry Up Now',paper,'Script',440)
 sign(q,.794,1.803,.069,2.129,.347,'CURRY UP NOW',paper,'Narrow',790,4)
 counter(q.sub(.159,-3.732),4.421,1.131,.759,0xa4432f,0x6f6355,M.STONE)
 tablet(q,-1.197,-3.56,1.139,l)
 for(let x of [-1.501,0,1.501]){
  q.box(x,2.055,-5.228,1.407,.774,.083,black,M.MATTE)
  if(l)sign(q,x,2.293,-5.18,1.101,.123,x===0?'BURRITOS':x>0?'INDIAN THALIS':'CHAAT',0xf6ca74)
  if(l===2)for(let j=0;j<6;j++)q.front(x,1.85+j*.069,-5.179,.905,.024,0xf4d9bc)
 }
 q.box(1.187,.878,-1.282,1.632,.091,.621,0xb98552,M.PLANK)
 for(let s of [-1,1]){
  q.box(1.188+s*.667,.541,-1.282,.091,.739,.521,iron,M.METAL)
  chair(q.sub(1.197+.438*s,-1.994,0,.166),l,0xb5522e)
 }
 pendants(q,l,0,-1.078,2.277,3.09,3.798,4,gild)
 menu(q,-1.117,1.488,.067,.429,.655,'CURRY',l,0x7a3021)
}
function pizza(f,l){
 let q=display(f,l,0,4.96,3.048,.105,1.951,325,{trim:iron,sill:.605,lower:clay,frame:cream,wall:0xe5d2b2,paving:0x78584b,depth:.374,m:M.BRICK})
 barrel(f,5.548,0,l,canvas,'N.Y. PIZZA','Fraunces')
 sign(q,-1.801,1.832,.053,1.268,.337,'N.Y. PIZZA',0xff5538,'Fraunces',680,2,true)
 q.ring(-1.787,1.827,.052,.702,.361,.016,0x4b81fc,M.GLOW,22,0,TAU)
 counter(q.sub(.023,-2.557),4.143,1.152,.989,0xac4a36,0xdecba0,M.BRICK)
 tablet(q,1.446,-2.325,1.156,l)
 displayCase(q,-.493,-2.469,2.905,.667,.736,1.185,l,silver)
 for(let x of [-1.431,-.5,.454])for(let j of [0,1]){
  let y=1.22+j*.29
  q.pole(x,-2.456,y,.037,.294,0xca8736,M.MATTE,.297,12)
  q.pole(x,-2.456,y+.035,.013,.244,0xeba85c,M.MATTE,.244,12)
  if(l===2)for(let k=0;k<6;k++)q.pole(x+.159*cos(k),-2.465+.151*sin(k),y+.046,.013,.052,0xb84026,M.MATTE,.053,6)
 }
 q.box(0,1.356,-4.561,2.514,1.572,1.598,silver,M.METAL)
 for(let y of [1.048,1.704])q.box(0,y,-3.756,2.315,.369,.127,black,M.METAL)
 pendants(q,l,0,-1.615,2.369,3.025,3.967,5,0xb94a37)
}
function corner(b,r,l){
 const west=new Frame(b,181.991,108.939,pi/2),south=new Frame(b,181.991,131.729)
 shell(b,[r[0],2,5.522,0,r[4]],l,clay,M.BRICK,['N','W'])
 bays(west,l,22.798,[.122,5.789,11.476,17.172,22.619],[[8.64,5.542],[19.954,5.403]],[[2.946,5.191,.161,3.031],[8.64,5.012,.161,3.175],[14.321,5.012,.161,3.175],[19.954,4.988,.157,3.188]])
 parcel(west.sub(2.946,0),l)
 bistro(west.sub(8.64,0),l,1)
 bistro(west.sub(14.321,0),l,2)
 zolaCorner(west,south,l)
 const trim=0xb66748
 let storefronts=[[2.747,4.922,.157,3.188],[9.344,2.026,.627,2.971],[14.377,2.05,.627,2.971],
  [23.114,5.277,.161,3.088],[28.989,5.29,.161,3.121],[34.607,4.96,.161,3.048]]
 bays(south,l,37.571,[.127,5.476,19.894,26.004,31.812,37.378],[[2.747,5.229],[28.989,5.832]],storefronts)
 walls(south.sub(0,.062),5.728,20.081,0,3.046,storefronts.slice(1,3),trim,M.BRICK)
 for(let [u,W] of storefronts.slice(1,3)){
  let q=reveal(south,u,W,.628,2.97,.127,clay,M.BRICK)
  pane(q,0,W,.63,2.972,2,black,50,l,.022,0,.061,0x9a8066)
  barrel(south.sub(u,.041),3.475,0,l,canvas,'','Sans',true)
 }
 beauty(south.sub(23.114,0),l)
 curry(south.sub(28.989,0),l)
 pizza(south.sub(34.607,0),l)
 if(l)for(let x of [.338,2.633,4.875])pots(south,x,.628,rng(x+71),l,x<1?1.042:.851,false)
 bryantPatio(b,l,1)
}
export const zola={51739:corner}
export function zolaWalls(g,r){
 if(r[0]!==51739)return false
 g.poly(r[4],.149)
 patioLimits(g,1)
 g.rect(new Frame(null,181.991,131.729),24.53,.745,1.937,.684)
 for(let x of [.338,2.633,4.875])g.disc(181.991+x,132.357,.311)
 return true
}

