// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material,Detail,Span} from '../types/geometry.js' */
import {M,pi,min,max,tint,abs,sin,cos} from './palette.js'
import {frontage} from './calAshPlan.js'
import {sign} from './atlas.js'

export const putty=0xe4d9c3,fawn=0xb59879,cedar=0x895b3c,sash=0x343636,ink=0x242622,
 aluminum=0xc2bcb1,cement=0xa29584,enamel=0xebe4d2,ochre=0xb3713d,sand=0xe4cba5

// Street end left open for real window bays. A shell can have an
// independent rear wing or hipped roof without a second street wall.
/**
 * @param {Frame} f @param {number} a @param {number} b @param {number} z @param {number} Z @param {number} h
 * @param {number} c @param {Material} [m] @param {number} [cap] @param {number} [base] @returns {Span}
 */
export function shell(f,a,b,z,Z,h,c,m=M.STUCCO,cap=0xb0a799,base=-.025){
 const q=frontage(f,a,b,z),d=abs(z-Z)
 q.box(0,(h+base)/2,-d/2,q.len,h-base,d,c,m,14)
 if(cap)q.flat(0,h,-d/2,q.len,d,cap,M.ROOF)
 return q
}
/**
 * @param {Frame} q @param {number} w @param {number} y @param {number} d @param {number} [c] @param {number} [h]
 * @param {number} [z]
 */
export function cap(q,w,y,d,c=putty,h=.108,z=0){
 q.box(0,y-h/2,z,w,h,d,c,M.CONCRETE,31)
}
/**
 * @param {Frame} f @param {Detail} l @param {number} x @param {number} y @param {number} z @param {number} w
 * @param {number} h @param {number} c
 */
export function shutter(f,l,x,y,z,w,h,c){
 f.box(x,y,z,w,h,.078,ink,M.METAL,29)
 const n=l===2?Math.min(14,Math.ceil(h*11)):3
 for(let i=1;i<=n;i++)f.front(x,y+h*((i-.5)/n-.5),z+.042,w-.081,h/n*.61,c,M.METAL)
}
/**
 * @param {Frame} q @param {Detail} l @param {number} x @param {number} z @param {number} [c] @param {number} [w]
 * @param {number} [h]
 */
export function service(q,l,x,z,c=0x94846c,w=1.039,h=2.142){
 q.box(x,.12+h/2,z,w+.137,h+.065,.094,tint(c,.61),M.METAL,29)
 q.front(x,.111+h/2,z+.049,w,h,c,M.METAL)
 if(!l)return
 q.box(x-w*.389,1.084,z+.061,.064,.183,.041,sash,M.METAL,29)
 q.box(x-w*.346,1.092,z+.109,.169,.028,.067,aluminum,M.CHROME,29)
 q.box(x,.199,z+.059,w-.024,.157,.012,tint(c,.806),M.METAL,29)
 if(l===2)for(let t of [.344,1.114,h-.169])
  q.box(x+w*.507,t,z+.066,.022,.093,.019,aluminum,M.CHROME,29)
}
// Street-visible condensers, curb bases, vents and line covers.
/** @param {Frame} f @param {Detail} l @param {number} y @param {[x:number,z:number,width:number,depth:number,height:number,color?:number][]} list */
export function units(f,l,y,list){
 for(let [x,z,w,d,h,c=0xbdb5a5]of list){
  const f0=f.sub(x,z,0,y)
  f0.box(0,h/2+.039,0,w,h,d,c,M.METAL,31)
  if(!l)continue
  f0.box(0,.068,0,w+.147,.146,d+.147,cement,M.CONCRETE,31)
  f0.box(0,h+.116,0,w+.022,.042,d+.031,tint(c,1.132),M.METAL,31)
  if(l===2){
   shutter(f0,l,0,h*.529,d/2,.721*w,.537*h,tint(c,.708))
   f0.pole(0,0,h+.143,.051,min(w,d)*.349,sash,M.METAL,min(w,d)*.357,12,'end')
  }
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} h @param {number} [z] @param {number} [c] */
export function downpipe(q,l,x,h,z=.097,c=aluminum){
 if(!l)return
 q.pole(x,z,.141,h-.141,.064,c,M.METAL,.063,7,false)
 if(l===2)for(let i=.49;i<h;i+=2.476)q.box(x,i,z-.018,.134,.048,.206,tint(c,.844),M.METAL,29)
}
/**
 * @param {Frame} q @param {Detail} l @param {number} x @param {number} y @param {number} z @param {number} w
 * @param {number} h @param {number} c @param {number} [glass] @param {number} [rows] @param {number} [cols]
 * @param {boolean} [blind] @param {number} [t]
 */
export function pane(q,l,x,y,z,w,h,c,glass=0x648086,rows=1,cols=1,blind=false,t=.059){
 q.box(x,y,z,w,h,.131,c,M.METAL,29)
 const W=(w-t)/cols,H=(h-t)/rows
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)
  q.front(x+W*(i-(cols-1)/2),y+H*(j-(rows-1)/2),z+.07,W-t,H-t,glass,blind?M.BLINDS:M.WINDOW)
 if(l===2)q.box(x,y-h*.5+.014,z+.056,w+.086,.064,.183,tint(c,1.189),M.CONCRETE,29)
}

// Front-facing brick barrel. Lay the ring in radial courses, with
// a visible soffit behind the brick face all the way to the window.
/**
 * @param {Frame} q @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h
 * @param {number} d @param {number} c @param {Material} [m] @param {number} [seg] @param {number} [rim]
 */
export function arch(q,x,y,z,w,h,d,c,m=M.STUCCO,seg=18,rim=.19){
 const R=w/2
 /** @param {number} a @param {number} r @param {number} u */
 const at=(a,r,u)=>q.p(x+(R+r)*cos(a),y+(h+r)*sin(a),z+u)
 for(let k=0;k<seg;k++){
  const a=pi*k/seg,b=pi*(k+1)/seg
  q.b.quad(at(a,0,0),at(a,rim,0),at(b,rim,0),at(b,0,0),k%3===1?tint(c,.938):c,m)
  q.b.quad(at(a,0,-d),at(a,0,0),at(b,0,0),at(b,0,-d),tint(c,.747),m)
 }
}
/**
 * @param {Frame} q @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h
 * @param {number} d @param {number} c @param {Material} [m]
 */
export function lintel(q,x,y,z,w,h,d,c,m=M.STUCCO){
 q.box(x,y+h*.5,z-d*.5,w,h,d,c,m,61)
}
/**
 * @param {Frame} q @param {number} x @param {number} y @param {number} z @param {string|number} n
 * @param {number} [color] @param {number} [h]
 */
export function address(q,x,y,z,n,color=enamel,h=.184){
 sign(q,x,y,z,h*3.47,h,String(n),color,'Sans',600,9)
}
