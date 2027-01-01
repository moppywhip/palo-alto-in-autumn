import type {Obstacles} from '../src/obstacles.js'
import type {SeatRegistry} from './seating.js'

/** Four chairs are numbered in the order they are built. Bit 0 faces +z. */
export type Mask = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15
export type PatioGround = Pick<Obstacles,'rect' | 'post'> & SeatRegistry

export interface BirchPlan {
 site: string
 y: number
 style: 0 | 1 | 2 | 3
 color: number
 tables: [x: number, z: number, yaw: number, chairs: Mask, occupied: Mask][]
}

export interface PatioStyle {
 table?: number
 legs?: number
 chairs?: number[]
 seat?: 'rail' | 'steel' | 'weave'
 marble?: boolean
 steel?: boolean
 round?: boolean
 cloth?: boolean
 coffee?: boolean
 meal?: number
 vase?: number
 canopy?: number
 stripe?: boolean
}
export interface Patio {
 name: string
 base?: number
 style?: PatioStyle
 rows: [x:number, z:number, yaw?:number, chairs?:Mask, occupied?:Mask, shade?:number, radius?:number][]
 rails?: [x:number, z:number, endX:number, endZ:number, color:number, windscreen:0|1][]
 heaters?: [x:number, z:number, round?:0|1][]
 parasols?: [x:number, z:number, color:number, radius:number, height?:number][]
 flowers?: [x:number, z:number, width:number, color:number, yaw?:number, tall?:0|1, bloom?:number, round?:boolean][]
}
