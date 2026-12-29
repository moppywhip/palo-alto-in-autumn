// Registered west wall and corridor, two shallow pitched roofs, the
// service screen along Palantine and the inactive 16B renovation shell.
import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {garden,camino,cpC,U,W,east,west,south,front,corner,edge} from './cornerPlan.js'
import {panel,sconce,plant,doors} from './fabric.js'
import {rail,wall,slab} from './shopfront.js'
import {casement} from './lease.js'
import {campaign} from './courtArt.js'
import {box} from './retail.js'

const P=pi/2,pale=0xe4d8c5
const steel=0x54534d,iron=0x373537,silver=0xb3ac9f,white=0xf4efdf,mid=0x968e80
const roofLine=[[0,7.462],[15.071,8.031],[30.584,7.414],[45.231,8.044],[west,7.467]]
const height=z=>{
 let i=1
 while(i<roofLine.length-1&&z>roofLine[i][0])i++
 let [x,h]=roofLine[i-1],[X,H]=roofLine[i]
 return h+(H-h)*(z-x)/(X-x)
}
function roof(b,k,l){
 const q=garden(b)
 // Service plant sits on the pitched membrane. The soffit is flat.
 slab(q,south,7.093,.151,steel,M.MATTE,pale,0xdccfb5)
 // Clip the roof and all three trim runs on the diagonal over
 // 10B. The corner of a rectangular roof would be in open air.
 const slope=(edge[1]-corner[1])/(W-corner[0])
 const start=corner[0]-corner[1]/slope
 const depth=x=>Math.max(0,-slope*(x-start))
 for(let i=1;i<roofLine.length;i++){
  const [z,h]=roofLine[i-1],[Z,H]=roofLine[i],Y=i===roofLine.length-1?east:Z
  const at=x=>Math.max(z,depth(x))
  const a=q.p(.101,h,-z),b=q.p(W-.105,height(at(W-.105)),-at(W-.105))
  const c=q.p(W-.105,H,-Y),d=q.p(.101,H,-Z)
  const roof=0xb1aa9d
  if(i===1)q.b.tri(a,q.p(start,h,0),b,roof,M.AGGREGATE)
  q.b.quad(a,b,c,d,roof,M.AGGREGATE)
  for(let s of [-1,1]){
   let x=s<0?.091:W-.084,t=s<0||i!==1?z:at(x)+.125,r=height(t)
   q.beam([x,r+.144,-t],[x,H+.144,s<0?-Z:-Y],.191,.044,silver,M.METAL)
   q.beam([x,r-.169,-t],[x,H-.169,s<0?-Z:-Y],.139,.559,pale,M.METAL)
   q.beam([x,r-.458,-t],[x,H-.458,s<0?-Z:-Y],.152,.072,mid,M.METAL)
  }
  if(l)for(let x=1.159;x<W-1.128;x+=4.178){
   const s=at(x)
   q.beam([x,height(s)+.019,-s],[x,H+.019,i===roofLine.length-1?-Z+(west-east)*x/W:-Y],.041,.024,0x999183,M.METAL)
  }
 }
 for(let i=1;i<front.length;i++){
  const [x,z]=front[i-1],[X,Z]=front[i],p=q.sub(x,z,Math.atan2(Z-z,X-x)),width=Math.hypot(X-x,Z-z)
  wall(p,0,width,7.051,.552,pale,M.METAL,.211,-.081)
  rail(p,0,width,7.605,.249,.088,silver,-.036)
 }
 q.beam([0,7.121,-west],[W,7.121,-east],.169,.647,pale,M.METAL)
 for(let [x,z,w,d]of [[26.931,8.232,1.621,2.561],[33.772,7.798,1.684,2.614],[36.532,12.09,1.592,2.127],[16.119,13.361,1.861,2.171],[30.134,15.13,1.831,2.53],[19.168,20.239,1.778,2.69],[25.809,23.772,1.798,2.591],[29.921,24.768,1.317,2.469],[34.631,23.741,1.643,2.53],[6.123,24.922,1.412,1.928],[3.767,27.398,1.906,2.423],[12.209,33.474,1.498,2.341],[21.894,34.769,1.728,2.167],[31.506,34.848,1.437,2.023],[35.451,35.993,1.727,2.227],[36.783,39.631,1.267,1.811],[5.651,41.786,1.933,2.438],[26.421,43.481,1.818,2.693],[31.787,44.784,1.654,2.314],[39.549,45.835,2.317,2.944],[5.972,53.848,1.122,1.674],[16.105,55.191,1.398,2.832],[37.058,56.239,1.968,2.44]])plant(q,l,x,-z,height(z)-.097,w,d)
 let g=q.sub(17.84,-45.89)
 g.box(0,8.443,0,3.321,.933,4.465,mid,M.METAL)
 for(let i=0;i<8;i++)g.box(0,8.941,(i-3.5)*.521,3.181,.16,.453,i%2?0x93a8a8:steel,M.GLAZE)
}
function screen(b,k,l){
 const q=garden(b),f=q.sub(0,-west,P)
 panel(f,l,0,west,0,7.273,0xc7bb9f,M.CUT_STONE,2.44,-.06,.281)
 rail(f,0,west,.224,.337,.428,0x8f8172,.014,M.LIMESTONE)
 // West arcade section derived from the cross-scans at stations
 // −13, −18, −37 and −49. Offset from the market eaves opposite.
 const a=15.831,A=58.282,h=4.143
 const width=6.162,m=15
 const arch=(x,t,dh=0)=>[x,h+1.582*(1-t*t)+dh,width*.5*(t+1)]
 const at=(x,j,y=0)=>arch(x,2*j/m-1,y)
 const glazing=(i,j)=>f.p(...at(i,j))
 for(let j=0;j<m;j++){
  const c=j%4===0?0xb1bbc0:0xc9c8b6
  f.b.quad(glazing(a,j),glazing(A,j),glazing(A,j+1),glazing(a,j+1),c,M.GLAZE)
  f.b.quad(...[[a,j+1],[A,j+1],[A,j],[a,j]].map(([x,t])=>f.p(...at(x,t,.039))),0xc7c8bb,M.GLAZE)
  if(l||j%3===0)f.beam(at(a,j,-.026),at(A,j,-.026),.051,.061,0x585748,M.METAL)
 }
 for(let s of [0,width])f.box((a+A)*.5,h-.031,s,A-a,.227,.197,0x655a47,M.METAL)
 for(let i=0;i<=11;i++){
  let x=a+i*(A-a)/11
  const c=0x725f47
  for(let j=0;j<m;j++){
   f.beam(at(x,j,-.116),at(x,j+1,-.116),.193,.169,c,M.METAL)
   if(l){
    f.beam(at(x,j,-.306),at(x,j+1,-.306),.043,.053,mid,M.METAL)
    f.pipe(at(x,j,-.28),at(x,j,-.09),.017,mid,M.METAL,.017,5)
   }
  }
  for(let s of [-1,1]){
   const t=f.sub(x,s<0?0:width,s===1?pi:0)
   t.box(0,3.794,.113,.247,.653,.176,steel,M.METAL)
   t.beam([0,3.511,.09],[0,4.469,.648],.093,.087,steel,M.METAL)
  }
  if(l){
   let p=f.sub(x,width*.5)
   p.pole(0,0,3.817,1.68,.024,steel,M.METAL)
   p.pole(0,0,3.629,.237,.272,steel,M.METAL,.061,11)
   p.ball(0,3.612,0,.166,0xffefca,M.GLOW,.097,.158,9)
  }
 }
 for(let x of [1.779,6.581,10.444,14.096,19.377,24.667,29.537,35.257,40.564,45.869,51.161,56.449,59.767]){
  const p=f.sub(x,.087)
  p.box(0,2.016,.057,.138,4.031,.12,mid,M.METAL)
  if(l)sconce(p,l,0,3.389,.232,.553,steel)
 }
 if(!l)return
 for(let [x,n]of [[2.911,1],[8.55,2],[26.762,1],[33.222,2],[43.44,1],[54.219,2]])doors(f,x,l,n,steel,.225)
 for(let [i,x]of [5.334,12.364,16.931,22.101,30.923,37.871,48.511,56.951].entries()){
  const p=f.sub(x,.204)
  p.box(0,2.044,.018,1.743,2.481,.152,steel,M.METAL)
  p.front(0,2.184,.106,1.582,1.976,0xffffff,M.POSTER,campaign(i))
  sign(p,0,.978,.119,1.329,.121,['ON','ARC’TERYX','TUMI','L’OCCITANE','MADISON REED','MAX MARA','OUTERKNOWN','ARITZIA'][i],white,'Sans',612,4)
 }

}
// Reuse the former Peloton frame. The new character of the exterior
// was approved for design review. No second trading VS is presumed.
function closed(b,k,l){
 const t=camino(b).sub(U[5],0),w=U[6]-U[5],a=1.089,A=w-a
 panel(t,l,0,w,3.282,7.598,0x4a494b,M.CHARCOAL,2.703,.073,.381)
 for(let [x,X]of [[0,a],[A,w]])panel(t,l,x,X,0,3.322,0x474549,M.CHARCOAL,2.613,.074,.389)
 for(let x of [a,A]){
  t.box(x,1.799,.106,.147,3.547,.107,iron,M.METAL)
  t.box(x,1.796,.162,.043,3.481,.021,0xc1bab6,M.METAL)
  sconce(t,l,x<a+.01?.411:w-.412,2.464,.136,.493,silver)
 }
 rail(t,a,A,3.52,.236,.197,iron,.077)
 rail(t,a,A,3.525,.051,.053,silver,.182)
 casement(t,l,a+.093,A-.088,.084,3.391,6,iron,-.413,.093,2.824,.359)
 t.box(w*.5,1.711,-.541,w-1.266,3.469,.118,0xead5d0,M.MATTE)
 for(let x of [a+.032,A-.033])t.box(x,1.709,-.192,.105,3.412,.703,iron,M.METAL)
 if(!l)return
 for(let j=0;j<37;j++){
  let x=a+.211+j*(w-2*a-.422)/36
  t.box(x,1.733,-.46,.111,3.281,.016,0xf4e1dd,M.MATTE)
 }
 const X=w*.503
 t.box(X,1.856,-.231,3.26,1.483,.069,0xf3e3dd,M.MATTE)
 sign(t,X,1.962,-.172,2.976,.244,'VICTORIA’S SECRET',0x423535,'Serif',625,3)
 sign(t,X,1.481,-.171,1.338,.126,'STANFORD    •    16B',0x423535,'Sans',643,4)
}
export function cornerShell(plan){
 const q=garden(null),L=camino(null)
 plan.envelope(south.map(p=>cpC(...p)),'#d5bf9c')
 plan.add(...cpC(23.132,-30.778),40.721,roof)
 plan.add(...cpC(0,-30.744),32.488,screen)
 plan.add(...cpC(W,-43.914),6.117,closed)
 box(plan,q,0,-west*.5,.377,west)
 box(plan,L,(U[5]+U[6])*.5,0,U[6]-U[5],.172)
 for(let z=-46.259;z<-5;z+=5.177)plan.light(...cpC(-2.871,z),4.428,.926)
}
