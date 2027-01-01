// Street planting on the commercial half of Yale. Tight columnar
// evergreens rise through the gap between the stepped yellow walls.
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {unit} from './mesh.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'
import {bollard} from './calAshPlan.js'
import {hedge,lip} from './calYaleLots.js'
const grass=0x8f9842,oak=0x58713c,slate=0x3f5256,silver=0xc1bcaf
function cypress(q,l,h,w,seed){
 const r=rng(seed),tone=r.pick([0x29492e,0x31472c,0x36492b,0x354c31])
 q.pole(0,0,.139,h*.845,.113,0x695345,M.BARK,.044,l?7:5,false)
 for(let i=0;i<4;i++){
  const y=h*(.295+i*.167),rad=w*(1-i*.181)
  q.ball(.071*sin(i+seed),y,.027,rad*.796,tint(tone,.824),M.MOSS,h*(i===3?.184:.174),rad*.67,6)
 }
 const n=l===2?53:l?27:11
 for(let j=0;j<n;j++){
  const a=j*2.399+seed,t=(j+.46)/n,d=w*(1-.389*t-.361*t*t)
  const p=q.p(.091*sin(t+seed)+cos(a)*d*.528,h*(.184+.766*t),sin(a)*d*.582)
  const v=unit(cos(a),.147+.381*t,sin(a))
  q.b.spray(p,a+pi/2,r.b(-.367,.127),d*r.b(1.068,1.659),h*r.b(.134,.216),
   r.b(-.252,.166),tint(tone,r.b(.875,1.37)),M.SHRUB,v,.854+.146*t,j%2)
 }
}
export function grove(f,l,g){
 const trees=[[-306.169,-67.311,10.874,.796],[-301.734,-67.294,11.243,.731],
  [-297.204,-67.313,9.851,.729],[-293.686,-67.326,10.573,.792]]
 for(let [i,[x,z,h,w]]of trees.entries()){
  if(g)bollard(g,f,x,z,.222)
  else cypress(f.sub(x,z),l,h,w,310+i*1217)
 }
 hedge(f,g,l,-309.389,-67.261,-307.271,-67.281,1.157,1.091,.149)
 hedge(f,g,l,-308.96,-47.317,-306.557,-47.306,.694,.77,.173)
 if(g||!l)return
 const R=rng(5323)
 for(let i=0;i<21;i++){
  const x=-306.986+i*.707
  tuft(f,x,.117,-66.926+R.b(-.133,.173),R.b(.461,.811),R.b(.446,.852),R.pick([grass,oak,0x6a7b45]),R)
 }
 for(let [x,z,r] of [[-309.686,-51.478,.532],[-309.674,-52.207,.704],[-309.278,-48.226,.473]])
  bush(f,x,.158,z,r,1.371,oak,R,1)
}
function terrazzo(q,l,width){
 if(l!==2)return
 const cols=Math.round(width/.366),rows=20,d=width/cols
 // Recessed rectangular centre in each jade-coloured block.
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const x=d*(i+.5)-width*.5,y=.321+j*.339
  q.front(x,y,.003,d-.025,.312,0x92a99b,M.STUCCO)
  q.front(x,y+.002,.006,d-.048,.297,(i+j)%3?0x9eb9a7:0x9eb7a5,M.STUCCO)
  q.front(x,y-.099,.009,d-.112,.009,0x849586,M.STUCCO)
  q.front(x-(d-.106)/2,y,.011,.008,.197,0x84988a,M.STUCCO)
 }
}
export function tilePiers(q,l){
 terrazzo(q.sub(.467,.076),l,.947)
 terrazzo(q.sub(14.326,.11),l,1.497)
 for(let [x,w,z]of [[.467,.947,.076],[14.326,1.497,.11]]){
  for(let y of [2.942,3.548,4.911,6.976]){
   q.box(x,y,z+.023,w+.031,.067,.069,0x779588,M.STONE,57)
   q.box(x,y+.031,z+.041,w+.054,.025,.074,0xb3c5a6,M.STONE,57)
  }
 }
 // Hooded wall lamp and the thin edge of the directory underneath.
 q.box(14.326,2.828,.189,.542,.192,.196,slate,M.METAL,63)
 q.box(14.326,2.723,.206,.461,.051,.127,0xffe0a7,M.GLOW,47)
 q.box(14.326,2.939,.219,.636,.066,.252,0x424443,M.METAL,63)
}
export function verge550(f,l,g){
 lip(f,g,l,-310.908,-35.149,-310.886,-31.092,.148,.056)
 hedge(f,g,l,-309.691,-34.628,-309.714,-32.611,.829,.683,.144)
 const signPost=f.sub(-310.334,-34.856,pi/2-.193)
 if(g){bollard(g,signPost,0,0,.085);return}
 const q=signPost
 q.box(0,.687,0,.09,1.118,.094,0x57432b,M.PLANK)
 q.box(0,1.051,.074,.49,.382,.079,silver,M.METAL)
 q.front(0,1.051,.118,.46,.361,0xe7e1ce,M.MATTE)
 if(!l)return
 q.front(0,1.197,.122,.416,.034,0xa43d2f,M.MATTE)
 sign(q,0,1.091,.124,.403,.067,'PRIVATE',0x793528,'Sans',632)
 sign(q,0,1.008,.124,.418,.056,'PARKING',0x793528,'Sans',632)
 const R=rng(339)
 for(let i=0;i<13;i++){
  const x=-310.513+.072*(i%3),z=-34.994+.283*i
  tuft(f,x,.159,z,.536,R.b(.292,.65),R.pick([grass,oak,0x846b43]),R)
 }
 for(let j=0;j<30;j++){
  const z=-30.316+j*.629,x=R.b(-310.796,-310.322)
  tuft(f,x,.194,z,R.b(.311,.752),R.b(.123,.431),R.pick([0x927c47,0x88833b,0x7a893e]),R)
 }
}
