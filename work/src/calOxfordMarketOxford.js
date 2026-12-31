// The two covered bays face Oxford. The outer masonry steps down at
// the service yard, where a shorter roof carries the ventilators.
import {M,pi} from './palette.js'
import {wall,bollard,outline} from './calAshPlan.js'
import {span,facet,skirt} from './willowApproachCraft.js'
import {units,service,shutter} from './calAshMasonry.js'
import {marketFrame,coldWall,counterWall,oxSide} from './calOxfordMarketPlan.js'
import {wrap} from './calOxfordMarketPrint.js'
import {courses,casing,upper,lamps} from './calOxfordMarketFront.js'
import {pyramid} from './calOxfordTerraceClock.js'
import {reveal,sconce,fullWall,run} from './calOxfordTerraceGlass.js'
import {gray,black,bronze,nickel,steel,white,limestone} from './calOxfordTerracePlan.js'

const edge=f=>span(f,15.322,.03,7.721,-37.246)
const dock=f=>edge(f).sub(-19.022,0)
const brown=0x725238,plank=0xa87a47
function oxford(f,l,g){
 const a=dock(f),w=28.363
 const trolley=a.sub(23.871,-.194,.023)
 if(g){
  for(let [x,X]of [[0,8.042],[8.041,13.238],[13.231,14.186],[21.031,21.596],[28.401,37.966]])
   g.rect(a,(x+X)/2,-.426,X-x,.942,.051)
  wall(g,a,0,-.981,37.858,-.969,.083)
  g.rect(trolley,0,.085,1.732,.883,.046)
  g.rect(a,17.589,-.422,6.344,.766,.067)
  return
 }
 const p=a.sub((w+.416)/2,0)
 p.len=w-.416
 fullWall(p,8.459,upper,0,p.len,.384,5.024)
 const s=a.sub((w+2.615)/2,.023)
 s.len=w-2.615
 courses(s,l,6)
 for(let j=0;j<11;j++)reveal(a,l,4.524+2.206*j,6.071,1.181,1.689,1,1,upper)
 const back=a.sub(33.133,-.037)
 fullWall(back,5.839,0xc8b097,0,9.664,.384)
 if(l)for(let y=.917;y<5.585;y+=.642)back.front(0,y,.012,9.536,.016,0x95836b)
 run(p,l,[[8.042-14.3895,13.238-14.3895],[14.186-14.3895,21.031-14.3895],[21.596-14.3895,28.151-14.3895]],3.337,casing)
 p.box(0,4.178,-.159,p.len-.049,1.694,.329,casing,M.STUCCO,15)
 for(let [x,X]of [[8.042,13.238],[14.186,21.031],[21.596,28.151]]){
  const t=a.sub((x+X)/2,0)
  t.box(0,1.761,-.94,X-x+.083,3.481,.082,0x927869,M.STUCCO,3)
  t.box(0,3.304,-.589,X-x,.095,1.328,0xb5a38b,M.STUCCO,32)
  for(let s of [-1,1])t.box(s*(X-x)*.502,1.668,-.481,.099,3.357,.876,0x92816f,M.STUCCO,12)
  if(x<11){
   t.box(0,1.632,-.328,X-x+.012,3.068,.154,0xa4a49f,M.FLUTED_METAL)
   t.box(0,.226,-.26,X-x+.038,.102,.167,steel,M.METAL)
   if(l)for(let y=.47;y<3.149;y+=.289)t.front(0,y,-.243,X-x-.099,.02,0x71746f,M.METAL)
  }else if(l){
   const w=3.443
   t.front(0,2.147,-.874,w,1.849,0x57422f,M.PLANK)
   for(let i=-1;i<=1;i++)t.front(i*1.111,2.146,-.862,1.133,1.763,0xffffff,M.SIGN,wrap(x<20?2:0))
   t.box(0,3.197,-.419,1.746,.107,.156,0xffe2b4,M.GLOW,47)
  }
 }
 lamps(a,l,[4.817,10.641,21.306,28.963])
 const stand=a.sub(17.571,-.385)
 stand.box(0,.637,0,6.282,.928,.716,brown,M.PLANK,31)
 for(let i=-2;i<=2;i++)stand.box(i*1.23,.874,.049,.067,.905,.771,plank,M.PLANK)
 stand.box(0,1.071,.383,6.31,.191,.048,plank,M.PLANK)
 stand.box(0,1.239,-.374,6.422,.124,.096,plank,M.PLANK)
 if(l){
  for(let j=0;j<5;j++){
   const h=.28+j*.183
   trolley.box(0,h,.028,.981,.165,.756,j%2?0xd2b078:0x81633d,M.PLANK)
   trolley.box(0,h,.412,.833,.034,.022,0x574c42,M.PLANK,31)
  }
  for(let i=0;i<2;i++)for(let s of [-1,1])
   trolley.pipe([.371*s,.196,-.193+i*.372],[.244*s,.196,-.193+i*.372],.074,black,M.METAL,.074,7)
  trolley.box(.13,1.253,-.1,1.346,.739,.612,0xd6bd8f,M.MATTE)
  trolley.front(.09,1.261,.211,.779,.454,0xded1b2)
  for(let j=0;j<7;j++)trolley.box(-.719,.236+j*.213,.04,.399,.091,.703,0x887455,M.PLANK)
 }
}
function rear(q,l,g){
 const loading=span(q,7.759,-37.235,-14.654,-31.193)
 const wallSide=span(q,-14.643,-31.187,-15.339,-19.426)
 if(g){
  outline(g,q,[oxSide(counterWall),-counterWall,7.743,-37.241,-14.661,-31.197,
    coldWall,-counterWall])
  wall(g,q,-15.329,-5.655,-15.335,-19.462,.093)
  wall(g,q,-15.343,-19.453,-14.693,-31.17,.133)
  wall(g,q,-15.341,.044,-15.355,-5.688,.086)
  return
 }
 fullWall(loading,5.822,0xbba68b,.9)
 fullWall(wallSide,5.811,0xb8a186,.717)
 service(loading,l,-5.369,.021,0x78695e,1.916,2.737)
 service(wallSide,l,1.135,.023,0x4f4641,1.149,2.368)
 if(l){
  for(let x of [-9.912,-1.891,1.407,4.728,9.12])sconce(loading,l,x)
  for(let y of [1.263,2.026,2.938,3.804,4.811])loading.front(0,y,.015,loading.len-.019,.017,0x9e866d)
  for(let x of [-2.983,2.653])shutter(wallSide,l,x,3.739,.027,1.286,.775,bronze)
 }
 const left=span(q,-14.829,-27.631,-15.33,-19.459)
 fullWall(left,9.423,limestone,0,left.len,.412,5.647)
 const t=span(q,-15.362,-19.48,-15.313,-5.582)
 fullWall(t,9.599,limestone,0,t.len,.283,8.251)
 const land=span(q,9.644,-27.816,-14.854,-27.647)
 fullWall(land,9.417,limestone,0,land.len,.319,5.751)
 if(l)for(let j=-4;j<=4;j++)reveal(land,l,j*2.514,7.202,1.398,1.98,2,1,limestone,j%3===0)
}
function roofing(q,l){
 const serviceRoof=[7.843,-37.236,-14.711,-31.201,-14.978,-27.647,9.729,-27.781]
 facet(q,serviceRoof,()=>5.776,0x8d8172,M.ROOF)
 skirt(q,serviceRoof,()=>5.904,.236,0xcab79c,M.METAL)
 const office=[-15.33,.047,15.314,-.001,9.774,-27.794,-14.886,-27.671,-15.367,-19.353]
 facet(q,office,()=>8.284,0xa59c8b,M.ROOF)
 skirt(q,office,()=>8.422,.369,0xc2b097,M.STUCCO)
 q.box(-10.601,9.195,-15.622,9.213,1.879,10.395,0xb4aba0,M.STUCCO,31)
 q.box(-1.774,9.707,-13.818,5.757,3.128,5.451,0xd1bca0,M.STUCCO,15)
 pyramid(q.sub(-1.774,-13.818),l,3.276,3.161,11.483,.811,0x867967)
 if(l){
  units(q,l,8.31,[[-1.837,-19.009,3.592,2.376,.519],
   [-9.891,-24.157,2.333,2.367,1.077],[-13.226,-23.846,2.291,2.463,1.38]])
  units(q,l,5.782,[[5.439,-31.672,3.441,3.696,.772],[1.717,-31.711,2.667,3.07,.66],
    [-4.191,-29.415,2.936,2.459,2.184]])
 }
}
export function marketOxford(f,l,g){
 const q=marketFrame(f)
 oxford(q,l,g)
 rear(q,l,g)
 if(!g)roofing(q,l)
}
