import {M,pi,rng,tint,TAU,cos,sin} from '../palette.js'
import {sign} from '../atlas.js'
import {fitOut,casement,entryPair,lining} from './lease.js'
import {portal,litShop,rowLamps,blade,awning} from './boutique.js'
import {wardrobe,mirror,fitting,riser,spots,boxRug,fineRail} from './fittings.js'
import {untuck,janie,H0} from './ladyPlan.js'
import {leafPot,roundArch,ring} from './salon.js'
import {rail,wall,black,milk,chrome,brass,glow,letters,boards} from './shopfront.js'
import {casework,globe,rounded,desk,display} from './retail.js'
import {form,jacket,folded,stack,shoe} from './merch.js'

const P=pi*.5,iron=0x24272b,white=0xf4ecdb,berry=0x9e4852,olive=0x595a3d,oak=0xad7647,blue=0x1e364d,cream=0xe5cfa9
const shirts=[0x663432,0x789cb6,0x29384e,0xf1e9dd,0x8d784b,0x8f9492,0x4d634f]
const kids=[0xc1746d,0xb09364,0xcdad9f,0x892f31,0xe3d5bb,0x48473f,0x483e53,0x5e7449]
// Folded Oxford button downs on stepped tables, a row of hanging
// patterns and the stepped, lit lower edge of the tall navy panel.
export function shirtsOn(p,l,w,d,tones=shirts,c=oak,trim=blue){
 casework(p,w,.779,d,c,M.MAPLE,trim)
 if(!l)return
 const n=Math.max(2,Math.round(w/.469)),cols=d>.827?2:1,R=rng(p.x+p.z)
 for(let j=0;j<cols;j++)for(let i=0;i<n;i++){
  let x=(i+.5-n*.5)*(w-.076)/n,z=(j+.5-cols*.5)*(d-.041)/cols
  const a=p.sub(x,z,j?0:cols===1?0:pi,.784)
  const color=R.pick(tones),N=Math.floor(R.b(2.056,4.967))
  for(let k=0;k<N;k++)folded(a.sub(0,0,0,k*.064),0,0,tint(color,R.b(.917,1.047)),l,.371,.064,.367)
  if(l===2){
   let t=a.sub(0,0,0,N*.064)
   t.box(0,.002,.04,.026,.008,.281,tint(color,.71),M.FABRIC)
   for(let s of [-1,1])t.beam([s*.077,.018,-.114],[s*.02,.01,-.025],.021,.077,tint(color,1.118),M.FABRIC)
   for(let k=0;k<3;k++)t.box(0,.011,.033+k*.046,.011,.005,.012,white,M.MATTE)
  }
 }
}
const fixtures=[
 [1.668,-1.021,2.804,1.129,0,'man'],[7.674,-1.104,2.713,1.186,0,'man',1],
 [.591,-4.526,3.786,.737,-P,'wardrobe'],[8.903,-4.488,3.887,.723,P,'wardrobe',1],
 [.575,-8.269,3.334,.747,-P,'wardrobe',1],[8.871,-8.161,3.168,.779,P,'wardrobe'],
 [4.489,-4.517,3.047,1.237,0,'table'],[3.447,-7.567,2.537,.924,-P,'table'],[6.118,-7.598,2.426,.868,P,'table'],
 [2.017,-11.439,3.153,.811,0,'till'],[5.819,-13.381,1.643,.277,0,'drape'],
 [8.043,-13.431,1.772,.287,0,'drape'],[8.989,-11.004,1.361,.243,P,'mirror'],
 [2.356,-13.395,3.893,.436,0,'shelf'],[8.053,-2.533,.739,.721,0,'leaf']]
function oxford(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,blue,M.METAL,iron,3.291,.486,2,.341,2.557,-.112,true,1.077)
 boards(q,.161,w-.16,3.436,.973,.109,l,blue,.123,M.MAPLE,.164)
 letters(q,w*.5,3.944,.172,4.213,.57,'UNTUCKit',white,'Sans',713,1)
 blade(q,l,.588,3.081,.449,blue,'UNTUCKit',white)
 for(let x of [.15,w-.146])q.box(x,2.107,.097,.244,4.211,.151,0x415168,M.METAL)
 litShop(q,l,u,3.694,0xeee8d9,M.STUCCO,iron,3,15,blue)
 if(!l)return
 boxRug(q.sub(4.477,-4.578),4.936,3.026,0xc6a97d,0x956740)
 spots(q,l,fixtures,(p,w,d,k,index=0)=>{
  if(k==='till')return desk(p,l,w,d,blue,M.MAPLE,oak,'UNTUCKit',milk)
  if(k==='leaf')return leafPot(p,l,1.126,milk)
  if(k==='drape')return fitting(p,l,w,2.639,blue,brass,0x9c9173)
  if(k==='mirror')return mirror(p,l,w,2.535,blue)
  if(k==='man')return riser(p,l,w,d,.387,oak,M.MAPLE,[[-.511,.061,.181,shirts[index*3]],[.494,-.024,-.101,shirts[index*3+1]]])
  if(k==='table')return shirtsOn(p,l,w,d)
  if(k==='wardrobe')return wardrobe(p,l,w,d,2.651,oak,brass,shirts,0,index?2:0)
  if(k==='shelf'){
   p.box(0,1.476,0,w,2.947,d,blue,M.MAPLE)
   letters(p,0,1.946,d*.5+.027,w*.749,.317,'UNTUCKit',white,'Sans',703,1)
   for(let x of [-1.276,1.281])p.box(x,1.281,d*.5+.017,.051,.769,.072,brass,M.CHROME)
  }
 })
 for(let x of [3.643,5.661])globe(q,x,2.496,-4.336,.123,brass,3.699,l)
}
const spring=[
 [1.013,-.897,1.606,.98,0,'window',0],[5.062,-.87,1.311,.936,0,'window',2],
 [.544,-3.89,3.487,.713,-P,'coats',0],[5.545,-4.133,3.624,.71,P,'coats',1],
 [3.171,-4.376,1.377,1.329,0,'nest'],[3.221,-7.755,1.817,1.097,.026,'table'],
 [.566,-7.866,3.68,.688,-P,'coats',2],[5.542,-7.973,3.757,.721,P,'coats',3],
 [2.077,-11.029,3.636,.723,0,'pay'],[1.649,-14.175,2.902,.551,0,'rear'],
 [3.918,-14.174,1.364,.269,0,'curtain'],[5.401,-14.145,1.346,.303,0,'curtain'],
 [5.633,-11.893,1.627,.421,P,'mirror']]
function smallClothes(q,l,w,d,k){
 const R=rng(q.x+q.z),sage=k%2?0xbcb9a7:0xceb194,N=Math.round(w/.522)
 q.box(0,1.318,-.291,w,2.634,.069,sage,M.MAPLE)
 casework(q,w,.371,d,white,M.MAPLE)
 for(let s of [-1,1])q.box((w-.069)*.5*s,1.266,0,.071,2.535,d,white,M.MAPLE)
 for(let y of [1.164,2.021,2.537]){
  q.box(0,y,0,w,.072,d,white,M.MAPLE)
  if(y<2.451)q.box(0,y-.071,.027,w-.062,.038,.042,brass,M.METAL)
 }
 for(let i=0;i<N;i++){
  const p=q.sub((i+.5-N*.5)*(w-.074)/N,.043)
  for(let j of [0,1]){
   let y=.457+j*.829
   if((i+j+k)%4){
    const a=R.pick(kids)
    jacket(p.sub(0,0,.057,y+.102),a,l,.674,j?.079:0,brass)
    p.beam([0,y+.64,.033],[0,y+.457,.03],.019,.014,brass,M.CHROME)
   }else stack(p.sub(0,.023,0,y),R.pick(kids),l,R,4)
  }
  if(i%2)stack(p.sub(0,0,0,2.061),R.pick(kids),l,R,3)
  else for(let s of [-1,1])shoe(p.sub(.069*s,0,.203,2.066),R.pick(kids),l,.823,false)
 }
}
function jack(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,white,M.MAPLE,blue,3.002,.225,2,.451,2.423,-.179,true,.814)
 for(let x of [.314,w-.317]){
  q.box(x,1.494,.012,.206,2.978,.279,white,M.MAPLE)
  q.box(x,.217,.031,.29,.438,.329,blue,M.MAPLE)
 }
 letters(q,w*.5,3.431,.097,3.869,.411,'JANIE AND JACK',blue,'Serif',667,4,false)
 for(let x of [1.187,w-1.187])awning(q,l,x,1.769,2.516,.729,blue,'',white,white)
 litShop(q,l,u,3.464,0xf2e7d4,M.STUCCO,brass,2,15,white)
 if(!l)return
 spots(q,l,spring,(p,w,d,k,i=0)=>{
  if(k==='window')return riser(p,l,w,d,.518,white,M.MAPLE,[[-.306,.023,.203,kids[i],true,.721],[.31,.033,-.256,kids[i+1],false,.63]])
  if(k==='pay')return desk(p,l,w,d,white,M.MAPLE,cream,'JANIE AND JACK',blue)
  if(k==='coats')return smallClothes(p,l,w,d,i)
  if(k==='mirror')return mirror(p,l,w,2.288,white)
  if(k==='table')return shirtsOn(p,l,w,d,kids,white,cream)
  if(k==='curtain')return fitting(p,l,w,2.353,white,brass,0xba9285)
  if(k==='rear')return wardrobe(p,l,w,d,2.648,cream,brass,kids,2,2)
  if(k==='nest'){
   rounded(p,.071,.574,w,d,.212,white,M.MAPLE)
   form(p.sub(.207,.033,-.246,.655),l,kids[3],true,.655,true)
   stack(p.sub(-.336,.123,0,.654),cream,l,rng(128),3)
  }
 })
 for(let z of [-4.298,-8.252,-11.666]){
  q.pole(3.07,z,2.649,.838,.011,brass,M.METAL)
  for(let i=0;i<6;i++){
   const t=q.sub(3.07,z,i*TAU/6)
   t.pipe([0,2.682,.004],[0,2.625,.359],.01,brass,M.CHROME)
   t.pole(0,.377,2.627,.179,.087,glow,M.GLOW,.068,8)
  }
 }
}
export function shirt(plan){
 fitOut(plan,untuck,oxford,fixtures,[[1.816,-12.447,.346,28,blue],[1.995,-10.427,pi,25],[6.811,-6.076,2.672,30],[1.602,-4.539,1.614,37]],rowLamps(untuck,[2.438,6.927]),M.STRIP_OAK,0x956646)
 fitOut(plan,janie,jack,spring,[[2.394,-12.113,.073,23,white],[2.251,-10.113,3.194,22],[1.446,-3.889,1.524,20],[4.404,-6.329,-1.779,24]],rowLamps(janie,[1.853,4.544]),M.PARQUET,0xb48a58)
}
