// 642 Webster. White balcony turned above the lower porch. The wider
// upper and lower pairs of shuttered sash line up under the right gable.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {skin,border,pave,landing,pair} from './eastHomeParts.js'
import {sash,spindles,lathe,profile} from './carpentry.js'
import {sconce,hipped,transomDoor,downspout,course} from './woodwork.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,yaw=-1.53762
const ochre=0xb4a495,dark=0x4c4a44,clap=0xc6b7a4,porcelain=0xf6f2df
const roof=0x5b5e60,trim=0xf0ece0,teal=0x3d5153,iron=0x38332f
const glass=0x98a7a5,red=0x804938,grey=0xb4ab9c,plum=0x8d3f3b
const porch=.744
function shutters(q,l,x,y,z,w,t,c=teal){
 sash(q,x,y,z,w,t,w>1.46?2:1,trim,l,3,glass)
 const p=q.sub(x,z,0,y)
 for(let s of pair){
  const d=w>1.46?.448:.317
  const f=p.sub((w/2+d/2+.124)*s,.036)
  f.box(0,0,.025,d,t+.121,.097,c,M.PLANK,31)
  if(l){
   for(let a of pair)f.box(a*(d*.5-.027),0,.077,.045,t+.103,.059,c,M.PLANK,29)
   for(let y of [-.5*t,-.068,.5*t])f.box(0,y,.071,d-.049,.083,.049,tint(c,.889),M.PLANK,31)
   if(l>1)for(let k=1;k<22;k++){
    const u=t*(k/22-.5)
    if(Math.abs(u+.068)>.081)f.front(0,u,.086,d-.094,.032,tint(c,.734),M.PLANK)
   }
  }
 }
 p.box(0,t*.5+.137,.095,w+.249,.057,.211,trim,M.PLANK)
 p.box(0,-t*.5-.122,.064,w+.127,.057,.129,tint(trim,.861),M.PLANK)
}
function squarePost(p,l,x,y,z,t){
 const height=t-y
 p.box(x,(t+y)/2,z,.154,height,.154,trim,M.PLANK,31)
 for(let k of [y+.04,y+.386,t-.052]){
  p.box(x,k,z,.215,.071,.208,porcelain,M.PLANK)
  if(l)p.box(x,k+.049,z,.187,.04,.186,trim,M.PLANK)
 }
 if(l)p.box(x,y+.21,z,.195,.348,.198,trim,M.PLANK,31)
}
function rail(p,l,x,z,y,w){
 spindles(p,x,z,y,w,.798,trim,l,false)
 p.box(x,y+.809,z,w+.116,.046,.153,porcelain,M.PLANK)
 for(let s of pair){
  const t=x+s*w*.5
  squarePost(p,l,t,y,z,y+.891)
  p.box(t,y+.944,z,.185,.076,.193,trim,M.PLANK)
  if(l>1)p.ball(t,y+1.022,z,.067,trim,M.PLANK,.086,.067,7)
 }
}
function stoop(q,l){
 q.box(-2.339,.396,-.785,4.541,.676,1.782,ochre,M.CLAP,31)
 q.box(-2.347,porch-.048,-.773,4.593,.096,1.856,porcelain,M.PLANK)
 q.box(-2.342,3.363,-.786,4.791,.27,1.974,trim,M.PLANK)
 q.box(-2.352,3.514,-.778,4.875,.092,2.021,porcelain,M.PLANK)
 q.box(-2.362,3.557,-.778,4.729,.054,1.911,grey,M.ROOF,31)
 for(let x of [-4.432,-.211])lathe(q,x,-.044,porch,2.532,.132,trim,l,false)
 spindles(q,-3.24,-.036,porch,2.171,.858,trim,l,true)
 spindles(q.sub(-4.418,-.863,h),0,0,porch,1.582,.858,trim,l,true)
 rail(q,l,-2.286,-.046,3.566,4.408)
 spindles(q.sub(-4.462,-.871,h),0,0,3.577,1.69,.797,porcelain,l,false)
 const door=q.sub(-1.138,-1.651)
 transomDoor(door,0,porch,red,trim,l,3)
 sconce(door,-.838,2.393,.098,l)
 door.box(-.835,1.861,.084,.433,.181,.135,iron,M.METAL,31)
 sign(door,-.835,1.858,.155,.354,.128,'642',porcelain,'Sans',557,2)
 sash(q,-3.371,2.004,-1.652,1.212,1.397,1,trim,l,1)
 sash(q,-3.014,4.992,-1.655,1.551,1.273,2,trim,l,3)
 q.box(-1.109,4.597,-1.583,1.048,2.105,.148,trim,M.PLANK)
 q.front(-1.109,4.633,-1.501,.849,1.871,glass,M.WINDOW,[0,0,1,1])
 if(l){
  q.box(-1.11,4.561,-1.479,.841,.054,.059,trim,M.PLANK)
  q.box(-1.11,4.667,-1.481,.036,1.881,.062,trim,M.PLANK)
  q.box(-.791,4.535,-1.439,.049,.166,.072,0xb79d61,M.METAL)
  q.flat(-1.134,porch+.005,-1.112,.831,.553,0x806e5a,M.FABRIC)
  pots(q.sub(-2.662,-.633),0,.03,rng(642),l,.619,0xf4d6bf,porch)
 }
 landing(q.sub(-1.135,.139),l,1.852,1.349,porch,4,grey)
 pave(q.sub(-1.128,1.457),1.897,.671,.143,0xae9e88)
}
function wings(q,l){
 skin(q,-.481,-5.304,10.122,7.241,.069,6.118,clap)
 hipped(q.sub(-.38,-5.339,h),7.374,10.889,6.089,8.473,roof,trim,l,.233)
 skin(q,-.094,-9.743,8.417,4.536,.071,3.281,clap)
 hipped(q.sub(-.042,-9.818),8.77,4.916,3.304,4.921,roof,trim,l,.301)
 skin(q,2.252,-2.345,4.599,4.674,.083,6.113,clap)
 profile(q.sub(2.247,0),[[-2.493,6.089],[0,7.962],[2.499,6.089]],5.184,roof,clap,trim,l,M.CLAP,M.ROOF,.237)
 shutters(q,l,2.252,2.028,0,1.81,1.518)
 shutters(q,l,2.252,4.966,0,1.867,1.403)
 q.box(2.253,6.139,.109,4.771,.129,.224,trim,M.PLANK)
 q.box(2.253,6.046,.077,4.672,.067,.154,porcelain,M.PLANK)
 q.box(2.254,6.895,.062,.834,.569,.117,trim,M.PLANK)
 q.front(2.254,6.895,.124,.688,.408,0x7e8c8b,M.WINDOW,[0,0,1,1])
 q.box(2.254,6.891,.131,.033,.471,.068,porcelain,M.PLANK,29)
 for(let x of [-.019,4.516]){
  q.box(x,3.396,.037,.123,5.359,.118,trim,M.PLANK)
  q.box(x,3.455,.063,.17,.043,.161,trim,M.PLANK)
 }
 q.box(2.276,.725,.034,4.625,.134,.122,trim,M.PLANK)
 q.box(2.277,.38,.024,4.678,.547,.098,ochre,M.STUCCO)
 for(let x of [1.117,3.497]){
  q.front(x,.411,.078,.472,.134,dark)
  if(l)for(let j=0;j<4;j++)q.front(x,.366+j*.031,.083,.448,.012,grey)
 }
 q.box(2.253,3.46,.037,4.635,.106,.133,porcelain,M.PLANK)
 course(q,2.283,.009,4.501,.813,6.108,clap,l,.149)
 const a=q.sub(-5.553,-5.273,h),b=q.sub(4.588,-5.264,-h)
 for(let p of [a,b]){
  for(let y of [2.093,4.859])for(let s of pair)sash(p,s*1.647,y,.007,1.275,1.434,1,trim,l,1)
  for(let y of [.738,3.444,6.123])p.box(0,y,.037,7.195,.103,.147,trim,M.PLANK)
  downspout(p,-3.26,.064,6.117,tint(trim,.827),l,.166)
 }
 const rear=q.sub(-.199,-12.038,pi)
 for(let s of pair)sash(rear,s*2.168,2.037,.018,1.664,1.289,2,trim,l,2)
 transomDoor(rear,0,.552,teal,trim,l,2)
 landing(rear.sub(0,.028),l,1.493,1.025,.557,3,grey)
}
export function webster642(b,r,l,nav){
 const f=new Frame(b),q=f.sub(672.451,233.43,yaw)
 if(nav){
  nav.rect(q,-1.128,.819,1.849,1.428,.067)
  return
 }
 wings(q,l)
 stoop(q,l)
 border(q.sub(2.242,.679),l,4.641,1.31,.547,0x50633b,0,642,true)
 border(q.sub(-3.284,.711),l,2.381,1.286,.761,0x4f6334,0,643)
 border(q.sub(-5.148,-2.016,h),l,5.293,.846,.913,0x566236,0xefa299,643)
 pave(f.sub(656.446,240.504,-h),2.871,18.146,.137,0xb1a594)
 f.flat(659.628,.131,238.934,6.251,2.732,0x967f68,M.GRAVEL)
 if(l){
  const R=rng(642)
  for(let i=0;i<12;i++)bush(q,.146+i*.367,.119,.988+.074*R(),.341,.411+R()*.258,0x617537,R,l,i%4?0:plum)
  for(let i=0;i<7;i++)tuft(q,-4.423+.316*i,.112,1.367+.034*R(),.354,.362,0x778347,R)
 }
}
export function carriage642(b,r,l,nav){
 const q=new Frame(b,656.667,239.148,yaw)
 if(nav)return
 skin(q,0,-2.808,5.121,5.62,.093,2.48,clap)
 profile(q,[[-2.787,2.423],[0,3.877],[2.787,2.423]],5.694,roof,clap,trim,l,M.CLAP,M.ROOF,.092)
 q.box(0,1.198,.043,4.681,2.151,.091,dark,M.PLANK,31)
 q.box(0,1.175,.086,4.611,2.054,.113,trim,M.PLANK,31)
 if(l)for(let j=0;j<5;j++)for(let k=0;k<8;k++){
  const x=(k-3.5)*.553,y=.387+j*.393
  q.front(x,y,.149,.503,.31,j===4?dark:0xcac6b7,M.PLANK)
  if(j<4&&l===2)q.front(x,y,.155,.452,.247,trim,M.PLANK)
 }
}

