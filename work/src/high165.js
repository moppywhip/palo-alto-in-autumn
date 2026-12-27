// 165 University. A recessed center lobby with a wood gate, angled
// clerestory and an inset arch. The two narrow wings have three bays each.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,hypot,sqrt,abs,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,door,pane,iron,bronze,silver,paper} from './millwork.js'
import {glass,glazing,room,entry,tracklights,counter,tablet} from './display.js'
import {pots,bush} from './garden.js'
import {teahouse,teaWalls,teaPatrons} from './tea165.js'
const X=-47.1885,Z=-11.47,E=7.6215,R=2.186,P=.611,N=.366
const B=R+P,U=E-N,W=U-B,C=B+W/2,F=.162
const white=0xf7efe0,bisque=0xf0ddbd,putty=0xc19b7f,arch=0xc69e7d,cut=0x9b755f
const green=0x18443d,dark=0x142d2a,teal=0x1f5359,shadow=0x282421,brass=0xad8250
const pink=0xd31069,glassBlue=0x37658f,blue=0x2d6876,warm=0xffe2ae,alum=0x686c6c
const front=b=>new Frame(b,X,Z)
const officeZ=2.08
function upperPane(f,w,l,h=1.72,y=4.068){
 f.box(0,y+h*.5,-.239,w+.243,h+.115,.187,iron,M.METAL)
 pane(f,0,w,y,y+h,2,green,16,l,-.079,y+h*.5,.046,glassBlue)
 f.box(0,y-.037,-.065,w+.12,.091,.242,0xcec3ac,14)
 if(l){
  for(let s of [-1,1])f.box(w*.5*s,y+h*.5,-.047,.05,h+.043,.213,green,17)
  f.box(0,y+h+.052,-.096,w+.124,.122,.212,tint(putty,1.14),1)
 }
}
function balcony(q,w,l){
 // Shallow bowed ironwork and the two curved valances in each bay.
 let x=w*.5
 q.box(0,3.574,.012,w-.04,.785,.078,0xe6ceaa,1)
 q.box(0,3.918,.076,w+.08,.085,.127,putty,14)
 q.box(0,3.858,.111,w+.015,.073,.144,green,17)
 for(let s of [-1,1])q.box(s*x,3.477,.123,.048,.758,.118,green,17)
 if(!l)return
 const bottom=t=>3.067+.116*t*t,mid=t=>3.525+.112*t*t
 for(let i=-6;i<=6;i++){
  let t=i/6,y=bottom(t),d=.117+.09*(1-t*t)
  q.pipe([x*t,y,d],[x*t,3.858,d],i%3===0?.012:.007,green,17,.009,5)
  if(i===6)break
  let u=t+1/6,r=.117+.09*(1-u*u)
  for(let [a,b,tube] of [[y,bottom(u),.022],[mid(t),mid(u),.021],[3.717,3.717,.008],[mid(t)+.078,mid(u)+.078,.01],[y+.094,bottom(u)+.094,.011]])
   q.pipe([x*t,a,d],[x*u,b,r],tube,green,17,tube,5)
 }
}
function wing(f,s,l){
 const a=f.sub(s*C,0)
 a.box(0,3.434,-.391,W+.071,1.213,.771,bisque,1)
 a.box(0,6.398,-.363,W+.061,1.201,.738,bisque,1)
 a.box(0,6.99,-.227,W+.366,.113,.56,white,1)
 for(let j=-1;j<=1;j++){
  const k=W/3,v=a.sub(k*j,0)
  upperPane(v,k-.177,l)
  balcony(v,k-.211,l)
  for(let d of [-1,1]){
   let x=k*.5*d
   v.box(x,5.434,-.172,.164,3.041,.346,bisque,1)
   v.box(x,5.439,.021,.116,3.023,.089,0xe3c6a2,1)
   v.box(x,3.891,.023,.179,.209,.14,cut,14)
  }
 }
 for(let [x,w,h] of [[s*(E-N*.5),N,s<0?7.592:7.662],[s*(R+P*.5),P,7.275]]){
  let v=f.sub(x,0)
  v.box(0,h*.5,-.173,w,h,.485,white,1)
  v.box(0,.528,-.138,w+.02,.789,.533,putty,14)
  v.box(0,.195,-.123,w+.031,.126,.567,cut,14)
  v.box(0,h-.261,.127,w+.082,.577,.422,putty,14)
  v.box(0,h+.047,.112,w+.17,.111,.489,cut,14)
  if(!l)continue
  v.box(0,h-.109,.372,w*.911,.207,.089,0xb79169,14)
  v.box(0,h-.309,.317,w*.566,.298,.134,cut,14)
  for(let i of [-1,1])v.box(i*(w-.064)*.5,(h+.14)*.5,.086,.048,h-1.689,.076,chalk,1)
  v.disk(0,h-.174,.437,.083,.083,0x704927,14,12)
 }
}
const chalk=0xe9ddc9
function pediment(f,l){
 // Inset bow. Light-colored returns are visible from either side of
 // the second-story windows and over the small court below.
 const w=2*R
 f.box(0,3.012,-.986,w,.487,2.062,0xe3cfb3,1)
 f.box(0,3.167,-.613,w,.166,1.514,white,1)
 f.box(0,3.406,-2.117,w,.561,1.149,green,17)
 f.box(0,4.636,-1.158,w+.071,3.326,.437,0x1c2622,17)
 const parts=[[-R,-.101],[-1.407,-.101],[-.923,-.711],[.923,-.711],[1.407,-.101],[R,-.101]]
 for(let i=0;i<parts.length-1;i++){
  const [x,z]=parts[i],[X,Z]=parts[i+1],d=hypot(X-x,Z-z)
  const q=f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
  pane(q,0,d,3.349,5.875,i===2?2:1,teal,16,l,0,4.823,.046,0x305673)
  q.box(0,3.627,.013,d,.799,.094,green,17)
  q.box(0,4.042,.035,d,.06,.102,blue,17)
  if(i===0||i===4)q.box(0,4.831,.052,d,.064,.107,teal,17)
  q.box(d/2,4.553,.001,.078,2.575,.176,green,17)
 }
 f.box(0,5.844,-.577,w,.214,1.208,arch,1)
 f.box(0,6.388,-.314,w,1.089,.511,arch,1)
 f.box(0,6.991,-.366,w,.196,.601,bisque,1)
 for(let s of [-1,1]){
  if(s===1)f.b.tri(f.p(-R,7.022,0),f.p(R,7.022,0),f.p(0,7.848,0),bisque,1)
  if(s===1)f.b.tri(f.p(R,7.022,-.617),f.p(-R,7.022,-.617),f.p(0,7.848,-.617),bisque,1)
  f.beam([s*R,7.023,-.318],[0,7.852,-.318],.168,.766,bisque,1)
  f.beam([s*R,7.014,.031],[0,7.843,.031],.105,.116,putty,1)
  f.beam([s*R,7.095,.012],[0,7.924,.012],.071,.218,white,1)
 }
 const arc=x=>4.593+sqrt(2.435**2-x*x)*.823
 for(let i=0;i<35;i++){
  const x=(i/35-.5)*w,u=x+w/35
  let a=arc(x),b=arc(u)
  f.b.quad(f.p(x,a,.026),f.p(u,b,.026),f.p(u,7.063,.026),f.p(x,7.063,.026),bisque,1)
  f.b.quad(f.p(x,5.836,.004),f.p(u,5.836,.004),f.p(u,b,.004),f.p(x,a,.004),arch,1)
  f.beam([x,a,.024],[u,b,.024],.038,.049,cut,14)
 }
}


const phonePoster=(i)=>pic('165 display '+i,174,281,(p,w,h)=>{
 let bg=i?'#e4ecf6':'#f2ebf2'
 p.fillStyle=bg;p.fillRect(0,0,w,h)
 textFit(p,i?'Find your color':'See what’s new',w*.5,33,w*.866,19,'Sans',781,'#292339',.3)
 for(let j of [0,1,2]){
  p.save();p.translate(w*.5+(j-1)*35,139+.92*j);p.rotate((j-1)*.344)
  p.fillStyle=['#6879a4','#b9adb1','#404864'][j]
  p.fillRect(-27,-59,54,118)
  for(let [u,v] of [[-16,-47],[-16,-30],[0,-38]]){
   p.beginPath();p.arc(u,v,7,0,TAU);p.fillStyle='#21202e';p.fill();p.lineWidth=1;p.strokeStyle='#777996';p.stroke()
  }
  p.restore()
 }
 p.fillStyle='#eb086d';p.fillRect(0,242,w,39)
 textFit(p,'T-Mobile',87,261,116,24,'Serif',685,'#ffffff',.4)
})
function mobile(q,l){
 room(q,W,2.851,7.911,0xe0dccf,0xb1a59b,0xe9dccb,F,.187)
 const a=W/3
 for(let j of [-1,1]){
  let p=q.sub(j*a,0)
  p.box(-j*a/2,1.511,-.125,.174,2.848,.278,bisque,1)
  p.box(-j*a/2,.476,-.077,.178,.684,.215,putty,14)
  glazing(p,0,a-.142,.217,2.836,1,green,l,-.158,0,.054,.298)
  p.box(0,.189,-.159,a-.087,.094,.235,green,17)
  p.box(0,1.496,-.409,1.078,2.052,.037,0x505051,17)
  if(!l)continue
  sign(p,0,1.496,-.387,1.021,1.993,phonePoster(j>0?1:0),paper,'Sans',632,1,true)
  for(let s of [-.413,.413])p.pipe([s,.142,-.448],[s,2.835,-.448],.016,alum,17,.017,5)
 }
 entry(q,0,-.201,1.318,2.839,0x38738a,l,'',false,2.36)
 q.box(0,2.987,.139,3.904,.078,.132,shadow,17)
 const title=pic('165 t mobile',429,82,(p,w,h)=>{
  textFit(p,'T-Mobile',w/2,h/2,w-7,h*.953,'Serif',648,'#f10b70',.3)
 })
 for(let i=0;i<(l?6:1);i++)q.front(0,3.069,.186+.022*i,3.745,.748,i<5&&l?0xac8385:0xffffff,i===5||!l?M.LIT:M.SIGN,title)
 if(!l)return
 for(let i=0;i<3;i++)tracklights(q,0,-1.471-2.491*i,2.731,3.948,4,l,silver)
 let v=q.sub(0,-4.096,pi/2)
 counter(v,2.4,1.038,1.03,paper,oak,1,F)
 for(let s of [-1,1]){
  let wall=q.sub(s*(W/2-.409),-4.567,s*pi/2)
  wall.box(0,1.573,-.23,5.346,2.332,.396,white,1)
  wall.box(0,2.489,-.015,5.271,.332,.112,pink,20)
  wall.box(0,1.151,.017,5.144,.083,.517,paper)
  for(let i=0;i<9;i++){
   let x=(i-4)*.548
   wall.box(x,1.317,.121,.114,.208,.039,shadow,17)
   wall.box(x,1.325,.146,.102,.161,.008,i%4?0x769cc3:pink,20)
   wall.box(x,1.213,.191,.229,.045,.088,paper)
   if(l===2)wall.front(x,1.841,-.026,.281,.441,i%3?0x4f6681:pink,17)
  }
 }
 tablet(q,1.074,-6.54,1.067,l)
 q.box(1.176,.58,-6.613,1.76,.972,.776,oak,12)
}
const oak=0xac7850
function court(f,l){
 let q=f.sub(0,-officeZ)
 q.box(0,.104,.969,R*2,.113,2.314,0xa16652,M.BRICKWALK)
 q.box(0,2.847,.961,R*2,.223,2.286,cut,1)
 q.box(0,1.521,-3.841,R*2,2.96,.163,bisque,1)
 q.box(0,.076,-1.938,R*2,.167,3.897,0x674d3b,12)
 q.box(0,2.914,-1.94,R*2,.142,3.903,white,1)
 q.box(0,2.694,-.167,R*2,.381,.279,bisque,1)
 for(let s of [-1,1]){
  let v=q.sub(s*R,-.814,s*pi/2)
  v.box(0,1.524,-.138,5.971,2.979,.198,bisque,1)
  pane(v,s*1.314,1.833,.477,2.559,2,green,16,l,-.018)
  pane(q,s*1.661,.893,.428,2.384,1,green,16,l,-.041)
  q.box(1.097*s,1.411,-.115,.219,2.731,.286,bisque,1)
  q.box(1.097*s,.519,-.074,.257,.772,.328,putty,14)
  q.box(1.097*s,2.132,.119,.192,.391,.176,green,17)
  q.box(1.097*s,2.125,.227,.147,.231,.061,warm,20)
  pane(v,-s*1.91,1.204,.194,2.337,1,teal,16,l,-.039,2.147)
  if(!l)continue
  q.box(1.758*s,.387,1.656,.507,.464,.513,0x373b3d,14)
  bush(q,1.758*s,.597,1.65,.319,.423,0x486847,rng(165+s),l,s<0?0xd79879:0xdb7172)
  q.pole(s*1.261,1.181,2.726,.023,.111,0xffe5b3,20,.101,9)
 }
 // Green wood lower panels on a small pair of lobby doors.
 entry(q,0,-.106,1.943,2.624,green,l,'',true,2.317)
 for(let s of [-1,1]){
  let d=q.sub(s*.478,.008)
  d.box(0,.443,0,.876,.549,.052,green,12)
  d.box(0,.461,.033,.74,.412,.028,0x274438,12)
  if(l)for(let j=0;j<7;j++)d.box((j-3)*.111,.476,.046,.014,.353,.013,cut,17)
 }
 sign(f,0,3.031,.077,.523,.225,'165',green,'Serif',702,.67)
 if(!l)return
 f.box(-1.212,1.522,-1.905,.205,.413,.095,brass,17)
 for(let j=0;j<6;j++)f.box(-1.21,1.364+j*.058,-1.851,.143,.035,.04,cut,17)
 q.box(-1.092,.736,.213,.508,.26,.079,white,1)
 for(let j=0;j<4;j++)q.front(-1.092,.779-.048*j,.261,.443-j*.082,.013,shadow)
 f.box(0,1.591,-5.67,1.261,1.19,.093,oak,12)
 f.front(0,1.591,-5.611,1.146,1.115,0xc29179,15)
}
export function high165(b,r,l){
 shell(b,r,l,bisque,M.STUCCO,'N')
 let f=front(b)
 wing(f,1,l);wing(f,-1,l)
 pediment(f,l);court(f,l)
 mobile(f.sub(-C,0),l)
 teahouse(f.sub(C,0),W,l)
 for(let s of [-1,1])f.flat(s*(R+.29),.148,1.534,.362,3.063,0xab6750,M.BRICKWALK)
}
export function walls165(g){
 let f=front(null)
 g.rect(f,-(R+E)*.5,-15.11,E-R,30.311)
 g.rect(f,0,-16.149,2*R,28.214,.131)
 g.rect(f,E-N*.5,-15.161,N,30.404,.081)
 g.rect(f,2.49,-15.161,.627,30.404)
 for(let d of [-1,1])g.rect(f,1.772*d,-.431,.567,.534)
 teaWalls(g,f.sub(C,0),W)
}
export function at165(at,out){
 let f=front(null)
 if(!out){
  let q=f.sub(-C,0,0,F)
  at(q,-1.194,-2.931,pi,2,31)
  at(q,.915,-3.459,.174,2,27)
  at(q,.955,-7.43,pi/2,1,25)
  at(q,.54,-5.797,-1.167,1,22)
 }
 teaPatrons(at,f.sub(C,0,0,F),out)
}

