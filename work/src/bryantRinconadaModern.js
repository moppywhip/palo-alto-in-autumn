// Santa Rita's flat-roof corner. Four offset volumes frame the open
// front garden. Two thin antenna booms sit above the Bryant driveway.
import {M,tint,rng,cos,sin} from './palette.js'
import {W,E,N,S,both,walls,rect} from './bryantNeighborsRoof.js'
import {lights,entry,number,garage,porchLight} from './bryantNeighborsTrim.js'
import {strip,ribbon,slab,row,stoop} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {cart} from './eastHomeParts.js'
import {property} from './bryantRinconadaYard.js'

const snow=0xece6d9,red=0xa95834,frame=0x714636,silver=0xbfc1b9,post=0x61645b
const skin={color:snow}
const mastX=193.914,mastZ=2250.979
function aerial(f,l){
 const q=f.sub(mastX,mastZ,.254)
 q.box(0,.218,0,.439,.318,.439,0xbcb7a7,M.CONCRETE,31)
 q.pipe([0,.377,0],[0,15.471,0],.091,silver,M.METAL,.061,8,false)
 q.pipe([0,15.419,0],[0,18.831,0],.056,post,M.METAL,.041,6,'end')
 q.pipe([0,15.213,0],[0,15.573,0],.149,post,M.METAL,.117,7)
 // Two parallel beams, the driven elements, and the longer reflectors.
 for(const h of [16.341,18.614]){
  q.pipe([-2.664,h,0],[3.339,h,0],.036,silver,M.METAL,.036,5)
  const n=l?13:5
  for(let i=0;i<n;i++){
   const t=i/(n-1),u=-2.606+5.881*t,r=1.59+t*.547
   q.pipe([u,h+.027,-r],[u,h+.027,r],.014,silver,M.METAL,.014,4,false)
  }
  if(l)for(let s of both)q.pipe([0,h+.21,0],[s*1.973,h,.004],.01,post,M.METAL,.01,4,false)
 }
 if(!l)return
 q.box(-.131,2.914,0,.249,.417,.327,post,M.METAL)
 const brace=q.sub(.12,-.416)
 for(let t of both){
  brace.pole(.07,t*.446,.131,4.992,.029,silver,M.METAL,.025,5,true)
  brace.pipe([-.037,2.42,.35*t],[.012,3.03,0],.027,silver,M.METAL,.027,5,false)
 }
 for(const h of [1.982,2.637,3.317,4.337])
  brace.pipe([.07,h,-.446],[.07,h,.446],.028,silver,M.METAL,.028,4,false)
 for(let y of [.463,3.4,7.84,11.364,15.108])q.pipe([0,y,0],[0,y+.087,0],.097,post,M.METAL,.097,7)
 q.pipe([-.091,.34,0],[-.064,15.49,0],.013,post,M.IRON,.012,4,false)
}

function ribbonWindow(q,l,w,h,n,c=frame){
 q.front(0,0,.012,w,h,0x433730,M.METAL)
 const p=(w-.057)/n
 for(let j=0;j<n;j++){
  const u=(j-(n-1)/2)*p
  q.front(u,0,.017,p-.044,h-.076,0x625959,M.GLASS)
  if(l)q.box(u-p*.5,0,.033,.049,h,.051,c,M.METAL,29)
 }
 for(let t of both)q.box(0,t*h/2,.049,w+.063,.047,.092,c,M.METAL)
}

function horizontal(q,l,w,y,h,c=red){
 q.front(0,y+h*.5,.032,w,h,0x563223,M.PLANK)
 const n=Math.round(h/.149)
 if(l)for(let j=0;j<n;j++){
  const tone=tint(c,1.061-.037*(j%5))
  q.box(0,y+h*(j+.5)/n,.064,w,h/n-.007,.061,tone,M.MATTE,61)
 }
 else q.front(0,y+h*.5,.041,w,h,c,M.MATTE)
}

function volume(f,x,z,X,Z,y,Y,c=snow,metal=false){
 // Thin cap folded over the outer lip. Keep the deck below the cap.
 const w=X-x,d=Z-z,u=(x+X)/2,v=(z+Z)/2
 walls(f,rect(x,z,X,Z),Y,{color:c},y)
 f.flat(u,Y-.114,v,w-.104,d-.104,0xaba599,M.ROOF)
 for(let s of both){
  f.box(u,Y-.039,v+s*(d*.5-.038),w+.042,.156,.118,metal?silver:c,M.METAL,31)
  f.box(u+s*(w*.5-.031),Y-.039,v,.103,.156,d-.194,metal?silver:c,M.METAL,31)
 }
}

function decks(f,l){
 volume(f,184.367,2237.941,202.618,2244.341,3.196,7.506)
 volume(f,201.812,2241.98,203.458,2244.559,3.193,6.86,0xded7c8)
 volume(f,195.576,2231.889,202.381,2238.07,3.187,6.89,0xd6cfc2,true)
 volume(f,191.65,2230.98,195.596,2237.975,3.195,4.318,0xe1dccf)
 volume(f,193.47,2228.58,207.881,2232.172,3.212,7.451)
 volume(f,196.29,2225.926,206.109,2228.639,3.194,7.443)
 volume(f,196.344,2221.974,200.939,2226.037,3.197,4.442)
 volume(f,194.238,2244.303,206.849,2252.644,3.211,4.548,0xd3ccbc,true)
 const west=f.sub(184.367,2241.142,W)
 ribbonWindow(west.sub(0,0,0,3.337),l,6.32,.792,6,post)
 ribbonWindow(f.sub(192.871,2244.341,S,6.314),l,12.133,.611,7)
 ribbonWindow(f.sub(201.216,2225.926,N,6.288),l,9.359,.562,7)
 ribbonWindow(f.sub(193.47,2230.336,W,5.859),l,3.283,1.823,4)
 ribbonWindow(f.sub(207.881,2230.392,E,5.965),l,2.558,1.693,3)
 ribbonWindow(f.sub(202.381,2234.994,E,5.401),l,4.583,2.145,5,post)
 // The thin shade planes turn the corners above full-height glass.
 for(const [x,z,X,Z,y]of [[183.23,2236.02,187.646,2239.276,6.837],[192.196,2224.46,196.523,2228.763,6.729],
  [205.849,2231.66,210.047,2233.978,6.941]]){
  const w=X-x,d=Z-z,u=(x+X)*.5,v=(z+Z)*.5
  f.box(u,y-.093,v,w,.186,d,0xa19d8f,M.METAL)
  if(l)for(let j=0;j<6;j++)f.box(x+w*(j+.5)/6,y-.217,v,.081,.095,d-.037,post,M.IRON)
 }
 ribbonWindow(f.sub(189.873,2237.941,N,5.126),l,6.084,2.597,5)
 ribbonWindow(f.sub(196.29,2227.285,W,5.271),l,2.633,2.571,3)
 // Roof vents and square light wells appear in the county aerial.
 if(l)for(const [x,z,y,w,d,h]of [[195.33,2240.877,7.384,1.381,.902,.273],[198.16,2241.275,7.384,1.199,1.427,.377],
  [198.763,2242.617,7.39,1.474,.779,.323],[198.787,2228.897,7.324,1.337,1.593,.377],
  [200.315,2229.364,7.324,1.199,.816,.222],[199.251,2251.876,4.428,1.836,.51,.277]]){
  f.box(x,y+h/2,z,w,h,d,0xc2bcac,M.METAL,31)
  f.flat(x,y+h+.008,z,w-.118,d-.119,0x737573,M.GLASS)
 }
}

function lower(f,l){
 const west=f.sub(184.351,2241.403,W)
 horizontal(west,l,6.947,.111,2.834)
 horizontal(f.sub(188.717,2244.903,S),l,8.728,.117,2.823)
 ribbonWindow(f.sub(189.103,2244.903,S,3.193),l,8.644,.431,8,post)
 const door=f.sub(194.259,2247.687,W)
 garage(door,l,4.845,2.489,0xcbb996,0xad9f8d,0,true)
 // Large, nearly flush insulated panels with narrow horizontal reveals.
 for(let j=0;j<4;j++)door.front(0,.146+2.489*(j+.5)/4,.095,4.801,.613,0xd6c39e,M.MATTE)
 f.box(193.716,3.602,2248.629,1.167,.171,7.486,0x8f8e77,M.METAL)
 if(l)for(let j=0;j<12;j++)
  f.box(193.759,3.485,2245.316+j*.598,1.023,.083,.054,0x5e594a,M.METAL)
 porchLight(f.sub(194.259,2250.72,W),l,.164,2.432,post)
 const court=f.sub(191.671,2234.574,W)
 ribbonWindow(court.sub(0,0,0,1.79),l,6.377,2.842,5,post)
 for(let j of both)lights(f.sub(188.041+j*1.568,2237.951,N),l,0,1.815,2.832,2.561,2,0,frame)
 ribbonWindow(f.sub(196.32,2224.169,W,1.791),l,3.624,2.697,3)
 ribbonWindow(f.sub(198.584,2221.981,N,1.729),l,4.134,2.792,4,frame)
 horizontal(f.sub(203.515,2225.973,N),l,4.947,.139,3.003)
 for(const z of [2229.27,2240.364,2248.696]){
  const x=z<2230?207.851:z<2244?202.398:206.834
  lights(f.sub(x,z,E),l,0,1.793,2.812,2.364,3,0,frame)
 }
 // Entry is in the north-facing recess at the far side of the court.
 const q=f.sub(194.929,2228.617,N)
 entry(q,l,.396,0xa65c38,frame,1.37,2.474)
 porchLight(q,l,1.084,2.331)
 number(q,l,1.138,1.826,'300')
 f.box(194.728,3.261,2227.456,3.311,.187,2.322,0x999688,M.METAL)
}

// The trimmed trees behind the low garden wall turn together at the
// corner. Keep the pale stems clear below the flat line of the crown.
function trained(q,l,w){
 const r=rng(2753),leaf=0x63743c,bark=0x7b6957
 const n=Math.round(w/1.52)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),z=r.b(-.18,.186),h=r.b(4.316,4.409)
  const v=q.sub(x,z)
  v.pole(0,0,.103,h-.656,.068,bark,M.BARK,.027,5,false)
  const m=l===2?7:l?5:3
  for(let k=0;k<m;k++){
   const u=r.b(-.797,.824),d=r.b(-.643,.611)
   const y=r.b(2.657,4.381)
   const node=[u,y,d],tip=[u*1.082,h+.184,d*1.084]
   if(l){
    v.pipe([0,r.b(.526,2.218),0],node,.029,bark,M.BARK,.012,4,false)
    v.pipe(node,tip,.014,bark,M.BARK,.007,3,false)
   }
   const c=tint(leaf,r.b(.784,1.173))
   v.b.spray(v.p(u,h,d),r.b(-2,2),-.937,1.224,.881,r.b(-.555,.542),c,M.LEAF,[0,1,0],1,k%2)
   v.b.spray(v.p(u,(y+h)*.5,d),r.b(-2,2),-.095,.718,h-y+.711,.173,c,M.LEAF,[.24,.94,.24],.82,j%2)
  }
 }
}

function curtain(f,l){
 const q=f.sub(181.752,2223.715)
 const R=rng(396)
 q.pipe([0,.091,0],[.083,2.718,-.219],.107,0x58463b,M.BARK,.082,6,false)
 const n=l===2?19:l?13:7
 for(let j=0;j<n;j++){
  const t=j*2.399,u=cos(t),v=sin(t)
  const r=R.b(1.483,2.477),h=R.b(3.322,4.864),y=R.b(.671,2.134)
  const a=[u*r*.418,h+.2,v*r*.418-.13],b=[r*u,h-.02,r*v]
  const normal=[u*.841,.541,v*.841]
  const hue=tint(0x667330,R.b(.868,1.166))
  q.pipe([.083,2.718,-.219],a,.052,0x54493a,M.BARK,.026,4,false)
  q.pipe(a,b,.026,0x564936,M.BARK,.018,4,false)
  q.b.spray(q.p(...a),t,-1.28,2.1,1.337,.21,tint(hue,1.121),M.LEAF,normal,.94,j%2)
  for(let i=0;i<(l===2?4:2);i++){
   const theta=t+R.b(-.194,.194),U=cos(theta),V=sin(theta)
   const size=r+R.b(-.29,.351),length=y+R.b(-.191,.196)
   if(l)q.pipe(b,[U*size,length+.153,V*size],.013,0x61503b,M.BARK,.004,3,false)
   const m=l===2?6:l?4:2
   for(let k=0;k<m;k++){
    const a=(k+.5)/m,dr=.107*sin(3.142*a)
    const p=q.p(r*u*(1-a)+U*(size+dr)*a,h*(1-a)+length*a,r*v*(1-a)+V*(size+dr)*a)
    q.b.spray(p,t+R.b(.432,2.713),R.b(-.163,.192),l?.448:.86,(l?1.672:1.154)*(h-length)/m,
     R.b(-.174,.112),tint(hue,1-.129*a),M.LEAF,normal,.918,k%2)
   }
  }
 }
}

const foot=[
 184.351,2237.951,184.351,2244.903,194.259,2244.903,194.259,2252.603,206.834,2252.603,
 206.834,2244.331,203.432,2244.331,203.432,2242.078,202.398,2242.078,202.398,2232.147,
 207.851,2232.147,207.851,2225.973,200.905,2225.973,200.905,2221.981,196.32,2221.981,
 196.32,2228.617,193.504,2228.617,193.504,2230.997,191.671,2230.997,191.671,2237.951
]
const path=0xc7bcab,ground=0x69503a
export const modern=property({
 id:62632,extent:[178.551,2212.26,218.626,2256.283],siding:skin,plan:foot,top:3.241,
 access:[[176.028,2253.416,W,4.214]],
 grounds:[
  slab([178.682,2251.309,181.849,2251.309,183.46,2250.904,184.891,2249.613,185.726,2244.859,
   194.312,2244.859,194.312,2252.64,191.939,2255.844,185.671,2255.844,178.682,2255.523],0xbdb19c,M.AGGREGATE),
  strip(192.849,2252.794,196.291,2255.601,0x9e8a74,M.PEBBLE,.141),
  strip(178.766,2215.841,217.967,2256.168,ground,M.SOIL,.114),
  strip(183.348,2222.264,193.728,2237.974,0x83974f,M.GRASS,.122),
  strip(184.221,2235.049,192.315,2237.999,path,M.STONE,.142),
  strip(189.054,2232.689,191.816,2235.049,path,M.STONE,.142),
  strip(193.189,2226.703,196.349,2228.647,path,M.STONE,.396),
  ribbon(1.493,[195.523,2214.657,195.523,2216.887],path,M.STONE,.147),
  ...stoop(195.523,2218.447,N,1.574,.852,.394,1.538,.365,path,M.STONE,.147),
  ribbon(1.512,[195.523,2218.434,195.523,2218.669,195.194,2219.718,194.849,2220.222,194.729,2221.166,194.729,2226.779],path,M.STONE,.393),
  strip(182.817,2223.754,183.566,2237.64,0x98866f,M.PEBBLE,.125),
  strip(207.813,2226.065,209.391,2248.244,0x968473,M.PEBBLE,.124)
 ],
 fences:[
  [183.313,2237.861,183.313,2221.982,1.184,M.STUCCO,snow,.229],
  [183.313,2221.982,193.031,2221.982,1.182,M.STUCCO,snow,.239],
  [183.346,2237.883,184.343,2237.883,1.083,M.STUCCO,snow,.224],
  [182.875,2234.218,182.874,2226.884,1.154,'clipped',0x41582b,.716],
  [189.731,2221.467,193.03,2221.474,1.546,'clipped',0x49632e,.662],
  [200.872,2221.406,218.114,2221.406,1.748,'cedar',0x906145,.161],
  [218.112,2221.405,218.112,2256.159,1.768,'cedar',0x8d6845,.139]
 ],
 posts:[[mastX,mastZ,.107],[181.752,2223.715,.112],[193.514,2253.217,.352],[193.557,2254.034,.356],[193.521,2254.821,.369]],
 beds:[
  ...row(182.133,2230.461,182.123,2241.521,8,.916,1.632,0x446229),
  ...row(182.996,2240.172,183.342,2245.038,6,.821,.847,0x444d2b),
  ...row(180.354,2219.218,189.347,2221.085,8,1.031,1.774,0x5b7528),
  [181.541,2225.764,.937,.812],[180.868,2227.492,1.057,1.004],
  [181.885,2237.647,1.013,1.339],[180.455,2243.963,.716,.832,0x607c30],
  ...row(182.11,2244.479,184.48,2249.366,5,.607,.904,0x54662a),
  ...row(179.286,2219.178,179.417,2239.436,31,-.866,.482,0x698543),
  ...row(179.772,2221.037,179.85,2239.922,31,-.891,.48,0x7b913e),
  [179.699,2240.145,.629,.619],[179.356,2241.452,-.978,.399,0x708346],
  [179.561,2244.854,-1.396,.283,0x849753],[179.281,2245.169,-.862,.386,0xb0ac67],
  [180.483,2249.557,-1.017,.731,0x9f964f],[181.775,2247.657,-.979,.617,0xb5a767],
  [182.27,2249.91,.657,.713,0x777933],[195.212,2254.116,1.177,2.169,0x56702f],
  ...row(179.118,2256.022,183.633,2256.146,5,.519,.98,0x496833),
  ...row(183.717,2256.014,190.553,2256.119,6,.492,.748,0x42602e),
  ...row(193.774,2217.994,193.421,2225.984,8,.856,1.022,0x52632c),
  ...row(196.761,2217.993,196.142,2221.887,5,.814,1.062,0x5d733b),
  [197.351,2220.239,.737,1.082],[204.299,2223.953,1.183,1.621],
  ...row(187.72,2218.968,194.103,2219.665,7,.624,.738,0x52682e),
  ...row(197.467,2220.538,206.934,2220.86,6,1.059,1.592,0x415829),
  ...row(197.035,2216.827,207.754,2216.819,18,-.762,.468,0x809342)
 ],
 build(f,l){
  decks(f,l)
  lower(f,l)
  const garden=f.sub(194.784,2223.362)
  garden.box(.083,.215,0,3.011,.328,10.398,0x735c46,M.SOIL,31)
  garden.box(0,.248,4.28,3.148,.279,1.932,0xaa9d88,M.CONCRETE,15)
  if(l){
   for(let j=0;j<32;j++){
    const x=183.174+j*.666,z=2213.04+.166*sin(j*4.101)
    if(x>193.55&&x<194.96)continue
    bunch(f,l,x,z,.421+.133*sin(j),.361+.079*sin(j*.658),tint(0x817548,.952+.118*cos(j*1.41)))
   }
  }
  aerial(f,l)
  cart(f.sub(193.514,2253.217,W-.117),l,0x484641)
  cart(f.sub(193.557,2254.034,W+.062),l,0x43583b)
  cart(f.sub(193.521,2254.821,W-.168),l)
  curtain(f,l)
  trained(f.sub(183.946,2229.576,W),l,14.706)
  trained(f.sub(188.599,2221.764,N),l,8.534)
  for(const [x,z]of [[193.012,2221.951],[196.347,2221.975]]){
   f.box(x,.922,z,.308,1.637,.289,snow,M.STUCCO,31)
   f.box(x,1.787,z,.357,.071,.357,post,M.METAL)
  }
  number(f.sub(193.012,2221.807,N),l,0,1.323,300,post)
  if(!l)return
  for(let i=1;i<=4;i++)f.flat(185.637,.149,2251.221+i*.897,13.113,.013,0x917c62,M.CONCRETE)
  for(const x of [181.686,185.057,188.728,192.414]){
   const start=x<185?2251.372:x<186?2249.771:2244.955
   const end=x>192?2255.181:2255.428
   f.flat(x,.148,(start+end)/2,.013,end-start,0x927c65,M.CONCRETE)
  }
  for(let j=0;j<8;j++)f.flat(194.733,.149,2221.28+j*.697,1.326,.017,0x917c62,M.STONE)
 }
})
