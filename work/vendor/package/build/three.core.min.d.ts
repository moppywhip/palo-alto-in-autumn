// The subset of the vendored geometry library used by mesh.js.
export class Vector2 {
 constructor(x?: number, y?: number)
 x: number
 y: number
}
export class Path {
 moveTo(x: number, y: number): this
 lineTo(x: number, y: number): this
 bezierCurveTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): this
 getPoints(divisions?: number): Vector2[]
}
export const ShapeUtils: {
 triangulateShape(outline: Vector2[], holes: Vector2[][]): [number, number, number][]
}
