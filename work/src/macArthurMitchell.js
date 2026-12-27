// 400 Mitchell Lane. The two courtyard trees project through the low
// ring of the flat roof. Its east side faces the shuttle island, with
// twelve four-foot lights on each side of the recessed, glazed entrance.
import {Frame} from './mesh.js'
import {M,pi,abs,ceil,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
const sage=0xb2a890,pale=0xe8e5d6,cream=0xd8d4bf,brass=0x867962,
 joint=0x796f5d,silver=0xa8aaa1,ink=0x323838,shadow=0x504e40
const half=13.914,end=15.917,wing=-5.937,tail=-19.032
export const mitchellHouse=b=>new Frame(b,-299.263,-156.148,-.00483)
export const mitchellFront=b=>mitchellHouse(b).sub(half,0,-pi*.5)
function base(q,w,l,n,h=1.182){
 q.front(0,.617,0,w,1.199,sage,M.STUCCO)
 q.front(0,1.977,-.025,w,1.759,shadow,M.PLANK)
 q.front(0,2.807,0,w,.312,sage,M.PLANK)
 if(l){
  q.box(0,.168,.006,w,.134,.032,0x827766,M.CONCRETE)
  q.box(0,h-.006,.016,w,.067,.078,cream,M.PLANK)
  q.box(0,2.733,.019,w,.084,.089,cream,M.PLANK)
  for(let j=1;j<n;j++){
   const x=w*(j/n-.5)
   q.front(x,.678,.003,.014,h-.24,joint)
   if(l===2)q.front(x+.019,.678,.006,.009,h-.24,0xc9bda3)
  }
 }
}
function light(q,x,l,w,h,s,dim=false){
 const t=2.677,H=t-h,y=(h+t)/2
 const c=dim?0x425055:s===0?0x4c6267:s===1?0x658188:0x536968
 q.front(x,y,.012,w-.05,H,c,M.GLASS)
 if(!l)return
 if(s===2){
  q.front(x,y,.016,w-.133,H-.077,0x979887,M.BLINDS,[.042,.073,.839,.952])
 }else if(s===1||s===3){
  const shade=(s===3?.692:.221)*H
  q.front(x,t-shade*.5,.014,w-.139,shade,0xb5b3a4,M.BLINDS,[0,.17,.91,.17+shade*.53])
  q.front(x,t-shade,.02,w-.147,.021,cream)
 }
 const u=(w-.074)*.5
 q.box(x-u,y,.016,.074,H+.076,.084,pale,M.PLANK)
 q.box(x+.036,y-.057,.045,w-.068,.043,.043,silver,M.METAL)
 if(l===1)return
 for(let a of [-1,1]){
  q.front(x+.012+a*(w*.5-.09),y,.037,.018,H,0xacaea0,M.METAL)
  q.front(x+.036,y-.06+a*.027,.038,w-.103,.011,0x545b58,M.METAL)
 }
 for(let y of [h+.039,t-.027])q.front(x+.027,y,.031,w-.114,.042,cream,M.METAL)
 if(!dim&&s!==2){
  q.box(x+.037,y-.087,.052,.094,.026,.019,ink,M.METAL)
  q.box(x+.04,y-.089,.064,.059,.017,.017,silver,M.METAL)
 }
}
function ribbon(q,l,w,n,slats,h=1.183,dim=false){
 const span=w/n
 base(q,w,l,ceil(n/2),h)
 if(h>1.212)q.front(0,(h+1.18)/2,.003,w,h-1.16,sage,M.STUCCO)
 for(let k=0;k<n;k++)light(q,span*(k+.5-n/2),l,span,h,slats[k%slats.length],dim)
 q.box(w*.5-.023,(h+2.677)/2,.014,.068,2.706-h,.089,pale,M.PLANK)
 if(l>1){
  q.box(0,h-.037,.058,w,.022,.08,pale,M.METAL)
  q.box(0,h-.081,.052,w,.022,.024,joint,M.PLANK)
  q.front(0,2.694,.061,w,.017,silver)
  for(let i=2;i<n;i+=3){
   const x=w*(i/n-.5)+.032
   q.front(x,2.812,.01,.014,.116,joint)
   q.box(x,.67,.021,.03,.857,.04,tint(sage,.86),M.PLANK)
  }
 }
}
function opaque(q,w,l){
 q.front(0,1.481,0,w,2.891,sage,M.STUCCO)
 q.front(0,.181,.002,w,.143,0x89816d,M.CONCRETE)
 if(!l)return
 const n=ceil(w/1.411)
 for(let j=1;j<n;j++)q.front(w*(j/n-.5),1.571,.004,.017,2.625,joint)
}
function officeDoor(q,l){
 q.front(0,1.521,-.136,2.482,2.821,0x222b2e,M.GLASS)
 q.box(0,.164,.451,2.446,.058,1.204,0x989183,M.CONCRETE)
 q.front(0,2.776,-.112,2.371,.109,cream)
 for(let x of [-.994,0,1.006])q.box(x,1.462,-.067,.093,2.562,.155,cream,M.METAL)
 q.box(0,.292,-.042,2.093,.164,.117,cream,M.METAL)
 q.box(0,2.252,-.05,2.073,.105,.133,cream,M.METAL)
 q.box(0,2.681,-.039,2.088,.106,.155,pale,M.METAL)
 for(let a of [-1,1]){
  const x=a*.498
  q.front(x,1.337,-.026,.995,1.927,a>0?0x35454a:0x53605c,M.GLASS)
  q.box(x,.519,-.026,.955,.281,.089,a>0?cream:silver,M.METAL)
  const n=a*1.197
  q.box(n,1.516,.374,.166,2.828,1.162,pale,M.PLANK)
  q.box(n,1.553,.938,.185,2.771,.126,cream,M.PLANK)
  q.box(n,2.799,.853,.268,.123,.307,cream,M.PLANK)
  if(!l)continue
  q.front(x,2.45,-.032,.913,.336,0x213338,M.GLASS)
  q.front(x,.418,.021,.913,.05,silver,M.METAL)
  q.box(n,.263,.925,.192,.157,.172,silver,M.METAL)
  for(const y of [1.013,1.316])q.pipe([a*.094,y,.002],[a*.094,y,.139],.016,silver,M.METAL)
  q.pole(a*.094,.139,1.01,.315,.019,0xc7c7bc,M.CHROME)
 }
 if(l){
  q.box(0,2.897,.484,.693,.073,.256,shadow,M.METAL)
  q.box(0,2.857,.484,.616,.026,.204,0xf0dfba,M.GLOW)
  q.box(0,.201,.494,1.719,.014,.774,0x373a34,M.FABRIC)
  for(let i=0;i<3;i++)sign(q,1.194,2.651-i*.149,1.006,.124,.135,'400'[i],0x322d24,'Narrow',731,0)
  for(let x of [-.507,.513]){
   q.box(x,.739,.014,.871,.026,.038,ink,M.METAL)
   q.front(x,2.049,.023,.119,.057,0xebe9dc)
  }
  q.front(.549,1.629,.013,.212,.273,0xe6e1cd)
  q.front(.549,1.713,.015,.173,.023,0x70544b)
  for(let i=0;i<7;i++)q.front(.547,1.666-i*.02,.017,i%3?.162:.107,.007,0x665f52)
 }
}
function delivery(q,l,a){
 const w=a?2.061:1.25
 opaque(q,w,l)
 q.box(0,1.229,.033,w-.11,2.152,.089,shadow,M.METAL)
 for(let x of a?[-.477,.477]:[0]){
  q.front(x,1.227,.084,.921,2.022,0x8d9082,M.METAL)
  if(l){
   q.front(x,1.696,.087,.585,.423,cream,M.METAL)
   q.front(x,1.691,.089,.552,.377,0x35433e,M.GLASS)
   q.box(x+(x<0?.383:-.382),1.11,.118,.137,.023,.061,silver,M.METAL)
   q.front(x,.3,.09,.908,.14,silver,M.METAL)
  }
 }
 if(l)q.box(0,2.456,.13,.245,.125,.211,cream,M.METAL)
}
function group(q,l,parts){
 let x=-parts.reduce((s,[w])=>s+w,0)/2
 for(let [w,n,slats,h] of parts){
  let f=q.sub(x+w*.5,0)
  if(n>0)ribbon(f,l,w,n,slats,h,true)
  else if(n===0)opaque(f,w,l)
  else delivery(f,l,n===-2)
  x+=w
 }
}
function corners(q,l){
 const small=[1,3,1,0],shaded=[2,3,3,1,2,1,0,3,1]
 group(q.sub(0,end),l,[[.617,0],[6.023,5,small],[1.619,0],[8.506,7,shaded],[.586,0],[4.122,4,small],[6.355,5,shaded]])
 group(q.sub(-half,(tail+end)/2,pi/2),l,[[5.066,0],[6.042,5,shaded,1.4],[3.068,0],[1.25,-1],[8.651,7,small],[1.428,0],[4.812,4,shaded],[4.632,0]])
 group(q.sub((half+wing)/2,-end,pi),l,[[2.681,0],[5.966,5,small],[1.25,-1],[4.866,4,shaded,1.456],[5.088,0]])
 group(q.sub((wing-half)/2,tail,pi),l,[[1.975,0],[2.061,-2],[3.941,0]])
 opaque(q.sub(wing,(tail-end)/2,-pi*.5),-end-tail,l)
 // Courtyard wall returns sit inside the perimeter under the inner eaves.
 for(let a of [-1,1]){
  ribbon(q.sub(-.972+a*4.112,.474,a*pi/2),l?1:0,16.722,14,shaded,1.177,true)
  ribbon(q.sub(-.972,.474-a*8.361,a>0?0:pi),l?1:0,8.224,7,small,1.177,true)
 }
 if(!l)return
 for(let [x,z]of [[half,end],[-half,end],[-half,tail],[wing,tail],[half,-end]]){
  q.box(x,1.539,z,.146,2.803,.146,cream,M.PLANK)
 }
 for(let [x,z,a]of [[-half,11.629,pi*.5],[half,9.697,-pi*.5],[wing,-18.629,-pi*.5],[-5.861,end,0],[half-1.312,-end,pi]]){
  const f=q.sub(x,z,a)
  f.pole(0,.128,.391,2.53,.046,brass,M.METAL,.049,7)
  f.pipe([0,.418,.128],[0,.199,.327],.046,brass,M.METAL)
  for(let h of [.544,2.473])f.box(0,h,.095,.133,.031,.16,silver,M.METAL)
 }
}

// The roof rises about fifteen centimetres toward the protected court.
// Separate the small return over the service wing and the projection at
// the entrance. The underside is exposed along the whole outer edge.
const x0=-14.932,x1=14.735,x2=15.242,z0=-17.114,z1=17.211,xt=-5.279,zt=-19.698
const xl=-4.163,xr=2.346,zb=-6.912,zf=7.671
const lip=3.152,ridge=3.287
function roof(q,l){
 function skin(a,b,c,d){
  let lo=[a,b,c,d].map(([x,y,z])=>q.p(x,y-.217,z)),hi=[a,b,c,d].map(p=>q.p(...p))
  q.b.quad(...hi,0xcec9bc,M.GRAVEL)
  q.b.quad(...lo.reverse(),0xc6bda2,M.PLANK)
 }
 skin([x0,lip,z1],[x1,lip,z1],[xr,ridge,zf],[xl,ridge,zf])
 skin([x1,lip,z1],[x1,lip,z0],[xr,ridge,zb],[xr,ridge,zf])
 skin([x1,lip,z0],[x0,lip,z0],[xl,ridge,zb],[xr,ridge,zb])
 skin([x0,lip,z0],[x0,lip,z1],[xl,ridge,zf],[xl,ridge,zb])
 skin([x0,lip,z0],[xt,lip,z0],[xt,lip,zt],[x0,lip,zt])
 skin([x1,lip,2.791],[x2,lip,2.791],[x2,lip,-2.693],[x1,lip,-2.693])
 const ring=(a,y)=>{
  for(let i=0;i<a.length;i++){
   const [x,z]=a[i],[X,Z]=a[(i+1)%a.length]
   q.beam([x,y-.091,z],[X,y-.091,Z],.261,.059,cream,M.PLANK)
   q.beam([x,y+.03,z],[X,y+.03,Z],.046,.095,0xafa791,M.METAL)
   if(l)q.beam([x,y-.178,z],[X,y-.178,Z],.032,.068,pale,M.METAL)
  }
 }
 ring([[x0,z1],[x1,z1],[x1,2.791],[x2,2.791],[x2,-2.693],[x1,-2.693],[x1,z0],[xt,z0],[xt,zt],[x0,zt]],lip)
 ring([[xl,zf],[xr,zf],[xr,zb],[xl,zb]],ridge)
 // Service enclosure, low fan and two separate stacks visible from the loop.
 const unit=q.sub(-10.501,-11.452)
 unit.box(0,3.692,0,2.778,1.179,4.968,0x787f79,M.METAL)
 for(let s of [-1,1]){
  const f=unit.sub(1.84*s,0,-s*pi*.5)
  for(let d of [-1,1])f.box(d*3.102,3.847,0,.097,1.563,.13,silver,M.METAL)
  if(!l)f.box(0,3.816,0,6.187,1.329,.065,0x9b9f96,M.METAL)
  else for(let j=0;j<13;j++)f.box(0,3.262+j*.101,0,6.192,.068,.085,0xa5aba7,M.METAL)
  const g=unit.sub(0,s*3.094,s>0?0:pi)
  if(!l)g.box(0,3.816,0,3.55,1.329,.071,0xa4a59e,M.METAL)
  else for(let j=0;j<13;j++)g.box(0,3.262+j*.101,0,3.603,.068,.084,0xb8b8ad,M.METAL)
  unit.pole(0,s*1.2,4.279,.132,.864,silver,M.METAL,.785,l?16:7)
  unit.pole(0,s*1.2,4.41,.012,.669,ink,M.METAL,.669,l?16:7)
 }
 for(let [x,z,h]of [[-2.487,13.228,.778],[3.353,13.133,.369],[13.088,14.074,.634],[13.032,-11.513,.494]]){
  q.box(x,3.211,z,.368,.143,.397,tint(sage,.8),M.METAL)
  q.pole(x,z,3.249,h,.094,silver,M.METAL,.092,9)
  q.pole(x,z,3.239+h,.077,.145,cream,M.METAL,.123,9)
 }
 if(!l)return
 const f=mitchellFront(q.b)
 for(let i=-12;i<13;i+=2){
  if(!i)continue
  const span=abs(i)<=2?1.303:.793
  f.box(i*1.2192,2.893,span*.5,.095,.111,span,cream,M.PLANK)
  if(l>1)f.box(i*1.2192,2.897,span,.117,.102,.038,pale,M.METAL)
 }
 for(let x of [-half+.633,-half+7.994,-3.282,4.064,half-.646])q.box(x,2.914,end+.593,.097,.123,1.32,cream,M.PLANK)
 for(let s of [-1,1])for(let i=-8;i<9;i++){
  const z=i*1.988
  q.box(s*(half+.44),2.932,z,.902,.019,.022,0xa89f88)
 }
}
const poles=[[-3.602,1.652,5.521],[3.548,1.659,5.558],[2.124,4.611,4.421]]
function frontage(q,l){
 const width=end-1.262
 ribbon(q.sub(-end+width/2,0),l,width,12,[3,0,0,2,1,3,1,0,3,1,0,0])
 ribbon(q.sub(end-width/2,0),l,width,12,[1,1,1,0,3,2,2,0,0,1,0,3])
 officeDoor(q,l)
 const r=rng(400)
 for(let [x,z,h]of poles){
  q.pole(x,z,.062,h,.062,pale,M.METAL,.039,l?10:6)
  q.pole(x,z,h+.049,.048,.075,silver,M.METAL,.069,7)
  q.pole(x,z,.065,.165,.127,0xb3ad97,M.CONCRETE,.119,8)
  if(l>1){
   q.pole(x,z,.217,.061,.075,silver,M.METAL,.071,8)
   q.box(x+.069,1.066,z,.032,.127,.063,brass,M.METAL)
   q.pipe([x+.069,1.083,z],[x+.023,h,z],.006,0xd7cfbb,M.FABRIC,.006,4)
  }
 }
 for(let s of [-1,1]){
  const w=end-1.442,x=s*(1.442+w/2)
  q.flat(x,.12,1.06,w,2.033,0x897156,M.SOIL)
  q.flat(x,.111,4.218,w,4.277,0xc1a96f,M.GRASS)
  q.flat(s*1.107,.111,3.417,.719,5.89,0xb5a16f,M.GRASS)
  if(l){
   q.box(x,.124,2.075,w,.039,.078,0x918470,M.PLANK)
   for(let i=0;i<4;i++){
    const x=s*(2.509+i*3.653)
    q.pole(x,1.88,.113,.113,.023,0x2b3929,M.MATTE,.021,l>1?7:5)
    q.pole(x,1.88,.22,.018,.041,0x242a22,M.MATTE,.038,7)
   }
   for(let j=0;j<12;j++){
    const x=s*(1.896+j*1.164)
    if(s>0&&[2,6,10,11].includes(j)||s<0&&[8,10].includes(j))continue
    bush(q,x,.102,r.b(.618,.841),r.b(.368,.676),r.b(.449,.73),r.pick([0x4d6333,0x486047,0x607443]),r,l)
   }
   if(l===2)for(let j=0;j<24;j++){
    const x=s*r.b(1.758,15.441)
    const z=r.b(1.76,5.989)
    if(abs(x-2.124)<.395)continue
    tuft(q,x,.099,z,r.b(.081,.163),r.b(.086,.141),r.pick([0x958b42,0x8b823a,0x736937]),r)
   }
  }
 }
}
export function officeMitchell(b,record,l){
 const q=mitchellHouse(b)
 corners(q,l)
 roof(q,l)
 frontage(mitchellFront(b),l)
}
export function officeWalls(g){
 const q=mitchellHouse(null),f=mitchellFront(null)
 g.rect(q,0,0,2*half,2*end,.088)
 g.rect(q,(-half+wing)/2,(tail-end)/2,half+wing,-end-tail,.078)
 for(let [x,z]of poles)g.post(f,x,z,.068)
 for(let s of [-1,1])g.rect(f,s*1.194,.51,.149,1.013,.029)
}
