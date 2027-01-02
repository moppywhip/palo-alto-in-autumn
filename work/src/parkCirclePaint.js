// @ts-check
// Park Avenue joins the two arms of Park Boulevard by the redwoods.
// Both ladders end in one paved waiting area on the west side.
// Positions are in town metres. Paint runs outside the island curbs.
/** @import {PlanPoint, Detail} from '../types/geometry.js' */
/** @import {Batch} from './mesh.js' */
import {Frame,segment} from './mesh.js'
import {M,pi} from './palette.js'
import {stopWord} from './junctions.js'
import {bicycle} from './calCaminoPaint.js'

const chalk=0xede9dc,yellow=0xddac3c

/**
 * Mitered joins. Reusing the normal at each bend keeps the thin
 * parallel lines from clipping into one another in a low camera pan.
 * @param {Batch} b @param {PlanPoint[]} path @param {number} width
 * @param {number} [color] @param {number} [offset] @param {number} [y]
 */
function trace(b,path,width,color=chalk,offset=0,y=.014){
 const dirs=path.slice(1).map(([x,z],i)=>{
  const dx=x-path[i][0],dz=z-path[i][1],length=Math.hypot(dx,dz)
  return [-dz/length,dx/length]
 })
 const pts=path.map(([x,z],i)=>{
  const [a,c]=dirs[Math.max(0,i-1)],[d,e]=dirs[Math.min(i,dirs.length-1)]
  const t=1+a*d+c*e,k=(a+d)/t,h=(c+e)/t
  const p=offset-width*.5,q=offset+width*.5
  return {x:x+p*k,z:z+p*h,X:x+q*k,Z:z+q*h}
 })
 for(let i=1;i<pts.length;i++){
  const p=pts[i-1],q=pts[i]
  b.quad([p.X,y,p.Z],[q.X,y,q.Z],[q.x,y,q.z],[p.x,y,p.z],color,M.WHITELINE)
 }
}

/** @param {Batch} b @param {number} x @param {number} z @param {number} X @param {number} Z */
function arrow(b,x,z,X,Z){
 const f=segment(b,x,z,X,Z)
 const w=f.len*.5
 f.flat(-.54,.017,0,f.len-1.08,.172,chalk,M.WHITELINE)
 for(const s of [1,-1]){
  const a=f.p(w-1.581,.017,s*.48),c=f.p(w-1.077,.017,0),d=f.p(w,.017,0)
  if(s>0)b.tri(a,d,c,chalk,M.WHITELINE)
  else b.tri(c,d,a,chalk,M.WHITELINE)
 }
}

/** @param {Batch} b */
function refuge(b){
 // Crossings have slightly different bearings from their curb lines.
 for(const [x,z,X,Z,n,gap] of [
  [-513.046,1840.971,-518.78,1855.54,16,-1],
  [-521.1,1864.6,-519.209,1875.366,11,6],
 ]){
  const q=segment(b,x,z,X,Z),pitch=q.len/n
  for(const side of [-1,1])q.flat(0,.015,1.691*side,q.len,.166,chalk,M.WHITELINE)
  for(let i=0;i<n;i++){
   if(i===gap)continue
   q.flat((i-(n-1)*.5)*pitch,.015,0,.454,3.218,chalk,M.WHITELINE)
  }
 }
 // White bulb joining the inner rails of the two marked crossings.
 /** @type {PlanPoint[]} */
 const arc=[]
 for(let i=0;i<=22;i++){
  const t=i/22,s=1-t
  arc.push([-517.206*s**3-3*513.034*t*s*s-3*513.26*s*t*t-519.434*t**3,
            1856.162*s**3+3*1857.758*t*s*s+3*1863.116*s*t*t+1864.307*t**3])
 }
 trace(b,arc,.132)
}

/** @param {Batch} b @param {null} _ @param {Detail} l */
export function parkMarkings(b,_,l){
 refuge(b)
 for(let s of [-.114,.114]){
  trace(b,[[-531.166,1870.402],[-523.23,1869.716]],.107,yellow,s)
  trace(b,[[-541.44,1837.228],[-517.298,1846.31]],.109,yellow,s)
  trace(b,[[-514.747,1850.484],[-511.885,1851.522]],.107,yellow,s)
  trace(b,[[-513.478,1847.26],[-509.514,1848.623]],.108,yellow,s)
  trace(b,[[-491.774,1863.106],[-484.576,1862.131],[-477.172,1861.678],
   [-471.239,1861.689],[-468.862,1861.851],[-463.621,1862.763],[-459.238,1864.32]],.106,yellow,s)
 }
 // The only stop is for drivers arriving from El Camino Real.
 trace(b,[[-523.12,1869.566],[-522.433,1875.613]],.322,chalk,0,.018)
 if(l)new Frame(b,-525.55,1872.205,pi*.5-.086).flat(0,.022,0,2.369,2.554,chalk,M.SIGN,stopWord())
 trace(b,[[-538.847,1834.358],[-517.114,1842.574]],.14)
 trace(b,[[-512.748,1844.134],[-500.92,1848.325]],.142)
 trace(b,[[-491.223,1851.761],[-470.94,1857.855],[-458.44,1861.464]],.139)
 trace(b,[[-538.942,1844.909],[-519.119,1852.536]],.139)
 trace(b,[[-490.563,1867.432],[-476.752,1865.944],[-471.842,1865.722]],.138)
 // Hatch the triangular tail of the eastern planted island.
 trace(b,[[-486.19,1857.161],[-482.648,1857.254],[-472.505,1858.033],[-458.474,1861.73]],.121)
 trace(b,[[-486.035,1860.413],[-482.496,1860.663],[-466.712,1860.667],[-458.513,1861.833]],.143)
 for(let k=0;k<6;k++){
  const x=-466.349+1.366*k
  trace(b,[[x,1859.733+k*.355],[x-.21,1860.61+k*.196]],.124)
 }
 if(!l)return
 arrow(b,-502.018,1849.122,-506.444,1847.55)
 arrow(b,-502.018,1849.122,-505.961,1851.297)
 arrow(b,-495.815,1866.441,-493.22,1863.211)
 arrow(b,-495.815,1866.441,-491.662,1865.696)
 arrow(b,-513.317,1851.707,-511.833,1854.474)
 // Cycle legends in the gutter lanes point away from the roundabout.
 for(const [x,z,a] of [[-506.607,1844.409,-pi*.5+.34],[-485.107,1868.351,pi*.5-.11]]){
  new Frame(b,x,z,a).flat(0,.021,0,1.23,4.381,chalk,M.SIGN,bicycle())
 }
}
