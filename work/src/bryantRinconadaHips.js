// The low house by the bend onto Rinconada. Two rows of clipped
// corners, faceted window bays and five intersecting shake roofs.
import {M,tint,sin,cos,rng} from './palette.js'
import {W,E,S,N,both,hipX,hipZ,chimney} from './bryantNeighborsRoof.js'
import {entry,lights,number,garage,drain,porchLight} from './bryantNeighborsTrim.js'
import {strip,row,stoop,loam,brick,grass,stone} from './bryantNeighborsYard.js'
import {drive,property} from './bryantRinconadaYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {lily} from './bryantRinconadaLily.js'
import {cart} from './eastHomeParts.js'

const almond=0xd6c6a5,walnut=0x514339,pearl=0xefe4cb
const cottage={color:almond,roof:0x645953,trim:walnut,finish:M.ROOF,skirt:.236,foundation:0x967d62}
const plan=[147.49,2066.97,147.49,2074.24,149.24,2074.24,150.38,2075.67,152.41,2076.58,
 152.41,2082.31,147.71,2082.31,147.71,2086.67,149.99,2086.67,149.99,2091.31,
 158.46,2091.31,158.46,2088.16,159.03,2087.42,159.03,2085.97,158.57,2085.26,
 158.57,2073.26,156.72,2073.26,156.72,2066.97]

function hips(f,l){
 hipZ(f,l,cottage,151.422,2072.856,159.061,2090.199,2.316,3.914,3.421,3.873)
 hipZ(f,l,cottage,150.067,2066.516,157.222,2078.326,2.213,3.723,4.061,2.594)
 hipX(f,l,cottage,146.978,2066.624,155.021,2076.895,2.138,3.455,3.013,2.267)
 hipX(f,l,cottage,146.973,2082.128,155.765,2087.332,2.237,3.312,2.726,2.135)
 hipX(f,l,cottage,149.446,2082.81,159.014,2091.915,2.286,4.326,4.396,4.454)
 // South-end projecting bay has a separate shallow hood just below
 // the eaves. Thin returns run over the angled window lights.
 const q=f.sub(159.041,2086.676,E)
 hipX(f,l,cottage,157.978,2085.085,159.314,2088.279,2.201,2.644,.532,.763)
 const corner=(x,z,X,Z)=>{
  const dx=X-x,dz=Z-z
  lights(f.sub((x+X)/2,(z+Z)/2,Math.atan2(dz,dx)),l,0,1.453,
   Math.hypot(dx,dz)-.198,1.176,1,3,walnut)
 }
 corner(158.46,2088.16,159.03,2087.42)
 corner(159.03,2085.97,158.57,2085.26)
 lights(q,l,0,1.453,1.252,1.176,2,3,walnut)
 q.box(0,.762,.095,1.557,.111,.207,walnut,M.PLANK)
 // The tall brick stack turns to face the middle of the street.
 chimney(f,l,158.494,2079.34,.633,1.039,4.204,0x90573d,M.BRICK,.162)
 if(l){
  for(const [x,z,y] of [[152.112,2068.087,2.754],[156.091,2075.323,3.267],[155.809,2089.347,3.193]]){
   f.pole(x,z,y,.477,.046,0x73665d,M.METAL,.046,7)
   f.pole(x,z,y+.395,.054,.088,0x857567,M.METAL,.093,8)
  }
 }
}

const carts=[[164.352,2074.028,0x2e3533,.864],[164.388,2075.151,0x415038,1.054],[164.386,2076.348,0x3f6083,1.015]]
function front(f,l){
 for(const z of [2068.448,2070.992])garage(f.sub(156.72,z,E),l,2.229,1.924,pearl,walnut,0,true)
 const q=f.sub(158.57,2083.131,E)
 entry(q,l,.298,0x512f26,walnut,.926,1.945)
 porchLight(q,l,-.834,1.881)
 number(q,l,-.828,1.538,1960,0x403527)
 lights(f.sub(156.72,2072.871,E),l,0,1.679,.411,.632,1,2,walnut)
 for(const z of [2074.821,2077.281,2081.033]){
  const bay=f.sub(158.57,z,E)
  if(z===2074.821){
   lights(bay,l,0,1.489,1.369,1.147,2,3,pearl,walnut)
   continue
  }
  // A short square bay and a second bay with a splayed face.
  const w=z===2077.281?1.753:1.986,v=.426
  bay.box(0,1.183,v/2,w,2.115,v,almond,M.STUCCO,61)
  bay.box(0,2.179,v/2,w+.248,.124,v+.283,walnut,M.PLANK)
  lights(bay.sub(0,v),l,0,1.457,w-.162,1.151,3,3,walnut)
  bay.box(0,.814,v+.043,w+.047,.078,.151,walnut,M.PLANK)
  if(l)for(const d of both)lights(bay.sub(d*w/2,v/2,d*E),l,0,1.464,.297,1.12,1,3,walnut)
 }
 lights(f.sub(158.46,2089.749,E),l,0,1.461,1.211,1.189,2,3,walnut,walnut)
 for(const x of [151.842,154.472,156.698])lights(f.sub(x,2091.31,S),l,0,1.417,1.385,1.19,2,2,walnut)
 for(const [x,z] of [[147.49,2072.134],[147.71,2084.457],[152.41,2079.322],[149.99,2089.831]]){
  lights(f.sub(x,z,W),l,0,1.483,1.593,1.114,2,2,pearl)
 }
 lights(f.sub(149.233,2066.97,N),l,0,1.673,1.738,.664,3,1,pearl)
 if(l){
  drain(f.sub(156.72,2066.97,E),l,-.061,2.177,walnut)
  drain(q,l,9.745,2.307,walnut)
  drain(f.sub(158.46,2091.31,E),l,.042,2.315,walnut)
 }
 for(const [x,z,c,h]of carts)cart(f.sub(x,z,E,-.016),l,c,h)
}

// The strelitzia foliage is visible above the southern return of the
// hedge even when the shallow roof itself is hidden behind it.
function fanLeaves(f,l,x,z,h){
 const R=rng(Math.round(z*12)),n=l===2?17:l?10:6
 for(let i=0;i<n;i++){
  const a=i*2.397+R.b(-.11,.12),reach=h*R.b(.209,.577),top=h*R.b(.655,1.052)
  const q=f.sub(x,z,a),stem=R.b(.043,.347),r=R.b(.091,.201),curl=R.b(.057,.349)
  const c=tint(0x577132,R.b(.694,1.181)),base=[stem,.116,0]
  q.pipe(base,[reach*.41,top*.641,0],.046,c,M.PLANK,.019,4,false)
  const p=(u,w)=>q.p(reach*u,top*(.624+.414*(u-.39)/.61)-curl*(u>.721?(u-.72)*4:0)+Math.abs(w)*r*.317,w*r)
  const left=p(.664,-1),right=p(.664,1),foot=p(.39,0),tip=p(1,0),mid=p(.657,0)
  for(const [u,v,s]of [[left,mid,foot],[mid,left,tip],[mid,right,foot],[right,mid,tip]]){
   q.b.tri(u,v,s,c,M.MATTE)
   q.b.tri(v,u,s,tint(c,.89),M.MATTE)
  }
 }
}

export const pairedDoors=property({
 id:47873,extent:[146.288,2065.915,162.29,2097.35],siding:cottage,plan,
 top:[2.313,2.441,2.491,2.513,2.589,2.366,2.493,2.404,2.398,2.423,2.368,2.339,2.273,2.333,2.387,2.332,2.306,2.296],
 grounds:[
  strip(146.314,2065.943,162.264,2097.36,loam,M.SOIL,.112),
  strip(159.631,2072.098,162.254,2090.265,grass,M.GRASS,.119),
  strip(149.253,2091.537,160.291,2095.165,0x829150,M.GRASS,.12),
  drive(false,156.717,2069.246,4.725,0xbfb6a4),
  strip(156.716,2067.196,158.692,2072.229,0xb8ac9b,M.AGGREGATE,.145),
  strip(158.526,2082.503,162.397,2083.727,brick,M.BRICKWALK,.149),
  strip(163.797,2082.391,164.934,2083.808,stone,M.AGGREGATE,.142),
  strip(163.845,2072.883,164.985,2079.662,0x875438,M.SOIL,.12),
  strip(163.81,2084.266,164.969,2088.399,0x895540,M.SOIL,.123),
  ...stoop(158.57,2083.131,E,1.681,.739,.298,1.247,.254,brick,M.BRICKWALK,.149)
 ],
 fences:[
  [146.298,2066.106,156.802,2066.106,1.606,'cedar',0x785333],
  [146.331,2066.094,146.334,2087.61,1.81,'cedar',0x81634d],
  [146.336,2091.019,146.339,2096.311,1.859,'cedar',0x80624b],
  [146.689,2095.872,161.378,2095.872,1.816,'clipped',0x586334,1.139],
  [161.284,2095.89,161.284,2090.884,1.851,'clipped',0x657237,1.149]
 ],
 beds:[
  ...row(146.761,2096.677,160.861,2096.852,18,.741,.672,0x516338),
  ...row(146.355,2095.43,146.696,2091.612,3,.763,2.767),
  ...row(151.762,2092.122,156.505,2092.113,5,.697,1.018),
  [159.331,2091.034,1.12,2.084,0x5b682f],
  [159.963,2093.475,1.437,1.925,0x5f6934],
  [149.102,2094.631,1.38,2.62,0x3c5e31],
  ...row(158.978,2073.151,160.095,2072.9,3,.596,1.179),
  ...row(159.292,2074.033,159.396,2079.694,7,.723,1.138,0x52623a),
  ...row(159.386,2080.266,159.612,2082.023,3,.678,1.139),
  ...row(159.681,2084.663,159.552,2089.279,5,.657,.924),
  ...row(160.132,2082.072,161.874,2082.072,4,.411,.307),
  ...row(160.146,2084.097,161.974,2084.123,4,.394,.322),
  [160.02,2073.627,.867,1.716,0x516936],[160.16,2081.521,.792,1.195,0x45632d],
  [164.061,2080.616,.673,.497],[164.258,2082.043,.387,.416],[164.467,2084.21,.337,.433],
  [164.37,2086.684,.421,.634,0x85422c],[164.443,2077.648,.553,.719],
  [149.243,2099.353,.477,.356,0x465d38],[155.892,2099.491,.384,.371,0x4f632d],
  [156.417,2099.711,.437,.272,0x63713c],[159.268,2099.419,.487,.351,0x526933]
 ],
 posts:carts.map(([x,z])=>[x,z,.324]),
 build(f,l){
  hips(f,l)
  front(f,l)
  fanLeaves(f,l,149.857,2092.748,3.226)
  fanLeaves(f,l,151.977,2093.551,2.716)
  fanLeaves(f,l,158.594,2092.159,2.463)
  const R=rng(274601)
  for(const [a,b,n]of [[148.381,152.2,8],[154.562,159.745,12]]){
   for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+R.b(.117,.86))/n,z=2099.514+R.b(-.224,.213)
    lily(f,l,x,z,R.b(.359,.607),R.b(.284,.618),tint(0x567335,R.b(.852,1.128)),i%4===0)
   }
  }
  if(l){
   for(let i=0;i<15;i++)bunch(f,l,160.101+sin(i)*.374,2072.75+i*.527,.491,.418-.066*cos(i),0x526734)
   for(let i=0;i<9;i++)bunch(f,l,164.329+sin(i)*.129,2091.01+i*.527,.565,.511+.095*cos(i),0x476732)
  }
 }
})
