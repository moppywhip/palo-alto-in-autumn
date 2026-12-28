// 215 Bryant. The upper floor projects over a garage and a recessed
// door. The left end of the loggia is glazed in small glass blocks.
import {M,pi,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {connection} from './aprons.js'
import {bush,pots} from './garden.js'
import {transomDoor,sconce,downspout} from './woodwork.js'
import {specs} from './motors.js'

const stone=0xded1b9,cream=0xe6dac5,sand=0xc6b9a3,steel=0x7e8176
const ink=0x393b38,green=0x455d54
const facade=b=>new Frame(b,185.41,-392.34,1.566836)
const car=facade(null).sub(-3.74,2.864,-pi*.5+.014)
export const studioCar=[car.x,car.z,car.a,1,0x98332f,.145]

export function studioSite(city){
 const b=city.b.find(row=>row[0]===57509)
 if(!b||city.bryant215)return
 city.bryant215=true
 b[11][6]=[.325,.359]
 b[11][3]=[1.385,[1.008,.07,1.008,1.561,.911,3.811,.817,6.118]]
 // A chip of overhanging canopy was being grown as a hedge in the small lawn.
 if(city.shrub){
  const v=city.shrub,next=[]
  for(let i=0;i<v.length;i+=3){
   if(v[i]===1457&&v[i+1]===-3101)continue
   next.push(v[i],v[i+1],v[i+2])
  }
  city.shrub=next
 }
}

function steelSash(f,x,y,z,w,h,count,l,drawn=false){
 const q=f.sub(x,z,0,y)
 q.front(0,0,.008,w+.097,h+.093,ink,M.METAL)
 q.front(0,0,.021,w,h,drawn?0xdbd8ce:0x838b88,drawn?M.BLINDS:M.WINDOW,[0,0,1,1])
 if(!l)return
 if(l===2&&drawn)for(let j=0;j<15;j++)q.front(0,(j/15-.47)*h,.028,w,.04,0xcccabe)
 for(let k=0;k<=count;k++)q.box(w*(k/count-.5),0,.051,k&&k<count?.039:.059,h+.035,.066,steel,M.METAL)
 for(let i=0;i<=5;i++)q.box(0,(i/5-.5)*h,.054,w+.086,.035,.071,steel,M.METAL)
 q.box(0,-h*.5-.055,.072,w+.135,.086,.164,sand,M.STONE)
}

function blocks(f,l){
 const q=f.sub(-4.014,-.036,0,4.566)
 q.front(0,0,0,1.478,1.854,0x637975,M.GLASS)
 if(!l)return
 const r=rng(1939)
 for(let i=-3;i<=3;i++)for(let j=-4;j<=4;j++){
  const p=q.sub(i*.204,0,0,j*.201)
  p.box(0,0,.038,.191,.188,.068,tint(0x93a9a0,r.b(.87,1.105)),M.GLASS,31)
  if(l===2){
   p.box(0,.078,.079,.148,.014,.021,0xb5c4ba,M.GLASS)
   p.box(-.078,0,.08,.014,.152,.021,0xa5bbb4,M.GLASS)
  }
 }
}

function loggia(f,l){
 const p=f.sub(-1.532,-.166)
 // Two piers, a deep slab and a lowered balcony rail. Keep the silhouette
 // of the streamlining intact at long distances.
 p.box(0,3.094,-1.012,3.538,.472,2.247,stone,M.STUCCO)
 p.box(0,5.581,-.807,3.52,.232,1.906,cream,M.STUCCO)
 p.box(0,4.409,-2.014,3.53,2.532,.174,stone,M.STUCCO)
 for(let i of [-1,1])p.box(i*1.747,4.366,-1.037,.131,2.445,2.071,sand,M.STUCCO)
 steelSash(p,-.63,4.499,-1.917,1.466,1.43,2,l)
 transomDoor(p.sub(.867,-1.942),.018,3.354,green,cream,l,1)
 for(let i=0;i<4;i++)p.box(0,3.407+i*.218,-.014,3.427,.089,.087,i===3?steel:0xa5aaa1,M.METAL)
 if(!l)return
 for(let x of [-1.541,0,1.556])p.box(x,3.721,-.057,.039,.793,.054,steel,M.METAL)
 p.box(0,5.407,.038,3.417,.106,.148,0xa19782,M.METAL)
 p.box(0,5.38,-.691,.831,.077,.452,0xd2cbac,M.FABRIC)
 for(let s of [-1,1]){
  const q=p.sub(s*1.103,-.639,s*.857)
  q.box(0,3.735,0,.576,.077,.528,0x8b7757,M.PLANK)
  q.box(0,4.018,-.244,.576,.555,.044,0x806e53,M.PLANK)
  for(let t of [-1,1])for(let u of [-1,1])q.box(.225*t,3.531,.207*u,.051,.444,.053,ink,M.METAL)
 }
 const r=rng(215)
 pots(p,-.402,-.47,r,l,.655,0xd4a87d,3.336)
}

function motorDoor(f,l){
 const q=f.sub(-2.535,-.669)
 q.front(0,1.187,0,4.417,2.166,ink,M.METAL)
 const panel=0xd6caba
 for(let i=0;i<4;i++){
  const y=.419+i*.525
  q.box(0,y,.033,4.356,.507,.051,panel,M.PLANK,31)
  if(l===2)for(let j=0;j<5;j++){
   const x=(j-2)*.83
   q.front(x,y,.063,.746,.374,tint(panel,.918))
   q.box(x,y,.075,.695,.321,.021,panel,M.PLANK)
  }
 }
 if(!l)return
 q.box(0,2.49,.103,.403,.374,.126,green,M.METAL)
 q.box(0,2.512,.112,.325,.266,.114,0xccc9ac)
 q.box(-.11,1.057,.092,.207,.036,.049,ink,M.METAL)
 q.box(2.482,.522,.274,.128,.86,.831,stone,M.STUCCO)
 q.beam([2.483,.395,.828],[2.483,1.594,.048],.174,.154,cream,M.STUCCO)
}

function service(f,l){
 sconce(f,.217,2.442,-.604,l)
 f.box(1.979,1.585,-.443,.357,.469,.165,ink,M.METAL)
 f.box(1.981,1.773,-.339,.375,.041,.053,0x62615b,M.METAL)
 f.box(1.931,.866,-.446,.181,.483,.176,steel,M.METAL)
 f.pole(1.918,-.302,.73,.311,.054,0x813c2f,M.METAL)
 f.box(2.552,.748,-.561,.253,.166,.035,green,M.METAL)
 const q=f.sub(3.919,-.193)
 for(let i=0;i<6;i++){
  const x=i*.231-.581
  q.pipe([x,.729,0],[x,.212,0],.02,steel,M.METAL)
  if(i%2)q.box(x,.486,.021,.149,.112,.144,0x787568,M.METAL)
 }
 q.pipe([-.591,.718,0],[.596,.718,0],.027,steel,M.METAL)
}

function yard(f,row,l,nav){
 const drive=row[11][2][3],ds=row[6]
 if(nav){
  nav.drives.push({f,drive,ds,id:row[0]})
  const [x,z,a,k]=studioCar,[L,W]=specs[k]
  nav.rect(new Frame(null,x,z,a),0,0,L-.165,W-.094)
  nav.rect(f,3.919,-.087,1.452,.452)
  nav.post(f,-.44,.186,.149)
  return
 }
 const cut=connection(drive)??1.681
 const length=ds+drive[1]-cut
 f.flat(7.161,.136,(length*.5-drive[1]),3.158,length,0x817c72,M.AGGREGATE)
 f.flat(-2.549,.14,2.735,5.082,6.921,0x6c6a64,M.AGGREGATE)
 const q=f.sub(.909,3.036,.033)
 q.flat(0,.144,0,1.421,6.177,0x965443,M.BRICKWALK)
 for(let i of [-1,1])q.flat(.724*i,.149,0,.099,6.18,0xb07354,M.BRICK)
 f.box(.991,.209,-.189,1.48,.157,.832,0x984f38,M.BRICK)
 f.box(1.002,.282,-.537,1.448,.159,.631,0xb06948,M.BRICK)
 if(l===2){
  const r=rng(98215)
  pots(f,-.473,.098,r,2,.614,0x9d3633,.142)
  for(let i=0;i<7;i++)bush(f,3.178+.222*i,.146,-.015,.167,.158,0x657538,r,l)
  for(let z of [1.363,3.772])f.flat(-2.445,.145,z,4.73,.021,0x49473d)
 }
}



function porthole(q,x,y,l){
 q.disk(x,y,.031,.358,.358,sand,M.STONE,24)
 q.disk(x,y,.05,.311,.311,steel,M.METAL,24)
 q.disk(x,y,.059,.269,.269,0x667674,M.GLASS,24)
 if(l)q.box(x,y,.081,.545,.032,.055,steel,M.METAL)
}

export function bryant215(b,row,l,nav){
 const f=facade(b)
 yard(f,row,l,nav)
 if(nav)return
 // Two adjoining volumes step down at the lane. The upper level comes
 // forward about half a metre at the living room and the balcony.
 f.box(0,2.867,-6.204,10.096,5.624,8.19,stone,M.STUCCO,62)
 f.box(0,2.99,-2.342,10.114,5.822,.588,stone,M.STUCCO)
 f.box(-1.675,3.069,-13.786,6.737,6.028,6.986,stone,M.STUCCO)
 f.box(-2.411,1.515,-1.33,5.268,2.856,1.273,stone,M.STUCCO)
 f.box(3.355,1.591,-1.264,3.387,2.967,1.286,cream,M.STUCCO)
 f.box(.951,1.481,-1.261,1.456,2.712,.289,sand,M.STUCCO)
 transomDoor(f.sub(.963,0),-1.107,.359,0x44372f,stone,l,0)
 motorDoor(f,l)
 // Glass corner at the foot of the white tower. The two ribbons turn
 // through the corner on a narrow metal butt joint.
 steelSash(f,4.008,1.895,-.613,2.009,1.491,4,l,true)
 const lower=f.sub(5.056,-.632,-pi/2)
 steelSash(lower,.699,1.895,.011,1.271,1.491,2,l,true)
 f.box(5.033,1.896,-.617,.078,1.552,.082,steel,M.METAL)
 f.box(0,2.868,-1.17,10.121,.291,2.161,cream,M.STUCCO)
 f.box(-4.141,4.194,-1.121,1.813,2.686,2.064,cream,M.STUCCO)
 f.box(2.635,4.47,-1.086,4.832,3.481,2.094,cream,M.STUCCO)
 f.box(-2.425,5.588,-5.131,5.234,.296,10.144,stone,M.STUCCO)
 f.box(2.617,5.843,-5.643,4.85,.702,9.344,stone,M.STUCCO)
 f.box(-4.147,4.502,-.137,1.584,1.887,.104,green,M.GLASS)
 blocks(f,l)
 loggia(f,l)
 steelSash(f,2.711,4.412,-.037,2.965,1.771,4,l)
 f.box(2.619,6.229,-5.156,4.951,.08,10.359,sand,M.STONE)
 f.flat(-2.487,5.749,-5.195,5.19,10.232,0x918e83,M.GRAVEL)
 f.flat(-1.672,6.109,-13.815,6.758,6.986,0x817c73,M.GRAVEL)
 f.flat(2.61,6.279,-5.123,4.552,9.664,0x88877f,M.GRAVEL)
 if(!l)return
 service(f,l)
 const right=f.sub(5.051,0,-pi/2),left=f.sub(-5.056,0,pi/2)
 for(let d of [3.69,8.014]){
  porthole(right,d,1.866,l)
  porthole(right,d,4.336,l)
 }
 for(let d of [3.857,6.781,9.021,12.835,15.785])for(let y of [1.93,4.604])
  steelSash(left,-d,y,.015,1.422,1.307,2,l)
 const wing=f.sub(1.699,-10.315,-pi/2)
 for(let d of [1.68,4.836])for(let y of [1.955,4.661])steelSash(wing,d,y,.018,1.991,1.294,3,l)
 const back=f.sub(-1.669,-17.301,pi)
 for(let x of [-1.766,1.724])for(let y of [1.813,4.651])steelSash(back,x,y,.021,1.931,1.237,3,l)
 downspout(right,9.986,.053,5.858,sand,l)
 downspout(left,-12.007,.037,5.98,steel,l)
}
