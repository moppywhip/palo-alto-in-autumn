// The gray cottage, white entry railing and inset sash over the
// little roof at the next house west on California.
import {M,pi,rng,tint} from './palette.js'
import {site,apron,solids,wall} from './calAshPlan.js'
import {sash,postLight,hip,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {facet,skirt,span} from './willowApproachCraft.js'
import {pane,downpipe} from './calAshMasonry.js'
import {fence} from './calYaleEastBlockDetail.js'
import {gable} from './calYaleSouthRakes.js'
import {landing} from './calYaleSouthSteps.js'
import {bush,tuft,pots} from './garden.js'
import {hedge} from './calYaleLots.js'

const mist=0x97a4ac,elm=0xe3e3d6,moss=0x637442,cocoa=0xe1dcd6
const trim=0xdfdfd2,cream=0xece7de,tiles=0x64635f
const p=apron(),porch=f=>f.sub(-362.063,-14.713)
const approach=landing(p,porch,{depth:.918,width:1.452,height:.591,steps:3,
  concrete:0x978372,cap:0xbea893,metal:0xebe7e0})
p.slab(-372.472,-369.841,-30.084,-9.761,0xb7a88e,M.CONCRETE,.149)
p.slab(-362.813,-359.546,-13.225,-11.416,0xb19278,M.CONCRETE,.151)
p.slab(-360.43,-359.176,-11.894,-9.868,0xb49678,M.CONCRETE,.147)
p.slab(-359.96,-358.027,-29.797,-11.685,0xad9b82,M.GRAVEL,.158)
p.slab(-369.471,-363.059,-13.639,-10.427,0x806441,M.SOIL,.139)
p.slab(-370.104,-364.461,-29.923,-24.167,0xac987f,M.GRAVEL,.154)
p.slab(-369.818,-368.276,-30.412,-14.042,0xa68e72,M.GRAVEL,.143)
export function pickets(f,l,g,a,b,h,oak=0xa4562d){
 const q=span(f,...a,...b)
 if(g)return wall(g,f,...a,...b,.071)
 if(!l)return q.box(0,h/2+.108,0,q.len,h,.114,oak,M.FENCE,31)
 const n=Math.max(1,Math.floor(q.len/.192)),r=Math.ceil(q.len/1.69)
 for(let y of [.388,h-.132])q.box(0,y,0,q.len,.097,.084,tint(oak,.765),M.PLANK)
 for(let i=0;i<n;i++){
  const x=q.len*((i+.5)/n-.5)
  q.box(x,h/2+.142,.051,.119,h-.06,.068,tint(oak,1.021-(i*7%11)*.012),M.PLANK,31)
 }
 for(let i=0;i<=r;i++){
  const x=(q.len-.042)*(i/r-.5)
  q.box(x,h*.535+.114,-.021,.147,h+.117,.152,tint(oak,.879),M.PLANK,31)
  q.box(x,h+.205,-.021,.211,.074,.216,tint(oak,1.167),M.PLANK)
 }
}
function timber(q,l){
 const e=0xdddcd1
 for(let s of [-1,1]){
  q.box(s*1.322,1.65,.922,.159,2.936,.161,cocoa,M.PLANK,13)
  q.box(s*1.322,.372,.922,.281,.531,.293,0x9c9b8f,M.STONE,31)
  q.box(s*1.322,.657,.922,.339,.088,.335,0xbfb6aa,M.STONE,63)
  if(l)q.beam([s*1.327,2.536,.906],[s*.871,3.11,.906],.133,.141,e,M.PLANK)
 }
 q.box(0,3.045,.909,3.419,.142,.155,trim,M.PLANK)
 for(let i=-3;i<=3;i++)q.box(i*.469,3.133,.497,.108,.152,1.734,0xedece1,M.PLANK)
 if(l)for(let k of [-1,1]){
  q.box(k*1.017,1.513,.924,.587,.094,.118,cream,M.PLANK)
  for(let j=0;j<4;j++)q.box(k*(.826+j*.129),1.057,.924,.072,.812,.074,cream,M.PLANK,15)
  for(let j=0;j<4;j++)q.box(k*.676,1.019,.257+j*.131,.074,.799,.079,cream,M.PLANK,15)
 }
 const plane=[-1.74,-.3,1.74,-.3,1.74,1.251,-1.74,1.251]
 facet(q,plane,(x,z)=>3.591-.346*z,tiles,M.SHAKE,.079,e)
 skirt(q,plane,(x,z)=>3.591-.346*z,.103,trim)
}
function front(f,l){
 const main=f.sub(-363.879,-18.94)
 main.box(0,1.809,-.69,9.126,3.586,9.833,mist,M.CLAP,15)
 main.box(0,.369,-.694,9.227,.524,9.778,0x938572,M.STUCCO,29)
 hip(main,l,9.916,11.092,3.721,5.931,tiles,trim,.669)
 const edge=f.sub(-365.964,-13.408)
 // Single projecting bay, including the dark returns on the reveals.
 edge.box(0,1.786,-1.249,4.721,3.501,2.492,mist,M.CLAP,15)
 edge.box(0,3.396,.012,4.913,.092,.195,elm,M.PLANK,31)
 edge.box(0,1.947,.038,3.194,1.877,.214,trim,M.PLANK,29)
 pane(edge,l,0,1.953,.114,1.737,1.689,elm,0x687279,2,1,true,.078)
 for(let x of [-1.176,1.176])pane(edge,l,x,1.952,.111,.589,1.709,elm,0x4e6068,1,1)
 edge.box(0,.936,.146,3.392,.118,.364,0xd1d0be,M.PLANK)
 gable(edge,l,4.721,3.543,3.528,4.291,{c:tiles,side:mist,trim,back:false,base:3.464,m:M.STUCCO})
 const dormer=main.sub(-.285,2.662)
 dormer.box(0,4.569,-1.092,3.516,1.321,2.209,mist,M.CLAP,15)
 gable(dormer,l,3.516,2.131,5.251,5.896,{c:0x564e42,trim,side:mist,base:5.194,m:M.STUCCO,
   over:.319,rake:.268,back:false})
 for(let x of [-1.124,0,1.124])sash(dormer,l,x,4.637,.863,.732,1,.279,elm)
 const q=porch(f)
 cottageDoor(q,l,0,.591,0x354449,1.031,elm)
 postLight(q,l,.863,2.568)
 pane(q,l,1.884,1.87,.051,.809,1.634,elm,0x67818b,2,1)
 timber(q,l)
 for(let s of [-1,1]){
  const flank=main.sub(s*4.563,-.797,-s*pi/2)
  for(let x of [-3.041,-.412,s>0?2.181:3.027])sash(flank,l,x,1.941,1.372,1.573,2,.647,elm)
  downpipe(flank,l,s*4.214,3.526,.122,trim)
 }
 stovepipe(f,l,-365.914,-20.911,4.841,1.074,0x93523e)
}
function back(f,l){
 // This return is lower and pitched against the tall rear wing.
 const slab=[-364.907,-30.413,-359.032,-30.38,-358.954,-21.075,-364.902,-21.101]
 const lean=(x,z)=>3.586+.153*(z+24.841)
 f.box(-361.845,1.413,-26.388,5.553,2.782,6.85,0xbdb49d,M.STUCCO,15)
 facet(f,slab,lean,0x817566,M.SHAKE,.117,cream)
 skirt(f,slab,lean,.124,trim)
 for(let s of [-1,1]){
  const x=-361.845+s*2.777
  const q=f.sub(x,-26.227,-s*pi/2)
  const a=s===1?-23.124:-29.292,b=s===1?-29.292:-23.124
  f.b.quad(f.p(x,2.771,a),f.p(x,2.771,b),f.p(x,lean(x,b)-.058,b),f.p(x,lean(x,a)-.058,a),0xbdb49d,M.STUCCO)
  for(let v of [-1.073,1.27])sash(q,l,v,1.761,1.283,1.044,2,.523,elm)
 }
 const west=f.sub(-369.647,-34.624,pi/2)
 west.box(0,2.592,-4.427,9.122,5.135,8.854,0xd1cdb9,M.CLAP,15)
 gable(west,l,9.122,8.854,5.308,6.466,{trim,side:mist,c:0x75685e,base:5.117})
 const east=f.sub(-360.793,-34.624,-pi/2)
 for(let q of [west,east])for(let y of [1.623,4.019]){
  for(let x of [-2.772,.071,2.811])sash(q,l,x,y,1.336,1.217,2,.363,elm)
 }
 const inner=f.sub(-365.224,-30.061)
 cottageDoor(inner,l,-2.702,.221,0x648676,.908,cream)
 postLight(inner,l,-3.468,2.132)
 for(let x of [-2.766,-.127,2.428])sash(inner,l,x,4.148,1.728,1.377,2,.522,trim)
 const garden=f.sub(-365.227,-39.181,pi)
 for(let x of [-3.118,.039,3.063])for(let y of [1.805,4.026])sash(garden,l,x,y,1.484,1.381,2,.579,trim)
 downpipe(inner,l,-3.957,5.128,.142,trim)
}
function landscape(f,l,g){
 pickets(f,l,g,[-370.033,-10.45],[-364.652,-10.406],.914,0x8b734e)
 hedge(f,g,l,-363.986,-10.987,-360.932,-10.985,.69,.765,.127)
 pickets(f,l,g,[-359.14,-10.346],[-357.19,-10.33],.918,0x947d57)
 pickets(f,l,g,[-369.679,-10.527],[-369.766,-20.179],1.065,0x917455)
 fence(f,l,g,-369.775,-20.142,-369.921,-39.428,1.838,0x7b5f49,.146,.012)
 fence(f,l,g,-370.813,-39.483,-360.033,-39.612,1.748,0x745238,.139,.019)
 hedge(f,g,l,-358.253,-10.913,-357.966,-12.842,.712,1.331,.121)
 hedge(f,g,l,-366.454,-23.902,-367.805,-23.806,.743,.849,.155)
 if(g)for(let s of [-1,1])g.rect(porch(f),s*1.322,.922,.282,.293,.058)
 approach.rails(f,l,g)
 if(g)return
 const R=rng(4277)
 for(let [x,z,h,c]of [[-367.95,-12.732,1.184,0xe8b746],[-363.668,-11.384,1.604,0xdda540],
  [-361.05,-11.024,.823,0xce8f96],[-368.93,-14.252,1.947,0xddbb47]]){
   bush(f,x,.132,z,.61,h,moss,R,l?1:0,c)
 }
 if(!l)return
 for(let x of [-366.291,-365.537,-365.131,-363.729,-362.264,-361.725])
  tuft(f,x,.121,-7.776,.666,R.b(.332,.556),R.pick([0x62804e,0x797e41]),R)
 pots(f,-363.691,-12.903,R,l,.789,0xb05630,.142)
 for(let i=0;i<10;i++)f.flat(-358.642,.162,-14.322-i*1.381,1.077,.732,tint(0xafa699,R.b(.954,1.089)),M.STONE)
}
function cedar(f,l,g){
 if(g)solids(g,f,[[-368.448,-359.307,-24.17,-14.679],[-368.327,-363.606,-15.04,-13.413],
  [-364.63,-359.057,-29.825,-22.965],[-369.648,-360.792,-39.19,-30.061]])
 else{front(f,l);back(f,l)}
 landscape(f,l,g)
}
export const yaleCedar=site(44353,cedar,(f,g)=>cedar(f,0,g),p)
