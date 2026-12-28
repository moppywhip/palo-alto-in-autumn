import {Frame} from './mesh.js'
import {sin,cos} from './palette.js'
import {seatRow} from './benches.js'

// Campus axes: positive u toward Churchill, v toward El Camino Real.
// The origin lies on the face of the long administration wing.
// Registration from CPA BuildingRoof 59414 and 2020 USGS returns.
export const towerPos=[-444.15,955.45,1.75756]
const [X,Z,A]=towerPos,c=cos(A),s=sin(A)
export const campus=(b,h=0)=>new Frame(b,X,Z,A,h)
export const stadiumFrame=b=>campus(b).sub(290.936,-245.516,-.1606)
export const schoolPoint=(u,v)=>[X+c*u-s*v,Z+s*u+c*v]
export const onCampus=(x,z)=>[c*(x-X)+s*(z-Z),c*(z-Z)-s*(x-X)]
export function schoolPoly(points){
 let p=[]
 for(let j=0;j<points.length;j+=2)p.push(...schoolPoint(points[j],points[j+1]))
 return p
}
export function schoolRect(g,x,z,a,b,r=.076){
 g.rect(campus(null),(x+a)/2,(z+b)/2,a-x,b-z,r)
}
export const mainDoor=4.174
export const shaft=[-7.19,1.81,5.04]
export const hallDoor=-1.972
export const frontFences=[[-8.98,mainDoor-2.04],[mainDoor+2.04,25.312]]
export function towerFootprint(g){
 const f=campus(null)
 // There is a setback at the south gallery and another along the
 // low north wing. Front and rear porches have independent landings.
 for(let q of [
  [-36.645,-10.958,-32.72,-3.198],[-36.645,-.748,-32.72,7.061],
  [-32.828,-.756,-19.446,6.97],[-19.713,-.767,-18.871,6.97],
  [25.312,-3,32.91,8.74],[-9.71,-1,-4.67,4.33],
  [-11.666,-14.277,-2.406,-12.788],[19.509,-14.525,23.982,-12.77]
 ])schoolRect(g,...q)
 for(let [a,b] of frontFences){
  schoolRect(g,a,8.486,b,8.552,.063)
  schoolRect(g,a,4.812,b,6.529,.046)
 }
 for(let x of [mainDoor-2.04,mainDoor+2.04]){
  g.wall(...schoolPoint(x,8.53),...schoolPoint(x,5.845),.064)
  g.wall(...schoolPoint(x,.956),...schoolPoint(x,5.335),.137)
 }
}


// Stone benches face the middle of the brick walk. Positions also used
// when seating players and for collision capsules.
export const frontSeats=[19.607,22.722,24.64]
export const gateLight=[[-.32,24.01,1],[14.074,24.36,-1],[-28.236,22.26,1],[-57.697,15.03,1],[-51.3,1.049,1],[-17.87,-27.237,1],[30.274,-24.292,-1],[51.418,-22.347,1]]
export const flagPoint=[18.552,9.98]
export const bollardPoint=[3.707,25.861]
export const driveHydrant=[10.302,22.893]
export const welcomeBoard=[5.467,23.521,-.307]
// The patio and the entrance landings are raised. Match stair nosings
// and concrete ramps, including positions between the handrails.
export const doorsill=.948
export const stairOffset=5.221
export const terraceEdge=-20.344
export const terraceL=-15.019,terraceR=31.112
export const chairs=[[-12.631,-16.047,.061],[-9.973,-16.427,.07],[-7.746,-16.429,.033],[-6.059,-16.223,-.067],
 [-4.592,-16.417,.052],[-.596,-15.87,.021],[.933,-15.972,.085],[5.578,-15.821,-.202],[7.337,-16.02,.045],
 [10.189,-15.996,-.002],[11.864,-15.671,-.123],[14.836,-15.828,.068],[16.342,-16.08,.021],[18.851,-16.622,-.023]]
export const quadSeats=[2,5,8,9,10,13]
export function stairsAt(x,z){
 if(x< -490||x> -395||z<904||z>1006)return null
 let [u,v]=onCampus(x,z)
 if(v>=-.65&&v<stairOffset&&Math.abs(u-mainDoor)<2.158){
  if(v<=3.56)return doorsill
  return .154+Math.min(5,Math.max(0,Math.ceil((stairOffset-v)/.3322)))*.1588
 }
 if(u<-32.69&&u>-38.817&&Math.abs(v-hallDoor)<2.574){
  return u>=-36.75?.942:.139+Math.min(5,Math.max(0,Math.ceil((u+38.826)/.353)))*.146
 }
 if(v< -12.922&&v>=terraceEdge-3.471&&u>terraceL&&u<terraceR){
  if(v>=terraceEdge)return doorsill
  if(u< -12.65||u>21.03)return null
  return .139+Math.min(6,Math.ceil((v-terraceEdge+3.471)/.5785))*.134833333
 }
 if(v< -12.926&&v>=terraceEdge){
  if(u>terraceR&&u<35.388)return .139+(.948-.139)*(35.388-u)/(35.388-terraceR)
  if(u<terraceL&&u>-25)return .139+(.948-.139)*(u+25)/(25+terraceL)
 }
 return null
}
export function schoolFurniture(g){
 const f=campus(null)
 for(let [x,z] of gateLight)g.post(f,x,z,.172)
 g.post(f,...flagPoint,.126)
 g.post(f,...bollardPoint,.073)
 g.post(f,...driveHydrant,.224)
 g.rect(f.sub(...welcomeBoard),0,0,.706,.581,.03)
 g.rect(f,-20.637,21.656,3.373,2.497,.096)
 for(let z of frontSeats)g.rect(f,4.146,z,.465,1.596,.034)
 for(let z of frontSeats)seatRow(g,f.sub(4.146,z,Math.PI/2,.146),'Tower',2,.824,.466)
 g.rect(f,5.864,24.748,.714,1.67,.03)
 for(let [x,z] of chairs)g.rect(f,x,z,.609,.618,.048)
 for(let x of [-12.631,-.596,5.578,11.864,16.342])g.rect(f,x-.119,-17.547,1.296,.697,.049)
 for(let x of [-12.614,-.891,10.803,21.014])g.wall(...schoolPoint(x,terraceEdge+.33),...schoolPoint(x,terraceEdge-3.387),.039)
 for(let [a,b] of [[-24.982,-12.621],[21.038,35.39]])g.wall(...schoolPoint(a,terraceEdge),...schoolPoint(b,terraceEdge),.147)
 // Both open backs of the sloping terrace have a rail next to
 // the building. Walking through it bypassed the grade of the ramp.
 for(let [a,b]of [[-25,terraceL],[terraceR,35.388]])g.wall(...schoolPoint(a,-12.926),...schoolPoint(b,-12.926),.093)
 for(let s of [-1,1]){
  let z=hallDoor+s*1.236
  g.wall(...schoolPoint(-38.748,z),...schoolPoint(-36.627,z),.044)
 }
}
