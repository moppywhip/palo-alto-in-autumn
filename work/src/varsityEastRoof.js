// The three reliefs above the west end of El Prado are visible from
// the hotel side. Attach the Spanish tiles to the measured high eaves
// and carry the three barrel profiles all the way to the service lane.
import {M,pi,cos,sin,TAU,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {iron,silver} from './millwork.js'
import {sign} from './atlas.js'
import {cart} from './eastHomeParts.js'
import {west460 as start,end464,east460 as end,front460 as face,rear460 as back,laneCarts} from './university460Plan.js'

import {end472} from './university468Plan.js'
const cream=0xe8d8bd,clay=0x9b593a,caramel=0xae8152,metal=M.METAL
const brown=0x785337,brass=0x846747,steel=0xbebbb1,zinc=0x8a8880,black=0x39362f
const sides=[-1,1]
const roof=[
 [start,5.616],[441.757,5.659],[443.311,6.202],[444.862,6.744],[445.556,6.81],
 [446.345,6.708],[447.11,6.433],[448.709,5.837],[449.897,5.579],[450.763,5.641],
 [452.312,6.067],[453.499,6.434],[454.619,6.718],[455.48,6.544],[456.176,6.347],
 [457.509,5.936],[458.258,5.729],[459.136,5.638],[460.612,5.981],[461.272,6.059],
 [462.002,5.935],[end,5.666]
]
function cambered(q,l){
 const b=q.b,d=16.337,R=rng(4601927)
 for(let i=0;i<roof.length-1;i++){
  const [x,y]=roof[i],[X,Y]=roof[i+1]
  b.quad([x,y,back],[X,Y,back],[X,Y+.125,d],[x,y+.125,d],tint(0xa3998d,R.b(.965,1.033)),M.ROOF)
  b.quad([x,5.136,back],[X,5.136,back],[X,Y,back],[x,y,back],cream,M.STUCCO)
  b.quad([X,5.172,d],[x,5.172,d],[x,y+.125,d],[X,Y+.125,d],cream,M.STUCCO)
  q.beam([x,y,back],[X,Y,back],.147,.081,caramel,metal)
  if(l)q.beam([x,y+.031,back+.021],[X,Y+.031,back+.021],.071,.181,steel,metal)
 }
 for(let [x,s]of [[start+.004,1],[end,-1]]){
  const a=new Frame(b,x,(face+back)/2,s*pi/2)
  a.front(0,2.824,0,back-face,5.961,cream,M.STUCCO)
 }
 // Light wells and the service plant sit on both sides of the ridges.
 for(let [x,z,y,w,d]of [
  [442.741,18.742,7.066,1.192,1.436],[447.332,18.591,7.442,1.024,1.524],
  [452.149,18.539,7.217,1.285,1.396],[456.872,18.556,7.133,.984,1.412],
  [460.227,18.637,6.445,1.121,.988],[442.952,23.134,7.059,1.486,1.821],
  [447.247,22.071,7.56,1.216,1.598],[451.864,22.019,7.171,1.119,1.292],
  [460.664,22.044,7.113,1.123,1.254]
 ]){
  const u=q.sub(x,z,0,y)
  u.box(0,-.788,0,w,1.426,d,0xbeb5a7,metal,31)
  u.box(0,-.078,0,w+.074,.066,d+.076,steel,metal)
  if(z<20){
   for(let s of sides){
    const h=d*.5,a=w*.5*s
    b.quad(u.p(0,.099,h),u.p(a,-.044,h),u.p(a,-.044,-h),u.p(0,.099,-h),0xe0ddd4,M.GLASS,[s*.118,.989,0])
    if(l)for(let J of [-h,0,h])u.beam([0,.121,J],[a,-.021,J],.031,.031,steel,metal)
   }
   u.box(0,.126,0,.053,.025,d+.063,zinc,metal)
  }else{
   u.pole(0,0,-.055,.111,.428,zinc,metal,.417,14)
   if(l){
    u.pole(0,0,.039,.031,.389,black,metal,.391,16)
    for(let i=0;i<7;i++){
     const a=i*TAU/7
     u.beam([0,.081,0],[.421*cos(a),.081,.421*sin(a)],.033,.016,steel,metal)
    }
    u.pole(0,0,.07,.034,.072,zinc,metal,.057,12)
   }
  }
 }
}
function tiled(q,l){
 const b=q.b,R=rng(460470),ridge=14.093,d=17.127
 for(let [x,X,y,Y]of [[start,end464,5.869,7.071],[end464,end472,6.283,7.428]]){
  const a=x===start?11.031:11.087,m=(X+x)/2
  const f=q.sub(m,face,pi)
  b.quad([X,y,a],[x,y,a],[x,Y,ridge],[X,Y,ridge],clay,M.TILE)
  b.quad([x,y,d],[X,y,d],[X,Y,ridge],[x,Y,ridge],0xb76d4a,M.TILE)
  b.quad([x,5.079,d],[X,5.079,d],[X,y,d],[x,y,d],cream,M.STUCCO)
  for(let s of sides){
   const u=s>0?X:x+.003
   b.tri([u,y,a],[u,Y,ridge],[u,y,d],caramel,M.STUCCO,[s,0,0])
   b.quad([u,5.09,face],[u,y,face],[u,y,d],[u,5.09,d],cream,M.STUCCO,[s,0,0])
  }
  f.box(0,y-.046,.332,X-x,.116,.787,0x67432e,M.PLANK)
  q.pipe([x,Y+.097,ridge],[X,Y+.097,ridge],.132,clay,M.TILE,.122,9)
  if(!l)continue
  const count=Math.round((X-x)/.202)
  for(let i=0;i<count;i++){
   const v=x+(X-x)*(i+.5)/count,c=tint(clay,R.b(.776,1.165))
   q.pipe([v,y-.001,a-.044],[v,Y+.029,ridge],.066,c,M.STUCCO,.078,7)
   q.pipe([v,y-.01,d+.048],[v,Y+.032,ridge],.071,tint(clay,R.b(.83,1.174)),M.STUCCO,.078,7)
   if(l===2)q.pipe([v,y+.003,a-.051],[v,y+.005,a-.042],.046,0x422619,M.METAL,.046,7)
   if(i%2===1)f.box(m-v,y-.149,.304,.126,.144,.627,0x69452e,M.PLANK)
  }
  if(l===2){
   const n=Math.round((X-x)/2.794)
   for(let i=0;i<=n;i++){
    const u=(X-x-.531)*(i/n-.5)
    f.box(u,y-.333,.143,.198,.632,.221,brown,M.PLANK)
    f.beam([u,y-.588,.116],[u,y-.125,.581],.171,.146,brown,M.PLANK)
    f.box(u,y-.217,.308,.199,.148,.604,brown,M.PLANK)
   }
  }
 }
 // The return over CaliPhonia turns its ridge at right angles.
 const x=end472+.004,X=end,m=(x+X)*.5,Y=8.121,y=7.272
 b.quad([x,5.104,d],[X,5.104,d],[X,y,d],[x,y,d],cream,M.STUCCO)
 b.tri([x,y,d],[X,y,d],[m,Y,d],cream,M.STUCCO)
 for(let s of sides){
  const u=s>0?X:x
  b.quad([u,5.143,face],[u,y,face],[u,y,d],[u,5.143,d],cream,M.STUCCO,[s,0,0])
  b.quad([u,y,d],[m,Y,d],[m,Y,face-.288],[u,y,face-.288],clay,M.TILE,[s*.327,.942,0])
  if(l)for(let i=0;i<12;i++){
   const a=(i+.5)/12,v=u+(m-u)*a,h=y+(Y-y)*a
   q.pipe([v,h,face-.34],[v,h+.03,d+.035],.066,tint(clay,R.b(.812,1.162)),M.STUCCO,.076,7)
  }
 }
 q.pipe([m,Y+.044,face-.392],[m,Y+.049,d+.131],.116,clay,M.TILE,.124,9)
}
function laneDoor(p,l,num,c){
 p.box(0,1.241,.028,1.207,2.287,.114,brown,M.PLANK,29)
 p.box(0,1.179,.084,1.056,2.094,.069,c,metal,29)
 p.box(0,.207,.126,1.035,.109,.028,steel,metal)
 if(!l)return
 p.box(0,1.964,.132,.466,.174,.024,black,metal,29)
 sign(p,0,1.959,.149,.417,.132,String(num),0xffeece,'Sans',600,8)
 p.box(-.431,1.105,.134,.097,.276,.032,silver,metal)
 p.box(-.386,1.167,.185,.173,.027,.039,silver,metal)
 for(let y of [.418,1.298,2.097])p.pole(.543,.127,y,.119,.017,brass,metal)
 if(num>464){
  p.box(0,2.528,.066,.444,.189,.128,black,metal)
  p.box(0,2.469,.122,.355,.083,.14,0xffdd93,M.GLOW)
 }
 if(l===2&&num%8===4)for(let i=0;i<9;i++)p.box(0,.392+.046*i,.13,.632,.019,.016,0x3c4040,metal,29)
}
function alley(q,l){
 const w=end-start,u=(start+end)/2
 q.front(u,2.511,back,w,5.25,cream,M.STUCCO)
 q.box(u,.279,back+.009,w,.38,.052,0xc8b394,M.CONCRETE,29)
 q.box(u,5.127,back+.021,w,.079,.177,caramel,metal,29)
 q.flat(u,.1215,back+1.462,w,2.929,0x827d72,M.ROAD)
 for(let [x,n,c]of [[443.311,460,0x55615c],[447.212,464,0x6f6054],[451.328,468,0x594838],[456.633,472,0x785849],[460.436,476,0x443933]]){
  laneDoor(q.sub(x,back),l,n,c)
 }
 for(let [x,z,a,c]of laneCarts)cart(q.sub(x,z,a,-.019),l,c)
 // A single projecting canopy sits directly under the west skylights.
 const t=q.sub(443.974,back)
 t.b.quad(t.p(-1.721,2.272,.88),t.p(1.721,2.272,.88),t.p(1.721,2.469,0),t.p(-1.721,2.469,0),0x73726a,metal)
 t.box(0,2.25,.872,3.506,.072,.068,steel,metal)
 if(!l)return
 for(let u of [-1.619,-.018,1.6])t.beam([u,2.244,.804],[u,2.871,.061],.033,.039,brown,metal)
 for(let i=0;i<16;i++){
  const x=i*.217-1.645
  t.beam([x,2.277,.874],[x,2.476,.017],.017,.016,0x908d77,metal)
 }
 for(let x of [441.77,445.797,449.761,453.562,457.803,461.413]){
  const v=q.sub(x,back)
  v.pole(0,.092,.146,5.494,.051,0x777162,metal,.073)
  v.pole(0,.098,.159,.317,.073,iron,metal)
  for(let y of [.652,1.986,3.042,4.55,5.334])v.box(0,y,.095,.19,.041,.156,brass,metal)
 }
 for(let y of [3.21,3.292])q.pipe([start+.158,y,back+.171],[end-.031,y,back+.181],.022,black,metal,.022,6)
 for(let [i,x]of [442.819,444.746,446.152,448.523,451.102,452.883,455.458,457.054,459.391,461.191].entries()){
  const p=q.sub(x,back),h=i%3===2?1.637:3.839
  p.box(0,h+.314,.047,.633,.664,.119,zinc,metal)
  p.front(0,h+.312,.113,.557,.571,black,metal)
  if(l===2)for(let j=0;j<9;j++)p.box(.005,h+.057+j*.063,.132,.561,.023,.052,0xaca598,metal,29)
 }
}
export function varsityEastRoof(b,l){
 const q=new Frame(b)
 cambered(q,l)
 tiled(q,l)
 alley(q,l)
}
