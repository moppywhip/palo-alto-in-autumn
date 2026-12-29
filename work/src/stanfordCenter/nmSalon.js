// The circular shoe salon, mirrored pilasters and lipstick-red swivels.
// Coordinate the room with the same atrium, doors and sightlines used
// for the actual approach. The departments away from the photographs
// are arrangements of merchandise from the Palo Alto store.
import {M,pi,TAU,rng,sin,cos} from '../palette.js'
import {glass} from '../display.js'
import {letters,soffitLamp} from '../stanfordMall/shopfront.js'
import {desk,rounded,globe,display} from '../stanfordMall/retail.js'
import {caseRow} from '../stanfordMall/salon.js'
import {shelf,runwayArt} from '../stanfordMall/atelier.js'
import {riser,mirror,fineRail,wardrobe,fitting} from '../stanfordMall/fittings.js'
import {handbag,shoe,bottle,silk,suede} from '../stanfordMall/merch.js'
import {heights,nmRoom,neiman} from './nmPlan.js'
import {cushion} from './upholstery.js'
import {furnishing} from './promenade.js'
import {install} from './structures.js'

const pearl=0xf9f5ee,ink=0x282829,metal=0xcac8c7,satin=0xe1dcce,ash=0x968779
const red=0xba2824,linen=0xf0e8da,umber=0x6a4e42,gold=0xc29953,sand=0xdac4ac
const mist=0xaca49d,piano=0x161720,shine=0xfff2e3
const sides=[-1,1],half=pi*.5
const neutral=[0xe3cdb6,0x836855,0x272320,0xe2c6bb,0x8b512b,0xdedbdd,0x383437,0xb4372a]
const scarlet=[0xebe5dd,0xc62e2b,0x922e28,0x24242a,0x553840,0xd88a6e]
const ocean=[0x2b3346,0x8895b4,0xefdac5,0x628aa3,0x749ea9,0xe3e7ef]
const suit=[0x29252a,0x4a4340,0x292e39,0x554e46,0xb99779,0xe9ede8]
const stones=[0x828181,0x979894,0xb0aea9,0x4c525e,0x354154,0x232427]
const rad=[4.554,4.554,4.752]
function ring(q,l){
 // Oval cove above the entry, made in two steps with a shadow reveal.
 const f=q.sub(19.748,0)
 const n=l===2?68:40
 const path=(t,a,b,y)=>[a*cos(TAU*t/n),y,b*sin(TAU*t/n)]
 for(let i=0;i<n;i++){
  for(let [a,b,y,w,d,c,m]of [
   [7.825,8.939,4.376,.38,.903,pearl,M.STUCCO],
   [7.169,8.27,4.333,.146,.452,pearl,M.STUCCO],
   [7.197,8.292,4.462,.045,.392,shine,M.GLOW]
  ])f.beam(path(i,a,b,y),path(i+1,a,b,y),w,d,c,m)
 }
 f.flat(0,.013,0,20.811,19.553,0xbcb4a9,M.FABRIC)
}
function lighting(q,k,l){
 const h=rad[k]
 if(k===0)ring(q,l)
 if(!l)return
 // Keep fittings out of the light well, café soffit and entrance pockets.
 for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
  let x=i*3.922,z=j*3.922
  if(Math.abs(x)+Math.abs(z)>47.76||Math.abs(x)<6.79&&Math.abs(z)<6.77)continue
  if(k===2&&Math.abs(x)<9.565&&z< -14.29&&z> -27.83)continue
  let y=h
  if(!k){
   const d=Math.hypot((x-19.748)/7.791,z/8.892)
   if(d>.864&&d<1.1)y=4.185
  }
  if((i+2*j)%4===0){
   q.box(x,y-.02,z,.477,.055,.49,ash,M.METAL)
   q.box(x,y-.048,z,.441,.011,.452,0xfff9ee,M.GLOW)
   for(let i of [-1,1])q.box(x+i*.067,y-.056,z,.014,.016,.454,metal,M.METAL)
  }else{
   soffitLamp(q,x,y,z,l,metal,.144)
   if(l===2)for(let s of sides)soffitLamp(q,x+.431*s,y,z,l,satin,.061)
  }
 }
}
function pillar(q,l,w,d,h){
 q.box(0,h/2,0,w,h,d,pearl,M.STUCCO)
 q.box(0,.106,0,w+.026,.206,d+.026,metal,M.METAL)
 for(let a of [0,pi]){
  const p=q.sub(0,0,a)
  p.front(0,2.148,d/2+.005,w-.078,3.744,0xc4bfba,M.MIRROR)
  if(l)for(let s of sides)p.box(s*(w/2-.029),2.147,d/2+.014,.031,3.805,.037,metal,M.CHROME)
 }
}
function swivel(q,l){
 q.pole(0,0,.014,.05,.277,metal,M.CHROME,.24,19)
 q.pole(0,0,.059,.248,.049,metal,M.CHROME,.071,11)
 cushion(q.sub(0,.02,0,.364),l,.821,.197,.712,red,0,.093,0xd5352d)
 const n=l===2?13:8
 for(let i=0;i<n;i++){
  const t=(i/(n-1)-.5)*3.331
  const t2=t+3.331/(n-1),y=.81-.162*(1-cos(t))
  const f=q.sub(.381*sin(t),-.29*cos(t),t)
  f.pole(0,0,.332,y-.367,.117,red,M.FABRIC,.115,9)
  f.ball(0,y-.038,0,.121,red,M.FABRIC,.096,.116,8)
  if(i+1<n)q.pipe([.381*sin(t),y-.033,-.29*cos(t)],[.381*sin(t2),.779-.162*(1-cos(t2)),-.29*cos(t2)],.106,red,M.FABRIC,.105,9)
 }
}
function ottoman(q,l,w,d){
 for(let s of sides)for(let u of sides)q.box(s*(w*.5-.12),.118,u*.248,.041,.243,.044,metal,M.CHROME)
 q.box(0,.201,0,w-.03,.097,d-.01,ash,M.MAPLE)
 const n=3
 for(let i=0;i<n;i++)cushion(q.sub((i-1)*w/3,0,0,.336),l,w/3-.007,.227,d-.029,0xb8aca2,0,.096,wheat)
 cushion(q.sub(0,-.303,0,.555),l,w-.026,.594,.146,linen,-.072,.05)
}
const wheat=0xdacbbb
function heel(q,l,x,z,h,c,a,i){
 const f=q.sub(x,z,a,h)
 if(l===1)f.box(0,.054,0,.128,.106,.276,c,M.MATTE)
 else shoe(f,c,l,1.033,i%5!==1)
}
function pedestal(q,l,w,d,colors){
 q.pole(0,0,.008,.082,.314,metal,M.CHROME,.128,16)
 q.pole(0,0,.08,.647,.045,metal,M.CHROME,.048,12)
 q.pole(0,0,.703,.029,w*.49,0xc3c3bc,M.CHROME,w*.49,28)
 q.pole(0,0,.733,.017,w*.482,0xdfd7cf,M.METAL,w*.482,28)
 if(!l)return
 const R=rng(q.x+q.z*29.993)
 for(let i=0;i<7;i++){
  const t=TAU*i/7
  heel(q,l,sin(t)*.474,cos(t)*.474,.751,R.pick(colors),.453-t,i)
 }
 q.pole(0,0,.749,.186,.171,pearl,M.MATTE,.17,12)
 heel(q,l,.009,0,.935,ink,-.315,3)
}
function steelTable(q,l,w,d,colors){
 q.box(0,.788,0,w,.042,d,satin,M.STONE)
 for(let s of sides){
  q.box(s*(w*.5-.029),.04,0,.039,.039,d,metal,M.CHROME)
  for(let u of sides)q.box(s*(w*.5-.029),.395,u*(d*.5-.021),.039,.769,.04,metal,M.CHROME)
 }
 if(!l)return
 const R=rng(q.x+q.z*29.993),n=Math.round(w/.324)
 for(let i=0;i<n;i++)for(let s of sides){
  const x=w*((i+.5)/n-.5),p=q.sub(x,s*.238,s<0?pi:0)
  let y=(i%3===1&&s===1)?.201:0
  if(y)p.box(0,.809+y/2,0,.224,y,.292,linen,M.MATTE)
  heel(p,l,.002,0,.809+y,R.pick(colors),R.b(-.299,.523),i)
 }
}
function cosmetics(q,l,w,d,k){
 const base=k%2?pearl:ink
 q.box(0,.401,0,w-.108,.782,d-.074,base,M.MATTE)
 q.box(0,.069,0,w-.098,.076,d-.06,gold,M.METAL)
 q.box(0,.817,0,w,.066,d,base,M.LIMESTONE)
 if(!l)return
 q.box(0,.902,0,w*.938,.103,d*.882,metal,M.METAL)
 const R=rng(q.z*23.6+q.x)
 let n=Math.floor(w/.633)
 const c=[0xebcfc5,0xd5ad62,0x4f4c45,0xf9f3e7,0xaf725f,0xdeaa6f,0xa1694f]
 for(let i=0;i<n;i++){
  let p=q.sub(w*((i+.5)/n-.5),0)
  p.box(0,.981,0,.511,.068,d*.731,base,M.MATTE)
  p.box(0,1.112,-.22,.5,.193,.142,satin,M.MATTE)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*.111
   let hue=c[(i+k+j)%c.length]
   if(l===2)bottle(p.sub(x,.077,0,1.015),hue,l,R.b(.88,1.18),i%3,metal)
   else p.box(x,1.113,.077,.076,.196,.076,hue,M.MATTE)
  }
  if(i%2)mirror(p.sub(0,-.216,0,1.02),l,.421,.468,k%2?gold:metal,.202)
 }
}
function jewelry(q,l,w,d,k){
 const c=k?ink:linen
 q.box(0,.394,0,w,.727,d,ash,M.MAPLE)
 q.box(0,.758,0,w+.024,.05,d+.019,gold,M.CHROME)
 q.box(0,1.189,0,w,.038,d,satin,M.METAL)
 if(!l)return
 for(let s of sides){
  const f=q.sub(0,0,s===1?0:pi)
  glass(f,0,w,.783,1.175,d*.493,.105)
  caseRow(f.sub(0,d*.234,0,.786),w-.092,l,c,k)
  f.box(0,1.166,d*.402,w-.044,.023,.087,shine,M.GLOW)
  for(let u of sides)f.box(u*(w/2-.019),.969,d*.468,.028,.481,.023,gold,M.CHROME)
 }
}
function leather(q,l,w,d,tones){
 rounded(q,.019,.721,w,d,.115,sand,M.MAPLE)
 rounded(q,.747,.066,w+.065,d+.046,.127,pearl,M.STONE)
 if(!l)return
 const R=rng(q.x+q.z*1.735),n=Math.round(w/.558)
 for(let i=0;i<n;i++){
  const p=q.sub((i+.5-n*.5)*(w-.244)/n,R.b(-.088,.094),R.b(-.532,.464),.813)
  if(i%2===1)p.box(0,.096,0,.472,.192,.421,linen,M.STONE)
  handbag(p.sub(0,0,0,.192*(i%2)),R.pick(tones),l,1.156,i%3)
 }
}
function boutique(q,l,w,d,[label,kind,palette]){
 const c=kind===1?ink:linen
 const fg=kind===1?pearl:ink
 q.box(0,2.275,-d*.39,w,4.546,.191,c,M.STUCCO)
 q.box(0,2.975,-.148,w,.553,.412,c,M.MATTE)
 if(label)letters(q,0,2.966,.069,Math.min(w-1.12,label.length*.308),.347,label,fg,'Sans',492,13,kind===1,.034,false)
 if(!l)return
 const n=Math.max(2,Math.ceil(w/2.464))
 for(let i=0;i<n;i++){
  const f=q.sub(w*((i+.5)/n-.5),-.066)
  if(kind===4)wardrobe(f,l,w/n-.032,.702,2.684,ash,metal,palette,3)
  else if(kind===1){
   if(i%2)runwayArt(f.sub(0,0,0,.491),l,w/n-.063,2.133,ink,i)
   else{
    for(let j=0;j<3;j++)cosmetics(f.sub(0,0,0,j*.712),l,w/n-.112,.661,j)
   }
  }else shelf(f,l,w/n-.032,.643,2.709,kind===3?stones:palette,c,metal,kind)
 }
}
function panel(q,l,w,d,style){
 mirror(q,l,w,2.542,style?.[0]||metal,.022,d)
}
function register(q,l,w,d,c){desk(q,l,w,d,c,M.STONE,metal)}
function storefronts(plan,u,k){
 const add=(...a)=>furnishing(plan,u,...a)
 const ground=[
  ['CHANEL',1,neutral],['DIOR',1,silk],['CELINE',0,neutral],['GUCCI',0,scarlet],
  ['',2,neutral],['',2,scarlet],['',0,neutral],['',3,ocean]
 ]
 const women=[
  ['IRO',4,ocean],['',4,scarlet],['',4,neutral],['',4,silk],
  ['',4,stones],['',4,silk],['',4,scarlet],['',4,ocean]
 ]
 const top=[
  ['EMPORIO ARMANI',4,suit],['',4,stones],['',4,ocean],['',4,suit],
  ['',4,stones],['',4,suit],['',4,suit],['',4,neutral]
 ]
 const shops=[ground,women,top][k]
 for(let [j,[x,z,a]]of [[-9.76,33.076,pi],[9.76,33.076,pi],[-32.998,9.773,-half],[-32.998,-9.773,-half],
                           [32.982,-9.831,half],[32.982,9.831,half],[-9.821,-33.072,0],[9.821,-33.072,0]].entries()){
  add(x,z,a,7.996,.927,boutique,shops[j])
 }
 for(let s of sides)for(let t of sides){
  const a=Math.atan2(s,-t)
  const right=k===1?silk:k===2?suit:neutral
  for(let j of [-1,1]){
   const p=j*5.692
   add(23.787*s+p*cos(a),23.787*t+p*sin(a),a,9.231,.93,boutique,['',k?4:t===1?1:s===1?2:0,right])
  }
  add(23.787*s,23.787*t,a,1.831,.311,panel,[gold])
 }
}
function onFloor(plan,u){
 const fit=(...p)=>furnishing(plan,u,...p)
 for(let s of sides){
  // Two banks of pale shoes with red chairs behind the tables. The oval
  // runs along the full line of sight looking back at the Plaza doors.
  for(let x of [14.032,25.449])fit(x,s*5.313,half,.626,.681,pillar,rad[0])
  fit(19.866,5.588*s,s>0?pi:0,2.433,.734,ottoman)
  fit(19.813,3.344*s,0,1.444,1.444,pedestal,neutral)
  for(let v of sides)fit(19.813+v*2.347,3.644*s,v*.764+(s===1?pi:0),.982,.96,swivel)
  fit(24.244,2.99*s,0,2.621,1.01,steelTable,s<0?suede:neutral)
  fit(14.661,2.99*s,0,2.824,.981,steelTable,neutral)
  for(let x of [13.234,18.092,23.462])fit(x,8.569*s,0,3.287,.912,steelTable,s<0?ocean:scarlet)
  for(let x of [13.65,19.651,26.527])fit(x,12.48*s,s<0?0:pi,3.664,1.063,leather,neutral)
  for(let z of [2.873,8.566]){
   fit(-24.773,s*z,pi,4.056,.952,leather,s>0?neutral:ocean)
   fit(-17.992,s*z,0,4.081,1.118,jewelry,s>0?1:0)
   fit(-11.673,s*z,0,3.539,.967,jewelry,s<0?2:0)
  }
  for(let z of [5.746,12.807])fit(-21.306,s*z,0,.566,.61,pillar,rad[0])
  for(let x of [-18.445,-24.936])fit(x,13.492*s,0,4.562,1.079,leather,silk)
  for(let z of [13.937,19.741,25.929]){
   fit(s*3.875,z,0,4.351,.967,cosmetics,s===1?1:0)
   fit(s*11.846,z,0,4.257,1.037,cosmetics,s===1?2:3)
   fit(s*3.877,-z,0,4.127,1.033,leather,s===1?silk:neutral)
   fit(s*11.674,-z,0,3.836,1.033,leather,s===1?scarlet:ocean)
  }
  for(let t of sides){
   fit(s*8.343,t*22.532,0,.728,.742,pillar,rad[0])
   for(let j of [0,1])fit(s*(17.684+j*3.371),t*(21.251-j*3.371),-s*t*pi*.25,3.541,1.062,t>0?cosmetics:leather,t>0?j:neutral)
  }
  for(let z of [11.272,26.093])fit(s*8.258,z,pi*.5,3.516,1.173,register,linen)
  fit(s*8.203,-16.438,pi*.5,3.116,1.133,register,umber)
  fit(-27.74,s*5.783,0,2.876,1.026,register,satin)
  fit(29.872,s*8.204,pi*.5,3.287,1.103,register,satin)
 }
 fit(0,-31.84,0,6.564,.996,boutique,['',0,ocean])
}
function look(q,l,w,d,looks){
 q.flat(.081,.021,0,w+.368,d+.491,0x7b938d,M.FABRIC)
 riser(q,l,w,d,.218,sand,M.PLANK,looks,true)
}
function suitRail(q,l,w,d,[palette,kind]){
 fineRail(q,l,w,palette,kind,ink)
 q.box(0,.042,0,w,.088,d,piano,M.METAL)
}
function stock(q,l,w,d,palette){
 display(q,w,d,.732,satin,l,palette,0,true)
}
function salonLight(q,_,l){
 if(!l)return
 for(let s of [-1,0,1]){
  globe(q,s*.416,3.356-.251*s,0,.196,metal,4.55,l)
 }
}
function collections(plan,u,k){
 const third=k===2,fit=(...p)=>furnishing(plan,u,...p)
 // Dressed forms on shallow plinths, with geometric carpet beneath.
 for(let s of sides){
  const tones=s>0?(third?suit:scarlet):ocean
  fit(s*18.7,2.652,0,5.675,1.271,look,[
   [-1.942,.141,-.214,tones[1],!third,1.035],[.054,-.118,.163,tones[0],false,.984],
   [2.043,.104,-.231,tones[3],!third,1.04]
  ])
  fit(s*17.546,-3.013,pi,5.137,1.572,stock,tones)
  if(!third)install(plan,u.q.sub(s*12.628,0),salonLight,null,1.368)
  for(let t of sides){
   const f=s===t?tones:third?stones:silk
   for(let x of [11.484,17.622,23.801,28.911]){
    if(x<=24)fit(x*s,t*6.244,0,3.855,.802,suitRail,[f,third?0:3])
    fit(x*s,t*11.532,0,x>27?3.256:4.042,.858,suitRail,[x>15?f:stones,third?0:3])
   }
   fit(23.642*s,t*3.467,0,.737,.723,pillar,rad[k])
   fit(15.4*s,t*8.733,0,3.442,.992,stock,f)
   fit(21.169*s,t*8.733,0,3.758,.942,stock,f)
   fit(28.546*s,t*6.844,0,3.886,1.073,register,third?umber:satin)
   fit(27.223*s,t*2.831,0,1.928,.824,ottoman)
   fit(12.276*s,16.332*t,half,3.816,.826,suitRail,[tones,3])
   fit(16.663*s,16.332*t,half,3.627,.836,suitRail,[f,1])
   fit(21.776*s,17.195*t,-s*t*pi*.25,3.689,.858,suitRail,[f,3])
   fit(17.212*s,21.742*t,-s*t*pi*.25,3.785,.992,stock,f)
   fit(12.743*s,22.271*t,0,4.113,.891,suitRail,[f,third?0:2])
   fit(12.625*s,27.739*t,0,4.731,1.031,register,third?umber:satin)
   fit(9.975*s,19.623*t,0,.688,.675,pillar,rad[k])
   if(t>0||!third){
    for(let z of [13.335,20.073,26.628]){
     fit(3.791*s,t*z,0,4.271,.874,suitRail,[f,third?0:3])
     fit(7.943*s,t*z,half,3.171,.946,stock,f)
    }
    fit(3.738*s,t*16.701,0,4.362,1.143,stock,f)
    fit(3.919*s,t*23.24,0,3.943,1.067,stock,f)
   }
  }
  fit(2.843*s,-32.552,0,5.476,1.513,(q,l,w,d)=>fitting(q,l,w,3.186,linen,metal,mist))
 }
}
const entries=[
 [[-28.34,1.462,5.7],[-22.768,-1.833,4.441],[-18.06,1.875,1.548],[-18.966,1.944,1.237],
  [-10.546,-3.982,1.713],[-9.035,5.727,2.132],[12.803,-2.141,.216],[14.678,1.882,1.644],
  [17.637,2.111,1.391],[18.528,2.153,2.015],[20.033,-4.58,1.621],[23.153,-1.842,4.511],
  [27.153,7.545,.358],[24.647,9.613,4.23],[28.467,-2.541,3.137],[30.947,8.017,3.317],
  [30.815,-7.39,2.921],[-3.757,15.091,4.842],[9.354,10.438,3.016],[5.13,18.541,1.531],
  [-7.086,27.257,3.18],[-4.334,-12.646,4.515],[-7.14,-16.397,3.117],[-9.306,-17.172,0],
  [11.71,-20.992,1.699],[-8.43,7.871,2.719],[8.531,-7.43,.637],[17.023,20.616,.952]],
 [[-21.874,1.492,.037],[-15.19,1.545,1.682],[-14.421,1.51,1.954],[12.9,-7.434,1.066],
  [16.413,-1.451,.542],[20.006,1.394,1.487],[20.706,1.359,1.371],[24.34,-7.175,1.888],
  [-8.872,5.984,3.021],[-12.636,26.64,1.254],[28.899,5.736,1.568],[-4.691,-12.226,4.814],
  [10.821,17.487,.127],[15.365,-19.956,3.638],[-21.395,-12.687,1.731],[-3.961,22.147,1.287]],
 [[-12.061,-1.832,4.79],[-17.381,-1.573,4.629],[12.055,5.14,1.645],[18.356,1.476,1.335],
  [10.71,-18.364,.492],[-9.858,-23.101,1.074],[3.427,-11.566,3.102],[-2.445,-11.371,4.942],
  [13.242,28.823,4.594],[3.364,14.428,4.741],[5.421,15.471,.924],[-15.722,24.469,-.376]]
]
export function salesRooms(decks){
 for(let [k,plan] of decks.entries()){
  const q=neiman(null,heights[k])
  const u={q,r:nmRoom,name:'Neiman Marcus '+(k+1)}
  install(plan,q,lighting,k,37)
  storefronts(plan,u,k)
  if(!k)onFloor(plan,u)
  else collections(plan,u,k)
  for(let [i,[x,z,a]]of entries[k].entries()){
   plan.stand(q.sub(x,z,a),21+(i*7+k*3)%15,i%4===0?0x25262c:[0xc3b29b,0x584566,0x8d624c,0x925951,0x415368][i%5])
  }
 }
}
