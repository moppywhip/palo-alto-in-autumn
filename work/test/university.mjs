import {villagePos} from '../src/villagePlan.js'
import {tables,tableCandle,tableBottle,serviceEnd,room} from '../src/unionTables.js'
import {roomAt} from '../src/rooms.js'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {plazaRow} from '../src/plazaRow.js'
import {theatreRow} from '../src/theatreRow.js'
import assert from 'node:assert/strict'
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null),g=w.nav
let checks=0,streets=0
// Walk in both directions down each sidewalk all the way from High to
// Webster. Look for a continuous path at least a player's width plus 6cm.
const errors=[]
for(let [name,hw,,sw,,,p] of data.r){
 if(name!=='University Avenue'||p[0]<-86||p[0]>681)continue
 for(let end of [-1,1])for(let side of [-1,1]){
  let a=p[0]+10.919,b=p[p.length-2]-10.919
  if(end<0)[a,b]=[b,a]
  let n=Math.round(Math.abs(b-a)*10)
  let prev=new Map()
  for(let j=0;j<=n;j++){
   let x=a+(b-a)*j/n,next=new Map()
   for(let i=0;i<39;i++){
    const z=side*(hw+.304+i*.091)
    if(g.occupied(x,z,.316)||g.inside(x,z)||g.skin(x,z)===1)continue
    if(j===0){next.set(i,{x,z,score:0});continue}
    for(let k=i-1;k<=i+1;k++){
     let v=prev.get(k)
     if(!v)continue
     let score=v.score+Math.abs(v.z-z)+Math.abs(Math.abs(z)-9.985)*.023
     if(score<(next.get(i)?.score??Infinity))next.set(i,{x,z,score,v})
    }
   }
   if(next.size===0){errors.push([a.toFixed(2),side,end,x.toFixed(2)]);break}
   prev=next
  }
  let t=[...prev.values()].sort((a,b)=>a.score-b.score)[0]
  if(!t)continue
  const list=[]
  while(t){list.push(t);t=t.v}
  let s=list.pop(),player={x:s.x,z:s.z}
  while(list.length){
   let {x,z}=list.pop()
   g.move(player,x-player.x,z-player.z)
   assert(Math.hypot(x-player.x,z-player.z)<1e-5)
   checks++
  }
  streets++
 }
}
console.log(streets,'sidewalk runs,',checks,'steps. Interruptions',errors)
assert.deepEqual(errors,[])
setPrinter(()=>[0,0,1,1])
let b=new Batch(8000),panes=0,tested=0
for(let r of data.b){
 let id=r[0],d=plazaRow[id]||[59677,51644,59623,59624,59684,59685,59686,59626,59625,59681,1001,1011,59643,59644,51643,66860,66862,66861,59672,59673,59674,59675,900355,59387,59388,59389,59390,59386,64450,59637,59383,59385,59401,59404,1012].includes(id)
 if(!theatreRow[id]&&!d)continue
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  building(b,r,l)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  if(!d||!l)continue
  let glass=0,canopy=0,tumblers=0,coolers=0,dispensers=0
  const menuPanes=[0,0],lenses=new Map()
  // Local Union uses the pane material for curved glass.
  // Keep them separate so the normal checks still cover every skylight,
  // clerestory window and folding door. Count triangles at both grades.
  const shells=id===59643?new Map([
   [0x2b4d00,{count:3*(l===2?20:10)*6*2,low:1.472,high:1.719}], // clear hoppers
   [0x374d00,{count:2*16,low:1.235,high:1.339}], // open glass of wrapped picks
   [0x0d4d00,{count:l===2?40*12*6*2:0,low:3.02,high:3.94}], // filament bulbs
   [0x2a6d00,{count:7*100,low:2.51,high:3.24}], // bar globes
   [0x164d00,{count:l===2?36*10*4*2:0,low:.957,high:1.02,tall:true}], // shakers
   [0x534d00,{count:30*(l===2?28:14)*4*2,low:.948,high:.957,tall:true}], // tumbler heels
   [0x184d00,{count:30*(l===2?28:14)*2*2,low:.956,high:1.04,tall:true}], // tumbler walls
   [0x314d00,{count:23*(l===2?13:7)*10*2,low:1.322,high:1.546}], // inverted stemware
   [0x224d00,{count:43*(l===2?19:10)*12*2,low:.917,high:1.46}], // stemmed glasses
   ['drying',{count:l===2?15*11*3*2+6*10*6*2:0,low:1.048,high:1.194}],
   ['garnish',{count:(4*9+5*10)*(l===2?15:9)*2+2*(14*2+15*4),low:1.259,high:1.594}],
   [0x457d00,{count:5*4*(l===2?14:8),low:1.27,high:1.441}], // water in carafes
   ['heels',{count:3*(l===2?28:14)*4*2,low:.916,high:.926}],
   ['sidewalk',{count:3*(l===2?28:14)*2*2,low:.923,high:1.011}]
  ]):null
  // These glasses have varying per-vertex colours for refraction. Match
  // every triangle to the cylinder of one specific vessel on the table.
  const vessels=[]
  if(shells){
   tables(null,(p,j,h)=>{
    const f=p.sub(0,0,0,h),c=tableCandle(f,j),bottle=tableBottle(f,j)
    if(c)vessels.push({at:c,r:.036,h:.057,left:(l===2?26:11)*9*2})
    if(bottle)vessels.push({at:bottle,r:.0461,h:.265,left:(l===2?32:14)*67})
   })
   assert.equal(vessels.length,18)
   // Sliding panes separated in depth by the two door tracks.
   for(let j=0;j<2;j++)vessels.push({at:room(null).sub(serviceEnd.x-.11+j*.519,-serviceEnd.depth+.332+j*.019,0,.152),
    r:.245,h:.652,left:2,flat:true})
  }
  for(let i=0;i<b.ii;i+=3){
   let j=b.i[i]
   if(b.n[j*4+3]===78){
    if(shells){
     const vessel=vessels.find(({at,r,h})=>Math.abs(b.v[5*j]-at.x)<r&&
      Math.abs(b.v[5*j+2]-at.z)<r&&b.v[5*j+1]>at.y&&b.v[5*j+1]<at.y+h)
     if(vessel){
      const {at,r,h,flat}=vessel
      for(let k=0;k<3;k++){
       const m=b.i[i+k],v=m*5
       assert.equal(b.n[m*4+3],78)
       if(flat){
        assert(Math.abs(b.v[v+2]-at.z)<.0001&&b.n[m*4+2]===126)
        assert.equal(b.c[4*m]*65536+b.c[4*m+1]*256+b.c[4*m+2],0x0c3206)
       }
       assert(Math.hypot(b.v[v]-at.x,b.v[v+2]-at.z)<r)
       assert(b.v[v+1]>at.y&&b.v[v+1]<at.y+h)
      }
      vessel.left--
      continue
     }
     const color=k=>b.c[k*4]*65536+b.c[k*4+1]*256+b.c[k*4+2]
     // Sidewalk cafe tables sit 32 mm below the interior settings.
     const outdoor=b.v[j*5+2]> -11.43&&(color(j)===0x184d00?'sidewalk':color(j)===0x534d00?'heels':null)
     const x=b.v[j*5],cellar=color(j)===0x2e5300
     if(color(j)===0x210000){
      const side=x>134.93?1:-1
      menuPanes[side===1?1:0]++
      for(let k=0;k<3;k++){
       const v=b.i[i+k]
       assert.equal(color(v),color(j))
       assert(Math.abs(Math.abs(b.v[5*v]-134.93-3.529*side)-.218)<.001)
       assert(Math.abs(Math.abs(b.v[5*v+1]-1.568)-.3705)<.001)
       assert(Math.abs(b.v[5*v+2]+11.269)<.001)
       assert.equal(b.n[4*v+2],126)
      }
     }
     const cooler=color(j)===0x425e00
     // The five cooler doors and three wine dispensers carry flat,
     // vertical panes. Check every vertex before counting them as such.
     if(cooler||cellar&&Math.abs(x-137.83)<.001){
      if(cooler)coolers++
      else dispensers++
      for(let k=0;k<3;k++){
       const v=b.i[i+k]
       assert.equal(color(v),color(j))
       assert(Math.abs(b.v[v*5]-(cooler?137.785:137.83))<.001)
       assert(Math.abs(b.v[v*5+1]-(cooler?.588:1.285))<(cooler?.327:.158))
       assert.equal(b.n[v*4+1],0)
      }
     }
     const shell=shells.get(outdoor|| (cellar&&x<137?'garnish':cellar&&x>137.88?'drying':color(j)))
     if(shell){
      const y=b.v[j*5+1],lift=shell.tall&&y>1.16?.252:0
      shell.count--
      for(let k=0;k<3;k++){
       const index=b.i[i+k],height=b.v[index*5+1]-lift
       assert.equal(b.n[index*4+3],78)
       assert.equal(color(index),color(j))
       assert(height>shell.low&&height<shell.high)
      }
      continue
     }
    }
    // LensCrafters uses the refraction pass for each prescription lens.
    // Distinguish its fan of fourteen triangles from true shop windows.
    if(id===59401&&l===2&&b.c[4*j]===79&&b.c[4*j+1]===0&&b.c[4*j+2]===0){
     const center=b.i[i+2]*5,[x,y,z]=b.v.subarray(center,center+3)
     assert(x>128.4&&x<138.5&&y>.94&&y<2.34&&z>11.68&&z<25.32)
     const key=[x,y,z].join(',')
     lenses.set(key,(lenses.get(key)||0)+1)
     for(let k=0;k<3;k++){
      const v=b.i[i+k]
      assert.equal(b.n[4*v+3],78)
      assert(Math.hypot(x-b.v[5*v],y-b.v[5*v+1],z-b.v[5*v+2])<.042)
     }
     continue
    }
    // Oklava has six open tumblers on its tables. Each section has a
    // foot, a water surface and seven pairs of sloped wall triangles.
    if(id===1001&&l===2&&b.c[4*j]===170&&b.c[4*j+1]===255&&b.c[4*j+2]===0){
     for(let r=0;r<3;r++){
      const v=b.i[i+r],x=b.v[5*v],y=b.v[5*v+1],z=b.v[5*v+2]
      assert.equal(b.n[4*v+3],78)
      assert(y>.908&&y<1.136)
      assert(Math.hypot(x-b.v[5*j],z-b.v[5*j+2])<.027)
      assert(Math.abs(b.n[4*v+1])>0)
     }
     tumblers++
     continue
    }
    if(id===66862&&b.n[j*4+1]){
     assert.equal(Math.abs(b.n[j*4+1]),126)
     let h=b.v[j*5+1]
     assert(h>2.94&&h<3.12||h>3.445&&h<3.481)
     canopy++
    }else if(id===59643&&b.n[j*4+1]){
     assert(Math.abs(b.n[j*4+1])>110&&b.v[j*5+1]>6.7)
     canopy++
    }else if(id===59672&&b.n[j*4+1]){
     assert.equal(Math.abs(b.n[j*4+1]),126)
     assert(Math.abs(b.v[j*5+1]-3.312)<.01)
     canopy++
    }else assert.equal(b.n[j*4+1],0)
    assert.equal(b.n[b.i[i+1]*4+3],78)
    assert.equal(b.n[b.i[i+2]*4+3],78)
    glass++
   }
  }
  if(shells){
   for(const v of vessels)assert.equal(v.left,0,'table glass at '+v.at.x+', '+v.at.z)
   for(let [key,shell]of shells)assert.equal(shell.count,0,'glass '+key.toString(16))
   assert.equal(canopy,3*4)
   assert.equal(coolers,5*2)
   assert.equal(dispensers,3*2)
   assert.deepEqual(menuPanes,[2,2])
   assert.equal(glass-canopy-coolers-dispensers-menuPanes[0]-menuPanes[1],(5+8+1)*2)
  }
  if(id===1001)assert.equal(tumblers,l===2?6*20*16:0)
  if(id===59672||id===66862)assert.equal(canopy,8)
  if(id===59401&&l===2){
   assert.equal(lenses.size,454*2)
   assert([...lenses.values()].every(n=>n===14))
  }
  assert(glass>0&&glass%2===0)
  if(l===2)panes+=glass/2
 }
 tested++
}
console.log(tested,'buildings at three detail levels with',panes,'distinct shop panes')
assert(tested>=8&&panes>=20)
// Gott's soft-serve pickup is on the outer face of the building.
const queue=[[83.436,82.864],[84.376,82.799]].map(p=>villagePos(...p))
for(let person of w.life.crowd.patrons){
 const outside=queue.findIndex(([x,z])=>Math.hypot(x-person.x,z-person.z)<.01)
 if(outside>=0){
  assert(!g.inside(person.x,person.z))
  queue.splice(outside,1)
  continue
 }
 assert(roomAt(person.x,person.z)>=0||g.inside(person.x,person.z),'standing outside shop at '+[person.x,person.z])
}
assert.equal(queue.length,0)
console.log(w.life.crowd.patrons.length,'indoor and pickup placements verified')
