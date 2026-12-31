// Jacaranda runs one way behind California Avenue. The blocked stalls
// west of the concrete court back up to the old kitchen additions.
import {M,pi,rng} from './palette.js'
import {tuft,bush} from './garden.js'
import {sign} from './atlas.js'
import {cal} from './calBirchPlan.js'
import {yard} from './calGrantSouthPaving.js'
import {fleet} from './calWestGrantParking.js'

const concrete=.142,road=.133,paint=0xd8d3c5
const west=[
 [[-179.233,49.592,-151.887,49.592,-151.887,46.531,-148.909,46.531,-148.626,50.511,-179.233,50.481],road,0x716b5f,M.AGGREGATE],
 [[-147.699,40.756,-136.549,40.756,-136.549,41.204,-124.403,41.204,-124.403,44.374,-110.822,44.374,-110.822,40.804,-110.139,40.804,-110.139,49.936,-143.862,49.683,-144.982,41.381,-147.699,41.381],road,0x79746a,M.ROAD],
 [[-144.809,40.698,-136.634,40.698,-136.634,45.374,-144.407,45.374],.143,0xaa9e89,M.CONCRETE],
 [[-107.912,36.909,-97.963,36.909,-97.963,49.997,-107.912,49.936],concrete,0xaca594,M.CONCRETE]
]
const east=[
 [[-98.089,35.038,-98.089,34.014,-96.796,34.014,-96.796,35.038],.137,0x908476,M.CONCRETE],
 [[-98.129,34.941,-82.447,34.941,-82.447,46.592,-67.158,46.592,-67.158,32.435,-66.766,32.435,-66.766,40.672,-61.386,40.672,-61.386,50.243,-97.963,49.997,-97.963,36.887,-98.129,36.887],road,0x777164,M.ROAD],
 [[-46.482,48.386,-8.642,48.386,-8.642,50.599,-46.482,50.337],.134,0x807b70,M.ROAD],
 [[-97.811,35.207,-95.918,35.207,-95.918,37.649,-97.811,37.649],.158,0x6d523d,M.SOIL],
 [[-45.491,48.949,-44.144,48.949,-44.144,50.399,-45.491,50.399],.156,0x775b39,M.SOIL]
]
const cars=fleet([
 [-106.209,40.667,pi/2+.039,0,0x313a43,concrete],
 [-99.791,46.856,-pi/2+.021,2,0xa9afb7,concrete],
 [-93.016,39.813,pi/2-.018,1,0x414852,road],
 [-88.592,42.417,-pi/2-.034,3,0xd1d8de,road]
])

function reserve(q,l,g){
 if(g)return g.post(q,0,0,.076)
 q.pole(0,0,.125,1.128,.056,0x414541,M.METAL,.054,7)
 q.pole(0,0,.955,.266,.061,0xd9c286,M.METAL,.059,7)
 q.box(0,1.26,0,.354,.211,.042,0x756d60,M.METAL)
 q.front(0,1.26,.024,.327,.189,0xe7dcc1,M.METAL)
 if(l){
  sign(q,0,1.291,.027,.282,.042,'RESERVED',0x8a2f1b,'Sans',704)
  q.front(0,1.219,.028,.211,.013,0x72544a,M.MATTE)
  q.front(0,1.191,.028,.124,.009,0x72544a,M.MATTE)
  q.pole(0,0,.132,.071,.091,0x8a8276,M.METAL,.09,7)
 }
}

function backWest(f,l,g){
 for(let i=0;i<6;i++)reserve(f.sub(-140.291+i*2.742,48.459+i*.026,i===3?.076:.014),l,g)
 if(g)return cars.occupy(g)
 for(let i=0;i<=6;i++){
  const x=-141.666+i*2.742,high=i<2?.143:i==6?.148:.158
  f.flat(x,road+.003,47.238,.072,3.447,paint,M.WHITELINE)
  if(i===3||i===4||i===6)continue
  const q=f.sub(x+1.322,45.992)
  q.box(0,road+.062,0,1.958,.119,.184,0xaba391,M.CONCRETE,31)
  q.flat(0,road+.124,0,1.856,.129,0xbfb4a4,M.CONCRETE)
  if(l)for(let s of [-1,1])q.pole(s*.657,0,road+.123,.017,.027,0x56564e,M.METAL,.027,6)
  if(l>1)f.flat(x,high+.003,45.143,.076,.454,0xd1cab7,M.WHITELINE)
 }
 for(let x of [-142.003,-139.366])f.flat(x,.146,43.017,.014,4.485,0x8f846d,M.CONCRETE)
 for(let j=1;j<5;j++)f.flat(-102.957,concrete+.003,36.907+j*2.618,9.723,.017,0x908875,M.CONCRETE)
 f.flat(-103.021,concrete+.004,43.436,.019,12.899,0x908875,M.CONCRETE)
 f.flat(-102.953,concrete+.003,43.543,1.014,1.081,0x948c7e,M.CONCRETE)
 for(let i=0;i<3;i++)f.flat(-102.958,concrete+.007,43.161+i*.337,.81,.066,0x493f37,M.METAL)
}

function bin(q,l,g,width,depth){
 if(g)return g.rect(q,0,0,width,depth,.032)
 const c=0x4d5147
 q.box(0,.746,0,width,1.172,depth,c,M.METAL,31)
 q.box(0,1.383,0,width+.051,.135,depth+.073,0x333b35,M.METAL)
 for(let s of [-1,1]){
  const z=s*depth/2
  q.box(0,.937,z,width+.036,.084,.057,0x687162,M.METAL)
  if(l)for(let j=0;j<6;j++)q.box((j-2.5)*width/6,1.458,z*.501,width*.042,.035,depth*.479,0x495045,M.METAL)
 }
 q.front(0,.665,depth*.5+.004,.534,.258,0xb7ac8d,M.METAL)
 if(l){
  q.front(0,.716,depth*.5+.01,.375,.036,0x6a5845)
  q.front(0,.638,depth*.5+.011,.237,.014,0x776456)
  for(let i of [-1,1])for(let j of [-1,1])q.box(i*(width/2-.17),.193,j*(depth/2-.154),.132,.137,.076,0x2c3033,M.MATTE,31)
 }
}

function backEast(f,l,g){
 bin(f.sub(-84.118,35.985,.051),l,g,2.161,1.308)
 bin(f.sub(-64.417,42.232,-.139),l,g,1.982,1.196)
 if(g)return
 const R=rng(102963)
 for(let [x,z,y,w,h]of [[-96.863,36.486,.158,1.905,2.427],[-44.817,49.659,.156,1.343,1.443]]){
  for(let s of [-1,1]){
   f.box(x+s*w/2,y+.036,z,.074,.118,h,0xb09f85,M.CONCRETE,31)
   f.box(x,y+.039,z+s*h/2,w-.078,.12,.074,0xaf9c83,M.CONCRETE,31)
   bush(f,x+s*w*.281,y-.033,z+h*.217,.329,.389,0x6a7337,R,0)
  }
  if(l)for(let i=0;i<5;i++)tuft(f,x+R.b(-w*.371,w*.371),y,z-h*.279,.162,.315,0x8b853d,R)
 }
 for(let x of [-95.092,-92.145,-89.198,-86.251])f.flat(x,road+.004,44.09,.064,9.827,0xbeb8a5,M.WHITELINE)
}

function strip(x,z,polys,features){
 const p=cal(null).sub(x,z),ground=yard(polys,features)
 function add(insert){
  insert?.(p.x,p.z,(b,r,l)=>ground.draw(cal(b),l),null,46.339)
 }
 return {...ground,add}
}
export const kitchen=strip(-138.579,43.869,west,backWest)
export const annex=strip(-53.371,42.783,east,backEast)
export const laneCars=cars
