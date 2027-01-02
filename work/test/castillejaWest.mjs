// Walk both ways around the west side of Castilleja. Keep each garage
// opening at the back of its own apron, including where the walk bends.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {building} from '../src/block.js'
import {streetCheck,modeledStreetCheck} from '../mac/frontageReview.mjs'
import {checkMesh,checkPaving} from './siteSurvey.js'
import {outAndBack,checkFences} from './southgateWalk.js'
import {enclosed} from './shell.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const rows=new Map(data.b.map(b=>[b[0],b]))
const lots=[
 [49880,[-350,1488,-327,1535],5.639,54000,[[38,-8,2.427],[45,-12,2.473],[42,-9.13,2.57]]],
 [49882,[-343,1524,-329,1532],3.889,810,[[20.6,-7.46,2.14],[23.64,-11.59,2.146]]],
 [49883,[-348,1533,-329,1540],2.857,465,[[13.03,-15.51,2.301]]],
 [49884,[-352,1531,-327,1564],[8.812,8.735,8.669],43000,[[-5.814,-7.408,2.472],[-7.375,-16.633,5.73],
  [-8.789,-18.56,2.717],[-3.296,-12.162,5.429],[1.467,-14.017,2.571],[-8.314,-9.911,2.54]]],
 [49885,[-350,1563,-329,1570],5.291,1300,[[-16.8,-16.68,2.177],[-18.347,-19.607,2.32]]],
 [49886,[-354,1562,-330,1591],10.857,10100,[[-24.36,-8.358,2.461],[-24.936,-9.186,3.053],
  [-28.64,-11.217,2.419],[-25.628,-13.257,3.127],[-32.956,-20.771,5.096],
  [-31.359,-16.183,5.024],[-23.198,-17.961,5.287],[-28.687,-15.244,5.182]]]
]
const evidence=id=>id===49883?'partial':'front'
for(const [id]of lots)assert.equal(streetCheck(rows.get(id)).status,evidence(id),'source '+id)
const w=new World(data),g=w.nav
const at=(x,z)=>[-327.51+z,1550-x]
let trips=0,contacts=0
function visit(local,pad=.392,step=.042){
 contacts+=outAndBack(g,local.map(p=>at(...p)),pad,step)
 trips+=2
}

visit([[58.34,-15.923],[58.252,-9.159],[57.631,-7.326],[56.689,-5.869],[55.468,-4.549],
 [54.077,-3.612],[52.467,-2.937],
 [50.523,-2.476],[31.287,-2.407],
 [-13.989,-2.425],[-19.727,-2.141],[-24.441,-1.928],[-39.097,-1.924],[-54,-2.097]],.46,.023)
visit([[41.969,-2.411],[41.969,-8.022]],.399,.173)
visit([[-4.306,-2.395],[-4.306,-8.294]],.386,.161)
visit([[-27.862,-1.914],[-27.862,-6.358]],.394,.146)
visit([[18.972,-2.411],[18.972,-5.229],[18.588,-6.075]],.355)
for(const [id,x,z,minWidth]of [[49882,22.267,-6.732,5.81],[49883,13.431,-6.227,3.89],
 [49885,-14.857,-15.698,3.691]]){
 const ramps=g.aprons.filter(a=>a[7]===id)
 assert.equal(ramps.length,1,'missing or duplicate curb at '+id)
 const [[X,Z,,,r]]=ramps
 assert(r*2>minWidth,'narrowed curb at '+id)
 assert(Math.hypot(X+327.41,Z-1550+x)<.024,'misaligned ramp at '+id)
 assert(!w.life.list.some(([a,b])=>Math.hypot(X-a,Z-b)<3.682),'car across '+id)
 for(const dir of [-1,0,1]){
  if(id===49885){
   const a=x+dir*1.073
   visit([[a,1.21],[a,-5.149],[-16.711+dir*1.658,z+.622]],.352)
  }else{
   const a=x+dir*(r-.71)
   visit([[a,1.21],[a,z+.62]],.371)
   if(id===49883)visit([[a,z-.62],[a,-13.356]],.371)
  }
 }
}
assert(g.occupied(...at(-19.45,-10.86),.127),'missing tree beside the tapered drive')
assert(!g.occupied(...at(-18.25,-10.74),.21),'tree in paving')
for(const [id,limit,h,budget,eyes]of lots){
 const row=rows.get(id)
 assert.equal(modeledStreetCheck(row).status,evidence(id),'measured '+id)
 checkMesh(id,building,row,limit,h,budget,id===49884?['Southgate parking']:[])
 for(let l=0;l<=2;l++){
  const mesh=new Batch()
  mesh.growth=[]
  mesh.surveyed=true
  building(mesh,row,l)
  for(const [a,b,y]of eyes){
   const [x,z]=at(a,b)
   assert(g.inside(x,z),'exterior probe '+id)
   enclosed(mesh,[x,y,z],id+' level '+l)
  }
 }
}

checkFences(g,rows,[
 [49884,...at(12.736,-6.227)],[49884,...at(14.137,-6.227)],
 [49880,...at(18.932,-6.871)],[49886,...at(-21.107,-15.777)]
])
checkFences(g,rows,[[49886,...at(-27.862,-6.953)]],M.IRON,.433)
checkPaving(g,lots.map(([id])=>[building,rows.get(id)]),[
 ...[-3.436,-5.261,-5.543,-7.093].map(z=>[...at(41.969,z),M.BRICKWALK]),
 ...[-3.264,-3.713,-5.331,-7.021].map(z=>[...at(-4.306,z),M.BRICKWALK]),
 ...[-3.041,-4.96,-6.154].map(z=>[...at(-27.862,z),M.STONE]),
 // The doormat covers the centre of the top step at close range.
 [...at(-27.224,-7.79),M.STONE],[...at(-20.417,-13.855),M.AGGREGATE],
 ...[-1.932,0,1.932].map(x=>[...at(22.267+x,-4.651),M.CONCRETE]),
 ...[-3.811,-7.415,-12.691].map(z=>[...at(13.431,z),M.AGGREGATE]),
 ...[[-14.826,-3.706],[-15.671,-8.519],[-17.917,-10.74],[-16.439,-14.121]].map(([x,z])=>[...at(x,z),M.CONCRETE])
])
console.log('West Castilleja',trips,'trips,',contacts,'contacts, three entrances, three drives and three mesh levels')
