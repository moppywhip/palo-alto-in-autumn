// A rectangular return stair with one flat landing. Collision reserves
// the whole landing so a visitor can take either the inside or outside
// of the turn. Only the guided walk follows the semicircular line.
import {M,ceil,hypot} from '../palette.js'
import {point,range} from '../stanfordMall/axis.js'
import {barrier} from '../stanfordMall/shopfront.js'
import {install} from './structures.js'
import {sides} from './promenade.js'

const iron=0x38312b,oak=0x80533c,plaster=0xede8df,gold=0xc29e64
function railing(p,a,b,l){
 const [x,y,z]=a,[X,Y,Z]=b
 if(hypot(x-X,z-Z)<.01)return
 p.pipe([x,y+.991,z],[X,Y+.991,Z],.042,oak,M.MAPLE,.042,9)
 p.beam([x,y+.116,z],[X,Y+.116,Z],.048,.036,iron,M.METAL)
 const m=ceil(hypot(x-X,z-Z)/(l===2?.119:l?.356:1.147))
 for(let i=0;i<=m;i++){
  const t=i/m,post=i===0||i===m||i%8===0
  const u=x+(X-x)*t,v=y+(Y-y)*t,w=z+(Z-z)*t
  const d=post?.037:.016
  p.box(u,v+.514,w,d,post?1.055:.879,d,iron,M.METAL)
  if(l&&post)p.box(u,v+.897,w,.049,.081,.049,gold,M.CHROME)
 }
}
function steps(q,[f,rise,n],l){
 const {width,fold:{leg,pitch,depth}}=f
 const half=rise*.5,D=leg+depth,B=pitch+width*.5,A=pitch-width*.5
 const dy=half/n,dx=leg/n
 q.box(leg+depth/2,half-.118,0,depth,.236,2*B+.116,oak,M.STRIP_OAK)
 for(let s of sides){
  const v=s*pitch,y=s>0?0:rise
  for(let j=0;j<n;j++){
   const x=(j+.5)*dx,h=y+(j+.5)*dy*s
   q.box(x,h-.104,v,dx+.015,.208,width+.058,oak,M.STRIP_OAK)
   if(l)q.box(x-s*(dx/2+.011),h-.022,v,.037,.045,width+.073,0xb6926b,M.MAPLE)
  }
  for(let offset of sides){
   const a=v+offset*width/2
   q.beam([0,y-.038,a],[leg,half-.038,a],.235,.078,iron,M.METAL)
   railing(q,[0,y,a],[leg,half,a],l)
  }
  railing(q,[leg,half,s*B],[D,half,s*B],l)
  // The parapet around the well is above and outside the two runs.
  railing(q,[0,rise,(B+.103)*s],[D+.137,rise,(B+.103)*s],l)
  q.box((D+.137)*.5,rise-.376,s*(B+.112),D+.14,.761,.057,plaster,M.STUCCO)
  q.box((D+.137)*.5,rise-.008,s*(B+.118),D+.152,.047,.114,oak,M.MAPLE)
  const z=s*B
  if(s>0){
   const top=q.p(leg,half-.04,z)
   q.b.quad(q.p(0,0,z),q.p(leg,0,z),top,q.p(.02,.009,z),plaster,M.STUCCO)
  }else q.box(leg*.5,half*.5-.003,z,leg,half-.007,.073,plaster,M.STUCCO)
  q.box(leg+depth*.5,half*.5-.1,z,depth,half-.2,.08,plaster,M.STUCCO)
 }
 railing(q,[D,half,B],[D,half,-B],l)
 railing(q,[leg,half,A],[leg,half,-A],l)
 railing(q,[D+.137,rise,-B-.103],[D+.137,rise,B+.103],l)
 railing(q,[0,rise,-A],[0,rise,B+.103],l)
 q.box(D-.079,half*.5-.119,0,.159,half-.238,2*B,plaster,M.STUCCO)
 q.box(D+.124,rise-.381,0,.078,.763,2*B+.196,plaster,M.STUCCO)
 q.box(.062,rise-.383,.017,.136,.768,2*B+.213,plaster,M.STUCCO)
 q.box(.064,half,-pitch,.18,rise-.206,width+.045,plaster,M.STUCCO)
 q.box(leg*.5,half*.5,0,leg,half,A*2-.011,plaster,M.STUCCO)
}
export function switchback(decks,f,rise,n=18){
 const {q,width,fold:{leg,pitch,depth}}=f
 const D=leg+depth,B=pitch+width*.5,A=pitch-width*.5
 for(let [level,deck]of decks.entries())deck.nav.push(g=>{
  barrier(g,q,[[0,B],[D,B],[D,-B],[0,-B]],.046)
  barrier(g,q,[[0,A],[leg,A],[leg,-A],[0,-A]],.051)
  g.wall(...point(q,0,level?B:-B),...point(q,0,level?-A:A),.051)
 })
 install(decks[0],q,steps,[f,rise,n],D+.762)
 return range(-.057,-B-.109,D+.112,B+.109).map(([x,z])=>point(q,x,z)).flat()
}
