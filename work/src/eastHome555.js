// Klay Apartments. Seven transverse parking aisles with semicircular
// window bays between them, facing the long driveway on the east side.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {skin,pair,border,cart} from './eastHomeParts.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {bush,pots} from './garden.js'

const h=pi/2,paint=0xe3e0d7,trim=0xedeadd,shadow=0x918b7b,roof=0xb7b8af
const oxide=0x8f4540,iron=0x45443b,clay=0xb67967,grey=0xbab2a6,green=0x63713f
const z0=267.297,x0=624.667,pitch=7.691,unit=1.791,run=7*pitch
const noses=[1,2,3,4,5,6]
const bins=[[625.432,270.739,.032,0x37779d],[626.178,270.587,.211,0x23628c],[627.053,270.666,.032,0x25587e]]
export const klayCars=[
 [627.445,264.099,pi+.009,2,0x4b514e,.147],
 [627.653,254.544,pi-.012,11,0x8d382d,.147],
 [627.721,248.948,-.029,6,0x8f8274,.147],
 [627.443,234.003,pi-.004,1,0xefeae5,.147],
 [627.461,218.613,.011,4,0x343943,.147]
]

export function install555(data){
 const a=data.b.find(r=>r[0]===57630)
 if(!a||a[4][6]!==622.46)return
 // Replace the canopy perimeter for collision. The front and back
 // corners stay, with the covered parking bays open to the drive.
 a[4].splice(8,4,x0,267.51,x0,212.87)
 const yard=a[11]?.[2]
 if(yard){
  yard[0]=1.92
  yard[3]=[10.335,1.549]
 }
}
function fluting(q,l,height,width=.826){
 q.box(0,height*.5+.113,0,width,height,.285,paint,M.STUCCO,31)
 q.box(0,height+.098,0,width+.113,.123,.426,trim,M.METAL)
 if(l)for(let k=-2;k<=2;k++)q.box(k*width*.154,height*.5+.131,.156,.036,height-.124,.067,trim,M.PLANK,15)
}
function toll(q,l,i){
 const r=unit*.5,n=l>1?12:l?8:6
 q.box(0,1.409,2.249,unit,2.537,4.499,paint,M.STUCCO,15)
 q.pole(0,4.47,.147,2.532,r-.006,paint,M.STUCCO,r-.006,n*2,false)
 // A ribbon of high steel sash follows the curve. The central face
 // is solid below the glass, flush to an individual white divider.
 for(let j=0;j<n;j++){
  const a=pi*((j+.5)/n-.5),d=r*cos(pi*.5/n),span=2*r*sin(pi*.5/n)
  const p=q.sub(sin(a)*d,4.47+cos(a)*d,-a)
  p.front(0,2.178,.024,span+.007,.54,0x708482,M.WINDOW,[j/n*4,0,(j+1)/n*4,1])
  if(l){
   for(let t of pair)p.box(0,2.178+t*.283,.038,span+.026,.041,.065,trim,M.METAL,49)
   if(j%(n/4)===0)p.box(-span*.48,2.178,.039,.049,.542,.076,trim,M.METAL,15)
  }
 }
 if(l){
  q.box(0,1.037,5.356,.413,1.785,.094,trim,M.STUCCO,31)
  q.box(0,2.247,5.383,.081,.802,.067,trim,M.METAL)
  q.box(0,1.716,5.429,.106,.16,.071,iron,M.METAL)
  q.front(0,1.738,5.467,.083,.058,0xf3eadd,M.GLOW)
  for(let s of pair){
   const p=q.sub(r*s,4.461,-h*s)
   slider(p,l,s*.828,2.166,0,1.511,.559,2,trim,.142,0x778580)
   p.box(s*3.268,.235,.019,2.487,.132,.071,grey,M.CONCRETE,29)
   if(l>1)p.front(s*1.909,1.042,.021,.048,.083,shadow)
  }
 }
 // One doorway beside each bay, with threshold, mat and letter slot.
 const p=q.sub(-r-.629,.002)
 boxDoor(p.sub(0,0,0,.183),l,0x7c5748,!!(i%2))
 if(l){
  p.flat(0,.152,.535,.736,.534,0x776753,M.FABRIC)
  p.box(-.679,1.432,.061,.235,.256,.103,0x6a6a61,M.METAL)
  p.box(-.679,1.497,.115,.204,.025,.027,iron)
  p.box(-.679,2.039,.075,.099,.234,.161,trim,M.GLOW)
 }
}
function cap(q,l){
 // Barely pitched roof, concealed by a vertical board and metal drip.
 const p=(x,t)=>q.p(x,3.149-.0587*t,t)
 const u=-.068,v=run+.392,w=6.437
 q.b.quad(p(u,w),p(v,w),p(v,0),p(u,0),roof,M.ROOF)
 q.b.quad(q.p(u,2.645,0),q.p(v,2.645,0),q.p(v,2.645,w),q.p(u,2.645,w),0xcac9be,M.STUCCO)
 q.box((u+v)*.5,2.736,w,v-u,.179,.128,paint,M.PLANK,31)
 q.box((u+v)*.5,2.829,w+.051,v-u+.147,.058,.152,trim,M.METAL)
 if(l){
  q.box((u+v)*.5,2.645,w-.151,v-u,.084,.195,shadow,M.PLANK)
  for(let i=0;i<7;i++){
   const c=pitch*(i+.5)
   q.box(c,2.585,2.317,.192,.126,.961,trim,M.METAL)
   q.flat(c,2.519,2.317,.133,.878,0xe8ddbf,M.GLOW)
   for(let j=-3;j<=3;j++)q.box(c+pitch*j/7,2.639,5.599,.072,.091,1.739,paint,M.PLANK)
  }
 }
 for(let a of [u+.021,v-.021]){
  q.beam([a,3.039,0],[a,2.751,w],.24,.084,trim,M.PLANK)
 }
}
function gate(f,l){
 const q=f.sub(627.682,267.515),w=6.371
 skin(q,-.741,-.099,7.551,.189,.111,3.698,oxide,M.CLAP)
 slider(q,l,-3.11,2.364,.003,1.107,.359,2,trim,0,0x7d837c)
 q.box(-.734,3.714,-.091,7.626,.124,.277,0xa29a8e,M.METAL)
 q.box(-4.582,1.933,-.056,.169,3.629,.216,trim,M.PLANK)
 const r=.413
 q.pole(w*.5-r-.043,-.193,.111,3.664,r,paint,M.STUCCO,r,20)
 q.pole(w*.5-r-.043,-.193,3.726,.136,r+.057,trim,M.METAL,r+.057,20)
 if(l)for(let j=-6;j<=6;j++){
  const a=(j+1)*.274
  q.pole(w*.5-r-.043+sin(a)*r,-.193+cos(a)*r,.135,3.598,.032,trim,M.PLANK,.032,5)
 }
 for(let x of [-2.526,-.145,2.237]){
  q.box(x,1.178,2.765,.146,2.075,.116,paint,M.PLANK,31)
  if(l)q.box(x,.237,2.769,.171,.184,.153,0x7c6a55,M.METAL,31)
 }
 q.box(-.107,2.294,1.365,5.715,.083,3.097,0x938577,M.METAL)
 q.box(-.117,2.152,2.693,5.427,.157,.159,paint,M.PLANK)
 q.box(-.112,2.322,2.907,5.781,.082,.057,trim,M.METAL)
 if(l)for(let x=-2.778;x<=2.7;x+=.672)q.box(x,2.228,1.44,.067,.096,3.058,trim,M.PLANK)
 q.box(-.238,.945,2.863,4.866,1.342,.108,clay,M.PLANK,31)
 for(let s of pair)q.box(-.233+s*2.405,.938,1.502,.081,1.357,2.687,tint(clay,1.05),M.PLANK,31)
 if(l)for(let x of [-.148,1.922]){
  q.box(x,.927,2.916,.023,1.319,.02,0x76503a)
  for(let y of [.451,1.397]){
   q.box(x,y,2.931,.158,.08,.037,iron,M.METAL)
   q.box(x,y,2.961,.037,.127,.045,shadow,M.METAL)
  }
 }
 q.box(-.691,1.479,2.941,.532,.205,.038,0x48423b,M.METAL)
 sign(q,-.69,1.475,2.963,.487,.171,'555',trim,'Sans',592,2)
 for(let [x,z,a,c] of bins)cart(f.sub(x,z,a),l,c)
 if(l===2){
  q.box(2.718,2.764,.291,.175,.124,.231,0xc9b993,M.METAL)
  for(let s of pair){
   let p=[2.701+s*.071,2.738,.346]
   q.pipe(p,[p[0]+s*.11,2.649,.468],.046,paint,M.METAL,.086,9)
  }
 }
}


function west(f,l){
 const ground=212.88,len=266.315-ground
 // The rear half of the metal roof wraps three paired courts and one
 // shorter unpaired court. Their high walls show behind the car bays.
 for(let [x,X] of [[614.04,620.91],[623.216,x0]]){
  const front=X===x0?267.284:266.315,end=front-ground
  skin(f,(x+X)*.5,ground+end*.5,X-x,end,.094,3.312,paint,M.STUCCO)
  f.box((x+X)*.5,3.339,ground+end*.5,X-x+.045,.127,end+.071,roof,M.ROOF,31)
 }
 const gaps=[[220.026,225.973],[234.671,240.634],[249.139,255.172],[263.624,266.32]]
 let last=ground
 for(let [z,Z] of gaps){
  skin(f,622.064,(last+z)*.5,2.308,z-last,.095,3.397,paint,M.STUCCO)
  if(l){
   f.box(622.064,1.884,(z+Z)*.5,2.323,3.033,.113,paint,M.STUCCO,31)
   for(let a of [z+.428,Z-.428])f.pole(622.091,a,3.084,.551,.094,grey,M.METAL)
  }
  last=Z
 }
 f.box(622.069,1.799,266.108,2.341,3.329,.364,oxide,M.CLAP,31)
 f.box(618.194,1.771,266.354,8.376,3.374,.088,oxide,M.CLAP,31)
 f.box(618.192,3.488,266.354,8.546,.086,.204,shadow,M.METAL)
 const q=f.sub(618.205,266.416),a=f.sub(614.042,240.003,h)
 slider(q,l,.97,1.752,0,2.033,.839,3,paint,.266,0x8d9189)
 fluting(q.sub(-4.046,0),l,3.374,.34)
 if(l)for(let k=0;k<5;k++)for(let j=0;j<4;j++){
  q.front(-3.688+k*.214,1.042+.202*j,.045,.201,.185,0x9dafb1,M.GLASS)
  a.front(24.987+k*.214,1.042+.202*j,.045,.201,.185,0xb2bbbb,M.GLASS)
 }
 for(let i=0;i<7;i++){
  const j=(i+.5)*len/7-len*.5-.253
  slider(a,l,j-.842,1.55,0,2.667,1.288,3,trim,.34,0x758785)
  slider(a,l,j+1.541,2.222,0,.874,.576,2,trim,0,0xa3a2a1)
 }
 const rear=f.sub(622.447,212.852,pi)
 rear.box(0,1.721,0,16.912,3.239,.128,oxide,M.CLAP,31)
 rear.box(0,3.39,0,17.012,.116,.201,grey,M.METAL)
 slider(rear,l,.466,2.051,.071,1.603,.455,2,trim)
 fluting(rear.sub(-8.053,0),l,3.302,.711)
 fluting(rear.sub(1.834,0),l,3.266,.241)
}
export function klay(b,r,l,nav){
 const f=new Frame(b),q=f.sub(x0,z0,-h)
 if(nav){
  for(let [x,z,a,k] of klayCars){
   const [L,W]=specs[k]
   nav.rect(f.sub(x,z,a),0,0,L-.095,W-.057,.091)
  }
  nav.rect(f,626.89,268.728,7.881,3.384,.027)
  nav.rect(f,625.774,270.729,2.958,.812,.063)
  nav.rect(f,627.725,213.083,6.219,.438)
  for(let i of noses){
   let [x,,z]=q.p(i*pitch,0,4.511)
   nav.rect(q,i*pitch,2.271,unit,4.542,.03)
   nav.disc(x,z,unit*.5)
  }
  return
 }
 const asp=0x787368
 f.flat(633.642,.144,243.716,5.419,60.804,asp,M.ROAD)
 f.flat(627.852,.147,240.21,6.383,54.587,grey,M.CONCRETE)
 f.flat(627.799,.141,269.314,6.471,3.92,grey,M.CONCRETE)
 f.flat(633.709,.148,272.818,5.684,2.632,grey,M.CONCRETE)
 f.flat(627.879,.139,271.833,6.189,1.262,asp,M.ROAD)
 if(l){
  for(let j=0;j<7;j++){
   let p=q.sub(pitch*(j+.5),0)
   p.flat(.04,.154,2.947,.025,5.541,0x534e44)
   p.box(.542,.22,.027,2.851,.146,.083,grey,M.CONCRETE,29)
   p.box(0,2.484,.093,.56,.233,.186,grey,M.METAL,29)
   p.front(0,2.484,.194,.409,.106,iron)
   if(l>1)for(let i=-1;i<=1;i++)p.front(0,2.485+i*.032,.198,.406,.009,grey)
  }
  if(l===2){
   pots(q.sub(4.592,.316),-.064,.02,rng(555),2,.851)
   pots(q.sub(45.679,.345),-.029,.062,rng(556),2,.922)
  }
 }
 cap(q,l)
 west(f,l)
 gate(f,l)
 for(let i of noses)toll(q.sub(i*pitch,0),l,i)
 border(f.sub(617.871,267.156),l,7.774,1.371,1.089,0x485e37,0,303,true)
 if(l){
  const a=rng(595)
  for(let j=0;j<5;j++)bush(f,616.148+1.507*j,.098,267.714+.133*a(),.608,.949+.161*a(),green,a,l,0)
  for(let j=0;j<4;j++)bush(f,621.64+.513*j,.108,268.678,.645,1.031+.518*a(),green,a,l,0)
 }
}

