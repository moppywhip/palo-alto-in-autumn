// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {middlefieldLight} from './lowellLight.js'
import {M,rng} from './palette.js'
import {tuft} from './garden.js'
import {paint,specs} from './motors.js'
import {home,lowell} from './lowellIvoryPlan.js'

// The angled lamp head projects over Middlefield. The pale hydrant
// serves Lowell on the opposite arm of the same corner.
const poleX=27.138,poleZ=13.694,hydrantX=20.534,hydrantZ=18.732
const carX=7.213,carZ=20.594,heading=Math.PI+.0025,body=5
/** @param {{lotCars:number[][]}} w */
export function parked(w){
 w.lotCars.push([820+carX,1660+carZ,heading,body,paint[5],.003])
}
/** @param {Obstacles} g */
export function streetWalls(g){
 const f=home(null)
 g.post(f,poleX,poleZ,.134)
 g.post(f,hydrantX,hydrantZ,.197)
 g.rect(f.sub(carX,carZ,heading),0,0,specs[body][0]-.129,specs[body][1]-.071,.087)
}
/** @param {Frame} f @param {Detail} l */
function hydrant(f,l){
 const q=f.sub(hydrantX,hydrantZ,.042,.108)
 const coral=0xc77657,light=0xd68762,rust=0x925239
 q.pole(0,0,.001,.095,.171,rust,M.METAL,.169,10)
 q.pole(0,0,.081,.502,.126,coral,M.METAL,.134,11)
 q.pole(0,0,.571,.068,.165,light,M.METAL,.168,11)
 q.pole(0,0,.638,.149,.145,coral,M.METAL,.071,11)
 q.pole(0,0,.782,.044,.045,rust,M.METAL,.043,6)
 for(const a of [-1.571,0,1.571]){
  const t=q.sub(0,0,a),h=a?.49:.323,r=a?.074:.093
  t.pipe([0,h,.018],[0,h,.233],r,coral,M.METAL,r,9,false)
  t.pipe([0,h,.205],[0,h,.25],r+.019,light,M.METAL,r+.018,10)
  if(l)t.pipe([0,h,.239],[0,h,.283],.035,rust,M.METAL,.035,5)
 }
}
/** @param {Frame} f @param {Detail} l */
export function street(f,l){
 middlefieldLight(f.sub(poleX,poleZ,-1.563),l)
 hydrant(f,l)
 f.flat(27.141,.114,7.45,1.208,14.662,0x957759,M.SOIL)
 const R=rng(18894)
 for(const x of [13.46,14.228]){
  const z=lowell(x)+2.115
  f.box(x,.101,z,.584,.056,.427,0xc0bcb0,M.CONCRETE,31)
  f.box(x,.131,z,.504,.023,.346,0x969184,M.METAL,31)
  if(l)f.box(x,.145,z,.388,.012,.222,0xb3afa4,M.CONCRETE,31)
 }
 if(!l)return
 for(let j=0;j<42;j++){
  const x=R.b(1.477,21.018)
  tuft(f,x,.113,lowell(x)+R.b(1.552,2.583),.26,R.b(.088,.182),0x959050,R)
 }
}
