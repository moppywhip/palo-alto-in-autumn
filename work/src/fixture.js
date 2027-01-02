// @ts-check
// Blender supplies the corner normals and tessellation. Append directly to
// the owning block's mesh so fixtures require no additional draw calls.
import {M} from './palette.js'
import {scales} from './mesh.js'
/** @import {Batch, Frame} from './mesh.js' */
/** @import {Detail, Point} from '../types/geometry.js' */
/** @typedef {{vertices:number[],faces:number[]}} Level */
/** @typedef {{finishes:{color:number,material:string}[],levels:Level[]}} Fixture */

/** @param {Frame<Batch>} f @param {Detail} l @param {Fixture} model */
export function fixture(f,l,model){
 const {vertices:v,faces:index}=model.levels[l]
 const b=f.b,base=b.vi
 b.space(v.length/7,index.length)
 for(let j=0;j<v.length;j+=7){
  const x=v[j]*.0001,y=v[j+1]*.0001,z=v[j+2]*.0001
  const nx=v[j+3]/126,ny=v[j+4]/126,nz=v[j+5]/126
  const {material,color}=model.finishes[v[j+6]]
  const m=M[/** @type {keyof typeof M} */(material)]
  const scale=scales[m]||1
  const top=Math.abs(ny)>.707
  // Use the shader's joint-free cast finish on moulded concrete.
  const u=m===M.CONCRETE?3100:(top||Math.abs(nz)>=Math.abs(nx)?x:z)/scale
  const normal=/** @type {Point} */([f.u*nx-f.v*nz,ny,f.v*nx+f.u*nz])
  b.vert(f.p(x,y,z),normal,color,m,u,(top?z:y)/scale)
 }
 for(let k=0;k<index.length;k++)b.i[b.ii++]=base+index[k]
}
