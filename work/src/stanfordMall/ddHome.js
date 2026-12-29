import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {milk,brass,chrome,glow,wall} from './shopfront.js'
import {partitions,rack,rackway,runway,casework,desk,rounded,stand} from './retail.js'
import {leafPot,ring} from './salon.js'
import {handbag,form,shoe,bottle,folded} from './merch.js'
import {chair,beech} from './table.js'
import {upper,dd,L0,L1,southX} from './ddPlan.js'

const paper=0xf5eddd,iron=0x433932,bronze=0x9d734e,pearl=0xf7efdf
const velvet=[0xb17252,0xc29366,0xb9733e,0xbc7f65,0x875c55,0x395455,0x647663,0x744e53,0xc1a684,0xcdae98]
const bridal=[0xf8f2da,0xf6e8d1,0xf5e9da,0xfff7ed,0xf2e5d2,0xe9d2ca]
export function crock(q,c,l,k=1,mode=0){
 const n=l===2?11:7
 q.pole(0,0,.004,.071*k,.072*k,c,M.MATTE,.109*k,n)
 q.pole(0,0,.074*k,.102*k,.109*k,c,M.MATTE,.103*k,n)
 if(mode===1){
  q.pole(0,0,.171*k,.018*k,.107*k,tint(c,1.086),M.MATTE,.108*k,n)
  q.pole(0,0,.192*k,.003,.094*k,0x573c27,M.MATTE,.091*k,n)
  return
 }
 q.pole(0,0,.176*k,.073*k,.103*k,c,M.MATTE,.05*k,n)
 q.pole(0,0,.249*k,.068*k,.05*k,c,M.MATTE,.051*k,n)
 q.pole(0,0,.313*k,.014*k,.056*k,tint(c,.871),M.MATTE,.059*k,n)
 if(l===2)q.pole(0,0,.327*k,.002,.043*k,0x322d26,M.MATTE,.041*k,8)
}
export function lantern(f,l,k=1){
 crock(f,0xc0a177,l,k)
 f.pole(0,0,.321*k,.115*k,.023*k,brass,M.METAL,.023*k,6)
 f.pole(0,0,.398*k,.234*k,.218*k,0xffebc0,M.GLOW,.154*k,l===2?21:11)
 if(l===2)for(let i=0;i<15;i++)f.sub(0,0,i*TAU/15).beam([.217*k,.396*k,0],[.156*k,.634*k,0],.006,.007,0xe0ac76,M.MAPLE)
 f.pole(0,0,.642*k,.029*k,.019*k,brass,M.METAL,.014*k,8)
}
function fringes(q,l,w,d,c){
 q.flat(0,.014,0,w,d,c,M.FABRIC)
 for(let s of [-1,1]){
  for(let i=0;i<3;i++)q.flat(0,.016,(d*.5-.121-i*.049)*s,w-.112,.026,i===2?0xc08b63:0xe4b698,M.FABRIC)
  if(l===2)for(let j=0;j<21;j++)q.flat(w*(j-10)/22,.014,d*.505*s,.021,.147,0xe1ccaa,M.FABRIC)
 }
}
export function sofa(q,l,w,c){
 for(let x of [-1,1])for(let z of [-1,1])q.pole(x*(w*.5-.148),z*.384,.017,.176,.044,bronze,M.MAPLE,.047,7)
 rounded(q,.163,.182,w,.971,.083,c,M.FABRIC,5)
 const items=w>2.421?3:2,step=(w-.277)/items
 for(let j=0;j<items;j++){
  const f=q.sub((j-(items-1)*.5)*step,0)
  rounded(f.sub(0,.059),.352,.146,step-.019,.781,.065,tint(c,1.041),M.FABRIC,5)
  rounded(f.sub(0,-.336),.45,.371,step-.016,.243,.075,c,M.FABRIC,4)
  if(l){
   f.box(0,.829,-.306,step-.087,.024,.151,c,M.FABRIC)
   f.box(0,.408,.453,step-.068,.013,.017,tint(c,.789),M.FABRIC)
  }
 }
 for(let x of [-1,1]){
  rounded(q.sub(x*(w*.5-.088),0),.247,.412,.173,.909,.051,tint(c,.96),M.FABRIC,6)
  const f=q.sub(x*(w*.5-.389),-.118,x*-.317)
  f.box(0,.608,0,.384,.28,.113,0xdec09d,M.FABRIC)
  f.box(0,.61,.059,.181,.208,.011,0x76504b,M.FABRIC)
  if(l)f.box(0,.614,.066,.081,.127,.011,0xc99061,M.FABRIC)
 }
}
export function pendant(f,l,k=1,y=2.691,h=5.127){
 f.pole(0,0,y+.156*k,h-y-.156*k,.012,bronze,M.METAL,.011,6)
 f.pole(0,0,y-.22*k,.374*k,.079*k,bronze,M.METAL,.077*k,7)
 const n=l===2?9:6
 for(let j=0;j<n;j++){
  let q=f.sub(0,0,TAU*j/n,y)
  q.pipe([0,0,0],[.428*k,.169*k,0],.016,bronze,M.METAL,.016,5)
  q.ball(.424*k,.192*k,0,.086*k,glow,M.GLOW,.11*k,.087*k,6)
  if(l===2){
   q.pipe([.421*k,.157*k,0],[.412*k,-.093*k,0],.009,brass,M.METAL,.009,4)
   q.ball(.412*k,-.137*k,0,.036*k,0xd5af82,M.CHROME,.067*k,.043*k,6)
  }
 }
 f.ball(0,y-.238*k,0,.127*k,glow,M.GLOW,.136*k,.13*k,6)
}
function bridalHall(b,k,l){
 const f=upper(b)
 const W=0xdaccc0
 const suite=f.sub(-11.998,94.612,-pi/2)
 suite.box(0,2.478,-.473,7.148,4.934,.117,paper,M.STUCCO)
 rack(suite.sub(.308,.141),5.789,l,bridal,2,brass,2.033)
 suite.box(.374,2.207,.132,6.326,.061,.786,W,M.MAPLE)
 sign(suite,.363,2.833,-.367,4.293,.35,'ANTHROPOLOGIE',iron,'Serif',486,7)
 sign(suite,.363,2.439,-.367,2.082,.187,'W E D D I N G S',bronze,'Sans',523)
 const f1=f.sub(-6.167,93.438,.139)
 f1.pole(0,0,.016,.14,1.402,0xd6c8ae,M.LIMESTONE,1.398,20)
 f1.pole(0,0,.162,.041,1.377,paper,M.FABRIC,1.375,20)
 for(let j=0;j<3;j++){
  const t=f1.sub(0,0,pi*.16+TAU*j/3).sub(0,.658,0,.204)
  form(t,l,j===1?0xeacdc4:0xfff4e3,true,1.039,false)
  t.pole(0,0,.053,.642,.384,j===1?0xeddbcf:0xfff7ee,M.FABRIC,.245,17)
  if(l===2){
   t.pole(0,0,.684,.102,.261,0xf4eadc,M.FABRIC,.242,17)
   for(let i=0;i<8;i++)t.sub(0,0,i*TAU/8).beam([.369,.057,0],[.176,.928,0],.018,.013,0xefdecb,M.FABRIC)
   t.box(0,.989,.2,.173,.03,.031,0xfacfa9,M.METAL)
  }
 }
 if(!l)return
 pendant(f.sub(-6.167,93.438),l,1.417,2.918)
 pendant(f.sub(-11.721,89.771),l,.829,2.671)
 f.box(-6.431,.186,96.424,2.149,.372,.663,0xc99786,M.FABRIC)
 f.box(-6.431,.387,96.424,1.984,.039,.616,0xdcac99,M.FABRIC)
 for(let s of [-1,1])leafPot(f.sub(-6.429+s*1.478,96.704),l,1.049,0xc5aa77,true)
}
function textiles(b,p,l){
 const f=upper(b)
 const bed=f.sub(-10.692,101.162,-pi/2)
 fringes(bed,l,3.273,3.291,0x9c5240)
 bed.box(0,.375,0,2.342,.496,2.288,0xbb8d62,M.MAPLE)
 bed.box(0,.591,.024,2.414,.189,2.573,0xf4e3d1,M.FABRIC)
 bed.box(0,.716,.399,2.454,.132,1.998,0xbc7953,M.FABRIC)
 bed.box(0,.792,.782,2.473,.042,.668,0xe6baa0,M.FABRIC)
 for(let s of [-1,1]){
  bed.box(.591*s,.754,-.897,1.103,.227,.473,0xe6d6bf,M.FABRIC)
  bed.box(.503*s,.813,-.647,.847,.231,.322,0x9e6647,M.FABRIC)
  bed.box(1.227*s,.575,.374,.052,.398,2.011,0xc8845b,M.FABRIC)
  let t=bed.sub(s*1.654,-.728)
  casework(t,.62,.62,.55,0xbb8851,M.MAPLE)
  lantern(t.sub(0,0,0,.622),l,1.19)
 }
 const couch=f.sub(-4.982,101.432,pi/2)
 fringes(couch,l,3.454,3.447,0x8c9684)
 sofa(couch,l,2.678,0x466e63)
 let table=couch.sub(.083,1.365)
 rounded(table,.112,.376,1.364,.669,.292,0xcc9865,M.TRAVERTINE)
 leafPot(table.sub(-.278,0,0,.494),l,.392,0xfbede2,true)
 if(l){
  for(let n=0;n<2;n++)table.box(.254,.521+.052*n,.017,.281,.049,.216,n?0xcabda3:iron,M.FABRIC)
  pendant(f.sub(-9.732,101.417),l,1.127)
  pendant(f.sub(-5.871,101.479),l,1.178)
 }
 const swatch=f.sub(-11.81,106.653,-pi/2)
 casework(swatch,3.507,.632,1.065,0xd1a374,M.MAPLE,0xd6bb92)
 swatch.box(0,1.86,-.468,3.55,2.566,.16,0xe3ceaf,M.MAPLE)
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  let x=(i-3.5)*.411,y=1.023+j*.587
  swatch.box(x,y,-.288,.332,.513,.089,velvet[(i+3*j)%velvet.length],M.FABRIC)
  swatch.box(x,y+.228,-.23,.193,.035,.022,paper,M.MATTE)
 }
 if(l)for(let i=0;i<4;i++)folded(swatch,.671*(i-1.5),.114,velvet[i],l,.447,.11,.361)
}
function vignette(b,p,l){
 const f=upper(b)
 const sales=f.sub(-5.671,106.299,-pi*.402)
 desk(sales,l,2.579,.895,0xb2895d,M.MAPLE,paper)
 leafPot(sales.sub(-.967,-.082,0,.952),l,.486,0xeee0bb)
 const t=f.sub(-7.341,111.322,.493)
 fringes(t,l,3.286,3.184,0x965e41)
 t.pole(0,0,.012,.702,.354,0xa17d57,M.MAPLE,.231,11)
 t.pole(0,0,.714,.072,.914,0xcb9566,M.MAPLE,.914,22)
 pendant(t,l,1.541,2.573)
 for(let i=0;i<5;i++){
  let s=t.sub(0,0,i*TAU/5)
  chair(s.sub(0,1.222,pi),l,beech,0xb48d59)
  if(l){
   s.pole(0,.64,.787,.014,.158,paper,M.MATTE,.157,10)
   s.pole(0,.64,.801,.021,.11,0x688176,M.MATTE,.132,12)
   s.box(.208,.799,.661,.029,.012,.187,brass,M.CHROME)
   s.pole(-.169,.423,.787,.116,.043,0x92a3a4,M.CHROME,.054,7)
  }
 }
 leafPot(t.sub(0,0,0,.788),l,.603,0xa77754,true)
 leafPot(f.sub(-11.422,113.926),l,1.382,0xa7724c)
 const cabinet=f.sub(-3.644,107.611,pi*.554)
 casework(cabinet,3.713,.793,.821,0xab754c,M.MAPLE)
 if(l)for(let i=0;i<6;i++){
  const x=(i-2.5)*.543
  crock(cabinet.sub(x,0,0,.798),velvet[i],l,i%3===0?1.671:1.061,i%2)
 }
}
export function ddHome(plan){
 const q=upper(null)
 plan.add(-9.514,94.062,7.613,bridalHall)
 plan.add(-8.121,103.421,7.931,textiles)
 plan.add(-7.617,109.598,7.317,vignette)
 rackway(plan,q,[
  [-12.021,94.627,1.031,7.081],[-6.167,93.438,2.325,2.325],[-6.427,96.424,2.139,.664],
  [-7.909,96.704,.639,.651],[-4.951,96.704,.647,.625],
  [-10.562,101.162,2.627,2.431],[-11.446,99.512,.593,.638],[-11.446,102.819,.593,.64],
  [-4.982,101.431,.991,2.66],[-6.357,101.522,.677,1.336],
  [-11.851,106.61,1.16,3.498],[-5.671,106.299,2.579,.897,-pi*.402],
  [-7.341,111.322,2.657,2.623,.493],[-11.42,113.926,.832,.809],[-3.644,107.611,3.723,.84,pi*.554]
 ])
 plan.nav.push(g=>g.rect(q,-6.167,93.438,1.349,1.349,.693))
 for(let [x,z,a,k,c]of [[-10.601,93.45,2.977,23,0xccbba7],[-9.056,95.76,-.362,32,0x283945],[-6.991,99.41,.243,25,0xf1ceb2],[-10.413,106.258,3.014,34,0x47423a],[-6.679,106.109,-.241,21,0x675343],[-5.057,110.374,2.372,28,0xbeaa8e]])stand(plan,q,x,z,a,k,c)
 // Upper shelves share the glow grid with the unoccupied rooms below.
 for(let [x,z]of [[-16.076,89.082],[-9.717,92.429],[-6.23,94.452],[-9.243,101.307],[-5.634,104.273],[-8.864,110.978]])plan.light(x,z,3.778,.771)
}
