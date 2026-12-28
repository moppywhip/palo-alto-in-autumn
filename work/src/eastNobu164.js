// 164 Hamilton. The existing front elevation is on A3.01, immediately
// above the replacement scheme. The third floor steps behind an open
// gallery. The metal stair emerges at the east end, abutting the hotel.
import {Frame} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {room,entry,glazing,tablet,tracklights} from './display.js'
import {pots} from './garden.js'
import {grating,strip} from './westJoinery.js'
const base=0xe1b39d,dust=0xb68975,stone=0xc69983,wall=0xd9cdc0,cap=0xeff0e9
const dark=0x464238,silver=0xa6aeb2,pewter=0x747674,oak=0xae885f,aqua=0x88aeab
const W=15.167
function canopy(f,l,w,depth,y){
 const upper=y>9
 f.box(0,y-.039,depth*.485,w,.119,depth*1.063,silver,M.METAL)
 f.box(0,y,depth,w+.055,upper?.214:.117,.048,pewter,M.METAL)
 if(!l)return
 const n=upper?13:Math.ceil(w/.95)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*(w-.098)
  f.box(x,y-.13,depth*.476,.036,.075,depth+.09,cap,M.METAL)
  if(upper||i===1||i===n-1)f.pipe([x,y+.463,.076],[x,y,depth-.115],.015,pewter,M.METAL,.016,6)
 }
 if(l===2&&upper)for(let i=1;i<8;i++)f.box(0,y-.162,i*depth/8,w-.055,.031,.039,pewter,M.METAL)
}
function offices(f,l){
 // A short entry hall with a dark inner door and side lights.
 const a=f.sub(4.398,-.041)
 room(a,2.65,3.554,4.864,0xdad0bd,0xc2ae98,cap)
 entry(a,0,0,1.835,2.902,pewter,l,'',true,2.598)
 for(let s of [-1,1])glazing(a,1.124*s,.321,.204,2.884,1,silver,l,-.054,2.596,.046,.47)
 a.flat(0,.164,-.843,1.986,1.164,0x514841,M.FABRIC)
 a.box(0,1.391,-4.786,2.224,2.474,.139,dark,M.PLANK)
 a.front(0,1.437,-4.704,2.101,2.302,0x7f9694,M.GLASS)
 for(let k of [-.07,.07])a.box(k,1.245,-4.644,.038,.618,.092,cap,M.CHROME)
 canopy(a,l,2.965,1.256,3.138)
 const b=f.sub(10.612,-.029)
 room(b,6.913,3.578,6.155,0xd7c9b9,0xbba893,cap)
 b.box(0,.259,0,6.901,.25,.146,dust,M.STONE)
 glazing(b,0,6.796,.377,2.887,7,cap,l,0,2.362,.048,.587)
 for(let x of [-1.481,1.481])b.box(x,1.631,.029,.082,2.548,.141,silver,M.METAL)
 canopy(b,l,7.124,1.258,3.139)
 // Low wood cabinets, work tables and dim monitors seen through the glass.
 b.box(0,.591,-5.524,6.462,.734,.717,oak,M.PLANK)
 b.box(0,1.004,-5.527,6.52,.099,.789,cap,M.STONE)
 for(let j=0;j<2;j++){
  const t=b.sub(j?1.497:-1.49,-2.429,j?.027:-.037)
  t.box(0,.951,0,2.318,.067,.937,0xcbbba0,M.PLANK)
  for(let s of [-1,1]){
   t.box(1.041*s,.529,0,.074,.803,.727,pewter,M.METAL)
   if(l)t.box(s*.812,1.022,.273,.313,.088,.275,s===1?0xc7cbc5:oak,M.MATTE)
  }
  t.box(0,1.198,.201,.068,.441,.066,dark,M.METAL)
  t.box(0,1.363,.231,.739,.428,.064,dark,M.METAL)
  t.box(0,.713,-.754,.57,.106,.528,dark,M.FABRIC)
  t.box(0,1.026,-.987,.582,.66,.067,0x526569,M.FABRIC)
  t.pole(0,-.761,.151,.562,.067,pewter,M.CHROME)
  tracklights(t,0,.335,3.504,2.675,3,l,silver)
 }
 if(!l)return
 b.box(0,2.142,-6.109,3.371,1.513,.071,0x565755,M.PLANK)
 b.front(0,2.142,-6.061,3.268,1.412,0x8f9892,M.FABRIC)
 b.disk(.817,2.257,-6.056,.452,.435,0xe8b676,M.FABRIC)
 pots(b,-2.952,-1.169,rng(1648),l,1.496)
 tablet(a.sub(1.193,-.694,-pi/2),0,0,1.225,l,1)
}
function sconce(f,l,x){
 const p=f.sub(x,.128,0,2.911)
 p.disk(0,0,0,.117,.117,pewter,M.METAL,10)
 p.box(0,.022,.106,.071,.074,.28,pewter,M.METAL)
 p.pole(0,.241,-.115,.172,.099,0xf4efe3,M.GLASS,.083,9)
 p.pole(0,.241,.043,.075,.157,silver,M.METAL,.105,12)
 if(l)p.pole(0,.241,-.121,.031,.113,pewter,M.METAL,.098,11)
}
function gallery(f,l){
 const w=12.051
 const k=f.sub(0,-1.011)
 k.box(8.541,9.716,-.062,13.209,4.316,.174,wall,M.STUCCO)
 f.box(8.563,7.469,.025,13.248,.175,2.21,cap,M.STONE)
 for(let [x,w]of [[4.412,2.23],[8.501,2.245],[12.591,1.986],[14.53,.896]]){
  const q=k.sub(x,.11)
  grating(q,0,w,7.619,10.247,2,silver,23,l,.026,1,.063,aqua)
  if(l===2)q.box(.134,8.587,.104,.028,.56,.052,dark,M.METAL)
 }
 k.box(14.46,11.224,.457,1.32,1.315,1.165,base,M.STUCCO)
 k.box(14.944,9.66,.571,.351,4.345,1.204,base,M.STUCCO)
 k.box(8.513,11.218,.033,10.678,1.394,.116,0xd0cbbf,M.METAL)
 if(l)for(let j=0;j<=12;j++)k.box(3.211+j*.876,11.183,.103,.018,1.36,.017,silver,M.METAL)
 canopy(k.sub(8.312,0),l,w,2.248,10.398)
 const o=f.sub(8.514,1.061)
 for(let y of [7.606,8.645])o.box(0,y,0,13.234,.049,.066,cap,M.METAL)
 for(let i=0;i<12;i++)o.box((i-5.5)*1.193,8.106,.026,.039,1.173,.057,silver,M.METAL)
 if(l){
  for(let s of [-1,1])for(let y of [7.605,8.644])o.box(6.558*s,y,-1.055,.068,.054,2.145,silver,M.METAL)
  for(let j=1;j<8;j++)o.box(0,7.605+j*.129,-.006,13.239,.014,.016,dark,M.METAL)
  for(let s of [-1,1])for(let j=0;j<8;j++)o.box(6.568*s,8.102,-.284-j*.197,.022,1.021,.024,silver,M.METAL)
 }
}
function stairs(f,l){
 const p=f.sub(.947,.716)
 p.box(0,7.009,-5.705,1.904,13.286,11.427,0xb7bcc0,M.METAL,62)
 p.box(0,1.425,-.072,1.915,2.82,.203,base,M.STUCCO)
 p.front(0,8.204,.022,1.909,10.796,0xb9bdbc,M.METAL)
 p.box(1.537,12.787,-2.079,1.103,1.671,4.151,0xb4babc,M.METAL)
 p.box(.538,13.676,-5.738,2.986,.078,11.522,silver,M.METAL)
 if(l)for(let i=0;i<75;i++){
  const y=2.831+i*.144
  p.box(0,y,.031,1.899,.015,.016,i%4===3?0x818991:0xa2abb0,M.METAL,29)
 }
 for(let y of [3.862,7.513,9.337,11.161]){
  grating(p,.009,1.146,y,y+1.126,2,cap,23,l,.075,2,.053,0x92afad)
  p.box(0,y-.037,.068,1.231,.056,.169,cap,M.METAL)
 }
 p.box(.004,1.212,.049,1.886,.06,.061,dust,M.STUCCO)
 const r=f.sub(7.229,-8.062)
 r.box(0,12.473,-1.457,8.898,1.936,8.249,0xbabbb3,M.TIN)
 r.box(0,13.476,-1.451,8.954,.078,8.293,silver,M.METAL)
}

function walls(f,l){
 // Hamilton elevation, measured from the east party wall.
 for(let [a,b,high=7.479]of [[1.883,3.071],[5.727,7.193],[14.031,15.159],[3.071,5.727,3.056],[7.193,14.031,3.057]]){
  let y=high<7?2.848:.094
  f.box((a+b)/2,(y+3.807)/2,-.043,b-a,3.807-y,.126,base,M.STUCCO,51)
  if(y>2)continue
  f.box((a+b)/2,.625,.004,b-a,.961,.078,stone,M.METAL,51)
  if(l)f.box((a+b)/2,1.113,.039,b-a,.056,.047,tint(stone,.796),M.METAL)
 }
 // Window groups placed at 13' 4" intervals.
 f.box(8.51,5.598,-.15,13.274,3.627,.344,base,M.STUCCO)
 for(let mid of [4.403,8.501,12.6]){
  const u=f.sub(mid,.031)
  u.box(0,5.389,0,2.803,1.839,.032,dust,M.STONE)
  strip(u,0,4.561,2.613,1.601,cap,l,1.308,.012,0x96afa9)
  u.box(0,6.24,.014,2.799,.035,.085,cap,M.STONE)
  u.box(0,4.446,.046,2.812,.093,.181,0xc5b19d,M.STONE)
 }
 for(let y of [3.804,6.264])f.box(8.556,y,.026,13.199,.013,.02,dust,M.STONE)
 if(l)for(let x of [3.066,5.761,7.137,9.862,11.201,13.972]){
  f.box(x,5.581,.024,.013,3.586,.021,dust,M.STONE)
  if(x===3.066||x===5.761||x===7.137||x===13.972)f.box(x,1.94,.025,.015,3.581,.017,dust,M.STONE)
 }
 for(let x of [2.481,6.508,14.651])sconce(f,l,x)
 for(let [y,z]of [[1.85,.052],[1.864,.074]])sign(f,2.499,y,z,.479,.241,'164',z<.06?dark:0xb0a08a,'Sans',453,3)
}
function rear(f,l){
 const k=f.sub(W,-20.526,pi)
 for(let [z,length,t]of [[0,W,0],[10.201,20.458,1],[10.214,20.541,-1]]){
  const a=t?k.sub(t>0?W:0,-z,pi*t/2):k.sub(W/2,0)
  a.front(0,5.934,0,length+.059,11.906,t?0xd3c5b8:0xc89179,M.STUCCO)
  a.box(0,t?11.889:11.883,.031,length+.103,.074,.156,cap,M.STONE)
  if(t&&(!l||t>0))continue
  const n=t?3:2
  for(let i=0;i<n;i++)for(let j=t?2:1;j<3;j++){
   let x=(i-(n-1)/2)*(t?7.032:5.593)
   strip(a,x,1.019+j*3.641,t?2.697:4.375,1.74,silver,l,1.432,.042,aqua)
  }
 }
 k.box(8.157,10.358,.829,13.322,.171,2.501,silver,M.METAL)
 if(l)for(let j=0;j<13;j++)k.box(2.053+j*1.077,10.234,.922,.038,.11,2.224,cap,M.METAL)
 k.box(9.867,1.491,.045,5.375,2.786,.095,pewter,M.TIN)
 k.box(3.487,1.311,.08,1.165,2.373,.182,dark,M.METAL)
 if(l){
  k.box(3.816,1.193,.213,.376,.061,.132,silver,M.METAL)
  k.box(3.472,2.648,.209,.494,.153,.272,silver,M.METAL)
  k.front(3.47,2.641,.359,.411,.077,0xf4e7d3,M.GLOW)
  for(let i=0;i<16;i++)k.box(9.863,.324+i*.157,.109,5.184,.018,.026,0x646765,M.METAL)
 }
}
export function ham164(b,r,l){
 const f=new Frame(b,-39.629,152.314,pi)
 f.flat(W/2,11.51,-10.846,W-.062,19.465,0xa29b90,M.GRAVEL)
 offices(f,l)
 walls(f,l)
 gallery(f,l)
 stairs(f,l)
 rear(f,l)
}
