// 552 Emerson. Red flower boxes stand outside the blue pivot doors.
// The objects on display are separate from the glass, with clear
// sightlines down both sides of the cards to the counter at the rear.
import {M,rng,pi,TAU,cos,sin,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {paper,iron,silver} from './millwork.js'
import {glazing} from './display.js'
import {bush} from './garden.js'
import {una,fluorescent} from './emerson548Plan.js'
const W=una.half,D=una.depth,blue=una.trim,cream=0xf1e5cc,ink=0x1b2632,linen=0xe5c994,
 ochre=0xbb7539,brass=0xd5a04e,scarlet=0xb13527,olive=0x646b35,wood=0xbe8b5b
const dies=[0x592143,0xcf6032,0x286772,0x8c2534,0x213653,0x674764,0x5f794e,0x688486]
const thread=[0xf1d790,0xefa52c,0x6f9c92,0xc24a28,0x684767,0x518cc0,0x889e46,0xeac66b]
function coils(f,x,y,z,r,k,l){
 const col=k===0?thread:k===1?[linen,0x723c27,linen,ink,linen,0x681e1b]:[0xc47d30,0xdfa844,0xab5a27,0xc68536]
 let a=f.sub(x,z,(k-1)*.223,y)
 // Splayed walls and a rolled lip. The depth of a coil varies with its
 // distance to the edge, so the weave also reads from inside the window.
 const n=l===2?24:14
 const at=(i,j)=>a.p(r*j*cos(i*TAU/n),r*j*sin(i*TAU/n),r*(.328*j*j+.176*j*sin(i*TAU/n)))
 a.disk(0,0,-.005,r*.276,r*.276,col[0],M.FABRIC,n)
 for(let j=0;j<8;j++){
  const o=.236+j*.0955
  for(let i=0;i<n;i++){
   const h=col[(j+(k===1&&i%6>3?2:0))%col.length]
   a.b.quad(at(i,o),at(i,o+.096),at(i+1,o+.096),at(i+1,o),tint(h,i%2?.91:1.033),M.FABRIC)
   if(j===7&&l===2)a.pipe([r*cos(i*TAU/n),r*sin(i*TAU/n),r*(.33+.176*sin(i*TAU/n))],
    [r*cos((i+1)*TAU/n),r*sin((i+1)*TAU/n),r*(.33+.176*sin((i+1)*TAU/n))],r*.037,linen,M.FABRIC,r*.037,5,false)
  }
 }
}
function basket(q,x,y,z,r,j,l){
 const c=j%3===0?0x76362b:j%3===1?0x393638:0x963325
 const a=q.sub(x,z,0,y),n=l===2?13:8
 a.pole(0,0,0,r*.838,r*.454,linen,15,r,n)
 for(let i=0;i<3;i++){
  const p=i===0?.568:i===1?.748:.943
  a.pole(0,0,r*(.168+i*.287),r*.049,r*p,c,M.FABRIC,r*(p+.036),n,false)
 }
 if(l){
  a.pole(0,0,.841*r,.061*r,r*.998,cream,15,r*.991,n)
  a.pole(0,0,.902*r,.018*r,r*.906,ochre,15,r*.906,n)
  a.pole(0,0,.921*r,.01*r,r*.813,linen,15,r*.813,n)
  if(j%3)a.ring(0,r*.881,0,r*.852,r*.671,r*.092,0xc49a58,15,12)
 }
}
function zebra(q){
 // Small knitted animal with dark rings, loose legs and upright ears.
 const ecru=0xf5ecd5,black=0x252121
 q.ball(0,.114,0,.092,ecru,15,.133,.079,7)
 for(let i=0;i<4;i++){
  const r=.094-.009*(i-1.5)**2
  q.pole(0,0,.027+i*.051,.019,r,black,15,r+.003,8)
 }
 q.ball(0,.287,-.018,.103,black,15,.116,.102,8)
 q.ball(0,.285,.036,.105,ecru,15,.092,.081,8)
 q.ball(0,.238,.083,.107,black,15,.078,.083,8)
 for(let s of [-1,1]){
  q.ball(s*.051,.316,.105,.013,black,15,.018,.012,5)
  q.ball(s*.079,.379,-.008,.026,ecru,15,.053,.022,5)
  q.ball(s*.079,.376,.006,.019,0x87605d,15,.036,.013,5)
  q.pipe([s*.043,.039,.014],[s*.052,.042,.147],.032,ecru,15)
  q.ball(s*.052,.041,.15,.041,black,15,.037,.039,5)
  for(let j=0;j<5;j++)q.pole(.097*s,-.006,.049+.024*j,.025,.032,j%2?ecru:black,15,.032,7)
 }
}
function chime(q,x,y,z,l){
 q.pipe([x,y,z],[x,2.222,z],.004,brass,17)
 for(const s of [-1,1]){
  q.ring(x+s*.071,y,z,.046,.066,.015,brass,17,9,-pi*.5,pi*1.5)
  q.ring(x+s*.081,y+.033,z,.079,.058,.014,brass,17,9,-pi*.5,pi*1.5)
  q.beam([x+s*.031,y+.018,z],[x+s*.116,y+.127,z],.024,.014,brass,17)
  q.pipe([x+s*.066,y,z],[x+s*.066,y-.308,z],.005,brass,17)
  q.pole(x+s*.066,z,y-.478,.19,.027,brass,17,.036)
  if(l===2)for(let j=0;j<6;j++)q.ball(x+s*.066,y-.101-j*.026,z,.014,thread[j+1],17,.014,.014,5)
 }
 q.pole(x,z,y-.064,.164,.019,brass,M.METAL)
}
function box(q,s,l){
 const r=rng(552+s)
 q.box(0,.348,.238,1.448,.296,.314,0xbd4335,M.PLANK)
 q.box(0,.494,.247,1.487,.047,.344,0xb64432,M.PLANK)
 q.flat(0,.52,.25,1.415,.269,0x412a20,M.SOIL)
 for(let t of [-1,1])q.box(t*.657,.125,.236,.087,.282,.281,0xa4382a,M.PLANK)
 if(!l)return
 for(let j=0;j<8;j++){
  const x=(j-3.5)*.169,radius=r.b(.096,.156)
  bush(q,x,.511,.246,radius,r.b(.148,.298),r.pick([olive,0x719939,0x447129,0x729345]),r,l,
   (s===1||j===1)?r.pick([0x8d4db3,0x5a378a,0xf6dbe9]):0)
  if(l===2)for(let k=0;k<6;k++){
   const t=k*2.4+j
   q.pipe([x,.514,.258],[x+.084*cos(t),.591+.119*r(),.258+.093*sin(t)],.019,k%2?0x54773d:0x91ab5a,0,.002,4)
  }
 }
}
function window(q,s,l){
 const c=0x4166a0
 q.box(0,.163,-.14,1.657,.385,.263,blue,12)
 glazing(q,0,1.582,.318,2.272,1,c,l,-.049,0,.069,.489)
 q.box(0,.261,-.706,1.563,.234,1.164,wood,12)
 q.box(0,.374,-.663,1.535,.067,1.032,0xf4e2c4,M.FABRIC)
 q.box(0,2.187,-.571,1.452,.056,.123,0xffeabb,20)
 box(q,s,l)
 if(s<0){
  coils(q,-.479,.64,-.552,.251,2,l)
  coils(q,.329,.689,-.63,.313,1,l)
  q.box(.044,.548,-.436,.228,.29,.239,0x94582c,12)
  coils(q,-.031,.921,-.373,.252,0,l)
  basket(q,.391,.408,-.308,.143,1,l)
  if(l){
   q.pipe([.55,2.237,-.426],[.55,1.649,-.426],.006,linen,15)
   basket(q,.55,1.376,-.426,.198,4,l)
   chime(q,-.431,1.92,-.319,l)
  }
 }else{
  q.box(0,.616,-.714,1.369,.074,.411,cream,12)
  for(let x of [-.641,.641])q.box(x,.495,-.713,.041,.245,.383,wood,12)
  for(let j=0;j<3;j++){
   basket(q,(j-1)*.446,.651,-.707,.193,3+j,l)
   basket(q,(j-1)*.387,.409,-.319,.124,j*2,l)
  }
  if(l){
   for(let j=0;j<2;j++)zebra(q.sub(-.208+.298*j,-.953,j*.051,.653))
   for(let j of [-1,1])q.pipe([j*.515,2.249,-.218],[j*.515,1.389,-.218],.006,iron,M.METAL)
   sign(q,0,1.779,-.204,1.029,.234,'UNICEF',0x54a5f7,'Sans',397,4,true)
   sign(q,0,1.522,-.204,1.144,.12,'CARDS • GIFTS',0xec5241,'Narrow',620,7,true)
   chime(q,-.489,1.266,-.493,l)
  }
 }
}

function shawls(a,l,j){
 a.pipe([-.575,1.683,0],[.575,1.683,0],.019,silver,19)
 for(const s of [-1,1]){
  a.pole(s*.554,0,.04,1.645,.018,silver,19)
  a.box(s*.554,.041,0,.093,.043,.529,silver,17)
 }
 for(let i=0;i<11;i++){
  const k=(i*7+2*j)&7,c=dies[k],f=a.sub((i-5)*.092,.026*sin(i),.1*i+pi/2-.49)
  const b=.321+.11*cos(i*3+j)
  f.ring(0,1.665,0,.027,.036,.007,brass,17,8,-pi*.37,pi*1.53)
  f.pipe([0,1.633,0],[0,1.536,0],.006,silver,17)
  for(const s of [-1,1])f.beam([0,1.576,0],[.231*s,1.441,0],.024,.025,wood,12)
  f.box(0,(b+1.459)*.5,0,.377,1.459-b,.079,c,M.FABRIC)
  if(!l)continue
  for(let h=-2;h<=2;h++)f.box(h*.073,(b+1.459)*.5,.018,.037,1.459-b,.073,tint(c,h%2?.864:1.185),15)
  for(let h=0;h<4;h++){
   const y=b+.039+h*.043
   f.box(0,y,0,.385,h===1?.041:.017,.113,thread[(h+k)%8],15)
  }
  if(l===2)for(let t=0;t<10;t++)f.pipe([-.168+t*.037,b,0],[-.165+t*.037,b-.078,0],.006,t%2?thread[k]:c,M.FABRIC,.004,4)
 }
}
function card(q,k,l){
 const w=.125,h=.172,c=thread[(k>>2)&7]
 q.box(0,h*.5,0,w,h,.023,k%4===3?0xebe6cf:c,M.FABRIC)
 if(l!==2)return
 const uv=pic('552 greetings '+(k%7),104,142,(p,w,h)=>{
  const paper=['#e1b253','#336288','#944639','#598269','#754461','#752130','#ddd0b0'][k%7]
  p.fillStyle=paper;p.fillRect(0,0,w,h)
  p.strokeStyle='#edd6a4';p.lineWidth=2;p.strokeRect(6,6,w-12,h-12)
  p.save();p.translate(52,61)
  for(let j=0;j<18;j++){
   p.rotate(TAU/18)
   p.fillStyle=j%2?'#e9c662':'#f5e9ca'
   p.beginPath();p.ellipse(0,22,3+j%2,13+3*(k%3),0,0,TAU);p.fill()
  }
  p.restore()
  textFit(p,'UNICEF',52,119,60,10,'Sans',617,'#fff1d9',4)
 })
 q.front(0,.085,.014,w-.004,h-.005,paper,M.SIGN,uv)
}
function cards552(q,l){
 q.box(0,.176,0,.703,.368,1.743,0xbf9769,M.PLANK)
 for(const s of [-1,1]){
  const v=q.sub(s*.119,0,s===1?-pi/2:pi/2)
  v.box(0,.81,-.067,1.715,1.289,.153,0xe3cfb6,M.PLANK)
  for(let j=0;j<6;j++){
   const h=.336+j*.179,z=.149-j*.019
   v.box(0,h,z*.5,1.712,.022,z+.078,wood,M.PLANK)
   for(let i=0;i<11;i++)card(v.sub((i-5)*.149,z,0,h+.01),i+25*j+(s===1?4:1),l)
   v.box(0,h+.038,z+.027,1.703,.016,.011,silver,17)
  }
 }
 q.box(0,1.474,0,.324,.061,1.743,wood,M.PLANK)
 for(let j=0;j<3;j++)basket(q,0,1.505,(j-1)*.563,.182,j,l)
}
function shelving(q,l,j){
 q.box(0,1.099,0,1.734,2.221,.046,0xd4ad7c,12)
 for(const s of [-1,1])q.box(s*.855,1.101,.189,.044,2.216,.379,wood,M.PLANK)
 q.box(0,.098,.189,1.755,.199,.394,wood,12)
 for(let t=0;t<6;t++){
  const y=.213+.382*t+(j===1&&t===5?.116:0)
  q.box(0,y,.194,1.745,.034,.41,0xe1bd8f,M.PLANK)
  if(!l||t===5)continue
  const v=q.sub(0,.205,0,y+.019)
  if(j===1&&t===4){
   for(let i=0;i<4;i++)zebra(v.sub((i-1.5)*.391,-.051,.044*sin(i+j)))
   continue
  }
  if((t+j)%4===2){
   for(let i=0;i<4;i++)basket(v,(i-1.5)*.388,0,0,.164,i+t+j,l)
   continue
  }
  if((t+j)%4===0){
   for(let i=0;i<5;i++)for(let k=0;k<4;k++){
    const r=v.sub((i-2)*.308,.01*sin(k),k*.039,k*.058)
    r.box(0,.031,0,.268,.057,.292,dies[(2*i+k+j)&7],M.FABRIC)
    r.front(-.042,.031,.148,.019,.056,thread[(i+t+k)&7],15)
   }
   continue
  }
  for(let i=0;i<7;i++){
   const a=v.sub((i-3)*.225,.025*cos(i+j)),c=dies[(i*3+t+j)&7],b=.128+.049*sin(i+j*4)
   a.pole(0,0,0,b,.049,c,M.GLAZE,.093,8)
   a.pole(0,0,b,.062,.093,linen,M.GLAZE,.036,8)
   a.pole(0,0,b+.061,.059,.036,c,M.GLAZE,.042,8)
   a.pole(0,0,b+.118,.006,.031,ink,M.MATTE,.033,8)
   if(l===2)a.ring(0,b+.015,.089,.021,.017,.008,ochre,17,8,0,TAU)
  }
 }
}
function jewelry(q,l){
 q.box(0,.361,0,1.498,.716,.454,wood,12)
 q.box(0,.733,0,1.604,.049,.491,0x2f3031,15)
 for(const s of [-1,1]){
  q.box(.779*s,.921,0,.026,.371,.493,brass,17)
  q.box(0,1.099,.221*s,1.57,.028,.027,brass,17)
 }
 glazing(q,0,1.547,.761,1.097,1,brass,l,.211,0,.016,.314)
 if(!l)return
 for(let j=-3;j<=3;j++){
  const a=q.sub(j*.202,.086,-j*.058)
  a.box(0,.803,0,.18,.107,.196,j%2?cream:0x292936,15)
  a.box(0,.929,-.012,.121,.151,.069,j%2?cream:0x292936,15)
  for(let k=0;k<17;k++){
   const t=(k/16+1)*pi
   a.ball(.063*cos(t),.996+.122*sin(t),.043,.009,(j+k)%3?brass:thread[(j+2*k+6)&7],M.CHROME,.01,.008,5)
  }
  a.ball(0,.871,.041,.021,dies[j+3],M.GLAZE,.024,.012,7)
 }
}
function rear(q,l){
 // Transverse cash wrap. Staff door and change in floor level are behind it.
 q.box(0,1.764,-D,4.61,3.624,.104,0xeee7d7,1)
 q.box(1.214,1.112,-D+.074,.933,2.214,.099,0xa87945,M.PLANK)
 q.box(1.214,1.194,-D+.119,.789,1.927,.067,wood,12)
 q.front(1.217,1.423,-D+.159,.537,1.143,0x63706b,M.GLASS)
 q.ball(1.54,.928,-D+.188,.034,brass,19)
 for(let j=0;j<8;j++){
  let h=.151*(j+1)
  q.box(-1.219,h*.5,-8.805-j*.215,1.823,h,.232,0xc6a990,M.STONE)
  q.pole(-.392,-8.825-j*.215,h,.845,.019,iron,17)
 }
 q.pipe([-.391,.982,-8.742],[-.391,2.059,-10.337],.032,0x684531,12)
 let a=q.sub(1.119,-8.64)
 a.box(0,.448,0,2.115,.914,.624,wood,12)
 a.box(0,.918,0,2.174,.069,.681,0xe8d5b7,14)
 a.box(.296,1.038,0,.382,.17,.386,0xb9b7aa,M.METAL)
 a.box(.307,1.246,0,.483,.277,.067,iron,17)
 a.box(.227,1.096,.242,.141,.163,.073,blackCard,17)
 if(!l)return
 sign(a,-.487,.533,.323,.757,.22,'UNICEF',paper,'Sans',464,1)
 a.front(-.478,.522,.316,.997,.488,0x427fa9)
 basket(a,-.792,.954,-.02,.189,3,l)
 for(let j=-1;j<=1;j++){
  let v=q.sub(-1.349+j*.503,-10.424)
  v.box(0,2.242,0,.466,.677,.052,cream)
  v.front(0,2.23,.031,.432,.615,dies[j+3],15)
  for(let i=0;i<5;i++)v.disk(.099*sin(j+i),2.143+i*.061,.035+i*.001,.057,.062,thread[i+2],0,10)
 }
}
const blackCard=0x292827
export function giftShop(q,l){
 q.box(0,-.065,-D/2,2*W,.131,D+.041,0xb5986e,M.PLANK)
 q.box(0,3.452,-D/2,2*W+.041,.134,D,0xfff6e5,1)
 for(const s of [-1,1]){
  q.box(s*(W-.019),1.696,-D*.5,.12,3.643,D,0xeee6d6,M.STUCCO)
  for(let j=s<0?1:0;j<3;j++)shelving(q.sub(s*2.112,-2.239-1.771*j,s*pi/2),l,j+(s<0?3:0))
  q.box(.664*s,1.108,-.132,.093,2.339,.235,blue,17)
  window(q.sub(s*1.458,0),s,l)
 }
 // The low fixtures sit below the transom. A short return covers the
 // ceiling seam, with the fascia letters on the street side of the beam.
 q.box(0,3.55,-.307,4.532,.41,.166,cream,1)
 q.box(0,2.438,-.022,W*2,.352,.24,blue,17)
 sign(q,0,2.417,.114,4.284,.238,'United Nations Association Center',paper,'Sans',582,0,false,true)
 q.box(0,2.251,-.142,1.373,.091,.223,blue,17)
 sign(q,0,2.258,-.021,.277,.083,'552',paper,'Sans',643,5)
 una.entrance(q,l)
 if(l)q.box(0,.008,-.972,1.206,.014,.689,0x6b5540,15)
 cards552(q.sub(-1.687,-2.273),l)
 jewelry(q.sub(1.547,-4.098,pi/2),l)
 for(const s of [-1,1])shawls(q.sub(s*1.281,-7.155,.056*s),l,s+1)
 rear(q,l)
 for(const d of fluorescent){
  for(const s of [-1,1]){
   q.box(s*1.114,3.303,-d,1.345,.145,.468,0xd4cbb3,17)
   q.box(s*1.114,3.223,-d,1.282,.021,.412,0xfff1d3,M.GLOW)
   if(l)for(let i=-1;i<=1;i++)q.box(s*1.114,3.201,-d+i*.133,1.294,.029,.017,silver,M.METAL)
  }
 }
}
