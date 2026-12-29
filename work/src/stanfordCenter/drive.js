// Continue from the curb lane of El Camino around Quarry Road, Arboretum
// and Sand Hill. Through drivers on El Camino and Alma use the inside lanes.
// Keeping the four right turns on a circuit prevents a car materialising
// on a visible approach as the visitor moves between districts.
import {pos} from '../stanfordMall/axis.js'
import {junctions} from './avenues.js'
const points=[
 [138.06,-41],[138.09,18.1],[138.291,102.97],[138.43,189.28],[138.52,202.74],
 [138.47,215.08],[125.05,215.51],[55.1,216.46],[-3.12,217.44],[-30.57,218.36],
 [-73.58,218.93],[-133.67,219.57],[-179.67,219.67],[-208.9,220.41],[-225.31,222.75],
 [-240.25,226.67],[-257.8,233.79],[-288.33,248.34],[-330.57,268.27],[-384.87,294.12],
 [-407.39,304.01],[-413.83,286.19],[-430.32,238.09],[-452.37,172.12],[-472.68,111.39],
 [-490.15,62.24],[-502.44,24.12],[-504.42,17.66],[-487.04,8.39],[-470.66,-.54],
 [-448.33,-15.35],[-385.41,-60.14],[-348.59,-85.64],[-260,-146.34],[-215.24,-176.32],
 [-194.14,-189.26],[-173.44,-198.31],[-154.34,-204.85],[-119.93,-211.91],[-87.74,-214.96],
 [-47.17,-212.94],[12.18,-208.11],[56.23,-205.44],[113.71,-202.8],[137.12,-201.09],
 [137.47,-184.21],[137.83,-113.47]
]
export function shopCircuit(){
 const n=points.length,ring=[]
 for(let i=0;i<n;i++){
  let [x,z]=points[i],[u,v]=points[(i+n-1)%n],[r,s]=points[(i+1)%n]
  const turn=[5,20,27,44].includes(i),size=turn?12.27:6.416
  const a=Math.min(.486,size/Math.hypot(x-u,z-v))
  const b=Math.min(.486,size/Math.hypot(x-r,z-s))
  let steps=turn?14:4
  for(let j=0;j<=steps;j++){
   const p=a*(1-j/steps)**2,q=b*(j/steps)**2
   ring.push(pos(x+(u-x)*p+(r-x)*q,z+(v-z)*p+(s-z)*q))
  }
 }
 return ring.concat([ring[0]])
}
export function loopStops(street){
 // Stop at the actual bar on each of the four turning approaches. The
 // light axis names refer to the approach, even across a right turn.
 const limits=[
  [0,false,138.52,201.72],[1,true,-14.35,217.78],[2,true,-233.42,224.32],
  [3,true,-387.05,295.16],[4,false,-445.29,192.55],[5,false,-495.18,37.05],
  [6,true,-364.01,-75.36],[7,true,-220.99,-172.33],[8,true,119.36,-202.3],
  [9,false,138.06,-15.57]]
 return limits.map(([id,axis,x,z])=>({
  t:street.project(...pos(x,z))[0],d:3.173,margins:{},signs:[],signal:true,axis,
  gates:{clear:-1e5,heading:-1},road:junctions[id][axis?0:1]
 }))
}
