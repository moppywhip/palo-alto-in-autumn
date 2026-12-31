// Two-storey gray clapboard house with a shallow front gallery. Its
// doorway, lawn opening and brick verge paving share the same axis.
import {M,rng,tint,pi,sin,cos} from './palette.js'
import {W,E,S,N,both,hipX,hipZ,chimney,walls} from './bryantNeighborsRoof.js'
import {lights,fan,entry,garage,porchLight,drain,balustrade,number,white,cream} from './bryantNeighborsTrim.js'
import {lathe} from './carpentry.js'
import {grass,loam,row,strip,stoop} from './bryantNeighborsYard.js'
import {parked} from './bryantApproachTile.js'
import {property,drive} from './bryantRinconadaYard.js'

const dove=0xa3acae,snow=0xeceadf,chalk=0xe2e1da,leaf=0x445b29
const shell={color:dove,material:M.CLAP,roof:0x807567,trim:snow,gutter:0xbcb9ad,skirt:.322,foundation:0x9a9488}
const entryZ=2165.548,entryX=188.849
const gate=[[179.691,2148.773,179.691,2151.743],
 [179.642,2158.06,179.642,2163.57],[179.642,2163.57,180.642,2164.718],
 [180.642,2166.382,179.642,2167.479],[179.642,2167.479,179.642,2174.989]]

function pickets(f,l){
 // Chamfered returns, an open gate and a short post at each corner.
 const seen=new Set()
 for(const [x,z,X,Z]of gate){
  const w=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x)
  const q=f.sub((x+X)/2,(z+Z)/2,a),n=Math.round(w/.146)
  const k=Math.max(1,Math.round(w/2.174))
  for(const y of [.284,.863])q.box(0,y,0,w,.088,.052,snow,M.PLANK)
  for(let j=0;j<=k;j++){
   const t=j/k,h=w*(t-.5)
   const id=[x+t*(X-x),z+t*(Z-z)].map(v=>v.toFixed(2)).join()
   if(seen.has(id))continue
   seen.add(id)
   q.box(h,.593,0,.116,.974,.118,chalk,M.PLANK,31)
   if(l)q.box(h,1.068,0,.161,.039,.158,white,M.PLANK)
  }
  if(!l){q.front(0,.592,.049,w,.819,snow,M.FENCE);continue}
  for(let j=0;j<n;j++){
   const t=w*((j+.5)/n-.5)
   q.box(t,.564,.039,.069,.765,.039,white,M.PLANK,47)
   q.b.tri(q.p(t-.0345,.946,.059),q.p(t+.0345,.946,.059),q.p(t,1.031,.059),white,M.PLANK)
   if(l===2)q.b.tri(q.p(t+.0345,.946,.019),q.p(t-.0345,.946,.019),q.p(t,1.031,.019),chalk,M.PLANK)
  }
 }
}

function balcony(q,l){
 // The central, taller section of the Palladian window has a semicircular fan.
 entry(q,l,.438,0x842d25,white,1.046,2.069)
 lights(q,l,0,4.045,1.053,1.584,1,-3,snow)
 fan(q,l,0,4.904,1.138,.525,snow,4)
 for(const t of both){
  lights(q,l,t*.817,4.024,.378,1.594,1,-2,snow)
  lights(q,l,t*.77,1.547,.316,1.814,1,-2,white)
  q.box(t*1.032,1.582,.075,.137,2.323,.154,snow,M.PLANK)
  porchLight(q,l,t*1.427,2.063,0x3d403a)
  lathe(q,t*1.268,1.448,.436,2.351,.133,white,l)
  balustrade(q.sub(t*1.338,.881,t>0?-pi/2:pi/2),l,1.474,3.041,3.732,white,.071)
  for(const v of [.212,1.596]){
   q.box(t*1.335,3.417,v,.073,.768,.078,white,M.PLANK)
   if(l)q.box(t*1.335,3.812,v,.108,.052,.109,white,M.PLANK)
  }
 }
 q.box(0,2.842,.814,3.119,.221,1.631,cream,M.PLANK)
 q.box(0,2.982,.844,3.247,.094,1.689,white,M.PLANK)
 q.box(0,3.047,.862,3.193,.042,1.683,0xaea89c,M.METAL)
 q.box(0,2.692,.174,2.345,.104,.315,white,M.PLANK)
 balustrade(q.sub(0,1.614),l,2.663,3.076,3.741,white,.073)
 number(q.sub(0,1.496),l,0,2.859,'2025',0x49493d)
 if(l)for(let j=-10;j<=10;j++)q.box(.138*j,2.918,1.643,.062,.067,.06,snow,M.PLANK,29)
 if(l===2){
  const R=rng(21111)
  // The wreath seen on the red panel is hung clear of the brass hardware.
  for(let j=0;j<26;j++){
   const t=j*pi/13
   q.b.spray(q.p(.216*cos(t),1.907+.224*sin(t),.161),q.a,.03,.119,.145,t,
    tint(0x546132,R.b(.713,1.361)),M.SHRUB,[-q.v,0,q.u],1,j%2)
  }
  for(const t of both)q.beam([0,1.724,.195],[.077*t,1.552,.206],.036,.028,0xb68246,M.FABRIC)
 }
}

function gallery(f,l){
 const q=f.sub(entryX,entryZ,W)
 balcony(q,l)
 for(const z of [2160.31,2162.617,2168.608,2170.943]){
  const u=z-entryZ
  lights(q,l,u,1.661,.994,1.691,1,-3,snow,white)
  lights(q,l,u,4.412,.96,1.404,1,-3,white,snow)
 }
 for(const z of [2153.364,2156.477]){
  const garageWall=f.sub(187.94,z,W)
  garage(garageWall,l,2.669,2.223,0x989d9a,white,0,true)
  lights(garageWall,l,0,4.286,1.042,1.423,1,-3,white,snow)
 }
 for(const z of [2151.082,2158.651])drain(f.sub(187.94,z,W),l,0,5.719,chalk)
 drain(q,l,2172.742-entryZ,5.738,chalk)
 if(l){
  for(const [x,z,Z]of [[187.94,2150.851,2158.954],[entryX,2158.98,2173.04]]){
   const t=f.sub(x,(Z+z)*.5,W)
   for(const s of both)t.box((Z-z-.115)*.5*s,3.005,.021,.113,5.611,.082,white,M.PLANK,29)
  }
  for(let j=0;j<17;j++)f.flat(178.947+.531*j,.149,2165.552,.012,1.492,0x793f33,M.BRICK)
 }
}
function roof(f,l){
 // At the southeast step in the footprint the high ridge forks. A valley
 // falls diagonally to the inside corner beside the single-storey wing.
 const a=[188.271,5.631,2150.409],b=[188.271,5.631,2173.413],c=[197.432,5.631,2173.413]
 const d=[197.432,5.631,2170.949],e=[199.827,5.631,2170.949],j=[199.827,5.631,2150.409]
 const p=[194.071,8.394,2156.127],q=[194.071,8.394,2165.303]
 const r=[192.921,7.859,2166.426],s=[192.921,7.859,2168.932]
 for(const [u,v,...pts]of [[a,b,s,r,q,p],[b,c,s],[c,d,r,s],[d,e,q,r],[e,j,p,q],[j,a,p]]){
  const x=(u[0]===v[0]?2:0),other=2-x
  const tex=t=>[(t[x]-u[x])*.368,Math.hypot(t[other]-u[other],t[1]-u[1])*.368]
  let prev=v
  for(const t of pts){
   f.b.tri(f.p(...u),f.p(...prev),f.p(...t),shell.roof,M.ROOF,null,[0,0,...tex(prev),...tex(t)])
   f.b.tri(f.p(t[0],t[1]-.131,t[2]),f.p(prev[0],prev[1]-.131,prev[2]),
    f.p(u[0],u[1]-.131,u[2]),0xc3bfb1,M.PLANK)
   prev=t
  }
  f.beam([u[0],5.542,u[2]],[v[0],5.542,v[2]],.184,.124,snow,M.PLANK)
  if(l)f.beam([u[0],5.602,u[2]],[v[0],5.602,v[2]],.102,.171,shell.gutter,M.METAL)
 }
 for(const [u,v]of [[p,q],[q,r],[r,s],[a,p],[j,p],[e,q],[b,s],[c,s]])f.beam(u,v,.059,.116,0x8f8172,M.ROOF)
 f.beam(r,d,.033,.119,0x635e57,M.METAL)
 hipX(f,l,shell,187.486,2150.641,195.694,2159.129,5.576,7.608,4.059,2.384)
 hipZ(f,l,shell,196.648,2161.594,201.656,2173.227,2.987,4.233,2.531,2.509)
 hipZ(f,l,shell,198.048,2156.24,201.202,2160.721,2.939,3.843,1.407,1.479)
 chimney(f,l,196.53,2154.37,.793,.717,7.619,0xd1cbc1,M.STUCCO,5.237)
 chimney(f,l,199.014,2164.732,.66,.781,6.947,0xd2c9b7,M.STUCCO,4.592)
 if(l){
  // Recessed skylight laid parallel to the west slope.
  const q=f.sub(193.174,2161.454,W)
  q.b.quad(q.p(-.384,7.785,.527),q.p(.384,7.785,.527),q.p(.384,8.302,-.53),
   q.p(-.384,8.302,-.53),0x465864,M.GLASS)
  for(const t of both)q.beam([.403*t,7.765,.556],[.403*t,8.312,-.564],.079,.074,0xa9a697,M.METAL)
 }
}

function rear(f,l){
 for(const side of both){
  const a=side>0?S:N,z=side>0?2173.042:2150.844
  for(const x of [190.712,193.929,196.023]){
   const q=f.sub(x,z,a)
   for(const y of [1.791,4.343])lights(q,l,0,y,1.253,1.365,2,-2,white)
  }
 }
 for(const z of [2152.714,2158.458,2162.239,2165.94,2168.768]){
  lights(f.sub(199.401,z,E),l,0,4.382,1.319,1.385,2,-2,white)
 }
 lights(f.sub(197.034,2171.601,E),l,0,4.346,1.16,1.359,2,-2,white)
 for(const z of [2165.823,2168.104,2171.295])lights(f.sub(201.098,z,E),l,0,1.664,1.778,1.655,2,-2,white)
 lights(f.sub(200.801,2158.472,E),l,0,1.737,1.754,1.579,2,-2,white)
 lights(f.sub(199.401,2153.37,E),l,0,1.739,1.564,1.411,2,-2,white)
 entry(f.sub(199.401,2161.417,E),l,.251,0x756b56,cream,.934,2.111,3)
}
const sedan=parked([183.941,2156.463,S,2,0x212526,.146])
export const portico=property({
 id:48287,siding:shell,extent:[178.719,2148.574,221.57,2175.332],
 plan:[187.94,2150.844,187.94,2158.967,188.849,2158.967,188.849,2173.042,
  197.034,2173.042,197.034,2170.525,199.401,2170.525,199.401,2150.844],
 top:[5.749,5.714,5.746,5.692,5.713,5.639,5.671,5.706],
 grounds:[
  strip(178.743,2148.61,221.53,2175.292,loam,M.SOIL,.113),
  strip(179.805,2157.971,188.81,2173.689,0x788a46,M.GRASS,.126),
  strip(202.694,2149.351,220.942,2174.637,grass,M.GRASS,.123),
  drive(true,187.984,2154.89,5.861,0xb7b2a2),
  strip(178.702,2164.783,188.869,2166.313,0xa65e46,M.BRICKWALK,.147),
  strip(176.074,2164.792,177.354,2166.303,0xa9644c,M.BRICKWALK,.135),
  strip(176.089,2148.523,177.28,2151.953,loam,M.SOIL,.123),
  strip(176.053,2158.274,177.28,2164.76,loam,M.SOIL,.122),
  strip(176.06,2166.32,177.272,2175.818,loam,M.SOIL,.122),
  ...stoop(entryX,entryZ,W,3.011,1.63,.438,1.851,.336,0xaf6a4a,M.BRICKWALK,.147),
  strip(199.398,2160.59,206.56,2172.442,0xc5b7a1,M.AGGREGATE,.146),
  ...stoop(199.401,2161.417,E,1.366,.427,.251,1.182,.224,0xb99a7f,M.TRAVERTINE,.146)
 ],
 fences:[
  [179.542,2148.677,221.544,2148.681,1.798,'cedar',0x937153],
  [221.514,2148.68,221.514,2175.292,1.769,'cedar',0x805635],
  [187.931,2148.71,187.932,2150.816,1.748,'cedar',0xa3a19a],
  [188.862,2173.08,188.863,2175.353,1.412,'cedar',0xb1aa93]
 ],
 posts:[[187.401,entryZ-1.268,.137],[187.401,entryZ+1.268,.137],[181.775,2159.343,.047]],
 beds:[
  ...row(179.073,2148.472,179.076,2151.769,6,.544,.56,0x435330),
  ...row(179.106,2158.051,179.082,2163.509,12,.486,.457,0x42532f),
  ...row(179.083,2163.458,179.949,2164.573,3,.541,.672,leaf),
  ...row(179.164,2167.476,180.05,2166.632,3,.513,.592,leaf),
  ...row(179.086,2167.636,179.079,2174.973,17,.491,.508,0x495d2e),
  ...row(187.984,2159.246,187.894,2163.844,7,.727,.898,leaf),
  ...row(187.945,2167.251,187.916,2172.526,8,.758,.844,leaf),
  ...row(188.698,2174.456,197.023,2174.468,5,.977,1.617,0x596d2b),
  ...row(180.647,2149.632,187.334,2149.583,5,1.514,2.808,0x4c6336),
  ...row(181.327,2174.295,187.949,2174.294,5,1.14,1.571,0x506530),
  ...row(176.714,2148.621,176.737,2151.861,5,.598,.463,0x49612b),
  ...row(176.709,2158.568,176.713,2164.715,10,.545,.412,0x526238),
  ...row(176.686,2166.445,176.647,2175.899,14,.576,.433,0x4a5b2f),
  ...row(176.271,2158.705,176.276,2164.582,10,-.419,.309,0x587139),
  ...row(176.307,2166.481,176.287,2175.693,13,-.431,.313,0x4a7233),
  [186.951,2163.72,.738,1.573,0x4b6134,0xb48b69],[186.938,2167.338,.772,1.409,leaf],
  [186.868,2168.957,.857,1.535,leaf],[186.502,2160.912,1.146,1.872,0x69703a],
  [181.144,2149.694,1.352,3.294,0x546533],[179.931,2150.743,.86,1.691,0x627234],
  ...row(220.641,2149.271,220.651,2174.653,12,1.043,1.855,0x465a2f)
 ],
 build(f,l){
  walls(f,[199.38,2162.76,201.098,2164.112,201.098,2173.012,197.027,2173.012,197.027,2170.513,199.38,2170.513],3.047,shell)
  walls(f,[199.383,2156.349,200.801,2157.338,200.801,2159.809,199.383,2160.641],2.981,shell)
  roof(f,l)
  rear(f,l)
  gallery(f,l)
  pickets(f,l)
  // A slim white pole rises immediately beyond the lawn side of the fence.
  f.pole(181.775,2159.343,.102,5.741,.043,0xe0deda,M.METAL,.029,7)
  f.ball(181.775,5.862,2159.343,.052,0xba9051,M.METAL,.052,.052,6)
 },
 extra:sedan.extra,
 barriers(g){
  sedan.barriers(g)
  g.poly([199.398,2162.76,201.098,2164.112,201.098,2173.012,197.027,2173.012,197.027,2170.513,199.398,2170.513])
  g.poly([199.401,2156.349,200.801,2157.338,200.801,2159.809,199.401,2160.641])
  for(const p of gate)g.wall(...p,.059)
 }
})
