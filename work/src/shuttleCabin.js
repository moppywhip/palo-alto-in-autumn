import {cabinInfo,cabinRails} from './shuttleCards.js'
import {lowRows,highRows} from './shuttleSeats.js'
import {M,pi} from './palette.js'
import {seatedDriver} from './drivers.js'
import {ink,silver,grey} from './macArthurCoachPaint.js'
const rubber=0x272a2c,pin=0xdca83e,shell=0x414b51,tweed=0x525f68
export const pane=78
// Glass is split out by the native mesh loader. The red channel
// encodes neutral density and the green flag keeps both sides.
export function tintedPane(f,x,y,z,w,h,coating=.641){
 f.front(x,y,z,w,h,(Math.round(coating*255)<<16)|0xff00,pane,[-3,0,-3,1])
}
function seat(f,x,z,y,l,driver=false){
 // The pan ends inside the back. Run the pedestal all the way
 // from floor to pan, omitting the buried end faces on each joint.
 f.box(x,y+.442,z,.414,.098,.424,tweed,M.MATTE,29)
 f.box(x,y+.678,z-.214,.44,.666,.106,shell,M.MATTE)
 if(!l)return
 f.box(x,y+.205,z-.139,.065,.41,.102,grey,M.METAL,15)
 f.box(x,y+.703,z-.143,.394,.444,.059,driver?ink:0x743b40,M.MATTE,29)
 if(l===2&&!driver){
  f.box(x,y+1.088,z-.204,.321,.039,.039,rubber,M.METAL)
  for(let d of [-1,1])f.box(x+.142*d,y+1.039,z-.204,.036,.073,.039,rubber,M.METAL,15)
  f.front(x,y+1.023,z-.164,.218,.019,pin,M.METAL)
 }
}
function cab(f,l,oval){
 const x=.714,y=.712,z=4.255
 seat(f,x,z,y,l,true)
 f.box(x,.502,z-.045,.898,.416,1.181,shell,M.MATTE)
 f.box(.04,.792,4.316,.206,.91,.353,ink,M.METAL)
 f.box(.013,1.324,4.247,.217,.169,.276,0x414345,M.MATTE)
 f.box(-.023,1.344,4.404,.146,.052,.045,0x62ced9,M.GLOW)
 f.box(.219,.743,5.129,1.902,.532,.292,0x20272a,M.MATTE)
 f.box(.565,1.044,5.059,1.284,.152,.594,ink,M.MATTE)
 f.pipe([x,1.027,4.925],[x,1.389,4.726],.038,ink,M.METAL,.042,7,false)
 f.box(.772,1.173,4.986,.553,.226,.085,shell,M.MATTE)
 if(l){
  f.ring(x,1.406,4.721,.231,.171,.034,rubber,M.MATTE,16,0,2*pi)
  for(const s of [-1,1])f.pipe([x,1.391,4.726],[x+s*.212,1.414,4.719],.026,ink,M.MATTE,.026,5,false)
  f.box(.347,1.211,4.882,.235,.202,.087,0x232831,M.MATTE)
  f.pole(.095,3.797,.434,2.053,.024,silver,M.METAL,.022,6)
  f.pole(.095,4.579,.434,2.053,.019,silver,M.METAL,.019,6)
  f.box(.095,.91,4.087,.058,.766,.649,ink)
  f.box(.701,1.173,3.752,1.076,1.379,.117,shell,M.METAL)
  f.front(.701,1.448,3.823,.665,.519,0xa7a691,M.MATTE)
  f.front(.701,1.58,3.825,.601,.073,0x4f5761,M.MATTE)
 }
 const person=oval?[0xac7053,0x251e18,'bun','glasses']:[0xcf9774,0x271f1b,'crop','']
 seatedDriver(f.b,l===2?2:1,z,1.729,-x,...person,0x374859)
}
export function shuttleCabin(f,l,o){
 const D=o.len*.5
 f.box(0,.272,-.111,2.564,.144,o.len-.639,rubber,M.MATTE)
 f.flat(0,.346,-.107,2.514,o.len-.644,0x585c5f,M.MATTE)
 f.box(0,.591,-3.614,2.425,.506,3.071,0x343c42,M.MATTE)
 f.box(0,.511,-1.962,2.404,.314,.245,0x464c4d,M.MATTE)
 f.box(0,2.632,-.116,2.536,.175,o.len-.771,0xa19f8d,M.MATTE)
 f.box(0,1.729,-4.995,2.48,1.777,.081,0x676c69,M.MATTE)
 for(let s of [-1,1]){
  cabinRails(f,l,s)
  for(let t of [-2.89,3.24])f.box(.957*s,.749,t,.559,.777,1.219,0x3d4549,M.MATTE)
  f.box(s*.684,2.521,-.26,.111,.058,8.377,0xf5e5bf,M.GLOW)
  f.pipe([s*.445,2.325,-4.897],[s*.445,2.325,3.756],.024,pin,M.METAL,.024,6)
  for(let z of [-4.51,-2.234,-.71,1.32,3.318]){
   if(l)f.pole(s*.445,z,z< -2?.837:.339,z< -2?1.721:2.22,.023,pin,M.METAL,.024,8,false)
  }
  if(l)for(let z of highRows)for(let x of [.573,1.019])seat(f,s*x,z,.847,l)
  for(let z of lowRows){
   if(l)seat(f,s*.957,z,.347,l)
   if(l>1)seat(f,s*.51,z,.347,l)
  }
  if(l)seat(f,s*.927,3.13,1.127,l)
  if(l>1){
   for(let z of [-1.713,-.996,.018,.891,1.802,2.491]){
    for(let d of [-1,1])f.pipe([s*.445,2.318,z+d*.021],[s*.445,2.113,z+d*.071],.011,rubber,M.METAL,.012,4,false)
    f.box(s*.445,2.11,z,.036,.042,.168,pin,M.METAL)
   }
  }
 }
 f.box(.826,1.077,-1.403,.669,1.421,1.142,0x35393a,M.MATTE)
 if(l)f.box(.551,1.132,-1.403,.097,1.451,.629,0x725159,M.MATTE)
 cabinInfo(f,l,o)
 cab(f,l,o.route==='P')
}
