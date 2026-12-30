// Join the campus path at the foot of the centre stairs. The upper
// deck shares its plan coordinates with the ground-floor exhibits.
// Use the room solver on each floor independently and keep the car
// centre as the transfer point in a single, continuous map route.
import {towerPoint,relative,upper,lower,carU,carV,towerRoom,observation} from './hooverLift.js'

const gate=-.392,stairs=[[gate,-.04],[gate,.867],[-.642,2.346],[-.696,6.93],[-.672,10.043]].map(q=>towerPoint(...q))
const lineOut=[[carU,carV],[carU,-19.616],[carU,-17.855],[0,-15.492],[0,-9.19],[gate,-3.971]].map(q=>towerPoint(...q))
function grid(top,Paths){
 const level=top?upper:lower
 const [a,b]=top?[carU,carV]:[gate,-3.971]
 const step=top?.192:.201
 const [left,front,n,m]=top?[34,43,91,87]:[84,102,171,128]
 const exit=left+n*front
 const cells=[a-left*step,b-front*step,n,m,exit]
 const solver=new Paths({
  inside(){return false},
  floor(){return level},
  occupied(u,v,pad){
   // Exclude the roof and service voids from the local survey. Grade
   // uses the previous floor to distinguish the booth from the lobby.
   if(top){
    if((u+1.283)**2+(v-carV)**2>7.12**2)return true
   }else if(Math.abs(u)>4.486&&(v< -14.667||v> -5.518)||
      v< -13.3&&u>1.633&&u<=4.486||v>-.712||v< -23.89)return true
   const [x,z]=towerPoint(u,v)
   const y=globalThis.stanfordGrade(x,z,level)
   return Math.abs(y-level)>.073||globalThis.stanfordBlocked(x,z,y,pad)
  }
 })
 return p=>solver.fromStore(relative(p.x,p.z),0,cells,step)?.map(q=>towerPoint(...q))
}

export function fromTower(plan,p,to,scenic,Paths,Trail){
 if(!towerRoom(p))return undefined
 const [x,z]=stairs.at(-1)
 const onward=plan.build({x,z},to,scenic)
 if(!onward)return null
 const dest=onward.line.slice(1)
 const top=p.lift?.tower?p.lift.up:observation(p)
 if(top){
  plan.fromBells??=grid(true,Paths)
  const deck=plan.fromBells(p)
  if(!deck)return null
  const path=new Trail([...deck,...lineOut.slice(1),...stairs,...dest],to)
  path.transfer=deck.length-1
  return path
 }
 plan.fromLobby??=grid(false,Paths)
 const lobby=plan.fromLobby(p)
 return lobby?new Trail([...lobby,...stairs,...dest],to):null
}
