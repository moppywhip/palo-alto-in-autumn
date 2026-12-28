// Shallow views into the closed branch. Model only what reads through
// the public glass, with three different scenes behind the windows.
import {M,pi,sin,tint} from './palette.js'
import {sign} from './atlas.js'
import {sides,letters} from './eastMasonry.js'
import {room} from './display.js'

const ash=0xa18463,stone=0xe5d8c5,paper=0xf9f5e8,steel=0x898989
const bronze=0x463833,navy=0x263d63,red=0xbd2432,carbon=0x303231
const metal=M.METAL,wood=M.MAPLE
export function logo(f,l,x,y,z){
 const q=f.sub(x,z),c=0xd12835
 q.box(-1.156,y+.054,0,1.116,.741,.126,c,metal)
 for(let [u,tone] of [[.067,c],[-.063,0x8d1c26]])
  q.b.tri(q.p(-1.714,y-.311,u),q.p(-1.156,y-.529,u),q.p(-.598,y-.311,u),tone,metal,[-q.v,0,q.u])
 for(let s of sides){
  q.beam([-1.156,y-.508,.004],[-1.156+s*.55,y-.293,.004],.044,.125,c,metal)
  if(l)q.front(-1.156+s*.544,y+.073,.066,.008,.692,0xf16c66,metal)
 }
 sign(q,-1.156,y+.072,.073,.951,.598,'us',paper,'Sans',850,-3,true,true)
 letters(q,.578,y+.084,.026,2.244,.747,'bank',0xf4f4f0,'Sans',854,-5,true)
 if(!l)return
 for(let dx of [-1.202,.107,1.363])q.pipe([dx,y,-z],[dx,y,-.009],.044,bronze,metal,.045,7)
}
export function placard(f,l,x){
 const p=f.sub(x,.073)
 p.box(0,1.662,.012,.429,.526,.118,bronze,metal,29)
 p.front(0,1.662,.073,.396,.496,paper)
 p.front(0,1.847,.075,.392,.117,navy)
 p.front(0,1.784,.078,.389,.018,red)
 if(!l)return
 sign(p,0,1.849,.082,.266,.073,'us bank',paper,'Sans',779,-3)
 sign(p,0,1.703,.079,.262,.042,'LOBBY HOURS',navy,'Sans',733,3)
 if(l===1)return
 for(let [j,label] of ['Mon – Fri   9 – 5','Sat   Closed','Sun   Closed'].entries())
  sign(p,0,1.611-j*.064,.081,.264,.032,label,navy,'Sans',508,1)
 for(let s of sides)for(let k of sides)p.disk(.18*s,1.658+k*.226,.083,.005,.005,steel,metal,6)
}
// Street prop behind a deep brick arch. The display is a static greeting.
export function walkup(p,l){
 p.front(0,1.341,-.044,1.586,2.389,bronze,metal)
 p.box(0,1.29,.029,1.156,2.218,.129,navy,metal)
 p.box(0,1.17,.114,.97,1.782,.091,steel,metal)
 p.box(0,1.297,.154,.89,1.121,.118,0x606466,metal)
 p.box(-.046,1.478,.215,.623,.481,.118,0x192536,metal)
 p.front(-.046,1.477,.277,.538,.401,0x2d537f,M.GLOW)
 p.box(0,1.012,.237,.886,.153,.251,0x393e43,metal)
 sign(p,0,2.215,.099,.539,.166,'ATM',paper,'Sans',784,6,true)
 if(!l)return
 for(let s of sides){
  const v=p.sub(s*.61,.017)
  v.box(0,1.176,.012,.08,2.027,.104,bronze,metal)
  v.box(-s*.109,1.285,.214,.067,1.143,.046,0x41454b,metal)
 }
 sign(p,-.046,1.489,.282,.377,.119,'us bank',paper,'Sans',770,-2,true)
 p.front(-.046,1.375,.28,.531,.028,red,metal)
 p.box(.344,1.427,.229,.12,.095,.048,0x252a2a,metal)
 p.front(.344,1.437,.255,.078,.013,0x6fa56a,M.GLOW)
 p.box(0,.793,.173,.74,.134,.161,0x383f43,metal)
 p.front(0,.814,.256,.441,.036,carbon)
 p.box(0,.402,.179,.854,.214,.058,tint(steel,.884),metal)
 if(l!==2)return
 p.front(0,1.787,.217,.828,.026,red)
 p.box(-.119,1.09,.277,.219,.031,.147,carbon)
 for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)p.box(-.118+i*.06,1.108,.277+j*.04,.051,.014,.028,0x929b9c,metal)
 for(let s of sides)p.box(-.119+s*.119,1.131,.277,.031,.092,.198,0x3d4144,metal)
}
function armchair(f,l,tone){
 f.box(0,.527,0,.529,.148,.527,tone,M.FABRIC)
 f.box(0,.768,-.233,.527,.469,.101,tint(tone,1.117),M.FABRIC)
 f.pole(0,0,.167,.362,.039,steel,metal)
 if(!l)return
 f.pole(0,0,.169,.044,.243,steel,metal,.202,8)
 for(let s of sides){
  f.box(.268*s,.654,.045,.065,.158,.438,tone,M.FABRIC)
  f.box(.269*s,.741,.039,.072,.031,.438,ash,wood)
 }
}
function workspace(f,l,mirror){
 const s=mirror?-1:1
 f.box(0,.911,0,1.822,.061,.891,ash,wood)
 f.box(.077*s,.539,.308,1.633,.651,.061,0x79543d,wood)
 for(let a of sides){
  f.box(a*.811,.538,0,.084,.728,.813,ash,wood)
  armchair(f.sub(a*.411,1.08,pi+a*.183),l,0x42566c)
 }
 if(!l)return
 armchair(f.sub(.179*s,-.955,.097),l,0x413f3f)
 const k=f.sub(.522*s,-.137,.106*s)
 k.box(0,.954,0,.219,.023,.127,carbon)
 k.box(0,1.024,.016,.064,.227,.023,carbon)
 k.box(0,1.229,.007,.511,.314,.047,carbon)
 k.box(0,1.227,.041,.199,.137,.024,0x43464b,metal)
 f.box(-s*.341,.95,.157,.317,.014,.198,0x597287,M.FABRIC)
 f.flat(-s*.362,.958,.151,.264,.161,paper)
 f.pipe([-.43*s,.966,.219],[-.296*s,.966,.248],.006,navy,metal)
}
function poster(p,tone,title){
 p.box(0,1.827,.049,.903,1.272,.071,0x796a5f,metal)
 p.front(0,1.827,.087,.829,1.197,paper)
 p.front(0,1.932,.089,.744,.813,tone)
 p.disk(-.173,2.119,.093,.123,.123,0xf5c479,0,17)
 for(let a of [0,1])p.front(0,1.402-a*.042,.093,.632,.018,0x606b75)
 sign(p,0,1.672,.096,.647,.098,title,paper,'Sans',689,2)
}
function planter(f,l){
 f.pole(0,0,.163,.501,.164,0x92765b,M.STONE,.223,10)
 f.pole(0,0,.659,.019,.186,0x342d24)
 const k=l===1?6:11
 for(let i=0;i<k;i++){
  let p=f.sub(0,0,2.41*i),height=1.07+.56*sin(i*5.82)**2
  const tip=[.118,height,0]
  p.pipe([0,.663,0],tip,.012,0x4b592b,M.MATTE,.007,4,false)
  p.b.quad(p.p(...tip),p.p(.286,height+.084,-.076),p.p(.472,height-.036,0),p.p(.311,height+.092,.079),
   i%2?0x536f33:0x364f2e,M.MATTE,[0,1,0])
 }
}
export function branchRoom(f,l,kind){
 const w=7.852,d=5.897,t=3.468
 room(f,w,t,d,kind===1?0xbfaf96:0xd6c7b0,0x806d5e,0xffead0,.168,.051)
 const mat=kind===2?0x323a43:0x394554
 f.flat(0,.17,-2.035,kind===2?5.972:2.317,3.14,mat,M.FABRIC)
 if(!l)return
 for(let i of [-2.468,0,2.468])for(let v of [-1.143,-3.235,-5.019]){
  f.box(i,t-.031,v,1.065,.064,.493,0x827a70,metal,47)
  f.box(i,t-.068,v,.984,.021,.382,0xf3ddc3,M.GLOW,47)
 }
 f.box(.014,1.83,-5.907,3.894,3.344,.126,kind===2?0x7d573d:navy,kind===2?wood:M.MATTE,29)
 if(kind===2){
  for(let a of sides)workspace(f.sub(a*1.707,-2.911,a*.093),l,a<0)
  for(let s of sides)poster(f.sub(s*1.014,-5.832),s<0?0x8c4443:0x4c7584,s<0?'Business':'Wealth')
  for(let s of sides)planter(f.sub(s*3.369,-.619),l)
  return
 }
 sign(f,0,2.316,-5.832,1.927,.451,'us bank',paper,'Sans',777,-1)
 if(!kind){
  f.box(.198,.762,-4.582,3.057,1.128,.817,ash,wood)
  f.box(.198,1.317,-4.578,3.167,.05,.941,stone,M.STONE)
  f.front(.198,.71,-4.17,2.819,.728,0xe2d6c3,wood)
  for(let s of sides)for(let j of [-1,1])
   armchair(f.sub(2.832*s,-2.017+.456*j,s*(pi/2+.17*j)),l,s<0?0x49627a:0x4b5053)
  planter(f.sub(-2.395,-3.675),l)
  planter(f.sub(2.231,-4.338),l)
 }else{
  workspace(f.sub(-1.269,-3.177,.223),l,true)
  for(let x of [1.756,2.565])armchair(f.sub(x,-3.236,.148),l,0x51698b)
  planter(f.sub(-2.997,-.97),l)
 }
 for(let s of sides){
  const q=f.sub(s*(w/2-.002),-3.14,s*pi/2)
  poster(q,s===-1?0x9b4a3c:0x29627d,s===-1?'Home loans':'Savings')
 }
}
