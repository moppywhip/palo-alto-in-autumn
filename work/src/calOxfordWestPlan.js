// The three showrooms have an oblique street wall and rectangular
// service buildings. Along a shop's x axis Oxford is on the left
// and Stanford Avenue on the right. Local +z always faces El Camino.
import {M} from './palette.js'
import {ash,apron,outline,atAsh} from './calAshPlan.js'
import {span,facet} from './willowApproachCraft.js'
import {units,downpipe} from './calAshMasonry.js'

export const chalk=0xeee4d1,cream=0xe2cbac,steel=0x9a9a92,bronze=0x3f3730,
 nickel=0xbec0ba,ink=0x252626,slab=0xc4b7a5,tile=0x974833,glaze=0x596771
export const face=z=>[-152.948-(z+320)*.255,z]
export const cuts=[-319.466,-334.793,-344.342,-367.362]
export const elbow=[-154.061,-318.676],back=[-177.247,-318.821]
export const front=(f,i)=>span(f,...face(cuts[i]),...face(cuts[i+1]))
export const chamfer=f=>span(f,...elbow,...face(cuts[0]))
export const side=f=>span(f,...back,...elbow)
export const ledge=.153
const rear=[
 [-177.013,cuts[1],...back,...elbow],
 [-176.826,cuts[2],-176.973,cuts[1]],
 [-148.462,cuts[3],-148.748,-366.612,-166.997,-366.607,
  -167.037,-357.811,-175.839,-357.785,-175.887,cuts[2]]
]
// A setback changes both the glass plane and the walkable void at the door.
export function block(g,f,i,door,width,setback){
 const q=front(f,i),p=(x,z)=>{const [u,,v]=q.p(x,0,z);return atAsh(u,v)}
 const a=door-width/2,b=door+width/2
 outline(g,f,[...face(cuts[i]),...p(a,0),...p(a,-setback),...p(b,-setback),
   ...p(b,0),...face(cuts[i+1]),...rear[i]])
}
export function landing(i){
 const f=ash(null),q=front(f,i),p=apron(),a=-q.len/2+.003,b=-a
 p.put(q,[a,-1.368,b,-1.368,b,.434,i===0?a+.116:a,.434],ledge,slab)
 if(i===0){
  // Follow the back edge of the fan ramp at the chamfer. A square
  // slab here used to cover the last few inches of the uphill run.
  p.put(f,[-177.643,-319.071,-154.06,-319.071,-154.06,-318.029,-154.62,-317.464,
   -177.648,-317.603],.15,slab)
  p.put(f,[-169.871,-318.728,-155.408,-318.635,-155.421,-317.532,
   -169.881,-317.616],.172,0x654c31,M.SOIL)
  p.put(f,[-154.058,-318.906,-152.864,-319.799,-152.586,-319.542,
    -153.975,-318.133],.149,slab)
 }
 return p
}

// Walls with an inclined upper edge. The return follows the roof,
// leaving its parapet to rise independently above the shop windows.
export function gable(f,a,b,h,H,c,m=M.STUCCO,y=0){
 const p=(a,Y)=>f.p(a[0],Y,a[1])
 f.b.quad(p(a,y),p(b,y),p(b,H),p(a,h),c,m)
}
export function lid(f,l,i){
 if(i===0){
  const join=[-177.206,-321.737],rise=(x,z)=>6.786+.067*(z-join[1])
  const p=[...join,...face(join[1]),...face(cuts[1]),...rear[0].slice(0,2)]
  facet(f,p,rise,0xaea79b,M.ROOF)
  gable(f,rear[0],join,rise(...rear[0]),6.787,cream)
  gable(f,join,back,6.781,4.574,cream)
  gable(f,face(cuts[1]),rear[0],rise(...face(cuts[1])),rise(...rear[0]),cream)
  for(const [x,z,w,d,h]of [[-160.86,-325.487,1.201,.892,.902],
   [-167.392,-327.614,1.218,.929,.819],[-172.446,-328.72,1.368,1.493,.712]]){
   units(f,l,rise(x,z)-.056,[[x,z,w,d,h]])
  }
  return
 }
 const end=rear[i]
 if(i===1){
  const crest=-338.715,h=5.689,peak=[-176.923,crest]
  for(const [z,edge,y]of [[cuts[1],end.slice(-2),4.976],[cuts[2],end.slice(0,2),4.504]]){
   const slope=(x,v)=>h+(y-h)*(v-crest)/(z-crest)
   facet(f,[...peak,...face(crest),...face(z),...edge],slope,0xaca69c,M.ROOF)
   if(z===cuts[1])gable(f,peak,edge,h,y,cream)
   else{
    gable(f,edge,peak,y,h,cream)
    gable(f,face(z),edge,y,y,0xb78061)
   }
  }
  units(f,l,5.427,[[-156.39,-339.594,1.683,2.149,.386],[-170.061,-338.551,1.252,.913,.68]])
  return
 }
 const y=(x,z)=>4.454+.012*(z+344.34)
 const p=[...face(cuts[2]),...face(cuts[3]),...end]
 facet(f,p,y,0xd5d0c5,M.ROOF)
 for(let j=2;j<p.length-2;j+=2){
  const a=p.slice(j,j+2),b=p.slice(j+2,j+4),q=span(f,...a,...b)
  const Y=y(...a)+.328,H=y(...b)+.328
  gable(f,a,b,Y,H,chalk)
  q.beam([-q.len/2,Y,0],[q.len/2,H,0],.113,.157,0xa19383,M.METAL)
  if(q.len>6.6&&l)downpipe(q,l,-q.len*.43,Y-.082)
 }
 for(const [x,z,w,d,h]of [[-151.434,-351.539,1.823,1.175,.413],
  [-155.514,-362.08,1.372,1.168,.798],[-158.697,-354.543,1.511,.998,.631]]){
  units(f,l,y(x,z)-.013,[[x,z,w,d,h]])
 }
 if(l)for(const [x,X,z]of [[-164.85,-154.28,-351.39],[-162.981,-153.582,-355.269],
  [-164.771,-155.684,-363.99]]){
  f.box((x+X)/2,y(0,z)+.087,z,X-x,.174,.279,0xb7b3a8,M.METAL,31)
 }
}
