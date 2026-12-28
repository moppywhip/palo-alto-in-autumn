// Suite 65 order line, bar and walk-up window
import {pi,sin,cos,rng,tint,M} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {boarding} from './villageRoom.js'
import {paperCup,tray,ketchup} from './villageRoadsideTables.js'
import {rocks} from './stemware.js'
import {face,divider,counterRail} from './villageRoadsidePlan.js'
const chalk=0xfffbf0,lamp=0xffecd1,berry=0xb21719,neon=0xff4835,black=0x1f1a1b,iron=0x3a3635,gunmetal=0x595753,
      nickel=0x9a9995,silver=0xbac0c0,clay=0x795037,oak=0xb57848,birch=0xd8b17c,butter=0xf4d398
const soft=()=>pic('gott-window-cream',888,208,(c,w,h)=>{
 c.fillStyle='#bc2119';c.fillRect(0,0,w,h)
 c.strokeStyle='#f6e6cb';c.lineWidth=5;c.strokeRect(10,10,w-20,h-20)
 textFit(c,'SOFT SERVE',387,108,694,130,'Sans',855,'#fdf4de',1)
 c.fillStyle='#fff8e4'
 c.beginPath();c.moveTo(767,107);c.lineTo(803,182);c.lineTo(838,107);c.fill()
 for(let i=0;i<4;i++){
  c.beginPath();c.ellipse(803-i*1.7,95-i*15,45-i*10,12,-.082,0,Math.PI*2);c.fill()
 }
 c.beginPath();c.moveTo(787,46);c.lineTo(807,20);c.lineTo(809,46);c.fill()
})
const swirl=(q,l)=>{
 q.pole(0,0,.001,.086,.031,berry,M.MATTE,.044,9)
 q.pole(0,0,.083,.007,.046,chalk,M.MATTE,.046,10)
 for(let j=0;j<4;j++){
  q.ball(.004*sin(3*j),.095+.019*j,0,.041-j*.008,chalk,M.GLAZE,.023,.043-.009*j,7)
 }
}
export function serviceWindow(f,l){
 const x=84.117,w=4.502
 const q=f.sub(x,face)
 boarding(q,0,.481,0,w,.96,chalk,.188,.154)
 q.box(0,.126,.102,w,.226,.097,iron,M.METAL)
 q.box(0,.983,.184,w,.084,.788,black,M.STONE)
 q.box(0,1.034,.193,w-.006,.022,.766,oak,M.PLANK)
 for(let j=-2;j<=2;j++){
  q.box(j*1.11,1.72,0,.081,1.393,.189,chalk,M.PLANK)
  if(l)q.beam([j*1.051,.437,.106],[j*1.051,.972,.487],.047,.056,iron,M.METAL)
 }
 for(let d of [-1,1]){
  q.front(d*1.667,1.682,.008,1.049,1.276,0x6d7777,M.GLASS)
  q.box(d*1.673,1.781,.071,1.08,.038,.034,iron,M.METAL)
  q.box(d*.566,2.244,.023,1.084,.293,.131,silver,M.METAL)
  if(l)for(let i=1;i<7;i++)q.box(d*.566,2.109+.042*i,.089,1.077,.009,.026,iron,M.METAL)
 }
 for(let [z,h,H,W]of [[.224,2.326,.333,3.037],[5.318,2.654,.663,3.329]]){
  q.box(0,h,z,W,H,.108,iron,M.METAL)
  q.front(0,h,z+.059,W-.052,H-.054,lamp,M.LIT,soft())
  if(z>1)for(let d of [-1,1])q.box(d*1.006,h+.188,z-.153,.062,.391,.288,iron,M.METAL)
 }
 if(!l)return
 for(let j of [0,1]){
  let c=q.sub(.58+.133*j,.339,.202*j,1.046)
  swirl(c,l)
 }
 q.box(-.691,1.156,.278,.314,.214,.083,black,M.METAL)
 q.box(-.691,1.179,.321,.287,.147,.011,0xb3cfbf,M.GLOW)
 sign(q,-.691,1.185,.329,.205,.057,'GOTT’S',iron,'Sans',805)
 for(let d of [-1,1]){
  q.box(d*1.637,1.59,.11,.616,.864,.031,clay,M.PLANK)
  q.front(d*1.637,1.59,.131,.595,.838,0xffffff,M.SIGN,menu(2))
 }
}
const menuRows=[
 [['BURGERS','Hamburger','Cheeseburger','Double Cheeseburger','California Burger','Ahi Burger'],
  ['SANDWICHES','Chicken Sandwich','Grilled Cheese','Hot Dog']],
 [['SALADS','Cobb','Caesar','Chinese Chicken'],['SIDES','Fries','Garlic Fries','Sweet Potato Fries','Cheese Fries','Chili Cheese Fries','Veggies & Hummus']],
 [['SOFT SERVE','Vanilla','Chocolate','Swirl'],['SHAKES','Chocolate','Vanilla','Strawberry'],['DRINKS','Lemonade','Iced Tea','Fountain Soda']]
]
function menu(i){
 return pic('gott-letterpress-'+i,412,523,(c,w,h)=>{
  c.fillStyle='#f9f6e7';c.fillRect(0,0,w,h)
  c.strokeStyle='#9c433c';c.lineWidth=3;c.strokeRect(7,7,w-14,h-14)
  textFit(c,'GOTT’S  ROADSIDE',w/2,38,337,38,'Sans',874,'#252321',1)
  let y=64
  for(let [name,...items]of menuRows[i]){
   y+=31;textFit(c,name,w/2,y,301,28,'Sans',801,'#ac2317',2)
   c.fillStyle='#caa996';c.fillRect(32,y+17,w-64,1.7)
   y+=14
   for(let t of items){
    y+=31;textFit(c,t,w/2,y,319,22,'Fraunces',540,'#3b2a1c',1)
   }
  }
 })
}
function menuStand(f,l){
 f.box(65.912,.154,73.753,3.359,.064,.203,gunmetal,M.METAL)
 for(let i=0;i<3;i++){
  const x=64.794+i*1.118,q=f.sub(x,73.739,(1-i)*-.109)
  q.box(0,1.431,0,1.104,1.444,.107,iron,M.METAL)
  q.front(0,1.431,.057,1.072,1.401,chalk,M.LIT,menu(i))
  for(let d of [-1,1]){
   q.box(d*.45,.411,0,.053,.816,.044,nickel,M.METAL)
   q.box(d*.45,.041,0,.126,.044,.273,gunmetal,M.METAL)
   if(l===2)q.box(d*.528,1.431,.061,.009,1.398,.014,silver,M.CHROME)
  }
 }
}


// Red channel letters with individual cream cores; use short mitred
// strokes around a dark red face so the sides catch the light edge on.
function eat(f,l){
 const q=f.sub(divider,77.474,-pi/2)
 q.box(0,1.241,0,3.781,2.482,.154,clay,M.PLANK)
 for(let i=0;i<3;i++){
  const x=(i-1)*1.221
  boarding(q,x,1.758,.123,1.167,1.382,oak,.121,.106)
  q.box(x,2.393,.211,1.222,.092,.112,iron,M.METAL)
 }
 for(let u of [-1.5,-.5,.5,1.5]){
  q.box(u*1.221,1.329,.188,.086,2.652,.089,iron,M.METAL)
  if(l)q.box(u*1.221,1.743,.234,.018,1.332,.01,silver,M.CHROME)
 }
 q.box(0,2.594,0,3.937,.186,.46,black,M.METAL)
 q.box(0,.443,0,3.783,.886,.643,clay,M.PLANK)
 q.box(0,.921,0,3.949,.095,.754,silver,M.METAL)
 q.box(0,.987,0,3.951,.043,.748,black,M.STONE)
 const strokes=[
  [[-.34,-.43],[-.34,.43],[.335,.43]],[[-.34,.004],[.227,.004]],[[-.34,-.43],[.34,-.43]],
  [[.835,-.451],[1.176,.439],[1.278,.439],[1.618,-.451]],[[.905,-.146],[1.527,-.146]],
  [[2.068,.43],[2.815,.43]],[[2.442,.43],[2.442,-.451]]]
 for(let line of strokes)for(let i=1;i<line.length;i++){
  const point=([x,y],z)=>[x-1.221,1.766+y,z]
  const a=line[i-1],b=line[i]
  for(let [z,r,c,m]of [[.231,.103,0x771008,M.METAL],[.28,.089,0xc81606,M.GLOW],[.315,.054,neon,M.GLOW]]){
   if(!l&&z>.28)continue
   q.pipe(point(a,z),point(b,z),r,c,m,r,9)
   if(z>.26)for(let t of i===1?[a,b]:[b])q.ball(...point(t,z),r,c,m,r,r,6)
  }
 }
 if(!l)return
 for(let i=0;i<7;i++){
  const u=q.sub((i-3)*.526,-.191,pi,1.009)
  if(i%2===1)ketchup(u,l,1)
  else{
   u.box(0,.123,0,.282,.244,.186,nickel,M.METAL)
   u.box(0,.143,.093,.241,.142,.026,black,M.METAL)
   u.box(0,.104,.127,.19,.107,.048,chalk,M.MATTE)
  }
 }
}
function game(){
 return pic('gott-game-field',416,240,(c,w,h)=>{
  const r=rng(307)
  for(let j=0;j<11;j++){
   c.fillStyle=j%2?'#32895a':'#29794c';c.fillRect(j*39,0,39,h)
   c.fillStyle='#e5eed8';c.fillRect(j*39,0,2,h)
   for(let y of [64,167])for(let v=1;v<=4;v++)c.fillRect(j*39+7.8*v,y,1.2,6)
  }
  for(let d of [-1,1])for(let i=0;i<11;i++){
   const x=199+d*(i>6?r.b(48,150):14+r()*11),y=(i>6?r.b(24,197):64+i*14)
   c.fillStyle='#29543f';c.beginPath();c.ellipse(x+3,y+4,9,5,.372,0,2*pi);c.fill()
   c.fillStyle=d<0?'#e8ead8':'#a61327';c.fillRect(x-6,y-7,13,12)
   c.fillStyle=d<0?'#ad0c22':'#f7f1e3';c.fillRect(x+3*d-4,y-12,8,9)
  }
  c.fillStyle='#131d21';c.fillRect(8,201,401,33)
  for(let i=0;i<2;i++){
   c.fillStyle=i?'#384460':'#ab2022';c.fillRect(19+118*i,204,108,28)
   textFit(c,i?'AWAY   14':'HOME   21',71+118*i,218,96,14,'Sans',710,'#ffffff')
  }
  textFit(c,'4TH     2 : 18',328,218,119,16,'Sans',770,'#ffffff',1)
 })
}
function screen(q,y,z){
 q.box(0,y,z,1.346,.792,.112,black,M.METAL)
 q.front(0,y,z+.061,1.302,.749,0xffffff,M.LIT,game())
}
function bottle(q,l,c,k){
 q.pole(0,0,0,.178,.035,c,M.GLAZE,.034,7)
 q.pole(0,0,.177,.041,.034,c,M.GLAZE,.014,7)
 q.pole(0,0,.216,.082,.014,c,M.GLAZE,.012,7)
 q.pole(0,0,.273,.036,.016,k%3?iron:berry,M.METAL,.016,6)
 if(l===2){
  q.pole(0,0,.036,.093,.0354,[chalk,butter,clay,iron][k%4],M.MATTE,.0357,7,false)
  q.pole(0,0,.048,.011,.0362,k%2?berry:oak,M.MATTE,.0362,7,false)
 }
}


function bar(f,l){
 const r=rng(25382)
 // Continuous oak top with a mitered return. The leg of the L tucks
 // under the corner of the weatherboard wall toward Paper Source.
 const q=f.sub(counterRail.long,74.303,-pi/2)
 const back=f.sub(59.608,73.345,-pi/2)
 back.box(0,.478,0,5.505,.953,.947,silver,M.METAL)
 back.box(0,1.648,-.191,5.531,1.394,.133,iron,M.METAL)
 back.box(0,.987,0,5.534,.074,1,gunmetal,M.STONE)
 for(let j=0;j<=2;j++){
  const X=(j-1)*1.709
  screen(back.sub(X,0),1.991,.148)
  back.box(X,1.569,.068,1.731,.038,.435,silver,M.METAL)
  back.box(X,1.521,.142,1.667,.039,.133,lamp,M.GLOW)
  if(l)for(let i=0;i<13;i++){
   const u=back.sub(X+(i-6)*.124,.025+r.b(-.022,.026),r.b(-.264,.18),1.589)
   bottle(u,l,r.pick([0x3a4724,0x241c1b,0x583217,0x4a583e]),i)
  }
  if(l)for(let i=0;i<8;i++){
   let x=X+(i-3.5)*.191
   back.pipe([x,1.347,-.101],[x,1.347,.163],.021,nickel,M.CHROME,.018,7)
   back.pole(x,.152,1.299,.158,.012,nickel,M.CHROME,.017,6)
   back.pole(x,.155,1.389,.107,.026,[berry,black,oak,butter][i%4],M.GLAZE,.028,6)
   back.pole(x,.211,1.263,.084,.012,silver,M.CHROME,.013,5)
   back.box(x,1.348,.179,.079,.033,.082,nickel,M.CHROME)
   if(l===2)back.box(x,1.065,.183,.144,.022,.238,nickel,M.METAL)
  }
 }
 function counter(t,w){
  t.box(0,.114,-.067,w-.095,.214,.613,iron,M.METAL)
  for(let i=0;i<7;i++)t.box(0,.262+i*.102,-.067,w-.058,.101,.622,tint(birch,r.b(.88,1.091)),M.PLANK)
  t.box(0,.933,-.067,w-.049,.093,.611,lamp,M.GLOW)
  t.box(0,1.003,0,w,.078,.857,butter,M.PLANK)
  if(!l)return
  const {top,z}=counterRail
  t.pipe([-.472*w,top-.024,z],[.472*w,top-.024,z],.024,iron,M.METAL,.024,8)
  for(let i=0;i<4;i++){
   let x=w*(i-1.5)*.27
   t.pipe([x,.243,.176],[x,.243,.43],.019,iron,M.METAL,.019,7)
   t.box(x,.965,.276,.033,.07,.157,iron,M.METAL)
  }
 }
 counter(q,5.694)
 counter(f.sub(61.052,counterRail.short),2.438)
 f.box(60.445,.927,77.159,1.167,.136,.18,nickel,M.METAL)
 if(l)for(let i=0;i<3;i++){
  let u=q.sub(-1.308+1.321*i,-.218,0,1.043)
  u.box(0,.053,0,.281,.107,.187,clay,M.PLANK)
  for(let j=-1;j<2;j++)bottle(u.sub(.084*j,0,0,.059),l,j?0xb43317:0x61321f,j+2)
 }
 // A blackened collector over the corner and the two boards over the line.
 for(let [x,z,w,d]of [[61.643,74.217,.295,6.29],[60.657,77.425,2.284,.302],[65.917,73.732,3.601,.154],[divider,77.449,.292,3.939]]){
  f.box(x,2.591,z,w,.178,d,black,M.METAL)
  for(let v of [-1,1])f.pole(x+v*w*.394,z+v*d*.402,2.658,.479,.022,iron,M.METAL,.017,6)
 }
}
function prep(f,l){
 const r=rng(29153)
 const q=f.sub(69.469,71.632)
 q.box(0,.442,0,13.369,.886,.637,iron,M.METAL)
 for(let i=0;i<8;i++)q.box(0,.127+i*.105,.328,13.383,.102,.014,tint(oak,r.b(.894,1.013)),M.PLANK)
 q.box(0,.935,-.014,13.471,.119,.713,silver,M.METAL)
 q.box(0,.989,-.013,13.487,.047,.756,black,M.STONE)
 q.box(0,2.469,-.482,13.49,.269,1.191,chalk,M.PLANK)
 q.box(0,2.32,-.045,13.31,.042,.157,lamp,M.GLOW)
 q.box(0,.422,-1.595,13.478,.848,.432,silver,M.METAL)
 q.box(0,.885,-1.607,13.49,.091,.466,gunmetal,M.STONE)
 q.box(0,1.432,-1.762,13.478,.971,.103,nickel,M.METAL)
 q.box(0,2.131,-1.627,13.481,.436,.464,silver,M.METAL)
 for(let [x,w,t]of [[-3.194,1.194,'ORDER'],[4.614,1.401,'PICK UP']]){
  q.box(x,2.151,.054,w+.113,.327,.057,chalk,M.METAL)
  sign(q,x,2.153,.089,w-.068,.224,t,iron,'Sans',838,6)
 }
 const shelf=f.sub(74.182,72.266)
 shelf.box(0,.481,0,3.671,.962,.588,clay,M.PLANK)
 shelf.box(0,1.019,0,3.755,.129,.628,birch,M.PLANK)
 for(let j of [-1,1])shelf.box(j*1.801,.509,0,.104,1.018,.654,nickel,M.METAL)
 if(!l)return
 for(let [i,x]of [-4.644,-1.159,.893].entries()){
  const v=q.sub(x,.082,.15-.071*i,1.014)
  v.box(0,.075,0,.183,.173,.116,iron,M.METAL)
  v.box(0,.222,0,.399,.269,.054,black,M.METAL)
  v.box(0,.222,.027,.354,.228,.009,0xc5d2d2,M.GLOW)
  sign(v,0,.223,.037,.287,.071,'GOTT’S',iron,'Sans',847)
  v.box(.263,.145,.061,.101,.122,.074,black,M.METAL)
  v.box(.264,.158,.104,.07,.061,.011,0x90a393,M.GLASS)
  paperCup(v.sub(-.329,.087),l,i)
 }
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.539,v=shelf.sub(x,0,r.b(-.127,.127),1.084)
  if(i===0||i===4)tray(v,l,i+7)
  else{
   v.box(0,.178,0,.268,.358,.198,tint(0xbe9264,r.b(.872,1.112)),M.MATTE)
   v.box(0,.356,0,.274,.044,.181,0xb58d5a,M.MATTE)
   v.box(0,.192,.103,.196,.08,.008,0xf4dfb4,M.MATTE)
   sign(v,0,.196,.109,.176,.045,'GOTT’S',iron,'Sans',834)
   for(let d of [-1,1])for(let k=0;k<6;k++){
    const P=a=>[.059*cos(a),.349+.107*sin(a),d*.057]
    v.pipe(P(k*pi/6),P((k+1)*pi/6),.006,clay,M.PLANK,.006,5)
   }
  }
 }
 for(let i=0;i<18;i++){
  const x=(i-8.5)*.73
  q.box(x,.513,-1.37,.697,.599,.047,ashSteel,M.METAL)
  q.box(x,.711,-1.322,.259,.031,.064,gunmetal,M.CHROME)
  q.box(x,1.817,-1.637,.701,.193,.284,iron,M.METAL)
  if(i%3===0){
   q.box(x,1.197,-1.539,.613,.511,.284,silver,M.METAL)
   q.box(x,1.198,-1.395,.489,.386,.022,iron,M.METAL)
   for(let k=0;k<4;k++)q.box(x,1.082+k*.079,-1.379,.471,.011,.036,nickel,M.METAL)
  }else for(let k=-2;k<=2;k++){
   let v=q.sub(x+k*.101,-1.513,0,.932)
   v.pole(0,0,0,.152,.038,k%2?chalk:berry,M.GLAZE,.033,7)
   v.pole(0,0,.152,.063,.037,oak,M.GLAZE,.006,7)
  }
 }
}
const ashSteel=0xa6a8a5


function drinks(f,l){
 const q=f.sub(89.377,76.058,pi/2)
 q.box(0,.474,0,6.708,.945,.844,gunmetal,M.METAL)
 q.box(0,.962,0,6.737,.061,.92,black,M.STONE)
 q.box(0,1.351,-.303,6.542,.777,.254,nickel,M.METAL)
 for(let i=0;i<4;i++){
  const u=q.sub((i-1.5)*1.504,.062)
  u.box(0,1.945,-.061,1.418,.464,.618,silver,M.METAL)
  u.box(0,1.963,.269,1.336,.348,.031,i%2?iron:berry,M.METAL)
  sign(u,0,1.955,.289,1.072,.179,['ICED TEA','LEMONADE','FOUNTAIN','WATER'][i],chalk,'Sans',699,2)
  u.box(0,1.024,.16,1.277,.063,.416,silver,M.METAL)
  if(!l)continue
  for(let x=-.539;x<.636;x+=.215){
   u.box(x,1.686,.096,.122,.136,.168,black,M.METAL)
   u.pole(x,.122,1.542,.089,.03,black,M.METAL,.039,6)
   u.box(x,1.385,.002,.068,.338,.025,iron,M.METAL)
   u.box(x,1.608,.169,.114,.091,.021,x<0?butter:chalk,M.MATTE)
  }
  if(l===2)for(let v=-.59;v<.616;v+=.043)u.box(v,1.061,.164,.013,.01,.371,black,M.METAL)
 }
 for(let [x,z,w]of [[89.255,80.418,1.927],[89.076,70.952,1.845],[62.938,81.057,2.351]]){
  const v=f.sub(x,z,x>86?pi/2:pi)
  const D=x>86?1.044:.589
  v.box(0,.463,0,w,.926,D,clay,M.PLANK)
  v.box(0,.966,0,w+.042,.109,D+.046,iron,M.METAL)
  v.box(0,1.248,-D*.392,w,.522,.084,oak,M.PLANK)
  v.box(0,1.511,0,w+.052,.091,D+.031,birch,M.PLANK)
  if(!l)continue
  for(let j=0;j<3;j++){
   const p=v.sub((j-1)*.321*w,0)
   p.box(0,.438,D*.5,w*.282,.763,.048,oak,M.PLANK)
   p.box(0,.637,D*.5+.023,.321,.26,.012,iron,M.METAL)
   sign(p,0,.382,D*.5+.032,w*.262,.061,['COMPOST','BOTTLES','LANDFILL'][j],chalk,'Sans',622)
   if(j!==1)for(let i=0;i<6+j;i++)p.box(0,1.573+i*.019,0,.385,.016,.271,gunmetal,M.METAL)
  }
 }
}
export function barAndKitchen(f,l){
 menuStand(f,l);eat(f,l);bar(f,l);prep(f,l);drinks(f,l)
}
