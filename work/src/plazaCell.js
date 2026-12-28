// The phone shop at 222 University. Device pads, the accessory wall and
// the tall work table use the same footprints as the navigable aisles.
import {pi,M,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {silver,iron,paper} from './millwork.js'
import {counter,tablet} from './display.js'
import {vic} from './plazaTwinPlan.js'

const charcoal=0x38383b,black=0x191b1e,white=0xf4f0e9,steel=0x8b8d88,trim=0x464849,blond=0xc89765
const red=0xce1723,h=pi/2
const colors=[0xc1a663,0x477c91,0x36446a,0xb26440,0x484359,0x534239,0x579775,0x957685,0x9f9080]
export function mobileLetters(f,l){
 const mark=pic('222 mobile',420,99,(g,w,H)=>{
  textFit(g,'verizon',210,52,405,84,'Sans',900,'#de1618',-6)
 })
 sign(f,0,4.367,.043,3.752,.897,mark,0x854e42)
 sign(f,-.019,4.391,.153,3.752,.897,mark,paper,'Sans',650,0,true)
 sign(f,.677,3.862,.053,2.291,.173,'Authorized Retailer',0x55463c,'Sans',655,-2)
 if(l)f.box(0,3.512,.067,7.071,.051,.226,steel,M.METAL)
}
function screen(i){
 return pic('222 display '+i,84,170,(g,w,H)=>{
  const palettes=[
   ['#162958','#9350aa','#ef8960','#fbd6a4'],['#012b42','#438197','#95c1bc','#fbf6b8'],
   ['#1b1934','#584593','#959be2','#cbd7fd'],['#77140e','#cb332d','#ff6142','#ffb349']
  ][i]
  g.fillStyle=palettes[0];g.fillRect(0,0,w,H)
  for(let j=0;j<3;j++){
   g.fillStyle=palettes[j+1]
   g.beginPath();g.moveTo(0,58+30*j)
   g.bezierCurveTo(32,54+23*j,63,113+j*11,85,82+29*j);g.lineTo(85,H);g.lineTo(0,H);g.fill()
  }
  textFit(g,['10:27','10:54','11:04','11:12'][i],42,39,71,25,'Sans',350,'#f7eff2',-5)
  textFit(g,'Wednesday',42,57,52,10,'Sans',500,'#f7eff2')
  g.fillStyle=palettes[0];g.fillRect(24,162,36,3)
 })
}
function poster(){
 return pic('222 street display',213,371,(g,w,H)=>{
  g.fillStyle='#db151b';g.fillRect(0,0,w,H)
  textFit(g,'Unlimited.',106,43,183,36,'Sans',860,'#fff8e9',-6)
  textFit(g,'5G ULTRA WIDEBAND',105,77,169,11,'Narrow',640,'#ffe9c1',6)
  g.fillStyle='#f25623';g.beginPath();g.arc(107,198,94,0,2*pi);g.fill()
  for(let i=0;i<2;i++){
   g.save();g.translate(75+i*63,185+i*31);g.rotate(i?.24:-.25)
   g.fillStyle=i?'#262931':'#b8aca8';g.fillRect(-38,-72,77,147)
   g.fillStyle=i?'#454148':'#e9d8ce';g.fillRect(-37,-71,73,141)
   for(let j=0;j<3;j++){
    g.fillStyle='#151522';g.beginPath();g.arc(-24+(j%2)*23,-58+j*13,10,0,2*pi);g.fill()
    g.fillStyle='#353852';g.beginPath();g.arc(-25+(j%2)*23,-58+j*13,6,0,2*pi);g.fill()
   }
   g.restore()
  }
  textFit(g,'verizon',107,333,125,31,'Sans',870,'#fff8f4',-5)
 })
}
function modelCard(name){
 return pic('222 card '+name,120,72,(g,w,H)=>{
  g.fillStyle='#faf9f6';g.fillRect(0,0,w,H)
  textFit(g,name,61,15,105,16,'Sans',773,'#1a1a1a')
  g.fillStyle='#9f9b8e'
  for(let i=0;i<4;i++)g.fillRect(13,32+i*6,91-14*(i%3),2)
  g.fillStyle='#d01414';g.fillRect(12,59,27,4)
 })
}
function device(f,l,i,big){
 const w=big?.194:.083,t=big?.249:.162,c=colors[(i*5+1)%9]
 f.box(0,.023,.003,w+.051,.041,.104,white,M.MATTE)
 f.box(0,.102,-.014,w*.452,.126,.044,steel,M.METAL)
 f.box(0,.053+t*.5,.009,w+.003,t+.005,.015,c,M.METAL)
 f.front(0,.053+t*.5,.018,w,t,black,M.METAL)
 f.front(0,.053+t*.5,.019,w*.911,t*.952,paper,M.LIT,screen(i%4))
 if(l!==2)return
 f.front(0,.048+t,.021,.018,.004,black,M.MATTE)
 f.box(-w*.34,t+.026,-.001,.024,.023,.013,black,M.METAL)
 f.disk(w*.31,t-.009,.021,.006,.006,paper,M.GLOW,7)
 f.pipe([0,.077,-.004],[.026,.008,-.113],.004,0xd8d9d6,M.FABRIC,.004,5)
 const card=f.sub(w*.5+.091,.041)
 card.box(0,.039,0,.114,.086,.026,0xd7d4c4,M.MATTE)
 card.front(0,.042,.014,.108,.069,paper,M.SIGN,modelCard(big?'Tablet':i%2?'Phone':'5G'))
}
function headphones(f,c){
 for(let i=-5;i<5;i++){
  let p=j=>[.127*Math.sin(.283*j),.126+.129*Math.cos(.283*j),0]
  f.pipe(p(i),p(i+1),.023,c,M.FABRIC,.019,6)
 }
 for(let k of [-1,1]){
  let v=f.sub(k*.116,0,k*.148)
  v.ball(0,.086,0,.04,c,M.FABRIC,.08,.067,9)
  v.ball(k*.028,.09,.002,.019,steel,M.METAL,.061,.052,8)
 }
 f.pole(0,0,0,.224,.013,steel,M.METAL,.013,7)
 f.pole(0,0,0,.019,.129,c,M.METAL,.131,11)
}
function displayCard(kind,tone){
 return pic('222 pack '+kind+' '+tone,53,91,(g,w,H)=>{
  g.fillStyle='#f3f1ed';g.fillRect(0,0,w,H)
  const ink='#'+tone.toString(16).padStart(6,'0')
  const arc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
  if(kind===0){
   g.fillStyle=ink;g.fillRect(9,7,36,72)
   for(let [x,y]of [[17,14],[25,19],[17,24]])arc(x,y,3.6,'#24272d')
   arc(27,46,11,'#cfcaca');arc(27,46,8,ink)
  }else if(kind===1){
   g.fillStyle=ink;g.fillRect(15,3,22,81)
   g.fillStyle='#131a23';g.fillRect(8,23,36,42)
   arc(26,44,14,'#4d586f')
   textFit(g,'10:22',26,44,26,8,'Sans',713,'#fff')
  }else if(kind===2){
   arc(25,44,23,ink);arc(25,44,17,'#f0ebe2')
   g.fillStyle='#f3f1ed';g.fillRect(0,46,54,23)
   g.fillStyle='#302f31';g.fillRect(4,38,11,24);g.fillRect(36,38,11,24)
  }else{
   arc(24,38,21,ink);arc(24,38,18,'#f4f1ec')
   g.fillStyle=ink;g.fillRect(20,54,3,21);g.fillRect(17,72,9,11)
   g.fillStyle='#808185';g.fillRect(18,83,7,5)
  }
 })
}
function packageBox(f,l,i,tone,n,kind=0){
 const w=n===2?.147:.126,d=.063,h=n===1?.177:.232
 const c=i%7===0?charcoal:i%3===0?0xd4c5a7:white
 f.box(0,-h*.5,0,w,h,d,c,M.MATTE)
 if(!l)return
 f.front(0,-.018,d/2+.002,w-.015,.019,tone)
 f.front(0,-h*.58,d/2+.006,w-.041,h*.619,tone,M.MATTE)
 if(l===2){
  f.box(0,.008,0,.049,.032,.016,0x959595,M.METAL)
  f.box(0,.017,.052,.013,.013,.154,steel,M.METAL)
  f.front(0,-h*.558,.042,w-.036,h*.677,paper,M.SIGN,displayCard(kind,tone))
  f.front(0,-h*.945,.041,w*.478,.005,trim,M.MATTE)
 }
}
function gondola(q,l,big){
 q.box(0,.133,0,.995,.191,1.848,blond,M.MAPLE)
 q.box(0,.366,0,.648,.33,1.719,0xdddad0,M.MATTE)
 q.box(0,.543,0,1.037,.062,1.897,blond,M.MAPLE)
 q.box(0,.809,0,.483,.524,1.754,trim,M.METAL)
 q.box(0,1.117,0,1.024,.107,1.857,blond,M.MAPLE)
 q.box(0,1.191,0,.997,.044,1.823,paper,M.MATTE)
 if(!l)return
 for(let s of [-1,1]){
  let a=q.sub(s*.326,0,s*h)
  for(let j=0;j<4;j++)device(a.sub((j-1.5)*.451-.046,0,0,1.216),l,j+(s<0?1:4),big)
  for(let j=0;j<8;j++)if(j!==5||s===-1)
   packageBox(a.sub((j-3.5)*.201,.029,0,.99),l,j+7,colors[(j+2)%9],big?2:0)
 }
 for(let s of [-1,1]){
  let a=q.sub(0,s*.95,s===1?0:pi)
  a.front(0,.794,-.064,.492,.526,black)
  a.front(0,.804,-.058,.471,.501,red)
  sign(a,0,.839,-.048,.393,.104,big?'Tablets':'Phones',paper,'Sans',690,-3,true)
 }
}
function fixture(q,l,j,r){
 const hw=1.253
 q.box(0,1.331,.036,hw,2.538,.074,0xe4e0d4,M.MATTE)
 q.box(0,2.494,.173,hw-.041,.251,.295,0xfff7df,M.GLOW)
 q.box(0,.307,.258,hw-.031,.476,.472,0x9c9894,M.MATTE)
 q.box(0,.558,.259,hw,.043,.509,white,M.MATTE)
 for(let s of [-1,1])q.box(.607*s,1.363,.221,.048,2.611,.458,steel,M.METAL)
 if(!l)return
 const home=j===3||j===12
 if(home){
  sign(q,0,2.496,.332,1.038,.153,j===3?'5G Home Internet':'Audio',red,'Sans',739,-3)
  q.box(0,1.081,.226,1.161,.939,.292,white,M.MATTE)
  q.box(0,1.566,.263,1.182,.057,.532,blond,M.MAPLE)
  q.front(0,2.087,.11,1.087,.331,red,M.STUCCO)
  sign(q,0,2.087,.122,1.027,.133,j===3?'Wi-Fi':'Listen.',paper,'Sans',840,-2,true)
  if(j===3){
   q.box(-.289,1.789,.276,.229,.396,.218,paper,M.MATTE)
   q.disk(-.288,1.729,.389,.011,.011,0x679e57,M.GLOW,7)
   for(let j=0;j<3;j++)q.box(.306,1.701+.091*j,.167,.291,.086,.157,0xe2dfd9,M.MATTE)
  }else for(let x of [-.263,.151])headphones(q.sub(x,.291,0,1.592),x<0?black:steel)
  tablet(q,.362,.457,1.603,l,1)
  return
 }
 let cats=['Phone cases','Chargers','Audio','Accessories','Protection','Power','Watches','Cases']
 sign(q,0,2.491,.332,1.008,.118,cats[j%cats.length],0x4d3933,'Sans',709,-1)
 const n=j===1||j===10?1:j%3===0?2:0
 const count=n===2?5:6
 let ink=r.pick(colors)
 for(let k=0;k<5;k++){
  let y=.926+k*.303
  q.box(0,y,.116,1.167,.029,.083,trim,M.METAL)
  if(k%2)ink=r.pick(colors)
  for(let i=0;i<count;i++){
   if(r()<.112)continue
   let c=r()<.257?r.pick(colors):ink
   packageBox(q.sub(((i+.5)/count-.5)*1.142,r.b(.186,.222),r.b(-.082,.081),y-.01),l,i+k+j,c,n,[0,3,2,3,0,3,1,0][j%8])
  }
 }
}
function wall(f,l,side,r){
 const q=f.sub(3.482*side,-6.978,side*h)
 q.box(0,1.317,-.011,10.956,2.629,.13,0xb8b3aa,M.METAL)
 if(!l)return
 if(side>0){
  q.box(0,.436,.191,10.937,.73,.466,0xb5b1ab,M.MATTE)
  q.box(0,.814,.192,10.948,.043,.468,white,M.MATTE)
  q.box(0,2.264,.149,10.951,.137,.352,black,M.METAL)
  q.box(0,2.183,.276,10.845,.028,.049,0xfff2cc,M.GLOW)
  for(let j=0;j<6;j++){
   const v=q.sub((j-2.5)*1.809,0)
   v.box(0,1.631,.133,1.776,.623,.121,blond,M.MAPLE)
   v.box(0,1.305,.271,1.763,.038,.391,white,M.MATTE)
   if(j===1||j===4){
    v.box(0,1.631,.211,1.714,.573,.054,red,M.MATTE)
    sign(v,0,1.682,.246,1.394,.166,j===1?'Connected home':'Headphones',paper,'Sans',794,-3,true)
    if(j===4)for(let k of [-1,1])headphones(v.sub(.62*k,.358,0,1.328),k<0?black:steel)
   }else for(let i=0;i<3;i++){
    let t=v.sub((i-1)*.519,.314,0,1.328)
    if(j%2===0)device(t,l,i+j,false)
    else{
     t.pole(0,0,.001,.263,.098,i===1?charcoal:paper,M.MATTE,.098,11)
     t.pole(0,0,.26,.018,.097,iron,M.METAL,.091,11)
    }
   }
   v.front(0,1.041,.073,1.739,.361,j%2?red:white)
   v.box(0,2.011,.221,1.691,.028,.169,trim,M.METAL)
   if(l===2)for(let k=-2;k<=2;k++){
    let x=k*.324
    const v1=v.sub(x,.301,.0,1.989)
    packageBox(v1,2,k+j,colors[(j+2*k+9)%9],1,j%4)
   }
   sign(v,0,1.044,.079,1.53,.123,['Phones','Smart home','Cases','Audio','Speakers','Accessories'][j],j%2?paper:charcoal,'Sans',771,-2)
  }
 }else for(let i=0;i<8;i++)fixture(q.sub((i-3.5)*1.326,.047),l,i,r)
}

function consultation(q,l){
 for(let s of [-1,1]){
  q.box(0,.039,s*1.199,1.092,.078,.088,steel,M.METAL)
  q.box(0,.932,s*.494,.968,.128,.976,charcoal,M.METAL)
  for(let j of [-1,1])q.box(j*.493,.521,s*1.191,.051,.937,.051,steel,M.METAL)
 }
 q.box(0,.731,0,.091,.36,2.332,steel,M.METAL)
 q.box(0,1.067,0,1.126,.133,2.522,blond,M.MAPLE)
 if(!l)return
 tablet(q,.187,-.717,1.136,l)
 q.box(-.116,1.147,.117,.239,.032,.189,white)
 for(let s of [-1,1])for(let i=-1;i<=1;i++){
  const v=q.sub(s*.646,i*.771,s*h)
  v.box(0,.758,0,.461,.085,.404,charcoal,M.FABRIC)
  v.box(0,.924,-.177,.455,.363,.084,steel,M.METAL)
  v.box(0,.962,-.172,.412,.255,.112,black,M.FABRIC)
  if(l===2)for(let j of [-1,1]){
   v.box(j*.205,.285,0,.026,.024,.394,steel,M.METAL)
   v.box(0,.269,j*.179,.381,.026,.019,steel,M.METAL)
   for(let t of [-1,1])v.box(j*.204,.356,t*.181,.021,.73,.026,steel,M.METAL)
  }
 }
 for(let z of [-.841,0,.841]){
  q.pole(0,z,2.331,1.298,.008,black)
  q.pole(0,z,2.231,.122,.048,black,M.METAL,.041)
  q.pole(0,z,2.113,.126,.19,trim,M.METAL,.051,18)
  q.pole(0,z,2.092,.036,.198,black,M.METAL,.19,18)
  q.pole(0,z,2.087,.014,.169,0xffefca,M.GLOW,.169,18)
 }
}
function ceiling(f){
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   const q=f.sub(s*1.681,-.854-2.517*i,h,3.613)
   q.box(0,-.297,0,1.396,.089,.093,silver,M.METAL)
   q.box(0,-.338,0,1.387,.039,.092,0xfffbec,M.GLOW)
   for(let j of [-1,1])q.pole(.553*j,0,-.272,.324,.007,steel,M.METAL,.007,5)
  }
  for(let z of [-2.321,-6.715,-10.932,-14.279]){
   const p=f.sub(2.726*s,z,0,3.624)
   p.box(0,0,0,.542,.067,.538,white,M.METAL)
   for(let j=0;j<5;j++){
    let w=.451-.074*j
    p.box(0,-.041-j*.005,0,w,.016,w,j%2?paper:steel,M.METAL)
   }
  }
 }
}
export function mobileInterior(f,l){
 const r=rng(222)
 for(let [k,x,d,w,t]of vic.items){
  const q=f.sub(x,-d)
  if(k==='screen'){
   q.box(0,.091,0,1.16,.136,.316,black,M.METAL)
   q.box(0,1.504,0,1.244,2.193,.122,trim,M.METAL)
   for(let s of [-1,1])q.pole(.463*s,0,.134,.329,.046,iron,M.METAL)
   q.front(0,1.511,.065,1.184,2.092,paper,M.LIT,poster())
   if(l)q.sub(0,-.063,pi).front(0,1.541,.003,.931,1.642,paper,M.LIT,poster())
  }else if(k==='phones'||k==='tablets')gondola(q,l,k==='tablets')
  else if(k==='consult')consultation(q,l)
  else if(k==='cash'){
   counter(q,w,1.132,t,0xd6d3c9,blond,M.MATTE,.003)
   if(l){
    q.front(0,.557,.431,w-.328,.645,red)
    sign(q,0,.581,.439,1.796,.428,'verizon',paper,'Sans',870,-4,true)
    for(let x of [-.918,.971])tablet(q,x,-.013,1.151,l)
    q.box(0,1.197,-.097,.418,.141,.281,charcoal,M.METAL)
   }
  }else{
   const a=q.sub(x>0?.271:-.271,0,x>0?h:-h)
   a.box(0,1.327,-.037,2.596,2.614,.129,0xc3bfb6,M.METAL)
   for(let i=0;i<2;i++)fixture(a.sub((i-.5)*1.292,.038),l,(x>0?12:9)+i,r)
  }
 }
 for(let s of [-1,1])wall(f,l,s,r)
 f.front(.097,1.982,-16.677,3.419,2.95,0xcd1d1c,M.MATTE)
 sign(f,.123,2.247,-16.661,2.931,.725,'verizon',paper,'Sans',894,-6,true)
 if(!l)return
 ceiling(f)
 for(let j=0;j<112;j++){
  let x=((j%7)-3)*1.004,d=.553+1.011*Math.floor(j/7)
  if(r()<.614)f.flat(x,.0024,-d,1,1.008,r.pick([0x505053,0x524f50,0x534f4f]),M.FABRIC)
 }
 const q=f.sub(2.265,-.173)
 q.box(0,1.441,0,1.371,2.482,.071,white,M.MATTE)
 for(let s of [-1,1]){
  const a=q.sub(0,s*.036,s===1?0:pi)
  for(let j of [-1,1])a.beam([.379*j,2.157,.014],[.007*j,1.095,.028],.182,.021,red,M.METAL)
  sign(a,0,.738,.042,1.224,.246,'verizon',red,'Sans',864,-5,true)
  sign(a,0,.534,.042,1.229,.126,'Authorized Retailer',trim,'Sans',670,-1)
 }
}
