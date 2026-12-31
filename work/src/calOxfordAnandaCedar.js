// The little timber pavilion sits on the edge of the lawn. Its
// board floor, roof, posts and built-in seat share one octagon.
import {M,pi,cos,sin} from './palette.js'
import {seatRow} from './benches.js'
import {facet} from './willowApproachCraft.js'

const wood=0x965a34,deep=0x6e4229,board=0xba8962
const h=.215,a=pi/8,frame=f=>f.sub(-108.217,-211.843,pi/2,h)
const radius=1.929,u=radius*sin(a),v=radius*cos(a)
export function gazeboFloor(p,f){
 const q=frame(f),points=[]
 for(let i=0;i<8;i++)points.push((radius+.083)*sin(a+i*pi/4),(radius+.083)*cos(a+i*pi/4))
 p.put(q,points,h,board,M.PLANK)
}
function seat(q,l,g){
 const b=q.sub(0,-v+.311)
 if(g){
  g.rect(b,0,-.036,1.301,.466,.049)
  seatRow(g,b,'Ananda courtyard',2,.693)
  return
 }
 for(let s of [-.473,.473]){
  b.box(s,.205,0,.068,.411,.361,deep,M.PLANK,15)
  b.box(s,.451,-.203,.077,.886,.083,deep,M.PLANK,15)
 }
 for(let i=-1;i<=1;i++)b.box(0,.439,i*.153,1.334,.052,.143,board,M.PLANK)
 for(let i=0;i<3;i++)b.box(0,.592+i*.143,-.17,1.301,.128,.053,board,M.PLANK)
}
export function gazebo(f,l,g){
 const q=frame(f)
 seat(q,l,g)
 for(let i=0;i<8;i++){
  const a=q.sub(0,0,i*pi/4)
  const open=i===2||i===6
  if(g){
   g.rect(a,u,v,.126,.131,.045)
   if(!open)g.rect(a,0,v,u*2,.099,.029)
   continue
  }
  a.box(u,1.069,v,.135,2.164,.135,wood,M.PLANK,15)
  a.box(u,.174,v,.178,.355,.178,deep,M.PLANK,31)
  a.box(0,2.093,v,2*u+.156,.217,.13,wood,M.PLANK)
  for(const s of [-1,1])
   a.beam([u*s,1.705,v],[(u-.319)*s,2.026,v],.079,.085,board,M.PLANK)
  if(!open){
   a.box(0,.921,v,2*u-.093,.083,.177,board,M.PLANK,51)
   a.box(0,.149,v,2*u-.093,.091,.109,deep,M.PLANK,51)
   for(let j=-4;j<=4;j++)a.box(j*.144,.538,v,.041,.693,.042,wood,M.PLANK,15)
  }
  const r=v+.218,s=u*r/v
  facet(a,[-s,r,s,r,0,0],(x,z)=>3.257-z*1.048/r,0x795440,M.ROOF,.079,0xa16a44)
  a.beam([-s,2.191,r],[s,2.191,r],.138,.091,deep,M.PLANK)
  if(l)a.beam([0,3.211,0],[s,2.178,r],.128,.097,wood,M.PLANK)
 }
 if(g)return
 q.pole(0,0,3.177,.139,.178,deep,M.PLANK,.179,8)
 q.pole(0,0,3.315,.239,.193,wood,M.PLANK,.037,8)
}
