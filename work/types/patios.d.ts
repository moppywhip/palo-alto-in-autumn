import type {Obstacles} from '../src/obstacles.js'
import type {SeatRegistry} from './seating.js'

/** Four chairs are numbered in the order they are built. Bit 0 faces +z. */
export type Mask = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15
export type PatioGround = Pick<Obstacles,'rect' | 'post'> & SeatRegistry

// Legal guest masks indexed by the chairs actually set out. For example
// chairs 0101 allow the near seat, the far seat, both or neither.
type Guests = [
 0, 0|1, 0|2, 0|1|2|3,
 0|4, 0|1|4|5, 0|2|4|6, 0|1|2|3|4|5|6|7,
 0|8, 0|1|8|9, 0|2|8|10, 0|1|2|3|8|9|10|11,
 0|4|8|12, 0|1|4|5|8|9|12|13, 0|2|4|6|8|10|12|14, Mask
]
type BirchTable = {
 [C in Mask]: [x:number, z:number, yaw:number, chairs:C, occupied:Guests[C]]
}[Mask]
type AshTable = {
 [C in Mask]: [x:number, z:number, yaw:number | undefined, chairs:C,
               occupied?:Guests[C], shade?:number, radius?:number]
}[Mask] | [x:number, z:number, yaw?:number, chairs?:undefined,
           occupied?:Guests[5], shade?:number, radius?:number]

export interface BirchPlan {
 site: string
 y: number
 style: 0 | 1 | 2 | 3
 color: number
 tables: BirchTable[]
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
 course?: 'breakfast' | 'pizza' | 'sushi' | 'schnitzel'
 vase?: number
 canopy?: number
 stripe?: boolean
}
export interface Patio {
 name: string
 base?: number
 style?: PatioStyle
 rows: AshTable[]
 rails?: [x:number, z:number, endX:number, endZ:number, color:number, windscreen:0|1][]
 heaters?: [x:number, z:number, round?:0|1][]
 parasols?: [x:number, z:number, color:number, radius:number, height?:number][]
 flowers?: [x:number, z:number, width:number, color:number, yaw?:number, tall?:0|1, bloom?:number, round?:boolean][]
}
