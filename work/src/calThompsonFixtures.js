// @ts-check
// Suspended service runs. Use the slab directly overhead for both
// drops. The two aisles climb differently and reverse at the crest.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Point} from '../types/geometry.js' */
import {M} from './palette.js'
import {bay,piers,road,N,S,join,crossEnd} from './calThompsonPlan.js'
import {thick} from './calThompsonDeck.js'

const conduit=0x85847d,steel=0xbdbab1
/** @param {Frame} f @param {Detail} l @param {number} x @param {number} z */
function light(f,l,x,z){
 const bottom=road(1,x,z)-thick-.343
 const q=f.sub(x,z,0,bottom)
 q.box(0,.077,0,.253,.081,1.356,0xada99a,M.METAL)
 if(l===1){
  q.box(0,.018,0,.19,.048,1.285,0xfff7dc,M.GLOW)
  return
 }
 for(const s of [-1,1]){
  q.box(.057*s,.012,0,.055,.048,1.25,0xfff9e7,M.GLOW)
  q.box(0,.019,.643*s,.234,.097,.052,steel,M.METAL)
  const u=.462*s
  const height=road(1,x,z+u)-thick-bottom-.097
  q.box(0,.098+height/2,u,.019,height,.021,conduit,M.METAL,15)
 }
}
/** @param {Frame} f @param {Detail} l */
export function fixtures(f,l){
 for(let [i,x]of piers.entries()){
  if(i>=14)break
  const u=x+bay*.5
  for(const z of [-83.571,-66.519]){
   light(f,l,u,z)
   if(l===1)continue
   // Conduit and clamps leading to the ends of the reflectors.
   const A=z-.646,B=z-1.271
   const y=road(1,u,z)-thick-.267
   f.beam([u,y,A],[u,y,B],.026,.026,conduit,M.METAL)
   f.beam([u,y,B],[u,road(1,u,B)-thick-.018,B],.027,.027,conduit,M.METAL)
   f.box(u,road(1,u,B)-thick-.037,B,.174,.062,.14,steel,M.METAL)
   /** @param {number} x @returns {Point} */
   const p=x=>[x,road(1,x,B)-thick-.034,B]
   f.pipe(p(x),p(x+bay),.022,conduit,M.METAL,.022,6,false)
  }
 }
 if(l<2)return
 // Formwork lines in the soffit. Leave the stair voids and the
 // centre transfer open. Keep each line inside a single plane.
 for(let j=2;j<12;j++){
  const x=piers[j]+bay*.329
  for(const [a,b] of [[N+.443,crossEnd],[crossEnd+.019,join-.297],[join+.31,S-.41]]){
   if(a>=crossEnd&&a<join&&(j===7||j===6))continue
   const X=road(1,x,a)-thick
   const Z=road(1,x,b)-thick
   if(Math.abs(X-Z)>.001&&(j<6||j>=8))continue
   f.beam([x,X-.005,a],[x,Z-.005,b],.016,.019,0x827f75,M.MATTE)
  }
 }
}
