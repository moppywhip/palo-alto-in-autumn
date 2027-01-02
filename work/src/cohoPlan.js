// The blade of Tresidder between the west and east terraces, in metres.
// Convert the surveyed western face from the White Plaza frame just once.
// Local x runs from Starbucks to the bike shop and depth toward the Quad.
import plan from '../geo/stanford/coho_seats.json' with {type:'json'}
import {cos,sin,pi,atan2} from './palette.js'
import {Frame} from './mesh.js'

const [[u,v],[U,V]]=plan.front,claw=new Frame(null,-2079.081,901.078,-.408504)
const west=claw.sub(u,v,atan2(V-v,U-u),plan.floor)
export const cafeFrame=(x,d,a=0)=>west.sub(x,-d,-a)
export function cohoPoint(x,z){
 const dx=x-west.x,dz=z-west.z
 return [dx*west.u+dz*west.v,dx*west.v-dz*west.u]
}
export function inCoho(x,z,y){
 if(x< -2244||x> -2221||z<848||z>871||y<12.98||y>17.13)return false
 const [u,d]=cohoPoint(x,z)
 return u>24.78&&u<(d<7.89?36.79:37.87)&&d>.03&&d<15.85
}
const front=cafeFrame(35.206,-3.44)
export const cohoArrival=[front.x,front.z,front.a-pi/2,.0243]

// Three numbered settings along the counter aisle. Use exactly the same
// chair angle, height and distance as coho.py, including the small turns.
export const cohoTables=plan.orders.map(([i,j],k)=>{
 const [x,d,chairs]=plan.tables[i],[a,,side]=chairs[j]
 const chair=cafeFrame(x-plan.reach*cos(a),d-plan.reach*sin(a),a+pi/2)
 const plate=chair.sub(0,.608,pi,.794)
 const p=chair.sub(-side*.287,-.811)
 return {id:['coho-lounge','coho-counter','coho-stage'][k],chair,plate,
  approach:[p.x,p.z],top:.464,outside:false,side,packOffset:.502,
  wristDepth:.331,wristSpread:.216,foot:0,rail:0}
})
