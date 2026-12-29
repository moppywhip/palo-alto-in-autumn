import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
import {specs} from '../src/motors.js'
import {setPrinter} from '../src/atlas.js'
import {villagePos,villageLocal} from '../src/villagePlan.js'
import {washCars,washCorner} from '../src/westEncWash.js'
import {westShops} from '../src/westShops.js'

import {encinaOffices,officeCars} from '../src/westEncOffices.js'
import {centerBlock} from '../src/westEncCenter.js'
import {greerProperty} from '../src/westEncGreer.js'
import {urbanFront,urbanCars} from '../src/westEncUrban.js'
import {studios81} from '../src/westEncStudios.js'
import {levettBuilding} from '../src/westEncLevett.js'
import {urbanDeck,urbanDeckCars} from '../src/westEncGarage.js'
import {gaulke,gaulkeCars} from '../src/westEncClinic.js'
import {amesSite} from '../src/westEncAmes.js'
import {drukerSite,drukerCars} from '../src/westEncDruker.js'
import {clarkSite} from '../src/westEncClark.js'
import {clementSite,clementCars} from '../src/westEncClement.js'
import {westinSite,westinCars} from '../src/westEncWestin.js'
import {sheratonSite,sheratonCars} from '../src/westEncSheraton.js'
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data,null),nav=world.nav
let samples=0,metres=0,cars=0,facades=0,triangles=0
const mesh=new Batch(10000)
function pos(x,z){return villageLocal(x,z).map(v=>v.toFixed(3)).join(',')}
function bounds(x,z,a,X,Z){
 const u=Math.cos(a),v=Math.sin(a)
 return {x,z,u,v,x0:Math.min(x,X)-.51,z0:Math.min(z,Z)-.51,x1:Math.max(x,X)+.51,z1:Math.max(z,Z)+.51}
}
function walk(name,pts){
 let seg=[]
 for(let i=0;i<pts.length-2;i+=2){
  const [x,z]=villagePos(pts[i],pts[i+1]),[X,Z]=villagePos(pts[i+2],pts[i+3])
  const a=Math.atan2(Z-z,X-x),d=Math.hypot(X-x,Z-z),n=Math.ceil(d*18)
  metres+=d
  let elevation=0
  for(let s of [1,-1]){
   let p=s===1?{x,z}:{x:X,z:Z},y=nav.floor(p)
   for(let j=0;j<=n;j++){
    const t=s===1?j/n:1-j/n,U=x+(X-x)*t,V=z+(Z-z)*t
    nav.move(p,U-p.x,V-p.z)
    const h=nav.floor(p)
    if(Math.abs(h-y)>.181||Math.hypot(U-p.x,V-p.z)>.003||nav.inside(U,V)||nav.occupied(U,V,.298))assert.fail(name+' blocked '+pos(U,V)+' at height '+h)
    elevation=Math.max(h,elevation)
    samples++
    y=h
   }
  }
  if(elevation<=.306)seg.push({...bounds(x,z,a,X,Z),name,d,y:.353,t:1.987})
  else{
   let start=0
   const at=i=>[x+(X-x)*i/n,z+(Z-z)*i/n]
   let h=nav.floor({x,z})
   for(let j=1;j<=n;j++){
    const [u,v]=at(j),H=nav.floor({x:u,z:v})
    if(j<n&&Math.abs(h-H)<.048)continue
    seg.push({...bounds(...at(start),a,u,v),name,d:d*(j-start)/n,y:h+.207,t:h+1.818})
    start=j
    h=H
   }
  }
 }
 return seg
}
// Polygon clipping lets the walking test also catch a low planter or
// overhanging sign which has been missed by the collision survey.
function hits(tri,x,z,X,Z,y,Y){
 let p=tri
 for(let [axis,k,h]of [[1,1,y],[1,-1,-Y],[0,1,x],[0,-1,-X],[2,1,z],[2,-1,-Z]]){
  let q=[]
  for(let i=0;i<p.length;i++){
   let a=p[i],b=p[(i+1)%p.length],r=k*a[axis]-h,t=k*b[axis]-h
   if(r>=0)q.push(a)
   if(r*t<0)q.push(a.map((v,i)=>v+(b[i]-v)*r/(r-t)))
  }
  if(!q.length)return false
  p=q
 }
 return true
}
function vehicles(list){
 for(const [x,z,a,type,,h]of list){
  const [l,d]=specs[type]
  assert(nav.inside(x,z),'Vehicle outside solids at '+pos(x,z))
  assert(world.lotCars.some(r=>r[0]===x&&r[1]===z&&r[5]===h),'Missing car at '+pos(x,z))
  if(h<1)assert(Math.abs(nav.floor({x,z})+(h===.127?.003:.004)-h)<.001,'Ground mismatch at '+pos(x,z))
  for(let [X,Z,b,i,,H]of world.life.list){
   const dx=X-x,dz=Z-z
   if((!dx&&!dz)||Math.abs((H??.137)-h)>2.17||Math.hypot(dx,dz)>6)continue
   const [L,D]=specs[i],co=Math.abs(Math.cos(b-a)),si=Math.abs(Math.sin(b-a))
   if(Math.abs(dx*Math.cos(a)+dz*Math.sin(a))<(l+L*co+D*si)*.5+.063&&Math.abs(dx*Math.sin(a)-dz*Math.cos(a))<(d+D*co+L*si)*.5+.063&&Math.abs(dx*Math.cos(b)+dz*Math.sin(b))<(L+l*co+d*si)*.5+.063&&Math.abs(dx*Math.sin(b)-dz*Math.cos(b))<(D+d*co+l*si)*.5+.063)assert.fail('Two cars overlap at '+pos(x,z)+' and '+pos(X,Z))
  }
 }
 return list.map(([x,z,a,t,,y])=>{
  const car={...bounds(x,z,a,x,z),x0:x-3.12,z0:z-3.12,x1:x+3.12,z1:z+3.12,y,dim:specs[t],tires:0}
  if(y===.004||y===.127){
   const [,W,,B]=specs[t]
   // The city asphalt is drawn by land.js, outside this group of buildings.
   for(let s of [-1,1])for(let r of [-1,1]){
    let u=x+s*B*.5*car.u-r*W*.436*car.v,v=z+s*B*.5*car.v+r*W*.436*car.u
    if(y===.127){
     assert.equal(nav.floor({x:u,z:v}),.124,'Wheel off the guest lot at '+pos(u,v))
     continue
    }
    assert.equal(nav.skin(u,v),1,'Wheel off road at '+pos(u,v))
    assert.equal(nav.height(u,v),0,'Different street grade at '+pos(u,v))
   }
  }
  return car
 })
}
// Test low plant cores as well as woody obstructions registered in navigation.
// A soft leaf may touch the shoe, but feet should not go through trunks.
function planting(routes){
 const s=data.shrub||[]
 for(let i=0;i<s.length;i+=3){
  const x=s[i]/8,z=s[i+1]/8,h=(s[i+2]%1000)*.01,r=Math.floor(s[i+2]/1000)*.01
  if(h<.284)continue
  for(const q of routes){
   if(x<q.x0-r||x>q.x1+r||z<q.z0-r||z>q.z1+r)continue
   const x0=x-q.x,z0=z-q.z,t=Math.max(0,Math.min(q.d,x0*q.u+z0*q.v))
   if(Math.hypot(x0-t*q.u,z0-t*q.v)<.129+r*.574)assert.fail(q.name+' through planting '+pos(x,z)+' at '+[r,h])
  }
 }
}
function check(set,park,points){
 const routes=points.flatMap(([k,...pts])=>walk(k,pts)),objects=vehicles(park)
 planting(routes)
 cars+=objects.length
 facades+=Object.keys(set).length
 for(let level=0;level<3;level++){
  for(let v of objects)v.tires=v.y===.004||v.y===.127?15:0
  for(let key of Object.keys(set)){
   const r=data.b.find(r=>r[0]===+key)
   assert(r&&westShops[key]===set[key],'Unwired id '+key)
   mesh.vi=mesh.ii=0
   westShops[key](mesh,r,level)
   const block=[...world.blocks.values()].find(c=>c.list.some(([,v])=>v===r))
   assert(block,'Missing streaming cell for '+key)
   checkCell(block,mesh)
   const {v,i,ii}=mesh
   triangles+=ii/3
   for(let j=0;j<ii;j+=3){
    let a=i[j]*5,b=i[j+1]*5,c=i[j+2]*5
    const t=Math.min(v[a+1],v[b+1],v[c+1]),T=Math.max(v[a+1],v[b+1],v[c+1])
    const x=Math.min(v[a],v[b],v[c]),X=Math.max(v[a],v[b],v[c]),z=Math.min(v[a+2],v[b+2],v[c+2]),Z=Math.max(v[a+2],v[b+2],v[c+2])
    if(!Number.isFinite(x+X+z+Z+t+T))assert.fail('Bad triangle at '+key)
    if(T<.124)continue
    const along=q=>[a,b,c].map(k=>[(v[k]-q.x)*q.u+(v[k+2]-q.z)*q.v,v[k+1],(v[k+2]-q.z)*q.u-(v[k]-q.x)*q.v])
    for(let s of routes){
     if(t>=s.t||T<=s.y)continue
     if(x>s.x1||X<s.x0||z>s.z1||Z<s.z0)continue
     if(hits(along(s),-.18,-.182,s.d+.18,.182,s.y,s.t))assert.fail(key+' clips '+s.name+' near '+pos(v[a],v[a+2])+' at '+[t,T,level])
    }
    for(let q of objects){
     const [L,W,H,B]=q.dim,h=q.y
     if(T<h-.007||t>h+H||x>q.x1||X<q.x0||z>q.z1||Z<q.z0)continue
     const p=along(q)
     if(hits(p,.023-L/2,.023-W/2,L/2-.023,W/2-.023,h+.134,h+H-.036))assert.fail('Vehicle at '+pos(q.x,q.z)+' clips '+key+' at '+pos(v[a],v[a+2])+' height '+[t,T,level])
     if(Math.abs(t-h+.004)<.001&&Math.abs(T-t)<.001)for(let k=0;k<4;k++){
      let u=B*(k&1?.5:-.5),w=W*(k&2?.436:-.436)
      if(hits(p,u-.003,w-.003,u+.003,w+.003,h-.006,h-.002))q.tires|=1<<k
     }
    }
   }
  }
  for(let v of objects)assert.equal(v.tires,15,'Wheels over unsupported area at '+pos(v.x,v.z))
 }
}
check(washCorner,washCars,[
 ['Encina side of Auto Pride',-30,-67,15,-67],
 ['El Camino entrance',-31,-65,-28.54,-53.7,-27.71,-47.4,-22.24,-41.727,-16.648,-42.342],
 ['Tunnel to the shop',-20.3,-45.6,-17.8,-45.82,-16,-46.7,-7.91,-51.337,-1.926,-51.255],
 ['Under the slatted canopy',-3.619,-51.688,3.112,-51.613,5.648,-51.425,8.417,-51.461,11.281,-51.42,11.297,-52.38],
 ['Village to the cashier',17.104,-41.938,16.761,-51.361,9.271,-51.46],
 ['End of the tunnel',17.346,-33.7,16.82,-52.143,16.995,-56.524,18.936,-57.132,19.535,-64,18.712,-68],
 ['Service lane',-12,-33.17,18,-33.041,21.267,-33.278],
 ['South of service hedge',-12,-29,-5,-28.754,17.266,-28.473]
])
check(encinaOffices,officeCars,[
 ['Along the angled highway sidewalk',-63.173,-118.998,-46.314,-82.421],
 ['From 825 past the stalls',-43,-81.71,0,-82.529],
 ['Feinberg vestibule',-28.271,-81.987,-28.192,-88.104,-31.165,-90.319,-31.306,-91.006],
 ['East office windows',-25.351,-91.639,-8.067,-91.981,-6.877,-92.846,-6.864,-100.866,-13.241,-101.296],
 ['Through the car park to 805',-3.458,-83.657,-2.365,-93.478,-3.781,-106.45,-17.529,-106.413,-21.982,-105.955],
 ['805 covered entry',-18,-101.431,-20.449,-105.792,-22.311,-105.723]
])
check(centerBlock,[],[
 ['Encina by the arch',0,-82.529,12.499,-82.414,31.491,-82.38,57.835,-82.963],
 ['Resident entrance',20.737,-81.985,20.786,-87.562],
 ['Center vestibule',29.751,-82.418,29.842,-86.716],
 ['Side portal',14.06,-82.309,14.018,-85.932,20.777,-85.678,20.831,-87.57],
 ['West garden',13.184,-82.142,13.357,-108.161,14.774,-114.554,14.229,-119.378],
 ['Back lane',10.691,-122.84,54.611,-123.092],
 ['Garden entrance',52.493,-82.799,52.171,-97.783]
])
check(greerProperty,[],[
 ['Path to the Greer front door',63.62,-82.714,63.706,-88.453,63.735,-91.143,60.83,-91.137],
 ['Encina near Urban Lane',56.151,-82.93,73.918,-83.121],
 ['Walk by the privet',74.298,-82.834,74.241,-119.965,74.674,-123.077],
 ['Behind the barn',58.311,-122.713,73.965,-122.701]
])
check(urbanFront,urbanCars,[
 ['Past the Encina warehouses',87.379,-83.115,111.97,-83.449,117.45,-83.072,120.22,-82.897,130.56,-82.962,134.82,-82.965],
 ['Lease frontage',92.605,-84.417,96.149,-84.733,102.869,-84.503],
 ['By the door to number 67',106.034,-83.23,106.528,-84.938,110.34,-84.831],
 ['Urban Lane by the service door',85.643,-86.078,85.404,-98.841,85.056,-110.354,85.651,-119.627],
 ['Behind 63 to 75',86.874,-122.057,101.561,-121.372,109.762,-121.482,121.521,-121.897,134.303,-122.46]
])
check(studios81,[],[
 ['At the clipped junipers',134.1,-82.935,138.36,-83.199,146.725,-83.326],
 ['Down the side of FGA and HYA',146.576,-83.517,146.856,-91.225,146.622,-99.323,146.713,-106.862],
 ['To the drawing room',146.388,-99.603,145.12,-99.709,144.614,-99.701],
 ['The rear workshop',146.565,-104.612,144.662,-104.531,142.049,-105.07]
])
check(levettBuilding,[],[
 ['Along Encina',146.725,-83.326,149.071,-84.427,160.224,-84.832,164.818,-84.928,174.682,-85.048,181.68,-85.108,191.117,-85.512],
 ['Main ramp',164.814,-85.117,164.784,-87.612,164.671,-90.798,164.592,-92.04],
 ['Side entrance',179.664,-85.294,179.319,-87.932,178.587,-89.678,177.728,-90.992],
 ['Along exit to garage',181.144,-85.113,181.851,-98.481,181.577,-107.628,181.128,-113.644,180.844,-123.591],
 ['PAMF side',180.8,-123.517,171.037,-123.445,155.227,-123.423,148.316,-123.319]
])
check(urbanDeck,urbanDeckCars,[
 ['Turn into Urban Lane',82.2,-122.32,82.018,-160.731,81.836,-167.362],
 ['Under the projecting decks',81.488,-138.57,102.686,-138.526,118.424,-138.879,141.081,-139.138,146.488,-139.36],
 ['Return under the parking structure',146.488,-139.36,146.652,-151.961,143.18,-155.321,101.76,-155.381,95,-154.351,82.05,-152.841],
 ['Parking cross aisle',93.742,-138.733,93.754,-155.112],
 ['Up the south gallery',144.962,-127.47,144.047,-128.419,140.366,-128.222,104.903,-127.724,96.605,-127.591],
 ['By the parking structure to 87',146.23,-123.311,119.346,-123.239,91.647,-123.14,80.315,-122.406],
 ['Flower court',82.465,-178.204,96.919,-178.447,115.379,-178.638,118.112,-175.448,120.225,-173.563],
 ['Garden radial',96.941,-186.358,96.956,-178.515,104.794,-170.927,106.257,-170.825,106.224,-186.826],
 ['Pergola from garage to north end',82.063,-166.145,87.742,-166.461,107.011,-166.776,118.671,-167.038,122.641,-168.641,126.253,-170.793,128.065,-174.772,128.161,-178.176,127.554,-181.763,125.603,-184.515,122.666,-186.307,118.909,-186.978,109.865,-187.118]
])
check(gaulke,gaulkeCars,[
 ['From El Camino past the monument',-94.925,-186.999,-80,-189.973,-68,-189.998,-59.714,-188.443,-57.994,-182.315,-53.411,-177.376,-45.841,-172.106,-4.611,-172.351,2.35,-172.514,6.228,-174.877,9.932,-178.583,12.452,-182.231,14.47,-186.871,14.771,-193.498,22.315,-193.498],
 ['Front sign',-94.496,-206.015,-93.576,-201.687,-93.656,-197.878,-81.116,-200.118,-68.268,-202.612],
 ['Under Lee portico',-31,-166.982,-10.911,-167.471,-1.311,-167.389,3.522,-167.946,7.853,-170.718,11.749,-174.457,14.338,-177.942],
 ['Lee south',-37.666,-132.461,-37.252,-128.511,-34.252,-127.328,16.701,-128.178,70.513,-129.359,73.499,-131.145,73.298,-162.576,69.999,-168.736,70.299,-175.511],
 ['Play boat',-53.614,-172.421,-43.11,-165.427,-43.317,-162.611,-45.925,-159.097],
 ['Arrival loop',14.771,-193.498,13.962,-199.72,11.631,-205.711,8.348,-209.781,2.175,-214.811,-38.12,-214.357,-45.486,-213.385,-52.335,-209.03,-57.548,-202.677,-59.988,-195.841,-59.714,-188.443],
 ['East Plaza centre arch',33.553,-175.552,76.364,-175.552],
 ['Southern arch',50.716,-172.412,65.224,-172.412],
 ['Northern arch',50.631,-178.719,65.234,-178.719],
 ['Urban Lane Plaza to Jamplis',19.713,-229.383,21.921,-230.606,23.353,-230.621,27.314,-228.055,33.409,-225.951,36.586,-225.694,41.348,-226.269,43.698,-226.953,45.071,-226.581,46.341,-225.571,47.461,-224.008,47.852,-221.541],
 ['Jamplis inner plaza',42.146,-184.567,42.218,-167.123]
])
check(amesSite,[],[
 ['Entry Court to Ames',-55.621,-210.49,-44.248,-217.399,-33.027,-218.54,-30.487,-220.156,-8.852,-220.286,0.482,-220.369],
 ['Ames service court to Wells',-30.487,-220.156,-29.612,-225.226,-30.236,-230.304,-30.538,-238.944,-30.973,-247.752,-30.67,-255.091,-30.281,-259.237,-10.47,-259.718,0.052,-259.379,8.028,-259.792],
 ['Through Ames side arbor',13.444,-259.177,12.979,-248.049,13.65,-237.626,20.121,-237.496,24.351,-239.49,28.669,-237.194],
 ['Urban Lane to the gardens',43.183,-256.591,41.163,-251.941,36.424,-245.313,28.461,-235.694,19.398,-225.534,12.426,-221.755,11.183,-218.864],
 ['Arcade garden seats',29.408,-236.433,32.235,-233.198,35.407,-232.485,38.652,-232.016,42.117,-233.346,45.774,-235.898,48.022,-239.481,48.868,-243.718],
 ['Ames to patio',14.015,-224.431,20.904,-228.537,24.281,-231.604,30.036,-237.559]
])
check(drukerSite,drukerCars,[
 ['Western stalls to door',-11.964,-309.528,-12.674,-285.319,-12.458,-276.231,-11.618,-269.697,7.915,-269.569,8.376,-272.631],
 ['Druker Building to Urban Lane',8.376,-272.631,8.163,-270.261,14.647,-270.131,15.199,-273.115,17.874,-278.143,15.743,-284.341,14.129,-291.073,14.979,-306.324],
 ['Westin to Wells',-48.697,-270.453,-32.215,-271.378,-15.312,-272.225,-12.194,-272.298],
 ['Wells Avenue crosswalk',16.992,-261.382,16.85,-269.881],
 ['Canopy and half-turn by Druker',-11.574,-309.967,-11.957,-300.581,-11.974,-288.13,-10.218,-280.517]
])
check(clarkSite,[],[
 ['Clark crosswalk to entrance',42.126,-255.263,58.912,-268.221],
 ['Covered walk east',55.07,-265.255,64.129,-253.534,70.96,-248.937,79.701,-243.351,85.424,-241.101],
 ['Return along the glass stairs',68.135,-250.931,58.992,-263.524,56.652,-266.476],
 ['West side to Wells',43.577,-268.505,37.895,-276.171,33.211,-280.355,30.813,-283.313,29.854,-287.729],
 ['Arcade beside the back drive',83.26,-232.338,82.783,-240.378,82.526,-248.414]
])
check(clementSite,clementCars,[
 ['Clement steps to vestibule',-108.341,-258.758,-105.981,-253.427],
 ['Clement return ramp',-109.269,-256.015,-108.438,-254.137,-114.34,-251.524,-113.79,-250.283,-106.023,-253.723],
 ['Clement west walk',-122.14,-255.923,-111.529,-231.965,-108.464,-225.709],
 ['Along Wells at 711',-122.536,-256.458,-99.693,-257.035,-83.884,-257.426,-71.621,-257.671,-68.938,-258.412],
 ['Wells to Clark',-128.035,-262.751,-82.617,-263.773,-34.373,-264.889,10.779,-265.851],
 ['Clement south service walk',-110.212,-232.878,-99.632,-232.965,-94.416,-234.888,-75.824,-234.791],
 ['Garden between 711 and 795',-99.817,-212.776,-94.503,-216.523,-89.379,-218.457,-83.778,-217.694,-79.938,-215.083]
])
check(westinSite,westinCars,[
 ['Westin arrival lane',-143.651,-306.446,-135.927,-305.195,-131.756,-302.368,-129.206,-297.668,-128.076,-296.944,-123.866,-297.061,-122.404,-295.766,-122.433,-294.599,-116.106,-294.717],
 ['Second side of the porte cochere',-116.383,-294.633,-116.601,-290.918,-119.222,-289.229,-124.124,-287.579,-129.835,-287.585],
 ['Bell cart to the Sun Room',-117.995,-302.653,-117.79,-296.861,-117.609,-292.314,-117.365,-284.829],
 ['El Camino past Westin',-145.883,-315.862,-140.528,-301.775,-136.992,-292.318,-136.152,-289.992,-133.728,-284.847,-130.025,-278.242,-125.462,-268.62],
 ['North side of Wells',-125.264,-268.927,-106.902,-269.464,-89.113,-269.74,-66.011,-270.078,-35.319,-270.866,-22.076,-270.878],
 ['Westin pool gate',-105.418,-269.558,-105.512,-273.3,-106.421,-276.27,-106.456,-278.245,-106.051,-279.764,-106.142,-285.037,-105.92,-286.957,-104.135,-288.258,-102.265,-288.122],
 ['Alongside basin',-102.545,-288.357,-99.463,-288.51,-99.269,-287.018,-97.331,-286.892,-97.311,-285.814,-97.128,-276.975,-97.874,-276.042,-102.022,-275.851],
 ['Wells garden',-68.273,-270.197,-68.48,-274.562,-68.593,-275.829,-69.001,-277.406,-71.055,-277.495,-71.594,-279.047,-71.511,-287.1,-70.279,-288.429],
 ['Wells garden terrace',-68.4,-275.694,-67.118,-274.882,-64.969,-275.209,-61.086,-278.506,-61.118,-281.37,-61.336,-282.625],
 ['East room garden',-30.989,-270.68,-31.123,-276.916,-31.715,-278.316,-31.973,-283.872,-31.97,-289.421],
 ['North along Westin',-126.281,-313.994,-94.615,-314.75,-77.461,-315.15,-50.66,-315.544,-24.778,-315.845],
 ['Blue urns',-78.363,-315.159,-78.277,-311.713,-78.307,-308.57,-82.637,-306.74,-85.539,-306.607,-86.411,-306.575],
 ['Second urn court',-49.144,-315.41,-49.008,-308.864,-46.27,-307.88,-45.612,-306.436,-45.602,-303.923,-43.228,-303.913,-40.771,-304.16],
 ['Wells to the north lot',-21.673,-270.907,-21.488,-281.367,-21.716,-292.128,-22.128,-315.883]
])
// Check the surrounding ground-level parking bays drawn by parking.js
// against the reconstructed wings, as well as the cars on the raised drive.
const guestBays=world.lotCars.filter(([x,z,a,t,c,h])=>x>-403&&x<-255&&z>85&&z<232&&h===.127)
assert(guestBays.length>0,'Missing guest parking at the Sheraton')
check(sheratonSite,sheratonCars.concat(guestBays),[
 ['Sheraton monument and west drive',-150.145,-322.925,-145.571,-328.306,-137.197,-336.228,-130.502,-344.915,-124.591,-350.384,-125.88,-356.608,-130.144,-363.625,-124.868,-367.402,-119.898,-370.911,-111.438,-375.726,-106.628,-379.434],
 ['Westin to meeting rooms',-148.333,-315.872,-148.746,-325.12,-151.742,-336.795,-154.79,-347.378,-157.787,-361.185,-161.479,-371.653,-154.547,-376.277,-149.552,-380.043,-143.962,-384.347],
 ['Water feature and canopy',-160.678,-363.61,-155.947,-375.045,-152.376,-377.498,-147.641,-379.634,-145.874,-373.348,-146.121,-360.833,-143.532,-353.313,-135.856,-349.691,-133.421,-352.142,-130.005,-355.13,-128.554,-358.09,-129.627,-363.708],
 ['South arrival',-147.889,-326.53,-137.963,-335.553,-130.537,-344.468,-123.454,-351.806,-121.631,-356.795,-124.208,-360.499,-127.235,-365.476],
 ['Bell carts to reception desk',-131.087,-372.5,-128.298,-368.293,-126.637,-366.248,-123.136,-368.657,-119.434,-370.564,-115.394,-371.108],
 ['Open-air arcade',-87.455,-350.642,-92.074,-357.452,-97.72,-365.836,-106.933,-379.009,-113.536,-390.008,-116.093,-393.721],
 ['Grill and Fitness Center',-89.714,-354.07,-91.189,-355.956,-90.075,-356.899,-91.323,-356.012,-96.671,-363.623,-95.404,-364.744],
 ['Reception patio',-120.632,-343.667,-120.44,-346.325,-118.157,-348.676,-115.753,-347.961,-112.719,-346.634,-110.229,-346.59,-109.096,-347.386],
 ['Second side of the pergola',-119.538,-356.625,-117.186,-358.165,-115.11,-355.162,-108.424,-359.394,-98.365,-366.408],
 ['Poolside',-112.832,-387.976,-110.298,-389.607,-106.312,-393.344,-103.037,-388.23,-102.296,-386.163,-104.694,-384.874,-106.478,-383.985,-108.041,-383.651,-108.971,-383.28],
 ['Pool east side',-100.558,-404.241,-98.131,-399.78,-93.287,-392.494,-89.314,-386.501,-87.873,-384.018],
 ['West threshold to east lobby',-143.727,-375.744,-139.725,-378.128,-136.835,-380.699,-134.956,-381.664,-126.895,-386.517,-116.118,-393.682,-105.247,-400.965,-96.836,-406.43,-86.349,-414.244,-73.35,-422.723,-64.988,-427.914],
 ['Under the gallery',-130.133,-377.021,-133.252,-382.27,-131.662,-383.537,-125.463,-387.511,-122.272,-390.399,-116.284,-393.876],
 ['Koi fountain',-105.686,-400.308,-108.798,-404.689,-110.97,-408.614,-113.178,-412.502,-114.315,-417.667,-116.28,-421.894],
 ['Timber crossings',-116.496,-421.828,-116.909,-422.752,-113.875,-433.307,-113.71,-435.691,-115.25,-439.044,-117.004,-441.391,-120.682,-444.596,-125.227,-441.636,-130.981,-437.876],
 ['Garden north end',-130.893,-437.869,-134.089,-436.436,-136.246,-436.972,-138.873,-440.46,-138.372,-442.849,-131.296,-447.439,-124.798,-451.444,-121.293,-446.453,-120.734,-444.571],
 ['Caltrain side arrival',-40.122,-385.803,-48.939,-402.692,-62.655,-424.219,-72.782,-422.993,-92.681,-409.796],
 ['Palo Alto Building south exit',-58.415,-373.113,-55.788,-374.942,-52.016,-377.553,-48.656,-386.287,-44.752,-390.376],
 ['Stanford Building garden doors',-112.394,-410.284,-114.3,-413.319,-114.82,-415.829,-115.486,-418.7,-117.12,-418.539,-118.778,-417.188],
 ['Stanford Building west',-156.754,-464.484,-162.677,-470.586,-171.947,-465.597,-175.272,-459.233,-175.053,-453.3,-165.287,-433.907,-166.318,-425.106,-158.965,-410.409,-155.51,-401.789,-149.216,-392.976]
])
console.log(facades+' buildings, '+cars+' parked vehicles supported, '+Math.round(metres)+' m walked in both directions, '+samples+' samples and '+triangles+' triangles checked')
