import {M,pi,sin,cos,cos as C,rng,tint} from '../palette.js'
import {bush,tuft} from '../garden.js'
import {sign} from '../atlas.js'
import {perimeter,site,local,point,pos,along,grade,rectangle,range,arc} from './axis.js'
import {diag,quarryWalk,bearing,tipU,tipZ,party} from './buildingWPlan.js'
import {bays,pitch,pod,lamp,crossing,arrow,stop} from './parking.js'
import {slat,streetItem,border,hedge,scatter} from './walk.js'
import {blades,drifts} from './flowers.js'
import {milk,black,letters} from './shopfront.js'

const pale=0xcab99e,ivory=0xede3cd,cut=0xb5aa97,gray=0xa69b8a,dark=0x867861
const bark=0x71513b,walk=0xd9cdbd,gold=0xe3b545,copper=0x996245
const breeze=0x42563b
export function pad(plan,p,y=.15,c=walk,m=M.CONCRETE,sku=2){
 plan.surface(p,y,m,c,sku,6.076)
 plan.rim(p,y,0,cut)
}
function median(plan,p){
 plan.surface(p,.124,M.SOIL,bark,0)
 plan.rim(p,.164,0,cut)
 for(let j=0;j<p.length;j++)slat(plan,p[j],p[(j+1)%p.length],.171,.167,cut,M.CONCRETE)
}
export function grove(plan,rows){
 for(let [x,z,k,h,r,d]of rows)plan.tree(x,z,k,h,r,d||r*.099)
}
function pylon(b,[x,z,a],l){
 const p=site(b,.133).sub(x,z,a),c=0xe6dac5
 p.box(0,1.084,0,3.906,2.018,.406,c,M.LIMESTONE,31)
 p.box(0,.273,.011,3.991,.443,.447,0xbab2a5,M.LIMESTONE,31)
 const panel=0x202b2b
 p.box(0,1.292,.206,3.447,1.258,.067,panel,M.METAL)
 for(let [name,w,h,y]of [['STANFORD',1.669,.226,1.409],['SHOPPING CENTER',2.986,.221,1.117],['A SIMON MALL',1.183,.091,.823]]){
  letters(p,0,y,.242,w,h,name,milk,'"Avenir Next",sans-serif',600,2,false,.023,false)
 }
 for(let s of [-1,1]){
  const t=.096*s
  let diamond=[[t-.098,1.707],[t,1.792],[t+.098,1.707],[t,1.622]]
  for(let i=0;i<4;i++){
   const u=diamond[i],v=diamond[(i+1)%4]
   p.beam([u[0],u[1],.266],[v[0],v[1],.266],.033,.024,ivory,M.METAL)
  }
 }
 if(l)for(let i=-2;i<=2;i++)p.front(i*.662,1.074,.202,.006,2.013,0xa3998b,M.PLA)
}
export function monument(plan,x,z,a){
 const f=site(null).sub(x,z,a)
 plan.nav.push(g=>g.rect(f,0,0,3.973,.451))
 plan.add(x,z,2.1,pylon,[x,z,a])
 const [X,Z]=local(...point(f,0,1.064))
 plan.add(X,Z,3.98,(b,k,l)=>{
  if(!l)return
  let q=site(b,.143).sub(X,Z,a),r=rng(872095)
  for(let j=-2;j<=2;j++)blades(q,j*.821,.034,.605,.359,.697,r.pick([0xb8c653,0x698036,0x70823c,0x789a4d]),r,l===2?16:8)
  drifts(q,0,0,.268,3.437,.507,l,4,2,.359)
  for(let s of [-1,1])drifts(q,2.396*s,0,-.28,1.147,1.48,l,4,1,.797)
 })
}
function stripes(plan,a,b,v,X,d=.092,y=.156,c=0xb8a58b){
 for(let u=a;u<=b;u+=X)slat(plan,diag(u,v[0]),diag(u,v[1]),d,y,c,M.STONE)
}
// The stone path near Building W broadens to an orchard grid. The quieter
// second entrance is the short perpendicular path to the Quarry sidewalk.
function orchard(plan){
 plan.surface([[75.383,173.931],[76.184,173.227],[98.754,193.103],[98.527,203.967],[75.412,203.966]],.155,M.GRAVEL,0xccb795,2)
 slat(plan,[75.389,205.029],[98.576,205.029],1.818,.16,0xb39d7c,M.AGGREGATE)
 slat(plan,[96.328,188.671],[96.042,210.228],2.493,.163,0xd3c6ab,M.AGGREGATE)
 slat(plan,[74.737,175.534],[74.853,207.214],.987,.159,0xcebea6,M.AGGREGATE)
 const wells=[
  [77.203,177.692,6,4.57,3.14],[77.343,183.401,14,7.68,2.558],
  [77.183,189.072,10,8.13,2.996],[82.751,189.063,10,7.197,2.425],[88.375,189.09,10,11.419,2.979],
  [77.204,194.607,10,7.212,2.794],[82.694,194.557,10,8.111,2.719],[88.397,194.614,10,7.78,2.483],[94.036,194.619,10,8.51,2.971],
  [77.213,200.174,10,8.163,2.512],[82.731,200.223,10,7.81,2.735],[88.36,200.205,10,7.971,2.762],[94.029,200.194,10,7.61,2.371]]
 grove(plan,wells)
 for(let [x,z,k,h,r]of wells){
  const q=rectangle(x,z,1.617,1.671)
  plan.surface(q,.163,M.SOIL,0x6d503b,0)
  for(let i=0;i<4;i++)slat(plan,q[i],q[(i+1)%4],.061,.171,0x938771,M.METAL)
 }
 for(let [x,z,k,h,r]of [[99.091,201.587,16,11.297,4.995],[105.118,202.911,5,6.524,3.062],[108.214,208.022,16,8.735,4.344],[114.536,208.471,5,8.271,3.924],[100.276,207.747,16,9.651,3.941]]){
  plan.tree(x,z,k,h,r,r*.092)
 }
 const greenWing=[[102.013,195.243],[105.434,196.676],[117.892,208.765],[118.751,210.506],[106.399,211.147],[102.099,210.256]]
 plan.surface(greenWing,.157,M.SOIL,bark,0)
 for(let [x,z]of [[76.113,206.839],[82.713,206.875],[88.447,206.886],[93.994,206.72]]){
  plan.tree(x,z,2,8.114,2.59,.321)
 }
 hedge(plan,[74.828,208.872],[94.354,208.271],1.963,1.067,.156,0x557138)
 hedge(plan,[102.774,208.866],[114.63,209.064],1.914,.812,.161,0x5a733c)
 hedge(plan,[103.712,197.61],[115.058,207.932],1.858,.869,.159,0x6a7934)
 border(plan,[75.622,209.919],[83.491,209.781],.787,5,.164,.374)
 border(plan,[91.277,209.472],[94.434,209.377],.684,3,.164,.372)
 border(plan,[102.894,210.039],[110.747,210.094],.804,1,.164,.545)
 for(let [x,z,a]of [[81.617,182.151,-2.401],[87.92,185.181,-2.401],[93.081,189.496,-2.401]]){
  const q=site(null,.157).sub(x,z,a)
  plan.nav.push(g=>g.rect(q,0,0,2.213,.594))
  plan.add(x,z,1.291,(b,k,l)=>{
   const s=site(b,.157).sub(x,z,a)
   s.box(0,.218,0,2.22,.415,.606,cut,M.AGGREGATE,31)
   s.box(0,.441,0,2.247,.049,.639,0xac8562,M.PLANK,31)
   if(l)for(let i=-2;i<=2;i++)s.flat(0,.468,.121*i,2.231,.009,0x6c4c36)
  })
  plan.bench(q,2,.857)
 }
 plan.seat(site(null,.157).sub(87.563,184.861,-2.401),23)
 scatter(plan,[
  [78.913,180.409,.114,'locker'],[81.771,181.028,.732,'bin'],
  [...diag(13.366,8.236),.731,'light'],[...diag(23.561,8.311),.731,'light'],[...diag(38.616,8.417),.731,'light'],
  [...diag(58.232,8.261),.731,'light'],[93.898,191.952,-2.401,'bench',2.081],
  [85.147,182.188,-2.403,'urn',0],[91.153,186.613,-2.403,'urn',2]
 ],.159)
}
function restaurantGround(plan){
 const outer=[...perimeter.slice(0,4),[74.042,210.982],[73.713,209.788],[73.717,177.709],[73.243,174.583],[72.114,172.914],diag(5.481,7.233),diag(-.931,7.233),diag(-.931,-2.614),[74.177,155.639],[75.074,154.966],[119.52,155.287],[120.271,154.799],[121.107,153.029],[127.011,153.094],perimeter.at(-1)]
 pad(plan,outer)
 // The stalls stop at the concrete walk outside Shake Shack. The light
 // canopy straddles the path to the accessible spaces and curbside pickup.
 slat(plan,[76.334,155.217],[118.434,155.519],.164,.159,0xa64636,M.PLA)
 hedge(plan,[94.15,157.583],[99.117,157.584],.723,.557,.153,0x698346)
 border(plan,[100.53,157.47],[106.429,157.469],.703,3,.155,.46)
 hedge(plan,[119.061,157.413],[120.827,161.199],1.414,.817,.153)
 const edge=[[120.51,155.327],[121.241,153.227],[126.971,153.28],[126.435,177.918],[120.722,177.431]]
 const verge=[[120.029,188.222],[125.997,187.977],[125.737,199.001],[124.844,204.816],[120.139,202.811]]
 plan.surface(edge,.158,M.SOIL,0x795338,0);plan.surface(verge,.158,M.SOIL,0x735642,0)
 for(let [a,b]of [[[121.159,161.872],[121.695,176.744]],[[125.623,154.161],[125.256,177.722]],[[124.588,188.351],[123.613,201.772]],[[121.134,188.866],[121.048,201.014]]])hedge(plan,a,b,1.613,.792,.158)
 border(plan,[121.355,177.853],[125.029,178.087],1.139,4,.161,.681)
 border(plan,[121.086,188.133],[125.29,187.715],1.025,4,.164,.66)
 grove(plan,[
  [123.913,163.843,16,13.47,6.201,.631],[123.659,174.101,16,9.339,4.296,.395],
  [124.641,178.805,5,6.65,2.714,.315],[123.844,195.882,16,13.644,5.87,.743],
  [122.821,201.521,5,7.414,3.771,.379]])
 scatter(plan,[[123.248,186.218,pi*.5,'bin'],[122.139,156.847,.161,'light'],[119.342,205.685,.731,'urn',3]])
 // A spine of score lines runs directly to the pedestrian bridge between
 // Bloomingdale’s and the two low restaurants.
 for(let v of [4.994,7.197]){
  slat(plan,diag(-.848,v),diag(66.451,v),.114,.162,0xbdab90,M.AGGREGATE)
 }
 stripes(plan,1.238,65.793,[4.998,7.183],2.21,.013,.164,0xa2927d)
 stripes(plan,3.449,62.436,[.28,4.968],2.21,.011,.157,0xa89580)
 // Keep the propped glass door and all traffic lanes at least 2 m clear.
 scatter(plan,[[74.377,160.75,0,'urn',0],[90.03,157.118,pi,'bins'],[75.076,158.68,pi,'bin']])
 for(let [x,v,k,s]of [[4.321,2.449,'urn',0],[9.692,4.421,'bin'],[17.129,4.098,'urn',1],[48.612,4.155,'urn',4],[50.674,4.138,'urn',0],[54.337,4.206,'urn',2]])streetItem(plan,...diag(x,v),bearing,k,s)
 for(let [a,b]of [[46.318,49.568],[51.346,53.621],[55.075,61.491]])border(plan,diag(a,3.475),diag(b,3.475),1.161,4,.151,.635)
 for(let [a,b,j]of [[1.571,8.711,2],[20.526,28.085,0],[29.877,34.171,1],[43.641,49.51,3]])border(plan,diag(a,8.107),diag(b,8.107),.954,j,.158,.464)
 plan.stroll(...diag(.753,6.123),...diag(65.251,6.031),.793,13.551,.15)
 orchard(plan)
}
function crossingWalk(plan){
 // The oaks and crabapples follow the roughly 42° crossing of the
 // parking field. The western island broadens towards the ring road.
 const p=[[14.278,129.739],[23.682,123.581],[29.211,120.982],[31.393,120.571],[39.791,120.613],[41.812,120.864],[43.794,122.38],[44.443,124.412],[44.419,130.967],[45.877,132.658],diag(-13.558,-1.631),diag(-11.18,-.931),diag(-11.139,6.244),diag(-12.27,7.014),diag(-49.021,7.072),[30.618,133.367],[29.048,136.592],[27.979,136.699],[27.557,135.57],[27.719,132.041],[26.619,131.182],[14.386,131.051],[13.548,130.79]]
 pad(plan,p)
 let ribbon=[diag(-52.19,1.096),diag(-11.214,1.096),diag(-11.234,5.144),diag(-50.837,5.138)]
 plan.surface(ribbon,.156,M.AGGREGATE,0xd8c3a8,2)
 for(let v of [1.149,5.051])slat(plan,diag(-50.832,v),diag(-11.179,v),.14,.162,copper)
 stripes(plan,-49.512,-11.57,[1.273,4.967],2.336,.034,.163,0xb99776)
 let trees=[[-48.163,-.48,10,6.21,2.811],[-38.413,-.364,10,7.433,3.351],[-32.079,-.144,15,6.525,2.82],[-27.587,.041,14,4.44,1.65],[-17.006,.124,10,8.344,3.193],[-11.816,-.221,10,6.13,2.26]]
 for(let [u,v,k,h,r]of trees){
  plan.tree(...diag(u,v),k,h,r,r*.098)
  const island=range(u-.864,v-.835,u+.869,v+.823).map(p=>diag(...p))
  plan.surface(island,.161,M.SOIL,0x765339,0)
 }
 grove(plan,[[32.642,127.091,6,6.763,2.812],[39.789,125.184,5,5.331,2.45],[41.381,130.719,10,6.741,2.916]])
 for(let [u,v,a,s]of [[-48.817,5.556,1,3],[-38.211,5.757,1,2],[-28.773,5.926,1,4],[-17.541,5.573,1,4]]){
  let k=a===1?bearing+pi:bearing
  streetItem(plan,...diag(u,v),k,'bench',2.123)
 }
 plan.seat(quarryWalk(null).sub(-37.876,5.715,pi),23)
 plan.seat(quarryWalk(null).sub(-28.393,5.879,pi),31)
 for(let [u,v,k,t]of [[-43.291,5.997,'light'],[-32.438,5.904,'light'],[-18.464,.519,'light'],[-46.367,5.729,'urn',1],[-20.532,5.764,'urn',0],[-13.077,5.747,'bins']])streetItem(plan,...diag(u,v),bearing+pi,k,t)
 for(let [a,b,v,c]of [[-46.962,-40.138,.47,4],[-34.572,-27.866,.518,5],[-20.357,-13.991,.615,2],[-40.771,-33.792,6.722,0],[-27.186,-20.518,6.626,3]])border(plan,diag(a,v),diag(b,v),.731,c,.163,.478)
 streetItem(plan,49.148,133.111,bearing,'bikes',3)
 plan.stroll(...diag(-49.771,3.111),...diag(-12.118,3.208),.916,12.886,.156)
 crossing(plan,...diag(-11.159,3.389),...diag(-.922,3.389),3.559,10,'table')
 crossing(plan,31.38,111.954,31.233,120.654,3.811,8,'table')
 plan.stand(quarryWalk(null).sub(-21.429,4.398,.26),26)
 plan.stand(quarryWalk(null).sub(-20.518,4.471,-2.83),31)
}

export function quarry(plan){
 restaurantGround(plan)
 crossingWalk(plan)
}
