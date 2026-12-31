// The Stanford Theatre occupies two long storefronts off University and
// a much wider hall behind them. Origin for the house is at the middle
// of the rear audience wall on parcel 64447. Depth increases to the stage.
import {Frame} from './mesh.js'
import {pi,abs,sin,cos,atan2,clamp} from './palette.js'
import {seated} from './pose.js'
import {swingPair} from './doors.js'

export const house={
 x:52.26,z:-41.909,y:.162,half:11.568,outer:11.908,axis:4.642,opening:1.768,
 cross:2.551,rise:.407,gradeStart:3.952,gradeEnd:29.62,
 face:33.408,apron:30.215,start:26.958,wing:7.535,column:6.802,stage:.896,
 top:15.847,eave:13.831,span:6.316
}
export const orchestra=b=>new Frame(b,house.x,house.z,0,house.y)
export const entry={x:51.08,z:-36.272,axis:2.502,opening:1.642,edge:3.562}
export const curtainDoors=b=>new Frame(b,entry.x,entry.z,0,house.y)
export const inclineStart=house.z-entry.z+.689,inclineEnd=-.366
const {x:X,z:Z,y:Y,rise,gradeStart,gradeEnd,half,wing,start,face}=house
export const rake=d=>rise*(clamp((d-inclineStart)/(inclineEnd-inclineStart))-clamp((d-gradeStart)/(gradeEnd-gradeStart)))
export const outerAt=d=>half-clamp((d-start)/(face-start))*(half-wing)
// The gallery remains level even where the lobby passage rises beside it.
export function theatreHeight(x,z){
 if(z>entry.z||z<Z-house.apron-1)return null
 if(z>Z?abs(x-entry.x)>3.679:abs(x-X)>half+.031)return null
 return Y+rake(Z-z)
}
export function inHouse(x,z){
 if(z>entry.z)return false
 const d=Z-z,u=abs(x-X)
 if(d<0)return abs(x-entry.x)<3.781
 if(d<house.cross)return u<8.2
 return d<=house.apron+.822&&u<outerAt(d)
}

export const orchestraRows=26,upperRows=12,cushion=.465,orchestraPitch=.901
export const galleryStart=13.248,balconyNose=14.237,stepPitch=.911
export const loge=i=>4.252+.203*Math.min(i,2)+.327*Math.max(i-2,0)
// The theatre reports 1,175 seats on the two floors. The blocks,
// row pitches and wheelchair pockets below are reconstructed. The top
// centre seats give way to the rising passage behind the loge rail.
export const banks=[]
function bank(upper,i,left,n,step,d,curve){
 const seats=[]
 for(let j=0;j<n;j++){
  const x=left+step*(j+.5),depth=d+curve*x*x/2
  const h=upper?loge(i):rake(depth)
  const yaw=-pi/2-atan2(curve*x,1)
  seats.push({x,d:depth,h,yaw,guest:0,side:upper?0:j===0?-1:j===n-1?1:0})
 }
 banks.push({upper,i,left,right:left+n*step,step,d,curve,seats})
}
for(let i=0;i<orchestraRows;i++){
 const d=4.991+i*orchestraPitch,k=.0146+.0156*(i/(orchestraRows-1)),dx=.55,n=i>23?12:14
 bank(false,i,-n*dx/2,n,dx,d,k)
 for(let s of [-1,1]){
  const seats=i===0?(s===1?6:7):i===25?5:i===24?7:i===23?8:9
  const inner=i>=orchestraRows-2?5.074:5.457
  bank(false,i,s<0?-inner-seats*dx:inner,seats,dx,d,k)
 }
}
for(let i=0;i<upperRows;i++){
 const d=galleryStart-i*stepPitch,dx=.554,k=.011
 if(i<2||i===upperRows-1)bank(true,i,-6*dx,12,dx,d,k)
 else for(let s of [-1,1])bank(true,i,s<0?-6*dx:3*dx,3,dx,d,k)
 const count=i<6?11:12
 for(let s of [-1,1])bank(true,i,s<0?-4.683-count*dx:4.683,count,dx,d,k)
}
const cloth=[0x495577,0xcf7342,0x985449,0x35736a,0x776080,0x384347,0xedc684,0x6e4846,0x7e863e]
const styles=[21,27,23,29,31,34,35,26,48,32,25,51,49,50]
// Friends seated together but with some distance between parties.
// The middle bank is 0, the side banks are 1 (left) and 2 (right).
for(let [i,k,j,n]of [
 [0,0,4,1],[2,1,3,2],[3,0,7,2],[5,2,4,2],[6,0,3,1],[7,1,5,2],[9,0,10,2],
 [10,2,2,1],[11,0,5,3],[13,1,2,2],[13,2,5,1],[14,0,8,2],[16,0,2,2],
 [17,2,3,2],[20,0,6,1],[21,1,4,1],[23,0,8,2]
]){
 const bank=banks[3*i+k]
 for(let t=0;t<n;t++)bank.seats[j+t].guest=1+(i*71+k*83+j*17+t*13)%68
}
for(let [i,s,j]of [[1,1,1],[1,1,2],[3,-1,8],[6,1,6],[6,1,7]]){
 const b=banks.find(b=>b.upper&&b.i===i&&s*b.left>4)
 b.seats[j].guest=2+i*5+j
}
export function houseGuests(at){
 const f=orchestra(null)
 for(let bank of banks)for(let seat of bank.seats){
  const {x,d,h,yaw,guest}=seat
  if(!guest)continue
  const scale=.921+(guest%8)*.009
  at(f.sub(x,-d,0,h),0,0,yaw,seated,styles[guest%styles.length],scale,
   cloth[guest%cloth.length],{bench:true,raise:cushion/scale-.465,foot:0,lap:'both'})
 }
}

export function toAuditorium(g){
 const f=curtainDoors(null)
 const dz=entry.z-Z
 const strip=(u,v,z,d)=>g.rect(f,(u+v)/2,z,(v-u),d,.028)
 for(let s of [-1,1]){
  swingPair(f.sub(s*entry.axis,0),0,g,entry.opening)
  const x=s*(entry.axis+entry.opening/2)
  strip(Math.min(x,s*3.767),Math.max(x,s*3.767),-.116,.239)
  g.rect(f,s*3.663,-dz/2,.236,dz+.062,.042)
 }
 const edge=entry.axis-entry.opening/2
 strip(-edge,edge,-.115,.237)
}

function rowWalls(g,bank){
 const {d,left,right,curve,seats}=bank
 const n=Math.ceil((right-left)/1.546)
 const outline=[]
 for(let s of [-1,1])for(let j=0;j<=n;j++){
  const x=left+(right-left)*(s<0?j/n:1-j/n)
  const width=s*.338/Math.hypot(1,curve*x)
  outline.push(X+x-width*curve*x,Z-d-curve*x*x/2-width)
 }
 g.poly(outline,.022)
 const places=g.seatRows??=[]
 for(let seat of seats){
  const {x,d,h,yaw,side,guest}=seat
  if(guest)g.disc(X+x+.43*cos(yaw),Z-d+.43*sin(yaw),.147)
  if(!side)continue
  const range=Math.hypot(x,house.face-d)
  places.push({site:'Stanford Theatre',layer:g.layer,x:X+x,z:Z-d,base:Y+h,center:yaw,
   u:cos(yaw),v:sin(yaw),side,raise:0,aisle:true,tilt:atan2(4.354-h-1.236,range)})
 }
}

export function wingPanel(f,s){
 const a=s*atan2(face-start,half-wing)
 return f.sub(s*(half+wing)/2,-(face+start)/2,a).sub(-s*.528,0)
}
export function houseWalls(g){
 const f=orchestra(null)
 const wall=(l,r,d,D,pad=.034)=>g.rect(f,(l+r)*.5,-(d+D)*.5,r-l,D-d,pad)
 const {axis,opening,cross,outer}=house
 // Split the building footprint at the opening in the old lobby wall.
 for(let s of [-1,1]){
  const edge=entry.x-X+s*entry.edge
  wall(Math.min(edge,s*8.214),Math.max(edge,s*8.214),0,.453)
  wall(s<0?-outer:8.066,s<0?-8.066:outer,0,cross+.132)
  wall(s<0?-outer:half-.12,s<0?-half+.12:outer,cross,start)
  wall(s<0?-half:axis+opening*.5,s<0?-axis-opening*.5:half,cross-.091,cross+.196)
  // The inner pairs stand open against the reveals. The ticket-lobby
  // doors swing on approach, leaving a level landing between the sets.
  for(let a of [-1,1])g.rect(f,s*axis+a*(opening*.5-.037),-cross-.489,.094,.847,.072)
  g.rect(wingPanel(f,s),0,.417,1.104,.947,.045)
  g.poly([X+s*(half-.127),Z-start,X+s*outer,Z-start,
   X+s*outer,Z-house.apron-.811,X+s*(outerAt(house.apron+.811)-.14),Z-house.apron-.811],.045)
 }
 wall(-axis+opening*.5,axis-opening*.5,cross-.09,cross+.194)
 // Round orchestra pit, service steps and the closed stage.
 wall(-outer,outer,house.apron+.771,35.113)
 wall(-11.014,11.873,35.035,43.139)
 for(let s of [-1,1])wall(s<0?-8.965:5.689,s<0?-5.689:8.965,house.apron-.097,house.apron+.884)
 const pit=[]
 for(let j=0;j<=18;j++){
  const u=j/9-1
  pit.push(X+u*5.946,Z-house.apron-.47*u*u)
 }
 pit.push(X+5.96,Z-house.apron-.843,X-5.96,Z-house.apron-.843)
 g.poly(pit,.079)
 for(let b of banks)if(!b.upper)rowWalls(g,b)
}
// The three pairs of ceiling pendants throw most of their light onto
// the coffers. Low saucer lamps pick out the two exits under the balcony.
export const houseZone={name:'Stanford Theatre Auditorium',x:X,z:Z,a:0,y:Y,
 half:house.outer,depth:35.071,ceiling:16.212,lights:[]}
export const pendants=[5.336,14.871,24.406],lampAxis=6.687
export const soffit=[5.398,9.149,12.952]
function source(x,h,d,r,p,c=0xffd39d,down=0){
 houseZone.lights.push([X+x,Y+h,Z-d,r,p,c,down])
}
for(let s of [-1,1]){
 for(let d of pendants){
  source(s*lampAxis,11.815,d,8.326,3.937,0xffdfb4)
  source(s*11.139,11.643,d,3.595,.742,0xb99adf)
 }
 for(let d of [4.284,14.876,24.236])source(s*11.068,3.944,d,4.719,.841,0xffcb93)
 source(s*4.734,2.821,1.302,3.861,.775,0xffdeac,.563)
 source(s*8.644,4.334,30.443,5.136,1.869,0xffbc73)
 source(s*7.669,7.551,31.951,5.146,1.068,0xffebbc)
 source(s*6.044,1.088,31.241,2.945,.569,0xffc177)
 source(s*3.354,10.753,31.402,4.784,1.478,0xffe4b6)
}
for(let d of soffit)for(let x of [-5.201,0,5.201])source(x,3.643,d,4.728,1.092,0xffdaa2,.628)
for(let i=-2;i<=2;i++){
 source(i*2.114,1.098,32.199,3.481,.619,0xff4059)
 source(i*2.127,8.29,32.408,3.945,.945,0xffb1bf,.548)
}
source(0,3.183,30.446,4.7,1.777,0xffeac8,.779)
source(0,1.961,31.17,2.008,.687,0xffe1bc)
