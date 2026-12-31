// 289 Seale. A broad inclined roof over the sheltered side continues
// across the east wall. There are several distinct levels behind it.
import {M,pi,sin,cos} from './palette.js'
import {N,E,W,S,rect,walls,profileZ,profileX,both} from './bryantNeighborsRoof.js'
import {lights,garage,entry,number,drain,porchLight} from './bryantNeighborsTrim.js'
import {strip,stone,loam,row,stoop,ribbon} from './bryantNeighborsYard.js'
import {property,drive} from './bryantRinconadaYard.js'
import {hydrant} from './furnish.js'
import {parked} from './bryantApproachTile.js'
import {cart} from './eastHomeParts.js'
import {lily} from './bryantRinconadaLily.js'

const color=0xf0eadd,trim=0x8d877e,roof=0x7c7269,ink=0x473932,glass=0x617976
const siding={color,trim,roof,skirt:.188}
const plan=[142.846,1934.847,142.846,1943.237,139.876,1943.237,139.876,1949.434,144.207,1949.434,
 144.207,1945.053,149.171,1945.053,149.171,1945.294,150.937,1945.294,150.937,1950.112,
 156.537,1950.112,156.537,1934.847]
const top=[6.047,3.168,3.104,3.119,3.156,5.954,5.872,6.168,6.051,3.218,3.242,6.31]
const axis=150.054
function deck(f,x,z,X,Z,y,c=roof){
 f.box((x+X)/2,y-.117,(z+Z)/2,X-x,.234,Z-z,c,M.ROOF)
}
function shells(f,l){
 deck(f,139.674,1943.064,144.372,1949.695,3.221)
 walls(f,rect(142.843,1943.242,144.219,1945.061),5.924,siding,3.071)
 deck(f,142.735,1934.592,151.972,1945.176,6.042,0x9b988d)
 for(const [x,z,X,Z]of [[142.678,1934.647,142.941,1944.509],[142.954,1934.559,147.169,1934.804],[147.224,1934.828,147.436,1939.819]])
  f.box((x+X)/2,6.478,(z+Z)/2,X-x,1.354,Z-z,color,M.STUCCO,31)
 profileZ(f,l,siding,1940.29,1950.392,null,1950.119,150.937,156.537,3.218,
  [[150.813,6.23],[151.797,6.096],[156.985,3.225]])
 profileX(f,l,siding,151.027,156.704,null,156.539,1934.842,1940.427,3.243,
  [[1934.576,6.629],[1935.247,6.372],[1936.053,6.33],[1937.091,6.718],
   [1938.024,6.907],[1938.986,6.893],[1939.844,6.627],[1940.547,6.233]])
 profileX(f,l,siding,147.324,150.685,147.339,150.655,1934.738,1940.181,5.991,
  [[1934.568,6.123],[1938.582,8.63],[1940.211,8.618]])
 f.box(156.231,3.823,1947.281,.757,3.469,1.89,color,M.STUCCO,15)
 f.box(156.231,5.589,1947.281,.803,.134,1.941,0xbebdb3,M.METAL,31)
 f.box(156.189,5.671,1947.305,.437,.051,1.385,ink,M.IRON,31)
 walls(f,rect(147.297,1938.884,150.69,1940.206),8.541,siding,5.991)
 deck(f,150.628,1936.406,152.125,1940.29,7.879)
 walls(f,rect(150.71,1936.419,152.034,1940.266),7.778,siding,6.12)
 deck(f,149.692,1940.008,151.597,1944.362,7.594)
 walls(f,rect(149.757,1940.021,151.565,1944.319),7.418,siding,5.995)
}

// A double-storey run of iron ribs is visible against the white wall
// over the front walk, with a shorter vault above the glazed doorway.
function canopy(f,l){
 const q=f.sub(axis,1945.307),d=4.628
 const rail=0x473736
 for(const side of both){
  const x=side*.812
  q.box(x,3.277,d,.128,6.279,.136,0x8e7160,M.METAL,15)
  q.box(x,.437,d,.179,.593,.194,0x826554,M.STUCCO,31)
  q.box(x,5.006,.224,.111,2.939,.111,rail,M.IRON)
  for(const y of [3.46,6.38])q.box(x,y,d/2,.103,.141,d+.144,rail,M.IRON)
  if(l)for(const y of [.754,3.467,6.388])q.box(x,y,d,.19,.107,.195,ink,M.IRON)
 }
 function arc(y,r,z){
  const n=l===2?16:l?10:6
  for(let j=0;j<n;j++){
   const point=a=>[.812*cos(a),y+r*sin(a),z]
   q.beam(point(j*pi/n),point((j+1)*pi/n),.061,.073,rail,M.IRON)
  }
 }
 for(let i=0;i<6;i++){
  const z=.166+(d-.166)*i/5
  arc(6.413,1.008,z)
  arc(3.492,.673,z+.021)
  if(i===0||i===5||!l)continue
  for(const t of both)q.box(t*.812,4.94,z,.054,2.931,.066,rail,M.IRON)
 }
 // The thin copper canopy returns into the reveal on the lower level.
 const n=l?14:6
 for(let j=0;j<n;j++){
  const a=j*pi/n,b=(j+1)*pi/n
  const pt=(a,z,t=0)=>q.p((.792+t)*cos(a),3.464+(.654+t)*sin(a),z)
  q.b.quad(pt(a,.035),pt(b,.035),pt(b,d-.042),pt(a,d-.042),0x856557,M.METAL)
  q.b.quad(pt(b,.081,-.032),pt(a,.081,-.032),pt(a,d-.074,-.032),pt(b,d-.074,-.032),0x604738,M.METAL)
 }
 entry(q,l,.309,0x693c2e,ink,1.059,2.394,1)
 lights(q,l,0,3.092,1.29,.449,2,1,ink,0,glass)
 lights(q,l,0,5.006,1.22,1.588,2,1,ink,0,glass)
 number(f.sub(149.923,1955.265),l,0,.704,'289',ink)
 porchLight(q,l,-.736,2.118,ink)
}
function facades(f,l){
 const q=f.sub(146.722,1945.065)
 // The upper glazing projects clear of the white wall on two piers.
 q.box(0,3.28,.302,3.239,.267,.808,color,M.STUCCO)
 q.box(0,5.698,.311,3.201,.228,.82,color,M.STUCCO)
 for(const side of both){
  q.box(side*1.477,1.629,.489,.249,3.176,.242,color,M.STUCCO,15)
  q.box(side*1.47,4.511,.282,.206,2.226,.796,0x476258,M.METAL,15)
 }
 lights(q.sub(0,.672),l,0,4.512,2.778,1.986,3,1,0x395646,0,glass)
 lights(q,l,.027,1.749,3.054,2.219,3,1,ink,0,glass)
 const p=f.sub(156.544,1937.413,E)
 for(const [x,w,n]of [[0,2.829,3],[-4.708,2.113,2],[-7.248,1.576,2],[-11.652,.828,1]])
  lights(p,l,x,1.592,w,1.713,n,1,ink,0,glass)
 lights(p,l,-.618,4.959,2.914,1.806,3,1,0x406152,0,glass)
 const rear=f.sub(147.545,1934.835,N)
 for(const [x,y,w]of [[2.324,1.722,2.207],[2.401,4.544,2.477],[-2.431,1.949,1.968],
  [-5.901,4.337,1.376],[-6.537,1.937,1.658]])
  lights(rear,l,x,y,w,1.407,2,1,ink,0,glass)
 lights(f.sub(141.928,1949.438,S),l,0,1.74,2.971,1.603,3,1,ink,0,glass)
 for(const z of [1937.26,1941.004]){
  const wall=f.sub(142.837,z,W)
  for(const y of [1.828,4.668])lights(wall,l,0,y,1.958,1.566,2,1,ink,0,glass)
 }
 drain(p,l,-12.299,3.184,trim)
 drain(p,l,2.399,6.224,trim)
}

const greens=0x395725
const bins=[[164.35,1938.449,0x254131,.995],[164.376,1936.156,0x33658b,1.051],[164.411,1934.993,0x2e3431,.837]]
const plantings=[
 ...row(161.292,1934.108,161.231,1956.076,17,1,2.807,greens),
 ...row(160.112,1936.138,160.347,1955.702,11,1.152,2.211,0x364e25),
 ...row(160.669,1955.067,154.179,1955.001,6,1.149,2.536,0x3f5e21),
 ...row(156.632,1952.632,151.736,1952.845,6,.785,1.284,0x51772e),
 ...row(153.991,1955.928,149.838,1955.967,7,.483,.548,0x5d762c),
 ...row(147.405,1955.862,143.891,1955.917,6,.476,.553,0x4b7329),
 ...row(147.945,1946.166,144.765,1946.173,5,.554,.697,0x50783b),
 ...row(139.873,1950.383,143.595,1950.248,5,.578,.907,0x445822),
 [145.984,1953.94,.717,1.118,0x476327],[161.637,1934.491,.662,1.454,0x567134],
 [159.178,1951.456,1.663,4.173,0x4a6731],[156.201,1954.678,1.508,4.165,0x4b6a2b],
 [161.34,1946.782,.881,3.766,0x283c1c],[160.368,1939.555,.94,3.965,0x345237],
 [164.494,1940.978,.409,.467,0x882f2e],[164.475,1940.072,.413,.381,0x56672b]
]
function street(f,l){
 const x=159.233,z=1958.832
 hydrant(f.sub(x,z,S,.109),l,9)
 const q=f.sub(160.417,1959.461,-.002)
 q.front(0,.068,.104,.635,.116,0x282625,M.METAL)
 q.box(0,.146,.04,.677,.03,.176,0x6f6251,M.METAL,31)
 q.box(0,.017,.193,.608,.025,.21,0x453a30,M.METAL,31)
 for(const t of both)q.box(t*.314,.073,.104,.031,.127,.055,0x735d46,M.IRON,31)
 if(l)for(let i=0;i<7;i++)q.box((i-3)*.087,.036,.183,.028,.024,.219,0x776955,M.IRON,31)
 for(const [u,v,c,h]of bins)cart(f.sub(u,v,E,-.013),l,c,h)
 const yucca=[[158.472,1958.816,.56,.912],[160.112,1958.719,.421,.815],[161.162,1958.609,.334,.562],
  [145.802,1958.808,.485,.641],[146.281,1958.953,.44,.58],[150.968,1958.67,.359,.397],
  [164.478,1943.209,.423,.868],[164.485,1939.312,.398,.736],[164.361,1934.225,.407,.791],
  [164.416,1947.538,.458,.724],[164.471,1951.895,.392,.546],[157.689,1934.311,.399,.633]]
 for(const [u,v,w,h]of yucca)lily(f,l,u,v,w,h,0x718344,w>.429)
}
const apron=1931.616
const grounds=[
 strip(138.692,1928.781,162.403,1956.732,0x6c502f,M.SOIL,.124),
 strip(163.923,1934.117,164.939,1956.801,loam,M.SOIL,.126),
 strip(142.529,1958.243,147.492,1959.258,0x6d553b,M.SOIL,.127),
 strip(149.513,1958.243,162.292,1959.321,0x786044,M.SOIL,.127),
 strip(147.877,1958.116,149.283,1959.283,stone,M.AGGREGATE,.143),
 ribbon(1.393,[148.594,1956.816,148.594,1953.903,149.986,1951.102,axis,1949.147,axis,1945.312],0xb8b1a0),
 ...stoop(axis,1945.297,S,1.407,1.749,.309,1.421,.343,0xb6a995,M.STONE,.153),
 drive(false,147.04,apron,3.971,0xb0a18f),
 strip(147.052,1929.43,156.451,1929.63,0xb0a18f,M.AGGREGATE,.146),
 strip(147.051,1933.602,157.041,1934.438,0xb0a18f,M.AGGREGATE,.146)
]
const fences=[
 [141.08,1955.286,147.77,1955.286,.769,M.STUCCO,color,.186],
 [147.728,1955.377,147.728,1953.959,.771,M.STUCCO,color,.178],
 [149.491,1955.285,157.331,1955.285,.755,M.STUCCO,color,.184],
 [149.508,1955.334,149.508,1954.099,.753,M.STUCCO,color,.171],
 [161.013,1933.866,161.013,1955.587,1.447,'hedge',0x405730,.946],
 [160.598,1955.643,154.211,1955.643,1.316,'hedge',0x476229,.928],
 [138.832,1929.193,138.832,1953.917,1.879,'cedar',0x69503c],
 [140.994,1929.266,159.836,1929.266,1.774,'hedge',0x527238,.349]
]

export const seale289=property({
 id:50399,siding,plan,top,extent:[138.747,1928.769,164.912,1959.919],
 grounds,fences,beds:plantings,
 posts:[[159.233,1958.832,.23],[axis-.812,1949.935,.116],[axis+.812,1949.935,.116],
  [145.245,1945.554,.16],[148.199,1945.554,.16],...bins.map(([x,z])=>[x,z,.334])],
 ...parked([152.904,1930.476,S,0,0x423641,.146]),
 build(f,l){shells(f,l);facades(f,l);canopy(f,l);street(f,l)}
})
export const shed289=property({
 id:50358,siding,plan:rect(141.281,1930.211,147.043,1933.012),top:2.567,
 extent:[140.906,1929.762,147.477,1933.388],
 build(f,l){
  deck(f,141.047,1929.927,147.249,1933.233,2.764)
  garage(f.sub(147.046,1931.537,E),l,2.348,2.046,0xaca994,color,6,false)
 }
})
