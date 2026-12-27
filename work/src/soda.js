// Interior approximated from Creamery photographs. All dimensions are
// local to the corner. Frames below are shared with the walking mesh.
import {M,pi,TAU,sin,cos,round,abs,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {boothBand} from './peninsula.js'
import {paper,silver,iron} from './millwork.js'
import {glazing,glass} from './display.js'
const red=0x972227,lip=0xc54838,redDark=0x5a1f1b,teal=0x0c6961,sea=0x168270,off=0xeee6d6,hot=0xffedcc
const cream=0xffead1,ivory=0xfffbf1,oak=0x87482b,grain=0xb1774a,dark=0x452612,grill=0x413b3b,gold=0xd39737
const panel=0xe7d9b8,brass=0xaf7f4a,cherry=0xab2b21,blush=0xffbdaa,blue=0x397992
const barX=6.982,barZ=5.494,sideX=12.935,sideZ=11.864
const wallX=14.392,wallZ=14.386
const booths=[
 [.43,1.848,3.256,4,2.009],
 [3.169,4.548,4.961,3,2.106],
]
function seats(f,cb,chairs,tops){
 let idx=0
 for(let [a,b,z,N,d] of booths)for(let j=0;j<N;j++){
  let q=f.sub((a+b)/2,z+(j+.5)*d),size=b-a
  let group=[[21,35,0,32],[0,26,0,27],[33,0,24,0],[27,32,0,31],[30,0,20,35],[21,0,0,32],[22,31,20,33]][idx++]
  cb(q,size,d,group,j===N-1)
 }
 for(let [u,v,mode,id] of [[5.282,1.216,1,[24,36]],[7.711,1.186,1,[21,0]],[9.917,1.23,1,[26,30]],[11.771,2.494,0,[31,21]],[5.218,3.327,1,[29,21]]]){
  let q=f.sub(u,v,mode*pi/2)
  chairs(q,id)
 }
 for(let [q,n,d,ids] of [
  [f.sub((sideX+barX+.985)*.5,barZ,pi),7,sideX-barX-.985,[30,0,21,0,23,28,0]],
  [f.sub(barX,(sideZ+barZ+.985)*.5,pi/2),8,sideZ-barZ-.985,[0,25,32,20,0,27,30,0]]
 ])tops(q,n,d,ids)
}
export function diners(f,at){
 seats(f,(q,w,d,group)=>{
  for(let i=0;i<4;i++){
   let s=i<2?1:-1
   if(group[i])at(q,i%2?.298:-.298,-s*(.5*d-.322),s*pi*.5,0,group[i])
  }
 },(q,ids)=>{
  for(let s of [-1,1])if(ids[s+1>>1])at(q,0,-s*.629,s*pi/2,0,ids[s+1>>1])
 },(q,n,w,ids)=>{
  for(let i=0;i<n;i++)if(ids[i])at(q.sub(0,0,0,.319),(i+.5-n/2)*w/n,.441,-pi/2,5,ids[i])
 })
 for(let [x,z,y,k,m]of [[7.839,7.42,3.131,46,3],[10.349,6.365,-1.229,44,1],[12.34,6.629,-1.669,48,2],[7.921,10.385,-3.029,50,3],[3.416,13.143,-1.646,48,1],[10.349,10.653,1.236,44,3]])at(f,x,z,y,m,k)
}
export function dinerWalls(g,f){
 // Clear the opening below the cut corner and leave a continuous aisle
 // around the raised footrests. The service area is staff-only.
 g.rect(f,7.23,13.328,14.301,2.325)
 g.rect(f,13.619,6.989,1.741,10.815)
 g.rect(f,(barX+13.43)/2,(barZ+12.646)/2,13.55-barX,12.69-barZ)
 g.rect(f,7.261,5.848,.697,.727)
 g.rect(f,4.481,12.002,7.995,.693)
 g.rect(f,11.176,11.983,3.996,.699)
 g.rect(f,8.143,11.621,.549,1.347)
 seats(f,(q,w,d)=>{
  g.rect(q,0,0,w+.049,d+.031)
 },q=>g.rect(q,0,0,.892,1.831),(q,n,w)=>g.rect(q,0,.365,w+.051,1.073))
 g.rect(f,13.751,1.244,1.254,2.374)
 g.rect(f,12.173,.59,3.333,1.197)
 g.rect(f,13.413,3.415,1.194,3.256)
}
function pendant(v,l){
 v.pole(0,0,2.541,1.464,.013,grill,17,.014,6)
 v.pole(0,0,2.526,.085,.134,silver,19,.062,10)
 v.pole(0,0,2.436,.088,.239,ivory,20,.128,12)
 v.pole(0,0,2.308,.134,.161,ivory,20,.239,12)
 if(l){
  v.pole(0,0,2.426,.039,.238,hot,20,.229,14)
  v.ball(0,2.321,0,.162,hot,20,.086,.16,11)
  v.pole(0,0,3.952,.079,.056,grill,17,.081,8)
 }
}
function milkshake(q,x,z,y,pink){
 const c=pink?blush:0xe0ae8a
 q.pole(x,z,y,.019,.059,silver,19,.062,11)
 q.pole(x,z,y+.017,.042,.016,silver,19,.031,9)
 q.pole(x,z,y+.043,.159,.033,c,0,.065,11)
 q.pole(x,z,y+.192,.013,.068,paper,19,.067,10)
 for(let j=0;j<3;j++)q.pole(x,z,y+.2+j*.023,.028,.06-.014*j,ivory,0,.048-.014*j,10)
 q.ball(x,y+.283,z,.017,red,0,.016,.019,7)
 q.pipe([x+.028,y+.212,z],[x+.077,y+.367,z+.014],.006,red,0,.006,5)
 q.pipe([x-.019,y+.183,z],[x-.057,y+.349,z],.005,ivory,0,.005,5)
}
function condiments(q,y){
 q.box(0,y+.073,0,.158,.149,.094,silver,19)
 q.box(0,y+.121,0,.135,.115,.061,paper,0)
 q.front(0,y+.081,.048,.108,.099,cream)
 for(let s of [-1,1]){
  q.pole(.126*s,0,y,.113,.034,s<0?0x3d3627:ivory,0,.026,9)
  q.pole(.126*s,0,y+.112,.031,.031,silver,19,.028,9)
 }
 q.pole(.218,.004,y,.134,.039,cherry,0,.038,10)
 q.pole(.218,.004,y+.129,.067,.039,cherry,0,.019,10)
 q.pole(.218,.004,y+.196,.024,.021,ivory,0,.024,10)
 q.pole(.218,.004,y+.033,.071,.04,paper,0,.042,10)
}
function order(t,x,z,y,j){
 t=t.sub(x,z,0,y)
 if(j%3!==1)milkshake(t,-.221,.027,0,j%4===0)
 if(j%4===3)return
 t.pole(0,0,0,.024,.117,paper,0,.145,11)
 t.pole(0,0,.02,.008,.139,ivory,0,.137,12)
 if(j%2===0){
  for(let k=0;k<3;k++)t.pole(0,0,.027+.019*k,.019,.103,0xbd7238,0,.097,12)
  t.pole(0,0,.082,.01,.082,0xa05424,0,.074,12)
  t.box(.021,.099,.028,.034,.016,.043,0xffdc6a)
 }else{
  t.ball(-.034,.045,.037,.081,ivory,0,.026,.056,8)
  t.ball(-.033,.066,.039,.032,gold,0,.016,.031,8)
  for(let i=0;i<2;i++){
   t.box(.009,.052,-.046-.031*i,.146,.011,.027,0x932b1b)
   t.box(.01,.061,-.046-.031*i,.146,.006,.004,0xe3a974)
  }
 }
 t.box(.174,.009,.02,.013,.009,.182,silver,19)
 t.box(.174,.012,.104,.031,.007,.064,silver,19)
}
function bench(v,w,l){
 v.box(0,.207,0,w-.021,.393,.489,redDark,12)
 v.box(0,.421,0,w,.106,.497,red,M.VINYL)
 v.box(0,.719,-.231,w,.658,.135,red,M.VINYL)
 for(let s of [-1,1]){
  v.box(.5*w*s,.487,-.003,.049,.808,.529,redDark,12)
  if(l)v.box(.5*w*s,.694,.241,.018,.591,.024,silver,19)
 }
 if(!l)return
 v.pipe([-w*.5,1.039,-.239],[w*.5,1.039,-.239],.089,red,M.VINYL,.089,10)
 v.pipe([-w*.5,.45,.227],[w*.5,.45,.227],.055,lip,M.VINYL,.055,8)
 v.pipe([-w*.5,.873,-.166],[w*.5,.873,-.166],.011,lip,M.VINYL,.011,7)
 v.box(0,.189,.248,w-.039,.071,.016,silver,19)
 for(let i=-4;i<5;i++)v.front(i*.14,.683,-.161,.006,.359,lip)
}
function booth(q,w,d,seats,last,l){
 q.box(0,.744,0,w-.009,.063,.699,silver,19)
 q.box(0,.786,0,w-.024,.032,.677,cream,14)
 q.box(0,.377,0,.42,.661,.314,grill,17)
 for(let s of [-1,1])bench(q.sub(0,(d*.5-.305)*-s,s>0?0:pi),w-.047,l)
 if(!l)return
 const out=q.x< -11.45?-1:1
 let hook=q.sub(out*(.5*w-.036),.499*d)
 hook.pole(0,0,.774,1.344,.019,silver,19,.018,8)
 hook.ball(0,2.119,0,.034,silver,19)
 for(let s of [-1,1]){
  hook.pipe([0,1.784,0],[0,1.84,s*.116],.014,silver,19)
  hook.pipe([0,1.84,s*.116],[0,1.921,s*.132],.014,silver,19)
  hook.ball(0,1.923,s*.131,.021,ivory)
 }
 condiments(q.sub(-out*.509,0,pi/2),.803)
 for(let s of [-1,1])for(let j of [0,1]){
  let k=seats[s<0?j+2:j]
  if(k&&l===2)order(q.sub(0,0,s>0?0:pi),s*(j?.233:-.217),-.163,.806,k)
 }
}
function smallTable(q,seats,l){
 q.box(0,.736,0,.874,.062,.788,silver,19)
 q.box(0,.771,0,.847,.026,.761,cream,14)
 q.pole(0,0,.039,.682,.056,grill,17)
 q.pole(0,0,0,.064,.282,grill,17,.222)
 for(let s of [-1,1]){
  const v=q.sub(0,-s*.65,s<0?pi:0)
  v.box(0,.424,0,.441,.114,.426,teal,M.VINYL)
  v.box(0,.702,-.193,.491,.386,.076,teal,M.VINYL)
  if(!l)continue
  for(let i of [-1,1]){
   v.pipe([i*.179,.016,-.219],[i*.167,.782,-.194],.021,silver,19)
   v.pipe([i*.191,.009,.212],[i*.167,.434,.167],.018,silver,19)
   if(l===2)for(let j=0;j<9;j++)v.disk(i*.228,.543+.04*j,-.146,.008,.008,brass,19,6)
  }
  if(seats[s+1>>1]&&l===2)order(q.sub(0,0,s>0?0:pi),0,-.157,.788,seats[s+1>>1])
 }
}


const hours=()=>pic('Peninsula clock',180,180,(c,w,h)=>{
 c.translate(90,90);c.fillStyle='#ffb951'
 c.beginPath();c.arc(0,0,90,0,TAU);c.fill()
 for(let [name,k]of [['FOUNTAIN',1],['GRILL',-1]]){
  for(let j=0;j<name.length;j++){
   c.save();c.rotate(k*((j+.5)/name.length-.5)*2.591)
   textFit(c,name[j],0,-68*k,19,24,'Sans',800,'#80232b');c.restore()
  }
  c.fillStyle='#ac3923';c.fillRect(-4+72*k,-4,8,8)
 }
 c.strokeStyle='#312b28';c.lineWidth=5;c.beginPath();c.moveTo(42,29);c.lineTo(0,0);c.lineTo(-13,-55);c.stroke()
 c.fillStyle='#772318';c.beginPath();c.arc(0,0,8,0,TAU);c.fill()
})
const menu1=[
 ['OMELETTES','WESTERN','MUSHROOM','DENVER','HASH BROWNS'],
 ['BREAKFAST','BUTTERMILK','FRENCH TOAST','EGGS • BACON','WAFFLES'],
 ['BURGERS','CHEESE','MUSHROOM','AVOCADO','FRIES'],
 ['FOUNTAIN','MALT','ROOT BEER','BANANA SPLIT','SUNDAE'],
 ['PIES','APPLE','PECAN','LEMON','CHERRY'],
 ['SANDWICHES','BLT','REUBEN','TUNA MELT','TURKEY']
]
function board(j){
 const a=menu1[j]
 return pic('fountain menu '+j,196,115,(p,w,h)=>{
  p.fillStyle='#2d3029';p.fillRect(0,0,w,h)
  textFit(p,a[0],98,16,152,13,'Narrow',500,'#ffe5a8',13)
  for(let r=1;r<5;r++){
   p.fillStyle='#656761';p.fillRect(9,18+19*r,w-18,1)
   textFit(p,a[r],73,14+19*r,124,10,'Narrow',500,'#fff3da',7)
   textFit(p,['•','♢','•','•'][r-1],168,14+19*r,29,7,'Narrow',500,'#fff0c0')
  }
 })
}
function bar(q,n,w,ids,l){
 q.box(0,.109,.446,w,.216,.852,sea,M.VINYL)
 q.box(0,.162,.882,w,.084,.026,silver,19)
 q.box(0,.56,-.348,w,1.084,.709,off,0)
 q.box(0,1.084,-.376,w,.081,.995,ivory,14)
 q.box(0,1.067,.13,w,.071,.02,silver,19)
 for(let i=0;i<round(w/1.013);i++){
  let N=round(w/1.013)
  sign(q,((i+.5)/N-.5)*w,.91,.018,w/N,.174,boothBand())
 }
 let frame=0xaca18a
 q.box(0,2.391,-1.361,w,.666,.951,silver,19)
 q.box(0,2.384,-.868,w-.024,.622,.067,0x5a5b49,17)
 for(let i=0;i<4;i++){
  let v=q.sub(w*((i+.5)/4-.5),0)
  sign(v,0,2.393,-.828,w/4-.032,.549,board((i+(n===7?1:3))%6),0xfffded,'Sans',400,0,true)
  v.box(w*.125,2.385,-.819,.049,.633,.081,silver,19)
  v.pole(0,-.987,1.979,.098,.059,hot,20,.056,10)
 }
 q.box(0,1.079,-1.79,w,.039,.716,silver,19)
 q.box(0,1.472,-1.864,w,.795,.196,0x767f80,19)
 q.box(0,1.764,-1.781,w,.046,.519,silver,19)
 for(let i=0;i<n;i++){
  let v=q.sub(w*((i+.5)/n-.5),0)
  v.pole(0,.441,.212,.561,.038,silver,19,.038,10)
  v.pole(0,.441,.714,.052,.187,silver,19,.193,16)
  v.pole(0,.441,.761,.085,.211,red,M.VINYL,.203,16)
  v.pole(0,.441,.837,.022,.202,lip,M.VINYL,.173,16)
  if(!l)continue
  v.pole(0,.441,.224,.066,.127,silver,19,.042,12)
  v.pole(0,.441,.741,.014,.217,lip,M.VINYL,.217,16)
  v.pole(0,.441,.851,.014,.183,red,M.VINYL,.173,13)
  if(ids[i])order(v,0,-.118,1.127,ids[i])
  else{
   v.box(0,1.131,-.097,.24,.017,.237,teal,15)
   v.box(0,1.139,-.099,.219,.013,.217,paper)
   for(let j=0;j<6;j++)v.box(0,1.149,-.043-.022*j,.177,.002,.004,oak)
  }
  if(i%2===1)condiments(v.sub(0,-.543),1.123)
  if(i%2===0){
   v.box(0,1.269,-.616,.281,.291,.046,redDark,12)
   sign(v,0,1.275,-.59,.263,.273,board(i%6),paper)
   v.pole(.28,-.563,1.13,.253,.056,paper,0,.061,10)
  }
  if(l===2)for(let j=0;j<6;j++){
   let x=(j-2.5)*.101
   v.pole(x,-1.638,1.789,.131,.047,0xa7bac1,19,.031,8)
   v.pole(x,-1.638,1.913,.014,.035,0xb2c3c9,19,.034,8)
   v.front(x,1.857,-1.593,.009,.098,paper)
  }
  if(n===8&&i>4)continue
  v.box(0,1.326,-1.628,.361,.517,.266,silver,19)
  v.box(0,1.545,-1.422,.371,.142,.288,iron,17)
  for(let s of [-1,1])v.pole(.071*s,-1.296,1.367,.119,.028,silver,19,.033,8)
 }
 if(!l)return
 for(let y of [.284,.413,.546,.679,.806,1.019])q.front(0,y,.019,w,.005,0xb9b5ae)
 let r=round(w/.132)
 for(let i=0;i<r;i++)q.front(w*((i+.5)/r-.5),.498,.018,.004,.637,0xbfbab1)
}
function fountain(f,l){
 let k=f.sub(barX+.4925,barZ+.4925,.75*pi)
 k.box(0,.53,-.728,1.454,1.092,1.522,off)
 k.box(0,1.08,-.614,1.447,.086,1.436,cream,14)
 k.box(0,1.529,-1.914,2.644,1.384,.442,silver,19)
 k.pipe([0,2.37,-1.394],[0,2.37,-.052],.38,silver,19,.416,24)
 k.box(0,2.339,-1.746,2.948,.643,1.014,silver,19)
 k.box(0,2.396,-1.231,2.921,.543,.077,iron,17)
 for(let s of [-1,1])sign(k,.947*s,2.379,-1.187,.929,.497,board(s===1?1:3),0xfff1d8,'Sans',400,0,true)
 k.disk(0,2.374,-.039,.463,.463,silver,19,36)
 k.disk(0,2.374,-.036,.424,.424,0x43e5df,20,36)
 k.disk(0,2.374,-.031,.389,.389,red,17,36)
 k.front(0,2.374,-.023,.736,.736,0xffeee9,22,hours())
 for(let s of [-1,1]){
  k.front(s*.582,2.379,-.025,.405,.028,0x1fdbea,20)
  k.box(s*.642,.564,.086,.114,1.117,.302,off,14)
 }
 k.box(0,.553,.063,1.225,.939,.182,0x7c5647,12)
 for(let j=0;j<3;j++){
  k.box(0,.139+j*.287,.19,1.213,.041,.408,silver,19)
  for(let i=0;i<5;i++){
   let c=[cherry,teal,gold,cream,off,blue][(i+j)%6]
   k.box((i-2)*.226,.257+j*.286,.222,.194,.183,.151,c)
   k.front((i-2)*.226,.259+j*.286,.3,.097,.036,ivory)
  }
 }
 glazing(k,0,1.208,.05,1.041,1,silver,l,.405,0,.03,.363)
 if(l){
  let r=rng(587)
  for(let j=0;j<5;j++){
   let x=(j-2)*.238,h=j===2?.292:.216
   k.pole(x,-.021,1.103,h,.108,0xc09760,19,.104,12)
   k.pole(x,-.021,1.102+h,.053,.118,silver,19,.081,11)
   k.pole(x,-.021,1.152+h,.035,.019,silver,19,.021,9)
   for(let t=0;t<32;t++){
    let a=r.b(-1.57,1.57)
    k.ball(x+.099*sin(a),r.b(1.145,1.089+h),.095*cos(a)-.022,.018,r.pick([gold,red,blue,paper,teal,blush]),0,.019,.022,5)
   }
  }
  for(let j=0;j<4;j++){
   k.box(-.576+.39*j,1.485,-1.627,.277,.809,.31,silver,19)
   k.box(-.576+.39*j,1.703,-1.456,.281,.15,.222,iron,17)
   for(let s of [-1,1]){
    k.pipe([-.576+.39*j+s*.06,1.636,-1.331],[-.576+.39*j+s*.06,1.532,-1.261],.018,silver,19)
   }
  }
 }
}


function wall(v,w,l){
 v.box(0,2.119,-.084,w,4.244,.182,off,1)
 v.box(0,1.227,.012,w,2.49,.06,oak,12)
 v.box(0,2.474,.014,w,.077,.168,dark,12)
 v.box(0,3.932,.049,w,.144,.186,cream,1)
 if(!l)return
 let n=round(w/.137),r=rng(v.x+v.z)
 for(let j=0;j<n;j++){
  let x=w*((j+.5)/n-.5)
  v.box(x,1.226,.049,w/n-.004,2.448,.039,r.pick([oak,0x995533,0x71371e,0x7b4228,0x8f4f32]),12)
 }
}
function boards(v,l,count=4){
 for(let j=0;j<count;j++){
  let a=v.sub(j*2.765,0),c=[blue,redDark,sea,cherry][j]
  a.box(0,3.196,.096,1.654,1.159,.06,grain,12)
  a.box(0,3.196,.131,1.557,1.081,.036,paper,14)
  sign(a,0,3.358,.156,1.358,.207,['FRESH BAKED','COFFEE','FOUNTAIN','ICE CREAM'][j],c,'Narrow',650,9)
  sign(a,0,3.044,.158,1.292,.266,['Apple Pie','Roasted','Sundaes','Milk Shakes'][j],c,'Script',400,0)
  if(l)a.front(0,2.821,.161,1.201,.017,c)
 }
}
function pieCase(q,w,l){
 q.box(0,.395,0,w,.821,.781,off,14)
 q.box(0,.728,0,w,.157,.811,oak,12)
 q.box(0,1.164,-.401,w,.737,.058,0x725238,17)
 glazing(q,0,w,.698,1.538,3,silver,l,.394,0,.047,.321)
 q.box(0,1.514,.002,w,.061,.887,cream,14)
 for(let s of [-1,1])q.box(s*w*.5,1.11,0,.041,.831,.847,silver,19)
 for(let i=0;i<2;i++){
  let y=.836+i*.319
  q.box(0,y-.018,0,w,.034,.833,silver,19)
  q.box(0,y+.289,.339,w,.013,.054,0xffdea6,20)
  if(!l)continue
  let n=round(w/.396)
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*w
   q.pole(x,.097,y,.038,.135,silver,19,.151,12)
   q.pole(x,.097,y+.033,.064,.141,0xb86930,0,.145,12)
   q.pole(x,.097,y+.082,.017,.132,[cherry,0x7c4831,0xe9ae5b,cream][(i+j)%4],0,.135,14)
   if(l===2)for(let t=0;t<12;t++){
    let a=TAU*t/12
    q.ball(x+.135*cos(a),y+.101,.097+.135*sin(a),.032,i%2?cream:gold,0,.019,.035,6)
   }
   q.box(x,y+.064,.329,.147,.087,.022,ivory,0)
   q.front(x,y+.077,.342,.123,.013,dark)
  }
 }
}
export function diner(f,l){
 // Clip the checked floor to the same diagonal as the entry, leaving
 // a small brass sill at the sidewalk.
 let contour=[.052,2.49,.052,14.271,14.285,14.281,14.285,.044,2.503,.044]
 for(let j=0;j<contour.length;j+=2){
  let [x,,z]=f.p(contour[j],0,contour[j+1]);contour[j]=x;contour[j+1]=z
 }
 f.b.poly([contour],f.y,0xffffff,M.CHECKS)
 f.box(7.234,4.106,8.41,14.371,.17,11.9,ivory,M.TIN)
 f.box(8.421,4.106,1.25,11.922,.17,2.421,ivory,M.TIN)
 const p=(u,v)=>f.p(u,4.021,v)
 f.b.tri(p(0,2.46),p(2.46,0),p(2.46,2.46),ivory,M.TIN,[0,-1,0])
 let left=f.sub(13.423,14.17,pi)
 let right=f.sub(14.159,.194,pi/2)
 wall(left.sub(6.399,0),14.16,l)
 wall(right.sub(6.968,0),13.967,l)
 wall(f.sub(9.21,11.997,pi),9.898,l)
 boards(f.sub(11.958,11.997,pi),l,3)
 boards(right.sub(2.316,0),l)
 let bakery=f.sub(2.506,11.943,pi)
 pieCase(bakery,3.967,l)
 let signboard=f.sub(2.639,12.052,pi)
 signboard.box(0,3.181,0,2.11,1.213,.071,0xfdeac3,12)
 signboard.front(0,3.182,.041,2,1.119,0x9ac4b6,14)
 sign(signboard,0,3.417,.051,1.796,.237,'HOMEMADE PIES',redDark,'Narrow',628,8)
 sign(signboard,0,3.033,.061,1.682,.233,'A La Mode',redDark,'Script',400)
 f.box(2.51,3.789,12.039,4.476,.626,.165,off,1)
 f.box(2.598,.418,13.631,4.811,.834,.707,silver,19)
 f.box(2.571,1.558,13.971,4.773,.77,.178,off,14)
 f.box(2.598,2.032,13.605,4.767,.389,.797,silver,19)
 f.box(2.256,2.143,12.178,4.467,.127,.297,0x795139,12)
 f.box(2.256,2.103,12.164,3.987,.047,.172,hot,20)
 f.box(8.197,.697,11.846,.781,1.387,.84,oak,12)
 f.box(12.97,1.168,8.088,1.162,2.352,6.931,oak,12)
 pieCase(f.sub(13.354,3.422,pi/2),3.233,l)
 pieCase(f.sub(12.174,.462),3.224,l)
 for(let x of [6.258,10.124,13.092])f.box(x,3.926,7.15,.064,.246,14.247,cream,1)
 for(let z of [4.383,8.61,11.933])f.box(7.112,3.932,z,14.264,.247,.076,cream,1)
 for(let x of [1.166,3.926,6.245,9.467,11.276])for(let z of [1.832,4.566,7.951,10.416]){
  if(x<1.8&&z<3||x>5&&z>6||x>9&&z>4.42)continue
  pendant(f.sub(x,z),l)
 }
 seats(f,(q,w,d,t,j)=>booth(q,w,d,t,j,l),(q,ids)=>smallTable(q,ids,l),(q,n,d,ids)=>bar(q,n,d,ids,l))
 fountain(f,l)
}

