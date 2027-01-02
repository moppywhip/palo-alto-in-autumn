// @ts-check
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {ParkedCar} from '../types/parking.js' */
/** @import {RoofRow,RoofFit,RoofFace,MeasuredRoof,HomeTree} from '../types/homes.js' */
import {M,pi,tint} from './palette.js'
import {edge} from './mesh.js'
import {facing} from './porchFrame.js'
import {wall,roof,roofProfile,clearance} from './roof.js'
import {traceEaves} from './roofJunctions.js'
import {sash} from './carpentry.js'
import {garden,gardenWalls} from './coleridgeGarden.js'
import {outbuildings,parkDrive} from './coleridgeDrive.js'
import {axis,porch,porchWalls} from './coleridgePorch.js'

const white=0xf3eee2,trim=0xfffaf0,green=0x22473c,slate=0x65594e
const sashGlass=0x687977,brick=0xa05c41

// In the scan, the five-metre cross ridge terminates on the *back*
// slope. Its extrapolation through the front obscured the easternmost
// arched dormer. Retain the lower western roof and rear cross wing.
/** @type {RoofFit} */
export function coleridgeRoof(row){
 const [cx,cz,V,old,,outline]=row[10],v=V.slice()
 const near=44,peak=30
 const rise=(v[peak*3+2]-v[near*3+2])/(v[peak*3]-v[near*3])
 /** @param {number} u */
 const slope=u=>Math.round(v[near*3+2]+rise*(u-v[near*3]))
 for(const i of [11,12])v[3*i+2]=slope(v[3*i])
 // At the eastern return the ridge drops 1.83 m and steps to the rear
 // by 2.54 m. Join the two levels with the exposed clapboard gable.
 const end=-8825,back=1290,height=Math.round(v[3*peak+2]+.72*(back-v[3*peak]))
 const junction=v.length/3,tip=junction+1,barge=tip+1
 v.push(back,end,height,back,-11779,height,v[3*35],end,slope(v[3*35]))
 v[3*31+1]=end
 v[3*35+1]=end-43
 v[3*35+2]=6534
 v[3*36+2]=6524
 /** @type {RoofFace[]} */
 const faces=[old[0],old[2],old[4],
  [720,0,[25,26,27,28,29,30,31,junction,tip,32,33]],
  [Math.round(rise*1000),0,[30,44,11,12,barge,31]],
  [Math.round((6534-height)*1000/(v[3*35]-back)),0,[junction,35,36,tip]],
  [0,60000,[junction,31,barge,35]],...old.slice(7,11)]
 const drip=outline.filter(i=>i!==34&&i!==21&&i!==10).map(i=>i===31?tip:i)
 drip.splice(drip.indexOf(35),0,barge)
 return [cx,cz,v,faces,traceEaves(row,v,faces),drip]
}

/** Pilasters carry an arched lead roof over each of the three attic lights.
 * @param {Frame} f @param {Detail} l */
function dormer(f,l){
 const spring=8.568,r=.896,n=l===2?18:l?12:7
 f.arch(0,6.979,0,1.746,spring+.873-6.979,white,M.CLAP,n)
 f.arch(0,7.337,.023,.954,spring+.477-7.337,sashGlass,M.WINDOW,n)
 f.ring(0,spring,.068,.475,.475,.082,trim,M.PLANK,n)
 for(const s of [-1,1]){
  // The sloping roof hides the bottom of the cheeks, including
  // the change of pitch beneath the back of the lead cover.
  f.box(.786*s,7.84,-1.047,.156,1.472,2.089,white,M.CLAP)
  f.box(.689*s,7.932,.032,.194,1.419,.149,trim,M.PLANK)
  if(l){
   f.box(.692*s,spring,.071,.281,.096,.18,trim,M.PLANK)
   f.box(.67*s,7.316,.056,.297,.126,.187,trim,M.PLANK)
   f.box(.487*s,7.951,.059,.065,1.27,.084,trim,M.PLANK)
  }
  if(l===2){
   for(const dx of [-.053,0,.053])f.front(.69*s+dx,7.942,.113,.015,1.042,0xcabfa9,M.PLANK)
   f.front(.157*s,7.959,.068,.027,1.241,trim,M.PLANK)
  }
 }
 f.ring(0,spring,.038,.814,.814,.117,trim,M.PLANK,n)
 for(let j=0;j<n;j++){
  const a=j*pi/n,b=(j+1)*pi/n
  /** @param {number} t @param {number} z */
  const p=(t,z)=>f.p(.932*Math.cos(t),spring+r*Math.sin(t),z)
  f.b.quad(p(a,.086),p(b,.086),p(b,-3.196),p(a,-3.196),slate,M.METAL)
 }
 if(l){
  f.ring(0,spring,.099,.884,.877,.051,0x736757,M.METAL,n)
  f.box(0,7.268,.075,1.732,.098,.196,trim,M.PLANK)
  for(const y of [7.372,7.958,spring])f.front(0,y,.076,.966,.055,trim,M.PLANK)
 }
 if(l===2)for(let j=1;j<=5;j++){
  const a=j*pi/6
  f.beam([0,spring,.082],[.474*Math.cos(a),spring+.473*Math.sin(a),.082],.024,.022,trim,M.PLANK)
 }
}

/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y
 * @param {number} h @param {boolean} [shutters] @param {number} [w] */
function light(q,l,x,y,h,shutters=true,w=1.127){
 sash(q,x,y,.018,w,h,1,trim,l,3,sashGlass)
 if(!shutters)return
 const width=w*.439
 for(const s of [-1,1]){
  const u=x+s*(width*.5+w*.5+.107)
  q.box(u,y,.042,width,h+.073,.067,green,M.PLANK)
  if(l===2){
   for(const t of [-1,1])q.front(u,y+t*h*.245,.081,width-.084,h*.44,0x172f2e,M.PLANK)
   for(let j=0;j<16;j++)q.front(u,y+h*((j+.5)/16-.5),.087,width-.093,.03,tint(green,1.22),M.PLANK)
   q.box(u,y,.092,width,.061,.03,green,M.PLANK)
   q.box(u,y-h*.5-.093,.113,.055,.097,.063,0x30322d,M.METAL)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function facade(f,l){
 for(const x of [-5.058,-2.601,2.775,5.317]){
  light(f,l,x,2.131,1.815)
  light(f,l,x,5.115,1.577)
 }
 light(f,l,axis,5.086,1.643)
 for(const s of [-1,1]){
  const x=8.147*s
  f.box(x,3.523,.037,.139,6.281,.153,trim,M.PLANK)
  if(l)f.pipe([x-.167*s,.194,.137],[x-.167*s,6.499,.137],.048,0xdbd4c1,M.METAL)
 }
 f.box(0,6.362,.054,16.39,.219,.17,trim,M.PLANK)
 if(l)f.box(0,6.24,.073,16.387,.042,.169,0xd6cbb5,M.PLANK)
 for(const x of [-5.066,.097,5.316])dormer(f.sub(x,-.924),l)
 porch(f.sub(axis,0),l)
}

/** @param {Frame} f @param {Detail} l */
function stack(f,l){
 f.box(0,6.718,0,1.038,9.898,.741,brick,M.BRICK)
 f.box(0,11.653,0,1.134,.187,.803,tint(brick,1.131),M.BRICK)
 if(!l)return
 f.box(0,11.474,0,1.105,.094,.785,brick,M.BRICK)
 for(const x of [-.246,.246]){
  f.pole(x,0,11.739,.209,.131,0xb07658,M.STONE,.122,8)
  f.pole(x,0,11.94,.062,.139,0x766257,M.METAL,.124,8)
 }
}

/** @param {Batch} b @param {RoofRow} row @param {Detail} l */
export function house(b,row,l){
 const outline=row[4],f=facing(b,row)
 for(let i=0;i<outline.length/2;i++){
  const q=facing(b,row,i),w=edge(outline,i).w
  const knots=roofProfile(row,i,w)
  wall(q,knots,.473,white,M.CLAP,brick)
  q.box(0,.519,.023,w,.095,.084,trim,M.PLANK)
  if(i===row[5])continue
  if(i===0){
   for(const x of [-3.6,-1.117,1.118,3.6]){
    light(q,l,x,2.109,1.781)
    light(q,l,x,5.112,1.563)
   }
  }else if(i===2){
   for(const x of [-1.155,1.155]){
    light(q,l,x,2.115,1.788)
    light(q,l,x,5.15,1.577)
   }
  }else if(w>2.617){
   const n=Math.max(1,Math.floor(w/2.618))
   for(let j=0;j<n;j++){
    const x=w*((j+.5)/n-.5)
    light(q,l,x,2.053,1.394,false)
    if(clearance(knots,x,1.45)>5.983)light(q,l,x,5.043,1.331,false)
   }
  }
 }
 roof(b,row,l,{side:M.CLAP,finish:M.ROOF,shingles:slate,flatColor:0x847467,trim,color:white,chimney:false})
 facade(f,l)
 stack(f.sub(-8.074,-5.28,pi/2),l)
}

export const coleridge=[{
 id:50937,radius:44,
 /** @param {{t?:HomeTree[],surveyHomeCars?:ParkedCar[]}} data
  * @param {RoofRow & {10:MeasuredRoof,11:unknown}} row */
 prepare(data,row){
  row[10]=coleridgeRoof(row)
  row[11]=null
  // The wide Phoenix crown is beneath a much taller deciduous canopy.
  // The survey's tree extraction combined the two on the eastern lawn.
  data.t?.push([206.821,1530.715,7,10.094,4.528,.547,3,0,[7,-4,0,3,-5,3,1],'Phoenix canariensis'])
  parkDrive(data)
 },
 /** @param {Batch} b @param {RoofRow} row @param {Detail} l */
 draw(b,row,l){
  house(b,row,l)
  garden(facing(b,row),l)
 },
 /** @param {Obstacles} nav @param {RoofRow} row */
 walls(nav,row){
  const f=facing(null,row)
  nav.poly(row[4],.087)
  porchWalls(nav,f.sub(axis,0))
  gardenWalls(f,nav)
 },
},...outbuildings]
