// Rapp's 75' shopfront. C2K's conversion of the former Cheesecake
// Factory retained the rear mezzanine. The middle bay is recessed further
// than the two displays. All dimensions are metres above the street.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,min,max,tint,rng,abs,ceil} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {reveal,pane,silver,paper} from './millwork.js'
import {glazing,glass,tracklights,entry,counter,tablet} from './display.js'
import {bush,tuft} from './garden.js'
const steel=0x292a2c,bronze=0x514130,casing=0x3b3b3c,black=0x202125,basalt=0x4d4744
const tile=0xe1cab0,birch=0xe1b883,oak=0xb48659,brass=0xc19455,pearl=0xf5e8cc
const walnut=0x65412c,cream=0xf3e9dc,taupe=0xac9786,linen=0xe7d8c5,grey=0x626063
const ex=301.81,W=22.874,D=41.08,F=.165,H=10.49,P=8.494,Q=3.832
export const rappFrame=(b,y=0)=>new Frame(b,ex,-11.43,0,y)
const bays=[[1.218,8.074,.361],[9.263,13.615,1.068],[14.804,21.66,.484]]
const piers=[[0,1.218],[8.074,9.263],[13.615,14.804],[21.66,W]]
const board=()=>pic('375 Visual Comfort',688,69,(g,w,h)=>{
 g.fillStyle='#fff'
 textFit(g,'V',51,35,65,53,'Fraunces',460)
 textFit(g,'ISUAL',131,42,133,39,'Fraunces',484)
 textFit(g,'C',229,35,59,54,'Fraunces',488)
 textFit(g,'OMFORT',346,42,181,39,'Fraunces',472)
 textFit(g,'&',476,35,63,53,'Fraunces',463)
 textFit(g,'C',543,35,62,54,'Fraunces',476)
 textFit(g,'O.',604,38,74,48,'Fraunces',489)
})
const sleep=()=>pic('379 logotype',547,84,(g,w,h)=>{
 textFit(g,'saatva',154,42,302,75,'Sans',460,'#fff',-3)
 textFit(g,'.com',419,42,239,75,'Sans',326,'#fff',-4)
})
const hanging=()=>pic('379 hanging',127,305,(g,w,h)=>{
 g.fillStyle='#242327';g.fillRect(0,0,w,h)
 g.save();g.translate(w/2,h/2);g.rotate(Math.PI*.5)
 textFit(g,'saatva',0,6,237,63,'Sans',479,'#fff',1)
 g.restore()
})
function steelFront(f,l,i){
 const [L,R,d]=bays[i],x=(L+R)*.5,w=R-L,t=Q-.187
 let v=f.sub(x,0)
 for(let s of [-1,1]){
  let u=s*(w*.5-.131)
  // Wide flanged pilasters in the reveals.
  v.box(u,4.254,-.047,.284,8.5,.129,steel,M.METAL)
  v.box(u,4.251,-.213,.039,8.493,.379,casing,M.METAL)
  v.box(u,4.243,-.384,.263,8.483,.042,steel,M.METAL)
  v.box(s*(w*.5-.019),1.822,-.595,.041,3.674,1.188,steel,M.METAL)
  if(!l)continue
  v.box(u+s*.119,4.236,.017,.022,8.448,.017,0x656465,M.METAL)
  for(let y of [.28,1.035,3.348,3.771,7.892,8.34]){
   v.disk(u-.066,y,.029,.018,.018,silver,M.METAL,6)
   v.disk(u+.066,y,.029,.018,.018,silver,M.METAL,6)
  }
 }
 v.box(0,P-.198,-.153,w,.401,.381,casing,M.METAL)
 v.box(0,Q+.082,-.141,w,.317,.414,steel,M.METAL)
 v.box(0,t+.062,-.053,w,.177,.369,steel,M.METAL)
 v.box(0,Q+.244,-.051,w,.028,.278,0x696b69,M.METAL)
 v.box(0,P-.406,-.119,w-.141,.045,.324,black,M.METAL)
 let n=i===1?8:12,b=Q+.257,h=P-.412,A=w-.526
 glass(v,0,A,b,h,-.145,.884)
 for(let j=0;j<=n;j++){
  let u=A*(j/n-.5)
  if(j===n*.5&&i!==1){
   v.box(0,6.084,-.197,.196,4.785,.423,steel,M.METAL)
   v.box(0,6.084,.047,.043,4.785,.086,casing,M.METAL)
   if(l)v.box(0,6.084,.104,.171,4.785,.021,steel,M.METAL)
  }else{
   v.box(u,(b+h)*.5,-.141,.037,h-b,.128,black,M.METAL)
   if(l===2)v.box(u+.017,(b+h)*.5,-.075,.007,h-b,.005,0x877661,M.METAL)
  }
 }
 for(let j=0;j<=6;j++)v.box(0,b+(h-b)*j/6,-.135,A,.042,.126,steel,M.METAL)
 // Projecting black steel cassette with a warm timber soffit.
 let depth=i===1?1.227:1.339
 v.box(0,Q-.051,(depth-d)/2,w+.115,.206,depth+d,steel,M.METAL)
 v.box(0,Q-.04,depth,w+.167,.207,.074,casing,M.METAL)
 v.box(0,Q+.053,depth+.045,w+.168,.018,.034,0x626362,M.METAL)
 v.box(0,Q-.17,(depth-d)/2,w-.108,.034,depth+d-.12,oak,M.PLANK)
 if(l){
  const count=i===1?19:27
  for(let j=0;j<count;j++)v.flat(w*((j+.5)/count-.5),Q-.19,(depth-d)/2,.012,depth+d-.144,walnut,M.PLANK)
  for(let j=0;j<3;j++){
   let u=w*((j+.5)/3-.5)
   v.pole(u,.764,Q-.217,.037,.079,steel,M.METAL)
   v.pole(u,.764,Q-.221,.017,.056,pearl,M.GLOW)
  }
 }
 if(i===1)return
 const u=i===0?-.194:.012,S=i===0?board():sleep(),width=i===0?5.847:3.977,ht=i===0?.578:.598
 for(let j=0;j<(l===2?5:1);j++){
  v.front(u,Q+.366,depth-.148+j*.026,width,ht,j===0&&l===2?steel:0xded6c9,j===0?M.SIGN:M.LIT,S)
 }
}


function stonework(f,l){
 f.box(W*.5,(P+H)*.5,-.161,W,H-P,.322,tile,M.TRAVERTINE)
 f.box(W*.5,H-.035,-.083,W+.057,.142,.359,steel,M.METAL)
 f.box(W*.5,H+.071,-.077,W+.064,.071,.389,black,M.METAL)
 for(let [j,[a,b]] of piers.entries()){
  const x=(a+b)*.5,w=b-a
  f.box(x,4.887,-.149,w,7.224,.298,tile,M.TRAVERTINE)
  f.box(x,.638,-.134,w,1.276,.316,basalt,M.STONE)
  f.box(x,1.275,.003,w,.014,.047,steel,M.METAL)
  f.box(x,5.977,.076,.125,.667,.131,black,M.METAL)
  if(!l)continue
  for(let k of [1,-1])f.box(x,5.979+k*.328,.097,.12,.023,.121,pearl,M.GLOW)
  for(let k of [0,1,2])f.front(x,.247+.452*k,.028,w,.011,0x373737)
  if(j===1||j===3){
   sign(f,x,2.384,.019,.466,.237,j===1?'375':'379',steel,'Fraunces',646,3)
   sign(f,x,2.371,.01,.487,.235,j===1?'375':'379',0x736556,'Fraunces',638,3)
  }
  if(j<3){
   f.box(x,3.049,.046,.623,.183,.084,0x614a34,M.METAL)
   f.box(x,3.049,.083,.579,.142,.03,bronze,M.METAL)
   f.box(x,3.121,.049,.614,.016,.095,brass,M.METAL)
  }
 }
 if(l){
  const t=f.sub(W-.517,.556,pi/2)
  t.box(0,3.885,0,.625,1.31,.129,black,M.METAL)
  t.box(-.388,4.457,0,.363,.089,.107,steel,M.METAL)
  t.box(-.388,3.404,0,.363,.083,.1,steel,M.METAL)
  for(let s of [-1,1])t.sub(0,s*.071,s<0?pi:0).front(0,3.885,0,.534,1.258,paper,M.SIGN,hanging())
 }
 for(let i=0;i<bays.length;i++)steelFront(f,l,i)
}
function street(f,l){
 for(let [i,[a,b,d]]of bays.entries()){
  const x=(a+b)*.5,w=b-a-.471
  let q=f.sub(x,-d)
  q.flat(0,.164,d*.5,w+.256,d+.08,0xbeb7aa,M.LIMESTONE)
  q.box(0,.123,-.192,w,.096,.4,steel,M.METAL)
  if(i===0){
   glazing(q,0,w,.351,3.617,4,steel,l,0,0,.049,.582)
   q.box(0,.333,-.032,w,.361,.183,steel,M.METAL)
  }
  if(i===1){
   for(let s of [-1,1]){
    const u=s*(w*.5-.176)
    let v=f.sub(s*(w/2+.038)+x,0,s*pi*.5)
    v.box(-s*d*.5,1.942,0,d,3.523,.153,0x624733,M.PLANK)
    glazing(q,u,.341,.157,3.59,1,steel,l)
   }
   const k=w-.705
   for(let s of [-1,1]){
    let u=s*(k*.5-.234)
    glazing(q,u,.463,.156,3.571,1,steel,l)
   }
   entry(q,0,0,k-.926,3.62,steel,l,'',true,2.941,.173)
   q.box(-1.493,1.37,.19,.147,.581,.067,black,M.METAL)
   q.box(1.493,1.37,.19,.148,.562,.068,black,M.METAL)
   if(l)sign(q,0,2.808,.087,.644,.121,'VISUAL COMFORT & CO.',cream,'Fraunces',511,1)
  }
  if(i===2){
   const u=.974
   let v=-w*.5
   glazing(q,(u+v)*.5,u-v,.384,3.644,3,steel,l,0,0,.049,.581)
   q.box((u+v)*.5,.291,0,u-v,.33,.19,steel,M.METAL)
   entry(q,(w*.5+u)*.5,0,w*.5-u,3.623,steel,l,'',true,3.305,.171,true)
   if(l){
    for(let j=0;j<2;j++)sign(q,-2.549+j*1.463,1.23,.051,.516,.102,'saatva',paper,'Sans',508,0)
    sign(q,-.295,1.217,.051,.886,.101,'Luxury mattresses',paper,'Sans',512,1)
    q.box(3.129,1.79,.079,.047,3.29,.074,steel,M.METAL)
   }
  }
 }
}
function envelope(q,l){
 const roof=9.431
 // Rear wall on Lane 20, the service stair and the lower roof over 379.
 for(let [x,X,h]of [[0,14.21,roof],[14.21,W,7.259]]){
  let w=X-x,U=(X+x)/2
  q.box(U,h-.113,-D/2-.112,w-.019,.219,D-.271,0x9a928a,M.GRAVEL)
  for(let s of [-1,1]){
   q.box(U+s*(w/2-.054),h/2,-D*.5-.106,.108,h,D-.281,0xc1af97,M.STUCCO)
   q.box(U+s*(w/2-.079),h-.027,-D*.5-.17,.157,.198,D-.065,0x6d6660,M.METAL)
  }
  let f=q.sub(U,-D,pi)
  f.box(0,h*.5,-.083,w,h,.166,0xbdb1a0,M.STUCCO)
  f.box(0,h-.011,-.121,w,.152,.327,0x766f65,M.METAL)
  pane(f,0,w-.968,4.28,6.967,Math.round(w/1.758),steel,M.WINDOW,l,.013,5.687)
  f.box(-1.757,1.275,.053,1.421,2.531,.107,steel,M.METAL)
  f.box(-1.757,1.215,.106,1.28,2.401,.038,0x6a6b63,M.METAL)
  f.box(-1.757,2.87,.49,2.032,.116,1.027,steel,M.METAL)
  f.box(2.069,1.489,.064,2.807,2.977,.142,0x746f63,M.METAL)
  if(!l)continue
  for(let i=0;i<16;i++)f.box(2.069,.096+i*.186,.14,2.766,.151,.084,0x948d80,M.METAL)
  f.box(-1.313,1.037,.159,.226,.048,.067,silver,M.CHROME)
  f.pole(-w*.5+.144,.108,.115,h-.306,.077,grey,M.METAL)
  for(let i=0;i<3;i++){
   const v=f.sub(i===0?1.544:-2.234,-7.103-6.118*i,0,h)
   v.box(0,.537,0,1.827,1.274,1.291,0x8d8983,M.METAL)
   for(let d of [-1,1])v.pole(d*.489,0,1.169,.057,.392,steel,M.METAL,.403,13)
  }
 }
 q.box(3.789,10.236,-31.302,3.776,1.984,4.911,0xb8ab96,M.STUCCO)
 q.box(W/2,H-.101,-.392,W,.172,.814,0x776b61,M.METAL)
}


// Light gallery. Handblown orbs, brass arms with separate sockets,
// tapered linen shades, cut crystal droplets and the display of sconces.
function shade(q,x,y,z,r,h,c=0xffe4ac){
 q.pole(x,z,y,h,r,c,M.GLOW,.721*r,12)
 q.pole(x,z,y+h,.008,r*.73,brass,M.CHROME,r*.731,12)
 q.pole(x,z,y-.002,.009,r*1.016,0xc9894b,M.METAL,r*1.016,14)
 q.pole(x,z,y-.007,.011,r*.892,pearl,M.GLOW,r*.883,14)
}
function chandelier(q,h,r,style,l){
 const n=[8,6,8,9][style],tone=style===2?black:brass,glow=style===2?pearl:0xffd492
 q.pole(0,0,.037,h,.012,tone,M.CHROME)
 q.pole(0,0,h,.057,.137,tone,M.METAL,.112,9)
 q.pole(0,0,.023,.101,.091,tone,M.CHROME,.082,10)
 q.ball(0,.023,0,.058,tone,M.CHROME,.063,.053,8)
 for(let j=0;j<n;j++){
  let s=TAU*j/n,v=q.sub(0,0,s),u=j%2===1
  if(style===0||style===2){
   let k=.151+u*.074
   v.pipe([0,.081,0],[r*.533,-.165,0],.011,tone,M.METAL)
   v.pipe([r*.533,-.165,0],[r,-.116,0],.011,tone,M.METAL)
   v.pole(r,0,-.137,k+.127,.013,tone,M.CHROME)
   v.pole(r,0,k-.07,.071,.039,tone,M.CHROME,.058)
   if(style===2)v.ball(r,k+.041,0,.077,glow,M.GLOW,.192,.077,8)
   else shade(v,r,k,.002,.129,.174)
   if(style===0&&l===2){
    for(let i=0;i<3;i++){
     const x=r*(.503+.18*i),h=.116+.042*i
     v.pole(x,0,-h-.101,h,.005,silver,M.CHROME,.004,5)
     v.ball(x,-h-.12,0,.031,paper,M.CHROME,.074,.031,6)
    }
   }
  }else if(style===1){
   const x=r*(u?.745:1),y=u?.219:-.114
   v.pipe([0,.078,0],[x,y,0],.016,tone,M.CHROME)
   v.ball(x,y,0,.141,glow,M.GLOW,.148,.143,l===2?12:7)
  }else{
   const p=t=>[r*cos(t),.081,r*sin(t)]
   for(let i=0;i<3;i++)v.pipe(p(TAU/n*i/3),p(TAU/n*(i+1)/3),.016,tone,M.CHROME)
   v.pole(r,0,.069,.158,.013,tone,M.CHROME)
   v.pole(r,0,.119,.075,.042,tone,M.CHROME,.036)
   v.ball(r,.199,0,.044,glow,M.GLOW,.119,.044,9)
   v.pipe([0,.681,0],[r,.087,0],.005,tone,M.METAL)
  }
 }
}
function lamp(q,j){
 const c=[0x95a795,0xc68248,0xc3ad9d,0x917152][j%4]
 q.pole(0,0,.004,.038,.123,brass,M.METAL,.119,12)
 q.ball(0,.218,0,.124,c,M.METAL,.2,.124,12)
 q.pole(0,0,.31,.213,.027,brass,M.CHROME,.021)
 shade(q,0,.456,0,.169,.206)
}
function sconces(f,l){
 f.box(0,1.028,0,4.841,2.036,.157,0xbfbeb4,M.STUCCO)
 f.box(0,2.054,0,4.893,.041,.171,brass,M.CHROME)
 for(let j=0;j<8;j++){
  const x=(j-3.5)*.591,u=j%3,c=[0x4c4a44,brass,0xc1b7a6][u]
  f.box(x,1.421,.085,.365,.616,.037,0xe1e2d9,M.STUCCO)
  f.disk(x,1.312,.118,.071,.076,c,M.CHROME,12)
  f.pipe([x,1.312,.109],[x,1.312,.252],.018,c,M.CHROME)
  f.pole(x,.251,1.311,.161,.019,c,M.CHROME)
  if(j%2)shade(f,x,1.436,.25,.102,.127)
  else f.ball(x,1.481,.243,.074,pearl,M.GLOW,.118,.074,8)
  if(l===2)f.front(x,1.057,.091,.127,.055,0xf2ecde)
 }
 for(let [k,a]of [[0,-1.924],[1,0],[2,1.863]]){
  const t=f.sub(a,.36)
  t.box(0,.347,0,.395,.681,.352,0xedebe2,M.STUCCO)
  lamp(t.sub(0,0,0,.69),k)
 }
}
function lightGallery(f,l){
 f.box(7.083,.09,-19.271,14.012,.142,37.887,0xcda976,M.MAPLE)
 f.box(7.026,6.55,-20.73,13.952,.224,32.946,cream,M.STUCCO)
 f.box(7.105,8.694,-2.308,13.966,.296,4.392,0xe2d8ce,M.STUCCO)
 f.box(7.02,7.515,-4.41,13.913,2.031,.162,0xc9c3ad,M.STUCCO)
 f.box(.314,4.335,-18.48,.279,8.61,36.719,cream,M.STUCCO)
 f.box(13.941,4.277,-20.576,.183,8.543,40.872,0xc6cabe,M.STUCCO)
 f.box(7.022,3.283,-30.241,13.894,6.565,.271,cream,M.STUCCO)
 if(!l)return
 sconces(f.sub(4.572,-1.37,0,F),l)
 for(let [j,x,y,z,r,i]of [[0,1.971,2.791,-1.449,.61,3],[1,3.389,3.087,-1.249,.567,2],[2,4.861,2.766,-1.526,.594,0],[3,6.728,2.676,-1.333,.486,1],[4,4.226,5.998,-2.439,.876,1],[5,2.011,4.657,-3.521,.638,0],[6,10.473,4.929,-2.826,.778,2],[7,12.547,5.636,-3.115,.767,3],[8,11.871,3.567,-4.326,.573,1]]){
  chandelier(f.sub(x,z,0,y),8.494-y,r,i,l)
  if(j>=4&&l===2)f.pole(x,z,7.676,.813,.022,steel,M.CHROME)
 }
 for(let j=0;j<5;j++){
  let t=-5.43-j*4.681
  tracklights(f,7.05,t,5.43,12.352,7,l,cream)
  for(let s of [-1,1]){
   let v=f.sub(s<0?.647:13.528,t-.517,s*pi/2,F)
   v.box(0,1.956,0,4.343,3.846,.354,0xb9aa96,M.STUCCO)
   for(let k=0;k<3;k++){
    v.box(0,.761+k*1.127,.352,4.263,.083,.553,oak,M.PLANK)
    v.box(0,.702+k*1.127,.543,4.201,.023,.044,0xffde91,M.GLOW)
   }
   if(j<3||s===1)for(let k=0;k<(l===2?5:3);k++){
    let c=v.sub((k-(l===2?2:1))*(l===2?.744:1.24),.376,0,.805)
    lamp(c,k+2+j)
    if(l===2)lamp(c.sub(0,0,0,1.127),k+j+1)
   }
  }
  for(let k=0;k<3;k++){
   let p=f.sub(3.612+k*3.478,t-.991)
   chandelier(p.sub(0,0,0,2.918+(k%2)*.323),3.507-(k%2)*.323,.581,(j+k)%4,l)
   if(k===2)continue
   p.box(0,.682,0,1.951,1.101,1.993,0xddd7c5,M.STUCCO)
   p.box(0,1.241,0,2.016,.088,2.027,oak,M.PLANK)
   lamp(p.sub(.428,.517,0,1.287),k+2*j)
  }
 }
 f.box(11.481,.18,-2.192,2.866,.031,1.971,0x4c433c,M.FABRIC)
 const desk=f.sub(10.316,-10.277)
 counter(desk,3.116,1.123,.913,oak,0x8f6c4e,M.PLANK)
 tablet(desk,-.783,.086,1.123,l)
 desk.box(.789,1.132,.082,.442,.024,.387,steel,M.PLANK)
 for(let k=0;k<5;k++)desk.box(.616+k*.077,1.15,.074,.068,.026,.334,[brass,basalt,oak,tile,silver][k],M.METAL)
 lamp(desk.sub(-1.251,.009,0,1.127),2)
 for(let j=0;j<3;j++)desk.box(-.979+.974*j,.662,.446,.915,.779,.037,0x94683e,M.PLANK)
 desk.box(0,2.124,-3.343,3.811,3.942,.131,0xd5c5b0,M.STUCCO)
 sign(desk,0,2.536,-3.262,2.51,.223,'VISUAL COMFORT & CO.',bronze,'Fraunces',583,3)
 for(let k=0;k<9;k++){
  const a=desk.sub(-1.532+.379*k,-3.252)
  a.disk(0,1.767,.006,.101,.101,[black,brass,silver][k%3],M.METAL,11)
  a.box(0,1.432,0,.286,.166,.014,cream,M.LIMESTONE)
 }
}


// At 379 the suspended perimeter and luminous round ceiling rafts create
// pools of indirect light. Keep a tall slot along the clerestory.
function island(f,r,y,l){
 const n=l?44:17
 f.pole(0,0,y,.272,r,0xe6dbc8,M.STUCCO,r,n)
 f.pole(0,0,y+.179,.093,r+.152,0xffe3ac,M.GLOW,r+.181,n)
 f.pole(0,0,y+.253,.13,r+.241,0xf2dbc0,M.STUCCO,r+.242,n)
 if(l){
  for(let j=0;j<9;j++){
   const a=TAU*j/9,u=r*.824*cos(a),v=r*.824*sin(a)
   f.pole(u,v,y-.019,.028,.063,brass,M.METAL,.07,12)
   f.pole(u,v,y-.025,.012,.053,pearl,M.GLOW,.052,9)
  }
 }
}
function mattress(q,l,c,h){
 q.box(0,.156,0,1.899,.164,2.135,c,M.FABRIC)
 q.box(0,.545,-1.05,1.998,1.087,.149,c,M.FABRIC)
 q.box(0,.398,.037,1.851,.327,2.052,0xf8f3df,M.FABRIC)
 q.box(0,.501,.011,1.866,.037,2.066,0xffefd7,M.FABRIC)
 q.box(0,.589,.541,1.917,.106,1.043,linen,M.FABRIC)
 q.box(0,.535,.108,1.924,.163,.273,cream,M.FABRIC)
 q.box(0,.672,.748,1.927,.064,.371,h,M.FABRIC)
 if(!l)return
 for(let d of [-1,1]){
  q.box(.961*d,.577,.746,.036,.201,.355,h,M.FABRIC)
  for(let z of [-.893,.869])q.pole(d*.778,z,.009,.129,.04,walnut,M.PLANK)
  q.ball(.438*d,.784,-.76,.456,0xf5f0e7,M.FABRIC,.207,.222,11)
  q.ball(.444*d,.669,-.476,.399,h,M.FABRIC,.139,.135,11)
 }
 q.box(.681,.793,.924,.141,.195,.024,0xd8d2bd,M.STUCCO)
 sign(q,.681,.841,.948,.119,.038,'saatva',bronze,'Sans',580)
 if(l===2){
  for(let j=0;j<24;j++)q.front((j-11.5)*.078,.608,1.063,.019,.048,0xc5b296,M.FABRIC)
  q.box(.661,.739,.912,.163,.014,.121,brass,M.CHROME)
 }
}
function blossom(q,l){
 const R=rng(3794),oak=0xab936b
 q.pole(0,0,.023,.934,.082,oak,M.BARK,.052,9)
 for(let j=0;j<12;j++){
  let t=TAU*j/12,v=q.sub(0,0,t),y=R.b(.324,.712),r=R.b(.211,.691)
  const h=R.b(1.359,2.016)
  v.pipe([0,y,0],[r*.5,h*.745,.071],.037,oak,M.BARK,.018,6)
  v.pipe([r*.5,h*.745,.071],[r,h,-.074],.024,oak,M.BARK,.009,6)
  for(let i=0;i<3;i++){
   const Z=R.b(-.361,.242),x=r+R.b(-.103,.397),b=h+R.b(-.156,.29)
   v.pipe([r*.61,h*.83,.035],[x,b,Z],.014,oak,M.BARK,.005,5)
   const c=R.pick([0xd7cec1,0xdacdbd,0xfffbee,0xeee3d9])
   v.b.spray(v.p(x,b,Z),t+i*.934,-.24,.649,.612,.173,c,M.SHRUB,[.2,.879,.36])
   v.b.spray(v.p(x,b,Z),t+i*.932+1.738,-.42,.609,.721,.456,c,M.FLOWER,[.36,.821,.28])
   if(l===2)for(let k=0;k<8;k++){
    const s=R.b(-.177,.162),m=R.b(.012,.056)
    v.ball(x+R.b(-.144,.123),b+s,Z+R.b(-.113,.098),m,c,M.STUCCO,m*.773,m*.994,5)
   }
  }
 }
}
function sleepGallery(f,l){
 const a=f.sub(18.494,0),w=W-14.219
 a.box(0,.077,-20.761,w-.089,.161,40.537,0xdecdb3,M.PLANK)
 a.box(0,8.677,-1.752,w,.314,3.468,taupe,M.STUCCO)
 a.box(0,6.279,-2.876,w,4.841,.236,taupe,M.STUCCO)
 a.box(0,3.911,-18.817,w,.186,31.881,0xead8bc,M.STUCCO)
 for(let s of [-1,1]){
  a.box((w*.5-.109)*s,4.215,-18.527,.152,8.433,36.295,linen,M.STUCCO)
  a.box((w*.5-.181)*s,6.13,-.281,.045,4.525,1.047,grey,M.METAL)
 }
 a.box(0,2.019,-31.942,w,4.041,.304,0xbf9167,M.PLANK)
 if(!l)return
 // Hand of the curved office wall and ceiling in plan.
 for(let i=0;i<33;i++){
  let d=2.637+.554*i,s=2.992+.412*cos(i*.47)
  a.box(-3.482,3.639,-d,1.978,.393,.56,0xe8dcca,M.STUCCO)
  a.pole(-s,-d,3.458,.343,.82,0xe8dcca,M.STUCCO,.82,19)
  a.pole(-s,-d,3.682,.086,.91,0xffe5b5,M.GLOW,.91,19)
 }
 for(let j=0;j<5;j++)island(a.sub(j%2?-.528:.399,-4.566-j*5.487),j%2?1.738:1.983,3.389,l)
 // Delicate rods descending through the tall part of the atrium.
 for(let i=0;i<8;i++){
  const x=-3.484+((i*1.983)%6.9),y=4.808+sin(i*2.7)*.922,z=-1.925+.466*sin(i)
  a.pole(x,z,y,8.62-y,.006,brass,M.CHROME)
  a.pole(x,z,y-.223,.244,.016,brass,M.METAL)
  a.ball(x,y-.272,z,.042,pearl,M.GLOW,.096,.037)
 }
 // Street sample, lit shelf on the left, upholstered display plinths.
 const m=a.sub(0,0,0,F)
 m.flat(-1.07,.006,-3.778,3.551,3.616,0xdfd4c6,M.FABRIC)
 mattress(m.sub(-1.044,-3.492,.009),l,0xb59e82,0xb1a391)
 for(let s of [-1,1]){
  let q=m.sub(-1.049+s*1.312,-4.137)
  q.box(0,.273,0,.54,.497,.445,0x986c43,M.PLANK)
  q.box(0,.53,0,.563,.049,.461,oak,M.PLANK)
  q.pole(0,0,.541,.276,.022,brass,M.METAL)
  shade(q,0,.792,0,.146,.177,0xffedcc)
 }
 m.box(-1.041,.243,-4.975,2.568,.444,.832,0x8a6c50,M.PLANK)
 m.box(-1.041,.493,-4.975,2.641,.077,.847,0xae8362,M.PLANK)
 m.pole(-1.041,-4.975,.523,.213,.521,0xb39776,M.STONE,.574,21)
 blossom(m.sub(-1.041,-4.975,0,.624),l)
 for(let i=0;i<5;i++){
  let z=-7.474-i*4.671
  const f=m.sub(-1.918,z,-pi*.5),v=m.sub(2.343,z+.392,pi*.5)
  mattress(f,l,i%2?0xa19b92:0xd9c9b1,0xab9e89)
  mattress(v,l,i%2?0xc4af92:0x978878,0xbfae9a)
  v.box(.068,1.336,-1.813,3.821,2.916,.374,0xcdb08a,M.PLANK)
  v.front(0,1.697,-1.62,2.829,1.377,0xb8aa9b,M.GLASS)
 }
 // Folded linens and sample cabinet.
 let v=m.sub(-3.723,-3.886,-pi/2)
 v.box(0,1.484,0,4.543,2.981,.312,0xa58c70,M.PLANK)
 for(let j=0;j<=6;j++)v.box(-2.237+.745*j,1.48,.259,.062,2.947,.48,oak,M.PLANK)
 for(let j=0;j<=4;j++){
  v.box(0,.692+j*.491,.281,4.517,.055,.398,oak,M.PLANK)
  v.box(0,.674+j*.491,.381,4.426,.021,.099,0xffdfa2,M.GLOW)
  for(let k=0;k<6;k++)for(let u=0;u<3;u++)
   v.box(-1.854+k*.744,.774+.486*j+.079*u,.286,.484,.074,.335,[cream,taupe,linen,pearl][(j+u+k)%4],M.FABRIC)
 }
 let d=m.sub(3.957,-3.343,pi/2)
 d.box(0,1.51,0,2.526,1.431,.176,black,M.METAL)
 d.front(0,1.513,.099,2.478,1.353,0xafb5b4,M.GLASS)
 sign(d,0,1.556,.103,1.331,.375,'saatva',paper,'Sans',434,1,true)
}
export function rapp(b,r,l){
 const f=rappFrame(b)
 envelope(f,l)
 stonework(f,l)
 street(f,l)
 lightGallery(f,l)
 sleepGallery(f,l)
}

