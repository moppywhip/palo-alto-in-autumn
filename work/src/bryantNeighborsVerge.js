// Curb returns visible on the March walk. Driveways, street trees,
// poles and service cabinets belong to the common street survey.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {bush} from './garden.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {grade} from './aprons.js'

const loam=0x624c39,chip=0x825539
// Each edge follows the municipal curb rather than the building line.
const curb=(east,z)=>east?176.171-.000740607*(z-2468.288):164.932-.00025548*(z-2477.497)
const point=(east,s,z)=>curb(east,z)+(east?s:-s)
const plots={
 48095:[false,2485.142,2498.17,0x66533e,M.SOIL,[]],
 48096:[true,2486.463,2506.102,0x5d4a38,M.SOIL,[[2496.138,.404],[2504.857,.373]]],
 48109:[true,2514.792,2531.594,loam,M.SOIL,[[2515.274,.412],[2515.822,.317],[2516.538,.245]]],
 48084:[true,2538.062,2547.316,loam,M.SOIL,[]],
 48083:[true,2547.316,2556.634,loam,M.SOIL,[[2550.344,.676],[2551.197,.62],[2552.136,.654]]],
 48114:[true,2583.662,2597.777,0x705338,M.SOIL,[]],
 48171:[true,2601.461,2616.981,0xc6ad8c,M.GRAVEL,[]],
 47980:[false,2612.432,2618.609,chip,M.SOIL,[[2613.119,.349],[2613.909,.438],[2617.57,.479]]],
 47981:[false,2624.89,2638.161,chip,M.SOIL,[[2625.709,.461],[2626.415,.418],[2628.243,.536],
  [2629.336,.557],[2630.513,.466],[2631.742,.511],[2632.922,.496],[2634.057,.574],[2635.517,.492],[2637.647,.461]]]
}

// Set the lids flush with the sloping pavement. The first interval of
// each apron is the road lip, all these covers sit on the second pour.
function lid(f,l,east,s,z,round,slope=false,base=.105){
 if(!l)return
 const x=point(east,s,z)
 const ramp=[0,0,0,0,3,1.2546,.342]
 const p=(u,v,h)=>{
  const y=slope?grade(ramp,0,s+(east?u:-u)):base
  return f.p(x+u,y+h,z+v)
 }
 const plate=(w,d,h,c,m)=>{
  f.b.quad(p(-w,d,h),p(w,d,h),p(w,-d,h),p(-w,-d,h),c,m)
 }
 const top=0x918978
 if(round){
  const rim=(r,h,c,m)=>{
   const center=p(0,0,h),n=l===2?14:9
   for(let j=0;j<n;j++){
    const u=2*pi*j/n,v=2*pi*(j+1)/n
    f.b.tri(center,p(r*cos(v),r*sin(v),h),p(r*cos(u),r*sin(u),h),c,m)
   }
  }
  rim(.157,.004,0xcbc0a7,M.CONCRETE)
  rim(.115,.008,0x615744,M.IRON)
  if(l===2)rim(.099,.01,top,M.IRON)
 }else{
  plate(.269,.178,.004,0xc1b8a5,M.CONCRETE)
  plate(.212,.123,.007,0x645b4c,M.IRON)
  plate(.2,.111,.01,top,M.CONCRETE)
 }
 if(l===2)plate(.014,.023,.013,0x3e3e37,M.IRON)
}

export function verge(f,l,id){
 const plot=plots[id]
 if(plot){
  const [east,z,Z,c,m,plants]=plot
  const corners=[point(east,.032,z),z,point(east,1.24,z),z,
   point(east,1.24,Z),Z,point(east,.032,Z),Z]
  f.b.poly([corners],.12,c,m)
  const R=rng(id+15071)
  if(l)for(const [t,w]of plants){
   const x=point(east,R.b(.546,.747),t)
   if(id===48083||id===48096)bush(f,x,.119,t,w*.792,w*.938,0x71714b,R,l)
   else if(id===47980||id===47981){
    bunch(f,l,x,t,w*.937,w*1.212,tint(0x92813f,R.b(.841,1.172)))
   }else{
    sedge(f,x,t,w*1.363,w,tint(0x92813f,R.b(.841,1.172)),R)
    sedge(f,x+.105,t+.088,w*.929,w*.732,0x818034,R)
   }
  }
 }
 switch(id){
  case 48095:
   lid(f,l,false,.427,2496.925,false,false,.12)
   lid(f,l,false,.399,2495.612,true,false,.12)
   break
  case 48096:lid(f,l,true,.424,2505.046,false,false,.12);break
  case 48087:
   lid(f,l,false,.545,2524.923,false,true)
   lid(f,l,false,.517,2525.769,true,true)
   lid(f,l,false,.927,2525.534,true,true)
   break
  case 48084:lid(f,l,true,.559,2536.45,false,true);break
  case 48083:
   lid(f,l,true,.497,2559.619,true,true)
   lid(f,l,true,.866,2559.55,true,true)
   break
  case 67361:lid(f,l,false,.506,2573.089,false);break
  case 48082:
   lid(f,l,true,.479,2573.618,false)
   lid(f,l,true,.429,2574.596,true)
   break
  case 48114:
   lid(f,l,true,.43,2591.029,true,false,.12)
   lid(f,l,true,.843,2591.114,true,false,.12)
   break
  case 48172:lid(f,l,true,.54,2636.89,false)
 }
}
