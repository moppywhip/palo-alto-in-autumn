// The brick walk against the parking structure rises to three separate
// landings. Elevations are relative, with the public alley at 156 mm.
import {Frame} from './mesh.js'
import {M,rng,pi} from './palette.js'
import {sign} from './atlas.js'
import {pane} from './millwork.js'
import {bush} from './garden.js'
import {strapLeaves} from './straps.js'
import {backSteps,beds} from './university530Plan.js'

const lime=0xc1b9a5,white=0xeee7d7,sides=[-1,1],ochre=0xa8977d
const putty=0x987f69,light=0xffefd2,grain=0x716652,gray=0x605f56
const panel=0xccc0a7,rail=0xbebbab,earth=0x594433,steel=M.METAL
const tile=M.BRICKWALK

function serviceLights(q,l,x){
 q=q.sub(x,45.353)
 q.box(0,.324,0,.236,.356,.232,0x737367,steel)
 q.box(0,2.139,0,.145,3.824,.14,grain,steel)
 q.box(.233,3.985,0,.619,.099,.094,gray,steel)
 q.box(.421,4.193,0,.756,.301,.677,ochre,steel)
 if(l){
  q.box(.437,4.031,.02,.644,.061,.562,0x514e41,steel)
  q.box(.446,3.992,.024,.409,.023,.45,light,M.GLOW)
 }
}
function plant(q,l,a,b,s,i){
 const w=b-a,m=(a+b)*.5
 const d=45.657-s
 q.box(m,.311,45.718,w,.368,.181,0x817a6d,M.CONCRETE)
 q.box(m,.527,45.729,w+.012,.066,.216,lime,M.CONCRETE)
 q.box(m,.296,(45.656+s)/2,w,.279,d,earth,M.SOIL)
 for(let x of [a+.065,b-.067]){
  q.box(x,.361,s+d*.5,.139,.392,d-.062,0xa49b8d,M.CONCRETE)
  q.box(x,.545,s+d*.5,.157,.045,d-.066,lime,M.CONCRETE)
 }
 if(!l)return
 const r=rng(5464+i*162)
 for(let x=a+.472;x<b-.293;x+=r.b(.516,.842)){
  const c=r.pick([0x647032,0x427538,0x69762d,0x414d2e])
  strapLeaves(q,x,.423,r.b(44.44,45.114),r.b(.393,.634),r.b(.469,.946),c,r)
  if(r()>.446)bush(q,x,.431,r.b(42.708,44.111),r.b(.431,.845),r.b(.629,1.132),c,r,l)
 }
 if(i!==1){
  for(let x=a+.537;x<b-.22;x+=1.08){
   bush(q,x,.408,42.761,.71,1.611,0x4c6c39,r,l)
  }
 }
 // Small multi-stemmed trees and a row of clipped shrubs behind 530.
 if(i===0||i===1){
  for(let xx of i===0?[567.847,569.284]:[573.638,578.765]){
   for(let j=0;j<5;j++){
    const root=q.sub(xx,43.453,j*2.43)
    const h=r.b(.983,2.019)
    root.pipe([0,.404,.026],[.352,h+.191,-.169],.046,grain,M.BARK,.014)
    bush(root,.354,h,-.208,.516,.926,0x467534,r,l)
   }
  }
 }
 if(i===0||i===3)serviceLights(q,l,b-1.173)
 if(i===1||i===2)serviceLights(q,l,a+.813)
}
function landing(q,l,index){
 const [a,b,start,land,d,end,h]=backSteps[index]
 const m=(a+b)*.5,w=b-a
 const southern=index===2,s=southern?land:39.583
 if(southern){
  q.b.quad([a,.162,start],[b,.162,start],[b,h,land],[a,h,land],0x905340,tile,[0,.989,-.144])
  q.flat(m,.161,39.035,w,.219,0x905340,tile)
 }
 q.box(m,(h+.115)*.5,(s+d)*.5,w,h-.115,d-s,0xa58064,tile)
 const rise=(h-.157)/3,tread=(end-d)/3
 for(let i=0;i<3;i++){
  const z=d+(i+.5)*tread,y=h-(i+.54)*rise
  q.box(m,(y+.102)*.5,z,w,y-.102,tread-.001,0xbdb5a4,M.CONCRETE,61)
  if(l)q.flat(m,y+.002,z+tread*.426,w-.18,.031,0x988b6b,M.CONCRETE)
 }
 for(let sign of sides){
  const x=m+sign*(w/2-.058)
  let c=white
  if(southern){
   q.pipe([x,.947,start],[x,h+.781,land],.035,c,steel)
   for(let z of [land,d])q.pole(x,z,h-.013,.795,.033,c,steel)
   q.pipe([x,h+.781,land],[x,h+.781,d],.035,c,steel)
  }else{
   q.pipe([x,h+.781,land],[x,h+.781,d],.035,c,steel)
   q.pole(x,land,h,.782,.034,c,steel)
   q.pole(x,d,h,.782,.034,c,steel)
  }
  q.pipe([x,h+.781,d],[x,.908,end],.037,c,steel)
  q.pole(x,end,.144,.762,.033,c,steel)
  if(l)for(let z of [d,end])q.pole(x,z,z===d?h-.007:.132,.061,.064,gray,steel,.059,7)
 }
}
function walk(q,l,x,X){
 const m=(x+X)/2,w=X-x
 q.flat(m,.156,47.229,w,3.944,0xad7861,tile)
 if(!l)return
 q.flat(m,.158,45.961,w,.112,0x8d5a46,tile)
 q.flat(m,.158,48.323,w,.139,0x8e604f,tile)
 for(let i=x+.663;i<X-.381;i+=2.464){
  q.flat(i,.159,48.415,.224,.503,0x595444,steel)
  if(l===2)for(let j=0;j<8;j++)q.flat(i,.161,48.216+.057*j,.201,.022,0x938771,steel)
 }
}
function store(b,l){
 const f=new Frame(b,567.084,39.59)
 f.box(7.591,4.093,-.093,15.183,2.739,.196,putty,M.STUCCO)
 f.box(7.587,5.45,-.072,15.198,.157,.471,0xa99176,M.LIMESTONE)
 f.box(7.614,5.583,.007,15.225,.084,.54,0x8c7861,steel)
 for(let [a,e,i]of [[.098,3.936,0],[4.004,5.395,1],[5.445,13.348,0],[13.412,15.124,2]]){
  const w=e-a,q=f.sub((a+e)/2,-(i?.553:.079))
  if(i){
   for(let s of sides)q.sub(s*w*.5,.264,s*pi/2).front(0,1.443,0,.623,2.871,ochre,M.STUCCO)
   q.box(0,2.754,.253,w,.071,.622,ochre,M.STUCCO)
   q.box(0,1.566,0,w,2.359,.084,grain,steel)
   q.box(0,1.55,.074,1.098,2.312,.112,panel,steel)
   pane(q,0,.904,.591,2.411,1,0xc7bda7,M.GLASS,l,.131,0,.039,0x666b67)
   if(l){
    q.box(-.41,1.42,.254,.036,.39,.146,rail,steel)
    q.box(0,2.168,.189,.508,.195,.029,0x392f2a,steel)
    sign(q,0,2.168,.205,.38,.116,i===1?'530A':'530B',white,'Sans',635,6)
    q.box(0,2.694,.264,.238,.047,.205,light,M.GLOW)
   }
  }else{
   q.box(0,.555,-.074,w,1.045,.204,putty,M.STUCCO)
   let n=w>5.04?4:2
   for(let i=0;i<n;i++){
    const u=(i+.5)*w/n-w/2
    pane(q,u,w/n-.084,1.064,2.79,1,0xb4a68c,M.GLASS,l,.014,0,.056,0x5f6963)
    q.box(u-(w/n-.169)/2,1.946,.048,.156,1.837,.169,panel,M.STUCCO)
   }
   q.box(0,1.071,.083,w+.015,.051,.116,panel,M.LIMESTONE)
  }
 }
 for(let [x,w] of [[.04,.165],[3.907,.178],[5.379,.242],[13.467,.231],[15.119,.124]])
  f.box(x,1.568,-.019,w,2.973,.234,putty,M.STUCCO)
 if(l){
  const g=f.sub(1.664,2.007)
  g.box(0,.996,0,1.121,1.214,.772,0x247050,steel)
  g.box(0,1.627,0,1.184,.059,.813,0x245440,steel)
  g.front(0,1.011,.389,.011,1.131,0x142e2e,steel)
  g.front(-.219,1.394,.39,.164,.146,0xd98334,steel)
  for(let j of sides)g.box(j*.049,.963,.412,.012,.122,.048,rail,steel)
 }
}
export function rearSalon(b,l){
 store(b,l)
 const q=new Frame(b)
 walk(q,l,567.018,582.279)
 for(let i of [0,1]){
  plant(q,l,...beds[i],41.781,i)
  landing(q,l,i)
 }
}
export function rearCourt(b,l){
 const q=new Frame(b)
 walk(q,l,582.279,597.491)
 landing(q,l,2)
 for(let i of [2,3]){
  const [a,b]=beds[i]
  const x=(a+b)/2,w=b-a
  plant(q,l,a,b,41.812,i)
  q.box(x,.36,40.618,w,.427,2.323,0x9c5241,M.BRICK)
  for(let j of [0,1,2]){
   const h=.828+.281*j
   q.pipe([a+.17,h,41.773],[b-.17,h,41.773],.053,rail,steel,.049,8)
   for(let u of [a+.17,b-.17])q.pipe([u,h,41.781],[u,h,40.629],.052,rail,steel)
  }
  for(let j of [-1,0,1])q.pole(x+j*w*.421,41.726,.589,.841,.038,gray,steel)
  if(l)q.box(x,.599,41.773,w-.016,.062,.137,lime,M.CONCRETE)
 }
}
