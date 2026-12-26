// Khazana, 339 University. Glass sunshade, separated entry, wood
// wall panels, woven lights and the dining room opening around Florence.
import {Frame} from './mesh.js'
import {pi,TAU,M,cos,sin,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,silver,paper,bronze,reveal} from './millwork.js'
import {glazing,counter} from './display.js'
import {bush} from './garden.js'
const gold=0xc39754,metal=0x40413c,wood=0x884327,dark=0x242322,black=0x1e1d1c
const plaster=0xd4d0c8,sand=0xafa68d,ext=0xb6b6af,graphite=0x45464a
const copper=0xc97538,cream=0xe8ddc8,warm=0xc0733d,cinn=0x9f4721,sherry=0x782b1e
const green=0x27543b,brandy=0x834832,rattan=0xc47929,rust=0xbc6430,glow=0xffcb71
const W=15.132,D=30.461,F=.162,Y=6.528,P=3.271,Q=4.568
export const indian=(b,y=0)=>new Frame(b,233.39,-11.43,0,y)
const mark=()=>pic('339 lettering',416,142,(g,w,h)=>{
 textFit(g,'KHAZANA',208,53,398,91,'Fraunces',592,'#fff',5)
 textFit(g,'BY SANJEEV KAPOOR',208,121,325,20,'Sans',661,'#fff',8)
})
function paneled(p,w,y,t,l){
 p.box(0,(t+y)/2,-.041,w,t-y,.065,wood,M.PLANK)
 if(l)for(let h=y+.227;h<t;h+=.226)p.box(0,h,-.007,w,.012,.024,dark,M.METAL)
}
function fly(f,w,l){
 // Black rafter tails over a long, narrow glass canopy at the parapet.
 f.box(w/2,Y-.027,.232,w+.183,.081,.602,metal,M.METAL)
 for(let k=0;k<=17;k++){
  let x=.208+(w-.416)*k/17
  f.box(x,Y-.083,.346,.054,.073,.716,iron,M.METAL)
  if(l)f.beam([x,Y-.311,.021],[x,Y-.126,.557],.044,.046,iron,M.METAL)
 }
 let x=w/2,t=P+.119,b=.215,d=1.789
 f.box(x,t,d,w-.052,.144,.116,iron,M.METAL)
 f.box(x,t,0,w-.042,.177,.133,black,M.METAL)
 if(!l)return
 for(let k=0;k<15;k++){
  let u=.003+(w-.079)*k/14
  f.box(u,t,d/2,.077,.116,d,iron,M.METAL)
  if(l===2){
   f.pole(u,d-.134,t+.044,.156,.012,silver,M.CHROME)
   f.pole(u,d-.134,t+.188,.018,.039,silver,M.CHROME)
  }
 }
 f.box(x,t+.072,.753,w-.087,.026,1.982,0x736030,78,48)
}
function wall(f,a,b,l){
 let w=b-a,x=(a+b)*.5
 f.box(x,Q/2,-.179,w,Q,.352,ext,M.STUCCO)
 f.box(x,.434,-.161,w+.012,.866,.376,graphite,M.STONE)
 if(!l)return
 f.box(x,2.339,.041,.086,.344,.089,0x746960,M.METAL)
 f.box(x,2.33,.102,.068,.248,.091,0xfab35b,M.GLOW)
 f.box(x,2.329,.144,.027,.263,.051,metal,M.METAL)
}
function doubleDoor(v,w,l){
 const h=2.623
 glazing(v,0,w,h,P-.086,2,dark,l)
 for(let s of [-1,1]){
  let x=s*w/2
  v.box(x,(F+h)/2,0,.071,h-F,.153,dark,M.METAL)
  const b=v.b,N=b.vi
  glazing(v,x/2,w/2-.055,F+.027,h-.036,1,dark,l,.003,0,.055,.366)
  v.box(x/2,F+.13,0,w/2,.181,.097,metal,M.METAL)
  v.pole(.136*s,.131,.883,.702,.019,silver,M.CHROME)
  for(let y of [.915,1.554])v.pipe([.136*s,y,.041],[.136*s,y,.131],.018,silver,M.CHROME)
  v.pipe([.143*s,1.168,-.085],[.907*s,1.168,-.085],.022,metal,M.METAL)
  for(let a of [.143,.907])v.pipe([a*s,1.168,0],[a*s,1.168,-.085],.019,metal,M.METAL)
  let [X,,Z]=v.p(x,0,.003)
  for(let i=N;i<b.vi;i++){
   b.v[i*5+3]=s*(4096+X)
   b.v[i*5+4]=4096+Z
  }
 }
 v.box(0,F+.01,0,w,.021,.327,pewter,M.METAL)
}
function opening(f,a,b,l,style){
 const w=b-a,x=(a+b)/2
 let q=reveal(f,x,w,F,Q,.322,ext)
 let n=Math.ceil(w/1.28)
 glazing(q,0,w,P,Q,n,dark,l,0,0,.095,.468)
 q.box(0,P,.028,w,.223,.174,black,M.METAL)
 if(l)for(let j=0;j<10;j++)q.box(0,P+.147+j*.105,.059,w,.036,.079,metal,M.METAL)
 if(style==='entry'){
  paneled(q.sub(-w/2+.597,.012),1.194,F,P,l)
  doubleDoor(q.sub(.586,.017),w-1.218,l)
  q.box(.576,.176,.424,w-1.196,.029,.861,0x454036,M.FABRIC)
  q.box(-1.025,1.796,.055,.754,.715,.06,black,M.METAL)
  q.front(-1.025,1.873,.088,.678,.242,cream,M.LIT,mark())
  sign(q,-1.025,1.639,.088,.39,.058,'WELCOME',gold,'Sans',700,5)
 }else if(style==='open'){
  // Folding panels are stacked against the end post, leaving the room open.
  for(let s of [-1,1])for(let j=0;j<3;j++){
   let u=s*(w/2-.075-j*.132)
   glazing(q.sub(u,-.424,s*pi/2),0,.925,.234,P-.127,1,black,l,0,0,.056,.313)
  }
  for(let s of [0,1])q.box(0,.171,.025+s*.044,w,.018,.015,silver,M.METAL)
  q.box(0,P-.092,.01,w,.073,.122,iron,M.METAL)
 }else{
  glazing(q,0,w,F,P,n,iron,l,-.02,0,.066,.348)
  if(style==='plants'){
   let r=rng(7811)
   q.box(0,.473,.213,w-.037,.736,.613,graphite,M.STONE)
   q.box(0,.836,.172,w-.063,.052,.526,0x382e24,M.SOIL)
   if(l)for(let i=0;i<8;i++)bush(q,.411*w*cos(i*pi/7),.842,.21,.393,r.b(.457,.838),r.pick([0x47603d,0x6c7c39,0x506d50]),r,l)
  }
 }
}
function street(f,l){
 f.box(W/2,(Q+Y)/2,-.122,W,Y-Q,.246,ext,M.STUCCO)
 if(l)for(let i=0;i<8;i++)f.front(.173+i*1.953,5.511,.003,.011,1.879,0x908d84)
 for(let [a,b]of [[0,.331],[4.216,5.112],[8.438,9.539],[14.681,W]])wall(f,a,b,l)
 opening(f,.331,4.216,l,'plants')
 opening(f,5.112,8.438,l,'entry')
 opening(f,9.539,14.681,l,'open')
 sign(f,8.982,2.911,.017,.816,.277,'339',black,'Sans',542,5)
 fly(f,W,l)
 const p=f.sub(12.894,.011)
 p.box(0,5.521,.074,2.992,.976,.136,0x514937,M.METAL)
 p.box(0,5.521,.147,2.933,.932,.038,0x383330,M.METAL)
 for(let x of [-.86,.86]){
  p.pipe([x,6.18,0],[x,6.18,.411],.021,black,M.METAL)
  p.pole(x,.394,6.067,.104,.068,black,M.METAL,.048,8)
  if(l)p.pole(x,.394,6.061,.014,.049,glow,M.GLOW)
 }
 p.front(0,5.518,.212,2.857,.903,0xf6c684,M.LIT,mark())
 let g=f.sub(W,0,-pi/2)
 g.box(D*.5,(Q+Y)/2,-.096,D,Y-Q,.192,ext,M.STUCCO)
 g.box(D*.5,Y,.027,D+.065,.104,.273,iron,M.METAL)
 for(let [a,b]of [[0,.474],[4.491,5.368],[8.274,9.308],[12.703,13.473],[16.698,D]])wall(g,a,b,l)
 opening(g,.474,4.491,l,'open')
 for(let [a,b]of [[5.368,8.274],[9.308,12.703],[13.473,16.698]])opening(g,a,b,l,'window')
 for(let x of [21.912,28.676]){
  g.box(x,1.336,.023,1.513,2.447,.071,iron,M.METAL)
  g.box(x,1.332,.064,1.342,2.344,.081,metal,M.METAL)
  g.box(x,2.57,.178,1.745,.084,.457,metal,M.METAL)
  if(!l)continue
  g.box(x+.443,1.114,.149,.178,.044,.092,silver,M.METAL)
  for(let i=0;i<6;i++)g.front(x,.431+i*.061,.108,1.044,.036,black)
  if(l===2)sign(g,x,1.746,.114,.563,.216,'339',paper,'Sans',573,2)
 }
 if(l){
  for(let j=0;j<3;j++){
   let x=25.34+j*.462
   g.pole(x,.135,F,1.367,.047,pewter,M.METAL)
   g.box(x,1.571,.14,.371,.687,.245,0x878379,M.METAL)
   g.disk(x,1.597,.279,.102,.102,black,M.GLASS,12)
  }
  g.pole(19.814,.081,F,Y-F,.079,metal,M.METAL)
 }
}
const pewter=0x797670


function pendant(f,l,n){
 let k=n%2,r=k?.372:.451,y=k?2.639:2.875
 f.pole(0,0,y+.07,4.992-y,.017,dark,M.METAL)
 f.pole(0,0,y-.413,.727,r*.963,rattan,M.FABRIC,r*.966,15)
 f.pole(0,0,y-.422,.717,r*.915,0xffb43a,M.GLOW,r*.917,18)
 for(let h of [y-.483,y+.298])f.pole(0,0,h,.016,r,dark,M.METAL,r,22,false)
 if(!l)return
 for(let j=0;j<32;j++){
  let a=j*TAU/32
  let g=f.sub(r*sin(a),r*cos(a),-a)
  g.box(0,y-.043-.068*sin(j*52.1),0,.058,.811+.036*cos(5*j),.017,j%2?0xffae36:0xd88b33,j%3===0?M.GLOW:M.PLANK)
  if(l===2)g.box(.012,y-.083,.011,.014,.788,.009,0x7b5225,M.PLANK)
 }
}
function place(v,l,i){
 v.pole(0,0,0,.016,.128,green,M.STONE,.137,13)
 if(l!==2)return
 v.pole(0,0,.018,.006,.132,0x528864,M.STONE,.131,13)
 v.pole(0,0,.025,.004,.12,green,M.STONE,.121,13)
 v.box(.169,.015,0,.063,.018,.224,paper,M.FABRIC)
 v.box(.173,.027,0,.01,.008,.195,silver,M.CHROME)
 v.pole(-.137,.136,0,.134,.035,0xa59271,M.CHROME,.039,9)
 v.pole(-.137,.136,.136,.008,.039,silver,M.CHROME,.039,9)
}
function table(f,i,l){
 const q=f.sub(0,0,0,.737)
 q.box(0,-.015,0,.814,.061,1.222,i>5?warm:wood,M.PLANK)
 q.pole(0,0,-.694,.662,.063,black,M.METAL)
 q.box(0,-.709,0,.436,.029,.538,iron,M.METAL)
 if(!l)return
 for(let d of [-1,1])for(let s of [-1,1])place(q.sub(s*.214,d*.289,-s*pi/2,.016),l,i)
 if(l===2&&(i===3||i===6||i===0||i===9))for(let s of [-1,1]){
  let p=q.sub(s*.214,-.289,0,.041)
  p.ball(0,.019,0,.093,0xf3d9ae,M.MATTE,.019,.069,11)
  for(let j=0;j<13;j++){
   let t=rng(219+i*126+s*7+j)
   let [x,z]=[t.b(-.066,.066),t.b(-.057,.057)]
   p.ball(x,.046,z,.022,t.pick([0xe8ac41,0x96331c,0x589136,0xd67719]),M.MATTE,.019,.014,5)
  }
 }
 for(let d of [-1,1]){
  let x=d*.067
  q.pole(x,0,.013,.07,.059,0xa16f3b,M.CHROME,.081,12)
  q.pole(x,0,.084,.01,.069,d<0?0xbc6934:0x844328,M.STONE,.068,10)
 }
}
function chair(p,i,l){
 let c=i%2?warm:copper
 p.box(0,.413,0,.437,.086,.436,c,M.FABRIC)
 for(let s of [-1,1]){
  p.beam([s*.179,.374,-.167],[s*.217,.012,-.19],.027,.028,black,M.METAL)
  p.beam([s*.169,.373,.149],[s*.194,.008,.197],.027,.027,black,M.METAL)
 }
 p.box(0,.359,0,.421,.043,.392,dark,M.PLANK)
 // Curved saddle back.
 const a=t=>[.236*sin(t),-.023-.218*cos(t)]
 let n=l?7:3
 for(let j=0;j<n;j++){
  let [x,z]=a(j*2.372/n-1.186),[X,Z]=a((j+1)*2.372/n-1.186)
  let q=p.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
  q.box(0,.594,0,.549/n+.004,.417,.034,c,M.FABRIC)
  if(l)q.box(0,.796,0,.542/n+.007,.016,.039,0xdf9965,M.FABRIC)
 }
}
export function dining339(b,table,seat){
 const f=indian(b,F)
 let n=0
 for(let v of [[10.763,-1.667],[13.198,-1.648],[13.246,-4.166],[13.246,-6.528],[13.246,-8.878],
  [10.752,-6.416],[10.784,-8.872],[8.161,-6.421],[8.189,-8.924],[10.981,-12.247],[13.358,-12.247]]){
  let q=f.sub(v[0],v[1]);table?.(q,n)
  for(let s of [-1,1])for(let d of [-1,1])seat?.(q.sub(s*.622,d*.303,s*pi*.5),n,s,d)
  n++
 }
}
function kitchen(f,l){
 const q=f.sub(3.822,-8.418,-pi/2)
 counter(q,7.416,1.246,1.118,walnut,plaster,M.PLANK)
 q.box(0,1.187,.572,7.432,.037,.133,silver,M.METAL)
 q.box(0,3.227,.059,7.992,.461,2.472,walnut,M.PLANK)
 q.box(0,3.012,.116,8.101,.059,2.572,pewter,M.METAL)
 q.box(0,3.701,.396,7.998,.541,.073,0x7f6251,M.PLANK)
 q.box(0,2.096,-2.086,7.957,4.186,.199,metal,M.METAL)
 q.box(0,2.186,-1.976,5.873,1.379,.092,0x73746c,M.CHROME)
 q.box(0,2.518,-1.875,5.142,.087,.48,silver,M.METAL)
 if(l)for(let i=-2;i<=2;i++){
  let x=1.213*i
  q.box(x,1.963,-1.833,.059,1.226,.058,black,M.METAL)
  q.pole(x,.091,2.981,.027,.075,glow,M.GLOW)
  q.pole(x,.173,3.543,.452,.029,black,M.METAL)
  for(let j=0;j<5;j++){
   let u=x-.369+j*.185
   q.pole(u,-1.673,2.572,.196,.047,[0x987047,green,sherry][j%3],M.MATTE,.048,8)
   q.pole(u,-1.673,2.764,.095,.019,gold,M.METAL,.018,8)
  }
 }
 for(let j=0;j<7;j++){
  let x=(j-3)*1.023
  let h=q.sub(x,1.046)
  h.pole(0,0,F,.711,.036,bronze,M.METAL)
  h.box(0,.889,0,.437,.079,.42,cream,M.FABRIC)
  h.box(0,1.057,.18,.445,.377,.072,cream,M.FABRIC)
  h.front(0,1.077,.217,.126,.12,black,M.METAL)
  h.pole(0,0,.188,.052,.228,black,M.METAL,.083,9)
 }
 paneled(q.sub(-4.258,-.439,-pi*.5),3.997,F,4.795,l)
 paneled(q.sub(4.259,-.439,pi*.5),3.998,F,4.795,l)
}
const walnut=0x5d3529
// Framed layered landscape with a gold border in the corner seating bay.
function mountains(){
 return pic('339 metallic print',182,294,(g,w,h)=>{
  g.fillStyle='#b3b1ab';g.fillRect(0,0,w,h)
  let R=rng(7766)
  for(let i=0;i<9;i++){
   g.beginPath();g.moveTo(0,h)
   for(let j=0;j<=32;j++)g.lineTo(w*j/32,i*33+28*sin(i+.152*j)+R.b(-12,13))
   g.lineTo(w,h);g.fillStyle=['#f2e9cc','#c2ae7f','#797b80','#596773','#adb0a4','#f1ddaa','#716449','#343a42','#515860'][i]
   g.fill()
  }
 })
}
function diningRoom(f,l){
 f.box(W/2,.108,-10.332,W,.107,20.708,0x927c69,M.SLATE)
 f.box(W/2,5.165,-10.321,W,.182,20.747,0x332c2c,M.STUCCO)
 f.box(W/2,2.725,-20.613,W,5.272,.142,black,M.STUCCO)
 f.box(.102,2.686,-10.384,.256,5.308,20.715,walnut,M.PLANK)
 f.box(7.358,4.577,-11.356,14.723,.38,.242,0x7b4d31,M.PLANK)
 for(let i=0;i<4;i++)f.box(W/2,4.891,-3.827-i*3.453,W,.387,.281,dark,M.METAL)
 paneled(f.sub(3.126,-3.022),6.29,F,4.687,l)
 for(let j=0;j<3;j++){
  let a=f.sub(3.327+j*4.164,-15.883)
  a.box(0,1.104,0,3.958,2.187,.819,walnut,M.PLANK)
  a.box(0,.624,.616,3.819,.244,.671,brandy,M.FABRIC)
  a.box(0,1.227,.411,3.863,1.177,.272,warm,M.FABRIC)
  a.box(0,3.174,.256,2.467,2.833,.24,black,M.METAL)
  a.front(0,3.137,.383,2.291,2.635,cream,M.SIGN,mountains())
 }
 let g=f.sub(8.537,-4.858)
 g.box(0,3.116,0,1.437,3.311,.067,black,M.METAL)
 if(l)for(let a of [0,pi])g.sub(0,0,a).front(0,3.108,.047,1.294,3.136,paper,M.SIGN,mountains())
 counter(g.sub(0,.331),2.157,1.157,.811,dark,wood)
 if(l)for(let [i,[x,z]]of [[10.384,-1.93],[12.791,-2.373],[13.184,-6.811],[12.864,-8.789],[9.846,-8.661],[7.86,-9.152],[11.041,-12.65]].entries())pendant(f.sub(x,z),l,i)
 if(l){
  for(let [x,z]of [[11.77,-3.879],[9.37,-6.777],[11.628,-10.336]]){
   let u=f.sub(x,z)
   u.pole(0,0,4.001,1.126,.023,metal,M.METAL)
   u.pole(0,0,3.895,.146,.121,pewter,M.METAL)
   for(let a of [0,2*pi/3,4*pi/3])u.sub(0,0,a).box(.479,3.919,0,.87,.043,.121,bronze,M.METAL)
  }
 }
 kitchen(f,l)
 reception(f,l)
}
export function khazana(f,l){
 const n=f.b.vi
 street(f,l)
 diningRoom(f,l)
 if(l)dining339(f.b,(q,i)=>table(q,i,l),(q,i)=>chair(q,i,l))
 for(let i=n;i<f.b.vi;i++)if(f.b.n[i*4+3]===78&&f.b.n[i*4+1]===0)f.b.c[i*4+1]=255
}


// Waiting area to the left of the entrance and the bottle wall behind
// the long counter. Recess the padded back between horizontal battens.
function reception(f,l){
 let g=f.sub(2.945,-2.915)
 g.box(0,.38,.316,5.119,.476,.679,walnut,M.PLANK)
 g.box(0,.627,.302,5.119,.119,.689,0x77452d,M.FABRIC)
 g.box(0,1.175,.091,5.124,1.16,.174,cinn,M.FABRIC)
 g.box(0,1.793,.103,5.155,.066,.236,metal,M.METAL)
 g.box(0,1.761,.186,5.04,.021,.031,0xe09241,M.GLOW)
 for(let j=0;j<11;j++)g.box(-2.34+j*.468,1.181,.194,.46,1.117,.047,0xa85730,M.FABRIC)
 for(let x of [-1.709,0,1.709]){
  const q=g.sub(x,-.059)
  q.box(0,2.669,0,1.419,1.229,.076,dark,M.PLANK)
  q.front(0,2.669,.047,1.344,1.176,paper,M.SIGN,mountains())
  const t=g.sub(x,.814)
  if(x<1.56){
   t.pole(0,0,.146,.036,.23,black,M.METAL,.192,16)
   t.pole(0,0,.169,.44,.043,bronze,M.METAL)
   t.pole(0,0,.608,.039,.324,walnut,M.PLANK,.328,18)
   t.box(.103,.664,-.017,.177,.023,.231,green,M.FABRIC)
   t.box(.076,.686,-.048,.177,.027,.237,0xb17642,M.FABRIC)
  }
  q.pipe([0,3.361,.046],[0,3.455,.269],.016,gold,M.METAL)
  q.pole(0,.265,3.349,.09,.105,dark,M.METAL,.058,9)
  q.pole(0,.265,3.338,.018,.091,glow,M.GLOW,.09,10)
 }
 if(!l)return
 for(let i=0;i<2;i++){
  let p=f.sub(9.128-.72*i,-4.497,0,1.165)
  p.box(0,.013,0,.258,.025,.185,dark,M.FABRIC)
  p.box(0,.138,-.047,.012,.239,.088,gold,M.METAL)
  p.box(0,.236,0,.38,.293,.033,metal,M.METAL)
  p.front(0,.234,.021,.353,.262,0x718995,M.GLOW)
  p.sub(0,-.019,pi).front(0,.235,.012,.265,.086,paper,M.SIGN,mark())
 }
 let q=f.sub(3.822,-8.418,-pi/2)
 for(let i=0;i<8;i++){
  let p=q.sub(3.12-.886*i,0)
  if(i%3===0){
   p.pole(0,0,1.243,.227,.059,green,M.CHROME,.058,9)
   p.pole(0,0,1.467,.064,.063,green,M.CHROME,.027,9)
   p.pole(0,0,1.528,.09,.026,green,M.CHROME,.02,9)
   p.pole(0,0,1.31,.114,.061,cream,M.STONE,.062,11)
  }else{
   p.box(0,1.235,.087,.333,.02,.195,black,M.PLANK)
   for(let j=0;j<3;j++){
    let u=j*.086-.086
    p.pole(u,.114,1.247,.146,.037,0x877869,M.CHROME,.041,9)
    p.pole(u,.114,1.385,.012,.046,silver,M.CHROME,.046,9)
   }
  }
 }
 // Stagger colored bottles under a lit pelmet.
 for(let j=0;j<3;j++){
  let v=q.sub(3.586-j*.267,-1.629)
  for(let h of [1.379,1.816,2.269]){
   v.box(0,h,-.141,.261,.042,.409,gold,M.METAL)
   v.box(0,h-.031,.017,.252,.017,.032,glow,M.GLOW)
   for(let i=0;i<2;i++){
    let c=[rust,green,gold,sherry][(j+i+Math.round(h))%4]
    v.pole(-.055+.119*i,-.137,h+.022,.178,.046,c,M.CHROME,.047,9)
    v.pole(-.055+.119*i,-.137,h+.2,.041,.042,c,M.CHROME,.022,9)
    v.pole(-.055+.119*i,-.137,h+.241,.084,.018,c,M.CHROME,.019,10)
    v.pole(-.055+.119*i,-.137,h+.087,.065,.048,cream,M.MATTE,.048,10)
   }
  }
 }
}

