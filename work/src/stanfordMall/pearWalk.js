// The open-air passage between AA/BB and CC/DD. There are two planted
// islands to either side of the skylights, and a scatter of loose tables.
import {M,pi} from '../palette.js'
import {site,range} from './axis.js'
import {paving,splines,dish,lined,bed,cube} from './pavers.js'
import {slat,border,streetItem} from './walk.js'
import {tables,terrace,outdoor,beech} from './table.js'
import {pearDining,salad} from './pearDining.js'
import {pearRoof} from './pearRoof.js'
const sand=0xa99d8d,grey=0xb4a594,y=.147,P=pi/2
const sets=[
 [-60.733,72.371,.02,.817,[31,26],0,outdoor,false,salad],
 [-58.277,72.371,.021,.822,[],0,outdoor,false,salad],
 [-55.694,72.371,-.029,.832,[33],0,outdoor,false,salad],
 [-53.263,72.371,.011,.853,[],0,outdoor,false,salad],
 [-59.642,74.768,.04,.819,[,22],0,outdoor,false,salad],
 [-57.201,74.768,-.039,.832,[],0,outdoor,false,salad],
 [-54.552,74.768,.012,.843,[29,20],0,outdoor,false,salad],
 [-43.184,72.362,-.125,.828,[,32],0,outdoor,true],
 [-41.083,72.451,.112,.787,[],0,outdoor,true],
 [-38.961,72.287,.168,.798,[25],0,outdoor,true],
 [-42.531,74.861,-.266,.776,[],0,outdoor,true],
 [-40.261,74.903,.088,.773,[23,28],0,outdoor,true],
 [-38.074,74.888,.312,.748,[],0,outdoor,true]
]
function anchors(plan){
 for(let [x,z,a,k]of [[-87.026,74.121,.023,1],[-74.051,74.043,-.011,2],[-25.149,73.651,-.035,3],[-12.642,73.449,-.018,0]]){
  // Sides of each island are staggered. Each bench looks out across
  // the walk to its own row of shop doors.
  bed(plan,x-1.729,z-.729,3.774,1.486,k===1?4:-1,a+pi,[23,29,32,1][k],y)
  bed(plan,x+1.996,z+.764,3.737,1.508,k+1,a,[30,1,1,25][k],y)
  bed(plan,x-1.732,z+.751,3.684,1.423,k,a,0,y)
  bed(plan,x+1.998,z-.752,3.635,1.424,k+1,a+pi,0,y)
  plan.tree(x-.528,z-.314,k%2?15:10,4.616,1.698,.116)
  splines(plan,[[x-3.856,z-1.671],[x-3.858,z+1.674],[x+4.1,z+1.676],[x+4.096,z-1.669],[x-3.856,z-1.671]],.117,.159,sand,M.CUT_STONE)
  dish(plan,x-3.172,z-1.911,.111,4.411,y)
 }
}
function loose(b,data,l){
 if(l)tables(site(b,y),l,null,data,beech)
}
function plaza(plan){
 plan.surface([[-105.021,-14.616],[-52.177,-14.611],[-52.177,120.625],[-105.021,120.181]],.146,M.AGGREGATE,0xc5bcae,2)
 for(let [A,B,d]of [
  [[-104.983,73.958],[-68.487,73.863],4.766],
  [[-68.421,73.867],[-50.033,73.708],5.313],
  [[-50.022,73.707],[-3.674,73.343],5.117]
 ])lined(plan,A,B,d,y,1)
 // Cross strips end just short of the next wall.
 for(let x of [-96.132,-80.631,-67.336,-56.232,-45.512,-34.906,-19.026,-6.441]){
  let z=73.862-(x+72.232)*.0068
  slat(plan,[x-.038,z-5.486],[x+.041,z+5.377],.131,.161,grey,M.TRAVERTINE)
 }
 const q=site(null,y)
 tables(q,1,plan,sets,outdoor)
 plan.add(-56.913,73.626,5.391,loose,sets.slice(0,7))
 plan.add(-40.547,73.688,4.826,loose,sets.slice(7))
 for(let [x,z,k,w]of [[-5.906,77.626,2,1.142],[-32.131,74.022,0,.905],[-40.095,78.337,1,1.066],[-44.131,78.221,2,1.157],[-61.176,77.972,4,.716],[-70.781,68.891,2,.869]])cube(plan,x,z,k,w,y,.091)
 for(let [x,z,a,k]of [[-94.294,75.604,1.174,'bins'],[-68.881,74.716,-P,'bin'],[-62.873,73.596,P,'bins'],[-35.939,74.441,0,'bin']])streetItem(plan,x,z,a,k,0,y)
 dish(plan,-96.366,72.646,-.141)
 dish(plan,-68.531,72.544,-.22)
 dish(plan,-36.551,72.394,.331)
}
function activity(plan){
 let q=site(null,y)
 for(let [x,z,a,k]of [[-91.321,75.446,1.744,34],[-83.632,71.116,.172,24],[-82.491,71.197,2.913,22],[-78.848,75.298,-1.524,29],[-68.734,73.431,1.424,38],[-56.936,72.927,-3.085,36],[-47.374,73.891,-.433,30],[-46.412,73.889,3.226,26],[-41.089,76.526,-1.621,25],[-34.174,69.167,-1.055,21],[-28.517,76.01,1.31,39],[-27.013,76.66,2.688,32],[-19.532,75.832,-2.312,28],[-19.746,71.28,.614,33],[-4.993,69.581,2.307,22]])plan.stand(q.sub(x,z,a),k)
 for(let [x,z,X,Z,d,s]of [[-98.648,69.912,-71.117,70.12,.382,12.542],[-68.765,69.916,-46.613,69.907,.418,14.782],[-101.456,77.364,-76.193,77.127,.356,11.373],[-75.947,77.125,-36.489,77.057,.271,13.04],[-35.839,77.116,-6.19,77.071,.292,12.018],[-44.775,69.749,-29.645,69.983,.273,11.638],[-28.916,69.911,-7.277,69.135,.342,10.496]])plan.stroll(x,z,X,Z,d,s)
}
export function pearWalk(plan){
 plaza(plan)
 anchors(plan)
 pearDining(plan)
 pearRoof(plan)
 activity(plan)
}
