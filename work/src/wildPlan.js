// Wildseed wraps the corner of Building 4. The long blue banquette
// divides the bar from the daylit room under the lower roof.
import {pi} from './palette.js'
import {village,arcadeGrade} from './villagePlan.js'
import {twoTops,stools} from './wildTables.js'

const width=16.24,front=171.56,center=72.42
export const wildseed={
 name:'WILDSEED',building:4,wall:0,lo:47.11,hi:63.35,
 depth:18.44,offset:5.3,opening:1.875,recess:.133,pieces:[]
}
// Leave the white wall and narrow glazed return on the terrace side of
// the doors. The clear path follows the right leaf past the service station.
export const doorZ=center+wildseed.offset
export const pantry={x:173.308,z:76.827,w:1.514,d:.689}
export const welcome={x:173.286,z:75.288,w:1.526,d:.741}
export const entryFrame=b=>village(b,arcadeGrade+.012).sub(front,doorZ,pi/2)
export const louvers=[173.668,177.722,181.776,185.83,189.884]
export const divider=[173.622,188.205]
export const boothZ=74.982,barZ=70.334
export const heaters=[[171.944,84.318],[173.684,83.698],[176.956,83.703],[174.101,88.791],[177.101,88.789],[180.129,88.795]]
export const terraceLamps=[[169.879,84.024],[171.073,89.19],[181.293,89.18],[181.295,83.543]]
export const stoneWalls=[
 [170.787,83.271,2.016,.341],[174.595,83.27,5.397,.34],[178.419,83.27,2.091,.34],
 [180.588,83.27,1.605,.34],[181.424,86.275,.324,6.367],
 [176.222,89.305,10.37,.371],[169.961,83.724,.352,.664]
]
function solid(name,x,z,w,d){
 wildseed.pieces.push([name,z-center,front-x,d,w])
}
// Blank depth beyond the bar is a working kitchen. Close the line at
// the counter even where a cook and cupboards remain visible through it.
solid('prep',180.777,65.549,18.44,2.499)
solid('bar and open kitchen',182.227,68.573,15.52,3.604)
solid('return',174.892,69.403,.619,1.633)
solid('front rail',171.831,69.549,.523,5.503)
solid('tiger screen',174.681,67.717,.551,2.394)
solid('far end',189.846,73.097,.341,13.651)
solid('south windows',180.751,80.147,18.404,.777)
solid('host',welcome.x,welcome.z,welcome.d,welcome.w)
solid('pantry',pantry.x,pantry.z,pantry.d,pantry.w)
solid('host aisle',173.029,74.153,.492,.529)
solid('back to back',180.916,boothZ,14.579,1.396)
solid('head panel',188.148,boothZ,.152,3.627)
solid('sideboard',189.46,71.336,.71,1.935)
for(const t of twoTops){
 const side=t.kind==='windows'
 const span=t.kind==='lounge'?.988:t.d*.5+.561
 solid(t.kind,t.x,t.z,side?2.264:t.round&&t.seats.length===4?1.885:t.w,side?t.w:span*2)
}
for(const s of stools)solid('stool',s.x,s.z,.501,.501)
for(const [x,z,w,d] of stoneWalls)solid('terrace planters',x,z,w,d)
for(const [x,z]of heaters)solid('heater',x,z,.248,.248)
for(const [x,z]of terraceLamps)solid('café lights',x,z,.101,.101)

export const chandeliers=[174.581,177.812,181.033,184.263,187.476]
export const pendants=[175.326,176.835,178.344,179.853,181.362,182.871,184.38,185.889,187.398]
export const wallPots=[174.981,175.601,176.327,178.701,179.431,180.151,180.88,183.195,183.883,184.57,186.832,187.473,188.103,188.734]
export const vault=z=>3.786-(z-75)*.2035
const v=village(null,arcadeGrade)
const lamps=[]
function lamp(x,z,h,r,k,c=0xffd8a6){
 lamps.push([...v.p(x,h,z),r,k,c])
}
for(const x of chandeliers){
 lamp(x,76.366,2.376,2.925,.513)
 lamp(x+.142,79.668,2.139,2.625,.231,0xffe8cc)
}
for(const x of pendants)lamp(x,70.059,2.041,2.337,.287,0xffc687)
for(const x of [176.777,179.446,182.113])lamp(x,67.731,1.746,1.968,.376,0xffd5a2)
for(const x of [174.776,177.969,181.164,184.366,187.567])lamp(x,73.152,2.507,2.94,.418,0xffdcba)
lamp(172.714,70.426,2.359,2.995,.409,0xffebd1)
lamp(172.929,75.758,2.237,2.434,.415)
lamp(172.515,77.337,2.396,2.027,.291,0xffd4a4)
lamp(188.867,78.471,2.43,2.872,.306,0xffefd8)
lamp(185.643,68.347,2.217,2.419,.369,0xffedcb)
export const wildLights={
 name:'Wildseed',...v.sub(front,center,pi/2),
 half:width/2,depth:wildseed.depth,ceiling:4.079,lights:lamps
}

export const gardenLights={
 name:'Wildseed terrace',...v.sub(175.783,90.262),
 half:6.521,depth:7.812,ceiling:3.916,
 lights:heaters.map(([x,z])=>[...v.p(x,1.881,z),2.46,.313,0xffb984])
}
for(let x of [171.189,174.917,178.023,180.677])
 gardenLights.lights.push([...v.p(x,2.544,86.408),3.223,.259,0xffdda7])
