// 410 Sherman turns its entrance towards the inside of the corner.
// Set the trim out along the diagonal rather than the street grid.
import {M} from './palette.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {site,sash,edge} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {lattice,timberEntry} from './calWestGrantNorthPortal.js'
import {interlockingHips} from './calWestGrantNorthHip.js'
import {forecourt} from './calWestGrantNorthSchoolyard.js'

const base=.15,stucco=0xd7c49d,ivory=0xdecbab,timber=0x92724c,sand=0xb99868
const deep=0x584127,drain=0x5c5145,shade=0x465857
const wall=[-46.03,85.63,-36.84,85.7,-29.52,92.93,-16.28,79.44,-9.23,79.5,-9.17,70.4,-45.94,70.13]
const side=[-46.03,85.63,-43.349,85.651,-43.345,84.62,-37.546,84.662,-37.546,85.695,...wall.slice(2)]
const left=q=>q.sub(-q.len*.5,0)

function trellis(q,l,x,X){
 const d=X-x,n=Math.max(1,Math.round(d/3.426))
 q.box((x+X)/2,3.262,.187,d+.119,.153,.357,timber,M.PLANK)
 q.box((x+X)/2,3.366,1.002,d+.258,.128,.142,sand,M.PLANK)
 for(let i=0;i<=n;i++){
  const u=x+i*d/n
  q.box(u,3.131,.581,.116,.137,1.269,timber,M.PLANK)
  q.beam([u,2.536,.071],[u,3.144,.953],.109,.097,sand,M.PLANK)
  if(l)q.box(u,2.907,.107,.156,.957,.147,deep,M.PLANK)
 }
 for(let i=0;i<4;i++)q.box((x+X)/2,3.217,.394+i*.156,d+.19,.049,.063,timber,M.PLANK)
 const count=Math.floor(d/.245)
 for(let i=0;i<=count;i++)q.box(x+i*d/count,3.461,.636,.091,.086,1.284,sand,M.PLANK)
}

function boards(frame,l,N,reveal=0){
 const q=frame.sub(0,0,0,reveal)
 q.len=frame.len
 const d=q.len/N,r=left(frame)
 q.box(0,.271,.031,q.len+.029,.226,.096,deep,M.PLANK,51)
 q.box(0,3.043,.057,q.len+.064,.225,.131,timber,M.PLANK,51)
 q.box(0,5.842,.058,q.len+.071,.193,.148,sand,M.PLANK,51)
 q.box(0,6.017,.084,q.len+.193,.154,.229,timber,M.PLANK,51)
 q.box(0,6.163,.118,q.len+.239,.152,.277,sand,M.PLANK,51)
 if(l)q.box(0,5.738,.079,q.len+.028,.034,.209,deep,M.PLANK,51)
 for(let i=0;i<=N;i++){
  r.box(i*d,3.021,.042,.117,5.734,.13,timber,M.PLANK,15)
  if(l)r.box(i*d,4.486,.085,.159,2.613,.081,sand,M.PLANK,15)
 }
 return r
}

function main(q,l){
 q.front(0,3.22,0,q.len,6.26,stucco,M.STUCCO)
 const front=boards(q,l,10),pitch=q.len/10
 for(let [a,b]of [[0,1.736],[6.214,q.len]])front.box((a+b)/2,1.341,.049,b-a,.108,.127,timber,M.PLANK,51)
 for(let i=0;i<10;i++){
  const u=(i+.5)*pitch,d=pitch-.25
  lattice(front,l,u,d,3.651,5.599,4,3,.077,[0x56635e,0x59696a,0x526366][i%3])
  if(i>2||i===0)lattice(front,l,u,d,1.436,2.654,4,2,.079,i%2?0x55625c:shade)
 }
 trellis(front,l,7.482,17.533)
 timberEntry(front,l)
 for(let x of [7.231,18.657]){
  const p=front.sub(x,0)
  p.pipe([0,.139,.277],[0,3.178,.277],.059,drain,M.METAL,.056,7)
  p.pipe([0,3.151,.277],[0,3.45,.158],.057,drain,M.METAL,.057,7)
  p.pipe([0,3.434,.158],[0,6.191,.158],.053,drain,M.METAL,.055,7)
  if(l)for(let h of [.361,1.726,2.889])p.box(0,h,.211,.156,.057,.227,0x766b60,M.METAL)
 }
}

function sideWindows(q,l){
 q.front(0,3.241,0,q.len,6.217,ivory,M.STUCCO)
 const r=boards(q,l,5,.024)
 q.box(0,1.363,.054,q.len,.094,.143,timber,M.PLANK)
 for(let i=1;i<=3;i++){
  const x=(i+.5)*q.len/5
  lattice(r,l,x,1.689,3.553,5.598,4,3,.073,shade)
  lattice(r,l,x,1.682,1.425,2.562,4,2,.078,0x475955)
 }
 trellis(r,l,1.989,8.221)
}

function courtyard(q,l){
 const r=left(q),a=2.637,b=8.492,h=3.053
 r.front(a*.5,1.568,0,a,2.961,ivory,M.STUCCO)
 r.front((b+q.len)/2,1.568,0,q.len-b,2.961,ivory,M.STUCCO)
 q.front(0,4.682,0,q.len,3.267,stucco,M.STUCCO)
 edge(r,a,0,a,-1.74,.068,h,0x9d8866)
 edge(r,b,-1.74,b,0,.068,h,0x867152)
 const p=r.sub(0,-1.017)
 p.front((a+b)/2,1.66,-.21,b-a,3.116,0x544735,M.STUCCO)
 sash(p,l,[a+.019,4.238,5.71,6.482,7.59,b-.021],{frame:deep,sill:.683,head:2.766,
  base,doors:[3],clear:true,blind:0x423b30,transom:2.386,kick:.255,fill:0xc1a57d})
 q.box(0,3.062,.062,q.len,.221,.177,timber,M.PLANK)
 r.box((a+b)/2,3.138,-.849,b-a,.251,1.923,deep,M.PLANK,32)
 for(let y of [3.389,5.768,6.026])q.box(0,y,.073,q.len+.093,.162,.215,timber,M.PLANK,51)
 for(let x of [0,2.631,4.551,6.51,8.492,9.191])r.box(x,4.579,.061,.149,3.059,.141,sand,M.PLANK,15)
 for(let x of [a+.062,5.71,b-.052])r.box(x,1.603,.046,.116,2.951,.17,timber,M.PLANK,15)
 if(l)lattice(r,l,1.447,1.423,1.476,2.545,3,2,.09)
}

function ash(q,l){
 q.front(0,3.209,0,q.len,6.281,stucco,M.STUCCO)
 const r=boards(q,l,3,-.043)
 lattice(r,l,3.436,1.733,.182,2.581,4,5,.082)
 lattice(r,l,1.144,1.468,1.245,2.479,3,3,.082)
 trellis(r,l,1.475,6.51)
}

function shell(f,l,g){
 if(g)g.poly(ring(f,side))
 perimeter(f,wall,(q,i)=>{
  if(g){
   if(i===2)timberEntry(left(q),0,g)
   return
  }
  if(i===0)courtyard(q,l)
  else if(i===1)sideWindows(q,l)
  else if(i===2)main(q,l)
  else if(i===3)ash(q,l)
  else{
   q.front(0,3.207,0,q.len,6.274,i===4?ivory:stucco,M.STUCCO)
   if(i>4){
    q.box(0,.281,.018,q.len-.167,.261,.097,timber,M.PLANK)
    q.box(0,5.941,.074,q.len-.226,.179,.188,sand,M.PLANK)
   }else{
    boards(q,l,4)
    for(let x of [-3.351,-1.129,1.131,3.358])lattice(q,l,x,1.831,1.467,2.571,3,2,.072)
   }
  }
 })
 if(!g)interlockingHips(f,l)
}

export const academy=site(44749,(b,r,l)=>{
 const f=cal(b)
 shell(f,l)
 forecourt.draw(f,l)
},(g,f)=>{
 shell(f,0,g)
 forecourt.block(g,f)
},forecourt.grade,forecourt.extent)
