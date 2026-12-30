// 640 Emerson, facing away from the street. The grill and welcome
// counter are to the right, the long marble bar and fish to the left.
// Individual fixtures and table settings follow the two aisles.
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {T} from './mesh.js'
import {sign} from './atlas.js'
import {room,counter,tablet,glass} from './display.js'
import {silver,iron,paper,bronze} from './millwork.js'
import {vessel} from './ceramic.js'
import {surface} from './tableware.js'
import {leaf,trail} from './unionCraft.js'
import {mey,meyTables,ceramics,globes,stools640} from './emersonMeyPlan.js'
import {ceramicBrush,salonPrint,blueSalon} from './emersonMeyArt.js'
import {pedestal,seatFrame,shellChair,cushion,setting,potted,vignette,barStock,serviceStack,rack,chefTools,vent,subway} from './emersonDining.js'

const W=mey.half,D=mey.depth,H=6.228
const pecan=0x996544,oak=0xbf885d,plank=0xaa7045,walnut=0x583825,ink=0x53606a,linen=0x503b3c
const marble=0xf4eee6,clay=0xb7824f,steel=0x899695,olive=0x797e54,porcelain=0xf7e5c7,brass=0xc4965f
const height=1.081
function canopy(q,l){
 // Dark rafters over the double-height room. Low walls and a ceiling
 // return enclose the smaller sitting areas at the far end.
 q.box(0,4.733,-19.872,2*W,3.009,3.876,0x544c40,M.STUCCO)
 q.box(5.93,4.689,-9.431,2.863,3.137,15.303,0x4c4c41,M.STUCCO)
 q.box(0,3.194,-18.006,2*W,.105,.173,walnut,M.MAPLE)
 for(let j=0;j<9;j++){
  let d=.714+2.102*j
  q.box(0,5.744,-d,2*W,.377,.199,0x552e20,M.MAPLE)
  if(l)q.box(0,5.568,-d,2*W,.052,.236,0x39241f,M.METAL)
 }
 if(!l)return
 for(let x=-6;x<=6;x++){
  q.box(x*1.137,6.088,-9,.126,.283,17.966,0x75402d,M.MAPLE)
  if(x%3===0)q.box(x*1.137,5.419,-9,.032,.036,17.967,iron,M.METAL)
 }
 for(let d of [2.848,17.731])q.pipe([-4.78,5.29,-d],[4.381,5.29,-d],.162,0x484543,M.METAL,.162,12)
}
function pendant(q,l,h,r,k,finish){
 // The same idea as a pierced lantern. Break the outer glazed skin into
 // bands and leave individual openings over the inner light diffuser.
 q.pole(0,0,0,h,r*.842,0xffdc9c,M.GLOW,r*.851,10)
 q.pole(0,0,h-.022,.033,r,finish,M.GLAZE,r*.926,10)
 q.pole(0,0,-.008,.017,r,finish,M.GLAZE,r,10,false)
 if(l<2){
  q.pole(0,0,.014,h*.713,r,finish,M.GLAZE,r,8,false)
  return
 }
 const N=h>.55?33:19,B=h>.55?29:9
 function point(i,j){
  const a=(i+.44*sin(j*.68+k))*TAU/N,R=r*(.942+.067*cos(pi*j/B))
  return q.p(R*cos(a),h*j/B,R*sin(a))
 }
 for(let i=0;i<N;i++)for(let j=0;j<B;j++){
  const a=i*TAU/N
  const u=cos(a*4+.374*j+k)+sin(9*a-.784*j)+.73*cos(.982*j+a)
  if(j<B-1&&j>0&&u>.359)continue
  q.b.quad(point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j),finish,M.GLAZE)
 }
}
function lamps(q,l){
 for(let [j,[u,d,y]] of ceramics.entries()){
  const f=q.sub(u,-d,0,y),c=[0x213334,0x5f392a,0x282c2e,0x4d4b38,0x224551][j%5]
  f.pole(0,0,.197,(d>18?3.23:H)-y-.191,.009,iron,M.METAL,.009,5)
  pendant(f,l,.201,.08,j,c)
  f.pole(0,0,.201,.048,.031,bronze,M.METAL,.018,7)
 }
 for(let d of globes){
  const f=q.sub(-5.113,-d)
  f.pole(0,0,2.782,H-2.762,.009,iron,M.METAL,.009,6)
  f.pole(0,0,2.769,.079,.049,bronze,M.METAL,.024,9)
  f.ball(0,2.614,0,.183,0xffe3ac,M.GLOW,.183,.183,l?14:8)
 }
}

// Hand-drawn relief. Each piece has a return to the plaster so that
// the silhouette still stands clear when seen down the length of the bar.
function fishRelief(q,l){
 const parts=[
  [[-3.94,1.297],[-2.514,1.344],[-.956,1.29],[.265,1.092],[1.294,.776],[2.426,.303],[2.653,.161],[1.966,.116],[.487,.705],[-.034,.619],[-.816,.936],[-2.29,1.046],[-3.91,.943]],
  [[-3.895,.812],[-3.226,.858],[-2.38,.829],[-1.053,.879],[-.406,.653],[-.975,.56],[-1.382,.391],[-1.764,.506],[-2.217,.422],[-2.916,.544],[-3.638,.244],[-3.863,.208]],
  [[-3.674,.109],[-3.182,.347],[-2.752,.275],[-2.129,.011],[-1.488,.141],[-1.031,.392],[-.773,.345],[-1.002,.081],[-1.541,-.226],[-2.343,-.328],[-3.318,-.212],[-3.773,-.085]],
  [[-3.635,-.351],[-2.586,-.567],[-1.561,-.456],[-.932,-.126],[-.501,.338],[-.378,.347],[-.436,-.137],[-.718,-.496],[-.197,-.982],[-1.228,-.817],[-1.888,-.689],[-2.965,-.676]],
  [[-2.789,-1.306],[-1.736,-.74],[-1.426,-.829],[-2.101,-1.081],[-1.139,-.91],[-.217,-1.069],[-.761,-1.242],[-2.17,-1.419]],
  [[-.021,.564],[.211,.661],[-.043,.038],[.179,-.446],[.755,-.759],[.561,-.169],[.77,.173],[.891,-.266],[1.167,-.526],[1.93,-.791],[2.654,-1.043],[1.047,-.95],[.103,-.846],[-.327,-.315],[-.282,.292]],
  [[1.116,-.266],[1.746,.093],[2.444,.102],[2.183,-.197],[2.568,-.791],[2.341,-.841],[1.949,-.399],[1.67,-.317],[1.497,-.533]],
  [[1.922,-1.082],[2.479,-.892],[2.74,-.609],[2.903,-.811],[2.766,-.982],[3.665,-1.291],[2.652,-1.091],[2.408,-1.197]]
 ]
 for(let [j,points] of parts.entries()){
  const z=.107+(j%3)*.015,c=tint(0xe3c8a3,1+.042*sin(2*j))
  const V=points.map(v=>new T.Vector2(...v)),p=points.map(v=>q.p(...v,z))
  for(let [a,b,i] of T.ShapeUtils.triangulateShape(V,[]))q.b.tri(p[a],p[b],p[i],c,M.EGGSHELL,[-q.v,0,q.u])
  if(l)for(let i=0;i<p.length;i++){
   const a=(i+1)%p.length
   q.b.quad(p[i],p[a],q.p(...points[a],.035),q.p(...points[i],.035),0x85583f,M.MAPLE)
  }
 }
 q.disk(1.382,.209,.135,.216,.213,0xe3c8a3,M.EGGSHELL)
 q.disk(1.416,.221,.14,.09,.115,0x4b382e,M.EGGSHELL)
 q.disk(1.371,.254,.145,.033,.03,0xe0c294,M.GLAZE)
}

function bottleRows(q,l){
 const R=rng(640)
 // Three terraces beneath the bar shelf, broken at the middle and the
 // two ends for the fruit, prep boards and tools.
 for(let x of [-2.339,-.877,1.048,2.407]){
  q.box(x,1.086,.227,1.323,.151,.318,0x63422a,M.MAPLE)
  q.box(x,1.046,.421,1.323,.085,.136,0x95623d,M.MAPLE)
  barStock(q.sub(x,.23,0,1.162),l,R,11,.118,true)
  barStock(q.sub(x,.427,0,1.089),l,R,10,.123,true)
  barStock(q.sub(x,.579,0,1.014),l,R,9,.134)
  rack(q.sub(x,.317,0,2.035),l,10)
 }
 for(let [x,n] of [[-2.911,7],[-1.614,8],[-.183,5],[1.744,9],[2.88,6]])
  barStock(q.sub(x,.241,0,2.135),l,R,n,.121)
 // Small return at the end nearest Emerson, with three additional
 // place settings and branches above the turn in the marble.
 for(let i=0;i<3;i++){
  const f=q.sub(-5.331,.692+.579*i,-pi/2,height)
  setting(f,l,linen,true)
  shellChair(q.sub(-5.603,.692+.579*i,-pi/2),l,.742)
 }
 const m=q.sub(-3.684,.342,0,1.014)
 tablet(m,0,0,0,l)
 chefTools(q.sub(3.572,.446,0,1.014),l)
 for(let i of [0,1])serviceStack(q.sub(4.028+.315*i,.448,0,1.014),l,5-i,marble,.115)
 const t=q.sub(4.758,1.436,0,height)
 t.pole(0,0,0,.253,.127,porcelain,M.STONE,.142,13)
 t.pole(0,0,.249,.013,.127,0x493421,M.SOIL,.127,11)
 for(let k=0;k<11;k++){
  const p=t.sub(0,0,k*2.39)
  const y=R.b(.417,.962),r=R.b(.028,.162)
  p.pipe([0,.211,0],[r,y,0],.008,0x416334,M.PLANK,.004,5,false)
  leaf(p.sub(r,0,0,y),R,1,R.b(.196,.332),R.b(-.172,.088))
 }
 // A small run of plates on the rear return below the fig leaves.
 t.box(.342,.023,.412,.144,.046,1.232,oak,M.MAPLE)
 serving(t.sub(.064,.522),l,0)
 serviceStack(t.sub(.213,.031),l,4,marble,.092)
}
function suspended(q,l,u,d,y,seed){
 const R=rng(seed),t=q.sub(u,-d,0,y)
 t.pole(0,0,0,.212,.119,0x4f4c36,M.GLAZE,.188,11)
 for(let j=0;j<3;j++){
  const v=t.sub(0,0,j*TAU/3)
  v.pipe([.174,.181,0],[.038,H-y-.031,0],.005,iron,M.METAL,.005,5,false)
 }
 const n=l>1?6:3
 for(let i=0;i<n;i++){
  const p=t.sub(0,0,TAU*i/n)
  trail(p.sub(.184,0,0,.19),R,1,8+((seed+7*i)%11))
  leaf(p.sub(.109,0,0,.208),R,1,.213,.091)
 }
}
function picture(q,w,h,uv){
 q.box(0,0,.062,w,h,.108,0x302827,M.METAL)
 q.front(0,0,.119,w-.046,h-.046,paper,M.SIGN,uv)
}
function bar(q,l){
 const a=q.sub(-W+.026,-11.284,-pi/2)
 a.front(0,3.144,0,13.872,6.252,ink,M.STUCCO,null,[.797,.816,.984,.942])
 fishRelief(a.sub(0,.028,0,4.236),l)
 counter(a.sub(0,.345),9.564,1.002,.682,walnut,0x615b54,M.MAPLE,0)
 // Ease each end of the service bar into an L. The top runs across
 // the joint so the stone remains continuous from the nearest table.
 const edge=[[-5.336,.413],[-5.336,1.814]]
 for(let i=1;i<=9;i++){
  const t=i*pi/18
  edge.push([-4.54-.796*cos(t),1.814+.796*sin(t)])
 }
 edge.push([4.793,2.61],[5.132,2.532],[5.331,2.246],[5.331,1.047],[4.577,1.047],[4.577,1.819],[-4.567,1.819],[-4.567,.413])
 const poly=[]
 for(let [x,z] of edge){
  const [u,,v]=a.p(x,0,z)
  poly.push(u,v)
 }
 a.b.poly([poly],a.y+height,marble,M.STONE)
 // Pull the base back beneath the overhang, continuing the recess
 // around both radii while keeping the inside work aisle unchanged.
 const base=edge.map(([x,z],j)=>j<=14?[x*.949,z-.214*Math.max(0,(z-.413)/2.197)]:[x,z])
 for(let [j,[x,z]] of edge.entries()){
  const k=(j+1)%edge.length,[X,Z]=edge[k],[u,v]=base[j],[U,V]=base[k]
  a.b.quad(a.p(x,height,z),a.p(X,height,Z),a.p(X,height-.084,Z),a.p(x,height-.084,z),marble,M.STONE)
  if(j<14)a.b.quad(a.p(x,height-.084,z),a.p(X,height-.084,Z),a.p(U,height-.084,V),a.p(u,height-.084,v),marble,M.STONE)
  // The underside tapers to a point where it meets the work aisle.
  else if(j===14)a.b.tri(a.p(x,height-.084,z),a.p(X,height-.084,Z),a.p(u,height-.084,v),marble,M.STONE)
  a.b.quad(a.p(u,height-.084,v),a.p(U,height-.084,V),a.p(U,.018,V),a.p(u,.018,v),pecan,M.MAPLE)
  if(l&&j<=12)a.pipe([x,height-.103,z],[X,height-.103,Z],.012,0xffd583,M.GLOW,.012,6,false)
 }
 a.box(0,2.084,.201,7.148,.099,.419,oak,M.MAPLE)
 a.box(0,2.068,.42,7.033,.029,.019,0xffd092,M.GLOW)
 if(!l)return
 picture(a.sub(-6.232,.022,0,2.067),.904,.796,salonPrint(3))
 suspended(q,l,-4.117,8.416,4.131,823)
 suspended(q,l,-.474,11.617,4.348,818)
 suspended(q,l,2.667,3.922,4.204,802)
 bottleRows(a,l)
 for(let j=-4;j<=4;j++)a.box(j*.841,.477,2.404,.026,.916,.044,0x855337,M.MAPLE)
 a.pipe([-4.675,.273,2.716],[4.842,.273,2.716],.021,brass,M.CHROME)
 for(let i of [-4.413,-1.956,.848,3.96])
  a.pipe([i,.273,2.372],[i,.273,2.717],.015,brass,M.CHROME,.015,7)
 for(let [i,d] of stools640.entries()){
  const f=q.sub(-4.303,-d,pi/2)
  shellChair(f,l,.742)
  setting(f.sub(0,i===0||i===12?.429:.336,0,height),l,linen,true,i!==9)
 }
 vignette(a.sub(0,0,0,height),l,-4.708,-1.814,410)
 vignette(a.sub(0,0,0,1.014),l,.071,-.376,809)
}

function walnutChair(q,l,c=olive){
 q.box(0,.374,0,.439,.059,.404,pecan,M.MAPLE)
 cushion(q,l,c,.456)
 if(!l)return
 seatFrame(q,l,.389,pecan)
 for(let s of [-1,1]){
  q.pipe([s*.179,.395,-.138],[s*.184,.751,-.171],.021,pecan,M.MAPLE,.018,7)
  q.pipe([s*.204,.402,.156],[s*.212,.648,.134],.017,pecan,M.MAPLE,.017,6)
 }
 // One continuous piece of bent oak, broad at the scapulae and
 // narrowing into a more horizontal section over each front leg.
 const N=l>1?17:9
 surface(q,l>1?8:5,N,(u,t,j)=>{
  const a=(t-.5)*4.416,v=cos(a),end=j===0||j===N?.024:1
  const h=(.033+.021*v)*end
  const r=.247+(.025-.008*v)*end*cos(TAU*u)
  return [r*sin(a),.699+.078*v+h*sin(TAU*u),-r*v,oak]
 },M.MAPLE,true,true)
}
function blueChair(p,l){
 const sky=0x40647a
 cushion(p,l,sky,.451)
 if(!l)return
 seatFrame(p,l,.409,pecan)
 surface(p,l===2?17:11,5,(u,t,j)=>{
  const edge=j===0||j===5?.766:1
  const x=.216*Math.sign(cos(TAU*u))*Math.pow(Math.abs(cos(TAU*u)),.421)*edge
  return [x,.398+.498*t,-.183-.107*t+.038*sin(TAU*u)+.991*x*x,sky]
 },M.FABRIC)
 for(let s of [-1,1])p.pipe([.176*s,.273,-.166],[.196*s,.548,-.196],.017,pecan,M.MAPLE,.026,7)
}
function supper(q,l,kind,n){
 const round=kind==='round',wide=kind==='alcove',top=.762
 pedestal(q,.712,l)
 if(round)q.pole(0,0,.703,.059,.54,plank,M.MAPLE,.537,28)
 else q.box(0,.731,0,wide?1.191:.83,.062,.792,plank,M.MAPLE)
 if(!l)return
 const count=round?3:2
 for(let j=0;j<count;j++){
  const p=q.sub(0,0,j*TAU/count)
  if(wide)blueChair(p.sub(0,-.633),l)
  else if(!(kind==='booth'&&j))walnutChair(p.sub(0,round?-.743:-.633),l)
  setting(p.sub(0,round?-.478:-.395,0,top),l,linen,true,!n||j!==1)
 }
}
function seating(q,l){
 const f=q.sub(.022,-10.27)
 f.box(0,.606,0,.306,1.134,11.937,0xcc9c65,M.MAPLE)
 f.box(.261,.453,0,.152,.878,11.723,olive,M.VINYL)
 f.box(.374,.206,0,.467,.407,11.717,walnut,M.MAPLE)
 for(let i=-3;i<=3;i++){
  let z=1.658*i
  f.box(.365,.433,z,.504,.087,1.651,0x656441,M.FABRIC)
  f.box(.331,.697,z,.081,.428,1.651,tint(olive,1+.043*cos(i)),M.VINYL)
 }
 for(let d of [4.073,16.723])oliveTree(q.sub(.036,-d),l,d)
 meyTables(q,(p,kind,n)=>supper(p,l,kind,n))
}
function oliveTree(q,l,seed){
 const R=rng(seed*38)
 q.pole(0,0,0,.563,.224,0xaf8b67,M.STONE,.316,14)
 q.pole(0,0,.523,.066,.313,iron,M.METAL,.32,14)
 q.pole(0,0,.582,.011,.294,0x443427,M.SOIL,.294,14)
 q.pipe([0,.574,0],[.034,1.074,0],.035,0x705942,M.PLANK,.02,7)
 for(let s of [-1,1])for(let k of [-1,1])q.box(s*.203,.188,k*.203,.046,.363,.049,pecan,M.MAPLE)
 const n=l===2?9:5
 for(let j=0;j<n;j++){
  const p=q.sub(0,0,2.398*j),x=R.b(.193,.403),y=R.b(1.439,2.119)
  p.pipe([0,.721,0],[x,y,0],.014,0x795e3b,M.PLANK,.004,5,false)
  for(let k=0;k<(l===2?4:3);k++){
   const t=.306+.212*k,v=p.sub(x*t,0,(k%2?1:-1)*R.b(.617,1.581),.721+t*(y-.721))
   const dx=R.b(.09,.236),dy=R.b(.133,.369)
   v.pipe([0,0,0],[dx,dy,0],.006,0x7d7043,M.PLANK,.002,4,false)
   for(let m=0;m<(l?7:3);m++){
    const r=.216+m*.128,a=v.sub(r*dx,0,(m%2?1:-1)*R.b(.354,1.387),r*dy)
    const w=R.b(.037,.112),h=R.b(.024,.106)
    const p0=a.p(0,0,0),p1=a.p(w*.471,h*.536,.015),p2=a.p(w,h,0),p3=a.p(w*.488,h*.458,-.014)
    const c=R.pick([0x859352,0x9e9d61,0x758441,0x446639,0x6d8538])
    a.b.tri(p0,p1,p2,c,M.MATTE)
    a.b.tri(p2,p3,p0,tint(c,.913),M.MATTE)
   }
  }
 }
}

function welcome(q,l){
 const f=q.sub(4.684,-1.971)
 counter(f,1.777,1.073,.749,0x473933,0x535957,M.STONE,0)
 f.front(0,.538,.381,1.688,.902,paper,M.SIGN,ceramicBrush())
 f.pole(-.652,.153,1.074,.07,.152,clay,M.MAPLE,.163,12)
 pendant(f.sub(-.652,.153,0,1.146),l,.694,.146,7,0x263e41)
 if(!l)return
 const R=rng(643)
 tablet(f,.044,-.117,1.078,l)
 const pot=f.sub(.615,.017,0,1.073)
 pot.pole(0,0,.002,.193,.088,bronze,M.STONE,.127,12)
 for(let i=0;i<12;i++)leaf(pot.sub(0,0,i*2.391,.183),R,1,R.b(.235,.425),R.b(-.163,.274))
 potted(q.sub(6.752,-1.986),l,552)
}
function catchOfDay(q,l){
 const f=q.sub(5.635,-3.137)
 counter(f,3.027,.938,.821,ink,0xc5bfb6,M.STONE,0)
 f.box(0,.973,.012,3.079,.076,.816,0xdce5de,M.STONE)
 f.box(0,.986,.414,3.088,.115,.037,steel,M.CHROME)
 for(let s of [-1,1])f.box(1.524*s,1.09,0,.054,.293,.846,steel,M.CHROME)
 if(!l)return
 // Fish on crushed ice. The head, tail, gill and eye are separate,
 // with the shallow front guard kept clear of the host station.
 const r=rng(530)
 for(let i=0;i<(l>1?315:92);i++){
  const p=f.sub(r.b(-1.436,1.436),r.b(-.35,.352),r()*pi)
  p.box(0,1.026,0,r.b(.031,.104),r.b(.047,.086),r.b(.029,.097),r.pick([0xece5d4,0xd4dbd0,0xbacbcc,paper]),M.GLAZE)
 }
 const silhouette=[[-.217,.162],[-.137,.51],[-.062,.819],[.026,1],[.086,.947],[.137,.769],[.196,.479],[.222,.073]]
 for(let i=-3;i<=3;i++){
  const v=f.sub(i*.413,r.b(.002,.071),i%2?.945:1.328,1.082)
  surface(v,l>1?14:8,silhouette.length-1,(u,t,j)=>{
   const a=u*TAU,[x,k]=silhouette[j]
   const c=sin(a)>.27?0xd7cfb5:j>4?0xb0b5a9:sin(a)<-.39?0x587273:0xa7b6ae
   return [x,.047*cos(a)*k,.075*sin(a)*k,tint(c,.977+.063*sin(11*a))]
  },M.CHROME,true,true)
  for(let s of [-1,1]){
   v.b.tri(v.p(-.183,.004,0),v.p(-.263,.015,0),v.p(-.293,.013,s*.072),0x647473,M.METAL,[0,1,0])
   v.b.tri(v.p(.036,.042,0),v.p(-.081,.041,.032*s),v.p(.046,.038,.056*s),0x8e8771,M.METAL,[0,1,0])
   v.ball(.159,.027*s,-.014,.014,0xdcdab9,M.GLAZE,.011,.013,7)
   v.ball(.159,.033*s,-.014,.008,iron,M.GLAZE,.007,.009,6)
  }
  v.pipe([.117,.022,-.051],[.113,.043,.017],.004,0x667673,M.METAL,.005,5,false)
 }
 glass(f,0,3.013,1.019,1.26,.438,.139)
}
// Steel hearth with a refractory floor, a hot left sidewall behind
// sloping iron bars and flatbread coming out on a wooden-handled peel.
function stoneHearth(p,l){
 p.box(0,1.164,.639,1.854,.278,1.195,0x343636,M.METAL)
 p.box(0,1.306,.713,1.766,.049,1.359,0xe5b881,M.STONE)
 p.box(0,1.653,.08,1.73,.667,.071,0xc27e44,M.STONE)
 p.box(0,2.024,.605,1.873,.421,1.142,0x3a3c38,M.METAL)
 p.box(0,1.836,.651,1.63,.046,1.058,0xb47959,M.STONE)
 for(let s of [-1,1]){
  p.box(s*.864,1.558,.618,.132,.513,1.116,0x404343,M.METAL)
  p.box(s*.727,1.586,.637,.025,.439,.941,s>0?0xb96a32:0xffc37b,s>0?M.STONE:M.GLOW)
  p.beam([s*.642,1.827,1.093],[s*.839,1.583,1.093],.098,.181,iron,M.METAL)
  p.box(s*.69,1.18,1.254,.281,.106,.027,steel,M.METAL)
  for(let j of [-1,1])p.disk(s*.692+j*.071,1.182,1.275,.031,.031,iron,M.METAL,8)
 }
 for(let i=0;i<10;i++)p.pipe([-.606,1.343,.213+i*.097],[-.721,1.792,.2+i*.097],.009,iron,M.METAL,.009,5,false)
 p.pipe([-.639,1.537,.181],[-.639,1.537,1.106],.009,iron,M.METAL,.009,5,false)
 p.box(0,1.938,1.183,.716,.061,.033,0x675e57,M.METAL)
 const f=p.sub(-.031,1.093,.339,1.334)
 f.box(0,.007,0,.389,.014,.363,silver,M.CHROME)
 f.pipe([0,.004,.103],[0,.083,.943],.015,silver,M.CHROME,.017,8)
 f.pipe([0,.077,.769],[0,.109,1.154],.024,oak,M.MAPLE,.028,9)
 const R=rng(326)
 const prof=[[.84,0],[.987,.009],[1,.03],[.91,.052],[.63,.058],[.28,.04],[.006,.035]]
 surface(f,l>1?23:13,prof.length-1,(u,t,j)=>{
  const a=u*TAU,[r,h]=prof[j],k=r*(.146+.013*sin(a*4)+.01*cos(8*a))
  return [k*cos(a),.015+h+j*.0017*sin(9*a),k*sin(a),tint(0xe3b377,R.b(.764,1.07))]
 },M.MATTE)
 if(l===2)for(let j=0;j<34;j++){
  const angle=R.b(0,TAU),r=R.b(.012,.117)
  f.ball(r*cos(angle),.048+r*.117,r*sin(angle),R.b(.009,.023),R.pick([0xa35328,0x934424,0x713419]),M.MATTE,.017,.015,6)
 }
}
function charcoal(q,l){
 // Open mangal. Low coals are visible below the grate at walking
 // height. The flat skewer handles face out over the steel lip.
 q.box(0,1.482,.141,2.613,.866,.132,0x45433f,M.METAL)
 q.box(0,1.094,.722,2.645,.129,.984,iron,M.METAL)
 for(let s of [-1,1])q.box(1.287*s,1.317,.698,.065,.536,.989,steel,M.CHROME)
 const R=rng(454)
 for(let k=-11;k<=11;k++){
  const p=q.sub(k*.108,.978)
  p.box(0,1.181,0,.091,.037,.39,R.pick([0xa94124,0xbe532e,0x703d32,0x993825]),k%4?M.GLOW:M.STONE)
  p.pipe([0,1.237,-.738],[0,1.237,.226],.012,iron,M.METAL,.012,6,false)
  if(k%3===0)continue
  p.box(0,1.284,.006,.013,.011,.802,silver,M.CHROME)
  p.box(0,1.28,.418,.028,.025,.198,walnut,M.MAPLE)
  if(l===2)for(let j=-3;j<=2;j++)p.ball(0,1.284,.092*j,.043,R.pick([0xa4572c,0x843520,0x904621,0x6e712f]),M.MATTE,.03,.042,6)
 }
 q.pipe([-1.27,1.252,1.204],[1.27,1.252,1.204],.018,steel,M.CHROME,.018,7)
}
function serving(q,l,j){
 // The dark footed dishes present the light purées. Keep the tentacle
 // arched above its bed and the folds of mantı out of the yoghurt.
 const blue=j===0?0x206576:0x2a4045
 vessel(q,0,0,0,.264,.05,.264,blue,M.GLAZE,[[.432,0],[.695,.281],[.959,.747],[1,1],[.957,1],[.899,.702],[.523,.323],[.06,.256]],l===2?19:9)
 q.pole(0,0,.017,.009,.107,j===0?0xdfc78b:porcelain,M.GLAZE,.106,14)
 if(j===0){
  let u=[.083,.071,-.068],r=.009
  for(let i=0;i<12;i++){
   const t=i/11,a=-.659+t*2.917,v=[.089*cos(a),.052+t*.019+.027*sin(4*a),.079*sin(a)]
   const b=.006+t*.021
   q.pipe(u,v,r,i%2?0xa1432e:0x984336,M.MATTE,b,8,false)
   if(l===2)q.ball(v[0],v[1]+b,v[2],.006,0xe2a178,M.GLAZE,.004,.005,5)
   u=v;r=b
  }
  q.ball(-.044,.046,-.051,.034,0xf3efca,M.MATTE,.022,.029,7)
 }else{
  for(let i=0;i<6;i++){
   const v=q.sub(.066*cos(1.047*i),.059*sin(1.047*i),i*.746)
   v.pole(0,0,.022,.046,.034,0xd1af77,M.MATTE,.013,8)
   v.pole(0,0,.062,.012,.012,0xe2c793,M.MATTE,.021,6)
  }
  q.pole(0,0,.027,.007,.037,0xb85226,M.GLAZE,.033,9)
 }
 for(let i=0;i<4;i++)q.ball(.021*cos(i*2.39),.043+i*.006,-.023,.009,0x407d38,M.MATTE,.022,.006,5)
}
function grill(q,l){
 const f=q.sub(W-.029,-10.248,pi/2)
 counter(f.sub(0,2.908),13.157,1.183,1.145,0x785640,0xe0d6c4,M.MAPLE,0)
 counter(f.sub(0,.519),13.152,1.029,.971,steel,silver,M.METAL,0)
 f.box(0,2.712,.659,13.48,.918,1.349,0x555953,M.METAL)
 f.box(0,2.318,1.331,13.283,.046,.065,0xffe7ad,M.GLOW)
 if(!l)return
 f.front(0,1.639,.014,13.45,1.236,0xd9d4be,subway)
 stoneHearth(f.sub(1.831,0),l)
 charcoal(f.sub(-.688,0),l)
 for(let i=-3;i<=3;i++){
  const p=f.sub(1.831*i,0)
  for(let s of [-1,1]){
   vent(p.sub(.454*s,1.345,0,2.532),l,.889)
   p.box(.453*s,.531,.993,.882,.746,.038,0x8e9088,M.METAL)
   p.box(.451*s,.787,1.039,.257,.026,.044,steel,M.CHROME)
   p.box(.451*s,.544,3.499,.873,.957,.037,tint(0x754d36,1+.061*sin(i*3+s)),M.MAPLE)
   p.box(.451*s,.125,3.523,.853,.037,.029,walnut,M.MAPLE)
  }
  p.pole(.889,3.007,1.195,1.967,.019,bronze,M.CHROME)
  p.box(0,1.723,2.773,1.826,.053,.434,0x8f958e,M.CHROME)
  p.box(0,1.687,2.971,1.818,.014,.019,0xffde99,M.GLOW)
  p.box(0,1.404,2.722,1.825,.041,.354,steel,M.METAL)
  for(let k=-2;k<=2;k++){
   const c=(k+i*2)%3?marble:0x506871
   if(k===1||k===2&&i%2===1)serviceStack(p.sub(.34*k,2.735,0,1.751),l,3,c,.117)
   else vessel(p,.34*k,1.751,2.754,.209,.109,.209,c,M.GLAZE,[[.533,0],[.86,.349],[1,1],[.933,1],[.571,.249]],9)
   if((i+k)%3)serviceStack(p.sub(.34*k,2.714,0,1.425),l,3+(i+k)%2,c,.106)
   if(Math.abs(i)>=2)serviceStack(p.sub(k*.335,.487,0,1.041),l,k%2?3:5,c,.129)
  }
  if(i===2||i===-2)chefTools(p.sub(.342,.811,0,1.041),l)
  if(i===2||i===0||i===-3){
   serving(p.sub(-.174,3.21,.452,1.195),l,0)
   serving(p.sub(.214,3.237,.849,1.195),l,1)
  }else if(i!==-1){
   serviceStack(p.sub(-.586,3.132,0,1.195),l,3,marble,.134)
   chefTools(p.sub(-.133,3.196,0,1.195),l)
  }
 }
}
function alcoves(q,l){
 const f=q.sub(0,-21.774)
 f.front(0,1.689,0,W*2,3.237,ink,M.STUCCO)
 for(let u of [-4.377,-1.342,1.347,3.916])f.box(u,1.583,.52,.137,3.157,1.043,0x3c3c38,M.STUCCO)
 for(let x of [-5.714,-2.858,.08,5.581]){
  f.box(x,.262,.266,2.471,.492,.554,0x374b57,M.VINYL)
  f.box(x,.81,.172,2.47,.669,.32,0x41617b,M.FABRIC)
  f.box(x,1.171,.173,2.49,.082,.341,pecan,M.MAPLE)
 }
 f.box(2.645,1.353,.486,2.446,2.704,.287,walnut,M.MAPLE)
 if(!l)return
 for(let s of [-1,1]){
  const p=f.sub(2.645+s*.501,.651)
  p.box(0,1.319,0,.977,2.613,.113,0x332b22,M.MAPLE)
  for(let i=-3;i<=3;i++)p.box(.119*i,1.319,.063,.04,2.589,.031,0x462c20,M.PLANK)
  p.pole(-s*.137,.157,.804,.684,.022,brass,M.CHROME)
 }
 sign(f,2.645,2.928,.039,1.42,.161,'JAZZ CLUB',0xd6b973,'Sans',445,16)
 picture(f.sub(-5.718,.016,0,1.914),.628,1.074,blueSalon(2))
 picture(f.sub(-2.84,.016,0,1.813),.626,.847,blueSalon(0))
 picture(f.sub(.089,.016,0,1.996),.72,.491,blueSalon(1))
 for(let s of [-1,1]){
  const side=q.sub(s*(W-.014),-19.241,s*pi/2)
  picture(side.sub(-.567,.022,0,1.883),.541,.769,blueSalon(s===1?0:2))
  picture(side.sub(.79,.022,0,2.041),.664,.508,blueSalon(1))
 }
}
function drapery(q,l){
 // Gathered panels hang against the window stiles. Leave sightlines
 // through each bay as well as the whole width of the double doors.
 if(!l)return
 q.pipe([-W+.066,5.152,-.156],[1.469,5.152,-.156],.016,walnut,M.METAL)
 for(let [x,w] of [[-6.972,.514],[-4.47,.441],[-.647,.665],[.621,.553]]){
  const p=q.sub(x,-.191)
  surface(p,l===2?32:17,6,(u,t)=>{
   const a=TAU*6*u+.567*t+.227*sin(u*6.5)
   const z=.057*sin(a)+.012*cos(4*t)
   return [(u-.5)*w*(1.061-.14*t),.077+5.079*t+.027*sin(a)*(1-t),z,0xe4d8c6,.937+.061*sin(a)]
  },M.FABRIC,false,true)
 }
}

export function meyRoom(q,l){
 room(q,2*W,H,D,0x756f62,0xb88e65,0x603a2a,0)
 q.flat(0,.004,-D/2,2*W,D,0xd5ae83,M.STRIP_OAK)
 canopy(q,l)
 drapery(q,l)
 lamps(q,l)
 bar(q,l)
 welcome(q,l)
 catchOfDay(q,l)
 grill(q,l)
 seating(q,l)
 alcoves(q,l)
}
