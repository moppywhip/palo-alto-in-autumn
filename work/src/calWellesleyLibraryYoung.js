// The reading rug has a cobalt centre and alternating pie wedges.
// The seat cushions under the casement carry the same fine rust and
// brown pinstripes as the back. The shelf bins stay off the rug.
import {M,pi,sin,cos,rng} from './palette.js'
import {seatRow} from './benches.js'
import {chair} from './calWellesleyLibraryChairs.js'
import {floor,terraceRoom} from './calWellesleyLibraryPlan.js'

const rugColors=[0xe5a240,0xd2473c,0x91629f,0x45a383,0x448bc4]
function rug(r,l){
 const n=l===2?50:30
 const at=(i,w,h,y=.009)=>r.p(w*cos(i*2*pi/n),y,h*sin(i*2*pi/n))
 const point=r.p(0,.009,0)
 for(let i=0;i<n;i++){
  let c=rugColors[Math.floor(i/(n/10))%5]
  const a=at(i,.989,.838),b=at(i+1,.989,.838)
  r.b.tri(point,b,a,0x134892,M.FABRIC)
  const P=at(i,1.414,1.189),Q=at(i+1,1.414,1.189)
  r.b.quad(b,Q,P,a,c,M.FABRIC)
  r.b.quad(Q,at(i+1,1.435,1.209),at(i,1.435,1.209),P,0x2a3042,M.FABRIC)
  if(i%(n/10)===0&&l===2)r.beam([.989*cos(i*2*pi/n),.012,.838*sin(i*2*pi/n)],
    [1.425*cos(i*2*pi/n),.012,1.194*sin(i*2*pi/n)],.005,.012,0x324158,M.FABRIC)
 }
}
const brown=0x976452,oak=0xc4915a
function couch(r,l,g){
 if(g){
  g.rect(r,0,-.036,1.669,.801,.014)
  seatRow(g,r.sub(0,.023),terraceRoom.name,2,.886,.438)
  return
 }
 r.box(0,.136,-.037,1.67,.091,.712,oak,M.STAINED,63)
 if(l)for(let s of [-1,1])for(let t of [-1,1])
  r.box(.746*s,.067,.315*t-.032,.073,.125,.076,oak,M.STAINED,15)
 for(let i of [-1,1]){
  const p=r.sub(.424*i,0)
  p.box(0,.308,.043,.834,.259,.662,brown,M.FABRIC,63)
  p.beam([0,.382,-.213],[0,.921,-.311],.218,.829,0xa88072,M.FABRIC)
  if(l===2)for(let j=-8;j<=8;j++){
   const x=j*.046,color=j%2?0x7a5040:0xc6a389
   p.beam([x,.447,-.114],[x,.918,-.201],.014,.013,color,M.FABRIC)
   p.front(x,.313,.376,.009,.235,color,M.FABRIC)
   p.flat(x,.439,.14,.009,.475,color,M.FABRIC)
  }
 }
}
function childTable(r,l,g){
 if(g)g.disc(r.x,r.z,.519)
 else{
  r.pole(0,0,.562,.056,.523,oak,M.MAPLE,.516,l===2?18:10)
  for(let i of [-1,1])for(let j of [-1,1])
   r.box(i*.259,.281,j*.258,.056,.559,.056,0xb88152,M.STAINED,15)
  if(l===2){
   for(let i of [-1,1])r.sub(.214*i,0,i*.4).flat(0,.623,0,.196,.254,0xf1e7cc,M.MATTE)
   r.pole(0,0,.622,.083,.037,0xb39235,M.METAL,.048,7)
   for(let i=0;i<5;i++){
    const p=r.sub(0,0,pi*i*.4)
    p.pipe([0,.686,.018],[0,.755+i*.011,.046],.006,rugColors[i],M.MATTE,.007,5,false)
   }
  }
 }
 for(let i=0;i<4;i++)chair(r.sub(0,0,i*pi/2).sub(0,-.694),l,g,true)
}
function crate(q,l,g,c,seed){
 if(g){
  g.rect(q,0,0,.383,.308,.023)
  return
 }
 q.box(0,.135,0,.368,.264,.293,c,M.VINYL,31)
 q.box(0,.249,.002,.387,.026,.31,c,M.VINYL,15)
 if(!l)return
 q.flat(0,.269,0,.316,.228,0x3d3830,M.MATTE)
 const R=rng(seed)
 for(let i=-1;i<=1;i++)q.front(i*.11,.119,.15,.008,.214,0xeac9a1,M.VINYL)
 for(let i=0;i<7;i++){
  const r=q.sub(R.b(-.127,.127),R.b(-.073,.072),R.b(-.7,.7))
  if(i%3===1)r.ball(0,.301,0,.072,rugColors[i%5],M.FABRIC)
  else r.box(0,R.b(.291,.349),0,.072,.111,.074,R.pick(rugColors),M.MATTE,31)
 }
}
export function young(q,l,g){
 const a=q.sub(0,0,0,floor)
 if(!g)rug(a.sub(.179,6.447),l)
 childTable(a.sub(-1.688,7.553),l,g)
 couch(a.sub(2.679,7.129,pi/2),l,g)
 crate(a.sub(.542,8.071,.071),l,g,0xb63325,274)
 crate(a.sub(1.126,8.357,-.183),l,g,0x199064,821)
}
