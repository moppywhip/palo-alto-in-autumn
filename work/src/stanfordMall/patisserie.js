import {M,pi,TAU,cos,sin,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {tablet,glass} from '../display.js'
import {aisle,bakery,cake,patisDepth,patisWidth,bays,nose,lip,bistroBack,T,D} from './aislePlan.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {rail,wall,boards,openPair,letters,brass,chrome,black,milk,glow} from './shopfront.js'
import {rowLamps,litShop,portal,blade,awning} from './boutique.js'
import {takeout,espresso,menu,cold,prep} from './counter.js'
import {tables,outdoor} from './table.js'
import {casework,desk,globe,box,worker} from './retail.js'
import {spots} from './fittings.js'
import {panel,sconce,coping} from './fabric.js'
import {leafPot} from './salon.js'
const P=pi*.5,wine=0x63242d,brown=0x531d21,stone=0xbcae9d,honey=0xc47d3e,crust=0xe5ac61,eggshell=0xf4eee1
const hibiscus=0xdc7e8b,shell=0xf0b3ab,green=0x24573b,iron=0x353339,rose=0x99454e,metal=0xdfb562,light=0xf2d8b4
const colors=[0xe6dcbf,0x343133,0xd4a7a3,0xb97645,0x85915c]
function bread(p,l,c=crust){
 p.pipe([0,.04,-.323],[0,.04,.312],.057,c,M.MATTE,.052,8)
 p.ball(0,.041,.31,.051,c,M.MATTE,.056,.067,5)
 if(l===2)for(let j=0;j<5;j++)p.sub(0,.12*(j-2),-.632,.088).box(0,0,0,.091,.014,.019,0xf7ce89,M.PLA)
}
export function croissant(p,l,k=1){
 const c=0xdd8b39
 p.pipe([-.053*k,.038*k,0],[.053*k,.038*k,0],.039*k,c,M.MATTE,.041*k,7)
 for(let s of [-1,1]){
  p.pipe([s*.039*k,.032*k,0],[s*.081*k,.022*k,.057*k],.043*k,tint(c,.874),M.MATTE,.019*k,6)
  if(l===2)p.pipe([s*.021*k,.038*k,0],[s*.014*k,.039*k,0],.043*k,crust,M.MATTE,.043*k,7)
 }
}
export function roundCake(p,l,c,k=1,layers=false){
 p.pole(0,0,0,.011*k,.168*k,milk,M.LIMESTONE,.169*k,l===2?13:8)
 p.pole(0,0,.011*k,.144*k,.14*k,c,M.MATTE,.14*k,l===2?14:9)
 if(l===2){
  const n=layers?11:3
  for(let i=1;i<n;i++)p.pole(0,0,(.006+i*.147/n)*k,.005*k,.142*k,light,M.MATTE,.142*k,10)
  for(let j=0;j<4;j++)p.ball(.087*k*sin(j*1.541),.162*k,.074*k*cos(j*1.564),.022*k,layers?0xe3ca9c:0xaa2b24,M.MATTE,.02*k,.022*k,5)
  if(layers)p.disk(0,.194*k,0,.033*k,.031*k,0x362f2a,M.MATTE,9)
 }
}
export function baked(p,l,w,d,layered=false){
 const c=layered?metal:brown,N=Math.max(2,Math.floor(w/.391))
 casework(p,w,.568,d,layered?eggshell:wine,layered?M.LIMESTONE:M.MAPLE,milk)
 for(let j=0;j<3;j++){
  let y=.581+.279*j
  p.box(0,y,0,w,.032,d*.907,whiteStone,M.LIMESTONE,31)
  p.box(0,y-.019,d*.404,w-.049,.023,.044,glow,M.GLOW)
  for(let i=0;i<N;i++){
   let x=w*((i+.5)/N-.5),q=p.sub(x,.067,0,y+.021)
   if(layered||j!==1&&i%3===0)roundCake(q,l,colors[(j+i)%5],.893,layered)
   else if(j===1)for(let k=0;k<2;k++)bread(q.sub((k-.5)*.153,-.067,.045),l,k?honey:crust)
   else for(let k=0;k<3;k++)croissant(q.sub((k%2-.5)*.18,.026-(k===2?.149:0),k*.161),l,.983)
   p.box(x,y+.033,d*.433,.137,.078,.014,0xf7ecd8,M.MATTE)
  }
 }
 for(let s of [-1,1])p.box(s*(w-.036)*.5,.952,d*.463,.041,.919,.039,c,M.CHROME)
 p.box(0,1.393,0,w,.079,d,c,M.CHROME)
 p.box(0,1.344,.207,w-.065,.027,.117,glow,M.GLOW)
 glass(p,0,w-.047,.583,1.346,d*.486,.163)
}
const whiteStone=0xe9dfcf
function pastryDish(p,l,d,full,R){
 if(!full||l!==2)return
 let q=p.sub(0,0,.087,.777)
 q.pole(0,0,0,.017,.12,milk,M.LIMESTONE,.126,9)
 if(R()>.431)croissant(q,l,1.327)
 else roundCake(q,l,colors[1],.499,true)
 takeout(q.sub(.188,-.051,.076),l,R()>.56?milk:hibiscus,brown,.962,false)
}
function oldSign(q,l,x,y,z,w,h){
 let t=q.sub(x,z,0,y)
 const n=l===2?10:5
 t.box(0,0,0,w,h,.095,brown,M.MAPLE)
 t.box(0,0,.054,w-.137,h-.153,.043,eggshell,M.MATTE)
 for(let i=0;i<n;i++){
  const X=w*(i/n-.5),u=w*((i+1)/n-.5)
  const Y=h*.449+.123*cos(pi*X/w),H=h*.449+.123*cos(pi*u/w)
  t.beam([X,Y,.066],[u,H,.066],.086,.098,wine,M.MAPLE)
 }
 letters(t,0,.021,.102,w*.843,h*.657,'La Baguette',0x2d2426,'Script',448,0,false,.023)
}
const patio=[[1.007,1.637,0,.754,[27,30],0,outdoor,true,pastryDish],[3.039,1.633,0,.698,[25],0,outdoor,true,pastryDish],[7.081,1.708,0,.726,[32,21],0,outdoor,true,pastryDish]]
const frontEntry=4.971,frontWidth=1.817
function bakeryFacade(q,l,u){
 const {w,d}=u
 let t=q.sub(-nose,-d,P),e=bays[1],A=frontEntry-frontWidth*.5,B=frontEntry+frontWidth*.5
 for(let [a,b]of [[.056,A],[B,e-.089]])casement(t,l,a,b,.462,2.929,2,wine,.029,.16,2.177)
 for(let [a,b]of [[0,A],[B,e]])wall(t,a,b,0,.468,stone,M.CUT_STONE,.217,.03)
 openPair(t,frontEntry,-.064,frontWidth-.035,2.937,brown,l,{split:2.334,silver:brass})
 panel(t,l,0,e,2.913,T,0xc4bdb1,M.STUCCO)
 const side=q.sub(0,0)
 portal(side,l,u,T,0xd4cec5,M.STUCCO,brown,3.012,.326,2,.498,2.293,-.071,true,0)
 for(let [p,x,X]of [[side,0,w],[t,0,e]]){
  rail(p,x,X,4.592,.34,.281,wine,.051)
  rail(p,x-.037,X+.034,4.758,.419,.13,eggshell,.057,M.CUT_STONE)
  rail(p,x,X,4.86,.274,.059,whiteStone,.027,M.CUT_STONE)
  for(let X1 of [x+.139,X-.139])p.box(X1,2.216,.074,.292,4.452,.256,whiteStone,M.CUT_STONE)
 }
 oldSign(t,l,3.984,3.653,.053,3.613,1.192)
 oldSign(side,l,u.entry,3.724,.083,3.126,1.061)
 sign(t,3.996,4.583,.227,1.256,.178,'✽ 1 7 0 ✽',metal,'Serif',676,7)
 sign(side,u.entry,4.601,.237,.994,.177,'✽ 1 7 0 ✽',metal,'Serif',634,2)
 let diag=q.sub(-nose,lip,Math.atan2(-lip,nose)),len=Math.hypot(nose,lip)
 panel(diag,l,0,len,0,T,stone,M.STUCCO)
 oldSign(diag,l,len*.5,2.962,.053,len-.149,.816)
 for(let u of [.141,len-.144])sconce(diag,l,u,2.134,.033,.543,brown)
 const R=q.sub(w,0,-P)
 panel(R,l,0,-lip,0,T,stone,M.STUCCO)
 for(let x of [1.675,6.604])sconce(side,l,x,3.641,.054,.569,wine)
 if(l){
  awning(t,l,1.954,3.196,2.736,.757,wine)
  awning(t,l,6.988,1.829,2.746,.759,wine)
 }
}
const bakerySet=[
 [.768,-1.107,.689,.721,0,'leaf'],[6.627,-.916,.729,.793,0,'leaf'],
 [1.156,-5.483,3.826,.918,0,'counter'],[4.072,-5.48,1.935,.934,0,'checkout'],[6.164,-5.473,2.228,.918,0,'counter'],
 [6.982,-3.623,2.456,.934,P,'bread'],[6.966,-7.54,2.751,.711,P,'cold'],
 [2.906,-9.124,6.756,.789,0,'coffee'],[.304,-7.929,1.779,.731,-P,'bread']]
function cafe(q,l,u){
 bakeryFacade(q,l,u)
 roomShell(q,u,3.666,stone,M.STUCCO,14)
 let s=q.sub(0,0)
 q.box(-nose*.5,3.703,-(u.d-lip)*.5,nose,.061,u.d+lip,eggshell,M.MATTE)
 if(!l)return
 tables(q.sub(-nose,-patisDepth,P,-.016),l,null,patio)
 spots(q,l,bakerySet,(p,w,d,k)=>{
  if(k==='counter')return baked(p,l,w,d)
  if(k==='checkout')return desk(p,l,w,d,brown,M.MAPLE,cream)
  if(k==='leaf')return leafPot(p,l,1.184,0x7a4b38)
  if(k==='cold')return cold(p,l,w,2.491,wine)
  casework(p,w,.891,d,brown,M.MAPLE,whiteStone)
  if(k==='coffee'){
   for(let x of [-2.467,1.014])espresso(p.sub(x,0,0,.898),l,1.196)
   for(let i=0;i<9;i++)takeout(p.sub(.069,.097,0,.903+i*.025),l,milk,wine,1.039,false)
  }
  if(k==='bread'){
   for(let j=0;j<3;j++){
    const h=.922+.349*j
    p.box(0,h,0,w,.062,.719,honey,M.MAPLE,31)
    for(let i=0;i<11;i++)bread(p.sub(w*(i-5)/11,.003,.009,h+.034),l,(i+j)%2?crust:honey)
   }
  }
 })
 for(let x of [.812,2.376,4.149,5.684,6.976])globe(q,x,2.452,-5.459,.128,brass,3.667,l)
 menu(q.sub(3.072,-9.546,0,2.656),l,6.047,1.094,brown,eggshell,['CAFÉ','PÂTISSERIE','SANDWICHES','SOUPE'])
}
const cream=0xe9d2b3
const antonSet=[
 [3.639,-1.749,2.138,.716,0,'case'],[1.252,-3.387,2.194,.711,0,'till'],
 [3.636,-3.362,2.426,.768,0,'case'],[2.514,-5.336,4.007,.732,0,'side']]
function anton(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,0xf5e0cf,M.STUCCO,metal,2.954,.129,1,.095,0,-.112,false,0)
 q.box(w*.5,3.728,.102,w+.021,1.489,.192,0xde8a8b,M.STUCCO)
 letters(q,w*.5,3.747,.227,2.68,.658,'Anton',metal,'Script',466,1,true,.056)
 // Thin printed edge sign, tucked into the reveal on the left.
 for(let s of [-1,1]){
  let t=q.sub(.09,.323,s*P)
  t.box(0,2.863,.018,.661,.248,.025,hibiscus,M.METAL)
  sign(t,0,2.858,.041,.513,.109,'Anton',whiteStone,'Script',529,0)
 }
 litShop(q,l,u,3.284,0xf2ccb9,M.STUCCO,brass,2)
 if(!l)return
 spots(q,l,antonSet,(p,w,d,k)=>{
  if(k==='case')return baked(p,l,w,d,true)
  if(k==='till'){
   desk(p,l,w,d,shell,M.LIMESTONE,whiteStone)
   for(let j=0;j<4;j++)takeout(p.sub(-.634,.061,0,.944+.039*j),l,hibiscus,whiteStone,.883,false)
   return
  }
  casework(p,w,.924,d,hibiscus,M.LIMESTONE,milk)
  espresso(p.sub(.857,0,0,.93),l)
  for(let a=0;a<4;a++)for(let j=0;j<2;j++){
   let r=p.sub(-1.574+a*.377,.126,.123,.956+j*.252)
   r.box(0,.123,0,.314,.238,.274,green,M.MATTE)
   for(let i=0;i<4;i++)r.disk(-.122+.079*i,.13+.044*sin(i),.145,.024,.066,rose,M.MATTE,8)
  }
 })
 for(let x of [.618,1.971,3.138,4.379])globe(q,x,2.414,-3.313,.109,brass,3.28,l)
 letters(q,w*.5,2.443,.166-d,2.315,.539,'Anton',metal,'Script',486,1)
}
const antonPatio=[[3.348,1.749,P,.682,[24,28],0,outdoor,true,pastryDish]]
export function patisserie(plan){
 const p=bakery.q
 fitOut(plan,bakery,cafe,bakerySet,[[1.588,-6.794,-.212,22,wine],[4.457,-6.741,.223,26,wine],[2.754,-4.381,3.114,35],[4.317,-4.479,-3.027,23],[5.761,-3.976,.034,39]],rowLamps(bakery,[1.526,5.142],-1.586,7.026),M.CUT_STONE,0xbaa186,{flags:6})
 let t=p.sub(-nose,-patisDepth,P),N=bays[1]
 for(let [x,X]of [[0,frontEntry-frontWidth*.5],[frontEntry+frontWidth*.5,N]])box(plan,t,(x+X)*.5,0,X-x,.222)
 const wall=p.sub(-nose,lip,Math.atan2(-lip,nose)),len=Math.hypot(nose,lip)
 box(plan,wall,len*.5,0,len,.217)
 box(plan,t,0,.012,.247,.274)
 box(plan,t,-.015,-nose*.5,.197,nose)
 tables(p.sub(-nose,-patisDepth,P,-.016),null,plan,patio)
 fitOut(plan,cake,anton,antonSet,[[1.187,-4.322,.131,22,hibiscus],[3.476,-4.334,.093,25,cream],[2.048,-2.607,pi,31]],rowLamps(cake,[2.414],-1.803,4.018),M.TERRAZZO,0xe9d0bf)
 const a=cake.q.sub(0,0,0,-.016)
 tables(a,null,plan,antonPatio)
 worker(plan,a,2.325,2.182,(q,l)=>{if(l)tables(q,l,null,antonPatio)},null,3.366,1.738)
}
