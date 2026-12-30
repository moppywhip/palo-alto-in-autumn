// Meze Kebab, 632 Emerson. The main opening through the painted steel
// trusses runs from the dining room toward the rotisseries. The narrow
// red posts frame a standing-height table between the two aisles.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {iron,silver,paper,bronze} from './millwork.js'
import {room,counter,tablet,glass} from './display.js'
import {rocks} from './stemware.js'
import {vessel} from './ceramic.js'
import {surface} from './tableware.js'
import {trail} from './unionCraft.js'
import {kebab,kebabTables,redWall,redPosts,booth632,redLamps,smallTables,serviceCart,shared,blueBar} from './emersonMeyPlan.js'
import {mosaic,kilim,rug,salonPrint,blueSalon} from './emersonMeyArt.js'
import {pedestal,potted,setting,shellChair,seatFrame,tableLamp,vignette,barStock,serviceStack,rack,chefTools,vent,subway} from './emersonDining.js'

const brass=0xd39a4e,red=0xb61d24,walnut=0x74412c,maple=0xbb8052,honey=0xd29455,cream=0xece4d5,seal=0x282420,oxblood=0x562823
const H=6.228,W=kebab.half,D=kebab.depth,high=1.066
const steelGrey=0x8f8d83
function tile(q,l){
 const uv=mosaic(),w=W/12,d=D/40
 // The patterned tile continues across the threshold and under the rugs.
 for(let j=0;j<(l?34:10);j++)for(let i=0;i<24;i++)
  q.flat((i-11.5)*w,.004,-(j+.5)*d,w,d,0xfff7ee,M.SIGN,uv)
 if(!l)return
 for(let [i,z] of smallTables.entries()){
  const p=q.sub(-1.96,-z-.035,i%3===0?-.028:.017)
  p.box(0,.008,0,1.866,.008,2.157,0x997562,M.FABRIC)
  p.flat(0,.015,0,1.842,2.135,0xfdf6f0,M.SIGN,rug(i%2))
  if(l===2)for(let k=-20;k<=20;k++)for(let s of [-1,1]){
   const x=k*.043
   p.flat(x,.011,s*1.082,.027,.055+.017*sin(k*1.79),0xba9781,M.FABRIC)
  }
 }
}

function roof(q,l){
 const bone=0xe7ddcc,plaster=0xd4c5af
 // The lowered soffits leave one long slot beneath the original rafters.
 q.box(3.622,4.907,-D/2,3.378,2.519,D-.058,0x988166,M.STUCCO)
 q.box(-4.571,5.172,-D/2,1.449,1.966,D-.06,0xae967b,M.STUCCO)
 q.box(-1.014,5.467,-16.192,5.922,1.607,3.211,0x525453,M.STUCCO)
 for(let d of redPosts)q.box(.139,3.12,-d,.187,6.238,.193,red,M.METAL)
 if(!l)return
 const a=q.sub(-.926,-7.314)
 for(let i=-4;i<=4;i++)a.box(i*.673,6.144,0,.101,.154,14.496,0xb5aa97,M.PLANK)
 for(let j=0;j<9;j++){
  const f=a.sub(0,6.937-1.672*j)
  f.box(0,5.111,0,6.441,.098,.082,plaster,M.METAL)
  f.box(0,6.002,0,6.441,.128,.139,bone,M.METAL)
  for(let k=-3;k<=2;k++){
   f.beam([k,5.123,0],[k+.5,5.987,0],.054,.052,bone,M.METAL)
   f.beam([k+.5,5.987,0],[k+1,5.123,0],.054,.052,bone,M.METAL)
  }
 }
 q.pipe([-3.379,4.626,-.078],[-3.379,4.626,-14.83],.205,bone,M.METAL,.205,14)
 for(let j=0;j<5;j++){
  const d=1.671+2.761*j
  const f=q.sub(-3.379,-d)
  f.pipe([0,4.626,0],[.317,4.511,0],.168,bone,M.METAL,.139,10)
  f.pole(.317,0,4.116,.406,.146,bone,M.METAL,.145,10)
  f.pole(.317,0,4.064,.068,.261,plaster,M.METAL,.147,14)
  f.pole(.317,0,4.047,.026,.207,0x625744,M.METAL,.212,14)
  f.pole(.317,0,4.031,.028,.148,bone,M.METAL,.146,14)
  f.pole(.317,0,4.026,.006,.097,0x887764,M.METAL,.096,11)
  q.pole(2.343,-d,3.626,.033,.098,cream,M.METAL,.098,12)
  q.pole(2.343,-d,3.616,.016,.074,0xffe2b3,M.GLOW,.075,10)
 }
 // Three hammered shades over the raised communal table.
 for(let [i,d] of [6.359,8.989,11.623].entries()){
  const f=q.sub(.139,-d)
  f.pole(0,0,2.706,H-2.706,.007,iron,M.METAL,.007,5)
  f.pole(0,0,2.695,.116,.034,bronze,M.METAL)
  f.pole(0,0,2.356,.018,.383,0xffc782,M.GLOW,.373,14)
  const c=i===1?brass:0x303032
  vessel(f,0,2.368,0,.779,.383,.779,c,M.METAL,[[1,0],[.997,.08],[.952,.31],[.823,.556],[.602,.802],[.328,.942],[.06,1]],l===2?19:11)
 }
}

function backChair(p,l){
 const c=0x955f3d
 p.box(0,.419,0,.423,.057,.392,c,M.MAPLE)
 if(!l)return
 seatFrame(p,l,.401,c)
 for(let s of [-1,1]){
  p.beam([.187*s,.428,-.163],[.208*s,.888,-.247],.031,.029,c,M.MAPLE)
  p.beam([.173*s,.472,-.184],[-.173*s,.827,-.238],.026,.019,walnut,M.MAPLE)
 }
 p.box(0,.871,-.242,.468,.068,.039,c,M.MAPLE)
 p.box(0,.462,-.165,.373,.033,.028,walnut,M.MAPLE)
 if(l===2)p.disk(0,.656,-.192,.014,.014,brass,M.CHROME,7)
}
function mezeTable(p,l,booth,n,i){
 const w=booth?1.271:.803
 pedestal(p,.723,l)
 p.box(0,.731,0,w,.052,.771,i%2?0xa96937:0x99562e,M.MAPLE)
 if(!l)return
 // Narrow boards show through the polished top.
 if(l===2)for(let k=-2;k<=2;k++)
  p.flat(0,.7584,.151*k,w-.017,.149,tint(0xad6a37,1+sin(i+k)*.167),M.MAPLE)
 for(let s of [-1,1]){
  const seat=p.sub(0,s*.618,s>0?pi:0)
  if(!booth)backChair(seat,l)
  else if(s===-1)for(let u of [-.308,.308])shellChair(seat.sub(u,0),l)
  for(let u of booth?[-.308,.308]:[0])setting(seat.sub(u,.232,0,.759),l,paper,false,!n||i%3===2)
 }
 tableLamp(p.sub(booth?0:-.316,0,0,.759),l)
}
function redGallery(q,l){
 const wall=q.sub(-W+.02,0,-pi/2)
 wall.front(7.39,2.394,0,14.791,3.629,red,M.STUCCO,null,[.71,.72,.97,.94])
 wall.box(7.213,.542,.098,12.773,1.08,.194,oxblood,M.VINYL)
 wall.box(7.204,.205,.334,12.762,.386,.679,seal,M.PLANK)
 wall.box(7.202,.427,.345,12.774,.112,.696,oxblood,M.VINYL)
 if(!l)return
 // A narrow mirror hangs against the red paint nearest the window.
 wall.arch(.655,.883,.092,.606,1.73,brass,M.METAL,17)
 wall.arch(.655,.928,.104,.547,1.652,0xb68e63,M.MIRROR,17)
 wall.box(13.579,1.423,.112,.717,.987,.067,brass,M.METAL)
 wall.front(13.579,1.423,.152,.64,.901,0xc0a184,M.MIRROR)
 wall.pipe([.841,.113,.694],[13.587,.113,.694],.021,brass,M.CHROME)
 for(let [i,d] of redWall.entries()){
  const f=wall.sub(d,0)
  f.box(0,.776,.191,2.058,.591,.068,0x56241d,M.VINYL)
  f.box(0,1.067,.228,2.05,.014,.012,0x955d46,M.VINYL)
  if(i<5){
   const v=f.sub(1.001,.369,.103)
   v.box(0,.659,0,.43,.323,.157,0x9a5935,M.FABRIC)
   v.front(0,.659,.082,.421,.311,0xfff8e2,M.SIGN,kilim(i%2))
  }
  const x=booth632+W-.02,c=redLamps[i]
  f.pole(0,x,2.324,1.888,.008,bronze,M.METAL,.008,6)
  f.pole(0,x,2.298,.056,.034,brass,M.CHROME)
  f.ball(0,2.178,x,.162,c,M.GLOW,.156,.162,10)
  f.pole(0,x,2.039,.019,.121,brass,M.CHROME,.138,14)
  f.pole(0,x,2.032,.011,.108,0xffec9c,M.GLOW,.11,12)
  f.pole(0,.383,4.047,.161,.064,iron,M.METAL,.061,8)
  f.pole(0,.383,4.035,.014,.053,0xffeabc,M.GLOW,.053,8)
  if(l===2)for(let k=0;k<8;k++)for(let s of [-1,1]){
   let v=f.sub(0,x,k*pi/4)
   v.pipe([0,2.309,.091],[s*.058,2.187,.151],.005,brass,M.CHROME,.005,4,false)
   v.pipe([s*.058,2.187,.151],[0,2.055,.115],.005,brass,M.CHROME,.005,4,false)
  }
 }
 // The picture rail is deliberately irregular. The central tall ochre
 // print sits higher than the neighbouring strip of tiled rooftops.
 for(let [d,y,w,h,k] of [
  [1.44,2.031,.641,1.082,-1],[2.466,2.157,1.132,.914,3],
  [3.671,2.174,.92,.748,8],[4.593,2.055,.621,.786,6],[5.558,1.931,.952,.539,0],
  [6.491,2.507,.735,1.127,1],[7.381,2.25,.551,.729,2],
  [9.81,1.797,.806,.586,10],[9.795,2.594,.797,.613,11],[11.19,2.217,.964,.781,9],[12.547,2.159,.677,.951,4]
 ]){
  wall.box(d,y,.047,w,h,.064,seal,M.PLANK)
  wall.front(d,y,.081,w-.041,h-.044,cream)
  wall.front(d,y,.086,w-.097,h-.114,paper,M.SIGN,k===-1?blueSalon(2):salonPrint(k))
 }
 // The scalloped, horizontal mirror opposite the shared table.
 wall.box(8.553,2.012,.047,1.201,.714,.064,seal,M.PLANK)
 wall.disk(8.553,2.291,.069,.553,.196,seal,M.PLANK,23)
 wall.front(8.553,2.012,.084,1.095,.626,0xa08265,M.MIRROR)
 wall.disk(8.553,2.296,.088,.487,.142,0xa08265,M.MIRROR,23)
 for(let s of [-1,1]){
  let x=6.514+s*.217
  wall.disk(x,1.681,.044,.175,.171,0x392622,M.STONE)
  wall.disk(x,1.681,.052,.127,.133,s<0?0xe8d6b6:0x9c1e1d,M.GLAZE)
  for(let j=0;j<10;j++)wall.disk(x+.1*sin(j*.628),1.681+.102*cos(j*.628),.057,.019,.021,0x723a24,M.STONE,6)
 }
 const relief=wall.sub(7.383,.061,0,1.586)
 relief.box(0,0,0,.273,.418,.056,0x302524,M.STONE)
 for(let i=0;i<7;i++)relief.disk(.065*sin(i*.898),.094*cos(i*.898),.037,.025,.032,0x2a3c44,M.GLAZE,6)
}
function communal(q,l){
 const f=q.sub(.13,-8.964)
 f.box(-.082,.498,0,.568,.977,8.157,0x90643e,M.MAPLE)
 f.box(0,1.026,0,.989,.08,8.273,0x995b32,M.MAPLE)
 if(!l)return
 f.pipe([.503,.274,-4.061],[.503,.274,4.061],.021,brass,M.CHROME)
 const screen=f.sub(-.416,0,-pi/2)
 glass(screen,0,8.042,high+.017,high+.426,0,.123)
 screen.box(0,high+.426,0,8.043,.005,.009,0x9dafa4,M.METAL)
 for(let x of [-3.874,-1.916,0,1.916,3.874])
  screen.box(x,high+.037,0,.043,.074,.024,brass,M.CHROME)
 for(let z of [-3.819,-1.563,1.563,3.819])
  f.pipe([.18,.274,z],[.503,.274,z],.016,brass,M.CHROME,.016,7)
 for(let [i,d] of shared.entries()){
  const p=q.sub(.858,-d,pi/2)
  shellChair(p,l,.738)
  setting(p.sub(0,.234,0,high),l,paper)
  if(!(i%2))tableLamp(p.sub(0,.76,0,high),l)
 }
}
function cart(q,l){
 // Two shelves and brass rails. Double rims distinguish the matte
 // earthenware bowls from the dips, oil and herbs inside.
 for(let h of [.193,.917]){
  q.box(0,h-.024,0,.638,.048,1.047,walnut,M.MAPLE)
  for(let s of [-1,1]){
   q.box(.307*s,h+.023,0,.023,.05,1.031,maple,M.MAPLE)
   q.box(0,h+.023,.508*s,.618,.05,.028,maple,M.MAPLE)
  }
 }
 for(let s of [-1,1])for(let k of [-1,1]){
  const v=q.sub(.286*s,.493*k)
  v.pole(0,0,.106,.947,.012,brass,M.CHROME)
  v.pipe([-.021,.066,0],[.021,.066,0],.058,seal,M.METAL,.058,9)
 }
 if(!l)return
 for(let s of [-1,1])q.pipe([-.282,1.045,s*.493],[.282,1.045,s*.493],.012,brass,M.CHROME)
 const colors=[0xd8c090,0xa0442b,0xe9e1c7,0x78833e,0xc39453,0xe3d7ac]
 for(let i=0;i<12;i++){
  const x=(i%3-1)*.191,z=(Math.floor(i/3)-1.5)*.228,v=q.sub(x,z,i*.775,.918)
  vessel(v,0,0,0,.174,.063,.174,0xdab78c,M.GLAZE,[[.553,0],[.791,.23],[1,.961],[.957,1],[.818,.769],[.471,.296]],11)
  v.pole(0,0,.043,.009,.072,colors[i%6],M.GLAZE,.074,11)
  if(l===2){
   v.pole(-.022,.009,.051,.003,.026,i%3?0xcc9826:0xb45129,M.GLAZE,.026,8)
   for(let j=0;j<6;j++)v.flat(.031*cos(j*1.05),.055,.021*sin(j*1.05),.009,.006,0x495529,M.MATTE)
  }
 }
 for(let s of [-1,1])for(let j=0;j<6;j++)q.pole(0,s*.239,.201+.019*j,.016,.144,cream,M.GLAZE,.169,11)
}

function plankWall(q,l,w,h,y){
 q.box(0,y+h/2,0,w,h,.07,0x8b5737,M.MAPLE)
 const N=l===2?Math.floor(h/.122):Math.floor(h/.213)
 for(let j=0;j<N;j++){
  const v=q.sub(0,.044,0,y+(j+.5)*h/N),u=w*.376*sin(j*2.36)
  for(let s of [-1,1]){
   const x=(s*w/2+u)/2
   v.box(x,0,0,w/2-s*u-.004,h/N-.004,.026,tint(0xc59266,1+.117*sin(.983*j+s)),M.MAPLE)
  }
 }
}
// A variegated snake plant stands directly below the fruit tray.
// Alternate the green cross-bands along each tapered, folded blade.
function snakePlant(f,l){
 const R=rng(6329)
 vessel(f,0,.003,0,.52,.492,.52,cream,M.STONE,[[.83,0],[.914,.062],[.994,.879],[1,1],[.938,1],[.922,.834]],l===2?19:10)
 f.pole(0,0,.411,.021,.239,0x453628,M.SOIL,.237,11)
 for(let i=0;i<(l===2?22:11);i++){
  const p=f.sub(0,0,i*2.399)
  const x=R.b(.041,.169),r=R.b(.022,.284),y=R.b(.414,.813),w=R.b(.047,.083)
  const curve=R.b(.042,.128),N=l===2?14:7
  surface(p,4,N,(u,t,j,k)=>{
   const h=w*(2*u-1)*(.461+.831*sin(t*pi*.892))*(1-.84*t**6)
   const c=k===0||k===4?0xb9af72:j%3===0?0x849268:0x365636
   return [x+r*t+curve*sin(pi*t)+.363*Math.abs(h),.423+y*t,h+.039*sin(t*2.669),tint(c,R.b(.819,1.178))]
  },M.MATTE,false)
 }
}
function greeter(host,l){
 // Two stools tuck beneath the shelf at the near end of the bar.
 host.box(0,1.027,0,1.799,.076,.687,0x513428,M.MAPLE)
 host.box(0,.611,-.256,1.744,1.198,.131,walnut,M.PLANK)
 for(let s of [-1,1])host.box(.86*s,.526,0,.059,1.023,.624,walnut,M.MAPLE)
 if(!l)return
 snakePlant(host.sub(-.752,.664),l)
 for(let x of [-.398,.236]){
  const f=host.sub(x,.138)
  seatFrame(f,l,.712,walnut)
  f.box(0,.722,0,.451,.054,.431,maple,M.MAPLE)
  f.box(0,.237,.18,.435,.028,.034,walnut,M.PLANK)
 }
 for(let i=0;i<3;i++){
  const p=host.sub(-.426+.261*i,.119,.029*i,1.069)
  p.box(0,.012,0,.237,.023,.309,paper,M.MATTE)
  if(l<2)continue
  // The top sheets lie open to two columns with a deep header margin.
  for(let j=-3;j<=3;j++)for(let s of [-1,1])p.flat(.055*s,.025,j*.026,.089,.005,0x967c61)
  p.flat(0,.025,-.121,.14,.014,seal)
 }
 tablet(host,.557,.057,1.071,l)
 // A dark wire cup sits on the last page beside the stacked menus.
 const cup=host.sub(-.657,.197,0,1.071)
 cup.flat(0,.003,0,.202,.217,paper)
 cup.pole(0,0,.005,.012,.042,iron,M.METAL,.047,11)
 for(let i=0;i<10;i++){
  const v=cup.sub(0,0,i*TAU/10)
  v.pipe([.041,.008,0],[.057,.087,.013],.0024,iron,M.METAL,.002,4,false)
 }
 cup.pole(0,0,.084,.006,.061,iron,M.METAL,.061,11,false)
 // Red branches in a vase and the two-tier citrus tray at the bend.
 host.box(-.722,1.152,-.107,.583,.184,.372,walnut,M.MAPLE)
 vignette(host.sub(0,0,0,1.245),l,-.561,.141,764)
 const rose=host.sub(-.102,-.381,0,1.064)
 rose.pole(0,0,0,.206,.069,0x3e5034,M.GLAZE,.057,9)
 for(let j=0;j<11;j++){
  const p=rose.sub(0,0,j*2.391)
  const y=.344+.168*sin(1.12*j),x=.116+.062*cos(j*1.732)
  p.pipe([0,.112,0],[x,y,0],.004,0x345021,M.PLANK,.002,5,false)
  p.ball(x,y,0,.033,j%3?0xd59485:0xe1b6a2,M.FABRIC,.027,.033,6)
 }
 const b=host.sub(-.887,-.079,0,1.244)
 b.pole(0,0,0,.353,.018,bronze,M.CHROME,.015,7)
 for(let [y,n] of [[0,1],[.291,3]]){
  vessel(b,0,y,0,.364,.07,.364,0x59362b,M.MAPLE,[[.484,0],[.979,.704],[1,.99],[.917,.992],[.827,.633],[.367,.381]],14)
  for(let j=0;j<n;j++){
   const v=b.sub(0,0,j*TAU/n)
   v.ball(.076,y+.106,0,.073,j%2?0xf6c03b:0xec9d45,M.MATTE,.069,.072,8)
  }
 }
}
function serviceBar(a,l){
 const top=.971
 // Stainless cupboard fronts beneath a glass mat. Three staggered
 // rows of tumblers leave a gap for staff at the near end.
 for(let i=-5;i<=5;i++){
  const u=i*.799
  a.box(u,.459,.656,.781,.769,.028,i>2?walnut:0x8e8e88,i>2?M.MAPLE:M.METAL)
  a.box(u,.732,.685,.263,.022,.029,iron,M.METAL)
 }
 for(let x of [-2.931,-1.538,-.145,1.258]){
  const p=a.sub(x,.414,0,top)
  p.box(0,.006,0,1.302,.011,.414,0x554e43,M.METAL)
  for(let i=-5;i<=5;i++)for(let j=0;j<(l===2?3:1);j++)
   rocks(p.sub(.111*i,.103*(j-1),0,.012),1,.114+j*.013,.036,.043)
 }
 chefTools(a.sub(2.204,.513,0,top),l)
 // Espresso unit with a front tray and a clear bean hopper.
 const m=a.sub(3.365,.311,0,top)
 m.box(0,.257,0,.779,.497,.457,0x51504f,M.METAL)
 m.box(0,.043,.313,.724,.073,.192,silver,M.CHROME)
 m.box(0,.404,.251,.732,.158,.061,silver,M.CHROME)
 m.box(0,.409,.284,.198,.096,.017,seal,M.METAL)
 for(let s of [-1,1]){
  m.pole(s*.207,.311,.247,.089,.046,steelGrey,M.CHROME,.053,8)
  m.pipe([s*.207,.259,.31],[s*.251,.251,.445],.014,iron,M.METAL)
  m.pole(s*.207,.309,.081,.09,.033,paper,M.GLAZE,.044,9)
  serviceStack(m.sub(.183*s,-.028,0,.506),l,3,paper,.083)
 }
 const g=a.sub(4.035,.308,0,top)
 g.box(0,.203,0,.267,.396,.302,seal,M.METAL)
 g.pole(0,0,.412,.279,.094,0x513322,M.GLAZE,.131,11)
 g.pole(0,0,.692,.023,.132,iron,M.METAL,.132,11)
 g.pipe([0,.334,.131],[0,.237,.203],.033,silver,M.CHROME)
}
function sideboard(q,l){
 const a=q.sub(W-.011,-7.493,pi/2),R=rng(7132)
 counter(a.sub(0,.323),8.971,.959,.633,0x675f54,0x282826,M.METAL,0)
 // Overhang the stone, leaving room for knees above the foot bar.
 a.box(0,.548,1.541,8.864,.943,.391,0x613a26,M.MAPLE)
 a.box(0,1.043,1.686,8.946,.068,.741,0x392822,M.STONE)
 a.box(0,.059,1.55,8.771,.117,.326,seal,M.METAL)
 a.box(0,3.399,.218,8.931,.568,.463,0x434648,M.STUCCO)
 greeter(q.sub(4.249,-2.506),l)
 if(!l)return
 q.pole(4.263,-1.49,3.624,.037,.078,cream,M.METAL,.096,10)
 q.pole(4.263,-1.49,3.619,.007,.071,0xffdfb2,M.GLOW,.071,12)
 plankWall(a,l,8.897,2.193,.95)
 const end=q.sub(3.958,-11.953)
 plankWall(end,l,2.597,3.644,.01)
 for(let i=0;i<4;i++){
  const p=end.sub((i-1.5)*.601,.087,0,1.654)
  p.box(0,0,0,.509,.718,.061,seal,M.METAL)
  p.front(0,0,.033,.477,.683,cream)
  p.front(0,0,.035,.36,.526,paper,M.SIGN,salonPrint(13+i))
 }
 a.box(0,.239,2.109,8.677,.041,.044,brass,M.CHROME)
 for(let x of [-4.109,-1.505,1.732,4.119])
  a.pipe([x,.239,1.721],[x,.239,2.11],.015,brass,M.CHROME,.015,7)
 // The middle shelf splits at one wall-mounted display. Brackets
 // directly below each shelf support the leading edge of the board.
 for(let [j,y] of [1.547,2.183,2.857].entries()){
  const spans=j===1?[[-4.423,.901],[2.267,4.423]]:[[-4.423,4.423]]
  for(let [a0,b0] of spans){
   const w=b0-a0,x=(a0+b0)/2
   a.box(x,y,.234,w,.063,.369,0xb97c48,M.MAPLE)
   a.box(x,y-.047,.327,w-.032,.021,.024,0xffcf75,M.GLOW)
   a.box(x,y,.421,w,.061,.016,0x714429,M.MAPLE)
   for(let k=0;k<Math.ceil(w/.75);k++){
    const u=a0+.171+k*.751
    if(u>b0-.073)continue
    a.box(u,y-.177,.098,.039,.31,.089,honey,M.MAPLE)
    a.beam([u,y-.311,.084],[u,y-.049,.397],.054,.044,honey,M.MAPLE)
   }
  }
 }
 const screen=a.sub(1.584,.181,0,2.119)
 screen.box(0,0,-.064,.426,.221,.148,iron,M.METAL)
 screen.box(0,0,0,1.257,.794,.069,seal,M.METAL)
 screen.front(0,0,.037,1.198,.733,0x24292a,M.GLAZE,null,[.76,.73,.914,.975])
 screen.disk(.539,-.381,.037,.005,.005,0x8a1919,M.GLOW,6)
 rack(a.sub(1.822,.337,0,1.514),l,7)
 for(let i=0;i<blueBar.length;i++){
  const x=7.493-blueBar[i],p=a.sub(x,2.289,pi)
  shellChair(p,l,.742)
  setting(p.sub(0,.249,0,high+.011),l,0x9babb5,false,i!==4&&i!==8)
 }
 for(let u of [-3.682,-1.477,.538,2.527]){
  const pot=a.sub(u,.276,0,2.218)
  pot.pole(0,0,0,.139,.072,0xcaa477,M.GLAZE,.101,11)
  for(let i=0;i<(l===2?3:1);i++)trail(pot.sub((i-1)*.067,.147,0,.149),R,1,7+i*2)
 }
 for(let [x,h,n] of [[-3.598,1.58,11],[-1.948,1.58,10],[-.674,1.58,9],[.323,1.58,6],[-2.598,2.217,9],[-.501,2.217,6]])
  barStock(a.sub(x,.237,0,h),l,R,n,.123)
 for(let s of [-1,1]){
  const t=a.sub(s*2.913,.241,0,2.894)
  serviceStack(t,l,3,cream,.114)
  serviceStack(t.sub(.311,0),l,4,paper,.103)
 }
 serviceBar(a,l)
}
function rotisserie(q,l,x){
 const a=q.sub(x,-16.762),c=x<0?0xdb8847:0x8e4a2c
 a.box(0,1.537,-.222,.798,1.087,.096,steelGrey,M.METAL)
 // The burners are inset behind a mesh screen and stainless wings.
 for(let j=-1;j<=1;j++){
  const y=1.554+j*.288
  a.box(0,y,-.139,.373,.258,.073,j===0?0xc14a27:0x643d2b,j===0?M.GLOW:M.METAL)
  if(l===2)for(let k=-4;k<=4;k++){
   a.box(.034*k,y,-.096,.008,.257,.01,iron,M.METAL)
   a.box(0,y+k*.029,-.094,.355,.006,.01,iron,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const p=a.sub(.302*s,.004)
  p.box(0,1.542,-.036,.224,1.009,.412,0x96958b,M.CHROME)
  p.box(0,1.543,.179,.211,.989,.025,steelGrey,M.METAL)
  for(let j=0;j<3;j++)if(s>0){
   const y=1.244+.284*j
   p.disk(.037,y,.201,.043,.043,iron,M.METAL,9)
   p.box(.037,y,.213,.011,.051,.036,silver,M.CHROME)
  }
 }
 a.box(0,2.059,.014,.829,.117,.551,silver,M.CHROME)
 a.box(0,1.053,.039,.821,.128,.557,steelGrey,M.CHROME)
 a.pole(0,.142,1.096,.915,.014,silver,M.CHROME)
 a.pole(0,.142,1.162,.016,.151,steelGrey,M.CHROME,.159,12)
 const layers=l===2?32:9
 surface(a,l===2?17:9,layers,(u,t,j)=>{
  const theta=u*TAU,r=(.117+.029*t)*Math.min(1,(1.028-t)*8.7)*(.99+.073*cos(j*4.31+theta*3)+.102*sin(j*2.83+x))
  const y=1.178+t*.728+.007*sin(2*theta+j*3.78)
  const f=.951+.163*sin(j*3.729)+.181*sin(4*theta+1.774*j)
  return [r*cos(theta),y,.142+r*sin(theta),tint(c,f),.87+.13*sin(j*2.92)]
 },M.MATTE)
}
function grill(q,l){
 const d=q.sub(0,-15.137)
 counter(d,W*2-.044,1.212,.831,0x554133,0x9a978b,M.METAL,0)
 d.box(0,4.296,-.742,W*2,3.817,3.398,0x515453,M.STUCCO)
 d.box(0,2.334,-.872,W*2,.46,2.141,0x9c9b90,M.CHROME)
 d.box(0,2.517,.25,W*2,.047,.163,0xffe7c8,M.GLOW)
 for(let s of [-1,1])d.box(4.862*s,1.646,-.211,.839,1.777,1.184,0xd9cabb,subway)
 if(!l)return
 counter(d.sub(0,-1.804),9.461,.982,1.514,0x74787b,0x8b877e,M.CHROME,0)
 d.front(0,1.799,-2.603,10.33,1.917,cream,subway)
 for(let i=-5;i<=5;i++)vent(d.sub(.801*i,.231,0,2.304),l,.784)
 for(let s of [-1,1]){
  rotisserie(q,l,.539*s)
  for(let j=0;j<3;j++)serviceStack(d.sub((2.51+j*.414)*s,.104,0,1.224),l,3+j*2,j===2?cream:paper,.119)
  chefTools(d.sub(3.871*s,.105,0,1.224),l)
  d.box(2.351*s,1.298,-1.857,1.765,.73,.71,iron,M.METAL)
  d.box(2.351*s,1.342,-1.465,1.513,.362,.08,0x5c3522,M.METAL)
  d.box(2.351*s,1.191,-1.417,1.336,.043,.053,0xff863b,M.GLOW)
  for(let j=-5;j<=5;j++){
   const p=d.sub(2.351*s+.122*j,-1.421)
   p.pipe([0,1.239,-.022],[0,1.239,.294],.007,silver,M.CHROME,.007,5,false)
   p.pipe([0,1.239,.227],[0,1.239,.299],.018,walnut,M.MAPLE,.016,6)
   if(l===2)for(let i=0;i<3;i++)p.ball(0,1.244,.078*i,.039,i%2?0xa24829:0xba612a,M.MATTE,.029,.036,6)
  }
  for(let j=0;j<4;j++){
   const v=d.sub(s*(1.074+j*.272),.134)
   v.pole(0,0,1.224,.126,.087,0xb29374,M.GLAZE,.116,9)
   v.pole(0,0,1.352,.004,.098,[0xb65a25,0x9a6b38,0x637432,0xeee4ba][j],M.GLAZE,.098,9)
   v.pipe([0,1.364,0],[s*.093,1.488,-.121],.007,silver,M.CHROME)
  }
 }
}
export function kebabRoom(q,l){
 room(q,2*W,H,D,0x796450,0x9a784d,0xb8ad97,0)
 tile(q,l)
 roof(q,l)
 redGallery(q,l)
 communal(q,l)
 sideboard(q,l)
 grill(q,l)
 kebabTables(q,(p,booth,n,i)=>mezeTable(p,l,booth,n,i))
 cart(q.sub(serviceCart[0],-serviceCart[1]),l)
 potted(q.sub(-.369,-.771),l,677)
}
