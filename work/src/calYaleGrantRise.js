import {M,mix,pi} from './palette.js'
import {wall} from './calAshPlan.js'
import {levels,split,bank,heel,crown,stairs,pitch,leg,rest,stairX,landing} from './calYaleGrantPlan.js'

const concrete=0xb9b0a2,cement=0x9c998f,paint=0xf2edde,steel=0x473f38,amber=0xddab45
const length=crown-heel,a=split-bank,b=split+bank
export const highLip=heel+1.61
function slab(f,x,h,X,H,thick=.215){
 const p=(u,y,z)=>f.p(u,y,z)
 f.b.quad(p(x,h,b),p(X,H,b),p(X,H,a),p(x,h,a),cement,M.CONCRETE)
 f.b.quad(p(x,h-thick,a),p(X,H-thick,a),p(X,H-thick,b),p(x,h-thick,b),concrete,M.CONCRETE)
 for(const z of [a,b]){
  const l=z===a?1:0
  const side=(k,d)=>k?p(X,H-d,z):p(x,h-d,z)
  f.b.quad(side(l,thick),side(1-l,thick),side(1-l,0),side(l,0),concrete,M.CONCRETE)
 }
}
// The holes through the upper slabs have straight concrete kick rails.
// At the top of the drive the first and last short lengths turn out,
// revealing the painted arrow seen between them in the 2025 aerial.
function edgeRails(f,l){
 for(let k of [1,2]){
  const y=levels[k],x=k===2?highLip:heel
  for(let s of [-1,1]){
   const z=split+s*(bank+.079)
   f.box((x+crown)*.5,y+.327,z,crown-x,.678,.154,concrete,M.CONCRETE,31)
   f.box((x+crown)*.5,y+.651,z,crown-x+.032,.053,.161,paint,M.AGGREGATE)
   f.box((x+crown)*.5,y+1.086,z,crown-x+.081,.059,.105,steel,M.METAL)
   for(let j=0;j<=7;j++){
    const u=mix(x+.105,crown-.104,j/7)
    f.box(u,y+.863,z,.061,.492,.062,steel,M.METAL,15)
    if(l)f.box(u,y+1.089,z,.105,.067,.117,paint,M.METAL)
   }
   if(l)f.box((x+crown)*.5,y+.886,z,crown-x,.028,.034,steel,M.METAL)
   const X=crown+.613,Z=z+s*.323
   f.beam([crown-.104,y+.31,z],[X,y+.31,Z],.64,.148,concrete,M.CONCRETE)
   f.beam([X,y+.309,Z],[X+.44,y+.309,Z+s*.799],.63,.152,concrete,M.CONCRETE)
   if(!l)continue
   f.pipe([crown-.095,y+1.098,z],[X,y+1.098,Z],.042,steel,M.METAL,.042,6)
   f.pipe([X,y+1.098,Z],[X+.44,y+1.098,Z+s*.799],.042,steel,M.METAL,.042,6)
   f.pole(X+.439,Z+s*.789,y+.646,.461,.034,steel,M.METAL,.034,6)
  }
 }
}
// The middle level has no end closure. Both directions continue up
// the next flight after a loop past the two stair landings.
function ramp(f,l,from,to){
 slab(f,heel,from,crown,to)
 const h=x=>mix(from,to,(x-heel)/length),point=(x,z,y=.009)=>f.p(x,h(x)+y,z)
 for(let s of [-1,1]){
  const z=split+bank*s,c=split+s*bank/2,d=s*1.298
  f.beam([heel,from+.092,z],[crown,to+.092,z],.418,.194,concrete,M.CONCRETE)
  f.beam([heel,from+.311,z],[crown,to+.311,z],.064,.203,paint,M.AGGREGATE)
  f.pipe([heel,from+1.033,z],[crown,to+1.033,z],.033,steel,M.METAL,.033,6)
  for(let i=0;i<=10;i++){
   const x=heel+.116+(length-.232)*i/10
   f.box(x,h(x)+.674,z,.07,.715,.065,steel,M.METAL,15)
   if(l)f.box(x,h(x)+.801,z,.08,.147,.075,paint,M.METAL,15)
  }
  if(!l)continue
  for(let j=0;j<=6;j++){
   const x=heel+.168+(length-.336)*j/6
   f.pipe([x,h(x)+.361,z],[x+.003,h(x)+.956,z],.017,steel,M.METAL,.017,5,false)
  }
  for(let i of [0,1]){
   const x=(i?crown:heel)+(i?-3.778:3.778)
   f.b.quad(point(x-.88,c+.126),point(x+.88,c+.126),point(x+.88,c-.126),point(x-.88,c-.126),paint,M.WHITELINE)
   f.b.tri(point(x+s*.88,c-s*.453),point(x+s*.88,c+s*.453),point(x+s*1.633,c),paint,M.WHITELINE)
  }
  const Z=c+d
  f.b.quad(point(heel,Z+.042),point(crown,Z+.042),point(crown,Z-.042),point(heel,Z-.042),paint,M.WHITELINE)
 }
 f.beam([heel,from+.018,split],[crown,to+.018,split],.097,.146,amber,M.CONCRETE)
}
function rampWalls(f,g,k){
 const x=k===2?highLip:heel,X=crown
 for(const z of [a,split,b])wall(g,f,x,z,X,z,z===split?.077:k?.153:.094)
 if(k)for(let s of [-1,1]){
  const z=split+s*(bank+.079)
  wall(g,f,crown,z,crown+.613,z+s*.323,.085)
  wall(g,f,crown+.613,z+s*.323,crown+1.053,z+s*1.122,.085)
 }
 if(k===2)wall(g,f,highLip,a,highLip,b,.081)
}
function stairFlight(q,l,from,to,pitch){
 const n=10,dy=(to-from)/n,d=leg/n
 for(let i=0;i<n;i++){
  const x=i*d,y=from+dy*(i+1)
  q.flat(x+d/2,y,0,d,2*pitch,concrete,M.CONCRETE)
  q.b.quad(q.p(x,y-dy,-pitch),q.p(x,y-dy,pitch),q.p(x,y,pitch),q.p(x,y,-pitch),cement,M.CONCRETE)
  if(l)q.flat(x+.027,y+.006,0,.051,2*pitch-.068,(i===0||i===n-1)?amber:0x827d73,M.AGGREGATE)
 }
 q.b.quad(q.p(0,from-.176,-pitch),q.p(leg,to-.176,-pitch),q.p(leg,to-.176,pitch),q.p(0,from-.176,pitch),concrete,M.CONCRETE)
 for(let s of [-1,1]){
  const z=(pitch-.056)*s
  q.beam([0,from-.017,z],[leg,to-.017,z],.347,.114,cement,M.CONCRETE)
  q.pipe([-.119,from+1.023,z],[leg+.033,to+1.115,z],.032,steel,M.METAL,.032,l?7:5)
  q.pipe([.02,from+.189,z],[leg-.023,to+.189,z],.022,steel,M.METAL,.022,5,false)
  const n=l===2?19:3
  for(let i=0;i<=n;i++){
   const x=.096+(leg-.196)*i/n
   q.pole(x,z,mix(from,to,x/leg)+.173,.926,i===0||i===n?.026:.012,steel,M.METAL,
    i===0||i===n?.026:.012,4,false)
  }
 }
}
function stairTurn(q,l,from,to){
 const middle=(from+to)*.5
 stairFlight(q.sub(0,pitch),l,from,middle,pitch)
 stairFlight(q.sub(leg,-pitch,pi),l,middle,to,pitch)
 q.box(leg+rest*.5,middle-.109,0,rest,.218,pitch*4,concrete,M.CONCRETE,51)
 q.pipe([leg,middle+1.097,pitch*2-.058],[leg+rest-.091,middle+1.097,pitch*2-.058],.032,steel,M.METAL,.032,6,false)
 q.pipe([leg,middle+1.034,-pitch*2+.058],[leg+rest-.091,middle+1.034,-pitch*2+.058],.032,steel,M.METAL,.032,6,false)
}
function ladderWalls(q,g,k){
 const edge=pitch*2
 for(const s of [-edge,edge])wall(g,q,0,s,leg+rest,s,.072)
 wall(g,q,leg+rest,-edge,leg+rest,edge,.057)
 wall(g,q,0,0,leg-.038,0,.104)
 if(k===0)wall(g,q,0,-edge,0,0,.07)
 if(k===2)wall(g,q,0,0,0,edge,.07)
}
function closed(q,y,z){
 q.box(0,y+.081,z,.15,.174,2*pitch,cement,M.CONCRETE,31)
 q.box(0,y+1.083,z,.071,.078,2*pitch,steel,M.METAL)
 for(let i=-4;i<=4;i++)q.box(0,y+.593,z+i*.149,.026,.911,.026,steel,M.METAL,15)
}
export function inclines(f,l,g,k){
 if(g)rampWalls(f,g,k)
 else{
  for(let i of [0,1])ramp(f,l,levels[i],levels[i+1])
  edgeRails(f,l)
  f.box(highLip,levels[2]+.429,split,.196,1.281,bank*2+.274,concrete,M.CONCRETE)
  f.box(highLip,levels[2]+1.07,split,.208,.067,bank*2+.293,paint,M.CONCRETE)
 }
 for(const {z,s}of stairs){
  const q=f.sub(stairX,z,s*pi/2)
  if(g)ladderWalls(q,g,k)
  else{
   for(let i of [0,1])stairTurn(q,l,levels[i],levels[i+1])
   for(let y of levels)q.box(-landing/2,y-.106,0,landing,.212,4*pitch+.23,concrete,M.CONCRETE,51)
   closed(q,levels[0],-pitch)
   closed(q,levels[2],pitch)
  }
 }
}
