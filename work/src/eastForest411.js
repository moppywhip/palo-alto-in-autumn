// 411–419 Forest. Four flats behind a single east bay and the
// white side stair. The hipped cottage and the lean-to at the
// end of the driveway have their own city building records.
import {Frame,segment,unit} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {spindles,sash} from './carpentry.js'
import {hipped,downspout,sconce,course,transomDoor} from './woodwork.js'
import {skin,pair,cart,border,pave,molding} from './eastHomeParts.js'
import {highSash,overheadPanels} from './eastHomeEmma.js'
import {ridgeHip} from './eastHomeCharles.js'
import {pots} from './garden.js'
import {yard411} from './eastForestGardens.js'

const h=pi*.5,cream=0xf0eadc,white=0xf4f0e6,coal=0x423c30
const daffodil=0xd9c99d,shade=0xbba885,celery=0xd0bf8e,iron=0x413b31
const slate=0x656260,ash=0x907e68,glass=0x6b7275,teal=0x466261
const foot=.678,deck=3.243,top=5.979

function sidePorch(f,l){
 const west=f.sub(402.438,258.077,h)
 const patio=f.sub(401.682,261.302)
 patio.box(0,.184,0,1.674,.164,6.552,ash,M.STONE,31)
 patio.box(0,deck-.108,0,1.701,.226,6.591,cream,M.PLANK)
 patio.box(-.758,deck-.19,0,.174,.341,6.658,white,M.PLANK)
 patio.front(0,3.018,3.332,1.723,.311,white,M.PLANK)
 patio.box(-.728,.261,0,.127,.061,6.463,white,M.PLANK)
 for(let i=0;i<4;i++){
  let z=3.158-i*2.101
  patio.box(-.713,2.948,z,.128,5.582,.124,white,M.PLANK,29)
  if(i!==3&&l)spindles(patio.sub(-.703,z-1.046,h),0,0,deck,2.056,.936,white,l,false)
  if(l===2)for(let y of [3.336,4.242,5.504])patio.box(-.712,y,z,.184,.075,.196,cream,M.PLANK,61)
 }
 if(l)spindles(patio,0,3.164,deck,1.337,.935,white,l,false)
 for(let j=0;j<2;j++){
  let y=j?deck:.266
  const q=west.sub(j?1.68:2.387,0)
  transomDoor(q,0,y,teal,cream,l,2)
  sconce(q,.876,y+1.664,.022,l)
  highSash(west,l,4.793,y+1.332,1.069,1.437,1,white,glass,.018,.191)
 }
 // A single open stringer flight from the driveway to the gallery.
 const stairs=f.sub(401.782,258.127,pi)
 const count=18,step=.291,H=deck-.141,w=1.162
 const len=count*step
 for(let s of pair){
  let x=.614*s
  stairs.beam([x,deck-.147,0],[x,.094,len],.234,.074,cream,M.PLANK)
  stairs.beam([x,deck+.963,0],[x,1.061,len],.073,.091,white,M.PLANK)
  for(let i=0;i<4;i++){
   let z=i*len/3
   stairs.box(x,deck+.38-H*i/3,z,.087,1.136,.092,cream,M.PLANK)
  }
 }
 if(l)for(let i=0;i<count;i++){
  let y=deck-(i+.445)*H/count,z=(i+.5)*step
  stairs.box(0,y,z,w,.059,step+.014,0xaaa28c,M.PLANK)
  if(l===2)for(let s of pair)for(let j of [-1,1]){
   stairs.box(.611*s,y+.495-j*.045,z+j*step*.247,.036,1.039,.04,white,M.PLANK)
  }
 }
 // Roof drops a further half metre along this face.
 const q=f.sub(402.204,261.508,h),depth=1.608
 q.beam([0,6.021,-.52],[0,5.551,depth],.18,7.012,cream,M.PLANK)
 q.b.quad(q.p(-3.524,5.658,depth+.041),q.p(3.524,5.658,depth+.041),q.p(3.524,6.137,-.541),q.p(-3.524,6.137,-.541),slate,M.ROOF)
 q.box(0,5.537,depth,7.062,.205,.127,white,M.PLANK)
 if(l===2)for(let i=0;i<12;i++)q.beam([(i-5.5)*.591,5.914,-.41],[(i-5.5)*.591,5.469,depth-.037],.079,.086,cream,M.PLANK)
}
function frontBay(f,l){
 // The bay is canted on both floors. Keep one continuous dark sill
 // across the narrow returns and the broad, double-hung centre.
 const p=[[406.559,264.519],[407.565,265.132],[409.476,265.132],[410.482,264.519]]
 for(let j=0;j<3;j++){
  const q=segment(f.b,...p[j],...p[j+1])
  q.front(0,3.041,0,q.len+.011,5.892,daffodil,M.CLAP)
  q.front(0,.381,.006,q.len+.015,.574,ash,M.STONE)
  for(let k=0;k<2;k++){
   const y=k?4.829:1.976,t=k?1.495:1.694
   highSash(q,l,0,y,q.len-.208,t,1,white,j===1?0x6b7775:glass,.049,k===0&&j===0?.115:k?.328:.175)
   q.box(0,y-t*.5-.107,.134,q.len+.12,.043,.155,coal,M.PLANK,31)
  }
  course(q,0,0,q.len,2.944,3.971,celery,l,.102)
  molding(q,l,0,5.841,.019,q.len+.031,white)
  q.box(0,2.949,.022,q.len+.051,.096,.115,white,M.PLANK)
  if(l===2)for(let s of pair)q.box(s*(q.len*.5-.025),3.235,.031,.075,5.079,.083,cream,M.PLANK)
 }
 const g=f.sub(408.521,265.433)
 const x=2.703,y=6.001,Y=7.543,d=4.246
 g.b.tri(g.p(-x,y,-.083),g.p(x,y,-.083),g.p(0,Y,-.083),daffodil,M.CLAP)
 g.box(0,y-.036,-.663,x*2,.173,1.154,cream,M.PLANK)
 g.box(0,y+.06,-.012,x*2+.17,.079,.122,white,M.PLANK)
 for(let s of pair){
  let X=x*s
  g.b.quad(g.p(X,y,.142),g.p(X,y,-d),g.p(0,Y,-d),g.p(0,Y,.142),slate,M.ROOF,unit((Y-y)*s,x,0),[0,0,2.139,1.572])
  g.beam([X,y-.018,.092],[0,Y-.018,.092],.188,.144,white,M.PLANK)
  if(l){
   g.beam([X*.877,y+.021,.013],[0,Y-.182,.013],.043,.074,shade,M.PLANK)
   g.beam([X*1.017,y+.071,.127],[0,Y+.095,.127],.043,.091,tint(slate,1.23),M.METAL)
  }
 }
 if(l){
  g.pipe([0,Y+.036,.149],[0,Y+.036,-d],.066,slate,M.ROOF,.069,8)
  for(let j=0;j<9;j++){
   const w=2*x*(.913-j*.099)
   g.front(0,y+.128+j*.148,-.077,w,.016,0xb69e71,M.PLANK)
  }
  const t=g.sub(0,-.051,0,.551+y)
  t.disk(0,0,0,.155,.155,cream,M.PLANK,16)
  t.disk(0,0,.009,.095,.095,shade,M.PLANK,14)
  t.disk(0,0,.016,.061,.061,white,M.PLANK,12)
 }
}
function front411(f,l){
 const face=f.sub(405.689,264.519)
 highSash(face,l,-2.014,1.982,1.944,1.719,2,white,glass,.092,.718)
 highSash(face,l,-1.643,4.838,1.609,1.492,1,white,glass,.059,.461)
 highSash(face,l,.089,4.841,.884,1.487,1,white,glass,.037,.096)
 skin(face,-1.226,.015,4.081,.055,.124,foot,ash,M.BRICK)
 face.box(-1.184,3.991,.072,4.215,.057,.171,coal,M.PLANK,31)
 face.box(-1.149,2.937,.072,4.198,.131,.124,white,M.PLANK,31)
 course(face,-1.168,.003,4.116,2.977,3.971,celery,l,.098)
 const q=face.sub(0,.032)
 transomDoor(q,0,foot,0xe0dfd4,white,l,1)
 q.box(0,2.921,.121,1.456,.135,.287,cream,M.PLANK)
 sconce(q,.733,2.326,.047,l)
 if(l){
  q.front(0,2.259,.224,.766,.726,0xb3bdba,M.WINDOW,[0,0,1,1])
  q.box(0,.692,.164,1.233,.072,.372,0x999084,M.METAL)
  q.box(-.735,1.641,.116,.205,.247,.122,0x4b4e44,M.METAL)
  q.box(-.736,1.785,.139,.229,.036,.182,0x3f423a,M.METAL)
  sign(q,0,2.927,.279,.441,.132,'411',iron,'Fraunces',688,27)
  if(l===2)for(let s of pair)for(let j=0;j<2;j++){
   q.beam([.262*s,2.259,.232],[0,2.259+.292*(j?1:-1),.232],.016,.012,white,M.METAL)
  }
 }
 frontBay(f,l)
}
function victorian411(b,r,l,g){
 const f=new Frame(b)
 yard411(f,l,g)
 if(g){
  g.rect(f,401.712,260.94,1.563,7.046,.048)
  g.rect(f,401.778,255.41,1.328,5.572,.045)
  g.rect(f,408.169,251.677,5.373,1.934,.067)
  return
 }
 skin(f,406.561,258.52,8.246,11.998,.112,top,daffodil)
 skin(f,403.991,251.929,2.733,1.486,.109,5.774,0xd2c29c)
 const q=f.sub(406.542,264.97)
 ridgeHip(q,9.458,13.084,4.673,6.076,8.604,slate,white,l)
 q.box(0,5.957,-6.532,9.31,.211,12.966,cream,M.PLANK,32)
 f.box(403.898,5.757,251.388,3.703,.162,1.724,white,M.PLANK)
 f.beam([403.898,5.865,250.575],[403.898,6.426,253.3],.097,3.71,slate,M.ROOF)
 const east=f.sub(410.684,264.519,-h)
 const back=f.sub(410.684,252.521,pi)
 for(let [x,w] of [[1.263,.881],[3.539,1.494],[7.297,1.719],[10.471,.918]]){
  for(let k=0;k<2;k++)sash(east,x,k?4.773:1.992,.012,w,1.371,w>1?2:1,cream,l,1,glass)
 }
 for(let s of [.096,11.916]){
  east.box(s,3.214,.047,.153,5.501,.123,white,M.PLANK)
  downspout(east,s===.096?.186:11.749,0,5.771,cream,l,.24)
 }
 east.box(5.967,.413,.031,11.804,.532,.069,ash,M.STONE,29)
 const laundry=f.sub(408.182,250.719,pi)
 skin(laundry,0,-.994,5.128,1.976,.102,2.693,tint(celery,.939))
 laundry.beam([0,2.708,.253],[0,3.127,-2.046],.121,5.431,slate,M.ROOF)
 laundry.box(0,2.619,.183,5.452,.131,.124,white,M.PLANK)
 transomDoor(laundry.sub(.704,0),0,.258,cream,white,l,2)
 sash(laundry,-1.116,1.577,.024,1.319,1.07,2,white,l,0,glass)
 for(let x of [1.493,3.995])sash(back,x,4.69,.018,1.438,1.389,2,white,l,1)
 const north=f.sub(404.012,251.186,pi)
 for(let y of [4.692,1.733])sash(north,0,y,.009,1.366,1.207,2,cream,l)
 const west=f.sub(402.438,252.534,h)
 for(let z of [1.476,4.149])sash(west,z,4.834,.012,1.029,1.338,1,cream,l,1)
 for(let i=0;i<2;i++)f.box(402.49,3.112,i?264.483:258.134,.148,5.55,.153,white,M.PLANK)
 if(l){
  f.pole(406.921,257.625,7.711,1.074,.096,slate,M.METAL,.096,8)
  f.pole(406.921,257.625,8.691,.066,.179,ash,M.METAL,.128,8)
 }
 front411(f,l)
 sidePorch(f,l)
}

function cottage419(b,r,l,g){
 const f=new Frame(b)
 if(g){
  g.rect(f,409.683,247.625,1.236,.926,.044)
  g.rect(f,401.921,246.193,1.146,.989,.055)
  g.rect(f,409.257,248.659,.741,1.483,.066)
  return
 }
 const q=f.sub(407.029,245.604)
 skin(q,0,-4.17,4.739,8.34,.111,2.928,0xd6c897)
 hipped(q.sub(0,-4.17),5.489,9.071,2.797,4.082,slate,white,l,.396)
 const returnWall=f.sub(401.389,243.713,h)
 skin(returnWall,0,-1.688,3.373,3.376,.121,2.938,daffodil)
 const roof=returnWall.sub(-.064,.379)
 roof.beam([0,3.007,0],[0,3.705,-5.534],.168,4.204,slate,M.ROOF)
 for(let s of pair)roof.beam([s*2.038,2.921,.062],[s*2.038,3.648,-5.414],.155,.129,cream,M.PLANK)
 roof.box(0,2.913,.026,4.165,.187,.138,white,M.PLANK)
 highSash(returnWall,l,.146,1.636,1.726,1.143,2,cream,glass,.023,.449)
 const p=f.sub(403.054,245.4)
 transomDoor(p,0,.319,teal,white,l,3)
 sconce(p,.761,1.865,.012,l)
 p.box(0,.228,.422,1.367,.173,.932,slate,M.STONE,31)
 p.beam([0,2.88,-.068],[0,2.702,.762],.134,1.754,white,M.PLANK)
 sign(p,0,2.589,.092,.313,.101,'419',iron,'Sans',692,28)
 highSash(q,l,.022,1.771,2.351,1.337,2,cream,glass,.019,.379)
 const side=q.sub(2.369,-4.134,-h)
 for(let x of pair)highSash(side,l,x*1.927,1.611,1.075,1.369,1,white,glass,.023,x===1?.183:.347)
 for(let s of pair){
  const end=q.sub(0,-8.344,pi)
  sash(end,1.055*s,1.714,.013,1.252,.978,2,white,l)
  end.box(s*2.303,1.467,.043,.136,2.58,.067,white,M.PLANK)
 }
 downspout(q,2.229,0,2.621,cream,l)
 border(f.sub(409.683,247.625),l,1.268,1.224,.913,0x637135,0xe4c9a3,419)
 border(f.sub(401.921,246.193),l,1.026,1.168,.674,0x657148,0xe7c1b1,4118)
 pave(f.sub(405.707,245.251),6.334,2.863,.139,0xbfa693,M.BRICKWALK,1)
 if(!l)return
 const R=rng(4194)
 for(let x of [404.481,408.436])pots(f,x,246.447,R,l,.937,0xf3d6a7)
 const q2=f.sub(409.257,249.056,-h)
 for(let i=0;i<2;i++)cart(q2.sub(i*.793,0),l,i?0x294955:0x425639)
}
function outbuilding(b,r,l,g){
 if(g)return
 const f=new Frame(b,398.538,239.147)
 const paint=0xbdbdaf
 skin(f,0,-1.928,3.227,3.856,.088,2.046,paint)
 f.front(0,2.358,.003,3.227,.676,paint,M.CLAP)
 for(let s of pair){
  const q=f.sub(1.613*s,0,-h*s)
  f.b.tri(q.p(0,2.031,0),q.p(3.857*s,2.031,0),q.p(0,2.764,0),paint,M.CLAP)
  f.beam([s*1.781,2.709,.337],[s*1.781,1.926,-4.116],.166,.139,cream,M.PLANK)
 }
 f.beam([0,2.794,.379],[0,2.02,-4.069],.119,3.709,slate,M.ROOF)
 f.box(0,2.656,.324,3.843,.198,.127,white,M.PLANK)
 overheadPanels(f,l,2.493,2.118,0xc4cecc,false,4)
 f.flat(0,.155,.395,3.39,1.023,0x998b7b,M.CONCRETE)
 if(l){
  sconce(f,-1.422,2.043,.066,l)
  for(let x of [-.116,.116])f.box(x,1.077,.193,.089,.211,.064,iron,M.METAL)
 }
}

export const forest411={51753:victorian411,59646:cottage419,63906:outbuilding}
