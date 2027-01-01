// The 2051 offices have deep punched openings below a translucent
// green parapet. The roof flat sits well behind this line, with
// a long balcony over the driveway and open railings on the south.
import {M,pi} from './palette.js'
import {sign} from './atlas.js'
import {span,facet,perimeter} from './willowApproachCraft.js'
import {sash,stovepipe,cottageDoor} from './calOxfordNorthJoinery.js'
import {canopy,penthouse,steel,edge,clad,silver,soot,storm,milk,salad} from './calOxfordNorthSaladPlan.js'

const main=[0,0,-3.738,14.064,1.861,14.064,1.861,10.095,
 18.491,10.095,18.491,3.141,20.107,3.141,20.107,0]
const jade=0x91b099,green=0x628573,charcoal=0x4f5757,roof=0x797979
function terrace(q,p,y,t,c){
 facet(q,p,()=>y,c,M.ROOF,t,0xa2998d)
 perimeter(q,p,r=>r.front(0,y-t/2,0,r.len,t,clad,M.STUCCO))
}
function rails(p,l,h){
 const n=Math.ceil(p.len/1.574)
 for(let y of [h+.153,h+.987])p.box(0,y,0,p.len,.048,.062,steel,M.METAL,51)
 for(let i=0;i<=n;i++)p.box(p.len*(i/n-.5),h+.509,0,.064,1.014,.078,edge,M.METAL,15)
 if(!l)return
 for(let j=1;j<4;j++)
  p.box(0,h+.163+.205*j,.006,p.len,.018,.019,storm,M.METAL,51)
}
function balcony(q,l){
 const p=salad(q)
 for(let y of [6.976,8.251])p.box(7.276,y,.041,14.622,.069,.169,charcoal,M.METAL)
 for(let i=0;i<10;i++){
  const x=1.808+i*1.418
  p.box(x,7.641,.083,.107,1.274,.205,charcoal,M.METAL,15)
  if(i===9)break
  p.box(x+.711,7.629,.041,1.378,1.245,.055,i%2?jade:0xa2b8a3,M.GLAZE,3)
  p.box(x+.709,7.14,.078,1.391,.277,.083,green,M.GLAZE,51)
  if(l){
   for(let y of [7.147,8.086])p.box(x+.711,y,.113,1.396,.038,.082,green,M.METAL,51)
   p.box(x+.709,7.631,.039,1.384,.049,.045,green,M.METAL,51)
  }
 }
 const qSide=q.sub(0,0,pi)
 qSide.front(-10.061,7.539,0,20.126,1.341,clad,M.STUCCO)
 qSide.box(-10.024,8.232,0,20.235,.081,.181,silver,M.METAL)
 p.box(.894,7.542,0,1.816,1.373,.181,clad,M.STUCCO)
 q.box(-.937,7.339,14.033,5.556,.859,.153,clad,M.STUCCO)
 q.box(-.919,7.816,14.054,5.615,.113,.183,steel,M.METAL)
 for(let [x,z,X,Z] of [[1.865,14.064,1.865,12.367],[1.863,12.361,-.396,12.361],
  [-.381,12.34,-.381,10.06],[1.852,10.074,20.073,10.067],
  [20.066,10.062,20.066,.129]])rails(span(q,x,z,X,Z),l,6.948)
 rails(span(q,20.065,10.047,20.065,3.138),l,3.467)
 rails(span(q,18.536,10.051,20.062,10.051),l,3.467)
}
function canopies(q,l){
 for(let [a,b] of [[1.871,7.132],[7.191,14.471]]){
  const x=(a+b)/2
  q.box(x,3.411,1.036,b-a,.089,.116,silver,M.METAL)
  q.box(x,3.473,.53,b-a,.039,1.011,storm,M.FENCE,48)
  for(let u of [a+.041,x,b-.041]){
   q.box(u,3.416,.531,.074,.109,1.092,clad,M.METAL)
   q.pipe([u,3.459,1.059],[u,4.053,.018],.021,clad,M.METAL,.019,6)
  }
  if(!l)continue
  for(let j=1;j<8;j++)q.box(a+(b-a)*j/8,3.462,.539,.032,.034,1.013,steel,M.METAL,15)
 }
 sign(q,.913,3.724,.037,1.217,.329,'2051',milk,'Sans',558,3)
}
function office(q,l){
 const p=salad(q)
 p.box(.933,5.093,-.061,1.873,3.357,.122,clad,M.STUCCO,13)
 p.box(8.18,4.134,-.122,12.786,1.341,.244,clad,M.STUCCO,29)
 p.box(8.18,6.693,-.167,12.764,.267,.334,clad,M.STUCCO,47)
 const recess=p.sub(8.182,-.226)
 for(let i=-2;i<=2;i++){
  const x=i*2.512
  recess.front(x,5.667,.001,2.467,1.861,0x445155,M.WINDOW)
  recess.front(x,6.284,.013,2.448,.566+(i===2?.252:0),i%2===0?0x88867d:0x575859,M.BLINDS)
  recess.box(x,5.689,.061,.063,1.818,.065,silver,M.METAL,13)
  recess.box(x,5.438,.089,2.49,.056,.069,silver,M.METAL,61)
  for(let s of [-1,1]){
   const d=s*1.243+x
   recess.box(d,5.682,.084,.053,1.921,.058,clad,M.METAL,13)
   if(l&&i%2===0)recess.box(d,5.683,.099,.142,1.923,.415,steel,M.METAL,47)
  }
 }
 for(let x of [1.871,7.164,14.481])p.box(x,5.178,.017,.261,3.356,.562,clad,M.STUCCO,15)
 p.box(8.198,4.822,-.061,12.615,.072,.399,silver,M.METAL,61)
 canopies(p,l)
 if(l){
  for(let y of [4.08,5.471,6.838,7.816])p.front(.893,y,.097,1.756,.023,storm,M.METAL)
  for(let y of [3.963,5.658,7.689]){
   q.box(10.054,y,-.016,20.326,.033,.049,storm,M.METAL,2)
   q.box(-.941,y,14.069,5.492,.019,.028,steel,M.METAL,1)
  }
 }
}
function upperGlass(q,l){
 const p=span(q,2.604,1.312,.646,8.665)
 for(let x of [-1.719,1.617]){
  const a=p.sub(x,.002)
  sash(a,l,0,8.134,2.88,2.168,2,.203+x*.051,silver)
  a.box(0,7.055,.068,3.048,.078,.241,steel,M.METAL,61)
 }
 for(let x of [-3.456,-.067,3.341]){
  p.box(x,9.47,.081,.106,.208,.116,charcoal,M.METAL,29)
  p.front(x,9.458,.144,.081,.127,0xffe3ad,M.GLOW)
 }
}
function elevation(q,l){
 const a=q.sub(0,10.095)
 for(let [i,x]of [2.722,4.428,6.882,9.571,11.662,14.669,16.812].entries())
  sash(a,l,x,5.361,i===2?.707:1.424,i===2?.836:1.394,2,.149+i*.084,silver)
 const b=q.sub(0,8.665)
 for(let [i,x]of [1.833,4.194,6.082,9.627,11.674,15.238].entries())
  sash(b,l,x,8.379,i%3===0?1.387:1.819,i%3===0?1.396:2.197,2,.341+.084*(i%3),clad)
 const c=q.sub(18.49,0,-pi/2),d=q.sub(17.907,0,-pi/2)
 cottageDoor(c,l,-6.273,3.486,soot,.981,steel)
 cottageDoor(d,l,-5.893,6.975,edge,1.067,steel)
 sash(c,l,-8.574,5.159,1.722,1.473,2,.362,steel)
 sash(d,l,-2.491,8.622,1.572,1.224,2,.172,steel)
 if(!l)return
 for(let [x,z,y] of [[18.972,4.044,3.463],[18.691,2.947,6.958]]){
  const r=q.sub(x,z,-pi/2,y)
  r.box(0,.49,0,1.362,.977,.605,steel,M.METAL,31)
  r.front(-.186,.463,.319,.813,.79,soot,M.MATTE)
  r.disk(-.186,.464,.325,.361,.362,0x687171,M.METAL,12)
  if(l===2)for(let i=-3;i<=3;i++)r.box(-.179,.46+.1*i,.336,.79,.016,.023,clad,M.METAL,5)
 }
 for(let x of [4.121,7.336,8.171,11.368])stovepipe(q,l,x,5.762,10.268,.517,0xa69e93,true)
 q.box(10.831,10.683,2.878,.739,.798,.791,0x77786f,M.METAL,31)
 q.box(10.831,11.091,2.878,.902,.073,.934,edge,M.METAL)
}
export function upperFlats(q,l){
 terrace(q,canopy,3.468,.291,0x927f69)
 perimeter(q,main,(p,j)=>{
  if(j!==0)p.front(0,5.106,0,p.len,3.296,clad,M.STUCCO)
 })
 terrace(q,canopy,6.944,.261,roof)
 perimeter(q,penthouse,(p,j)=>{
  p.front(0,8.552,0,p.len,3.231,storm,M.CLAP)
  p.box(0,10.219,.044,p.len+.203,.184,.293,silver,M.METAL)
 })
 terrace(q,penthouse,10.303,.174,roof)
 office(q,l)
 upperGlass(q,l)
 balcony(q,l)
 elevation(q,l)
}
