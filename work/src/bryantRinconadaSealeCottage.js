// 1865 Bryant. The small plaster gable facing Seale stops well back
// from the street. The west room projects into the corner lawn.
import {M,tint} from './palette.js'
import {E,W,N,S,both,gableZ,hipX,rect,shed} from './bryantNeighborsRoof.js'
import {entry,garage,number,drain,porchLight,vent} from './bryantNeighborsTrim.js'
import {strip,grass,stoop,row,stone,loam,brick,ribbon} from './bryantNeighborsYard.js'
import {property,drive} from './bryantRinconadaYard.js'
import {parked} from './bryantApproachTile.js'
import {lily} from './bryantRinconadaLily.js'
import {cart} from './eastHomeParts.js'

const color=0xe9dfc7,trim=0x9c8b75,ink=0x493c30,roof=0x625e56
const siding={color,roof,trim,skirt:.328,foundation:0xa2765d,stone:M.BRICK,gutter:0x756557}
const door=1941.586
const plan=[186.024,1934.128,186.024,1942.706,182.703,1942.706,
 182.703,1947.692,185.826,1947.692,185.826,1949.981,193.458,1949.981,193.458,1934.128]
const top=[2.861,2.786,2.849,2.797,2.747,2.769,2.806,2.852]
function roofs(f,l){
 const t={...siding,inset:.391,spring:2.762}
 gableZ(f,l,t,185.524,1933.743,193.967,1950.364,2.729,4.254,1934.127,1949.983)
 hipX(f,l,t,182.256,1941.691,189.584,1948.658,2.63,3.809,2.686,1.384)
 hipX(f,l,t,184.91,1933.837,190.756,1937.932,2.656,3.771,1.89,1.501)
 shed(f.sub(184.704,1941.672,W),l,t,1.715,1.667,2.623,2.989)
 // Low skylight, two round flues and the box vent on the ridge.
 const a=f.sub(191.042,1939.353,S)
 const p=(x,z)=>a.p(x,3.875-.361*x,z)
 a.b.quad(p(-.348,-.94),p(-.348,.94),p(.348,.94),p(.348,-.94),0x829297,M.GLASS)
 for(const j of both){
  a.box(.344*j,3.831-.126*j,0,.082,.116,2.001,0xc4bcab,M.METAL)
  a.beam([-.361,3.956,j*.963],[.361,3.699,j*.963],.128,.077,0xbfb7a8,M.METAL)
 }
 const vent=0xb2a69a
 for(const [x,z,y,h,r]of [[190.567,1941.851,3.896,.501,.116],[190.599,1937.063,3.877,.513,.095],
  [188.92,1946.441,3.869,.591,.089],[192.019,1942.31,3.267,.448,.102]]){
  f.pole(x,z,y,h,r,vent,M.METAL,r,8)
  f.pole(x,z,y+h-.059,.074,r+.041,0x756e63,M.METAL,r+.035,8)
 }
 f.box(189.58,4.299,1942.977,.48,.429,.458,0xbbafa0,M.METAL,15)
 f.box(189.58,4.549,1942.977,.56,.081,.542,0x736c62,M.METAL,31)
 if(l)for(let i=0;i<3;i++)f.box(189.58,4.37+.051*i,1942.977,.501,.019,.489,ink,M.METAL,15)
}
// Thin dark metal sash with a pale blind behind the lower lights.
function sash(q,l,w,h,y,n=3){
 const bevel=0x63564a
 q.front(0,y,.021,w,h,n===2?0x555450:0xbfbba9,M.GLASS)
 for(const j of both)q.box(0,y+j*h/2,.059,w+.062,.044,.065,bevel,M.METAL,29)
 q.box(0,y-h/2-.067,.066,w+.085,.091,.156,tint(color,.944),M.STUCCO,31)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),y,.063,.039,h+.03,.063,ink,M.METAL,29)
 if(!l||n===2)return
 q.box(0,y+.211*h,.056,w,.031,.058,ink,M.METAL,29)
 if(l===2)for(let j=0;j<7;j++)q.front(0,y+h*(j*.081-.41),.029,w-.043,.007,0xa59f8c,M.BLINDS)
}
function faces(f,l){
 sash(f.sub(187.584,1949.984,S),l,.919,.601,1.904,2)
 sash(f.sub(182.697,1945.279,W),l,1.647,1.327,1.779)
 sash(f.sub(186.017,1938.853,W),l,1.828,1.365,1.748)
 sash(f.sub(183.929,1947.697,S),l,1.46,1.282,1.781)
 for(const z of [1936.413,1940.142,1946.111])
  sash(f.sub(193.465,z,E),l,1.504,1.351,1.762)
 for(const x of [188.152,191.678])sash(f.sub(x,1934.124,N),l,1.491,1.217,1.765)
 const p=f.sub(186.018,door,W)
 entry(p,l,.424,0x6d4233,ink,.93,1.984,1)
 porchLight(p,l,-.779,2.069,ink)
 number(f.sub(184.731,1942.697,N),l,.122,1.691,'1865',ink)
 drain(p,l,-6.991,2.593,0x928364)
 drain(f.sub(182.702,1945.211,W),l,2.384,2.68,0x847665)
 drain(f.sub(193.464,1949.784,E),l,.017,2.569,0x7d715e)
 vent(f.sub(185.822,1948.762,W),l,0,.498,.423,.176,trim)
}

const apron=1928.888
const drivewayColor=0x948d7e
const yellow=0x97a431,green=0x4e6e31
const grounds=[
 strip(178.966,1925.787,194.951,1956.728,grass,M.GRASS,.119),
 strip(176.351,1932.218,177.434,1941.766,0x697348,M.GRASS,.121),
 strip(176.322,1942.636,177.42,1955.962,loam,M.SOIL,.12),
 strip(179.477,1958.296,194.981,1959.277,0x6a5739,M.SOIL,.121),
 strip(181.723,1942.417,182.815,1947.912,loam,M.SOIL,.123),
 strip(182.276,1947.425,193.776,1950.543,0x745035,M.SOIL,.122),
 strip(184.659,1932.083,186.076,1940.509,loam,M.SOIL,.123),
 strip(176.299,1940.413,177.516,1941.451,0xc2b49f,M.AGGREGATE,.144),
 ribbon(1.098,[178.877,1940.925,180.062,1940.973,181.667,1941.26,183.033,door,186.013,door],stone,M.AGGREGATE,.146),
 ...stoop(186.011,door,W,1.57,1.124,.424,1.461,.314,brick,M.BRICKWALK,.146),
 drive(true,188.281,apron,3.46,drivewayColor),
 strip(178.898,1927.245,188.275,1927.434,0x9d785c,M.BRICKWALK,.151),
 strip(178.9,1930.277,188.265,1930.471,0x9c7757,M.BRICKWALK,.151)
]
const fences=[
 [179.161,1926.764,188.084,1926.764,.872,'hedge',green,.443],
 [194.789,1931.155,194.789,1950.461,1.83,'hedge',0x394e25,.411],
 [187.761,1931.512,187.761,1934.854,1.693,'cedar',0x775444]
]
const beds=[
 [182.294,1943.406,.593,1.758,0x435423],[182.293,1945.697,.655,1.308,yellow],
 [182.464,1947.643,.717,1.291,yellow],[183.692,1947.979,.651,1.201,green],
 [185.269,1940.249,.543,1.558,green],[185.246,1939.115,.747,.989,0x688344],
 [184.919,1938.137,.707,1.129,0x748748],[183.784,1936.642,1.186,1.667,0x384722],
 [185.346,1935.044,.85,1.266,0x455929],[185.983,1932.126,1.102,1.289,0x2e471f],
 ...row(186.312,1950.223,189.219,1950.38,5,.463,.885,0x758447,0xcd8d7f),
 ...row(189.477,1950.251,192.016,1950.312,5,.353,.772,0x657738,0xd15650),
 [192.875,1950.103,.879,1.012,green],[194.495,1949.819,.663,1.634,0x4a5830],
 ...row(176.872,1943.466,176.918,1950.205,11,.464,.316,0x435626),
 ...row(176.858,1951.688,176.86,1954.075,5,.507,.315,0x47632b),
 ...row(179.455,1958.805,183.228,1958.83,6,.501,.413,0x49632c)
]
export const cottage1865=property({
 id:50396,plan,top,siding,extent:[176.229,1925.68,194.969,1959.316],
 grounds,beds,fences,posts:[[176.871,1931.778,.319]],
 ...parked([184.958,1928.875,S,3,0x312d36,.146]),
 build(f,l){
  roofs(f,l)
  faces(f,l)
  cart(f.sub(176.871,1931.778,W,-.012),l,0x3a6691,1.086)
  for(let j=0;j<16;j++){
   const x=184.591+j*.539
   lily(f,l,x,1958.708+(j%3)*.153,.387+.029*(j%5),.437+.044*(j%4),0x627734,j%4===1)
  }
 }
})
export const garage1865=property({
 id:50373,plan:rect(188.277,1926.697,194.699,1931.071),
 top:2.429,siding,extent:[187.722,1926.196,195.053,1931.532],
 build(f,l){
  hipX(f,l,siding,187.922,1926.396,194.926,1931.419,2.363,3.243,2.898,2.889)
  garage(f.sub(188.268,1928.884,W),l,3.311,2.033,0x344033,0x625947,0,true)
  drain(f.sub(188.272,1930.79,W),l,0,2.208,trim)
  sash(f.sub(190.278,1931.079,S),l,1.028,.645,1.638,2)
 }
})
