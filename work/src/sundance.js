import {M,pi,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {fixture} from './fixture.js'
import board from '../geo/fixtures/sundanceBoard.json' with {type:'json'}
import {perimeter,ring} from './willowApproachCraft.js'
import {front,room,canopy,drawGround,walls,grade,addSite} from './sundancePlan.js'
import {gold,entry,windows,lantern} from './sundanceWindows.js'

const half=pi/2,iron=0x302f2b,cedar=0x955b38,stone=0x4e3b32
function boards(f,l,w,h){
 f.front(0,.5*h,.004,w,h,cedar,M.PLANK,[0,0,w/2,h/2])
 if(!l)return
 const r=rng(1921)
 for(let y=.275;y<h-.061;y+=.142){
  f.front(0,y,.012,w,.137,tint(0xa2704a,r.b(.936,1.068)),M.MATTE)
  f.front(0,y-.071,.014,w,.009,0x553725,M.PLANK)
 }
}
function shell(f,l){
 // A continuous dark parapet encloses the flat roof and the vents.
 f.b.poly([ring(f,room)],3.637,0x969188,M.ROOF)
 perimeter(f,room,(q,i)=>{
  const tall=i<2||i>=8
  const H=tall?4.934:3.926
  q.front(0,H*.5,-.001,q.len,H,tall?0x804f34:0x9b8472,i>8?M.BRICK:M.STUCCO)
  const inside=q.sub(0,-.123,pi)
  inside.front(0,(H+3.606)*.5,0,q.len,H-3.606,stone,M.STUCCO)
  q.box(0,H,-.056,q.len+.093,.086,.251,iron,M.METAL)
  if(!l||!tall&&q.len<2)return
  q.box(0,.341,.026,q.len,.365,.062,0x52412f,M.PLANK)
  if(tall)q.box(0,3.78,.021,q.len,.086,.146,iron,M.PLANK)
 })
 boards(f.sub(5.675,0),l,12.31,4.908)
 boards(f.sub(11.835,-5.342,-half),l,10.69,4.907)
 for(const [x,z]of [[-.48,0],[11.83,0],[-5.98,-1.567],[-10.746,-2.891]]){
  f.box(x,2.444,z,.214,4.874,.208,iron,M.PLANK)
  f.box(x,3.693,z,.317,.159,.327,iron,M.PLANK)
  if(l)for(let s=-2;s<=2;s++)f.box(x+.037*s,2.275,z+.11,.012,2.671,.015,0x161918,M.PLANK)
 }
 // Mechanical screens and the lower rear kitchen roof equipment.
 for(const [x,z,w,d]of [[6,-14.34,1.734,2.116],[3.5,-21.13,1.72,2.631],
  [-3.375,-8.419,2.52,1.823],[-7.799,-5.941,1.984,2.086],[4.042,-6.113,2.715,1.334]]){
  f.box(x,3.929,z,w,.71,d,0x9f9d8e,M.METAL)
  f.box(x,4.284,z,w+.049,.074,d+.04,0xa4a79c,M.METAL)
  if(l)f.pole(x,z,4.311,.097,.451,0x63625b,M.METAL,.45,12)
 }
 for(const [x,z,a]of [[-3.87,-19.921,pi],[9.693,-19.826,-half],[7.3,-29.197,pi]]){
  const q=f.sub(x,z,a)
  q.box(0,1.316,.031,1.324,2.428,.065,stone,M.METAL)
  q.front(0,1.327,.072,1.174,2.303,0x5c584a,M.METAL)
  if(l){
   q.box(-.421,1.212,.103,.22,.05,.133,0x93938a,M.METAL)
   lantern(q.sub(0,0,0,2.807),l)
  }
 }
}
function patio(f,l){
 const low=2.724,high=3.744
 const h=x=>x>12?low:high
 const point=(i)=>f.p(canopy[i],h(canopy[i]),canopy[i+1])
 f.b.quad(point(0),point(2),point(4),point(6),0x635744,M.ROOF)
 perimeter(f,canopy,(q,i)=>{
  if(i===3)return
  const a=canopy[2*i],c=canopy[2*i+2]
  const t=q.len*.5,b=h(a),d=h(c)
  q.b.quad(q.p(-t,.085,0),q.p(t,.085,0),q.p(t,d,0),q.p(-t,b,0),0x865637,M.PLANK)
  q.beam([-t,b,0],[t,d,0],.132,.168,iron,M.PLANK)
  if(l)for(let u=-t+.103;u<t;u+=.186){
   const y=b+(u+t)*(d-b)/q.len-.061
   q.box(u,(y+.137)*.5,.021,.023,y-.137,.038,0x69452f,M.PLANK)
  }
  if(!i)lantern(q.sub(.61,.047,0,2.143),l)
 })
 for(const z of [-2.013,-6.658,-9.413])lantern(f.sub(16.369,z,-half,2.121),l)
}
function fascia(f,l){
 const q=f.sub(5.69,.093,0,4.311)
 q.box(0,0,0,5.632,.662,.084,0x3a2c21,M.PLANK)
 q.box(0,0,.052,5.441,.594,.031,0x62452a,M.PLANK)
 sign(q,0,0,.078,5.226,.521,pic('Sundance cedar fascia',768,80,c=>{
  textFit(c,'SUNDANCE  THE  STEAKHOUSE',384,27,751,39,'Serif',700,'#ffe293',2.41)
  textFit(c,'ESTABLISHED 1974',384,64,328,19,'Serif',620,'#fbe09a',3.4)
 }),0xffffff,'Serif',700,0,true)
 const wall=f.sub(11.841,-4.053,-half,4.282)
 wall.box(0,0,.048,7.443,.823,.112,0x271f19,M.PLANK)
 sign(wall,0,0,.121,7.085,.565,'SUNDANCE',gold,'Serif',570,3.4,true,true)
 if(l)for(let x=.207;x<11.81;x+=1.673){
  f.pipe([x,4.784,.049],[x,5.136,.966],.024,iron,M.METAL)
  f.pipe([x,5.165,.937],[x,5.03,.882],.051,iron,M.METAL,.094)
  f.ball(x,5.018,.879,.076,0xffda98,M.GLOW,.03,.076,7)
 }
}
function roadside(f,l){
 // The sign reads from both directions along the footway.
 const q=f.sub(13.839,1.061,-half)
 fixture(q,l,board)
 for(const s of [0,pi]){
  const r=q.sub(0,0,s,1.774)
  if(l<2){
   sign(r,0,.543,.06,2.014,.329,'PRIME RIB',gold,'Serif',720,1.642,false,true)
   sign(r,0,.139,.06,1.548,.35,'STEAKS',gold,'Serif',720,1.642,false,true)
  }
  if(!l)continue
  sign(r,0,-.346,.061,1.32,.147,'FRESH FISH DAILY',gold,'Serif',720,1.642,false,true)
  r.disk(0,-.687,.088,.358,.132,0x7b5331,M.METAL,18)
  sign(r,0,-.687,.098,.539,.093,'Est. 1974',gold,'Serif',630,1.46)
 }
}
// Back-of-house service elevations. Keep pipes and boxes on the
// building side of the marked stalls, with clear space for doors.
function service(f,l){
 const wall=f.sub(-10.746,-8.312,half)
 for(const x of [-4.916,4.839]){
  wall.pole(x,.093,.14,4.742,.059,0x453e34,M.METAL,.059,7)
  if(l)for(const h of [.57,2.076,3.66])wall.pole(x,.093,h,.051,.074,iron,M.METAL)
 }
 for(const x of [-3.98,2.424]){
  const q=wall.sub(x,0)
  q.box(0,3.213,.091,.557,.205,.187,iron,M.METAL)
  q.box(0,3.146,.116,.494,.088,.193,0xffecb3,M.GLOW)
 }
 const q=wall.sub(-2.91,.01)
 q.box(0,1.512,.144,.631,.841,.248,0x686866,M.METAL)
 q.box(0,1.512,.286,.577,.799,.059,0x868178,M.METAL)
 for(const s of [-1,1])q.pole(s*.166,.103,.146,.951,.027,0x989589,M.METAL)
 if(!l)return
 for(let i=0;i<7;i++)q.box(0,1.303+.051*i,.321,.433,.019,.022,stone,M.METAL)
 q.pipe([0,1.923,.061],[0,2.017,.061],.028,iron,M.METAL)
 q.pipe([0,2.017,.061],[1.421,2.017,.061],.028,iron,M.METAL)
 q.pipe([1.421,2.017,.061],[1.421,4.664,.061],.028,iron,M.METAL)
 const air=f.sub(-5.981,-16.72,half)
 air.box(0,2.743,.064,1.233,.717,.139,0x504c43,M.METAL)
 for(let i=-4;i<=4;i++)air.box(0,2.743+.068*i,.143,1.154,.039,.126,0x8c867c,M.METAL)
}
function draw(b,rec,l){
 const f=front(b)
 drawGround(b,l)
 shell(f,l)
 service(f,l)
 patio(f,l)
 fascia(f,l)
 windows(f,l)
 entry(f.sub(-3.102,-1.56),l)
 roadside(f,l)
}
export const sundance={id:44531,draw,walls,grade,extra:addSite,extent:[-703,1998,-653,2047],radius:35}
