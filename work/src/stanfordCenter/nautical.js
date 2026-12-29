import {M,rng,pi,sin,cos} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {tracklights,glazing,tablet} from '../display.js'
import {letters,brass,black,chrome,glow} from '../stanfordMall/shopfront.js'
import {rounded} from '../stanfordMall/retail.js'
import {cover} from './via.js'
import {edge} from './leases.js'
import {install} from './structures.js'
import {gold,paper,sides,shopDoor,pane,rug,lamps,furnishing,visit,shell} from './promenade.js'
import {dial,wrist} from './jewelry.js'
import {panerai as u} from './jPlan.js'

const ink=0x34323a,carbon=0x25252a,charcoal=0x454449,metal=0x756e66
const azure=0x3c5c83,sea=0x273958,light=0xdcb175,amber=0xab7a47
const H=3.472,T=7.797,P=pi*.5
function marque(dial){
 // Original regatta and open-water drawings for the light boxes.
 return pic('ssc:azmoor:sea:'+dial,dial?224:526,531,(g,w,h)=>{
  const R=rng(964)
  const sky=g.createLinearGradient(0,0,w,h*.7)
  sky.addColorStop(0,'#abd5de');sky.addColorStop(.37,'#4e849b')
  sky.addColorStop(.69,'#164064');sky.addColorStop(1,'#082032')
  g.fillStyle=sky
  g.fillRect(0,0,w,h)
  const line=(c,k,...p)=>{
   g.strokeStyle=c;g.lineWidth=k;g.beginPath()
   for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
   g.stroke()
  }
  if(dial){
   g.fillStyle='#0d2b3d'
   g.fillRect(0,0,w,h)
   for(let j=0;j<446;j++){
    let x=R.b(0,w),y=R.b(0,h)
    g.beginPath();g.strokeStyle=R.pick(['#37758a','#6ea2a4','#b6d8de'])
    g.arc(x,y,R.b(.2,6.7),R.b(0,2),R.b(3,6))
    g.stroke()
   }
   g.translate(w*.5,h*.502);g.rotate(.202)
   g.fillStyle='#363b34';g.fillRect(-56,-156,112,311)
   for(let [i,c]of ['#c09351','#2d4348','#809da0','#0c2325'].entries()){
    g.beginPath();g.fillStyle=c;g.arc(0,0,91-i*6,0,2*pi);g.fill()
   }
   for(let k=0;k<60;k++){
    line(k%5?'#97c0c3':'#eaf3e5',k%5?1:6,0,-69,0,k%5?-65:-54)
    g.rotate(pi/30)
   }
   line('#e6fff7',4,-35,-20,0,0,52,-29)
   line('#f8b869',1,0,0,-15,57)
   return
  }
  const sea=g.createLinearGradient(0,381,0,h)
  sea.addColorStop(0,'#143e53');sea.addColorStop(1,'#062134')
  g.fillStyle=sea;g.fillRect(0,381,w,h-381)
  for(let j=0;j<610;j++){
   let x=R.b(-24,w),y=R.b(381,531)
   line(R.pick(['#26527a','#4f889c','#b5ecf2','#184457']),R.b(.2,2.2),x,y,x+R.b(3,55),y+R.b(-2,3))
  }
  for(let [x,y,r]of [[88,71,47],[88,71,24],[93,71,9]]){
   g.fillStyle=r<14?'#fffff0':'rgba(251,249,212,.22)'
   g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()
  }
  const sail=(x,y,w,h)=>{
   let ramp=g.createLinearGradient(x,y,x+w,y-h*.27)
   ramp.addColorStop(0,'#7191a6');ramp.addColorStop(.63,'#f1f3e5');ramp.addColorStop(1,'#aab9c0')
   g.fillStyle=ramp;g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(x+w*.428,y-h*.541,x+w,y-h)
   g.quadraticCurveTo(x+w*.844,y-h*.678,x+w*.666,y+18)
   g.closePath();g.fill()
   for(let i=0;i<8;i++){
    const t=i/8
    line('#c3c8c5',1,x+w*t,y-h*t,x+w*(.666+.334*t),y-h*t+15*(1-t))
   }
  }
  sail(89,377,245,352);sail(273,386,110,261)
  line('#211c1a',4,332,18,234,401)
  line('#eee8d3',1,344,12,89,384)
  line('#354352',15,81,396,319,410,376,404)
  line('#efe5d7',5,88,398,315,411)
  line('#754434',7,177,398,267,402)
  for(let j=0;j<270;j++){
   let x=R.b(51,419),y=R.b(404,431)
   line(R.pick(['#edf5ee','#377b96','#9ed4d7']),R.b(.4,3),x,y,x+R.b(2,9),y+R.b(-9,3))
  }
 })
}
function rib(q,x,X,y,h,l){
 if(X-x<.005)return
 pane(q,x,X,h,ink,-.01,y,.213,M.METAL)
 // The face carries its rib count in U. Replacing hundreds of thin
 // metal strips also keeps this material on the distant levels.
 const n=Math.ceil((X-x)/.065)
 q.front((x+X)/2,(y+h)/2,.021,X-x,h-y,0x525257,M.FLUTED_METAL,[0,0,n,h-y])
}
function front(f,_,l){
 const g=edge(f,u.p,1),w=u.w
 rib(f,0,w,3.271,T,l)
 rib(f,w-.756,w,0,3.271,l)
 rib(f,0,.112,0,3.271,l)
 const face=edge(f,u.p,4)
 rib(face,0,face.len,3.231,T,l)
 glazing(face,face.len*.5,face.len-.129,.061,3.234,1,metal,l,-.073)
 const a=u.entry-u.width*.5,b=u.entry+u.width*.5
 shopDoor(f,u,l,3.252,metal,-.235,chrome,2.765)
 glazing(f,(a+.112)/2,a-.112,.05,3.272,1,carbon,l)
 glazing(f,(w-.756+b)/2,w-.756-b,.05,3.272,1,carbon,l)
 letters(f,2.834,4.75,.069,3.845,.569,'PANERAI',paper,'Sans',570,8,true,.054)
 f.front(w-.356,1.619,.056,.66,2.868,paper,M.LIT,marque(1))
 const blade=f.sub(w-.194,.657,-P,3.59)
 blade.box(0,0,0,1.28,.631,.116,charcoal,M.METAL)
 for(let s of sides)sign(blade.sub(0,s*.062,s<0?pi:0),0,0,0,1.039,.15,'PANERAI',paper,'Sans',550,6,true)
 rib(g,0,g.len,3.532,T,l)
 rib(g,0,.696,0,3.532,l)
 rib(g,3.652,4.348,0,3.532,l)
 for(let [a,b,n]of [[.696,3.652,2],[4.348,11.618,5]])
  glazing(g,(a+b)*.5,b-a,.091,3.532,n,metal,l,-.167,0,.036,.327)
 pane(g,11.618,g.len,3.532,carbon,0,0,.213,M.METAL)
 g.front(13.665,1.781,.017,4.004,3.446,paper,M.LIT,marque(0))
 g.box(7.684,1.778,-.257,1.014,3.498,.083,metal,M.METAL)
 for(let s of sides)g.sub(7.684,-.257+s*.053,s<0?pi:0).front(0,1.763,.002,.995,3.372,paper,M.LIT,marque(1))
 letters(g,2.741,4.809,.067,4.292,.59,'PANERAI',paper,'Sans',550,8,true,.072)
 for(let z of [0,1.357])g.box(5.917,3.705,z,11.799,.228,.171,0x837d75,M.METAL)
 for(let i=0;i<=4;i++){
  let x=.163+i*2.873
  g.box(x,3.702,.663,.243,.228,1.361,metal,M.METAL)
  if(l)for(let z of [.393,1.016])g.pole(x,z,3.566,.028,.077,glow,M.GLOW,.065,7)
 }
}

function fitted(f,l,w,d){
 const n=4,k=w/n
 f.box(0,1.443,-d*.5+.069,w,2.886,.138,amber,M.MAPLE)
 f.box(0,2.636,0,w,.345,d,0x80552f,M.MAPLE)
 f.box(0,1.772,0,w,.066,d,amber,M.MAPLE)
 for(let i=0;i<=n;i++){
  const x=(i-n*.5)*k
  f.box(x,1.242,d*.5,.042,2.496,.033,metal,M.METAL)
  if(i===n)continue
  const q=f.sub(x+k/2,0)
  q.box(0,.557,0,k-.028,1.095,d-.014,brass,M.METAL)
  q.box(0,1.133,0,k,.074,d,amber,M.PLANK)
  q.box(0,1.698,0,k-.033,.022,d-.137,glow,M.GLOW)
  q.box(0,2.451,0,k-.033,.021,d-.211,glow,M.GLOW)
  if(!l)continue
  if(i===0)for(let j=0;j<6;j++){
   q.box((j-2.5)*.068,2.039,0,.06,.426+.023*sin(j),.288,j===1?0xc8402f:j%3?black:sea,M.MAPLE)
   q.box((j-2.5)*.068,2.113,.146,.051,.022,.012,paper)
  }
  else if(i===1)dial(q.sub(0,.068,0,2.103),.234,chrome,paper,ink)
  else if(i===2){
   for(let j=0;j<4;j++)q.ball(.132*sin(j*3.92),1.936+j*.078,.034,.11,j%2?0xc4402a:light,M.GLAZE)
  }else wrist(q.sub(0,0,0,1.843),l,sea,chrome,2.24)
  for(let j=-1;j<=1;j++)wrist(q.sub(j*.202,.092,0,1.174),l,j===0?sea:charcoal,j?gold:chrome,1.1)
  if(l>1)for(let j=-3;j<=3;j++)q.box(.082*j,.597,d*.5+.014,.013,.944,.011,0x947759,M.METAL)
 }
}
function partition(f,l,w,d){
 const size=2.679
 f.box(0,H*.5,.026,size,H,.195,0x62605d,M.METAL)
 for(let s of sides){
  f.box(s*(size+w)/4,H*.5,0,(w-size)*.5,H,.224,amber,M.PLANK)
  f.box(s*2.16,1.171,.119,1.038,2.342,.037,0x69462d,M.MAPLE)
  f.box(s*2.16,1.171,.136,1.019,2.326,.039,0xb58451,M.PLANK)
  f.box(s*2.54,1.071,.161,.019,.206,.022,chrome,M.CHROME)
 }
 const q=f.sub(0,.139,0,2.252),mint=0x55ffae
 for(let i=0;i<12;i++){
  const a=i*pi/6,x=sin(a),y=cos(a)
  if(i%3===0)sign(q,x*.773,y*.773,.056,i?.173:.251,.173,String(i||12),mint,'Sans',640,2,true)
  else q.beam([.684*x,.684*y,.035],[.871*x,.871*y,.035],.031,.036,mint,M.GLOW)
 }
 sign(q,0,.278,.014,.512,.073,'PANERAI',brass,'Sans',600,6)
 for(let [x,y,r]of [[-.464,-.145,.11],[.421,-.618,.154]]){
  q.beam([0,0,r],[x,y,r],.075,.033,ink,M.METAL)
  q.beam([.123*x,.123*y,r+.02],[x,y,r+.02],.039,.019,mint,M.GLOW)
 }
 q.disk(0,0,.183,.042,.042,chrome,M.CHROME,10)
 q.disk(-.472,0,.021,.123,.123,ink,M.MATTE,19)
 q.beam([-.472,0,.033],[-.444,.084,.033],.014,.014,mint,M.GLOW)
}
function counter(f,l,w,d,k){
 for(let s of sides)for(let t of sides){
  const a=s*(w*.5-.059),z=t*(d*.5-.052)
  f.box(a,.528,z,.037,1.058,.037,ink,M.METAL)
  f.box(a,1.172,z,.018,.358,.019,k?chrome:brass,M.CHROME)
  f.box(a,.048,z,.062,.084,.059,metal,M.METAL)
 }

 f.box(0,.08,0,w-.076,.038,d-.048,metal,M.METAL)
 if(k){
  f.box(0,.528,0,w-.131,.858,d-.081,0x916846,M.METAL)
  if(l)for(let j=0;j<Math.floor(w/.079)-1;j++){
   const a=j*.079-w*.5+.106
   f.box(a,.526,d*.5-.021,.024,.814,.043,brass,M.METAL)
  }
 }else{
  const q=f.sub(0,0,0,.526)
  dial(q,.396,chrome,ink,light)
 }
 f.box(0,.984,0,w,.109,d,amber,M.MAPLE)
 f.box(0,1.021,0,w-.067,.059,d-.032,light,M.MAPLE)
 f.box(0,1.381,0,w-.017,.025,d-.013,chrome,M.CHROME)
 f.box(0,1.36,0,w-.121,.02,d-.104,glow,M.GLOW)
 for(let s of sides)f.sub(0,s*d*.489,s<0?pi:0).front(0,1.204,0,w-.029,.324,0x450000,78,[0,0,1,1])
 for(let j=0;j<5;j++){
  const x=w*.176*(j-2)
  f.box(x,1.075,-.021,w*.156,.049,.384,0xc89457,M.FABRIC)
  wrist(f.sub(x,-.113,.019,1.102),l,j%2?sea:ink,j===3?gold:chrome,1.054)
  if(l===2)wrist(f.sub(x,.085,.044,1.1),l,j%2?ink:sea,j===2?gold:chrome)
 }
}
function chair(p,l,w,d){
 rounded(p,.411,.114,w,d,.137,azure,M.FABRIC)
 rounded(p.sub(0,-.214),.503,.377,w,.167,.081,azure,M.FABRIC)
 for(let s of sides)for(let t of sides){
  p.pipe([s*.223,0,t*.23],[s*.16,.461,t*.155],.018,carbon,M.METAL,.026,7)
  if(t<0)p.beam([s*.251,.52,0],[s*.237,.786,-.216],.114,.083,azure,M.FABRIC)
 }
}
function consultation(p,l,w,d){
 p.box(0,.737,0,w,.088,d,light,M.MAPLE)
 p.box(-w*.282,.37,0,w*.368,.738,d-.031,light,M.PLANK)
 for(let s of sides)p.box(w*.421,.346,.417*d*s,.046,.697,.044,metal,M.METAL)
 tablet(p,-.876,.137,.781,l)
 p.box(0,.8,0,.724,.047,.411,amber,M.MAPLE)
 p.box(0,.829,0,.695,.017,.393,light,M.FABRIC)
 wrist(p.sub(.172,0,.21,.843),l,ink,chrome)
}
function grids(f,_,l){
 const x=1.976
 for(let i=-1;i<=1;i++)for(let j=0;j<5;j++){
  const q=f.sub(x+i*1.829,-1.317-2.116*j,0,H-.273)
  for(let s of sides){
   q.box(.474*s,0,0,.034,.066,1.659,ink,M.METAL)
   q.box(0,0,.803*s,.976,.066,.036,ink,M.METAL)
   q.pole(.437*s,.74*s,.012,.293,.013,metal,M.METAL,.013,4)
  }
  if(l){
   for(let r=-5;r<=5;r++)q.box(.079*r,0,0,.017,.028,1.568,alloyBrown,M.METAL)
   for(let r=-9;r<=9;r++)q.box(0,.019,r*.081,.923,.012,.012,ash,M.METAL)
  }
 }
 for(let i of [-.652,.994,2.892,4.524])
  tracklights(f.sub(i,-5.441,pi*.5),0,0,H-.291,10.422,10,l,black)
}
const alloyBrown=0x867358,ash=0xb69e76
export function paneraiShop(plan){
 const q=u.q
 cover(plan,u,H,T,ink,M.METAL,[1,4])
 shell(plan,u,{front:2,skip:[4],height:H,wallColor:0xd6cbbb,wallMat:M.LIMESTONE,ceiling:carbon,paving:M.CUT_STONE,finish:0xe9d9bd,door:-.267})
 install(plan,q,front,null,17.044)
 install(plan,q,grids,null,12.48)
 const put=(...a)=>furnishing(plan,u,...a)
 put(1.95,-10.888,0,5.887,.275,partition)
 put(1.841,-8.764,0,2.728,1.064,consultation)
 put(1.838,-8.77,0,3.723,3.292,(p,l,w,d)=>rug(p,w,d,sea,azure,2),null,false)
 for(let [x,z,a]of [[1.678,-9.736,0],[.992,-7.769,pi+.17],[2.731,-7.777,pi-.107],[.323,-3.711,-P],[1.974,-3.722,P]])put(x,z,a,.554,.587,chair)
 put(1.116,-3.695,P,2.014,.649,counter,0)
 put(1.137,-3.61,0,2.846,3.116,(p,l,w,d)=>rug(p,w,d,sea,azure,2),null,false)
 put(-.577,-1.548,-P,2.097,.758,counter,1)
 put(-.58,-8.092,-P,3.511,.727,fitted)
 for(let z of [-1.899,-5.792,-8.846])put(4.453,z,P,1.863,.694,counter,0)
 put(-.831,-4.452,-P,3.129,.243,(p,l,w,d)=>{
  p.box(0,1.367,0,w,2.771,d,ink,M.METAL)
  p.front(0,1.384,d*.5+.008,w-.167,2.56,paper,M.LIT,marque(0))
  const t=p.sub(.16,d*.5+.019,0,1.496)
  t.box(0,.001,.019,.529,2.112,.036,0x343d44,M.MATTE)
  dial(t.sub(.006,.144),.575,chrome,paper,sea)
 })
 put(4.396,-10.251,0,.481,.482,(p,l)=>{
  p.pole(0,0,.148,1.973,.216,0xd9a817,M.GLAZE,.21,12)
  p.ball(0,2.135,0,.208,0xd49a1a,M.GLAZE,.123,.198,9)
  for(let y of [.21,.63,1.893])p.pole(0,0,y,.056,.229,carbon,M.METAL,.229,11)
  p.pole(0,0,2.165,.202,.052,carbon,M.METAL,.05,8)
 })
 visit(plan,u,[[.209,-6.336,-1.937,32],[3.979,-3.603,1.516,34],[2.751,-5.011,.467,31,0x2b343d]])
 lamps(plan,u,[[.452,-1.1,.452,-9.973,6],[3.529,-.836,3.529,-10.044,7]],H-.04,.055,black)
}
