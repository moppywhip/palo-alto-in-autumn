// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
// The old, square roof polygon crosses the path out to the back patio.
// The newer survey resolves a narrower bay along the drive, a lower
// return toward the lawn and a clipped hip at the end by the back fence.
import {M,tint} from './palette.js'
import {both,E,W,walls,ridge} from './bryantNeighborsRoof.js'

const cream=0xddd9cb,shade=0xac9e8a,metal=0x504a42,seal=0x292b28
const x=205.039,X=210.728,z=2482.316,Z=2485.627,axis=(z+Z)/2
const a=205.716,A=210.381,b=2480.418
const edge=2.721,crest=3.299,low=2.679
export const motorCourtEnd=x
// Trace the notch behind the garage jamb so the path to the lawn
// remains clear. The lower wing shares the north wall of the bay.
const perimeter=[x,z,x,Z,X,Z,X,z,A,z,A,b,a,b,a,z]
/** @param {Obstacles} g */
export function garageWalls(g){g.poly(perimeter)}

/** @param {Frame} q @param {Detail} l */
function bay(q,l){
 const w=2.744,base=.147,h=2.193,y=base+h/2
 // The leaf sits behind the guides. A narrow shadow remains at
 // the jambs and a rubber sweep closes the gap above the concrete.
 // Four dark horizontal breaks are visible through the planting
 // in the March view. The panel finish and hardware are estimates.
 q.front(0,y,.009,w+.138,h+.062,seal,M.MATTE)
 for(let s of both){
  q.box(s*(w/2+.063),y,.089,.123,h+.024,.19,cream,M.STUCCO,29)
  if(l)q.box(s*(w/2-.011),y,.054,.028,h,.043,metal,M.METAL,29)
 }
 q.box(0,base+h+.071,.093,w+.262,.144,.186,cream,M.STUCCO,61)
 q.box(0,.173,.064,w-.044,.049,.052,seal,M.MATTE,29)
 for(let j=0;j<4;j++){
  const v=base+.05+(j+.5)*(h-.057)/4,d=(h-.057)/4
  q.box(0,v,.041,w-.065,d-.047,.036,tint(0x646465,1-j*.039),M.CHARCOAL,61)
  if(!l)continue
  q.front(0,v-d/2+.008,.062,w-.062,.061,0x3b3d3c,M.METAL)
  if(l===2)for(let s of both){
   q.front(s*(w/2-.064),v,.063,.035,d-.052,metal,M.METAL)
   q.front(s*(w/2-.083),v,.064,.006,d-.053,0xbabbb1,M.METAL)
  }
 }
 if(l){
  q.box(0,base+h-.021,.126,w-.039,.037,.094,metal,M.METAL)
  q.box(0,.355,.083,.294,.063,.038,seal,M.METAL)
  q.box(0,.368,.113,.239,.026,.05,metal,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l */
export function bryantGarage(f,l){
 const spring=edge-.129+.227*(crest-edge)/1.883
 walls(f,perimeter,[spring,spring,spring,spring,low,low,low,spring],{
  color:cream,foundation:shade,skirt:.276
 })
 ridge(f.sub(0,axis,E),l,{
  roof:0x897b69,trim:0xd2c6b6,gutter:metal,color:cream,inset:1.883-(Z-z)/2,spring
 },1.883,204.692,211.021,edge,crest,x,null,0,1.786)
 bay(f.sub(x,axis,W),l)
 // Low, rectangular roof meeting the pitch above the side return.
 const u=(a+A)/2,d=2.411,v=2481.433
 f.box(u,low+.003,v,5.015,.127,d,shade,M.STUCCO)
 f.box(u,low+.084,v,5.062,.059,d+.052,metal,M.METAL)
 f.flat(u,low+.118,v,4.946,d-.051,0x958675,M.GRAVEL)
 if(!l)return
 // Downspout returns at the lawn side of the extension.
 const r=f.sub(a,(b+z)/2,W)
 r.box(-.867,1.405,.067,.088,2.572,.112,metal,M.METAL,31)
 r.beam([-.867,.246,.098],[-.867,.17,.333],.082,.092,metal,M.METAL)
 for(let y of [.592,2.184])r.box(-.867,y,.098,.129,.042,.093,0x685f55,M.METAL)
 const wall=f.sub(X,axis,E)
 wall.box(-1.498,1.362,.087,.089,2.513,.118,metal,M.METAL,31)
}
