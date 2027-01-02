import type {Batch, Frame} from '../src/mesh.js'
import type {M} from '../src/palette.js'

/** Detail tier passed by the native tile builder. */
export type Detail = 0 | 1 | 2
// The Metal cable decoder consumes a single ordered quad per span.
export type VertexMaterial = typeof M[keyof typeof M]
export type Material = Exclude<VertexMaterial, typeof M.CABLE>
export type Point = [x: number, y: number, z: number]
export type Vector = Readonly<Point>
export type PlanPoint = [x: number, z: number]
export type Bounds = [minX: number, minZ: number, maxX: number, maxZ: number]
/** A single flat x,z outline. Holes are separate outlines in Batch.poly. */
export type Outline = readonly number[]
export type UV = readonly [u0: number, v0: number, u1: number, v1: number]
export type TriangleUV = readonly [...UV, u2: number, v2: number]
export type Occlusion = number | readonly [bottomLeft: number, bottomRight: number, topRight: number, topLeft: number]
export type Caps = boolean | 'start' | 'end'
/** Walking code also accepts a frame without an attached mesh. */
export type Placement = Frame<Batch | null>
/** A renderable frame aligned to a measured frontage or path. */
export type Span = Frame & {len:number}
