// Below-grade gated parking for the three tall wings. The last metres
// of the incline end before the continuous level public walk on Forest.
import {M,pi,ceil} from './palette.js'
import {pair} from './eastHomeParts.js'
import {sand,soap,rail,balconyRail} from './eastWaverleyBay.js'
import {touchpad} from './eastHomeModern.js'

const grade=[[265.376,-1.943],[266.015,-1.871],[267.511,-1.416],
 [269.177,-.858],[271.043,-.21],[272.023,.065],[272.661,.144]]
const low=grade[0][0],high=grade.at(-1)[0],start=381.133,end=388.358
const center=(start+end)/2,w=end-start,depth=high-low
const slab=0xc9b69c,deck=0xac9c84,stone=0xebd6b8,shade=0x282821,rim=0x5f5a50
export function rampGrade(x,z){
 if(x<start||x>end||z<low||z>high)return null
 for(let i=1;i<grade.length;i++){
  const [a,b]=grade[i-1],[A,B]=grade[i]
  if(z<=A)return b+(B-b)*(z-a)/(A-a)
 }
 return null
}
export function cutCourtDrive(data){
 for(let [i,[kind,p]] of data.s.entries()){
  if(kind||p[0]!==380||p[1]!==228||p[2]!==380)continue
  const row=(data.cutwalk[i]||[data.s[i]])[0]
  const a=start-.037,b=end+.037
  data.cutwalk[i]=[[...row,[a,low,b,low,b,high,a,high]]]
  return
 }
 throw Error('Forest drive outside expected planting tile')
}
function slope(f,l){
 for(let i=1;i<grade.length;i++){
  let [a,b]=grade[i-1],[A,B]=grade[i]
  const left=start-.088,right=end+.085
  f.b.quad([left,B,A],[right,B,A],[right,b,a],[left,b,a],slab,M.AGGREGATE)
  const n=ceil((A-a)/.279)
  for(let j=0;j<(l===2?n:1);j++){
   const y=b+(B-b)*j/n,z=a+(A-a)*j/n
   f.flat(center,y+.007,z,w-.203,j?.013:.019,j?0x958778:0x837260,M.CONCRETE)
  }
  if(l)for(let x of [start+.163,end-.163]){
   f.beam([x,b+.037,a],[x,B+.037,A],.116,.182,deck,M.AGGREGATE)
  }
 }
 if(l){
  const q=f.sub(center,266.322)
  const rise=rampGrade(center,266.322)
  q.beam([0,rise-.002,0],[0,rise+.046,.161],.021,w-.449,rim,M.METAL)
  if(l===2)for(let x=-3.191;x<=3.192;x+=.07)
   q.beam([x,rise+.011,0],[x,rise+.06,.162],.012,.022,shade,M.METAL)
 }
}
function gates(q,l){
 q.front(0,-.764,0,w,2.476,0x191a18)
 q.box(0,.354,.014,w+.011,.323,.031,0x453f38,M.STUCCO,13)
 for(let s of pair){
  const x=s*(w/2-.183)
  q.box(x,-.733,.18,.277,2.461,.387,deck,M.AGGREGATE)
  q.box(x,-.404,.376,.182,.711,.055,shade,M.METAL)
  if(l){
   let a=q.sub(x,.417,0,-1.777)
   touchpad(a,l)
   q.box(x,-1.512,.379,.172,.774,.054,0xcfa34c,M.METAL)
   for(let j=0;j<4;j++)q.box(x,-1.48+j*.138,.408,.183,.054,.031,shade,M.METAL)
  }
 }
 for(let y of [-1.816,-.868,.104])q.box(0,y,.117,w-.353,.078,.094,rim,M.METAL)
 for(let j=0;j<=6;j++)q.box((w-.577)*(j/6-.5),-.842,.129,.064,2.01,.096,rim,M.METAL)
 if(l)for(let j=0;j<47;j++){
  const x=(w-.638)*(j/46-.5)
  q.box(x,-.842,.109,.034,1.95,.033,0x574f42,M.METAL,13)
 }
}
function sidewall(f,l,x,s){
 const mid=low+depth/2
 f.box(x,-.771,mid,.243,2.373,depth+.012,deck,M.AGGREGATE)
 f.box(x,.433,mid,.309,.072,depth+.047,stone,M.STONE)
 const q=f.sub(x,mid,pi/2)
 q.box(0,.503,0,depth+.037,.078,.253,sand,M.STUCCO)
 q.front(0,.326,s*.123,depth,.247,0xd5bda2,M.STUCCO)
 if(s===1){
  const reach=depth-1.373
  q.box(-.687,.946,0,reach,.821,.223,sand,M.STUCCO)
  q.box(-.681,1.347,0,reach+.045,.1,.262,soap,M.STONE)
  balconyRail(q.sub(-.687,.006),l,reach-.099,1.39,.513,rail)
 }else balconyRail(q.sub(-.981,0),l,depth-2.046,.546,.914,rail)
 if(l){
  for(let z of [267.257,270.677]){
   const q=f.sub(x-s*.126,z,s*pi/2,rampGrade(center,z))
   q.box(0,.582,.031,.291,.186,.072,rim,M.METAL)
   q.front(0,.547,.072,.245,.074,0xffe2b3,M.GLOW)
   q.box(0,.654,.037,.317,.056,.126,rail,M.METAL)
  }
 }
}
export function courtDrive(f,l,g){
 if(g){
  for(let x of [start,end])g.wall(x,low,x,high,.121)
  g.wall(start,265.729,end,265.729,.093)
  return
 }
 slope(f,l)
 gates(f.sub(center,265.499),l)
 sidewall(f,l,start,-1)
 sidewall(f,l,end,1)
}
