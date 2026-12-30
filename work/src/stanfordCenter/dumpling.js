// South and east faces at 1410 and the two halves of the dining room.
// The window and alley return share one corner mullion. The pergola
// stands clear of the edge of the first canopy.
import {M,pi,sin,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {casement} from '../stanfordMall/lease.js'
import {letters} from '../stanfordMall/shopfront.js'
import {outdoor} from '../stanfordMall/table.js'
import {streetItem} from '../stanfordMall/walk.js'
import {blades} from '../stanfordMall/flowers.js'
import {workHeight,reach} from '../cooking.js'
import {tablet} from '../display.js'
import {rounded} from '../stanfordMall/retail.js'
import {dumpling as u} from './eePlan.js'
import {shell,sides,pane,shopDoor,visit} from './promenade.js'
import {install} from './structures.js'
import {cover} from './via.js'
import {tableBlock,meals} from './dining.js'
import {halfMoon,dumplings,bentwood,paperLamp,white,iron,ruby,flax,mahogany} from './dimSum.js'

const H=5.271,P=pi/2,q=u.q,brick=0xbd9675,stone=0xdfd8c9,pink=0xe0c0b6,ochre=0xd6ad65
const steel=0x474142,mint=0x6e8e90,oak=0x985535,lead=0x38343a,metal=0x2e2c2f,blue=0x35474e
const walnut=0x563221,moon=0xfff5df,khaki=0xa9947a
function logo(f,x,y,z,r,white=false){
 if(white)halfMoon(f,x-2.907*r,y,z,.893*r,false,iron)
 letters(f,x-.981*r,y,z,2.798*r,.479*r,'DUMPLING',ruby,'Avenir Next',886,1,false,.048)
 letters(f,x+1.133*r,y,z,1.174*r,.44*r,'饺子时间',iron,'Sans',758,1,false,.041)
 letters(f,x+2.694*r,y,z,1.498*r,.461*r,'TIME',ruby,'Avenir Next',886,1,false,.049)
}
function shop(p,_,l){
 const Y=4.267,top=8.586
 // The south return is screened by a double-height wall of wood
 // battens. The narrower grille is around the corner in the paseo.
 p.box(.884,3.637,-.097,2.039,7.357,.274,0xaf8d71,M.BRICK)
 pane(p,1.882,7.816,7.521,stone,.04,4.148)
 p.box(4.817,7.526,-.097,6.021,.116,.363,iron,M.METAL)
 pane(p,1.841,3.741,4.22,stone,.041)
 pane(p,6.257,7.834,4.22,stone,.036)
 casement(p,l,3.731,6.271,.127,4.154,2,metal,-.101,.147,2.581,.29,.055)
 for(let f of [p,p.sub(1.817,.056,-P)]){
  for(let x of [.126,.964,1.783])f.box(x,4.139,.126,.083,8.236,.079,walnut,M.MAPLE)
  for(let i=0;i<(l?34:16);i++){
   f.box(.978,.718+i*(l?.224:.491),.155,1.902,.098,.204,0x935e43,M.PLANK)
  }
 }
 p.box(1.886,3.802,-.871,.204,7.633,1.915,stone,M.LIMESTONE)
 const t=p.sub(7.794,0,-P)
 pane(t,0,3.894,7.521,brick,.058,4.058,.324,M.BRICK)
 pane(t,0,1.642,4.19,brick,.051,0,.317,M.BRICK)
 casement(t,l,1.619,3.897,.069,4.068,2,iron,-.03,.128,2.597,.292,.064)
 t.box(1.93,7.522,-.053,3.921,.113,.368,iron,M.METAL)
 const w=p.sub(7.794,-3.843)
 const a=u.entry-u.width/2,b=u.entry+u.width/2
 pane(w,0,6.997,7.527,brick,.079,4.237,.319,M.BRICK)
 pane(w,6.293,7.027,4.242,stone,.063)
 w.box(3.484,7.528,-.067,7.065,.112,.371,iron,M.METAL)
 casement(w,l,.001,a,.057,Y,3,iron,-.089,.148,2.687,.308,.064)
 casement(w,l,b,6.314,.056,Y,1,iron,-.088,.157,2.687,.341,.061)
 shopDoor(w,u,l,Y,iron,-.101,steel,2.681)
 const f=p.sub(14.755,-3.843,-P)
 pane(f,-.022,10.539,top,stone,.079,Y,.286,M.LIMESTONE)
 pane(f,0,2.143,Y,stone,.069)
 casement(f,l,2.124,10.461,.063,Y,5,iron,-.098,.139,2.579,.296,.067)
 f.box(5.34,8.577,-.062,10.912,.108,.387,iron,M.METAL)
 pane(w,6.435,7.044,top,stone,.089,0,.369)
 w.box(3.251,4.163,.723,8.866,.251,1.682,steel,M.METAL)
 w.box(3.246,4.317,1.506,8.91,.311,.241,0xbc967b,M.MAPLE)
 w.box(-1.076,4.271,.401,.249,.211,2.597,0xca9f7c,M.MAPLE)
 for(let i=0;i<6;i++)w.pole(.152+i*1.293,.709,4.008,.046,.079,moon,M.GLOW,.079,9)
 logo(w,3.567,4.661,1.684,.751)
 logo(f,6.551,5.519,.125,1.017,true)
 sign(w,u.entry,2.939,.031,.546,.147,'1410',white,'Sans',649,4)
 const door=p.sub(1.711,-.369,pi)
 door.box(0,1.154,0,1.128,2.317,.126,steel,M.METAL)
 door.box(0,1.141,.079,.985,2.219,.051,0x96775d,M.MAPLE)
 door.box(.353,1.067,.114,.144,.051,.078,white,M.METAL)
}
function canopy(p,_,l){
 const W=12.226,D=3.477
 for(let v of [.064,3.184]){
  p.box(W/2,3.356,v,W+.258,.267,.197,oak,M.MAPLE)
  p.box(W/2,3.522,v+.05,W+.238,.081,.336,oak,M.MAPLE)
 }
 for(let i=0;i<=24;i++){
  const x=.007+i*.5064
  p.box(x,3.629,D/2-.079,.102,.187,D+.284,oak,M.PLANK)
  if(l)p.box(x,3.514,D/2,.048,.147,D-.377,0xb97348,M.MAPLE)
 }
 for(let [x,y]of [[2.339,3.067],[6.445,3.099],[10.252,3.071]]){
  for(let v of [.75,2.742])p.pipe([x,3.517,v],[x,y,v],.012,iron,M.METAL)
  p.box(x,y,1.751,.311,.105,2.317,metal,M.METAL)
  p.box(x,y-.063,1.747,.244,.024,1.921,0x692c21,M.METAL)
  if(l)for(let i=-3;i<=3;i++)p.box(x+.036*i,y-.074,1.75,.012,.016,1.959,steel,M.METAL)
 }
}
function rail(f,l,w,d,base){
 if(base){
  f.box(0,.522,0,w,1.051,d,brick,M.BRICK)
  f.box(0,1.074,0,w+.06,.081,d+.068,white,M.LIMESTONE)
 }else{
  for(let j=0;j<=(l?10:3);j++)f.box(0,.062+j*(l?.098:.326),0,w,j%5?.027:.061,.05,iron,M.METAL)
  for(let i of [-1,0,1])f.box((w/2-.043)*i,.547,0,.052,1.063,.043,iron,M.METAL)
 }
}
function patio(plan){
 const f=q.sub(14.755,-7.024,-P)
 install(plan,f,canopy,null,13.426)
 function fence(t,w,d,b=false){
  tableBlock(plan,u,t,w,d)
  install(plan,t,(p,_,l)=>rail(p,l,w,d,b),0,w+.188)
 }
 for(let x of [.169,4.098,8.181,12.024]){
  const t=f.sub(x,3.211)
  fence(t,.618,.593,true)
  install(plan,t,(p,_,l)=>{
   p.box(0,2.184,0,.259,2.585,.267,oak,M.MAPLE)
   if(l)p.box(0,1.214,0,.287,.193,.288,iron,M.METAL)
  },null,.456)
 }
 for(let [a,b]of [[.49,3.778],[4.447,7.891],[8.468,11.718]])
  fence(f.sub((a+b)/2,3.213),b-a,a===.49?.376:.094,a===.49)
 fence(f.sub(12.024,1.497,P),2.882,.092)
 fence(q.sub(8.49,-2.93,-P),3.601,.109)
 fence(q.sub(9.726,-1.179),2.449,.091)
 const t=q.sub(9.084,-.481)
 tableBlock(plan,u,t,2.313,.851)
 install(plan,t,(p,_,l)=>{
  p.box(0,.291,0,2.319,.581,.846,khaki,M.TRAVERTINE)
  p.flat(0,.589,0,2.113,.697,0x564237,M.SOIL)
  if(l){
   const R=rng(6412)
   for(let i=0;i<45;i++)blades(p,R.b(-1.047,1.045),.593,R.b(-.339,.339),.398,R.b(.237,.661),i%3?0xab8756:0xb87c54,R,12)
  }
 },null,2.536)
 streetItem(plan,4.643,-113.17,pi/2,'bins',0,.148)
 const tables=[]
 for(let i=0;i<4;i++){
  const z=-7.895-i*2.805
  tables.push([16.403,z,0,1.263,[[35,29,20],[26,34],[],[30,36,31,24]][i]])
 }
 tables.push([9.98,-2.556,P,1.258,[31,30,25,29]])
 meals(plan,u,tables,{dish:dumplings,style:outdoor,wood:mahogany})
}

function line(plan){
 const main=q.sub(4.766,-9.903,-P)
 tableBlock(plan,u,main,7.561,.779)
 install(plan,main,(p,_,l)=>{
  p.box(0,.451,0,7.561,.875,.741,iron,M.STONE)
  p.box(0,workHeight-.023,0,7.57,.046,.826,lead,M.BLACK_TERRAZZO)
  p.box(0,1.017,.381,7.596,.216,.137,metal,M.METAL)
  for(let x of [-3.734,-.12,3.711])p.box(x,1.613,.354,.033,1.043,.044,iron,M.METAL)
  casement(p,l,-3.722,3.717,1.126,2.093,2,iron,.342,.074,0,.138,.025)
  p.box(0,3.934,0,7.68,2.738,1.011,metal,M.METAL)
  for(let j=0;j<(l?41:21);j++){
   let x=(j-(l?20:10))*(l?.185:.37)
   p.box(x,j%2?3.164:3.574,.541,.043,.868,.098,j%3?0x935f46:0xc0927a,M.MAPLE)
  }
  if(l)for(let j=0;j<7;j++){
   p.box(j*1.134-3.412,2.518,-.161,.719,.077,.203,moon,M.GLOW)
   if(j%3!==2){
    p.box(j*1.134-3.331,workHeight+.039,-.021,.428,.09,.501,0xada599,M.CHROME)
    for(let k=0;k<9;k++){
     p.ball(j*1.134-3.457+(k%3)*.117,workHeight+.104,-.147+Math.floor(k/3)*.119,.044,white,M.MATTE,.037,.044,7)
    }
   }
  }
 },null,4.253)
 for(let [x,roll]of [[-1.063,true],[2.339,false]]){
  const f=main.sub(x,-.762,P)
  plan.stand(f,roll?100:96,roll?white:iron,roll?'dough':'mix')
  install(plan,f,(p,_,l)=>{
   if(!l)return
   const r=p.sub(0,0,0,workHeight)
   if(roll){
    r.box(.523,.018,0,.313,.036,.349,flax,M.MAPLE)
    r.ball(.512,.035,0,.144,0xf5e5c1,M.MATTE,.008,.129,17)
   }else{
    r.pole(reach,0,.003,.087,.074,0xaba699,M.CHROME,.149,16)
    r.pole(reach,0,.082,.009,.134,0xaa6358,M.MATTE,.134,17)
    for(let i=0;i<21;i++)r.sub(reach,0,i*2.398).box(.053+.005*(i%11),.091,0,.008,.013,.022,i%3?0x6d7d3b:flax,M.MATTE)
   }
  },null,.961)
 }
 const z=q.sub(1.644,-9.862,-P)
 tableBlock(plan,u,z.sub(0,-.487),7.792,1.38)
 install(plan,z,(p,_,l)=>{
  p.box(0,2.331,-1.122,7.921,5.398,.129,0xd1c5ad,M.TILE)
  p.box(0,.438,-.662,7.963,.887,1.083,steel,M.METAL)
  p.box(0,2.609,-.626,7.268,.747,1.288,0x9c998a,M.METAL)
  p.box(0,2.186,-.437,7.12,.095,.154,moon,M.GLOW)
  for(let j=0;j<7;j++){
   const x=j*1.02-3.03
   p.box(x,.913,-.682,.965,.107,1.146,0xaaa696,M.CHROME)
   for(let i=0;i<j%4+1;i++)p.pole(x,-.542,.963+i*.133,.128,.263,flax,M.PLANK,.263,16)
   if(l)p.pole(x,-.542,.959+(j%4+1)*.133,.053,.278,0xc9aa75,M.MAPLE,.274,16)
  }
 },null,4.553)
 tableBlock(plan,u,q.sub(.139,-5.854),4.509,.296)
 tableBlock(plan,u,q.sub(1.922,-2.825),.427,5.477)
 tableBlock(plan,u,q.sub(3.582,-14.195),8.412,.267)
 install(plan,q,(p,_,l)=>{
  p.box(.047,H*.5,-5.858,4.228,H,.299,0xb3a99a,M.STUCCO)
  p.box(1.934,H*.5,-2.961,.452,H,5.841,0xb2aea3,M.STUCCO)
  p.box(1.942,.552,-2.967,.489,1.108,5.863,blue,M.MAPLE)
  p.box(2.187,1.148,-3.553,.076,2.297,1.089,lead,M.METAL)
  p.box(2.221,1.135,-3.553,.074,2.269,1.01,0x473e3c,M.MAPLE)
  p.box(2.27,1.158,-3.895,.086,.038,.269,white,M.METAL)
  const r=p.sub(2.316,-1.868,-P)
  halfMoon(r,0,2.672,.009,1.094,true)
  sign(r,0,2.249,.012,1.263,.228,'DUMPLING',0xff98ac,'Avenir Next',750,1,true)
  sign(r,0,2.026,.012,.785,.208,'TIME',0xff98ac,'Avenir Next',750,1,true)
  p.box(3.614,2.51,-14.181,8.268,5.143,.286,white,M.MATTE)
  p.box(3.332,4.744,-5.226,2.406,1.116,2.247,white,M.MATTE)
  p.box(3.332,.518,-5.269,2.095,1.026,.759,walnut,M.MAPLE)
  p.box(3.332,1.04,-5.269,2.118,.086,.799,steel,M.METAL)
  tablet(p,3.647,-5.173,1.085,l)
  p.box(2.666,1.561,-5.421,.675,.996,.623,metal,M.METAL)
  p.box(2.666,1.433,-5.069,.566,.627,.141,0x798083,M.GLASS)
  for(let i=0;i<3;i++)p.pole(2.547+.105*i,-4.985,1.538,.059,.034,iron,M.METAL,.018,7)
 },null,15.896)
 tableBlock(plan,u,q.sub(3.332,-5.269),2.129,.875)
 visit(plan,u,[[2.552,-7.758,-1.481,46,white],[3.148,-12.812,-2.961,47,white]])
}

function diningRoom(plan){
 // The pink half-moon runs nearly the full height of the wall over
 // the green banquette. Keep the neon and the TV off the illustration.
 const rose=q.sub(5.238,-14.076)
 install(plan,rose,(p,_,l)=>{
  p.box(4.601,2.644,-.11,9.289,5.312,.216,pink,M.STUCCO)
  p.box(4.601,.603,.029,9.289,1.193,.071,mint,M.FABRIC)
  halfMoon(p,7.636,2.721,.021,5.881)
  p.box(4.072,2.764,.069,1.556,.931,.166,iron,M.METAL)
  p.box(4.071,2.763,.152,1.48,.843,.017,0x353037,M.GLASS)
  p.box(1.008,1.16,.064,1.129,2.319,.102,iron,M.METAL)
  p.box(1.008,1.122,.114,.977,2.159,.065,0x545153,M.MAPLE)
  p.box(1.008,1.295,.16,.803,1.549,.054,0x84959a,M.GLASS)
  p.box(1.008,1.059,.195,1.046,.16,.047,iron,M.METAL)
  sign(p,.991,3.171,.024,2.117,.364,'dumpling',moon,'Snell Roundhand',682,1,true)
  sign(p,1.435,2.871,.023,1.392,.314,'time',moon,'Snell Roundhand',685,1,true)
  p.box(1.008,2.506,.128,.519,.241,.164,0x33764d,M.METAL)
  sign(p,1.008,2.502,.219,.438,.148,'EXIT',white,'Sans',698,2,true)
  if(l)for(let i=0;i<22;i++)p.box(2.062+i*.336,.721,.078,.009,.858,.026,0x657877,M.PLANK)
 },null,10.468)
 const bay=q.sub(10.803,-13.637)
 tableBlock(plan,u,bay,7.377,.802)
 install(plan,bay,(p,_,l)=>{
  p.box(0,.211,0,7.358,.421,.791,metal,M.MAPLE)
  rounded(p,.322,.143,7.33,.785,.061,mint,M.FABRIC)
  for(let i=0;i<12;i++)rounded(p.sub(.608*(i-5.5),-.311),.441,.594,.602,.164,.047,mint,M.FABRIC,4)
 },null,4.102)
 const windows=q.sub(14.164,-8.766,P)
 tableBlock(plan,u,windows,8.807,.685)
 install(plan,windows,(p,_,l)=>{
  p.box(0,.204,0,8.8,.401,.651,blue,M.PLANK)
  p.box(0,.404,.024,8.796,.121,.688,mint,M.FABRIC)
  p.box(0,.726,-.295,8.799,.72,.143,mint,M.FABRIC)
 },null,4.703)
 const islet=q.sub(9.373,-5.623)
 tableBlock(plan,u,islet,1.93,.623)
 install(plan,islet,(p,_,l)=>{
  rounded(p,.005,.991,1.908,.646,.088,blue,M.MAPLE)
  // Semi-circular acrylic end cap and a low rattan cupboard.
  p.disk(0,.971,-.119,.829,.824,0x923f65,M.GLAZE,36)
  p.disk(0,.976,-.156,.821,.811,0xa44670,M.GLAZE,36)
  p.box(0,.976,0,1.906,.126,.665,iron,M.MAPLE)
  if(l)for(let s of sides)p.box(.444*s,.498,-.338,.793,.729,.041,flax,M.PLANK)
 },null,1.45)
 const host=q.sub(10.269,-7.422,-.057)
 tableBlock(plan,u,host,.861,.793)
 install(plan,host,(f,_,l)=>{
  rounded(f,.006,1.043,.852,.779,.093,iron,M.MAPLE)
  rounded(f,1.049,.049,.872,.802,.086,0x292124,M.STONE)
  tablet(f.sub(0,0,-P),.023,0,1.097,l)
 },null,.856)
 const col=q.sub(6.471,-6.82)
 tableBlock(plan,u,col,.456,.473)
 install(plan,col,(p,_,l)=>{
  p.box(0,2.635,0,.393,5.27,.42,white,M.MATTE)
  p.box(0,.566,0,.466,1.132,.486,blue,M.MAPLE)
  p.box(0,1.121,0,.503,.081,.519,steel,M.MAPLE)
 },null,.579)
 visit(plan,u,[[9.227,-7.203,-.085,44,metal]])
 const rows=[
  [7.988,-12.831,0,1.266,[23,27,34,31],-1],
  [10.201,-12.831,0,1.294,[21,28],-1],
  [12.221,-12.831,0,1.242,[32,25,0,24],-1],
  [13.416,-10.496,P,1.217,[26,34,29,24],-1],
  [13.416,-8.728,P,1.204,[],-1],
  [13.416,-6.429,P,1.239,[34,31,27,29],-1],
  [6.443,-8.814,P,1.248,[29,35]],
  [9.542,-9.697,P,1.253,[22,24,30]],
  [4.156,-1.567,P,1.249,[35,21,25,33]],
  [6.547,-1.567,P,1.208,[]],
  [6.544,-4.334,P,1.222,[28,36]]
 ]
 meals(plan,u,rows,{place:bentwood,dish:dumplings,wood:0x735345})
 for(let [x,z,r]of [[3.517,-1.766,.437],[6.411,-1.912,.449],[6.347,-4.491,.526],[7.616,-7.982,.495],
  [10.002,-8.117,.674],[13.218,-6.318,.492],[13.227,-9.72,.533],[12.312,-12.362,.579],
  [9.64,-12.287,.466],[6.228,-11.974,.403]]){
  paperLamp(plan,q.sub(x,z),3.363+.237*sin(6.19*x+z),H,r)
 }
 install(plan,q,(p,_,l)=>{
  for(let [x,z,d]of [[5.35,-.414,6.718],[11.521,-7.103,6.327],[11.561,-9.321,9.407],[6.564,-9.222,9.71]]){
   const f=p.sub(x,z,x===5.35?-P:P)
   if(x===5.35)f.pipe([-.08,H-.376,0],[d,H-.375,0],.137,lead,M.METAL,.137,11)
   else f.pipe([-d/2,H-.341,0],[d/2,H-.341,0],.141,lead,M.METAL,.141,11)
   for(let i of [0,2.816]){
    f.pole(i,0,H-.649,.434,.108,white,M.MATTE,.106,9)
    f.pole(i,0,H-.706,.066,.311,white,M.METAL,.262,16)
    if(l)for(let j=0;j<4;j++)f.pole(i,0,H-.746-.016*j,.024,.272-.05*j,j%2?steel:stone,M.METAL,.275-.05*j,13)
   }
  }
  if(l)for(let j=0;j<54;j++){
   const w=j<15?5.331:12.318
   p.box(j<15?4.99:8.16,H-.067,-.296-.255*j,w,.126,.106,iron,M.METAL)
  }
 },null,18.882)
}
export function dumplingTime(plan){
 shell(plan,u,{front:4,height:H,paving:M.TERRAZZO,finish:0xb7ab9b,ceiling:0x211f20,wallColor:0xc6b7a7})
 cover(plan,u,H,7.521,brick,M.BRICK,[1,2,3])
 install(plan,q,shop,null,21.62)
 patio(plan)
 line(plan)
 diningRoom(plan)
}
