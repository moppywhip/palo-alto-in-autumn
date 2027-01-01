import type {Obstacles} from '../src/obstacles.js'
import type {Placement} from './geometry.js'

export type Side = -1 | 1
export interface Seat {
 site: string
 x: number
 z: number
 base: number
 layer?: number
 center: number
 u: number
 v: number
 side: Side
 raise: number
 foot?: number
 aisle?: boolean
 corner?: boolean
 walkBehind?: boolean
 survey?: boolean
 instrument?: boolean
 approach?: number
 packOffset?: number
 tilt?: number
 visitor?: readonly [id:number, clothing:number, color:number, scale:number]
}
export interface SeatRegistry {
 layer?: number
 seatRows?: Seat[]
}
export type SeatIndex = Map<number, Seat[]>

interface Position {
 x: number
 z: number
}
export interface Seeker extends Position {
 deck?: {layer?: number} | null
 cut?: unknown
 terrace?: unknown
 lift?: unknown
 below?: unknown
}
export interface Floor extends Pick<Obstacles, 'occupied' | 'inside'> {
 floor(position: Position): number
}
export interface SeatWorld {
 nav: SeatRegistry & Floor & {above(layer:number): Floor}
 benches?: SeatIndex
}
export interface Support {
 foot: number
 raise: number
 bench: boolean
 lap?: 'both' | number
}
interface Person extends Position {
 y: number
 act: number
 support?: Support | null
}
export interface StreetScene extends SeatWorld {
 life: {crowd: {static: Person[], patrons: Person[]}}
}
export type PlaceGuest = (frame:Placement, x:number, z:number, yaw:number, action:number,
 clothing:number, scale:number, shirt:number, support:Support) => void
