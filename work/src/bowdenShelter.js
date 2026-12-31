// Log shelter at the junction of the playground walk and the lawn.
// The central aisle serves two round tables with four seats each.
// 3DEP puts the projecting ends at x -134.8 and -126.4. The two levels
// of peeled timbers show up as a 3.06 m top and a 2.86 m lower grid.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {diningSeat} from './benches.js'
import {bowden} from './bowdenPlan.js'

const X=-130.602,Z=2523.594
const bays=[-2.218,2.218]
const timber=0x845539,iron=0x504d46,cap=0xbaa992
const tables=[-2.148,2.148],reach=.929,seatTop=.461

// Concrete pipe sections. The thicker lip under a cap casts a separate
// shadow line at the edge of each curved seat and under the tabletop.
function pipeSeat(f,l,table){
 const n=l===2?24:l?16:9,h=table?.787:seatTop,r=table?.531:.237
 const w=table?.233:.212
 f.pole(0,0,-.014,h-.079,w,0xa0907a,M.AGGREGATE,w,n,false)
 f.pole(0,0,h-.097,l?.086:.097,r-.009,cap,M.AGGREGATE,r,n,l?'start':true)
 if(l){
  f.pole(0,0,h-.129,.034,w+.033,0x847463,M.CONCRETE,w+.033,n,'start')
  f.pole(0,0,h-.011,.011,r,0xc5b89e,M.CONCRETE,r-.011,n,'end')
  f.pole(0,0,.002,.046,w+.023,0x93856c,M.CONCRETE,w+.009,n,'end')
 }
}

function rail(f,l,half,level,r,c){
 const n=l===2?12:8
 f.pipe([-half,level,0],[half,level,0],r,c,M.PLANK,r*.937,n)
 if(l<2)return
 for(const s of [-1,1]){
  const q=f.sub(s*half,0,-s*pi/2)
  q.disk(0,level,.002,r*.865,r*.868,0xa1704d,M.PLANK,n)
  q.disk(.007,level-.006,.004,r*.619,r*.636,0x976447,M.PLANK,n)
  q.beam([.003,level,.006],[.032,level-r*.825,.006],.004,.003,0x4d3026)
 }
}
function shade(b,y,l){
 const f=new Frame(b,X,Z,0,y),rand=rng(13008),n=l===2?12:8
 for(const x of bays)for(const z of bays){
  const q=f.sub(x,z)
  q.pole(0,0,.034,2.544,.166,tint(timber,rand.b(.914,1.091)),M.PLANK,.138,n)
  q.pole(0,0,-.012,.173,.216,0xab9982,M.AGGREGATE,.208,n)
  if(!l)continue
  q.pipe([0,2.123,0],[Math.sign(x)*.854,2.537,0],.087,0x704730,M.PLANK,.079,n,false)
  q.pole(0,0,.143,.172,.176,iron,M.METAL,.169,n,false)
  for(const side of [-1,1]){
   q.pipe([0,.264,.162*side],[0,.264,.187*side],.022,0xa9a598,M.METAL,.022,6)
   q.pipe([0,2.436,.137*side],[0,2.436,.164*side],.021,iron,M.METAL,.021,6)
  }
  q.pole(0,0,2.39,.091,.157,iron,M.METAL,.155,n,false)
 }
 // The principal logs sit directly over the posts. Project just the
 // central run of cross timbers over the path, clear of its two edges.
 for(const z of bays)rail(f.sub(0,z),l,4.161,2.547,.146,0x754b32)
 for(let i=-6;i<=6;i++){
  const x=i*.578,north=Math.abs(i)<=2?3.806:2.601,south=Math.abs(i)<=4?4.298:2.666
  rail(f.sub(x,(south-north)/2,pi/2),l,(north+south)/2,2.739,.103,tint(timber,rand.b(.92,1.083)))
 }
 // Narrower logs cross the middle. A slight stagger and
 // changing cut faces give the lattice the character of peeled poles.
 for(let i=-6;i<=6;i++){
  const half=Math.abs(i)>4?(i<0?1.324:2.557):4.121
  rail(f.sub(0,i*.614),l,half+rand.b(-.048,.063),2.899,.077,tint(0x946747,rand.b(.884,1.115)))
 }
 for(const x of tables){
  pipeSeat(f.sub(x,0),l,true)
  for(let j=0;j<4;j++)pipeSeat(f.sub(x,0,j*pi/2).sub(0,-reach),l,false)
 }
}

export function logShelter(g,insert){
 const y=g.floor({x:X,z:Z}),f=new Frame(null,X,Z,0,y)
 insert(X,Z,shade,y,6.3)
 for(const x of bays)for(const z of bays)g.post(f,x,z,.201)
 for(const x of tables){
  g.post(f,x,0,.531)
  for(let j=0;j<4;j++){
   const q=f.sub(x,0,j*pi/2).sub(0,-reach)
   g.post(q,0,0,.237)
   diningSeat(g,q,bowden,1,seatTop)
  }
 }
}
