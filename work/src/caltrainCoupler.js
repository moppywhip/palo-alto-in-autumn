// @ts-check
// The centre shank and draft gear sit in an open recess below the lights.
// The two halves of the coupler have different profiles. The cap over
// the electrical contacts sits behind the mechanical head.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Vector} from '../types/geometry.js' */
import {M,pi,cos,sin} from './palette.js'
const black=0x171d23,soot=0x292d33,gray=0x454f59,red=0x97352d
const iron=0x69737c,metal=0x939da2,shine=0xb5bdc1,white=0xf2f0ea

/** @param {Frame} f @param {number} s @param {Detail} l */
function buffer(f,s,l){
 const r=f.sub(.938*s,-.198,-s*.18)
 // Round vertical edges, a dark flexible lip and five broad flutes.
 r.box(0,.821,-.051,.439,.539,.212,black,M.MATTE)
 for(const a of [-1,1])r.pole(.184*a,.045,.574,.493,.052,soot,M.MATTE,.052,9)
 r.box(0,.817,.087,.384,.496,.144,soot,M.METAL)
 for(let j=0;j<5;j++){
  const h=.593+j*.099
  r.box(0,h+.031,.158,.389,.059,.096,black,M.MATTE)
  if(l===2)r.beam([0,h+.051,.205],[0,h+.087,.109],.012,.387,gray,M.METAL)
 }
}

/** @param {Frame} f */
function head(f){
 // A recessed socket on one side and a smaller projecting latch on
 // the other. The face of the latch sets the end of the consist.
 f.box(0,.679,.167,.456,.312,.078,metal,M.METAL)
 f.box(.008,.512,.152,.229,.115,.099,iron,M.METAL)
 for(const s of [-1,1]){
  const x=s*.118
  f.disk(x,.684,.211,.107,.109,gray,M.METAL,18)
  f.disk(x,.684,.214,.094,.095,black,M.MATTE,18)
  for(let i=0;i<8;i++){
   const t=pi*(i+.5)/4,u=x+.109*cos(t),y=.684+.113*sin(t)
   f.pipe([u,y,.204],[u,y,.221],.011,shine,M.METAL,.01,6)
  }
  for(const v of [-1,1])f.disk(.207*s,.686+v*.124,.209,.012,.012,soot,M.METAL,7)
 }
 f.pipe([-.118,.684,.217],[-.118,.684,.322],.096,iron,M.METAL,.081,13)
 f.box(-.119,.681,.322,.167,.158,.053,gray,M.METAL)
 // Recess the gasket under the latch. Keep its tip at .353 like
 // the simpler drawheads, even when the camera changes detail tier.
 f.box(-.119,.68,.349,.104,.074,.004,black,M.MATTE)
 f.box(-.122,.689,.3515,.023,.028,.003,iron,M.METAL)
 f.pipe([-.173,.787,.238],[-.176,.787,.322],.014,shine,M.METAL)
 f.pipe([-.176,.787,.322],[-.047,.787,.322],.014,shine,M.METAL)
 f.pipe([-.047,.787,.322],[-.046,.787,.234],.014,metal,M.METAL)
 f.disk(0,.506,.21,.035,.036,soot,M.METAL,9)
 f.disk(0,.506,.212,.024,.024,black,M.MATTE,9)
 f.box(.108,.682,.231,.189,.018,.027,iron,M.METAL)
 // Electrical cover, two brass labels and a row of bolts.
 f.box(0,.913,.079,.568,.21,.227,soot,M.METAL)
 f.box(0,.911,.201,.469,.124,.03,black,M.MATTE)
 f.box(0,1.025,.033,.615,.026,.339,iron,M.METAL)
 for(const s of [-1,1]){
  const x=s*.18
  f.b.tri(f.p(x-.024,.892,.221),f.p(x+.024,.892,.221),f.p(x,.938,.221),0xe4ba4b,M.MATTE)
  for(let i=0;i<4;i++)f.disk(.26*s,.83+i*.053,.198,.009,.009,shine,M.METAL,6)
  f.box(.279*s,.81,.062,.026,.388,.213,gray,M.METAL)
 }
}

/** @param {Frame} q @param {Detail} l */
export function coupling(q,l){
 const f=q.sub(12.848,0,-pi/2)
 f.box(0,.764,-.781,1.317,.852,.08,black,M.MATTE)
 f.box(0,1.112,-.348,1.281,.166,.684,white,M.VEHICLE_PAINT)
 f.box(0,.411,-.464,1.306,.061,.576,soot,M.METAL)
 f.pipe([0,.708,-.78],[0,.708,.047],.189,gray,M.METAL,.174,12)
 f.box(0,.73,.028,.528,.383,.229,black,M.METAL)
 if(l===2){
  head(f)
  for(let i=0;i<7;i++)f.pipe([0,.754,-.663+i*.074],[0,.754,-.628+i*.074],.249-i*.007,red,M.MATTE,.239-i*.007,14)
  /** @type {Vector[]} */
  const hose=[[.188,.837,-.292],[.299,.812,-.267],[.322,.615,-.196],[.394,.551,-.133],
   [.454,.537,-.147],[.508,.611,-.204],[.519,.762,-.239],[.52,.786,-.485]]
  for(let i=1;i<hose.length;i++)f.pipe(hose[i-1],hose[i],.028,black,M.MATTE,.03,8)
  f.pipe([.516,.78,-.286],[.516,.78,-.35],.045,metal,M.METAL,.045,9)
  for(const s of [-1,1]){
   f.box(.541*s,.581,-.621,.059,.222,.124,iron,M.METAL)
   f.box(.248*s,1.173,-.003,.009,.143,.013,soot,M.MATTE)
  }
 }else{
  f.box(0,.925,.066,.571,.146,.241,gray,M.METAL)
  f.box(0,.682,.172,.474,.296,.085,metal,M.METAL)
  f.box(-.119,.682,.28,.179,.168,.146,gray,M.METAL)
  f.disk(.113,.682,.221,.088,.088,black,M.MATTE,9)
 }
 for(const s of [-1,1])buffer(f,s,l)
}
