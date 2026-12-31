// East planting strip of the bicycle boulevard. Survey rows give the
// pole foot, primary height, fitting type and secondary height. See
// references/bryantLines.md for the adjustments at trees and aprons.
import {Frame} from './mesh.js'
import {M,pi,rng,hypot,atan2} from './palette.js'
import {bush} from './garden.js'
import {post,sag,support} from './lineHardware.js'
import {servicePost,serviceTip} from './bryantCaliforniaPole.js'

const timber=0x826049,steel=0x807f76,cable=0x38352e
export const bryantRun=[
 [176.22,1485.3,14.35,0,12.43], [176.55,1534.62,13.25,1,11.336],
 [176.76,1572.21,14.42,3,12.64], [176.806,1596.411,14.45,1,12.45],
 [176.62,1630.1,14.195,3,12.034], [176.62,1675.67,14.241,1,12.19],
 [176.46,1712.24,12.94,1,11.066], [176.52,1745.1,12.91,2,11.074],
 [176.666,1787.693,11.645,0,9.752], [176.583,1817.258,14.23,1,12.425],
 [176.527,1867.49,14.15,3,12.165], [177.247,1911.969,14.51,0,12.439],
 [176.465,1955.15,14.22,0,12.36], [176.476,1984.24,14.35,3,12.47],
 [176.53,2019.099,14.55,1,12.45], [177.131,2063.23,13.043,1,11.35],
 [176.39,2110.105,12.79,0,11.03], [176.372,2149.48,14.104,1,12.358],
 [176.335,2174.38,13.055,1,11.07], [176.36,2215.498,12.85,1,11.35],
 [176.54,2256.415,12.788,0,10.325], [176.22,2300.23,13.116,3,10.173],
 [176.409,2340.653,13.04,3,10.829], [176.577,2384.117,12.822,0,10.651],
 [176.24,2433.987,12.93,3,11.126], servicePost,
 [176.71,2510.65,12.926,1,11.15], [176.57,2546.88,11.551,1,9.752],
 [176.53,2584.034,11.609,3,9.871], [176.592,2621.063,11.632,3,9.844]
]
const washington=bryantRun[23],california=bryantRun[24],end=bryantRun.at(-1)
const pins=[-1.117,1.128]
export const northCalifornia=[
 california,[210.45,2434.78,13.044],[255.76,2431.09,12.355],
 [289.73,2428.3,12.587],[337.68,2424.13,13.341]
]
export const washingtonRun=[washington,[145.073,2380.054,10.13]]
const northAngle=-.08432
const bands=[.684,.964,1.249]

function branch(b,[row,a],l){
 const [x,z,h]=row,f=new Frame(b,x,z,a)
 f.pole(0,0,.067,h+.353,.175,timber,M.PLANK,.106,l===2?13:8)
 support(f,h,l,false,timber,pins)
 if(l){
  for(const y of bands)f.pole(0,0,y,.045,.183,0xf1c55a,M.MATTE,.183,10)
  f.box(.036,1.525,.166,.11,.19,.023,0x4b4037,M.METAL)
  for(const d of [-1,1]){
   f.box(0,h-3.576,.191*d,.105,.126,.178,steel,M.METAL)
   f.pole(0,.24*d,h-3.649,.119,.053,cable,M.METAL,.055,7)
  }
 }
 // The Washington cross street has a single underhung cobra head.
 if(row===washingtonRun[1]){
  f.pipe([0,7.521,.083],[0,7.842,1.803],.048,steel,M.METAL,.039,7)
  f.pipe([0,7.023,.085],[0,7.749,1.331],.035,steel,M.METAL,.029,7)
  f.ball(0,7.831,1.937,.176,0x777873,M.METAL,.088,.336,10)
  f.ball(0,7.77,1.982,.145,0xffe0af,M.GLOW,.051,.266,10)
 }
}

// Keep the transformer pole in the same batch as the house. Its
// upper arm leans north by half a metre, so its tips are independent.
export function contact(row,a,which,d){
 if(row===servicePost)return serviceTip(which,d)
 const spur=a!==pi/2
 const q=new Frame(null,row[0],row[1],a)
 if(spur&&row.length>3){
  // Splice to the near end of the through line rather than running a
  // second set of crossarms through the pole.
  const side=row===washington?1:0
  return contact(row,pi/2,which===2?2:(side||which),d)
 }
 if(which===2)return q.p(0,spur?row[2]-3.566:row[4]-2.395,d*.241)
 return q.p(0,(which===1?row[4]:row[2])+.303,d<0?pins[0]:pins[1])
}
function span(b,[A,B,a,len],l){
 for(const k of a===pi/2?[0,1,2]:[0,2])for(const d of [-1,1]){
  const p=contact(A,a,k,d),q=contact(B,a,k,d)
  sag(b,p,q,k===2?.021:.014,len*(k===2?.022:.0156),k===2?0x2c2824:cable,l)
 }
}

export const brace=[176.644,2629.33]
function terminal(b,_,l){
 const f=new Frame(b,...brace)
 f.pole(0,0,.055,8.156,.157,0x8c6547,M.PLANK,.097,l===2?13:8)
 f.pole(0,0,8.198,.022,.101,0x55422c,M.METAL,.102,9)
 // The stay crosses the mouth of the drive overhead. A smaller
 // yellow guard runs into the grass behind the three warning bands.
 const dz=end[1]-brace[1]
 f.pipe([end[0]-brace[0],9.233,dz],[0,7.951,0],.015,cable,M.METAL,.015,5)
 f.pipe([0,7.954,0],[.047,.132,1.643],.013,cable,M.METAL,.013,5)
 f.pipe([.033,2.028,1.244],[.047,.224,1.624],.03,0xedb73c,M.MATTE,.029,6)
 if(l){
  for(const y of bands)f.pole(0,0,y,.051,.163,0xeec351,M.MATTE,.163,10)
  for(const y of [7.815,8.034])f.pole(0,0,y,.049,.121,steel,M.METAL,.121,8)
 }
}
function transformer(b,[x,z,h],l){
 const f=new Frame(b,x,z,pi/2)
 f.pole(-.165,.357,h-1.552,.844,.333,0x989a91,M.METAL,.333,l===2?13:8)
 f.pole(-.165,.357,h-.716,.062,.359,0xd0cabe,M.METAL,.358,10)
 if(l)for(const s of [-1,1]){
  f.box(-.165,h-1.073+s*.311,.358,.712,.039,.071,steel,M.METAL)
  f.pole(-.165,.357+s*.19,h-.667,.139,.046,0x5b5749,M.IRON,.038,7)
  f.pipe([-.165,h-.527,.357+s*.19],[0,h+.305,s<0?pins[0]:pins[1]],.016,cable,M.METAL,.013,4)
 }
}
function clipped(b,[x,z],l){
 bush(new Frame(b,x,z),0,.109,0,.485,.731,0x485e2b,rng(251065),l)
}

export function bryantLines(nav,insert,lights){
 function run(rows,a){
  let prev
  for(const row of rows){
   const [x,z,h]=row
   if(row!==servicePost&&(rows===bryantRun||prev)){
    nav.disc(x,z,h>13.4?.221:.197)
    insert(x,z,a===pi/2?post:branch,[row,a,pins],h+.55)
   }
   if(prev){
    const len=hypot(x-prev[0],z-prev[1])
    insert((x+prev[0])/2,(z+prev[1])/2,span,[prev,row,a,len],len/2+2.53)
   }
   prev=row
  }
 }
 run(bryantRun,pi/2)
 run(northCalifornia,northAngle)
 const [x,z]=washingtonRun[1]
 run(washingtonRun,atan2(washington[1]-z,washington[0]-x))
 lights.add(x-.25,z+1.98,9.08,.673)
 const [u,v]=brace
 nav.disc(u,v,.167)
 nav.wall(u+.044,v+1.152,u+.047,v+1.653,.047)
 insert(u,v,terminal,null,9)
 const oak=bryantRun[26]
 insert(oak[0],oak[1],clipped,oak,.89)
 const can=bryantRun[28]
 insert(can[0],can[1],transformer,can,can[2])
}
