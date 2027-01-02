// @ts-check
// Castilleja at Miramonte. The doorway is centred on Castilleja.
// The car, garage door and curb ramp share a separate axis on the side.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Survey} from './escobitaDrives.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {ParkedCar} from '../types/parking.js' */
/** @import {HomeTree} from '../types/homes.js' */
/** @import {DriveSite} from '../types/approaches.js' */
import {M,pi,tint,rng} from './palette.js'
import {Frame as Axis} from './mesh.js'
import {ring} from './willowApproachCraft.js'
import {escobitaStreet} from './escobitaYards.js'
import {walls} from './bryantNeighborsRoof.js'
import {sash} from './carpentry.js'
import {vault} from './mission.js'
import {downspout,sconce} from './woodwork.js'
import {pots} from './garden.js'
import {paint,specs} from './motors.js'
import {surveyAprons} from './surveyAprons.js'
import {registerYard} from './stoops.js'
import {roofs} from './miramonteRoofs.js'
import {plaster,iron,edge,entryLeaves,garage,irons,light,vent} from './miramonteLights.js'
import {garden,landings,verge} from './castillejaWall.js'

/** @template {Batch|null} B @param {B} b */
const face=b=>escobitaStreet(b).sub(68.455,-58.712,pi-.07124)
const car=face(null).sub(-7.044,-12.345,.011)
const id=49887,driveY=.134,apronY=.135,asphalt=0xb9b4a8
const drop=[-349.975846,1626.281173,.199151946-pi,2.588,1.519,.391]
/** @template {Batch|null} B @param {B} b */
const ramp=b=>new Axis(b,drop[0],drop[1],drop[2])
const y=3.914,door=-2.013,half=1.319,left=-5.672,Z=-1.261,right=5.483,D=-.914
const outline=[-half,door,half,door,half,-.089,1.855,-.089,1.855,D,
 right,D,right,-2.998,9.839,-3.275,9.839,-9.282,11.326,-9.282,10.959,-16.693,
 3.217,-16.693,3.217,-17.176,-3.945,-17.176,-3.945,-10.338,
 -5.034,-9.582,-5.034,-7.404,-4.471,-7.404,-4.471,-5.433,
 left,-4.986,left,Z,-2.046,Z,-2.046,-.089,-half,-.089]

/** @param {Frame} f @param {Detail} l */
function castilleja(f,l){
 const n=l?19:9,random=rng(id)
 entryLeaves(f.sub(0,door),l)
 // A real recess and vaulted soffit. The player can walk to the leaf.
 vault(f,0,2.82,-.089,half*2,y-2.82,.481,plaster,n,.611)
 f.ring(0,2.82,-.066,half,.611,.081,edge,M.STUCCO,n)
 f.box(0,3.577,-1.301,half*2,.128,1.479,0xbda988,M.STUCCO)
 for(const s of [-1,1]){
  f.box(s*(half+.036),1.896,-.067,.081,1.852,.096,edge,M.STUCCO)
  sconce(f,s*1.588,2.758,-.067,l)
  const q=f.sub(s*1.578,-.03)
  q.box(0,.604,.163,.476,1.024,.443,plaster,M.STUCCO)
  q.box(0,1.139,.16,.516,.071,.493,edge,M.STONE)
  if(l)pots(q,0,.165,random,l,.443,0,1.175)
 }
 if(l){
  f.pole(0,-1.132,3.252,.27,.023,iron,M.IRON)
  f.pole(0,-1.132,3.204,.074,.139,iron,M.IRON,.051,6)
  f.pole(0,-1.132,2.984,.228,.094,0xffde9f,M.GLOW,.125,6)
  f.pole(0,-1.132,2.913,.085,.041,iron,M.IRON,.102,6)
 }
 // Two narrow lights beyond the lower, projecting wing on the left.
 for(const x of [-4.71,-3.531])light(f.sub(x,Z),l,.741)
 for(const x of [2.749,4.345])light(f.sub(x,D),l,1.214,true)
 const long=f.sub(right,-2.998,Math.atan2(-.277,9.839-right))
 for(const x of [1.176,2.947])light(long.sub(x,0),l,1.275,true)
 for(const q of [f.sub(left+.198,Z),f.sub(right-.116,D),long.sub(4.19,0)])
  downspout(q,0,0,3.778,0x674e3e,l,.439)
 // Plaster garden parapet below the left pair.
 f.box(-3.585,.637,-.349,3.517,1.091,.213,plaster,M.STUCCO)
 f.box(-5.228,.629,-.781,.227,1.089,.637,plaster,M.STUCCO)
 f.box(-3.575,1.206,-.347,3.593,.087,.264,edge,M.STONE)
 f.box(-5.227,1.205,-.875,.274,.084,.788,edge,M.STONE)
}

/** @param {Frame} f @param {Detail} l */
function miramonte(f,l){
 const q=f.sub(left,-3.221,pi/2)
 for(const x of [-.86,.652])light(q.sub(x,0),l,.849)
 vent(q,l,4.111,.176)
 const back=f.sub(-5.034,-8.493,pi/2)
 irons(back,l,1.371,1.423,2.122)
 irons(f.sub(-4.471,-6.381,pi/2),l,.51,.705,2.493)
 downspout(back,.951,0,3.479,0x604736,l,.486)
 const g=f.sub(-3.945,-12.85,pi/2)
 garage(g,l)
 for(const x of [-2.361,2.269])sconce(g,x,2.251,.054,l)
 for(const x of [-3.837,2.337])downspout(g,x,0,3.267,0x635240,l,.721)
 const rear=f.sub(6.164,-16.693,pi),side=f.sub(9.839,-6.318,-pi/2)
 for(const x of [-3.07,-1.421,.463,1.96])sash(rear,x,1.939,.032,1.028,1.537,2,iron,l,-2,0x757d74)
 for(const x of [-1.814,.395,1.945])sash(side,x,1.927,.043,1.086,1.474,2,iron,l,-2,0x737e82)
}

/** @param {Frame} f @param {Detail} l */
function approach(f,l){
 const q=ramp(f.b)
 // The verge is deep here. Carry the ramp exactly to the sidewalk,
 // leaving its concrete, joints and grade continuous across the drive.
 const z=drop[4]
 q.b.quad(q.p(.88-2.359,apronY,4.49),q.p(.88+2.359,apronY,4.49),
  q.p(2.197,apronY,z),q.p(-2.197,apronY,z),0xcac2af,M.CONCRETE)
 f.flat(-7.454,driveY,-12.669,7.052,4.688,asphalt,M.CONCRETE)
 if(l){
  for(const x of [-5.563,-7.425,-9.287])
   f.flat(x,driveY+.006,-12.669,.015,4.661,0x837e72,M.CONCRETE)
  for(const d of [-14.957,-10.381])
   f.box(-7.213,.149,d,6.511,.087,.104,0xa09582,M.STONE)
  q.flat(.435,apronY+.005,3.017,4.549,.018,0x897e71,M.CONCRETE)
 }
}

export const miramonteTile={
 id,radius:24,
 /** @param {{surveyHomeCars?:ParkedCar[],t?:HomeTree[]}} data @param {Survey} row */
 prepare(data,row){
  const f=face(null)
  row[2]=y
  row[3]=7.531-y
  row[4]=ring(f,outline)
  row[5]=0
  row[6]=10.691
  row[7]=[0]
  row[9]=row[10]=null
  row[11]=['',6,[7.91,-8.53,15.66,null],null,[],[]]
  data.surveyHomeCars?.push([car.x,car.z,car.a,0,paint[11],driveY])
  if(data.t)verge(f,data.t)
  surveyAprons(data,[drop],id)
 },
 /** @param {Batch} b @param {unknown} _row @param {Detail} l */
 draw(b,_row,l){
  const f=face(b)
  // Follow the lower side roof to the garage and the set-back windows.
  // A single height here would punch through the red tiles.
  const tops=[y,y,y,y,4.021,4.032,3.356,3.356,3.739,3.739,3.739,3.443,3.443,
   3.501,3.501,3.862,3.862,3.862,[3.87,4.041],y,3.993,y,y,y]
  walls(f,outline,tops,{color:plaster,skirt:.735,stone:M.STUCCO,foundation:tint(edge,.943)})
  roofs(f,l)
  castilleja(f,l)
  miramonte(f,l)
  approach(f,l)
  garden(f,l)
 },
 /** @param {Obstacles & {drives?:DriveSite[]}} nav */
 walls(nav){
  const f=face(null),q=ramp(null)
  nav.poly(ring(f,outline),.049)
  nav.rect(f,0,door+.069,1.782,.166,.029)
  nav.rect(f,-3.585,-.349,3.517,.213,.054)
  nav.rect(f,-5.228,-.781,.227,.637,.054)
  for(const s of [-1,1])nav.rect(f,s*1.578,.133,.476,.443,.041)
  nav.rect(car,0,0,specs[0][0]-.098,specs[0][1]-.051,.063)
  landings(f,nav)
  registerYard(nav,q,[-2.197,drop[4],3.239,4.49],(x,z)=>{
   const t=(z-drop[4])/(4.49-drop[4])
   return Math.abs(x-.88*t)<=2.197+.162*t?apronY:null
  })
  registerYard(nav,f,[-10.98,-15.013,-3.928,-10.325],()=>driveY)
  nav.drives?.push({id,keepClear:true,f:q.sub(0,12.349,pi),
   drive:[0,0,4.394,[12.349,6.461,drop[4],6.493]],ds:12.349,apronDepth:drop[4]})
 }
}
