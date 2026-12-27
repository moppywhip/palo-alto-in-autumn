// 151 University. The café runs back under the office block, with a
// connector to the twelve-sided reading room in the raised forecourt.
// Datum for the conical roof from a fit to the 2020 3DEP returns.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,abs,tint,min,sqrt} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glazing,glass,tablet,tracklights,displayCase} from './display.js'
import {silver,paper,iron} from './millwork.js'
import {canopy} from './props.js'
const C=-60.229,K=-16.722,R=4.172,S=pi/6,U=R*Math.tan(S/2),T=R/cos(S/2)
const E=.389,H=2.342,L=-74.106,Z=-21.19,B=3.86,D=10.52,W=19.296
const join=K-T*cos(S)
const blue=0x7f939b,metal=0x332e2b,coal=0x282a28,china=0xf9f6f0,parchment=0xe9e3d8
const brass=0xb8945c,alum=0x8c8b89,dull=0xb4b1ad,chalk=0xeeeeea,seat=0x844628
const saddle=0x88432c,cream=0xe9e3d6,wood=0x79513a,oak=0xb1784d,maple=0xe1bd8f
const green=0x006240,fern=0x285c46,light=0xffeac2,bread=0xce8747,black=0x201d1c
const center=b=>new Frame(b,C,K,0,E)
const cafe=b=>new Frame(b,L,Z,0,E)
const axis=(f,j)=>f.sub(0,0,(j+.5)*S)
export const inside151=(x,z)=>{
 if(z<=Z)return z>Z-D&&x>L&&x<L+W-.161
 if(z<=join&&abs(x-C)<T*.5)return true
 if(abs(x-C)>T||abs(z-K)>T)return false
 for(let j=0;j<6;j++){
  const a=(j+.5)*S
  if(abs(cos(a)*(z-K)-sin(a)*(x-C))>R+.003)return false
 }
 return true
}

const coffeeSeal=()=>pic('green cup 151',152,152,(p,w,h)=>{
 p.translate(w*.5,h*.5)
 p.beginPath();p.arc(0,0,75,0,TAU);p.fillStyle='#006446';p.fill()
 p.strokeStyle=p.fillStyle='#fffaf0';p.lineCap='round'
 for(let r of [70,63]){
  p.lineWidth=r===70?3:1
  p.beginPath();p.arc(0,0,r,0,TAU);p.stroke()
 }
 p.lineWidth=5;p.beginPath()
 p.arc(30,7,12,-1.606,2.221);p.stroke()
 p.beginPath();p.moveTo(-36,-5);p.lineTo(32,-5);p.bezierCurveTo(31,34,-35,37,-36,-5);p.fill()
 p.beginPath();p.moveTo(-32,27);p.lineTo(30,27);p.stroke()
 for(let s of [-1,0,1]){
  let x=s*15
  p.beginPath();p.moveTo(x,-15)
  p.bezierCurveTo(x+9,-26,x-9,-26,x,-38+(s===0?-5:2));p.stroke()
 }
 p.beginPath();p.arc(-2,44,3.7,0,TAU);p.fill()
})
function medallion(f,y,z,r,l){
 if(!l)return
 f.disk(0,y,z,r,r,green,17,32)
 for(let i of [-1,1])sign(f.sub(0,z,i>0?0:pi),0,y,.009,r*2.016,r*2.016,coffeeSeal())
 for(let j=0;j<24;j++){
  const p=t=>[r*cos(t*S/2),y+r*sin(t*S/2),z]
  f.pipe(p(j),p(j+1),.015,alum,17,.016,5)
 }
}
function doors(q,l,width,height,num=''){
 const k=width*.5
 q.box(0,.016,0,width+.121,.032,.144,alum,17)
 q.box(0,H,0,width+.117,.088,.108,metal,17)
 if(height>H+.076)glass(q,0,width,H+.011,height,.012,.309)
 for(let d of [-1,1]){
  let hinge=q.sub(d*k,0),f=hinge.sub(-d*k*.5,0)
  hinge.box(0,height/2,0,.073,height+.088,.124,metal,17)
  const start=q.b.vi
  glazing(f,0,k-.053,.042,H-.072,1,metal,l,0,0,.031,.301)
  f.box(0,.075,0,k-.061,.118,.094,metal,17)
  if(l){
   f.box(0,1.119,-.091,k-.052,.04,.047,alum,19)
   f.pole(-d*(k*.5-.123),.101,.793,.56,.017,silver,19)
   for(let y of [.826,1.316])f.pipe([-d*(k*.5-.123),y,0],[-d*(k*.5-.123),y,.111],.018,silver,19)
   f.box(.113*d,H-.168,-.074,.282,.1,.108,alum,17)
  }
  for(let i=start;i<f.b.vi;i++){
   f.b.v[i*5+3]=d*(4096+hinge.x)
   f.b.v[i*5+4]=4096+hinge.z
  }
 }
 if(num)sign(q,0,2.482,.062,.451,.179,num,paper,'Sans',681,7)
 q.box(0,.009,-.754,width+.046,.019,1.43,coal,M.FABRIC)
}
function bay(f,j,l){
 let a=axis(f,j),q=a.sub(0,R)
 const n=l===2?16:8
 const node=(u,r)=>u*Math.tan(pi/12)*r
 const soffit=(s,r)=>4.369-.204*r-(.054*s*s+.017*s**8)*r
 const vault=(s,r)=>a.p(node(s,r),soffit(s,r),r)
 const out=(s,r)=>a.p(node(s,r),soffit(s,r)+.153,r)
 const outside=5.341
 // The same arch profile sets the scalloped edge, the underside of
 // each petal and the panes over the transom. All three meet at the ribs.
 for(let k=0;k<n;k++){
  let u=k*2/n-1,v=(k+1)*2/n-1
  let A=vault(u,outside),B=vault(v,outside),p=out(u,outside),r=out(v,outside)
  f.b.tri(A,B,f.p(0,4.369,0),chalk,1)
  f.b.tri(r,p,f.p(0,4.522,0),0xcfcac0,14)
  f.b.quad(A,B,r,p,china,1)
  if(l)f.b.tube(p,r,.023,.023,0xc6c4c0,17,5,false)
  if(j===5||j===6)continue
  A=vault(u,R);B=vault(v,R)
  f.b.quad(q.p(u*U,H,0),q.p(v*U,H,0),B,A,0x550000,78)
  q.b.tube(A,B,.037,.037,metal,17,6,false)
 }
 a.beam([0,4.376,0],[node(1,outside),soffit(1,outside),outside],.09,.128,parchment,1)
 if(j===5||j===6)return
 q.box(U,1.385,0,.119,2.86,.121,metal,17)
 q.box(-U,1.385,0,.082,2.86,.114,metal,17)
 if(j===2){
  doors(q,l,1.991,H)
  for(let s of [-1,1])glass(q,s*(.997+U)*.5,U-.997,.024,H)
 }else{
  glazing(q,0,U*2,.083,H,1,metal,l,0,0,.046,.266)
  q.box(0,.069,.03,U*2,.143,.091,metal,17)
 }
 if(j===0){
  medallion(q,2.789,-.124,.34,l)
  for(let s of [-.207,.207])q.pole(s,-.124,2.925,.763,.011,coal,17,.011,5)
 }
}
function lights(f,l){
 // Suspension ring, feed rails and pivoting spots on the underside.
 if(!l)return
 for(let j=0;j<12;j++){
  let a=axis(f,j),q=a.sub(0,1.748)
  let w=1.748*Math.tan(pi/12)
  q.pipe([-w,3.301,0],[w,3.301,0],.041,chalk,17,.041,8)
  q.pipe([w,3.298,0],[w,3.981,0],.012,dull,17,.012,5)
  q.pipe([w,3.346,0],[1.016,2.972,2.019],.019,silver,17,.021,5)
  q.pipe([w,3.331,0],[w-.058,3.084,.124],.055,china,17,.06,8)
  q.pipe([w-.058,3.084,.124],[w-.06,3.064,.13],.052,light,20,.052,8)
  if(l===2){
   q.pole(w,0,3.251,.103,.073,white,17,.073,9)
   q.pole(w,0,3.352,.085,.048,alum,17,.041,6)
  }
 }
 f.pole(0,0,2.535,1.854,.012,black,17,.013,6)
 f.pole(0,0,4.135,.213,.217,chalk,17,.23,21)
 for(let [a,y,w,yaw] of [[.502,3.182,1.297,.049],[2.412,2.718,.775,.16]]){
  let q=f.sub(0,0,a)
  q.pipe([-w,y-yaw,0],[w,y+yaw,0],.016,metal,17,.018,6)
  q.ball(0,y,0,.042,brass,17)
  q.ball(w,y+yaw,0,.143,light,20,.141,.142,14)
  q.ball(-w,y-yaw,0,.155,a<1?0xbe7d46:0x462e27,17,.157,.154,13)
 }
}
const white=china
export function pavilion(b,l){
 let f=center(b)
 for(let j=0;j<12;j++)bay(f,j,l)
 // Floor polished terrazzo.
 f.pole(0,0,-.284,.284,T,0xe1dace,M.TERRAZZO,T,12)
 if(l){
  let half=.324
  for(let d of [0,1]){
   let q=f.sub(0,0,d*pi/2)
   for(let j=-6;j<7;j++){
    let z=j*half*2,r=sqrt(T*T-z*z)-.13
    q.box(0,.001,z,2*r,.002,.008,0xb4ada0)
   }
  }
 }
 let f2=new Frame(b,C,join,0,E)
 for(let s of [-1,1])f2.box(s*T*.5,1.713,-.411,.107,3.59,.912,cream,1)
 f2.box(0,.193-E,-.44,T,.388,.936,0xe1dace,M.TERRAZZO)
 f2.box(0,3.222,-.411,T,.377,.845,parchment,1)
 f2.box(0,2.916,.057,T,.378,.193,white)
 lights(f,l)
}


const barLeft=4.177,barRight=16.856
const barZ=-6.899,front=-6.423
function barMenu(k){
 const pages=[
  ['Coffee','Pike Place Roast','Caffè Americano','Cappuccino','Caffè Latte','Flat White','Caffè Mocha','Espresso','Caramel Macchiato'],
  ['On ice','Cold Brew','Salted Caramel Cream','Nitro Cold Brew','Brown Sugar Oatmilk','Iced Shaken Espresso','Vanilla Sweet Cream','Iced Chai Latte','Iced Matcha Latte'],
  ['Fall favorites','Pumpkin Spice Latte','Apple Crisp Oatmilk','Pumpkin Cream Cold Brew','Pumpkin Cream Chai','Apple Cider','London Fog','Honey Citrus Mint','Royal English Breakfast'],
 ]
 return pic('151 menu '+k,243,165,(p,w,h)=>{
  p.fillStyle='#f4f1e7';p.fillRect(0,0,w,h)
  textFit(p,pages[k][0],w/2,h*.123,w*.89,22,'Sans',735,'#185034',1.25)
  for(let i=0;i<8;i++){
   const y=37+i*15.8
   textFit(p,pages[k][1+i],w*.369,y,w*.632,11.8,'Sans',595,'#333832')
   p.fillStyle='#a9976e';p.fillRect(7,y+8,w-14,.56)
   p.beginPath();p.ellipse(w*.855,y,4.2,2.7,-.41,0,TAU);p.fillStyle='#866033';p.fill()
   p.fillRect(w*.898,y+.5,10,.8)
  }
 })
}
function cup(f,x,z,y,l,r=.044,top=true){
 f.pole(x,z,y,.131,r*.793,china,0,r,l===2?11:7)
 if(l===2){
  f.pole(x,z,y+.131,.014,r*1.052,top?white:0x664531,0,r,12)
  f.pole(x,z,y+.043,.057,r*.901,0xd8b188,18,r*.961,10)
  f.disk(x,y+.076,z+r*.96,.019,.019,green,0,10)
 }
}
function bar(q,l){
 q.box((barRight+barLeft)*.5,.499,barZ,barRight-barLeft,.988,.95,wood,M.PLANK)
 q.box((barRight+barLeft)*.5,.992,barZ,barRight-barLeft+.18,.086,1.034,0xc5b8a5,M.TERRAZZO)
 q.box((barRight+barLeft)*.5,.065,front,barRight-barLeft,.139,.046,black,17)
 q.box((barRight+barLeft)*.5,.923,front+.006,barRight-barLeft-.196,.023,.027,light,20)
 q.box(10.817,.511,-9.856,14.371,1.013,.926,chalk,14)
 q.box(10.817,1.055,-9.847,14.491,.099,.955,metal,14)
 q.box(10.721,1.764,-10.314,15.617,2.975,.263,0xe7dfd2,M.BRICK)
 for(let x of [3.768,17.931])q.box(x,.495,-8.685,.622,1,3.618,oak,M.PLANK)
 for(let j=0;j<3;j++){
  let v=q.sub(5.364+1.927*j,-9.731)
  v.box(0,2.265,0,1.914,1.333,.083,coal,17)
  if(l)sign(v,0,2.254,.052,1.847,1.261,barMenu(j),paper,'Sans',689,1,true)
 }
 if(!l)return
 for(let j=0;j<43;j++)q.box(barLeft+.171+j*.293,.483,front+.008,.019,.804,.037,0x5a4029,12)
 for(let [x,t] of [[4.788,'Order here'],[12.733,'Pick up']]){
  let a=q.sub(x,-6.721)
  for(let d of [-.578,.578])a.pole(d,0,2.641,.62,.009,black,17,.009,5)
  a.box(0,2.537,0,1.545,.377,.071,green,17)
  sign(a,0,2.537,.045,1.201,.196,t,china,'Sans',681,3)
 }
 for(let x of [4.597,5.458])tablet(q,x,-6.662,1.032,l)
 displayCase(q,7.016,-6.866,1.983,.635,.856,1.042,l,brass)
 glass(q,7.016,1.973,1.057,1.661,-6.441,.196)
 for(let h of [1.071,1.386])for(let j=0;j<6;j++){
  const f=q.sub(6.221+j*.314,-6.722+j%2*.039,0,h)
  f.pole(0,0,0,.026,.118,china,0,.128,12)
  if(l===1)continue
  f.box(0,.051,.181,.146,.064,.012,china)
  for(let i=0;i<3;i++){
   let x=cos(i*2.391)*.073,z=sin(i*2.391)*.058
   if(j%3===0){
    f.pole(x,z,.024,.068,.034,0x895332,M.FABRIC,.046,9)
    f.ball(x,.1,z,.046,0xa8683e,0,.039,.046,9)
   }else f.ball(x,.062,z,.069,tint(bread,.73+.31*cos(i*j)),0,.037,.034,9)
  }
 }
 for(let j=0;j<2;j++){
  const f=q.sub(8.879+1.49*j,-6.899,0,1.046)
  f.box(0,.225,0,1.114,.448,.627,metal,17)
  f.box(0,.373,0,1.196,.242,.706,dull,17)
  f.box(0,.352,.352,.95,.155,.05,0x615c55,17)
  f.box(0,.238,.324,.911,.029,.043,brass,19)
  for(let d of [-1,1]){
   f.pole(.354*d,0,.503,.265,.12,0x50362b,17,.144,12)
   f.pole(.354*d,0,.765,.021,.157,black,17,.156,12)
   f.box(.241*d,.102,.313,.256,.174,.04,slate,17)
   cup(f,.115*d,.127,.5,l)
  }
  for(let i=0;i<7;i++)f.disk((i-3)*.093,.351,.39,.016,.016,i%3?silver:light,i%3?19:20)
 }
 for(let k=0;k<9;k++){
  let x=11.547+k*.531
  if(k<3)cup(q,x,barZ+.246,1.039,l)
  else for(let j=0;j<7;j++)q.pole(x,barZ,1.046+.036*j,.117,.049,china,0,.063,9)
 }
 for(let j=0;j<3;j++){
  let v=q.sub(11.688+2.213*j,-9.847)
  v.box(0,1.569,0,1.86,1.146,.611,slate,17)
  for(let d of [-1,1])v.box(.575*d,1.517,.31,.461,.844,.103,alum,17)
  v.box(0,2.049,.311,1.729,.052,.021,dull,17)
  v.box(0,1.883,.318,.414,.166,.057,blue,20)
  v.box(0,1.213,.387,.819,.091,.295,black,17)
 }
}
const slate=0x383a36
const leftOpening=C-L-T*.5,rightOpening=C-L+T*.5
export function cafeShell(b,l){
 let f=cafe(b)
 // Resolve the line of the narrow connector under the office columns.
 f.box((W-.217)*.5,-.046,-D*.5,W-.12,.092,D+.057,0xccbdad,M.TERRAZZO)
 f.box(W*.5,3.25,-D*.5,W,.123,D+.297,chalk,1)
 for(let [x,w] of [[.055,.159],[W-.264,.457]])f.box(x,1.632,-D/2,w,3.38,D,parchment,1)
 f.box(W/2,1.617,-D,W,3.237,.195,cream,1)
 for(let j of [1,2,3,4]){
  let start=j*B,end=min(start+B,j===4?W:leftOpening)
  if(j===4)start=rightOpening
  if(end-start<.128)continue
  let q=f.sub((start+end)*.5,-.076)
  glazing(q,0,end-start-.054,.28,2.963,j===1?2:1,metal,l,0,2.385,.047,.286)
  q.box(0,.167,0,end-start,.334,.22,slate,17)
 }
 let a=f.sub(B*.5,-.16)
 for(let s of [-1,1])glazing(a,1.419*s,.866,.056,2.964,1,metal,l,0,2.371,.055,.286)
 doors(a,l,1.919,2.893,'151')
 a.box(0,2.994,.049,B-.112,.467,.296,slate,17)
 a.box(0,2.975,.269,B+.061,.524,.108,parchment,1)
 sign(a,0,2.96,.338,3.498,.405,'STARBUCKS',coal,'Sans',892,3)
 if(l)medallion(a.sub(1.437,.003),1.741,0,.326,l)
 bar(f,l)
 if(!l)return
 for(let z of [-1.748,-5.483,-8.715])tracklights(f,W*.5,z,3.113,18.091,11,l,slate)
 for(let x of [3.701,9.131,17.87])for(let z of [-4.772,-9.552]){
  let q=f.sub(x,z)
  q.box(0,1.567,0,.39,3.274,.39,wood,12)
  q.box(0,.092,0,.421,.218,.42,metal,17)
  q.box(0,3.087,0,.491,.227,.493,parchment,1)
 }
 for(let x of [3.16,7.88,12.251,16.023]){
  const v=f.sub(x,-3.398)
  v.pole(0,0,2.796,.379,.009,metal,17)
  v.ball(0,2.676,0,.124,light,20,.139,.124,13)
  v.pole(0,0,2.693,.124,.154,brass,17,.061,10)
 }
}


function chair(q,l,out){
 let tone=out?0x474342:seat
 q.pole(0,0,.401,.062,.224,tone,out?17:15,.231,12)
 if(!l)return
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   let x=.117*s,z=.137*d
   let a=[x*1.45,.015,z*1.344],b=[x,.422,z]
   if(out)q.pipe(a,b,.016,tone,17,.015,6)
   else q.pipe(a,b,.018,oak,12,.027,6)
  }
  if(out){
   q.pipe([s*.188,.437,-.153],[s*.199,.813,-.253],.016,tone,17)
   if(s>0)for(let j=0;j<3;j++)q.box(0,.606+j*.085,-.21-j*.015,.434,.064,.027,0x67514a,12)
  }else{
   q.pipe([s*.144,.427,-.123],[s*.172,.692,-.175],.021,wood,12,.022)
  }
 }
 if(!out)for(let i=-4;i<=4;i++){
  let v=q.sub(0,0,i*.29)
  v.box(0,.681,-.209,.076,.143,.062,seat,15)
  v.box(0,.755,-.209,.074,.031,.066,tint(seat,1.07),15)
 }
}
function layout(b,table){
 // Small perimeter tables, the large central table, then the courtyard.
 for(let [j,diners] of [[0,[21,26]],[1,[25,0]],[3,[0,22]],[4,[30,0]],[7,[29,0]],[8,[31,0]],[9,[0,23]],[10,[0,36]],[11,[0,20]]])
  table(axis(center(b),j).sub(0,3.404),.39,[pi/2,-pi/2],diners)
 table(center(b).sub(.67,.21,.056),.714,[0,1.09,2.094,pi,4.14,5.21],[27,22,0,0,0,26])
 for(let [x,z,k,s] of [[-68.76,-13.657,[22,0,30,32],.24],[-68.62,-17.36,[27,24,0,0],-.168],[-65.94,-19.114,[0,34,31],.021]]){
  table(new Frame(b,x,z,s,E),.508,k.map((_,i)=>i*TAU/k.length),k,true)
 }
 for(let [x,z,k] of [[5.439,-1.377,[0,35]],[8.849,-1.359,[29,32]],[17.93,-1.443,[0,30]]])
  table(cafe(b).sub(x,z),.461,[pi/2,-pi/2],k)
}
const dist=(r,out)=>r+(out?.238:.222)
export function furniture151(b,l){
 layout(b,(f,r,angles,diners,out)=>{
  f.pole(0,0,.706,.048,r,out?0x655144:0xe3d3b7,out?12:14,r,l===2?24:12)
  f.pole(0,0,.002,.053,r*.54,metal,17,r*.49,11)
  f.pole(0,0,.049,.656,.044,coal,17,.046,7)
  if(out)canopy(f,r===.508&&f.x>-66?1.352:1.606,2.956,green,l,false)
  for(let i=0;i<angles.length;i++){
   let q=f.sub(0,0,angles[i])
   chair(q.sub(0,-dist(r,out)),l,out)
   if(!l||!diners[i])continue
   cup(q,r*.32,-r+.179,.754,l)
   if(!out&&(diners[i]===21||diners[i]===26)){
    q.box(-.054,.768,-r+.152,.225,.023,.156,0x5d5348,12)
    q.box(-.054,.784,-r+.152,.211,.014,.145,china,15)
   }
   if(r>.7&&i===0){
    q.box(-.139,.773,-.471,.341,.024,.237,dull,17)
    q.box(-.139,.882,-.356,.339,.204,.02,alum,17)
    q.box(-.139,.886,-.367,.32,.189,.004,blue,20)
   }
  }
 })
}
function staff(at){
 let v=cafe(null)
 at(v,4.773,-7.956,1.522,1,47)
 at(v,7.392,-8.501,1.104,3,45)
 at(v,10.433,-7.911,1.465,1,46)
 at(v,5.244,-5.739,-1.779,1,30)
 at(v,6.368,-4.281,-2.126,2,31)
 at(v,12.388,-5.617,-1.562,3,33)
 at(v,14.762,-4.934,-1.753,4,38)
}
export function guests151(at,street=false){
 layout(null,(f,r,angles,diners,out)=>{
  if(!!out!==street)return
  for(let i=0;i<angles.length;i++)if(diners[i])at(f.sub(0,0,angles[i]),0,-dist(r,out),pi/2,0,diners[i])
 })
 if(!street)staff(at)
}


export function pavilionWalls(g){
 const f=center(null),a=cafe(null)
 for(let j=0;j<12;j++){
  if(j===5||j===6)continue
  let q=axis(f,j).sub(0,R)
  if(j===2){
   for(let s of [-1,1])g.rect(q,s*1.054,.48,.177,1.163)
  }else g.rect(q,0,0,U*2,.086)
 }
 let u=new Frame(null,C,join)
 for(let s of [-1,1])g.rect(u,s*T*.5,-.382,.144,.845)
 for(let [x,X] of [[0,.985],[2.874,leftOpening],[rightOpening,W]])g.rect(a,(x+X)*.5,-.059,X-x,.183)
 g.rect(a,B*4,0,.317,.475)
 for(let d of [-1,1])g.rect(a,B*.5+d*.974,.378,.124,1.143,.06)
 // The counter is the public limit. Include the staff aisle so the
 // room's pathfinder never seeds a route within the back bar.
 for(let [x,z,w,d] of [[2.144,-8.333,4.485,4.621],[10.238,-8.471,16.391,4.278],[18.558,-8.381,1.463,4.416],
   [.004,-5.128,.247,10.367],[W-.227,-5.175,.53,10.614]])g.rect(a,x,z,w,d)
 for(let x of [3.701,9.131,17.87])g.rect(a,x,-4.772,.406,.406)
 layout(null,(q,r,angles,diners,out)=>{
  g.post(q,0,0,r+.012)
  for(let i=0;i<angles.length;i++){
   let p=q.sub(0,0,angles[i])
   g.post(p,0,-dist(r,out),diners[i]?.306:.279)
   g.post(p,0,-r,.187)
  }
 })
 staff((q,x,z)=>g.post(q,x,z,.25))
}

