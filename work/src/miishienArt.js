// Art for 575. A blown-glass plate wall, spiralled chandelier,
// carved panel and impasto landscape scrolls. All art drawn here.
import {M,pi,TAU,sin,cos,abs,rng,tint} from './palette.js'
import {pic,sign} from './atlas.js'
import {paper,iron} from './millwork.js'
import {tiger} from './miishienFront.js'
import {miishien} from './miishienPlan.js'

const metal=M.METAL,wood=M.PLANK
const umber=0x73401e,black=0x271f1f,brass=0xd49737
const amber=0xe8a842,indigo=0x244587,pale=0xf7e4be
const jade=0x26947e,blue=0x2666ac,aqua=0x279eab,ruby=0xbd311f
const glass=[jade,blue,aqua,ruby,amber,0x6990b7,0x68ac9c,0xb87d31,0x478da5,0x4c6280]
const H=5.182,W=miishien.half
const ellipse=(g,x,y,w,h,c,a=0)=>{
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function flowers(g,r,n,w,h){
 for(let j=0;j<n;j++){
  let x=r.b(-20,w+20),y=r.b(-30,h+30),s=r.b(.36,1.41)
  g.save();g.translate(x,y);g.rotate(r.b(-pi,pi));g.scale(s,s)
  for(let i=0;i<7;i++){
   g.rotate(TAU/7)
   ellipse(g,0,13,4.5,13,r.pick(['#b0764d','#844531','#ad6537','#ab5838']))
   ellipse(g,.3,18,1.5,7,'#d48843')
  }
  ellipse(g,.2,0,6,6,'#6c3922')
  ellipse(g,.1,0,3,3,'#d8a04e')
  g.restore()
 }
}
export function ceilingPanel(){
 return pic('575 ceiling birds',256,342,(g,w,h)=>{
  const r=rng(2315)
  g.fillStyle='#eed6aa';g.fillRect(0,0,w,h)
  g.strokeStyle='#c98d5d';g.lineWidth=3;g.strokeRect(7,7,w-14,h-14)
  flowers(g,r,16,w,h)
  g.save();g.translate(123,186);g.rotate(-.82)
  ellipse(g,0,0,37,17,'#344052')
  ellipse(g,39,5,13,11,'#3b4445')
  ellipse(g,39,2,3,3,'#e5995e')
  ellipse(g,51,5,11,2,'#7f5339')
  for(let s of [-1,1])for(let i=0;i<11;i++){
   const k=i*.158
   ellipse(g,-12+31*cos(k),s*(41+10*sin(k)),6,41-i,r.pick(['#495767','#857553','#673d2f','#3b475b']),s*k*.685)
  }
  for(let i=0;i<6;i++)ellipse(g,-56,(i-2.5)*3.1,42,3,'#3c4959',(2.5-i)*.198)
  g.restore()
 })
}
function river(id){
 return pic('575 hanging river '+id,359,514,(g,w,h)=>{
  const r=rng(711+id)
  g.fillStyle='#f3d294';g.fillRect(0,0,w,h)
  ellipse(g,241-id*15,159,49,49,'#da7144')
  for(let [j,c]of ['#d9ab77','#c79267','#8f7760','#6f6c5a','#465859','#2f3946'].entries()){
   let y=154+j*39+r.b(-31,8)
   g.fillStyle=c;g.beginPath();g.moveTo(0,y)
   for(let i=0;i<80;i++){
    let k=i/80,b=y+51*sin((id+j)*k*2.909)+19*cos(9.6*k+j)+r.b(-7,8)
    g.lineTo(w*k,b)
   }
   g.lineTo(w,h);g.lineTo(0,h);g.fill()
  }
  for(let j=0;j<4;j++){
   const p=j*28
   g.strokeStyle='#869789';g.lineWidth=r.b(1,4)
   g.beginPath();g.moveTo(-14,h-112+p)
   g.bezierCurveTo(89,h-111+p,182,h-64+p,371,h-121+p);g.stroke()
  }
  for(let j=0;j<5;j++){
   const q=r.b(2,26),x=r.b(0,122),y=r.b(388,512)
   g.strokeStyle='#2d2925';g.lineWidth=q;g.beginPath()
   g.moveTo(x,y);g.bezierCurveTo(x+37,y-141,x-46,y-203,x+69,y-246);g.stroke()
   for(let k=0;k<21;k++){
    let s=r.b(.4,1.712),a=r.b(0,TAU)
    ellipse(g,x+43+cos(a)*46,y-232+sin(a)*51,s*8,s*15,r.pick(['#9c4827','#694b24','#404e2f','#e39124','#c1552c']),a)
   }
  }
  for(let k=0;k<18;k++)ellipse(g,r.b(172,357),r.b(381,479),r.b(2,18),1.3,'#f1b769')
  g.fillStyle='#a74426';g.fillRect(313,33,16,41)
 })
}
function print(q,l,w,h,index){
 q.box(0,0,.019,w+.083,h+.087,.088,black,wood)
 q.front(0,0,.069,w,h,0xedd3a4,M.FABRIC)
 sign(q,0,0,.074,w-.105,h-.105,river(index))
 if(!l)return
 for(let s of [-1,1]){
  q.box(0,s*h*.5,.086,w+.162,.036,.046,brass,metal)
  q.box(s*w*.5,0,.084,.031,h,.048,umber,wood)
 }
}
function dish(q,l,x,y,r,c,i){
 const w=r*(.897+.072*sin(i*.641)),h=r*.959
 const t=q.sub(x,.171+sin(i)*.071,0,y),n=l===2?36:13
 const amplitude=i%3===2?.108:.042,twist=5+i%7
 const p=(j,u,d)=>{
  const a=j*TAU/n+.604*u,b=(1+amplitude*sin(a*twist))*u
  return t.p(w*b*cos(a)+r*cos(i)*.175*b*sin(a),h*b*sin(a),r*(d+sin(a*twist)*.067))
 }
 const band=(j,a,b,z,Z,k,m)=>t.b.quad(p(j,a,z),p(j,b,Z),p(j+1,b,Z),p(j+1,a,z),k,m)
 for(let j=0;j<n;j++){
  t.b.tri(t.p(0,0,-.1*r),p(j,.33,.047),p(j+1,.33,.047),tint(c,j%2?.781:1),M.MATTE)
  const k=.896+.233*sin(TAU*j/n)+.182*sin(3*j+i)
  band(j,.33,.811,.047,.312,tint(c,k),metal)
  band(j,.811,1,.312,.376,tint(c,k*(i%4===0?.911:1.241)),metal)
  if(l===2){
   band(j,1,.938,.376,.427,tint(c,k*(j%3?1.32:1.72)),M.MATTE)
   if(j%3===0)t.b.tri(p(j,.341,.062),p(j+.75,.862,.361),p(j+1.131,.882,.369),tint(c,1.891),metal)
   if(j%7===1)t.b.tri(p(j,.961,.457),p(j+1.68,.962,.472),p(j+1.58,.909,.421),pale,M.GLOW)
  }
 }
 t.ball(.029*w,.04*h,.018,.132*r,tint(c,1.318),metal,.145*r,.056*r,6)
 if(l===2)t.ball(.141*w,.176*h,.044,.043*r,pale,M.GLOW,.026*r,.042*r,5)
}
function installation(q,l){
 const pieces=[
  [.523,4.156,.237,jade],[.796,3.741,.328,blue],[1.151,4.407,.296,aqua],
  [1.614,4.131,.31,ruby],[1.327,3.522,.247,jade],[1.736,3.258,.238,amber],
  [2.139,3.844,.367,0x547060],[2.095,4.377,.267,0xd88d36],[2.568,4.233,.211,aqua],
  [2.657,3.418,.352,0x5d94ad],[2.094,3.174,.214,0x92b4ad],[3.142,3.737,.311,ruby],
  [3.044,4.423,.33,jade],[3.628,4.002,.335,0x95b994],[3.589,3.378,.257,amber],
  [4.061,3.917,.244,blue],[4.242,4.254,.308,0x689b6d],[4.478,3.363,.32,ruby],
  [4.81,3.942,.242,0xd19139],[5.082,3.633,.211,0x3067a1],[4.014,3.066,.203,jade]
 ]
 for(let [i,[x,h,r,c]]of pieces.entries())dish(q,l,x,h,r,c,i)
 sign(q,1.299,2.892,.043,.496,.215,'575',indigo,'Sans',832,4)
}
function relief(){
 return pic('575 walnut curl relief',698,154,(g,w,h)=>{
  const r=rng(57595)
  g.fillStyle='#895434';g.fillRect(0,0,w,h)
  for(let j=0;j<548;j++){
   const cx=j<198?r.b(-8,w+8):r.b(173,585)
   const cy=r.b(-8,h+8),radius=j<198?r.b(8,23):r.b(3,14)
   const u=(cx-w/2)/(w/2),shade=abs(u)>.693
   for(let [a,c]of [[2,shade?'#5d3927':'#2c211d'],[-1,shade?'#bf804b':'#825436'],[0,shade?'#81482f':'#3f2d22']]){
    g.strokeStyle=c;g.lineWidth=3.8;g.beginPath()
    for(let k=0;k<24;k++){
     const angle=k*TAU/17,d=radius*(1-k/24)
     g.lineTo(cx+cos(angle)*d,cy+sin(angle)*d*.693+a)
    }
    g.stroke()
   }
  }
 })
}
function carving(q,l){
 const r=rng(57221)
 q.box(0,0,.058,4.939,.934,.096,0x72432b,wood)
 sign(q,0,0,.111,4.92,.92,relief())
 if(l<2)return
 for(let i=0;i<151;i++){
  const x=r.b(-2.332,2.217),y=r.b(-.354,.376),w=r.b(.037,abs(x)>1.753?.151:.085)
  const c=tint(abs(x)>1.611?0x77402b:0x483225,r.b(.725,1.271))
  q.ring(x,y,.12,w,w*.61,.017,c,wood,8,-.276,TAU-.62)
  q.ring(x,y+.004,.121,w+.018,w*.61+.017,.009,tint(c,1.363),wood,8,.02,pi)
 }
}
function task(q){
 q.disk(0,0,.015,.057,.057,black,metal)
 q.beam([0,0,.017],[.134,.157,.264],.016,.018,black,metal)
 q.pipe([.134,.157,.257],[.211,.135,.351],.012,black,metal)
 q.pipe([.211,.175,.387],[.211,.026,.335],.053,iron,metal,.052,9)
 q.pipe([.211,.026,.335],[.211,.02,.332],.044,0xffe0a7,M.GLOW,.044,7)
}
export function roomArt(f,l){
 const left=f.sub(-W,0,-pi/2),right=f.sub(W,0,pi/2)
 installation(left,l)
 carving(left.sub(2.873,0,0,1.954),l)
 for(let a of [.522,1.792,3.12,4.371,5.308])task(left.sub(a,0,0,2.829))
 for(let [x,y,w]of [[7.451,2.016,2.178],[7.178,3.583,1.014]]){
  const t=left.sub(x,.034,0,y)
  sign(t,.022,-.039,.028,w*1.022,w*1.115,tiger(),0x7b4b24)
  sign(t,0,0,.045,w,w*1.092,tiger())
 }
 print(left.sub(9.774,0,0,2.196),l,1.765,2.646,0)
 print(left.sub(11.929,0,0,2.189),l,1.587,2.434,1)
 for(let i=0;i<4;i++){
  const x=-1.831-2.811*i
  print(right.sub(x,0,0,2.234),l,1.766,2.252,i+2)
  task(right.sub(x-.22,0,0,3.541))
  if(i===3)continue
  for(let j=0;j<3;j++)dish(right,l,x-1.401+.134*cos(j*3.4),2.012+j*.483,.216,glass[i+j],i+j)
 }
 const t=left.sub(12.998,.013,0,1.836)
 t.box(0,0,.037,.314,2.883,.079,black,wood)
 for(let [j,k]of [...'云南过桥米线'].entries())sign(t,0,.925-.373*j,.088,.206,.268,k,0xe1be72,'Heiti TC',672)
}
function glassTwist(t,r,l,c,length,width){
 const n=l===2?12:6,swirl=r.b(.827,2.083),k=r.b(.048,.106)
 const p=i=>{
  const u=i/n
  return [u*length+k*sin(TAU*u*swirl),-width*u*u+.121*sin(u*TAU*swirl),k*(1-cos(TAU*u*swirl))]
 }
 for(let i=0;i<n;i++){
  const v=i/n,a=(1-v)*.027+.007
  t.pipe(p(i),p(i+1),a,tint(c,1+.334*sin(v*13.21)),(i%6===1&&swirl<1.174)?M.GLOW:metal,a-.002,5,false)
 }
 t.ball(...p(n),.013,tint(c,1.492),metal,.017,.014,5)
}
export function artGlass(f,l){
 const q=f.sub(-2.72,-4.026,0,H-.061),r=rng(32634)
 q.pole(0,0,-1.631,1.644,.032,0xe9d6b5,metal)
 q.pole(0,0,-1.803,1.482,.077,0xf3df71,M.GLOW,.116,9)
 q.pole(0,0,-.172,.197,.217,indigo,metal,.254,13)
 const n=l===2?126:33
 for(let i=0;i<n;i++){
  const u=i/n,t=q.sub(0,0,i*2.39996,-.348-1.209*u)
  const a=sin(u*pi)
  glassTwist(t,r,l,r.pick([ruby,blue,jade,aqua,amber,0x699fe1,amber,0x7bcabb,0x62a2d3,amber]),r.b(.143,.308)+.211*a,r.b(.232,.819))
  if(i%3===0)t.ball(.151+.069*a,-.106,.04,.031,i%2?0xffeda6:0xe3f7ff,M.GLOW,.061,.033,6)
 }
}
