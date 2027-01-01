// @ts-check
// Use the same marked spaces for tyres, wheel stops and the gaps a
// pedestrian can walk through. Length runs up the car toward the stop.
import {Frame} from './mesh.js'
/** @import {Detail} from '../types/geometry.js' */
/** @import {ParkingRow,ParkedCar,LotRegistry} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {ash} from './calAshPlan.js'
import {specs,paint} from './motors.js'
import {sign} from './atlas.js'
const strip=0xd3cebd,steel=0x93978f,black=0x3e4142,blue=0x285486,warm=0xf1ecdc

/** @param {ParkingRow[]} rows @param {number} base @param {ParkedCar[]} [extra] */
export function motorCourt(rows,base,extra=[]){
 const frame=ash(null)
 /** @type {ParkedCar[]} */
 const cars=[]
 for(const {x,z,dx,dz,a,park}of rows){
  for(const [i,stall]of park.entries()){
   if(stall===0)continue
   const [model,colour,reverse]=stall
   const jitter=.018*Math.sin(8.4*i+.62*x+.47*z)
   const q=frame.sub(x+dx*i+jitter*6,z+dz*i+jitter*5,a+(reverse?pi:0)+jitter)
   cars.push([q.x,q.z,q.a,model,paint[colour],base+.002])
  }
 }
 for(const [x,z,a,k,c,y]of extra){
  const q=frame.sub(x,z,a)
  cars.push([q.x,q.z,q.a,k,c,y])
 }
 return {
  /** @param {LotRegistry} w */
  park(w){w.lotCars.push(...cars)},
  /** @param {Obstacles} g */
  occupy(g){
   for(const [x,z,yaw,k]of cars){
    const [w,d]=specs[k]
    g.rect(new Frame(null,x,z,yaw),0,0,w-.096,d-.073,.061)
   }
  },
  /** @param {Frame} q @param {Detail} l */
  draw(q,l){
   for(const {x,z,dx,dz,a,length,park,stop,sharedEnd,endInset}of rows){
    const s=endInset??0
    for(let i=0;i<=park.length;i++){
     const v=q.sub(x+dx*(i-.5),z+dz*(i-.5),a,base)
     if(i<park.length||!sharedEnd){
      v.flat(s,.007,0,length,.082,strip,M.WHITELINE)
      if(l===2)v.flat(s-.436*length,.009,0,.058,.088,0x9c9489,M.ROAD)
     }
     if(!stop||i===park.length)continue
     const p=q.sub(x+i*dx,z+i*dz,a,base)
     p.box(s+length/2-.559,.054,0,.189,.127,1.487,0xb5ac9b,M.CONCRETE,31)
     if(l)for(const d of [-.517,.517]){
      p.pole(s+length/2-.559,d,.109,.018,.027,steel,M.METAL,.022,6)
     }
    }
   }
  }
 }
}

/** @param {Frame} q @param {Detail} l @param {string} name */
export function lotBoard(q,l,name){
 q.pole(0,0,.066,2.48,.037,steel,M.METAL,.037,7)
 q.box(0,2.041,.068,.713,.977,.047,steel,M.METAL)
 q.front(0,2.041,.094,.694,.953,warm,M.METAL)
 q.front(0,2.041,.096,.669,.929,blue,M.MATTE)
 q.box(0,1.165,.059,.52,.688,.037,warm,M.METAL)
 if(!l)return
 sign(q,0,2.409,.103,.546,.082,'PALO ALTO',warm,'Sans',700,4)
 sign(q,0,2.114,.103,.543,.373,'LOT '+name,warm,'Sans',716,1)
 sign(q,0,1.83,.104,.573,.096,'PUBLIC PARKING',warm,'Narrow',650,1)
 sign(q,0,1.677,.103,.44,.09,'2 HOURS',warm,'Sans',630,1)
 sign(q,0,1.374,.085,.391,.089,'2 HOUR',0xa5322e,'Sans',760,1)
 sign(q,0,1.27,.085,.433,.087,'LIMIT',0xa5322e,'Sans',760,1)
 q.front(0,1.179,.086,.437,.017,0xa5322e,M.MATTE)
 sign(q,0,1.075,.086,.383,.073,'VISITOR',black)
 sign(q,0,.967,.086,.399,.075,'PARKING',black)
 for(let y of [.69,1.752,2.499])q.box(0,y,-.015,.104,.031,.099,black,M.METAL,31)
}
