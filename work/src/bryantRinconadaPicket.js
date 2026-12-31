// 1920 Bryant and its small detached garage. The north side of the
// property has a long brick drive continuous with the front walk.
import {M,tint} from './palette.js'
import {cart} from './eastHomeParts.js'
import {parked} from './bryantApproachTile.js'
import {E,W,N,S,both,walls,rect,hipX,hipZ,gableX,chimney,profileX} from './bryantNeighborsRoof.js'
import {garage,entry,lights,drain,number,porchLight,white} from './bryantNeighborsTrim.js'
import {strip,grass,row,loam,stoop,ribbon} from './bryantNeighborsYard.js'
import {property,drive} from './bryantRinconadaYard.js'
const trim=0xede7d8,color=0xc4c1ad,roof=0x594f47
const siding={color,material:M.CLAP,roof,trim,skirt:.405}
const plan=[142.961,2008.867,142.961,2013.872,143.88,2013.872,143.88,2018.883,
 153.689,2018.883,153.689,2015.248,154.478,2015.248,154.478,2013.663,
 153.83,2013.663,153.83,2010.221,154.716,2010.221,154.716,2008.851]
const top=[2.684,2.695,3.155,3.178,3.227,3.166,3.449,3.486,3.451,3.216,3.174,2.838]
function rooflines(f,l){
 // The ridge breaks into a truncated hip over each dormer. A steep
 // hipped cap with a north brick chimney stands above the crossing.
 const t={...siding,material:M.SHAKE}
 hipZ(f,l,t,143.743,2008.044,155.103,2019.693,2.499,7.89,5.928,5.569)
 hipZ(f,l,t,145.911,2008.681,152.049,2017.211,4.953,6.938,2.267,2.638)
 profileX(f,l,t,146.987,150.781,null,null,2008.941,2013.951,4.34,
  [[2008.92,5.15],[2010.973,6.824],[2013.345,6.949]])
 walls(f,rect(146.034,2009.077,151.718,2016.798),5.147,t,2.88)
 hipX(f,l,t,142.721,2011.275,151.026,2017.016,5.189,6.997,2.031,.628)
 profileX(f,l,t,144.042,148.688,null,null,2011.621,2016.861,4.023,
  [[2011.697,5.403],[2013.511,6.784],[2014.952,6.829],[2016.835,5.223]])
 walls(f,rect(142.968,2011.586,148.162,2016.411),5.249,t,2.636)
 hipZ(f,l,t,147.584,2012.862,151.82,2018.114,4.872,6.794,.57,.904)
 walls(f,rect(147.467,2014.779,151.647,2017.894),4.927,t,2.935)
 gableX(f,l,{...t,inset:.427,spring:4.76},149.201,2010.448,154.702,2014.754,4.411,6.525,null,154.284)
 walls(f,rect(150.559,2010.555,154.284,2014.523),4.925,t,2.571)
 hipX(f,l,t,149.923,2013.914,154.534,2017.683,4.677,5.903,.977,1.23)
 walls(f,rect(150.291,2014.292,154.086,2017.352),4.862,t,2.694)
 chimney(f,l,149.828,2008.927,.818,.803,7.674,0xddd5c4,M.STUCCO)
 hipX(f,l,t,141.786,2008.074,147.131,2013.041,2.442,3.161,2.306,1.443)
 hipX(f,l,t,149.104,2008.218,155.283,2011.25,2.598,3.387,1.463,1.412)
 hipX(f,l,t,150.779,2013.237,155.107,2016.067,3.316,3.703,.841,.871)
 hipX(f,l,t,150.044,2015.335,154.31,2019.437,2.866,3.997,.911,1.121)
}
const clover=2012.541
function casements(f,l){
 const q=f.sub(154.291,clover,E)
 lights(q,l,0,4.731,1.098,1.297,1,2,trim,0,0x364044)
 if(l){
  q.box(0,4.011,.12,1.281,.089,.278,white,M.PLANK)
  q.box(0,5.456,.087,1.209,.09,.194,white,M.PLANK)
 }
 // The box at the north end wraps a pair of narrow sash windows
 // around the corner above the dark blue car.
 const u=f.sub(154.655,2010.023,E)
 u.box(0,4.014,-.758,1.543,1.696,1.508,color,M.CLAP,47)
 hipX(f,l,siding,152.978,2009.037,154.917,2010.978,4.852,5.355,.371,.507)
 for(const y of [3.223,4.791])u.box(0,y,-.712,1.684,.114,1.579,trim,M.PLANK)
 for(const x of both)u.box(x*.732,4.013,.044,.111,1.51,.13,trim,M.PLANK)
 lights(u,l,0,4.025,.868,1.308,1,2,trim)
 lights(f.sub(153.867,2009.247,N),l,0,4.054,1.237,1.299,2,2,trim)
 for(const z of [2014.782,2016.619])lights(f.sub(154.091,z,E),l,0,4.024,.69,.945,1,1,trim)
 for(const x of [147.242,151.026])lights(f.sub(x,2009.069,N),l,0,4.285,1.269,1.048,2,2,trim)
 lights(f.sub(142.962,2014.047,W),l,0,4.246,2.241,1.307,3,1,trim)
 lights(f.sub(149.565,2017.898,S),l,0,4.101,2.087,1.299,2,2,trim)
 for(const [x,z,a,n]of [[144.526,2008.864,N,2],[147.891,2008.855,N,2],[152.713,2008.85,N,2],
  [154.722,2009.549,E,1],[153.692,2017.347,E,3],[151.091,2018.885,S,2],
  [146.416,2018.885,S,2],[143.877,2016.468,W,2],[142.952,2011.677,W,2]])
  lights(f.sub(x,z,a),l,0,1.563,n*.713,1.352,n,2,trim)
 for(const [x,z,h]of [[154.722,2008.994,2.618],[153.702,2018.766,2.832],[154.298,2010.712,4.622]])
  drain(f.sub(x,z,E),l,0,h,trim)
}
function pickets(q,l,d){
 const n=Math.ceil(d/1.917),count=Math.ceil(d/.13),p=tint(white,.854)
 for(const y of [.269,.927])q.box(0,y,-.044,d,.083,.066,p,M.PLANK)
 for(let i=0;i<=n;i++){
  const x=(d-.102)*(i/n-.5)
  q.box(x,.681,0,.102,1.153,.111,white,M.PLANK,31)
  q.box(x,1.283,0,.154,.053,.151,p,M.PLANK)
  if(l)q.box(x,1.322,0,.106,.026,.101,white,M.PLANK)
 }
 if(d<1.31){
  q.beam([-.491,.33,-.088],[.489,1.009,-.088],.087,.045,p,M.PLANK)
  q.box(-.474,.984,.079,.169,.056,.041,0x4b4a45,M.IRON)
 }
 if(!l){
  q.front(0,.606,.036,d,.973,white,M.FENCE)
  return
 }
 for(let j=1;j<count;j++){
  const x=d*(j/count-.5)
  if(Math.abs(j*n/count-Math.round(j*n/count))<.049)continue
  const rise=d<1.31?.184*(1-4*x*x/(d*d)):0
  q.box(x,.641+rise*.5,.026,.074,.887+rise,.035,white,M.PLANK,15)
  q.b.tri(q.p(x-.037,1.084+rise,.045),q.p(x+.037,1.084+rise,.045),q.p(x,1.155+rise,.045),white,M.PLANK)
  q.b.tri(q.p(x+.037,1.084+rise,.007),q.p(x-.037,1.084+rise,.007),q.p(x,1.155+rise,.007),white,M.PLANK)
 }
}
const gateX=161.841
const rails=[[gateX,2009.451,gateX,2019.979,E],[gateX,2008.185,gateX,2009.435,E],[159.943,2008.107,gateX,2008.107,N],
 [158.943,2005.051,gateX,2005.051,S]]
const carts=[[164.376,2011.625,0x344039,.969],[164.358,2010.569,0x426d96,1.062]]
const sedan=parked([155.392,2006.841,S+.005,1,0x374666,.146],[145.95,2006.651,S+.016,8,0xc0bcad,.146])
export const picketGarage=property({
 id:50397,plan:rect(131.687,2005.051,137.758,2010.736),extent:[131.038,2004.862,138.091,2011.13],siding,top:2.49,
 build(f,l){
  hipX(f,l,siding,131.302,2004.941,138.032,2010.913,2.493,3.971,1.886,1.834)
  garage(f.sub(137.759,2007.895,E),l,4.992,2.09,0xd8d1bc,trim,4)
 }
})
const doorZ=2012.883
const access=2006.648
export const picket=property({
 id:50409,plan,top,extent:[130.998,2004.862,164.951,2020.066],siding,
 grounds:[
  strip(131.042,2004.919,162.173,2020.092,grass,M.GRASS,.112),
  strip(140.113,2007.061,158.269,2020.016,loam,M.SOIL,.12),
  drive(false,137.724,access,2.941,0xa27d69,M.BRICKWALK),
  strip(137.718,2005.176,143.313,2010.978,0x9c7664,M.BRICKWALK,.151),
  ribbon(1.083,[161.766,2008.852,160.271,2009.263,160.022,2010.443,158.704,2011.115,157.267,2012.101,
   155.609,doorZ,154.249,doorZ],0xb58362,M.BRICKWALK,.154),
  strip(158.144,2007.844,160.615,2009.893,0xb58362,M.BRICKWALK,.152),
  ...stoop(153.841,doorZ,E,1.47,.971,.417,1.364,.307,0xb9a691,M.STONE)
 ],
 fences:[
  [131.075,2004.904,158.985,2004.904,1.651],
  [131.091,2005.064,131.091,2020.085,1.807]
 ],
 beds:[
  ...row(160.252,2013.71,160.37,2019.617,9,.626,.443,0x607333),
  ...row(155.293,2016.634,155.328,2019.13,6,.684,.814,0x546227),
  ...row(156.098,2008.812,157.894,2008.97,5,.618,.786,0x667536),
  [156.714,2013.937,.841,1.073,0x4e6a29],[158.661,2013.465,.661,1.406,0x556d35],
  ...row(161.647,2010.983,161.684,2019.643,14,.321,.325,0x688237),
  [156.713,2018.756,1.414,1.868,0x475723],[156.536,2010.539,.679,1.238,0x526229],
  [161.66,2005.015,.414,.59,0x617727],[154.372,2018.95,.824,.902,0x637737]
 ],
 posts:carts.map(([x,z])=>[x,z,.354]),
 extra:sedan.extra,
 barriers(g){
  sedan.barriers(g)
  for(const [x,z,X,Z]of rails)g.wall(x,z,X,Z,.066)
 },
 build(f,l){
  rooflines(f,l)
  casements(f,l)
  const q=f.sub(153.838,doorZ,E)
  entry(q,l,.417,0x674536,trim,.897,2.039,1)
  porchLight(q,l,.693,1.989)
  number(q,l,.748,1.604,1920)
  for(const [x,z,X,Z,a]of rails)pickets(f.sub((x+X)/2,(z+Z)/2,a),l,Math.hypot(X-x,Z-z))
  for(const [x,z,c,h]of carts)cart(f.sub(x,z,E,-.019),l,c,h)
 }
})
