// @ts-check
// Side-yard partitions in Southgate. A run's centre line drives the boards,
// return posts, gate opening and solid collision in all three mesh passes.
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Random} from './palette.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @typedef {[offset:number,width:number]} Opening */
import {M,atan2,ceil,hypot,max,round,tint} from './palette.js'
import {bush} from './garden.js'

const iron=0x3d3a34

/** @param {Frame} f @param {number} w @param {number} h @param {number} c
 * @param {Detail} l @param {number} [pair] */
function gate(f,w,h,c,l,pair=0){
 // The gate opens into the garden. Its closed leaf is recessed between
 // heavier stiles, with the diagonal rising from the lower hinge.
 const W=w-(pair?.099:.169),H=h-.115,trim=tint(c,.888),dir=pair||1
 f.box(0,.208+H/2,0,W,H,.055,c,M.VERTICAL_SIDING)
 f.box(0,.197+H,0,W+.021,.062,.095,tint(c,1.108),M.PLANK)
 if(!l)return
 for(const s of [-1,1]){
  const x=s*(W-.085)/2
  f.box(x,.208+H/2,-.047,.085,H,.055,trim,M.PLANK)
 }
 for(const y of [.347,h-.07]){
  f.box(0,y,-.049,W-.17,.11,.066,trim,M.PLANK)
  f.box(dir*(-W/2+.113),y,.042,.218,.05,.018,iron,M.IRON)
  if(l===2)f.pole(dir*(-W/2-.014),.056,y-.063,.127,.022,iron,M.METAL,.022,6)
 }
 f.beam([dir*(-.5*W+.084),.414,-.052],[dir*(.5*W-.084),h-.139,-.052],.077,.051,trim,M.PLANK)
 if(pair<0)return
 f.box(.5*W+.019,1.079,.074,.179,.036,.028,iron,M.IRON)
 if(l===2){
  f.box(.5*W-.082,1.026,.049,.073,.19,.036,iron,M.IRON)
  f.box(.5*W-.082,1.018,.085,.029,.105,.068,iron,M.METAL)
 }
}

/** @param {Frame} f @param {number} w @param {number} h @param {number} c
 * @param {Detail} l @param {Opening|null} opening */
function timber(f,w,h,c,l,opening){
 // Set individual bays between common posts. Even a distant panel has
 // both faces, since the path can pass the front as well as the back.
 /** @param {number} a @param {number} b */
 const boards=(a,b)=>{
  if(b-a<.01)return
  const width=b-a,x=(a+b)/2
  f.box(x,.117+h/2,0,width,h,.066,c,M.VERTICAL_SIDING,15)
  f.box(x,h+.122,0,width+.038,.068,.128,tint(c,1.12),M.PLANK,31)
  if(l===2)for(const y of [.297,h-.087])
   f.box(x,y,-.057,width,.106,.059,tint(c,.85),M.PLANK,31)
 }
 /** @param {number} x */
 const post=x=>{
  f.box(x,.111+h/2,0,.126,h+.132,.151,tint(c,.875),M.PLANK,31)
  if(l===2)f.box(x,h+.189,0,.158,.052,.163,tint(c,1.084),M.PLANK,31)
 }
 /** @param {number} a @param {number} b */
 const section=(a,b)=>{
  if(b-a<.01)return
  boards(a,b)
  if(l)for(let i=1,n=max(1,round((b-a)/2.11));i<n;i++)post(a+(b-a)*i/n)
 }
 if(opening){
  const [x,width]=opening
  const a=x-w/2,b=a+width
  section(-w/2,a)
  if(a> -w/2+.01)post(a)
  const leaf=f.sub((a+b)/2,0)
  // Two drive leaves meet at a narrow joint, with the hinges at
  // the jambs. Keep a single latch and no intermediate post.
  if(width>2.4){
   for(const dir of [-1,1])gate(leaf.sub(dir*(.04-width/4),0),width/2,h,c,l,dir)
  }else gate(leaf,width,h,c,l)
  if(b<w/2-.01)post(b)
  section(b,w/2)
 }else section(-w/2,w/2)
 post(-w/2)
 post(w/2)
}

/** @param {Frame} f @param {number} w @param {number} h @param {number} c
 * @param {number} depth @param {Detail} l @param {Random} r */
function greenery(f,w,h,c,depth,l,r){
 const n=ceil(w/(depth*.86))
 f.flat(0,.14,0,w,depth,0x6c4e39,M.SOIL)
 // The dense core stays below the outer leaves and is thin enough to
 // preserve the gap between the two lanes at the sidewalk.
 f.box(0,.135+h*.392,0,w-.091,h*.763,depth*.756,tint(c,.786),M.MOSS,31)
 if(!l)return
 for(let i=0;i<n;i++){
  const x=(i+.5)*w/n-w/2
  bush(f,x,.132,depth*r.b(-.045,.045),depth*r.b(.542,.671),h*r.b(.95,1.104),tint(c,r.b(.902,1.107)),r,l)
 }
}

/** @param {Frame|Frame<null>} f @param {Detail} l @param {Obstacles|null} g
 * @param {Random} r @param {number} a @param {number} b @param {number} c
 * @param {number} d @param {number} h @param {number} color
 * @param {Opening|null} [opening] @param {number} [hedge] */
export function screen(f,l,g,r,a,b,c,d,h,color,opening=null,hedge=0){
 if(g){
  const [x,,z]=f.p(a,0,b),[X,,Z]=f.p(c,0,d)
  g.wall(x,z,X,Z,hedge?hedge*.364:.077)
  return
 }
 const q=/** @type {Frame} */(f.sub((a+c)/2,(b+d)/2,atan2(d-b,c-a)))
 const w=hypot(c-a,d-b)
 if(hedge)greenery(q,w,h,color,hedge,l,r)
 else timber(q,w,h,color,l,opening)
}
