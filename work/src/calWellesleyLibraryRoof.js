// The reading room and the stacks cross under two unequal tile gables.
// Carry the four roof valleys down to the same eave. The long white
// plaster soffit is left exposed between the timber purlins and ties.
import {M,pi,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {iron,plaster,wood} from './calWellesleyLibraryCasements.js'
import {half,across,north,south,east,west,lanterns} from './calWellesleyLibraryPlan.js'

const mud=0xb65b39,terracotta=0xba6342,shade=0x6a342a
const ridge=5.081,peak=4.769,low=3.666,a=3.998,b=3.632
const along=(ridge-low)/a,out=(peak-low)/b,hub=(ridge-peak)/along
const front=south+.439,rear=north-.537,end=east+.438,start=west-.134
export function tilePlane(q,points,y,c=terracotta,white=plaster,t=.154){
 facet(q,points,y,c,M.TILE)
 const down=(x,z)=>q.p(x,y(x,z)-t,z)
 // The points may be clockwise or counterclockwise under mirroring.
 const area=(points[2]-points[0])*(points[5]-points[1])-(points[4]-points[0])*(points[3]-points[1])
 const p=[]
 for(let i=0;i<points.length;i+=2)p.push(down(points[i],points[i+1]))
 if(area<0)p.reverse()
 for(let i=2;i<p.length;i++)q.b.tri(p[0],p[i-1],p[i],white,M.STUCCO)
}
function cap(q,l,P,Q,W=.099,c=mud){
 q.pipe(P,Q,W,c,M.TILE,W,l===2?9:6,true)
}
// Individual cut tails cast the broken row of shadows under the tiles.
export function barrel(q,l,w,y,pitch,c=mud){
 q.box(0,y-.073,-.067,w,.129,.124,shade,M.PLANK,47)
 if(!l)return
 const n=Math.round(w/.202),d=w/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*d
  q.pipe([x,y-.029,.018],[x,y+pitch*.298-.017,-.298],.078,
   tint(c,1.016-.05*(i%4)),M.TILE,.079,6,'start')
  if(l===2){
   q.pipe([x,y-.031,.021],[x,y-.031,.035],.054,0x502d27,M.MATTE,.054,6,'end')
   if(i%3===1)q.box(x,y-.213,-.236,.088,.132,.351,wood,M.PLANK,45)
  }
 }
}
// The upper chord follows the roof slope. The tie rods turn down to a
// small collar at the lower chord, then up to the next plaster panel.
function truss(q,l,w,h,pitch,strap=true){
 const heel=h-w*pitch-.207,Y=heel-.038
 for(let s of [-1,1]){
  q.beam([0,h-.207,0],[w*s,heel,0],.142,.167+s*.003,wood,M.PLANK)
  q.box(s*(w-.014),heel-.142,0,.226,.201,.202,0x583b2f,M.PLANK,47)
  if(!strap)continue
  q.pipe([s*w,Y,0],[s*w*.422,h-.416-w*pitch*.422,0],.017,iron,M.METAL,.017,6)
  q.pipe([s*w*.422,h-.412-w*pitch*.422,0],[0,Y-.008,0],.016,iron,M.METAL,.016,6)
  if(l===2){
   q.box(s*w*.422,h-.341-w*pitch*.422,0,.128,.222,.188,iron,M.METAL)
   q.pipe([s*w*.422,Y,0],[s*w*.422,h-.416-w*pitch*.422,0],.012,iron,M.METAL,.012,6)
   q.ball(s*(w-.087),Y,.074,.054,0x907350,M.METAL)
  }
 }
 if(!strap)return
 q.pipe([-w,Y,0],[w,Y,0],.023,iron,M.METAL,.023,8)
 q.pipe([0,Y-.067,0],[0,h-.321,0],.021,iron,M.METAL,.021,8)
 q.box(0,Y-.018,0,.119,.125,.085,iron,M.METAL)
 q.box(0,h-.296,0,.224,.249,.203,iron,M.METAL)
}
function shell(q,l){
 for(let s of [-1,1]){
  let X=a*s
  for(let sign of [-1,1]){
   let Z=b*sign,t=sign>0?front:rear
   tilePlane(q,[0,0,hub*s,0,X,Z,X,t,0,t],x=>ridge-s*x*along)
   q.beam([0,ridge-.212,0],[X,low-.237,Z],.071,.072,wood,M.PLANK)
   const e=q.sub(0,t,sign>0?0:pi)
   const drop=x=>ridge-Math.abs(x)*along
   e.beam([0,ridge-.066,-.032],[X,drop(X)-.066,-.032],.137,.148,0x7a4935,M.PLANK)
   cap(e,l,[0,ridge+.016,-.054],[X,drop(X)+.016,-.054],.083)
   const run=q.sub(X,(Z+t)*.5,s>0?-pi/2:pi/2)
   barrel(run,l,Math.abs(t-Z),low,along)
  }
  let Z=b*s
  for(let side of [-1,1]){
   let X=a*side,outer=side>0?end:start
   tilePlane(q,[hub*side,0,outer,0,outer,Z,X,Z],(x,z)=>peak-s*z*out,0xb05b3a)
   const run=q.sub((X+outer)*.5,Z,s>0?0:pi)
   barrel(run,l,Math.abs(outer-X),low,out)
   q.beam([hub*side,ridge-.486,0],[X,low-.173,Z],.119,.146,wood,M.PLANK)
  }
  const r=q.sub(end,0,-pi/2)
  r.beam([0,peak-.069,-.049],[Z,low-.069,-.049],.144,.149,0x714730,M.PLANK)
  cap(r,l,[0,peak+.013,-.054],[Z,low+.013,-.054],.084)
  cap(q,l,[s*hub,peak+.03,0],[s<0?start:end,peak+.03,0])
 }
 cap(q,l,[0,ridge+.033,rear],[0,ridge+.033,front],.113)
}
function lantern(q,l,height){
 const dark=0x4a392a,glow=0xffe6bb
 q.pole(0,0,.243,height-.221,.013,dark,M.METAL,.015,7)
 q.pole(0,0,.223,.075,.163,dark,M.METAL,.045,8)
 q.pole(0,0,-.157,.383,.134,glow,M.GLOW,.15,8)
 q.pole(0,0,-.153,.022,.149,dark,M.METAL,.15,8)
 if(l===2){
  q.pole(0,0,-.183,.031,.074,0x957450,M.METAL,.146,8)
  q.ball(0,-.188,0,.027,dark,M.METAL)
  for(let i=0;i<4;i++){
   const p=q.sub(0,0,i*pi/2+.396)
   p.pipe([0,-.141,.135],[0,.231,.151],.009,dark,M.METAL,.009,4)
  }
 }
}
export function roof(q,l){
 shell(q,l)
 if(!l)return
 for(let z of [-8.975,-6.159,-3.342,0,3.342,6.159,8.975])
  truss(q.sub(0,z),l,half,ridge,along,Math.abs(z)<8.99)
 for(let x of [4.168,6.778,9.734,-4.187,-7.428,-10.426])
  truss(q.sub(x,0,-pi/2),l,across,peak,out,x>0)
 q.box(0,ridge-.18,(front+rear)*.5,.108,.103,front-rear-.122,wood,M.PLANK)
 for(let s of [-1,1]){
  q.box(s===1?(end+hub)*.5:(start-hub)*.5,peak-.188,0,
   (s===1?end:-start)-hub,.108,.121,wood,M.PLANK)
 }
 for(let [x,z,h]of lanterns){
  const y=Math.max(ridge-Math.abs(x)*along,peak-Math.abs(z)*out)
  lantern(q.sub(x,z,0,h),l,y-.142-h)
 }
}
