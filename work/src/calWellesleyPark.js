// Mayfield Park, the little lawn east of the College Terrace Library.
// The next parcel toward California is dry and open. Its narrow belt
// of trees is the divider, without a fence across the route to the lawn.
import {M,rng,tint} from './palette.js'
import {bounds} from './mesh.js'
import {pavement,span} from './willowApproachCraft.js'
import {ash} from './calAshPlan.js'
import {bush,tuft} from './garden.js'
import {blades} from './calMayfieldGrass.js'
import {libraryCourts,courtBlocks,addLibraryParking} from './calWellesleyParking.js'
import {seatBlocks,addSeats} from './calWellesleySeats.js'
import {streetBlocks,addParkStreet} from './calWellesleyStreet.js'

const paving=pavement(),base=ash(null)
const brick=0xb17655,dust=0xae9875,loam=0x785736
const put=(vertices,h,c,m)=>paving.put(base,vertices,h,c,m,.097)
libraryCourts(paving,base)
// The east walk is one brick wide at the edging. Leave its inner
// corner open for the library's walk to the south porch.
put([-479.872,-94.152,-478.641,-94.152,-478.641,-114.832,-477.267,-114.832,
     -477.267,-92.748,-479.872,-92.748],.149,brick,M.HERRINGBONE)
put([-498.531,-115.611,-482.71,-115.611,-478.665,-115.312,-478.665,-124.186,
     -477.233,-124.186,-477.233,-114.832,-477.927,-114.152,
     -498.531,-114.152],.143,dust,M.GRAVEL)
put([-499.291,-115.108,-498.208,-115.108,-498.208,-112.469,-499.291,-112.469],
 .152,brick,M.HERRINGBONE)
put([-497.147,-90.372,-495.837,-89.274,-494.053,-87.353,
     -493.684,-85.479,-495.39,-85.442,-496.419,-87.984],.144,0xbeb69e,M.AGGREGATE)
put([-499.282,-123.792,-500.455,-126.214,-482.277,-125.124,
     -463.801,-125.272,-464.724,-124.512,-488.219,-124.056],.145,0xb3a48a,M.GRAVEL)
// The lawn edge curves around the carved seat. There are no play
// structures here. The fenced children's yard is west of the building.
put([-477.311,-122.803,-472.903,-123.013,-468.378,-123.181,-466.574,-122.431,
     -464.672,-120.038,-464.18,-114.199,-464.201,-91.15,-464.685,-88.237,
     -466.228,-86.506,-472.435,-83.798,-482.415,-82.76,-491.583,-82.643,
     -493.871,-83.832,-494.53,-86.742,-496.479,-89.341,-497.381,-92.49,
     -477.311,-92.49],.121,0x779145,M.GRASS)
put([-464.7,-121.204,-462.011,-122.908,-461.89,-83.671,-468.873,-83.546,
     -468.446,-85.411,-466.402,-86.801,-464.816,-88.387,-464.282,-90.634,
     -464.374,-114.168],.133,dust,M.GRAVEL)
put([-463.133,-122.113,-460.745,-122.618,-460.851,-85.244,-462.825,-86.481,
     -462.468,-91.817,-463.184,-94.536,-462.742,-105.178,
     -462.118,-111.916,-462.714,-116.52],.136,loam,M.SOIL)
// Follow the inside of the curved sidewalk at the southern car park.
put([-494.891,-79.937,-486.397,-80.764,-471.409,-80.597,-469.1,-80.018,
     -465.45,-81.923,-462.137,-82.116,-462.433,-63.822,-496.968,-63.73,
     -497.447,-66.603,-497.749,-71.966,-495.971,-75.983,-495.271,-78.054],.118,0xb5a15f,M.GRASS)
put([-494.838,-79.874,-494.493,-83.514,-484.373,-83.386,-479.7,-83.896,
     -470.822,-83.336,-473.226,-78.362,-480.032,-76.584,-493.135,-75.47,
     -495.678,-76.52,-495.239,-78.01],.127,loam,M.SOIL)
put([-497.884,-86.419,-495.49,-86.503,-494.035,-84.591,-493.862,-82.815,
     -497.2,-82.379,-497.16,-84.652],.115,0x816344,M.SOIL)
put([-498.984,-119.409,-497.68,-119.521,-496.482,-118.663,-495.702,-116.136,
     -496.742,-115.47,-499.23,-115.761],.138,0x906a4a,M.SOIL)
put([-499.952,-66.16,-497.817,-66.518,-495.453,-65.997,-492.59,-64.235,
     -492.548,-62.241,-497.831,-62.371,-499.234,-63.541],.143,0x916e4d,M.SOIL)

const borders=[
 [-493.848,-82.422,-471.006,-81.301,1.66,.71],
 [-461.995,-109.787,-461.919,-92.397,.907,1.29],
 [-461.863,-116.777,-462.028,-121.829,.709,.836],
 [-462.188,-87.352,-462.221,-85.419,.566,.642],
 [-465.896,-123.233,-475.875,-123.451,.907,.797],
 [-477.544,-122.853,-486.572,-123.52,.889,1.05],
 [-496.547,-122.72,-495.661,-121.679,.615,.702],
 [-495.465,-115.973,-489.817,-116.714,.911,.523],
 [-497.024,-85.013,-492.71,-84.851,.658,.531],
 // The pale clumps curve onto the short grassy verge opposite the hedge.
 [-499.56,-64.868,-499.341,-71.732,.537,.497],
 [-499.339,-71.802,-497.191,-76.507,.543,.479],
 [-497.191,-76.579,-496.376,-79.114,.521,.421],
 [-478.078,-91.851,-478.413,-87.981,.627,.553],
 [-496.481,-63.487,-491.878,-63.275,.696,.722]]
function planting(b,row,l){
 const f=ash(b),p=span(f,...row),[x,z,,,d,h]=row
 const r=rng(1551+Math.floor(x*40-z*10)),n=Math.ceil(p.len/.768),golds=h<.57
 for(let i=0;i<n;i++){
  const a=((i+.5)/n-.5)*p.len,v=r.b(-d,d)*.47,y=h*r.b(.684,1.327)
  const k=r.pick([0x5a6d3f,0x516234,0x5b682c,0x6c7539,0x354825])
  const seed=rng(r()*313113)
  if(!golds)bush(p,a,.103,v,d*seed.b(.522,.927),y,k,seed,l>1?2:1,seed()>.734?0xc68474:0)
  if(l||golds){
   const h=seed.b(.407,.587)
   blades(p,a,golds?v:d*.511,h,seed,l)
   if(l===2)blades(p,a+.259,golds?v-.337:-d*.306,h*.81,seed,l)
  }
 }
}
// Low annual grasses left uncut beyond the irrigation line. Little
// islands of taller seed heads leave a continuous walk through the lot.
function meadow(b,_,l){
 const f=ash(b),r=rng(1854)
 for(let i=0;i<272;i++){
  const x=r.b(-495.661,-462.982),z=r.b(-79.28,-64.412)
  if((x+475)*.229+z< -81.886||Math.abs(z+72.384+(x+485)*.124)<1.28)continue
  const c=r.pick([0xb59759,0xb29660,0xc1a969,0xb19564,0xb79b64])
  const h=r.b(.101,.225),w=r.b(.184,.575),q=rng(r()*3847)
  if(l||i%4===0)tuft(f,x,.113,z,w,h,c,q)
  if(l===2)for(let j=0;j<3;j++)
   tuft(f,x+q.b(-.413,.473),.115,z+q.b(-.321,.377),w*.71,h*.82,tint(c,1.11),q)
 }
}
// The drain lid on the north lawn and the inspection covers in the
// two fan-shaped parking courts have distinct weathered iron patterns.
const lids=[[-474.99,-104.61,.253,.122],[-505.823,-121.219,.362,.013],[-506.111,-74.79,.354,.013]]
function cover(b,[x,z,r,y],l){
 const q=ash(b).sub(x,z,.3,y)
 q.pole(0,0,-.026,.029,r,0x49453d,M.METAL,r,18,'end')
 q.pole(0,0,.003,.004,r*.923,0x665b4e,M.METAL,r*.922,18,'end')
 if(!l)return
 for(let j=-6;j<=6;j++){
  const a=r*j*.127,w=2*Math.sqrt(r*r*.766-a*a)
  q.flat(a,.011,0,.011,w,0x453e34,M.METAL)
  if(l===2)q.flat(0,.012,a,w,.012,0x554a3b,M.METAL)
 }
}
export const parkGround={grade:paving.grade,extent:bounds(paving.slabs.flatMap(s=>s.points))}
// The library and lawn share the current city footprint. Register
// both through it so a partial world only builds the associated details
// when it contains that parcel. The grades stay separate at the seam.
export function withPark(branch){
 return {...branch,
  walls(g,rec){
   branch.walls(g,rec)
   parkWalls(g)
  },
  extra(w,insert=()=>{}){
   branch.extra?.(w,insert)
   addPark(w,insert)
  }}
}
function parkWalls(g){
 seatBlocks(g)
 streetBlocks(base,g)
 courtBlocks(base,g)
}
export function addPark(w,insert){
 const q=base.sub(-488.252,-94.053)
 insert(q.x,q.z,paving.draw,null,44.462)
 addSeats(insert)
 addParkStreet(w,insert)
 addLibraryParking(w,insert)
 for(const row of borders){
  const q=span(base,...row)
  insert(q.x,q.z,planting,row,1.834+q.len/2)
 }
 const dry=base.sub(-479.61,-71.334)
 insert(dry.x,dry.z,meadow,null,19.243)
 for(const lid of lids){
  const q=base.sub(...lid.slice(0,2))
  insert(q.x,q.z,cover,lid,.627)
 }
}
