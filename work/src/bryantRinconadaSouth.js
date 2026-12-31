// The tall shingled house opposite Santa Rita and the small
// Mediterranean behind the tile bay, including its detached garage.
import {M,tint} from './palette.js'
import {W,E,N,S,both,rect,walls,hipZ,hipX,gableX,shed,chimney} from './bryantNeighborsRoof.js'
import {entry,lights,garage,reveal,balustrade,porchLight,number,cream,white,fan,vent,drain} from './bryantNeighborsTrim.js'
import {strip,ribbon,slab,stoop,row,loam,brick} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {cart} from './eastHomeParts.js'
import {parked,rolls} from './bryantApproachTile.js'

const moss=0x83805b,claret=0x754032,fern=0x49602b
const board={color:moss,material:M.SHAKE,roof:0x916d53,trim:cream,skirt:.389,foundation:0xaa9e83}

// The main roof breaks to a short hip high above the bargeboards.
// The continuous shed dormer then covers the middle of its east slope.
function clippedRoof(f,l){
 const x=146.346,X=158.377,z=2213.681,Z=2227.254,c=(x+X)/2
 const y=3.178,Y=8.967,run=3.442,k=5.712,span=(X-x)*.5*(Y-k)/(Y-y)
 const ridgeA=[c,Y,z+run],ridgeB=[c,Y,Z-run]
 function cover(...points){
  const v=points.map(p=>f.p(...p))
  const along=points[0][0]===points[1][0]
  const uv=points.map(([x,y,z])=>[(along?z:x)*.368,(along?y*1.443:y*1.451)*.368])
  const tri=(a,b,c)=>f.b.tri(v[a],v[b],v[c],board.roof,M.ROOF,null,[...uv[a],...uv[b],...uv[c]])
  tri(0,1,2)
  if(points.length===4)tri(2,3,0)
  const h=v.reverse().map(([x,y,z])=>[x,y-.146,z])
  if(points.length===3)f.b.tri(...h,0x8d775f,M.PLANK)
  else f.b.quad(...h,0x8d775f,M.PLANK)
 }
 cover([x,y,z],[x,y,Z],[c-span,k,Z],[c-span,k,z])
 cover([c-span,k,z],[c-span,k,Z],ridgeB,ridgeA)
 cover([X,y,Z],[X,y,z],[c+span,k,z],[c+span,k,Z])
 cover([c+span,k,Z],[c+span,k,z],ridgeA,ridgeB)
 cover([c+span,k,z],[c-span,k,z],ridgeA)
 cover([c-span,k,Z],[c+span,k,Z],ridgeB)
 f.beam(ridgeA,ridgeB,.085,.147,0x9c7a58,M.ROOF)
 for(const s of both){
  const D=s>0?Z:z,peak=s>0?ridgeB:ridgeA
  const wall=s>0?2226.811:2214.099,q=f.sub(c,wall,s>0?S:N)
  const side=s>0?X:x
  f.box(side,y-.062,(z+Z)/2,.109,.196,Z-z,cream,M.PLANK)
  if(l)f.box(side+s*.049,y-.021,(z+Z)/2,.102,.083,Z-z,0xb1a98e,M.METAL)
  const R=5.202,H=k-.125+.384*(Y-k)/run
  const b=span-.392,lower=3.397
  q.front(0,(lower+H)/2,0,2*b,H-lower,moss,M.SHAKE)
  for(const t of both){
   const x=t*b
   q.b.tri(q.p(x,lower,0),q.p(t*R,lower,0),q.p(x,H,0),moss,M.SHAKE,[-q.v,0,q.u])
   f.beam([c+t*span,k,D],peak,.063,.125,0x9f7659,M.ROOF)
   f.beam([c+t*span,k-.083,D],[t>0?X:146.346,y-.083,D],.158,.111,cream,M.PLANK)
  }
  f.box(c,k-.082,D,span*2+.074,.171,.126,cream,M.PLANK)
  for(const u of both)lights(q,l,u*1.28,4.686,1.337,1.236,2,2,cream)
 }
 const dormer=f.sub(157.961,2220.335,E)
 shed(dormer,l,board,11.208,3.388,5.721,6.823)
 dormer.front(0,4.561,-.36,10.557,2.274,moss,M.SHAKE)
 for(const s of both){
  const side=f.sub(156.049,2220.335+s*5.276,s>0?S:N)
  const material=s>0?[[1.562,5.721],[-1.562,6.693]]:[[1.562,6.693],[-1.562,5.721]]
  side.b.quad(side.p(-1.562,3.547,0),side.p(1.562,3.547,0),
   side.p(...material[0],0),side.p(...material[1],0),moss,M.SHAKE)
  dormer.box(s*5.254,4.632,-.323,.106,1.991,.103,cream,M.PLANK)
 }
 for(const u of [-3.082,-.799,1.664,3.688])lights(dormer.sub(0,-.355),l,u,4.752,1.442,1.192,2,2,cream)
 chimney(f,l,152.144,2216.738,.88,.724,10.06,moss,M.STUCCO,6.091)
 chimney(f,l,152.087,2224.045,.849,.706,10.012,moss,M.STUCCO,6.289)
}

function screen(q,l){
 // Two leaves meet on a shallow crown with four black strap hinges.
 q.box(0,.963,-.035,1.718,1.598,.128,0xc5c4ae,M.PLANK)
 const n=l===2?22:12
 for(let j=0;j<n;j++){
  const t=(j+.5)/n-.5,h=1.886-.645*t*t
  q.box(1.732*t,.152+h*.5,.044,1.732/n-.006,h,.077,cream,M.PLANK,31)
 }
 for(const s of both){
  q.box(s*.951,.966,0,.154,1.673,.161,cream,M.PLANK)
  q.box(s*.951,1.841,0,.203,.09,.201,white,M.PLANK)
  q.box(s*.061,1.317,.108,.026,.246,.041,0x595145,M.IRON)
  if(l)for(const h of [.373,1.474]){
   q.box(s*.633,h,.094,.456,.041,.023,0x584439,M.IRON)
   if(l===2)q.ball(s*.449,h,.111,.038,0x584439,M.IRON,.046,.019,5)
  }
 }
 number(q,l,-.478,1.76,2090)
}

function garageHip(f,l){
 const low=2.054,high=4.357,cap=2.787,Z=2209.268,x=148.104,X=157.412
 const r=[154.883,high,Z],u=[x,high,Z]
 const mono=0x9f8164,slope=3.349*(high-cap)/(high-low)
 const tri=(a,b,c)=>{
  f.b.tri(a,b,c,mono,M.ROOF,null,[a[0]*.372,a[1]*.649,b[0]*.372,b[1]*.649,c[0]*.372,c[1]*.649])
  f.b.tri(...[a,c,b].map(([x,y,z])=>[x,y-.133,z]),0xa58e73,M.PLANK)
 }
 for(const t of both){
  const a=[x,low,Z+t*3.349],b=[X,low,Z+t*3.349],c=[X,cap,Z+t*slope]
  for(const edge of [[a,b],[b,c],[c,r]])tri(u,...(t===1?edge:edge.reverse()))
  const under=v=>[v[0],v[1]-.083,v[2]]
  f.beam(under(a),under(b),.173,.129,cream,M.PLANK)
  f.beam(under(b),under(c),.169,.145,cream,M.PLANK)
  f.beam(r,c,.072,.147,0xa18668,M.ROOF)
  f.beam(under(a),under(u),.178,.136,cream,M.PLANK)
  if(l)f.beam(a,b,.071,.156,0xb59f81,M.METAL)
 }
 // Front plate is lifted above the side eaves to clear the garage door.
 const p=[X,cap,Z+slope],v=[X,cap,Z-slope]
 f.b.tri(p,v,r,mono,M.ROOF,null,[0,0,slope*.742,0,slope*.371,1.101])
 f.b.tri(...[p,r,v].map(([x,y,z])=>[x,y-.133,z]),0x987d69,M.PLANK)
 f.beam(r,u,.068,.119,0x9b8069,M.ROOF)
 f.box(X,cap-.089,Z,.124,.178,slope*2+.134,cream,M.PLANK)
 f.box(157.125,cap-.162,Z,.503,.162,4.916,moss,M.SHAKE)
 const back=f.sub(148.412,Z,W)
 back.b.tri(back.p(-2.638,2.412,0),back.p(2.638,2.412,0),back.p(0,4.235,0),moss,M.STUCCO)
}

// Spare wheel on the back of the white utility vehicle, visible
// straight ahead on the westbound approach along Santa Rita.
function wheelCover(f,l){
 const q=f.sub(161.842,2207.913,E)
 q.pipe([0,1.094,-.244],[0,1.094,.102],.414,0x323438,M.MATTE,.417,l?22:9)
 q.pipe([0,1.094,.088],[0,1.094,.146],.417,0x586578,M.FABRIC,.369,l?22:9)
 if(!l)return
 q.disk(0,1.094,.153,.333,.333,0xb2bac7,M.FABRIC,21)
 q.disk(.019,1.113,.155,.103,.103,0x677286,M.FABRIC,15)
 for(let j=0;j<8;j++)q.disk(.261*Math.cos(j*.7854),1.094+.261*Math.sin(j*.7854),.156,.018,.021,0x67738b,M.FABRIC,6)
}
const driveCarts=[[164.37,2212.253,0x343a33,.89],[164.372,2214.067,0x455a3a,1.013]]
export const tall=property({
 id:47915,extent:[146.254,2205.489,162.274,2237.663],siding:board,
 plan:[157.362,2226.811,157.362,2214.099,156.891,2214.099,156.891,2206.446,148.422,2206.446,
  148.422,2211.853,154.367,2211.853,154.367,2214.099,147.146,2214.099,147.146,2226.811],
 top:[4.087,3.397,2.581,2.378,2.528,2.544,2.672,3.397,3.872,3.397],
 grounds:[
  strip(146.296,2205.523,162.184,2236.493,loam,M.SOIL,.113),
  strip(148.024,2226.667,160.704,2235.817,0x859340,M.GRASS,.119),
  drive(false,156.842,2209.097,4.437,0xae9c88,M.AGGREGATE),
  strip(160.975,2220.426,162.382,2222.546,0xae674e,M.BRICKWALK,.151),
  strip(157.339,2220.651,161.201,2222.328,brick,M.BRICKWALK,.15),
  ...stoop(157.361,2221.486,E,2.249,.936,.436,1.739,.278,0xb79472,M.BRICKWALK,.15)
 ],
 fences:[
  [147.243,2205.758,156.87,2205.758,1.641,'cedar',0x987450],
  [156.962,2205.935,161.693,2205.935,1.257,'clipped',0x69742e,.902],
  [157.006,2212.844,161.504,2212.844,1.625,'clipped',0x44632b,.849],
  [161.196,2212.974,161.196,2220.556,1.86,'clipped',0x364f2a,1.122],
  [161.19,2222.416,161.19,2235.788,1.687,'clipped',0x46632b,1.21],
  [161.183,2220.546,161.183,2222.432,1.471,'cedar',0xc5c2b1,.091],
  [161.19,2235.714,146.648,2235.714,1.728,'clipped',0x53612c,1.24],
  [146.523,2235.652,146.523,2226.247,1.741,'cedar',0x886342]
 ],
 beds:[
  ...row(147.346,2236.842,160.213,2236.943,11,.773,.765,fern),
  ...row(147.643,2227.447,156.455,2227.447,7,.843,1.46,fern),
  ...row(158.115,2214.478,158.115,2219.921,5,.757,1.071),
  ...row(158.067,2222.943,158.067,2226.958,5,.817,1.177),
  ...row(159.926,2222.987,159.871,2231.488,5,.957,2.229,0x66723e),
  [160.242,2223.554,1.471,2.825,0x777e54],[160.814,2219.338,1.466,2.797,0x687644],
  [160.271,2216.067,1.392,2.492,0x5c6831],[160.63,2230.025,1.472,2.645,0x657530],
  ...row(161.83,2213.244,161.914,2220.29,11,-.523,.365,0x65823c),
  ...row(161.817,2222.612,161.817,2235.719,18,-.524,.413,0x66833d),
  [161.387,2206.193,.454,.831],[160.378,2212.135,.674,1.522]
 ],
 posts:driveCarts.map(([x,z])=>[x,z,.337]),
 ...parked([159.507,2207.913,N,4,0xe6e9e6,.146]),
 build(f,l){
  clippedRoof(f,l)
  wheelCover(f,l)
  for(const [x,z,c,h]of driveCarts)cart(f.sub(x,z,E,-.019),l,c,h)
  if(l)for(const z of [2213.142,2215.721,2216.637,2218.879,2219.943,
   2220.718,2223.127,2224.171,2224.542,2224.948,2225.431,2226.562,2228.206,
   2229.874,2232.062,2233.069,2233.652,2234.451,2235.131]){
   const p=Math.sin(z*5.01)
   const u=Math.cos(z*4.517)
   bunch(f,l,164.35+.184*p,z,.546-.127*u,.414+.134*p,tint(0x59612c,.978+.156*u))
   if(u<.76)bunch(f,l,164.397-.197*p,z-.529,.376+.062*p,.257+.066*u,tint(0x695939,1-.113*p))
  }
  garageHip(f,l)
  hipZ(f,l,board,154.043,2211.583,157.24,2214.921,2.602,3.217)
  // The edge over the garage is raised above the adjacent side eaves.
  // Soffit, casing and horizontal panels have independent elevations.
  const garageQ=f.sub(156.891,2209.097,E)
  garageQ.box(0,2.567,.328,5.107,.132,.448,cream,M.PLANK)
  garage(garageQ,l,4.589,2.164,0xd3c9ae,cream,0,true)
  const q=f.sub(157.362,2221.486,E)
  entry(q,l,.436,claret,cream,1.203,2.179)
  fan(q,l,0,2.681,1.336,.358,cream,4)
  for(const u of both)porchLight(q,l,u*1.131,2.104)
  for(const z of [2215.768,2218.447,2224.762])lights(f.sub(157.362,z,E),l,0,1.896,1.738,1.512,2,2,cream)
  for(const z of [2215.428,2218.373,2221.029,2224.849])lights(f.sub(147.146,z,W),l,0,1.869,1.381,1.367,2,2,cream)
  for(const angle of [S,N])for(const x of [149.241,152.151,154.556])
   lights(f.sub(x,angle===S?2226.811:2214.099,angle),l,0,1.764,1.411,1.413,2,2,cream)
  const gate=f.sub(161.337,2221.486,E)
  screen(gate,l)
  if(l)for(const s of both)drain(q,l,s*6.231+1.025,3.072,0xa59a7e)
 }
})

// The low faceted bay projects beyond the square upper floor, below a
// separate ring of clay tile. The narrow drive runs under the arbor.
const shell=0xe0d0b3,walnut=0x654339,chain=0x392f2a
const ivory={color:shell,trim:0x69473b,roof:0xad5b43,finish:M.TILE}
const right=155.642,left=145.579,front=2196.47,bay=2199.597
function kitchenBay(f,l){
 const q=f.sub(right,bay,E)
 const ring=[[-2.092,0],[-1.268,.845],[1.268,.845],[2.092,0]],eave=3.119
 const p=ring.map(([u,v])=>[u*1.162,eave,v*1.372+.112])
 const peak=[0,3.688,-.555]
 for(let j=0;j+1<ring.length;j++){
  const [a,v]=ring[j],[b,V]=ring[j+1],pitch=Math.atan2(V-v,b-a)
  const r=q.sub((a+b)*.5,(V+v)*.5,pitch),w=Math.hypot(b-a,V-v)
  r.front(0,1.641,0,w,3.064,shell,M.STUCCO)
  if(j===1)for(const s of both)lights(r,l,s*.533,1.867,.813,1.47,1,2,cream)
  else lights(r,l,0,1.867,.653,1.47,1,2,cream)
  r.box(0,.889,.138,w*.934,.355,.273,0xb78d6a,M.STUCCO,31)
  r.box(0,1.094,.162,w*.997,.089,.317,0xc39373,M.STUCCO)
  const A=p[j],B=p[j+1],span=Math.hypot(B[2]-A[2],B[0]-A[0])
  q.b.tri(q.p(...A),q.p(...B),q.p(...peak),0xb26649,M.TILE,null,[0,0,span/2.117,0,span*.242,.675])
  q.b.tri(q.p(...B),q.p(...A),q.p(...peak),walnut,M.PLANK)
  const lip=q.sub((A[0]+B[0])/2,(A[2]+B[2])/2,Math.atan2(B[2]-A[2],B[0]-A[0]))
  lip.box(0,3.031,0,span+.018,.165,.123,walnut,M.PLANK)
  rolls(lip,l,ivory,span,eave)
 }
 for(const a of p)q.pipe(a,peak,.092,0xc07458,M.TILE,.087,7,false)
}
function trellis(q,l){
 const g=q.sub(0,.921)
 g.box(0,3.029,-.462,2.528,.17,.927,0x947251,M.PLANK)
 balustrade(g,l,2.482,3.106,4.047,chain,.054,true)
 for(const t of both){
  balustrade(g.sub(t*1.223,-.47,W),l,.947,3.107,4.047,chain,.051,true)
  g.box(t*1.224,3.586,0,.063,1.037,.063,chain,M.IRON)
  if(l){
   g.beam([t*.852,2.374,-.865],[t*.852,2.957,-.094],.068,.076,chain,M.IRON)
   g.ball(t*1.224,4.136,0,.048,chain,M.IRON,.071,.048)
  }
 }
 // A twisted trunk emerges on the north end, then trails off the rail.
 for(let j=0;j<3;j++){
  const x=1.213+j*.06
  const fork=[x-j*.091,1.768,-.151+j*.034]
  g.pipe([1.187,.142,-.463],fork,.042,0x67553d,M.BARK,.033,5,false)
  g.pipe(fork,[x,3.483,-.059],.034,0x685333,M.BARK,.022,5,false)
 }
 if(!l)return
 for(let i=0;i<32;i++){
  const x=1.419-i*.079,y=3.814+.145*Math.sin(.283*i)
  const c=tint(i%7===0?0x787341:fern,.953+.019*(i%8))
  const wave=.061*Math.sin(i*4.329)
  g.b.spray(g.p(x,y,.027+wave),q.a,-.571,.544,.412,i%5-2,c,M.SHRUB,[-q.v,0,q.u],.94,i%2)
  if(i%3===1){
   const d=.327+.163*Math.sin(1.651*i)
   g.b.spray(g.p(x,y-.113,.126),q.a,.131,.325,.479,wave*4,0x5b7534,M.LEAF,[-q.v,0,q.u],.92,i%2)
   g.pipe([x,y,.11],[x+wave,y-d,.15],.017,0x664c34,M.BARK,.007,4,false)
   if(l===2)for(let j=0;j<5;j++){
    const h=(j+.5)/5
    g.b.spray(g.p(x+wave*h,y-d*h,.181),q.a+j*.371,.274,.196-.098*h,.195,-.217,c,M.LEAF,
     [-q.v,0,q.u],.934,j%2)
   }
  }
 }
}
function leanTo(f,l){
 // The open arch to the north is in line with the carriage drive.
 const q=f.sub(155.369,2192.585,E)
 for(const u of both){
  q.box(u*1.489,1.551,-.146,.285,2.931,.318,shell,M.STUCCO,15)
  q.box(u*1.489,2.616,-.146,.354,.109,.397,0xccb699,M.STUCCO)
 }
 reveal(q,l,2.699,2.428,2.981,.292,shell,.324,0xc5b39e)
 shed(f.sub(153.992,2190.775,N),l,ivory,3.522,3.812,2.802,3.713)
}
function limewash(f,l){
 hipX(f,l,ivory,145.117,2194.01,156.381,2202.425,5.693,7.163,4.087,4.113)
 for(const [x,t]of [[156.381,E],[145.117,W]])rolls(f.sub(x,2198.218,t),l,ivory,8.389,5.693)
 for(const [z,t]of [[2194.01,N],[2202.425,S]])rolls(f.sub(150.749,z,t),l,ivory,11.213,5.693)
 shed(f.sub(141.968,2198.951,W),l,ivory,6.653,3.723,2.884,3.574)
 kitchenBay(f,l)
 const q=f.sub(right,front,E)
 entry(q,l,.398,0x573628,walnut,.924,1.991,3)
 fan(q,l,0,2.484,.998,.504,chain,3)
 for(const t of both)q.box(t*.577,1.481,.173,.055,2.193,.055,chain,M.IRON)
 q.box(0,.479,.171,1.095,.086,.082,walnut,M.PLANK)
 number(q,l,-.864,1.873,2070,chain)
 porchLight(q,l,.891,2.014,chain)
 const balcony=f.sub(right,2195.503,E)
 lights(balcony,l,0,4.106,.886,2.071,1,2,walnut)
 trellis(balcony,l)
 for(const t of both)lights(f.sub(right,bay,E),l,t*.633,4.419,.857,1.462,1,2,walnut)
 leanTo(f,l)
 for(const angle of [N,S]){
  const z=angle===N?2194.497:2201.957
  for(const x of [147.077,150.051,153.791]){
   const r=f.sub(x,z,angle)
   lights(r,l,0,4.355,1.282,1.488,2,2,walnut)
   if(angle===S||x<152)lights(r,l,0,1.722,1.299,1.469,2,2,walnut)
  }
 }
 for(const z of [2197.727,2200.193]){
  lights(f.sub(142.352,z,W),l,0,1.719,1.293,1.143,2,2,cream)
  lights(f.sub(left,z,W),l,0,4.657,1.327,1.062,2,2,walnut)
 }
 if(l)for(const z of [2194.908,2201.737])drain(f.sub(right,z,E),l,0,5.698,0x6d5545)
}

export const bayHouse=property({
 id:47905,extent:[139.587,2190.929,162.188,2205.492],siding:ivory,
 plan:[left,2194.497,left,2196.12,142.352,2196.12,142.352,2201.957,left,2201.957,
  right,2201.957,right,2194.497],
 top:[5.697,3.432,2.908,3.196,5.697,5.697,5.697],
 grounds:[
  strip(139.532,2190.913,162.131,2205.473,loam,M.SOIL,.113),
  strip(155.571,2193.837,162.184,2204.198,0x819747,M.GRASS,.119),
  drive(false,139.417,2192.354,2.913,0xbfb19d,M.AGGREGATE),
  strip(139.434,2193.618,143.633,2195.679,0xbfb19d,M.AGGREGATE,.145),
  ribbon(1.297,[155.601,front,157.11,front,157.795,2196.393,158.547,2196.089,
   159.785,2195.278,160.382,2194.991,161.139,2194.876,162.376,2194.844],
   0xbe7c5e,M.HERRINGBONE,.151),
  ...stoop(right,front,E,1.424,.658,.398,1.505,.307,brick,M.BRICKWALK,.151)
 ],
 beds:[
  ...row(140.795,2196.615,141.119,2201.447,5,.728,1.223,fern),
  ...row(144.576,2203.186,154.654,2203.892,8,1.384,1.597,fern),
  ...row(156.857,2204.335,161.442,2204.586,5,1.016,1.46,0x4a652e),
  [156.818,2203.744,1.921,2.27,0x39552d],[159.117,2204.033,1.076,1.989,0x905b6a],
  ...row(156.939,2198.227,156.994,2201.772,5,.673,1.013,0x694331),
  ...row(156.179,2193.939,156.194,2195.689,4,.546,.661,0x556929),
  ...row(156.793,2194.357,159.63,2194.29,4,-.429,.247,0x7a9346),
  [158.232,2201.915,.562,.492]
 ],
 posts:[[155.236,2191.096,.158],[155.236,2194.066,.158]],
 build:limewash,
 ...parked([159.113,2192.345,N,8,0xf1f1ec,.146])
})

export const tileGarage=property({
 id:47916,extent:[131.154,2190.829,139.586,2205.439],siding:ivory,
 plan:[132.719,2191.319,132.719,2197.277,137.964,2197.277,137.964,2195.954,139.51,2195.954,139.51,2191.319],
 top:[2.831,2.8,2.695,2.366,2.351,2.551],
 fences:[
  [131.126,2190.944,131.126,2204.741,1.565,'cedar',0x886243],
  [131.102,2204.741,146.669,2204.741,1.595,'cedar',0x967351]
 ],
 grounds:[strip(131.174,2190.941,139.537,2205.476,0x798742,M.GRASS,.118)],
 beds:[...row(132.154,2198.735,131.899,2204.822,6,.773,1.948),
  ...row(132.87,2204.22,139.219,2204.132,5,1.031,1.17)],
 build(f,l){
  shed(f.sub(137.896,2194.301,E),l,{...ivory,roof:0x928677,finish:M.ROOF},
   6.637,5.611,2.828,2.992)
  shed(f.sub(139.769,2193.563,E),l,ivory,5.418,2.258,2.262,2.968)
  rolls(f.sub(139.769,2193.563,E),l,ivory,5.38,2.262)
  garage(f.sub(139.51,2193.521,E),l,3.924,1.949,0xe3d7c6,walnut,5)
  lights(f.sub(135.042,2197.277,S),l,0,1.669,1.318,.784,2,2,walnut)
 }
})
