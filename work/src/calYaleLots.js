// @ts-check
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {ParkingRow,Stall,ParkedCar,LotRegistry} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
// Angled stalls, striped access lanes and painted arrows in the private
// lots off California and Cambridge. A stall without a car is still drawn.
import {M,cos,sin,tint,pi,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {specs,paint} from './motors.js'
import {Frame,requireMesh} from './mesh.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'

export const tarmac=.146,earth=.195
const stripe=0xe1dbcf,cream=0xd0c7b9,blue=0x305f98

// Most of the stalls turn in only one way. The stall centre is used for
// both the painted envelope and the native vehicle's pivot.
/**
 * @param {number} x @param {number} z @param {number} dx @param {number} dz @param {number} a
 * @param {readonly Stall[]} park @returns {ParkingRow}
 */
export function row(x,z,dx,dz,a,park,length=5.17,stop=true){
 return {x,z,dx,dz,a,park,length,stop}
}
/** @param {...ParkingRow} rows */
export function lot(...rows){
 return lotAt(ash(null),...rows)
}
/** @param {Placement} f @param {...ParkingRow} rows */
export function lotAt(f,...rows){
 /** @type {ParkedCar[]} */
 const cars=[]
 for(let {x,z,dx,dz,a,park} of rows)for(let [i,data] of park.entries()){
  if(!data)continue
  const [k,c,reverse]=data,q=f.sub(x+i*dx,z+i*dz,a+(reverse?pi:0))
  cars.push([q.x,q.z,q.a,k,paint[c],tarmac])
 }
 return{
  /** @param {LotRegistry} w */
  add(w){w.lotCars.push(...cars)},
  /** @param {Obstacles} g */
  block(g){
   for(let [x,z,a,k]of cars){
    const [w,d]=specs[k]
    g.rect(new Frame(null,x,z,a),0,0,w-.148,d-.076,.092)
   }
  },
  /** @param {Frame} f @param {Detail} l */
  mark(f,l){
   if(!l)return
   for(let {x,z,dx,dz,a,park,length,stop,endInset=0,sharedEnd=false} of rows){
    for(let i=0;i<=park.length-Number(sharedEnd);i++){
     const q=f.sub(x+(i-.5)*dx,z+(i-.5)*dz,a)
     // At a corner where two banks meet, stop the final line short.
     const inset=i===park.length?endInset:0
     q.flat(-.5*inset,tarmac+.005,0,length-inset,.081,stripe,M.WHITELINE)
     if(!stop||i===park.length)continue
     const p=f.sub(x+i*dx,z+i*dz,a)
     p.box(2.174,tarmac+.062,0,.203,.124,1.624,cream,M.AGGREGATE,31)
     if(l===2)for(let s of [-1,1])p.sub(2.069,.596*s,pi/2).front(0,tarmac+.068,0,.233,.037,0xf7bf4b,M.MATTE)
    }
   }
  }
 }
}
/** @param {Frame} q */
export function arrow(q){
 /** @param {number} x @param {number} z */
 const a=(x,z)=>q.p(x,tarmac+.006,z)
 q.flat(-.374,tarmac+.006,0,1.735,.319,stripe,M.WHITELINE)
 q.b.tri(a(.493,-.552),a(.493,.552),a(1.48,0),stripe,M.WHITELINE)
}
/** @param {Frame} q */
export function access(q){
 q.flat(0,tarmac+.009,0,1.578,1.578,blue,M.WHITELINE)
 const y=tarmac+.012
 // Paint the touching strokes in successive coats so two white
 // edges never fight each other as the camera crosses the stall.
 let coat=y+.002
 /** @param {number} x @param {number} z @param {number} w @param {number} d */
 const flat=(x,z,w,d,a=0)=>q.sub(x,z,a).flat(0,coat+=.0006,0,w,d,stripe,M.WHITELINE)
 /** @param {number} x @param {number} z @param {number} r @param {number} c @param {number} h */
 const ball=(x,z,r,c,h)=>{
  /** @param {number} a */
  const pt=a=>q.p(x+r*cos(a),h,z+r*sin(a))
  for(let i=0;i<14;i++)q.b.tri(q.p(x,h,z),pt((i+1)*pi/7),pt(i*pi/7),c,M.WHITELINE)
 }
 ball(-.225,-.144,.392,stripe,y)
 ball(-.225,-.144,.281,blue,y+.001)
 ball(.508,-.153,.133,stripe,y+.002)
 flat(.209,-.149,.351,.141,.016)
 flat(.004,.017,.128,.456)
 flat(-.207,.331,.533,.111,-.39)
 flat(-.408,.512,.091,.239)
}
/** @param {Frame} q @param {Detail} l */
export function stripedLot(q,l,len=5.326,w=1.646){
 if(!l)return
 for(let s of [-1,1]){
  q.flat(len*.5*s,tarmac+.006,0,.079,w,stripe,M.WHITELINE)
  q.flat(0,tarmac+.008,w*.5*s,len+.044,.074,stripe,M.WHITELINE)
 }
 const m=Math.ceil(len/.636)
 for(let i=0;i<m;i++){
  const x=(i+.5)*len/m-len/2,z=Math.min(w/2,len/2-Math.abs(x)-.07)
  q.sub(x,0,pi/4).flat(0,tarmac+.006,0,2.799*z,.069,stripe,M.WHITELINE)
 }
}
/**
 * @param {ReturnType<typeof import('./calAshPlan.js').apron>} p
 * @param {number} a @param {number} b @param {number} z @param {number} Z
 */
export function bed(p,a,b,z,Z){
 p.slab(a,b,z,Z,0x806145,M.SOIL,earth)
}
/**
 * @param {Placement} f @param {Obstacles|null} g @param {Detail} l @param {number} x @param {number} z
 * @param {number} X @param {number} Z
 */
export function lip(f,g,l,x,z,X,Z,base=earth,rise=.083){
 const q=span(f,x,z,X,Z)
 if(g){
  if(rise>=.176)g.rect(q,0,0,q.len,.151,.027)
  return
 }
 requireMesh(q)
 q.box(0,base+rise/2-.05,0,q.len+.069,.099+rise,.155,cream,M.CONCRETE,31)
 if(l===2&&q.len>1.55)for(let i=0,n=Math.floor(q.len/1.544);i<n;i++)
  q.flat((i/n-.5)*q.len,base+rise+.002,0,.012,.144,0x887f72,M.MATTE)
}
/**
 * @param {Placement} f @param {Obstacles|null} g @param {Detail} l @param {number} x @param {number} z
 * @param {number} X @param {number} Z
 */
export function hedge(f,g,l,x,z,X,Z,w=.88,h=.693,y=earth,flowers=0){
 const q=span(f,x,z,X,Z)
 if(g)return g.rect(q,0,0,q.len+w*.558,w*.733,.051)
 requireMesh(q)
 const rand=rng(Math.abs(x+X*73+Z*239)*128),n=Math.max(1,Math.ceil(q.len/(w*.734)))
 const fern=rand.pick([0x4e672c,0x395833,0x506431])
 if(!l)return q.box(0,y+h*.405,0,q.len+w*.61,h*.861,w*.771,fern,M.SHRUB,31)
 for(let i=0;i<=n;i++){
  const u=(i/n-.5)*q.len,v=rand.b(-.096,.096)
  bush(q,u,y-.031,v,w*rand.b(.503,.647),h*rand.b(.898,1.118),tint(fern,rand.b(.853,1.132)),rand,1,flowers)
  if(l===2&&i%3===1)tuft(q,u,y,v+w*.421,.369,.336,0x928046,rand)
 }
}
