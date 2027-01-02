// @ts-check
// Three pairs of upper windows under a single deep hip. The curved
// hood is only at the entry, suspended between the two columns.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Survey} from './escobitaDrives.js' */
import {M,pi,rng} from './palette.js'
import {sash} from './carpentry.js'
import {doorLight,gardenWalk} from './porchFrame.js'
import {downspout} from './woodwork.js'
import {bush,gardenTree,tuft} from './garden.js'
import {ring} from './willowApproachCraft.js'
import {hipX} from './bryantNeighborsRoof.js'
import {registerYard,registerGardenWalk} from './stoops.js'
import {escobitaStreet} from './escobitaYards.js'
import {fitEscobita,approach} from './escobitaDrives.js'
import {screen} from './southgateScreens.js'
import {cappedPier,grille} from './courtMetal.js'

const stucco=0xddd0ad,shade=0xbbab8e,white=0xece1ca,brown=0x584837,
 stone=0xb3a891,warm=0xe6d8b8,tiles=0x6e5f51,door=0x922e22,glass=0x747168
const a=26.903,b=39.534,z=-21.958,Z=-31.499,mid=(a+b)/2
const outline=[a,z,b,z,b,Z,a,Z]
const drive=approach(0,outline)
const top=5.918,peak=8.177
const base=.502,porchEnd=1.399
// The city walk turns inward here. Meet its inside edge on both sides.
const toWalk=-14.289,landing=z+2.076
// The mature trunk beside the walk leaves room to pass on the left.
/** @type {import('../types/geometry.js').PlanPoint[]} */
const sidePath=[[25.082,-21.002],[25.082,-18.556],[24.619,-16.161],[24.619,-14.732]]
const steps=[
 [0,porchEnd,base],
 [porchEnd,1.734,.383],
 [1.734,2.076,.264]
]

/** @param {Frame} q @param {Detail} l */
function bonnet(q,l){
 const n=l===2?28:l?16:10
 /** @param {number} u */
 const curve=u=>2.999+.377*Math.exp(-5.72*u*u)+.046*Math.cos(2*pi*u)
 for(let i=0;i<n;i++){
  const u=i*2/n-1,v=(i+1)*2/n-1,A=u*1.897,B=v*1.897
  const y=curve(u),Y=curve(v),end=1.639
  q.b.quad(q.p(A,y,end),q.p(B,Y,end),q.p(B,Y+.236,-.023),q.p(A,y+.236,-.023),0x6b6150,M.METAL)
  q.b.quad(q.p(A,y+.104,-.022),q.p(B,Y+.104,-.022),q.p(B,Y-.132,end),q.p(A,y-.132,end),warm,M.PLANK)
  q.b.quad(q.p(A,y-.132,end),q.p(B,Y-.132,end),q.p(B,Y,end),q.p(A,y,end),brown,M.PLANK)
  if(!l)continue
  for(const t of [-.131,.008])
   q.beam([A,y+t,end],[B,Y+t,end],.037,.054,white,M.PLANK)
  if(l===2&&i%2===0)
   q.beam([A,y+.004,end],[A,y+.239,-.017],.016,.036,0x978775,M.METAL)
 }
 for(const s of [-1,1]){
  const x=s*1.897,y=curve(1)
  q.beam([x,y-.055,1.651],[x,y+.175,-.018],.144,.074,brown,M.PLANK)
  if(l)q.beam([x,y-.118,1.651],[x,y+.12,-.021],.046,.107,white,M.PLANK)
  const column=q.sub(s*1.264,1.175)
  column.pole(0,0,base,2.539,.123,white,M.STONE,.097,l?14:7)
  for(const h of [base+.046,2.934]){
   column.box(0,h,0,.354,.104,.357,white,M.STONE)
   if(l){
    column.pole(0,0,h<1?h+.052:h-.13,.087,.164,stone,M.STONE,.162,14)
    column.pole(0,0,h<1?h+.098:h-.115,.043,.184,white,M.STONE,.182,14)
   }
  }
 }
}

/** @param {Frame} q @param {Detail} l */
function entry(q,l){
 bonnet(q,l)
 for(const [u,v,h]of steps){
  const w=h===base?3.05:2.431
  q.box(0,(h+.059)/2,(u+v)/2,w,h-.059,v-u,stone,M.STONE,31)
  if(l)q.box(0,h-.029,v+.023,w+.043,.058,.052,0xc7b390,M.STONE)
 }
 doorLight(q,0,base,door,white,l,0)
 for(const s of [-1,1]){
  sash(q,s*.783,base+1.069,.062,.25,1.876,1,white,l,-3,0x5a4c38,false)
  q.box(s*1.052,base+1.152,.053,.131,2.313,.124,white,M.PLANK)
  if(!l)continue
  for(let i=0;i<4;i++){
   const y=base+.311+i*.492
   q.front(s*.216,y,.179,.359,.421,0x60241b,M.PLANK)
   q.box(s*.216,y,.188,.319,.371,.043,0xa13829,M.PLANK)
   q.front(s*.216,y,.214,.245,.299,door,M.PLANK)
  }
 }
 q.box(0,base+2.265,.122,2.277,.158,.212,white,M.PLANK)
 if(l){
  q.box(0,base+2.368,.138,2.373,.074,.267,white,M.PLANK)
  q.box(.449,1.563,.249,.054,.124,.082,0xb08d57,M.METAL)
  q.pole(0,.773,2.847,.35,.016,brown,M.IRON)
  q.box(0,2.811,.773,.178,.159,.178,0xffe3aa,M.GLASS)
  q.box(0,2.921,.773,.211,.088,.211,brown,M.IRON)
 }
}

/** @param {Frame} f @param {Detail} l */
function shell(f,l){
 const q=f.sub(mid,z),w=b-a,d=z-Z
 q.box(0,3.082,-d/2,w,5.956,d,stucco,M.STUCCO,15)
 q.box(0,.219,-d/2,w+.039,.323,d+.056,shade,M.STONE,15)
 hipX(f,l,{roof:tiles,trim:brown,gutter:0x766551},26.277,-32.094,40.116,-21.377,top,peak,4.836,4.739)
 for(const s of [-1,1]){
  sash(q,s*3.731,1.85,.016,2.437,1.725,2,white,l,-3,glass)
  sash(q,s*3.866,4.747,.014,1.847,1.431,2,white,l,-3,glass)
  downspout(q,s*6.201,.046,5.918,brown,l,.593)
 }
 sash(q,0,4.746,.022,1.231,1.328,2,white,l,-3,glass)
 const back=f.sub(mid,Z,pi)
 for(const x of [-4.357,-1.656,1.623,4.4]){
  sash(back,x,1.698,.026,1.648,1.711,2,white,l,2,glass)
  sash(back,x,4.657,.022,1.518,1.427,2,white,l,2,glass)
 }
 for(const s of [-1,1]){
  const side=f.sub(mid+s*w/2,(Z+z)/2,-s*pi/2)
  for(const x of [-2.913,2.824]){
   sash(side,x,4.702,.016,.845,1.437,1,white,l,-2,glass)
   sash(side,x,1.818,.015,1.231,1.513,2,white,l,-2,glass)
  }
  if(l)for(let j=0;j<15;j++)side.box((j-7)*.668,5.731,.247,.087,.147,.571,brown,M.PLANK)
 }
 q.box(0,5.759,.24,13.626,.118,.522,shade,M.PLANK)
 if(l)for(let i=-10;i<=10;i++)q.box(i*.641,5.682,.273,.083,.155,.568,brown,M.PLANK)
 const flue=f.sub(39.81,-26.716)
 flue.box(0,4.195,0,.998,8.388,1.182,stucco,M.STUCCO)
 flue.box(0,8.242,0,1.162,.126,1.285,white,M.STONE)
 flue.box(0,8.413,0,1.104,.087,1.258,brown,M.METAL)
 flue.box(0,8.568,0,.844,.247,1.015,0x413e38,M.IRON)
 flue.box(0,8.75,0,1.068,.099,1.231,0x625c54,M.METAL)
 if(l===2)for(let i=0;i<3;i++)flue.box(0,8.482+i*.076,0,.949,.034,1.08,0x77746b,M.IRON)
 entry(q,l)
}

const hedgeLines=[
 [27.17,-21.293,31.462,-21.293,.502],
 [34.902,-21.293,39.497,-21.293,.511],
 [32.116,-19.766,32.116,-15.172,.431],
 [34.303,-19.766,34.303,-15.172,.437],
 [26.317,-15.702,31.926,-15.702,.557],
 [40.159,-21.277,43.519,-18.031,.389],
 [43.522,-18.157,44.647,-19.89,.415]
]
/** @param {Frame|Frame<null>} f @param {Detail} l @param {Obstacles|null} nav */
function borders(f,l,nav){
 const r=rng(65453)
 for(const [u,v,x,d,h]of hedgeLines)
  screen(f,l,nav,r,u,v,x,d,h,0x4f562f,null,.371)
 // The narrow passage north of this lawn faces a gate under a trellis.
 screen(f,l,nav,r,23.33,-21.028,23.33,-32.418,1.846,0x8a6749)
 screen(f,l,nav,r,44.194,-23.428,44.194,-36.775,1.642,0x745441)
}

/** @param {Frame} f @param {Detail} l */
function planting(f,l){
 const r=rng(629),q=f.sub(mid,z)
 borders(f,l,null)
 const distance=toWalk-landing,center=(toWalk+landing)/2
 f.flat(mid,.144,center,1.698,distance,stone,M.STONE)
 if(l){
  for(let i=0;i<5;i++)f.flat(mid,.147,landing+distance*(i+1)/6,1.702,.016,0x8c8369,M.STONE)
  for(const s of [-1,1])f.flat(mid+s*.821,.148,center,.06,distance,0x9b7962,M.BRICKWALK)
 }
 // An open lawn to the right of the walk. A low hedge encloses
 // the pair of urns on the other side by the stone path.
 for(const x of [-1.72,1.72]){
  const p=q.sub(x,1.032)
  p.pole(0,0,.117,.143,.204,shade,M.STONE)
  p.pole(0,0,.257,.214,.102,0x635449,M.IRON,.13)
  p.pole(0,0,.451,.311,.131,0x70594a,M.IRON,.328)
  if(l){
   p.pole(0,0,.742,.075,.351,0x917260,M.IRON)
   for(let j=0;j<4;j++)bush(p,r.b(-.169,.169),.789,r.b(-.163,.163),.224,.23,0x516637,r,l)
  }
 }
 const portal=f.sub(25.082,-21.002)
 grille(portal,l,3.621,.204,1.926,.173)
 portal.box(0,1.152,0,.059,1.896,.071,0x3a3934,M.IRON)
 cappedPier(portal,l,-1.382,0,2.688,.406,stucco)
 cappedPier(portal,l,1.412,0,2.673,.421,stucco)
 gardenWalk(f,l||1,sidePath,1.14,0x958774,false,M.HERRINGBONE)
 for(const x of [-1.383,1.413]){
  portal.box(x,2.711,-1.536,.146,.194,3.987,brown,M.PLANK)
  portal.box(x,2.831,-1.536,.164,.097,4.166,shade,M.PLANK)
 }
 for(let i=0;i<(l?10:5);i++)
  portal.box(0,2.929,.368-i*(l?.402:.866),3.285,.159,.073,shade,M.PLANK)
 if(!l)return
 gardenTree(f,38.481,-18.853,4.76,2.176,0xa1a044,6458,l,0,true)
 for(let j=0;j<13;j++){
  const x=23.68+(j%2)*2.458+r.b(-.329,.328)
  const d=-20.341+Math.floor(j/2)*.77
  bush(f,x,.124,d,.501,r.b(.481,.874),r.pick([0x596734,0x5e6036,0x7d7529]),r,l)
  if(l===2)tuft(f,x+.111,.149,d+.264,.441,.481,0xaba367,r)
 }
 // Branches root just outside the column line, then train horizontally
 // along the cables between floors. Keep both rows of casements clear.
 for(const s of [-1,1]){
  for(const h of [3.39,3.675])q.pipe([s*.31,h,.219],[s*5.814,h,.219],.013,brown,M.IRON,.013,4)
  q.pipe([s*1.973,.128,.442],[s*2.19,2.886,.254],.047,brown,M.BARK,.029,6)
  q.pipe([s*2.19,2.886,.254],[s*1.708,3.532,.219],.03,brown,M.BARK,.023,5)
  for(let j=0;j<19;j++){
   const h=j<13?.657:.384,x=.126+j*.298
   const y=3.117+.207*Math.sin(.633*j)+r.b(-.13,.09)
   bush(q,x*s,y,.243,r.b(.233,.434),h+r.b(-.05,.216),r.pick([0x4b5a34,0x68642c,0x7b772b]),r,l)
   if(j<7)bush(q,s*(1.937+.191*Math.sin(j)),.341+j*.386,.222,.319,.663,0x67632b,r,l)
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function arbor(f,l){
 const r=rng(1531)
 for(const s of [-1,1]){
  const d=-24.537+s*2.749
  f.box(42.066,2.757,d,4.98,.227,.184,shade,M.PLANK)
  f.box(44.162,1.499,d,.201,2.741,.219,stucco,M.PLANK)
  if(l)f.beam([44.162,2.151,d],[43.487,2.71,d],.146,.131,stucco,M.PLANK)
 }
 for(let j=0;j<(l?11:6);j++)f.box(39.725+j*(l?.48:.96),2.911,-24.55,.061,.181,6.597,warm,M.PLANK)
 for(const x of [40.097,44.19])f.box(x,2.578,-24.538,.17,.167,6.292,shade,M.PLANK)
 if(!l)return
 for(let j=0;j<16;j++){
  const t=j/15
  bush(f,40.114+t*4.587,.116,-21.395+3.081*Math.sin(t*pi),.382,.627,0x405433,r,l)
  bush(f,39.814+t*4.286,2.839+r.b(-.126,.203),-21.753,.456,.446,0x596436,r,l)
 }
 gardenTree(f,42.107,-28.993,6.615,2.509,0x495537,6475,l)
}

export const escobitaPortico={
 id:65453,radius:26,
 /** @param {unknown} _data @param {Survey} row */
 prepare(_data,row){fitEscobita(row,outline,top,peak,drive.drive)},
 /** @param {Batch} batch @param {unknown} _row @param {Detail} l */
 draw(batch,_row,l){
  const f=escobitaStreet(batch)
  shell(f,l)
  planting(f,l)
  arbor(f,l)
  drive.paint(f,l)
 },
 /** @param {Obstacles} nav */
 walls(nav){
  const f=escobitaStreet(null)
  nav.poly(ring(f,outline),.066)
  nav.rect(f,39.81,-26.716,.998,1.182,.053)
  const [a,,b]=f.p(23.272,0,-21.002),[A,,B]=f.p(26.892,0,-21.002)
  nav.wall(a,b,A,B,.064)
  for(const s of [-1,1]){
   nav.rect(f,25.082+s*1.397,-21.002,.411,.417,.033)
   nav.post(f,mid+s*1.264,z+1.175,.143)
   nav.post(f,mid+s*1.72,z+1.032,.231)
   nav.post(f,44.162,-24.537+s*2.749,.116)
  }
  nav.post(f,38.481,-18.853,.12)
  nav.post(f,42.107,-28.993,.157)
  borders(f,0,nav)
  registerYard(nav,f,[mid-1.526,z,mid+1.526,toWalk],(x,d)=>{
   const w=Math.abs(x-mid)
   for(const [lo,hi,h]of steps)
    if(d-z>=lo&&d-z<hi&&w<=(h===base?1.525:1.216))return h
   return w<=.849?.144:null
  })
  registerGardenWalk(nav,f,sidePath,1.14)
  drive.register(nav)
 }
}
