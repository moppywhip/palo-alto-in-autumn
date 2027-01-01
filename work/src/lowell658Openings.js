// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Frame} from './mesh.js' */
// Street-facing openings. The large window, portico and recessed glazed
// door are separate in depth. The tiled bay on the drive has a lower eave.
import {requireMesh} from './mesh.js'
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {front,cream,ochre,charcoal,walnut,brass} from './lowell658Plan.js'

const glazing=0x536264,liner=0x796953,cap=0xa08a6b
/** @param {Frame} q @param {Detail} l @param {number} w @param {number} h */
function light(q,l,w,h,n=1,shade=0){
 q.front(0,0,.006,w,h,charcoal,M.MATTE)
 const gap=.066,W=(w-gap)/n,H=h-gap*2
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*W,rest=H*(1-shade)
  q.front(x,(rest-H)*.5,.012,W-gap,rest,glazing,M.WINDOW)
  if(shade)q.front(x,rest*.5,.013,W-gap,H-rest,0xbfae90,M.BLINDS)
  if(l&&shade)q.front(x,rest-H*.5,.021,W-gap,.027,0xe1d1b6,M.MATTE)
 }
 if(!l)return
 for(let k=0;k<=n;k++)q.box((k-n/2)*W,0,.048,gap,H,.083,liner,M.METAL,13)
 for(let s of [-1,1]){
  q.box(0,s*(h-gap)*.5,.047,w,gap,.087,liner,M.METAL,61)
  q.box(s*(w*.5+.061),.005,.071,.119,h+.14,.183,ochre,M.CUT_STONE,13)
 }
 q.box(0,h*.5+.076,.066,w+.298,.148,.17,cap,M.CUT_STONE,29)
 q.box(0,-h*.5-.065,.094,w+.339,.128,.247,ochre,M.CUT_STONE,61)
 if(l===2)q.box(0,-h*.5-.013,.126,w+.379,.047,.256,0xb9a484,M.CUT_STONE,61)
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} h */
function lantern(q,l,x,h){
 const r=q.sub(x,.096,0,h)
 r.box(0,0,-.014,.117,.382,.127,charcoal,M.METAL,61)
 r.box(0,0,.09,.126,.34,.119,0xffedc7,M.GLOW,15)
 for(let s of [-1,1])r.box(0,s*.167,.083,.157,.047,.147,charcoal,M.METAL,63)
 if(l===2){
  for(let s of [-1,1])r.box(.061*s,0,.147,.015,.312,.016,charcoal,M.METAL,15)
  r.front(0,.02,.156,.124,.016,brass,M.METAL)
 }
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function portico(f,l,g){
 const q=front(f,5.655,-.316)
 if(g){
  for(const x of [-1.542,1.542])g.rect(q,x,0,.591,.626,.016)
  return
 }
 requireMesh(q)
 requireMesh(f)
 const r=front(f,5.655,.852)
 for(let s of [-1,1]){
  const x=1.542*s
  q.box(x,1.65,0,.545,3.179,.588,cream,M.STUCCO,15)
  q.box(x,.503,.004,.593,.552,.63,ochre,M.TRAVERTINE,31)
  q.box(x,.784,.005,.612,.052,.653,cap,M.TRAVERTINE,31)
  q.box(x,3.048,.002,.618,.105,.657,ochre,M.TRAVERTINE,47)
  if(l===2){
   for(let y of [1.461,2.3])q.front(x,y,.298,.542,.008,0xc8baa6,M.MATTE)
   lantern(r,l,x*.752,1.958)
  }
 }
 q.box(0,3.204,0,3.805,.479,.671,cream,M.STUCCO,47)
 q.box(0,3.426,-.724,3.856,.141,2.089,0xb2a083,M.PLANK,47)
 q.box(0,3.393,.328,3.894,.092,.166,ochre,M.TRAVERTINE,61)
 r.box(0,1.558,.046,2.071,2.352,.162,0x42382e,M.STAINED,29)
 r.front(0,1.592,.132,1.98,2.224,walnut,M.STAINED)
 r.front(0,2.457,.144,1.859,.315,0x4b5054,M.WINDOW)
 for(let s of [-1,1]){
  const p=r.sub(.739*s,.151)
  p.front(0,1.428,0,.28,1.653,0x445052,M.WINDOW)
  p.box(-.198*s,1.379,.004,.078,1.946,.052,walnut,M.STAINED,13)
  p.box(.176*s,1.386,.005,.059,1.917,.042,charcoal,M.METAL,13)
 }
 r.box(0,1.362,.143,1.021,1.853,.062,0x543527,M.STAINED,13)
 r.box(0,2.29,.157,1.907,.077,.071,0x402920,M.STAINED,61)
 r.front(0,1.492,.191,.762,1.284,0x4c5653,M.WINDOW)
 if(!l)return
 const h=.423
 r.box(h,1.37,.205,.088,.536,.054,0x443430,M.METAL,61)
 for(let y of [1.169,1.486])r.pipe([h,y,.219],[h,y,.29],.016,brass,M.METAL,.016,7)
 r.pole(h,.293,1.139,.379,.021,brass,M.METAL,.021,8)
 r.disk(h,1.551,.236,.027,.029,brass,M.METAL,10)
 r.box(0,.523,.193,.956,.098,.029,brass,M.METAL,61)
 // Small brass plate and narrow mail flap on the right pier.
 q.box(1.547,1.484,.309,.393,.145,.034,0x675239,M.METAL,61)
 sign(q,1.547,1.488,.331,.27,.105,'658',0xebd6ae,'Serif',670,1)
 q.box(1.545,1.218,.308,.367,.087,.034,brass,M.METAL,61)
 q.front(1.545,1.215,.328,.311,.029,charcoal,M.METAL)
}
/** @param {Frame} f @param {Detail} l */
function garage(f,l){
 const r=front(f,9.487,13.027)
 r.box(0,1.43,-.108,5.157,2.648,.299,0x493425,M.STAINED,13)
 r.front(0,1.387,.051,4.777,2.357,0x785542,M.STAINED)
 for(let i=-3;i<=3;i++){
  const p=r.sub(.671*i,.057)
  p.front(0,2.305,0,.564,.309,0x465051,M.WINDOW)
  if(l)for(let j=0;j<3;j++){
   p.front(0,.506+j*.608,.001,.558,.501,0x624330,M.STAINED)
   p.front(0,.512+j*.608,.007,.51,.448,0x846248,M.STAINED)
  }
 }
 for(let s of [-1,1])r.box(2.479*s,1.396,.083,.145,2.498,.148,liner,M.PLANK,13)
 r.box(0,2.612,.098,5.186,.14,.171,liner,M.PLANK,61)
 if(l===2)for(let j=0;j<3;j++)r.box(0,.81+j*.605,.066,4.789,.022,.029,0x4c362a,M.PLANK,61)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
export function openings(f,l,g){
 portico(f,l,g)
 if(g)return
 requireMesh(f)
 light(front(f,2.293,.425).sub(0,0,0,1.635),l,2.224,2.011,3)
 /**
  * @param {number} x @param {number} z @param {number} a @param {number} y @param {number} w @param {number} h
  * @param {number} n @param {number} s
  */
 const pane=(x,z,a,y,w,h,n,s)=>light(f.sub(x,z,a,y),l,w,h,n,s)
 // Pair of narrow lights seen from the gate, beneath the taller hip.
 pane(8.081,4.62,-pi/2,2.478,1.493,2.518,2,.174)
 pane(6.517,10.456,-pi/2,1.625,2.465,2.113,3,.072)
 pane(6.517,10.311,-pi/2,4.894,1.564,1.461,2,.35)
 pane(7.813,13.251,pi,4.936,1.741,1.439,3,.255)
 for(let [x,z,a,width] of [[.719,9.116,pi/2,1.468],[.719,13.07,pi/2,1.336],
   [.719,17.861,pi/2,2.037],[9.083,16.017,-pi/2,1.46]]){
  pane(x,z,a,4.204,width,1.623,2,.309)
  if(x<1)pane(x,z,a,1.781,width,1.87,2,.211)
 }
 pane(3.197,21.767,0,1.832,2.717,2.337,4,.131)
 pane(3.383,21.767,0,5.053,1.849,1.411,3,.284)
 pane(7.33,20.448,0,1.712,2.284,2.131,3,0)
 pane(7.393,20.448,0,5.163,1.617,1.45,2,.224)
 garage(f,l)
}
