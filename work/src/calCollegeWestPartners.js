// Twin suites off the west sidewalk on Staunton Court. The very low
// ridge turns toward the street. An exposed beam divides the two doors.
import {pi,M,rng} from './palette.js'
import {apron,site,ash} from './calAshPlan.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {service,pane,downpipe} from './calAshMasonry.js'
import {glass,room,entry} from './display.js'
import {facet} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const ceiling=0x998d79,paint=0xd2c8b5,glassBlue=0x637779
const white=0xf2ebda,aluminum=0xb7b39d,fence=0x70634e
const low=3.217,peak=3.879,half=7.286,w=half-.477,depth=10.554
const frame=f=>f.sub(-244.127,-238.163,-pi/2+.008)
const p=apron(),q=frame(ash(null))
p.put(q,[-w-.51,-.496,w+.61,-.501,w+.639,5.741,-w-.843,5.796],.153,0xbab4a4,M.CONCRETE)
for(let s of [-1,1])p.put(q,[s*6.186,.592,s*1.478,.589,s*1.493,5.623,s*6.183,5.657],.175,0x69743d,M.GRASS)
p.put(q,[-w-.862,5.785,-w-.923,-9.562,-w+.069,-9.552,-w+.071,5.776],.157,0xbfb4a3,M.CONCRETE)
function gable(q,l){
 q.box(0,1.618,-depth/2,w*2,3.251,depth,paint,M.STUCCO,14)
 const slope=x=>peak-Math.abs(x)*(peak-low)/half
 for(let s of [-1,1]){
  const end=s*half
  facet(q,[0,.606,end,.606,end,-depth-.111,0,-depth-.111],
   x=>peak-x*(peak-low)/end,0x8f8475,M.ROOF,.156,ceiling)
  q.box(end,low-.051,-depth*.5+.115,.114,.174,depth+.723,paint,M.PLANK)
  q.beam([0,peak-.032,.626+.005*s],[end,low-.033,.626+.005*s],.195,.153,paint,M.PLANK)
  for(let i of [0,1]){
   const u=q.sub(0,i?-depth-.031:.012,i?pi:0)
   const a=u.p(0,2.588,.002),b=u.p(w*s,2.588,.002)
   const c=u.p(w*s,slope(w)-.171,.002),d=u.p(0,peak-.171,.002)
   if(s>0)u.b.quad(a,b,c,d,ceiling,M.PLANK)
   else u.b.quad(b,a,d,c,ceiling,M.PLANK)
  }
  if(l)downpipe(q,l,w*s,3.121,.287,0xb2b19d)
 }
}
function windows(q,s,l){
 const k=q.sub(s*(w+1.808)/2,.018)
 const b=w-1.849
 room(k,b-.011,2.615,4.551,0x998a75,0x8e8165,0xbdb399,.159)
 k.box(0,.599,-.036,b-.013,.926,.143,0x906e50,M.PLANK,3)
 glass(k,0,b,1.054,2.609,.012,.486)
 k.box(0,1.047,.052,b-.024,.085,.152,aluminum,M.METAL,51)
 for(let i=0;i<3;i++){
  const x=b*(i/3-.337)
  k.box(x,1.853,.051,.072,1.588,.116,aluminum,M.METAL,15)
  if(i!==1){
   const m=x+b/6
   k.box(m,2.173,-.125,b*.32,.853,.059,s>0?0xa29e84:0xb5afa0,M.BLINDS,29)
  }
 }
 if(!l)return
 k.box(-.046,.849,-2.092,2.417,.163,.836,0xa88a69,M.PLANK)
 k.box(.605,1.124,-2.097,.64,.479,.147,0x3b4142,M.MATTE)
 for(let p of [-.983,.985])k.box(p,.48,-2.13,.155,.804,.614,paint,M.MATTE,15)
 k.box(.437,1.382,-4.411,2.734,1.677,.147,0x78543d,M.PLANK,15)
 for(let y of [1.08,1.413,1.754,2.091])k.box(.437,y,-4.184,2.733,.046,.347,0xb69a76,M.PLANK)
 k.box(0,2.528,-2.311,1.665,.064,.477,0xfff0d5,M.GLOW)
}
function openPair(q,l){
 room(q,3.571,2.624,3.376,0xbbac93,0x826c52,0xad9f8c,.148)
 for(let s of [-1,1]){
  entry(q,1.223*s,.014,.937,2.338,aluminum,l,null,false,2.147,.158)
  glass(q,1.224*s,1.02,2.318,2.576,.033,.522)
  glass(q,.384*s,.705,.227,2.618,.029,.476)
  q.box(.391*s,.312,.073,.666,.293,.078,aluminum,M.METAL,15)
  q.box(1.835*s,1.362,.036,.086,2.564,.189,paint,M.METAL,15)
  q.box(6.751*s,1.597,.076,.124,3.053,.172,paint,M.PLANK)
  q.box(4.271*s,2.612,.049,4.795,.123,.159,aluminum,M.METAL)
  q.box(1.297*s,2.656,.027,1.147,.147,.217,aluminum,M.METAL)
  if(l)sign(q,1.287*s,2.655,.144,.471,.118,s<0?'2172':'2170',0x564839,'Sans',570)
  windows(q,s,l)
 }
 q.box(0,1.896,.123,.173,3.694,.346,paint,M.PLANK,15)
 q.ball(0,3.17,.308,.123,0xf4e9d3,M.GLOW,.126,.128,9)
}
function border(q,l,g){
 const r=rng(2170)
 for(let s of [-1,1]){
  hedge(q,g,l,s*1.989,1.786,s*5.832,1.786,.608,.537)
  hedge(q,g,l,s*6.465,.794,s*6.485,4.723,.679,.82)
  if(g)continue
  q.box(4.047*s,.351,1.091,4.217,.427,.653,fence,M.PLANK,31)
  if(!l)continue
  for(let i=0;i<11;i++)bush(q,(2.143+i*.377)*s,.567,1.066,.234,.29,0x4f6839,r,l,i%2?0xd29064:0)
  for(let i=0;i<5;i++)tuft(q,(2.024+i*.885)*s,.168,2.517,.346,.412,0x687342,r)
 }
 if(g)return
 for(let x of [-1.116,1.125])q.flat(x,.159,2.889,.022,5.371,0x71695b,M.MATTE)
 for(let j=1;j<4;j++)q.flat(0,.156,j*1.466,2.316,.017,0xa49a8a,M.MATTE)
 const t=q.sub(0,-depth,pi)
 service(t,l,4.547,.068,0x9d8d74)
 for(let x of [-4.387,-.047,2.019])pane(t,l,x,1.865,.042,1.738,1.011,paint,glassBlue,1,2,true)
}
function utility(q,l,g){
 const t=q.sub(-w,-1.931,pi/2)
 if(g){
  g.rect(t,0,0,1.772,.528,.044)
  g.rect(q,-6.947,1.314,.631,.684,.051)
  return
 }
 t.box(.024,1.048,.086,1.517,1.628,.326,paint,M.METAL,29)
 t.box(.026,1.607,.234,1.644,.126,.291,aluminum,M.METAL)
 t.box(-.276,1.161,.252,.621,.647,.062,ceiling,M.METAL)
 t.box(.417,1.058,.267,.659,.878,.054,0xaba595,M.METAL)
 t.box(.741,2.207,.192,.078,1.649,.081,aluminum,M.METAL)
 const b=q.sub(-6.934,1.327,-.128,.161)
 b.box(0,.493,0,.491,.824,.577,0x404143,M.MATTE,31)
 b.box(0,.908,.009,.542,.107,.618,0x282b2c,M.MATTE)
 if(l){
  b.box(0,.625,-.306,.32,.213,.097,0x4d5051,M.MATTE)
  for(let s of [-1,1]){
   b.pipe([s*.162,.092,-.184],[s*.299,.092,-.184],.1,0x1e2022,M.MATTE,.1,8)
   t.pole(s*.597,.181,.116,.672,.038,aluminum,M.METAL,.036,7)
  }
 }
}
// The low roof behind the suites is too small for the global building
// cutoff. Its city polygon is 44427. 3DEP sees the north eave only.
function rearHut(f,l,g){
 const q=f.sub(-256.839,-234.184,pi-.012)
 if(g)return g.rect(q,0,0,3.167,2.948,.044)
 q.box(0,.923,0,3.165,1.807,2.944,0x8d8067,M.VERTICAL_SIDING,15)
 q.box(0,2.016,-1.457,3.159,.478,.042,0x998973,M.PLANK,2)
 const pitch=(x,z)=>2.083-z*.154
 facet(q,[-1.649,-1.531,1.649,-1.531,1.649,1.531,-1.649,1.531],pitch,0x666661,M.ROOF,.076,fence)
 for(let j of [-1,1]){
  const t=q.sub(j*1.581,0,j>0?-pi/2:pi/2)
  t.b.tri(t.p(-1.465,1.797,0),t.p(1.465,1.797,0),t.p(j*1.465,2.252,0),0x857354,M.PLANK)
 }
 q.box(.154,.938,1.484,1.844,1.644,.079,0x655d4f,M.PLANK,29)
 if(l){
  q.box(.14,.927,1.532,.033,1.606,.018,fence,M.PLANK)
  q.box(.333,.841,1.557,.368,.067,.035,aluminum,M.METAL)
 }
}
function pair(f,l,g){
 rearHut(f,l,g)
 const q=frame(f)
 border(q,l,g)
 utility(q,l,g)
 if(g)return g.rect(q,0,-depth/2,w*2,depth,.055)
 gable(q,l)
 openPair(q,l)
}
export const partners=site(44457,pair,(f,g)=>pair(f,0,g),p)
