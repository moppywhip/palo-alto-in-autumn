// Roble Vista. The creek walk, dark stair to the first floor and
// entry garden are on the short, oblique edge of the parcel.
import {Frame,inside} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {bush,tuft,pots} from './garden.js'
import {smallTree} from './understory.js'
import {sign} from './atlas.js'
import {curb} from './macArthurPaving.js'
import {flight} from './siteSteps.js'
import {poolTerrace,poolWalls,poolGrade,poolLanding,first} from './roblePool.js'
import {clearUnderstory} from './sitePlants.js'

export {poolLanding,first}
export const steel=0x364748,white=0xefe4ca,wall=0xb7af97
export const tier=2.694
const terra=0x845345,cream=0xd7c4a1,stone=0xaea28e
const walk=.151
export const creekLanding=flight(60.696,-564.58,pi,1.998,.047,12,.292,walk,first)
const front=-563.274
const eastFence=85.267
const slope=(593.664-572.48)/(117.628-56.657)
const roadZ=x=>-572.48-(x-56.657)*slope
const roadAngle=-Math.atan(slope)
const drives=[66.67,72.762]
const drive=[
 64.348,-563.171,64.348,-568.876,67.68,-573.461,71.49,roadZ(71.49)+2.854,
 74.791,roadZ(74.791)+2.857,75.047,-571.157,75.047,-563.181
]
const island=[68.856,-565.38,68.846,-567.877,69.3,-569.361,69.872,-569.409,
 70.26,-568.073,70.332,-565.391]
const planter=[75.108,-565.637,75.219,-570.372,74.934,-572.857,75.713,-574.909,78.781,-575.697,
 81.325,-572.108,81.316,-565.932]
// Weathered path along the eastern property line.
export const eastWalk=[81.415,-577.091,82.84,-577.561,82.879,-573.831,84.144,-571.549,
 84.247,-526.222,83.129,-526.222,82.917,-571.076,81.442,-573.376]
const pass=[59.539,-567.998,61.766,-568.019,61.846,-571.469,59.532,-570.65]

function prepare(data,record){
 record[2]=10.603
 clearUnderstory(data,(x,z)=>x>=55.114&&x<85.439&&z>roadZ(x)+2.734&&z< -508.507)
 // The survey treated the fan of visible leaves as a conifer. Retain
 // the measured crown and the smaller street tree in front of it.
 for(const t of data.t){
  const [x,z]=t
  if(x===75.75&&z===-571.25)t.splice(2,8,7,16.02,5.04,.965,3,0,[7,3,3,6,-4,11,-2],'Phoenix canariensis')
  if(x===62.75&&z===-567.25){
   t[3]=6.745
   t[4]=3.258
  }
 }
}

function garage(b,l){
 const f=new Frame(b,0,front,pi)
 // Brick piers and a central service door between the two grilles.
 f.box(-69.718,.945,.733,11.362,2.091,1.441,0x49423d,M.METAL,15)
 for(const x of [64.081,69.687,75.321])f.box(-x,1.033,.865,x===69.687?2.61:.696,2.044,1.623,terra,M.BRICK)
 const q=f.sub(-69.683,1.684)
 q.front(0,1.018,.014,.948,1.908,0x465254,M.METAL)
 q.disk(0,1.474,.027,.136,.136,white,M.METAL)
 q.disk(0,1.474,.041,.111,.111,0x333b38,M.GLAZE)
 if(l){
  q.box(.338,1.066,.072,.051,.167,.073,cream,M.METAL)
  q.box(-.78,1.291,.068,.198,.307,.148,steel,M.METAL)
  q.box(0,1.944,.144,.248,.106,.233,0xffdfab,M.GLOW)
 }
 for(const x of drives){
  const k=f.sub(-x,1.524)
  k.front(0,1.014,-.021,4.706,1.907,0x2f2d2a,M.MATTE)
  for(let y of [.239,1.615,1.889])k.box(0,y,.029,4.679,.061,.059,steel,M.METAL,31)
  k.box(0,1.937,.113,4.63,.134,.189,tint(steel,.87),M.METAL,31)
  if(l)for(let j=-13;j<=13;j++)k.box(j*.161,.977,.04,.021,1.689,.019,0x666458,M.IRON,13)
 }
 for(let x of [58.81,62.034,78.345,81.491]){
  f.box(-x,1.039,.607,.439,2.093,1.162,terra,M.BRICK,15)
  f.box(-x,1.906,.804,.602,.253,1.921,rimTone,M.CONCRETE)
 }
 for(let x of [60.424,78.223]){
  f.box(-x,1.017,.148,4.553,2.011,.293,terra,M.BRICK)
  if(l){
   f.front(-x,1.376,.331,1.889,.533,steel,M.METAL)
   for(let i=0;i<6;i++)f.box(-x,1.161+i*.086,.37,1.891,.043,.084,shadeTone,M.METAL)
  }
 }
}
const rimTone=0x796d5d,shadeTone=0x5d5a50

function courtyard(b,_,l){
 const f=new Frame(b)
 garage(b,l)
 b.poly([drive],.146,0x9e9484,M.AGGREGATE)
 b.poly([pass],walk,0xc7bbac,M.AGGREGATE)
 f.flat(60.706,.144,-566.376,2.261,3.392,0x766c55,M.GRAVEL)
 for(const [p,h]of [[island,.424],[planter,.52]]){
  b.poly([p],h,0x6f4c37,M.SOIL)
  const pts=[]
  for(let i=0;i<p.length;i+=2)pts.push([p[i],p[i+1]])
  curb(b,pts,cream,.147,h+.077,.063,false)
 }
 creekLanding.draw(b,l,0x9e927d,steel)
 const r=rng(146719)
 for(const [x,z,w,d,h]of [[78.159,-570.513,2.532,3.582,.534],[57.856,-567.326,1.021,2.673,.13],
  [62.95,-568.764,.702,2.134,.133],[69.503,-567.391,.353,1.266,.44],[84.975,-569.164,.458,3.68,.123]]){
  for(let i=0;i<Math.ceil(w*d*2)+6;i++){
   const a=x+r.b(-w,w),b=z+r.b(-d,d)
   bush(f,a,h,b,r.b(.422,.842),r.b(.516,1.305),r.pick([0x626c39,0x40572b,0x61683a,0x53602b]),rng(i*1573+x),l,i%6?0:0xdb7848)
   if(i%3===0&&l)tuft(f,a,h,b,.86,.747,0x8c9e51,rng(i*226+x))
  }
 }
 if(b.growth){
  smallTree(f.sub(0,0,0,.411),77.35,-569.876,5.068,2.667,0xa03f2c,608,0,false)
  smallTree(f,62.794,-570.083,2.354,1.386,0x95502e,964,0,false)
 }
 pots(f,61.946,-564.061,rng(391),l,1.245,0,first)
 pots(f,59.416,-564.102,rng(417),l,.775,0,first)
 // Low painted board behind the front edge of the planting.
 for(let i=0;i<10;i++){
  const x=75.355+i*.377
  bush(f,x,.543,-573.437-(x-75.355)*.276,.448+r()*.203,.647+r()*.392,i%3?0x757c2d:0x9a7735,rng(i*5711),l,i%5===3?0xae4e34:0)
 }
 const q=f.sub(76.985,-574.873,pi+roadAngle)
 for(const u of [-.769,.769])q.box(u,.713,0,.071,1.124,.071,shadeTone,M.PLANK)
 q.box(0,1.136,0,2.359,.526,.113,0x45594d,M.PLANK)
 q.front(0,1.136,.061,2.296,.467,white,M.STUCCO)
 q.front(0,1.136,.069,2.241,.412,0x576660,M.METAL)
 q.front(0,1.136,.076,2.213,.385,white,M.STUCCO)
 if(l)sign(q,0,1.139,.084,2.066,.292,'ROBLE VISTA',0x38443d,'Georgia',540,6)
 if(l){
  for(let j=0;j<3;j++)f.flat(60.683,.155,-569.109-j*.74,2.341,.017,shadeTone,M.MATTE)
  for(let j=0;j<4;j++){
   const dx=j===3?.337:0
   f.flat(69.686+dx,.15,-565.466-j*1.426,9.968-2*dx,.018,shadeTone,M.MATTE)
  }
  if(l===2){
   for(const x of drives){
    const h=f.sub(x,-565.142,pi)
    for(const s of [-1,1]){
     h.box(s*1.896,1.856,0,.241,.138,.186,steel,M.METAL)
     h.disk(s*1.896,1.85,.099,.076,.047,0xf5e7b6,M.GLOW)
    }
   }
   for(const x of [-.769,.769])for(const y of [.929,1.343])q.disk(x,y,.083,.015,.015,steel,M.METAL)
  }
 }
}

function walls(g){
 const q=new Frame(null)
 creekLanding.walls(g)
 for(const [x,w,d]of [[64.17,.677,1.645],[69.687,2.61,1.671],[75.321,.696,1.643],
  [58.813,.442,1.134],[62.037,.442,1.134],[78.347,.442,1.134],[81.49,.442,1.134]]){
  g.rect(q,x,front-d*.5,w,d,.05)
 }
 for(let x of drives)g.rect(q,x,front-1.522,4.587,.12,.047)
 g.rect(q,60.714,-563.611,2.143,.091,.062)
 g.disc(59.416,-564.102,.274)
 g.disc(61.946,-564.061,.433)
 for(const s of [-1,1]){
  const a=creekLanding.x+s*creekLanding.w*.5,b=s<0?58.16:63.23
  g.rect(q,(a+b)*.5,-564.546,Math.abs(b-a),.083,.043)
  g.rect(q,b,-563.964,.09,1.396,.048)
 }
 for(let p of [planter,island])g.poly(p,.085)
 const x=73.104
 g.drives.push({id:57454,f:new Frame(null,x,roadZ(x),pi+roadAngle),drive:[0,0,4.192],ds:0})
 poolWalls(g)
}
function extra(w,insert){
 insert(70.243,-570.664,courtyard,null,18.954)
 insert(70.162,-518.171,poolTerrace,null,20.88)
}

function grade(x,z){
 if(inside(x,z,eastWalk))return .148
 if(z<front){
  if(x>58.16&&x<63.23&&z> -564.584)return first
  const h=creekLanding.grade(x,z)
  if(h!=null)return h
  if(inside(x,z,drive))return .146
  if(inside(x,z,pass))return walk
 }else if(z> -530.66&&x<eastFence)return poolGrade(x,z)
 return null
}
export const robleGarden={prepare,walls,extra,grade}
