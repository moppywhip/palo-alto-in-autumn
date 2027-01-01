// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,UV} from '../types/geometry.js' */
import {numberInk} from './caltrainDisplay.js'
import {M,pi,TAU} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {accessibleCar,bikeCar,hasCab,carBay} from './caltrainLayout.js'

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

export const restroomMark=()=>pic('rail-wc',164,109,drawWC)

/** @param {CanvasRenderingContext2D} c */
function drawWC(c){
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
}

// Car 2 is numbered from the north. Both cabs face out of the set,
// but the intermediate coach meshes rotate with the service. On the
// southbound train the direction changes to the next 240-pixel row.
// See onboardDisplay in autumn.metal.
/** @param {number} key @param {number} end @returns {UV} */
export function restroomDirection(key,end){
 const [u,v,U,V]=pic('rail-wc-directions',152,640,(/** @type {CanvasRenderingContext2D} */ c)=>{
  c.fillStyle='#234869';c.fillRect(0,0,152,640)
  for(const [i,arrow] of ['ahead','turn','ahead','down'].entries()){
   c.save();c.translate(0,i*160)
   c.save();c.translate(7,11);c.scale(.541,.541);drawWC(c);c.restore()
   c.lineWidth=7;c.strokeStyle='#fff';c.lineCap='round';c.lineJoin='round'
   c.beginPath()
   if(arrow==='turn'){
    c.moveTo(139,56);c.lineTo(139,37);c.arc(124,37,15,0,-pi,true)
    c.lineTo(109,56);c.moveTo(100,46);c.lineTo(109,56);c.lineTo(119,46)
   }else{
    if(arrow==='down'){c.translate(243,79);c.rotate(pi)}
    c.moveTo(122,60);c.lineTo(122,19);c.moveTo(107,34);c.lineTo(122,19);c.lineTo(137,34)
   }
   c.stroke();c.restore()
   const y=160*i
   textFit(c,'RESTROOM',76,y+84,133,23,'Sans',770)
   textFit(c,'Baño',76,y+112,116,19,'Sans',561)
   textFit(c,'洗手間',76,y+135,117,18,'Sans',572)
  }
 })
 const offset=key===accessibleCar?3:hasCab(key)?Number(end>0):Number(end<0)
 const step=(V-v)/640,shift=hasCab(key)||key===accessibleCar?0:10
 return [u,V-(offset*160+154)*step-shift,U,V-(offset*160+6)*step-shift]
}

/** @param {Frame} f @param {number} x @param {number} y */
function servicePanel(f,x,y){
 f.front(x,y,1.511,.328,.293,0x939b9e,M.METAL)
 f.front(x,y,1.514,.308,.271,0xe2e0d7,M.VEHICLE_PAINT)
 for(let i=0;i<6;i++)f.front(x+(i-2.5)*.039,y,1.516,.019,.221,0x454e51,M.METAL)
 for(const s of [-1,1])for(const b of [-1,1])
  f.disk(x+s*.138,y+b*.109,1.518,.009,.009,0xa2a09a,M.METAL,6)
}

/** @param {Frame} f @param {number} key @param {Detail} l */
export function carLetters(f,key,l){
 if(!l)return
 for(const s of [-1,1]){
  const side=f.sub(0,0,s>0?0:pi)
  const {doorAt}=carBay(key)
  const cab=hasCab(key)
  const logoAt=[doorAt+1.724,cab?-11.218:-(doorAt+1.724)]
  for(const x of logoAt)side.front(x*s,2.49,1.522,1.145,.612,0xffffff,M.SIGN,logo())
  // Both bodies have numbers near the low edge of the end skirt. The
  // forward cab already carries a number alongside the driver's door.
  for(const d of [-1,1]){
   if(cab&&s===d)continue
   sign(side,d*(key===bikeCar?12.113:11.549),.785,1.518,.603,.244,numberInk(),0xf5f6f3)
  }
  if(key===accessibleCar)for(const d of [-1,1])
   side.front(d*(doorAt-1.28),2.567,1.517,.455,.303,0xffffff,M.SIGN,restroomMark())
  if(l<2)continue
  for(const d of [-1,1]){
   const x=d*(doorAt+1.332)
   servicePanel(side,x,1.553)
   side.front(d*(doorAt+1.693),1.364,1.509,.166,.229,0x93999c,M.METAL)
   side.front(d*(doorAt+1.693),1.364,1.512,.149,.207,0xf2f1ec,M.MATTE)
   side.front(d*(doorAt+1.693),1.351,1.515,.124,.076,0x323937,M.MATTE)
   side.front(d*(doorAt+1.693),1.429,1.516,.112,.036,0xc8202a,M.MATTE)
   side.disk(d*(doorAt+1.693),1.353,1.518,.022,.022,0x278f54,M.MATTE,9)
   side.front(d*doorAt,2.796,1.511,2.708,.033,0xc3c3bd,M.VEHICLE_PAINT)
   for(const y of [.941,3.266]){
    const x=d*(doorAt-(y<1?1.208:2.715))
    side.front(x,y,1.511,.395,.094,0xa52222,M.MATTE)
    for(const s of [-1,1])side.front(x,y+s*.015,1.516,.313,.012,0xf7d8b6,M.MATTE)
   }
  }
 }
}
