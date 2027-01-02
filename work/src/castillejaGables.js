// @ts-check
// The plaster house behind the tall hedge. The long, flaring west rake
// on the street gable is much shallower than the pitch over the drive.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {profileX,profileZ,chimney,walls,shed} from './bryantNeighborsRoof.js'
import {roundHead} from './miramonteLights.js'
import {doorLight} from './porchFrame.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {parcel} from './castillejaLots.js'
import {ironYard,ironGarden,palm} from './castillejaHedge.js'

const left=-28.957,right=-22.033,back=-20.242,rear=-21.446,front=-8.146
const west=-33.878,step=-30.101,court=-12.918
const low=2.619,upper=3.538
const shell=[left,front,right,front,right,back,step,back,step,rear,west,rear,west,court,left,court]
const plaster=0xdcd6c6,trim=0xece6d8,paint=0xddd9ce,stone=0x9d9183,ink=0x3b3934
const finish={color:plaster,trim:paint,gutter:0xe6e0d1,roof:0x4e4641}
const rake=[[-29.492,2.616],[-28.871,2.892],[-26.537,4.163],[-25.728,4.761],
 [-24.371,6.056],[-21.724,3.276]]
const spine=[[-20.606,5.518],[-17.858,8.551],[-12.694,3.584]]
const wing=[[-21.84,5.487],[-19.011,7.529],[-16.519,9.59],[-12.491,5.632]]
const cross=[[-32.692,5.366],[-28.439,9.733],[-21.824,3.337]]

/** @param {Frame} f @param {Detail} l */
function body(f,l){
 // Keep a single outline at walking height. End walls above the sill
 // follow the sloping underside of each roof down to its own eaves.
 walls(f,shell,low,{color:plaster,skirt:.34,foundation:stone})
 profileZ(f,l,finish,-14.044,-7.906,null,front,left,right,low,rake)
 profileX(f,l,finish,step-.231,right+.197,step,right,back,court,low,spine)
 profileX(f,l,finish,west-.284,step+.211,west,step,rear,court,low,wing)
 profileZ(f,l,finish,-17.881,-12.485,null,court-.007,-32.495,right-.018,upper,cross)
 // The three runs along the rear have unequal plate heights. The left
 // wing continues past the taller return, leaving an exposed step.
 const rearBand=f.sub(0,back,pi),backWing=f.sub(0,rear,pi)
 rearBand.front(-(right+step)*.5,(5.887+low)/2,0,right-step,5.887-low,plaster,M.STUCCO)
 backWing.front(-(step+west)*.5,(5.78+low)/2,0,step-west,5.78-low,plaster,M.STUCCO)
 f.front((step+west)*.5,(5.968+low)/2,court,step-west,5.968-low,plaster,M.STUCCO)
 f.front((right+step)*.5,(3.838+low)/2,court,right-step,3.838-low,plaster,M.STUCCO)
 const q=f.sub(left,0,pi/2),a=f.sub(right,0,-pi/2)
 q.front((front+court)*.5,(low+2.825)/2,0,front-court,2.825-low,plaster,M.STUCCO)
 a.front(-(front+court)*.5,(low+3.562)/2,0,front-court,3.562-low,plaster,M.STUCCO)
 chimney(f,l,-24.472,-14.833,.672,.671,10.861,0xbab6a9,M.STUCCO,5.014)
 // Narrow projecting tiles and the small attic window above the drive.
 sash(f,-28.51,6.641,court,1.409,1.247,2,trim,l,-2)
 sash(a,17.653,4.906,0,1.114,1.32,2,trim,l,1)
 for(let z of [-15.624,-18.749])sash(q.sub(0,left-west),z,4.597,0,1.294,1.151,2,trim,l,1)
 for(let x of [-23.589,-26.38,-28.619]){
  sash(rearBand,-x,1.811,0,1.416,1.338,2,trim,l,1)
  sash(rearBand,-x,4.43,0,1.053,1.215,2,trim,l,1)
 }
 for(const y of [1.702,4.446])sash(backWing,32.037,y,0,1.934,1.255,3,trim,l,1)
 const end=f.sub(west,0,pi/2)
 sash(end,-16.372,1.731,0,1.941,1.423,3,trim,l,1)
 sash(f,-31.959,1.732,court,1.482,1.368,2,trim,l,1)
}

/** @param {Frame} f @param {Detail} l */
function casement(f,l){
 // The single large, round-headed steel light is divided on the same
 // rectangular grid in both the arch and the panes below it.
 const q=f.sub(-24.577,front),r=1.334,spring=2.528,base=.923,cap=1.235
 roundHead(q,l,2*r,base,spring,cap,0x657377)
 q.box(0,base-.069,.098,r*2+.283,.097,.196,stone,M.STONE)
 for(let i=-2;i<=2;i++){
  const x=i*r/3,h=spring+cap*Math.sqrt(1-x*x/(r*r))
  q.box(x,(h+base)/2,.118,.046,h-base,.043,paint,M.IRON)
 }
 for(let i=-3;i<=2;i++){
  const y=spring+i*(spring-base)/4,w=i<=0?r:r*Math.sqrt(1-((y-spring)/cap)**2)
  q.box(0,y,.112,2*w,.034,.042,paint,M.IRON)
 }
 if(l)for(let s of [-1,1]){
  q.box(s*(r+.018),.5*(base+spring),.122,.059,spring-base,.041,trim,M.IRON)
  q.ring(0,spring,.145,r+.008,cap+.008,.038,trim,M.IRON,l===2?18:12,
   s===1?0:pi/2,s===1?pi/2:pi)
 }
 doorLight(f.sub(-27.862,front),0,.488,0x673321,trim,l,0)
 sconce(f,-27.011,1.997,front,l)
 const side=f.sub(right,0,-pi/2)
 sash(side,10.511,1.748,0,1.158,1.512,2,trim,l,-2)
 sash(side,16.211,1.724,0,1.26,1.372,2,trim,l,1)
 sash(side,18.776,1.749,0,1.89,1.321,3,trim,l,1)
 const service=side.sub(13.855,0)
 doorLight(service,0,.129,0x613927,paint,l,3)
 shed(service.sub(0,.917),l,finish,1.617,.997,2.684,3.263)
 if(l)for(let s of [-1,1])service.beam([.677*s,2.217,.023],[.677*s,2.574,.768],.081,.073,trim,M.PLANK)
 downspout(f,-22.216,front,3.187,0xb1afa4,l,.249)
 downspout(f,left+.104,front,2.603,0xc3bfb4,l,.228)
}

export const castillejaGables=parcel({
 id:49886,plan:shell,eave:low,peak:9.733,radius:26,plant:palm,
 draw(f,l){
  body(f,l)
  casement(f,l)
  ironGarden(f,l)
 },
 yard:ironYard
})
