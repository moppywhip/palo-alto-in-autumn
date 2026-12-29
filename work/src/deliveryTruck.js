// A cab-over box truck for the grocers' loading bays. Local +X is the
// front, with the origin on the road below the centre of the chassis.
import {pi,cos,sin,M} from './palette.js'
import {plate} from './motors.js'

const enamel=58,glass=59,panel=M.METAL,trim=M.CHROME,P=pi*.5
const steel=0x889093,edge=0xbcbfc0,iron=0x404448,tire=0x202024,black=0x1c2026
const cherry=0xaa2620,amber=0xe58724,white=0xebe9e4,mirror=0x495462

function tireSet(f,l,x,w,dual){
 const r=.412
 f.pipe([x,r,-w],[x,r,w],.099,iron,panel)
 for(let s of [-1,1]){
  const q=f.sub(x,w*s,s<0?pi:0,r),n=l===2?28:l?14:9
  for(let z of dual?[0,-.245]:[0]){
   q.pipe([0,0,z-.207],[0,0,z-.019],r,tire,M.MATTE,r,n)
   q.pipe([0,0,z-.019],[0,0,z],r,tire,M.MATTE,r-.025,n)
  }
  q.disk(0,0,.001,.234,.234,steel,panel,n)
  if(!l)continue
  q.ring(0,0,.003,.224,.224,.017,edge,trim,n,0,pi*2)
  q.ring(0,0,.004,.328,.328,.009,0x343436,M.MATTE,n,0,pi*2)
  for(let i=0;i<6;i++){
   const c=cos(i*pi/3),u=sin(i*pi/3)
   q.disk(.169*c,.169*u,.006,.036,.032,black,panel,8)
   if(l===2)q.disk(.112*c,.112*u,.008,.016,.018,0x4c4a45,panel,6)
  }
  q.pipe([0,0,.008],[0,0,.06],.095,dual?iron:edge,panel,.086,12)
 }
}
function shell(q,l,c){
 // Successive profiles of the cab have bevels at the belt and the
 // eaves. The windscreen leans forward over the engine cover.
 const sections=[
  [.756,-.915,1.041,.989],[1.25,-.944,1.087,1.015],
  [1.465,-.947,1.082,1.018],[1.558,-.944,1.057,.997],
  [2.417,-.888,.805,.962],[2.53,-.854,.717,.934],[2.611,-.766,.661,.841]
 ]
 const corners=([h,a,b,w])=>[[a+.145,h,w],[b-.148,h,w],[b,h,w-.146],[b,h,-w+.146],[b-.148,h,-w],[a+.145,h,-w],[a,h,-w+.138],[a,h,w-.138]].map(p=>q.p(...p))
 let prev=corners(sections[0])
 for(let j=1;j<sections.length;j++){
  let cur=corners(sections[j])
  for(let i=0;i<8;i++){
   const k=(i+1)%8,window=j===4&&i<=4
   q.b.quad(prev[i],prev[k],cur[k],cur[i],window?mirror:c,window?glass:enamel)
  }
  prev=cur
 }
 q.box(-.052,2.589,0,1.449,.046,1.695,c,enamel,31)
 for(let s of [-1,1]){
  const p=q.sub(0,s*1.013,s<0?pi:0)
  p.box(-.01*s,1.119,0,1.453,.661,.023,c,enamel)
  q.beam([-.736,1.459,s*1.003],[-.698,2.515,s*.958],.147,.084,c,enamel)
  q.beam([.946,1.452,s*.985],[.669,2.509,s*.941],.131,.116,c,enamel)
  q.beam([.966,1.524,s*.916],[.726,2.452,s*.866],.071,.051,black,panel)
  q.beam([-.429,1.52,s],[-.39,2.461,s*.965],.053,.038,iron,panel)
  p.box(s*.367,.644,.017,.669,.083,.091,iron,panel)
  if(!l)continue
  p.front(-.418*s,1.355,.022,.221,.077,0x313339,panel)
  p.box(-.418*s,1.371,.029,.181,.036,.018,iron,panel)
  p.box(-.746*s,1.16,.017,.012,.646,.026,iron,panel)
  q.pipe([.794,1.45,s*.969],[.994,1.551,s*1.231],.023,black,panel)
  q.pipe([.978,1.55,s*1.23],[.863,2.182,s*1.176],.023,black,panel)
  q.box(.892,1.894,s*1.244,.124,.414,.186,black,panel)
  q.box(.826,1.896,s*1.244,.014,.35,.144,0x939598,trim)
  q.box(.891,1.614,s*1.25,.115,.121,.161,iron,panel)
  for(let k of [0,1]){
   let z=s*(.217+k*.45)
   q.box(.693,2.54,z,.106,.061,.136,amber,panel)
  }
 }
 const p=q.sub(1.084,0,-P)
 p.box(0,.613,-.015,1.969,.283,.162,0xa1a6a7,panel)
 p.front(0,.959,.014,1.195,.386,black,panel)
 p.front(0,1.276,.017,1.118,.091,iron,panel)
 for(let s of [-1,1]){
  p.front(.724*s,.966,.022,.206,.311,0xd3dde0,trim)
  p.front(.848*s,.977,.025,.068,.307,amber,panel)
  p.front(.784*s,.597,.068,.232,.113,black,panel)
 }
 if(!l)return
 for(let j=0;j<4;j++)p.front(0,.837+j*.085,.026,1.136,.033,edge,trim)
 p.front(0,.922,.029,.246,.065,c,enamel)
 p.front(0,.62,.078,.321,.152,white,M.SIGN,plate(9))
 for(let s of [-1,1]){
  p.beam([s*.354,1.476,.001],[s*.153,1.641,-.031],.017,.018,black,panel)
  p.beam([s*.064,1.61,-.014],[s*.717,1.637,-.015],.024,.018,iron,panel)
 }
}

function loadingGate(q,l,id){
 q.box(0,2.178,0,2.357,2.237,.08,iron,panel)
 q.box(0,2.171,.055,2.164,2.065,.039,0xbebfb9,panel)
 q.box(0,1.089,.139,2.411,.139,.317,steel,panel)
 q.box(0,.597,.154,2.358,.214,.159,iron,panel)
 q.box(0,.421,.189,2.192,.116,.187,steel,panel)
 for(let s of [-1,1]){
  q.box(s*.824,.682,.086,.169,.836,.176,iron,panel)
  q.box(s*.919,.528,.241,.387,.036,.025,white,panel)
  q.box(s*1.13,2.19,.085,.079,2.238,.074,edge,panel)
  q.disk(.696*s,.621,.235,.072,.072,cherry,panel)
  q.disk(.511*s,.621,.235,.071,.071,cherry,panel)
 }
 if(!l)return
 for(let j=0;j<7;j++)q.box(0,1.313+j*.263,.078,2.154,.013,.014,steel,panel)
 q.front(0,.618,.245,.312,.157,white,M.SIGN,plate(id))
 for(let s of [-1,1]){
  q.box(s*.975,2.746,.103,.026,.392,.043,iron,panel)
  for(let i of [-1,1])q.box(.975*s,2.744+i*.167,.097,.116,.047,.046,steel,panel)
  for(let j=0;j<6;j++)q.box(.867*s,1.388+j*.264,.088,.079,.119,.036,steel,panel)
 }
 q.box(0,1.427,.136,.354,.053,.066,iron,panel)
 q.box(-.136,1.316,.144,.043,.216,.026,black,panel)
 for(let i=-1;i<=1;i++)q.box(.197*i,3.284,.085,.114,.057,.043,cherry,panel)
}
export function deliveryTruck(f,id,l){
 const length=id===3?6.615:7.774,x=length*.5,body=length-2.208,o=-1.091
 const front=x-1.584,rear=-x+1.751
 f.box(0,.73,0,length-.407,.37,1.532,iron,panel)
 f.box(0,.467,0,1.271,.538,1.74,steel,panel)
 f.box(o,2.187,0,body,2.269,2.318,white,panel)
 for(let s of [-1,1]){
  let q=f.sub(o,s*1.158,s<0?pi:0)
  q.box(0,1.102,0,body,.224,.063,steel,panel)
  q.box(0,3.269,0,body,.119,.08,edge,panel)
  for(let t of [-1,1])q.box(t*(body*.5-.039),2.191,0,.101,2.245,.077,edge,panel)
  f.box(rear-0.491,.547,s*.914,.06,.672,.484,black,M.MATTE)
  if(!l)continue
  q.front(0,1.09,.033,body-.263,.042,white,panel)
  for(let i=0;i<8;i++){
   let v=(i/8-.425)*body
   if(i%2===0)q.front(v,1.09,.036,.289,.044,cherry,panel)
   if(i===7||!i)q.box(v,3.28,.037,.091,.044,.023,amber,panel)
   if(l===2)for(let j=0;j<7;j++)q.disk(v,1.319+j*.295,.005,.008,.008,steel,panel,5)
  }
  for(let i of [0,1])f.box(.411-i*.918,.512,s*.875,.053,.499,.044,iron,panel)
  f.box(x-.675,.618,s*.867,1.032,.218,.334,steel,panel)
 }
 const nose=f.sub(x-1.211,0)
 shell(nose,l,id===3?0xe1e7ed:0xf8f4ee)
 tireSet(f,l,front,1.012,false)
 tireSet(f,l,rear,1.132,true)
 loadingGate(f.sub(-x+.026,0,P),l,id)
}
