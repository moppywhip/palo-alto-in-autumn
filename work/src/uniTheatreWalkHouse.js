// 64447 is the wide rear part of the Stanford. Retain the original city
// roofline, but take the visitor straight through from the ticket lobby.
import {M,pi,TAU,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {house,entry,orchestra,rake,banks,orchestraPitch} from './uniTheatreWalkHousePlan.js'
import {oak,honey,bronze,walnut,ebony,gild,plaster,mould,sconce,frieze} from './uniTheatreWalkDecor.js'
import {exitBox,slopedFloor} from './uniTheatreWalkRamp.js'
import {proscenium} from './uniTheatreWalkCurtain.js'
import {orchestraPit} from './uniTheatreWalkOrgan.js'
import {screens} from './uniTheatreWalkScreens.js'
import {coffers} from './uniTheatreWalkCeiling.js'
import {balcony} from './uniTheatreWalkBalcony.js'
import {sideWalls} from './uniTheatreWalkWalls.js'
import {seats} from './uniTheatreWalkChairs.js'

const sides=[-1,1],wood=M.PLANK,metal=M.METAL,stucco=M.STUCCO
const {half,outer,cross,axis,opening,rise,gradeStart,gradeEnd,face}=house
const wheat=0xd7ae7f,flax=0xe9cfad,husk=0xab7753,bark=0x6c4a39,red=0x79352b

function figuredWool(){
 return pic('221 orchestra runner',448,448,g=>{
  const r=rng(741)
  g.fillStyle='#4c3025';g.fillRect(0,0,448,448)
  const leaf=(x,y,s,col)=>{
   g.fillStyle=col
   g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(x+18*s,y-18*s,x,y-29*s)
   g.quadraticCurveTo(x-17*s,y-18*s,x,y)
   g.fill();g.strokeStyle='#6e4735';g.lineWidth=1.4
   g.beginPath();g.moveTo(x,y);g.lineTo(x,y-16*s);g.stroke()
  }
  for(let j=0;j<=6;j++)for(let i=0;i<=6;i++){
   const u=448/6
   const a=(i+j)%2,b=a?'#cc985b':'#d4bc82'
   g.save();g.translate(i*u,j*u);g.rotate(a*pi/4)
   for(let t=0;t<4;t++){
    g.rotate(pi*.5)
    g.strokeStyle='#b08559';g.lineWidth=2.9
    g.beginPath();g.moveTo(3,-8);g.bezierCurveTo(29,-13,31,-32,10,-31)
    g.bezierCurveTo(-2,-30,2,-18,11,-23);g.stroke()
    leaf(-1,-4,.612,b)
    leaf(16,-13,.549,a?'#a94e39':'#888a52')
    g.fillStyle='#f2ddab';g.beginPath();g.arc(27,-32,2.52,0,TAU);g.fill()
   }
   g.fillStyle='#af5034';g.beginPath();g.arc(0,0,6.212,0,TAU);g.fill()
   g.strokeStyle='#dfbe80';g.lineWidth=1.918;g.stroke()
   g.restore()
  }
  for(let j=0;j<14642;j++){
   g.fillStyle=j%2?'#efbb7839':'#32271f40'
   g.fillRect(r()*448,r()*448,1.253,2.447)
  }
 })
}
function aisles(q,l){
 const uv=l&&figuredWool()
 const zones=[[0,gradeStart],[gradeStart,gradeEnd],[gradeEnd,31.433]]
 for(let [d,D]of zones)slopedFloor(q,l,-half-.054,half+.054,d,D,uv,1.589)
 // The wool stops at the end standards. Each bank sits on a long
 // lacquered slab, following the increasing camber of the seat rows.
 const p=(x,d)=>q.p(x,rake(d)+.009,-d)
 const slab=(left,right,k,a,b,t)=>{
  const n=6
  const v=(i,d,c)=>{
   const x=left+(right-left)*i/n
   return p(x,d+c*x*x*.5)
  }
  for(let i=1;i<=n;i++)q.b.quad(v(i-1,a,k),v(i,a,k),v(i,b,t),v(i-1,b,t),red,M.PLANK)
 }
 if(!l)return
 for(let i=0;i<3;i++){
  const blocks=banks.filter((b,j)=>!b.upper&&j%3===i)
  for(let a=0,j=1;j<=blocks.length;j++){
   const start=blocks[a],end=blocks[j-1],next=blocks[j]
   if(start.left===next?.left&&start.right===next.right)continue
   const k=a? .5*(blocks[a-1].curve+start.curve):start.curve
   const t=next? .5*(end.curve+next.curve):end.curve
   slab(start.left,start.right,k,start.d-orchestraPitch/2,end.d+orchestraPitch/2,t)
   a=j
  }
 }
}

function shell(q){
 const W=0xe4ddcb
 const base=-house.y,top=14.77+base
 const mid=entry.x-house.x
 // The rear elevation steps past the ends of 221 and 227 University.
 for(let s of sides){
  const x=mid+entry.edge*s
  q.box((x+s*outer)*.5,(base+top)*.5,-.213,outer-s*x,14.77,.426,W,stucco,47)
  q.box(s*(outer+half)*.5,(base+top)*.5,-17.534,outer-half,14.77,35.068,W,stucco,47)
 }
 q.box(mid,(top+3.017)*.5,-.213,2*entry.edge,top-3.017,.426,W,stucco,47)
 q.box(0,(base+top)*.5,-34.491,2*outer,14.77,1.154,W,stucco,47)
}

function closedPair(q,l,wide){
 const w=wide?1.661:1.419
 q.box(0,1.184,.016,w+.163,2.394,.096,bark,wood)
 for(let s of sides){
  const a=q.sub(s*w*.25,.067)
  a.front(0,1.155,0,w*.5-.038,2.264,oak,wood)
  if(l){
   a.front(0,.576,.003,w*.5-.16,.664,walnut,wood)
   a.front(0,1.62,.003,w*.5-.147,.982,0x773e32,wood)
   a.box(0,1.036,.068,w*.455,.04,.046,bronze,metal)
   a.box(-s*(w*.25-.107),1.036,.047,.081,.274,.067,gild,metal)
   a.front(0,.113,.006,w*.5-.064,.161,honey,metal)
  }
 }
 q.box(0,2.38,.057,w+.265,.105,.173,mould,stucco)
}
function panel(q,l,w,h){
 q.box(0,h*.5,0,w,h,.083,walnut,wood)
 q.front(0,h*.709,.044,w-.148,.791,oak,wood)
 q.front(0,h*.285,.044,w-.148,.812,oak,wood)
 q.front(0,.112,.048,w-.045,.173,honey,metal)
 if(l){
  q.box(0,1.047,.108,w-.117,.043,.041,bronze,metal)
  for(let s of sides)q.box(s*(w/2-.094),1.047,.079,.052,.128,.072,gild,metal)
 }
}

function partition(q,l,x,w){
 q.box(x,1.949,-cross-.034,w,3.482,.249,flax,stucco,15)
 for(let s of sides){
  const f=q.sub(x,-cross-.034,s>0?0:pi)
  f.box(0,.527,.135,w,.224,.056,bark,wood,29)
  f.box(0,1.067,.137,w,.884,.029,wheat,stucco,13)
  f.box(0,1.539,.165,w,.065,.098,husk,wood,61)
  if(!l)continue
  f.box(0,1.602,.133,w,.028,.031,mould,wood,13)
  f.box(0,3.408,.133,w,.118,.119,husk,stucco,45)
 }
}
function rearAisle(q,l){
 // The short transverse hall opens into two different aisle centres.
 q.box(0,3.841,-1.356,2*half,.477,2.719,flax,stucco)
 q.box(0,3.268,-cross-.031,2*half,.916,.252,flax,stucco,35)
 const end=axis-opening/2,start=axis+opening/2
 partition(q,l,0,end*2)
 for(let s of sides){
  partition(q,l,s*(half+start)*.5,half-start)
  q.box(s*9.873,1.958,-1.361,3.625,3.489,2.273,flax,stucco)
  const back=q.sub(s*8.056,-1.459,s*pi/2,rise)
  closedPair(back,l,false)
  const x=entry.x-house.x+s*entry.edge,w=(s*8.076-x)*s
  const p=q.sub(x+s*w*.5,-.427,pi,rise)
  p.front(0,1.458,0,w,3.172,flax,stucco)
  p.box(0,.109,.027,w,.183,.087,bark,wood,29)
  p.box(0,1.135,.026,w,.054,.069,husk,wood,61)
  if(l){
   frieze(p,l,0,2.785,.009,w,.209)
   for(let t of sides)sconce(p.sub(t*.362*w,0),l,2.192)
  }
  const f=q.sub(s*axis,-cross,0,rise)
  for(let a of sides){
   const x=a*(opening*.5+.019)
   f.box(x,1.205,-.028,.126,2.412,.371,bark,wood)
   f.box(x,1.197,.164,.16,2.394,.062,husk,wood)
   panel(f.sub(x-.047*a,-.539,a*pi/2,.022),l,.838,2.312)
  }
  f.box(0,2.414,-.029,opening+.252,.116,.391,bark,wood)
  f.box(0,2.536,.164,opening+.162,.214,.038,ochreTrim,stucco)
  if(l)sign(f,0,2.552,.189,1.171,.103,'ORCHESTRA',walnut,'Serif',700,7)
  exitBox(f.sub(0,-.201,pi),l,2.611)
  f.pole(0,1.361,3.033,.177,.193,honey,metal,.292,12,false)
  f.pole(0,1.361,2.963,.074,.133,0xffe4bf,M.GLOW,.208,12,'start')
 }
 // Broad acoustic panels at the back of the stalls and the paneled
 // plaster face the projecting balcony window in the opposite wall.
 const rear=q.sub(0,-cross-.176,pi)
 for(let j=-3;j<=3;j++){
  rear.front(j*.968,2.319,0,.914,1.205,0xcda680,M.FABRIC)
  rear.front(j*.968,2.319,.003,.891,1.186,0xd3b08d,M.FABRIC)
 }
 if(l){
  const front=q.sub(0,-cross+.107)
  frieze(front,l,0,3.086,.032,6.572,.183)
  for(let s of sides){
   sconce(front.sub(s*2.959,.046),l,2.489)
   sconce(rear.sub(s*2.781,.031),l,2.495)
  }
 }
}
const ochreTrim=0xe7bf80

export function auditoriumInterior(b,l){
 const q=orchestra(b)
 shell(q)
 if(!l)return
 aisles(q,l===2?2:0)
 rearAisle(q,l===2?2:0)
 seats(q,l)
 balcony(q,l)
 coffers(q,l)
 if(l===1){
  // Beyond the block, retain the volumes visible through the two open
  // pairs. Only the seat profiles and the lowered curtain are needed.
  q.box(0,6.328,-face,14.886,13.431,.268,0x9d2336,M.FABRIC,1)
  q.box(0,house.stage/2,-face+1.454,14.886,house.stage,2.936,ebony,wood,17)
  return
 }
 sideWalls(q)
 proscenium(q)
 screens(q)
 orchestraPit(q)
}
