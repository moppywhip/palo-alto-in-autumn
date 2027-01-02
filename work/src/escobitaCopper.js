// @ts-check
// Repeated on the three lights facing Escobita and the two single
// projections around the corner. The seam lines turn with the bell.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint} from './palette.js'
import {span} from './willowApproachCraft.js'
import {sash} from './carpentry.js'

const copper=0xb67c57,seam=0x7a5243,casing=0x8e7a5b,iron=0x44392b,glass=0x768081
const ivory=0xeadbbd,sand=0xc2ac88

/** @param {Frame} f @param {Detail} l @param {number} width @param {number} depth
 * @param {number} base @param {number} rise */
function bell(f,l,width,depth,base,rise){
 // Two hips and three flat sheets fan out from the upper flashing.
 const outline=[[-.5,-.032],[-.346,1],[.346,1],[.5,-.032]]
 const rows=l?[[1,0],[.914,.087],[.784,.34],[.612,1]]:[[1,0],[.612,1]]
 const rim=width/2
 for(let i=0;i<3;i++){
  const [x,d]=outline[i],[X,D]=outline[i+1]
  const edge=span(f,x*width,d*depth,X*width,D*depth)
  edge.box(0,base-.052,0,edge.len+.025,.126,.082,seam,M.IRON)
  const n=l&&i===1?4:1
  for(let j=0;j<rows.length-1;j++){
   const [a,h]=rows[j],[b,H]=rows[j+1]
   const y=base+h*rise,Y=base+H*rise
   for(let k=0;k<n;k++){
    const u=x+(X-x)*k/n,v=d+(D-d)*k/n
    const U=x+(X-x)*(k+1)/n,V=d+(D-d)*(k+1)/n
    f.b.quad(f.p(a*u*width,y,a*v*depth),f.p(a*U*width,y,a*V*depth),
     f.p(b*U*width,Y,b*V*depth),f.p(b*u*width,Y,b*v*depth),
     tint(copper,[.926,1,.981,1.035][k]),M.METAL)
    if(l)f.beam([a*u*width,y+.011,a*v*depth],[b*u*width,Y+.011,b*v*depth],.028,.026,seam,M.METAL)
   }
  }
 }
 const Y=base+rise,r=rim*.612
 f.b.quad(f.p(-r,Y,-.009),f.p(-r*.692,Y,depth*.612),
  f.p(r*.692,Y,depth*.612),f.p(r,Y,-.009),copper,M.METAL)
 f.box(0,base+rise+.023,.013,rim*1.261,.116,.052,copper,M.METAL)
}

/** @param {Frame} f @param {Detail} l @param {number} w
 * @param {number} y @param {number} h @param {number} panes */
export function leaded(f,l,w,y,h,panes){
 const upper=h*.231,joint=y+h/2-upper
 sash(f,0,y-upper/2,.012,w,h-upper-.041,panes,iron,l,-2,glass,false)
 sash(f,0,joint+upper/2,.013,w,upper-.063,panes,iron,l,0,glass,false)
 f.box(0,joint,.106,w+.112,.099,.153,casing,M.STONE)
 for(const s of [-1,1]){
  f.box(s*(w+.125)/2,y,.074,.127,h+.21,.189,sand,M.STONE)
  f.box(0,y+s*(h+.107)/2,.083,w+.327,.127,.218,sand,M.STONE)
 }
 if(l===2)for(let i=0;i<panes;i++){
  const pitch=w/panes,c=(i-(panes-1)/2)*pitch
  for(const s of [-1,1])for(const t of [-1,1])
   f.beam([c+s*(pitch/2-.042),joint+upper/2,.093],[c,joint+upper/2+t*(upper/2-.071),.093],.012,.014,iron,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l @param {boolean} wide */
export function copperLight(f,l,wide){
 const w=wide?3.023:2.374,d=wide?.771:.396,h=wide?3.807:3.198
 const a=w/2,b=w*.354,base=wide?.779:.83
 // The splayed jamb is solid below and above the glazing. Each face
 // has its own window reveal, coping and kick course.
 const plan=[[-a,0],[-b,d],[b,d],[a,0]]
 for(let i=0;i<3;i++){
  const [x,z]=plan[i],[X,Z]=plan[i+1],q=span(f,x,z,X,Z)
  q.front(0,h/2,0,q.len,h,ivory,M.STUCCO)
  q.box(0,base-.072,.026,q.len+.048,.113,.176,ivory,M.STONE)
  q.box(0,h-.143,.051,q.len+.081,.186,.181,ivory,M.STONE)
  if(wide||i===1)leaded(q,l,q.len-.269,(base+h-.204)/2,h-base-.29,i===1?wide?3:2:1)
  if(l)q.box(0,.35,.041,q.len+.038,.146,.151,sand,M.STONE)
 }
 bell(f,l,w+.362,d+.222,h,wide?.966:.517)
}

/** A single louvred slit with a small returned sill.
 * @param {Frame} f @param {Detail} l @param {number} y @param {number} h */
export function vent(f,l,y,h){
 const w=h*.41
 f.front(0,y,.032,w,h,0x2d2922,M.IRON)
 f.box(0,y-h*.5,.075,w+.13,.063,.172,casing,M.STONE)
 if(!l)return
 const n=Math.floor(h/.081)
 for(let i=0;i<n;i++)f.box(0,y-h/2+(i+.56)*h/n,.065,w-.041,.042,.071,0x594831,M.PLANK)
}
