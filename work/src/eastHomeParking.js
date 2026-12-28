// The parking rows turn with the tower wings on the Webster side.
// Each car, marking and wheel stop uses the same measured parking bay.
import {sedan as everettCar} from './eastEverett360Plan.js'
import {everettParking} from './eastEverettYard.js'
import {carsForest411} from './eastForestGardens.js'
import {forest400Cars} from './eastForest400Drive.js'
import {courtGuestCars} from './eastWaverleyGarden.js'
import {courtCar} from './eastWaverley646.js'
import {cars635} from './eastWaverley635.js'
import {sullivanCars} from './eastHamilton550Parking.js'
import {parking524} from './eastHamilton524.js'
import {clinicCars} from './eastHamilton512.js'
import {emmaCar} from './eastHomeEmma.js'
import {porchCars} from './eastHomePorches.js'
import {triplexCars} from './eastHomeTriplex.js'
import {addisonCars as courtCars944} from './eastHomeAddison.js'
import {car471} from './eastHome471.js'
import {cedarCars} from './eastHome939.js'
import {porch935Cars} from './eastHome935.js'
import {clarkCars} from './eastHomeClark.js'
import {cars521} from './eastHome521.js'
import {condoCars} from './eastHome911.js'
import {lowCars} from './eastHomeLow.js'
import {laneCars} from './eastHome540.js'
import {homerPairCars} from './eastHomeHomerNew.js'
import {flatsCars} from './eastHomeForestFlats.js'
import {courtyardCars} from './eastHomeForestHomes.js'
import {guestCars} from './eastHomeGuest.js'
import {rankinCar} from './eastHomeRankin.js'
import {charlesCars} from './eastHomeCharles.js'
import {kipTandem} from './eastHomeKiplingSouth.js'
import {kipCars} from './eastHomeKipling.js'
import {woodHouseCar} from './eastHomeWoodHeritage.js'
import {woodsCars} from './eastHomeWoodParking.js'
import {addisonCars} from './eastHome980.js'
import {patioCars} from './eastHome750.js'
import {websterCars} from './eastHome734.js'
import {surgeryCars} from './eastHome706.js'
import {courtCars} from './eastHome457.js'
import {downingCars} from './eastHome454.js'
import {klayCars} from './eastHome555.js'
import {forestCars} from './eastHomeGarage.js'
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {paint,specs} from './motors.js'
import {sign} from './atlas.js'
import {border,pair} from './eastHomeParts.js'
import {bush} from './garden.js'

const chalk=0xe3dfce,asphalt=0x706f68,curb=0xaea390
const iron=0x4a4943,h=pi/2
const bays=[
 // First center, rotation, pitch, number, inward end and empty spaces.
 [650.643,440.941,-.2594,2.788,15,-1,[0,3,13]],
 [662.201,436.383,-.2552,2.786,11,1,[4,7]],
 [661.342,503.479,.2524,2.788,13,-1,[1,4,11]],
 [668.824,518.017,.2524,2.783,11,1,[3,8,10]]
]
const cars=[]
for(let [x,z,a,p,n,s,empty] of bays){
 const base=new Frame(null,x,z,a),R=rng(x+z*11.315)
 for(let j=0;j<n;j++){
  if(empty.includes(j))continue
  const type=R.pick([0,0,1,2,2,2,3,4,5,6,6,8,9,10,11])
  const q=base.sub(R.b(-.097,.098),p*j+R.b(-.077,.077),R.b(-.029,.029)+((R()<.216)===(s>0)?pi:0))
  const color=R()<.362?R.pick([0x30302f,0xecece1,0xa09b91,0xd3d3ce]):R.pick(paint)
  cars.push([q.x,q.z,q.a,type,color,.143])
 }
}
export function eastCars(){
 return cars.concat(everettParking,[everettCar],carsForest411,forest400Cars,courtGuestCars,courtCar,cars635,sullivanCars,parking524,clinicCars,forestCars,courtCars,downingCars,klayCars,surgeryCars,websterCars,patioCars,addisonCars,woodsCars,woodHouseCar,kipCars,kipTandem,charlesCars,emmaCar,porchCars,triplexCars,courtCars944,car471,cedarCars,porch935Cars,clarkCars,cars521,condoCars,lowCars,laneCars,homerPairCars,flatsCars,courtyardCars,guestCars,rankinCar)
}
function outline(f,A,B,w,t,c,y=.142){
 const len=Math.hypot(A[0]-B[0],A[1]-B[1])
 const q=f.sub((A[0]+B[0])*.5,(A[1]+B[1])*.5,Math.atan2(B[1]-A[1],B[0]-A[0]))
 q.box(0,y+t/2,0,len+.028,t,w,c,t<.022?M.PLA:M.CONCRETE,31)
}
function ramp(f,l,u,v,a,txt){
 const q=f.sub(u,v,a)
 q.pole(0,0,.148,1.844,.026,iron,M.METAL,.026,7)
 q.box(0,1.788,0,.37,.403,.052,0x384a53,M.METAL)
 q.front(0,1.785,.034,.334,.367,0xf6efde)
 if(l){
  q.front(0,1.908,.039,.313,.084,0x386764)
  sign(q,0,1.91,.043,.278,.056,txt,0xfff5d8,'Sans',689,1.1)
  sign(q,0,1.771,.043,.299,.084,'PARKING',0x26543c,'Narrow',650,1.2)
  sign(q,0,1.689,.043,.293,.055,'ONLY',0x34573e,'Narrow',650,3)
 }
}
function curbIsland(f,l,x,z,s){
 const q=f.sub(x,z,s===1?0:pi)
 q.box(0,.171,0,2.866,.114,3.132,curb,M.CONCRETE)
 q.flat(0,.241,0,2.603,2.871,0x79573c,M.SOIL)
 if(l){
  const R=rng(x)
  for(let j=0;j<8;j++)bush(q,R.b(-1.014,1.069),.238,R.b(-1.097,.995),.446,.583,tint(0x64733b,R.b(.723,1.118)),R,l)
 }
 q.pole(.163,.419,.255,.824,.066,iron,M.METAL,.065,7)
 q.pole(.163,.419,1.071,.132,.068,0xffeabd,M.GLOW,.068,7)
 q.pole(.163,.419,1.207,.052,.075,iron,M.METAL,.069,7)
}
export function websterCourt(b,l,nav){
 const f=new Frame(b)
 if(nav){
  for(let [x,z,a,k] of cars){
   const [d,w]=specs[k]
   nav.rect(new Frame(null,x,z,a),0,0,d-.115,w-.052,.076)
  }
  for(let [x,z] of [[660.928,481.893],[661.304,499.949]])nav.rect(f,x,z,2.844,3.112,.012)
  for(let [x,z] of [[649.261,435.333],[657.511,474.541],[656.697,508.394],[669.933,466.365],[667.414,513.485],[658.871,546.71]])nav.disc(x,z,.059)
  return
 }
 // North visitor lot, the U-shaped drive and the southern exit are a
 // single surface. The main walking strip on Webster is left clear.
 b.poly([[646.047,438.474,654.029,431.971,663.907,431.962,666.512,440.462,671.993,461.762,672.793,473.589,672.992,478.994,674.221,481.226,680.842,483.045,680.823,497.284,673.883,498.832,671.607,501.618,668.487,506.071,666.929,513.623,672.513,514.656,664.697,544.102,661.512,547.035,658.412,554.713,652.924,554.765,654.104,548.715,648.813,547.318,646.773,544.631,649.153,535.613,658.213,499.611,658.696,494.226,658.724,487.306,658.411,482.119,657.617,478.542]],.137,asphalt,M.ROAD)
 const lines=[[646.231,438.081,654.214,431.735],[663.824,432.044,672.024,461.613],[672.027,461.591,673.089,479.101],[666.941,513.695,672.454,514.783],[672.454,514.782,664.742,544.091],[664.742,544.091,661.495,547.054],[658.373,554.367,661.495,547.054],[652.859,554.299,654.061,548.597],[654.061,548.597,648.699,547.393],[648.699,547.393,646.648,544.662]]
 for(let [x,z,X,Z] of lines)outline(f,[x,z],[X,Z],.156,.119,curb)
 // Channing-side curb cut and the diagonal exit on Webster.
 b.poly([[652.893,554.441,658.442,554.378,658.947,557.61,651.941,557.57]],.153,0xb6aa98,M.CONCRETE)
 b.poly([[673.126,479.123,675.744,481.173,677.381,482.342,677.352,498.332,674.663,499.157,672.686,501.013]],.154,0xb6aa98,M.CONCRETE)
 for(let [x,z,a,p,n,s,empty] of bays){
  const q=f.sub(x,z,a)
  q.flat(0,.139,p*(n-1)*.5,5.425,p*n,0x6c6b63,M.ROAD)
  for(let i=0;i<=n;i++)q.flat(0,.145,p*(i-.5),5.202,.086,chalk,M.PLA)
  q.flat(2.592*s,.146,p*(n-1)*.5,.069,p*n,chalk,M.PLA)
  if(l)for(let i=0;i<n;i++){
   const accessible=(s<0&&i===n-2&&a<0)||(s<0&&i===1&&a>0)
   q.box(s*1.965,.202,p*i,.185,.133,1.548,accessible?0x2d5370:curb,M.CONCRETE,31)
   if(accessible){
    q.flat(0,.151,p*i,2.236,2.139,0x305670,M.PLA)
    q.flat(s*.297,.153,p*i,1.034,.122,chalk,M.PLA)
    q.flat(-s*.149,.154,p*i+.29,.121,.68,chalk,M.PLA)
    q.pole(s*.934,p*i,.152,.006,.126,chalk,M.PLA,.126,9)
    for(let k=0;k<12;k++){
     let A=k*.45+.362
     const u=q.sub(-s*(.28+.549*cos(A)),p*i+.522*sin(A),-s*(A+h))
     u.flat(0,.157,0,.282,.112,chalk,M.PLA)
    }
   }
  }
 }
 // Passenger loading. Arrows and the red paint stop short of the
 // parallel parking stripes in the lay-by.
 const bus=f.sub(670.612,473.714)
 for(let s of pair){
  bus.flat(1.704*s,.146,0,.067,10.644,chalk,M.PLA)
  bus.flat(0,.146,5.317*s,3.409,.066,chalk,M.PLA)
 }
 for(let [x,z,a] of [[666.341,479.203,h],[667.738,500.038,h+.21],[659.491,541.738,h+.246]]){
  const q=f.sub(x,z,a)
  q.flat(0,.146,0,2.401,.22,chalk)
  for(let s of pair)q.sub(.85,.21*s,-.595*s).flat(0,.146,0,.929,.198,chalk)
 }
 for(let z of [485.867,487.462,489.056,490.651,492.245,493.842,495.44]){
  f.flat(667.484,.145,z,4.246,.172,chalk)
 }
 curbIsland(f,l,660.928,481.893,1)
 curbIsland(f,l,661.304,499.949,-1)
 ramp(f,l,649.261,435.333,-h,'VISITOR')
 ramp(f,l,657.511,474.541,-h,'VISITOR')
 ramp(f,l,656.697,508.394,-h,'VISITOR')
 ramp(f,l,669.933,466.365,h,'RESIDENT')
 ramp(f,l,667.414,513.485,h,'RESIDENT')
 ramp(f,l,658.871,546.71,pi,'VISITOR')
 if(!l)return
 border(f.sub(670.718,444.991,h),l,16.816,3.645,.739,0x485936,0xc47644,8501)
 border(f.sub(670.413,532.929,h),l,16.928,3.708,.761,0x4c6637,0,8502)
 border(f.sub(672.322,510.061,h),l,7.144,2.709,.796,0x687036,0xdba25e,8503)
}
