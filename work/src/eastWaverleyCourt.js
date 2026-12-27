// Waverley, south of the green-glass office. The three overlapping
// penthouse blocks present different facades towards the two streets.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {downspout} from './woodwork.js'
import {cooler,boxDoor} from './eastHomeModern.js'
import {sand,zinc,side,soldier,loggia,stack,dormer,metalHip} from './eastWaverleyBay.js'
import {gardenSurvey,gardenCourt} from './eastWaverleyGarden.js'

const h=pi/2,x0=361.459,x1=374.764,x2=388.534
const n=240.705,z0=243.241,z1=257.115,z2=265.467
const heights=[.112,2.991,5.674,8.335,10.918],eave=11.211
const courtDoor=371.82
const dark=0x4c433f,dove=0xe5dac8,down=0xc3b5a6,deck=0x787978
const balconyW=2.571,balconyD=1.884
export const courtFoot=[x0,z0,x1,z0,x1,n,x2,n,x2,z2,x1,z2,x1,z1,x0,z1]

function street(q,l,w,hand,k,forest){
 const b=heights[k],t=heights[k+1],R=rng(k+(forest?657:653))
 const w0=w-balconyW
 const group=q.sub(-hand*balconyW*.5,0)
 // Forest windows look out over the partially buried garage. Leave
 // the full width of the opening clear below the concrete slab.
 const bot=!k&&forest?.587:b
 const entries=forest?
  [[-3.758,1.258,bot+.393,t-.503,1,1,k!==1],[-.717,2.211,bot+.244,t-.412,3,4,true],[1.418,1.598,bot+.245,t-.413,2,3,R()<.659]]:
  [[-2.967,2.631,bot+.381,t-.43,3,4,k!==1],[.381,2.374,bot+.382,t-.43,3,3,R()<.71]]
 side(group,l,w0,bot,t,entries)
 soldier(group,l,w0,t)
 const balcony=q.sub(hand*w0*.5,0)
 loggia(balcony,l,balconyW,balconyD,b,t,hand,738+k+hand*3)
 if(!forest&&!k){
  const s=group.sub(3.655,.047)
  s.front(0,1.345,0,1.423,2.173,0x736155,M.PLANK)
  boxDoor(s,l,dark,true)
 }
 if(k===3){
  q.front(0,(t+eave)/2,0,w,eave-t,sand,M.STUCCO)
  q.box(hand*w0*.5,t-.113,-balconyD*.5,balconyW,.173,balconyD,dove,M.STUCCO,40)
  soldier(balcony,l,balconyW-.016,t)
  downspout(q,-hand*(w*.5-.34),.046,eave-.079,down,l,.195)
 }
}
function northFace(q,l,w,k,back=false){
 let b=heights[k],t=heights[k+1],R=rng(k+183*back)
 let short=b+.81
 const cuts=back?
  [[-4.227,2.165,b+.391,t-.422,3,3,R()<.436],[-.713,.931,short,t-.538,1], [.986,.806,short,t-.538,1],[4.417,1.893,b+.429,t-.401,2,3,k===1]]:
  [[-4.525,1.544,b+.756,t-.518,2],[-1.862,.816,short,t-.559,1,0,k===3],[-.251,.795,short,t-.564,1],[1.175,.846,short,t-.512,1,0,k===2]]
 side(q,l,w,b,t,cuts)
 if(!k&&!back){
  q.front(3.736,1.139,.016,1.308,2.046,0xb9ac97,M.PLANK)
  boxDoor(q.sub(3.735,.016,0,.141),l,0xc0b6a4)
 }
 soldier(q,l,w,t)
 if(k===3)q.front(0,(t+eave)/2,0,w,eave-t,sand,M.STUCCO)
}
function returns(f,l,k){
 const b=heights[k],t=heights[k+1],x=x0+balconyD
 const z=z2-balconyD
 let q=f.sub((x+x1)/2,z1)
 side(q,l,x1-x,b,t,k?
  [[-1.777,.647,b+.814,t-.551,1],[3.869,1.679,b+.596,t-.483,2,0,k===2]]:
  [[-2.853,1.222,b+.567,t-.561,1,0,true],[-.428,.715,b+.543,t-.521,1]])
 if(!k)boxDoor(f.sub(courtDoor,z1+.033,0,.161),l,0x4a463f,true)
 soldier(q,l,x1-x,t)
 let a=f.sub(x1,(z+z1)/2,h)
 side(a,l,z-z1,b,t,[[.403,1.621,b+.432,t-.441,2,0,k===1]])
 soldier(a,l,z-z1,t)
 let r=f.sub(x1,(z0+n)/2,h)
 side(r,l,z0-n,b,t,[[.196,.749,b+.408,t-.441,1]])
 soldier(r,l,z0-n,t)
 if(k===3){
  for(let [f,w]of [[q,x1-x],[a,z-z1],[r,z0-n]])f.front(0,(t+eave)/2,0,w,eave-t,sand,M.STUCCO)
  downspout(q,-4.914,.034,eave-.113,down,l,.162)
 }
}
function eastFace(f,l,k){
 const b=heights[k],t=heights[k+1]
 const width=(z2-n)/2
 for(let j=0;j<2;j++){
  const q=f.sub(x2,z2-width*(j+.5),-h)
  side(q,l,width,b,t,[
   [-3.115,1.249,b+.677,t-.496,2,0,k===0],
   [-.127,2.376,b+.391,t-.409,3,3,(j+k)%3===0],
   [3.588,1.749,b+.569,t-.479,2,0,j+k===2]
  ])
  soldier(q,l,width,t)
  if(k===3){
   q.front(0,(t+eave)/2,0,width,eave-t,sand,M.STUCCO)
   downspout(q,-4.914,.054,eave-.119,down,l,.189)
  }
 }
}
function shell(f,l){
 const mainW=x1-x0,rearW=x2-x1
 for(let k=0;k<4;k++){
  street(f.sub(x0,(z0+z1)/2,h),l,z1-z0,1,k,false)
  street(f.sub((x1+x2)/2,z2),l,rearW,-1,k,true)
  northFace(f.sub((x0+x1)/2,z0,pi),l,mainW,k)
  northFace(f.sub((x1+x2)/2,n,pi),l,rearW,k,true)
  eastFace(f,l,k)
  returns(f,l,k)
 }
 // The lintel of the partly sunken entrance projects past the plaster.
 f.front(378.553,.349,z2,2.477,.476,dove,M.STUCCO)
 f.front(380.427,.348,z2,1.277,.478,dove,M.STUCCO)
 f.front(388.42,.352,z2,.228,.47,dove,M.STUCCO)
 f.box(384.697,.549,z2-.185,7.242,.119,.532,sand,M.STUCCO,33)
}
function ridge(f,l){
 const cx=(x0+x1)/2,cz=(z1+z0)/2,rear=(x1+x2)/2,mid=(n+z2)/2
 metalHip(f.sub(cx,cz),l,x1-x0+.434,z1-z0+.399,eave,13.813,2.632,653)
 metalHip(f.sub(rear,mid),l,x2-x1+.319,z2-n+.365,eave+.017,13.896,2.614,657)
 // Paired peaks on Waverley and return dormers on the two roof hips.
 for(let z of [245.973,253.432])dormer(f.sub(x0-.019,z,h),l,3.811,10.991,11.596,13.943,3.069)
 for(let x of [380.119,385.149])dormer(f.sub(x,z2+.044),l,3.449,11.02,11.536,13.861,2.986)
 for(let x of [366.683,370.976])dormer(f.sub(x,z1+.031),l,3.171,10.985,11.537,13.761,2.841)
 for(let z of [244.921,252.505,260.518])dormer(f.sub(x2+.031,z,-h),l,3.57,11.051,11.694,13.879,2.91)
 for(let x of [378.534,384.913])dormer(f.sub(x,n-.029,pi),l,3.614,11.059,11.623,13.813,2.997)
 // The former stair/elevator overrun stands above the northern end.
 f.box(374.017,13.615,245.266,3.712,5.643,5.332,sand,M.STUCCO,31)
 f.box(374.017,16.46,245.266,3.848,.125,5.468,zinc,M.METAL,31)
 for(let [x,z,w,d,t,p]of [
  [362.523,255.366,.70,.862,15.32,0],[367.991,255.965,1.154,.754,14.773,1],
  [371.639,255.809,.867,.736,14.991,0],[362.624,244.861,.741,.854,14.611,0],
  [381.305,241.966,1.213,.768,14.87,1],[387.109,247.449,.877,.784,14.536,0],
  [376.022,261.021,.773,1.173,14.842,0],[387.177,256.157,.729,.814,14.849,0]
 ])stack(f.sub(x,z),l,w,d,10.852,t,p)
 if(!l)return
 for(let [x,z]of [[378.779,245.244],[380.422,245.203],[380.542,247.518],[381.844,247.927],[367.311,248.122],[368.775,248.058],[384.679,260.39]]){
  cooler(f.sub(x,z,0,x<x1?13.834:13.911),l,1.11,1.143,.733)
 }
 for(let [x,z] of [[370.421,249.325],[378.804,252.993],[378.874,258.186]]){
  const base=x<x1?13.828:13.928
  f.box(x,base+.064,z,1.49,.129,2.045,deck,M.METAL)
  f.flat(x,base+.135,z,1.388,1.938,0x697775,M.GLASS)
  f.box(x,base+.154,z,.067,.065,1.977,zinc,M.METAL)
 }
}
export function waverleyCourt(b,r,l,g){
 const f=new Frame(b)
 if(!g){
  shell(f,l)
  ridge(f,l)
 }
 gardenCourt(f,l,g)
}

export {gradeCourt} from './eastWaverleyGarden.js'
export function surveyCourt(data){
 gardenSurvey(data,courtFoot)
}
