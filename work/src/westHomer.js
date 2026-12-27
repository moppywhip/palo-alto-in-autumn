import {Frame,segment,edge} from './mesh.js'
import {wholeShelter} from './wholeFoodsLot.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {hoop,chair} from './props.js'
import {perimeter,cap,grating,strip} from './westJoinery.js'
import {wholeFoods} from './wholeFoodsShell.js'
export {wholeFoods}
const white=0xf1eee4,steel=0xbfbfb5
export const homerMarkets={51709:wholeShelter,59393:wholeFoods,51675:taverna,64488:studioBlock}
export function homerWalls(g){tavernaWalls(g)}
export function homerPatrons(dine,stand){tavernaSeats(dine)}

const chalk=0xf4f0df,washed=0xb4c4ac,sea=0x508599,oak=0xbd8551,goat=0xe2d6bd,cane=0xb0844e
const tavernaFront=b=>new Frame(b,-9.214,450.292,-1.5642)
const tavernaSide=b=>new Frame(b,-17.512,432.045,pi-.006)
const tableFront=[-2.184,3.501,5.864,8.714,11.284,13.941]
const tableSide=[-4.223,-1.714,2.293,4.143]
function diningChair(v,l){
 if(!l)return
 const jade=0xa7b79f
 v.box(0,.424,0,.413,.06,.429,cane,M.FABRIC)
 for(let d of [-1,1]){
  v.box(d*.178,.437,-.208,.037,.853,.041,jade,M.PLANK)
  v.box(d*.189,.216,.191,.041,.433,.042,jade,M.PLANK)
  v.box(d*.18,.194,0,.027,.027,.389,jade,M.PLANK)
 }
 v.box(0,.824,-.209,.406,.071,.043,jade,M.PLANK)
 v.box(0,.558,-.209,.401,.042,.043,jade,M.PLANK)
 if(l===2){
  for(let j=-2;j<=2;j++)v.box(j*.055,.684,-.209,.021,.215,.021,jade,M.PLANK)
  for(let i=-3;i<=3;i++)v.box(i*.054,.456,0,.01,.009,.38,0xb9955e,M.PLANK)
 }
}
function placeSetting(q,l,s){
 const x=s*.191
 q.pole(x,0,.776,.014,.122,paper,M.STONE,.138,14)
 q.pole(x,0,.792,.006,.102,goat,M.STONE,.105,14)
 if(l!==2)return
 q.pole(x,s*.231,.779,.104,.023,0x4f789a,M.GLASS,.034,7)
 q.pole(x,-s*.231,.776,.079,.033,0xd3e3de,M.GLASS,.038,7)
 q.box(x*.8,.783,-s*.152,.125,.006,.026,silver,M.CHROME)
 q.box(x,.801,.016,.126,.016,.035,white,M.FABRIC)
}
function twoPlace(v,l,pale){
 const c=pale?white:oak
 v.box(0,.739,0,.675,.067,.681,c,M.PLANK)
 for(let d of [-1,1]){
  for(let s of [-1,1])v.box(s*.26,.36,d*.261,.044,.713,.044,pale?white:oak,M.PLANK)
  diningChair(v.sub(d*.537,0,d*pi/2),l)
  if(l)placeSetting(v,l,d)
 }
 if(!l)return
 v.pole(0,-.199,.774,.174,.027,sea,M.GLASS,.049)
 v.pole(0,-.199,.947,.074,.029,sea,M.GLASS,.019)
}
function diningArea(q,w,l,inside=false){
 const deep=inside?4.473:5.933
 room(q,w,3.345,deep,0xe1d2b9,0xb28862,0xf4eedd)
 q.front(0,2.232,-deep+.042,w-.263,2.138,sea,M.STUCCO)
 const n=round(w/1.371)
 for(let j=0;j<n;j++){
  let m=q.sub(((j+.5)/n-.5)*w,-deep+.104)
  m.box(0,2.113,0,.841,.976,.097,white,M.MATTE)
  m.front(0,2.108,.051,.643,.639,0x384448,M.MATTE)
  m.disk(0,2.141,.057,.167,.218,0x898e80,M.MATTE)
 }
 for(let j=0;j<round(w/2.091);j++){
  let x=((j+.5)/round(w/2.091)-.5)*w
  let v=q.sub(x,-1.728,0,.159)
  twoPlace(v,l,false)
  if(!inside&&l>1)twoPlace(q.sub(x,-3.524,-.111,.16),l,false)
  v.pole(0,0,2.549,.656,.009,iron,M.METAL)
  v.pole(0,0,2.218,.414,.282,cane,M.FABRIC,.141,15)
  v.ball(0,2.218,0,.117,0xffdea1,M.GLOW)
  if(l===2)for(let i=0;i<14;i++){
   let dx=cos(i*pi/7),dz=sin(i*pi/7)
   v.pipe([dx*.287,2.217,dz*.287],[dx*.144,2.624,dz*.144],.012,oak,M.PLANK,.011,4)
  }
 }
}
function urn(f,x,z,l,R,high=false){
 let q=f.sub(x,z)
 q.pole(0,0,.15,.443,.163,0xbc6d4e,M.STUCCO,.304,10)
 q.pole(0,0,.596,.064,.331,0xd89168,M.STUCCO,.33,10)
 q.pole(0,0,.654,.013,.29,0x624738,M.SOIL,.29,8)
 if(high){
  q.pole(0,0,.659,1.044,.037,0x74583d,M.BARK,.024)
  bush(q,0,1.517,0,.436,.74,0x4d6641,R,l,0xab4554)
 }else{
  bush(q,0,.593,0,.294,.318,0x5a7947,R,l,0xe4ddd2)
  tuft(q,.044,.659,.084,.361,.461,0x496333,R)
 }
}
function bougainvillea(q,x,l,R){
 const v=q.sub(x,.105)
 for(let d of [-1,1]){
  v.pipe([0,.729,.015],[d*.347,2.976,.038],.024,0x74553d,M.BARK,.008)
  for(let k=0;k<8;k++){
   let sx=R.b(-.157,.131)+d*(.017+.031*k),y=.967+k*.258
   for(let j=0;j<7;j++){
    let x=sx+R.b(-.143,.143),Y=y+R.b(-.087,.104),z=R.b(.094,.288)
    v.ball(x,Y,z,.071,R.pick([0x852343,0xa2184b,0xb72a52,0x9a2448,0x405937]),M.MATTE,.085,.054,5)
    if(l===2)v.disk(x-.031,Y+.023,z+.039,.033,.028,0xe1425e,M.PLANK,5)
   }
  }
 }
}
function molding(q,w,h,l){
 q.box(0,(h+3.286)*.5,-.124,w+.071,h-3.279,.278,chalk,M.STUCCO)
 q.box(0,h-.067,.203,w+.257,.131,.643,white,M.CONCRETE)
 q.box(0,h-.413,.147,w+.131,.103,.406,goat,M.STONE)
 q.box(0,h-.506,.114,w+.099,.099,.356,white,M.CONCRETE)
 if(l)for(let i=0;i<round(w/.774);i++){
  const x=w*((i+.5)/round(w/.774)-.5)
  q.box(x,h-.633,.149,.134,.219,.344,chalk,M.CONCRETE)
  q.box(x,h-.761,.068,.103,.079,.246,goat,M.STONE)
 }
}
export function taverna(b,r,l){
 const wall=0xece9db,h=4.913,R=rng(800.06)
 shell(b,[r[0],r[1],h,r[3],r[4]],l,wall,M.STUCCO,'ES')
 let f=tavernaFront(b),s=tavernaSide(b)
 const rear=edge(r[4],5)
 new Frame(b,rear.cx,rear.cz,rear.a).front(0,h/2,0,rear.w,h,wall,M.STUCCO)
 let a=edge(r[4],2),doorway=new Frame(b,a.cx,a.cz,a.a)
 molding(doorway,a.w,h,l)
 door(doorway,0,.016,1.778,3.361,chalk,l,'',true,50,true,.66)
 if(l)sign(doorway,0,2.996,.127,1.357,.201,'TAVERNA',white,'Georgia',450,8)
 shade(doorway,0,3.595,a.w+.812,0,1.649,white,l,'','Sans',0,.45,.119)
 for(let d of [-1,1]){
  let x=d*(a.w*.5-.321)
  pane(doorway,x,.674,.776,3.351,1,chalk,50,l,.04)
  doorway.box(x,.352,.091,.776,.817,.246,white,M.PLANK)
  doorway.box(d*1.532,1.671,.09,.214,3.348,.428,chalk,M.STUCCO)
 }
 molding(s,12.226,h,l)
 molding(f,32.196,h,l)
 for(let [q,x,w,side] of [[s,-3.019,6.08,true],[s,3.026,6.11,true],[f,11.98,8.078,false],[f,4.161,7.542,false]]){
  let v=q.sub(x,0)
  if(l&&(!side||x>0)){
   diningArea(v,w-.194,l,side)
   glazing(v,0,w-.191,.593,3.325,4,white,l,0,3.096,.056,.234)
  }else if(l){
   room(v,w-.197,3.336,1.237,0x5c8c92,0xb7a58f,white)
   glazing(v,0,w-.181,.569,3.325,4,white,l,.036,3.096,.048,.441)
   counter(v.sub(0,-.832),w-.399,1.174,.574,oak,white)
   for(let i=0;i<9;i++){
    let x=(i-4)*.442
    v.pole(x,-.809,1.16,.261,.061,i%2?sea:white,M.GLASS,.034,8)
    v.pole(x,-.809,1.413,.097,.026,bronze,M.GLASS,.022,8)
   }
  }else pane(v,0,w-.171,.568,3.296,4,white,50,l)
  v.box(0,.283,.073,w,.617,.211,white,M.PLANK)
  shade(v,0,3.668,w+.092,0,1.247,white,l,'','Sans',0,.559,.129)
  for(let d of [-1,1]){
   v.box(d*(w*.5-.112),1.705,.088,.179,3.424,.245,chalk,M.STUCCO)
   v.box(d*(w*.5-.234),1.739,.155,.231,2.57,.193,white,M.FABRIC)
   if(l===2)for(let j=0;j<5;j++)v.box(d*(w*.5-.146-j*.039),1.624,.248,.021,2.283,.021,goat,M.FABRIC)
  }
 }
 // The old repair shop opening is on the south half of the row. Beyond
 // it, the former laundry has its own kitchen door and filled windows.
 let v=f.sub(-7.879,0)
 v.front(0,1.684,.014,16.507,3.388,wall,M.STUCCO)
 grating(v,4.194,5.982,.179,3.221,6,white,23,l,.077,4,.057,0x979c8b)
 v.box(4.2,3.242,.344,6.855,.144,.766,white,M.CONCRETE)
 for(let j of [-1,1]){
  pane(v,-3.769+j*2.806,2.051,1.094,2.965,2,0x85887e,23,l,.032,2.537)
  v.front(-3.769+j*2.806,1.803,.077,1.943,1.409,0x9da29a,M.GLASS)
 }
 door(v,-3.769,.074,1.387,3.022,white,l,'',false,23,false,1.241)
 if(!l)return
 sign(v,-3.769,2.687,.229,.479,.152,'818',white)
 sign(doorway,0,3.952,.049,1.954,.199,'TAVERNA',0x9a7952,'Georgia',530,8)
 for(let [q,xs] of [[s,tableSide],[f,tableFront]])for(let [k,x]of xs.entries())twoPlace(q.sub(x,.721,0,.146),l,k%3===0)
 for(let [q,arr]of [[f,[-.124,7.968,15.537]],[s,[-5.651,.124,5.688]]]){
  for(let x of arr){
   urn(q,x,.573,l,R,x===7.968)
   if(x!==7.968)bougainvillea(q,x,l,R)
  }
 }
 for(let x of [-13.136,-10.848,-7.431])pots(f,x,.461,R,l,1.033,0xe1e6cc)
}
function tavernaWalls(g){
 let f=tavernaFront(null),s=tavernaSide(null)
 for(let [q,xs] of [[s,tableSide],[f,tableFront]])for(let x of xs)g.rect(q,x,.721,1.588,.654)
 for(let [q,xs] of [[f,[-.124,7.968,15.537,-13.136,-10.848,-7.431]],[s,[-5.651,.124,5.688]]])for(let x of xs)g.post(q,x,.541,.318)
}
function tavernaSeats(dine){
 let f=tavernaFront(null),s=tavernaSide(null)
 for(let [q,a]of [[f,[11.284,5.864,3.501]],[s,[-4.223,2.293]]])for(let x of a)for(let d of [-1,1])dine(q.sub(x+d*.537,.721,d*pi/2,.146))
 for(let [x,w] of [[11.98,8.078],[4.161,7.542]])for(let i of [0,2])for(let d of [-1,1])dine(f.sub(x+(.25*(i+.5)-.5)*(w-.194)+d*.537,-1.728,d*pi/2,.159))
}


function studio(q,w,l){
 room(q,w,3.124,5.876,0xe7e0d3,0x564438,white)
 const end=q.sub(0,-5.68)
 for(let d of [-1,1]){
  end.front(d*w*.294,1.615,.094,w*.354,2.438,0x898983,M.GLASS)
  end.box(d*w*.294,1.061,.213,w*.411,.077,.081,oak,M.PLANK)
 }
 sign(end,0,2.16,.131,1.806,.392,'LIVELY X',0x53464a,'Sans',580,8)
 for(let i=0;i<4;i++){
  let a=(i-1.5)*1.376
  q.box(a,.184,-2.336,.768,.029,2.197,i===1?0x8a807e:0x595358,M.FABRIC)
  let c=i===0?0x74504c:i===1?0x686257:0x7b6353
  q.pipe([a-.366,.274,-1.393],[a+.366,.274,-1.393],.094,c,M.FABRIC,.094,11)
  q.box(a,3.039,-2.884,.046,.039,2.943,0xffe5d3,M.GLOW)
  if(l===2)for(let d of [-1,1]){
   let v=q.sub(a+d*.244,-3.563)
   v.pipe([-.133,.238,0],[.131,.238,0],.022,silver,M.CHROME)
   for(let s of [-1,1])v.pipe([s*.073,.238,0],[s*.131,.238,0],.076,iron,M.MATTE,.078,6)
  }
 }
 for(let d of [-1,1])glazing(q,d*(w/4+.329),w/2-.656,.414,3.061,2,steel,l,.044,2.357,.043,.369)
 entry(q,0,.076,1.312,3.065,steel,l,'',false,2.357)
 sign(q,0,2.658,.152,.494,.193,'833',white)
 sign(q,-w*.297,1.742,.083,1.989,.329,'LIVELY X',white,'Sans',580,6)
 sign(q,-w*.297,1.462,.083,1.074,.113,'S T U D I O',white,'Sans',640,4)
}
function screenBlock(f,w,l){
 const tile=0xc0a581,gap=0x926e51
 f.box(0,3.131,-.269,w+.112,6.28,.533,tile,M.STUCCO)
 f.box(0,5.074,-1.827,w+.109,2.179,2.759,tile,M.STUCCO)
 f.box(0,6.261,-.047,w+.073,.109,.238,steel,M.STONE)
 f.box(-1.866,4.372,.035,1.193,3.791,.109,0xe0d6a9,M.STUCCO)
 door(f,-1.896,.091,1.221,2.655,silver,l,'',false,23,false,.136)
 shade(f,-1.869,3.613,1.405,.093,.671,0x3e3c39,l)
 f.box(-.919,1.933,.036,.486,.561,.069,bronze,M.METAL)
 if(!l)return
 sign(f,-.919,1.866,.077,.376,.172,'829',white)
 sign(f,-1.892,1.741,.227,.866,.157,'RADIANT',white,'Serif',620,4)
 sign(f,-1.892,1.572,.227,.914,.082,'WEALTH PLANNING',white,'Sans',560,1)
 for(let i=0;i<27;i++)f.front(0,.19+i*.233,.012,w,.012,0xe4cfac,M.STONE)
 for(let i=-6;i<=6;i++)f.front(i*.459,3.151,.015,.014,6.061,0xe4cfac,M.STONE)
 // The two tall strips of perforated block turn a corner above the hedge.
 for(let s of [-.373,1.991]){
  f.box(s,3.829,.035,.327,4.751,.059,0x674b38,M.STONE)
  f.box(s,3.829,.096,.031,4.773,.109,tile,M.STONE)
  for(let j=-1;j<=1;j+=2)f.box(s+j*.154,3.869,.076,.032,4.916,.111,tile,M.STONE)
  for(let j=0;j<28;j++){
   f.box(s,1.499+j*.171,.092,.363,.033,.113,tile,M.STONE)
   if(l===2)f.front(s,1.467+j*.171,.067,.292,.056,gap,M.STONE)
  }
 }
 f.box(.749,3.367,.033,.687,.779,.127,bronze,M.METAL)
 for(let j=0;j<11;j++)f.box(.749,3.026+j*.064,.107,.662,.024,.047,silver,M.METAL)
 let R=rng(849)
 for(let x of [-.416,.347,1.028,1.835,2.442])bush(f,x,.153,.512,.479,x<1?.811:1.496,0x546736,R,l)
}
function functionOffice(q,W,l){
 const stucco=0xd2c8b3
 q.box(0,1.942,-.048,W+.062,3.964,.184,stucco,M.STUCCO)
 q.box(2.355,2.063,.092,2.642,4.234,.299,stucco,M.STUCCO)
 q.box(-.889,3.686,.379,5.374,.189,1.159,0x555953,M.METAL)
 q.box(-.889,3.575,.996,5.423,.054,.079,iron,M.METAL)
 pane(q,-1.022,3.993,.242,2.771,4,silver,56,l,.136,2.423,.052)
 door(q,-2.524,.191,1.06,2.79,silver,l)
 if(!l)return
 sign(q,-2.524,2.592,.312,.471,.139,'825',white)
 sign(q,-.797,1.721,.227,1.684,.311,'function',white,'Sans',720,0)
 for(let x of [-3.066,-1.023,.843])q.pole(x,.761,3.535,.068,.119,0xe7d2b7,M.GLOW)
}
export function studioBlock(b,r,l){
 // Three addresses share this outline. The engineering office wraps
 // the parking side, then the frontage flattens out for 829 and 833.
 const c=0xc9c2ad
 shell(b,r,l,c,M.STUCCO,'WS')
 perimeter(b,r,(f,w,i)=>{
  if(![1,2,3,4].includes(i))return
  if(i!==4){
   f.front(0,1.927,.009,w+.033,3.884,c,M.STUCCO)
   cap(f,w,3.911,0xb6b4ac)
   if(i===3)for(let k of [-1,0,1])strip(f,k*6.247,.732,5.511,1.825,iron,l,1.443)
   return
  }
  f.box(0,3.471,-.039,w+.021,.813,.183,c,M.STUCCO)
  cap(f,w,3.917,0xbdbcaf)
  f.box(0,.191,-.044,w+.149,.419,.195,0x918c83,M.AGGREGATE)
  const shadeColor=0x585951
  for(let [x,W,num]of [[-6.134,7.299,825],[.573,5.964,829],[6.613,6.184,833]]){
   const q=f.sub(x,0)
   if(num===825){functionOffice(q,W,l);continue}
   if(num===829){screenBlock(q.sub(0,.089),W,l);continue}
   q.box(0,3.113,.356,W+.017,.127,.923,shadeColor,M.METAL)
   for(let d of [-1,1])q.box(d*(W*.5-.079),1.591,.067,.223,3.095,.239,c,M.STUCCO)
   if(num===833&&l){
    studio(q,W-.212,l)
    continue
   }
   pane(q,-.011,W-.181,.513,3.037,5,shadeColor,23,l,.054,2.355)
   door(q,-W/2+.993,.082,1.251,3.037,shadeColor,l)
  }
  if(l){
   let R=rng(833)
   for(let x of [4.19,9.401])pots(f,x,.375,R,l,.966,0xe6e3d9)
  }
 })
}

