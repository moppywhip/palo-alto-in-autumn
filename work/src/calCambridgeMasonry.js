// @ts-check
// Cambridge Place. The rows above the two streets do not match. Use
// the measured succession of double sashes, three lights and loggias.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Span} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'
import {glazing} from './display.js'

export const brick=0x98583f,frame=0x332e2c,strip=0xab4933,green=0x467074,aluminium=0xd0cbc1
export const datum=[.072,3.481,7.026,10.817]
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} base @param {number} h @param {number} count */
export function guard(q,l,w,base,h,count){
 const posts=Math.max(1,Math.ceil(w/3.05))
 for(let j=0;j<=posts;j++){
  const x=(j/posts-.5)*(w-.458)
  q.pole(x,0,base-.009,h+.01,.035,aluminium,M.METAL,.032,7,'end')
  if(l===2)q.pole(x,.002,base-.004,.043,.073,aluminium,M.METAL,.07,7,'end')
 }
 for(let i=1;i<=count;i++){
  const y=base+i*h/count
  if(i===count)q.pipe([-w/2,y,0],[w/2,y,0],.046,aluminium,M.METAL,.043,8)
  else q.box(0,y,.026,w,.037,.041,aluminium,M.METAL,31)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y @param {number} w */
export function soldier(q,l,x,y,w){
 // The header course is upright. Use joints running vertically instead
 // of continuing the stretcher courses through the lintel.
 if(!l)return
 q.box(x,y,.006,w,.182,.023,0x924e38,M.MATTE,13)
 if(l!==2)return
 const n=Math.round(w/.088)
 for(let j=0;j<n;j++){
  q.front(x+((j+.5)/n-.5)*w,y,.021,w/n-.006,.174,tint(brick,.951+((j*7)%19)*.007),M.MATTE)
 }
}
/**
 * @param {Frame} q @param {Detail} l @param {number} width @param {number} b @param {number} t
 * @param {number} panes @param {number} seed @param {boolean} balcony
 */
function lights(q,l,width,b,t,panes,seed,balcony){
 const w=width-.079,mid=(b+t)/2,depth=balcony?1.095:.149
 const base=b+.035,top=t-.033,ground=base<3.482
 // Dark bronze frames. Several panes have independent half-lowered
 // blinds behind them, most noticeably on the west-facing ground floor.
 glazing(q,0,w,base,top,panes,frame,l,-depth,ground?mid:0,.052,ground?.638:.788)
 const back=q.sub(0,-depth-.341)
 back.front(0,mid,0,width+.089,t-b+.138,ground?0x494948:0x334949,M.MATTE)
 for(const side of [-1,1]){
  const r=q.sub(side*width*.5,-(depth+.334)*.5,side*pi/2)
  r.front(0,mid,0,depth+.353,t-b,balcony?0x89513b:0x783f31,M.BRICK)
 }
 if(l)for(let i=0;i<panes;i++){
  const k=(seed*37+13*i+3)%23,u=w*((i+.5)/panes-.5)
  const ht=ground?(k<10?t-b:k<16?(t-b)*.51:0):k>18?(t-b)*.39:0
  if(ht>.05){
   const c=ground?(k<10?0x66625a:0xc2bdb1):0x869490
   q.front(u,t-ht/2,-depth-.113,w/panes-.012,ht,c,M.FABRIC)
   q.front(u,t-ht+.018,-depth-.107,w/panes-.013,.029,tint(c,.669),M.METAL)
   if(l===2&&ground&&k<10)for(let y=t-.101;y>t-ht+.054;y-=.046)
    q.front(u,y,-depth-.106,w/panes-.068,.009,tint(c,.717),M.MATTE)
  }else if(k<10&&!ground)q.front(u,t-.285,-depth-.326,w/panes*.64,.047,0x768178,M.MATTE)
 }
 if(balcony)guard(q.sub(0,-.128),l,width-.039,b,.906,4)
}
/**
 * 0 means brick, 2 and 3 specify the pane count. Negative counts
 * mark the much deeper bays with a metal guard at the opening.
 * @param {Span} f @param {Detail} l @param {number} floor @param {number[]} bays
 * @param {number} [seed] @param {number} [ratio]
 */
export function row(f,l,floor,bays,seed=0,ratio=.734){
 const {len:w}=f,step=w/bays.length,wide=step*ratio
 const y=datum[floor],h=datum[floor+1],sill=floor===0?.727:y+.604,head=floor===0?2.864:y+2.927
 let start=-w/2
 for(const [i,n] of bays.entries()){
  if(!n)continue
  const x=(i+.5)*step-w/2
  const q=f.sub(x,0),bay=n<0,b=bay?y+.246:sill,d=bay?1.47:.555
  const end=x-wide/2
  f.front((start+end)/2,(y+h)/2,0,end-start,h-y,brick,M.BRICK)
  start=x+wide/2
  q.box(0,(b+y)/2,-d/2,wide,b-y,d,brick,M.BRICK,17)
  q.box(0,(h+head)/2,-d/2,wide,h-head,d,brick,M.BRICK,33)
  lights(q,l,wide,b,head,Math.abs(n),seed+i+floor*17,bay)
  soldier(q,l,0,head+.099,wide+.113)
 }
 if(w/2>start)f.front((w/2+start)/2,(y+h)/2,0,w/2-start,h-y,brick,M.BRICK)
}
/** @param {Span} f @param {Detail} l @param {number} h */
export function frieze(f,l,h){
 // The end caps lap in plan. Alternate the return at each corner so
 // the two horizontal ledges meet without sharing a face.
 const edge=Math.abs(f.u)>.71?.01:0
 f.box(0,h-.226+edge,.013,f.len+.076,.186,.134,brick,M.BRICK,49)
 f.box(0,h+.005+edge,-.024,f.len+.065,.092,.292,0x904932,M.METAL,51)
 if(l)f.front(0,h-.344,.009,f.len,.03,0x672f24,M.MATTE)
}
