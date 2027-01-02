// @ts-check
import {verge} from './calCollegeVerge.js'
// Cedar gate and two low rooflines behind the street canopy at 315.
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {site,ash,apron,solids,wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {spout,siding,vent,window} from './calCollegeTimber.js'
import {crossingHips} from './calCollege315Roof.js'
import {gates,gateBounds} from './calCollege315Gate.js'
import {motorCourt} from './calCambridgePublic.js'
import {paint} from './motors.js'
import {service} from './calAshMasonry.js'
import {porchLamp} from './calCollege303.js'
import {pots,bush,tuft} from './garden.js'

const cedar=0xa49b7a,trim=0xe3d8be,concrete=0xa09280,olive=0x485647,brown=0x623c2b
const east=-5.471,west=5.479,offset=-.571,face=.943,end=-16.918,back=-9.957
const drive=.154,landing=.483
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(161.889,-172.312,pi+.0017)
const p=apron(),q=frame(ash(null))
p.put(q,square(.981,4.11,9.688,10.206),.131,0x647037,M.GRASS)
p.put(q,[-.431,.339,1.061,.512,.678,5.363,.571,9.747,-.838,9.771,-.793,5.751],.159,0xb09b7f,M.AGGREGATE)
p.put(q,square(.341,.536,1.723,1.336),landing,concrete,M.CONCRETE)
p.put(q,square(.352,1.372,1.641,.336),.321,0x986648,M.BRICK,.03,2)
p.put(q,square(2.782,-12.381,5.444,4.167),.157,0xb7a994,M.AGGREGATE)
p.put(ash(null),[152.853,-182.753,156.261,-182.738,156.289,-178.492,156.51,-166.258,
 156.608,-161.972,158.944,-157.693,158.88,-154.854,153.161,-154.728,153.151,-180.634],
 drive,0xb7ae98,M.AGGREGATE)
p.slab(162.669,166.677,-181.062,-176.796,0x694c31,M.SOIL,.142)
p.slab(156.376,160.871,-181.016,-177.303,0x7c593c,M.SOIL,.147)
const cars=motorCourt([],drive,[[154.388,-175.648,-pi/2-.018,1,paint[12],drive+.002]])
/** @param {Frame} q @param {Detail} l */
function entry(q,l){
 const front=q.sub(0,face)
 // The center of the end gable is offset from the wall below.
 const X=-2.531,y=3.801
 siding(front,-5.668,X,2.754,y,2.738,0,cedar,M.CLAP,-5.668)
 siding(front,X,.603,y,2.748,2.738,0,cedar,M.CLAP,-5.668)
 front.box(-2.916,2.723,.034,5.763,.095,.149,trim,M.PLANK)
 front.box(-.145,2.723,.031,1.526,.083,.139,trim,M.PLANK)
 front.box(.738,1.553,-.083,.113,2.276,.114,trim,M.PLANK)
 front.box(.738,.627,-.084,.241,.382,.246,concrete,M.CONCRETE)
 window(front,l,-3.045,1.609,2.972,1.071,3,trim,2)
 vent(front,l,-2.509,3.232)
 vent(front,l,-4.792)
 vent(front,l,-1.184)
 window(q,l,3.431,1.637,2.324,1.212,3,trim,2)
 vent(q,l,2.597)
 const door=q.sub(.274,.038)
 door.box(0,1.493,.034,1.119,2.113,.14,trim,M.PLANK,29)
 door.box(0,1.475,.103,.912,2.019,.095,olive,M.PLANK,29)
 door.front(0,2.1,.157,.715,.521,0x626e64,M.WINDOW)
 if(!l)return
 for(const u of [-.369,-.177,0,.177,.369])door.box(u,2.099,.172,.031,.558,.047,olive,M.PLANK,29)
 for(const t of [-.237,.006,.259])door.box(t,1.166,.171,.196,.972,.035,0x354333,M.PLANK,29)
 for(const t of [-.237,.006,.259])door.front(t,1.166,.192,.152,.874,0x465340,M.PLANK)
 door.box(.357,1.497,.208,.078,.265,.041,0x866e48,M.CHROME,29)
 door.pipe([.354,1.537,.221],[.356,1.537,.289],.037,0xaf9255,M.CHROME,.048,8)
 porchLamp(door,l,.782,2.072)
 door.flat(.034,landing+.007,.567,.859,.478,0x625443,M.MATTE)
 spout(front,l,-5.229,.029,2.739,0xc7b59b)
 spout(q,l,5.291,.017,2.634,0xc5b492)
}
/** @param {Frame} q @param {Detail} l */
function bungalow(q,l){
 q.box((east+offset)/2,1.411,face/2,offset-east,2.653,face,cedar,M.CLAP,5)
 q.box((west+offset)/2,1.352,back/2,west-offset,2.686,-back,cedar,M.CLAP,5)
 q.box((east+.429)/2,1.437,(face+end)/2,.429-east,2.759,face-end,cedar,M.CLAP,10)
 q.box((.429+4.404)/2,1.399,-10.689,4.404-.429,2.822,1.464,cedar,M.CLAP,6)
 q.box(.412,1.455,(-11.421+end)/2,.034,2.876,-11.421-end,cedar,M.CLAP,4)
 q.sub(5.479,back,pi).front(.537,1.349,.003,1.075,2.677,cedar,M.CLAP)
 q.box((east+west)/2,.293,-4.879,west-east+.084,.417,9.779,concrete,M.STUCCO,13)
 q.box((east+offset)/2,.279,.502,offset-east+.063,.393,.947,concrete,M.STUCCO,13)
 const driveSide=q.sub(west,0,-pi/2),garden=q.sub(east,0,pi/2)
 for(const x of [2.616,5.226,8.166])window(driveSide,l,x,1.662,1.432,.981,2,trim,2)
 for(const x of [-12.668,-15.339,-.61,-3.724,-7.281])window(garden,l,x,1.755,1.442,.889,2,trim,2)
 for(const u of [4.003,1.069])window(q.sub(0,end,pi),l,u,1.711,1.927,1.081,2,trim,2)
 window(q.sub(.429,0,-pi/2),l,14.385,1.706,1.833,.954,2,trim)
 const step=q.sub(0,-11.421,pi)
 service(step,l,-1.492,.033,olive,1.033,2.105)
 window(step,l,-3.201,1.618,1.494,.962,2,trim,2)
 if(!l)return
 for(const s of [-.92,-2.046])q.box(4.793,2.619,s,.123,.193,.342,trim,M.PLANK)
 const r=rng(31532)
 for(const x of [1.639,2.302,3.096,3.624,4.267,4.89,-1.879,-2.304,-3.126,-4.298,-4.964]){
  bush(q,x,.151,x>0?.576:1.656,r.b(.399,.663),r.b(.631,1.137),r.pick([0x576239,0x615133,0x536943]),r,l,x>2?0xe6b9a9:0)
 }
 for(const t of [1.739,5.244])pots(q,t,-13.223,r,l,1.01,0xd67754,.163)
 for(let i=0;i<21;i++)tuft(q,r.b(1.636,4.748),.147,r.b(.77,2.608),.271,.499,0x937c31,r)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,315)
 const q=frame(f)
 bungalow(q,l)
 crossingHips(q,l)
 entry(q,l)
 gates(f,l)
 if(l)for(const t of [-178.992,-173.421,-167.831,-162.82,-157.344])f.flat(154.734,drive+.006,t,2.827,.023,0x7e7363,M.MATTE)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 solids(g,q,[[east,offset,face,0],[east,west,0,back],[.429,4.404,back,-11.421],[east,.429,back,end]])
 wall(g,q,1.652,.591,4.919,.585,.467)
 wall(g,q,-1.669,1.663,-4.921,1.591,.49)
 g.post(q,.738,.857,.123)
 for(const u of [.726,5.105])for(const z of [-14.078,-11.373])g.post(q,u,z,.091)
 for(const t of [1.739,5.244])g.post(q,t,-13.223,.256)
 gateBounds(f,g)
 cars.occupy(g)
}
export const cottage315={...site(44711,draw,walls,p),extra:cars.park}
