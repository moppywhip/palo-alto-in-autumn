// 1701 Bryant. Behind the long green boundary the two-storey brick
// house has a shallow cross hip and covered galleries along both sides.
// The garage sits across two adjoining parcels from the public walk.
import {M,tint,rng,pi} from './palette.js'
import {E,N,S,W,both,rect,hipX,hipZ,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,porchLight,entry,number,drain,garage} from './bryantNeighborsTrim.js'
import {strip,slab,ribbon,grass,row,stoop} from './bryantNeighborsYard.js'
import {sedge} from './bryantNeighborsGrass.js'
import {parked} from './bryantApproachTile.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge} from './bryantRinconadaLowell.js'

const trim=0xe5dfd0,red=0x935440,ink=0x3b3a34
const roof=0x56544e
const paint={color:red,trim,roof,material:M.BRICK,skirt:.409,foundation:0x988675}
const wood={color:0x988263,trim:0xb69f7d,roof:0x686761,material:M.PLANK,finish:M.TIN}
const siding={color:0xc3b096,trim,roof,material:M.CLAP,skirt:.233}
const plan=[197.441,1728.771,197.441,1738.201,211.193,1738.201,211.193,1741.251,
 219.671,1741.251,219.671,1725.943,211.106,1725.943,211.106,1728.771]

// The northern outbuilding is only two metres tall at its lower edge.
// It is separate from the much taller two-part coach house.
export const toolShed=property({
 id:63655,plan:rect(234.005,1728.707,240.098,1731.954),
 top:[[1.947,2.435],2.435,[2.435,1.947],1.947],siding:wood,
 extent:[233.648,1728.312,240.509,1732.225],
 build(f,l){
  shed(f.sub(237.041,1728.534,N),l,wood,6.532,3.614,1.98,2.577)
  const q=f.sub(237.088,1731.958)
  const door=0x605c48
  for(const s of both){
   q.box(s*.493,1.199,.061,.973,2.119,.086,door,M.PLANK,31)
   if(l){
    q.beam([s*.944,.217,.119],[s*.118,1.113,.119],.096,.063,wood.trim,M.PLANK)
    for(const y of [.217,1.159,2.198])q.box(s*.491,y,.131,.96,.081,.049,wood.trim,M.PLANK)
    q.box(s*.092,1.244,.146,.034,.232,.057,ink,M.IRON)
   }
   lights(q,l,2.016*s,1.647,.991,.733,2,1,wood.trim)
  }
 }
})
export const motorCourt=property({
 id:50787,plan:[232.826,1758.483,232.826,1764.583,233.116,1764.583,233.116,1769.423,240.311,1769.423,240.311,1758.483],
 top:[3.671,5.381,5.274,5.288,3.696,3.696],siding,
 extent:[232.261,1757.932,240.871,1769.929],
 build(f,l){
  hipZ(f,l,siding,232.516,1758.069,240.723,1765.769,3.638,5.414,3.829,.277)
  hipX(f,l,siding,232.77,1764.286,240.66,1769.788,5.258,6.574,2.226,2.517)
  f.sub(240.316,1767.012,E).front(0,4.455,0,4.883,1.638,siding.color,M.CLAP)
  f.sub(236.699,1764.584,N).front(0,4.453,0,7.238,1.682,siding.color,M.CLAP)
  const q=f.sub(236.581,1758.476,N)
  for(const s of both){
   garage(q.sub(1.664*s,0),l,2.918,2.419,0xc9c7b6,trim,4)
   porchLight(q,l,3.483*s,2.409,ink)
   lights(f.sub(236.662,1769.428),l,s*1.844,4.239,1.621,1.286,2,2,trim)
  }
  for(const a of [E,W]){
   const side=f.sub(a===W?233.111:240.318,1766.996,a)
   lights(side,l,0,4.241,1.636,1.151,2,2,trim)
   entry(side,l,.166,0x604335,trim,1.131,2.298,3)
  }
  for(const z of [1760.221,1762.963])lights(f.sub(232.821,z,W),l,0,1.915,1.669,1.288,2,2,trim)
 }
})

const entryZ=1727.574
const entryX=198.184
function silhouette(f,l){
 hipX(f,l,paint,197.134,1728.777,215.856,1738.489,5.787,7.602,4.896,.711)
 hipZ(f,l,paint,210.819,1725.508,219.978,1741.779,5.824,7.531,4.384,4.081)
 chimney(f,l,197.876,1733.717,.876,1.073,8.436,red,M.BRICK,5.226)
 chimney(f,l,211.214,1734.688,.593,.499,8.312,red,M.BRICK,7.135)
 for(const [x,z,y]of [[217.053,1731.171,6.643],[216.394,1731.451,6.732],
   [215.796,1729.416,7.081],[206.703,1734.585,7.137],[203.386,1734.635,7.172]]){
  f.pole(x,z,y,.416,.066,0x726c62,M.METAL,.084,6,true)
  f.pole(x,z,y+.391,.067,.107,0x46423c,M.METAL,.118,6,true)
 }
 if(l){
  const q=f.sub(204.923,1731.339)
  const pitch=1.82/4.811
  for(const x of [-.973,.912]){
   const pane=(u,v,off)=>q.p(x+u,6.833+pitch*v+off,v)
   q.b.quad(pane(-.369,-.798,.081),pane(-.369,.862,.081),pane(.369,.862,.081),pane(.369,-.798,.081),0x71716a,M.GLASS)
   for(const t of both)q.beam([x+t*.391,6.914-.798*pitch,-.798],[x+t*.391,6.914+.862*pitch,.862],.081,.06,ink,M.IRON)
   for(const z of [-.798,.862])q.box(x,6.914+z*pitch,z,.832,.079,.077,ink,M.IRON)
  }
 }
}
function wallsAndPorches(f,l){
 const dark=0x46392a
 const q=f.sub(197.432,1733.727,W)
 for(const side of both){
  lights(q,l,side*2.722,4.717,2.787,1.516,3,-2,trim)
  lights(q,l,side*2.548,1.818,2.393,1.532,3,-2,trim)
  if(l)for(const y of [1.017,3.918])q.box(side*2.653,y,.113,2.881,.076,.215,0x9c8d77,M.STONE)
 }
 lights(q,l,0,4.753,1.411,1.372,2,-2,trim)
 lights(q,l,0,1.853,1.38,1.331,2,-2,trim)
 for(const side of both)drain(q,l,side*4.381,5.767,dark)
 const end=f.sub(219.683,1733.653,E)
 for(const u of [-6.092,-2.17,2.206,6.208]){
  lights(end,l,u,4.45,2.071,1.521,2,-3,trim)
  lights(end,l,u,1.693,2.183,1.664,2,-3,trim)
 }
 // A low lean-to on either side extends beyond the principal outline.
 // The outer brick piers alternate with tall glazed sections.
 const outer=f.sub(204.731,1740.839)
 shed(outer,l,paint,13.546,2.706,3.462,3.756)
 shed(f.sub(204.421,1726.362,N),l,paint,13.429,2.564,3.318,3.557)
 for(const s of both){
  const z=s<0?1728.757:1738.213
  const walk=f.sub(204.301,z,s<0?N:S)
  for(const u of [-4.663,-1.588,1.642,4.694]){
   lights(walk,l,u,4.597,2.104,1.442,2,3,trim)
   if(s===1&&u===1.642)entry(walk.sub(u,0),l,.283,dark,trim,1.261,2.394,3)
   else lights(walk,l,u,1.74,2.031,1.719,2,-2,trim)
  }
 }
 const side=f.sub(215.461,1741.257,S)
 for(const u of [-2.174,2.137]){
  lights(side,l,u,1.674,2.312,1.772,3,-2,trim)
  lights(side,l,u,4.474,2.398,1.623,3,-2,trim)
 }
 for(const x of [213.07,217.462]){
  const r=f.sub(x,1725.932,N)
  lights(r,l,0,1.896,2.269,1.471,3,3,trim)
  lights(r,l,0,4.522,2.221,1.424,3,3,trim)
 }
 for(const [z,n]of [[1726.644,5],[1740.52,5]]){
  for(let j=0;j<=n;j++){
   const x=198.199+j*12.711/n
   f.box(x,1.728,z,.294,3.049,.341,red,M.BRICK,15)
   f.box(x,3.148,z,.427,.196,.39,0xc0a184,M.STONE)
   if(!j)continue
   const p=f.sub(x-1.271,z,z<1730?N:S)
   if(z<1730){
    p.box(0,.714,0,2.337,.946,.225,red,M.BRICK,31)
    p.box(0,1.216,0,2.423,.071,.297,0xba9e7f,M.STONE)
    continue
   }
   if(j===4)continue
   p.box(0,1.735,0,2.307,2.931,.114,0xbb946d,M.PLANK,15)
   lights(p.sub(0,.056),l,0,1.831,2.153,1.96,3,-2,trim)
  }
  f.box(204.581,3.169,z,12.948,.313,.325,0xaa6e54,M.BRICK)
 }
 const north=f.sub(entryX,entryZ,W)
 north.box(0,1.741,-.192,2.216,3.236,.379,red,M.BRICK,15)
 entry(north,l,.391,0x54452e,trim,1.181,2.318,3)
 porchLight(north,l,.829,2.207,dark)
 number(north,l,0,3.029,'1701',trim)
 const south=f.sub(198.109,1739.351,W)
 south.box(0,1.671,-.182,2.346,3.154,.344,red,M.BRICK,15)
 entry(south,l,.312,0x554833,0xa68967,1.159,2.239)
 porchLight(south,l,.841,2.274,dark)
}

const courtZ=1738.658,pathZ=1730.737
const sandstone=0xc2ad8d
const longDrive=[
 188.25,1737.089,197.761,1737.052,198.284,1741.581,210.092,1741.522,210.629,1742.317,
 218.263,1742.55,224.576,1741.072,229.872,1737.582,233.568,1736.018,239.278,1734.616,
 239.011,1745.61,240.027,1758.531,232.93,1758.531,231.658,1755.653,232.291,1748.414,
 231.273,1742.567,225.387,1745.034,218.535,1746.458,212.404,1746.694,209.914,1747.472,
 194.623,1747.339,194.356,1745.383,194.079,1743.921,192.311,1743.521,192.412,1747.182,
 188.527,1747.179,188.02,1740.553]
const path=[178.914,pathZ,181.874,pathZ,185.891,1728.367,190.652,1726.018,
 193.183,1725.472,195.442,1725.284,196.173,1726.251,196.392,entryZ,197.782,entryZ]
const grounds=[
 strip(179.112,1723.879,210.111,1749.559,grass,M.GRASS,.118),
 strip(187.698,1733.931,194.621,1736.492,0x618342,M.GRASS,.122),
 strip(179.153,1741.22,188.242,1749.419,0x6e452c,M.SOIL,.123),
 strip(181.48,1725.621,187.586,1728.142,0x67452c,M.SOIL,.124),
 strip(220.117,1728.742,240.244,1758.273,0x6d5035,M.SOIL,.119),
 strip(219.57,1749.257,230.13,1757.733,grass,M.GRASS,.126),
 strip(232.164,1731.831,240.161,1736.215,0x978364,M.GRAVEL,.138),
 // Two gates. The northern path curves around the small red maple,
 // while the gravel drive continues behind the whole 1703 property.
 ribbon(1.204,path,0xaf735b,M.BRICKWALK,.154),
 strip(179.001,1730.157,181.031,1731.422,0x96523c,M.BRICKWALK,.148),
 strip(198.05,1726.453,211.196,1728.968,sandstone,M.LIMESTONE,.389),
 strip(197.916,1738.117,211.472,1740.668,sandstone,M.LIMESTONE,.311),
 ...stoop(entryX+.002,entryZ,W,2.029,1.237,.391,1.718,.364,sandstone,M.LIMESTONE,.153),
 ...stoop(198.114,1739.351,W,2.037,1.426,.312,1.899,.382,sandstone,M.LIMESTONE,.143),
 drive(true,189.003,courtZ,3.678,0xb19776,M.GRAVEL),
 slab(longDrive,0xad9271,M.GRAVEL,.144),
 strip(225.815,1740.42,227.204,1748.931,0xa77b5c,M.BRICKWALK,.141),
 strip(176.461,1730.631,177.581,1731.704,0xb9ac99,M.CONCRETE,.14),
 verge(true,1723.798,1730.731),verge(true,1731.681,1736.627),verge(true,1740.887,1749.919)
]
const green=0x435828
const fences=[
 [179.947,1723.826,179.949,1729.841,1.158,'clipped',0x476132,.732],
 [179.949,1731.568,179.949,1736.73,1.233,'clipped',0x385621,.813],
 [180.115,1740.721,180.123,1749.374,1.988,'hedge',0x30421e,1.094],
 [180.341,1736.497,195.519,1736.508,1.313,'clipped',0x446325,.663],
 [180.351,1740.818,187.344,1740.822,1.478,'clipped',0x3d5823,.726],
 [180.351,1749.338,188.623,1749.331,1.779,'hedge',0x445b2b,.884],
 [181.681,1723.933,208.282,1723.949,1.912,'clipped',0x46642b,.512],
 [210.54,1723.507,222.394,1723.511,1.722,'cedar',0x8f6849,.152],
 [222.412,1724.434,240.21,1728.295,2.021,'clipped',green,.525],
 [240.489,1732.18,240.487,1758.154,1.934,'cedar',0x7b5b40,.128],
 [192.741,1747.686,217.562,1747.814,1.692,'clipped',green,.735],
 [222.201,1747.18,230.442,1747.322,1.645,'hedge',0x48572b,.738],
 [222.523,1747.561,222.523,1757.837,1.568,'hedge',0x3c5326,.912],
 [230.841,1748.152,230.869,1757.706,1.728,'clipped',0x415727,.625]
]
const beds=[
 ...row(181.021,1724.922,187.483,1724.895,6,1.114,1.329,0x48652c),
 ...row(180.761,1727.334,181.018,1728.872,4,.589,.967,green,0xe8c49e),
 ...row(181.071,1732.571,181.437,1735.858,5,.829,1.144,green),
 ...row(187.347,1732.666,187.349,1736.119,6,.58,.761,0x5e7d39),
 ...row(180.611,1741.55,185.017,1741.524,5,1.168,2.383,green),
 ...row(181.115,1747.275,181.113,1741.225,7,1.046,1.616,0x374d23),
 ...row(187.295,1741.336,187.28,1747.382,5,.956,1.622,0x52652b),
 ...row(196.779,1729.983,196.616,1736.231,8,.589,.584,0x45622f),
 ...row(193.116,1733.674,193.327,1736.138,4,.633,.926,0x606f34),
 ...row(197.504,1741.318,205.675,1741.322,9,.591,.684,0x5a7235),
 ...row(210.001,1741.821,217.598,1741.811,8,.637,.882,green),
 ...row(220.52,1726.824,220.398,1740.414,11,1.114,1.211,0x446428),
 ...row(221.639,1730.447,231.185,1730.225,9,1.128,1.62,0x405725),
 ...row(233.489,1732.871,239.864,1732.705,6,.578,.592,0x43582b),
 ...row(192.812,1745.172,193.774,1745.669,3,.723,1.213,0x3e552a,0xc97069),
 ...row(176.967,1724.337,176.947,1728.036,5,.371,.516,0x536937),
 ...row(176.978,1732.844,176.988,1735.467,5,.398,.44,0x4e6229),
 ...row(176.951,1741.438,176.897,1748.69,8,.445,.503,0x516b34)
]
const vehicle=parked([190.317,1744.716,-pi/2-.036,6,0xe3e2d9,.144])
function gate(q,l,w,h,n){
 const rail=0x3a3631
 for(const s of both){
  const x=s*(w/2-.033)
  q.box(x,.226+h/2,0,.064,h+.141,.071,rail,M.METAL,31)
  if(l)q.pole(x,0,h+.286,.056,.054,0x634939,M.METAL,.021,6,true)
 }
 for(const y of [.238,h+.206])q.box(0,y,.019,w,.035,.034,rail,M.IRON)
 if(!l){
  q.front(0,.214+h/2,.013,w,h,rail,M.FENCE)
  return
 }
 for(let j=0;j<n;j++){
  const u=j*w/n-w/2,v=u+w/n
  q.beam([u,.24,.029],[v,h+.206,.029],.017,.022,rail,M.IRON)
  q.beam([v,.24,.006],[u,h+.206,.006],.017,.022,rail,M.IRON)
 }
 q.box(0,.22+h/2,.014,.043,h,.045,rail,M.IRON)
 q.box(.049,.986,.043,.155,.051,.067,0x5e5944,M.METAL)
}
export const brickCourt=property({
 id:63656,plan,top:5.912,siding:paint,extent:[176.217,1723.258,240.629,1769.791],
 grounds,beds,fences,
 extra:vehicle.extra,
 barriers(g){
  vehicle.barriers(g)
  g.wall(179.997,1736.791,179.997,1740.561,.073)
  g.wall(179.967,1730.008,179.967,1731.444,.048)
  g.wall(entryX,1726.616,entryX,1728.771,.098)
  g.wall(198.109,1738.18,198.109,1740.537,.146)
  g.wall(198.199,1726.644,210.91,1726.644,.117)
  g.wall(198.199,1740.52,205.803,1740.52,.117)
  g.wall(208.366,1740.52,210.91,1740.52,.117)
 },
 build(f,l){
  silhouette(f,l)
  wallsAndPorches(f,l)
  gate(f.sub(179.997,courtZ,W),l,3.769,.949,6)
  gate(f.sub(179.967,pathZ,W),l,1.464,.942,2)
  const R=rng(1701)
  for(let t=1723.973;t<1749.74;t+=R.b(.542,1.177)){
   if(t>1729.676&&t<1731.98||t>1736.388&&t<1741.032)continue
   sedge(f,176.866+R.b(-.241,.192),t,.441,R.b(.311,.549),tint(0x737f36,R.b(.78,1.22)),R)
  }
 }
})
