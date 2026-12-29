// 231 Hamilton. Looking OUT from the long fitting table, the glass
// displays and framed mirrors are on the left and the tall bank of
// drawers is on the right. The sign over the canopy is hand-lettered.
import {pi,TAU,M,rng,sin,cos,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shade} from './millwork.js'
import {cushion} from './upholstery.js'
import {glazing,tracklights} from './display.js'
import {lathe} from './tableware.js'
import {framePair} from './university415Frames.js'
import {lee as t,lensTracks} from './cardinalHamiltonPlan.js'
import {deskItems,shell235,streetDoor} from './cardinalInteriors.js'
import {chair} from './props.js'

const dark=0x3f2921,oak=0x7e5038,walnut=0x55332a,cane=0xb5926b,cream=0xf6e8d1
const iron=0x372f31,brass=0xbe9048,leaf=0x5e7b70,maroon=0x904846

function logo(){
 return pic('lee-whiplash',349,58,(g,W,H)=>{
  textFit(g,'LEE',36,28,62,39,'Fraunces',533,'#fff5dd',-1)
  textFit(g,'OPTOMETRICS',201,27,264,36,'Fraunces',541,'#fff7e4',0)
  g.strokeStyle='#fff3db';g.lineWidth=2
  for(let [x,y,s]of [[13,43,1],[333,48,-1]]){
   g.save();g.translate(x,y);g.scale(s,s)
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(42,13,72,-5,52,-1);g.bezierCurveTo(35,9,56,5,64,3)
   g.stroke();g.restore()
  }
 })
}
function mural(){
 return pic('lee-wild-roses',438,114,(g,w,h)=>{
  const r=rng(201)
  g.fillStyle='#a3a68c';g.fillRect(0,0,w,h)
  for(let i=0;i<62;i++){
   g.save();g.translate(r()*w,r()*h);g.rotate(r()*TAU)
   g.strokeStyle='#414844';g.lineWidth=1.46
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(21,-14,27,-6,46,16);g.bezierCurveTo(20,15,26,20,0,1)
   g.fillStyle=r.pick(['#748271','#496865','#879588','#537b71']);g.fill();g.stroke()
   g.beginPath();g.moveTo(0,0);g.lineTo(44,14);g.stroke()
   if(i%9===1)for(let k=0;k<6;k++){
    g.rotate(pi/3);g.fillStyle='#bd6646';g.beginPath();g.ellipse(9,0,8,5,0,0,TAU);g.fill();g.stroke()
   }
   g.restore()
  }
  textFit(g,'Lee Optometrics',w/2,58,w*.831,49,'Fraunces',554,'#fff3df',2)
 })
}
function window(b,l){
 const f=t.frame(b),x=.823,w=t.width-1.811
 streetDoor(t,l,b,'231',walnut,.883)
 shade(f,0,3.263,t.width-.159,.007,1.326,maroon,l,'','Sans',0,.407,.307)
 sign(f,-.568,2.569,1.346,2.246,.261,logo(),cream)
 const q=f.sub(x,-.064)
 q.box(0,.206,0,w,.389,.232,0xebe3d3,M.STONE)
 q.box(0,.417,.019,w,.081,.246,oak,M.PLANK)
 q.box(0,.284,-.426,w,.539,.912,0x9e6b46,M.PLANK)
 q.box(0,.562,-.424,w,.042,.921,0xe5c8a3,M.MAPLE)
 q.box(0,2.989,-.043,w,.178,.147,dark,M.PLANK)
 glazing(q,0,w,.462,3.074,1,dark,l,0,0,.054,.329)
 for(let s of [-1,1])q.box(s*(w*.5+.061),1.548,.017,.147,3.097,.198,walnut,M.PLANK)
 // The street display is staggered in height to keep the sightline clear.
 if(!l)return
 for(let side of [-1,1]){
  let r=q.sub(side*.946,-.297,.068*side,.583)
  for(let j=-2;j<=2;j++){
   let h=.083+.112*(2-Math.abs(j)),x=.251*j
   r.box(x,h*.5,0,.196,h,.191,j%2?0xe8d8c1:0xf3e5d8,M.MATTE)
   framePair(r.sub(x,.042,j*.071,h+.003),l,j+side*53,side<0)
  }
 }
 const v=q.sub(0,-.132)
 v.pole(0,0,1.579,1.451,.003,brass,M.METAL)
 for(let s of [-1,1]){
  v.ring(s*.127,1.546,0,.133,.122,.013,0xb4293c,M.GLAZE,25,0,TAU)
  v.pipe([s*.24,1.583,0],[0,1.249,0],.013,0xc12d4d,M.GLAZE,.009,6)
 }
 for(let j=-1;j<=1;j++){
  v.pole(.694*j,-.059,2.157-j*.08,.924+j*.08,.005,brass,M.METAL,.005,6)
  v.ball(.694*j,2.143-j*.08,-.058,.056,j?maroon:brass,M.GLAZE,.086,.058)
 }
}
function vessel(t,l,col,k){
 lathe(t,[[.126,0],[.201,.024],[.251,.121],[.262,.207],[.213,.331],[.137,.38],[.117,.391],[.089,.389],[.089,.342],[.144,.291],[.069,.196,0x493226],[.006,.185,0x312015]],col,M.GLAZE,l===2?20:10)
 if(l!==2)return
 const r=rng(227+k)
 for(let j=0;j<22;j++){
  let p=t.sub(0,0,j*TAU/22)
  for(let [x,y]of [[.242,.101],[.264,.185],[.247,.266],[.192,.347]]){
   p.ball(x,y+.019*r(),0,.009,r.pick([0x432517,0x8f5935,0x52351e,0xd8b270]),M.GLAZE,.019,.023,5)
  }
 }
}
function displays(f,l){
 const q=f.sub(t.half-.048,-5.972,pi/2)
 q.box(0,1.583,0,5.93,3.08,.079,0xe8d8bd,M.MATTE)
 for(let j of [-1,0,1]){
  let t=q.sub(j*2.057,.058)
  for(let k of [-1,1]){
   t.pole(.596*k,.211,.502,2.202,.006,0xd4cabb,M.CHROME,.006,6)
   if(l)vessel(t.sub(.348*k,.36,.353*k),l,0xb6884c,j*2+k)
  }
  for(let row=0;row<9;row++){
   const y=.577+row*.204
   t.box(0,y,.163,1.36,.018,.299,0x98ada1,M.METAL)
   t.box(0,y,.314,1.385,.012,.017,0xc6d2c4,M.CHROME)
   if(l)for(let k=-3;k<=3;k++){
    let key=1847+j*241+row*7+k
    if((key+4)%19===0)continue
    let v=t.sub(k*.176,.237,.044*sin(key),y+.01)
    framePair(v,l,key,row>=7)
   }
  }
  if(!j)continue
  let m=t.sub(-j*.993,.014)
  m.box(0,1.551,.059,.539,1.671,.076,oak,M.PLANK)
  m.front(0,1.553,.099,.451,1.574,0xb7b8b0,M.MIRROR)
  m.box(0,.605,.219,.536,.061,.493,walnut,M.PLANK)
  m.box(0,.309,.201,.361,.563,.396,oak,M.PLANK)
  for(let k of [-1,0,1])m.pole(.107*k,.214,.641,.117+k*.023,.036,k?cream:leaf,M.GLAZE,.037,8)
 }
 // Opposite the floating shelves: a bank of flat plan drawers with
 // wooden display trays and a row of dark recessed cubbies above.
 const v=f.sub(-t.half+.282,-5.862,-pi/2)
 v.box(0,1.089,0,5.672,2.151,.549,oak,M.PLANK)
 for(let j=-2;j<=2;j++){
  let p=v.sub(j*1.114,.269)
  for(let k=0;k<8;k++){
   const y=.151+k*.139
   p.box(0,y,.014,1.076,.126,.059,tint(oak,.957+.052*sin(k+2*j)),M.PLANK)
   if(l)for(let u of [-1,1]){
    p.box(.377*u,y+.014,.058,.078,.054,.019,dark,M.METAL)
    p.ring(.377*u,y,.076,.037,.037,.008,0x725742,M.METAL,9,pi,TAU)
   }
  }
  p.box(0,1.668,.019,1.026,.763,.038,0x2c211e,M.FABRIC)
  for(let y of [1.287,1.534,1.796,2.052]){
   p.box(0,y,.131,1.058,.061,.205,0xa88057,M.PLANK)
   if(l&&y<2)for(let i=-2;i<=2;i++)framePair(p.sub(.182*i,.199,0,y+.033),l,mathKey(j,y,i),i===1)
  }
 }
 v.box(0,2.193,.021,5.716,.113,.649,walnut,M.PLANK)
}
function mathKey(j,y,i){return 905+j*104+Math.round(y*100)+i}
export function optician(b,l){
 const f=t.frame(b)
 shell235(f,t,l,0xf0dfbd,0x78503d,M.PLANK,oak,3.874)
 window(b,l)
 displays(f,l)
 const bench=f.sub(1.117,-1.842)
 bench.box(0,.204,0,2.384,.342,.875,walnut,M.PLANK)
 cushion(bench,l,0,.39,0,2.374,.147,.896,dark)
 cushion(bench,l,0,.645,.369,2.373,.549,.144,dark)
 // Worn central rug, laptop, dispensing trays and the optician's seat.
 const q=f.sub(-.076,-5.708,pi/2)
 const weave=pic('lee-woven',401,264,(p,w,h)=>{
  const r=rng(231)
  p.fillStyle='#c5bebb';p.fillRect(0,0,w,h)
  for(let i=0;i<5;i++){
   p.lineWidth=i===2?4:1.6;p.strokeStyle=['#5f5b58','#d6cbbe','#716255','#c0b7af','#60594d'][i]
   p.strokeRect(3+3*i,3+3*i,w-6-6*i,h-6-6*i)
  }
  for(let j=0;j<22;j++)for(let k=0;k<34;k++){
   let x=22+k*10.8,y=21+j*10.5
   p.save();p.translate(x,y)
   p.rotate(pi*.25)
   p.strokeStyle=r.pick(['#8e7b69','#cbbfb2','#ebdfcd','#8f7d6e']);p.strokeRect(-2.5,-2.5,5,5)
   p.fillStyle=r.pick(['#625850','#c3b7ad','#997d6b','#c9bcaf']);p.fillRect(-.8,-.8,1.6,1.6)
   p.restore()
  }
 })
 if(l)q.flat(0,.012,0,5.961,3.922,0xfff4df,M.SIGN,weave)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  q.flat(0,.016,1.921*s-j*.045*s,5.906,.009,j===1?0x6f5c49:0x8d7963,M.FABRIC)
  q.flat(s*(2.934-j*.053),.016,0,.011,3.789,j===1?0x6f5c49:0x8d7963,M.FABRIC)
 }
 q.box(0,.785,0,2.664,.072,.872,0xb58866,M.MAPLE)
 for(let s of [-1,1])for(let j of [-1,1])q.box(1.214*s,.373,.317*j,.071,.754,.08,walnut,M.PLANK)
 chair(q.sub(0,-.807),l,oak,iron)
 deskItems(q.sub(.534,0,pi,.82),l,0,0x315469)
 if(l){
  for(let i=-2;i<=2;i++)framePair(q.sub(-.637,.131*i,-pi/2,.824),l,114+i,i===-2)
  q.box(-.936,.843,0,.164,.034,.594,leaf,M.FABRIC)
  framePair(q.sub(-.94,.043,-pi/2,.858),l,1415,false)
 }
 for(let j of [-1,1]){
  let bin=f.sub(j*2.527,-2.976)
  bin.pole(0,0,.002,.431,.186,oak,M.PLANK,.216,12)
  bin.pole(0,0,.43,.06,.237,0xb8956a,M.METAL,.221,12)
  if(l)for(let k=0;k<18;k++){
   let p=bin.sub(0,0,k*2.411)
   let x=.145+.056*sin(k*.987),h=.792+.201*sin(k*1.647)
   p.pipe([0,.41,0],[x,h,.006],.006,0x425334,M.MATTE,.004,5)
   p.ball(x,h,0,.063,k%2?leaf:0x899157,M.FABRIC,.077,.028,5)
  }
 }
 f.box(0,.549,-9.222,4.748,1.082,.591,walnut,M.PLANK)
 f.box(0,1.112,-9.227,4.784,.076,.656,0xc59b71,M.MAPLE)
 f.box(0,1.617,-11.107,3.63,1.79,.346,walnut,M.PLANK)
 f.front(0,1.813,-10.928,3.262,.869,cream,M.SIGN,mural())
 for(let d of lensTracks){
  tracklights(f,0,-d,3.674,4.817,4,l,walnut)
  if(l)for(let s of [-1,1])f.pole(2.157*s,-d,3.684,.189,.018,iron,M.METAL)
 }
 if(l)for(let j of [-1,1]){
  f.pole(.29*j,-5.271,2.207,1.681,.012,iron,M.METAL)
  f.pole(.29*j,-5.271,2.174,.219,.11,0xffdeb5,M.GLOW,.103,14)
 }
}
