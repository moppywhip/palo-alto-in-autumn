// 1024 Ramona. The shed dormer spans most of the rear slope. The gable
// over the front porch is much narrower, with three undivided sashes.
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash} from './carpentry.js'
import {sconce,downspout} from './woodwork.js'
import {pots} from './garden.js'
import {bay,privet,yew,laurel} from './palySouthGarden.js'
import {panelDoor,stack} from './palySouthShell.js'
import {solarArray} from './emersonSouth.js'
import {lot} from './ramonaAddisonLot.js'
import {ramonaAddisonRoofs} from './ramonaAddisonRoofs.js'
import {sillBand,knee,shoulders,meter,rails} from './ramonaAddisonWood.js'

const base=.887,landing=.397,service=-1.254
const color=0x514c49,soffit=0x554835,roof=0x6c685e,smoke=0x8b9999
const cream=0xe7e7d9,rim=0x94866d,post=0x6e604c

function dormers(b,l){
 const q=new Frame(b,64.98,758.29,-.0049)
 const g=q.sub(6.986,-.067,-pi/2)
 sash(g,.019,5.466,.017,3.414,1.268,3,cream,l,0,smoke,false)
 g.box(.019,4.728,.082,3.691,.095,.238,cream,M.PLANK)
 for(const s of [-1,1]){
  const slope=s>0?.415:.394,d=3.025,peak=7.273
  // The short open gable projects beyond the face of the dormer.
  g.beam([0,peak-.044,.306],[d*s,peak-slope*d-.044,.306],.098,.721,roof,M.ROOF)
  g.beam([0,peak-.107,.669],[d*s,peak-slope*d-.107,.669],.163,.112,soffit,M.PLANK)
  if(l)for(const u of [.128,1.204,2.369]){
   const y=peak-slope*u-.207
   g.box(u*s,y,.334,.135,.167,.821,tint(rim,1.076),M.PLANK)
   if(l===2)g.front(u*s,y,.747,.137,.173,0xc8bfa9,M.PLANK)
  }
  if(l)for(let j=1;j<=5;j++){
   const z=.481-j*.583
   g.box(2.714*s,6.076,z,.402,.103,.112,rim,M.PLANK)
  }
 }
 const a=q.sub(-3.694,.074,pi/2)
 for(const [x,w,n] of [[-3.041,1.876,2],[-.687,1.254,2],[1.201,.801,1],[3.189,1.734,2]]){
  sash(a,x,5.193,.023,w,1.014,n,cream,l,1,smoke,false)
 }
 sillBand(a,4.535,rim,l,9.064)
 // The gutter descends slightly to the south with the shed roof.
 a.beam([-4.531,6.188,.065],[4.617,6.031,.065],.131,.178,soffit,M.PLANK)
 if(l){
  for(const s of [-1,1])a.box(4.502*s,5.252,.031,.119,1.629,.085,post,M.PLANK)
  a.beam([-4.531,6.203,.156],[4.617,6.049,.156],.076,.077,0x928c79,M.METAL)
 }
 // Independent racks, set to the two measured pitches and kept back
 // from the dormer flashings and flue.
 solarArray(q,[-3.486,6.421,-3.719],[.891,.1827,0],[0,-.0262,1.541],2,4,l)
 solarArray(q,[2.775,7.292,.221],[1.494,-.0045,0],[0,-.373,.947],2,2,l)
 stack(q,-.442,-3.681,7.891,.578,.491,0x8e7767,l,M.BRICK,6.234)
 if(!l)return
 for(const [x,z,y] of [[-1.228,.553,6.712],[-1.162,2.884,6.692]]){
  q.box(x,y+.032,z,.634,.297,.647,0xbfb7a3,M.METAL)
  q.box(x,y+.203,z,.773,.077,.784,0xc7ccc5,M.GLASS)
 }
 for(const [x,z] of [[4.886,3.451],[4.524,3.449],[5.632,4.833]]){
  const y=8.081-.571*x-.009*z
  q.pole(x,z,y-.061,.418,.063,0x8d8d84,M.METAL,.063,7)
  q.pole(x,z,y+.339,.091,.119,0xb9b5a6,M.METAL,.082,7)
 }
}

function picture(f,x,l){
 const g=f.sub(x,.019)
 for(const [u,w] of [[-1.077,.451],[0,1.438],[1.077,.451]]){
  sash(g,u,2.004,.023,w,1.207,1,cream,l,0,smoke,false)
  sash(g,u,2.917,.026,w,.417,1,cream,l,0,0x6d8586,false)
 }
 g.box(0,1.309,.096,2.898,.116,.293,cream,M.PLANK)
 g.box(0,3.207,.071,2.834,.122,.143,cream,M.PLANK)
 for(const s of [-1,1])g.box(.782*s,2.244,.089,.133,1.84,.141,cream,M.PLANK)
}

function face(f,l){
 const {w,h,d,door:q}=f.porch
 shoulders(f,.668,color,soffit,l)
 panelDoor(q,-.663,base,1.076,2.179,0x81472d,cream,l,3)
 sash(q,1.181,2.198,.012,1.446,1.332,2,cream,l,1,smoke)
 sconce(q,.149,2.597,.019,l)
 picture(f,3.941,l)
 picture(f,-4.846,l)
 const edge=q.sub(landing,0)
 for(const s of [-1,1]){
  const v=s*(w/2-.058),x=landing+s*1.061
  q.box((v+x)*.5,base+.764,d-.097,Math.abs(v-x),.079,.094,post,M.PLANK)
  q.box(x,base+.372,d-.097,.086,.852,.086,post,M.PLANK)
  q.box(v,h-.823,d-.039,.095,1.587,.117,post,M.PLANK)
 }
 for(const [x,v] of [[-4.853,3.184],[3.922,5.032]]){
  sillBand(f,1.21,rim,l,v,x)
  sillBand(f,base,soffit,l,v,x)
 }
 if(!l)return
 for(const s of [-1,1]){
  const x=s*1.063
  edge.pipe([x,base+.762,d-.098],[x,.949,d+1.329],.021,post,M.IRON,.021,7)
  edge.pole(x,d+1.289,.119,.837,.023,post,M.IRON,.024,7)
 }
 pots(q,-1.361,1.12,rng(1024),l,.721,0xd59763,base)
 q.flat(-.66,base+.006,.465,.947,.563,0x765b41,M.FABRIC)
}

function lane(F,l){
 const f=F[2],q=f.sub(service,0)
 panelDoor(q,0,base,1.005,2.084,0x557471,cream,l,3)
 rails(q,1.719,1.319,base,5,.302,.824,l,post)
 sash(f,-3.038,2.133,.012,1.705,1.579,2,cream,l,3,smoke)
 sash(f,.689,2.423,.021,.931,1.056,1,cream,l,3,smoke)
 sash(f,2.937,2.233,.03,2.051,1.353,3,cream,l,3,smoke)
 sash(F[3],.334,2.117,.03,1.188,1.031,2,cream,l,2,smoke)
 sash(F[4],.14,1.967,.018,2.189,1.225,3,cream,l,2,smoke)
 meter(F[4],-1.374,l)
 q.beam([0,3.611,.009],[0,3.335,1.665],.135,2.672,roof,M.ROOF)
 q.box(0,3.237,1.618,2.734,.163,.09,rim,M.PLANK)
 for(const s of [-1,1])knee(q,s*1.082,3.342,.025,1.566,rim,l,.869)
 if(l){
  sconce(q,.883,2.669,.018,l)
  q.box(0,3.245,1.697,2.817,.096,.082,0x928b7b,M.METAL)
  q.flat(0,base+.006,.536,1.192,.571,0x594333,M.FABRIC)
  pots(f,1.188,.589,rng(1502),l,1.121,0xe4984f)
 }
 for(const wall of [F[2],F[3],F[4]])sillBand(wall,base,rim,l)
}

function details(F,l,b){
 dormers(b,l)
 face(F[0],l)
 lane(F,l)
 for(const [i,x,marks] of [[1,-.147,[-4.193,-1.967,.413,2.972,4.592]],
                           [5,1.164,[-5.482,-3.388,-.258,2.907,5.464]]]){
  const f=F[i]
  sash(f,x,5.377,.023,2.682,1.386,3,cream,l,1,smoke)
  for(const [j,u] of marks.entries()){
   const single=j===1||j===3
   sash(f,u,single?2.347:2.073,.026,single?.841:1.684,single?.915:1.373,single?1:2,cream,l,2,smoke)
  }
  sillBand(f,base,rim,l)
  sillBand(f,3.744,post,l,i===1?f.w:10.63,i===1?0:1.908)
  if(l)knee(f,x,6.979,.012,.539,soffit,l,.631)
 }
 for(const [f,x,h] of [[F[0],6.138,3.62],[F[2],-4.314,3.617],[F[4],1.621,2.706]]){
  downspout(f,x,.015,h,post,l,.473)
 }
}

function grounds(p,F){
 const {door,w,d}=F[0].porch,q=door.sub(landing,0)
 const foot=p.steps(q,base,d+.116,2.218,5,0xb3a285,M.CONCRETE,w,-landing,.306)
 p.walk(foot,1.962,0xbaad98,M.CONCRETE,758.918,1.646)
 for(const s of [-1,1])p.post(q,s*1.065,d,.083)
 const b=F[2].sub(service,0)
 p.steps(b,base,1.319,1.719,5,0x8a7151,M.PLANK,2.344,0,.302)
 p.patch([54.049,753.263,58.223,753.839,58.212,756.423,54.063,756.893],.129,0xb4a593,M.GRAVEL)
 p.rail(54.127,766.45,73.099,766.45,1.845,'boards',0x7c5840)
 p.hedge(57.814,765.878,70.475,765.861,2.244,1.173,laurel)
 p.border(55.088,759.523,56.991,759.072,.803,1.311,privet,0xf3bd84)
 p.border(55.307,753.018,59.171,752.671,.686,1.122,bay,0xf2bd7f)
 p.plant(59.046,757.781,.821,1.191,privet)
 p.hedge(72.473,750.628,76.909,750.671,1.578,1.117,bay)
 p.hedge(76.638,751.329,76.678,757.421,1.149,1.009,privet)
 p.hedge(76.647,760.187,76.628,765.814,1.201,1.113,laurel)
 p.hedge(75.771,757.267,72.889,757.113,1.156,.796,privet)
 p.hedge(75.612,760.382,72.751,760.318,1.221,.872,laurel)
 p.border(73.511,752.223,73.392,756.489,1.014,1.452,bay,0xe3be7b)
 p.border(75.359,757.36,73.944,757.37,.512,.726,privet,0xaea0cd)
 p.border(75.514,760.095,73.868,760.012,.706,.701,laurel,0xebd0a5)
 p.border(73.782,761.345,73.611,765.448,1.119,1.398,privet,0xf0e4c0)
 p.plant(75.144,763.731,1.033,2.869,yew)
 p.tree(75.127,751.796,4.582,1.416,0xaaa543)
 p.tree(74.93,765.236,4.185,1.034,bay)
}

export const twentyFour=lot(50562,ramonaAddisonRoofs[50562],
 {base,color,trim:soffit,shingles:roof,side:M.SHAKE,foundation:0x85735e},grounds,details)
