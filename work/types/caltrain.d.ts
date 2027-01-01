import type {Footing, WindowSeat} from '../src/caltrainWalk.js'
import type {service,coachPose} from '../src/train.js'

export type Pose = ReturnType<typeof coachPose>
export type Run = ReturnType<typeof service>
export type Cabin = Pose & {d:number, j:number, key:number}
export type Survey = {oldPaloAlto?:boolean}

export interface RailClock {
 time:number
 railView?: {d:number,run:Run,at:number} | null
 railOffset?:number
 railTail?:{previous:number,d:number,z:number,until:number}[] | null
 railTailZ?:number
}

export interface RailScene extends RailClock {
 world?: {data?: Survey}
 railCabins?: Cabin[]
 push(...values:number[]):void
}

export interface Eye {
 x:number
 y:number
 z:number
 a:number
 b:number
 fov:number
}
type Position=Pick<Eye,'x'|'y'|'z'>

export type Approach = [time:number,t:number,h:number,l:number,yaw:number,tilt:number]
export type Side = {c:Pose,t:number,l:number,s:number}

export interface OnFoot extends Footing {
 du:number
 dl:number
 auto?:{t:number,l:number,s:number}|null
 chair?:WindowSeat|null
 standing?:boolean
 settle:number
 face?:number
 tilt?:number
 from?:Eye|null
 arrived?:boolean
 label?:string
 car?:number
 canSit?:boolean
 door?:boolean
}

export interface RailRide {
 site:'caltrain'
 shuttle:{
  caltrain:true
  d:number
  z:number
  stop:{platform:number}|null
  at:number
  until:number
  door:number
 }
 side:number
 from:number
 to:number
 entered:number
 center:number
 raise:number
 a:number
 b:number
 exterior:boolean
 window:[number,number]
 street:[number,number]
 x?:number
 z?:number
 base?:number
 boarding?:Approach[]
 exitPath?:Approach[]
 walk?:OnFoot
}

// Only the part of the Walker contract that crosses a train door.
// On the platform the player can only start an interaction when free.
export interface Passenger {
 p:Eye & {cut?:unknown,deck?:unknown,campusGround?:unknown}
 world:{data?:Survey,life:RailClock}
 follow:{
  reset():void
  solve(dt:number,third:boolean):void
  camera:Eye
  enabled:boolean
  active:boolean
  visibility:number
  ground:number
  speed:number
  motion:number
  yaw:number
  key:number
 }
 g:{
  shift(p:Position,x:number,z:number):void
  floor(p:Position):number
 }
 resetSpeed():void
 stop():void
 go(p:Omit<Eye,'fov'|'y'>):void
 seat:RailRide|null
 footfall:boolean
 dist:number
 step:number
 traveled:number
 velocity:number
 height:number
 dx:number
 dz:number
 notice:string
 bike:boolean
 steady:boolean
 dismount:number
 endLook:number
 arrivedByBus:string|null
 trainFocus?:number
 trainExit?:{time:number,d:number,angle:number,x:number,z:number}|null
}

export type Aboard = Passenger & {seat:RailRide}
