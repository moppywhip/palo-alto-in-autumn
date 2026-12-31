// The lane on either side of Birch connects the two garage approaches.
// Keep the diagonal spot by the rail and the short service courts distinct
// from the public curb lane. Heights here are the tops of the fitted slabs.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {sign} from './atlas.js'
import {tuft,bush} from './garden.js'
import {fleet} from './calWestGrantParking.js'
import {hedge} from './calYaleLots.js'
import {yard} from './calGrantSouthPaving.js'

const asphalt=.135,tan=.144,paint=0xd1c9b6
const vehicle=fleet([
 [98.713,39.838,.846,8,0xe7e3d9,.148],
 [181.875,49.481,.156,0,0x767778,asphalt],
 [188.538,48.951,pi/2+.018,1,0xcaccca,asphalt],
 [197.721,48.918,pi/2-.026,11,0x383c44,asphalt]
])

const west=[
 [[100.756,14.183,101.776,14.183,101.899,38.204,102.422,42.286,103.109,50.923,
  96.606,50.873,96.606,46.91,97.178,46.91,97.178,41.717,100.756,41.717],asphalt,0x776f62,M.ROAD],
 [[101.441,42.283,101.937,42.318,102.623,47.937,102.283,48.402,101.727,48.292,101.418,45.714],.164,0x685338,M.SOIL]
]
const proBono=[
 [[121.803,15.926,122.121,15.926,122.121,39.505,122.346,39.505,122.346,49.042,121.742,49.042],.136,0xa8947b,M.CONCRETE],
 [[147.385,39.616,149.43,39.616,149.43,13.259,150.036,13.259,150.036,50.582,147.385,50.582],tan,0xa79783,M.CONCRETE],
 [[121.767,51.883,147.39,51.883,147.39,53.898,121.747,53.786],asphalt,0x7f7669,M.ROAD]
]
const shops=[
 [[179.144,46.157,208.548,46.157,208.548,49.989,215.927,49.989,215.927,51.467,179.144,51.258],asphalt,0x716a62,M.ROAD],
 [[215.91,26.518,219.446,26.518,219.446,51.394,215.91,51.394],tan,0x958875,M.CONCRETE]
]
// The asphalt strip between the rear civic walk and the painted lane
// tapers to the east. Another short flare finishes it at the Park walk.
const lip=x=>55.378+(x-122.698)*.00734
const back=x=>56.075+(x-122.698)*.00442
function gutter(x,X){
 return [[x,lip(x),X,lip(X),X,back(X),x,back(x)],.133,0x766d62,M.ROAD]
}
const corner=[
 gutter(222.774,230.786),
 [[230.786,lip(230.786),236.516,56.198,236.516,57.937,230.786,back(230.786)],.133,0x766d62,M.ROAD],
 [[222.916,51.514,233.979,51.514,233.979,52.244,222.916,52.244],.172,0x5e4c34,M.SOIL]
]
function grating(q,l,y){
 q.flat(0,y+.005,0,.681,.511,0x625e54,M.METAL)
 q.flat(0,y+.009,0,.61,.443,0x383834,M.METAL)
 if(l)for(let i=0;i<8;i++)q.flat((i-3.5)*.072,y+.012,0,.022,.419,0x787164,M.METAL)
}
function container(q,l,g,blue){
 if(g)return g.rect(q,0,0,1.913,1.284,.032)
 const c=blue?0x2776a1:0x484f4c,band=blue?0x1f5c79:0x333937
 q.box(0,.933,0,1.914,1.254,1.181,c,M.METAL)
 q.box(0,1.524,.007,2.02,.099,1.296,band,M.METAL)
 q.box(0,.417,.584,1.948,.132,.067,band,M.METAL)
 for(let k of [-1,1]){
  q.box(k*.501,1.634,.002,.984,.124,1.22,0x2a3031,M.MATTE)
  if(l)for(let j=0;j<6;j++)q.box(k*(.091+j*.164),1.711,.009,.069,.048,1.135,0x32373a,M.MATTE)
  for(let z of [-.412,.369]){
   q.box(k*.749,.316,z,.172,.114,.12,0x817c71,M.METAL)
   q.pipe([k*.759,.226,z-.055],[k*.759,.226,z+.055],.092,0x2c2e2e,M.MATTE,.092,l?9:5)
  }
 }
 q.front(0,1.114,.601,.592,.304,0xd5c8ac,M.METAL)
 if(l){
  q.front(0,1.191,.607,.388,.037,0x50564c,M.METAL)
  q.front(0,1.101,.608,.432,.016,0x795941,M.METAL)
  q.front(0,1.041,.609,.281,.013,0x795941,M.METAL)
  for(let s of [-1,1])q.box(s*.961,.831,0,.061,.187,1.341,band,M.METAL)
 }
}
function utility(f,l,g){
 const p=f.sub(101.852,45.831,-pi/2+.117)
 if(g){
  vehicle.occupy(g)
  g.rect(p,0,0,1.398,.592,.041)
  return
 }
 const c=0xbcb3a1,warm=0x948b7b
 p.box(0,.206,0,1.404,.126,.611,warm,M.CONCRETE,31)
 p.box(0,.831,0,1.299,1.169,.53,c,M.METAL)
 p.box(0,1.434,0,1.348,.047,.564,0xd8d0be,M.METAL)
 for(let i of [-1,1]){
  const q=p.sub(0,0,i<0?pi:0)
  q.front(0,.841,.269,1.192,1.017,0xafa699,M.METAL)
  for(let s of [-1,1]){
   q.front(s*.297,.847,.271,.571,.978,0xc4bcae,M.METAL)
   if(l){
    q.box(s*.058,.821,.282,.038,.099,.024,0x574d43,M.METAL)
    for(let h=0;h<5;h++)q.front(s*.303,.428+h*.034,.275,.326,.013,0x8b8374,M.METAL)
   }
  }
  if(l)q.front(-.304,1.209,.277,.171,.06,0xa96d32,M.MATTE)
 }
 const R=rng(91)
 for(let x of [-1.607,1.449,1.867])bush(p,x,.137,0,.286,.397,0x666b3b,R,0)
 if(l)for(let j=0;j<6;j++)tuft(p,-2.064-j*.196,.141,0,.217,.246,0x979352,R)
 grating(f.sub(98.951,48.712,.021),l,asphalt)
}
function delivery(f,l,g){
 const q=f.sub(122.548,53.056,pi/2+.071)
 container(f.sub(129.451,52.903,.023),l,g,true)
 if(g)return g.post(q,0,0,.042)
 q.pole(0,0,.12,2.733,.041,0x999183,M.METAL,.032,7)
 q.disk(0,2.329,.054,.378,.378,0xe7e4d9,M.METAL,18)
 q.disk(0,2.329,.059,.354,.354,0xb33729,M.METAL,18)
 q.sub(0,0,pi).disk(0,2.329,-.043,.375,.375,0xaba798,M.METAL,18)
 q.front(0,2.329,.061,.632,.117,0xeee7d8,M.METAL)
 if(l){
  sign(q,0,2.503,.065,.444,.119,'DO NOT',0xfff4db,'Sans',712,1)
  sign(q,0,2.151,.065,.456,.118,'ENTER',0xfff4db,'Sans',712,1)
 }
 for(let j=0;j<4;j++)f.flat(148.776,tan+.003,41.672+j*2.173,2.46,.022,0x716858,M.CONCRETE)
 grating(f.sub(148.996,45.116),l,tan)
 f.flat(125.061,asphalt+.002,53.114,1.739,.178,paint,M.WHITELINE)
 f.b.tri(f.p(124.269,.139,53.508),f.p(124.269,.139,52.708),f.p(123.676,.139,53.108),paint,M.WHITELINE)
}
function parkCorner(f,l,g){
 const p=f.sub(235.302,56.688,pi+.336)
 if(g)g.post(p,0,0,.037)
 hedge(f,g,l,223.289,51.851,233.597,51.853,.72,.906,.172)
 if(g)return
 // Keep the photographed one-way post without the temporary job fence.
 p.pole(0,0,.087,2.64,.035,0x918d80,M.METAL,.035,7)
 p.box(0,2.416,.047,1.169,.379,.033,0xbcb9ab,M.METAL)
 p.front(0,2.416,.067,1.138,.349,0x2b2925,M.MATTE)
 p.front(-.124,2.416,.07,.792,.187,0xf6f3e5,M.MATTE)
 p.b.tri(p.p(.265,2.265,.073),p.p(.539,2.416,.073),p.p(.265,2.567,.073),0xf6f3e5,M.MATTE)
 if(l)sign(p,-.126,2.416,.075,.741,.151,'ONE WAY',0x222320,'Sans',750,1)
 const a=f.sub(234.317,53.806,pi+.009)
 a.flat(-.405,.131,0,1.686,.262,paint,M.WHITELINE)
 a.b.tri(a.p(.438,.131,-.471),a.p(.438,.131,.471),a.p(1.278,.131,0),paint,M.WHITELINE)
 f.box(228.447,.102,52.251,11.181,.164,.089,0x867a65,M.CONCRETE,31)
 for(let x of [222.913,233.982])f.box(x,.102,51.821,.097,.162,.842,0x958a76,M.CONCRETE,31)
}
function rear(f,l,g){
 container(f.sub(207.162,48.302,-pi/2-.128),l,g,false)
 if(g){
  for(let z of [35.771,44.822])g.rect(f,216.294,z,.591,1.284,.016)
  return
 }
 for(let x of [184.441,187.194,190.013,193.109,195.863,198.673,201.525,204.393]){
  f.flat(x,asphalt+.004,48.872,.074,4.501,paint,M.WHITELINE)
 }
 for(let x of [190.038,203.453]){
  for(let j=0;j<5;j++)f.sub(x+1.31,47.066+j*.824,-.672).flat(0,asphalt+.006,0,1.494,.07,paint,M.WHITELINE)
 }
 for(let j=1;j<10;j++)f.flat(217.695,tan+.002,26.93+j*2.478,3.381,.015,0x716957,M.CONCRETE)
 f.flat(217.916,tan+.004,39.045,.023,24.573,0x736956,M.CONCRETE)
 grating(f.sub(217.924,43.682),l,tan)
 grating(f.sub(217.926,30.136),l,tan)
 const R=rng(6188)
 for(let z of [35.771,44.822]){
  const x=216.294
  f.box(x,.336,z,.591,.389,1.284,0x9a8269,M.CONCRETE,31)
  f.flat(x,.534,z,.479,1.169,0x574935,M.SOIL)
  for(let s of [-1,1])bush(f,x,.497,z+s*.318,.311,.393,0x65703d,R,l?1:0)
  if(l)for(let j=0;j<3;j++)tuft(f,x,.512,z+(j-1)*.281,.16,.631,0x8c8b40,R)
 }
}

function drains(x,X){
 return (f,l,g)=>{
  if(g)return
  const n=Math.ceil((X-x)/17)
  for(let i=0;i<n;i++){
   const u=x+(X-x)*(i+.5)/n
   const d=f.sub(u,(lip(u)+back(u))*.5,.005)
   d.flat(0,.136,0,.712,.237,0x625c51,M.METAL)
   d.flat(0,.139,0,.639,.178,0x413e38,M.METAL)
   if(l)for(let k=0;k<8;k++)d.flat((k-3.5)*.079,.142,0,.031,.173,0x787367,M.METAL)
  }
 }
}
function rearStrip(x,X){
 return [yard([gutter(x,X)],drains(x,X)),cal(null).sub((x+X)*.5,56.294),(X-x)*.5+.783]
}
const grounds=[
 [yard(west,utility),cal(null).sub(99.414,33.641),21.122],
 [yard(proBono,delivery),cal(null).sub(136.285,33.837),26.581],
 [yard(shops,rear),cal(null).sub(199.194,39.376),25.638],
 rearStrip(122.698,172.738),rearStrip(172.738,222.774),
 [yard(corner,parkCorner),cal(null).sub(230.834,54.271),9.293]
]

export function withLane(site){
 const extent=site.extent.map((a,i)=>(i<2?Math.min:Math.max)(a,...grounds.map(([g])=>g.extent[i])))
 return {...site,extent,
  grade(x,z){
   const h=site.grade(x,z)
   if(h!=null)return h
   for(let [g]of grounds){
    const y=g.grade(x,z)
    if(y!=null)return y
   }
   return null
  },
  walls(g){
   site.walls(g)
   for(let [ground]of grounds)ground.block(g,cal(null))
  },
  extra(w,insert){
   vehicle.park(w)
   for(let [g,c,r]of grounds)insert?.(c.x,c.z,(b,row,l)=>g.draw(cal(b),l),null,r)
  }
 }
}
