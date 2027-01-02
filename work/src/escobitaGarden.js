// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Drive} from '../types/approaches.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng,tint} from './palette.js'
import {bush,tuft,gardenTree} from './garden.js'
import {span} from './willowApproachCraft.js'
import {registerYard} from './stoops.js'
import {screen} from './southgateScreens.js'
import {connection} from './aprons.js'

// Driveway and path are on different grades. The end of the low wall
// follows the slight skew between the parcel and the long brick facade.
/** @satisfies {Drive} */
export const garageDrive=[-13.78,3.469,3.396,[9.195,5.885,0,6.276]]
const gate=-2.799,door=4.661
const cream=0xf1ead9,iron=0x2d3033,paving=0xb09981,soil=0x6f5138
const ironLines=[
 // Wall ends, wall top, rail top, post count.
 [-9.932,.038,-9.932,5.478,.529,1.123,3],
 [-9.932,5.478,gate-.836,5.577,.529,1.123,4],
 [gate+.849,5.604,13.917,5.856,.529,1.123,9],
 [13.917,5.856,13.917,-.779,.529,1.123,4],
 // Lower metal side gate in the space between the house and garage.
 [-11.911,-3.191,-10.492,-3.191,.157,1.295,1]
]
// The route through the open side of the garden turns toward the
// recess. Each step has its own physical tread reaching the door sill.
const beds=[
 [-9.925,2.028,13.918,5.456,.344],
 [-9.925,0,3.414,2.028,.344],
 [3.414,.661,6.04,2.028,.344],
 [6.04,-.1,13.918,2.028,.344],
 [11.798,-.826,13.918,-.1,.344]
]
const stairs=[
 [gate-.83,5.579,gate+.83,5.924,.234],
 [gate-.83,5.094,gate+.83,5.579,.358],
 [door-1.481,-1.24,door+1.485,.661,.514],
 [door-1.059,.661,door+1.059,1.101,.423]
]
/** @param {Placement} f */
const entryLeaf=f=>f.sub(gate+.706,5.481,-pi/2+.053)
const stops=[
 [gate-.843,5.552],[gate+.856,5.581]
]
const trees=[
 [-6.383,3.627,2.89,1.402,0xa0ae35,2057],
 [-1.401,2.029,3.396,1.716,0x854334,2024],
 [6.855,3.612,2.936,1.386,0x577033,2061],
 [10.741,2.959,3.331,1.912,0xa67533,1995]
]

/** @param {Frame<null>} f @param {Obstacles} g */
export function frontWalls(f,g){
 for(const [x,z,X,Z] of ironLines){
  const q=span(f,x,z,X,Z)
  g.wall(...wallEnds(q,q.len),z<0?.05:.107)
 }
 g.rect(entryLeaf(f),.606,0,1.22,.04,.022)
 screen(f,0,g,rng(453),11.687,-.82,14.618,-.774,1.657,0x76513c,[.234,1.197])
 for(const [x,z] of stops)g.rect(f,x,z,.315,.315,.036)
 for(const [x,z] of trees)g.post(f,x,z,.093)
 g.rect(f,-5.58,8.66,.562,.621,.035)
 registerYard(g,f,[-10.1,-1.3,14,6.156],(x,z)=>{
  for(const [a,b,c,d,y] of stairs)if(x>=a&&x<=c&&z>=b&&z<d)return y
  if(z>=5.924&&Math.abs(x-gate)<.832)return .14
  if(z>=1.097&&z<=5.096&&alongPath(x,z))return .363
  for(const [a,b,c,d,y] of beds)if(x>=a&&x<=c&&z>=b&&z<=d)return y
  if(x>=-9.925&&x<=13.918&&z>=5.456&&z<5.635+.0157*x)return .344
  return null
 })
 registerYard(g,f,[-15.747,-3.456,-10.5,5.92],(x,z)=>{
  const [u,,width,[curb,,,slab]]=garageDrive
  const run=curb-(connection(garageDrive)??curb-slab)
  const t=Math.max(0,(z-1.02)/(run-1.02))
  const a=-15.674*(1-t)+(u-width/2)*t,b=-10.547*(1-t)+(u+width/2)*t
  return x>=a&&x<=b?.13:null
 })
}
/** @param {Placement} f @param {number} len @returns {[number,number,number,number]} */
function wallEnds(f,len){
 const [x,,z]=f.p(-len/2,0,0),[X,,Z]=f.p(len/2,0,0)
 return [x,z,X,Z]
}

/** @param {Frame} f @param {Detail} l */
function rails(f,l){
 for(const [x,z,X,Z,sill,top,n] of ironLines){
  const q=span(f,x,z,X,Z),w=q.len,side=z<0
  if(!side){
   const sideWall=x===X
   // Butt the two side returns against the back of the street wall.
   // Overlapping horizontal caps shimmer at the ends when turning.
   const offset=sideWall?-.106*Math.sign(Z-z)/2:0
   const extent=sideWall?w-.106:w+.207
   q.box(offset,(sill+.084)/2,0,extent,sill-.084,.209,cream,M.STUCCO,31)
   if(l)q.box(offset,sill-.009,0,extent,.031,.221,0xddd5c5,M.STONE,29)
  }
  for(let j=0;j<=n;j++){
   const u=(j/n-.5)*w
   if(j||side||x===-9.932&&z<4){
    q.box(u,(sill+top)/2,0,.053,top-sill+.06,.053,iron,M.IRON,31)
    if(l)q.box(u,top+.039,0,.064,.034,.065,0x474340,M.IRON)
   }
  }
  for(const y of [sill+.065,top-.021])q.box(0,y,0,w-.048,.041,.046,iron,M.IRON)
  const count=Math.max(3,Math.round(w/n/(l?.136:.251)))
  const width=l?.018:.032
  for(let j=0;j<n;j++)for(let i=1;i<count;i++){
   const u=((j+i/count)/n-.5)*w
   q.box(u,(sill+top+.043)/2,0,width,top-sill-.106,.021,iron,M.IRON,15)
   if(l===2&&!side&&(i+j)%3===0)q.box(u,top-.312,0,.032,.045,.039,0x494642,M.IRON,31)
  }
  if(side&&l)for(const s of [-1,1])q.box(s*(w/2-.089),.781,.042,.187,.047,.05,iron,M.METAL)
 }
 for(const [x,z] of stops){
  f.box(x,.885,z,.312,1.196,.316,0xa9634c,M.BRICK)
  f.box(x,1.496,z,.369,.077,.359,0x8c5141,M.BRICK)
  f.box(x,.324,z,.377,.308,.352,cream,M.STUCCO)
  if(l===2)for(let i=0;i<12;i++){
   const y=.501+.081*i
   for(const side of [-1,1]){
    f.box(x,y,z+side*.16,.308,.01,.008,0xd5bea0,M.STONE,15)
    f.box(x+side*.157,y,z,.008,.01,.313,0xd5bea0,M.STONE,15)
   }
  }
 }
 // The gate stands open against the inner side of the front wall.
 const leaf=/** @type {Frame} */(entryLeaf(f))
 for(const y of [.492,1.186])leaf.box(.606,y,0,1.218,.036,.041,iron,M.METAL)
 for(let i=0;i<11;i++)leaf.box(.12*i,.867,0,.023,.761,.031,iron,M.METAL,31)
 if(l)for(let i=0;i<10;i++){
  const a=pi*.1*i,b=pi*.1*(i+1)
  leaf.pipe([.12*i,1.198+.151*Math.sin(a),0],[.12*(i+1),1.198+.151*Math.sin(b),0],.018,iron,M.IRON,.018,5,false)
 }
}

/** @param {Frame} f @param {Detail} l */
function path(f,l){
 const height=.363
 for(const [x,z,X,Z,y] of beds)f.flat((x+X)/2,y,(z+Z)/2,X-x,Z-z,soil,M.SOIL)
 f.b.quad(f.p(-9.925,.344,5.479),f.p(13.918,.344,5.854),f.p(13.918,.344,5.456),f.p(-9.925,.344,5.456),soil,M.SOIL,[0,1,0])
 for(const [x,z,X,Z,y] of stairs){
  f.box((x+X)/2,(y+.095)/2,(z+Z)/2,X-x,y-.095,Z-z,paving,M.BRICKWALK,29)
  if(l)f.box((x+X)/2,y-.02,Z+.017,X-x+.025,.043,.066,0xbd9c77,M.STONE,29)
 }
 f.flat(gate,.141,6.027,1.665,.242,0xbcad99,M.CONCRETE)
 // Sweep the pale pavers around the tree, with a small border on
 // both sides. The curved turns each meet a full-width tangent.
 for(let i=1;i<corners.length;i++){
  const [x,z,u,v]=corners[i-1],[X,Z,U,V]=corners[i]
  const A=x-.544*u,B=z-.544*v,C=X-.544*U,D=Z-.544*V
  f.b.quad(f.p(x+.544*u,height,z+.544*v),f.p(X+.544*U,height,Z+.544*V),f.p(C,height,D),f.p(A,height,B),0xb7a68d,M.BRICKWALK)
  if(l)for(const s of [-1,1]){
   const q=span(f,x+.564*s*u,z+.564*s*v,X+.564*s*U,Z+.564*s*V)
   q.box(0,height-.015,0,q.len,.044,.058,0x9d7259,M.STONE,29)
  }
 }
}

function approach(){
 const line=[[gate,5.103],[gate,4.586]]
 for(let i=1;i<=8;i++){
  const a=pi*i/16
  line.push([gate+.926*(1-Math.cos(a)),4.586-.926*Math.sin(a)])
 }
 line.push([3.074,3.66])
 for(let i=1;i<=8;i++){
  const a=pi*i/16
  line.push([3.074+(door-3.074)*Math.sin(a),3.66-(door-3.074)*(1-Math.cos(a))])
 }
 line.push([door,1.073])
 return line.map(([x,z],i)=>{
  const [x0,z0]=line[Math.max(i-1,0)],[x1,z1]=line[Math.min(i+1,line.length-1)]
  const a=Math.atan2(z1-z0,x1-x0)
  return [x,z,-Math.sin(a),Math.cos(a)]
 })
}
const corners=approach()
/** @param {number} x @param {number} z */
function alongPath(x,z){
 for(let i=1;i<corners.length;i++){
  const [a,b]=corners[i-1],[c,d]=corners[i]
  const u=c-a,v=d-b
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  if(Math.hypot(x-a-u*t,z-b-v*t)<.574)return true
 }
 return false
}

/** @param {Frame} f @param {Detail} l */
function driveway(f,l){
 const [x,d,w,[curb,,,slab]]=garageDrive,cut=connection(garageDrive)
 const z=cut===undefined?slab:curb-cut
 const a=-15.674,b=-10.547,m=1.02,c=0xbfa585
 f.flat((a+b)/2,.13,(m-d)/2,b-a,m+d,c,M.HERRINGBONE)
 f.b.quad(f.p(x-w/2,.13,z),f.p(x+w/2,.13,z),f.p(b,.13,m),f.p(a,.13,m),c,M.HERRINGBONE)
 if(l){
  for(const [u,U] of [[a,x-w/2],[b,x+w/2]]){
   const q=span(f,u,m,u+(U-u)*(5.844-m)/(z-m),5.844)
   q.flat(0,.134,0,q.len,.116,0xae8261,M.BRICKWALK)
   f.flat(u,.134,(m-3.416)/2,.116,m+3.416,0xae8261,M.BRICKWALK)
  }
  f.box(-10.782,.245,-.447,.285,.214,.382,0xb8b2a3,M.CONCRETE)
 }
}

/** Moulded garden cart on the grass strip, with two wheels at the hinge.
 * @param {Frame} f @param {Detail} l */
function cart(f,l){
 const g=f.sub(-5.58,8.66,.072,.105),c=0x525d34,dark=0x23231f
 for(const s of [-1,1]){
  g.b.quad(g.p(-.213,.074,s*.233),g.p(.213,.074,s*.233),g.p(.284,.881,s*.289),g.p(-.284,.881,s*.289),c,M.MATTE,[-g.v*s,.06,g.u*s])
  g.b.quad(g.p(s*.213,.074,.233),g.p(s*.213,.074,-.233),g.p(s*.284,.881,-.289),g.p(s*.284,.881,.289),c,M.MATTE,[g.u*s,.071,g.v*s])
  g.pipe([.212*s,.113,-.221],[.274*s,.113,-.221],.116,dark,M.MATTE,.116,l?11:6)
 }
 g.box(0,.867,0,.598,.062,.628,0x3e4827,M.MATTE)
 g.box(0,.917,0,.612,.047,.643,0x647049,M.MATTE)
 if(!l)return
 g.box(0,.946,-.025,.46,.021,.452,0x5d6847,M.MATTE)
 g.pipe([-.277,.901,-.355],[.277,.901,-.355],.027,c,M.MATTE)
 for(const s of [-1,1]){
  g.box(s*.206,.893,-.333,.095,.091,.088,c,M.MATTE)
  g.box(s*.191,.942,0,.018,.033,.561,c,M.MATTE,29)
 }
}

/** @param {Frame} f @param {Detail} l */
function bedsAndTrees(f,l){
 const r=rng(71219)
 for(const [x,z,h,w,c,i] of trees)
  gardenTree(f.sub(0,0,0,.331),x,z,h,w,c,i,l)
 // Retain low foliage on the two multi-stem trees. The branches are
 // visible from the path but the centre of the crown is dense from the road.
 for(const [x,z,h,w,c] of trees.slice(0,2)){
  for(let j=0;j<7;j++){
   const a=j*2.39996
   bush(f,x+.362*w*Math.cos(a),.757+.162*j,z+.288*w*Math.sin(a),
    .36*w,h*.418,tint(c,r.b(.874,1.17)),r,l)
  }
 }
 for(let i=0;i<11;i++){
  const x=-9.779+i*.59
  bush(f,x,.327,4.878,.419,r.b(.376,.793),i%3?0x677037:0x405236,r,l)
 }
 for(let j=0;j<8;j++){
  const z=.395+j*.654
  bush(f,-10.132,.127,z,.437,r.b(.53,1.183),j%2?0x6b703e:0x63745b,r,l)
 }
 for(const [x,z,w,h] of [[-8.4,1.019,1.13,.756],[-6.197,1.271,1.13,.563],
  [-1.46,4.832,.573,.793],[.674,4.61,.731,.914],[8.431,2.66,.966,1.167],
  [11.672,3.944,1.167,1.456],[12.771,1.954,.876,1.151]])
  bush(f,x,.344,z,w,h,0x65743c,r,l)
 for(let j=0;j<14;j++){
  const x=1.913+j*.861
  bush(f,x,.344,4.846+r.b(-.177,.272),.63,r.b(.786,1.504),j%2?0x617133:0x374f2b,r,l,j%3?0:0xae392c)
 }
 if(l<2)return
 for(let j=0;j<19;j++){
  const x=-9.78+j*.391
  tuft(f,x,.344,1.534+r.b(-.671,.277),.39,.393,0x737640,r)
 }
 // Slender trellis beside the ornamental plum.
 const q=f.sub(-3.894,1.622,.278)
 for(let i=0;i<=4;i++)q.pole(-.293+.146*i,0,.364,1.418,.009,cream,M.METAL,.009,5,false)
 for(let j=0;j<5;j++)q.box(0,.639+j*.262,.012,.61,.019,.018,cream,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
export function frontCourt(f,l){
 driveway(f,l)
 path(f,l)
 rails(f,l)
 screen(f,l,null,rng(453),11.687,-.82,14.618,-.774,1.657,0x76513c,[.234,1.197])
 cart(f,l)
 bedsAndTrees(f,l)
}
