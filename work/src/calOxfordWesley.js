// Wesley United Methodist Church extends from 470 Cambridge all
// the way to College. One survey outline includes the separate roofs,
// the open porch and the shaded walk around the rear court.
import {M,pi,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {apron,ash,site,wall} from './calAshPlan.js'
import {access,lot,row,lip,tarmac,stripedLot,hedge,bed} from './calYaleLots.js'
import {officeWing} from './calOxfordWesleyOffice.js'
import {sanctuary} from './calOxfordWesleyNave.js'
import {porch,porchPaving} from './calOxfordWesleyPorch.js'
import {serviceLane,lanePaving} from './calOxfordWesleyLane.js'

const p=apron(),f=ash(null)
const vehicles=lot(
 row(-107.857,-164.216,0,2.867,pi-.431,[[11,1],[1,14,true]],5.249),
 row(-104.129,-159.223,2.603,0,pi/2,[[2,10],0,[3,4],0],5.078),
 row(-97.686,-171.292,2.706,0,-pi/2,[[10,16],0],5.243)
)
// The two openings on College are separate. Their return edges are
// 2.586 m from the kerb. Between them is a tall tree above a hedge.
const ground=[-104.543,-182.156,-99.811,-182.143,-99.817,-174.693,-92.557,-174.701,
 -92.554,-182.136,-87.841,-182.129,-87.847,-170.913,-88.52,-170.046,-88.492,-165.152,
 -87.846,-164.711,-87.885,-156.919,-90.344,-156.867,-90.399,-155.109,
 -111.149,-155.115,-111.116,-167.986,-108.743,-170.514,-108.819,-178.747,-104.531,-178.352]
p.put(f,ground,tarmac,0x625f5c,M.ROAD)
bed(p,-99.798,-92.533,-182.178,-174.741)
bed(p,-108.865,-104.656,-182.316,-178.536)
bed(p,-115.611,-108.941,-182.285,-180.429)
p.slab(-111.186,-90.326,-156.848,-155.451,0xb8ae9d,M.CONCRETE,.165)
p.slab(-111.242,-107.342,-170.964,-167.349,0xbfb7a9,M.AGGREGATE,.161)
p.slab(-111.141,-110.067,-169.896,-156.591,0xc8b49c,M.AGGREGATE,.158)
p.slab(-108.789,-107.262,-178.676,-170.623,0xd3beaa,M.AGGREGATE,.154)
p.slab(-107.432,-104.461,-178.702,-178.013,0xd7c7b9,M.CONCRETE,.159)
p.slab(-90.831,-89.161,-157.341,-140.632,0xb7b0a3,M.CONCRETE,.161)
porchPaving(p,f)
lanePaving(p,f)

function grounds(f,l,g){
 const lines=[
  [-99.461,-181.896,-99.426,-175.15,.773,1.14],[-93.006,-181.873,-93.027,-175.102,.829,1.032],
  [-99.387,-181.676,-93.502,-181.623,.818,.791],[-99.438,-175.047,-93.171,-175.061,.676,.718],
  [-87.821,-181.804,-87.879,-174.176,.766,1.024],[-107.743,-181.826,-105.028,-181.668,.622,.838],
  [-114.394,-181.035,-109.285,-181.167,.791,.664],[-89.099,-139.016,-93.341,-137.466,.837,1.266]]
 for(const a of lines)hedge(f,g,l,...a)
 if(g){
  vehicles.block(g)
  wall(g,f,-106.811,-180.837,-106.683,-178.858,.347)
  wall(g,f,-88.313,-169.991,-88.241,-165.048,.263)
  return
 }
 const r=rng(188514)
 for(let [x,z,X,Z]of [
  [-99.867,-182.057,-99.853,-174.66],[-92.503,-182.036,-92.491,-174.646],[-99.798,-174.674,-92.5,-174.673],
  [-104.616,-181.861,-104.616,-178.505],[-104.576,-178.486,-108.872,-178.546],
  [-88.295,-169.963,-88.28,-164.717]])lip(f,g,l,x,z,X,Z)
 for(let i=0;i<8;i++){
  const x=r.b(-98.97,-93.054),z=r.b(-181.254,-175.069)
  bush(f,x,.147,z,r.b(.663,.917),r.b(.698,1.284),r.pick([0x69783b,0x465826,0x455727]),r,l)
  if(l)tuft(f,x+.527,.167,z+.4,.357,.488,0x739146,r)
 }
 for(let i=0;i<4;i++)
  bush(f,-106.782,.19,-179.004-i*.633,.462,.822,0x617936,r,1,i&1?0xb98375:0)
 vehicles.mark(f,l)
 if(l){
  stripedLot(f.sub(-94.162,-159.217,pi/2),l,5.122,1.728)
  access(f.sub(-96.387,-159.019,pi/2))
  // The lane by the stair is left unpainted for pedestrian access.
  f.flat(-88.71,.148,-163.174,.637,.634,0x4e4e49,M.METAL)
  for(let i=0;i<7;i++)f.flat(-88.932+.071*i,.151,-163.173,.029,.52,0x2a2d2b,M.METAL)
 }
}
function draw(f,l,g){
 officeWing(f,l,g)
 sanctuary(f,l,g)
 porch(f,l,g)
 serviceLane(f,l,g)
 grounds(f,l,g)
}
export const wesley={...site(44603,draw,(f,g)=>draw(f,0,g),p),extra:vehicles.add}
