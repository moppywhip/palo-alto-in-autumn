// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement,Point} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {wall} from './calAshPlan.js'
import {W,E,N,S,slab,mid,piers,join,road,upper,left,right,crossEnd,crossStart,
        lowerCrest,northFall,ends,leg,depth,half} from './calThompsonPlan.js'

const concrete=0xaca697,floor=0x9e998e,steel=0x82928a,beam=0xb2ac9f
export const thick=.185
const endW=piers[2],endE=piers[12],lipW=piers[6],lipE=piers[8]

/** @param {Frame} f @param {number} k */
function decks(f,k){
 // Divide along each break in slope, including the two diagonal
 // seams at the ends of the upper Cambridge crossfall.
 /** @param {number} a @param {number} b @param {number} v @param {number} V */
 function span(a,b,v,V,diagonal=0){
  /** @param {number} x @param {number} z @returns {Point} */
  const vertex=(x,z)=>f.p(x,road(k,x,z===join&&v<join?join-.001:z),z)
  const p=[vertex(a,V),vertex(b,V),vertex(b,v),vertex(a,v)]
  const tint=k?floor:0x8c897e
  if(diagonal<0)p.push(/** @type {Point} */(p.shift()))
  /** @param {Point[]} q @param {number} c */
  function face(q,c){
   if(diagonal){
    f.b.tri(q[0],q[1],q[2],c,M.PEBBLE)
    f.b.tri(q[0],q[2],q[3],c,M.PEBBLE)
   }else f.b.quad(q[0],q[1],q[2],q[3],c,M.PEBBLE)
  }
  face(p,tint)
  if(k)face([p[0],p[3],p[2],p[1]].map(([x,y,z])=>[x,y-thick,z]),concrete)
 }
 // Opposing stairwells. Leave real openings in the upper slab.
 for(let [i,{x,z}]of ends.entries()){
  const outer=i?W:E,edge=i?endW:endE,stop=x+(i?-1:1)*(leg+depth)
  const a=Math.min(outer,edge),b=Math.max(outer,edge)
  if(!k){span(a,b,N,S);continue}
  span(a,b,N,z-half)
  span(a,b,z+half,S)
  span(a,i?stop:x,z-half,z+half)
  span(i?x:stop,b,z-half,z+half)
  const q=f.sub(x,z,i?pi:0)
  for(const sign of [-1,1]){
   const side=q.sub((leg+depth)/2,sign*half,sign>0?pi:0)
   side.front(0,upper-thick/2,0,leg+depth,thick,concrete,M.CONCRETE)
  }
  for(const sign of [-1,1])q.sub(sign>0?leg+depth:0,0,sign*pi*.5)
   .front(0,upper-thick/2,0,half*2,thick,concrete,M.CONCRETE)
 }
 span(endW,lipW,N,crossEnd,-1)
 span(lipW,lipE,N,crossEnd)
 span(lipE,endE,N,crossEnd,1)
 span(endW,lipW,crossEnd,join)
 span(lipE,endE,crossEnd,join)
 if(k){
  span(lipW,left,crossEnd,join)
  span(right,lipE,crossEnd,join)
 }else span(lipW,lipE,crossEnd,join)
 span(endW,lipW,join,S)
 span(lipW,lipE,join,S)
 span(lipE,endE,join,S)
}

/** @param {Frame} f @param {Detail} l */
function connector(f,l){
 const low=lowerCrest,high=upper-northFall
 const a=crossStart,b=crossEnd
 f.b.quad(f.p(left,low,a),f.p(right,low,a),f.p(right,high,b),f.p(left,high,b),floor,M.CONCRETE)
 // The low end rises out of the crest on GA. The high end meets
 // the open slot in GB. A service room sits under the high half.
 f.box(mid,1.432,(join+b)/2,right-left+.067,2.806,join-b-.014,0x9b9b90,M.CONCRETE,15)
 for(const [x,s] of [[left,-1],[right,1]]){
  f.beam([x,low+.156,a],[x,high+.156,b],.369,.154,concrete,M.CONCRETE)
  for(const h of [.562,.989])f.pipe([x,low+h,a],[x,high+h,b],.035,steel,M.METAL,.035,7)
  for(let j=0;j<=5;j++){
   const t=j/5
   f.pole(x,a+(b-a)*t,low+(high-low)*t+.183,.828,.043,steel,M.METAL)
  }
  if(!l)continue
  // Diagonal caution marks on the ends, facing both approaches.
  for(const [z,y] of [[a,low],[b,high]]){
   const q=f.sub(x,z,z===a?0:pi)
   q.front(0,y+.168,.015,.158,.279,0xe4bb57,M.WHITELINE)
   for(let j=-1;j<2;j++){
    const row=y+.147+j*.078
    q.b.quad(q.p(-.075,row,.019),q.p(.075,row+.036,.019),
     q.p(.075,row+.071,.019),q.p(-.075,row+.035,.019),0x373937,M.WHITELINE)
   }
  }
  const q=f.sub(x+s*.061,(join+b)/2,-s*pi/2)
  q.box(0,1.238,0,1.257,2.156,.085,0x696958,M.METAL)
  for(let j=0;j<6;j++)q.front(0,.39+j*.092,.046,.826,.043,0x343939,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
export function structure(f,l){
 // The recorded sidewalk ends about half a metre before the brick
 // line. Continue the surface through each of the pedestrian openings.
 f.flat(mid,.151,N-.246,E-W,.624,0xb2aba0,M.CONCRETE)
 decks(f,0)
 decks(f,1)
 connector(f,l)
 for(let i=2;i<=12;i++){
  const x=piers[i],high=road(1,x,join-.1),low=road(0,x,join+.1),top=road(1,x,join)
  if(i!==7)f.box(x,(top+.056)*.5,join,.417,top+.01,.461,beam,M.CONCRETE,15)
  if(!l)continue
  // Floor beams follow both planes but stop clear of the central
  // throat. No girder runs through the windscreen of a car going up.
  const v=join-.21
  f.beam([x,upper-.355,N+.301],[x,high-.355,crossEnd],.374,.237,beam,M.CONCRETE)
  if(i!==7)f.box(x,high-.356,(v+crossEnd)/2+.012,.245,.378,v-crossEnd-.024,beam,M.CONCRETE,45)
  f.box(x,top-.349,(S+join)/2,.248,.369,S-join-.263,beam,M.CONCRETE,47)
  if(i===2||i===12)continue
  if(i!==7)f.box(x,low+1.311,join+.24,.394,.391,.011,0xcdb160,M.MATTE)
 }
 // A continuous barrier between the rising aisle and the lower one.
 for(let i=2;i<12;i++){
  const a=piers[i],b=piers[i+1]
  const base=road(0,a,join),end=road(0,b,join)
  if(i<6||i>=8){
   f.b.quad(f.p(b,slab,join-.169),f.p(a,slab,join-.169),f.p(a,base+.23,join-.169),f.p(b,end+.23,join-.169),beam,M.CONCRETE)
   f.beam([a+.054,road(0,a+.054,join)+.129,join],[b-.054,road(0,b-.054,join)+.129,join],.277,.337,concrete,M.CONCRETE)
   for(const h of [.472,.954])f.pipe([a+.155,base+h,join],[b-.155,end+h,join],.035,steel,M.METAL)
  }
  const h=road(1,a,join),k=road(1,b,join)
  if(i!==7){
   const u=a+.067,v=i===6?piers[8]-.067:b-.067
   f.beam([u,road(1,u,join)+.161,join],[v,road(1,v,join)+.161,join],.371,.352,concrete,M.CONCRETE)
  }
  for(let p=0;p<4;p++){
   const u=a+.083+(b-a-.166)*p/3
   f.pole(u,join,road(1,u,join)+.193,.873,.042,steel,M.METAL)
  }
  for(let y of [.576,1.048])f.pipe([a+.045,h+y,join],[b-.045,k+y,join],.039,steel,M.METAL)
  if(i!==6&&i!==7){
   f.b.quad(f.p(b,road(1,b,join-.01)-.126,join-.179),f.p(a,road(1,a,join-.01)-.126,join-.179),
    f.p(a,h+.13,join-.179),f.p(b,k+.13,join-.179),0x8b8779,M.CONCRETE)
  }
 }
}
/** @param {Placement} f @param {Obstacles} g @param {number} k */
export function structureWalls(f,g,k){
 // Never cross the full step between the lanes. The transfer is
 // reached from the south below and from the north above.
 for(let i=2;i<=12;i++)if(i!==7)g.rect(f,piers[i],join,.421,.457,.044)
 wall(g,f,endW,join,left,join,.146)
 wall(g,f,right,join,endE,join,.146)
 // The transfer passes under the upper crest. Keep the two stop
 // lines either side of the layer switch, clear of the walking radius.
 const v=k?join+.524:crossEnd
 wall(g,f,left,v,right,v,.063)
 for(const u of [left,right])wall(g,f,u,crossStart,u,crossEnd,.059)
}
