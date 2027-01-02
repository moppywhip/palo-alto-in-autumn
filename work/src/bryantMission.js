// @ts-check
/** @import {HomePlan, PorchDetail, RoofFit, RoofFace} from '../types/homes.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Random} from './palette.js' */
import {M,pi,tint} from './palette.js'
import {fitHips,traceEaves} from './roofJunctions.js'
import {registerYard} from './stoops.js'
import {sash} from './carpentry.js'
import {vault,archedMoulding} from './mission.js'
import {fan,porchLight,entry} from './bryantNeighborsTrim.js'
import {paint,specs} from './motors.js'
import {palmCluster} from './eastHomeEight.js'
import {bush,tuft,gardenTree} from './garden.js'

// Bryant between Churchill and Coleridge. The high central roof is flat.
// A strip of clay tile turns around its perimeter, including the return
// where the line of the house steps toward Bryant. A canopy had pulled
// the north edge of the fitted roof down by a full storey.
/** @type {RoofFit} */
function terraceRoof(row){
 const [x,z,source,faces]=row[10],v=source.slice()
 const top=7016
 v[14*3+2]=top
 for(let i=15;i<=21;i++)v[i*3+2]=6640
 // Keep the rear wing, the step down and the two small hips as surveyed.
 const a=v.length/3,b=a+1,c=a+2,d=a+3,e=a+4
 v.push(-4644,10658,top,551,10815,top,1376,11672,top,4740,11716,top,4769,-3907,top)
 /** @type {RoofFace[]} */
 const out=[...faces.slice(0,4),faces[7],[0,0,[14,a,b,c,d,e,23,24,25,26]]]
 for(const loop of [[14,15,16,a],[a,16,19,b],[b,19,20,c],[c,20,21,d],[d,21,22,e]])
  out.push(...fitHips(v,loop))
 const drip=[22,23,24,9,4,5,6,7,1,2,10,11,12,13,25,26,14,15,16,19,20,21]
 return [x,z,v,out,traceEaves(row,v,out),drip]
}

const plaster=0xf2dcc3,stone=0xeee1cb,ochre=0xd6be99,wood=0x584338,tile=0xa75b43
const porcelain=0x3a5782,iron=0x322d28,court=0xc4af95,level=1.198
const mid=-.151,run=.316,landing=.53,throat=1.485
const mouth=landing+.087+run*6
const back=-22.918,shoulder=1.12,drive=-3.626,throatWidth=3.626
const left=-5.73,right=-3.023
const balustrade=1.908
const stem=[.01,10.392]
/** @param {Frame<null>|Frame} f */
const sedan=f=>f.sub(-4.002,8.201,pi/2-.018)

/** @satisfies {Record<number,HomePlan>} */
export const bryantMission={
 50934:{side:M.STUCCO,color:plaster,skirt:plaster,noVents:true,trim:ochre,sill:stone,
  base:level,ceiling:3.982,deck:ochre,deckMaterial:M.STONE,shingles:tile,finish:M.TILE,
  flatColor:0x938779,fit:terraceRoof,sideLights:{11:false,12:false},panes:1,
  openDeck:true,inset:[-1.067,2.693,1.591],step:[mid,throat,6,run],landing,
  walkable:true,curved:true,stepBase:.144,treads:ochre,stepMaterial:M.STONE,
  walk:court,streetDrive:[drive,-back],driveHead:[left,right,shoulder-back,court,throatWidth],
  driveMaterial:M.AGGREGATE,court:[-5.228,10.325,12.524,-1.118],
  parking(f){
   const q=sedan(f)
   return [[q.x,q.z,q.a,3,paint[8],.13]]
  },detail:front}
}

// The inventory had classified the mass of palms at the south wall as
// one broad magnolia. The separate crowns also read in the height data.
/** @param {{t?:import('../types/homes.js').HomeTree[]}} data */
export function terracePalms(data){
 if(!data.t)return
 const t=data.t.find(p=>p[0]===190&&p[1]===1473&&p[6]===3&&p[2]===5)
 if(!t)return
 t[2]=7
 t[4]=2.129
 t[8]=[7,3,-6,0,7,-3,6]
 data.t.push([185.219,1472.951,7,5.821,1.747,.262,3,0,[7,3,0,-2,-6,-4,5]],
              [181.296,1471.577,7,5.388,1.616,.232,3,0,[7,-3,6,-2,-7,-1,9]],
              [190.534,1461.508,7,4.323,1.615,.157,3,0,[7,5,1,-1,-6,-5,1],'Phoenix'],
              [188.587,1467.974,7,4.123,1.601,.181,3,0,[7,-3,-1,3,0,1,-5],'Phoenix'])
}

/** @param {Frame} p @param {Detail} l @param {number} w */
function railing(p,l,w){
 p.box(0,.114,0,w,.241,.295,stone,M.STONE)
 p.box(0,.904,0,w,.113,.343,stone,M.STONE)
 if(!l){
  p.box(0,.561,0,w,.629,.126,0xbba88a,M.STONE)
  return
 }
 p.box(0,.827,0,w,.065,.254,ochre,M.STONE)
 const count=Math.round(w/.256)
 for(let i=0;i<count;i++){
  const x=w*((i+.5)/count-.5)
  if(l===1){p.pole(x,0,.231,.567,.074,stone,M.STONE,.071,5);continue}
  p.box(x,.264,0,.182,.085,.182,ochre,M.STONE)
  p.pole(x,0,.298,.125,.063,stone,M.STONE,.098,7)
  p.pole(x,0,.423,.163,.098,stone,M.STONE,.048,7)
  p.pole(x,0,.586,.173,.048,stone,M.STONE,.064,7)
  p.box(x,.758,0,.166,.074,.166,stone,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l */
function terrace(f,l){
 // The low solid cheeks flank the stair. Their flat caps repeat on the
 // run of turned limestone balusters facing the lawn.
 f.box(mid,level*.5-.021,landing*.5,throat+.034,level-.041,landing,plaster,M.STUCCO)
 f.box(mid,level-.042,.061+landing*.5,throat+.032,.101,landing-.016,ochre,M.STONE)
 const start=mid+throat/2+.337,end=5.212
 f.box((end+start)/2,level*.5-.023,balustrade/2,end-start,level-.053,balustrade,plaster,M.STUCCO)
 f.box((end+start)/2,level-.058,balustrade/2,end-start+.02,.121,balustrade+.046,stone,M.STONE)
 for(const s of [-1,1]){
  const x=mid+s*(throat/2+.17)
  f.box(x,1.041,balustrade*.5,.333,2.014,balustrade,plaster,M.STUCCO)
  f.box(x,2.06,balustrade*.5,.383,.105,balustrade+.047,ochre,M.STONE)
  f.box(x,2.14,balustrade*.5,.392,.08,balustrade+.072,stone,M.STONE)
  for(let j=0;j<2;j++){
   const z=mouth-.157-j*run,y=.711+.316*j
   f.box(x,y/2,z,.309,y,run,plaster,M.STUCCO)
   f.box(x,y,z,.33,.071,run+.02,stone,M.STONE)
  }
 }
 for(const x of [2.878,end-.141]){
  f.box(x,1.669,balustrade,.309,.97,.316,stone,M.STONE)
  f.box(x,2.163,balustrade,.395,.086,.376,stone,M.STONE)
 }
 for(const [a,b] of [[start,2.729],[3.023,end-.292]])
  railing(f.sub((a+b)/2,balustrade,0,level),l,b-a)
 railing(f.sub(end-.141,1.272,pi/2,level),l,.953)
 if(l===2)for(let i=0;i<6;i++){
  // Blue ceramic risers alternate square field tiles and a white inset.
  const z=landing+.087+run*(i+1)+.01,y=level-(level-.144)*(i+.61)/6
  f.front(mid,y,z,throat-.013,.107,porcelain,M.TILE)
  for(let j=-5;j<=5;j++){
   const x=mid+j*.134
   f.front(x,y,z+.006,.056,.06,stone,M.STONE)
   f.front(x,y,z+.011,.032,.035,j%2?porcelain:0xb38747)
   if(j<5)f.front(x+.067,y,z+.008,.009,.107,0xefe3ca)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function arcade(f,l){
 const z=.247,spring=2.746
 const bays=[[mid,1.54],[1.782,1.508]]
 let a=-1.086
 for(const [x,w] of bays){
  const b=x-w/2
  f.box((a+b)/2,2.503,.124,b-a,2.922,.246,plaster,M.STUCCO)
  vault(f,x,spring,z,w,1.241,.247,plaster,l===2?23:12)
  if(l){
   archedMoulding(f,x,spring,z+.066,w/2,.073,.083,stone,l)
   for(const s of [-1,1]){
    const u=x+s*(w/2+.036)
    f.box(u,(level+spring)/2,z+.027,.073,spring-level,.079,stone,M.STONE)
    f.box(u,spring-.061,z+.042,.11,.122,.098,stone,M.STONE)
   }
  }
  a=x+w/2
 }
 f.box(2.646,2.522,.121,.22,2.91,.248,plaster,M.STUCCO)
 f.box(.834,3.948,.121,3.903,.188,.276,plaster,M.STUCCO)
 sash(f,mid,5.167,.022,1.357,1.372,2,ochre,l,1,0x768481)
 if(l)for(let i=0;i<14;i++)
  f.front(mid,4.583+i*.092,.118,1.316,.021,0x8c8c80,M.PLANK)
 {
  const q=f,x=2.021
  q.arch(x,4.685,.028,.701,1.343,wood,M.PLANK)
  q.arch(x,4.76,.041,.58,1.189,0x718080,M.WINDOW)
  if(l){
   archedMoulding(q,x,5.685,.094,.352,.057,.073,ochre,l)
   q.box(x,4.651,.103,.913,.116,.214,stone,M.STONE)
   q.box(x,5.299,.083,.032,1.095,.048,wood,M.PLANK)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function southWing(f,l){
 const q=f.sub(5.967,.804,-.02013)
 for(let j=-1;j<=1;j++){
  const x=j*.988
  q.arch(x,4.387,.038,.793,1.577,wood,M.PLANK)
  q.arch(x,4.463,.061,.675,1.425,0x667573,M.WINDOW)
  if(l){
   q.box(x,5.147,.088,.033,1.393,.041,wood,M.PLANK)
   q.box(x,5.512,.094,.706,.049,.039,wood,M.PLANK)
   archedMoulding(q,x,5.563,.117,.397,.068,.087,stone,l)
  }
 }
 q.box(0,4.311,.166,3.45,.147,.438,stone,M.STONE)
 q.box(0,4.176,.09,3.183,.147,.263,ochre,M.STONE)
 if(l){
  for(let i=-2;i<=2;i++)q.box(i*.707,4.077,.118,.12,.258,.226,stone,M.STONE)
  q.box(0,4.639,.329,3.285,.045,.043,iron,M.IRON)
  for(let j=-10;j<=10;j++)q.box(.159*j,4.501,.329,.022,.237,.021,iron,M.IRON)
 }
 const p=q.sub(.709,0)
 sash(p,0,2.185,.035,1.844,1.813,2,wood,l,2,0x75837b)
 fan(p,l,0,3.118,1.844,.48,wood,3)
 // The high south wall follows the low private lane. The inset above
 // the rear wing terminates the row of upstairs windows.
 const side=f.sub(8.2,.76,-1.60372)
 for(const x of [2.861,6.077,8.751,11.578,13.963])
  sash(side,x,5.199,.027,.868,1.382,1,ochre,l,1,0x6e7f7e)
 if(l)for(const [u,v] of [[-2.831,.068],[8.168,.849]]){
  f.pipe([u,.156,v],[u,6.495,v],.051,0xb09274,M.METAL,.048,7)
  for(const y of [.39,2.535,4.553,6.307])f.box(u,y,v,.133,.041,.146,ochre,M.METAL)
 }
}

const startCourt=mouth-.071,endCourt=8.546
/** @param {number} z */
function curve(z){
 const t=Math.min(1,Math.max(0,(z-startCourt)/(endCourt-startCourt)))
 return .785-3.095*t*t*(3-2*t)
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function garden(f,l,r){
 // The pavers flare to meet the bottom tread and return in an S along
 // the lawn, leaving room for a tree in the narrow part by the walk.
 const n=19
 for(let i=0;i<n;i++){
  const a=startCourt+(endCourt-startCourt)*i/n,b=startCourt+(endCourt-startCourt)*(i+1)/n
  const u=curve(a),v=curve(b)
  f.b.quad(f.p(-3.065,.144,a),f.p(-3.065,.144,b),f.p(v,.144,b),f.p(u,.144,a),
   court,M.AGGREGATE,[0,1,0])
  if(l)f.beam([u,.142,a],[v,.142,b],.042,.081,ochre,M.STONE)
 }
 gardenTree(f,stem[0],stem[1],4.838,1.656,0x8d984a,50934,l)
 for(const [x,z,h] of [[-2.016,1.311,2.465],[-1.671,1.78,1.267],
                      [1.687,3.456,2.648],[2.18,3.067,1.46],[6.793,2.829,3.345]]){
  palmCluster(f.sub(x,z),l,h,1523+Math.round(125*x))
 }
 if(!l)return
 // The clipped shrubs grow from a slim bed where the separate
 // drives branch off their common ramp.
 const strip=f.sub(-5.292,7.271,-pi/2+.04)
 strip.flat(0,.157,0,10.139,.612,0x70513c,M.SOIL)
 for(const side of [-1,1])strip.box(0,.154,.307*side,10.176,.051,.054,0xbba488,M.STONE)
 for(let i=0;i<9;i++){
  const z=2.855+i*1.118,x=-5.292+.04*(z-7.271)
  bush(f,x,.15,z,.38,r.b(.649,1.105),r.pick([0x8a753c,0x958242,0x97442d]),r,l)
 }
 f.flat(3.124,.119,2.475,4.17,1.083,0x755940,M.SOIL)
 f.flat(6.753,.116,1.78,3.097,1.631,0x73563c,M.SOIL)
 for(let i=0;i<17;i++){
  const x=1.314+i*.438
  bush(f,x,.105,x<5?2.49:1.843,.464,r.b(.491,.877),r.pick([0x5a7029,0x464f21]),r,l)
 }
 for(let i=0;i<36;i++){
  const a=pi*i/18
  tuft(f,stem[0]+.681*Math.sin(a),.089,stem[1]+.711*Math.cos(a),.57,r.b(.149,.284),0x9c9e54,r)
 }
}

// Roll the exposed ends down over the fascia on the three faces of
// the stepped eave. The top of each cap runs back into the fitted hip.
/** @param {Frame} f @param {Detail} l */
function barrelEnds(f,l){
 if(!l)return
 for(const [x,z,X,Z] of [[-3.19,.32,2.74,.32],[2.74,.32,3.60,1.17],[3.60,1.17,8.53,1.07]]){
  const q=f.sub(x,z,Math.atan2(Z-z,X-x)),length=Math.hypot(X-x,Z-z)
  const count=Math.round(length/.218),pitch=length/count
  q.beam([0,6.59,.082],[length,6.59,.082],.095,.116,0x904930,M.STUCCO)
  if(l<2)continue
  for(let i=0;i<count;i++){
   const u=(i+.5)*pitch,lip=.184+.009*Math.sin(i*8.15)
   const c=tint(tile,1.032+.141*Math.sin(3.52*i+x))
   q.arch(u,6.558,lip-.014,.157,.089,0x522b24,M.STUCCO,5)
   q.ring(u,6.574,lip,.076,.062,.021,c,M.STUCCO,6)
   /** @param {number} a @param {number} t */
   const rim=(a,t)=>q.p(u+.097*Math.cos(a),6.574+.083*Math.sin(a)+t*.135,lip-.411*t)
   for(let j=0;j<6;j++){
    const a=pi*j/6,b=pi*(j+1)/6
    q.b.quad(rim(a,0),rim(b,0),rim(b,1),rim(a,1),c,M.STUCCO)
   }
  }
 }
}

/** @type {PorchDetail} */
function front(frame,o,l,nav,r){
 if(nav){
  const {f}=frame
  nav.rect(sedan(f),0,0,specs[3][0]-.113,specs[3][1]-.066,.065)
  nav.rect(f.sub(-5.292,7.271,-pi/2+.04),0,0,10.07,.534,.04)
  nav.post(f,stem[0],stem[1],.098)
  nav.post(f,1.69,3.414,.142)
  nav.rect(f,3.064,.918,4.413,2.203,.058)
  nav.rect(f,.811,-.703,.146,1.737,.021)
  nav.rect(f,-1.059,mouth/2,.326,mouth,.051)
  nav.rect(f,mid+throat/2+.17,mouth/2,.332,mouth,.051)
  registerYard(nav,f,[-3.065,startCourt,.883,endCourt],(x,z)=>x<=curve(z)?.144:null)
  return
 }
 if(!('rear' in frame))return
 barrelEnds(frame.f,l)
 terrace(frame.f,l)
 arcade(frame.f,l)
 entry(frame.rear.sub(mid,0),l,level,wood,ochre,.991,2.261,3)
 sash(frame.rear,1.719,2.316,.031,1.269,1.928,2,wood,l,2,0x606e6a)
 porchLight(frame.rear,l,.776,2.77)
 southWing(frame.f,l)
 garden(frame.f,l,r)
}
