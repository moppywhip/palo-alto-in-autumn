import {M,ceil} from '../palette.js'
import {letters,slab,vents} from '../stanfordMall/shopfront.js'
import {footprint} from '../stanfordMall/axis.js'
import {galleries} from '../stanfordMall/storeys.js'
import {heights,well} from './nmPlan.js'
import {rails,movingStair} from './nmCourt.js'
import {north,wall,floor,toShop,attic,northRoom,court,entries,flights} from './northPlan.js'
import {openRoof,sides} from './promenade.js'
import {portico,brick,lintel} from './gardenArches.js'
import {install,block} from './structures.js'

const milk=0xece5dc,oak=0x95674b,sable=0x473727,rust=0xb16f4d
function brickWing(f,[w,sign,k],l){
 const y=k===2?4.783:10.06
 f.box(0,y*.5,-.274,w+.035,y,.512,brick,M.BRICK)
 f.box(0,.107,.009,w,.214,.172,0xba9478,M.BRICK)
 f.box(0,y-.037,-.122,w+.092,.177,.755,0xd0b596,M.STONE)
 if(sign){
  const x=k===2?0:8.622
  letters(f,x,k===2?2.582:6.607,.072,k===2?13.26:16.72,k===2?1.694:1.816,'NORDSTROM',0x453d37,'Sans',480,7,false,.162)
 }
 if(k===2)return
 f.box(0,9.044,.566,w+.156,.356,1.252,lintel,M.PLANK)
 f.box(0,8.986,1.189,w+.204,.544,.184,lintel,M.PLANK)
 if(!l)return
 for(let i=0;i<w-.429;i+=.642)f.box(i-w*.5+.309,8.821,.573,.132,.183,1.125,sable,M.PLANK)
}
function slope(f,[w,hip],l){
 // The field tiles stop at a raised ridge. Keep them on the outside of
 // the second-storey ceiling even on the short returns of the wings.
 const n=ceil(w/.253),step=w/n
 const low=9.303,top=11.933,d=7.318
 const a=(x,z)=>f.p(x,low+top*z-low*z,1.391-(d+1.391)*z)
 f.b.quad(a(-w*.5,0),a(w*.5,0),a(w*.5-hip,1),a(-w*.5+hip,1),rust,M.ROOF)
 if(!l)return
 for(let i=0;i<n;i++){
  const c=[0xb6764f,0xb96f42,0xb76b49,0xae7049,0xc07d55][(i*7+3)%5]
  const x=(i-(n-1)*.5)*step
  f.pipe([x,low,1.43],[x,9.569,.609],.099,c,M.STONE,.104,7)
  if(l===2)f.pipe([x,low,1.439],[x,low,1.446],.065,0x5d4538,M.STONE,.065,7)
 }
}
function skins(plan,decks){
 for(let k of [0,2]){
  const p=k===0?floor:attic
  for(let i=0;i<p.length;i++){
   const f=wall(p,i,k),R=f.len/2,e=k?null:entries.find(t=>t.edge===i)
   let spans=[[-R,R]]
   if(e){
    spans=[[-R,e.x-e.width*.5],[e.x+e.width*.5,R]]
    portico(plan,e)
   }
   for(let [a,b]of spans){
    const w=b-a
    if(w<.06)continue
    const g=f.sub((a+b)*.5,0)
    install(plan,g,brickWing,[w,k===2?i===9:i===10,k],w*.5+1.92)
    if(k===0)block(plan,g.sub(0,-.21),w,.536)
   }
   if(!k){
    if(i!==1&&i!==3&&i!==2)install(plan,f,slope,[f.len+1.721,Math.min(f.len*.29,3.62)],R+7.906)
    install(plan,f,p=>{
     p.box(0,7.413,-.451,f.len,4.774,.363,milk,M.STUCCO)
     p.box(0,5.191,-.624,f.len,.271,.213,oak,M.MAPLE)
    },null,R+.72)
   }
   block(decks[k||1],f.sub(0,-.246),f.len,.823)
  }
 }
}
function lightwell(q,_,l){
 const brass=0xc39e69
 q.box(0,4.087,0,10.755,.223,11.47,0xf9eaca,M.GLOW)
 for(let s of sides){
  q.box(s*4.982,3.931,0,.462,.537,11.606,oak,M.MAPLE)
  q.box(0,3.92,s*5.47,10.113,.539,.571,oak,M.MAPLE)
 }
 for(let i=-4;i<=4;i++){
  q.box(1.066*i,3.951,0,.06,.126,10.663,brass,M.METAL)
  q.box(0,3.961,1.196*i,9.731,.094,.056,brass,M.METAL)
 }
 if(!l)return
 for(let s of sides)for(let j=-2;j<=2;j++)q.pole(4.871*s,j*1.846,3.664,.097,.087,0xf8e2b6,M.GLOW)
}
export function northHouse(plan){
 const decks=galleries(plan,northRoom,heights,flights)
 const {w,run}=well,z=-.535,x=9.392
 const hole=[[x-run/2,z-w],[x-run/2,z+w],[x+run/2,z+w],[x+run/2,z-w]]
 plan.envelope(toShop(floor))
 plan.surface(toShop(floor),heights[0],M.TERRAZZO,0xe6decf,2,4.221)
 for(let k=0;k<=2;k++){
  const q=north(null,heights[k])
  if(k){
   const tile=k===1?M.TRAVERTINE:M.TERRAZZO
   install(plan,q,f=>{
    openRoof(f,f.b,floor,hole,-.479,.479,milk,M.STUCCO)
    f.b.poly([k===1?floor:attic,hole].map(p=>footprint(f,p)),f.y+.004,0xe1d4c4,tile)
   },null,72.55)
  }
  rails(decks[k],k,court(k))
 }
 install(plan,north(null,heights[2]),f=>{
  slab(f,attic,4.358,.375,0x8c8075,M.AGGREGATE,brick,milk)
  vents(f.sub(0,0,0,4.744),29,-14,5.639,3.219,1)
  vents(f.sub(0,0,0,4.744),31,-5,6.114,2.792,1)
 },null,64.11)
 install(plan,court(2),lightwell,null,8.626)
 for(const f of flights)install(decks[f.from],f.q,movingStair,null,7.14)
 skins(plan,decks)
 return decks
}
