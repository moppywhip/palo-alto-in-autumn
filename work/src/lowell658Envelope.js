// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Placement,Detail,Point} from '../types/geometry.js' */
/** @import {Frame} from './mesh.js' */
// The low tiled garage is set well back on the left. Its cladding
// continues under the high storey. The flat eave behind it covers
// the raised terrace. Clipped roof sections close the soffits.
import {requireMesh} from './mesh.js'
import {M} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {bay,walls,front,cream,ochre,charcoal} from './lowell658Plan.js'
import {sections,roof} from './lowell658Roof.js'

const house=sections(walls),garage=sections(bay,true)
/** @param {Frame} q @param {ReturnType<typeof sections>} runs */
function close(q,runs){
 for(let [a,b] of runs){
  const [x,y,z]=a,[X,Y,Z]=b
  q.b.quad(q.p(x,.066,z),q.p(X,.066,Z),q.p(X,Y,Z),q.p(x,y,z),cream,M.STUCCO)
 }
}
/** @param {Frame} f @param {Detail} l */
function chimney(f,l){
 const q=f.sub(1.554,4.718)
 q.box(0,4.475,0,1.011,2.849,.832,0xa49074,M.STUCCO,15)
 q.box(0,5.896,0,1.118,.138,.923,ochre,M.CUT_STONE,63)
 q.box(0,6.132,0,.971,.411,.791,charcoal,M.METAL,31)
 q.box(0,6.363,0,1.218,.104,.969,0x655040,M.METAL)
 if(l===2)for(let i=0;i<4;i++)q.box(0,5.991+.079*i,0,1.031,.023,.847,0x554b44,M.METAL,63)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function terrace(f,l,g){
 const q=f.sub(5.156,24.03)
 if(g){
  for(let x of [-3.612,3.61])g.rect(q,x,-.318,.312,.314,.018)
  return
 }
 requireMesh(q)
 q.box(0,3.912,-1.993,8.568,.19,4.043,0xd7c2a3,M.STUCCO)
 q.box(0,4.009,-1.969,8.662,.092,4.081,0x6c6458,M.ROOF,31)
 for(let x of [-3.612,3.61]){
  q.box(x,1.975,-.318,.32,3.756,.319,cream,M.STUCCO,15)
  q.box(x,.452,-.318,.382,.659,.38,ochre,M.TRAVERTINE,31)
 }
 if(l)for(let i=-4;i<=4;i++)q.box(i*.895,3.761,-1.958,.12,.143,3.612,0x584433,M.PLANK,47)
}
/** @param {Frame} q @param {Detail} l */
function roofLights(q,l){
 if(!l)return
 const s=[5.989,10.476]
 /** @param {number} x */
 const height=x=>10.484-2/3*x
 /** @param {number} x @param {number} z @param {number} r @returns {Point} */
 const point=(x,z,r)=>[x,height(x)+r,z]
 /** @param {Point} a */
 const xy=a=>q.p(...a)
 const a=point(s[0]-.484,s[1]-.763,.115),b=point(s[0]-.484,s[1]+.763,.115),
  c=point(s[0]+.484,s[1]+.763,.115),d=point(s[0]+.484,s[1]-.763,.115)
 q.b.quad(xy(a),xy(b),xy(c),xy(d),0x3f565f,M.WINDOW)
 for(let [v,w]of [[a,b],[b,c],[c,d],[d,a]])q.beam(v,w,.136,.076,0x443931,M.METAL)
 q.beam(point(s[0]-.48,s[1],.131),point(s[0]+.48,s[1],.131),.048,.044,0x4c4943,M.METAL)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
export function envelope(f,l,g){
 terrace(f,l,g)
 if(g){
  g.poly(ring(f,walls),.032)
  g.poly(ring(f,bay),.029)
  return
 }
 requireMesh(f)
 close(f,house)
 close(f,garage)
 // Fill the face under the short stepped roof above the chimney.
 const p=front(f,.312,2.574)
 p.b.tri(p.p(-.936,3.716,0),p.p(0,3.113,0),p.p(0,3.716,0),cream,M.STUCCO)
 chimney(f,l)
 roof(f,l)
 roofLights(f,l)
}
