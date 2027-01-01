// Walks around the old apartments. The public path along El Camino
// comes towards the court at an angle while Oxford stays almost level.
import {M,pi,rng,tint} from './palette.js'
import {timed} from './calOxfordNorthGardens.js'
import {ash,apron,bollard} from './calAshPlan.js'
import {oxfordBeetle} from './calOxfordNorthBeetle.js'
import {bush,tuft} from './garden.js'
import {parkingPole} from './calYaleEastDetail.js'
import {hedge,lot,row,tarmac} from './calYaleLots.js'

const f=ash(null),concrete=0xbcb39e,cement=0xc6bdaa
const cars=lot(row(-82.666,-314.64,0,0,-pi/2,[[0,12]],5.172,false))
const drive=[-91.134,-311.317,-80.038,-311.386,-80.038,-325.529,
 -81.822,-325.529,-81.822,-317.994,-91.134,-317.994]
export function streetPave(){
 const p=apron()
 p.put(f,drive,tarmac,0xc9b9a0,M.CONCRETE)
 p.slab(-80.012,-77.362,-325.267,-311.394,0xb8ab95,M.CONCRETE,.149)
 // Approaches meet the head of the pavement, just behind the cut.
 p.put(f,[-117.863,-311.168,-110.426,-311.206,-110.426,-312.984,-117.369,-312.937],
  .143,0xbab09f,M.CONCRETE)
 p.put(f,[-116.032,-317.721,-111.884,-317.717,-111.884,-319.062,-115.666,-319.067],
  .154,cement,M.CONCRETE)
 p.slab(-105.839,-98.112,-312.057,-314.151,0xc6bcae,M.CONCRETE,.152)
 p.slab(-105.811,-104.474,-311.204,-312.038,cement,M.CONCRETE,.149)
 p.slab(-99.518,-98.007,-311.237,-312.061,concrete,M.CONCRETE,.15)
 p.slab(-94.925,-93.121,-311.267,-317.719,0xc4af95,M.CONCRETE,.148)
 p.slab(-98.779,-91.151,-315.217,-317.93,0xc8b9a6,M.CONCRETE,.149)
 p.slab(-103.87,-100.245,-312.265,-311.258,0x856140,M.SOIL,.161)
 p.slab(-97.861,-95.007,-315.116,-311.524,0x846448,M.SOIL,.165)
 p.slab(-93.018,-91.198,-315.154,-311.513,0x7b5d47,M.SOIL,.167)
 p.put(f,[-117.063,-313.085,-110.501,-313.066,-110.518,-317.578,-115.856,-317.582],
  .148,0xc8bda9,M.AGGREGATE)
 return p
}
export function courtPave(){
 const p=apron()
 p.put(f,[-114.291,-323.952,-110.332,-323.895,-110.332,-325.122,-107.016,-325.129,
  -107.016,-324.919,-103.611,-324.919,-103.611,-323.837,-97.601,-323.842,
  -97.601,-325.619,-80.391,-325.619,-80.391,-332.636,-89.891,-332.636,
  -89.891,-335.034,-92.758,-335.034,-92.758,-327.839,-111.411,-327.839,
  -111.411,-331.775,-112.356,-331.775],.147,0xb8aa96,M.CONCRETE)
 p.put(f,[-113.468,-327.161,-110.998,-327.169,-110.998,-329.872,-110.527,-329.886,
  -110.471,-333.964,-111.761,-333.961],.149,cement,M.CONCRETE)
 p.slab(-79.698,-77.316,-344.141,-325.401,0xaf9d84,M.GRAVEL,.143)
 p.slab(-80.486,-79.726,-332.327,-325.597,0xc3b5a0,M.CONCRETE,.15)
 return p
}
export function backPave(){
 const p=apron()
 p.put(f,[-111.786,-333.864,-89.366,-333.866,-89.334,-336.906,
  -108.412,-336.926,-108.424,-339.516,-110.256,-339.51],.153,concrete,M.CONCRETE)
 p.slab(-110.291,-108.034,-341.921,-339.593,0xb6a793,M.GRAVEL,.145)
 return p
}
function gardens(f,l,g){
 for(let [x,z,X,Z,w,h,c]of [
  [-116.759,-313.46,-111.583,-313.503,.677,.491,0],
  [-80.908,-312.512,-80.726,-316.655,.986,.747,0xb6a96e],
  [-112.431,-319.979,-112.452,-322.294,.634,.498,0],
  [-110.816,-311.623,-107.362,-311.644,.592,.743,0xaa5953],
  [-103.601,-311.696,-100.113,-311.718,.535,.531,0xc5ada1],
  [-97.164,-312.233,-95.741,-312.228,.911,.714,0xdec4ac],
  [-92.236,-312.994,-92.223,-314.585,.995,.534,0xdaa983]
 ])hedge(f,g,l,x,z,X,Z,w,h,.148,c)
 if(g||!l)return
 const r=rng(2091)
 for(let x=-115.553;x< -112.491;x+=.291)tuft(f,x,.167,-314.371,.412,.337,0x8f803d,r)
 for(let x=-97.267;x< -95.461;x+=.308)tuft(f,x,.168,-314.558,.57,.383,0x91854b,r)
}
export function streetYard(f,l,g){
 gardens(f,l,g)
 oxfordBeetle(f,l,g)
 parkingPole(f,l,g,-92.973,-309.351,.017)
 timed(f,l,g,-100.128,-309.171,-.049)
 service(f,l,g)
 wheelies(f,l,g)
 vines(f,l,g)
 if(g){
  cars.block(g)
  return
 }
 if(!l)return
 for(let x=-116.929;x< -110.676;x+=1.261)
  f.flat(x,.146,-312.082,.017,1.643,0x9c8b77,M.MATTE)
 for(let z=-312.563;z> -317.947;z-=2.088)f.flat(-85.569,.149,z,10.863,.019,0xb4a58b,M.MATTE)
 for(let x of [-89.744,-86.61,-83.426])f.flat(x,.149,-314.604,.014,6.383,0xae9e82,M.MATTE)
 for(let z=-311.705;z> -314.94;z-=1.379)
  f.flat(-94.027,.151,z,1.759,.019,0x96836c,M.MATTE)
}
export function commonWalk(f,l,g){
 hedge(f,g,l,-83.684,-331.414,-80.885,-331.416,.743,.501,.145,0xe6b5a9)
 if(g||!l)return
 for(let x=-111.639;x< -91.131;x+=1.678)
  f.flat(x,.157,-335.082,.012,2.309,0x9e8b75,M.MATTE)
 for(let x=-111.913;x< -98.331;x+=1.432)
  f.flat(x,.15,-326.382,.018,1.919,0x937e6a,M.MATTE)
}
export function streetCars(w){
 cars.add(w)
}
function service(f,l,g){
 const p=f.sub(-89.881,-309.312,-.021),wood=0x705338
 if(g){
  bollard(g,p,0,0,.171)
  g.rect(p,-2.003,.012,1.039,.114,.04)
  return
 }
 p.pole(0,0,.033,9.911,.161,wood,M.BARK,.113,l?10:5)
 for(let j=0;j<3;j++){
  const P=[-2.495+j*.398,.127,.044],E=[-.086,6.793+.609*j,.045]
  const A=[P[0]+(-P[0]-.086)*.412,P[1]+(E[1]-P[1])*.412,.045]
  p.pipe(P,A,.032,j===0?0xe5d8ba:0xf7ce3f,M.MATTE,.033,6)
  p.pipe(A,E,.013,0x696258,M.METAL,.014,5)
 }
 if(!l)return
 for(let y of [2.428,2.571,3.519,7.924,8.634])
  p.pole(0,0,y,.066,.163,0xaca393,M.METAL,.165,9,false)
 p.box(.065,2.911,.137,.124,.191,.066,0xaa9e91,M.METAL)
 p.front(.064,2.917,.172,.086,.112,0x4c4a43,M.MATTE)
 // The four service masts finish above different roof slopes. Sag
 // is measured below the direct path, between the pole and mast.
 for(let [x,z,base,head,sag]of [
  [-5.411,-8.298,4.166,4.941,.441],[-14.89,-5.328,4.588,5.277,.649],
  [4.452,-9.086,2.539,4.029,.42],[19.319,-18.525,4.912,6.231,1.114]
 ]){
  const metal=0x655f56,N=z< -10?10:6,start=N===6?8.664:8.318
  p.pole(x,z,base,head-base,.037,metal,M.METAL,.032,6)
  p.pole(x,z,head-.064,.127,.055,metal,M.METAL,.057,6)
  const at=t=>[x*t,start+(head-start)*t-4*sag*t*(1-t),z*t]
  for(let i=0;i<N;i++)p.pipe(at(i/N),at((i+1)/N),.015,0x433e34,M.MATTE,.014,4,false)
 }
}
function wheelies(f,l,g){
 for(let j=0;j<6;j++){
  const b=f.sub(-77.981-.119*Math.sin(j),-312.234-.831*j,1.314+.086*j)
  if(g){g.rect(b,0,0,.651,.847,.04);continue}
  const c=j<2?0x536030:0x3884b3
  b.box(0,.767,0,.603,.917,.708,c,M.MATTE,15)
  b.box(0,1.221,0,.661,.128,.806,tint(c,1.136),M.MATTE)
  for(let s of [-1,1])b.pipe([s*.215,.266,-.269],[s*.349,.266,-.269],.125,0x373632,M.MATTE,.126,l?8:5)
  if(!l)continue
  b.box(0,1.281,-.314,.586,.083,.094,c,M.MATTE)
  b.front(-.103,1.057,.361,.143,.076,0xe4e8c8,M.MATTE)
  for(let s of [-1,1])b.box(s*.207,.796,.351,.046,.643,.04,tint(c,.886),M.MATTE,29)
  b.pipe([-.19,.652,.391],[.19,.652,.391],.022,0xa79e8b,M.METAL,.021,6)
 }
}
function vines(f,l,g){
 const p=f.sub(-86.897,-317.529),r=rng(478),trunk=0x6d5141
 for(let x of [-.722,.661]){
  if(g){bollard(g,p,x,0,.139);continue}
  const a=p.sub(x,0)
  a.pole(0,0,.137,.727,.083,trunk,M.BARK,.067,l?7:5)
  for(let i=0;i<(l?6:3);i++){
   const b=a.sub(0,0,i*2.4)
   const t=[r.b(.127,.325),r.b(1.093,1.652),r.b(.012,.233)],e=[t[0]+r.b(.021,.35),2.44,t[2]+.04]
   b.pipe([0,.79,0],t,.041,trunk,M.BARK,.024,5,false)
   b.pipe(t,e,.024,trunk,M.BARK,.012,5,false)
   if(l===2){
    b.pipe([t[0],t[1]+.033,t[2]],[t[0]+.151,1.994,-.097],.023,trunk,M.BARK,.009,5,false)
    bush(b,e[0],2.151,e[2],.391,.391,0x9c7748,r,1)
   }
  }
 }
 if(g)return
 p.box(0,2.471,.052,2.734,.108,.136,0x876344,M.PLANK)
 if(l)for(let j=0;j<7;j++){
  const x=-1.349+j*.646
  bush(p,x+2.004,2.14,.063,.754,.882,r.pick([0x50512a,0x626331,0x676c3b]),r,1)
 }
}
