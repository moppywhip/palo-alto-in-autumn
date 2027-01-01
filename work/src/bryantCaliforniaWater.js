// @ts-check
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement,UV} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
// Front garden at Bryant. The long back and projecting rectangular
// basin sit on the fence side of the lawn, opposite the raised terrace.
// The shape of the spill edge is an estimate under the evergreen screen.
import {M,pi,rng,tint} from './palette.js'

const zinc=0x494540,sand=0xc2b49e,edge=0xcfc4b6,slate=0x675f53
const axis=2476.282,top=.935,water=.371
/** @template {Batch|null} B @param {Frame<B>} f */
const basin=f=>f.sub(181.386,axis,-pi/2)
/** @param {Placement} f @param {Obstacles} g */
export function fountainWalls(f,g){
 const q=basin(f)
 g.rect(q,0,-.331,2.483,.689,.026)
 g.rect(q,0,.336,1.879,.661,.024)
}

// Columns are spaced in time from the lip of the spillway. The thin
// sheet narrows slightly as it falls into the shallow pool.
/** @param {Frame} q @param {Detail} l */
function sheet(q,l){
 const flight=Math.sqrt((top-water+.016)/4.905),n=[2,5,9][l]
 /** @param {number} t @param {number} s */
 const point=(t,s)=>q.p((.342-.117*t)*s,top-4.905*t*t,.127+.496*t)
 for(let j=0;j<n;j++){
  const a=flight*j/n,b=flight*(j+1)/n
  q.b.quad(point(b,-1),point(b,1),point(a,1),point(a,-1),0x809a96,M.SPILLWAY,null,[0,b,.684,a])
 }
}

/** @param {Frame} f @param {Detail} l */
export function bryantFountain(f,l){
 const q=basin(f)
 q.box(0,.558,-.334,2.439,.928,.668,slate,M.CUT_STONE,15)
 q.box(0,1.047,-.328,2.496,.082,.735,edge,M.LIMESTONE,31)
 // Separate the basin from its backing. The dark lower lining stays
 // visible in the narrow reveal between the water and the coping.
 q.box(0,.163,.324,1.829,.127,.648,slate,M.CONCRETE,13)
 for(let s of [-1,1]){
  q.box(s*.861,.311,.329,.116,.186,.658,sand,M.LIMESTONE,13)
  q.box(s*.862,.426,.335,.143,.052,.674,edge,M.LIMESTONE,29)
 }
 q.box(0,.309,.598,1.606,.194,.118,sand,M.LIMESTONE,3)
 q.box(0,.425,.606,1.581,.055,.145,edge,M.LIMESTONE,19)
 const pool=0x425f58
 // Centre strip carries the spillway material's impact coordinates.
 /** @type {[x:number,w:number,uv?:UV][]} */
 const strips=[[-.572,.469],[0,.675,[38,.413,38.675,-.114]],[.572,.469]]
 for(const [x,w,uv]of strips)
  q.flat(x,water,.268,w,.527,pool,M.MILLPOND,uv)
 q.front(0,.616,.007,1.571,.591,0x444a42,M.CUT_STONE)
 q.box(0,top-.023,.06,.754,.044,.127,zinc,M.METAL,61)
 q.box(0,top+.019,.012,.747,.032,.034,zinc,M.METAL,31)
 sheet(q,l)
 if(!l)return
 for(let j=0;j<6;j++){
  const y=.404+j*.092
  q.front(0,y,.011,1.556,.008,0x303731,M.CUT_STONE)
  q.front((j%3-1)*.474,y+.045,.012,.009,.079,zinc)
 }
 if(l<2)return
 const R=rng(3103)
 for(let i=0;i<18;i++){
  const s=R.b(-.3,.3)
  q.ball(s,water+R.b(.002,.011),R.b(.269,.359),R.b(.013,.029),
    tint(0xbdd3c6,R.b(.85,1.05)),M.MILLPOND,.008,.018,5)
 }
}
