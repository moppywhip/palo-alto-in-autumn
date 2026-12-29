// The older section of Garden Walk has three quite large trees in
// furniture islands, then a narrow north/south run of planted dividers.
// At Free People the divider opens into two small courts centered at
// approximately x−108.5. Keep the side run through to Lady Ellen open.
import {M,pi,sin,cos,rng,TAU,tint} from '../palette.js'
import {site,local,point} from './axis.js'
import {dish,bed,cube,paving,lined,splines} from './pavers.js'
import {tables,beech,outdoor,terrace,fixedBench} from './table.js'
import {slat,streetItem,border,hedge} from './walk.js'
import {directory} from './directory.js'
import {drifts,blades} from './flowers.js'
import {black,milk,glow,brass,chrome} from './shopfront.js'

const Y=.146,P=pi/2,stone=0xa68e74,iron=0x444133,wood=0x9c6f45
function bench(plan,x,z,a,w,k){
 streetItem(plan,x,z,a,'bench',w,Y)
 if(k)plan.seat(site(null,Y).sub(x,z,a),k)
}
function gardenSquare(plan,x,z,h,r,k,i){
 const t=(i-1)*.011
 const q=site(null,Y).sub(x,z,t)
 const pos=(a,b)=>local(...point(q,a,b))
 let W=i===1?4.097:4.721
 bed(plan,...pos(0,0),W,2.423,i+1,t,0,Y,.284)
 for(let s of [-1,1]){
  const a=s===-1?pi+t:t
  const sh=s===-1?-1.123:1.103
  const n=s===-1?i*2:i*2+1
  bench(plan,...pos(sh,s*1.598),a,1.721,[23,32,null,29,27,null][n])
  bed(plan,...pos(-sh,s*1.769),W*.443,.981,(i+2)%5,a,0,Y,.406)
  if(i!==1)bench(plan,...pos(s*(W*.5+.382),-.098),t-s*P,1.831,s===1?34-i:null)
 }
 plan.tree(x+.246,z+.175,k,h,r,i===2?.255:.167)
 let C=[[-W*.5-.896,-2.477],[W*.5+.712,-2.477],[W*.5+.712,2.469],[-W*.5-.896,2.469],[-W*.5-.896,-2.477]]
 splines(plan,C.map(v=>pos(...v)),.091,.158,0xbaa283,M.CUT_STONE)
}
const sets=[
 [-177.376,1.133,.04,.679,[23,29],0,outdoor,true],[-175.172,1.051,-.037,.714,[22],0,outdoor,true],[-173.134,1.091,.031,.708,[],0,outdoor,true],
 [-177.344,3.342,-.032,.711,[32],0,outdoor,true],[-175.196,3.276,.024,.722,[27,31],0,outdoor,true],[-173.181,3.349,.057,.739,[24],0,outdoor,true],
 [-177.454,5.431,P,.717,[26],0,outdoor,true],[-175.302,5.458,P,.677,[,34],0,outdoor,true],[-173.053,5.472,P,.703,[25,21],0,outdoor,true]]
function arcade(plan){
 let q=site(null,Y)
 tables(q,null,plan,sets)
 plan.add(-175.122,3.404,4.608,(b,k,l)=>{if(l)tables(site(b,Y),l,null,sets)})
 for(let [x,z,h,r,k,i]of [[-169.002,3.098,7.847,2.564,14,0],[-149.316,3.719,6.511,2.365,15,1],[-135.836,2.997,10.524,3.817,18,2]])gardenSquare(plan,x,z,h,r,k,i)
 for(let [x,z,k]of [[-163.18,3.139,4],[-154.149,3.064,1],[-141.951,2.919,2],[-130.297,2.452,1]])dish(plan,x,z,.177,4.545,Y)
 bed(plan,-158.623,3.109,3.826,1.537,4,pi-.01,23,Y)
 cube(plan,-160.831,3.331,2,.871,Y,-.516)
 bed(plan,-126.229,1.268,4.276,1.659,1,P+.003,24,Y)
 directory(plan,-124.569,2.719,-P+.066,Y)
 cube(plan,-126.573,3.917,2,1.174,Y,.158)
 cube(plan,-122.375,2.013,0,1.153,Y,-.166)
 for(let [x,z,a,kind]of [[-172.694,3.916,0,'bin'],[-155.744,3.178,0,'bins'],[-143.118,3.016,.076,'bin'],[-129.822,4.337,P,'bin'],[-122.418,3.65,0,'bin'],[-113.45,1.544,0,'bins']])streetItem(plan,x,z,a,kind,0,Y)
 for(let [x,z,k]of [[-166.606,9.003,3],[-152.418,8.674,1],[-142.471,8.836,0],[-135.667,8.777,4],[-124.196,8.784,1],[-108.225,8.504,3]])streetItem(plan,x,z,0,'urn',k,Y)
 for(let [x,z,k,a]of [[-175.33,6.818,38,1.828],[-171.303,6.961,30,.132],[-167.088,6.841,35,-2.802],[-165.921,6.453,34,.741],[-157.073,5.72,31,-.738],[-152.487,5.852,37,1.662],[-145.442,6.474,25,1.264],[-144.883,7.108,24,-1.322],[-141.091,6.857,22,-1.547],[-138.042,6.306,39,2.737],[-131.784,6.072,34,.128],[-128.449,5.601,38,-1.418],[-123.211,2.738,36,3.018],[-121.812,4.772,20,-1.589],[-114.243,6.188,33,.138],[-111.881,4.366,25,2.833],[-109.661,6.251,31,-.377],[-123.613,6.565,24,.821]]){
  plan.stand(q.sub(x,z,a),k)
 }
 plan.stroll(-164.846,7.969,-112.334,7.342,.251,10.751)
 plan.stroll(-110.64,6.408,-165.993,6.887,.192,13.943)
}
function macyFront(plan){
 // The awning starts over the table grid and runs out at the first
 // service bay behind La Baguette. All freestanding props are inside.
 lined(plan,[-178.106,10.626],[-177.411,70.139],2.492,.147,0)
 for(let z of [23.911,33.432,42.813,52.071,61.401])slat(plan,[-179.991,z],[-175.639,z-.06],.113,.157,stone,M.CUT_STONE)
 for(let [x,z,w,a,k]of [[-177.039,22.474,2.927,P+.004,0],[-176.88,31.475,3.461,P+.037,2],[-176.726,44.674,4.142,P,3],[-176.565,59.913,2.883,P+.029,1]]){
  bed(plan,x,z,w,.805,k,a,0,Y,.352)
  dish(plan,x-.19,z+w*.5+.548,.015,4.236,Y)
 }
 for(let z of [28.437,40.656,54.516,68.024])cube(plan,-177.452+.008*z,z,z<37?2:4,.928,Y,.173)
 for(let [x,z,a,k]of [[-178.663,20.241,2.82,38],[-177.928,25.811,-2.921,32],[-178.779,31.792,-.22,24],[-178.663,43.436,.018,34],[-178.312,55.276,-2.44,29],[-178.393,56.334,.081,21],[-177.943,66.728,-1.677,25],[-176.914,70.249,-.48,37]])plan.stand(site(null,Y).sub(x,z,a),k)
 plan.stroll(-177.961,67.524,-178.743,20.116,.221,13.458)
}
function lounge(plan){
 for(let [x,z,k]of [[-108.461,57.791,2],[-108.388,64.49,0]]){
  // Two small tables have inward-facing perimeter benches. The
  // opposing row of beds leaves a wide clear line by Tommy Bahama.
  for(let s of [-1,1]){
   bench(plan,x+s*3.121,z,k?s*P+.028:s*P-.027,2.293,s===1?(k?23:32):0)
   if(k&&s<0||!k&&s>0)bench(plan,x,z+s*2.677,s<0?0:pi,3.415,k?24:34)
  }
  const q=site(null,Y).sub(x,z)
  let rows=[[.038,-.186,.029,.775,[k?22:28,k?27:25],0,terrace,true]]
  tables(q,null,plan,rows)
  plan.add(x,z,2.138,(b,p,l)=>{if(l)tables(site(b,Y).sub(x,z),l,null,rows)})
  splines(plan,[[x-3.872,z-3.214],[x+3.871,z-3.214],[x+3.871,z+3.211],[x-3.872,z+3.211],[x-3.872,z-3.214]],.077,.162,0xbaa184,M.CUT_STONE)
 }
 bed(plan,-108.323,61.018,4.308,1.353,1,-.118,0,Y,.33)
 dish(plan,-110.926,61.182,-.231,4.122,Y)
 for(let [x,z,k,h]of [[-99.074,59.165,0,5.147],[-99.059,64.194,4,5.613]]){
  bed(plan,x,z,3.465,1.821,k,P+.131,1,Y)
  plan.tree(x-.23,z,10,h,1.767,.126)
 }
 bed(plan,-103.068,49.407,4.246,1.284,3,P-.019,29,Y)
 bed(plan,-103.154,39.067,2.387,1.44,4,.06,1,Y)
 bed(plan,-103.141,35.401,2.879,5.742,0,.021,0,Y,.316)
 plan.tree(-103.293,35.914,1,11.815,3.318,.236)
 bed(plan,-103.318,31.828,2.477,1.323,4,pi+.014,28,Y)
 bed(plan,-103.009,24.547,2.324,2.718,2,.259,0,Y,.362)
 plan.tree(-103.213,24.573,14,5.762,1.421,.137)
 bed(plan,-102.893,19.119,3.219,1.497,4,-P-.013,21,Y)
 bed(plan,-102.904,12.186,3.112,1.443,3,P-.013,1,Y)
 for(let [x,z]of [[-102.77,15.11],[-103.276,26.466],[-103.198,42.264],[-103.034,51.952],[-103.092,68.901]])dish(plan,x,z,.011,4.443,Y)
 for(let [x,z,a,k]of [[-102.948,16.816,0,'bin'],[-103.045,29.192,0,'bins'],[-103.151,41.385,P,'bin'],[-103.379,53.289,P,'bins'],[-107.202,68.862,0,'bin'],[-99.601,66.591,-P,'bin']])streetItem(plan,x,z,a,k,0,Y)
 for(let [x,z,k]of [[-106.317,16.256,1],[-99.244,21.962,3],[-106.037,43.988,0],[-106.226,51.175,2],[-113.271,65.713,4],[-111.907,69.185,1],[-99.727,42.097,2]])cube(plan,x,z,k,.93,Y,.113)
 for(let [x,z,a,k]of [[-100.58,10.994,2.738,37],[-104.83,16.398,-1.164,23],[-105.126,20.344,.244,32],[-104.571,21.171,-2.384,27],[-100.63,25.647,1.083,21],[-100.461,32.577,1.248,28],[-100.643,39.546,.072,24],[-105.047,39.899,-.624,35],[-104.246,45.796,-.321,30],[-100.987,45.572,-1.656,26],[-101.271,54.226,.154,34],[-104.448,56.921,2.491,25],[-103.838,57.107,-1.661,27],[-112.927,62.183,1.482,22],[-110.157,69.821,-1.182,38],[-103.753,68.012,-2.841,31],[-103.552,72.153,1.778,38]]){
  plan.stand(site(null,Y).sub(x,z,a),k)
 }
 plan.stroll(-105.247,12.121,-104.973,44.673,.201,12.139)
 plan.stroll(-100.239,46.871,-100.551,11.054,.321,9.432)
 plan.stroll(-101.337,51.815,-101.713,71.789,.214,9.689)
}
export function westGarden(plan){
 arcade(plan)
 macyFront(plan)
 lounge(plan)
 lined(plan,[-179.946,7.171],[-108.311,6.634],4.774,.147,1)
 lined(plan,[-103.042,9.473],[-102.791,52.473],7.281,.147,0)
 lined(plan,[-102.792,52.479],[-102.972,71.148],6.803,.147,0)
 lined(plan,[-109.523,52.648],[-109.456,70.356],6.554,.149,2)
 for(let z of [11.163,18.197,24.965,30.476,40.714,46.691,53.643,60.932,68.114]){
  slat(plan,[z>52?-105.839:-106.795,z],[z>52?-95.761:-98.174,z-.222],.151,.158,0xb49d81,M.CUT_STONE)
 }
 for(let x of [-172.332,-164.052,-153.661,-142.794,-131.634,-120.116,-110.664]){
  let z=(x+174)*-.0092
  slat(plan,[x,-3.406+z],[x+.148,9.842+z],.17,.159,0xb6a18c,M.CUT_STONE)
 }
}
