import type {Vector} from './geometry.js'
import type * as motion from '../src/pose.js'
import type {newHands} from '../src/keyboardPose.js'

/** Metres above the actor origin, measured in the actor's own axes. */
export type Footing = (forward: number, right: number) => number
export type LimbPoint = readonly [forward: number, height: number]
export type DogIndex = 0 | 1 | 2 | 3
export type Action =
 | typeof motion.walk | typeof motion.talk | typeof motion.phone | typeof motion.seated
 | typeof motion.riding | typeof motion.coffee | typeof motion.looking | typeof motion.browsing
 | typeof motion.dining | typeof motion.collect | typeof motion.stool | typeof motion.salute
 | typeof motion.lunge | typeof motion.whisk | typeof motion.rolling | typeof motion.supper

export interface PlayerMotion {
 jog: number
 head: number
 pitch: number
 floor: Footing
 bank?: number
 rack?: number
 foot?: number
 gaze?: {yaw:number, attend:number, pitch?:number, welcome?:number} | null
}
export interface Conversation {
 pitch: number
 angle: number
 rate: number
 offset: number
 split: number
 reply: boolean
}
export interface Attention {
 focus: number
 turn: number
 pitch: number
}
interface TableReach {
 table: {plate:{y:number}, wristDepth?:number, wristSpread?:number}
 base: number
 side: number
 distance: number
}
interface Tray {
 d: number
 wrist: Vector
 tilt: number
 bend: number
 turn: number
 open: number
 over: number
}
interface Course {
 reach?: number
 top: number
 height: number
 side?: number
 offset?: number
 blade: number
 knife: number
}
/** Contact points used by the foot and hand solvers. All seated
 * poses measure seat and foot height from the same ground sample. */
export type Support = {
 foot: number
 raise: number
 rail?: number
 packOffset?: number
 bench?: boolean
 aisle?: boolean
 counterSeat?: number
 cutting?: number
 station?: number
 lap?: number | 'both'
 leadHand?: number
 rests?: readonly (Vector | null)[]
 window?: number
 top?: number
 edge?: number
 tabletop?: number
 lead?: boolean
 haircut?: boolean
 fitting?: boolean
 piano?: ReturnType<typeof newHands>
 course?: Course
 tray?: Tray
} & (TableReach | {table?:null, side?:number, base?:number, distance?:number})

interface Grip {
 x: number
 y: number
 z: number
 angle: number
 roll: number
 twist: number
}
/** Wrist targets in worker coordinates and an optional held tool. */
export interface WorkPose {
 tilt: number
 nod: number
 yaw: number
 turn: number
 left: Grip
 right: Grip
 over?: number
 prop?: [x:number, y:number, z:number, pitch:number, yaw:number, roll:number]
}
