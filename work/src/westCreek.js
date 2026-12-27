import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


const ash=0xb9b9af,warm=0xdcd6c4,ivory=0xeee9d9,navy=0x34494d,smoke=0x6e7774,bluestone=0x8f958e
const lightwood=0xa57557,cedar=0x855d4b,basalt=0x514945,field=0x737455
function trailer(q,w,d,l){
 // Light utility trailers in the former service yard off High.
 const body=0xd5d2c1
 q.box(0,.549,0,w,.179,d,0x555950,M.METAL)
 q.box(0,1.663,0,w,2.067,d,body,M.TIN)
 q.box(0,2.731,0,w+.077,.119,d+.082,ash,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  q.pipe([s*(w/2-.172),.399,.266],[s*(w/2+.036),.399,.266],.312,iron,M.MATTE,.312,11)
  q.pipe([s*(w/2-.125),.399,.266],[s*(w/2+.044),.399,.266],.167,silver,M.METAL,.157,8)
  q.box(s*(w/2-.068),1.526,d/2,.055,1.94,.075,ash,M.METAL)
  q.box(s*(w/2-.213),.668,d/2+.038,.198,.086,.047,0xae3925,M.METAL)
  q.box(s*(w/2-.056),1.396,-d/2,.086,1.801,.064,smoke,M.METAL)
  q.beam([s*.936,.581,-d/2],[0,.497,-d/2-1.317],.094,.083,smoke,M.METAL)
 }
 q.box(0,1.637,d/2+.009,.064,2.007,.043,smoke,M.METAL)
 if(l===2)q.box(.467,1.291,d/2+.072,.406,.041,.042,basalt,M.METAL)
}
function yardWall(q,w,l,h=1.989){
 q.box(0,h/2+.161,0,w,h,.086,0x687767,M.TIN)
 const n=ceil(w/2.971)
 for(let i=0;i<=n;i++){
  let x=(i/n-.5)*w
  q.pole(x,.058,.126,h+.236,.042,smoke,M.METAL)
  if(l)q.pole(x,.058,h+.326,.041,.055,silver,M.METAL)
 }
 q.box(0,h+.117,.053,w,.043,.059,ash,M.METAL)
}
const utilityBay=[[9.465,-5.187,.004],[7.013,-3.371,3.107],[3.516,2.547,-3.071],[10.281,-9.243,1.603],[7.212,6.627,-1.57]]
function storage(b,r,l){
 const h=2.925
 b.poly([r[4]],h-.022,0xbfbdb1,M.METAL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.015,w+.049,h,0x837768,M.CLAP)
  cap(q,w,h,0x807768,M.METAL)
  if(i===3){
   grating(q,1.135,2.707,.911,2.212,3,ash,23,l,.041,2)
   door(q,-1.285,.022,1.277,2.425,smoke,l)
   if(l)sign(q,-1.274,2.627,.049,.634,.211,'901',ivory)
  }
 })
 const s=new Frame(b,-57.981,589.429)
 for(let [x,z,a] of utilityBay)trailer(s.sub(x,z,a),2.105,4.357,l)
 yardWall(s.sub(-3.26,-16.627,pi),34.392,l)
 yardWall(s.sub(-19.447,-10.133,pi/2),12.877,l)
 yardWall(s.sub(-19.447,9.677,pi/2),13.447,l)
 yardWall(s.sub(-14.033,-3.662,-.061),10.911,l,1.649)
 yardWall(s.sub(14.007,-1.813,-pi/2),29.626,l,1.812)
 if(l){
  s.flat(-12.614,.116,.051,13.974,32.238,0x928e7f,M.GRAVEL)
  s.flat(-12.771,.119,-.201,14.193,6.891,0x868177,M.ROAD)
  s.flat(7.968,.116,.677,11.41,28.736,0x7f7b6d,M.GRAVEL)
  for(let j=0;j<6;j++)s.flat(-13.782,.12,5.784+j*2.005,5.967,.067,0xc7c2ab,M.WHITELINE)
  for(let j=0;j<9;j++){
   s.box(-2.958+j*.351,.594,8.593,.317,.946,3.632,0x857460,M.PLANK)
   s.box(-2.938+j*.351,1.204,8.593,.317,.251,3.459,0xb59977,M.PLANK)
  }
 }
}
function station(b,r,l){
 const h=3.991
 b.poly([r[4]],h-.157,0x8b8271,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.031,w+.12,h,0xc6b99e,M.STUCCO)
  cap(q,w,h,0x646758,M.METAL)
  q.box(0,.51,.011,w+.063,.765,.057,0x898373,M.STONE)
  if(i===1){
   pane(q,-1.227,5.725,.924,2.684,5,navy,23,l,.061,1.982)
   door(q,2.417,.087,1.246,2.786,navy,l)
   q.box(0,3.011,.402,w+.094,.151,.937,smoke,M.METAL)
   if(l)sign(q,2.501,3.469,.053,1.146,.404,'190',navy,'Sans',610,6)
  }else if(i===0){
   for(let j=-1;j<=1;j++){
    let x=j*5.103
    q.box(x,1.729,.017,4.081,3.176,.061,basalt,M.METAL)
    q.box(x,1.733,.047,3.82,3.121,.032,0xb0aba0,M.METAL)
    if(!l)continue
    for(let k=0;k<14;k++)q.box(x,.228+k*.23,.081,3.816,.021,.032,smoke,M.METAL)
    grating(q,x,3.651,2.284,2.982,5,ash,23,l,.092,1)
    q.box(x-.893,1.213,.111,.201,.068,.043,navy,M.METAL)
   }
   door(q,-9.049,.059,1.173,2.588,navy,l)
   if(l)q.pole(9.536,.111,.11,3.761,.053,smoke,M.METAL)
  }else if(i===2)grating(q,0,w-.933,2.213,2.922,14,ash,23,l,.005,2)
 })
}


function clay(q,w,h,l,vertical=false){
 q.box(0,h/2,-.124,w+.081,h,.218,lightwood,M.STUCCO)
 cap(q,w,h,0x765349,M.METAL)
 if(!l)return
 if(vertical){
  let n=round(w/.174)
  for(let j=0;j<n;j++)q.front((j/n-.5)*w,h*.5,.017,.016,h,0x715343,M.METAL)
 }else{
  for(let j=.192;j<h;j+=.107)q.front(0,j,.011,w,.014,0x825b48,M.METAL)
 }
}
function officeStrip(q,x,w,l,low=true){
 for(let k=low?0:1;k<2;k++){
  let v=q.sub(x,0,0,k*3.508)
  pane(v,0,w,.915,2.991,max(1,round(w/1.32)),0x372e27,23,l,.047,0,.08,0xafb5b2)
  v.box(0,.847,.051,w+.157,.139,.187,0x715041,M.METAL)
  if(l&&k===0)v.front(0,1.087,.099,w,.336,0x7e999b,M.GLASS)
 }
}
function lowEntry(q,w,l,y=3.077){
 const d=1.424
 let f=reveal(q,0,w,.139,y,d,0x83604b)
 grating(f,0,w-.059,.147,y,5,bronze,23,l,.038,2,.048)
 door(f,0,.117,1.868,2.817,bronze,l,'',true)
 if(l)sign(f,0,2.573,.239,.693,.173,'200',ivory)
 q.box(0,y+.068,-.574,w+.136,.259,1.921,cedar,M.PLANK)
}
function center(b,r,l){
 researchPlaque(b,l)
 const h=7.965
 b.poly([r[4]],h-.108,0x968778,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===5){
   let a=w/2,mid=-6.42,clear=5.814
   for(let [x,y]of [[-a,mid-clear/2],[mid+clear/2,a-4.428]]){
    const v=q.sub((x+y)/2,0)
    clay(v,y-x,h,l)
    officeStrip(v,0,y-x-1.437,l)
    if(l){
     let count=round((y-x)/1.231)
     for(let j=0;j<count;j++)tuft(v,((j+.5)/count-.5)*(y-x),.162,.401,.646,.852,0x88964b,rng(j+572))
    }
   }
   let p=q.sub(mid,0)
   p.box(0,5.517,-.161,clear+.036,h-3.061,.288,lightwood,M.STUCCO)
   officeStrip(p,0,clear-.023,l,false)
   lowEntry(p,clear,l)
   if(l){
    sign(p,0,3.64,.026,1.631,.381,'J F C S',0x282825,'Sans',562,1)
    sign(p,0,3.301,.026,4.022,.144,'KORET FAMILY RESOURCE CENTER',0x373534,'Sans',574,3)
   }
   let v=q.sub(a-2.213,.266)
   clay(v,4.468,h+.436,l,true)
   v.box(0,4.102,-.409,4.438,8.174,.623,cedar,M.PLANK)
   for(let d of [-1,1])v.box(d*2.198,4.247,-.187,.095,8.331,.509,cedar,M.PLANK)
   return
  }
  if(i===7){
   q.box(0,5.449,-.198,w+.075,5.058,.331,lightwood,M.STUCCO)
   let p=reveal(q,0,w,.117,2.896,2.074,0x665345)
   p.box(0,1.464,.017,w,2.925,.042,0x262524,M.METAL)
   for(let s=-11;s<=11;s++)p.box(s*.204,1.503,.084,.051,2.726,.069,0x423934,M.METAL)
   if(l)sign(q,0,3.293,.017,2.947,.196,'PARKING  •  913',inkColor)
   officeStrip(q,0,w-.312,l,false)
   return
  }
  clay(q,w,h,l,i===6||i===8||i===9)
  if(i===4){
   officeStrip(q,-1.522,w-4.774,l)
   door(q,4.888,.185,1.735,3.005,bronze,l,'',true)
   if(l){
    sign(q,5.158,3.688,.042,2.318,.284,'JFCS',inkColor,'Sans',610,7)
    sign(q,5.039,3.371,.046,3.492,.136,'200 CHANNING AVENUE',inkColor)
   }
  }else if(i===3){
   for(let x of [-13.233,-.172,12.843])officeStrip(q,x,10.735,l)
   door(q,-6.884,.107,1.661,2.793,bronze,l,'',true)
  }else if(i===0)officeStrip(q,.121,9.916,l)
  else if(i===9){
   pane(q,0,w-.977,4.176,6.417,3,bronze,23,l,.061)
   if(l)sign(q,0,3.676,.051,.763,.366,'913',inkColor)
  }
 })
 let v=new Frame(b,17.776,592.341)
 v.box(0,h+.592,1.978,10.235,1.517,17.193,0x737062,M.METAL)
 for(let z of [-3.527,.152,3.608,7.183])v.box(-.789,h+1.433,z,7.681,.227,2.042,0x9a998f,M.METAL)
 v.flat(-8.465,.139,-3.341,1.614,31.639,0xb6afa7,M.CONCRETE)
}
const inkColor=0x3f3530


const marker=b=>new Frame(b,10.67,571.896,pi*.883)
function researchPlaque(b,l){
 const q=marker(b)
 q.flat(0,.145,-.019,2.348,1.181,0x745539,M.SOIL)
 q.box(0,.146,.596,2.493,.168,.122,0x995240,M.BRICK)
 for(let s of [-1,1])q.box(1.18*s,.146,0,.123,.161,1.183,0x995240,M.BRICK)
 let R=rng(836)
 if(l)for(let j=0;j<11;j++){
  let x=(j%2?1:-1)*R.b(.586,1.075)
  tuft(q,x,.179,R.b(-.469,.424),.409,R.b(.319,.794),0x759048,R)
 }
 const c=0xb59977,w=.473,z=.452
 q.box(0,.413,0,w*2,.586,z*2,c,M.AGGREGATE)
 q.b.quad(q.p(-w,.704,z),q.p(w,.704,z),q.p(w,1.209,-z),q.p(-w,1.209,-z),c,M.AGGREGATE)
 q.sub(0,-z,pi).front(0,.956,0,w*2,.509,c,M.AGGREGATE)
 for(let d of [-1,1])q.b.tri(q.p(d*w,.701,z*d),q.p(d*w,.703,-z*d),q.p(d*w,1.209,-z),c,M.AGGREGATE)
 const mark=l?pic('westElectronics836',336,352,(ctx,W,H)=>{
  ctx.fillStyle='#604335';ctx.fillRect(0,0,W,H)
  ctx.strokeStyle='#bc9361';ctx.lineWidth=4;ctx.strokeRect(6,6,W-12,H-12)
  // Short interpretive inscription for the historical marker.
  let lines=[
   ['836',31,22],['ELECTRONICS',65,25],['RESEARCH LABORATORY',91,22],
   ['In 1909 Cyril Elwell founded',140,17],['Federal Telegraph here.',164,17],
   ['From 1911 to 1913 Lee de Forest',198,16],['used vacuum tubes to amplify',225,17],
   ['and generate radio signals.',251,17],['CALIFORNIA HISTORICAL LANDMARK',303,13],['PALO ALTO',324,11]
  ]
  for(let [s,y,h]of lines)textFit(ctx,s,W/2,y,W-29,h,'Serif',620,'#e0b67c',2)
 }):null
 q.b.quad(q.p(-.385,.742,.402),q.p(.385,.742,.402),q.p(.385,1.172,-.369),q.p(-.385,1.172,-.369),l?paper:0x684939,l?M.SIGN:M.METAL,null,mark)
}
function oldCleaners(b,r,l){
 const h=6.437
 b.poly([r[4]],h-.191,0x9d9f98,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.018,w+.062,h,0xdfd9be,M.STUCCO)
  cap(q,w,h,bluestone,M.METAL)
  if(i===3){
   const drip=0x6f826e
   q.box(0,3.246,1.016,w+.181,.163,2.186,ash,M.METAL)
   q.box(0,3.312,2.027,w+.17,.225,.174,drip,M.METAL)
   q.box(.088,6.121,.726,w+.078,.143,1.728,ash,M.METAL)
   q.box(.084,6.211,1.538,w+.137,.163,.087,drip,M.METAL)
   q.box(3.827,5.052,.081,1.093,3.42,.268,ivory,M.STUCCO)
   grating(q,-.31,w-1.663,3.676,5.76,5,smoke,23,l,.033,2)
   q.box(.403,1.709,.053,3.986,2.853,.113,lightwood,M.SPLITFACE)
   grating(q,-1.244,4.671,.308,2.526,4,bronze,23,l,.131,2,.056,0x9c9e95)
   door(q,-1.455,.216,1.287,2.653,bronze,l)
   for(let j=0;j<5;j++)q.box(-3.91,j*.57+.487,.061,.263,.573,.22,basalt,M.METAL)
   q.box(-1.222,2.876,.098,4.094,.389,.127,0xccc8b0,M.STUCCO)
   if(l){
    sign(q,-1.277,2.883,.174,.817,.256,'926',inkColor,'Serif',593,8)
    q.box(1.742,1.675,.211,.977,1.586,.112,basalt,M.METAL)
    q.box(1.742,1.677,.278,.892,1.439,.053,0xddd7ba,M.MATTE)
    for(let j=0;j<6;j++)q.box(1.749,1.136+j*.199,.311,.709,.011,.017,ash,M.METAL)
    pane(q,3.116,1.301,.529,2.486,1,smoke,23,l,.074)
   }
   q.flat(0,.135,1.491,w+.041,3.224,0xbdb5a5,M.CONCRETE)
  }else if(i===2){
   q.box(0,3.204,.408,w+.017,.236,.932,drift,M.METAL)
   door(q,1.126,.066,1.115,2.603,smoke,l)
   pane(q,-1.166,2.465,3.859,5.627,2,smoke,23,l,.043)
   if(l){
    // Exposed steel stair against the south end of the upper office.
    for(let j=0;j<18;j++){
     let x=-2.409+j*.278
     q.box(x,.284+j*.176,.611,.323,.078,1.126,0x52554e,M.METAL)
     if(j%3===0)q.box(x,.817+j*.176,1.114,.031,1.08,.039,0x454844,M.METAL)
    }
    for(let z of [.147,1.103]){
     q.beam([-2.534,.154,z],[2.519,3.321,z],.166,.082,smoke,M.METAL)
     q.beam([-2.552,1.286,z],[2.471,4.491,z],.053,.054,smoke,M.METAL)
    }
   }
  }else if(w>6){
   grating(q,0,w-1.921,3.794,5.71,round(w/1.683),smoke,23,l,.047,2)
   if(i===7)door(q,1.631,.073,1.193,2.658,smoke,l)
   else grating(q,0,w-1.444,.993,2.736,round(w/1.476),smoke,23,l,.071,2)
  }
 })
}
const drift=0x798374


const awnings=[[-7.871,.871,2.878],[-7.967,5.101,3.633],[-1.927,5.17,3.052],[-1.415,.971,3.673]]
function garageSchool(b,r,l){
 // Garage door outline survived the school conversion.
 const h=5.113,green=0x295946
 const court=new Frame(b,-20.81,629.36)
 court.flat(0,.117,0,17.572,10.824,0x838077,M.ROAD)
 // The 2025 aerial shows the small court circle and a shade sail on its south edge.
 court.flat(-.141,.12,-2.217,8.791,6.054,0x839683,M.CONCRETE)
 court.flat(-.141,.123,-2.524,8.672,.074,0xd0ceb0,M.WHITELINE)
 for(let j=0;j<24;j++){
  let a=j*pi/12
  court.sub(1.238*cos(a),-2.524+1.238*sin(a),a+pi/2).flat(0,.126,0,.331,.065,0xdad6ba,M.WHITELINE)
 }
 court.flat(-.321,.133,3.114,17.371,4.623,0x85715e,M.GRAVEL)
 for(let i=0;i<2;i++)court.box(-.259,.175,.773+i*4.586,16.84,.106,.065,0xa19687,M.CONCRETE)
 let pts=[]
 for(let [x,z,y] of awnings){
  court.pole(x,z,.151,y,.048,smoke,M.METAL)
  pts.push(court.p(x,y,z))
 }
 const inner=pts.map(([x,y,z])=>[x,y-.006,z])
 for(let i of [1,2]){
  court.b.tri(pts[0],pts[i],pts[i+1],0xc5bc9f,M.FABRIC)
  court.b.tri(inner[i+1],inner[i],inner[0],0xd9d1b9,M.FABRIC)
 }
 court.box(-6.141,.273,2.356,1.951,.263,1.914,0x85775d,M.SPLITFACE)
 court.box(-6.141,.419,2.356,1.867,.041,1.855,0x5f4935,M.SOIL)
 for(let d of [-1,1]){
  let p=court.sub(0,d*5.471,pi*(d===1?0:1))
  p.box(0,.141,0,17.788,.166,.114,0xa19e8a,M.CONCRETE)
  if(l){
   for(let j=-5;j<=5;j++)p.box(j*1.74,.763,.088,.057,1.275,.054,0xa8a195,M.METAL)
   for(let j=0;j<4;j++)p.box(0,.219+j*.361,.083,17.371,.037,.041,ash,M.METAL)
  }
 }
 b.poly([r[4]],h-.069,0xa9a195,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.02,w+.061,h,0xd2cec1,M.STUCCO)
  cap(q,w,h,0xb3afa1,M.METAL)
  if(i===1){
   q.box(5.212,2.153,.063,3.887,4.063,.226,green,M.METAL)
   q.box(5.214,2.123,.169,3.366,3.883,.117,0xbbbeb8,M.METAL)
   if(l)for(let j=0;j<16;j++)q.box(5.212,.431+j*.225,.242,3.377,.026,.038,0x838985,M.METAL)
   grating(q,-1.647,9.383,.406,2.226,7,green,23,l,.048,1)
   door(q,-.849,.117,1.27,2.361,green,l)
   if(l)sign(q,-.828,2.659,.277,.627,.213,'930',green)
   for(let j=0;j<7;j++){
    let p=q.sub((j-3)*1.329-1.655,.012)
    p.box(0,3.831,.036,1.364,3.196,.125,0xdfddcf,M.STUCCO)
    for(let d of [-1,1])p.b.quad(p.p(0,2.344,.094),p.p(d*.665,2.133,.232),p.p(d*.665,5.348,.232),p.p(0,5.436,.094),d>0?0xd8d7cf:0xcdccc5,M.STUCCO)
   }
  }else if(i===3){
   q.box(0,2.018,.021,6.937,3.834,.119,0x929991,M.TIN)
   for(let k=0;k<12;k++)q.box(0,.331+k*.307,.093,6.81,.036,.025,0x74776b,M.METAL)
   door(q,-4.524,.053,1.19,2.654,green,l)
  }else if(w>8)grating(q,.141,w-3.577,3.264,4.229,round(w/1.472),bluestone,23,l,.033,2)
 })
}
export const serviceCourts={51613:center,51608:storage,51615:station,51616:oldCleaners,59394:garageSchool}
export function serviceWalls(g){
 let q=marker(null)
 g.rect(q,0,-.006,1.92,.904)
 let s=new Frame(null,-57.981,589.429)
 for(let [x,z,a]of utilityBay)g.rect(s.sub(x,z,a),0,0,2.12,4.445)
 g.rect(s,-3.26,-16.627,34.392,.104)
 g.rect(s,-19.447,-10.133,.123,12.877)
 g.rect(s,-19.447,9.677,.123,13.447)
 g.rect(s.sub(-14.033,-3.662,-.061),0,0,10.911,.131)
 g.rect(s,14.007,-1.813,.127,29.626)
 g.rect(s,-1.591,8.593,3.197,3.743)
 g.rect(new Frame(null,-12.239,617.452),0,.607,5.153,1.161)
 let t=new Frame(null,-20.81,629.36)
 for(let [x,z] of awnings)g.post(t,x,z,.057)
 g.rect(t,-6.141,2.356,1.951,1.914)
 for(let d of [-1,1])g.wall(-29.417,629.36+d*5.471,-11.981,629.36+d*5.471,.063)
}

