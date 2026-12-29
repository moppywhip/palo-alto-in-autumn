import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {fieldPrint} from './restaurantPrints.js'
import {goblet} from './stemware.js'
import {perimeter,cap,grating,strip} from './westJoinery.js'

// Saint Michael's Alley faces Homer. All salon furniture and the sidewalk
// tables use the same local axes as the black mullions and white fabric.
const plaster=0xe4d9c6,terracotta=0xbe6a52,oak=0x935831,ebony=0x382522
const milk=0xf5edde,powder=0x3e3731,weave=0x4f3931,burgundy=0x6f2b32
const homer=b=>new Frame(b,-114.015,432.9,pi)
const bays=4
const span=19.163/bays
const face=(b,k)=>homer(b).sub(span*(k-1.5),0)
function walnutSeat(q,l,indoors){
 const c=indoors?ebony:weave
 q.box(0,.434,0,.462,.088,.448,c,indoors?M.PLANK:M.METAL)
 if(indoors)q.box(0,.486,0,.413,.051,.404,0xe6c69e,M.FABRIC)
 if(!l){
  q.box(0,.727,-.213,.451,.563,.063,c,M.PLANK)
  q.box(0,.247,-.031,.306,.391,.318,c,M.PLANK)
  return
 }
 for(let d of [-1,1]){
  q.beam([d*.212,.014,.208],[d*.188,.441,.191],.041,.045,c,M.PLANK)
  q.beam([d*.221,.013,-.225],[d*.187,.506,-.179],.045,.045,c,M.PLANK)
  q.beam([d*.187,.504,-.179],[d*.213,1.034,-.26],.042,.041,c,M.PLANK)
  if(!indoors){
   q.beam([d*.213,.684,-.187],[d*.213,.68,.217],.034,.034,c,M.METAL)
   q.beam([d*.215,.444,.211],[d*.215,.682,.196],.029,.029,c,M.METAL)
  }
 }
 q.box(0,.999,-.254,.461,.123,.044,c,M.PLANK)
 if(indoors){
  for(let i=-2;i<=2;i++)q.beam([i*.072,.438,-.176],[i*.072,.975,-.248],.024,.027,c,M.PLANK)
 }else{
  q.box(0,.763,-.221,.403,.361,.056,c,M.FABRIC)
  if(l>1)for(let j=-2;j<=2;j++)q.box(0,.746+j*.058,-.267,.423,.009,.023,0x816858,M.PLANK)
 }
}
function clothTable(q,l,indoors=true,meal=1){
 const c=indoors?milk:0x51463e
 q.box(0,.742,0,.832,.057,.819,c,indoors?M.FABRIC:M.PLANK)
 q.pole(0,0,.041,.711,.056,ebony,M.METAL)
 q.pole(0,0,.016,.063,.287,ebony,M.METAL,.173,9)
 if(indoors){
  q.box(0,.582,0,.883,.297,.862,c,M.FABRIC)
  if(l===2)for(let s of [-1,1])for(let i of [-1,1]){
   q.beam([s*.421,.7,i*.413],[s*.447,.316,i*.476],.094,.077,0xe3d6bf,M.FABRIC)
  }
 }
 if(!l||!meal)return
 q.pole(.013,.044,.774,.11,.047,0x356056,M.GLASS,.034,9)
 for(let j=-1;j<=1;j++){
  q.pipe([0,.854,.04],[.044*j,.956+.024*(j%2),.09],.005,0x5b7532,M.PLANK)
  q.ball(.044*j,.956+.024*(j%2),.09,.034,j?0xe79061:0xf8e0a6,M.FABRIC,.033,.033,5)
 }
 if(l<2)return
 for(let d of [-1,1]){
  q.pole(.244*d,.032,.777,.013,.112,milk,M.STONE,.129,11)
  goblet(q.sub(.202*d,-.194,0,.777),l,meal===2?burgundy:0,.183)
  q.box(.277*d,.788,.199,.152,.023,.053,0xd0bc99,M.FABRIC)
 }
}
function diningPair(q,l,indoor,occupied){
 clothTable(q,l,indoor,occupied)
 for(let d of [-1,1])walnutSeat(q.sub(d*.626,0,d*pi/2),l,indoor)
}
function artprint(v,l,i){
 v.box(0,0,0,.923,.745,.058,ebony,M.PLANK)
 v.front(0,0,.032,.854,.684,milk,M.MATTE)
 if(l)v.front(0,0,.035,.638,.483,0xffffff,M.SIGN,fieldPrint(i))
}
function lantern(q,x,y,z,l){
 q.box(x,y,z,.126,.235,.215,0x393630,M.METAL)
 q.box(x,y,z+.113,.204,.319,.157,0xffe1ae,M.GLOW)
 q.box(x,y+.193,z+.117,.244,.076,.216,ebony,M.METAL)
 q.box(x,y-.188,z+.117,.244,.053,.217,ebony,M.METAL)
 if(l)for(let d of [-1,1])q.box(x+d*.095,y,z+.184,.024,.36,.022,0x33312e,M.METAL)
}
function michaelRoom(q,l,index){
 const entrance=index===2
 let u=span-.036
 room(q,u,3.276,6.394,terracotta,0x775132,0xb58469,.156,0,index===3?1:0)
 let inner=q.sub(0,0,0,.156)
 let rear=inner.sub(0,-5.975)
 rear.box(0,.904,-.122,u,.551,.36,ebony,M.PLANK)
 rear.box(0,.511,0,u,.167,.568,burgundy,M.FABRIC)
 rear.box(0,.233,0,u,.477,.398,ebony,M.PLANK)
 if(index===0){
  const bar=inner.sub(-.424,-3.228)
  counter(bar,3.676,1.067,.983,0x81432e,0xb47142,M.PLANK,0)
  if(l)for(let j=0;j<3;j++)walnutSeat(bar.sub(-1.046+j*1.099,.836,pi),l,true)
  bar.box(0,1.058,.024,3.822,.089,1.099,oak,M.PLANK)
  if(l)for(let k=0;k<11;k++){
   let x=-1.452+k*.287
   bar.pole(x,-.341,1.094,.163,.041,k%2?0x284c37:0x6e382c,M.GLASS)
   bar.pole(x,-.341,1.244,.092,.021,0x364137,M.GLASS)
  }
 }else{
  for(let j=0;j<2;j++){
   let k=inner.sub((j-.5)*2.368,-4.739,.084*(j-.5))
   clothTable(k,l,true,1)
   walnutSeat(k.sub(0,.744,pi),l,true)
  }
 }
 if(!entrance){
  // Leave a glimpse of the hanging lights and banquette between tables.
  let k=inner.sub(.028,-1.376,index===0?.164:-.058)
  diningPair(k,l,true,index)
 }else{
  counter(inner.sub(-1.402,-2.083),1.142,1.123,.603,0x4a3029,oak,M.PLANK,0)
  inner.box(-1.401,1.148,-2.079,.277,.034,.349,0x352d28,M.PLANK)
 }
 if(!l)return
 for(let j=-1;j<=1;j++){
  let p=inner.sub(j*1.319,-6.36,0,2.044)
  artprint(p,l,j+index)
 }
 for(let i=0;i<3;i++){
  let v=inner.sub(.534*(i%2-.5),-1.311-i*1.728)
  v.pole(0,0,2.327,.814,.014,ebony,M.METAL)
  v.pole(0,0,2.112,.247,.097,0xffdfa2,M.GLOW,.092,9)
  v.pole(0,0,2.101,.029,.102,0xbca47d,M.METAL,.103,9)
 }
 let table=inner.sub(1.691,-4.312)
 table.box(0,.427,0,.739,.853,.872,ebony,M.PLANK)
 table.box(0,.911,0,.783,.145,.899,honey,M.PLANK)
 table.ball(0,1.184,0,.174,0x2c6649,M.STONE,.231,.174,8)
 table.pole(0,0,1.329,.292,.02,bronze,M.METAL)
 table.pole(0,0,1.481,.243,.249,0xf6cd88,M.GLOW,.194,10)
}
const honey=0xd69862
function window(p,w,l,entrance){
 const trim=0x352e28
 if(entrance){
  entry(p,0,-.184,2.136,2.969,trim,l,'140',true,2.411)
  for(let side of [-1,1]){
   glazing(p,side*(w+2.139)/4,(w-2.123)/2,.237,2.946,1,trim,l,-.16,2.432)
   p.box(side*.671,.586,-.106,.739,.612,.122,ebony,M.PLANK)
  }
  if(l){
   let a=p.sub(0,.426,pi*.5)
   a.box(0,2.773,0,.173,.153,.164,ebony,M.METAL)
   p.flat(0,.163,.589,2.176,.946,0x8d6853,M.MATTE)
  }
 }else{
  glazing(p,0,w,.391,2.944,2,trim,l,-.171,2.498,.078,.401)
  p.box(0,.246,-.083,w,.389,.271,0x594a37,M.STONE)
  p.box(0,.422,-.096,w+.03,.081,.346,trim,M.PLANK)
  if(l)for(let j of [-1,1])p.box(j*w*.253,2.719,-.126,.037,.467,.047,trim,M.PLANK)
 }
}
function canopyName(q,l,w,d){
 shade(q,0,3.797,w,.027,d,0xede8dd,l,'','Script',0,.318,.326)
 let y=3.794-d*.318
 q.box(0,y-.311,d+.011,w,.021,.052,0xc7bfae,M.METAL)
 if(l){
  sign(q,0,y-.154,d+.061,2.798,.247,'Saint Michael’s Alley',0x302625,'Script',550,1,false,true)
  for(let j=-2;j<=2;j++){
   const x=j*w*.216
   q.beam([x,3.731,.072],[x,y-.074,d+.011],.054,.051,0x746552,M.PLANK)
   q.beam([x,y-.097,.031],[x,y-.064,d+.019],.028,.031,0x605849,M.METAL)
  }
 }
}
function topiary(p,l,seed){
 const R=rng(seed),c=0x8c7755
 p.pole(0,0,.004,.752,.228,c,M.STONE,.332,4)
 p.pole(0,0,.746,.064,.339,0x998769,M.STONE,.336,4)
 p.pole(0,0,.804,.043,.303,0x4c3625,M.SOIL,.308,5)
 p.pole(0,0,.805,.683,.043,0x775639,M.BARK,.027,6)
 bush(p,0,1.139,0,.431,.788,0x405632,R,l)
 if(l)for(let d of [-1,1])bush(p,d*.195,.989,.103,.273,.539,0x335530,R,l)
}
function forecourt(b,l,g,dine){
 const q=homer(b),ground=.14
 const rows=[
  [-7.072,.94,.026,1],[-2.407,.901,-.025,0],[7.128,.914,-.063,2]
 ]
 for(let [j,[x,z,a,meal]] of rows.entries()){
  let p=q.sub(x,z,a,ground)
  if(g)g.rect(p,0,0,1.724,.699)
  else if(b)diningPair(p,l,false,meal)
  if(dine&&meal)for(let s of [-1,1])dine(p.sub(.627*s,0,s*pi/2),24+j*2+s)
 }
 if(dine)return
 for(let [i,x]of [-8.97,-4.72,-.17,4.912,9.051].entries()){
  let v=q.sub(x,.718,.729,.139)
  if(g)g.post(v,0,0,.31)
  else topiary(v,l,4831+i)
 }
}
export function restaurant(q,w,l){
 canopyName(q,l,w,2.311)
 for(let i=0;i<bays;i++){
  const v=face(q.b,i)
  michaelRoom(v,l,i)
  let W=i===2?3.639:3.245
  for(let d of [-1,1]){
   const x=.249*d*(span+W)
   v.box(x,1.937,-.17,.501*(span-W),3.892,.398,plaster,M.STUCCO)
   v.box(x,.353,-.164,.503*(span-W),.704,.411,0x79624e,M.STONE)
  }
  v.box(0,3.391,-.136,W,.972,.342,plaster,M.STUCCO)
  window(v,W,l,i===2)
  if(i!==2)for(let d of [-1,1])lantern(v,d*2.023,2.123,.097,l)
  if(i===2&&l){
   v.box(-2.042,1.683,.092,.471,.702,.122,ebony,M.PLANK)
   v.front(-2.042,1.685,.162,.393,.624,linen,M.MATTE)
   sign(v,-2.041,1.927,.168,.302,.049,'DINNER',ebony,'Serif',740,5)
   for(let j=0;j<6;j++)v.front(-2.042,1.822-j*.062,.172,.258-(j%2)*.082,.012,ebony,M.MATTE)
  }
 }
 forecourt(q.b,l)
}
const linen=0xefeada
export function coveredPatio(b,l){
 // Fabric over the garden on the High Street side. Follow the recessed
 // returns and place the vines and end planters off the walking path.
 const v=new Frame(b,-100.678,434.441,pi+.034)
 v.flat(0,.116,.871,7.976,2.937,0xbdb2a0,M.STONE)
 canopyName(v,l,7.192,2.829)
 for(let d of [-1,1]){
  v.box(d*3.516,1.599,2.709,.121,2.978,.118,0x594b41,M.METAL)
  v.box(d*3.516,.364,1.633,.421,.441,2.033,0x805944,M.PLANK)
  if(l)for(let k=0;k<4;k++)bush(v,d*3.516,.562,.79+k*.529,.292,.687,0x4f6737,rng(k+189),l)
 }
 v.box(0,2.954,2.679,7.133,.169,.223,0x6c5544,M.PLANK)
 for(let i=-1;i<=1;i++)diningPair(v.sub(2.123*i,1.294,.035*i,.119),l,false,i===0?2:1)
 if(l){
  v.box(0,.475,2.754,6.683,.726,.081,0x302f2e,M.METAL)
  for(let j=-2;j<=2;j++)v.box(j*1.526,.962,2.806,.253,.338,.304,0x74513c,M.PLANK)
  for(let j=0;j<14;j++)bush(v,3.063-j*.472,.812,2.781,.251,.325,0x475931,rng(93+j),l)
  for(let j=-4;j<=4;j++){
   const q=v.sub(j*.738,1.895,0,2.743)
   q.pole(0,0,.038,.33,.009,ebony,M.METAL)
   q.ball(0,0,0,.052,0xffce8e,M.GLOW)
  }
 }
}
export function michaelWalls(g){
 forecourt(null,0,g)
 const v=new Frame(null,-100.678,434.441,pi+.034)
 g.rect(v,0,1.4,7.216,2.739)
}
export function michaelPeople(dine,stand){
 forecourt(null,0,null,dine)
 for(let i of [-1,0,1]){
  const p=new Frame(null,-100.678,434.441,pi+.034).sub(2.123*i,1.294,.035*i,.119)
  if(i!==0)for(let d of [-1,1])dine(p.sub(.622*d,0,d*pi/2),24+3*i+d)
 }
 for(let [i,d,k] of [[0,-1,23],[1,1,30],[1,-1,28],[3,1,34],[3,-1,26]]){
  let p=face(null,i).sub(.028,-1.376,i===0?.164:-.058,.156)
  dine(p.sub(d*.629,0,d*pi/2),k)
 }
 stand(face(null,2).sub(-1.405,-2.673,pi/2),21)
 for(let j of [0,2])for(let d of [-1,1]){
  const p=wingTable(null,j)
  dine(p.sub(d*.628,0,d*pi/2),24+j*3+d)
 }
}


// The two windows along High and the sheltered doors off the patio
// look into one continuous room, with a banquette against its far wall.
export function cornerRoom(b,l){
 const q=new Frame(b,-99.77,439.188),w=9.357,d=9.655
 q.box(0,.115,0,w,.093,d,0x966d4b,M.STONE)
 q.box(0,3.42,0,w,.196,d,0x98674f,M.PLANK)
 const rear=q.sub(0,d/2,pi),left=q.sub(-w/2,0,-pi/2)
 rear.front(0,1.811,0,w,3.475,terracotta,M.STUCCO)
 left.front(0,1.761,0,d,3.56,0xb45f47,M.STUCCO)
 for(let p of [rear,left]){
  p.box(0,.867,.061,8.799,.719,.152,0x633a29,M.PLANK)
  p.box(0,.579,.436,8.611,.149,.672,0x7c4135,M.FABRIC)
  p.box(0,.339,.351,8.481,.431,.58,ebony,M.PLANK)
  for(let j=-2;j<=2;j++)artprint(p.sub(j*1.656,.096,0,2.083),l,j+(p===rear?16:21))
 }
 const island=q.sub(-.316,-.085,.27)
 island.box(0,.657,0,.566,1.096,.74,ebony,M.PLANK)
 island.box(0,1.211,0,.767,.091,.867,oak,M.PLANK)
 island.pole(0,0,1.258,.487,.167,0x4d776d,M.STONE,.134,8)
 if(l){
  const R=rng(802)
  for(let k=0;k<13;k++){
   let tip=[R.b(-.34,.34),R.b(1.944,2.145),R.b(-.283,.31)]
   island.pipe([0,1.558,0],tip,.009,0x44603b,M.PLANK)
   island.ball(...tip,.083,R.pick([0xdb5541,0xeab35d,0xe8dfbb]),M.FABRIC,.075,.083,6)
  }
 }
 for(let i=0;i<4;i++){
  let table=wingTable(b,i)
  diningPair(table,l,true,i%2+1)
  table.pole(0,0,2.243,.928,.013,ebony,M.METAL)
  table.pole(0,0,2.049,.221,.171,0xffdf9f,M.GLOW,.127,9)
  table.pole(0,0,2.013,.039,.174,0xbd9c62,M.METAL,.174,9)
 }
 if(l)for(let k=0;k<4;k++){
  let p=rear.sub(k*1.859-2.712,1.268,0,.157)
  clothTable(p,l,true,1)
  walnutSeat(p.sub(0,.689,pi),l,true)
 }
}
function wingTable(b,j){
 return j<2?new Frame(b,-96.676,437.326+j*3.657,1.566,.157):new Frame(b,-102.41+(j-2)*3.125,436.271,-.051,.157)
}
export function sideWindow(q,w,l,patio=false){
 const W=w-(patio?.286:.629),height=patio?2.987:2.835
 q.box(0,(3.936+height)/2,-.089,w+.016,3.971-height,.274,plaster,M.STUCCO)
 for(let d of [-1,1])q.box(d*(w+W)*.25,height/2,-.096,(w-W)*.507,height,.318,0x79634c,M.STUCCO)
 if(patio){
  for(let d of [-1,1]){
   const u=W/2-1.084
   glazing(q,d*(1.081+u*.5),u,.204,height,2,ebony,l,-.07,2.453,.062,.412)
   q.box(d*(1.079+u*.5),.233,.031,u,.237,.313,0x7b664f,M.STUCCO)
  }
  entry(q,0,-.077,2.128,height,ebony,l,'',true,2.462)
  return
 }
 glazing(q,0,W,.536,height,3,0x2c2626,l,-.084,2.351,.067,.407)
 q.box(0,.312,-.074,W,.625,.343,tea,M.STUCCO)
 q.box(0,.574,.046,W+.091,.074,.387,0x42332a,M.PLANK)
 shade(q,0,3.735,W+.192,.058,1.113,pearl,l,'','Script',0,.41,.335)
 if(l)sign(q,0,3.117,1.191,min(W-.021,2.273),.211,'Saint Michael’s Alley',0x39332b,'Script',553,1)
}
const tea=0x806d54,pearl=0xeee7d9

// Two west-facing windows look into the last Homer bay. The third
// lights a separate room beyond the rear banquette.
export function alleyWindows(f,w,l){
 const sides=[-3.838,-.941,3.193],widths=[2.297,2.264,3.032],chalk=0xebe5d5
 let end=-w/2-.02
 f.box(0,3.441,-.104,w+.024,1.041,.224,plaster,M.STUCCO)
 f.box(0,.318,-.107,w+.021,.636,.232,0x887462,M.STONE)
 for(const [i,x] of sides.entries()){
  const a=widths[i],left=x-a*.5
  f.box((left+end)*.5,1.779,-.118,left-end,2.306,.253,plaster,M.STUCCO)
  glazing(f,x,a,.628,2.946,i===2?4:3,ebony,l,-.07,2.406,.054,.379)
  f.box(x,.609,.002,a+.178,.083,.391,0x64574b,M.STONE)
  end=x+a*.5
 }
 f.box((w/2+end)*.5,1.779,-.118,w/2-end+.039,2.307,.253,plaster,M.STUCCO)
 const q=f.sub(3.183,0)
 room(q,4.732,3.245,8.663,0x445356,0x82583c,chalk,.156)
 const inside=q.sub(0,0,0,.156)
 for(let s of [-1,1]){
  const t=inside.sub(2.361*s,-4.352,s*pi/2)
  t.box(0,.553,.032,8.653,1.105,.085,chalk,M.PLANK)
  t.box(0,1.114,.075,8.676,.064,.152,0xd3cab9,M.PLANK)
  if(l)for(let j=-5;j<=5;j++){
   t.box(j*.733,.551,.086,.664,.876,.041,0xdcd4c5,M.PLANK)
   t.box(j*.733,.56,.111,.576,.759,.028,chalk,M.PLANK)
   if(j%2===0)artprint(t.sub(.733*j,.128,0,1.928),l,j/2+9+3*s)
  }
  const curtain=inside.sub(s*1.51,-.192)
  if(l)for(let j=0;j<7;j++)curtain.pole((j-3)*.071,-.026*cos(j*2.84),.019,2.917,.055,0xd7be98,M.FABRIC,.056,6)
 }
 for(let j=-9;j<=9;j++)inside.pole(j*.227,-8.468,.016,2.981,.136,j%2?0xae7344:0xad8051,M.FABRIC,.129,7)
 inside.box(0,.588,-4.166,1.196,.362,5.692,chalk,M.FABRIC)
 inside.box(0,.757,-4.166,1.215,.052,5.734,milk,M.FABRIC)
 for(let j=-3;j<=3;j++){
  let z=-4.166+j*.823
  if(l){
   inside.pole(0,z,.781,.167,.06,j%3===0?0x4f6742:0xf9f1d9,M.GLAZE,.079)
   inside.ball(0,.961,z,.053,0xffd786,M.GLOW,.071,.049,6)
  }
  for(let s of [-1,1]){
   walnutSeat(inside.sub(.91*s,z,s*pi/2),l,true)
   if(!l)continue
   inside.pole(.421*s,z,.786,.012,.131,milk,M.GLAZE,.148,10)
   if(l===2)goblet(inside.sub(.297*s,z+.159,0,.786),l)
   inside.box(.392*s,.805,z,.141,.016,.074,chalk,M.FABRIC)
  }
 }
 for(let j of [-1,1]){
  const t=inside.sub(0,-4.166+j*1.491)
  t.pole(0,0,2.131,.988,.014,bronze,M.METAL)
  t.pole(0,0,2.112,.031,.224,bronze,M.CHROME,.226,10)
  for(let i=0;i<6;i++){
   let a=i*pi/3,x=cos(a),z=sin(a)
   t.pipe([0,2.144,0],[x*.353,2.174,z*.353],.019,bronze,M.METAL)
   t.pole(x*.353,z*.353,2.168,.147,.067,0xffdfaf,M.GLOW,.057,7)
  }
 }
}
