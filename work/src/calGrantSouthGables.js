// 309–315 Grant. The three gable ridges have different runs. A short,
// taller cross wing joins the front pair to the low one behind it.
import {M,pi,cos,sin,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,edge} from './calBirchJoinery.js'
import {ring,facet,skirt} from './willowApproachCraft.js'
import {smallGrant as plan} from './calGrantSouthSheridanPlan.js'
import {court} from './calGrantSouthSmallCourt.js'
const c=0xe2be91,shade=0xd0ad86,dark=0x6d4633,lip=0xac5d41,tile=0xb76449,iron=0x613c2f
const regular=0x786050,W=5.084
const house=f=>f.sub(85.076,215.377,.01163)
function awning(q,l,x,y,w,h,cols,rows,blinds=false){
 const p=q.sub(x,0,0,y),r=rng((y+17*x)*91)
 p.box(0,0,.032,w+.091,h+.093,.076,regular,M.METAL,61)
 const b=w/cols,H=h/rows
 for(let i=0;i<cols;i++){
  const a=-w/2+(i+.5)*b
  p.front(a,0,.075,b-.049,h-.033,blinds?0xa59880:r.pick([0x676258,0x686654,0x706357,0x6e7773]),blinds?M.BLINDS:M.WINDOW)
  if(l&&blinds)p.front(a,h*.42,.083,b-.063,.091,0xc9b596,M.FABRIC)
 }
 for(let i=1;i<rows;i++)p.front(0,-h/2+H*i,.088,w,.034,regular,M.METAL)
 p.box(0,-h/2-.053,.064,w+.121,.083,.144,shade,M.STUCCO,61)
}
function doors(q,l,s){
 const p=q.sub(s*3.654,0)
 p.box(0,1.361,.027,1.588,2.536,.111,0xb57452,M.STUCCO,61)
 p.box(0,1.304,.106,1.077,2.323,.071,dark,M.PLANK,61)
 p.front(0,1.314,.146,.962,2.118,0x57362a,M.PLANK)
 p.box(0,.174,.117,1.145,.044,.392,0xb1957b,M.STONE,31)
 for(let x of [-.203,.203]){
  p.front(x,.607,.155,.344,.538,0x50352a,M.PLANK)
  p.front(x,1.193,.156,.344,.441,0x654535,M.PLANK)
 }
 p.box(s*.435,1.074,.182,.072,.243,.047,iron,M.METAL)
 if(l)p.ball(s*.435,1.078,.248,.048,0xb89e62,M.CHROME,.053,.071)
 const arc=t=>[.382*cos(t),1.703+.356*sin(t),.154]
 for(let j=0;j<8;j++)p.b.tri(p.p(0,1.703,.154),p.p(...arc(j*pi/8)),p.p(...arc((j+1)*pi/8)),0x636864,M.WINDOW)
 for(let j=1;j<4;j++)p.beam([.053*cos(j*pi/4),1.702+.053*sin(j*pi/4),.172],[...arc(j*pi/4).slice(0,2),.172],.022,.025,dark,M.PLANK)
 p.front(0,1.702,.177,.77,.036,dark,M.PLANK)
 p.box(-s*.891,1.531,.061,.111,.19,.057,dark,M.METAL)
 if(l){
  p.front(-s*.891,1.536,.094,.066,.113,0xb6a083,M.METAL)
  p.disk(-s*.891,1.52,.098,.018,.018,dark,M.METAL,7)
 }
}
function balcony(q,l,s){
 const w=3.034,x=3.371*s,p=q.sub(x,0)
 const y=2.773,d=1.047
 p.box(0,y-.109,d/2,w+.055,.219,d+.036,c,M.STUCCO,61)
 p.box(0,y-.019,d/2,w+.067,.058,d+.042,0xbd9270,M.STUCCO,17)
 for(let a of [-1,1]){
  p.box(a*(w/2-.056),3.437,d/2,.122,1.341,d-.037,shade,M.STUCCO,29)
  for(let j=0;j<4;j++)p.box(a*(w/2-.05),4.201,.074+.239*j,.039,.238,.034,iron,M.METAL,13)
  p.box(a*(w/2-.05),4.318,d/2,.046,.054,d+.104,lip,M.METAL,61)
 }
 for(let [a,b]of [[-w/2,-.751],[-.626,.529],[.656,w/2]]){
  p.box((a+b)/2,3.446,d,b-a,1.363,.135,c,M.STUCCO,61)
 }
 p.box(0,2.887,d-.009,w,.279,.158,c,M.STUCCO,17)
 p.box(0,4.31,d-.067,w+.007,.059,.051,iron,M.METAL,61)
 for(let j=0;j<12;j++)p.box(w*((j+.5)/12-.5),4.213,d-.067,.023,.264,.027,iron,M.METAL,13)
 const u=.759*s
 p.box(u,3.84,.028,.913,2.127,.085,dark,M.PLANK,61)
 p.front(u,3.836,.076,.856,2.024,0x6e4938,M.PLANK)
 p.front(u,4.149,.087,.689,1.257,0xa6957a,M.BLINDS)
 p.front(u,3.216,.087,.686,.457,0x654030,M.PLANK)
 const lamp=p.sub(-s*.602,.034)
 lamp.box(0,4.563,0,.157,.394,.11,dark,M.METAL)
 lamp.box(0,4.563,.083,.116,.261,.071,0xd9aa6a,M.GLOW)
 if(l)for(let j=0;j<3;j++)lamp.front(0,4.484+.081*j,.124,.127,.017,dark,M.METAL)
}
function face(q,l){
 for(let s of [-1,1]){
  doors(q,l,s)
  balcony(q,l,s)
  awning(q,l,-s*.781,3.155+.438*s,1.065,1.037,2,2)
 }
 awning(q,l,-2.491,2.306,.364,1.142,1,2)
 awning(q,l,2.479,1.934,.351,1.051,1,2)
 for(let j=0;j<3;j++){
  const top=7.996,bottom=6.367-j*.497
  awning(q,l,(j-1)*1.424,(top+bottom)/2,.992,top-bottom,2,4+j)
 }
 for(let s of [-1,1])q.front(s*3.122,5.431,.037,3.747,.064,0xb69874,M.STUCCO)
 q.front(0,8.51,.031,2.851,.079,0xcfa876,M.STUCCO)
 for(let j=0;j<6;j++){
  const w=(6-j)*.352
  q.box(0,8.605+j*.105,.03,w,.071,.076,0x99745a,M.METAL,61)
  if(l)q.front(0,8.621+j*.105,.077,w,.024,0xcda576,M.METAL)
 }
}
function gable(f,l,x,X,z,Z,h,H,over){
 const ridge=(x+X)/2,m=(H-h)/(ridge-x)
 const cap=over?.212:.156,t=.172
 for(let [i,a]of [[-1,x-cap],[1,X+cap]]){
  const y=u=>H+(ridge-u)*i*m
  const p=[ridge,z-cap,a,z-cap,a,Z+cap,ridge,Z+cap]
  facet(f,p,y,tile,M.FRENCH_TILE,t,0xaa704b)
  skirt(f,[ridge+i*.014,z-cap,a,z-cap,a,Z+cap,ridge+i*.014,Z+cap],y,t,lip,M.PLANK)
  if(l){
   f.pipe([a,y(a)+.018,z-cap-.036],[a,y(a)+.018,Z+cap+.036],.062,lip,M.METAL,.063,7)
   for(let v of [z-cap,Z+cap])f.pipe([ridge,H+.025,v],[a,y(a)+.025,v],.059,0xca704b,M.FRENCH_TILE,.061,8)
  }
 }
 f.pipe([ridge,H+.011,z-cap-.033],[ridge,H+.011,Z+cap+.033],.126,0xb66142,M.FRENCH_TILE,.126,9)
 for(let v of [z,Z]){
  const bottom=x===-W?7.914:h<6?5.5425:7.9855
  const p=[f.p(x,bottom,v),f.p(X,bottom,v),f.p(ridge,H-.042,v)]
  f.b.tri(...(v===z?p.reverse():p),c,M.STUCCO)
 }
}
// An unusual double window looks over the sunken drive. The glazing
// wraps into two smaller, curved side lights within a broad recess.
function sideLights(q,l){
 const p=q.sub(1.103,0,0,4.022)
 p.box(0,0,.011,3.257,1.806,.047,0xc09572,M.STUCCO,61)
 p.front(0,0,.036,3.191,1.741,0xd3b084,M.STUCCO)
 awning(p,l,0,0,1.301,1.441,2,1)
 for(let s of [-1,1]){
  const curve=t=>[s*(.984+.431*sin(t)),.702*cos(t),.063]
  p.front(s*.865,0,.047,.235,1.411,0x6d6e61,M.WINDOW)
  p.box(s*.737,0,.089,.05,1.479,.06,dark,M.METAL,61)
  for(let j=0;j<11;j++){
   const a=curve(pi*j/11),b=curve(pi*(j+1)/11)
   const vs=[p.p(s*.984,0,.063),p.p(...a),p.p(...b)]
   p.b.tri(...(s===1?vs.reverse():vs),0x6e6c5f,M.WINDOW)
   a[2]=b[2]=.084
   p.pipe(a,b,.02,dark,M.METAL,.02,5,false)
  }
  for(let h of [-.698,.698])p.box(s*.868,h,.083,.263,.042,.063,dark,M.METAL,61)
 }
}
function roofFittings(f,l){
 for(let [x,z,h]of [[1.042,2.647,9.52],[-2.581,3.546,8.86],[2.728,8.878,8.791]]){
  f.pole(x,z,h-.13,.37,.058,0x775c4f,M.METAL,.061,7)
  f.pole(x,z,h+.218,.038,.096,0x776456,M.METAL,.092,8)
 }
 if(!l)return
 const q=f.sub(3.825,9.451,.118)
 q.pole(0,0,8.33,.788,.032,0x665349,M.METAL,.035,7)
 q.ball(0,9.081,0,.297,0x666662,M.METAL,.271,.086,11)
 q.pipe([0,8.904,0],[0,9.148,.33],.026,0x696860,M.METAL,.022,6)
 q.ball(0,9.151,.331,.064,0x806854,M.METAL)
 const r=f.sub(-.571,9.931,.217)
 r.pole(0,0,9.591,1.023,.017,regular,M.METAL,.016,5)
 r.pipe([0,10.536,-.517],[0,10.528,.577],.018,regular,M.METAL,.019,5)
 for(let j=0;j<5;j++)r.pipe([-.31,10.517,j*.212-.393],[.31,10.532,j*.212-.393],.012,regular,M.METAL,.012,5)
}
function stretch(f,l){
 const west=f.sub(-W,5.481,pi/2),east=f.sub(W,5.481,-pi/2)
 // The room above the open parking bays rests on two stucco piers.
 const d=10.973
 f.box(0,(2.605+7.914)/2,d/2,W*2,7.914-2.605,d,c,M.STUCCO,47)
 f.box(0,1.365,.70325,W*2,2.48,1.4065,c,M.STUCCO,15)
 f.box(2.211,1.367,6.19,5.746,2.476,9.567,shade,M.STUCCO,13)
 f.box(-2.867,1.362,10.694,4.427,2.486,.558,shade,M.STUCCO,11)
 for(let j of [1.457,5.967,10.476]){
  f.box(-4.847,1.384,j,.295,2.542,.315,c,M.STUCCO,15)
  f.box(-4.847,2.35,j,.477,.569,.553,shade,M.STUCCO,15)
 }
 f.box(-4.836,2.527,5.89,.426,.318,9.927,c,M.STUCCO,63)
 const wall=f.sub(-.662,5.871,pi/2)
 for(let x of [-2.431,2.288]){
  wall.front(x,1.326,.017,4.218,2.262,0x796049,M.PLANK)
  for(let i=0;i<6;i++)wall.front(x,.403+i*.359,.022,4.196,.022,0x523e32,M.MATTE)
  if(l)wall.front(x,2.173,.027,3.569,.237,0x484137,M.WINDOW)
  f.box(-1.328,.209,5.871+x,.172,.121,2.214,0xac9978,M.STONE,63)
 }
 for(let s of [-1,1]){
  const q=s>0?east:west
  for(let [x,y,w,h,n]of [[-4.287,3.883,.962,1.377,1],[-1.103,4.022,2.739,1.456,3],[2.784,4.249,1.291,1.473,2],[1.063,6.817,1.346,1.35,2],[3.898,6.931,1.213,1.227,2]]){
   if(s>0&&n===3)sideLights(q,l)
   else awning(q,l,x*-s,y,w,h,n,1,s<0)
  }
  const a=4.872*-s
  q.pipe([a,.189,.045],[a,7.846,.045],.043,0xb78d66,M.METAL,.046,7)
 }
 for(let x of [-2.974,1.568,4.234])awning(east,l,x,1.767,1.11,.982,2,1,true)
 const back=f.sub(0,d)
 for(let x of [-3.831,-2.161]){
  awning(back,l,x,4.322,1.139,1.73,1,2)
  awning(back,l,x,6.824,.716,1.061,1,1)
 }
 face(f.sub(0,0,pi),l)
 gable(f,l,-W,W,0,d,7.926,9.961,true)
 roofFittings(f,l)
}
function back(f,l,root){
 const x=-3.581,X=5.084,z=13.989,Z=20.006
 f.box((x+X)/2,2.796,(z+Z)*.5,X-x,5.493,Z-z,c,M.STUCCO,15)
 const left=f.sub(x,17.191,pi/2),right=f.sub(X,17.191,-pi/2)
 for(let q of [left,right])for(let a of [-1.203,1.617])awning(q,l,a,4.214,1.167,1.186,2,1)
 f.box(1.911,4.054,12.495,4.852,7.863,3.074,shade,M.STUCCO,15)
 f.box(4.713,2.796,12.483,.747,5.452,3.032,c,M.STUCCO,17)
 gable(f,l,-.513,4.339,10.876,14.109,7.952,8.953,false)
 gable(f,l,x,X,z,Z,5.583,7.365,true)
 const q=f.sub(0,Z)
 for(let a of [1.597,3.854])for(let h of [1.636,4.17])awning(q,l,a,h,1.352,1.339,2,1,true)
 const end=[81.262,235.344,...plan.slice(12,22)]
 for(let i=0;i<10;i+=2){
  const p=edge(root,...end.slice(i,i+4),.119,5.358,shade)
  awning(p,l,0,4.138,p.len*.617,1.242,1,1)
 }
 f.b.poly([ring(root,end)],5.351,tile,M.FRENCH_TILE)
}
function draw(b,r,l){
 const f=cal(b),q=house(f)
 stretch(q,l)
 back(q,l,f)
 court.draw(f,l)
}
function block(g,f){
 const q=house(f)
 g.poly(ring(q,[W,0,-W,0,-W,1.43,-.66,1.43,-.66,10.414,-W,10.414,-W,10.973,-.513,10.973,-.513,13.989,-3.579,13.989,-3.579,20.009,-3.581,21.098,-1.953,21.098,-1.051,21.763,.363,21.764,.361,20.004,W,20.006]))
 for(let z of [1.457,5.967,10.476])g.rect(q,-4.847,z,.323,.367,.029)
 for(let z of [3.44,8.159])g.rect(q,-1.328,z,.172,2.214,.024)
 court.block(g,f)
}
export const grantGables=site(43235,draw,block,court.grade,court.extent)
