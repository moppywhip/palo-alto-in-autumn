// Check visitor entrances and the entire privately laid-out parking
// field against the same collision and floor geometry as the native app.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,Batch} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {rooms,roomAt} from '../src/rooms.js'
import {mallRooms} from '../src/stanfordMall/rooms.js'
import {plan} from '../src/stanfordMall/index.js'
import {mallWalks,mallDrives} from '../src/stanfordMall/plan.js'
import {pos,local,point,site} from '../src/stanfordMall/axis.js'
import * as Q from '../src/stanfordMall/buildingWPlan.js'
import {tour} from './sidewalkTour.mjs'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const where=(x,z)=>local(x,z).map(t=>t.toFixed(2)).join(', ')
const signs=new Set(),batch=new Batch()
batch.growth=[]
setPrinter(id=>{signs.add(id);return [0,0,1,1]})
let tris=[0,0,0]
for(let [x,z,draw,record,r]of plan.blocks)for(let level=0;level<3;level++){
 batch.vi=batch.ii=batch.growth.length=0
 draw(batch,record,level)
 checkCell({x,z,extra:Math.max(r-64,0)},batch)
 assert(!batch.i.subarray(0,batch.ii).some(i=>i>=batch.vi),draw.name)
 tris[level]+=batch.ii/3
}
const from=(q,x,z)=>[(x-q.x)*q.u+(z-q.z)*q.v,(z-q.z)*q.u-(x-q.x)*q.v]
for(let [idx,[x,z,a,i,c,y]]of plan.cars.entries()){
 const [l,t]=specs[i],q=new Frame(null,x,z,a),label='parked car '+idx+' at '+where(x,z)
 assert(Number.isFinite(c),label)
 assert(g.inside(x,z),label+' missing from collision')
 for(let [u,v,k]of plan.cars.slice(0,idx)){
  const [left,back]=from(q,u,v)
  assert(Math.abs(left)>=l*.98||Math.abs(back)>=t*1.019,label+' touches car '+where(u,v))
 }
 for(let i of [0,1,-1])for(let j of [0,1,-1]){
  const [u,,v]=q.p(i*(l*.487),0,j*(t*.463))
  const h=plan.level(u,v)?.y
  assert(h<=y+.053,label+' overlaps curb '+where(u,v))
 }
 for(let [u,v,T,H,R,D]of plan.trees){
  let [i,j]=from(q,u,v)
  assert(Math.abs(i)>=l*.5+D*.51||Math.abs(j)>=t*.5+D*.51,label+' overlaps trunk '+where(u,v))
 }
}
for(let [s,q]of plan.guests){
 const msg=(s?'seat':'visitor')+' at '+where(q.x,q.z)
 assert(w.life.crowd.static.some(a=>a.x===q.x&&a.z===q.z),'missing '+msg)
}
for(let {name,arrival,grid}of mallRooms){
 const [x,z]=arrival
 const [X,Z,,,i,j]=grid,P=X+i/8,R=Z+j/8
 assert(!g.occupied(x,z,.34)&&!g.inside(x,z),name+' arrival')
 assert(!g.occupied(P,R,.32)&&!g.inside(P,R),name+' routing point')
 assert.equal(rooms[roomAt(P,R)]?.name,name)
}
const f=Q.W(null),n=Q.north(null),h=Q.street(null)
import {bloom,bb} from '../src/stanfordMall/bloomPlan.js'
const b=bloom(null)
const routes={
 anthro:[[-33.462,76.174],[-33.462,82.095],[-33.038,89.481],[-33.019,100.431],[-33.079,110.283],[-20.79,110.373],[-16.271,112.316],[-16.27,117.628]].map(v=>pos(...v)),
 terrain:[[-41.827,118.974],[-41.833,113.23],[-41.795,104.851],[-41.847,96.971],[-41.764,93.117],[-33.035,93.163]].map(v=>pos(...v)),
 eastSide:[[-33.471,92.947],[-20.03,92.961],[-18.997,89.665],[-18.42,84.169],[-8.16,83.619]].map(v=>pos(...v)),
 ddStair:[[-16.261,117.812],[-16.271,112.316],[-16.302,107.214],[-16.302,89.237],[-11.762,89.114],[-10.184,91.887],[-9.142,97.618],[-8.394,99.31],[-8.281,104.289],[-8.478,107.869],[-9.612,109.409],[-10.478,111.583],[-9.114,113.814]].map(v=>pos(...v)),
 portico:[[-45.892,71.833],[-40.49,71.69],[-34.157,70.789],[-28.032,70.953],[-22.075,70.211],[-15.258,69.817],[-8.203,69.742],[-2.671,69.86],[-2.508,65.141],[-1.431,57.822],[-0.953,49.263],[0.992,45.981],[3.294,43.882],[3.321,39.112]].map(v=>pos(...v)),
 rororiri:[[1.77,49.21],[-6.04,48.49],[-10.39,48.17],[-11.98,47.87]].map(v=>pos(...v)),
 jones:[[-15.26,69.81],[-15.5,64.54],[-16.83,63.54],[-17.02,61.42],[-16.49,60.71],[-16.22,60.66],[-14.61,60.57],[-14.34,59.59],[-14.55,57.65],[-15.84,57.39]].map(v=>pos(...v)),
 mejuri:[[-8.2,69.74],[-8.44,64.48],[-9.31,62.5],[-9.53,58.42],[-8.58,56.59]].map(v=>pos(...v)),
 crystal:[[-28.04,70.98],[-28.28,65.89],[-26.69,64.64],[-27.53,60.74],[-29.48,60.73],[-30.1,59.67],[-30.2,57.04],[-28.72,56.98]].map(v=>pos(...v)),
 minamoto:[[-22.07,70.21],[-22.31,64.72],[-21.3,64.03],[-21.5,61.05],[-21.74,59.31]].map(v=>pos(...v)),
 jenni:[[-40.49,71.69],[-40.79,65.15],[-42.19,64.33],[-42.44,60.88],[-41.28,60]].map(v=>pos(...v)),
 gorjana:[[-34.16,70.73],[-34.42,65.33],[-35.73,65.38],[-35.8,63.79],[-35.69,61.88],[-35.49,61.12],[-34.65,60.6],[-34.88,56.86]].map(v=>pos(...v)),
 terraceIn:[[7.35,30.35],[-0.51,29.62],[-4.45,29.26],[-7.88,29.4],[-14.44,28.61]].map(v=>pos(...v)),
 dining:[[-4.16,29.28],[-4.76,31.23],[-5.06,34.48],[-17.45,33.32],[-20.3,33.58],[-20.77,39.21],[-5.35,40.64],[-4.84,34.89]].map(v=>pos(...v)),
 southGarden:[[3.321,39.112],[4.713,38.944],[5.598,37.118],[6.522,30.374],[6.811,16.897],[7.324,5.108],[6.124,3.683],[2.744,3.057],[-42.821,4.814]].map(v=>pos(...v)),
 tipCross:[[15.004,8.267],[11.391,8.228],[8.362,8.223],[7.347,1.941]].map(v=>pos(...v)),
 secondCross:[[16.132,-6.618],[11.211,-6.711],[7.411,-6.797],[7.323,1.941]].map(v=>pos(...v)),
 aloFront:[[-12.631,4.714],[-12.631,10.471],[-15.232,10.715],[-16.024,13.121],[-16.021,14.797],[-15.375,14.997]].map(v=>pos(...v)),
 aloSide:[[5.719,21.022],[-0.779,20.995],[-3.778,21.012],[-15.316,21.227]].map(v=>pos(...v)),
 rails:[[-24.512,5.314],[-24.507,10.828],[-24.967,16.263],[-24.462,20.171]].map(v=>pos(...v)),
 vuori:[[-36.054,4.833],[-36.146,11.189],[-37.201,12.259],[-37.323,17.894],[-38.841,19.476]].map(v=>pos(...v)),
 northSouth:[[28.221,.995],[28.214,-65.171],[28.263,-70.213]].map(p=>point(b,...p)),
 westEast:[[-2.941,-34.302],[4.184,-34.302],[54.195,-34.302],[58.721,-34.302]].map(p=>point(b,...p)),
 raisedWalk:[Q.diag(-49.831,3.103),[34.435,124.971],[33.853,123.739],[31.249,120.891],[31.232,118.871],[31.385,111.98],[33.38,109.86],bb(28.221,.995)].map(v=>pos(...v)),
 southLoop:[[31.393,110.307],[20.454,109.731],[19.106,111.867],[17.288,113.911],[4.118,113.414],[3.441,102.757],[3.372,86.123],[2.858,73.379],[3.537,57.312],[3.321,39.112]].map(v=>pos(...v)),
 eastLoop:[[64.362,90.826],[63.617,78.982],[63.799,72.367],[63.328,61.667],[63.611,38.666],[62.477,35.146],[58.548,35.808],[33.103,36.306]].map(v=>pos(...v)),
 gardenGate:[[96,210.21],[96.208,189.148],[96.21,188.524],[94.625,186.615]].map(p=>pos(...p)),
 ecrGate:[[124.091,207.337],[122.17,207.997],[120.177,208.106],Q.diag(60.761,6.154)].map(p=>pos(...p)),
 diagonal:[[65.181,6.236],[41,6.248],[7,6.156],[1,4.124],[-2,3.397],[-13.04,3.215],[-49.83,3.103]].map(p=>point(f,...p)),
 northShack:[[8.17,4.44],[8.17,-2.369],[7.57,-3.88]].map(p=>point(n,...p)),
 patioShack:[[11.764,6.148],[11.764,-2.239],[14.081,-4.417],[17.019,-4.13]].map(p=>point(f,...p)),
 bistro:[[28.35,6.14],[28.327,-3.127]].map(p=>point(f,...p)),
 horse:[[Q.carriage,5.801],[Q.carriage,-1.745]].map(p=>point(h,...p))
}
// Ascend to the home gallery without changing the grade under the
// entrance, the orchard walk, or the corner of the covered patio.
for(let [u,v,h]of [[-16.301,107.127,.162],[-16.302,89.215,6.751],[-9.185,111.81,6.751],[-15.531,118.8,.147]]){
 const [x,z]=pos(u,v)
 assert(Math.abs(g.floor({x,z})-h)<.01,'Anthropologie level at '+u+','+v)
}
const result=tour(w,routes)
console.log('Stanford Shopping Center',plan.buildings.length,'buildings',plan.trees.length,'trees',plan.cars.length,'cars',plan.guests.length,'visitors',mallRooms.length,'interiors',signs.size,'signs',tris,'triangles')
console.log('Walked',Object.keys(routes).length,'routes in both directions',result)
