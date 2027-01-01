// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Grounds} from './grounding.js' */
/** @import {Detail} from '../types/geometry.js' */
import {ash,atAsh} from './calAshPlan.js'
import {registerThompson,thompsonHall,road} from './calThompsonPlan.js'
import {cambridgeWalk} from './calCambridgeWalk.js'
import {fixtures} from './calThompsonFixtures.js'
import {structure,structureWalls} from './calThompsonDeck.js'
import {stairways,stairWalls} from './calThompsonStair.js'
import {rooftop,postWalls} from './calThompsonSolar.js'
import {striping,carWalls,addCars} from './calThompsonPark.js'
import {sides,sideWalls} from './calThompsonFace.js'

const {x,z,X,Z,room}=thompsonHall
export const thompson={
 id:59593,extent:[x,z,X,Z],
 /** @type {typeof cambridgeWalk} */
 extra(w,insert){addCars(w);cambridgeWalk(w,insert)},
 /** @param {number} x @param {number} z */
 grade(x,z){return room.contains(x,z)?road(0,...atAsh(x,z)):null},
 /** @param {Batch} b @param {unknown} rec @param {Detail} l */
 draw(b,rec,l){
  const f=ash(b)
  structure(f,l)
  stairways(f,l)
  sides(f,l)
  if(l)fixtures(f,l)
  rooftop(f,l)
  striping(f,l)
 },
 /** @param {Grounds} g */
 walls(g){
  registerThompson()
  const f=ash(null)
  for(let i=0;i<2;i++){
   const floor=g.above(i)
   structureWalls(f,floor,i)
   stairWalls(f,floor,i)
   sideWalls(f,floor,i)
   carWalls(f,floor,i)
   if(i)postWalls(f,floor)
  }
 }
}
