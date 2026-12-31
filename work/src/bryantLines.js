// East planting strip of the bicycle boulevard. Survey rows give the
// pole foot, primary height, fitting type and secondary height. See
// references/bryantLines.md for the adjustments at trees and aprons.
import {Frame} from './mesh.js'
import {M,pi,rng,hypot,atan2} from './palette.js'
import {bush} from './garden.js'
import {post,sag,support,lampArm} from './lineHardware.js'
import {servicePost,serviceTip} from './bryantCaliforniaPole.js'

const timber=0x826049,steel=0x807f76,cable=0x38352e
export const bryantRun=[
 [176.22,1485.3,14.35,0,12.43], [176.55,1534.62,13.25,1,11.336],
 [176.76,1572.21,14.42,3,12.64], [176.806,1596.411,14.45,1,12.45,true],
 [176.62,1630.1,14.195,3,12.034,true], [176.62,1675.67,14.241,1,12.19],
 [176.46,1712.24,12.94,1,11.066], [176.52,1745.1,12.91,2,11.074],
 [176.66,1788.471,11.645,0,9.752], [176.583,1817.258,14.23,1,12.425],
 [176.527,1867.49,14.15,3,12.165], [177.247,1911.969,14.51,0,12.439],
 [176.465,1955.15,14.22,0,12.36], [176.476,1984.24,14.35,3,12.47],
 [176.53,2019.099,14.55,1,12.45], [176.44,2063.99,12.837,1,11.097],
 [176.399,2110.099,12.8,0,11.06], [176.372,2149.48,14.104,1,12.358],
 [176.335,2174.38,13.055,1,11.07], [176.36,2215.498,12.85,1,11.35],
 [176.54,2256.415,12.788,0,10.325], [176.22,2300.23,13.116,3,10.173],
 [176.409,2340.653,13.04,3,10.829], [176.577,2384.117,12.822,0,10.651],
 [176.24,2433.987,12.93,3,11.126], servicePost,
 [176.71,2510.65,12.926,1,11.15], [176.57,2546.88,11.551,1,9.752],
 [176.53,2584.034,11.609,3,9.871], [176.592,2621.063,11.632,3,9.844]
]
// The post beside the 1975 driveway leans toward Seale. Keep both wires
// and hardware on the sloping centreline, including the low spool pair.
function porticoAxis(b,y){
 const [x,z]=bryantRun[15],t=(y-.074)/(13.21-.074)
 return new Frame(b,x-.19*t,z-.44*t,pi/2)
}
function porticoPost(b,args,l){
 const f=porticoAxis(b,.074),head=porticoAxis(b,13.21)
 b.tube(f.p(0,.052,0),head.p(0,13.21,0),.19,.12,timber,M.PLANK,l===2?15:9)
 head.pole(0,0,13.209,.019,.122,0x584435,M.METAL,.122)
 const row=args[0]
 for(const h of [row[2],row[4]])support(porticoAxis(b,h),h,l,false,timber,pins)
 if(!l)return
 for(const y of [.62,.924,1.228]){
  const a=porticoAxis(b,y),r=.198-y*.0053
  a.pole(0,0,y,.055,r,0xf0bc50,M.MATTE,r,13)
 }
 const q=porticoAxis(b,7.75)
 for(const d of [-1,1]){
  q.box(0,7.75,.19*d,.12,.185,.155,steel,M.METAL)
  q.pole(0,.253*d,7.683,.134,.054,0x4a3d34,M.METAL,.054,9)
  if(l===2)for(const y of [7.699,7.782])q.pole(0,.253*d,y,.019,.071,0x746958,M.METAL,.071,11)
 }
}
// The two rails above the Rinconada sidewalk attach to the timber
// itself. The bicycle sign has its own light-gauge post farther south.
function rinconadaPost(b,args,l){
 post(b,args,l)
 if(!l)return
 const [[x,z]]=args,q=new Frame(b,x,z)
 q.pole(0,0,1.259,.055,.203,0xeac060,M.MATTE,.203,11)
 for(const y of [2.756,3.032]){
  q.pole(0,0,y-.029,.058,.192,steel,M.METAL,.192,12)
  q.pipe([.131,y,.016],[1.687,y,.016],.027,steel,M.METAL,.026,l===2?10:6)
  if(l===2){
   q.box(.196,y,.011,.083,.093,.091,0x6d6d65,M.METAL)
   q.pipe([1.644,y,.016],[1.727,y,.016],.031,0xb8b5a7,M.METAL,.03,9)
  }
 }
}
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
 if(row===bryantRun[15]){
  const h=which===2?7.75:which===1?row[4]:row[2]
  return porticoAxis(null,h).p(0,which===2?h:h+.303,which===2?d*.253:d<0?pins[0]:pins[1])
 }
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

// The parallel poles below Lowell end below the distribution arms.
// Only the taller member of each pair carries the through conductors.
const companions=[[176.50,1711.783,9.053,true],[176.70,1789.027,9.203,false]]
function litPost(b,args,l){
 const [[x,z],a]=args
 post(b,args,l)
 lampArm(new Frame(b,x,z,a),l,0)
}
function companion(b,[x,z,h,light],l){
 const f=new Frame(b,x,z,pi/2)
 f.pole(0,0,.061,h,.158,0x966042,M.PLANK,.108,l===2?14:9)
 f.pole(0,0,h+.06,.022,.11,0x584238,M.METAL,.104,9)
 if(light)lampArm(f,l,0)
 if(!l)return
 for(let y of [.692,1.009,1.326])f.pole(0,0,y,.058,.164,0xf3be35,M.MATTE,.16,10)
 f.pole(-.052,.139,.144,h-.446,.018,steel,M.METAL,.016,5)
 for(let y of [.529,2.385,4.39,6.57,h-.375])f.pole(0,0,y,.025,.163-y*.005,steel,M.METAL,.162-y*.005,9)
 f.box(0,1.737,.155,.107,.082,.016,0xd7ccb2,M.METAL)
}
export function bryantLines(nav,insert,lights){
 function run(rows,a){
  let prev
  for(const row of rows){
   const [x,z,h]=row
   if(row!==servicePost&&(rows===bryantRun||prev)){
    nav.disc(x,z,h>13.4?.221:.197)
    const draw=row===bryantRun[15]?porticoPost:row===bryantRun[16]?rinconadaPost:a===pi/2?post:branch
    const lamp=rows===bryantRun&&row[5]
    insert(x,z,lamp?litPost:draw,[row,a,pins],h+.55)
    if(lamp)lights.add(x-3.419,z,8.286,.62)
   }
   if(prev){
    const len=hypot(x-prev[0],z-prev[1])
    insert((x+prev[0])/2,(z+prev[1])/2,span,[prev,row,a,len],len/2+2.53)
   }
   prev=row
  }
 }
 run(bryantRun,pi/2)
 for(const row of companions){
  const [x,z,h,lamp]=row
  nav.disc(x,z,.166)
  insert(x,z,companion,row,h+.42)
  if(lamp)lights.add(x-3.419,z,8.286,.62)
 }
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
