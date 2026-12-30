// 536 kept the two side entrances after the move from Cowper. The
// central upper floor has deep returns between the two plastered bays.
// The attic windows belong to the forward shingled gable.
import {M,pi,tint} from './palette.js'
import {dividedLight as light,doorLight,wood,frontWalk,gardenWalk} from './porchFrame.js'
import {sash,pediment,skirt} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {ivy} from './emersonWest.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'

const plaster=0xdeb977,pebble=0xbfa579,umber=0x655136,oat=0xe7ca99
const clay=0x916146,shingle=0xb28c5d,soot=0x534132,slate=0x75604d,cream=0xebe1be
const privet=0x41592f,olive=0x6b793e,sand=0xbaaa96

export const hodgesHouse={
 51061:{side:M.SHAKE,color:shingle,trim:umber,shingles:slate,skirt:0xa68657,base:.469,
  ceiling:3.126,panes:-2,sideLights:{5:false,7:false,8:false,9:false,11:false},
  court:[-6.176,8.489,5.269,-6.72],detail:relocated}
}

function attic(f,l){
 const q=f.sub(.39,1.393)
 q.box(0,5.953,-.588,7.376,.201,1.724,soot,M.PLANK)
 pediment(q,0,6.037,-.031,7.456,3.624,3.131,umber,0xb99466,slate,l,M.SHAKE)
 for(let s of [-1,1]){
  sash(q,s*.901,7.428,.041,.628,.739,1,cream,l,-2,0x787974,false)
  wood(q,s*.901,7.887,.089,.859,.057,.207,oat)
 }
 if(!l)return
 for(let i=0;i<19;i++){
  const y=.131+i*.173,w=(3.51-y)*2.024
  wood(q,0,y+6.041,-.013,w,.027,.078,tint(shingle,.824))
 }
}

// Boxed bays cast into the narrow slots on either side of the pier.
// The two cross rails meet the recessed rear strip before turning back.
function mullions(f,l){
 const q=f.sub(.371,.029)
 q.box(0,4.529,.078,9.836,2.903,.237,plaster,M.STUCCO)
 for(let s of [-1,1]){
  const x=s*1.979
  q.box(x,4.564,.549,1.805,2.773,1.123,0xd2b580,M.STUCCO)
  light(q,x,4.759,1.224,1.753,2,-2,cream,l,1.124)
  light(q,s*3.713,4.73,.809,1.622,1,-2,cream,l,.213)
  for(let z of [1.134,.227]){
   const step=z>1
   for(let y of [3.296,3.742,5.87])wood(q,step?x:s*3.743,y,z,step?1.865:1.71,.092,.073,umber)
   for(let k of [-1,1])wood(q,step?x+.861*k:s*3.743+.806*k,4.562,z,.117,2.651,.091,umber)
  }
  for(let y of [3.258,3.75,5.834]){
   wood(q,.71*s,y,.231,1.008,.094,.082,umber)
   for(let v of [1.079,2.879])wood(q,v*s,y,.647,.119,.091,.965,umber)
  }
  if(l){
   for(let j=1;j<5;j++)wood(q,x+(j-2.5)*.442,5.836,.624,.078,.152,1.559,soot)
   for(let v of [1.067,2.851])wood(q,v*s,4.591,.291,.122,2.581,.124,umber)
  }
 }
 q.box(0,4.546,.57,.708,2.892,.847,plaster,M.STUCCO)
 wood(q,0,3.274,1.035,.778,.101,.112,umber)
 wood(q,0,3.104,.787,7.274,.146,1.384,soot)
}

function relocated({f},o,l,nav,r){
 const east=f.sub(-5.04,-1.81,pi/2+.0014),west=f.sub(5.035,-1.412,-pi/2)
 const approach={...o,step:[0,1.406,2,.301],depth:2.182,treads:0x988164,curved:true}
 frontWalk(west,approach,l,nav)
 if(nav){
  nav.rect(east,0,.241,1.867,.59)
  nav.rect(f,.121,.657,7.46,1.144)
  return
 }
 mullions(f,l)
 attic(f,l)
 skirt(f,.157,10.616,2.873,1.922,-.122,.512,slate,umber,l)
 f.box(.115,1.648,.499,7.364,2.916,1.054,shingle,M.SHAKE)
 for(let x of [-1.679,1.747])light(f,x,1.821,2.498,1.917,3,-2,cream,l,1.041)
 for(let x of [-4.205,4.397])light(f,x,1.772,.919,1.793,1,-2,cream,l,.036)
 const wing=f.sub(7.242,-6.841,-pi/2)
 for(let x of [-2.131,1.662]){
  light(wing,x,1.919,2.182,1.528,2,-2,cream,l)
  light(wing,x,4.636,1.679,1.463,2,-2,cream,l)
 }
 light(east,-3.037,1.663,1.675,1.669,2,-2,cream,l)
 light(east,-1.978,4.643,2.667,1.562,3,-2,cream,l)
 light(west,0,4.61,1.471,1.689,2,-2,cream,l)
 for(const q of [west,east]){
  doorLight(q,0,o.base,0x796047,0xcba97b,l,1)
  sash(q,0,2.862,.068,1.048,.348,1,0xcba77b,l,0,0x98876c,false)
  wood(q,0,3.199,.773,2.343,.152,1.846,umber)
  skirt(q,0,2.41,3.207,1.718,-.061,.551,slate,umber,l)
  for(let s of [-1,1]){
   wood(q,s*1.088,3.075,.729,.126,.128,1.783,soot)
   q.beam([s*1.061,2.384,.056],[s*1.061,3.113,1.371],.12,.127,umber,M.PLANK)
  }
  if(l){
   sconce(q,.885,2.243,.026,l)
   q.disk(.837,1.719,.057,.122,.076,0x725137,M.METAL)
   sign(q,.834,1.719,.069,.178,.068,'536',cream,'Serif',620,2)
  }
 }
 if(!l)return
 for(let s of [-1,1]){
  downspout(f,4.847*s,.04,5.993,umber,l)
  ivy(f,2.783*s,1.417,2.666,l,r)
 }
 gardenWalk(f,l,[[6.884,-1.979],[6.884,-.037],[6.124,2.644],[5.86,5.568]],1.311,sand)
 west.flat(0,.147,1.158,1.253,1.461,sand,M.CONCRETE)
 east.flat(0,.14,.411,1.479,.896,sand,M.CONCRETE)
 east.box(0,.226,.16,1.603,.389,.424,pebble,M.STONE)
 east.box(0,.31,.438,1.679,.107,.286,clay,M.BRICKWALK)
 for(let j=0;j<19;j++){
  const X=-4.708+j*.51,Z=r.b(1.581,2.565)
  bush(f,X,.143,Z,r.b(.559,.888),r.b(.485,1.349),j%4?privet:olive,r,l)
  if(j%3===1)tuft(f,X,.113,Z+.629,.587,.386,olive,r)
 }
}
