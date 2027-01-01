// The garage door is offset from the street apron. The driveway tapers
// as it passes the side of the house, then opens into a small court.
import {M,rng} from './palette.js'
import {slab,entry} from './calWellesleyGablesPlan.js'
import {fence} from './calCollegeWestYards.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {span,light} from './calCollegeWestLines.js'
import {bollard} from './calAshPlan.js'

const warm=0xc2af94,iron=0x3d3a35
slab([-497.817,-131.501,-497.851,-127.104,-493.673,-126.881,
 -490.977,-126.419,-481.302,-125.963,-473.858,-125.944,
 -473.785,-128.195,-490.366,-128.288,-490.575,-128.513,
 -490.943,-131.286],.151,warm,M.CONCRETE)
// A brick band returns along the edge between the garden and the
// concrete. Keep the expansion joints under the parking grade limit.
slab([-497.796,-127.426,-497.814,-127.062,-493.636,-126.828,
 -491.062,-126.355,-490.975,-126.712,-493.638,-127.172],.157,0xa86549,M.HERRINGBONE)
slab([-497.771,-131.798,-497.781,-131.415,-490.92,-131.197,
 -490.921,-131.555],.159,0xb37752,M.BRICKWALK)
slab([-497.798,-135.411,-497.816,-131.788,-490.703,-131.501,
 -490.681,-133.838,-491.638,-134.738,-495.114,-135.319],
 .124,0x809543,M.GRASS)
slab([-497.749,-140.127,-497.748,-136.492,-494.884,-136.427,
 -491.837,-136.172,-490.59,-136.684,-490.354,-139.884],
 .127,0x7c9343,M.GRASS)

function driveway(f,l){
 const line=(x,z,X,Z,w=.017)=>f.beam([x,.152,z],[X,.152,Z],.004,w,0x987e66,M.MATTE)
 for(let [x,z,Z] of [[-496.021,-131.337,-127.359],[-493.543,-131.283,-127.118],
  [-491.016,-131.198,-126.721],[-488.691,-128.25,-126.346],
  [-485.368,-128.239,-126.186],[-482.096,-128.216,-126.041],
  [-478.906,-128.194,-125.98],[-475.39,-128.18,-125.966]])
  line(x,z,x-.037,Z)
 if(!l)return
 line(-497.81,-129.431,-491.009,-129.103,.014)
 for(let i=0;i<4;i++){
  const x=-497.64+1.364*i
  f.box(x,.153,-131.61+.034*i,.494,.015,.008,0xb28467,M.MATTE,16)
 }
}
function boundaries(f,l,g){
 // Vertical boards sit just inside this lot, leaving room at the
 // park's north edge for the gravel path under the deciduous trees.
 for(let [start,end,h,c] of [
  [[-491.071,-126.211],[-482.389,-125.748],1.742,0x9d7553],
  [[-482.196,-125.742],[-459.423,-125.834],1.821,0x856047],
  [[-459.43,-126.009],[-459.481,-140.572],1.797,0x916947],
  [[-459.665,-140.587],[-491.165,-140.394],1.899,0x966a4b],
  [[-491.189,-140.197],[-491.173,-138.541],1.688,0x915b3b],
  [[-491.166,-138.352],[-488.632,-137.763],1.754,0xa5754f]
 ])fence(f,l,g,start,end,c,h)
 if(!g&&l){
  const q=entry(f,-491.234,-139.287)
  for(let y of [.443,1.254])q.box(0,y,.064,1.508,.103,.041,0x855732,M.PLANK)
  q.beam([-.743,.43,.111],[.733,1.244,.111],.105,.041,0xa7754a,M.PLANK)
  q.box(-.536,1.103,.133,.081,.089,.075,iron,M.METAL)
 }
}
function garden(f,l,g){
 hedge(f,g,l,-496.975,-126.595,-494.075,-126.329,.781,.845,.121)
 hedge(f,g,l,-492.876,-131.964,-491.015,-132.29,.694,.447,.115)
 hedge(f,g,l,-491.36,-138.232,-493.612,-138.648,.889,.971,.121)
 hedge(f,g,l,-470.846,-138.407,-464.157,-138.453,1.046,1.277,.12)
 if(g)return
 const r=rng(764399)
 for(let [x,z,R,h,c] of [
  [-496.082,-135.114,.636,1.27,0x90a638],[-496.751,-135.261,.383,.481,0x789436],
  [-495.592,-135.476,.357,.602,0x63892f],[-494.497,-137.075,.477,.288,0x8eaa4d],
  [-495.087,-132.058,.401,.384,0x7c9327],[-492.19,-133.166,.468,.537,0x5f8028],
  [-497.068,-132.623,.611,.371,0x668631],[-472.594,-132.892,.893,.745,0x687327]
 ])bush(f,x,.112,z,R,h,c,r,l===2?2:1)
 if(!l)return
 for(let i=0;i<24;i++)tuft(f,r.b(-493.294,-490.857),.11,r.b(-134.038,-131.802),
  r.b(.228,.413),r.b(.154,.418),r.pick([0x889c35,0xb49242,0x718531]),r)
}

function service(f,l,g){
 // Slight west lean at the masthead. The street light faces over
 // Wellesley. Only the local drop is attached to this roof.
 const X=-500.171,Z=-140.187
 if(g)return bollard(g,f,X,Z,.149)
 const mast=(y,u=0,v=0)=>[X-.0329*y+u,y,Z+.0104*y+v]
 const pos=y=>{const [x,,z]=mast(y);return entry(f,x,z)}
 f.pipe(mast(.07),mast(9.574),.154,0x704834,M.BARK,.104,l?9:6)
 light(pos(7.622),l,7.622)
 const [x,,z]=mast(6.342)
 span(f,l,x,z,6.342,-489.239,-136.723,6.097,.017,.321)
 if(!l)return
 for(let y of [.865,1.29,2.83,6.337,7.623,8.146,9.188])
  f.pipe(mast(y),mast(y+.059),.157-y*.003,y<2?0xbe9a53:iron,M.METAL,.157-y*.003,8,false)
 f.pipe(mast(.144,.138,.085),mast(6.344,.138,.085),.026,0x8d8776,M.METAL,.026,6)
 const q=pos(6.337)
 q.box(.138,6.223,-.12,.231,.411,.178,0x8b877e,M.METAL)
 for(let i=0;i<12;i++){
  const pt=j=>[.247+.197*Math.cos(j*Math.PI/6),6.448+.197*Math.sin(j*Math.PI/6),-.106]
  q.pipe(pt(i),pt(i+1),.024,0x343032,M.MATTE,.024,5,false)
 }
 const v=pos(8.096)
 for(let y of [8.096,9.218])v.box(0,y,0,.651,.071,.138,iron,M.METAL)
}
export function frontageGarden(f,l,g){
 if(!g)driveway(f,l)
 boundaries(f,l,g)
 garden(f,l,g)
 service(f,l,g)
}
