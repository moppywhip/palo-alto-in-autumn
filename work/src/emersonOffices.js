// Office entrances facing Emerson, one on either side of the fitness
// studio. Glass, timber frames and the desks behind are separate meshes.
import {Frame} from './mesh.js'
import {pi,sin,cos,rng,M} from './palette.js'
import {silver,paper,iron} from './millwork.js'
import {sign} from './atlas.js'
import {glazing,room,entry} from './display.js'
import {chair} from './props.js'
import {bush} from './garden.js'

const white=0xeceae3,alloy=0x878c89,wire=0x292e31,ply=0xc69663,walnut=0x65422f
const zones=[
 ['825 Emerson',8.92,474.0374,1.592,3.505,8.106,3.13],
 ['839 Emerson',9.98,504.48,1.56007,3.612,6.807,3.36]
]
export const officeLamps=zones.map(([name,x,z,a,half,depth,ceiling],i)=>{
 const y=.16,lights=[],q=new Frame(null,x,z,a)
 for(let [u,d] of i?[[1.941,1.226],[-1.752,3.034],[1.518,5.463],[-2.409,5.444]]:
 [[-.528,1.672],[-2.018,4.24],[1.95,4.24],[-1.49,6.922],[2.124,6.883]])
  lights.push([...q.p(u,ceiling-.321,-d),3.903,.761,i?0xffe6bd:0xf4f4e6])
 return {x,y,z,a,name,half,depth,ceiling,lights}
})

function documents(f,l,seed){
 const R=rng(seed)
 for(let j=0;j<5;j++){
  let p=f.sub(.039*sin(j+seed),.024*j-.07,R.b(-.343,.534),j*.003)
  p.box(0,0,0,.281,.003,.213,paper,M.MATTE)
  if(l===2&&j===4){
   p.flat(.081,.0025,-.063,.091,.041,0x697079)
   for(let i=0;i<8;i++)p.flat(-.036,.0026,-.073+i*.018,R.b(.119,.174),.005,0x999f9d)
  }
 }
}
function monitor(q,l){
 q.box(0,.033,.003,.256,.028,.211,alloy,M.METAL)
 q.box(0,.196,-.059,.059,.344,.063,alloy,M.METAL)
 q.box(0,.389,-.012,.629,.36,.041,wire,M.METAL)
 q.front(0,.389,.011,.606,.337,0x434d56,M.GLASS)
 q.box(.003,.027,.294,.389,.031,.119,wire,M.METAL)
 if(l!==2)return
 for(let i=0;i<5;i++)q.box(.004,.045,.247+i*.023,.367,.009,.018,0x51524d,M.METAL)
 q.ball(.278,.036,.279,.028,white,M.MATTE,.017,.041,7)
}
function light(p,w,h,l){
 p.box(0,h,0,w,.101,.309,0xc8c8bf,M.METAL)
 p.box(0,h-.051,0,w-.068,.027,.224,0xfff9dc,M.GLOW)
 if(l)for(let j of [-1,1])p.box(.403*j*w,h+.137,0,.009,.25,.009,alloy,M.METAL)
}
function drawingDesk(q,l){
 q.box(0,.758,0,1.934,.079,.854,ply,M.PLANK)
 q.box(-.671,.369,.039,.48,.731,.693,0xa9adb1,M.METAL)
 for(let t of [-1,1])q.box(.811,.358,t*.337,.058,.711,.056,wire,M.METAL)
 if(!l)return
 for(let i=0;i<3;i++){
  q.box(-.669,.167+i*.212,.395,.454,.201,.04,0xc7c8c2,M.METAL)
  q.box(-.669,.213+i*.212,.431,.206,.023,.047,alloy,M.METAL)
 }
 monitor(q.sub(.127,-.206,0,.796),l)
 documents(q.sub(-.529,.013,.16,.799),l,q.z)
 chair(q.sub(.172,.737,pi+.18),l,0x414846,alloy)
}
// A small tilting marble maze built around the linkage shown on
// Function's Labyrinth project page. The exhibit location is imagined.
function labyrinth(q,l){
 q.box(0,.196,0,1.438,.381,.768,0x444c52,M.METAL)
 for(let s of [-1,1])for(let d of [-1,1]){
  q.box(.63*s,.523,d*.316,.057,.412,.057,wire,M.METAL)
  if(l)q.pipe([d*.419,.343,s*.245],[d*.582,.674,s*.312],.027,silver,M.CHROME)
 }
 q.box(0,.758,0,1.477,.086,.776,0xdebc88,M.PLANK)
 if(!l)return
 for(let d of [-1,1]){
  q.box(d*.713,.841,0,.035,.093,.754,ply,M.PLANK)
  q.box(0,.843,d*.363,1.435,.087,.029,ply,M.PLANK)
 }
 for(let [x,z,w,d] of [[-.348,.222,.414,.02],[.272,.222,.419,.02],[.41,.048,.02,.351],[-.288,.12,.02,.193],[-.041,.014,.512,.02],[.211,-.089,.02,.222],[-.19,-.185,.507,.02],[-.468,-.174,.02,.303],[.557,-.26,.251,.02]])
  q.box(x,.842,z,w,.088,d,ply,M.PLANK)
 q.ball(.328,.858,.113,.056,silver,M.CHROME,.056,.056,9)
 for(let [x,z] of [[-.16,.103],[.497,-.15],[-.299,-.293],[.312,-.281],[-.564,.218]])
  q.pole(x,z,.801,.003,.053,0x62402d,M.STONE,.052,9)
}

export function functionOffice(q,W,l){
 const stucco=0xd2c8b3,c=0x666a68
 q.box(0,2.916,-.071,W+.032,.361,.198,stucco,M.STUCCO)
 q.box(-3.367,1.362,-.062,.626,2.779,.202,stucco,M.STUCCO)
 q.box(2.315,1.394,-.057,2.684,2.831,.199,stucco,M.STUCCO)
 q.box(2.355,2.063,.092,2.642,4.234,.299,stucco,M.STUCCO)
 q.box(-.889,3.686,.379,5.374,.189,1.159,0x555953,M.METAL)
 q.box(-.889,3.575,.996,5.423,.054,.079,iron,M.METAL)
 for(let x of [-3.051,.99])q.box(x,1.469,.083,.109,2.675,.249,c,M.METAL)
 glazing(q,-.492,2.962,.242,2.771,3,silver,l,.136,2.423,.052,.428)
 entry(q,-2.524,.121,1.063,2.771,silver,l,'825',false,2.421)
 q.box(-.491,.129,.071,3.046,.254,.219,0x817d74,M.AGGREGATE)
 room(q,7.026,3.13,8.106,0xc9c7bb,0xaaa9a4,0xcbcac0)
 const p=q.sub(0,0,0,.16)
 labyrinth(p.sub(-.684,-1.675,-.058),l)
 for(let s of [-1,1]){
  drawingDesk(p.sub(s*2.42,-4.419,s*pi/2),l)
  drawingDesk(p.sub(s*2.42,-6.64,s*pi/2),l)
  const t=p.sub(.114*s,-7.811)
  t.box(s*.682,1.157,0,1.547,2.296,.312,0xa9b6b6,M.METAL)
  for(let j=0;j<4;j++)t.box(s*(.116+j*.379),1.141,.164,.342,2.243,.071,0xc7cdca,M.METAL)
 }
 if(!l)return
 for(let [x,y,z] of officeLamps[0].lights){
  const d=x-q.x,a=z-q.z
  light(p.sub(q.u*d+q.v*a,q.u*a-q.v*d),1.591,2.741,l)
 }
 sign(q,-.747,1.721,.143,1.642,.313,'function',white,'Sans',720,0)
 const rack=p.sub(3.222,-1.619,pi/2)
 for(let t of [-1,1])rack.box(t*1.22,1.171,0,.058,2.33,.493,wire,M.METAL)
 for(let j=0;j<5;j++){
  rack.box(0,.277+j*.484,0,2.452,.043,.491,ply,M.PLANK)
  for(let k=-2;k<=2;k++){
   let x=k*.419,y=.31+j*.484
   if((j+3*k)%5===0){
    rack.pole(x,-.001,y,.177,.069,alloy,M.METAL,.066,9)
    rack.pole(x,-.001,y+.136,.118,.107,silver,M.CHROME,.121,12)
   }else{
    rack.box(x,y+.094,0,.383,.211,.359,j===0?0x637075:0x849baa,M.METAL)
    rack.box(x,y+.096,.182,.144,.053,.011,paper)
   }
  }
 }
 for(let x of [-3.066,-1.023,.843])q.pole(x,.761,3.535,.068,.119,0xe7d2b7,M.GLOW)
}

export function entrance839(q,w,l,green){
 const frame=0x463a30
 q.box(0,3.617,-.107,w+.014,1.407,.217,green,M.SPLITFACE)
 for(let [a,b,h] of [[-w*.5,-2.823,2.921],[-2.823,.871,1.468],[.871,1.244,2.921],[3.028,w*.5,2.921]])
  q.box((a+b)*.5,h*.5,-.107,b-a,h,.217,green,M.SPLITFACE)
 q.box(2.136,2.857,-.109,1.798,.144,.214,green,M.SPLITFACE)
 glazing(q,-.976,3.694,1.481,2.923,4,frame,l,-.044,0,.058,.57)
 q.box(-.976,1.464,.065,3.813,.123,.211,0x5d6b5e,M.METAL)
 entry(q,2.136,-.046,1.784,2.795,walnut,l,'',true,2.431)
 for(let s of [-1,1]){
  q.box(2.136+s*.44,.413,-.029,.827,.497,.104,walnut,M.PLANK)
  q.box(2.136+s*.44,.406,.038,.702,.359,.038,0x553625,M.PLANK)
 }
 room(q,7.217,3.364,6.808,0xbab6a8,0x715544,0xe3decf)
 const p=q.sub(0,0,0,.16)
 p.box(-.87,.372,-2.532,3.288,.68,.479,0x50392a,M.PLANK)
 p.box(-.87,.758,-2.532,3.39,.065,.622,0x91836a,M.STONE)
 if(l){
  monitor(p.sub(.18,-2.527,pi-.143,.791),l)
  documents(p.sub(-1.073,-2.576,.184,.797),l,q.x)
 }
 p.box(-1.321,.576,-4.698,4.454,1.114,.198,green,M.FABRIC)
 for(let t of [-1,1])drawingDesk(p.sub(-1.348+t*1.136,-5.276),l)
 if(!l)return
 for(let [x,y,z] of officeLamps[1].lights){
  const d=x-q.x,a=z-q.z
  light(p.sub(q.u*d+q.v*a,q.u*a-q.v*d),1.311,2.963,l)
 }
 const plant=p.sub(-2.312,-2.51)
 plant.pole(0,0,.79,.258,.095,0x888069,M.GLAZE,.168,11)
 bush(plant,0,1.053,0,.186,.442,0x476240,rng(839),l)
 const rug=p.sub(1.434,-3.775)
 rug.flat(0,.007,0,3.099,3.436,0x8f5b49,M.FABRIC)
 for(let s of [-1,1]){
  chair(rug.sub(.91*s,-.41,s*pi/2+.247*s),l,0x626851,walnut)
  rug.box(1.453*s,.011,0,.062,.005,3.317,0xc09269,M.FABRIC)
 }
 rug.box(0,.423,-.418,.688,.058,1.188,walnut,M.PLANK)
 for(let i of [-1,1])for(let j of [-1,1])rug.box(.27*i,.203,-.418+.521*j,.046,.39,.046,walnut,M.PLANK)
 documents(rug.sub(.039,-.352,0,.458),l,839)
 for(let i=0;i<18;i++){
  const t=p.sub(2.066+.063*i,-6.742)
  t.box(0,1.402,0,.029,2.806,.072,0x806348,M.PLANK)
 }
}
