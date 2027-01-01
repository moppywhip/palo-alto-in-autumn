// The two arms of Wellesley don't have the same cross-section. A
// four-stall court follows the north wing of the library. At the porch,
// cars face the arc of brick and the aisle lands directly on a curb cut.
import {M,pi,tint,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {access,tarmac} from './calYaleLots.js'
import {vehicles} from './calYaleEastBlockDetail.js'
import {pic,textFit,sign} from './atlas.js'

const clay=0xb17655,blue=0x3769a5,stripe=0xdad4bf,metal=0xa09c91
const atSign=[-508.893,-90.54]
const side=-506.282
export const libraryCars=vehicles(
 [-504.08,-115.398,pi/2+.022,3,6],
 [-506.87,-115.362,pi/2+.014,10,12],
 [-511.546,-87.215,-pi/2-.024,6,5],
 [-501.335,-87.305,-pi/2-.032,2,19],
 [-502.336,-70.065,pi/2+.014,0,14],
 [-510.658,-66.127,-pi/2+.014,1,17])
export function libraryCourts(p,f){
 // Keep the opening aligned with the 1.496 m sloping landing. The
 // return curves here are the inside lip, inset from the gutter trace.
 p.put(f,[-515.926,-92.5,-497.311,-92.5,-495.944,-90.869,
  -495.286,-89.13,-495.379,-85.519,-497.346,-85.521,-497.511,-86.057,
  -498.09,-87.519,-498.884,-88.832,-499.932,-90.029,-499.975,-90.199,
  side+1.288,-90.199,side+1.288,-91.651,side-1.288,-91.651,
  side-1.288,-90.199,-512.707,-90.199,-513.656,-89.213,
  -514.512,-87.933,-515.161,-86.539,-516.087,-86.528,
  -516.795,-87.213,-516.143,-89.792,-515.945,-91.118],.149,clay,M.HERRINGBONE,.104,0)
 // The broad concrete crescent is set into the brick. Keep the tapered
 // landing open down to the surveyed curb cut. The arc carries a fine
 // border of pale header stones interrupted at the ends of the bays.
 const arc=[]
 for(let i=-18;i<=18;i++){
  const offset=i*.344
  arc.push(side+offset,curve(offset))
 }
 p.put(f,[...arc,-500.094,-90.237,side+1.321,-90.237,
  side+1.321,-91.688,side-1.321,-91.688,side-1.321,-90.237,
  -512.455,-90.237],.154,0xb9ac99,M.CONCRETE,.146)
 // The road bends directly into the mouth of the alley. Wrap the two
 // brick returns into the concrete pavement instead of ending on grass.
 p.put(f,[-515.138,-86.572,-515.712,-86.455,-516.373,-86.354,-517.353,-86.473,
  -518.453,-86.677,-518.367,-87.638,-516.877,-88.159,-515.991,-87.946,
  -515.423,-87.295],.155,0xbab6a5,M.AGGREGATE,.111)
 // The return on the north stops against the hedge and paved passage.
 p.put(f,[-511.058,-112.52,-499.272,-112.378,-499.272,-111.76,
  -511.058,-111.76],.148,0xb7ac96,M.AGGREGATE,.11,2)
}
function curve(x){return -93.493+.07836*x*x+.000106*x**4}
function crescent(f,l){
 const r=rng(50284),n=l===2?64:22
 const point=(i,y,z)=>f.p(side+i,y,curve(i)+z)
 for(let j=0;j<n;j++){
  const a=12.384*(j/n-.5)+.003,b=12.384*((j+1)/n-.5)-.003
  f.b.quad(point(a,.161,.084),point(b,.161,.084),point(b,.161,-.083),point(a,.161,-.083),
   tint(0xbdb7aa,r.b(.889,1.117)),M.STONE)
  if(l===2)f.b.quad(point(a,.159,-.093),point(b,.159,-.093),point(b,.159,-.162),point(a,.159,-.162),
   tint(clay,r.b(.924,1.086)),M.STONE)
 }
 if(!l)return
 for(let a of [-4.733,-2.463,0,2.463,4.733]){
  const v=curve(a)+.098,u=side+a,d=a===0?-91.739:-90.342
  f.flat(u,.158,(v+d)/2,.017,d-v,0x867c69,M.STONE)
 }
}
function wheelchair(){
 return pic('Wellesley signed bay',134,203,(c,w,h)=>{
  c.fillStyle='#efece2';c.fillRect(0,0,w,h)
  c.fillStyle='#21569a';c.fillRect(3,3,w-6,h-6)
  c.fillStyle=c.strokeStyle='#fcfcf3'
  c.beginPath();c.arc(50,23,10,0,6.284);c.fill()
  c.lineWidth=8
  c.beginPath();c.arc(52,80,32,.28,4.43);c.stroke()
  c.beginPath()
  c.moveTo(51,36);c.lineTo(57,68);c.lineTo(86,68)
  c.lineTo(102,96);c.lineTo(113,92)
  c.moveTo(55,49);c.lineTo(78,49);c.stroke()
  for(const [s,y] of [['PARKING',131],['ONLY',151],['MINIMUM FINE',174],['$250',190]])
   textFit(c,s,67,y,118,y>152?16:19,'Narrow',740,'#fffef2')
 })
}
function accessible(q,l){
 q.pole(0,0,.114,2.473,.03,metal,M.METAL,.029,8)
 q.box(0,2.26,.041,.413,.625,.023,0xd8d9d1,M.METAL)
 q.front(0,2.26,.055,.409,.62,0xffffff,M.SIGN,wheelchair())
 if(!l)return
 q.box(0,1.853,.036,.413,.149,.017,0x31698e,M.METAL)
 sign(q,0,1.86,.046,.375,.084,'VAN ACCESSIBLE',0xf2f0e5,'Narrow',748,0)
 if(l===2)for(const y of [2.556,1.974,1.916])
  q.pipe([0,y,.026],[0,y,.06],.009,metal,M.METAL,.008,7)
}
function paintNorth(f){
 const q=f.sub(-511.028,-112.658,.013)
 for(let i=0;i<5;i++)q.flat(i*2.869,.014,-2.58,.089,4.78,stripe,M.WHITELINE)
}
function paintSouth(f,l){
 const rear=-85.098,tip=-89.713
 for(const [x,c] of [[-513.002,stripe],[-510.254,blue],[-507.665,blue],
                     [-504.899,blue],[-502.301,stripe],[-499.697,stripe]]){
  const start=x<-512||x>-500?tip+.466:tip
  f.flat(x,.014,(start+rear)/2,.087,rear-start,c,M.WHITELINE)
 }
 // A taper at either end of this particular shared hatch band, visible
 // clear of the parked wagon. Keep the blue outline under the hatching.
 const q=f.sub(side,0)
 for(const z of [rear,tip])q.flat(0,.016,z,2.807,.081,blue,M.WHITELINE)
 for(let i=-2;i<5;i++){
  const z=tip+.518+i*.932,a=Math.max(-1.298,z-rear+.068),b=Math.min(1.298,z-tip-.068)
  if(b>a)q.sub((a+b)/2,z-(a+b)/2,-pi/4).flat(0,.019,0,(b-a)*Math.SQRT2,.108,stripe,M.WHITELINE)
 }
 access(f.sub(-508.96,rear-.813,-pi/2,.009-tarmac))
 if(l===2){
  // The exposed edge of the open bay has an older, nearly erased T.
  f.flat(-504.662,.017,rear,.413,.073,0x938f85,M.WHITELINE)
  for(let i=0;i<4;i++)q.flat(-1.315,.0215,tip+.639+i*1.084,.023,.218,0x77777a,M.WHITELINE)
 }
}
export function courtBlocks(f,g){
 libraryCars.block(g)
 bollard(g,f,...atSign,.059)
}
export function addLibraryParking(w,insert){
 libraryCars.add(w)
 for(const [x,z,north]of [[-505.227,-115.207,true],[-505.422,-88.158,false]]){
  const a=ash(null).sub(x,z)
  insert(a.x,a.z,(b,rec,l)=>{
   const f=ash(b)
   if(north)paintNorth(f)
   else{
    accessible(f.sub(...atSign),l)
    paintSouth(f,l)
    crescent(f,l)
   }
  },null,14.477)
 }
}
