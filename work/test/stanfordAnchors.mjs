import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {roomAt,rooms} from '../src/rooms.js'
import {plan} from '../src/stanfordMall/index.js'
import {pos,local,point} from '../src/stanfordMall/axis.js'
import {appleFrame,macys,K,westDoor,southDoor,northDoor,eastDoor,anchors} from '../src/stanfordCenter/anchors.js'
import {firstM,ralph} from '../src/stanfordCenter/mPlan.js'
import {nearBench} from '../src/benches.js'
import {lovesac,jShops} from '../src/stanfordCenter/jPlan.js'
import {nShops} from '../src/stanfordCenter/nPlan.js'
import {atrium} from '../src/stanfordCenter/atrium.js'
import {tour} from './sidewalkTour.mjs'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,q=macys(null)
const at=(x,z)=>point(q,x,z)
for(const [seat,p]of plan.guests)assert(world.life.crowd.static.some(t=>t.x===p.x&&t.z===p.z),'unplaced visitor at '+local(p.x,p.z))
for(const {name,grid,arrival}of anchors){
 const [x,z,w,h,i,j]=grid
 assert(!g.occupied(...arrival.slice(0,2),.32),'entrance to '+name)
 const u=x+(i+.5)*.125,v=z+(j+.5)*.125
 assert(rooms[roomAt(u,v)]?.name===name&&!g.occupied(u,v,.314),'door to '+name)
}
// A seat is usable only if the sitter, bag and approach are clear.
const sofas=new Set()
for(const s of new Set([...world.benches.values()].flat())){
 if(!lovesac.r.contains(s.x,s.z))continue
 const seat=nearBench(world,{x:s.x+.781*s.u,z:s.z+.781*s.v})
 if(seat)sofas.add(seat)
}
assert(sofas.size>=7,'open seats on the three sectionals')
// Check full furniture footprints, including cases abutting oblique
// walls. A center-point check misses the part poking out of the glass.
for(const {u,x,z,a,w,d}of plan.fittings){
 const f=u.q.sub(x,z,a)
 for(let i of [-.5,0,.5])for(let j of [-.5,0,.5])
  assert(u.r.contains(...point(f,i*w,j*d)),u.name+' cabinet at '+[x,z])
}
// Test the axes of *both* pieces. A corner can pass through another
// fitting even if neither contains the centre of its neighbour.
// Two centimetres of trim are allowed where built-ins meet.
for(let i=0;i<plan.fittings.length;i++){
 const a=plan.fittings[i]
 for(let b of plan.fittings.slice(0,i)){
  if(a.u!==b.u)continue
  const t=a.a-b.a,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t))
  const separate=(p,q)=>{
   let dx=q.x-p.x,dz=q.z-p.z,u=Math.cos(p.a),v=Math.sin(p.a)
   return Math.abs(dx*u+dz*v)>=(p.w+q.w*c+q.d*s)/2-.02||
          Math.abs(dz*u-dx*v)>=(p.d+q.d*c+q.w*s)/2-.02
  }
  assert(separate(a,b)||separate(b,a),a.u.name+' fittings overlap '+[a.x,a.z]+' and '+[b.x,b.z])
 }
}
const {x,z,dx,rise,run}=atrium
for(const s of [-1,1])for(let j=0;j<=200;j++){
 const [X,Z]=at(x+s*dx,z+run*(.5-j/200))
 assert(Math.abs(g.floor({x:X,z:Z})-(.162+rise*j/200))<.009,'gallery elevation '+[X,Z,j,g.floor({x:X,z:Z})])
}
const n=K.w-northDoor
const paths={
 macysWest:[[-5.914,westDoor],[8.326,westDoor],[31.115,westDoor],[southDoor,westDoor],[n,westDoor],[n,9.754],[n,-4.927]],
 macysEast:[[K.w+3.814,K.d-eastDoor],[70.602,K.d-eastDoor],[southDoor,K.d-eastDoor],[southDoor,60.894]],
 macysSouth:[[southDoor,94.974],[southDoor,88.845],[southDoor,60.894],[southDoor,westDoor]],
 landing:[[southDoor,60.894],[x+dx,60.894],[x+dx,56.544],[x+dx,42.652],[x+dx,40.911],[x-dx,40.911],[x-dx,42.652],[x-dx,56.544],[x-dx,60.894],[29.974,60.894],[29.974,westDoor]],
 counters:[[9.358,westDoor],[9.358,31.388],[16.994,31.388],[16.994,westDoor]]
}
const routes=Object.fromEntries(Object.entries(paths).map(([key,path])=>[key,path.map(p=>at(...p))]))
const ap=appleFrame(null)
const apple={
 fromWest:[[-27,15.87],[-18.726,15.644],[-15.41,14.683],[10.183,14.62],[19.007,15.575],[23.374,15.663],[29.138,17.996],[39.367,28.123]],
 star:[[0,-4.572],[0,9.491],[18.957,9.551],[18.997,15.53],[23.674,15.83],[29.138,17.996],[37.864,26.417]],
 clarion:[[13.698,-15.762],[13.698,-7.668],[13.698,-4.572],[20.017,-4.572],[20.016,.649],[53.129,.561],[61.126,.182]],
 appleArc:[[-19.939,-4.612],[-20.017,8.401],[-17.355,9.333],[-2.076,9.558],[-1.631,15.29]],
 appleFront:[[0,9.771],[0,-1.856],[0,-4.572],[0,-7.659],[-13.699,-7.659],[-13.699,-12.867],[-13.699,-15.245]],
 appleSides:[[-17.838,-4.572],[17.845,-4.572]],
 appleSkylight:[[13.699,-7.663],[13.699,-15.246],[0,-15.246],[-13.699,-15.246]],
 appleGenius:[[0,-7.669],[13.699,-7.669],[13.699,-12.304],[0,-12.304],[-13.699,-12.304]]
}
for(let [key,row]of Object.entries(apple))routes[key]=row.map(t=>point(ap,...t))
const plazaShops=[
 {cartierDoor:[[9.119,6.229],[9.119,.23],[9.119,-3.6],[9.119,-7.656]],
  cartierCases:[[9.119,-3.472],[5.888,-3.46],[5.899,-9.752],[10.981,-10.515],[12.471,-9.38],[12.533,-4.828],[9.119,-3.601]],
  cartierSalon:[[2.383,-2.96],[2.073,-9.479],[2.073,-15.271],[4.253,-15.244],[6.564,-14.562],[7.113,-14.498],[7.176,-10.133],[10.652,-10.811]]},
 {chanelDoor:[[7.563,5.773],[7.563,-2.397],[6.003,-3.991],[6.107,-5.132],[6.089,-10.291]],
  chanelShoes:[[4.873,-10.193],[13.903,-10.127],[13.898,-17.401],[3.864,-17.564],[3.86,-10.077]],
  chanelWest:[[5.121,-17.283],[4.65,-23.428],[12.412,-23.409],[13.928,-24.062]]},
 {hermesEntrance:[[9.74,7.234],[9.74,-3.246],[9.74,-9.961],[6.401,-10.112],[6.361,-15.833],[10.558,-16.419],[18.482,-15.233]],
  hermesSide:[[2.108,-4.122],[2.296,-17.242],[2.392,-20.472],[6.717,-20.874],[11.745,-20.278],[14.856,-19.816]],
   hermesUnder:[[9.746,-9.91],[13.522,-10.292],[13.46,-16.238],[6.355,-16.511]],
  hermesRear:[[10.759,-20.43],[10.825,-22.347],[11.63,-25.807],[9.398,-27.072]]},
 {rolexDoor:[[5.267,6.52],[5.267,-1.712],[5.718,-3.261],[5.918,-4.933]],
  rolexClock:[[10.851,-2.215],[6.813,-2.201],[3.096,-3.478],[2.661,-8.073],[6.142,-9.326],[9.811,-8.863]],
  rolexService:[[5.267,-3.781],[8.862,-3.637],[8.886,-8.831],[7.267,-9.619],[6.789,-11.138]]}
]
for(const [i,walks]of plazaShops.entries()){
 const u=nShops[i]
 const [x,z]=u.r.arrival
 assert(!g.occupied(x,z,.353),'arrival at '+u.name)
 for(const [key,row]of Object.entries(walks))routes[key]=row.map(t=>point(u.q,...t))
}
const ralphWalks={
 poloEnter:[[19.924,.383],[16.192,-3.31],[13.115,-6.217],[11.018,-6.185],[11.031,-9.456],[15.854,-9.775],[17.481,-9.775],[17.481,-12.352],[17.449,-14.322],[19.641,-14.339],[24.423,-14.339]],
 poloAisle:[[13.366,-6.155],[10.972,-4.218],[8.064,-4.12],[7.501,-8.522],[7.699,-10.355],[7.739,-16.683],[2.298,-16.676],[2.295,-10.227],[7.388,-10.253]],
 coffeeExit:[[17.482,-14.331],[18.063,-14.146],[18.111,-12.073],[17.463,-11.916],[17.471,-9.729],[16.11,-9.613],[10.997,-9.658],[11.184,-6.675],[13.416,-6.636],[15.102,-4.571],[17.853,-1.731],[19.967,.352]],
 coffeeNook:[[22.814,-14.339],[18.983,-14.352],[17.663,-14.31],[17.62,-14.518],[17.639,-15.141],[17.662,-16.521],[17.682,-17.107],[16.911,-17.37],[16.913,-18.577]]
}
for(const [key,row]of Object.entries(ralphWalks))routes[key]=row.map(t=>point(ralph.q,...t))
const arboWalks=[
 {
 viaLoro:[[-11.43,4.571],[-5.189,4.568],[-2.064,2.126],[7.894,2.104],[7.894,-1.846],[7.894,-7.661],[7.171,-9.314],[7.466,-14.243],[7.452,-19.769]],
 viaLoroBack:[[6.412,10.354],[6.411,4.092],[7.894,2.338],[7.894,-2.339],[4.901,-2.452],[1.811,-2.499],[1.842,-8.309],[2.962,-8.969],[6.738,-8.965],[6.758,-11.329]],
 viaLoroSalon:[[2.215,-10.954],[2.194,-17.685],[2.376,-20.013],[6.093,-20.099],[6.191,-23.054],[9.77,-23.134]]
},
 {
 viaBC:[[6.147,10.376],[6.147,5.029],[6.147,-2.281],[3.008,-2.293],[2.327,-3.644],[2.326,-7.035],[6.178,-7.064],[6.183,-8.97],[6.196,-9.287]],
 viaBCEast:[[6.147,-2.281],[9.668,-2.282],[10.283,-3.495],[10.413,-7.015],[6.221,-7.065],[6.159,-9.455],[6.426,-15.824],[7.061,-16.624],[7.08,-19.688],[4.427,-20.201],[4.409,-21.619]],
 viaWindows:[[1.914,-3.383],[10.237,-3.382],[10.48,-6.916],[6.307,-7.07],[6.309,-13.229],[6.448,-15.349],[10.117,-16.552],[10.405,-20.47],[9.892,-22.815]]
},
 {
 cosmetics:[[4.256,5.518],[4.256,-2.874],[4.256,-16.728],[4.813,-17.936],[9.664,-17.957],[11.923,-17.496]],
 scent:[[4.178,-11.714],[4.178,-18.188],[6.174,-18.179],[6.175,-22.193],[11.004,-22.193],[11.067,-20.624],[11.204,-18.934]],
 studio:[[4.192,-3.466],[7.982,-3.112],[8.002,-8.204],[12.039,-8.151],[12.177,-16.849],[16.199,-16.823],[17.197,-15.372],[18.228,-14.907]],
 counter:[[3.011,-12.565],[7.924,-12.635],[8.059,-17.732],[11.942,-17.681],[12.003,-16.207],[15.514,-16.242],[17.281,-15.094]]
},
 {
 maison:[[1.973,6.573],[1.973,.11],[1.973,-2.204],[2.446,-3.004],[2.465,-11.369],[3.906,-11.912],[4.904,-13.837],[5.204,-17.892]],
 glassCases:[[1.928,-1.524],[7.442,-1.65],[12.715,-1.298],[12.946,-3.017],[12.358,-5.71],[7.371,-5.692],[7.491,-10.123],[10.621,-10.165],[10.539,-13.523]],
 trunks:[[2.144,-2.472],[2.116,-5.614],[4.554,-5.904],[4.353,-11.977],[3.023,-12.302],[1.864,-12.751],[1.881,-17.359],[3.279,-18.827],[6.963,-18.815],[6.978,-20.594]],
 leather:[[12.481,-10.289],[13.301,-19.742],[5.625,-19.112],[5.337,-14.738],[6.571,-14.098],[7.898,-13.568],[10.684,-13.304],[13.257,-13.579]]
}
]
for(let [i,rows]of arboWalks.entries())for(let [key,row]of Object.entries(rows))
 routes[key]=row.map(t=>point(firstM[i].q,...t))
const gardens={
 gardenWest:[[-271.265,18.568],[-260.503,16.218],[-244.755,15.761],[-205.698,15.787],[-188.659,14.836],[-179.85,6.372],[-166.251,6.455],[-143.179,6.488],[-108.428,6.301]],
 bank:[[-247.196,7.393],[-248.219,17.732],[-238.638,16.245],[-224.503,16.311],[-224.396,24.507],[-204.778,24.121],[-202.153,18.982],[-197.26,16.426],[-194.917,17.347],[-194.918,27.56]],
 arcade:[[-258.156,15.476],[-265.356,17.168],[-267.925,28.317],[-267.884,44.676]]
}
for(const [id,line]of Object.entries(gardens))routes[id]=line.map(v=>pos(...v))
const jFronts={
 0:{
 tiffanyDoor:[[23.182,-4.251],[20.424,-7.093],[16.007,-11.534],[14.332,-9.392],[13.724,-7.957],[10.677,-6.665],[6.388,-6.656],[6.398,-11.265],[5.439,-15.538],[5.472,-19.348],[9.85,-19.637],[10.537,-17.027]],
 tiffanyCorner:[[16.044,-11.552],[18.657,-12.411],[20.087,-13.551],[20.492,-17.201],[20.467,-23.794],[18.666,-23.109],[13.576,-22.918],[10.168,-23.485],[9.836,-26.355],[15.797,-26.981],[19.339,-29.237]],
 tiffanySouth:[[6.388,-6.656],[5.051,-5.711],[5.051,-2.26],[1.959,-2.233],[1.996,-17.621],[2.211,-27.352],[11.893,-27.352]]
},
 1:{
 boutique:[[2.62,3.775],[2.62,-1.142],[3.294,-2.974],[3.473,-5.22],[3.657,-8.008],[3.646,-9.765],[2.48,-9.941]],
 display:[[3.391,-5.344],[1.809,-5.354],[.781,-5.741],[.776,-6.773],[2.107,-6.8],[1.822,-7.755]]
},
 2:{
 sofaStudio:[[3.168,2.665],[3.172,-1.04],[2.892,-4.631],[3.021,-7.913],[3.008,-10.462],[3.739,-11.994],[3.72,-15.429],[3.294,-17.866],[3.147,-19.729],[4.217,-20.223]],
 swatches:[[3.032,-4.846],[4.403,-4.981],[5.016,-4.653],[4.833,-3.6],[4.382,-2.82]]
},
 3:{
 linenRoom:[[2.493,2.085],[2.507,-1.424],[1.826,-3.218],[1.859,-5.562],[2.453,-6.812],[2.626,-9.65],[1.719,-11.024],[.861,-12.726],[.746,-14.422]]
}
}
for(let [i,rows]of Object.entries(jFronts))for(let [key,row]of Object.entries(rows))
 routes[key]=row.map(t=>point(jShops[i].q,...t))
console.log('Department stores, gallery, and cross aisles',tour(world,routes))
