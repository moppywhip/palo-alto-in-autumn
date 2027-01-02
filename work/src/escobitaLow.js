// @ts-check
// South of the new two-story house the roof is low enough for the brick
// chimney and the shallow gravel pitches to be the main silhouette.
// The broad lawn carries neither a fence nor a walk to the sidewalk.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @import {Drive,DriveSite} from '../types/approaches.js' */
/** @import {HomeTree} from '../types/homes.js' */
/** @import {ParkedCar} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
import {inside} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {connection} from './aprons.js'
import {ring,facet,skirt} from './willowApproachCraft.js'
import {walls as shell} from './bryantNeighborsRoof.js'
import {escobitaStreet} from './escobitaYards.js'
import {registerYard} from './stoops.js'
import {screen} from './southgateScreens.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {paint,specs} from './motors.js'
import {bush,tuft} from './garden.js'

const stone=0xbcae99,pale=0xc9c0aa,cedar=0x786a55,steel=0x414336,
 brick=0x9b5c46,cream=0xd9d4c2,paving=0xb8b4a9,shale=0x71685b
/** @template {Batch|null} B @param {B} b */
export const lowFace=b=>escobitaStreet(b).sub(43.65,7.133,pi)
const main=[-4.125,0,4.125,0,4.125,-3.301,5.479,-3.301,
 5.479,-9.835,-.503,-9.835,-.503,-5.662,-4.125,-5.662]
const store=[-9.648,-3.981,-9.469,-3.981,-9.469,-9.988,
 -4.896,-9.988,-4.896,-12.986,-9.648,-12.986]
const car=lowFace(null).sub(-6.987,-6.452,-pi/2+.013)
const leaf=1.672
/** @satisfies {Drive} */
const drive=[-7.126,9.988,3.346,[11.104,7.853,0,8.226]]
const driveY=.134
const path=[
 [-4.928,1.098,2.467,2.116,.144],
 [.809,.673,2.523,1.098,.245],
 [.73,-.057,2.602,.673,.358]
]

/** @param {number} _x @param {number} z */
const slope=(_x,z)=>2.814-.0913*z
/** @param {number} x @param {number} z */
const wing=(x,z)=>2.861-.042*x+.012*(z+5.66)
const top=[-4.581,.589,.163,.589,.163,1.271,2.241,1.271,2.241,.421,4.772,.421,
 4.772,-5.085,.021,-5.085,.021,-6.061,-4.581,-6.061]
const rear=[-.875,-4.565,4.761,-4.565,4.761,-2.946,5.841,-2.946,5.841,-10.242,-.875,-10.242]
const carport=[-9.953,-3.509,-4.069,-3.509,-4.069,-10.173,-4.393,-10.173,-4.393,-13.321,-9.953,-13.321]

/** @param {Frame} f @param {Detail} l */
function roof(f,l){
 // Heights from the return medians. The wide front falls toward the
 // street. The back wing falls the other way across the property.
 for(const [plan,grade] of /** @type {[Outline,typeof slope][]} */ ([
  [top,slope],[rear,wing],[carport,()=>2.558]
 ])){
  facet(f,plan,grade,0xa29a89,M.GRAVEL,.147,stone)
  skirt(f,plan,grade,.202,pale,M.PLANK)
  if(l)skirt(f,plan,(x,z)=>grade(x,z)+.026,.025,shale,M.METAL)
 }
 // Tall narrow stack on the drive side and the cap just over the lip.
 f.box(-4.409,2.136,-2.302,.639,4.108,1.471,brick,M.BRICK)
 f.box(-4.409,4.223,-2.302,.736,.076,1.574,0x978472,M.STONE)
 f.box(-4.409,4.316,-2.302,.407,.117,.771,0x403931,M.IRON)
 f.box(-4.409,4.414,-2.302,.497,.085,.862,0x706459,M.METAL)
 if(!l)return
 for(const [x,z] of [[3.02,-3.906],[1.336,-7.51],[-1.157,-4.395]]){
  const y=x===1.336?wing(x,z):slope(x,z)
  f.pole(x,z,y-.031,.352,.082,0x857e71,M.METAL)
  f.pole(x,z,y+.303,.098,.112,0x676253,M.METAL,.054,7)
 }
}

/** @param {Frame} f @param {Detail} l */
function house(f,l){
 const finish={color:stone,material:M.STUCCO,skirt:.266,foundation:0x827968}
 const heights=[]
 for(let i=0;i<main.length;i+=2){
  const j=(i+2)%main.length
  const h=i>=4&&i<=12?wing:slope
  heights.push([h(main[i],main[i+1])-.066,h(main[j],main[j+1])-.066])
 }
 shell(f,main,heights,finish)
 shell(f,store,2.491,finish)
 // The roof drops half a metre at the rear edge of the taller room.
 for(const [a,b,c,d] of [[.021,-5.085,4.125,-5.085],[.021,-6.061,.021,-5.085],
  [-4.224,-6.061,.021,-6.061]]){
  const y1=wing(a,b)-.074,y2=wing(c,d)-.074
  f.b.quad(f.p(c,y2,d),f.p(a,y1,b),f.p(a,slope(a,b)-.074,b),f.p(c,slope(c,d)-.074,d),pale,M.CLAP)
 }
 // Front picture window between a pair of narrower casements and a
 // deep white apron under the sill. The front screen is set back in
 // the shadow of the little extension to the eave.
 const bay=f.sub(-1.625,.015)
 sash(bay,0,1.531,.003,2.111,1.404,1,steel,l,0,0x808782,false)
 bay.front(0,1.587,.072,2.026,1.249,0xcac6b6,M.BLINDS)
 for(const s of [-1,1])sash(bay,1.318*s,1.531,.003,.372,1.404,1,steel,l,3,0x6c7672,false)
 bay.box(0,.671,.141,3.318,.231,.372,cream,M.PLANK)
 bay.box(0,.801,.146,3.41,.058,.418,shale,M.STONE)
 bay.box(0,.558,.142,3.313,.061,.361,cedar,M.PLANK)
 f.box(leaf,1.407,.046,1.195,2.15,.127,cedar,M.PLANK)
 f.front(leaf,1.425,.115,1.008,2.017,0x48483e,M.MATTE)
 f.front(leaf,1.428,.139,.947,1.946,0x677163,M.FENCE,[0,0,.798,.913])
 if(l){
  for(const s of [-1,1])f.box(leaf+s*.479,1.43,.151,.044,2.007,.048,steel,M.METAL)
  for(const y of [.44,1.293,2.407])f.box(leaf,y,.151,.976,.052,.051,steel,M.METAL)
  f.box(leaf+.391,1.353,.206,.069,.169,.08,0xb09d71,M.METAL)
  f.flat(leaf,.369,.394,.903,.461,0x5a4839,M.FABRIC)
  sconce(f,.716,2.063,.084,l)
  f.box(-3.671,1.241,.071,.256,1.906,.179,pale,M.STUCCO)
 }
 // The front room continues above the lower roof for one short return.
 const a=4.125,b=-3.301,c=-5.085
 f.b.quad(f.p(a,2.532,b),f.p(a,2.532,c),f.p(a,slope(a,c)-.064,c),f.p(a,slope(a,b)-.064,b),stone,M.STUCCO)
 const right=f.sub(5.479,0,-pi/2)
 const back=f.sub(0,-9.835,pi)
 sash(right,5.454,1.532,.015,1.82,1.156,2,steel,l,1)
 sash(right,7.99,1.589,.015,1.723,1.123,2,steel,l,1)
 sash(back,-3.318,1.5,.009,2.126,1.327,2,steel,l,1)
 sash(back,-.851,1.57,.009,1.837,1.229,2,steel,l,1)
 const passage=f.sub(0,-5.662,pi)
 sash(passage,2.497,1.72,.015,1.795,1.162,2,steel,l,1)
 if(l){
  downspout(f,-4.021,.01,2.652,0x9b9180,l,.52)
  downspout(back,-5.317,.03,2.353,0x9b9180,l,.339)
  const rearStore=f.sub(0,-12.986,pi)
  downspout(rearStore,9.519,0,2.438,0x988775,l,.282)
  for(const x of [5.616,8.73]){
   rearStore.box(x,.481,.052,.53,.236,.118,0x6e6255,M.METAL)
   for(let i=-2;i<=2;i++)rearStore.box(x,.481+i*.041,.12,.464,.018,.04,0x928674,M.METAL)
  }
 }
 roof(f,l)
}

// No wall across the carport. One pad curls past the street tree, then
// widens to run under the roof. A short path branches off in front of
// the sill. There is one drop to the pavement at the curb.
const posts=[[-9.486,-3.973],[-4.794,-3.973],[-4.794,-7.416]]
function driveway(){
 const [a,,,b]=drive[3]
 const apron=a-(connection(drive)??a-b)
 const half=drive[2]*.5
 return [-9.468,-9.99,-9.468,-4.023,-8.441,-.817,-8.209,2.233,drive[0]-half,apron,
  drive[0]+half,apron,-4.808,2.233,-4.841,-.817,-4.896,-3.984,-4.896,-9.99]
}

/** @param {Frame|Frame<null>} f @param {Detail} l @param {Obstacles|null} nav */
function fence(f,l,nav){
 const r=rng(6317)
 screen(f,l,nav,r,-11.032,6.975,-11.032,-24.691,1.786,cedar)
 screen(f,l,nav,r,-11.032,-24.691,6.939,-24.691,1.792,0x846449)
 screen(f,l,nav,r,5.445,-8.556,6.966,-8.556,1.512,cedar,[.278,.987])
}

/** @param {Frame} f @param {Detail} l */
function court(f,l){
 fence(f,l,null)
 f.b.poly([ring(f,driveway())],driveY,paving,M.CONCRETE)
 for(const [a,b,c,d,h] of path)f.box((a+c)/2,(h+.093)/2,(b+d)/2,c-a,h-.093,d-b,paving,M.CONCRETE)
 for(const [x,z]of posts)f.box(x,1.28,z,.161,2.386,.157,pale,M.PLANK)
 // Enclosed storage behind the open bay.
 f.box(-6.233,1.213,-9.954,1.05,2.217,.098,cedar,M.PLANK)
 if(l){
  f.front(-6.233,1.221,-9.892,.874,2.113,0x675947,M.PLANK)
  f.box(-5.912,1.123,-9.836,.064,.104,.093,0x6a5951,M.METAL)
  f.box(-7.141,2.305,-3.956,4.768,.201,.161,pale,M.PLANK)
  for(const z of [-8.263,-5.821,-4.213])
   f.box(-7.168,2.341,z,4.618,.172,.136,stone,M.PLANK)
  for(const [z,x] of [[-3.774,-6.983],[-1,-6.548],[2.148,-6.511],[4.379,-6.79],[6.442,-6.977]])
   f.flat(x,driveY+.003,z,3.252,.014,tint(paving,.659),M.MATTE)
  for(const x of [-3.126,-1.493,.222])f.flat(x,.148,1.609,.013,.981,0x8e7e6b,M.MATTE)
  for(const z of [-1.055,-3.56])f.flat(-10.337,.121,z,.74,.513,0xafa28a,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l */
function shrubs(f,l){
 // Keep both large clipped shrubs visible even from across the street.
 const r=rng(3975)
 for(const [x,z,y,w,h] of [[-4.063,.414,.533,.682,1.707],[3.891,.691,.437,1.392,2.28]]){
  f.pole(x,z,.126,1.147,.086,0x604838,M.BARK,.057,6)
  bush(f,x,y,z,w,h,0x4f632f,r,l)
  if(l){
   bush(f,x,.12,z,w*.663,.669,0x52693b,r,l)
   bush(f,x+w*.286,y+h*.412,z,w*.817,h*.6,0x60743e,r,l)
  }
 }
 if(!l)return
 // Two dense bands against the rear boards, broken at the palm trunks.
 for(let i=0;i<9;i++){
  const x=-9.405+1.654*i
  bush(f,x,.109,-23.437,.976,i<5?r.b(1.58,2.076):r.b(2.097,3.345),0x395737,r,l)
 }
 for(let i=0;i<7;i++){
  const z=-11.379-1.376*i
  bush(f,6.097,.117,z,.779,r.b(.834,1.428),0x607639,r,l)
 }
 for(let i=0;i<11;i++){
  const x=-4.26+i*.449
  bush(f,x,.131,.57,.334,r.b(.285,.532),r.pick([0x5a783b,0x444f33,0x465529]),r,l)
  if(l===2)tuft(f,x,.121,.895,.416,r.b(.196,.424),0x9fa259,r)
 }
 for(let i=0;i<6;i++)bush(f,-10.362,.131,5.931-i*1.742,.587,1.096,0x435437,r,l)
 for(let i=0;i<5;i++)bush(f,5.441,.131,.14+.552*i,.612,1.397,0x4a603c,r,l)
 // A low strip along the verge beside the trunk, clear of the ramp.
 for(let i=0;i<13;i++){
  const x=-4.393+i*.479
  bush(f,x,.121,10.121,.456,i>4&&i<8?.691:.292,0x677939,r,l)
  if(l===2)tuft(f,x,.124,10.443,.675,.422,0x809449,r)
 }
}

// Two radial crowns visible in the newer orthophoto coincide with two
// distinct peaks in the older returns. The automatic canopy inventory
// retained only the southern peak and called it an evergreen broadleaf.
/** @param {HomeTree[]} trees */
function palms(trees){
 const street=escobitaStreet(null)
 for(const [s,d,h,w]of [[38.526,27.467,6.616,3.537],[50.62,28.59,7.351,3.243]]){
  const {x,z}=street.sub(s,d)
  const existing=trees.find(t=>Math.hypot(x-t[0],z-t[1])<1.487)
  if(existing&&existing[6]!==3)continue
  /** @type {HomeTree} */
  const palm=[x,z,7,h,w,.578,3,0,[7,0,0,0,0,0,0],'Phoenix']
  if(existing)trees[trees.indexOf(existing)]=palm
  else trees.push(palm)
 }
}

export const lowEscobita={
 id:49896,radius:23,
 /** @param {{surveyHomeCars?:ParkedCar[],t?:HomeTree[]}} data
  * @param {{2:number,3:number,9:unknown,10:unknown,11:unknown[]}} row */
 prepare(data,row){
  if(data.t)palms(data.t)
  row[2]=3.369
  row[3]=1.098
  row[9]=row[10]=null
  // The retained survey edge is the eave above the front window. The
  // offset to this edge is used only by the map and the camera tools.
  row[11]=['',4,[7.16,-8.84,9.44,[-4.761,10.586,drive[2],[10.506,7.255,0,7.628]]],null,[],[]]
  data.surveyHomeCars?.push([car.x,car.z,car.a,6,paint[1],driveY])
 },
 /** @param {Batch} b @param {unknown} _row @param {Detail} l */
 draw(b,_row,l){
  const f=lowFace(b)
  house(f,l)
  court(f,l)
  shrubs(f,l)
 },
 /** @param {Obstacles & {drives?:DriveSite[]}} nav */
 walls(nav){
  const f=lowFace(null)
  nav.poly(ring(f,main),.045)
  nav.poly(ring(f,store),.045)
  nav.rect(f,-4.409,-2.302,.64,1.471,.04)
  nav.rect(f,leaf,.062,1.18,.198,.04)
  nav.rect(f,-1.625,.198,3.37,.317,.047)
  nav.rect(car,0,0,specs[6][0]-.098,specs[6][1]-.051,.072)
  for(const [x,z]of posts)nav.post(f,x,z,.115)
  fence(f,0,nav)
  nav.drives?.push({id:49896,keepClear:true,f,drive,ds:drive[3][0],apronDepth:drive[3][2]})
  registerYard(nav,f,[-9.5,-10.007,2.651,11.11],(x,z)=>{
   for(const [a,b,c,d,h]of path)if(x>=a&&x<c&&z>=b&&z<d)return h
   return x< -4.785&&inside(x,z,driveway())?driveY:null
  })
 }
}
