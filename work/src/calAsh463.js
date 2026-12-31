// The cantina’s flat stucco sign wall is over two metres taller than
// the kitchen behind it. Rust aprons run the full width in three drops.
import {M,pi,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet,glazing,entry} from './display.js'
import {strand} from './props.js'
import {apron,site,deck,solids} from './calAshPlan.js'
import {sash,ink,enamel,cedar,aluminum,shell,cap,service,downpipe,shutter,units} from './calAshMasonry.js'
import {patio,chair} from './calAshPatios.js'
import {slope,shelves,pendant,chalk,counterSign} from './calAshShop.js'

const a=-136.686,b=-124.207,z=13.166,depth=41.313,width=b-a
const olive=0xaea47a,old=0x776e47,mahogany=0x603b2c,terra=0xba6738,navy=0x202952
const brass=0xc9a365,white=0xf7ead4,slate=0x383638,lead=0x665e55
const blue=0x335b9a,mustard=0xf3d76c
const pavement=apron()
pavement.slab(a,b,12.726,14.869,0xbfac92,M.CONCRETE,.159)
pavement.slab(-129.822,-120.991,4.076,9.985,0xad9e8c,M.AGGREGATE,deck)
pavement.slab(-136.738,-124.696,41.241,45.471,0xada08d,M.CONCRETE,.158)
export const corral=[{
 name:'La Bodeguita del Medio',
 style:{table:0x4f4d48,legs:ink,chairs:[0x343633,0x434340,0x403f39],seat:'weave',steel:true,meal:0xda954e,vase:0xaa6053},
 rows:[[-128.121,5.893,.033,5,0,navy,-1],[-125.477,5.877,.03,15,10],[-122.811,5.855,-.062,5,0,navy,-1],
  [-127.712,8.616,.071,10,0],[-124.588,8.685,-.088,10,10],[-122.257,8.558,.013,5,0]],
 heaters:[[-128.137,7.382,1],[-121.445,7.729,1],[-124.707,7.411,1],[-126.923,4.773,1]],
 parasols:[[-126.531,9.262,navy,-1.226]],
 flowers:[[-129.333,7.923,1.871,0x564738,pi/2,1,0xeda741],[-121.324,5.905,2.37,0x6e5542,pi/2,0]],
 rails:[[-129.629,4.215,-121.155,4.215,0x544539,0]]
}]
function stool(q,l,x,z=.571){
 const v=q.sub(x,z,0,.156)
 v.box(0,.776,0,.394,.057,.39,0x613b2c,M.MATTE,31)
 for(let i of [-1,1]){
  for(let j of [-1,1])v.pipe([.186*i,0,.181*j],[.152*i,.757,.139*j],.015,aluminum,M.CHROME,.017,5,false)
  if(l===2)v.pipe([-.177,.29,.168*i],[.177,.29,.168*i],.013,aluminum,M.CHROME,.013,4,false)
 }
}
function cuba(q,l){
 const roomWall=0xc69662
 room(q,width-.302,4.127,10.776,roomWall,0x8c6c51,0x866343)
 const counterBar=q.sub(2.901,-5.043)
 counter(counterBar,4.916,1.256,.735,mahogany,cedar)
 counter(q.sub(3.214,-6.732),4.495,1.09,.719,0x724329,0xd1b18b)
 counter(q.sub(.688,-6.382,-pi/2),2.721,1.253,.657,mahogany,cedar)
 shelves(q.sub(2.651,-9.722,0,.872),l,3.945,1.939,4,'wine',463)
 for(let i=0;i<5;i++){
  const x=1.014+i*.911
  stool(q,l,x,-4.218)
  pendant(q,x,-4.731,4.146,2.592,0x964c34,.152)
 }
 if(l===2)for(let i=0;i<7;i++){
  const x=1.155+i*.604
  q.pole(x,-5.041,1.268,.131,.039,0xe3d4bc,M.GLASS,.054,6,'end')
  q.box(x-.223,1.329,-4.935,.116,.131,.074,0xf1cf8b,M.GLOW,31)
 }
 // Host's podium and the side entrance into the dining room.
 const h=q.sub(-2.724,-2.417,.209)
 counter(h,1.147,1.263,.791,cedar,mahogany)
 tablet(h,.164,-.017,1.289,l)
 q.box(-2.414,1.776,-10.593,3.575,3.272,.211,0x432820,M.STUCCO,29)
 for(let x of [-4.129,-.682]){
  q.pole(x,-10.321,.163,3.298,.287,0x77372b,M.FABRIC,.449,9)
  q.pole(x,-10.321,1.167,.119,.348,brass,M.METAL,.359,8,false)
 }
 for(let i=0;i<3;i++){
  const x=-4.496+.188*cos(i),z=-2.371-i*2.588
  const t=q.sub(x,z,.109,0)
  t.box(0,.926,0,1.108,.068,.809,white,M.FABRIC,31)
  t.pole(0,0,.164,.735,.068,ink,M.METAL,.063,5,false)
  for(let s of [-1,1])chair(t.sub(0,.729*s,s>0?pi:0,.163),1,0x463126)
  pendant(t,.143,-.011,4.117,2.39,0xdbac61)
  if(l===2)t.pole(0,0,.976,.181,.081,0xffcc7a,M.GLOW,.071,6,'end')
 }
}
function street(q,l){
 const n=q.len
 q.box(0,5.186,-.369,n,3.514,.738,olive,M.STUCCO,61)
 cap(q,n+.157,7.023,.943,0x786d55,.117,-.321)
 cap(q,n+.025,6.898,.145,old,.079,.043)
 q.box(0,3.604,-.347,n,.169,.803,old,M.STUCCO,47)
 q.box(-2.577,5.599,.027,.079,1.216,.094,tint(olive,.888),M.STUCCO,13)
 // The lettering sits in a small blue rectangle centered high on the wall.
 q.box(.041,5.209,.029,2.524,1.238,.072,blue,M.STUCCO,29)
 q.front(.041,5.209,.069,2.196,.958,0xdabd73,M.STUCCO)
 if(l){
  sign(q,.041,5.438,.072,2.021,.346,'LA BODEGUITA',ink,'Serif',810,2,false,true)
  sign(q,.041,5.007,.072,2.017,.426,'DEL MEDIO',ink,'Serif',820,2,false,true)
 }
 // Two long counter windows, one glazed entrance to the left.
 const br=[-n/2,-3.086,-.396,3.281,n/2]
 for(let i=0;i<4;i++){
  let x=(br[i]+br[i+1])/2,w=br[i+1]-br[i]
  if(i===1){
   const v=q.sub(x,-.879)
   q.box(x,.083,-.383,w,.151,1.219,olive,M.CONCRETE,17)
   for(let s of [-1,1])q.box(x+s*(w*.5-.124),1.883,-.524,.234,3.622,1.062,old,M.STUCCO,13)
   q.box(x,3.425,-.512,w,.091,1.097,mahogany,M.PLANK,33)
   if(l){
    entry(v,0,0,w-.416,3.429,mahogany,l,'463',true,2.447,.159,true)
    sign(v,0,2.816,.029,1.933,.232,'LA BODEGUITA',mustard,'Serif',680,4)
    v.box(0,3.336,.227,.251,.041,.271,0xffdfab,M.GLOW,47)
   }else v.front(0,1.665,.013,w,3.294,0x2e3435,M.GLASS)
  }else{
   q.box(x,.621,-.113,w,1.12,.247,0x7c5943,M.STUCCO,29)
   q.box(x,1.181,.099,w,.119,.536,0x865b3b,M.PLANK,31)
   q.box(x,1.115,.379,w,.069,.051,0x4d3022,M.PLANK,29)
   if(l){
    glazing(q,x,w-.166,1.161,3.562,2,0x634d36,l,-.06,2.681,.064,.331)
    if(i)for(let u=-1;u<=1;u++)stool(q,l,x+.681*u)
    else for(let u of [-.641,.641])pendant(q,x+u,-.593,4.102,2.019,brass,.124)
   }else q.front(x,2.063,-.076,w,2.886,0x443530,M.GLASS)
  }
 }
 for(let x of br)q.box(x,1.768,-.056,.199,3.531,.298,0x65513a,M.STUCCO,13)
 for(let [x,w]of [[-4.713,2.864],[-1.715,2.566],[1.434,3.537],[4.799,2.736]]){
  slope(q.sub(x,.042),l,w,3.816,1.178,.907,terra,'',enamel,'Sans',.203,.226)
  q.box(x,2.936,1.227,w,.068,.052,mahogany,M.FABRIC,29)
 }
 if(!l)return
 cuba(q.sub(0,-.587),l)
}
function lights(f,l,g){
 for(let x of [-129.593,-121.219]){
  if(g)g.post(f,x,4.365,.107)
  else f.pole(x,4.365,.151,3.122,.041,sash,M.METAL,.033,7)
 }
 if(!g)strand(f.sub(-125.406,4.365),8.374,l,.359,3.177)
}
function facade(f,l){
 const q=shell(f,a,b,z,depth,4.571,olive)
 street(q,l)
 q.box(0,5.689,-1.068,width-.236,2.357,1.614,0xa89563,M.STUCCO,30)
 const rear=f.sub((a+b)/2,depth)
 rear.box(0,4.815,-.289,width,.939,.662,old,M.STUCCO,31)
 rear.box(-1.823,1.694,1.684,4.902,3.409,3.397,0xb5987a,M.STUCCO,31)
 rear.box(-5.367,1.622,.307,1.951,3.253,.967,0x8c7c6b,M.STUCCO,31)
 if(l){
  service(rear,l,2.065,.051,0xb48e68)
  shutter(rear,l,4.076,2.688,.067,1.951,.986,0x947356)
  service(rear,l,-1.007,3.422,0x775d47)
  shutter(rear,l,-3.05,2.321,3.436,1.197,.64,0x8a6048)
  downpipe(rear,l,.929,4.828)
  downpipe(rear,l,5.912,5.114)
  units(f,l,4.579,[[-129.631,21.679,2.493,2.052,1.465],[-131.648,24.691,3.156,1.631,.915],
   [-127.864,28.87,1.767,2.383,1.423],[-130.161,31.576,2.411,1.644,1.328],
   [-129.627,34.261,1.873,1.634,.949],[-131.876,36.889,1.753,1.742,.819]])
  chalk(f.sub(-130.66,11.983,pi+.247,.142),l,'La Bodeguita',['Mojitos','Cubanos','Café'],olive)
 }
 for(let p of corral)patio(p,f,l)
 lights(f,l)
}
function bounds(f,g){
 solids(g,f,[[a,b,z,depth],[-136.542,-134.701,41.194,42.212],[-134.766,-129.755,41.203,44.729],
  [-136.433,-130.168,12.313,z],[-127.46,b,12.826,z]])
 g.post(f,-130.66,11.983,.319)
 for(let p of corral)patio(p,f,0,g)
 lights(f,0,g)
}
export const bodega=site(59726,facade,bounds,pavement)
