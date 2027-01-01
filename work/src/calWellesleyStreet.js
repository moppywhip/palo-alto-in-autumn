// Curved returns on either side of 2300 Wellesley. The northern
// warning is fixed directly to a small lantern, the southern one stands
// by the childcare fence a few metres from its lantern.
import {pi,M,tint,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {sign} from './atlas.js'
import {hydrant} from './calGrantSouthControls.js'

const iron=0x404438,amber=0xf5b52d,black=0x26251e,paper=0xece3ce,silver=0xa6a39a
const northern=[-513.529,-113.424,pi+.173]
const lamps=[[-514.103,-90.387,.22],northern,
 [-497.516,-118.11,pi/2],[-496.22,-89.346,.593]]
const turns=[[-516.469,-88.047,-.61]]
const taps=[[-498.492,-119.931,pi/2],[-498.817,-77.021,.476]]
const marker=[-498.129,-117.188,pi/2+.081]
const receptacles=[-497.636,-65.03,pi/2-.051]
function light(q,l,row){
 q.pole(0,0,.088,.134,.166,iron,M.METAL,.149,10)
 q.pole(0,0,.208,.132,.136,iron,M.METAL,.085,10)
 q.pole(0,0,.338,3.086,.065,0x807d70,M.METAL,.043,10)
 q.pole(0,0,3.308,.208,.059,iron,M.METAL,.119,9)
 // Square tapered lantern with four small retaining brackets.
 const shade=(h,s,H,S,c,m)=>{
  for(let j=0;j<4;j++){
   const p=q.sub(0,0,pi*j/2)
   p.b.quad(p.p(-s,h,s),p.p(s,h,s),p.p(S,H,S),p.p(-S,H,S),c,m)
  }
 }
 shade(3.493,.091,3.563,.138,iron,M.METAL)
 shade(3.563,.129,3.927,.206,0xeae5d9,M.GLOW)
 shade(3.927,.229,3.976,.246,iron,M.METAL)
 shade(3.976,.246,4.134,.039,0x444943,M.METAL)
 q.pole(0,0,4.128,.107,.05,iron,M.METAL,.008,7)
 if(row===northern)turn(q.sub(0,.051),l,true)
 if(l)for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*pi/2)
  p.beam([.127,3.55,.127],[.206,3.947,.206],.024,.026,iron,M.METAL)
  p.beam([.219,3.976,.219],[.035,4.141,.035],.023,.015,0x575750,M.METAL)
 }
}
function turn(q,l,north=false){
 if(!north)q.box(0,1.497,0,.054,2.811,.054,silver,M.METAL)
 const h=2.619,r=.477
 // The warning is a bent return arrow, above a separate advisory plate.
 const diamond=(y,z,s,c)=>{
  q.b.quad(q.p(-s,y,z),q.p(0,y-s,z),q.p(s,y,z),q.p(0,y+s,z),c,M.METAL)
 }
 diamond(h,.044,r,amber)
 diamond(h,.047,r-.014,black)
 diamond(h,.05,r-.031,amber)
 q.box(0,1.902,.045,.494,.467,.041,black,M.METAL)
 q.front(0,1.902,.068,.47,.443,amber,M.METAL)
 sign(q,0,1.968,.072,.264,.239,'5',black,'Narrow',750,0)
 sign(q,0,1.746,.072,.272,.077,'M P H',black,'Narrow',750,0)
 if(!l)return
 const x=north?1:-1
 q.front(x*.144,h-.044,.056,.069,.355,black,M.MATTE)
 q.front(0,h+.155,.057,.357,.071,black,M.MATTE)
 q.front(-x*.143,h+.029,.056,.071,.181,black,M.MATTE)
 q.b.tri(q.p(-x*.247,h-.047,.058),q.p(-x*.143,h-.199,.058),q.p(-x*.039,h-.047,.058),black,M.MATTE,[0,0,1])
 for(let y of [1.677,2.095,2.247,2.962])
  q.pipe([0,y,.023],[0,y,.076],.009,silver,M.METAL,.009,6)
}
function citySign(q,l){
 const redwood=0x915b41
 for(let s of [-1,1])q.box(.902*s,.604,0,.108,1.132,.112,redwood,M.PLANK)
 q.box(0,.819,.081,2.296,.593,.09,0x936347,M.TIMBER)
 for(let s of [-1,1]){
  const p=q.sub(s*.614,.14)
  p.box(0,.819,0,1.028,.478,.038,paper,M.MATTE)
  p.front(0,.881,.022,.986,.261,0x547065,M.METAL)
  if(!l)continue
  const lines=s<0?['COLLEGE TERRACE','LIBRARY']:['MAYFIELD','PARK']
  for(let i=0;i<2;i++)sign(p,0,.947-.129*i,.025,.843,.086,lines[i],paper,'Narrow',680,2)
  sign(p,0,.646,.026,.848,.062,s<0?'2300 WELLESLEY STREET':'CITY OF PALO ALTO',0x3e5043,'Sans',650,1)
 }
 q.box(0,1.13,.087,2.364,.041,.169,0xa57b58,M.TIMBER)
 // A pale green roundel spanning the two slatted information panels.
 q.pipe([0,.809,.135],[0,.809,.176],.281,0x91a471,M.MATTE,.277,26)
 q.pipe([0,.809,.178],[0,.809,.186],.244,0xe0d6ad,M.MATTE,.242,26)
 if(!l)return
 q.front(0,.763,.193,.016,.237,0x544f3f,M.MATTE)
 for(let i=0;i<6;i++){
  const z=.197+.002*i,h=.847-.021*i,w=.031+.009*i
  q.b.tri(q.p(-w,h,z),q.p(w,h,z),q.p(0,h+.124,z),0x4c6e54,M.MATTE)
 }
 q.front(0,.664,.195,.151,.012,0x567756,M.MATTE)
}
function bins(q,l){
 const r=rng(6741)
 for(let s of [-1,1]){
  const p=q.sub(s*.421,0)
  const wood=s>0?0x89795e:0x746757
  p.box(0,.563,0,.658,.776,.641,0x36332a,M.METAL)
  p.box(0,.972,0,.735,.068,.729,s>0?0x42656c:iron,M.METAL)
  p.flat(0,1.008,0,.521,.404,0x1e1b18,M.MATTE)
  if(!l)continue
  for(let k=0;k<4;k++){
   const t=p.sub(0,0,k*pi/2)
   for(let j=-3;j<=3;j++)
    t.box(.091*j,.569,.346,.086,.762,.044,tint(wood,r.b(.808,1.208)),M.MAPLE,31)
   for(let y of [.303,.803])t.box(0,y,.373,.744,.061,.018,iron,M.METAL,15)
  }
  if(s>0){
   p.box(0,.951,.391,.629,.188,.017,0x30759b,M.METAL)
   sign(p,0,.968,.402,.531,.086,'RECYCLE',0xf3f0df,'Narrow',735,2)
  }
 }
 q.pole(0,0,.108,1.175,.044,iron,M.METAL,.045,8)
 if(l===2)for(let i=0;i<9;i++){
  const t=i/8,x=-.319+t*.319,y=.866-t*(1-t)*.397
  q.pipe([x-.027,y,.332],[x+.023,y+.006,.386],.009,iron,M.METAL,.009,5)
 }
}
const details=[[lamps,light,.151],[turns,turn,.058],[taps,hydrant,.181],[[marker],citySign,0],[[receptacles],bins,0]]
export function streetBlocks(f,g){
 for(const [rows,,r] of details)if(r)for(const [x,z] of rows)bollard(g,f,x,z,r)
 g.rect(f.sub(...marker),0,.061,2.314,.191,.046)
 g.rect(f.sub(...receptacles),0,0,1.633,.776,.044)
}
export function addParkStreet(w,insert){
 for(const row of lamps){
  const q=ash(null).sub(...row)
  w.light?.add(q.x,q.z,3.746,.319)
 }
 for(const [rows,fn] of details)for(const row of rows){
  const q=ash(null).sub(...row)
  insert(q.x,q.z,(b,p,l)=>fn(ash(b).sub(...p),l,fn===light?p:undefined),row,fn===light?4.371:2.568)
 }
}
