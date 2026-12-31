// El Camino Real at Galvez and Embarcadero. The west edge is shared
// with the campus triangulation. All distances below are in town metres.
import {drain} from './villagePlan.js'
import {M} from './palette.js'
import {T} from './mesh.js'
import {cutRegion} from './regionCuts.js'
import {buildPatch} from './pathPaving.js'
import {connected,campusEdge} from './campusBoundary.js'

function edge(z){
 const i=campusEdge.findIndex(p=>p[1]>=z)
 const [x0,z0]=campusEdge[i-1],[x1,z1]=campusEdge[i]
 return [x0+(x1-x0)*(z-z0)/(z1-z0),z]
}
const nw=edge(644),sw=edge(758)
const north=[-466.693,644],south=[-484.343,758]
const frontage=[north,...[...drain].reverse(),[-474.165,692.993],[-467.134,697.324],[-463.704,699.274],
 [-456,707.2],[-443.65,714.898]]
const east=[...frontage,[-443.65,744.581],[-456,736.88],
 [-464.669,732.807],[-469.137,732.916],[-471.831,733.937],[-475.391,735.692],
 [-478.216,737.751],[-481.457,738.81],south
]
const west=[sw,edge(708),edge(667),nw]
const site=[...west,...east]
const {outsideTiles,outsideLengths,contains}=cutRegion(site.flat())
const prepared=new WeakSet()
export const atGalvez=(x,z)=>connected&&contains(x,z)

// Exactly the same triangles are used for the controller, traffic,
// walking cost and pavement. Keep the higher ground on the campus
// edge and lose the difference before reaching the turn pockets.
const kerbs=[]
function sheet(loop,skin,weight,color,mat,tag){
 const contour=loop.map(([x,z])=>new T.Vector2(x,z))
 for(const indices of T.ShapeUtils.triangulateShape(contour,[])){
  const corners=indices.map(j=>{const [x,z,h]=loop[j];return [x,h,z]})
  buildPatch(corners,tag,color,mat,weight,{skin})
 }
}
function pour(loop,stroke=0,end=loop.length-1){
 sheet(loop,2,10,0xc6beb0,M.CONCRETE,'Galvez walk')
 for(let j=stroke;j<end;j++)kerbs.push([loop[j],loop[(j+1)%loop.length]])
}
function grass(list){
 sheet(list.map(([x,z])=>[x,z,.096]),0,27,0x86984a,M.GRASS,'Galvez grass')
}
export const galvezKerbs=kerbs

// Refer to the landings by the ends of the actual paint. The west
// continuation reaches the park path, the east one the school path.
export const crossings=[
 [[-518.89,668.531],[-478.812,682.942]],
 [[-512.332,698.134],[-480.258,715.52]],
 [[-519.067,698.931],[-514.888,697.814]],
 [[-476.902,724.478],[-474.356,731.811]],
 [[-477.007,694.771],[-479.404,712.521]],
 [[-520.123,669.175],[-515.191,696.495]]
]
export const southWalks={
 school:[[-473.667,732.578],
  [-474.356,731.811],[-476.902,724.478],[-477.878,722.717],[-478.41,718.797],[-480.258,715.52],
  [-512.332,698.134],[-514.888,697.814],[-519.067,698.931],[-522.344,698.421],
  [-527.127,700.313],[-534.719,699.137]],
 market:[[-472.984,698.819],[-475.097,695.908],[-477.299,692.165],[-478.21,689.81],
  [-478.622,687.717],[-478.696,684.584],[-478.812,682.942],[-518.89,668.531],[-520.566,666.852],[-524.649,665.1],[-530.909,662.522]]
}
// Town & Country to the stadium side of Galvez. Use both legs of
// the signalized crossing and its cut-through on the refuge island.
southWalks.arboretum=[...southWalks.market.slice(0,8),crossings[5][0],
 [-516.973,687.823],[-517.587,692.982],[-517.293,693.902],[-516.218,695.508],crossings[5][1],
 ...southWalks.school.slice(7)]
function junction(){
 // Eastern side of the opening across Galvez. Split at the start
 // of the grade to avoid a long diagonal under the crosswalk.
 const a=[-516.048,666.213],b=[-519.044,704.897]
 const left=[[...a,0],[...edge(666.213),.102],[...edge(667),.075],[...edge(671.391),.077],[...edge(672.294),.107],
  [...edge(681.813),.121],[...edge(683),.064],[...edge(684.154),.121],
  [...edge(689.417),.121],[...edge(693.345),.132],[...edge(695.112),.121],
  [...edge(695.98),.121],[...edge(704.897),.092],[...b,0]]
 // Separate quads along the opening keep the crown close to the line of the road.
 const road=loop=>sheet(loop,1,38,0x55545a,M.ROAD,'Galvez road')
 for(let j=1;j<left.length-2;j++){
  const pair=[left[j],left[j+1]]
  road([...pair,...pair.slice().reverse().map(([,z])=>[a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]),z,0])])
 }
 road([sw,edge(708),edge(704.897),b,a,edge(666.213),nw,...east].map(([x,z])=>[x,z,0]))
 // Northwest. The path leaving the north crossing bends into the grove.
 const nwOut=[[-503.175,644,.139],[-507.989,657.386,.139],[-509.113,660.304,.139],
  [-510.527,662.694,.139],[-511.853,664.091,.139],[-513.566,665.109,.139],
  [-515.787,665.294,.139],[-518.024,664.66,.146],[...edge(663.699),.167]]
 pour([[-499.426,644,.139],[-501.835,659.51,.139],[-502.971,662.631,.139],
  [-504.388,665.149,.139],[-506.536,667.287,.139],[-509.315,668.991,.139],
  [-512.438,670.033,.019],[-515.492,670.09,.022],[-516.103,669.998,.073],[-517.581,669.548,.033],
  [-518.434,669.091,.072],[-519.367,668.822,.119],[...edge(667.914),.167],
  [...edge(667),.167],...nwOut.slice().reverse()],0,12)
 grass([nw,...nwOut])
 // Follow the angled verge all the way out of the campus survey.
 sheet([[...edge(667.914),.135],[-519.367,668.822,.119],[-519.156,669.449,.096],
  [-519.861,670.967,.097],[...edge(672.294),.126]],0,27,0x86984a,M.GRASS,'Galvez grass')
 // The second strip from El Camino feeds the diagonal park path.
 pour([[-509.867,644,.139],[-512.617,659.903,.139],[-513.465,662.197,.139],
  [-514.483,663.889,.139],[-515.787,665.294,.139],[-513.566,665.109,.139],
  [-511.853,664.091,.139],[-510.527,662.694,.139],[-510.094,660.564,.139],
  [-507.534,644,.139]],0,0)
 // Southwest. A separated right turn from Galvez merges into southbound El Camino.
 const swOut=[[...edge(702.024),.167],[-522.47,701.912,.139],[-520.901,701.204,.139],[-518.751,700.991,.139],
  [-516.687,703.615,.139],[-515.391,707.163,.139],[-515.147,710.945,.139],
  [-520.362,750.88,.139],[-521.445,758,.139]]
 pour([[...edge(699.012),.167],[-521.781,696.908,.138],[-519.681,698.447,.038],
  [-518.376,699.592,.061],[-516.441,701.342,.14],[-514.559,704.011,.139],
  [-511.449,707.971,.139],[-511.06,711.766,.139],[-517.683,758,.139],
  ...swOut.slice().reverse()],0,8)
 grass([sw,edge(708),...swOut])
 // Curving south, merge the trail leaving the trees with the walk
 // beside El Camino. The two corners meet the survey exactly.
 pour([[...edge(724.203),.167],[-527.6,727.582,.142],[-525.763,731.219,.139],
  [-523.763,733.795,.139],[-521.498,735.979,.139],[-519.917,736.934,.139],
  [-518.635,737.651,.139],[-519.021,740.61,.139],[-521.811,739.23,.139],
  [-525.451,736.763,.139],[-527.719,734.297,.139],[...edge(731.035),.167]],0,0)
 // Path along Town & Country, between the corner planting and the curb.
 pour([[-469.871,644,.139],[-474.497,673.926,.139],[-476.381,677.961,.139],
  [-478.74,681.63,.017],[-479.834,684.315,.018],[-479.924,687.5,.139],
  [-479.071,690.896,.139],[-478.118,693.217,.024],[-476.605,695.944,.022],
  [-474.802,699.096,.139],[-471.409,702.844,.139],[-468.31,705.947,.139],
  [-465.849,707.893,.139],[-458.986,712.583,.139],[-443.65,722.139,.139],
  ...frontage.slice().reverse().map(([x,z])=>[x,z,x===north[0]?.139:.119])],0,14)
 // The return by the high school continues into the tree-lined field path.
 pour([[-443.65,738.158,.139],[-458.671,728.787,.139],[-461.71,728.08,.139],
  [-465.274,728.005,.139],[-468.608,728.534,.139],[-472.374,729.992,.033],
  [-475.247,731.682,.027],[-477.711,733.535,.139],[-480.004,736.473,.139],
  [-482.166,739.869,.139],[-483.917,744.153,.139],[-485.209,747.921,.139],
  [-488.093,758,.139],...east.slice(frontage.length).reverse().map(([x,z])=>[x,z,.139])],0,12)
 // Southbound and northbound turn islands with cut-throughs.
 const refuge=[[-515.987,691.183,.139],[-509.98,693.699,.139],[-509.513,694.466,.139],
  [-509.993,696.424,.139],[-510.323,697.463,.013],[-511.278,699.484,.015],
  [-512.204,701.383,.139],[-512.554,701.461,.139],[-513.49,700.02,.062],
  [-515.448,698.265,.037],[-516.573,697.482,.037],[-517.97,696.663,.139],[-518.248,696.018,.139],
  [-517.468,693.431,.024],[-516.601,691.495,.107]]
 pour(refuge,0,refuge.length)
 const wedge=[[-480.867,712.996,.139],[-480.103,712.498,.044],[-477.605,713.387,.044],
  [-475.7,714.54,.139],[-467.151,720.363,.139],[-466.804,721.072,.139],
  [-467.326,721.589,.139],[-471.134,722.452,.139],[-475.453,723.829,.032],
  [-478.171,725.134,.025],[-480.895,726.741,.139],[-481.766,726.446,.139],
  [-481.955,725.827,.139],[-481.065,718.254,.139],[-480.949,716.873,.017],
  [-480.872,714.431,.019]]
 pour(wedge,0,wedge.length)
 const bed=[[-475.426,715.775],[-468.413,720.633],[-472.736,721.481],[-475.528,722.335]]
 sheet(bed.map(([x,z])=>[x,z,.153]),0,31,0x9e8958,M.SOIL,'Galvez planting')
}
if(connected)junction()

export function replaceGalvez(data){
 if(!connected||prepared.has(data))return
 prepared.add(data)
 // Clip only the asphalt, curb lines, and the verge. The village arcade,
 // its palms and the field-side sports fences belong to the original model.
 for(let [rows,edits,clip] of [[data.s,data.cutwalk??={},outsideTiles],[data.k,data.cutcurb??={},outsideLengths]]){
  for(let [j,row] of rows.entries()){
   const parts=edits[j]||[row],out=parts.flatMap(clip)
   if(out.length!==parts.length||out.some((part,i)=>parts[i]!==part))edits[j]=out
  }
 }
 for(const t of data.t){
  const [x,z]=t
  if(!contains(x,z))continue
  if(x===-477.2&&z===723){t[0]=-482.754;t[1]=752.781}
  if(x===-465.9&&z===729){t[0]=-465.709;t[1]=735.021}
 }
}

export function streetPaint(p){
 return connected?outsideLengths(p):[p]
}
