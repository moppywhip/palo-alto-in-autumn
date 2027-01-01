// Small clipped planting pockets around the loggia and a continuous
// strip of low shrubs along the north court. Keep the public footpaths
// and the surveyed tree in the southeast elbow clear.
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {bush} from './garden.js'
import {blades} from './calMayfieldGrass.js'
import {hedge} from './calYaleLots.js'
import {court} from './calWellesleyLibraryPaving.js'
import {crossing} from './calWellesleyLibraryPlan.js'

const f=ash(null),q=crossing(f),mulch=0x926240
const borders=[
 [-501.959,-99.493,-501.961,-97.041,.577,.971,.173],
 [-497.104,-99.422,-495.386,-99.436,.763,.494,.163],
 [-495.431,-98.883,-495.423,-95.028,.846,.648,.132],
 [-495.445,-111.927,-497.994,-111.906,.796,.814,.169],
 [-495.592,-112.299,-495.706,-113.585,.769,.814,.131],
 [-505.729,-110.398,-509.982,-110.418,.528,.791,.169],
 [-487.016,-99.502,-485.373,-99.579,.92,.656,.125],
 [-481.518,-99.558,-481.47,-97.503,.741,.618,.122],
 [-515.591,-93.833,-515.811,-92.951,.574,.422,.163,0xc6562c]]
court.slab(-502.238,-501.588,-99.733,-96.794,mulch,M.SOIL,.166)
court.put(q,[-6.245,3.53,-6.284,5.297,-5.284,5.54,-5.01,8.745,
 -3.723,8.814,-3.797,3.447],.164,mulch,M.SOIL,.084)
court.put(f,[-498.495,-111.404,-495.115,-111.482,-495.125,-113.923,
 -496.154,-113.806,-496.192,-112.564,-498.42,-112.373],.17,0x866246,M.SOIL,.082)
court.slab(-510.682,-505.24,-110.758,-110.175,0x76513a,M.SOIL,.17)
court.put(f,[-487.458,-100.271,-487.412,-97.875,-485.764,-97.992,
 -485.034,-98.936,-482.539,-98.982,-482.466,-97.186,
 -481.217,-96.803,-480.945,-98.36,-480.926,-100.239],.129,0x896649,M.SOIL,.078)
court.put(f,[-487.632,-113.527,-487.61,-107.245,-480.716,-107.271,
 -480.67,-108.268,-485.232,-108.501,-486.37,-109.213,
 -486.49,-111.853,-486.829,-113.582],.128,0x816040,M.SOIL,.09)
// Two rails beside the stair. Its two 128 mm risers meet the ramp
// landing at the jambs and leave the turning space under the arch.
function stairRail(q,l,g){
 const left=-10.503,right=-8.969
 for(let x of [left,right]){
  if(g){
   wall(g,q,x,3.344,x,4.161,.032)
   continue
  }
  const iron=0x453e38
  const h=[[3.322,1.254],[3.487,1.264],[3.902,1.043],[4.148,1.043]]
  for(let i=0;i<3;i++){
   const [u,y]=h[i],[v,Y]=h[i+1]
   q.pipe([x,y,u],[x,Y,v],.023,iron,M.METAL,.024,7)
  }
  for(let [z,y]of [[3.437,1.261],[4.126,1.047]]){
   q.pole(x,z,.116,y-.125,.021,iron,M.METAL,.022,7,false)
   if(l)q.pole(x,z,z<3.5?.407:.151,.021,.058,0x514537,M.METAL,.057,6)
  }
 }
}
function planter(q,l,s){
 const t=q.sub(s===1?-6.018:-10.924,s===1?4.281:7.381,0,.166)
 const pot=0xb26a43
 t.pole(0,0,0,.312,.135,pot,M.TERRAZZO,.211,10)
 t.pole(0,0,.284,.053,.22,0xc7844f,M.TERRAZZO,.222,10)
 t.pole(0,0,.331,.015,.19,0x67402e,M.SOIL,.19,9)
 if(!l)return
 const R=rng(928+s)
 for(let i=0;i<7;i++){
  const a=pi*i/3.5,x=.223*cos(a),z=.223*sin(a),h=.59+.129*R()
  t.pipe([0,.309,0],[x,h,z],.009,0x596238,M.SHRUB,.006,5,false)
  t.ball(x,h,z,.052,0xd37946,M.FLOWER,.046,.068,6)
  if(l===2)t.ball(x*.5,h*.771,z*.5,.092,0x4d652d,M.SHRUB,.034,.076,6)
 }
}
function backBed(f,l){
 const r=rng(46279)
 for(let [x,z]of [[-497.701,-112.272],[-496.423,-112.344],[-495.909,-113.581],
  [-497.213,-99.084],[-495.627,-96.203],[-486.338,-98.867],[-485.922,-107.973],
  [-486.736,-109.047],[-515.628,-93.227],[-481.797,-98.356]]){
  blades(f,x,z,r.b(.51,.884),r,l===2?1:0)
 }
 // Scatter a few clusters on the classroom-facing side of the loggia.
 // Stems rise on both sides of the wrought-iron ramp.
 for(let [x,z,h]of [[-521.86,-96.369,.718],[-521.051,-94.329,.574],
  [-516.83,-94.931,.41],[-518.287,-93.637,.392],[-532.032,-95.617,.642],
  [-532.762,-95.569,.661],[-486.874,-111.109,.419],[-483.81,-107.876,.502]])
  bush(f,x,.148,z,h*.794,h,tint(0x53622c,r.b(.852,1.111)),r,l===2?1:0,
    r()>.5?0xd99340:0)
}
export function beds(f,l,g){
 stairRail(crossing(f),l,g)
 for(let row of borders)hedge(f,g,l,...row)
 if(g)return
 if(l)backBed(f,l)
 for(let s of [-1,1])planter(crossing(f),l,s)
}
