// The gray duplex at 738–740. Four intersecting gables below a square
// hipped attic, with the white chimney in front of the near dormer.
import {Frame} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {sash,profile} from './carpentry.js'
import {hipped,sconce,downspout,transomDoor} from './woodwork.js'
import {skin,pair,molding,landing,pave,border,chimney} from './eastHomeParts.js'
import {sign} from './atlas.js'
import {bush,tuft,pots,gardenTree} from './garden.js'

const body=0xabaeaa,grey=0x80817b,white=0xf7f3e8,cream=0xe2dac9,stone=0xbeb097
const glass=0x7c8487,door=0x25334c,roof=0x5f5a54,brick=0xb9896f
const h=pi*.5,iron=0x5d5b54
// The sidewalk fence has alternating round arches and short spear points.
// Larger brick piers interrupt the thin wire at both ends of the openings.
export function loops(q,l,w,n,c=white,height=1.102){
 const d=w/n,H=height
 for(let j=0;j<=n;j++){
  const x=j*d-w/2
  q.box(x,H*.56,0,.377,H,.371,c,M.STUCCO)
  q.box(x,H+.033,0,.397,.091,.397,white,M.STUCCO)
  if(l===2)for(let t=0;t<10;t++){
   const y=.171+t*(H-.078)/10
   q.box(x,y,0,.382,.008,.375,0xbeb4a4,M.STUCCO,15)
   for(let s of pair)q.front(x+s*(t%2?.086:0),y+.051,.188,.008,.095,0xc7bfae)
  }
  if(j===n)break
  for(let y of [.228,H-.188])q.box(x+.5*d,y,0,d-.266,.023,.026,c,M.METAL)
  if(!l)continue
  const m=Math.round((d-.369)/.274),s=(d-.369)/m
  for(let i=0;i<m;i++){
   let u=x+.186+s*(i+.5),r=.364*s
   for(let k of pair)q.box(u+r*k,H*.508+.037,0,.019,H-.252,.022,c,M.METAL)
   q.ring(u,H-.094,.006,r,.111,.018,c,M.METAL,l===2?8:4)
   if(l===2&&i<m-1){
    const a=u+.5*s
    q.box(a,H*.563,0,.017,H-.164,.018,c,M.METAL)
    q.pole(a,0,H-.059,.077,.022,c,M.METAL,.002,4)
   }
  }
 }
}
function belt(f,l,w){
 f.box(0,.499,.021,w,.797,.091,white,M.STUCCO)
 f.box(0,.944,.059,w+.033,.104,.181,white,M.STONE)
 if(l===2)for(let i=0;i<8;i++)f.front(0,.174+i*.097,.068,w,.007,0xd0c8b9)
}
function picture(f,l,x,z=0){
 const p=f.sub(x,z)
 for(let [x,w] of [[-1.622,.867],[0,2.017],[1.622,.863]]){
  sash(p,x,2.432,.027,w,1.674,1,white,l,x?1:0,glass,false)
  p.box(x,2.992,.109,w,.06,.064,white,M.PLANK,29)
  if(l)for(let i=0;i<(x?2:5);i++)p.box(x+w*((i+.5)/(x?2:5)-.5),3.146,.112,.024,.302,.049,white,M.PLANK,29)
 }
 for(let u of [-2.167,-1.121,1.119,2.163])p.box(u,2.464,.09,.129,1.909,.14,white,M.PLANK)
 for(let y of [1.534,3.338])molding(p,l,0,y,.091,4.539,white)
}
function screenedPorch(f,l){
 const p=f.sub(2.521,-1.798)
 p.box(0,.447,.853,3.051,.657,1.751,white,M.STUCCO)
 p.box(0,.824,.897,3.118,.117,1.901,stone,M.CONCRETE)
 p.box(0,3.814,.871,3.273,.209,2.007,white,M.PLANK)
 transomDoor(p.sub(.064,.052),0,.892,door,white,l,2)
 for(let x of [-.969,1.157])sash(p,x,2.205,.097,.365,1.735,1,white,l,-3,glass)
 sconce(p,-.812,2.541,.114,l)
 for(let x of [-1.399,1.386]){
  p.box(x,2.289,1.718,.184,2.873,.199,white,M.PLANK)
  p.box(x,3.631,1.718,.277,.146,.294,white,M.PLANK)
 }
 const rail=p.sub(0,1.729)
 rail.box(0,1.276,.085,2.827,.861,.13,white,M.STUCCO)
 rail.box(0,1.683,.119,2.977,.087,.211,white,M.PLANK)
 for(let i=0;i<12;i++)rail.box((i-5.5)*.226,2.014,.064,.033,.608,.032,white,M.METAL)
 rail.box(0,2.317,.047,2.746,.039,.083,white,M.METAL)
 if(l){
  for(let j=0;j<8;j++)rail.front(0,.931+j*.097,.155,2.763,.009,0xd4cec3)
  p.box(1.29,2.588,1.778,.297,.133,.057,door,M.METAL)
  sign(p,1.291,2.593,1.81,.234,.089,'738',white,'Sans',570,5)
 }
 const side=p.sub(1.524,.842,-h)
 landing(side,l,1.439,1.227,.858,4,brick)
 for(let s of pair){
  const x=s*.699
  side.pipe([x,1.671,.014],[x,.991,1.315],.024,white,M.METAL)
  for(let j=0;j<2;j++)side.pole(x,j*1.139+.072,j?.176:.755,.913,.023,white,M.METAL)
 }
 if(l>=1)pots(p,-.859,.872,rng(738),l,.732,0xf7c765,.879)
}
function clerestories(f,l){
 // The gable across the Webster end steps up from the wraparound eave.
 const q=f.sub(0,-.641)
 skin(q,0,-5.894,8.426,11.719,4.012,5.186,body,M.STUCCO)
 const points=[[-4.672,5.201],[0,8.149],[4.702,5.194]]
 profile(q,points,12.471,roof,body,white,l,M.STUCCO,M.ROOF,.742)
 for(let side of [q,q.sub(0,-12.48,pi)]){
  for(let s of pair){
   sash(side,1.315*s,5.709,.061,1.457,1.368,2,white,l,1,glass)
   side.box(s*1.315,6.475,.121,1.693,.084,.221,white,M.PLANK)
   if(l){
    const u=3.554*s
    side.box(u,5.276,.267,.096,.085,.721,grey,M.PLANK)
    side.beam([u,4.89,.072],[u,5.291,.602],.098,.095,white,M.PLANK)
   }
  }
  side.box(0,7.838,.332,.131,.153,.731,iron,M.PLANK)
  if(l)for(let k of [-1,1]){
   side.beam([k*2.374,6.586,.109],[k*2.374,6.586,.734],.143,.124,white,M.PLANK)
   side.beam([k*2.374,6.206,.04],[k*2.374,6.541,.642],.106,.092,white,M.PLANK)
  }
 }
 const center=f.sub(.071,-6.948)
 for(let s of pair){
  const cheek=center.sub(s*4.439,0,-h*s)
  skin(cheek,.117,-.516,5.964,1.021,4.062,5.327,body,M.STUCCO)
  profile(cheek,[[-3.833,5.313],[.029,8.176],[3.821,5.305]],3.653,roof,body,white,l,M.STUCCO,M.ROOF,.549)
  for(let k of pair)sash(cheek,1.107*k,5.642,.083,1.194,1.629,1,white,l,1,glass)
  cheek.box(0,4.699,.077,5.048,.15,.186,white,M.PLANK)
 }
 // The hip stands clear of the four gable peaks by a few cm.
 skin(center,0,0,6.544,6.849,6.278,8.122,body,M.STUCCO)
 hipped(center,7.938,7.327,8.121,10.542,roof,white,l,.458)
 for(let s of pair){
  const cheek=center.sub(s*3.319,0,-h*s)
  for(let k of pair)sash(cheek,k*2.135,7.479,.087,.883,.741,1,white,l,-2,glass)
  const face=center.sub(0,s*3.419,s===1?0:pi)
  for(let k of pair)sash(face,k*2.244,7.421,.092,1.118,.893,2,white,l,1,glass)
 }
 const stack=f.sub(1.034,-2.148)
 chimney(stack,l,.614,.689,6.277,10.139,white,cream)
 if(l===2)for(let j=0;j<23;j++)stack.front(0,7.697+j*.097,.351,.61,.011,0xc2b7ad)
}
function roofApron(f,l){
 const q=f.sub(0,-6.785)
 // The main roof returns above the first-floor porch on all sides.
 hipped(q,10.029,14.285,3.81,5.736,roof,white,l,.466)
 for(let s of pair){
  const front=q.sub(0,s*7.109,s>0?0:pi)
  front.box(0,3.849,.015,9.977,.143,.204,white,M.PLANK)
  front.box(0,3.733,.02,9.939,.056,.151,cream,M.PLANK)
  if(l)for(let k=0;k<15;k++)front.box((k-7)*.658,3.641,-.297,.084,.173,.618,white,M.PLANK)
 }
}
function walkway(f,l){
 const R=rng(740)
 f.flat(-.662,.129,2.824,8.231,5.087,0x79543c,M.SOIL)
 // Two perpendicular runs of terracotta pavers and the three-step
 // ascent at the side entrance, revealed behind the low hedge.
 pave(f.sub(4.046,-.562),1.347,6.519,.149,brick,M.BRICKWALK,14)
 pave(f.sub(4.842,-10.799),1.058,11.141,.14,0xb3aa9a,M.CONCRETE,8)
 pave(f.sub(4.057,1.526,-h),1.283,1.316,.147,brick,M.BRICKWALK,3)
 if(l===2)for(let i=0;i<5;i++)f.flat(3.503+i*.269,.154,2.699,.013,6.435,0x806655,M.CONCRETE)
 border(f.sub(5.918,-6.269,h),l,7.876,.903,.988,0x657346,0x9f5347,7388,true)
 border(f.sub(5.551,2.987,h),l,5.508,1.043,.944,0x657346,0x9f5347,7391,true)
 border(f.sub(-5.266,-1.592,h),l,12.668,.785,1.612,0x4c6736,0,7389,true)
 border(f.sub(-.629,4.718),l,7.173,.814,.493,0x446134,0,7400)
 loops(f.sub(-.714,5.346),l,7.977,3)
 loops(f.sub(3.288,3.517,h),l,3.511,2)
 loops(f.sub(-4.738,1.633,h),l,7.462,3)
 if(!l)return
 gardenTree(f,-2.316,2.21,4.711,1.436,0x456b3c,7482,l)
 for(let i=0;i<8;i++)bush(f,2.456+R()*.612,.123,1.665+R()*2.662,.482,.684+R()*.311,0x455f34,R,l)
 for(let i=0;i<23;i++)tuft(f,-3.822+R()*5.349,.12,1.166+R()*.967,.321,.314+R()*.281,0x5e7735,R)
 // Stone urn on the last brick pier.
 const q=f.sub(3.274,5.349)
 q.pole(0,0,1.174,.087,.135,clayTone,M.STONE,.107,8)
 q.pole(0,0,1.257,.169,.091,clayTone,M.STONE,.183,10)
 q.pole(0,0,1.415,.053,.194,clayTone,M.STONE,.204,10)
}
const clayTone=0xbd9876
export function install738(d){
 const a=d.b.find(r=>r[0]===55869)
 if(!a)return
 if(a[11]?.[2])a[11][2][3]=null
 // Newly visible at the center of the realty photo. The county
 // inventory covers the street trees but misses this smaller maple.
 d.t.push([671.075,373.104,6,6.039,3.016,.237,3,0,[6,-30,-63,-142,11,-11,86],'Acer palmatum'])
}
export function webster738(b,r,l,nav){
 const f=new Frame(b,668.214,374.091,-h+.0075)
 if(nav){
  for(let [x,z,w,d] of [[-.714,5.346,7.977,.102],[3.288,3.517,.117,3.511],[-4.738,1.633,.133,7.462],[5.916,-6.27,.786,7.876],[5.553,2.986,.957,5.509],[4.665,-.938,1.32,1.439]])nav.rect(f,x,z,w,d,.066)
  return
 }
 skin(f,-1.581,-6.462,5.177,12.904,.111,4.295,body,M.STUCCO)
 skin(f,2.116,-7.394,3.898,11.202,.134,4.193,body,M.STUCCO)
 belt(f.sub(-1.589,-.016),l,5.153)
 picture(f,l,-1.507,.05)
 screenedPorch(f,l)
 roofApron(f,l)
 clerestories(f,l)
 for(let s of pair){
  const side=f.sub(s===1?4.088:-4.184,-7.088,-s*h)
  belt(side,l,10.55)
  for(let x of [-4.166,-1.578,.966,3.688])sash(side,x,2.337,.051,1.459,1.898,2,white,l,1,glass)
  downspout(side,s*4.557,.058,3.842,white,l,.524)
 }
 const back=f.sub(1.594,-17.87)
 skin(back,0,0,6.614,10.135,.117,3.315,body,M.STUCCO)
 back.box(0,3.376,0,7.072,.153,10.483,white,M.PLANK)
 back.flat(0,3.457,0,6.996,10.371,grey,M.ROOF)
 for(let s of pair){
  const side=back.sub(s*3.329,0,-s*h)
  for(let x of [-3.273,-.331,2.691])sash(side,x,1.87,.081,1.547,1.433,2,white,l,2,glass)
 }
 const entry=f.sub(-2.768,-12.967,pi)
 transomDoor(entry,0,.612,door,white,l,3)
 landing(entry.sub(0,.136),l,1.548,1.229,.639,4,brick)
 sconce(entry,-.788,2.511,.069,l)
 if(l)sign(entry,.78,2.047,.078,.297,.141,'740',door,'Sans',615,4)
 walkway(f,l)
}

