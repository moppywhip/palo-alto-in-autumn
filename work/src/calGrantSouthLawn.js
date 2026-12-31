// Two rows of coast redwoods stand between this lawn and Grant Avenue.
// Canopy and surveyed trunks come from the city tree layer.
import {M,rng,pi} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {guard} from './calBirchJoinery.js'
import {globe} from './calBirchAshCorners.js'
import {yard,control} from './calGrantSouthPaving.js'

const green=[5.324,210.232,35.857,210.281,36.106,249.724,24.714,252.686,14.621,251.385,5.326,250.203]
const court=[5.31,250.075,11.287,250.075,15.615,247.36,34.598,247.36,34.598,266.683,24.081,266.831,23.937,268.901,6.722,268.901,5.304,265.751]
const aisle=[5.312,226.544,10.938,226.544,10.695,229.192,9.422,229.192,8.764,228.416,5.312,228.416]
const border=[5.94,216.075,9.829,214.098,12.368,217.612,12.397,220.977,9.322,225.879,6.433,225.814,5.726,224.793]
const front=[6.558,229.558,9.878,228.896,9.911,242.826,7.602,242.28,5.955,239.668]
const north=[9.938,219.768,13.784,218.198,25.273,218.301,31.173,225.968,29.745,230.924,10.326,225.798]
const corner=[6.896,241.712,10.081,240.777,14.186,246.375,9.172,247.879,5.981,245.716]
const cast=0xd8c7af,mulch=0x654733
const entries=[
 [green,.144,0x89963f,M.GRASS],[court,.157,cast,M.CONCRETE],[aisle,.162,0xdacca9,M.CONCRETE],
 [border,.152,0x725236,M.SOIL],[front,.153,0x927766,M.GRAVEL],[north,.151,mulch,M.SOIL],
 [corner,.154,mulch,M.SOIL],[[5.386,267.556,19.463,267.556,19.463,294.93,5.338,294.93],.143,0x879547,M.GRASS]
]

function features(f,l,g){
 control(f,l,g,true)
 if(g){
  g.post(f,5.017,231.792,.212)
  for(let p of [front,north,corner])g.poly(ring(f,p))
  guard(g,f,8.902,225.284,13.628,219.153,.467)
  guard(g,f,8.066,246.936,14.108,245.47,.496)
  guard(g,f,12.089,252.491,12.131,266.704,.064)
  for(let [x,z]of [[26.991,261.377],[17.239,265.423],[24.221,265.423]])g.post(f,x,z,.161)
  return
 }
 globe(f.sub(5.017,231.792),l)
 const r=rng(3989)
 const borderPlant=(x,z,h=1.048)=>{
  bush(f,x,.144,z,.561,h,r.pick([0x66713c,0x587035,0x556334]),r,l)
  if(l===2)tuft(f,x-.385,.139,z,r.b(.233,.381),.216,0x848e3e,r)
 }
 for(let i=0;i<9;i++)borderPlant(8.986+.543*i,225.336-.704*i,.917)
 for(let x=14.306;x<25.182;x+=.927)borderPlant(x,219.415,.844)
 for(let i=0;i<6;i++)borderPlant(25.743+.633*i,219.535+.961*i)
 for(let i=0;i<9;i++)borderPlant(7.331+.748*i,246.224-.137*i)
 for(let i=0;i<7;i++)borderPlant(7.258+.737*i,267.171,.698)
 const p=f.sub(0,0,0,.151)
 for(let [x,z,h]of [[7.732,229.859,.786],[7.488,232.123,.471],[7.375,234.673,.567],[7.661,237.352,.79],[7.879,238.625,.577],[6.651,267.874,.826],[8.537,245.931,.461]]){
  flax(p,l,r,x,z,h,false)
  for(let i=0;i<3;i++)tuft(p,x+r.b(-.277,.277),-.021,z+r.b(-.167,.136),.337,.206,0x77793e,r)
 }
 for(let [x,z,h]of [[8.014,229.897,1.156],[7.722,239.851,.966],[13.063,219.558,.924]]){
  p.pole(x,z,-.019,.535,.036,0x654734,M.BARK)
  bush(p,x,.392,z,.488,h,0x47602e,r,l)
 }
 // The low iron gate confronts the crosswalk through the open court.
 const gate=f.sub(12.111,259.584,pi*.5)
 for(let s of [-1,1]){
  gate.box(s*7.102,1.135,.031,.087,1.973,.107,0x544632,M.METAL,31)
  gate.box(0,1.087+s*.781,0,14.216,.051,.056,0x453e37,M.METAL,51)
 }
 const n=l===2?98:l?52:31
 for(let i=0;i<n;i++)gate.box((i/(n-1)-.5)*14.009,1.135,0,.027,1.929,.027,0x4c4336,M.METAL,31)
}
export const grounds=yard(entries,features)
