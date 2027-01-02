// @ts-check
// A clipped wall of foliage, opening right at the red door. The garden
// gate and side gate are fixed, so their leaves are also in the walk grid.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Street,Yard} from './castillejaLots.js' */
import {M,rng,pi,tint} from './palette.js'
import {bush,tuft,gardenTree} from './garden.js'
import {cart} from './eastHomeParts.js'
import {cappedPier,grille} from './courtMetal.js'
import {screen} from './southgateScreens.js'
import {closedGate,steps} from './castillejaLots.js'

const cream=0xe3d9c8,steel=0x322f2d,redwood=0x845d43
const axis=-27.862,gate=-6.953,edge=1.009
const walk=steps(axis,[[-8.146,-7.297,.488,1.832],[-7.297,-5.193,.356,1.526],
 [-5.193,-4.821,.247,1.526],[-4.821,-2.569,.134,1.594]],0xb59370,M.STONE)
// The service walk tucks under the widening edge of the drive.
const service=steps(-20.56,[[-15.533,-10.817,.129,2.97]],0xbaa991,M.AGGREGATE)
const bins=[[-13.242,-10.521,.106,0x2a4a66],[-13.301,-11.428,.159,0x41453e]]

/** @param {Street} data */
export function palm(data){
 // A second palm, set back behind the Castilleja street tree.
 // Shift the inferred crown centre to the trunk on the garden edge.
 // Leaving it centred on the crown put it in the taper of the driveway.
 const tree=data.t?.find(t=>t[6]===3&&Math.hypot(t[0]+338.25,t[1]-1568.25)<.063)
 if(tree){
  tree[0]=-338.37
  tree[1]=1569.45
 }
 const x=-332.959,z=1580.997
 if(data.t&&!data.t.some(t=>Math.hypot(t[0]-x,t[1]-z)<.862))
  data.t.push([x,z,7,10.664,2.051,.435,3,0,[7,-3,4,2,-3,4,3],'Washingtonia robusta'])
}

/** @param {Frame|Frame<null>} f @param {Yard|null} nav @param {Detail} l */
function fences(f,nav,l){
 const r=rng(4057)
 screen(f,l,nav,r,-40.076,-25.989,-12.875,-23.792,1.794,0x81543a)
 screen(f,l,nav,r,-40.078,-25.847,-40.036,-5.31,1.856,redwood)
 screen(f,l,nav,r,-12.796,-23.643,-12.789,-6.431,1.751,redwood)
 screen(f,l,nav,r,-12.646,-6.335,-12.655,-3.899,1.532,0x839537,null,1.024)
 screen(f,l,nav,r,-21.982,-15.777,-19.515,-15.777,1.863,0x58603c,[.71,1.163])
 screen(f,l,nav,r,-39.879,-4.419,-29.762,-4.511,3.096,0x3e5529,null,1.733)
 screen(f,l,nav,r,-29.761,-4.638,-29.202,-6.966,2.986,0x485c30,null,1.095)
 // Offset the last panel where the two driveways nearly meet the
 // property line. Keep clear of the wing of each curb cut.
 screen(f,l,nav,r,-21.71,-4.21,-17.353,-4.023,1.01,0x613328,null,1.119)
 screen(f,l,nav,r,-17.419,-4.139,-18.487,-9.028,1.109,0x663528,null,.887)
}

/** @param {Frame<null>} f @param {Yard} nav */
export function ironYard(f,nav){
 walk.walls(f,nav)
 service.walls(f,nav)
 fences(f,nav,0)
 closedGate(f,nav,axis,gate,edge,.063)
 for(const s of [-1,1])nav.rect(f,axis+s*edge,gate,.419,.391,.041)
 for(const [x,z]of bins)nav.rect(f,x,z,.615,.679,.036)
 for(const s of [-1,1])for(const t of [-1,1])nav.post(f,-33.829+2.02*s,-8.734+1.313*t,.067)
 nav.post(f,-25.92,-5.641,.126)
}

/** @param {Frame} f @param {Detail} l */
function gateLeaf(f,l){
 const q=f.sub(axis,gate)
 for(const s of [-1,1])cappedPier(q,l,s*edge,0,1.332,.383,cream)
 grille(q,l,1.597,.433,1.274,.046,steel)
 if(!l)return
 q.box(.746,1.193,.064,.122,.107,.096,steel,M.METAL)
 q.box(.705,1.181,.119,.149,.022,.029,0x827359,M.METAL)
 for(let h of [.514,1.167])
  q.pole(-.797,.038,h-.076,.152,.026,steel,M.IRON)
}

/** @param {Frame} f @param {Detail} l */
function shade(f,l){
 const q=f.sub(-33.829,-8.734),canvas=0x9e493f
 q.flat(0,.131,0,4.753,3.388,0xaf9177,M.HERRINGBONE)
 for(let i=0;i<4;i++){
  const a=q.sub(0,0,i*pi*.5),w=i%2?1.479:2.156,d=i%2?2.156:1.479
  a.b.tri(a.p(-w,2.173,d),a.p(w,2.173,d),a.p(0,2.749,0),canvas,M.FABRIC)
  a.b.tri(a.p(w,2.164,d),a.p(-w,2.164,d),a.p(0,2.732,0),0x744439,M.FABRIC)
  a.box(0,2.114,d-.018,w*2,.133,.042,tint(canvas,1.036),M.FABRIC,61)
  a.pole(w-.136,d-.166,.121,2.027,.058,0x4a3628,M.PLANK,.051,6)
  if(l)a.beam([w-.136,2.079,d-.166],[0,2.701,0],.047,.06,steel,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l */
export function ironGarden(f,l){
 walk.draw(f,l)
 gateLeaf(f,l)
 fences(f,null,l)
 shade(f,l)
 service.draw(f,l)
 for(const [x,z,a,c]of bins)cart(f.sub(x,z,a),l,c)
 if(!l)return
 const r=rng(2712)
 f.flat(-22.581,.117,-5.61,8.711,4.912,0x624530,M.SOIL)
 f.flat(-12.988,.124,-10.219,.917,9.912,0x73533e,M.SOIL)
 for(let x=-39.697;x< -29.927;x+=.709)
  bush(f,x,1.215,r.b(-4.564,-4.126),r.b(.824,.97),r.b(1.809,2.961),r.pick([0x466228,0x4e5b33,0x4c6223]),r,l)
 // Keep the layered bed behind the dark front hedge. The window behind
 // the small tree remains visible at an angle from the garage approach.
 for(const [x,z,h,c]of [[-26.575,-5.986,.988,0xa58551],[-26.212,-4.841,.659,0x453a28],
  [-25.718,-4.693,.798,0x664b26],[-24.359,-6.841,.677,0x748445],
  [-24.153,-5.461,.873,0x73482c],[-23.557,-4.922,.813,0x5f392c],
  [-22.876,-4.251,1.043,0x724531],[-20.283,-8.016,1.213,0x535a38],[-19.517,-6.256,1.11,0x7b4527]]){
  bush(f,x,.148,z,.776,h,c,r,l)
 }
 for(let z=-15.436;z< -3.757;z+=.654){
  const x=z< -6.277?-12.352:-12.613
  bush(f,x,.131,z,.734,r.b(1.622,2.019),0x8b9c3a,r,l)
 }
 gardenTree(f,-25.92,-5.641,4.978,2.464,0x486126,9141,l)
 for(let x=-26.332;x< -18.31;x+=.583)
  tuft(f,x,.135,r.b(-3.94,-3.641),r.b(.448,.707),r.b(.264,.427),r.pick([0x757441,0x796734]),r)
}
