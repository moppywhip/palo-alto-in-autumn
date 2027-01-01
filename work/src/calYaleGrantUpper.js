// Chang Architecture, 2600 El Camino. The front corner at Grant does
// not stand on the lower wall. Its white edge turns diagonally above the
// driveway and the fins continue up the projecting glass on both floors.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {facade,rear,northFace,southFace,cap,trim,strip,
 curtain,shade,fins,glassRail,snow,limestone,bronze,pale,teak,
 level,third,terrace,roof} from './calYaleGrantCurtain.js'

const floor2=[
 -217.292,145.126, -236.293,145.126,-236.293,147.437,-254.366,147.437,
 -254.366,163.82,-255.409,163.82,-255.409,197.219,-234.163,197.219,
 -234.163,196.287,-222.163,196.287,-222.163,185.975,-217.935,185.975,
 -217.935,168.688,-217.292,168.688
]
const floor3=[
 -217.792,145.752,-236.226,145.752,-236.226,146.602,
 -244.037,146.602,-244.037,147.484,-254.395,147.484,-254.395,163.748,
 -255.248,163.748,-255.248,197.584,-234.314,197.584,
 -234.314,198.53,-221.844,201.491,-221.844,185.084,
 -218.188,185.084,-218.188,168.462,-217.792,168.462
]
const floor4=[
 -217.251,145.105,-236.372,145.105,-236.372,146.391,
 -244.231,146.391,-244.231,147.256,-254.495,147.256,
 -254.495,163.774,-255.427,163.774,-255.427,185.668,
 -255.897,185.668,-255.897,197.721,-234.23,197.721,
 -234.23,198.183,-222.262,201.147,-222.262,186.495,
 -217.982,186.495,-217.982,168.69,-217.251,168.69
]
const roofOutline=[
 -217.327,147.311,-254.497,147.311,-254.497,163.611,-255.337,163.611,
 -255.337,185.211,-255.873,185.211,-255.873,197.881,-234.266,197.881,
 -234.266,198.511,-221.578,201.937,-221.578,184.94,
 -218.088,184.94,-218.088,168.822,-217.327,168.822
]
const wedge=[-221.569,184.978,-234.197,184.978,-234.197,198.722,-221.569,201.922]
function floors(f,l){
 cap(f,l,floor2,3.221,level,limestone)
 cap(f,l,floor3,7.186,third,bronze)
 cap(f,l,wedge,6.654,7.296,snow,pale)
 cap(f,l,floor4,11.021,terrace,snow)
 cap(f,l,roofOutline,roof,16.034,snow)
 // The north canopies turn across the loading drive, leaving a tall
 // two-level cutout at the office balconies.
 trim(facade(f,-217.249,145.117,168.662),l,3.208,4.658,1.245)
 trim(northFace(f,145.093,-236.342,-217.273),l,3.194,4.666,1.264)
 trim(facade(f,-217.861,168.695,186.488),l,3.233,4.032,1.172,bronze)
 trim(rear(f,-255.468,165.133,183.165),l,3.237,4.016,.956,bronze)
 trim(southFace(f,197.27,-255.434,-234.174),l,3.167,4.769,1.325,limestone)
 trim(rear(f,-255.525,182.789,197.173),l,3.248,4.637,.931,limestone)
 trim(northFace(f,146.354,-244.289,-236.373),l,6.804,7.469,1.191)
 trim(facade(f,-217.197,145.071,186.426),l,11.012,12.713,1.204)
 trim(northFace(f,145.032,-236.413,-217.201),l,11.034,12.731,1.267)
 trim(northFace(f,146.315,-244.385,-236.436),l,11.045,12.692,1.129)
 trim(southFace(f,197.757,-255.849,-234.293),l,11.064,12.68,1.39,limestone)
 trim(rear(f,-255.953,165.054,197.697),l,11.067,12.726,1.461,limestone)
 // The cap to the south of the fourth-floor terrace sits behind the
 // deeper white frame. The narrow front lip casts a line across it.
 trim(facade(f,-218.137,168.856,185.135),l,14.526,15.287,4.471)
 trim(facade(f,-221.523,185.169,201.901),l,14.551,15.299,1.035)
 for(let i=0;i<5;i++)strip(f.sub(-219.471,148.721+i*4.428,pi/2),l,0,roof,0,2.021)
 for(let i=0;i<4;i++)strip(f.sub(-223.144-i*2.951,198.219,-pi/2),l,0,6.654,0,2.134)
 for(let i=0;i<3;i++)strip(f.sub(-224.991-i*3.518,146.314,pi/2),l,0,3.221,0,1.937)
}
// The central entry carries two recessed terraces between the bank
// and the office. On either side there is an inset between two rows
// of blind boxes and the projecting fins pass over the spandrel.
function east(f,l){
 for(const [q,n,d]of [[facade(f,-218.062,147.95,168.53),12,4],[facade(f,-218.874,177.138,185.722),5,0]]){
  curtain(q,l,level,7.227,n)
  curtain(q,l,third,11.065,n,true)
  shade(q,l,7.438,n)
  if(d)fins(q,l,7.779,10.682,d)
 }
 const step=facade(f,-222.046,185.591,196.168)
 curtain(step,l,level,6.792,6)
 curtain(southFace(f,185.625,-222.06,-218.842),l,level,7.223,2)
 curtain(southFace(f,196.121,-234.362,-222.287),l,level,6.782,7,true)
 shade(southFace(f,196.184,-234.246,-222.328),l,3.661,7)
 f.box(-233.868,5.416,196.191,.848,2.851,.721,limestone,M.TRAVERTINE,15)
 const south=facade(f,-222.075,185.044,200.111)
 curtain(south,l,third,11.026,10,true)
 fins(south,l,7.721,11.183,10,true)
 const flank=southFace(f,185.145,-222.044,-218.929)
 curtain(flank,l,third,11.05,2)
 shade(south,l,11.301,10)
 const high=facade(f,-222.112,149.082,200.131)
 curtain(high,l,terrace,roof,33,true)
 fins(facade(f,-222.112,185.044,200.111),l,11.376,14.683,10,true)
 for(let i of [1,2,3,4,5])f.box(-221.771,13.2,149.177+i*3.453,.766,3.383,.102,bronze,M.METAL,15)
 for(let z of [185.571,190.088,194.571])f.box(-222.044,5.418,z,.716,2.844,.712,limestone,M.TRAVERTINE,15)
 for(let y of [level,third]){
  const top=y===level?7.191:11.039
  curtain(facade(f,-221.503,168.421,177.221),l,y,top,5,true)
  curtain(southFace(f,168.467,-221.471,-218.057),l,y,top,2)
  curtain(northFace(f,177.164,-221.492,-218.836),l,y,top,2)
  glassRail(facade(f,-218.255,168.519,177.127),l,y)
  for(let i=0;i<2;i++)strip(f.sub(-219.712,170.487+i*4.443,-pi/2),l,0,y===level?7.186:11.021,0,2.096)
 }
 glassRail(facade(f,-217.598,145.759,186.043),l,11.834)
 trim(facade(f,-217.228,145.103,149.039),l,4.661,11.014,1.257)
 trim(facade(f,-217.235,183.274,186.482),l,7.117,11.024,1.919)
 trim(facade(f,-217.232,168.118,168.66),l,.126,3.264,.998)
 const p=facade(f,-217.153,148.913,155.689)
 p.box(1.976,11.877,.052,2.426,.033,.086,champ,M.METAL)
 sign(p,.03,11.971,.128,4.504,.448,'WILMERHALE',bronze,'Serif',660,3,false,true)
 p.box(2.567,11.967,.095,.527,.509,.193,champ,M.METAL)
}
const champ=0xb69867
function north(f,l){
 for(let y of [level,third]){
  const t=y===level?7.235:11.069
  curtain(northFace(f,148.348,-236.29,-218.038),l,y,t,11)
  curtain(northFace(f,147.11,-244.06,-236.485),l,y,t,5,true)
  curtain(northFace(f,147.931,-254.077,-244.11),l,y,t,6,true)
  glassRail(northFace(f,145.797,-234.739,-218.865),l,y)
  for(let i=0;i<4;i++)strip(f.sub(-220.142-4.346*i,146.811),l,0,y===level?7.186:11.021,0,1.308)
 }
 trim(northFace(f,145.079,-218.744,-217.239),l,4.626,11.031,3.481)
 trim(northFace(f,145.092,-236.313,-234.798),l,4.67,11.033,3.471)
 trim(northFace(f,146.345,-244.221,-242.89),l,7.419,11.097,1.742)
 trim(northFace(f,147.371,-254.473,-253.15),l,3.916,11.006,1.119,limestone)
 shade(northFace(f,147.11,-242.99,-236.452),l,7.426,4)
 shade(northFace(f,147.931,-253.147,-244.365),l,7.341,5)
 curtain(northFace(f,149.069,-253.83,-222.104),l,terrace,roof,19)
 glassRail(northFace(f,145.593,-244.091,-217.427),l,11.819)
 // Rectangular recesses in the north-facing top canopy.
 if(l)for(let i=0;i<3;i++){
  const q=f.sub(-220.804-i*4.488,148.068)
  q.box(0,15.111,0,3.744,.079,.869,bronze,M.METAL,47)
  q.box(0,15.066,0,3.492,.023,.698,0x819eae,M.GLASS,32)
 }
}
function west(f,l){
 const low=rear(f,-253.833,147.744,164.148),high=rear(f,-254.829,164.162,196.299)
 for(let y of [level,third]){
  const t=y===level?7.197:11.041
  curtain(low,l,y,t,10,true)
  curtain(high,l,y,t,21)
 }
 shade(low,l,7.371,10)
 shade(high,l,7.435,21)
 trim(rear(f,-255.314,163.834,165.156),l,3.977,11.124,2.385,limestone)
 trim(rear(f,-255.576,195.717,197.181),l,4.533,11.092,1.321,limestone)
 trim(rear(f,-254.412,147.317,148.586),l,3.761,11.427,.923)
 curtain(rear(f,-253.782,149.035,163.799),l,terrace,roof,9)
 curtain(rear(f,-254.765,163.822,196.447),l,terrace,roof,20,true)
 trim(rear(f,-254.472,147.393,164.441),l,11.084,12.705,.856)
 trim(rear(f,-255.168,162.833,164.198),l,11.128,15.178,1.768,limestone)
 trim(rear(f,-255.617,195.717,197.182),l,11.298,15.17,1.365,limestone)
}
function south(f,l){
 const diagonal=span(f,-234.025,197.261,-222.089,200.204)
 for(let y of [level,third]){
  curtain(southFace(f,194.997,-254.883,-234.436),l,y,y===level?7.21:11.048,12,true)
  glassRail(southFace(f,197.177,-253.751,-235.994),l,y)
  for(let u of [-252.027,-247.073,-242.193,-237.429])strip(f.sub(u,196.129),l,0,y===level?7.186:11.021,0,.923)
 }
 curtain(diagonal,l,third,11.159,8)
 curtain(diagonal,l,terrace,15.177,8,true)
 shade(diagonal,l,11.334,8)
 trim(southFace(f,197.624,-236.05,-234.229),l,.052,11.226,2.984,limestone)
 trim(southFace(f,197.528,-255.43,-253.563),l,.104,11.18,2.775,limestone)
 curtain(southFace(f,196.258,-254.728,-234.019),l,terrace,roof,13)
 trim(southFace(f,197.43,-236.073,-234.208),l,11.297,15.177,1.847,limestone)
}
function plant(f,l){
 // Central roof well. Smaller air handling housings rise above the screen.
 f.box(-236.232,16.115,171.496,13.824,.313,28.902,pale,M.METAL,31)
 f.box(-235.276,17.665,173.783,5.222,2.842,4.322,0x9f9e94,M.METAL,31)
 f.box(-235.278,19.048,173.788,5.324,.142,4.446,0xc0bfbc,M.METAL)
 f.box(-234.878,16.92,166.948,6.48,1.701,2.875,0xa3a39a,M.METAL,31)
 if(!l)return
 for(let z of [161.344,165.394,169.444,173.494,177.544,181.594]){
  const q=f.sub(-240.331,z)
  q.box(0,16.802,0,3.998,1.205,2.647,0xa8aba7,M.METAL,31)
  for(let i of [-1,1])q.pole(.961*i,0,17.392,.081,.774,bronze,M.METAL,.771,10,'end')
 }
 for(let j=0;j<5;j++)f.box(-232.64,17.628+j*.193,173.782,.174,.074,3.381,bronze,M.METAL,61)
}
export function upper(f,l){
 floors(f,l)
 east(f,l)
 north(f,l)
 west(f,l)
 south(f,l)
 plant(f,l)
}
