import type {Frame} from '../src/mesh.js'
import type {Random} from '../src/palette.js'
import type {ParkedCar} from './parking.js'
import type {Obstacles} from '../src/obstacles.js'
import type {Detail, Material} from './geometry.js'

// geo/roofmodel.py packs the slopes and local vertices in thousandths.
// The outline and the two world coordinates remain in metres.
export type RoofFace = [du:number,dv:number,ring:number[],...holes:number[][]]
export type MeasuredRoof = [x:number,z:number,vertices:number[],faces:RoofFace[],eaves:number[][],drip:number[]]
export interface RoofRow {
 readonly 0:number
 readonly 4:readonly number[]
 readonly 5:number
 readonly 9:readonly [number,...number[]]
 readonly 10:MeasuredRoof
}
export type RoofFit = (row:RoofRow)=>MeasuredRoof
export type HomeTree = [x:number,z:number,kind:number,h:number,r:number,dbh:number,source:number,
 variant:number,profile:number[],name?:string]

interface Plan {
 base:number
 trim:number
 color:number
 side:Material
 shingles:number
 finish?:Material
 flatColor?:number
 noVents?:boolean
 sill?:number
 ceiling:number
 step:[x:number,width:number,count:number,run:number]
 landing?:number
 walkable?:boolean
 stepBase?:number
 walk:number
 walkMaterial?:Material
 curved?:boolean
 foundation?:number
 plinth?:Material
 skirt?:number
 deck?:number
 deckMaterial?:Material
 treads?:number
 stepMaterial?:Material
 nosingMaterial?:Material
 fit?:RoofFit
 // Move a trunk inferred from the centre of a canopy into its planted bed.
 tree?:[fromX:number,fromZ:number,toX:number,toZ:number]
 parking?:(frame:Frame<null>)=>ParkedCar[]
 entranceEdge?:number
 frontage?:{edge:number,curb:number,depth:number,left:number,right:number}
 panes?:number
 glass?:number
 sideLights?:Record<number,false|[x:number,y:number,width:number,h:number,count:number,panes:number,trim:number]>
 streetDrive?:false|[x:number,back:number,width?:number]
 twinStrips?:boolean
 driveMaterial?:Material
 // A drive can fan out beside the door before narrowing toward a displaced curb cut.
 // The pavement can have its own width even when the apron is shared.
 driveHead?:[left:number,right:number,depth:number,color:number,pavementWidth?:number]
 lap?:number
 fenceGaps?:number[]
 // Extra planting clearance in local metres, usually along a second street.
 court?:[left:number,right:number,front:number,rear:number]
 flushTrim?:boolean
}
type Facade = {f:Frame,w:number}
type Recess = Facade & {rear:Frame,left:Frame,right:Frame}
// Only the mesh pass provides a wall width, and a rear frame when inset.
// The collision pass supplies a transform without any mesh storage.
type Args<F> =
 | [frame:{f:Frame<null>},plan:Plan,l:Detail,nav:Obstacles,r:Random]
 | [frame:F,plan:Plan,l:Detail,nav:null,r:Random]
export type FacadeDetail = (...args:Args<Facade>)=>void
export type PorchDetail = (...args:Args<Recess>)=>void
export type HomePlan = Plan & (
 | {inset?:never,detail:FacadeDetail}
 | {inset:[left:number,right:number,depth:number],openSky?:boolean,portico?:boolean,openDeck?:boolean,archedEave?:boolean,detail:PorchDetail}
)
