import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,reveal,door,barnLamp,shade} from './millwork.js'
import {tracklights,counter,tablet} from './display.js'
import {pots} from './garden.js'
import {walls,sash,bracket,emblem,pendants} from './laneDetails.js'

import {display} from './laneGlass.js'

import {floristCars} from './laneCars.js'
import {clayHip} from './laneMozart.js'

// 453 Waverley, formerly Stapleton's. A tiny hip roof, a shop one
// window deep across the street, and tall buckets in tiers by the door.
const porcelain=0xe9dfc9,leaf=0x445b45,wood=0x6b4b35,shadow=0x393736
const colors=[0xffb72c,0xd23843,0xffffef,0xe47794,0xab71bf,0xed7e38,0xf3cf91]
const bucketLabel=()=>emblem('michaelas-pail',125,41,[
 ["Michaela’s",62,14,109,17,'Script',510],['F L O W E R S',62,30,74,8]
],'#2e3730')
function bunch(q,l,R,col,h=.84,white=true){
 if(!l)return
 const p=white?0xf2eee4:0x394336
 q.pole(0,0,0,.371,.127,p,M.MATTE,.172,l===2?12:6)
 q.pole(0,0,.343,.035,.182,p,M.MATTE,.184,9)
 q.pole(0,0,.381,.006,.163,0x385036,M.MATTE,.16,8)
 if(l===2){
  q.front(0,.195,.156,.169,.056,paper,M.SIGN,bucketLabel())
  q.ring(0,.331,.078,.158,.143,.007,0x918b7c,M.METAL,7,pi,TAU)
 }
 // Uneven cuts and different colours within each bunch.
 const n=l===2?8:4
 for(let j=0;j<n;j++){
  const a=j*2.399+R.b(0,.619),r=j?R.b(.079,.189):0
  let x=r*sin(a),z=r*cos(a),y=h+R.b(-.073,.078)-(j?.062:0)
  let stem=R.pick([0x415932,0x7a8938,0x5c6f2f,0x536437])
  const fill=tint(col,R.b(.819,1.18)),width=R.b(.103,.164)
  q.b.spray(q.p(x*.72,(y+.286)*.5,z*.72),a+q.a,.166,.247,y-.142,a*.106,stem,M.SHRUB,[0,.82,.39])
  if(l===2)q.pipe([x*.37,.342,z*.37],[x,y,z],.008,stem,M.MATTE,.006,4)
  q.b.spray(q.p(x,y,z),q.a+a,.28,width*1.68,width*1.58,a,fill,M.FLOWER,[0,.79,.43])
  if(l===2){
   let g=q.sub(x,z,a,y)
   g.disk(0,0,.029,width*.439,width*.384,fill,M.MATTE,8)
   g.disk(0,0,.032,width*.143,width*.149,col===0xffb72c?0x6e421c:0xffce6f,M.MATTE,6)
   q.b.spray(q.p(x,y+.032,z),q.a+a+pi/2,-.59,width*1.536,width*1.541,-a,fill,M.FLOWER,[0,.86,.27])
  }
 }
}
function rack(q,l,s,R){
 const w=s<0?1.066:1.192
 if(!l)return
 q.box(0,.376,-.227,w,.394,.448,0x6d6e53,M.PLANK)
 q.box(0,.551,-.204,w+.024,.066,.464,0x998665,M.PLANK)
 for(let i=0;i<3;i++){
  let x=(i-1)*.394
  bunch(q.sub(x,-.218,R.b(-.294,.187),.585),l,R,colors[(i+2+(s>0?3:0))%7],R.b(.706,.936),i!==1)
  if(i!==2)bunch(q.sub(x+.155,.182,R.b(-.16,.16),.182),l,R,colors[(i*2+(s>0?0:4))%7],R.b(.71,.826))
 }
}
function florist(b,r,l){
 let f=new Frame(b,351.462,-43.521,1.551),R=rng(453)
 const y=4.617
 // A full unbroken ceiling catches the shade of the tiled overhang.
 let roof=f.sub(0,-6.325,-pi/2)
 roof.box(0,y-.103,0,15.869,.151,4.085,porcelain,M.STUCCO)
 clayHip(roof,l,16.283,4.331,y+.064,.931,0x9e5330,.048)
 walls(f,-2.027,2.027,.055,y,[[0,3.571,.155,3.033]],porcelain)
 const q=display(f,l,0,3.571,3.033,0,1.077,'453',{trim:leaf,sill:.361,frame:porcelain,d:6.102,wall:0xd5c8ae,cross:2.398,coating:.357,spacing:1.7})
 f.box(0,.154,.794,3.987,.042,1.632,0xbab4a4,M.STONE)
 if(l){
  for(let j=-6;j<=6;j++)f.flat(.302*j,.178,.786,.011,1.616,0x887e6e,M.CONCRETE)
  for(let j=0;j<6;j++)f.flat(0,.179,.02+j*.305,3.876,.009,0x82796b,M.CONCRETE)
 }
 f.box(0,3.908,.108,3.578,.929,.226,leaf,M.PLANK)
 f.front(0,3.914,.225,3.455,.824,0xeee6cd,M.PLANK)
 sign(f,0,4.018,.231,3.033,.472,"Michaela’s",0x395342,'Script',604,1)
 sign(f,0,3.648,.236,2.497,.16,'FLOWER SHOP',leaf,'Fraunces',579,8)
 shade(f,0,3.37,3.856,.006,1.153,leaf,l,'','Sans',0, .369,.182)
 for(let s of [-1,1]){
  rack(f.sub(s*1.264,.79),l,s,R)
  if(l)barnLamp(f,s*1.309,4.305,.121,l,leaf)
  let a=f.sub(s*2.019,-7.107,-s*pi/2)
  let w=s<0?[[-.078,1.206,.111,2.572],[3.077,2.64,1.105,2.731]]:[]
  walls(a,-7.112,7.113,.054,y,w,porcelain)
  a.box(0,.243,.035,14.176,.318,.105,0xa89b81,M.STONE)
  if(s<0){
   let d=reveal(a,-.078,1.206,.111,2.572,.158,porcelain)
   door(d,0,0,1.169,2.367,leaf,l,'',false,23,false,1.776)
   sash(a,l,3.077,2.64,1.105,2.731,porcelain,leaf,3,2.133)
  }
  if(l){
   bracket(a.sub(0,-.038),l,13.986,y-.145,.178,.939,wood,.081)
   a.pole(-6.742,.067,.158,4.393,.058,0x6b5d48,M.METAL)
  }
 }
 let k=f.sub(0,-14.216,pi)
 k.front(0,2.333,0,4.053,4.597,porcelain,M.STUCCO)
 door(k,.477,.06,1.112,2.254,leaf,l,'453',false,23,false,1.946)
 if(l){
  for(let j=0;j<3;j++){
   let t=q.sub([-1.166,1.249,-1.128][j],[-1.418,-.838,-3.024][j],j*.499)
   t.pole(0,0,.171,.605,.321,wood,M.PLANK,.256,7)
   bunch(t.sub(0,0,0,.777),l,R,colors[(j*2+2)%7],R.b(.75,.982))
  }
  counter(q.sub(.2,-4.311),2.596,1.18,.635,leaf,0xb99974)
  tablet(q,.73,-4.184,1.191,l)
  for(let i=0;i<5;i++)pots(q,(i-2)*.608,-5.592,R,l,.701,colors[i],.655)
  q.box(0,.439,-5.722,3.187,.432,.611,0x45382d,M.PLANK)
  tracklights(q,0,-2.735,2.984,3.076,4,l)
  for(let s of [-1,1])pendants(q,l,s,-.689,2.143,3.045,1,1,0xe7dac2)
 }
 // Access lane to Kipling and the five little marked bays behind 453.
 let deck=new Frame(b,373.726,-43.131)
 deck.box(0,.105,0,14.735,.074,5.439,0x786e66,M.ROAD)
 for(let j=0;j<=5;j++)deck.flat((j-2.5)*2.952,.145,0,.098,5.246,0xe0d9c9,M.CONCRETE)
 for(let j=0;j<5;j++)deck.box((j-2)*2.952,.215,1.629,1.977,.148,.202,0xbeb39e,M.CONCRETE)
 deck.box(0,.208,2.654,14.751,.156,.175,0xad9f8c,M.CONCRETE)
}
export const floristBlock={57591:florist}
export function floristBarrier(g,r){
 if(r[0]!==57591)return false
 const f=new Frame(null,351.462,-43.521,1.551)
 g.rect(f,0,-7.102,4.049,14.211)
 for(let s of [-1,1])g.rect(f,s*1.264,.743,1.186,.952)
 floristCars(g)
 return true
}
