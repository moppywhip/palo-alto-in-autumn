import type {paint,specs} from '../src/motors.js'

// Only actual model and colour slots are valid. Infer them from the same
// tables the renderer reads when the catalogue changes.
type Slot<T extends readonly unknown[]> =
  keyof T & `${number}` extends `${infer I extends number}` ? I : never
export type BodySlot = Slot<typeof specs>
export type PaintSlot = Slot<typeof paint>
export type Stall = 0 | readonly [body:BodySlot, paint:PaintSlot, reverse?:boolean]
export type ParkingRow = {
  x:number, z:number, dx:number, dz:number, a:number,
  park:readonly Stall[], length:number, stop:boolean,
  endInset?:number, sharedEnd?:boolean
}
export type ParkedCar = [x:number, z:number, yaw:number, body:BodySlot, colour:number, base:number,
  ...slope: [] | [pitch:number, bank:number]]
export type LotRegistry = {lotCars:ParkedCar[]}
