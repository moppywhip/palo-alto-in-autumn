// The optician occupies the cooler grey end of the three-unit Plymire
// building. The twin display arches are wider than the sashes overhead.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {glass} from './display.js'
import {swing} from './doors.js'
import {course,silver,iron} from './millwork.js'
import {sign,pic,textFit} from './atlas.js'
import {upper} from './venetiaFront.js'
import {at415,entry415,doorH,doorW,notice} from './university415Plan.js'
import {framePair} from './university415Frames.js'

const render=0xa19486,stone=0x8f877d,frame=0x373633,bronze=0x483930
const metal=M.METAL,silk=M.FABRIC,tile=M.LIMESTONE,white=0xfff9ef
const half=2.496,trim=0x4b544f
function chalk(){
 return pic('415 chalk',218,319,(g,W,H)=>{
  g.fillStyle='#282923';g.fillRect(0,0,W,H)
  const r=rng(415)
  function line(t,y,w,h,c='#f2eee0'){
   textFit(g,t,108,y,w,h,'Sans',550,c,7)
  }
  function rule(y){
   g.strokeStyle='#ede6c6';g.lineWidth=2;g.beginPath()
   g.moveTo(21,y);g.quadraticCurveTo(77,y+1.7,195,y-.3);g.stroke()
  }
  line('PENINSULA',32,168,21)
  line('OPTICAL',55,118,18)
  rule(76)
  g.strokeStyle='#dfcfaf';g.lineWidth=4
  for(let s of [-1,1]){
   g.beginPath()
   g.ellipse(109+34*s,129,27,22,.02*s,0,TAU)
   g.moveTo(109+s*60,124);g.lineTo(109+s*70,119)
   g.stroke()
  }
  g.beginPath();g.moveTo(99,121);g.quadraticCurveTo(109,115,118,122);g.stroke()
  line('EYE EXAMS',181,159,20)
  line('DESIGNER FRAMES',205,171,16)
  rule(231)
  line('TUESDAY – SATURDAY',257,178,13)
  line('10 AM – 6 PM',282,151,15,'#daaf74')
  for(let i=0;i<1011;i++){
   g.fillStyle=r()<.6?'#44433f':'#262727'
   g.fillRect(r()*W,r()*H,r()*3,.61)
  }
 })
}
function Aboard(f,l){
 const p=notice(f)
 const gray=0x77726a
 for(let s of [-1,1]){
  const r=p.sub(0,0,s===1?0:pi)
  for(let x of [-.311,.311]){
   r.beam([x,.017,.196],[x,1.046,.017],.036,.03,gray,metal)
   r.pipe([x,.489,.007],[x,.487,.123],.006,silver,metal,.006,5)
  }
  for(let y of [.129,1.021])r.box(0,y,.203-.16*y,.635,.041,.035,gray,metal)
  const q=r.p.bind(r)
  r.b.quad(q(-.311,.144,.176),q(.311,.144,.176),q(.311,1.02,.037),q(-.311,1.02,.037),white,M.SIGN,[-r.v,.161,r.u],chalk())
 }
 if(l===2)for(let k of [-1,1])p.pipe([.289*k,1.053,0],[.316*k,1.053,0],.024,silver,metal,.02,7)
 const colors=[0xed2924,0xffd53b,0x58b531]
 for(let [i,x]of [-.307,-.111,.041].entries()){
  const d=[.084,.164,-.057][i],y=[2.133,1.865,1.974][i]
  const v=p.sub(x,d,-.243+i*.177)
  const k=colors[i]
  p.pipe([-.271,1.014,.023],[x,y-.234,d],.003,silver,silk,.003,4)
  v.ball(0,y,0,.156,k,M.GLAZE,.201,.151,12)
  v.pole(0,0,y-.234,.058,.008,k,M.GLAZE,.08,8)
  if(l===2)v.pole(0,0,y-.258,.029,.032,tint(k,.697),M.MATTE,.013,6)
 }
}
function pane(q,l,left){
 const s=.611,y=2.336,w=1.262,h=.625,t=.213,X=w*.5
 const P=q.p.bind(q),n=l===2?22:11
 const coat=0x570000
 const span=(i,z)=>P(X*cos(pi*i/n),y+h*sin(pi*i/n),z)
 for(let i=0;i<n;i++){
  const j=i+1,a=span(i,0),b=span(j,0),A=span(i,-t),B=span(j,-t)
  q.b.quad(b,a,P(X*cos(i*pi/n),3.181,0),P(X*cos(j*pi/n),3.181,0),render,M.STUCCO)
  q.b.quad(a,b,B,A,tint(render,.882),M.STUCCO)
  q.b.tri(P(0,y,-t),A,B,coat,78)
  q.beam([X*cos(i*pi/n),y+h*sin(pi*i/n),-.166],
   [X*cos(j*pi/n),y+h*sin(pi*j/n),-.166],.052,.082,bronze,metal)
 }
 q.box(0,(s-.16)/2,-.129,w,s+.16,.258,stone,M.STUCCO,31)
 glass(q,0,w,s,y,-t,.351)
 for(let u of [-X,X]){
  q.box(u,(s+y)/2,-.174,.062,y-s+.012,.138,frame,metal,31)
  q.box(u,(s+y)/2,-.064,.057,y-s+.006,.126,stone,M.STUCCO,13)
 }
 for(let v of [s,y])q.box(0,v,-.156,w,.064,.174,frame,metal)
 q.box(0,s-.019,-.051,w+.141,.076,.477,0x7e7769,tile)
 if(!l)return
 for(let j=0;j<9;j++){
  const p=q.sub((j-4)*.139,.007)
  for(let k=0;k<3;k++){
   const a=k*.137+.053,c=j%2===k%2?0x826a50:0x635849
   p.b.quad(p.p(-.044,a,0),p.p(0,a-.05,0),p.p(.044,a,0),p.p(0,a+.05,0),c,M.GLAZE)
   p.disk(.065,a,.004,.012,.012,c,M.GLAZE,7)
  }
  p.box(0,.487,-.002,.135,.067,.027,0xb89f7c,M.GLAZE,1)
  if(l===2)for(let i=0;i<6;i++)p.disk(.036*cos(i*TAU/6),.487+.018*sin(i*TAU/6),.012,.013,.011,0x6c7465,M.GLAZE,6)
 }
 // Frames, low pedestals and small collection card beneath a downlight.
 const oak=0xb98756,R=rng(left?15:51)
 q.box(0,.428,-.618,1.311,.852,.597,0xd4c5b3,M.PLANK)
 q.box(0,.861,-.641,1.313,.054,.552,0xe8decf,tile)
 q.box(0,1.396,-.836,1.196,1.038,.063,0xe6dfcf,M.FABRIC)
 q.box(0,2.771,-.588,.105,.117,.104,iron,metal)
 q.pole(0,-.578,2.701,.014,.061,white,M.GLOW,.062,7)
 for(let j=0;j<3;j++){
  const y=.891+j*.251
  q.box(.029,y,-.627,1.161,.026,.289,j===0?oak:white,metal,49)
  for(let k=-2;k<=2;k++){
   const x=k*.206+.017
   let H=R.b(.023,.076)
   q.box(x,y+.013+H/2,-.645,.175,H,.146,j===1?0xb88f67:0xf2efe7,tile)
   framePair(q.sub(x,-.618,R.b(-.146,.127),y+H+.014),l,R()*739,j===2||k===2)
  }
 }
 const signboard=q.sub(.021,-.787)
 sign(signboard,0,1.718,.002,.958,.098,left?'SUNGLASSES':'NEW ARRIVALS',0x38332d,'Sans',542,7)
 for(let s of [-1,1])q.pole(s*.563,-.741,.887,.524,.008,silver,metal,.008,6)
}
function fascia(f,l){
 const y=3.705,w=4.372
 f.box(0,y,-.026,w,.422,.278,0x252728,metal)
 for(let j=0;j<3;j++)
  sign(f,.017-.008*j,y-.017+.009*j,.129+.017*j,w-.151,.332,'PENINSULA OPTICAL',j===2?white:0x5e6364,'Sans',605,3,false,true)
 f.box(0,3.141,.04,w+.083,.117,.256,stone,tile)
 if(!l)return
 f.box(-2.25,y,.042,.083,.116,.177,trim,metal)
 f.pipe([-2.174,y-.067,.092],[-2.216,y-.069,.082],.037,trim,metal)
 for(let x of [-1.775,-.711,.737,1.768]){
  f.box(x,3.442,.019,.041,.144,.16,trim,metal)
  f.box(x,3.382,.109,.061,.058,.168,trim,metal)
  f.box(x,3.414,.138,.057,.012,.104,cabinet,M.GLOW,16)
 }
}
const cabinet=0xf9f8e9
export function opticalFront(b,l){
 const f=at415(b),q=entry415(f)
 upper(f,l,-half,half,[-.793,.791],render,true)
 fascia(f,l)
 const sill=2.438
 for(let [L,R]of [[-half,-2.141],[-.879,-.608],[.648,.874],[2.136,half]])
  f.box((L+R)*.5,1.466,-.121,R-L,3.429,.242,render,M.STUCCO,15)
 f.box(.02,(3.181+sill)/2,-.119,1.269,3.181-sill,.238,render,M.STUCCO,35)
 for(let [u,i]of [[-1.51,true],[1.505,false]])pane(f.sub(u,0),l,i)
 swing(q,l,null,doorW,doorH,trim,0xc4b99d,1)
 sign(f,.019,2.629,.007,.428,.152,'415',0x4c473d,'Sans',600,7)
 sign(f,.019,2.638,.024,.417,.149,'415',0xf7efd6,'Sans',592,7)
 course(f,0,6.493,.021,half*2,0x635444,[[0,.138,.337],[.138,.132,.416],[.239,.095,.564]])
 if(l){
  for(let i=0;i<9;i++){
   const x=-2.363+i*.55
   f.box(x,6.472,.296,.112,.137,.658,bronze,M.PLANK)
   f.pipe([x-.057,6.446,.618],[x+.058,6.446,.618],.047,bronze,M.PLANK,.047,7)
  }
  const v=f.sub(-2.414,.058)
  v.box(0,5.922,.064,.104,1.141,.161,bronze,metal)
  v.box(0,6.276,.172,.215,.411,.311,0x88634b,metal)
  v.pipe([0,6.114,.261],[0,6.336,.636],.073,0x846854,metal,.066,8)
  v.box(0,5.38,.087,.177,.073,.164,0x77624a,metal)
  Aboard(f,l)
 }
}
