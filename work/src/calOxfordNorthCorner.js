// Compound roof at the north end of the Oxford crossing. The two
// long ridges run towards Oxford. Shorter, lower gables turn towards
// El Camino and the small parking court.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {outline} from './calAshPlan.js'
import {downpipe} from './calAshMasonry.js'
import {skin,hip,gable,sash,stovepipe,cottageDoor,stoop,postLight,iron,chalk,ashlar} from './calOxfordNorthJoinery.js'

const ivory=0xf1eee5,roof=0x584739,stone=0xaca693,storm=0x65665b
export const cornerFrame=f=>f.sub(-112.335,-311.79,-.0058)
const street=[5.349,-12.574,5.349,-10.748,.389,-10.748,.389,-5.62,
 1.817,-5.62,1.817,-.292,6.621,-.292,6.621,-1.74,15.067,-1.74,
 15.067,-5.245,14.731,-5.245,14.731,-11.598,10.418,-11.598,
 10.418,-10.417,8.519,-10.417,8.519,-12.574]
const middle=[14.355,-13.373,14.355,-5.811,22.938,-5.811,22.938,-13.373]
const middlePorch=[16.693,-5.89,16.693,-3.889,20.126,-3.889,20.126,-5.89]
const greenWing=[22.877,-13.062,22.877,-6.41,26.292,-6.41,26.292,-7.19,
 30.986,-7.19,30.986,-13.062]
function porchSteps(q,l,g){
 stoop(q.sub(6.621,-1.014,-pi/2),l,g,0,.61,3,1.113,.617,[1])
 stoop(q.sub(13.709,-1.74),l,g,0,.594,3,1.402,.791)
 stoop(q.sub(.389,-6.856,pi/2),l,g,0,.423,2,1.209,.554,[])
 stoop(q.sub(20.113,-4.798,-pi/2),l,g,0,.856,4,1.457,.297)
}
// A sloping piece of fascia alone leaves a daylight slit along the
// ends of the lean-to roofs. Extend the cladding to their undersides.
function leanTo(q,x,X,z,Z,k){
 const h=(u,v)=>3.259+k*(v-Z+.333)
 facet(q,[x-.331,Z-.333,X+.331,Z-.333,X+.331,z,x-.331,z],
  h,roof,M.SHAKE,.118,chalk)
 q.box((x+X)/2,3.181,Z-.333,X-x+.699,.161,.127,chalk,M.PLANK)
 const rear=q.sub((x+X)*.5,Z,pi)
 const H=h(0,Z)-.083
 rear.front(0,(3.118+H)*.5,0,X-x,H-3.118,ivory,M.CLAP)
 for(let s of [-1,1]){
  const end=s<0?x:X,out=end+.324*s
  q.beam([out,3.181,Z-.333],[out,h(0,z)-.078,z],.181,.103,chalk,M.PLANK)
  const points=[q.p(end,3.118,z),q.p(end,3.118,Z),q.p(end,H,Z),q.p(end,h(0,z)-.081,z)]
  if(s<0)points.reverse()
  q.b.quad(...points,ivory,M.CLAP)
 }
}
function roofs(q,l){
 skin(q,l,street,3.118,ivory,M.STUCCO)
 skin(q,l,middle,3.318,0xf2efe7,M.STUCCO)
 skin(q,l,middlePorch,.784,0xd8c8ad,M.STUCCO)
 skin(q,l,greenWing,2.592,0xced6bf,M.STUCCO)
 const paint={c:roof,side:ivory,base:3.118,vent:false,m:M.STUCCO}
 gable(q.sub(8.442,-1.74),l,13.25,9.108,3.138,4.973,paint)
 // A shallow rear return fills the gap under the back rake.
 leanTo(q,5.349,8.519,-10.731,-12.574,.263)
 leanTo(q,10.418,14.731,-10.524,-11.598,.337)
 const porch={...paint,vent:false,back:false}
 gable(q.sub(4.219,-.292),l,4.804,3.992,3.064,3.883,porch)
 gable(q.sub(.389,-8.184,pi/2),l,5.128,4.762,3.064,3.889,porch)
 gable(q.sub(18.646,-5.811),l,8.582,7.562,3.431,5.307,
  {base:3.318,c:0x674f44,side:0xf7e39f,vent:true})
 gable(q.sub(18.409,-3.863),l,3.433,2.084,3.096,3.897,
  {base:3.084,c:0x614d42,side:0xf5eedd,back:false})
 gable(q.sub(24.597,-6.412),l,3.413,2.782,2.643,3.479,
  {base:2.592,c:0x715d4f,side:0xe5dec9,trim:chalk,back:false})
 hip(q.sub(26.674,-9.81,pi/2),l,7.569,9.321,2.593,3.463,0x73594f,0xd7caba,2.928)
 stovepipe(q,l,3.209,-6.514,3.544,.867)
 stovepipe(q,l,3.692,-6.301,3.632,.631,0xbab8ae,true)
 stovepipe(q,l,5.442,-10.8,4.091,1.12,0xd6cab5)
 stovepipe(q,l,7.044,-2.456,4.55,.621,0xa59f8b,true)
 stovepipe(q,l,6.675,-2.761,4.421,.656,0x8d8678,true)
 stovepipe(q,l,12.967,-8.591,3.743,.638,0x94917d,true)
 stovepipe(q,l,19.275,-7.933,5.032,.916,0xb8a88a)
}
function trim(q,l){
 const sunroom=q.sub(.389,-8.184,pi/2),west=q.sub(1.817,0,pi/2),front=q.sub(0,-1.74)
 const side=q.sub(6.621,-1.014,-pi/2),unit=q.sub(0,-5.811)
 // High bathroom light and a broad, divided opening to El Camino.
 sash(sunroom,l,-.729,1.873,2.086,1.513,2,.349,chalk,3)
 cottageDoor(sunroom,l,1.329,.423,chalk,.951)
 bluePorch(sunroom,l)
 sash(q.sub(0,-5.62),l,1.101,1.842,.881,1.534,1,.359)
 sash(west,l,-4.199,1.882,2.551,1.247,3,.389)
 sash(west,l,-1.326,2.295,.576,.749,1,.289)
 sash(q.sub(0,-.292),l,4.246,1.883,1.027,1.621,1,.531)
 cottageDoor(side,l,0,.61,storm,.858)
 sash(front,l,8.617,1.849,1.602,1.455,2,.461)
 sash(front,l,12.176,1.831,.873,1.648,1,.294)
 cottageDoor(front,l,13.709,.594,0x4e4840)
 postLight(front,l,14.566,2.218)
 const east=q.sub(15.067,0,-pi/2)
 sash(east,l,3.319,1.828,1.671,1.52,2,.468)
 sash(unit,l,15.664,1.806,.829,1.718,1,.237,chalk,3)
 sash(unit,l,21.394,2.067,1.274,1.574,1,.18,chalk)
 portico(q.sub(18.409,-3.889),l)
 for(let [t,x]of [[west,-.458],[front,14.937],[sunroom,-2.401],[unit,22.835]])
  downpipe(t,l,x,3.102,.084,0xd0cabb)
 if(l){
  const back=q.sub(0,-13.373,pi)
  for(let x of [15.612,18.14,21.376])sash(back,l,-x,1.799,1.435,1.327,2,.649)
  sash(q.sub(0,-10.748,pi),l,-2.801,1.81,2.23,1.428,3,.886)
  sash(q.sub(0,-11.598,pi),l,-12.574,1.874,1.637,1.294,2,.58)
  sash(q.sub(0,-12.574,pi),l,-6.884,1.961,1.524,1.292,2,.801)
 }
}
function meters(q,l,x,y){
 if(!l)return
 const t=q.sub(x,.082,0,y)
 t.box(0,0,0,.331,.521,.153,stone,M.METAL,29)
 t.disk(0,.039,.082,.099,.099,iron,M.METAL,10)
 t.disk(0,.039,.088,.071,.071,ashlar,M.CHROME,10)
 t.pole(.074,.019,.124-y,y-.262,.029,0x968e7b,M.METAL,.027,6,false)
 if(l===2)t.front(.042,-.142,.079,.156,.047,0x806e50,M.MATTE)
}
function court(q,l){
 const r=q.sub(0,-6.41)
 sash(r,l,24.521,1.596,1.269,1.418,1,.578,0x755947)
 r.box(24.521,2.457,.142,1.761,.119,.347,ivory,M.PLANK)
 r.box(25.899,1.324,.089,.132,2.466,.211,ivory,M.PLANK,15)
 const porch=q.sub(0,-7.19)
 cottageDoor(porch,l,27.986,.204,0x366152,.943)
 postLight(porch,l,27.243,2.019)
 sash(porch,l,29.993,1.68,1.133,1.221,2,.766,0x496555)
 for(let x of [26.659,30.706]){
  q.box(x,1.345,-6.396,.181,2.419,.222,chalk,M.PLANK,15)
  q.box(x,2.449,-6.397,.314,.112,.324,chalk,M.PLANK)
  if(l)q.beam([x,2.057,-6.393],[x,2.511,-6.861],.093,.106,chalk,M.PLANK)
 }
 q.box(28.698,2.563,-6.433,4.531,.195,.218,ivory,M.PLANK)
 q.box(28.606,.178,-6.645,4.367,.12,1.032,stone,M.CONCRETE,29)
 const side=q.sub(30.986,0,-pi/2)
 for(let x of [8.338,10.224,12.208])sash(side,l,x,1.704,1.037,.634,2,.964)
 if(l)for(let x of [-24.939,-28.542])sash(q.sub(0,-13.062,pi),l,x,1.659,2.512,.713,3,.796)
 downpipe(porch,l,30.855,2.52,.128,0x9f9783)
 meters(q.sub(1.817,0,pi/2),l,-2.16,1.227)
 meters(q.sub(0,-1.74),l,10.491,1.216)
 meters(q.sub(0,-1.74),l,10.913,1.216)
 meters(r,l,23.135,1.59)
}
export function streetHouse(f,l,g){
 const q=cornerFrame(f)
 porchSteps(q,l,g)
 if(g){
  for(let p of [street,middle,middlePorch,greenWing])outline(g,q,p)
  g.rect(q,28.619,-6.641,4.491,1.031,.044)
  return
 }
 roofs(q,l)
 trim(q,l)
 court(q,l)
}
function bluePorch(p,l){
 const tile=(x,y,z,r,c)=>p.b.quad(
  p.p(x-r,y,z),p.p(x,y-r,z),p.p(x+r,y,z),p.p(x,y+r,z),c,M.GLAZE)
 for(let [x,y,r]of [[0,3.398,.204],[-1.598,3.204,.102],[1.588,3.202,.097],
  [-2.28,2.438,.093]]){
  tile(x,y,.014,r,0x24234f)
  tile(x,y,.018,r*.451,0x64759d)
  if(l===2){
   tile(x,y,.021,r*.233,0x28345e)
   for(let s of [-1,1])for(let t of [-1,1])tile(x+r*.274*s,y+r*.274*t,.022,r*.11,0xa5a9be)
  }
 }
 // Low white wall beside the eight-light entry, with a black
 // metal mailbox. The hose is coiled beside the narrow bay.
 p.box(2.257,1.317,.111,.576,2.466,.261,ivory,M.STUCCO,13)
 p.box(2.26,2.571,.123,.654,.091,.317,chalk,M.STUCCO)
 tile(2.261,2.374,.248,.09,0x1f2849)
 p.box(2.266,1.611,.305,.392,.146,.162,iron,M.METAL)
 p.box(2.267,1.693,.331,.411,.057,.181,storm,M.METAL)
 if(!l)return
 p.box(1.328,1.953,.153,.678,.03,.044,chalk,M.PLANK,61)
 p.box(1.328,1.951,.151,.033,.786,.048,chalk,M.PLANK,13)
 p.box(2.267,1.617,.398,.069,.036,.029,ashlar,M.METAL)
 for(let [x,y]of [[-.322,3.671],[-1.025,3.461],[1.096,3.444],[2.036,3.168]])
  p.box(x,y,.173,.101,.119,.381,chalk,M.PLANK,47)
 const a=p.sub(4.732,-1.018)
 const point=t=>[.341*Math.cos(t),.172+.0024*t,.307*Math.sin(t)+.057*Math.cos(2.1*t)]
 const n=l===2?35:15
 for(let i=0;i<n;i++)a.pipe(point(i*.529),point((i+1)*.529),.019,0xb5695e,M.VINYL,.018,5,false)
 a.pipe(point(0),[.458,.211,-.384],.021,0xb5695e,M.VINYL,.024,5)
}
function portico(p,l){
 p.box(0,.809,-.97,3.521,.092,2.082,0xd8cdbb,M.CONCRETE,61)
 p.box(0,3.077,-.931,3.489,.133,2.061,ashlar,M.PLANK,47)
 const a=p.sub(0,-1.934)
 cottageDoor(a,l,.22,.855,0xe3dbc4,1.067,chalk)
 postLight(a,l,1.174,2.498)
 for(let s of [-1,1]){
  const x=s*1.559
  p.box(x,1.448,-.098,.349,1.191,.367,0xe5d3ac,M.VERTICAL_SIDING,15)
  p.box(x,2.062,-.098,.44,.113,.449,chalk,M.PLANK,31)
  p.box(x,2.562,-.098,.187,1.022,.186,chalk,M.PLANK,15)
  p.box(x,3.036,-.098,.412,.142,.377,chalk,M.PLANK)
  p.beam([x,2.687,-.098],[x-s*.365,3.027,-.098],.097,.159,chalk,M.PLANK)
  p.beam([0,3.691,.409],[x,3.067,.409],.119,.085,chalk,M.PLANK)
 }
 const rail=a=>{
  for(let y of [1.032,1.673])a.box(0,y,-.067,2.892,.079,.094,chalk,M.PLANK,61)
  for(let i=-7;i<=7;i++)a.box(i*.173,1.343,-.066,.061,.673,.071,chalk,M.PLANK,15)
 }
 rail(p)
 if(!l)return
 for(let x of [-.866,.529]){
  const r=p.sub(x,-.638,x*.32)
  r.box(0,1.206,0,.479,.063,.47,0xc6c7bd,M.METAL)
  r.box(0,1.473,-.204,.46,.429,.062,0xe4e2d8,M.PLANK)
  for(let s of [-1,1])for(let t of [-1,1])r.box(s*.211,1.02,t*.199,.049,.339,.043,chalk,M.METAL,15)
 }
 for(let i=-2;i<=2;i++)for(let s of [-1,1]){
  const x=s*(2.392+i*.789)
  p.box(x,5.138-.436*Math.abs(x-.237),-1.806,.148,.157,.576,chalk,M.PLANK,47)
 }
}
