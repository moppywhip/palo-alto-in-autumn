// Width and depth run from the middle of the University storefront.
// The four structural bays give a useful ruler for the room photographs.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
export const archLine=[4.595,8.867,13.133,17.404]
// Interior edges of the three skylight wells on A2.03. Each tuple
// gives the offset, depth to the center, half spans and pane count.
export const wells271=[
 [-.091,7.887,2.134,.986,2],
 [-.145,10.333,1.913,.884,3],
 [-.145,18.555,1.913,.884,3]
]
export const fans271=[2.422,6.574,11.86,16.367]
// Blade planes above the dining floor. The motor above the first
// bank of high tables hangs lower than the ones beyond the well.
export const fanDrops=[4.291,3.988,4.352,4.352]
export const ventLine=[2.917,5.482,11.913,15.258]
export const kitchen=19.401
export const room=(b,y=.162)=>new Frame(b,134.93,-11.43,0,y)
export const counter=(b,y)=>room(b,y).sub(2.013,-12.653,pi/2)
// The cooler stands across the foot of the bar, with the tiled return
// and cold drink machine across the service gap. Depth is measured from
// the façade. The stone starts beyond the back lip of the cooler.
export const serviceEnd={x:1.157,depth:8.159,width:1.507,length:.748}
export const seatSign={x:.531,depth:3.407,yaw:.179}
export const railStart=12.653-(serviceEnd.depth+serviceEnd.length/2+.014)
// Three stools are tucked closer together by the fridge. The long
// middle run lines up with the tills, glasses and handoff at seat five.
export const stools=Array.from({length:11},(_,i)=>i<3?3.829-i*.651:4.153-i*.78)
export const tall=.252
// Pull the fifth stool up to the polished edge. The plate, foot ring
// and camera use the same position even with a diner on either side.
export const barIndex=4
export const barDepth=j=>j===barIndex?.974:1.15
export function counterSeat(b){
 const f=counter(b)
 const chair=f.sub(stools[barIndex],barDepth(barIndex),pi)
 return {id:'271-bar',bar:true,chair,plate:f.sub(stools[barIndex],.525,0,1.098),
  top:.464+tall,foot:.233,rail:.219,approach:[134.93,chair.z]}
}

// Each line is one pair of small tables, or half a transverse high top.
// The last two columns are masks for playable and occupied chairs.
// Bits 1 and 2 face opposite directions on the aisle, 4 and 8 by the wall.
export const settings=[
 // Window and chalkboard wall
 [-2.779,2.637,0,0,0b1011],[-1.358,2.637,0,1,0],
 [-2.597,4.425,0,0,0b1110],[-1.183,4.425,0,0,0b0000],
 [-2.676,6.482,0,0,0b1011],[-1.189,6.482,0,2,0b0101],
 // Across the aisle, in front of the planters
 [2.677,4.438,0,0,0b1101],[1.244,4.438,0,3,0],
 [2.754,6.457,1,0,0b1110],[1.382,6.457,1,0,0b1001],
 // Each run of eight stools faces the street or the kitchen.
 [-2.622,8.624,1,0,0b0111],[-1.253,8.624,1,1,0b1000],
 [-2.628,11.183,1,0,0b1011],[-1.259,11.183,1,0,0b0011],
 [-2.608,13.756,1,0,0b1010],[-1.239,13.756,1,2,0b0100],
 [-2.582,16.308,1,0,0b1110],[-1.213,16.308,1,1,0b1000]
]
const slot=(j,s,d)=>(s===1?2:1)*(d===Math.sign(settings[j][0])?4:1)
export const available=(j,s,d)=>(settings[j][3]&slot(j,s,d))!==0
export const unoccupied=(j,s,d)=>(settings[j][4]&slot(j,s,d))===0
export function tables(b,table,seat){
 const f=room(b)
 for(const [j,[x,depth,high]]of settings.entries()){
  const lift=high*tall
  const p=f.sub(x,-depth,-pi*.5)
  table?.(p,j,lift)
  if(!seat)continue
  for(let d of [-1,1])for(let s of [-1,1])seat(p.sub(s*.592,d*.342,s*pi/2),j,s,d,lift)
 }
}
export function unionTables(b){
 const out=[]
 tables(b,null,(chair,j,s,d,lift)=>{
  if(!available(j,s,d))return
  const plate=chair.sub(0,.388,pi,.7865+lift)
  const approach=[134.93-.121*d,chair.z]
  out.push({id:'271-'+(j+1)+(s===1?'a':'b'),chair,plate,top:.464+lift,foot:lift?.233:0,rail:lift?.219:0,approach})
 })
 return out
}

// Each bundle of filaments is a single diffuse emitter. Daylight from
// the three wells is evaluated separately at render time.
export const pendants271=[2.354,6.737,10.996,14.497,16.484,18.592]
export const lights271={x:134.93,z:-11.43,y:.162,depth:22.74,half:3.58,ceiling:5.94,lights:[]}
for(const d of pendants271){
 lights271.lights.push([132.889,3.549,-11.43-d,4.651,d<12?1.069:.728,0xffe2b1])
 lights271.lights.push([136.63,3.321,-11.43-d,4.391,.621,0xffe1b4])
 lights271.lights.push([138,2.155,-11.43-d,2.954,.396,0xffdeb1])
}
for(const d of archLine){
 for(const s of [-1,1])if(d<9||s<0)lights271.lights.push([134.93+s*3.045,2.195,-11.43-d,1.637,.592,0xffaa5c])
}
for(const d of [2.16,5.23,8.754,12.03,15.112])
 lights271.lights.push([132.37,3.416,-11.43-d,3.527,.737,0xfff8e8])
lights271.lights.push([134.93,2.899,-29.977,3.537,.43,0xffe3b6],
 [134.851,1.969,-31.66,2.778,.572,0xffdfb3],
 [137.58,3.397,-13.119,3.225,1.09,0xffecb9],
 [134.93,3.95,-12.68,4.827,.46,0xfff9e8])
for(const x of [-1.911,-.637,.637,1.911])
 lights271.lights.push([134.93+x,4.007,-11.998,.83,.78,0xffb055])

// Warm pin lights catch the bottles and the rims of the glasses. The
// low rail and the pierced panel above the register stay in shadow.
for(const x of [-3.602,-2.451,-1.335,.278,1.591,2.782]){
 lights271.lights.push([137.574,1.956,-24.083+x,1.529,.274,0xffe0ac])
}
lights271.lights.push([137.282,1.317,-26.677,1.341,.246,0xffedbb])

// Near the menu card on a low table, closer to the end of a high one.
export const tableCandle=(p,j)=>{
 if([1,2,3,5].includes(j))return p.sub(0,0,j%2?.037:-.021,.787).sub(.015,.091)
 if([8,11,14,17].includes(j))return p.sub(0,.348,.31*j,.787)
}
tables(null,(p,j,h)=>{
 const q=tableCandle(p.sub(0,0,0,h),j)
 if(q)lights271.lights.push([...q.p(.0017,.058,0),.304,.231,0xff9e48])
})

// Place a bottle between the two plates on the opposite side from
// the service route. At table 8 service is from the other end.
const withBottle=new Set([0,4,7,8,10,11,13,14,16,17])
export const tableBottle=(p,j)=>withBottle.has(j)?p.sub(0,j===7?.337:-.337,.28*j,.787):null
