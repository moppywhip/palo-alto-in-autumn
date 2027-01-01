// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,sin,cos} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {front,pass,ra,spring,wall,bead,pale,metal,roofTile} from './lowellIvoryPlan.js'

const under=0xd0c9b9
// The 2020 points separate the valley between the high ridges from
// the lower cross gables on each side. The principal ridges span
// nearly 9 m. Their heights agree with the 2022 surface grid.
const crown=[[2.721,3.765],[7.131,8.381],[9.047,6.733],
 [10.947,8.408],[16.862,2.431]]
/**
 * @param {number[][]} p @param {number} x
 */
function at(p,x){
 for(let i=1;i<p.length;i++)if(x<=p[i][0]){
  const [a,h]=p[i-1],[b,H]=p[i]
  return h+(H-h)*(x-a)/(b-a)
 }
 return p[p.length-1][1]
}
/**
 * A variable section. Cut it with two vertical jambs so the low eave
 * remains continuous above the arch in the east end.
 * @param {Frame} f @param {number[][]} p
 * @param {number} a @param {number} b @param {number} z
 */
function fill(f,p,a,b,z,bottom=.034){
 let x=a
 for(let i=1;i<p.length;i++){
  if(p[i][0]<=a)continue
  const X=Math.min(p[i][0],b)
  f.b.quad(f.p(x,bottom,z),f.p(X,bottom,z),f.p(X,at(p,X)-.064,z),
    f.p(x,at(p,x)-.064,z),wall,M.STUCCO)
  if(X===b)return
  x=X
 }
}
/** @param {Frame} f @param {Detail} l @param {number[][]} p
 * @param {number} near @param {number} far */
function roof(f,l,p,near,far,backLip=true){
 for(let i=1;i<p.length;i++){
  const [x,y]=p[i-1],[X,Y]=p[i]
  /** @param {number} u */
  const h=u=>y+(u-x)*(Y-y)/(X-x)
  facet(f,[x,far,x,near,X,near,X,far],h,roofTile,M.ROOF,.117,under)
  // Stepped rakes leave a pale edge visible against the sky.
  for(const z of backLip?[near,far]:[near]){
   const s=z===near?1:-1
   f.beam([x,y-.116,z],[X,Y-.116,z],.199,.108+i*.003,pale,M.PLANK)
   if(l){
    const t=z+s*(.044+i*.002)
    f.beam([x,y-.038,t],[X,Y-.038,t],.067,.078,bead,M.PLANK)
   }
  }
  if(i>1&&y>p[i-2][1]&&y>Y){
   f.pipe([x,y+.009,far-.026],[x,y+.009,near+.028],.054,0x6b645b,M.ROOF,.055,l?9:5)
  }
 }
 for(let s of [-1,1]){
  const [x,h]=p[s<0?0:p.length-1],mid=(near+far)/2,depth=near-far
  f.box(x,h-.093,mid,.067,.195,depth,bead,M.PLANK,60)
  if(l)f.box(x+s*.081,h-.062,mid,.108,.103,depth+.061,metal,M.METAL,63)
 }
}
/**
 * Side and yard gables. A cross wing can end inside the main roof.
 * @param {Frame} f @param {Detail} l @param {number[][]} p
 * @param {number} near @param {number} far @param {number} eave
 */
export function gable(f,l,p,near,far,eave=.142,back=true,bottom=.031){
 const a=p[0][0]+eave,b=p[p.length-1][0]-eave
 roof(f,l,p,near+eave,far-eave,back)
 fill(f,p,a,b,near,bottom)
 if(back){
  const P=f.sub(0,far,pi)
  fill(P,p.map(([x,h])=>[-x,h]).reverse(),-b,-a,0,bottom)
 }
 for(const x of [a,b]){
  const y=at(p,x)-.071
  f.box(x+(x===a?.049:-.049),(y+bottom)*.5,(near+far)*.5,.098,
   y-bottom,near-far,wall,M.STUCCO,x===a?8:4)
 }
}

/** @param {Frame} f @param {Detail} l */
function frontArch(f,l){
 const q=f.sub(pass,front),N=l===2?18:10,d=.571
 for(let i=0;i<N;i++){
  const a=i*pi/N,b=(i+1)*pi/N
  const x=ra*cos(a),X=ra*cos(b),y=spring+ra*sin(a),Y=spring+ra*sin(b)
  q.b.quad(q.p(X,Y,0),q.p(x,y,0),q.p(x,at(crown,x+pass)-.057,0),
    q.p(X,at(crown,X+pass)-.057,0),wall,M.STUCCO)
  q.b.quad(q.p(X,Y,0),q.p(X,Y,-d),q.p(x,y,-d),q.p(x,y,0),under,M.STUCCO)
 }
 for(const x of [-ra,ra]){
  q.box(x+Math.sign(x)*.04,spring*.5,-d*.5,.08,spring,d,under,M.STUCCO,x<0?4:8)
 }
}
// Both surface surveys pick out a small capped chimney at the upper
// ridge. Its highest returns are 1.1 m above the adjoining slopes.
/** @param {Frame} f @param {Detail} l */
function chimney(f,l){
 const q=f.sub(10.993,-.872),clinker=0x86786b
 q.box(0,8.492,0,.677,1.546,.449,wall,M.STUCCO,15)
 q.box(0,9.173,0,.708,.169,.5,pale,M.PLANK,47)
 q.box(0,9.284,0,.876,.088,.611,clinker,M.BRICK,63)
 q.box(0,9.387,0,.628,.156,.373,0x474640,M.MATTE,15)
 q.box(0,9.476,0,.801,.054,.527,0x6e6861,M.METAL,63)
 if(l){
  for(const s of [-1,1])for(const t of [-1,1])
   q.box(.314*s,9.396,.185*t,.027,.166,.033,metal,M.METAL,15)
  q.box(0,9.519,0,.719,.041,.441,metal,M.METAL,63)
 }
}
/** @param {Frame} f @param {Detail} l */
export function shell(f,l){
 roof(f,l,crown,4.226,-4.869)
 chimney(f,l)
 const a=2.923,b=16.682,r=-4.733
 fill(f,crown,a,pass-ra,front)
 fill(f,crown,pass+ra,b,front)
 frontArch(f,l)
 fill(f.sub(0,r,pi),crown.map(([x,h])=>[-x,h]).reverse(),-b,-a,0)
 f.box(a+.053,1.957,(front+r)*.5,.106,3.936,front-r,wall,M.STUCCO,8)
 f.box(b-.057,1.283,(front+r)*.5,.114,2.558,front-r,wall,M.STUCCO,4)
 // Transverse dormers. The shorter one is visible beside the high
 // east rake, with a slightly shallower pitch running down to the lane.
 gable(f.sub(0,0,pi/2),l,[[-1.643,4.897],[.344,6.896],[3.493,3.991]],-3.104,-6.853,.148,false,3.67)
 gable(f.sub(0,0,-pi/2),l,[[-3.326,4.092],[-.483,6.891],[1.528,4.893]],15.199,11.468,.123,false,3.826)
 // North-west tail and east cross-gable. Their staggered lower eaves
 // expose a little of the ridge behind the first pair of peaks.
 gable(f,l,[[2.611,3.692],[5.059,6.218],[7.529,3.617]],-4.639,-7.952,.169)
 gable(f.sub(0,0,-pi/2),l,[[.036,3.524],[3.43,6.899],[6.868,5.838]],18.847,11.128,.186)
 if(l){
  for(const x of [2.946,16.648]){
   const t=x<10?-.08:.096,y=x<10?3.737:2.412
   f.pole(x+t,3.841,.218,y-.173,.051,metal,M.METAL,.05,8)
   f.pipe([x+t,.247,3.841],[x+t,.17,4.102],.058,metal,M.METAL,.058,7)
  }
 }
}
