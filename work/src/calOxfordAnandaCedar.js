// A cedar bench at the edge of the path leaves the teaching center
// windows and the lawn open to the canopy. Both places face the bell tower.
import {M,pi,cos,sin,rng} from './palette.js'
import {seatRow} from './benches.js'
import {square} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'

const wood=0x965a34,deep=0x6e4229,board=0xba8962,iron=0x455546
const h=.164,frame=f=>f.sub(-106.723,-211.843,pi/2,h)
const u=-104.809,v=-212.395
function ellipse(u,v,w,d,n=18){
 const p=[]
 for(let i=0;i<n;i++)p.push(u+w*cos(i*2*pi/n),v+d*sin(i*2*pi/n))
 return p
}
export function benchPaving(p,f){
 p.put(frame(f),square(0,.393,2.218,1.471),h,0xc3b194,M.AGGREGATE)
 p.put(f,ellipse(u,v,1.499,2.538),.167,0x73523b,M.SOIL)
 p.put(f,ellipse(-98.018,-223.436,1.875,2.497),.177,0x74563c,M.SOIL)
}
function flowers(q,l,w,d,seed){
 const r=rng(seed)
 for(let i=0;i<11;i++){
  const t=i*2.398,e=Math.sqrt((i+.5)/11)
  const x=w*e*cos(t)*.836,z=d*e*sin(t)*.886
  const flower=i%3===0?0xf0b653:i%3===1?0xc47c97:0xb6a3c2
  bush(q,x,.15,z,r.b(.39,.561),r.b(.357,.751),r.pick([0x486638,0x53662f,0x778d48]),r,1,flower)
  if(l)tuft(q,x*r.b(.91,1.22),.173,z*.88,.436,.517,0x908445,r)
 }
 if(!l)return
 for(let i=0;i<18;i++){
  const t=i*pi/9
  q.sub(w*cos(t),d*sin(t),t).ball(0,.194,0,.101,r.pick([0x937861,0x91826c,0x876043]),M.STONE,.117,.136,4)
 }
}
export function courtyardSeat(f,l,g){
 const b=frame(f)
 if(g){
  g.rect(b,0,-.037,1.509,.52,.047)
  seatRow(g,b,'Ananda courtyard',2,.736)
  g.rect(f,u,v,.98,3.078,.027)
  g.rect(f,-98.018,-223.436,2.064,3.107,.056)
  return
 }
 for(let s of [-1,1]){
  const q=b.sub(s*.632,0)
  for(let v of [-.173,.172]){
   q.box(0,.175,v,.064,.342,.082,iron,M.METAL)
   q.box(0,.031,v,.11,.062,.127,deep,M.METAL)
  }
  q.box(0,.367,0,.091,.101,.498,iron,M.METAL)
  q.beam([0,.291,-.142],[0,.942,-.287],.078,.079,iron,M.METAL)
  q.beam([0,.411,.164],[0,.67,.151],.047,.057,iron,M.METAL)
  q.box(0,.675,-.033,.092,.065,.442,wood,M.PLANK)
 }
 for(let i=-2;i<=2;i++)b.box(0,.44,i*.098,1.505,.05,.091,i===-1?board:wood,M.PLANK)
 for(let i=0;i<4;i++){
  const z=-.181-.023*i,y=.571+.108*i
  b.box(0,y,z,1.502,.098,.056,i===2?board:wood,M.PLANK)
  if(l===2)for(let s of [-1,1])b.disk(s*.633,y,z+.03,.011,.011,0xaab0ab,M.METAL,6)
 }
 flowers(f.sub(u,v),l,1.499,2.538,38873)
 flowers(f.sub(-98.018,-223.436),l,1.875,2.497,99841)
}
