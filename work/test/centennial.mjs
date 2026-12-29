import {glasses,opticsGuests} from '../src/flagshipPlan.js'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {centennial} from '../src/centennial.js'
import {garage,garageGuests} from '../src/garagePlan.js'
import {ground} from '../src/land.js'
import {visit} from './shopVisit.js'
import {g,w,d,report} from './eastWalks.js'

function checkBlock(id,x0,x1){
 const mesh=new Batch()
 for(let i=0;i<3;i++){
  mesh.vi=mesh.ii=0
  centennial[id](mesh,null,i)
  console.log(id,i,mesh.vi,mesh.ii/3)
  for(let v=0;v<mesh.vi*5;v+=5){
   const x=mesh.v[v],y=mesh.v[v+1],z=mesh.v[v+2]
   if(!(x>x0&&x<x1&&(y>-.15||id===59401&&y> -3.2&&x>128&&x<132&&z>22.6&&z<36)&&y<18&&z>8&&z<43.75))assert.fail('Bad geometry '+[id,x,y,z])
  }
 }
}
// A remodel must retire the old window shoppers. Their locations are
// valid city coordinates even if a new rack is standing there.
function population(t,visit){
 const expected=[],inside=w.life.crowd.patrons.filter(p=>t.contains(p.x,p.z))
 const count=(q,k)=>expected.push({x:q.x,z:q.z,k})
 visit(count,count)
 assert.equal(inside.length,expected.length)
 for(let {x,z,k} of expected){
  assert(inside.some(a=>a.k===k&&Math.hypot(a.x-x,a.z-z)<.002))
  assert(g.inside(x,z)||g.occupied(x,z,.231),'Walkable guest at '+[x,z,k])
 }
}
// Sample the void through *both* surface layers and test that a visitor
// approaching from Centennial Walk is stopped by the guard rail.
function basement(){
 const tray=new Batch()
 let cuts=0
 for(let [i,land] of d.s.entries()){
  if(land[0]!==0&&land[0]!==3)continue
  const pieces=g.groundCuts[i]||[land]
  for(const ring of pieces){
   tray.vi=tray.ii=0
   ground(tray,ring)
   const x=129.117,z=32.417
   const cross=(a,b)=>{
    const i=5*a,j=5*b,V=tray.v
    return (V[i]-x)*(V[j+2]-z)-(V[i+2]-z)*(V[j]-x)
   }
   for(let n=0;n<tray.vi;n++)if(Math.abs(tray.v[5*n]-128.416)<.0001&&Math.abs(tray.v[5*n+2]-23.022)<.0001)cuts++
   for(let n=0;n<tray.ii;n+=3){
    const [a,b,c]=[tray.i[n],tray.i[n+1],tray.i[n+2]],e=[cross(a,b),cross(b,c),cross(c,a)]
    assert(Math.min(...e)<0&&Math.max(...e)>0,'Surface over 270 stair')
   }
  }
 }
 assert.equal(cuts,2)
 for(let z=23.5;z<=35.4;z+=.16){
  const p={x:127.45,z}
  for(let i=0;i<15;i++)g.move(p,.1,0)
  assert(p.x<128.28)
 }
}
basement()
population(glasses,opticsGuests)
checkBlock(59401,124,143.54)
visit(centennial[59401],59401,glasses,[
 [[glasses.door,-1.809],[glasses.door,2.747],[2.664,4.316],[2.703,6.969],[2.476,8.61],[1.409,9.557],[-.983,9.673],[-3.812,9.701],[-3.797,6.209],[-3.712,3.715],[-3.718,1.568],[-.542,1.447]],
 [[2.472,2.643],[1.275,3.063],[1.048,7.387],[1.236,9.171],[.822,10.42],[.734,12.311],[.674,13.326],[-.428,13.284]],
 [[-3.817,8.182],[-3.762,11.534],[-3.618,12.668]]
])
population(garage,garageGuests)
checkBlock(59404,142,162)
visit(centennial[59404],59404,garage,[
 [[garage.door,-1.714],[garage.door,1.253],[-2.601,3.01],[-2.677,7.737],[-2.743,10.426],[-2.603,12.607],[-.86,12.716],[.231,13.769],[.438,15.108]],
 [[-2.601,1.712],[1.735,1.914],[2.444,4.107],[2.696,7.57],[2.371,9.259],[1.953,11.443],[1.937,13.648],[3.731,13.55],[4.321,15.37]],
 [[-2.677,7.737],[-.243,8.524],[2.371,9.259]],
 [[-.117,13.769],[-.107,12.983],[-2.632,12.698]]
])
report()
