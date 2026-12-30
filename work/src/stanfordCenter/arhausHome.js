// The model room in V820B. Compose the low curved sectional in its own
// frame so the back, seams, throw cushions and visitor clearances agree.
import {M,pi,TAU,sin,cos,rng,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {leafPot} from '../stanfordMall/salon.js'
import {seatRow} from '../benches.js'
import {block,install} from './structures.js'
import {sides,visit,furnishing} from './promenade.js'
import {bed,lamp} from './linens.js'
import {arcPillow,cushion,throwPillow} from './upholstery.js'
import {galleryFrame,hutch,settee,carpet,spread,bouquet} from './homeDecor.js'

const P=pi/2,ecru=0xebe1ce,velvet=0x9b5e3d,moss=0x343935,basalt=0x595d58,sienna=0x8e5034,coal=0x2b2521
const stone=0xe7d9bf,ochre=0xad763c,walnut=0x5e3e2e,ivory=0xf6eee0,beech=0x957452,onyx=0x362b23,metal=0xc2a074
const amber=0xffe6ad,dark=0x342c29,smoke=0x565455,silver=0xd1c9b8
function pendants(f,[h,r,y],l){
 const R=rng(23)
 f.pole(0,0,h-.12,.12,.147,coal,M.METAL,.138,14)
 f.pole(0,0,y,h-y,.017,onyx,M.METAL,.019,6)
 f.pole(0,0,y-.09,.109,r*.805,metal,M.METAL,r*.812,20)
 f.pole(0,0,y-.155,.07,r*.619,amber,M.GLOW,r*.629,24)
 const n=l===2?28:16
 for(let i=0;i<n;i++){
  const q=f.sub(0,0,TAU*i/n)
  q.pipe([0,y,.186*r],[0,y+.116,r],.019,metal,M.CHROME,.017,6)
  q.pipe([0,y+.116,r],[-r*sin(TAU/n),y+.116,r*cos(TAU/n)],.017,metal,M.METAL,.017,5,false)
  if(i%3===1&&l)q.pole(0,.549*r,y-.227,.109,.057,amber,M.GLOW,.049,7)
  for(let j=0;j<(l===2?3:1);j++){
   const b=r*(1-j*.236),d=r*(.42+.151*j)+R.b(-.032,.064)
   const c=i%4?silver:ivory
   q.pipe([0,y+.079,b],[0,y-d*.579,b],.035,c,M.CHROME,.043,5)
   q.pole(0,b,y-d,d*.435,.008,c,M.GLAZE,.049,6)
   if(l===2)q.ball(0,y-d*.61,b,.031,i%3?ivory:amber,M.GLOW,.044,.031,5)
  }
 }
}
function hearth(q,l,w,d){
 const ash=0x433d34,linen=0xdacbb2,coal=0x342f28
 q.box(0,2.152,-d*.421,w,4.305,d*.141,basalt,M.STUCCO)
 q.box(0,.084,0,2.281,.167,d,linen,M.TRAVERTINE)
 q.box(0,.921,-.181,1.869,1.636,.123,coal,M.MATTE)
 const R=rng(250)
 if(l)for(let j=0;j<21;j++){
  const n=j%3+3
  for(let i=0;i<n;i++)q.box((i+.5-.5*n)*1.784/n,.19+j*.072,-.092,1.784/n-.011,.069,R.b(.072,.146),tint(ash,R.b(.74,1.39)),M.LIMESTONE)
 }
 for(let s of sides){
  q.box(s*.927,.851,.101,.281,1.558,.499,stone,M.TRAVERTINE)
  q.box(s*.907,1.479,.133,.356,.318,.593,linen,M.LIMESTONE)
  q.beam([s*.892,1.223,.21],[s*.892,1.497,.412],.148,.297,stone,M.LIMESTONE)
 }
 q.box(0,1.836,.082,2.267,.508,d-.152,stone,M.TRAVERTINE)
 q.box(0,2.108,.091,2.327,.086,d-.147,ivory,M.LIMESTONE)
 q.box(0,2.031,.04,2.383,.093,d-.076,linen,M.TRAVERTINE)
 galleryFrame(q,.187,2.995,-.271,1.957,1.338,l,3,dark)
 bouquet(q.sub(-.711,.124,0,2.151),l,1.446,2)
 leafPot(q.sub(.471,.178,0,.159),l,1.04,0xafa090)
}
function tulip(p,l,w,d){
 p.pole(0,0,0,.057,.227,metal,M.CHROME,.204,20)
 p.pole(0,0,.04,2.242,.018,metal,M.CHROME,.021,10)
 p.pole(0,0,2.184,.364,.025,metal,M.CHROME,.278,20)
 p.pole(0,0,2.542,.018,.269,0xffe4ad,M.GLOW,.268,20)
 if(l)p.pole(0,0,2.51,.048,.285,0xb08746,M.METAL,.293,20)
}
function curve(q,[c,k],l){
 const put=[velvet,stone,basalt,ochre,ivory],t=.734
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,(i-1.5)*t)
  arcPillow(f.sub(0,0,0,.229),l,t,.411,1.681,1.009,c)
  arcPillow(f.sub(0,0,0,.594),l,t,.604,2.076,.269,c)
  if(l){
   arcPillow(f.sub(0,0,0,.378),l,t,.162,1.636,.842,tint(c,1.019))
   throwPillow(f.sub(.055,-1.782,-.418+.182*i,.658),l,i%2?.567:.506,put[(k+i)%5],1.109)
   if(i%2)throwPillow(f.sub(-.384,-1.654,.371,.62),l,.43,put[(i+k+2)%5],1.299)
  }
 }
}
function tea(p,l,w,d,k){
 const a=w*.5,c=k?beech:onyx
 p.pole(0,0,.019,.366,a*.496,c,M.MAPLE,a*.463,24)
 p.pole(0,0,.36,.075,a*.977,c,M.MAPLE,a,32)
 if(!l)return
 for(let j=0;j<14;j++){
  const f=p.sub(0,0,TAU*j/14)
  f.pole(0,a*.453,.044,.287,.033,c,M.MAPLE,.037,7)
 }
 p.pole(.089,.017,.436,.089,a*.261,dark,M.GLAZE,a*.401,27)
 p.pole(.089,.017,.517,.013,a*.376,coal,M.GLAZE,a*.383,26)
 p.box(-.333,.47,.041,.222,.061,.312,stone,M.MATTE)
 p.box(-.326,.51,.043,.198,.021,.267,smoke,M.FABRIC)
}
function lounge(q,l,w,d,k){
 const c=k?ochre:ecru
 cushion(q.sub(0,0,0,.258),l,w,.409,d,c,0,.041,0xc7b79f)
 cushion(q.sub(0,-.228,0,.559),l,w,.456,.927,c,1.271,.045,0xb79e7b)
 if(l)throwPillow(q.sub(.127,-.041,-.137,.597),l,.411,basalt,1.232)
}

function sampleFrame(f,l,w,d,[c,k]){
 const colors=[ivory,beech,moss,onyx,velvet,0x977753,silver,ecru,0x746357,0xd7b594,0x45595d,0x8b826c]
 f.box(0,1.269,0,w,2.539,d,c,M.MAPLE)
 f.box(0,2.563,.024,w+.063,.106,d+.091,metal,M.CHROME)
 f.box(0,1.557,d*.5,w-.204,1.654,.024,coal,M.MAPLE)
 if(!l)return
 sign(f,0,2.194,d*.5+.021,w*.63,.126,k?'LEATHER':'FABRIC',ivory,'Serif',536,8)
 const n=Math.round((w-.288)/.221)
 for(let i=0;i<n;i++)for(let j=0;j<7;j++){
  const b=(w-.246)/n,x=(i+.5-n/2)*b,y=.9+.169*j
  const index=(i*3+j+6*k)%colors.length
  f.box(x,y,d*.5+.042,b-.013,.161,.048,colors[index],M.FABRIC)
  if(l===2){
   f.box(x,y+.064,d*.5+.071,b-.02,.028,.026,tint(colors[index],.84),M.FABRIC)
   f.box(x,y-.044,d*.5+.067,.049,.023,.009,ivory,M.MATTE)
  }
 }
 for(let x of sides)for(let i=0;i<2;i++){
  f.box(x*w*.239,.232+.316*i,d*.5+.024,w*.472,.301,.064,walnut,M.MAPLE)
  f.box(x*w*.239,.254+.316*i,d*.5+.092,.136,.014,.068,metal,M.CHROME)
 }
}
function partition(q,l,w,d,[c,k,n=2,h=3.605]){
 q.box(0,h*.5,0,w,h,d,c,M.STUCCO)
 if(!l)return
 for(let s of sides){
  q.box(0,.081,d*.504*s,w+.024,.162,.054,tint(c,1.186),M.MAPLE)
  q.box(0,h-.046,d*.504*s,w+.054,.111,.044,tint(c,1.221),M.STUCCO)
  if(k!=null&&(s===1||k===0)){
   const r=q.sub(0,0,s<0?pi:0),ww=(w-.335)/n
   const index=(k===1?3:k===2?9:6)+(s===1?0:3)
   for(let j=0;j<n;j++)galleryFrame(r,(j+.5-n*.5)*ww,1.91,d*.5+.06,Math.min(1.657,ww-.144),1.944,l,index+j,k?metal:walnut)
  }
 }
}
function lifts(q,l,w,d){
 q.box(0,2.623,0,w,5.245,d,basalt,M.STUCCO)
 for(let s of sides){
  const f=q.sub(w*.283*s,d/2)
  f.box(0,1.261,.027,2.017,2.521,.115,dark,M.METAL)
  f.box(0,2.588,.122,.341,.217,.079,metal,M.CHROME)
  if(l)for(let a of sides)f.box(a*.441,1.176,.112,.871,2.357,.048,0x89867f,M.METAL)
 }
 if(l){
  q.box(0,1.367,d*.5+.026,.213,.345,.086,metal,M.CHROME)
  q.box(0,1.421,d*.5+.075,.052,.052,.03,silver,M.GLOW)
 }
}
function pillar(q,l,w,d,h){
 q.box(0,h*.5,0,w,h,d,ivory,M.STUCCO)
 q.box(0,.123,0,w+.044,.25,d+.041,beech,M.MAPLE)
 q.box(0,h-.217,0,w+.174,.446,d+.173,ivory,M.MATTE)
 if(l)q.box(0,h-.401,0,w+.238,.032,d+.237,metal,M.METAL)
}
export function roomSets(plan,u,level){
 const q=u.q,h=level?5.042:5.316
 const put=(...args)=>furnishing(plan,u,...args)
 const hang=(x,z,r=.64,y=2.792)=>install(plan,q.sub(x,z),pendants,[h,r,y],r+.153)
 const cover=(x,z,a,w,d,k)=>install(plan,q.sub(x,z,a),(p,_,l)=>carpet(p,l,w,d,k),null,Math.hypot(w,d)*.5+.308)
 const table=(x,z,a,w,d,k)=>{
  cover(x,z,a,w+.484,d+.41,k)
  put(x,z,a,w,d,spread,[k===2?beech:walnut,k?ecru:velvet,metal,k===2?onyx:coal])
  hang(x,z,.572,2.281)
 }
 const sofa=(x,z,a,w,c,accent=velvet,n=0)=>{
  const f=put(x,z,a,w,.991,settee,[c,walnut,accent])
  if(n)plan.nav.push(g=>seatRow(g,f.sub(0,.119),'Arhaus',n,.738,.469))
 }
 const plants=(x,z,b=1.602)=>put(x,z,0,b*.612,b*.612,(p,l)=>leafPot(p,l,b,stone))
 const wall=(x,z,a,w,c,k,n,t)=>put(x,z,a,w,.186,partition,[c,k,n,t])
 const bedSet=(x,z,a,k)=>{
  cover(x,z,a,2.887,3.325,k)
  put(x,z,a,2.342,2.548,bed,[ivory,k?basalt:velvet,beech])
  for(let s of sides)put(x+s*cos(a)*1.605,z+s*sin(a)*1.605,a,.609,.588,lamp)
  hang(x,z,.594,3.283)
 }
 for(let x of [6.105,18.471])put(x,-12.336,0,.557,.549,pillar,h)
 put(17.411,-21.434,0,7.247,2.892,lifts)
 if(!level){
  // Detailing the photographed living room in the mock room bay.
  wall(2.767,-6.206,0,5.127,moss,null,1,4.426)
  wall(8.629,-6.206,0,3.799,moss,0,2,4.426)
  wall(10.587,-3.129,P,5.957,moss,2,2,4.422)
  put(3.063,-5.596,0,3.814,.941,hearth)
  put(.894,-4.707,0,.517,.567,tulip)
  cover(3.713,-3.33,0,5.853,4.914,1)
  const circle=q.sub(3.537,-3.229,pi-.433)
  install(plan,circle,curve,[ecru,0],2.426)
  for(let i=0;i<12;i++)block(plan,circle.sub(0,0,(i-5.5)*.2447).sub(0,-1.674),.507,1.016)
  put(3.541,-3.189,0,1.458,1.458,tea,0)
  hang(3.546,-3.199,.713,2.714)
  for(let j=0;j<2;j++)put(6.02,-3.413+j*1.154,P+j*.262,1.002,1.064,lounge,0)
  put(8.427,-1.146,pi,2.18,.604,hutch,[walnut,2,1.237])
  plants(9.697,-5.303,1.358)
  put(9.755,-3.353,P,.939,1.043,lounge,1)
  // Crossing aisle. Keep the 4.2 m double entrances and both
  // approaches to the stair clear of the room groupings.
  table(4.428,-10.414,.021,3.291,2.41,0)
  plants(1.057,-10.849,1.677)
  put(9.158,-10.053,pi,2.463,.685,hutch,[beech,1,1.499])
  sofa(8.091,-21.651,-.053,3.136,basalt,ivory,3)
  cover(7.863,-20.704,0,4.828,3.992,2)
  put(9.346,-19.678,P+.257,1.049,1.042,lounge,1)
  put(5.547,-20.873,0,.57,.551,lamp)
  hang(7.859,-20.681)
  wall(7.978,-23.086,0,6.117,basalt,0,3)
  plants(3.273,-22.109,1.437)
  put(1.692,-19.653,-P,1.969,.669,hutch,[onyx,1,1.671])
  wall(11.635,-24.603,0,2.624,moss,null)
  wall(15.601,-24.603,0,2.249,moss,null)
  wall(19.297,-24.229,0,1.887,moss,null)
  put(13.977,-26.707,0,1.875,.784,hutch,[coal,2])
  put(13.735,-28.908,0,4.596,.804,hutch,[beech,2])
  put(18.014,-29.497,pi,2.394,.751,hutch,[walnut,1])
  put(21.617,-16.515,P,5.986,.56,hutch,[walnut,1])
  plants(12.549,-17.946,1.224)
  sofa(18.737,-3.624,-P,2.317,sienna,stone)
  put(18.673,-1.22,0,.54,.547,lamp)
  bedSet(22.599,-3.419,P,1)
  wall(21.923,-6.803,pi,4.457,smoke,2)
  table(21.389,-9.498,.028,3.328,2.391,1)
  sofa(13.467,-10.673,0,2.829,ecru,smoke,3)
  hang(13.116,-9.208,.577,2.63)
  put(11.624,-10.584,0,.56,.585,lamp)
  plants(19.759,-13.905)
  visit(plan,u,[[1.875,-13.22,.497,28],[3.091,-12.737,2.94,32],[7.691,-4.582,2.981,33],
   [12.61,-5.26,.596,24],[20.121,-14.943,-1.55,27],[19.864,-6.097,.484,29],[7.59,-18.106,-1.337,23]])
 }else{
  wall(-3.582,-18.674,0,3.892,moss,null)
  wall(1.612,-13.516,P,4.107,basalt,1)
  wall(-3.817,-7.263,pi,3.794,basalt,null)
  wall(.992,-5.801,P,2.683,basalt,0)
  put(-5.196,-15.472,-P,4.899,.543,hutch,[walnut,1,1.134])
  table(-2.376,-12.478,0,2.98,2.367,1)
  put(-1.885,-24.053,0,5.717,.694,sampleFrame,[walnut,0])
  put(2.195,-21.712,P,3.914,.709,sampleFrame,[beech,1])
  table(-1.061,-19.876,0,3.659,2.023,2)
  put(-4.893,-4.952,-P,3.399,.692,sampleFrame,[walnut,0])
  table(-1.773,-3.348,.163,3.627,2.294,1)
  plants(-4.759,-1.403)
  put(4.801,-22.565,0,3.07,.539,hutch,[beech,2,2.714])
  wall(10.523,-21.429,P,5.678,basalt,0,3)
  put(11.193,-20.948,-P,2.684,.609,hutch,[walnut,1])
  bedSet(6.678,-19.243,.022,2)
  bedSet(7.483,-3.521,pi,1)
  wall(8.091,-6.663,0,5.561,basalt,1,3)
  put(6.998,-7.588,pi,3.082,.629,hutch,[beech,1])
  put(1.503,-9.996,P,1.924,.561,sampleFrame,[walnut,1])
  plants(4.301,-14.248)
  sofa(4.758,-11.741,0,2.027,smoke,ivory,2)
  sofa(15.112,-5.991,pi,2.788,stone,moss,3)
  hang(15.389,-7.731)
  cover(15.286,-7.907,.024,4.863,4.953,2)
  put(15.354,-8.33,0,1.482,1.482,tea,1)
  put(18.357,-7.494,P+.119,1.28,1.072,lounge,1)
  put(12.812,-8.563,-P+.39,1.323,1.072,lounge,1)
  wall(15.442,-4.819,pi,5.671,moss,2,3)
  plants(12.173,-4.149,1.348)
  put(16.141,-3.951,0,3.828,.74,hutch,[coal,2,2.122])
  table(21.236,-4.34,P,3.74,2.46,2)
  wall(21.321,-11.303,0,3.537,smoke,0,2)
  put(21.424,-10.432,0,2.231,.763,hutch,[beech,1])
  put(21.679,-15.425,P,3.93,.856,hutch,[walnut,2,2.621])
  put(17.144,-18.931,0,3.126,.49,hutch,[beech,2,1.086])
  visit(plan,u,[[-2.317,-7.917,-1.359,31],[-3.239,-8.61,.137,25],[-2.449,-22.027,-1.672,27],
   [4.671,-16.763,-1.277,26],[18.438,-3.029,.194,29],[10.594,-8.296,-.415,36],[10.472,-7.35,.176,28]])
 }
}
