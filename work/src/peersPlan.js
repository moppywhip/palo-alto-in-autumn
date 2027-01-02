// @ts-check
// The courts, clubhouse and play area use the same axes. The dog run
// changes direction to follow the railroad. Coordinates below are metres.
import {Frame,inside} from './mesh.js'
export const peers='Peers Park'
/** @template {import('./mesh.js').Batch | null} B @param {B} b */
export const park=b=>new Frame(b,-272.18,1942.97,-Math.atan2(3,4))
/** @param {number} u @param {number} v */
export function toStreet(u,v){
 const [x,,z]=park(null).p(u,0,v)
 return [x,z]
}
const edge=[-326.86,1932.89,-323.21,1983.32,-320.63,1992.79,-315.52,2002.54,
 -306.44,2012.13,-283.28,2025.82,-272.15,2036.28,-267.89,2047.86,-264.26,2070.29,
 -205.32,2062.1,-202.98,1900.97,-218.8,1883.85,-297.24,1857.26,-322.84,1917.15,-326.3,1925.75]
/** @param {number} x @param {number} z */
export const atPeers=(x,z)=>x> -327&&x< -202&&z>1857&&z<2071&&inside(x,z,edge)
// [left, top, right, bottom] in the court frame. These dimensions are
// also consumed by geo/peers.py to cut the concrete, mulch and canopy.
export const tennis=[.53,-.13,37.42,33.32]
export const hoops=[-1.51,-57.16,29.33,-39.77]
export const pavilion=[-31.99,-33.56,-22.55,-17.45]
export const gate=18.66
// Four entry aprons. The last two are in street coordinates because
// the long ball run is nearly parallel to Alma. +z faces out of a gate.
export const entries=[
 [...toStreet(43.62,-.05),park(null).a+Math.PI],
 [...toStreet(18.26,36.42),park(null).a+Math.PI],
 [-219.42,1993.28,Math.PI/2],
 [-216.34,2034.41,0]
]
export const play=[
 [[.27,-33.43],[1.82,-35.15],[12.72,-36.42],[13.96,-25.14],[16.9,-22.3],
  [18.91,-21.07],[15.26,-17.35],[15.65,-13.71],[14.43,-10.97],[12.11,-10.13],
  [4.8,-9.84],[3.39,-10.97],[2.05,-14.4],[.2,-15.99]],
 [[15.41,-36.52],[26.35,-36.74],[26.54,-26.86],[25.74,-26.05],[20.86,-22.24],
  [16.32,-24.79]],
 [[28.46,-24.02],[33.45,-22.17],[39.69,-18.41],[39.66,-13.31],[36.31,-9.9],
  [32.86,-9.13],[31.75,-7.13],[31.42,-4.18],[29.61,-2.16],[10.75,-2.24],
  [9.85,-3.62],[10.67,-7.9],[13.36,-8.41],[15.99,-9.51],[17.87,-12.98],
  [17.43,-16.32],[21.09,-20.1],[26.9,-24.07]]
]
