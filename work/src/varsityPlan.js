// The 1927 Varsity forecourt has a narrow slot toward University. Local
// +x is west, local +z points to the sidewalk. Every height is in metres
// above the city datum. Both rows of arches run back from the tower.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {seatRow} from './benches.js'

export const portalX=435.996,portalZ=11.828
export const stageZ=38.27,entryZ=17.307
export const half=4.905,west=portalX-half,east=portalX+half
export const floor=.162,sideWall=4.613,pierX=2.789
export const pitch=(stageZ-entryZ)/9
export const basinX=436.042,basinZ=27.827
export const atGate=b=>new Frame(b,portalX,portalZ,pi)
export const atStage=b=>new Frame(b,portalX,stageZ,pi)
export const atEntry=b=>new Frame(b,portalX,entryZ)
export const atFountain=b=>new Frame(b,basinX,basinZ)
export const cloister=(b,s)=>new Frame(b,portalX+s*pierX,entryZ,s*pi/2)
export const benches=[[-1,1],[-1,6],[1,2],[1,7]]
export const atSeat=(b,s,j)=>cloister(b,s).sub(s*pitch*(j+.5),-1.505,0,floor)
export const racks=[
 [423.569,8.447,0x794737],[424.695,8.419,0x305957],
 [425.818,8.416,0],[426.941,8.413,0],[428.067,8.416,0],[429.191,8.419,0]
]
export function portalWalls(g){
 for(let [x,z,c]of racks){
  const q=new Frame(null,x,z,-1.234)
  g.rect(q,0,0,.871,.111,.05)
  if(c)g.rect(q,.046,.141,1.832,.504,.036)
 }
 const f=atGate(),D=stageZ-portalZ,B=entryZ-portalZ
 const section=(x,z,X,Z,p=.017)=>g.rect(f,(X+x)*.5,-(Z+z)*.5,X-x,Z-z,p)
 for(let s of [-1,1]){
  const pair=(x,z,X,Z,r)=>section(s<0?-X:x,z,s<0?-x:X,Z,r)
  pair(3.025,-.028,half+.097,1.141,.047)
  pair(2.898,.719,half-.024,1.065)
  pair(sideWall,.962,half+.112,D)
  pair(2.593,B-.217,sideWall+.011,B+.224)
  pair(3.439,-.106,4.514,.221)
  const q=cloister(null,s)
  for(let i=1;i<=9;i++)g.post(q,s*i*pitch,0,.226)
 }
 // Three pairs of oak doors close the former cafe lobby. A service
 // return immediately opposite the last arch conceals the back passage.
 section(-5.029,D-.135,5.071,D+1.817)
 section(half-.121,36.048-portalZ,7.062,D)
 section(-4.71,31.049-portalZ,-4.364,D)
 for(const [s,j]of benches)g.rect(atSeat(null,s,j),0,0,1.634,.475,.042)
 for(const [s,j]of benches)seatRow(g,atSeat(null,s,j),'Varsity',2,.795,.469)
 const a=atFountain()
 g.rect(a,0,0,1.323,2.184,.028)
 g.post(a,0,0,.701)
 for(let s of [-1,1])g.post(a,0,s*.961,.384)
}
