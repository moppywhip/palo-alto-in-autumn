// Acacia faces Grant across the courthouse drive. Two groups of four
// projecting windows, a pink return and the glazed stair frame the
// entrance court. The two end wings sit further back from the street.
import {M,pi,rng,tint} from './palette.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {site,panel} from './calBirchJoinery.js'
import {cal} from './calBirchPlan.js'
import {shape,walk,grade,extent,plaza,ledge,pitch,roof,top,facade,ivory,mauve,windowTrim,cedar,bronze} from './calBirchAcaciaPlan.js'
import {plainFloors,projectingBay,insetWindow,verticalWood,lobby,bridge,stairWindows} from './calBirchAcaciaWindows.js'
import {garden} from './calBirchAcaciaCourt.js'

const graphite=0x423936,stucco=0xb6aa99
function shade(q,l,w,depth=1.346){
 q.box(0,ledge-.204,depth*.477,w,.283,depth+.131,0x9d704f,M.PLANK,47)
 q.box(0,ledge-.086,depth*.455,w+.012,.094,depth+.26,graphite,M.METAL,31)
 q.box(0,ledge-.189,depth+.112,w+.081,.252,.095,graphite,M.METAL,61)
 if(l)for(let i=1;i<w/2.614;i++)q.box(i*2.614-w/2,ledge-.359,depth*.692,.101,.034,.118,0xfddfac,M.GLOW,47)
}
function trellis(q,l,w){
 const n=l===2?19:11,d=3.259/n
 for(let i of [-1,1])q.box(i*(w/2-.031),2.311,.243,.087,4.424,.153,0x6b4a35,M.METAL,13)
 for(let i=0;i<n;i++)q.box(0,.959+i*d,.386,w+.069,.659*d,.148,i%3?0xb98351:0xa97448,M.PLANK,61)
}
function rooms(q,l,w,j,publicRoom){
 verticalWood(q,l,w,ledge)
 shade(q,l,w-.091,publicRoom?1.528:1.441)
 q.box(0,3.319,.053,w-.043,.208,.19,windowTrim,M.METAL,61)
 const units=publicRoom?4:5,dx=w/units
 for(let i=0;i<units;i++){
  const x=dx*(i+.5)-w/2
  if(publicRoom){
   const doors=i===1?[1]:[]
   lobby(q.sub(x,.166),l,dx-1.123,3,j+i,doors)
  }else{
   const doors=i%2?[2]:[0]
   lobby(q.sub(x-.328,.166),l,dx-2.341,3,j+i,doors)
   trellis(q.sub(x+dx/2-1.136,.19),l,1.485)
  }
  if(l)q.box(x,3.94,.068,.24,.124,.168,0x714d38,M.METAL,61)
 }
}
function mainFace(q,l,east){
 const w=q.len
 const left=east?-w/2+1.644:-w/2+6.404,right=east?w/2-1.949:w/2-1.745
 rooms(q,l,w,east?1:6,east)
 const step=(right-left)/3
 for(let j=0;j<4;j++){
  const x=left+step*j,corner=(!east&&j===3)?1:east&&j===0?-1:0
  projectingBay(q.sub(x,0),l,j+3,corner)
  if(j<3)for(let a=0;a<3;a++)insetWindow(q,l,x+step*.5,ledge+a*pitch,1.754,j+4*a)
 }
 if(east)return
 // Behind the stair, the facing facade turns back toward the lobby.
 stairWindows(q.sub(-w/2+1.012,.085),l,2.026)
 q.box(-w/2+3.313,10.615,.024,2.584,12.524,.338,ivory,M.STUCCO,61)
 q.box(-w/2+3.314,16.904,.014,2.673,.111,.367,metal,M.METAL,61)
}
const metal=0x767673
function ends(q,l,j){
 const w=q.len,right=j===29
 verticalWood(q,l,w,ledge)
 shade(q,l,w-.092,1.583)
 lobby(q.sub(right?.767:-.667,.043),l,w-2.436,4,3,right?[3]:[0])
 projectingBay(q.sub((right?1:-1)*(w/2-1.718),0),l,j,right?1:-1)
 for(let a=0;a<3;a++)insetWindow(q,l,(right?-1:1)*w*.367,ledge+a*pitch,.796,a+j)
}
function returnPanel(q,l,j){
 const w=q.len
 if(j===24){
  stairWindows(q.sub(w/2-1.019,.073),l,2.034)
  return
 }
 if(j===20||j===21||j===22){
  const c=0xbb8695
  q.front(0,8.05,.015,w,15.861,c,M.STUCCO)
  const n=j===21?2:1
  for(let i=0;i<n;i++)for(let a=0;a<4;a++)insetWindow(q.sub(0,.041),l,((i+.5)/n-.5)*w,a?ledge+(a-1)*pitch:.631,1.49,11+i*3+a)
  return
 }
 verticalWood(q,l,w,15.064,0x945c42)
 if(w>2.743){
  const n=Math.max(1,Math.floor(w/2.41))
  for(let a=0;a<4;a++)for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*w
   insetWindow(q.sub(0,.025),l,x,a?ledge+pitch*(a-1):plaza+.546,Math.min(1.748,w/n-.627),a+i+3)
  }
 }
}
function elevations(f,l){
 const c=0xcec4b8
 f.b.poly([ring(f,shape)],roof,0xded6c8,M.TIN)
 perimeter(f,shape,(q,j)=>{
  const w=q.len
  const front=j>=15,peak=[15,19,25,29].includes(j),high=peak?top:j===23||j===24?15.448:15.609
  const color=peak?facade:j===21||j===22?0xbb8695:front?ivory:c
  q.front(0,(high+.058)*.5,0,w,high-.058,color,M.STUCCO)
  q.box(0,high-.028,-.047,w-.331,.086,.184,metal,M.METAL,63)
  q.box(0,(high+roof)/2,-.147,w-.143,high-roof,.129,stucco,M.STUCCO,2)
  if(j===25||j===19)mainFace(q,l,j===19)
  else if(j===15||j===29)ends(q,l,j)
  else if(j===23)bridge(q,l)
  else if(front)returnPanel(q,l,j)
  else{
   if(j===0||j===14){
    const direction=j===0?-1:1
    const p=q.sub(direction*(w*.5-5.533),0)
    verticalWood(p,l,10.996,ledge)
    shade(p,l,10.268,j===0?1.63:.714)
    lobby(p.sub(.132,.092),l,9.459,5,j,[1])
    plainFloors(q,l,w,1,j)
    plainFloors(q.sub(-direction*5.655,.01),l,w-11.58,0,j+3,0)
   }else plainFloors(q,l,w,0,j)
  }
 })
}
function rooftop(f,l){
 const groups=[[132.382,226.61,6,11],[140.934,226.612,5,11],[162.341,229.714,5,9],
 [170.22,234.441,6,7],[189.66,229.009,5,9],[197.828,229.073,5,9],
 [216.511,226.46,5,11],[224.724,226.46,6,11],[144.811,215.44,20,3],[194.89,215.422,15,3]]
 for(let [x,z,n,m]of groups){
  const w=n*1.371,d=m*1.965
  f.box(x+w*.5,roof+.468,z+d*.5,w,.182,d,0x364042,M.METAL,63)
  if(!l)continue
  for(let i=0;i<=n;i++)f.flat(x+i*1.371,roof+.563,z+d*.5,.044,d,0xa29e94,M.METAL)
  for(let j=0;j<=m;j++)f.flat(x+w*.5,roof+.566,z+j*1.965,w,.049,0x737777,M.METAL)
  for(let X of [x+.163,x+w-.163])f.box(X,roof+.173,z+d*.5,.106,.461,d-.219,metal,M.METAL,13)
 }
 for(let [x,z,w,d]of [[174.707,218.286,4.547,6.882],[189.536,218.59,3.869,5.913],[174.078,229.893,5.731,4.667]]){
  f.box(x,roof+.691,z,w,1.42,d,0xbbaf99,M.FLUTED_METAL,31)
  f.box(x,roof+1.454,z,w+.117,.147,d+.122,metal,M.METAL,31)
 }
}
function draw(b,r,l){
 const f=cal(b)
 b.poly([ring(f,walk)],plaza,0xb8ab97,M.CONCRETE)
 elevations(f,l)
 rooftop(f,l)
 garden(f,l)
}
function walls(g,f){
 g.poly(ring(f,shape))
 garden(f,0,g)
}
export const acacia=site(2200231,draw,walls,grade,extent)
