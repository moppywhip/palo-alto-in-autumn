// The low canopy runs across two glazed dining bays. Lidar picks it up
// over the pavement ahead of the upper windows and again along the lane.
import {M,pi,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {ring} from './willowApproachCraft.js'
import {cal,italianWest as x,italianEast as X} from './calBirchPlan.js'
import {site,panel,edge,sash,room,conduit,serviceDoor,ventilator,dark,ink,metal,paper,blade} from './calBirchJoinery.js'
import {parkingSouth,southLot} from './calBirchLots.js'
import {seatPlan,italian} from './calBirchSeats.js'

const z=14.473,Z=45.409,depth=Z-z,w=X-x,head=7.838
const linen=0xdcc7a2,reveal=0x89704b,white=0xe7dfc9,ox=0x6b2521
const brown=0x422c25,bronze=0x453a34,slate=0x474441,seat=0x304967
const floorPlan=[x,z,X,z,X,44.162,76.908,Z,x,Z]
function walls(g,f){
 g.poly(ring(f,floorPlan))
 parkingSouth(g,f,0)
 seatPlan(f,0,g,italian)
 const q=f.sub(X,z,pi)
 g.rect(q,1.737,.322,1.35,.582,.035)
 g.rect(q,7.357,.199,.369,.472,.038)
 for(let [a,A]of windbreaks)g.rect(q,(a+A)/2,3.135,A-a,.106,.032)
}

function upper(q,l,W,n,back=false){
 const pitch=W/n,h=4.883,H=6.478,span=pitch*(back?.648:.754)
 panel(q,0,W,3.142,head,0,linen)
 for(let k=0;k<n;k++){
  const u=pitch*(k+.5),p=q.sub(u,.032)
  p.box(0,(h+H)/2,0,span+.128,H-h+.136,.084,bronze,M.METAL,61)
  p.front(0,(h+H)/2,.046,span,H-h,k%2?0x4e7088:0x597991,M.WINDOW)
  p.box(0,h-.061,.055,span+.177,.067,.183,0x93775b,M.METAL,61)
  if(!l)continue
  for(let s of [-1,1])p.box(s*span/6,(h+H)/2,.067,.049,H-h+.04,.061,slate,M.METAL,13)
  p.box(0,H+.097,.024,span+.167,.069,.09,0xc6af92,M.STUCCO,61)
 }
 // Recessed joints in the cladding, including one that terminates in each reveal.
 for(let i=0;i<5;i++){
  const y=h+(i-2)*.819
  if(i===3){
   for(let j=0;j<=n;j++){
    let a=Math.max(0,j*pitch-(pitch-span-.13)*.5),b=W-Math.max(0,W-j*pitch-(pitch-span-.13)*.5)
    panel(q,a,b,y-.018,y+.014,.013,reveal)
   }
  }else q.front(W/2,y,.011,W,.027,reveal)
 }
 q.box(W/2,head+(n>4?.014:.002),-.107,W,.114,.282,0x88725b,M.TIN,49)
}
function bar(q,l){
 if(!l)return
 const walnut=0x7e5135
 room(q,l,2.133,14.807,3.18,8.53,0xece5d4,0xb19468,M.STRIP_OAK)
 q.front(8.469,1.719,-8.522,12.589,3.013,white,M.BRICK)
 q.box(6.028,.668,-5.964,5.839,1.023,1.047,walnut,M.VERTICAL_SIDING,31)
 q.box(6.029,1.218,-5.939,6.021,.097,1.24,white,M.STONE)
 q.box(5.913,1.496,-8.121,5.269,2.673,.719,0x5b3723,M.PLANK,61)
 for(let j=0;j<4;j++){
  const y=.804+j*.483
  q.box(5.923,y,-7.673,5.286,.053,.207,walnut,M.PLANK,61)
  for(let k=0;k<18;k++){
   const u=3.5+.286*k
   q.box(u,y+.186,-7.756,.219,.216,.371,0x33241c,M.PLANK,61)
   q.disk(u,y+.186,-7.561,.066,.066,[0x384130,0x37352b,0x493032][(k+j)%3],M.MATTE,7)
   if(l===2)q.disk(u,y+.186,-7.559,.031,.031,k%3?0x382c1c:ox,M.METAL,7)
  }
 }
 for(let i=0;i<6;i++){
  const a=3.601+i*.977
  q.pole(a,-4.897,.15,.737,.048,bronze,M.METAL,.049,7)
  q.pole(a,-4.897,.84,.108,.229,seat,M.FABRIC,.207,10)
  q.box(a,1.066,-4.683,.381,.361,.084,seat,M.FABRIC,31)
 }
 for(let k=0;k<4;k++){
  const a=9.453+2.484*(k%2),b=k>1?-4.762:-1.728
  q.pole(a,b,.149,.712,.069,dark,M.METAL,.073,7)
  q.box(a,.898,b,1.141,.094,.867,0xac7147,M.PLANK)
  for(let s of [-1,1]){
   const chair=q.sub(a,b+.697*s,s>0?pi:0)
   chair.box(0,.602,0,.471,.117,.477,seat,M.FABRIC,31)
   chair.box(0,.946,-.188,.473,.631,.127,seat,M.FABRIC)
   for(let dx of [-.171,.171])chair.box(dx,.35,0,.056,.421,.331,brown,M.PLANK,15)
   q.front(a,1.096,b+.321*s,.118,.211,0xe7dfc6,M.GLASS)
   q.box(a+.241,.973,b+.246*s,.201,.041,.153,slate,M.FABRIC,31)
  }
 }
 for(let i=0;i<7;i++){
  const a=3.642+1.613*i,b=i<4?-5.701:-1.772,y=i%2?2.068:2.229
  q.pole(a,b,y,3.195-y,.011,ink,M.METAL,.011,5)
  q.pole(a,b,y-.111,.132,.103,0x956338,M.METAL,.056,8)
  q.pole(a,b,y-.174,.082,.065,0xffcf8a,M.GLOW,.059,8)
 }
}
const windbreaks=[[2.346,4.252],[10.234,14.973]]
function front(q,l){
 panel(q,0,w,2.582,3.142,0,linen)
 for(let [a,A]of [[0,2.304],[7.172,7.551],[14.644,15.345],[16.609,w]]){
  q.box((a+A)*.5,1.338,-.076,A-a,2.664,.154,linen,M.STUCCO,a===0?5:A===w?9:13)
 }
 const p=q.sub(0,-.106)
 const opt={head:2.632,transom:0,sill:.525,width:.058,frame:bronze,coating:.323,fill:brown,skirt:M.PLANK}
 sash(p,l,[2.334,3.635,4.911,6.004,7.138],{...opt,doors:[1],lock:-1})
 sash(p,l,[7.587,8.987,10.33,11.747,13.222,14.617],opt)
 sash(p,l,[15.37,16.593],{...opt,doors:[0],num:345,transom:2.287,blind:0x524b3a})
 bar(p,l)
 for(let [a,A]of [[2.357,7.128],[7.605,14.583]]){
  panel(p,a,A,1.162,1.229,.031,ox,M.METAL)
  if(l)panel(p,a,A,1.192,1.201,.035,0xc29160,M.METAL)
 }
 sign(p,4.281,2.315,.057,.796,.292,'341',paper,'Sans',630,2)
 q.box(7.36,1.442,.185,.385,2.729,.44,0xc1a786,M.STUCCO,13)
 // Broad blade over the heated tables and a narrower soffit beyond it.
 q.box(w*.5,2.774,1.511,w-.027,.201,3.582,bronze,M.METAL,61)
 q.box(w*.5,2.672,1.486,w-.159,.035,3.319,0x8d7458,M.PLANK,32)
 q.box(w*.5,2.872,3.296,w,.428,.132,slate,M.METAL,61)
 q.box(w*.5,3.116,.014,w-.086,.549,.34,bronze,M.METAL,61)
 blade(q,l,6.683,2.881,3.419,1.819,.295,'iTalico',paper,'Serif',true,670,0)
 sign(q,10.122,2.875,3.369,3.827,.163,'CUCINA ITALIANA   •   WINE BAR',0xe4d3b6,'Sans',540,2)
 q.front(15.977,2.878,3.366,1.228,.331,0x332f2c,M.METAL)
 sign(q,15.981,2.886,3.371,.962,.151,'345  OFFICE',paper,'Sans',660,2)
 for(let [a,A]of windbreaks){
  q.box((a+A)/2,.479,3.135,A-a,.674,.104,brown,M.VERTICAL_SIDING,31)
  q.box((a+A)/2,.826,3.135,A-a+.082,.055,.145,slate,M.METAL,31)
  if(l){
   q.front((a+A)/2,1.137,3.134,A-a,.614,0x9e9b94,M.GLASS)
   for(let k of [a,A])q.box(k,.795,3.157,.046,1.327,.073,slate,M.METAL,31)
  }
 }
 if(l){
  for(let i=0;i<10;i++)q.pole(.797+i*1.705,1.393,2.619,.048,.072,0xffcc86,M.GLOW,.074,7)
  for(let u of [3.351,10.97,13.642]){
   q.box(u,2.539,2.097,1.527,.146,.293,ink,M.METAL,31)
   q.box(u,2.446,2.108,1.403,.042,.213,0x9a5430,M.METAL,32)
  }
  q.box(8.027,1.546,.065,.543,.754,.111,bronze,M.METAL,61)
  q.front(8.025,1.551,.127,.482,.62,white)
  sign(q,8.026,1.765,.129,.367,.081,'MENU',ink,'Serif',600,3)
  for(let j=0;j<7;j++)q.front(8.026,1.645-.047*j,.132,j%3?.317:.22,.009,brown)
 }
 // Backflow cover and chained pipe stand on the blank end panel.
 q.box(1.472,.83,.343,.856,.361,.483,0x43665c,M.METAL,31)
 for(let a of [.994,1.914]){
  q.pole(a,.36,.132,.683,.067,0xc7bca1,M.METAL,.068,7)
  q.pipe([a,.801,.36],[1.437,.801,.36],.056,0xc7bca1,M.METAL,.053,8,false)
 }
 q.disk(.739,2.216,.037,.094,.094,ox,M.METAL,10)
}
function draw(b,r,l){
 const f=cal(b),q=f.sub(X,z,pi),lane=f.sub(x,z,pi/2),rear=f.sub(x,Z),e=f.sub(X,44.162,-pi/2)
 parkingSouth(null,f,l)
 seatPlan(f,l,null,italian)
 front(q,l)
 upper(q,l,w,4)
 panel(lane,0,depth,.037,3.142,0,0xcdb79a)
 upper(lane,l,depth,8,true)
 panel(e,0,44.162-z,.042,head,0,0xbca88c)
 edge(f,76.908,Z,X,44.162,.028,head,0xceb79c)
 panel(rear,0,76.908-x,.033,3.142,0,0xcebb98)
 upper(rear,l,76.908-x,4,true)
 serviceDoor(rear,l,3.132,.144,1.214,2.357,bronze,true)
 conduit(rear,l,11.075,1.189,3.025)
 for(let [u,v]of [[4.338,2.122],[9.812,2.194],[22.517,2.079],[26.926,2.086]]){
  lane.box(u,v,.039,2.018,1.543,.116,slate,M.METAL,61)
  lane.front(u,v,.104,1.898,1.427,0x5c6057,M.WINDOW)
  lane.box(u,v,.115,.066,1.416,.053,bronze,M.METAL,13)
 }
 serviceDoor(lane,l,15.313,.144,1.033,2.347,bronze)
 // The blue flower on the lane at the entrance is a fresh rosette.
 if(l){
  for(let k=0;k<9;k++){
   const a=2*pi*k/9
   lane.disk(1.721+.387*cos(a),1.494+.381*sin(a),.019+.001*k,.259,.259,k%2?0x42646b:0x304154,M.STUCCO,10)
  }
  lane.disk(1.721,1.494,.033,.213,.213,0xd69646,M.STUCCO,11)
 }
 const a=f.p(x,7.338,z),c=f.p(76.908,7.738,Z),d=f.p(X,7.779,44.162)
 f.b.quad(a,f.p(x,7.412,Z),c,d,0xb3a894,M.TIN)
 f.b.tri(a,d,f.p(X,7.732,z),0xb3a894,M.TIN)
 for(let [a,v,h]of [[66.347,23.773,.852],[73.819,23.216,.716],[74.146,29.536,.797],[73.869,33.396,.776],[69.19,37.695,.719],[65.43,37.014,.822]]){
  ventilator(f,l,a,7.305+(a-x)*.023,v,1.575,1.411,h)
 }
}
export const trattoria={...site(59732,draw,walls,southLot.grade,southLot.extent),extra:southLot.add}
