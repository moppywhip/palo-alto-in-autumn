// North-east corner. The suspended canopy returns around the corner,
// independent of the steel-framed glass. Its outer face is a second view
// into the front gallery from Portico Way.
import {M,pi,sin,cos,rng,max,tint} from '../palette.js'
import {sign,textFit,pic} from '../atlas.js'
import {local,point} from './axis.js'
import {rack,display,desk,rounded,runway,lamp,box,rackway,stand,fill,worker} from './retail.js'
import {casement,roomShell,address,entryPair} from './lease.js'
import {milk,black,glow,rail,letters,wall,span,slab,chrome,canopy} from './shopfront.js'
import {form,stack,folded} from './merch.js'
import {fitting,wardrobe,mirror,riser,spots} from './fittings.js'
import {skims as u,shoulder,fore} from './aaPlan.js'
import {high} from './aaShell.js'

const {w,d,entry:E,width:a}=u
const depth=shoulder-fore
const matcha=0x786355,espresso=0x52372e,fawn=0xc29773,bare=0xd1ad93,wallTone=0xe5d0b9
const copper=0x74554b,blush=0xdeb49c,cloud=0xf7efdb,pine=0xa68467,mink=0xae8172
const H=5.414,p=pi*.5
const tones=[
 [0xf8ebd6,0xe9c9a8,0xc39979,0xae8066,0x90634e,0x693e32,0x3a2724],
 [0xf4e3d3,0xcdbaa5,0x998675,0x766556,0x605040,0x413735,0x232323],
 [0x492929,0x5b2b2c,0x774540,0x9b5c51,0xbf816e,0xcf9178,0xe9bfa5],
 [0x241a19,0x331d18,0x633832,0x523632,0x43312e,0x372f2c,0x393735]
]
function gallery(q,l,end,door){
 const e=door?E:end*.5
 wall(q,0,end,H,high-H,bare,M.STUCCO,.314,.026)
 rail(q,0,end,H,.226,.131,espresso,-.051)
 rail(q,0,end,high-.101,.281,.051,mink,-.077)
 let A=e-a*.5,B=e+a*.5
 if(door){
  for(let [x,X]of [[0,A],[B,end]]){
   casement(q,l,x,X,.153,2.929,2,copper,-.099,.129,0,.302,.061)
   wall(q,x,X,0,.155,espresso,M.METAL,.254,.011)
  }
  entryPair(q,l,u,2.928,copper,-.158,0xb7946f,false,2.637)
  address(q,l,e,2.745,-.104,.553,1040,milk)
 }else{
  casement(q,l,0,end,.151,2.929,5,copper,-.105,.129,0,.34,.056)
  wall(q,0,end,0,.152,espresso,M.METAL,.226)
 }
 casement(q,l,0,end,3.114,H,6,copper,-.115,.189,0,.309,.071)
 for(let x of [0,end])q.box(x,H*.5,-.095,.136,H,.205,espresso,M.METAL)
 let b=door?-.994:.013,c=door?end-.072:end+.934
 rail(q,b,c,3.036,1.064,.146,copper,.437)
 rail(q,b,c,3.031,.091,.209,espresso,.988)
 rail(q,b,c,3.093,.828,.053,0x958a80,.432,M.STONE)
 if(l){
  for(let i=0;i<=8;i++){
   let x=b+(c-b)*i/8
   q.box(x,2.952,.447,.053,.091,1.061,espresso,M.METAL)
   if(i>0)q.pole(x-(c-b)/16,.744,2.934,.053,.052,glow,M.GLOW)
  }
 }
 letters(q,end*.5,5.962,.101,2.483,.568,'SKIMS',0x6a4537,'Sans',990,-3,false,.067)
}
// The ribbons pass up the wall to become bracket arms over the
// hanging product. Pair each folded-pile well with an adjacent rail.
function contour(q,l,w,d,t,j){
 const rim=tint(bare,.772)
 rounded(q,.014,.392,w,d,.183,wallTone,M.TRAVERTINE)
 q.box(0,1.428,-d*.411,w,2.511,.139,0xbf9980,M.STUCCO)
 for(let s of [-1,1]){
  q.box(w*s*.488,1.479,0,.066,2.136,d-.11,blush,M.TRAVERTINE)
  if(l===2)q.box(w*s*.477,1.518,.198,.015,2.078,.012,glow,M.GLOW)
 }
 if(!l)return
 if(j%2===1){
  rack(q.sub(0,.034),w-.204,l,t,1,rim,1.892,true)
  q.box(0,2.079,.01,w,.059,d,wallTone,M.LIMESTONE)
 }else{
  let R=rng(q.x*41-q.z)
  for(let i=0;i<4;i++){
   let y=.846+i*.449
   q.box(0,y,0,w-.039,.042,d-.032,wallTone,M.LIMESTONE)
   let n=Math.floor(w/.579)
   for(let k=0;k<n;k++)stack(q.sub((k+.5-n*.5)*(w-.099)/n,0,0,y+.024),t[(k+i)%t.length],l,R,i%2+2)
  }
 }
 q.box(0,2.553,0,w,.051,d,rim,M.METAL)
 q.box(0,2.51,.165,w-.071,.024,.091,glow,M.GLOW)
}
function isle(q,l,w,d,t){
 rounded(q,.021,.86,w,d,d/2,fawn,M.TRAVERTINE)
 rounded(q,.878,.064,w+.07,d+.035,d/2,wallTone,M.LIMESTONE)
 let n=Math.floor(w/.487)
 const R=rng(q.x-q.z)
 for(let i=0;i<n;i++)for(let s of [-1,1]){
  let u=(i+.5-n*.5)*(w-.095)/n
  stack(q.sub(u,s*.189,0,.947),t[(i+(s===1?0:3))%t.length],l,R,1+(i%3))
 }
}
const items=[
 [2.046,-1.357,2.125,1.119,.097,'window',0],
 [7.428,-1.11,2.282,1.174,-.046,'window',2],
 [1.182,-4.754,3.641,1.219,p,'window',1],
 [8.746,-4.441,3.631,.651,p,'niche',1],
 [4.918,-5.322,3.286,1.132,0,'isle',0],
 [7.718,-8.025,2.201,.673,p,'rail',1],
 [2.916,-9.027,3.691,.728,p,'rail',2],
 [.592,-11.229,4.214,.727,-p,'niche',0],
 [8.778,-11.611,3.529,.654,p,'niche',2],
 [4.951,-12.794,3.325,1.259,0,'isle',3],
 [.512,-15.369,3.537,.628,-p,'niche',3],
 [8.724,-16.339,3.064,.648,p,'niche',1],
 [4.541,-16.653,3.913,1.041,0,'counter',1],
 [1.372,-21.364,2.305,.411,0,'screen',3],
 [4.495,-21.374,2.339,.441,0,'screen',3],
 [7.86,-21.364,2.312,.421,0,'screen',3]
]
function draw(q,l){
 const right=q.sub(0,-depth,p)
 gallery(q,l,w,true)
 gallery(right,l,depth,false)
 roomShell(q,u,H,wallTone,M.STUCCO,14,matcha)
 wall(q.sub(0,-d,p),0,d-depth,0,H,wallTone,M.STUCCO,.161,.001)
 if(!l)return
 for(let x of [1.331,4.658,7.889])runway(q,l,x,-.728,x,-20.114,H-.181,10,copper)
 q.box(w*.5,H-.192,-8.616,w,.317,.186,wallTone,M.STUCCO)
 for(let x of [2.411,6.226])runway(q,l,x,-8.655,x,-20.614,3.217,6,milk)
 for(let z of [-10.782,-14.735,-18.956]){
  q.box(w*.5,3.237,z,w-.133,.063,.091,mink,M.METAL)
  for(let x of [2.411,6.226])q.pole(x,z,3.238,H-3.238,.012,pine,M.METAL)
 }
 mirror(q.sub(w-.218,-18.863,p),l,1.677,2.701,mink)
 mirror(q.sub(.227,-18.925,-p),l,1.665,2.701,mink)
 spots(q,l,items,(f,W,D,k,j)=>{
  let t=tones[j]
  if(k==='window'){
   rounded(f,.036,.269,W,D,D*.42,bare,M.TRAVERTINE)
   let n=W>3?3:2
   for(let i=0;i<n;i++)form(f.sub((i+.5-n*.5)*.829,.036-i%2*.183,-.466+i*.355,.303),l,t[i*2+1],false,.988+i*.055,false)
  }
  if(k==='niche')contour(f,l,W,D,t,j)
  if(k==='rail')rack(f,W-.129,l,t,1,copper)
  if(k==='isle')isle(f,l,W,D,t)
  if(k==='counter')desk(f,l,W,D,mink,M.TRAVERTINE,wallTone,'SKIMS',cloud)
  if(k==='screen')fitting(f,l,W,2.943,bare,matcha,0x926656,'')
 })
}
export function skims(plan){
 const {q}=u
 fill(plan,q,u.p,0xdbc4ae,M.TRAVERTINE)
 plan.nav.push(g=>{
  span(g,q,0,E-a*.5,-.092,.174)
  span(g,q,E+a*.5,w,-.092,.174)
  g.rect(q,.058,-d*.5,.168,d)
  g.rect(q,w-.063,-d*.5,.125,d)
  g.rect(q,w*.5,.062-d,w,.124)
 })
 rackway(plan,q,items)
 for(let row of [[6.266,-2.283,1.698,22,bare],[2.491,-3.854,2.616,25,0x77453f],[7.394,-5.427,-.087,29,espresso],[5.393,-6.759,1.771,23,0x684744],[6.073,-10.677,-1.471,26,0xac8376],[2.368,-14.53,2.914,32,0x333541],[3.886,-17.756,1.592,27,matcha]])stand(plan,q,...row)
 for(let x of [2.374,6.951])for(let z of [-1.716,-5.827,-10.475,-14.831,-18.99])lamp(plan,q,x,z,3.559,.805)
 worker(plan,q,w,d,draw)
}
