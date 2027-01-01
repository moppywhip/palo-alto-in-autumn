// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {numberInk} from './caltrainDisplay.js'
import {M,pi,TAU} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {accessibleCar,hasCab,carBay} from './caltrainLayout.js'

export const logo=()=>pic('rail-title',256,122,(
 /** @type {CanvasRenderingContext2D} */ c,/** @type {number} */ w,/** @type {number} */ h)=>{
 const title=(/** @type {string} */ color)=>textFit(c,'Caltrain',.49*w,.505*h,.949*w,h*.423,'Sans',820,color,-3,true)
 title('#1b222a')
 c.save()
 c.beginPath();c.arc(.646*w,.5*h,h*.492,0,TAU)
 c.fillStyle='#df2329';c.fill();c.clip()
 title('#fffaf4')
 c.restore()
})

export const bikeMark=()=>pic('rail-cycle',160,146,(/** @type {CanvasRenderingContext2D} */ c)=>{
 c.strokeStyle='#fffefa';c.lineWidth=7;c.lineJoin='round';c.lineCap='round'
 for(const x of [39,123]){c.beginPath();c.arc(x,103,27,0,TAU);c.stroke()}
 c.beginPath()
 for(const [x,y] of [[42,59],[63,59],[52,59],[75,103],[39,103],[57,69],[109,69],[75,103],[55,69],[108,69],[123,103],[97,51],[111,51]])c.lineTo(x,y)
 c.stroke()
 c.lineWidth=11;c.beginPath();c.moveTo(88,79);c.lineTo(60,59);c.lineTo(79,34);c.lineTo(94,53);c.lineTo(114,53);c.stroke()
 c.fillStyle='#fffefa';c.beginPath();c.arc(92,23,11,0,TAU);c.fill()
})

export const restroomMark=()=>pic('rail-wc',164,109,(/** @type {CanvasRenderingContext2D} */ c)=>{
 c.fillStyle='#234869';c.fillRect(0,0,164,109)
 c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=6;c.lineCap='round';c.lineJoin='round'
 for(const x of [27,78,125]){c.beginPath();c.arc(x,18,9,0,TAU);c.fill()}
 for(const x of [27,78]){
  c.fillRect(x-10,31,20,38)
  for(const s of [-1,1]){
   c.fillRect(x+s*6-4,60,8,34)
   c.beginPath();c.moveTo(x+9*s,34);c.lineTo(x+13*s,37);c.lineTo(x+(x===27?14:19)*s,59);c.stroke()
  }
 }
 c.beginPath();c.moveTo(79,27);c.lineTo(61,72);c.lineTo(95,72);c.closePath();c.fill()
 c.beginPath();c.arc(123,72,17,.19,pi*1.47);c.stroke()
 c.beginPath();c.moveTo(124,32);c.lineTo(126,60);c.lineTo(143,60);c.lineTo(151,82);c.stroke()
 c.beginPath();c.moveTo(125,43);c.lineTo(138,43);c.stroke()
})

/** @param {Frame} f @param {number} key @param {Detail} l */
export function carLetters(f,key,l){
 if(!l)return
 for(const s of [-1,1]){
  const side=f.sub(0,0,s>0?0:pi)
  const {doorAt}=carBay(key)
  const x=hasCab(key)?s*(doorAt+1.724):-(doorAt+1.724)
  side.front(x,2.506,1.522,.893,.482,0xffffff,M.SIGN,logo())
  side.front(0,2.587,1.509,2.348,.301,0x192124,M.MATTE)
  sign(side,0,2.586,1.515,2.211,.19,'CALTRAIN    •    LOCAL',0xffbc49,'Narrow',655,3,true)
  if(key===accessibleCar)for(const d of [-1,1])
   side.front(d*(doorAt-1.28),2.567,1.517,.455,.303,0xffffff,M.SIGN,restroomMark())
  if(!hasCab(key))sign(side,-11.793,.822,1.517,.534,.221,numberInk(),0xf5f6f3)
  if(l<2)continue
  if(hasCab(key)){
   for(const b of [-1,1]){
    const a=s*(doorAt+1.746)+b*.187
    side.front(a,1.63,1.51,.31,.264,0x959994,M.METAL)
    side.front(a,1.654,1.513,.278,.192,0xe2e2da,M.MATTE)
    side.front(a,1.617,1.514,.142,.09,0x267649,M.MATTE)
    side.front(a,1.686,1.516,.226,.046,0xcd2727,M.MATTE)
   }
  }
  for(const d of [-1,1]){
   side.front(d*(doorAt-.94),2.52,1.511,.089,.139,0x22292d,M.MATTE)
   side.disk(d*(doorAt-.94),2.523,1.516,.027,.028,0x8b222c,M.MATTE,8)
   for(let j=0;j<4;j++)side.front(d*(doorAt-1.57),1.075+j*.015,1.512,.369,.006,0xf7d8b6,M.VEHICLE_PAINT)
  }
 }
}
