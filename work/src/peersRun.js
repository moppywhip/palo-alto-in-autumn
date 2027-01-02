// Fencing behind the courts. Make each end of the ball run its own
// street object so the four gates keep their latches as you approach.
import {M,pi} from './palette.js'
import {Frame} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {fenceRun} from './sport.js'
import {entries,toStreet,peers} from './peersPlan.js'
import {seatRow} from './benches.js'
import {fixture} from './fixture.js'
import white from '../geo/fixtures/peersChair.json' with {type:'json'}

const black=0x2c302e,green=0x254a41,shade=0x142c28
const red={...white,finishes:white.finishes.map(({color,material})=>({
 color:material==='PLA'?(color===0xeeeae0?0xb53835:0x992f2d):color,material}))}
const half=1.612,leaf=.619,depth=3.26
const corners=entries.map(([x,z,a])=>[-half,half].map(s=>{
 const p=new Frame(null,x,z,a).sub(s,0)
 return [p.x,p.z]
}))
const [[A,B],[C,D],[E,F],[G,H]]=corners
const high=[-203.927,1968.83]
const split=[-204.331,1991.49]
// A break in each line corresponds exactly to a double-gate enclosure.
// The rail edge has no gaps. The shared edge beside the tennis apron
// is already a tall screen and isn't overlaid with a second fence.
const runs=[
 [toStreet(37.42,-.13),B],
 [A,[-223.66,1906.01],[-203.73,1913.66],high,split,[-205.04,2034.416],H],
 [G,[-218.94,2019.25],[-219.02,2002.43],F],
 [E,split],
 [D,[-226.97,1971.42],[-216.871,1965.21],[-216.583,1954.064],[-221.3,1949.232]],
 [C,[-221.3,1949.232],toStreet(37.42,33.32)]
]
const seats=[
 [-212.14,1923.73,1.068,0],[-211.37,1925.14,1.32,1],[-212.228,1926.61,1.873,1],
 [-212.938,1953.16,.624,0],[-211.405,1953.27,.271,0],
 [-221.406,1967.49,2.919,0],[-219.953,1967.07,2.673,0],
 [-211.91,1995.74,-.28,0],[-210.37,1995.791,.621,1],
 [-209.47,2023.445,2.739,1],[-210.775,2023.33,3.163,0]
]
function notice(q,l,mixed){
 q.box(0,1.014,0,.693,.451,.016,0xcacbc1,M.METAL)
 if(!l)return
 const label=mixed?'Mixed-Size':'Small'
 const image=pic('peers-dogs-'+label,320,208,(c,w,h)=>{
  c.fillStyle='#fafaf7'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#41453e'
  c.lineWidth=2
  c.strokeRect(7,7,w-14,h-14)
  textFit(c,label,160,42,253,35,'Sans',800,'#222826')
  textFit(c,'Dog Area',160,80,246,36,'Sans',800,'#222826')
  textFit(c,mixed?'For large and small dogs':'For small dogs',160,115,229,16,'Sans',490,'#3b4240')
  // Draw the cluster of dogs in outline at the foot of the panel.
  for(let i=0;i<4;i++){
   const x=122+i*35,y=[161,143,154,163][i]
   c.beginPath()
   c.ellipse(x,y,13,14,0,0,2*pi)
   c.moveTo(x-11,y-7);c.lineTo(x-19,y-13);c.lineTo(x-16,y+7);c.lineTo(x-12,y+5)
   c.moveTo(x+10,y-7);c.lineTo(x+15,y-13);c.lineTo(x+19,y+7);c.lineTo(x+12,y+5)
   c.moveTo(x-9,y+12);c.lineTo(x-14,186);c.lineTo(x+15,186);c.lineTo(x+8,y+12)
   c.stroke()
   c.fillStyle='#323532'
   c.fillRect(x-6,y-3,3,3);c.fillRect(x+4,y-3,3,3);c.fillRect(x-2,y+2,5,4)
  }
  textFit(c,'PALO',43,162,39,11,'Sans',750,'#303733')
  textFit(c,'ALTO',43,176,39,11,'Sans',750,'#303733')
 })
 sign(q,0,1.014,.011,.691,.449,image)
 for(const x of [-.314,.314])for(const y of [.82,1.204])q.pipe([x,y,.012],[x,y,.021],.012,0x8a7849,M.METAL)
}
function panel(q,g,x,z,X,Z,l){
 fenceRun(q,g,x,z,X,Z,1.524,l,false,black,.113)
}
function entry(f,l,g,num){
 // Gate leaves rest against the insides. The path and the collision
 // line both retain the clear 42-inch opening between latch posts.
 for(const s of [-1,1]){
  panel(f,g,s*leaf,0,s*half,0,l)
  panel(f,g,s*half,0,s*half,-depth,l)
  panel(f,g,s*leaf,-depth,s*half,-depth,l)
 }
 for(const [x,z,k] of [[-leaf,0,-1],[leaf,-depth,1]]){
  panel(f,g,x,z,x,z+1.183*k,l)
  if(g)continue
  f.box(x,1.043,z+1.145*k,.087,.202,.101,0x444644,M.METAL)
  for(const y of [.337,1.362]){
   f.pole(x,z,y,.089,.054,0x434946,M.METAL)
   f.box(x,y+.051,z+k*.087,.052,.046,.181,black,M.METAL)
  }
 }
 if(g)return
 notice(f.sub(1.124,.041),l,num!==1)
 if(l)for(const x of [-1,1])for(const v of [.225,1.42])f.box(x*half,v,0,.092,.066,.092,black,M.METAL)
}
function bags(f,l,g){
 if(g){g.post(f,0,.122,.174);return}
 f.pole(0,0,.03,1.889,.048,green,M.METAL)
 f.box(0,1.164,.116,.298,.491,.191,green,M.METAL)
 f.box(0,1.707,.05,.267,.439,.023,shade,M.METAL)
 f.pole(0,.131,.184,.468,.164,green,M.METAL,.181,l?16:7)
 f.pole(0,.131,.642,.034,.187,shade,M.METAL,.192,l?18:7)
 f.pole(0,.131,.676,.011,.154,0x212320,M.MATTE)
 if(!l)return
 f.front(0,1.175,.214,.091,.173,0x1d2626)
 f.box(0,1.104,.226,.046,.069,.029,0x536158,M.FABRIC)
 for(const [label,h] of [['DOG WASTE',1.841],['STATION',1.765],['PLEASE PICK UP',1.579]])
  sign(f,0,h,.064,.239,.053,label,0xe0e4d5,'Sans',800,1)
 sign(f,0,1.36,.217,.254,.05,'Please clean up',0xe0e4d5,'Sans',660,1)
 sign(f,0,1.315,.217,.243,.049,'after your dog',0xe0e4d5,'Sans',660,1)
}
function rail(b,seg,l){panel(new Frame(b),null,...seg,l)}
function door(b,i,l){entry(new Frame(b,...entries[i]),l,null,i)}
function seat(b,[x,z,a,c],l){fixture(new Frame(b,x,z,a,.105),l,c?red:white)}
function bin(b,i,l){bags(new Frame(b,...entries[i]).sub(2.229,.515,-.32,.106),l,null)}
export function dogRun(g,insert){
 for(const points of runs)for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i],length=Math.hypot(x-X,z-Z)
  const count=Math.ceil(length/24)
  for(let j=0;j<count;j++){
   const a=x+(X-x)*j/count,c=z+(Z-z)*j/count,d=x+(X-x)*(j+1)/count,e=z+(Z-z)*(j+1)/count
   if(g)g.wall(a,c,d,e,.045)
   else insert((a+d)/2,(c+e)/2,rail,[a,c,d,e],length/(count*2)+.138)
  }
 }
 for(let i=0;i<entries.length;i++){
  const f=new Frame(null,...entries[i])
  if(g){
   entry(f,0,g,i)
   bags(f.sub(2.229,.515,-.32,.106),0,g)
  }else{
   insert(f.x,f.z,door,i,4.2)
   insert(f.x,f.z,bin,i,3.4)
  }
 }
 for(const spec of seats){
  const [x,z,a]=spec
  if(g){
   const f=new Frame(null,x,z,a,.105)
   g.rect(f,0,-.032,.688,.736,.037)
   seatRow(g,f,peers,1,.862,.395)
   const row=g.seatRows.at(-1)
   row.packOffset=.476
  }else insert(x,z,seat,spec,1.018)
 }
}
