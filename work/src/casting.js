// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Point} from '../types/geometry.js' */
/** @import {Vector2} from '../vendor/package/build/three.core.min.js' */
/** @typedef {{triangles:[number,number,number][],vertices:Vector2[],edge:[number,number][],ratio:number}} Glyph */
import {raisedSans} from '../geo/raisedSans.js'
// Small cast-bronze and painted iron letters. Triangulation is shared by
// all copies of each glyph, including the cut-outs of R, A and D.
import {roman} from '../geo/roman.js'
import {T} from './mesh.js'
import {cos,sin,M,tint} from './palette.js'
/** @param {typeof roman} outlines */
function makeLettering(outlines){
 /** @type {Map<string,Glyph>} */
 const shapes=new Map()
 /** @param {string} c @returns {Glyph} */
 function casting(c){
  const cached=shapes.get(c)
  if(cached)return cached
  if(!Object.hasOwn(outlines,c))throw Error('Missing raised character '+c)
  const [ratio,...points]=outlines[c]
  /** @type {[number,number][]} */
  const edge=[]
  let k=0
  const paths=points.map(p=>{
   let loop=[],n=p.length/2
   for(let j=0;j<n;j++){
    loop.push(new T.Vector2(p[2*j]*.001-.5,p[2*j+1]*.001-.5))
    edge.push([k+j,k+(j+1)%n])
   }
   k+=n
   return loop
  })
  const triangles=T.ShapeUtils.triangulateShape(paths[0],paths.slice(1))
  const result={triangles,vertices:paths.flat(),edge,ratio:ratio/1000}
  shapes.set(c,result)
  return result
 }
 /**
  * @param {Frame} f @param {string} c @param {number} x @param {number} y @param {number} z
  * @param {number} angle @param {number} w @param {number} h @param {number} depth
  * @param {number} color @param {number} reveal
  */
 function letter(f,c,x,y,z,angle,w,h,depth,color,reveal){
  const {triangles,vertices,edge}=casting(c),a=cos(angle),b=sin(angle)
  /** @param {Vector2} p @param {number} t */
  const point=(p,t)=>f.p(x+w*a*p.x-h*b*p.y,y+w*b*p.x+h*a*p.y,z+t)
  const mesh=f.b,near=vertices.map(p=>point(p,depth)),far=depth?vertices.map(p=>point(p,0)):null
  const side=reveal?0x272829:tint(color,.8)
  if(reveal&&depth){
   // Thin black reveal around each cream letter, as seen against sky.
   // Draw it in a second plane tucked just behind the enamel.
   const z0=z+depth-.009
   /** @type {Point} */
   const n=[-f.v,0,f.u]
   for(let [i,j]of edge){
    const p=vertices[i],q=vertices[j]
    let u=w*a*(q.x-p.x)-h*b*(q.y-p.y),v=w*b*(q.x-p.x)+h*a*(q.y-p.y)
    let k=reveal/(Math.hypot(u,v)||1)
    /** @param {Vector2} s @param {number} d */
    const P=(s,d)=>f.p(x+w*a*s.x-h*b*s.y+d*v*k,y+w*b*s.x+h*a*s.y-d*u*k,z0)
    mesh.quad(P(p,-1),P(p,1),P(q,1),P(q,-1),side,M.METAL,n)
   }
  }
  /** @param {Point[]} vertices @param {number} s */
  function face(vertices,s){
   const j=mesh.vi
   /** @type {Point} */
   const n=[-s*f.v,0,s*f.u]
   mesh.space(vertices.length,3*triangles.length)
   for(const p of vertices)mesh.vert(p,n,color,M.METAL,0,0,1)
   for(const [a,b,c] of triangles){
    if(s>0)mesh.idx(j+a,j+b,j+c)
    else mesh.idx(j+c,j+b,j+a)
   }
  }
  face(near,1)
  if(far){
   face(far,-1)
   for(const [i,j] of edge)mesh.quad(far[i],far[j],near[j],near[i],side,M.METAL)
  }
 }
 // Positive radius follows a circular arch. Height is measured at its crown.
 /**
  * @param {Frame} f @param {string} word @param {number} x @param {number} y @param {number} z
  * @param {number} width @param {number} h @param {number} color
  */
 return function cast(f,word,x,y,z,width,h,color,depth=.026,radius=0,tracking=.09,reveal=0){
  const chars=[...word]
  const weight=chars.map(c=>c===' '?.357:casting(c).ratio)
  const scale=width/(weight.reduce((a,b)=>a+b,0)+(chars.length-1)*tracking)
  let l=-width*.5
  for(let j=0;j<chars.length;j++){
   const w=weight[j]*scale,u=l+w*.5,a=radius?u/radius:0
   if(chars[j]!==' ')letter(f,chars[j],x+(radius?sin(a)*radius:u),y+(cos(a)-1)*radius,z,-a,w,h,depth,color,reveal)
   l+=w+tracking*scale
  }
 }
}
export const cast=makeLettering(roman)
export const castSans=makeLettering(raisedSans)
