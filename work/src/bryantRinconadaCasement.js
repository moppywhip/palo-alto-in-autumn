// 1944 Bryant. Three small arched casements sit below the front
// cross-gable. The straight side drive runs through a bowed iron gate
// to a second low hipped roof absent from the city wall outline.
import {M,sin,cos,tint,pi,rng} from './palette.js'
import {W,E,N,S,both,rect,walls,gableX,hipX,ridge,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,porchLight,number,garage,drain,fan,white,cream,iron} from './bryantNeighborsTrim.js'
import {strip,row,loam,grass,stoop} from './bryantNeighborsYard.js'
import {cart} from './eastHomeParts.js'
import {drive,property} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'

const wash=0xdbc7a4,honey=0x9e6742,ivory=0xece4cf
const stucco={color:wash,roof:0x736858,trim:ivory,skirt:.379,foundation:0xc0a582}
const plan=[145.419,2052.254,145.419,2061.422,156.534,2061.422,156.534,2055.631,156.4,2055.631,
 156.4,2053.069,155.283,2053.069,155.283,2052.254]
const garagePlan=rect(131.224,2059.518,137.483,2065.568)

function roofs(f,l){
 hipX(f,l,stucco,145.063,2051.991,157.008,2061.734,5.791,7.511,4.912,4.565)
 gableX(f,l,stucco,152.324,2055.603,157.223,2061.567,5.842,6.924,null,156.534)
 chimney(f,l,153.743,2061.412,.693,.491,7.226,wash,M.STUCCO,3.253)
 // Lower garden rooms under a nearly flat roof and rear lean-to.
 const back=rect(142.208,2052.797,145.479,2061.555)
 walls(f,back,[3.121,3.121,3.28,3.28],stucco)
 f.box(143.807,3.221,2054.991,3.528,.167,5.002,0x867766,M.ROOF)
 // The shed rolls around its southwest corner. In profile both
 // edges fall at 0.35 m per metre to the same eave.
 const A=[141.746,2.944,2057.216],B=[141.746,2.944,2062.192],C=[145.498,4.242,2058.44]
 const D=[145.498,4.242,2057.216],J=[146.927,2.944,2062.192],K=[146.927,4.242,2058.44]
 for(const surface of [[A,B,C,D],[B,J,K,C]]){
  f.b.quad(...surface,stucco.roof,M.ROOF)
  f.b.quad(...surface.slice().reverse().map(([x,y,z])=>[x,y-.116,z]),0x99836b,M.PLANK)
 }
 f.beam(A,B,.151,.089,ivory,M.PLANK)
 f.beam(B,J,.151,.089,ivory,M.PLANK)
 f.beam(B,C,.061,.141,0x786757,M.ROOF)
 f.b.tri([142.208,3.283,2057.217],[145.441,4.188,2057.217],[145.441,3.283,2057.217],wash,M.STUCCO)
 for(const t of both){
  const q=f.sub(145.452,t===1?2061.531:2052.781,t===1?S:N)
  lights(q,l,-1.639*t,1.713,1.795,1.111,2,2,cream)
 }
 for(const z of [2054.226,2056.215,2059.257]){
  if(z===2059.257)entry(f.sub(142.208,z,W),l,.291,honey,cream,.936,2.067,2)
  else lights(f.sub(142.208,z,W),l,0,1.763,1.304,1.337,2,2,white)
  lights(f.sub(145.419,z,W),l,0,4.633,1.343,1.29,2,2,white)
 }
}

function ironGate(q,l){
 const bronze=0x494035
 for(const t of both){
  q.box(t*1.46,.965,0,.119,1.684,.129,bronze,M.IRON)
  q.ball(t*1.46,1.866,0,.078,bronze,M.IRON,.093,.078,l?7:5)
  q.box(t*.027,.797,0,.047,1.276,.069,iron,M.IRON)
  q.box(t*.727,.226,0,1.394,.047,.063,bronze,M.IRON)
  const crest=a=>1.227+.296*a+.232*sin(pi*(a-.577))
  const m=l===2?13:9
  for(let i=0;i<m;i++){
   const a=i/m,b=(i+1)/m,x=.033+a*1.366,X=.033+b*1.366
   q.beam([t*x,crest(a),0],[t*X,crest(b),0],.043,.042,bronze,M.IRON)
   const u=t*(x+X)*.5,h=crest((a+b)/2)
   q.box(u,(h+.301)/2,0,.022,h-.114,.024,iron,M.IRON)
   if(l===2){
    q.pole(u,0,h+.077,.069,.022,bronze,M.IRON,.002,5)
    if(i%3===0)for(let j=0;j<7;j++){
     const curl=r=>[u+t*(.089-.086*cos(r*.746)),h-.182+.101*sin(r*.746),.018]
     q.beam(curl(j),curl(j+1),.014,.015,bronze,M.IRON)
    }
   }
  }
 }
}

function garageHouse(f,l){
 const warm={...stucco,color:0xd7c0a2,trim:0xcbb49b}
 walls(f,garagePlan,2.39,warm)
 ridge(f.sub(0,2062.458,E),l,warm,3.451,130.973,137.776,2.367,3.493,null,137.483,3.099,0)
 const q=f.sub(137.483,2062.458,E)
 garage(q,l,4.846,1.997,0x644532,0x886345,0,true)
 q.box(0,2.294,.111,5.312,.224,.461,0xb9a581,M.STUCCO)
 for(const u of both)porchLight(q,l,u*2.744,1.715)
 entry(f.sub(136.267,2059.518,N),l,.187,honey,cream,.868,1.891)
 lights(f.sub(133.387,2059.518,N),l,0,1.568,1.791,.817,3,2,ivory)
}

function casements(f,l){
 const q=f.sub(156.534,2058.589,E)
 lights(q,l,0,4.603,2.472,1.427,3,4,white)
 q.box(0,3.787,.113,2.683,.147,.252,ivory,M.STUCCO)
 for(const t of [-1,0,1]){
  const w=t?.557:.852,x=t*.893,h=t?1.502:1.654,Y=1.069+h
  lights(q,l,x,1.069+h/2,w,h,t?1:2,4,white)
  fan(q,l,x,Y,w,t?.326:.44,white,t?0:2)
 }
 q.box(0,.987,.096,2.635,.107,.236,0xc4b89c,M.STUCCO)
 q.pipe([0,3.432,.019],[0,3.432,.117],.194,0xb59e81,M.STUCCO,.207,9)
 if(l){
  q.pipe([0,3.432,.116],[0,3.466,.238],.089,0x76634d,M.METAL,.111,7)
  q.disk(0,3.466,.24,.091,.085,0xd4b98c,M.MATTE,9)
 }
 drain(f.sub(155.265,2052.44,E),l,0,5.765,0xbba884)
 drain(f.sub(156.534,2061.228,E),l,0,5.763,0xbba884)
 for(const [z,a,xs]of [[2061.422,S,[147.142,150.621,155.37]],[2052.254,N,[147.173,150.464,153.761]]]){
  for(const x of xs){
   const r=f.sub(x,z,a)
   lights(r,l,0,1.918,x<149?1.303:1.051,1.398,2,3,white)
   lights(r,l,0,4.632,x<149?1.327:1.156,1.347,2,3,white)
  }
 }
}

function recessed(f,l){
 const q=f.sub(156.4,2054.342,E)
 lights(q,l,0,4.591,1.718,1.424,2,4,white)
 q.box(0,3.786,.11,1.891,.147,.244,ivory,M.STUCCO)
 entry(q,l,.657,honey,0xcba47c,1.097,2.18)
 for(const t of both){
  lights(q,l,t*.841,1.739,.314,2.066,1,4,ivory)
  q.box(t*1.161,1.866,.611,.228,2.459,1.276,0xd6bd9c,M.STUCCO)
  q.box(t*1.162,1.846,1.264,.235,2.486,.172,ivory,M.STUCCO)
  q.box(t*1.163,3.02,1.264,.285,.131,.236,ivory,M.STUCCO)
  q.box(t*1.16,.766,1.243,.283,.281,.28,0xbea58a,M.STUCCO)
 }
 q.box(0,3.111,.654,2.699,.208,1.459,ivory,M.STUCCO)
 q.box(0,3.234,.688,2.904,.079,1.604,cream,M.STUCCO)
 q.box(0,3.307,.721,2.981,.053,1.688,0xa79a7a,M.METAL)
 number(q.sub(0,1.256),l,0,3.113,1944,iron)
 if(l){
  // A thin climbing stem on the wall to the left of the steps.
  const R=rng(546)
  let v=[-1.764,.14,.147]
  for(let i=0;i<12;i++){
   const a=[-1.737+.109*sin(i*1.974),.364+i*.232,.212+.046*cos(i)]
   q.pipe(v,a,.02,0x755436,M.BARK,.016,4,false)
   for(let k=0;k<3;k++)q.b.spray(q.p(a[0]+R.b(-.131,.139),a[1],a[2]+.042),q.a+R.b(-.382,.351),
    R.b(-.27,.199),.329,.372,R.b(-1.361,1.482),tint(0x638531,R.b(.748,1.17)),M.SHRUB,[.98,.13,0],.913,k%2)
   v=a
  }
 }
}

const bins=[[164.469,2051.089,0x405a37,1.029],[164.462,2051.997,0x363836,.939]]
export const casement=property({
 id:47875,extent:[131.081,2050.602,162.368,2065.844],plan,top:5.818,siding:stucco,
 grounds:[
  strip(131.112,2050.623,162.327,2065.851,loam,M.SOIL,.112),
  strip(131.175,2050.69,141.568,2059.03,grass,M.GRASS,.124),
  strip(141.01,2051.03,142.331,2062.315,0xbeae97,M.AGGREGATE,.143),
  strip(137.481,2059.932,141.236,2065.391,0xc8b499,M.AGGREGATE,.145),
  drive(false,138.216,2063.855,3.067,0xc0b5a8,M.AGGREGATE),
  strip(156.392,2053.327,162.399,2055.37,0xbea68b,M.TRAVERTINE,.149),
  strip(163.789,2053.431,165.071,2055.25,0xc4b5a5,M.AGGREGATE,.141),
  strip(163.817,2055.322,165.091,2061.986,0x967758,M.SOIL,.117),
  ...stoop(156.4,2054.342,E,2.649,1.444,.657,2.284,.293,0xcbb695,M.TRAVERTINE,.149)
 ],
 fences:[
  [131.113,2050.709,131.113,2059.506,1.622,'cedar',0x917061],
  [131.128,2050.742,156.491,2050.742,1.691,'cedar',0xa98569],
  [137.506,2065.673,156.594,2065.684,1.894,'cedar',0xaa724f]
 ],
 beds:[
  ...row(131.984,2051.387,140.727,2051.387,6,1.052,1.546,0x487337),
  ...row(133.192,2058.772,134.797,2058.861,3,.657,.84,0x577338),
  ...row(157.172,2051.621,161.556,2051.241,6,.819,1.106,0x657636),
  ...row(158.432,2055.817,158.371,2061.628,6,.686,.517,0x475e36),
  [159.18,2051.559,.745,1.827,0x40672d],[160.063,2051.986,.564,1.06,0x47572e],
  [157.685,2061.648,.582,1.35,0x9dae57],[158.651,2057.466,.422,1.141,0x465a31],
  [161.331,2055.848,.291,.392,0x95682a],[161.196,2060.239,.519,1.414,0x74723d],
  [164.438,2052.714,.514,.628,0x806835],[164.281,2055.963,.696,.616,0xa77855],
  [164.358,2059.276,.613,.498,0x886a3b],[164.428,2061.251,.572,.541,0x9d774e]
 ],
 posts:bins.map(([x,z])=>[x,z,.329]),
 barriers(g){
  g.poly(garagePlan)
  g.poly(rect(142.208,2052.797,145.479,2061.555))
  g.wall(157.268,2062.346,157.267,2065.362,.062)
  for(const t of both)g.wall(156.4,2054.342+t*1.16,157.732,2054.342+t*1.16,.117)
 },
 build(f,l){
  roofs(f,l)
  garageHouse(f,l)
  casements(f,l)
  recessed(f,l)
  ironGate(f.sub(157.268,2063.851,E),l)
  for(const [x,z,c,h]of bins)cart(f.sub(x,z,E,-.031),l,c,h)
  const R=rng(95762)
  for(let i=0;i<24;i++){
   const x=R.b(159.034,161.992),z=R.b(2055.834,2061.948)
   lily(f,l,x,z,R.b(.259,.521),R.b(.21,.491),tint(0x627231,R.b(.877,1.197)),i%8===1)
  }
 }
})
