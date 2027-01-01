// @ts-check
// Floor markings are painted into the static station tiles. The plans
// use the same chord, coupler spacing and clocked stops as the train.
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {boardingMarks} from './caltrainPlatform.js' */
/** @typedef {ReturnType<typeof boardingMarks>[number]} Mark */
import {Frame} from './mesh.js'
import {pic,textFit} from './atlas.js'
import {pi,M} from './palette.js'

const chalk='#f6f1de',blue='#215591'

/** @param {CanvasRenderingContext2D} c @param {number} x */
function cycle(c,x){
 c.save();c.translate(x,72)
 c.lineWidth=5;c.lineJoin='round';c.lineCap='round';c.strokeStyle=chalk
 for(const u of [-29,29]){
  c.beginPath();c.arc(u,12,18,0,2*pi);c.stroke()
 }
 c.beginPath()
 for(const [u,v] of [[-22,-22],[-10,-22],[-16,-22],[-2,12],[-29,12],[-11,-12],
  [20,-12],[-2,12],[18,-12],[29,12],[15,-28],[25,-28]])c.lineTo(u,v)
 c.stroke();c.restore()
}

export function bikePaint(){
 return pic('caltrain-bikes-board',708,144,(/** @type {CanvasRenderingContext2D} */ c)=>{
  c.fillStyle='#247259';c.fillRect(0,0,708,144)
  cycle(c,76);cycle(c,632)
  textFit(c,'BIKES BOARD HERE FIRST',354,52,418,36,'Sans',830,chalk,.37)
  textFit(c,'LAS BICICLETAS SUBEN PRIMERO',354,99,390,21,'Sans',710,chalk,.41)
 })
}

export function accessPaint(){
 return pic('caltrain-assist',480,222,(/** @type {CanvasRenderingContext2D} */ c)=>{
  for(const x of [0,258]){
   c.fillStyle=chalk;c.fillRect(x,0,222,222)
   c.fillStyle=blue;c.fillRect(x+8,8,206,206)
  }
  c.fillStyle=chalk;c.strokeStyle=chalk
  c.lineWidth=13;c.lineCap='round';c.lineJoin='round'
  c.beginPath();c.arc(95,38,15,0,2*pi);c.fill()
  c.beginPath();c.arc(90,134,46,.39,pi*1.315);c.stroke()
  c.beginPath();c.moveTo(94,62);c.lineTo(99,115);c.lineTo(144,115);c.lineTo(162,157);c.lineTo(178,151);c.stroke()
  c.beginPath();c.moveTo(96,83);c.lineTo(132,83);c.stroke()
  for(const [i,word] of ['Boarding','Assistance','Area'].entries())
   textFit(c,word,369,67+i*44,176,34,'Sans',730,chalk,.43)
 })
}

/** @param {Batch} b @param {Mark} m @param {Detail} l */
export function boardingPaint(b,m,l){
 if(!l)return
 const f=new Frame(b,m.x,m.z,m.a,.455)
 if(m.bike)f.flat(0,.009,0,m.width,m.depth,0xffffff,M.SIGN,bikePaint())
 else{
  const span=m.reach-2.46
  f.flat(0,.008,-span*.5+.462,.112,span+.924,0xe3aa35,M.WHITELINE)
  f.flat(0,.01,0,m.width,m.depth,0xffffff,M.SIGN,accessPaint())
 }
}
