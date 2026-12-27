// 425–429 University at Kipling. The 2020 laser section catches
// construction, so the upper levels use the public elevation datums.
import {M,pi,TAU,ceil,round,sin,cos,min,max,abs,rng,tint} from './palette.js'
import {Frame,edge,segment} from './mesh.js'
import {sign} from './atlas.js'
import {iron,silver,paper,bronze,door,pane,reveal,shell} from './millwork.js'
import {glass,glazing} from './display.js'
import {side,sides,openings,wall,balcony,crown,grille} from './eastMasonry.js'

const levels=[0,4.572,8.23,11.735,15.24]
const pale=0xe0cbb1,stone=0xdec6aa,metal=0x939a98,steel=0x7b8381,deep=0x4f5654
function screened(q,l,door=false){
 const w=q.w,b=q.s,h=q.h
 q.front(0,(h+b)/2,-.162,w+.027,h-b,0x332f2c)
 q.front(0,h-.627,-.139,w+.022,1.281,0x51484a,M.GLASS)
 if(!l)return
 let R=rng(q.x+q.z),n=ceil(w/1.44)
 // The paper behind the glazing has a visibly uneven upper edge and
 // independent joins from those of the floor-to-ceiling metal framing.
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5),H=R.b(2.149,2.214)
  q.front(x,b+H/2,-.107,w/n,H,tint(0xd5c1a2,R.b(.957,1.057)),M.FABRIC)
  if(l===2){
   q.box(x-w/n/2,b+1.094,-.098,.014,2.161,.017,0x99866e,M.FABRIC,13)
   q.front(x+.14,b+H-.041,-.091,.163,.048,0xe8d5b2,M.FABRIC)
  }
 }
 glazing(q,0,w,b,h,door?2:ceil(w/2.015),metal,l,0,2.959,.048,.739)
 if(door)for(let s of sides){
  q.pole(s*.17,.092,1.11,1.031,.016,silver,M.CHROME)
  for(let y of [1.168,2.084])q.pipe([s*.17,y,-.027],[s*.17,y,.093],.017,silver,M.CHROME)
 }
}

function sunshade(q,l,x,w,y){
 if(!l)return
 const n=ceil(w/2.294)
 for(let i=0;i<=n;i++){
  const u=x+w*(i/n-.5)
  q.box(u,y-.334,.308,.052,.665,.052,steel,M.METAL,31)
  q.box(u,y,.14,.054,.057,.357,steel,M.METAL,31)
 }
 for(let j=0;j<5;j++)q.box(x,y-.135*j,.197,w,.032,.271,metal,M.METAL)
}

function finWindow(q,l,shade=true){
 const {w,s,h}=q
 q.front(0,(s+h)/2,0,w,h-s,0x5d747e,M.GLASS)
 const n=w>2?ceil(w/2.15):1
 if(l)for(let i=0;i<=n;i++){
  const u=w*(i/n-.5)
  q.box(u,(s+h)/2,.029,.037,h-s,.069,steel,M.METAL,29)
 }
 if(l)for(let y of [s,h])q.box(0,y,.034,w,.056,.086,steel,M.METAL,29)
 if(shade)sunshade(q,l,0,w,h-.049)
}

function lower(f,l,w,front){
 const bays=front?[[.447,6.043],[6.565,12.076],[12.671,13.363],[13.89,15.896],[16.566,17.213],[17.809,23.312],[23.906,w-.186]]:
 [[.16,5.943],[6.553,12.074],[12.708,14.913],[15.61,21.987],[22.693,w-.621]]
 for(let [j,q] of openings(f,w,0,4.589,pale,M.LIMESTONE,bays.map(([a,b],j)=>[a,b,front&&(j===2||j===4)?2.341:.166,4.014,.144])).entries()){
  const door=front?j===3:j===2
  if(q.w<1.1)finWindow(q,l,false)
  else screened(q,l,door)
  if(l&&q.w>3.5){
   let X=q.w/2-.593
   for(let s of sides)q.pipe([s*X,4.021,.077],[s*X,2.961,1.119],.024,silver,M.CHROME,.024,6)
   q.box(0,2.939,.581,q.w+.171,.079,1.102,0x879292,M.METAL)
   q.box(0,2.932,1.138,q.w+.186,.114,.088,silver,M.METAL)
   glass(q.sub(0,0),0,q.w,2.889,2.911,1.163,.783)
  }
 }
 if(front){
  f.box(16.901,1.963,.039,.48,.301,.041,paper,M.STONE)
  sign(f,16.89,1.964,.078,.352,.118,'429',iron,'Sans',530,7)
  f.box(12.954,1.957,.039,.483,.301,.041,paper,M.STONE)
  sign(f,12.954,1.949,.074,.358,.116,'425',iron,'Sans',530,7)
 }
 const top=openings(f,w,4.582,levels[2],stone,M.LIMESTONE,bays.map(([a,b],i)=>[a,b,5.096,7.913,front&&i===3?1.78:.149]))
 for(let [j,q] of top.entries()){
  if(front&&j===3){
   q.front(0,6.49,0,q.w,2.879,0x425961,M.GLASS)
   balcony(q,l,0,5.107,q.w-.04,1.762,metal,.817,false)
  }else finWindow(q,l,q.w>1.032)
 }
 for(let y of [levels[1],levels[2]-.062]){
  f.box(w/2,y,.018,w,.037,.061,0x9c8873,M.STONE,29)
  if(l)for(let [a,b] of bays)f.front(a-.204,y+.16,.016,.017,.323,0xa08b72)
 }
 f.box(w/2,8.239,.027,w+.046,.081,.166,0xc6b9ab,M.METAL)
}

function apartment(f,l,w,h,front){
 const bays=max(1,round(w/4.602))
 const step=w/bays,t=levels[h],H=levels[h+1]
 for(let i=0;i<bays;i++){
  const bay=f.sub(i*step,0)
  const wide=front?i%3!==1:i%2===0
  let gap=wide?.367:.817
  let [q]=openings(bay,step,t,H-.169,0xd6c8b9,M.LIMESTONE,[[gap,step-gap,t+.194,H-.663,.132]])
  pane(q,0,q.w,q.s,q.h,wide?3:2,metal,23,l,.015,q.h-.642,.054,0x889497)
 }
 f.box(w/2,H-.123,.315,w+.446,.209,1.538,0xeee7de,M.STONE)
 if(l){
  glass(f,w/2,w,t+.011,t+1.017,1.341,.616)
  for(let i=0;i<=bays*2;i++)f.box(w*i/(bays*2),t+.546,1.341,.044,1.088,.043,silver,M.METAL)
  f.box(w/2,t+1.061,1.341,w+.089,.045,.049,silver,M.METAL)
  for(let j=0;j<bays;j++)f.pole((j+.5)*step,.714,H-.236,.039,.082,0xffddab,M.GLOW,.081,8)
 }
}

export function kiplingPost(b,r,l){
 const f=side(b,r),right=side(b,r,4),W=f.len,D=right.len
 shell(b,[r[0],r[1],levels[2],r[3],r[4]],l,pale,M.LIMESTONE,'NE')
 lower(f,l,W,true)
 lower(right,l,D,false)
 for(let i=2;i<4;i++){
  let set=i===2?2.484:6.044
  let w=W-set-1.76,d=D-set-1.773,h=levels[i+1]
  let v=f.sub(1.76,-set)
  apartment(v,l,w,i,true)
  apartment(v.sub(w,0,-pi/2),l,d,i,false)
  const t=levels[i],H=h-t
  v.box(w/2,t+H/2,-d/2,w,H,d,0xded4c8,M.STONE,26)
  v.box(w/2,t-.097,-d/2,w+3.162,.201,d+3.122,0xcfbda1,M.CONCRETE)
  v.box(w/2,h-.051,-d/2,w+2.293,.146,d+2.173,0xe2dfda,M.STONE)
 }
 f.box(W*.42,15.924,-17.48,4.453,1.519,5.441,0x948973,M.STUCCO)
 f.box(W*.42,16.766,-17.48,4.637,.151,5.51,0xd4ccbf,M.METAL)
 if(l){
  const service=f.sub(W*.42,-14.728)
  grille(service,0,15.991,.02,3.613,.914,0xb6b6ac,l)
 }
}
