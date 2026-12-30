// Emerson, beyond Lincoln to Kingsley. Hip roofs and the two deep
// dormers sit at very different heights on either side of this block.
import {M,pi,sin,cos,round,tint} from './palette.js'
import {Frame,edge} from './mesh.js'
import {dividedLight as light,doorLight,wood,fascia,squarePost} from './porchFrame.js'
import {ivy,spearFence} from './emersonWest.js'
import {sconce,downspout} from './woodwork.js'
import {chair} from './recess.js'
import {ridgeHip} from './eastHomeCharles.js'
import {bush,pots,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {clipped} from './lincolnDetails.js'
import {solarArray} from './emersonSouth.js'
import {redwoodHomes} from './emersonShingles.js'
import {spanish} from './emersonStucco.js'

const chalk=0xf3efe4,pale=0xe5ddca,midnight=0x31393a
const flax=0xb9a286,amber=0xaa8657,cement=0xa18f7e,red=0x8d4736
const cypress=0x334737,asphalt=0x635d5a,brown=0x67422f
export const kingsleyPlans={
 50429:{color:0xe1d6b6,trim:pale,base:.971,ceiling:3.674,side:M.STUCCO,shingles:asphalt,
  inset:[.156,3.201,1.284],step:[1.689,1.895,5,.353],plinth:M.BRICK,foundation:red,streetDrive:false,
  treads:0x904733,stepMaterial:M.BRICK,walk:0xb4a594,deck:0x8a5148,fit:frontSlope,detail:lavender},
 50650:{color:0x624939,trim:pale,side:M.SHAKE,shingles:0x625958,base:.862,ceiling:3.561,
  step:[1.483,2.176,5,.336],inset:[-5.919,2.894,2.189],deck:0x817161,walk:0xab9c86,
  skirt:0x735443,panes:3,treads:0x8e8679,fit:frontCraft,detail:darkPorch},
 50428:{color:0x8a533d,trim:chalk,side:M.SHAKE,shingles:0x6f6352,base:.747,ceiling:3.032,
  step:[-.152,2.747,4,.315],landing:1.987,walk:0xb9ac98,panes:3,skirt:0x654633,
  tree:[-10.75,919.25,-10.921,918.184],streetDrive:[-6.442,0],treads:0x796c5f,detail:fourSquare},
 ...redwoodHomes,
 50495:spanish
}

// Replace an extrapolated horizontal surface across the front at 1128.
// Local z runs toward the street. Build from the eave to the back in
// sections and recompute the side-wall profile in the same operation.
function frontSlope(row){
 const e=edge(row[4],1),f=new Frame(null,e.cx,e.cz,e.a)
 const [x,z]=row[10],q=new Frame(null,x,z,row[9][0]),V=[],P=[]
 const sections=[[.461,3.669],[-4.438,6.531],[-6.236,7.888],[-9.604,7.172],[-15.627,6.295]]
 const width=5.303
 for(const [v,h]of sections)for(let w of [-width,width]){
  let [X,,Z]=f.p(w,0,v)
  V.push(round(1000*(q.u*(X-x)+q.v*(Z-z))),round(1000*(q.u*(Z-z)-q.v*(X-x))),round(h*1000))
 }
 for(let j=0;j<sections.length-1;j++){
  const [a,b]=sections[j],[c,d]=sections[j+1],s=(d-b)/(c-a),k=j*2
  P.push([round(1000*s*sin(q.a-f.a)),round(1000*s*cos(f.a-q.a)),[k,k+1,k+3,k+2]])
 }
 const knot=(n,reverse)=>sections.slice(1,-1).map(([v,h])=>[round(100000*((reverse?n+v:-v)/n)),round(h*1000)])
 const H=3939,B=6343
 const sides=[[B,...knot(15.3,true).reverse().flat()],[H],[H,...knot(15.3,false).flat()],[B]]
 return [x,z,V,P,sides,[0,1,3,5,7,9,8,6,4,2]]
}
function frontCraft(row){
 const [x,z,p,planes,height,drip]=row[10],v=p.slice(),h=height.map(a=>a.slice())
 // A nearly level lid was fitted to the tree here. The main slope
 // reaches the exposed rafters over the porch.
 for(let i of [drip[4],drip[5]])v[3*i+2]=3758
 h[2]=[3862];h[3][0]=3862
 return [x,z,v,planes.map(([a,b,points])=>points.includes(drip[4])?[0,-325,points]:[a,b,points]),h,drip]
}

function boxwood(q,x,z,w,h,l,r,c=0x38562f,flower=0){
 const n=Math.ceil(w/.527)
 for(let i=0;i<n;i++)bush(q,x+w*((i+.5)/n-.5),.157,z+r.b(-.087,.092),r.b(.478,.583),r.b(.837,1.102)*h,tint(c,r.b(.85,1.073)),r,l,flower)
}

function lavender({f,rear},o,l,nav,r){
 const x=1.689,trim=o.trim
 spearFence(f,-6.533,.592,6.677,1.039,chalk,l,nav)
 spearFence(f,2.759,5.331,6.677,1.039,chalk,l,nav)
 for(let s of [-1,1])spearFence(f.sub(x+s*1.093,6.672,-pi/2),0,1.544,0,1.039,chalk,l,nav)
 clipped(f,l,nav,[[-5.76,2.088,.153,2.088,1.434,1.133,0x3d5f34],[3.527,1.989,4.981,1.989,1.817,1.275,0x385432]])
 if(nav){nav.post(f,3.221,3.111,.074);return}
 const glass=0x788785
 // A pair of shutters and a four-light horizontal group on the left.
 light(f,-2.268,2.41,3.114,1.528,4,3,chalk,l,.037,glass)
 light(f,3.997,2.35,.812,1.662,1,1,chalk,l)
 for(const s of [-1,1]){
  const u=-2.268+1.887*s
  wood(f,u,2.398,.061,.446,1.687,.083,cypress)
  if(l===2)for(let j=-11;j<=11;j++)wood(f,u,2.398+.066*j,.112,.388,.036,.019,tint(cypress,1.34))
 }
 doorLight(rear,x,o.base,midnight,trim,l,0)
 for(let s of [-1,1])light(rear,x+s*.925,2.196,.341,1.675,1,-2,chalk,l)
 const entry=f.sub(x,.049)
 // Round the top of the recess, with a sunken square porch lantern.
 for(let i=0,n=18;i<n;i++){
  const pt=j=>[1.517*(j*2/n-1),3.157+.326*sin(j*pi/n)]
  let [a,y]=pt(i),[b,h]=pt(i+1)
  entry.b.quad(entry.p(a,y,0),entry.p(b,h,0),entry.p(b,3.637,0),entry.p(a,3.637,0),o.color,M.STUCCO)
  entry.b.quad(entry.p(a,y,-.246),entry.p(b,h,-.246),entry.p(b,h,0),entry.p(a,y,0),o.color,M.STUCCO)
 }
 entry.box(0,3.297,-.747,.259,.287,.262,amber,M.GLOW)
 entry.pole(0,-.747,3.421,.201,.022,midnight,M.METAL)
 for(let y of [3.148,3.45])entry.box(0,y,-.747,.349,.051,.338,midnight,M.METAL)
 if(l)for(let s of [-1,1])for(let t of [-1,1])wood(entry,s*.129,3.298,-.747+t*.124,.025,.306,.018,midnight)
 // White groups under the dark blue hipped hood.
 const cap=f.sub(-.167,-1.144)
 cap.box(0,5.37,-1.849,4.996,1.626,3.738,0x343c40,M.SHAKE)
 ridgeHip(cap.sub(0,.499),6.093,4.466,1.876,6.219,7.573,0x575453,pale,l)
 for(let x of [-1.021,1.021])light(cap,x,5.319,1.854,1.126,3,-2,chalk,l,.062)
 const stack=f.sub(-4.274,-3.533)
 stack.box(0,6.524,0,.919,3.715,.664,0x87513e,M.BRICK)
 stack.box(0,8.427,0,1.012,.177,.753,0x765145,M.BRICK)
 stack.box(0,8.583,0,1.112,.116,.842,cement,M.STONE)
 // The two strips at the back of the hip are legible from the lane.
 solarArray(f,[-4.288,6.479,-15.27],[1.046,0,0],[0,.23,1.601],8,2,l)
 if(!l)return
 for(let s of [-1,1]){
  downspout(f,s*4.763,.087,3.568,trim,l)
  for(let z of [-4.99,-9.366,-12.76]){
   const side=f.sub(s*4.839,z,-s*pi/2)
   light(side,0,4.911,1.447,1.189,2,3,trim,l)
  }
  pots(f,x+s*1.257,1.127,r,l,.874,0x9877c7)
 }
 boxwood(f,-3.119,3.472,4.398,1.487,l,r,0x507334,0xf6ead4)
 boxwood(f,4.109,3.929,2.048,1.251,l,r)
 // Tall, slender violet flower heads in front of the clipped hedge.
 for(let j=0;j<23;j++){
  const u=j<12?-5.847+.509*j:2.891+(j-12)*.226
  const z=r.b(5.314,6.551),size=r.b(.359,.738)
  tuft(f,u,.132,z,.645,size,0x627450,r)
  for(let k=0;k<(l===2?9:3);k++){
   let a=u+r.b(-.283,.267),v=z+r.b(-.245,.244),h=size+r.b(.274,.516)
   f.pipe([u,.178,z],[a,h,v],.008,0x667443,M.PLANK,.006,4,false)
   const shade=r.pick([0x9686be,0x776099,0x76669a])
   f.ball(a,h,v,.024,shade,M.MATTE,.077,.026,5)
   if(l===2&&k%2)f.ball(a+.018,h-.049,v,.021,tint(shade,1.176),M.MATTE,.032,.029,5)
  }
 }
 const lamp=f.sub(3.221,3.111)
 lamp.pole(0,0,.156,1.884,.039,0x3a3835,M.IRON,.033,9)
 lamp.pole(0,0,1.974,.447,.135,0xe3c799,M.GLOW,.206,6)
 lamp.pole(0,0,2.407,.196,.249,0x3a3835,M.IRON,.048,6)
 for(let j=0;j<6;j++){
  const u=lamp.sub(0,0,j*pi/3)
  u.pipe([.135,1.975,0],[.206,2.421,0],.014,midnight,M.IRON,.014,5)
 }
}

function darkPorch({f,rear},o,l,nav,r){
 clipped(f,l,nav,[[-7.199,2.586,-7.193,8.453,1.464,1.434,0x536d2d],[-6.841,8.271,-3.419,8.271,.844,1.216,0x4a6132]])
 if(nav)return
 const B=o.base
 doorLight(rear,1.513,B,0x40322a,0x9e9888,l,3)
 light(rear,-3.968,2.277,.948,1.511,1,3,chalk,l)
 light(rear,-1.667,2.737,1.153,.485,1,3,chalk,l)
 light(f,4.528,2.278,2.294,1.732,3,3,pale,l)
 const iron=0x514138
 f.box(-2.758,1.319,-.14,6.136,1.049,.343,0x594537,M.SHAKE)
 wood(f,-2.758,1.877,-.127,6.209,.102,.423,iron)
 f.box(-5.684,2.503,-.143,.422,1.608,.361,o.color,M.SHAKE)
 wood(f,0,3.408,.054,11.994,.256,.181,iron)
 for(let [u,s]of [[-5.514,1],[2.79,-1]]){
  f.beam([u,2.481,-.085],[u+s*.922,3.367,-.085],.221,.332,iron,M.PLANK)
  wood(f,u,2.563,-.061,.132,1.743,.251,iron)
 }
 // Low dormer and three undivided panes, just above the rafter tails.
 const cap=f.sub(.187,-2.317)
 cap.box(0,5.172,-1.486,4.847,1.437,3.074,0x4d3934,M.SHAKE)
 light(cap,0,5.211,3.982,.779,3,0,chalk,l,.073)
 ridgeHip(cap.sub(0,.356),5.735,3.702,1.818,5.967,6.754,asphalt,pale,l)
 solarArray(f,[-4.459,6.161,-15.098],[1.085,0,0],[0,.354,1.655],7,2,l)
 if(!l)return
 sconce(rear,.634,2.626,.141,l)
 for(let i=-9;i<=9;i++)wood(f,i*.634,3.508,.172,.084,.156,.921,pale)
 for(let i=-4;i<=4;i++)wood(cap,i*.597,5.817,.172,.096,.144,.726,pale)
 for(let s of [-1,1]){
  const end=f.sub(5.943*s,-7.915,-s*pi/2)
  for(let x of [-2.063,1.689])light(end,x,4.991,1.956,1.366,2,3,pale,l)
 }
 chair(rear.sub(-.633,.851,-.345,B+.031),brown,l,r)
 for(let x of [-5.261,-3.276,-1.226])pots(f,x,.421,r,l,.872,0xf6d977)
 boxwood(f,-3.611,1.191,5.768,1.072,l,r)
 for(let j=0;j<8;j++){
  const x=r.b(-6.371,-.648),z=r.b(2.794,6.596)
  bush(f,x,.157,z,.636,r.b(.487,1.617),0x4f7138,r,l,j%3?0:0xe3cea4)
 }
 ivy(f,4.749,.909,3.548,l,r)
 ivy(f,4.861,6.996,3.617,l,r,0x354720)
 if(l===2)for(let s of [-1,1])for(let i=0;i<7;i++)strapLeaves(f,1.507+s*r.b(1.486,1.876),.137,2.349+i*.941,.641,.71,0x697734,r)
}

function fourSquare({f},o,l,nav,r){
 const q=f.sub(-.152,0),B=o.base
 if(nav){nav.rect(q,0,.98,4.194,2.038);return}
 const white=0xf1e7c8,brick=0x904635
 // Continuous band between stories. Return it along the side walls.
 wood(f,0,3.077,.044,13.546,.152,.196,chalk)
 fascia(f,0,13.707,5.284,chalk,l)
 for(let s of [-1,1]){
  const w=s<0?10.388:10.6,end=f.sub(s*6.713,-w/2,-pi*s/2)
  wood(end,0,3.077,.052,w,.152,.196,chalk)
  for(let x of [-2.451,.41,3.797])light(end,x,4.234,1.484,1.467,2,3,pale,l)
  // The two high awning lights and the centre triplet are narrower.
  light(f,s*4.871,4.195,1.868,1.461,2,3,white,l)
  light(f,s*2.656,4.589,1.118,.532,1,0,white,l)
  for(let i=-1;i<=1;i++)light(f,s*4.072+i*1.087,1.802,.817,1.416,1,3,white,l)
  light(q,1.156*s,1.912,.565,1.184,1,-2,white,l)
 }
 light(q,0,4.074,2.279,1.373,3,3,white,l)
 doorLight(q,0,B,0xc1bb9b,chalk,l,2)
 q.box(0,B*.5,1.004,4.167,B,2.031,brick,M.BRICK)
 q.box(0,B-.031,1.04,4.336,.104,2.078,cement,M.STONE)
 q.box(0,3.133,1.119,4.958,.16,2.696,asphalt,M.ROOF)
 wood(q,0,3.041,1.106,4.973,.139,2.675,chalk)
 for(let s of [-1,1]){
  const x=1.8*s
  q.box(x,.838,1.842,.532,1.463,.499,brick,M.BRICK)
  q.box(x,1.524,1.842,.612,.105,.574,cement,M.STONE)
  squarePost(q,x,1.842,1.573,3.049,.198,chalk,l)
  wood(q,x,1.361,.905,.084,.091,1.634,pale)
  if(l)for(let i=0;i<9;i++)wood(q,x,1.036,.132+i*.172,.038,.581,.041,pale)
 }
 if(!l)return
 sconce(q,-.733,2.361,.179,l)
 for(let s of [-1,1]){
  downspout(f,s*6.612,.072,5.283,0x94725b,l)
  const x=s*3.281
  pots(f,x,1.271,r,l,.924,s>0?0xb34736:0xe9ceaf)
  boxwood(f,x+s*.778,.943,3.492,1.359,l,r,cypress,0xeae5d7)
  boxwood(f,x,2.27,2.157,1.356,l,r,cypress,0xe6c991)
  for(let i=0;i<7;i++){
   const u=.126+i*.586
   bush(f,s*1.944-.152,.141,3.532+u,.318,r.b(.41,.789),0x527137,r,l,i%2?0xc34837:0xf7cc91)
  }
  if(l===2)strapLeaves(f,s*1.993,.15,2.317,.986,1.714,0x799544,r)
 }
 for(let j=-1;j<=1;j++){
  wood(q,j*.778,3.536,.147,.673,.219,.268,flax)
  bush(q,j*.778,3.634,.132,.386,.246,0x406a38,r,l,0xb6514a)
 }
}
