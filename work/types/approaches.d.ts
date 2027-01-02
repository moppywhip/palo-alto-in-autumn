import type {Outline, Placement} from './geometry.js'

// geo/approach_fit.py measures these along the driveway centre line in
// metres from the facade. Rear reach extends in the opposite direction.
type Contact = readonly [curb:number, walkStart:number, rampDepth:number, slabEnd:number]
export type Drive = readonly [x:number, rear:number, width?:number|null, contact?:Contact]

// The ground index uses the same tagged tuple for a shared curb cut and
// for a single garage. Measured commercial openings use it as well.
export type Apron = [x:number, z:number, u:number, v:number, halfWidth:number,
 depth:number, wing:number, id:number, tag:'apron', neighbor?:number, slopeEnd?:number]
export type DriveSite = {id:number, drive:Drive, f:Placement, ds:number, apronDepth?:number, keepClear?:boolean}
export type Surface = [kind:number, ring:Outline, ...holes:Outline[]]
type StreetPlan = {
 k:Outline[]
 s:Surface[]
 cutcurb?:Record<number,Outline[]>
 cutwalk?:Record<number,Surface[]>
 surveyedAprons?:Apron[]
 oldPaloAlto?:boolean
 bryant215?:boolean
 bryantNorth?:boolean
}
export interface DriveGround {
 city:StreetPlan
 drives:DriveSite[]
 skin(x:number,z:number):number
 acrossLanding(x:number,z:number,margin:number):boolean
 occupied(x:number,z:number,radius:number):boolean
 aprons?:Apron[]
 curbCuts?:Outline[][]
 groundCuts?:Surface[][]
}
export type PublishApron = (x:number,z:number,radius:number,apron:Apron)=>void
