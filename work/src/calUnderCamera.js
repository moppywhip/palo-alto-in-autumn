// Turn through the depot arches as well as the two narrow cuts.
// Sample ramps separately from the decks on the tracks and Alma.
import {calUnderAt,overCalUnder} from './calUnderPlan.js'
import {calPlatform} from './caltrainPlan.js'
import {max,min,ceil,mix,smooth} from './palette.js'

const arcade={}

export function tunnelTurns(t,start){
 const {line,ends}=t
 const spans=[]
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i]
  if(max(x,X)< -236||min(x,X)> -134||max(z,Z)<2482||min(z,Z)>2648)continue
  const len=ends[i]-ends[i-1],steps=max(1,ceil(len/.67))
  for(let j=0;j<=steps;j++){
   const u=j/steps,a=x+(X-x)*u,b=z+(Z-z)*u
   const below=a> -210&&a< -199&&b>2509&&b<2530?arcade:calUnderAt(a,b)
   if(!below)continue
   const d=ends[i-1]+len*u,prev=spans.at(-1)
   const open=!overCalUnder(a,b)||start.cut===below||t.goal.lower||t.goal.under
   if(prev?.below===below&&d<prev.end+1.43){
    prev.end=d;prev.open||=open
   }else spans.push({start:d,end:d,open,below})
  }
 }
 return spans.filter(s=>s.open&&s.end-s.start>.67)
}

// A sprint would otherwise swing the arm toward the station sign
// 24 m before reaching the destination. Wait until the landing to
// frame the platform, even if the staircase has already fallen behind.
export function arrivalLook(t,speed,turn){
 const reach=max(speed*2,8)
 if(!t.tunnels)return reach
 const {x,z}=t.goal
 const platform=calPlatform(z)&&x> -211&&x< -182
 return mix(reach,3.14,platform?1:turn)
}

export function tunnelBend(t,at=t.at){
 let weight=0
 for(const {start,end}of t.tunnels)
  weight=max(weight,smooth(start-21,start-4,at)*smooth(end+14,end+2,at))
 return weight
}
