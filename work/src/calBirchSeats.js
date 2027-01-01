// @ts-check
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {BirchPlan,PatioGround} from '../types/patios.js' */
/** @import {PlaceGuest} from '../types/seating.js' */
/** @import {Frame} from './mesh.js' */
import {requireMesh} from './mesh.js'
// Shared plans for furniture, movement, sitting and diners. A setting
// lists its table center, rotation, offered chairs and occupied chairs.
// On a square, chair zero looks along +z. Pairs advance by a quarter
// turn. Long tables alternate sides at each of the two ends.
import {M,pi,cos,sin,tint} from './palette.js'
import {diningSeat} from './benches.js'
import {seated} from './pose.js'
import {cal,walk,deck} from './calBirchPlan.js'
import {ink,dark,metal,paper} from './calBirchJoinery.js'
const red=0xb83329,yellow=0xedd138,wine=0x7d221e,rust=0xb33d27,teak=0x9e6b46
const square=0,cafe=1,long=2,linen=3
/** @type {BirchPlan} */
export const west={
 site:'California Avenue at Ash',y:0,style:square,color:red,
 tables:[[18.587,-8.108,-.219,15,2],[22.021,-7.865,.344,13,0],[24.554,-8.228,-.261,11,3],[29.643,-8.392,.283,13,0],
  [20.117,-5.717,.146,14,10],[26.843,-5.986,-.143,15,5]]
}
/** @type {BirchPlan} */
export const east={
 site:'California Avenue by ZombieRunner',y:0,style:square,color:yellow,
 tables:[[38.642,-8.26,-.263,13,0],[41.77,-7.916,.158,15,5],[44.961,-8.003,-.147,11,2],
 [47.615,-7.948,.223,15,10],[49.328,-5.818,-.296,7,5],
  [39.614,-5.767,-.102,14,10],[43.173,-5.555,-.143,15,8],[46.329,-5.854,.295,7,3]]
}
/** @type {BirchPlan} */
export const meze={
 site:'Anatolian Kitchen',y:walk,style:cafe,color:0x514431,
 tables:[[58.659,-8.913,.157,10,2],[61.49,-8.889,-.252,10,10],[58.743,-6.268,.119,10,0]]
}
/** @type {BirchPlan} */
export const tent={
 site:'Zareen’s',y:0,style:long,color:0x483631,
 tables:[[46.479,2.722,.003,15,7],[50.134,2.721,-.017,15,9],
 [53.015,2.731,.012,15,15],[55.582,2.744,-.009,15,0]]
}
/** @type {BirchPlan} */
export const garden={
 site:'Zareen’s',y:0,style:long,color:0x463530,
 tables:[[41.908,3.314,.054,15,3],[42.761,7.741,-.078,15,9],[46.795,7.328,.1,15,4],
 [51.61,7.127,-.067,15,3],[55.424,7.311,.071,15,3]]
}
/** @type {BirchPlan} */
export const patio={
 site:'Zareen’s',y:deck,style:long,color:0x674135,
 tables:[[43.97,15.619,-.041,15,3],[47.849,15.583,.003,15,6],[44.061,18.229,.036,15,0],
 [54.371,16.243,-.046,15,12],[54.914,18.918,.003,15,0]]
}
/** @type {BirchPlan} */
export const italian={
 site:'iTalico',y:walk,style:linen,color:0x58352a,
 tables:[[64.734,12.211,.043,10,0],[67.534,12.206,-.039,10,10],[75.453,12.275,.056,10,0]]
}
const plans=[west,east,meze,tent,garden,patio,italian]

/** @param {Frame} q @param {Detail} l @param {number} c @param {BirchPlan["style"]} style */
function chair(q,l,c,style){
 const steel=style===square,s=steel?c:ink
 q.box(0,.431,0,.443,.068,.417,c,steel?M.METAL:M.PLANK,31)
 // The two rearmost legs continue through the seat to take the back.
 for(let a of [-1,1]){
  const x=.18*a
  if(!l){
   q.beam([x,.001,-.175],[x,.824,-.224],.037,.037,s,M.METAL)
   q.box(x,.221,.17,.039,.445,.039,s,M.METAL,15)
  }else{
   q.beam([x*1.119,.002,-.21],[x*.976,.427,-.139],.038,.044,s,M.METAL)
   q.beam([x*1.086,.002,.187],[x*.934,.424,.149],.044,.038,s,M.METAL)
   q.beam([x*.971,.431,-.137],[x*.927,.814,-.247],steel?.047:.033,.032,s,M.METAL)
   q.beam([x*1.047,.267,-.153],[x*1.042,.267,.155],.021,.024,s,M.METAL)
  }
 }
 if(steel){
  // A pressed steel centre strap flares into a bent tubular rim.
  q.beam([0,.451,-.132],[0,.795,-.252],.147,.022,tint(c,.945),M.METAL)
  q.box(0,.82,-.248,.367,.067,.045,c,M.METAL)
  if(l===2){
   q.box(0,.857,-.248,.296,.014,.035,tint(c,1.126),M.METAL)
   for(let a of [-1,1]){
    q.pipe([a*.173,.809,-.238],[a*.22,.717,-.168],.022,c,M.METAL,.02,5)
    q.pipe([a*.22,.717,-.168],[a*.191,.457,.072],.021,c,M.METAL,.018,5)
   }
   for(let x of [-.043,.043])q.flat(x,.467,0,.012,.084,tint(c,.422),M.METAL)
  }
 }else{
  for(let i=0;i<(l?3:1);i++)q.box(0,.812-.089*i,-.242+.026*i,.386,.075,.037,c,M.PLANK)
  if(l===2)for(let i=-1;i<=1;i++)q.flat(0,.466,i*.094,.429,.006,ink,M.PLANK)
 }
}
/** @param {Frame} q @param {Detail} l @param {BirchPlan} plan @param {number} diner @param {number} salt */
function place(q,l,plan,diner,salt){
 if(!l)return
 const z=.41,meal=plan.style===long,c=meal?0xab4521:0x6a3926
 if(diner){
  q.pole(-.176,z,.771,.116,.036,paper,M.MATTE,.046,8)
  q.pole(-.176,z,.886,.009,.041,c,M.MATTE,.043,8)
  if(meal){
   q.pole(.032,z,.774,.023,.122,tint(metal,.7),M.METAL,.135,10)
   q.pole(.031,z,.798,.021,.117,paper,M.GLAZE,.111,10)
   q.pole(.065,z,.816,.028,.063,c,M.MATTE,.07,8)
   if(l===2)for(let i=-1;i<=1;i++)q.pole(-.014,z+i*.029,.818,.011,.026,0xe9c992,M.MATTE,.026,7)
  }else if(l===2){
   q.flat(.088,.776,z+.018,.152,.184,0xc3a376,M.MATTE)
   q.pole(.079,z+.019,.777,.037,.067,0xc28d51,M.MATTE,.052,7)
  }
 }else if(plan.style===linen){
  q.flat(.025,.777,z,.154,.194,paper,M.FABRIC)
  q.flat(-.098,.775,z,.018,.183,metal,M.CHROME)
  q.pole(.149,z+.066,.771,.037,.038,0xd4cfbb,M.GLAZE,.039,8)
 }else if(!(salt%6)){
  q.flat(.021,.775,z+.027,.193,.134,paper,M.MATTE)
  if(l===2)for(let i=0;i<4;i++)q.flat(.024,.778,z-.008+i*.022,.137-.013*i,.006,dark,M.MATTE)
 }
}
/** @param {Frame} q @param {Detail} l @param {BirchPlan} plan @param {number} j */
function table(q,l,plan,j){
 const {style,color}=plan,T=.744
 if(style===long){
  // Stained timber planks on red, splayed folding legs.
  const top=j%3===0?0x9d432f:j%3===1?0xaa704a:0xbc9266
  for(let s of [-1,1]){
   const x=.669*s
   for(let k of [-1,1])q.beam([x*1.038,.006,k*.31],[x,.716,-k*.291],.045,.047,rust,M.METAL)
   q.box(x,.692,0,.064,.054,.628,wine,M.METAL,31)
   if(l===2)for(let a of [-1,1])q.box(x,a*.289+.363,.047*a,.083,.043,.437,rust,M.METAL)
  }
  q.box(0,.307,.004,1.344,.035,.034,rust,M.METAL)
  for(let k=0;k<5;k++)q.box(0,T,(k-2)*.154,1.96,.058,.152,tint(top,1+(k%2?-.061:.032)),M.PLANK,31)
  if(l){
   q.pole(0,-.051,.769,.163,.052,metal,M.METAL,.049,9)
   for(let i=0;i<4;i++)q.pipe([-.025+.015*i,.871,-.049],[(i-1.5)*.046,.984+.023*i,-.059],.005,metal,M.CHROME,.006,5)
   q.pole(.118,.061,.77,.143,.032,wine,M.MATTE,.031,7)
   q.pole(.118,.061,.907,.032,.031,dark,M.METAL,.022,7)
  }
  return
 }
 let c=style===square?color:dark
 q.pole(0,0,.003,.044,.232,c,M.METAL,.204,10)
 q.pole(0,0,.033,.681,.052,c,M.METAL,.042,8)
 q.box(0,.702,0,.352,.042,.223,tint(c,.79),M.METAL,31)
 if(style===linen){
  q.box(0,T,0,.796,.058,.797,0xe4d8c8,M.FABRIC,31)
  if(l)for(let s of [-1,1]){
   q.box(0,.637,.401*s,.782,.267,.011,0xe0d4c0,M.FABRIC,3)
   q.box(.397*s,.64,0,.008,.266,.773,0xe0d5c0,M.FABRIC,12)
  }
 }else if(style===cafe){
  q.box(0,T,0,.756,.058,.73,teak,M.PLANK,31)
  if(l===2)for(let i=-2;i<=2;i++)q.flat(i*.122,.774,0,.009,.718,dark)
 }else q.pole(0,0,.715,.058,.392,color,M.METAL,.396,l===2?16:9)
}
const shirts=[0x732933,0xb76e4a,0x634b6b,0x244e63,0x495744,0xd9bd9c,0x32483c,0xd9ccbb,0xa98142,0x274667]
const outfits=[23,30,26,48,50,25,28,31,33,49,51,21]
/** @param {PlaceGuest} at @param {Placement} p @param {number} key */
function guests(at,p,key){
 const k=key%outfits.length,size=.916+.013*(key%9)
 at(p,0,.028,pi/2,seated,outfits[k],size,shirts[Math.floor(key/5)%shirts.length],{bench:true,raise:.465/size-.465,foot:0,lap:'both'})
}
/**
 * @param {Placement} f @param {Detail} l @param {PatioGround|null} g @param {BirchPlan} plan
 * @param {PlaceGuest} [at]
 */
export function seatPlan(f,l,g,plan,at){
 const {site,y,style}=plan
 for(let [j,[x,z,a,mask,occupied]]of plan.tables.entries()){
  const q=f.sub(x,z,a,y),dual=style===long
  if(g)g.rect(q,0,0,dual?1.936:.752,dual?.732:.738,.026)
  else if(!at){requireMesh(q);table(q,l,plan,j)}
  for(let k=0;k<4;k++){
   if(!(mask&(1<<k)))continue
   const angle=dual?k%2*pi:k*.5*pi,openSide=(k>1?1:-1)*(k%2?-1:1)
   const jitter=.039*sin(j*76+k*13)
   const p=q.sub(0,0,angle).sub(dual?.483*openSide:0,dual?-.669:-.708,jitter)
   const busy=occupied&(1<<k),seed=Math.round(x*514+z*92)+k*433+j
   if(at){if(busy)guests(at,p,seed);continue}
   if(g){
    g.rect(p,0,-.012,.43,.445,.027)
    if(!busy){
     const place=diningSeat(g,p,site,openSide>0?-1:1)
     // Clear the outer corner of a long slab with both feet and pack.
     if(dual){place.approach=.733;place.packOffset=.598}
     else if(mask&(k%2?5:10))place.corner=true
    }
   }else{
    requireMesh(p)
    chair(p,l,plan.color,style)
    place(p,l,plan,busy,seed)
   }
  }
 }
}
/** @param {PlaceGuest} at @param {{oldPaloAlto?:unknown}} data */
export function calBirchGuests(at,data){
 if(!data?.oldPaloAlto)return
 const q=cal(null)
 for(let p of plans)seatPlan(q,0,null,p,at)
}
