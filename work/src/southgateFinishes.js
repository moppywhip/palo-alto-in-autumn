// @ts-check
// County 2026 orthophoto grouped by roof tone, not by the age or style
// of the house. Paint values are artistic matches in the game's lighting.
// Keep cool shingles on stucco homes with tar or composition roofs.
import {M,tint} from './palette.js'

/** @typedef {{finish:number,shingles:number}} Covering */
/** @type {Map<number,Covering>} */
const coverings=new Map()
/** @param {number} material @param {number} color @param {number[]} ids */
function group(material,color,ids){
 for(const id of ids){
  if(coverings.has(id))throw Error('Two roof coverings on '+id)
  // Adjacent roofs in a family weather slightly differently.
  const shingles=tint(color,.961+((id*41)%31)*.0026)
  coverings.set(id,{finish:material,shingles})
 }
}
group(M.ROOF,0x454244,[
 49715,49853,49883,49900,49919,49929,65434,65441,66530,67023
])
group(M.ROOF,0x595657,[
 49646,49650,49652,49685,49686,49687,49688,49691,49693,49695,49711,
 49862,49864,49867,49879,49881,49882,49888,49895,49896,49897,49902,
 49906,49907,49908,49909,49920,49921,49928,49932,49936,49968,49971,
 50002,50011,65429,65433,65438,65439,65440,65445,65451,65453,65454,
 65456,66527,66528,66529,66784,67022,67024,67025,67027,67028
])
group(M.ROOF,0x716a64,[
 49656,49692,49712,49729,49851,49852,49854,49860,49861,49868,49890,
 49893,49894,49922,49930,49969,49970,50042,50054,50068,65436,65442,
 65443,65444,65447,65450,66532,66533,66535,66537,66782,66783,66785,66786
])
group(M.ROOF,0x958b80,[49696,49698,49730,49855,49910,49927,49937,65446,65455,66787,66788])
group(M.ROOF,0x694f43,[49651,49699,49848,49866,49873,49931,60121,65449,66526,66531,67008,67009])
group(M.ROOF,0x836f60,[49710,49837,49874,49875,49876,49878,49880,49885,49886,49901,49923,49926,65435,65452])
group(M.TILE,0x9c6951,[49697,49839,49877,49884,49887,49903,49905,65448,66525,66790,66791,67010,67026])
// Under dense tree cover, carry the material from the main or adjoining roof.
group(M.ROOF,0x6f6964,[49694,49863,49904,50041,65432])
// The Spanish bungalow has a gravel roof behind a sloped clay apron.
group(M.TILE,0xa1684e,[67012])

/** @param {number} id */
export function southgateRoof(id){
 return coverings.get(id)
}
