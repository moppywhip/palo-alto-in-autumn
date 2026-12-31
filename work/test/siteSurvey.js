import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {localSites} from '../src/localSites.js'

// All three levels share a parcel. Check the actual output of the
// renderer, including its indices and packed normals.
export function checkMesh(id,draw,rec,[x,z,X,Z],height,budget,words,low=-.145){
 const labels=new Set()
 setPrinter(key=>{labels.add(key.split('/')[0]);return [0,0,1,1]})
 let previous=0
 for(let level=0;level<=2;level++){
  const b=new Batch()
  b.unsurveyed=[]
  b.growth=[]
  b.surveyed=true
  draw(b,rec,level)
  assert(!b.unsurveyed.length,id+' missing survey')
  assert(b.v.subarray(0,5*b.vi).every(Number.isFinite),id+' invalid vertex')
  assert(b.i.subarray(0,b.ii).every(t=>t<b.vi),id+' invalid index')
  assert(b.ii>previous&&b.ii<=budget*3,id+' triangles at level '+level+' = '+b.ii/3)
  previous=b.ii
  let top=-1
  for(let i=0;i<b.vi;i++){
   const u=b.v[i*5],h=b.v[i*5+1],v=b.v[i*5+2]
   assert(u>=x&&v>=z&&u<=X&&v<=Z,id+' stray geometry '+[u,h,v])
   assert(h>low&&Math.hypot(b.n[i*4],b.n[i*4+1],b.n[i*4+2])>119,id+' at '+[u,h,v])
   top=Math.max(top,h)
  }
  const expected=typeof height==='number'?height:height[level]
  assert(Math.abs(top-expected)<.094,id+' height '+top)
 }
 for(const word of words)assert(labels.has(word),id+' missing '+word)
}

export function checkSite(data,id,...limits){
 const rec=data.b.find(row=>row[0]===id)
 assert(rec&&localSites[id],'missing site '+id)
 checkMesh(id,building,rec,...limits)
}

export function clearSurface(g,x,z,r=.339){
 assert(!g.occupied(x,z,r)&&!g.inside(x,z),'obstructed '+[x,z])
 const h=g.floor({x,z})
 assert.equal(h,g.height(x,z),'inconsistent floor at '+[x,z])
 return h
}

export function follow(g,points,r=.339,limit=.115){
 const values=[]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i]
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.037)
  for(let j=i===1?0:1;j<=n;j++){
   const a=x+(X-x)*j/n,b=z+(Z-z)*j/n,y=clearSurface(g,a,b,r)
   if(values.length)assert(Math.abs(y-values.at(-1))<=limit,'step at '+[a,b,values.at(-1),y])
   values.push(y)
  }
 }
 return values
}
