// @ts-check
// A single printed strip serves each pair of upper and lower screens.
// It follows the centre of the same train that operates the doors. A
// station hold, time skip or map jump cannot leave a stale destination.
/** @import {UV} from '../types/geometry.js' */
import {pic,textFit} from './atlas.js'

/**
 * @param {number} z @param {number} d @param {number} palo @param {number} cal
 * @param {number} door
 */
export function screenRow(z,d,palo,cal,door){
 const distance=(d>0?cal-z:z-palo)
 const offset=d>0?0:4
 if(distance>=cal-palo-1.5||distance<-.2)return offset
 if(distance<.1&&door>.15)return offset+3
 return offset+(distance<252?2:1)
}

// Two seven-car sets, listed from north to south. The three-digit
// numbers belong to the cabs. The interior cars skip suffix four.
export const carNumbers=['307','3071','3072','3073','3075','3076','308',
 '301','3011','3012','3013','3015','3016','302']

/** @param {number} j @param {number} d */
export const numberRow=(j,d)=>d>0?6-j:7+j

// The 128 px width selects 1.5x print scale. Leave a gutter of six
// printed pixels on both sides of each 84 px row for mip filtering.
/** @returns {UV} */
export function numberInk(){
 const h=56*carNumbers.length
 const [u,v,U,V]=pic('caltrain-unit-numbers',128,h,(/** @type {CanvasRenderingContext2D} */ c)=>{
  for(const [i,n] of carNumbers.entries())
   textFit(c,n,64,56*i+28,116,36,'Narrow',635,'#ffffff',1)
 })
 const step=(V-v)/h
 return [u,V-52*step-8,U,V-4*step-8]
}

const width=304,row=176,pad=8
/** @param {CanvasRenderingContext2D} c */
function welcome(c){
 // Small three-quarter electric train vignette, drawn in the artwork.
 c.save()
 c.beginPath();c.moveTo(194,pad);c.lineTo(304,pad);c.lineTo(304,168)
 c.lineTo(142,168);c.closePath();c.clip()
 c.fillStyle='#72a4cc';c.fillRect(133,0,180,169)
 c.fillStyle='#386b76';c.beginPath();c.moveTo(143,120);c.lineTo(222,62)
 c.lineTo(254,71);c.lineTo(309,37);c.lineTo(309,157);c.lineTo(143,157);c.fill()
 c.fillStyle='#668182';c.fillRect(122,134,187,52)
 c.fillStyle='#162737';c.fillRect(136,135,161,5)
 c.fillStyle='#acb6ba'
 for(const x of [183,249]){
  c.beginPath();c.moveTo(x,173);c.lineTo(x+12,173)
  c.lineTo(326,123);c.lineTo(319,123);c.fill()
 }
 c.fillStyle='#273642';c.fillRect(181,94,108,47)
 c.fillStyle='#e3e4e3';c.beginPath();c.moveTo(148,55);c.lineTo(221,44)
 c.quadraticCurveTo(272,44,278,94);c.lineTo(278,126)
 c.lineTo(149,140);c.closePath();c.fill()
 c.fillStyle='#b9172f';c.beginPath();c.moveTo(143,47);c.lineTo(212,39)
 c.quadraticCurveTo(244,38,251,49);c.lineTo(232,53)
 c.lineTo(225,115);c.lineTo(241,123);c.lineTo(241,133)
 c.lineTo(210,135);c.lineTo(193,57);c.lineTo(144,66);c.fill()
 c.fillStyle='#1d3341';c.beginPath();c.moveTo(224,51);c.lineTo(252,51)
 c.quadraticCurveTo(269,62,272,98);c.lineTo(244,103);c.lineTo(222,95);c.fill()
 for(let i=0;i<2;i++){
  c.fillRect(158,69+i*31,40,16)
  c.fillStyle='#2b4758'
 }
 c.fillStyle='#cc2436';c.beginPath();c.arc(249,114,7,0,Math.PI*2);c.fill()
 c.fillStyle='#fefbf4';c.fillRect(228,112,11,5);c.fillRect(262,111,11,5)
 c.restore()
}

/** @param {CanvasRenderingContext2D} c @param {number} i */
function panel(c,i){
 const n=i%4,dir=i<4?'Southbound':'Northbound'
 const to=i<4?'California Avenue':'Palo Alto'
 c.save();c.translate(0,i*row)
 c.fillStyle='#101d30';c.fillRect(0,0,width,row)
 c.fillStyle='#154f76';c.fillRect(0,5,width,32)
 textFit(c,'Local     •     '+dir,111,23,201,17,'Sans',660,'#eaf7ff')
 if(!n){
  welcome(c)
  textFit(c,'Welcome',81,68,135,29,'Sans',697,'#ffffff')
  textFit(c,'Aboard',69,100,112,29,'Sans',697,'#ffffff')
  textFit(c,'Caltrain',45,141,75,17,'Sans',520,'#95d2f2')
 }else{
  const stop=n===3
  const label=stop?'At this station':n===2?'Now approaching':'Next stop'
  textFit(c,label,152,62,273,24,'Sans',570,'#b2d9f4')
  textFit(c,to,152,100,275,34,'Sans',682,'#ffffff')
  c.fillStyle=stop?'#6ae6a6':'#be3545';c.fillRect(15,125,274,3)
  textFit(c,stop?'Doors open':'Zone 3',152,145,248,18,'Sans',572,stop?'#6ae6a6':'#fdfdfd')
 }
 c.restore()
}

// In the 4096px atlas each row occupies 176 × 1.375 = 242 texels.
// See onboardDisplay in autumn.metal. Preserve full-precision UVs around
// the small type and leave an inset when sampling reduced-resolution maps.
/** @returns {UV} */
export function screenUV(){
 const [u,v,U,V]=pic('caltrain-onboard-stops',width,row*8,(/** @type {CanvasRenderingContext2D} */ c)=>{
  for(let i=0;i<8;i++)panel(c,i)
 })
 const step=(V-v)/(8*row)
 return [u,V-(row-pad)*step-6,U,V-pad*step-6]
}
