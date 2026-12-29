import {M,pi,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {range} from './axis.js'
import {aisle,fp,shell,projection,W,D,E,F,V,N,G,H,T,bays,bistroBack,lip,nose} from './aislePlan.js'
import {slab,wall,rail,boards,black,milk,chrome,glow,brass,letters} from './shopfront.js'
import {plant,panel,drain,coping,doors,sconce} from './fabric.js'
import {box,worker} from './retail.js'
import {casement} from './lease.js'
import {leafPot} from './salon.js'
import {blade,awning} from './boutique.js'

const sand=0xd6c5ad,ivory=0xe4d7bd,wallGrey=0x9e9691,iron=0x393a39,ash=0x70645b,P=pi*.5
const ink=0x171716,white=0xf8f4e4,green=0xd5f23d,gold=0xbd9353
// Cap the roof in one pass so the open-air slot beside Anton and
// the returns at Free People stay out of the shared fascia.
function roof(b,k,l){
 let q=aisle(b),h=7.377
 for(let [x,X,z,Z]of [[0,W,0,F],[0,G,F,D],[V,E,F,D]])slab(q,range(x,z,X,Z),6.446,h-6.446,0xaba394,M.AGGREGATE,wallGrey,ivory)
 slab(q,projection,6.224,.668,wallGrey,M.AGGREGATE,0xbda98e,ivory)
 let f=q.sub(W,0,pi),side=q.sub(W,F,-P),south=q.sub(0,D)
 const cap=(p,a,L,y=H,c=sand,k=3.488,depth=.241)=>{
  panel(p,l,a,a+L,T,y,c,M.STUCCO,k,.026,depth)
  coping(p,L,y,wallGrey,a)
 }
 for(let i=0;i<7;i++)cap(f,W-bays[i+1],bays[i+1]-bays[i],i===1?8.088:H,[0xc8c0af,0xcdc1a7,0xb1a690,0xafa38f,ivory,0xded4bf,0xddd6c6][i])
 cap(side,0,F,H,0xddd3c1)
 cap(q.sub(E,F),0,W-E,H,0xb1a189)
 cap(q.sub(E,D,-P),0,D-F,H,sand)
 cap(south,0,G,8.063,sand)
 cap(south,G,V-G,7.68,0x847467)
 cap(south,V,E-V,H,ivory)
 cap(q.sub(0,0,P),0,D,H,sand)
 cap(q.sub(G,D,-P),0,D-F,7.814,wallGrey)
 cap(q.sub(V,F,P),0,D-F,H,wallGrey)
 cap(q.sub(G,F),0,V-G,H,wallGrey)
 if(!l)return
 for(let x of [G+.015,46.376]){
  let dy=x>G+.12?F:D
  q.box(x,h+.217,dy*.494,.161,.477,dy*.991,0x89817a,M.METAL)
 }
 for(let [x,z,w,d]of [[1.898,2.089,1.421,1.471],[2.518,5.492,2.349,2.699],[2.703,15.721,1.581,1.467],[13.993,10.784,2.386,3.016],[13.43,25.572,2.419,2.769],[19.466,22.638,1.833,2.561],[18.463,26.443,1.569,2.494],[26.752,22.623,1.627,1.619],[30.023,6.971,2.341,2.796],[36.177,25.161,1.988,2.048],[49.077,7.821,1.412,1.915],[38.363,17.763,2.157,2.592],[55.825,9.117,3.657,3.963],[61.012,6.79,1.366,1.469],[57.773,25.016,1.771,1.17],[62.547,14.815,2.128,2.294],[51.473,28.769,2.581,1.649],[55.988,38.186,1.862,1.236],[26.774,31.846,4.057,2.035],[34.147,36.188,2.733,2.149],[45.003,46.526,2.056,2.89],[56.912,46.469,3.027,2.21],[13.686,41.626,2.161,2.454],[13.471,52.676,2.148,4.179]])plant(q,l,x,z,h+.008,w,d)
 for(let [x,w]of [[56.218,3.831],[63.416,2.467]]){
  q.box(x,h+.98,33.168,w,1.972,6.024,0xb5afa3,M.METAL)
  q.box(x,h+2.032,33.168,w+.122,.139,6.091,ivory,M.METAL)
  for(let j=0;j<8;j++)q.box(x,h+.254+j*.194,36.183,w-.223,.069,.052,0x786e64,M.METAL)
 }
}
function east(b,k,l){
 const q=aisle(b),w=W-E
 let t=q.sub(E,F)
 panel(t,l,0,w,0,T,sand,M.CUT_STONE,1.973)
 for(let x of [1.291,w-1.321])sconce(t,l,x,3.394)
 t.box(w*.5,2.694,.123,3.813,1.074,.069,iron,M.METAL)
 sign(t,w*.5,2.695,.17,3.417,.278,'LUKFOOK JEWELLERY',gold,'Serif',679,2)
 if(!l)return
 const s=q.sub(E,D,-P)
 for(let x of [4.293,15.224])drain(s,l,x,T,0x948774)
}
function west(b,k,l){
 const q=aisle(b),p=q.sub(0,0,P)
 // The Banana Republic has an extra west return behind the patisserie.
 // The drab service door is tucked up against the second pair of lights.
 panel(p,l,bistroBack,9.784,0,T,ivory,M.CUT_STONE)
 panel(p,l,9.784,15.003,0,T,sand,M.CUT_STONE,2.77)
 for(let [x,X]of [[15.003,19.516],[20.334,25.107],[25.111,D-24.323],[D-24.323,D-19.371]]){
  const h=3.971
  panel(p,l,x,X,h,T,sand,M.STUCCO)
  if(x>25){
   panel(p,l,x,X,0,h,sand,M.STUCCO)
   if(x<27)doors(p,(x+X)*.5,l,2,0x9f9689)
   else doors(p,x+1.722,l,1,wallGrey)
  }else{
   casement(p,l,x+.084,X-.071,.336,h,3,iron,.059,.186,2.888)
   wall(p,x,X,0,.336,ivory,M.CUT_STONE,.311,.095)
   rail(p,x,X,h,.362,.187,iron,.093)
  }
 }
 for(let [x,X]of [[14.883,15.122],[19.497,20.467],[25.003,25.347]])panel(p,l,x,X,0,T,ivory,M.CUT_STONE,0,.128)
 for(let u of [11.143,19.881,25.192,31.352,37.581])sconce(p,l,u,3.187)
 for(let u of [10.319,28.439,34.148])drain(p,l,u,T,0x7e7164)
 letters(p,21.241,4.828,.084,7.293,.547,'BANANA REPUBLIC',ink,'Serif',532,4,false)
}
function studMark(){
 return pic('ssc:studs',315,308,(g,w,h)=>{
  g.fillStyle='#e3f34f';g.fillRect(0,0,w,h)
  let R=rng(17429)
  for(let j=0;j<46;j++){
   let x=R()*w,y=R()*h
   if(y>77&&y<202)continue
   g.strokeStyle=j%3?'#26231f':'#f9f3cb';g.lineWidth=R.b(2.1,4.5)
   g.beginPath();g.arc(x,y,R.b(2.2,11.44),0,6.29);g.stroke()
  }
  textFit(g,'STUDS',w*.5,h*.445,w*.86,68,'Sans',887,'#13130c')
  textFit(g,'COMING SOON',w*.5,h*.607,w*.77,23,'Sans',577,'#26201c')
 })
}
function infill(b,k,l){
 let t=aisle(b).sub(0,D)
 panel(t,l,G,25.768,0,T,0x655652,M.CUT_STONE,0,.063)
 doors(t,24.512,l,1,0x776e66)
 panel(t,l,V,N,0,T,0xe8e0cc,M.STUCCO,0,.064)
 t.box((V+N)*.5,1.996,.136,N-V-.179,3.998,.237,white,M.MATTE)
 t.front((V+N)*.5,1.923,.266,3.637,3.584,white,M.POSTER,studMark())
 rail(t,V,N,4.102,.344,.216,0xf1e7d5,.129)
 if(!l)return
 for(let x of [V+.449,N-.421]){
  t.box(x,1.982,.254,.074,3.963,.067,ink,M.METAL)
  t.box(x,2.17,.293,.033,.288,.032,green,M.MATTE)
 }
 sign(t,V+.743,4.408,.112,1.136,.116,'198',iron,'Sans',781,4)
 const s=aisle(b).sub(G,F)
 for(let z of [1.909,5.642,9.898,14.661])s.box((V-G)*.5,6.011,z,V-G,.318,.421,0x665340,M.PLANK)
 for(let j=0;j<6;j++)s.box(.496+j*1.19,6.275,8.405,.139,.235,16.784,0x795d49,M.MAPLE)
 panel(s,l,0,V-G,0,T,ash,M.STUCCO)
}
export function aisleShell(plan){
 const q=aisle(null)
 plan.envelope(shell.map(p=>fp(...p)),'#dabea6')
 plan.add(...fp(W*.5,D*.5),47.61,roof)
 plan.add(...fp(W-4.366,F+3.072),17.214,east)
 plan.add(...fp(0,25.537),18.919,west)
 plan.add(...fp(29.647,54.071),11.632,infill)
 box(plan,q,0,25.834,.224,33.729)
 box(plan,q,(E+W)*.5,F,W-E,.213)
 box(plan,q,24.568,D,25.768-G,.227)
 box(plan,q,(N+V)*.5,D,N-V,.228)
}
