// Brick row between the 300 University office building and the Yunnan
// restaurant. Each narrow unit has a different high-level sign and reveal.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,min,max,abs,rng,tint,gold} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,silver,paper,bronze,barnLamp,blade,shell,reveal,shade} from './millwork.js'
import {glazing,entry,room,tracklights,tablet,counter} from './display.js'
import {rear} from './university326.js'
import {chair} from './props.js'
const red=0xa65339,pine=0x174132,ink=0x26262c,ivory=0xfff5df
const trim=0x433c37,denim=0x363a69,jas=0x867452,rose=0xd6988a
const arch=(b)=>new Frame(b,229.9,11.47,pi)
// Width and location follow individual business outlines and reveals.
const units=[
 [.32,4.85,.65,3.808,324,ink,0x9a5b35,0xbe9f76],
 [5.46,9.53,.368,3.702,322,silver,0xe4e0d6,0xa9947e],
 [10.15,14.629,.76,3.367,320,iron,0xa55e46,0x735742],
 [15.31,19.12,1.087,3.15,318,0xb79d76,0xf1d3a4,0xd2b293]
]
const tints=[0xf3cc6e,0xc8574d,0x46959b,0xeeeecc,0x579468,0xdb7b42]
function menu(q,x,y,z,w,h,name,lines,bg,fg='#faf1e2'){
 const uv=pic('rowmenu'+name,147,204,(c,a,b)=>{
  c.fillStyle=bg;c.fillRect(0,0,a,b)
  c.strokeStyle=fg;c.lineWidth=1.5;c.strokeRect(4,4,a-8,b-8)
  textFit(c,name,a/2,27,a*.837,24,'Narrow',650,fg)
  for(let [i,t] of lines.entries()){
   let y=59+i*135/lines.length
   textFit(c,t,a/2,y,a*.766,13,'Sans',590,fg,2)
   c.fillStyle=fg;c.fillRect(51,y+14,45,.982)
  }
 })
 sign(q,x,y,z,w,h,uv)
}
function bugle(){
 // Hand-lettered green panel and bugle.
 return pic('bugle',434,140,(g,w,h)=>{
  g.fillStyle='#113d2f';g.fillRect(0,0,w,h)
  for(let i of [5,10]){
   g.lineWidth=i===5?2:1;g.strokeStyle='#b4934a';g.strokeRect(i,i,w-2*i,h-2*i)
  }
  const gold='#f4d48a'
  g.beginPath();g.ellipse(60,68,39,48,0,0,TAU);g.strokeStyle=gold;g.lineWidth=2;g.stroke()
  g.save();g.translate(58,72);g.rotate(-.983)
  g.beginPath();g.moveTo(-31,-3);g.quadraticCurveTo(23,-4,31,-20);g.lineTo(31,20);g.quadraticCurveTo(23,4,-31,3);g.fillStyle=gold;g.fill()
  g.lineWidth=4;g.beginPath();g.ellipse(-4,11,17,7,-.09,0,TAU);g.stroke()
  g.restore()
  textFit(g,'LA CORNETA',257,55,297,53,'Fraunces',630,'#fff1cd')
  textFit(g,'TAQUERÍA',258,102,169,22,'Fraunces',520,gold,6)
  g.fillRect(139,101,30,2);g.fillRect(349,101,30,2)
 })
}
function greek(){
 return pic('nickgr',240,240,(g,w,h)=>{
  g.translate(120,120)
  const rev=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()}
  rev(119,'#f4efe0');rev(114,'#2b355b');rev(78,'#f9f6ef')
  const arc=(s,start,step,p)=>{
   for(let i=0;i<s.length;i++){
    g.save();g.rotate(start+i*step)
    textFit(g,s[i],0,p,25,25,'Narrow',750,'#faf6ed')
    g.restore()
   }
  }
  arc('NICK THE GREEK',-1.538,.236,-95)
  arc('GYROS & SOUVLAKI',1.36,-.183,95)
  g.strokeStyle='#313a61';g.lineWidth=4;g.beginPath()
  g.moveTo(-38,12);g.lineTo(-15,47);g.lineTo(26,7);g.lineTo(47,-40);g.lineTo(-12,-44);g.closePath();g.stroke()
  for(let i=-2;i<=4;i++){
   let y=9-i*8
   g.lineWidth=5;g.beginPath();g.moveTo(-35+i*5,y);g.lineTo(24+i*3,y+4);g.stroke()
  }
  g.lineWidth=6;g.beginPath();g.moveTo(-33,61);g.lineTo(-11,27);g.moveTo(26,-43);g.lineTo(33,-61);g.stroke()
 })
}
function nickCanopy(v,l){
 const logo=greek()
 // A three-metre drop in taut white sailcloth with a roundel on the
 // sloping plane. Its lower edge casts a deep shadow on the entrance.
 let w=4.374,d=1.796,h=2.978,k=3.274
 let a=v.p(-w/2,k,d),b=v.p(w/2,k,d),c=v.p(w/2,k+h,0),e=v.p(-w/2,k+h,0)
 v.b.quad(a,b,c,e,0xfdfaf0,M.FABRIC)
 const lining=([x,y,z])=>[x,y-.008,z]
 v.b.quad(lining(e),lining(c),lining(b),lining(a),0xccc5bc,M.FABRIC)
 const L=Math.hypot(d,h),dy=h/L*.863,dz=d/L*.863
 const uv=logo
 v.b.quad(v.p(-.863,k+h/2-dy+.025,d/2+dz+.02),v.p(.863,k+h/2-dy+.025,d/2+dz+.02),v.p(.863,k+h/2+dy+.025,d/2-dz+.02),v.p(-.863,k+h/2+dy+.025,d/2-dz+.02),0xffffff,M.SIGN,null,uv)
 v.box(0,k-.044,d,w,.104,.069,0xeee6d8,M.FABRIC)
 for(let s of [-1,1]){
  let x=s*w*.5
  v.beam([x,k,d],[x,k+h,0],.038,.048,0xefebe4,M.METAL)
  v.pipe([x,k-.04,.018],[x,k-.04,d],.024,0xa6a296,M.METAL)
  if(l)v.pipe([x,k,d],[x,k+.814,.013],.021,silver,M.METAL)
 }
 if(!l)return
 blade(v,2.125,2.569,.023,1.357,.796,.796,denim,logo,0xffffff,l,'Sans',true,true)
 v.box(-1.818,2.552,.138,.055,.573,.245,silver,M.METAL)
 v.box(-1.388,2.482,.246,.843,.466,.088,0xab262d,M.METAL)
 v.box(-1.388,2.277,.242,.869,.106,.114,0x1c2547,M.METAL)
 sign(v,-1.388,2.465,.303,.737,.537,'GYROS',paper,'Narrow',700,4,false)
}
function outside(f,l){
 let j=0
 for(let i=0;i<4;i++){
  const [a,b,d,h,n]=units[i],x=(a+b)*.5,w=b-a
  const v=f.sub(x,0)
  f.box((a+j)/2,3.512,-.21,a-j,7.024,.42,red,M.BRICK)
  f.box(x,(h+7.024)*.5,-.212,w,7.024-h,.424,red,M.BRICK)
  j=b
  if(i===0){
   v.box(0,4.982,.122,3.959,1.246,.314,0x662f29,M.METAL)
   sign(v,0,4.986,.282,3.905,1.204,bugle(),paper,'Sans',600,1,true)
   shade(v,0,3.745,4.36,0,1.273,ink,l,'','Sans',0,.132,.132)
   if(l){
    for(let d of [-1,0,1]){
     barnLamp(v,d*1.34,5.812,.025,l)
     v.box(d*1.404,3.514,.762,1.006,.041,.057,0xfce1b3,M.GLOW)
    }
    blade(v,-2.02,2.736,.022,1.12,.768,.766,pine,'LA CORNETA',ivory,l)
   }
  }
  if(i===1)nickCanopy(v,l)
  if(i===2){
   v.box(0,4.742,.039,4.175,.045,.09,0x6b3e27,M.METAL)
   sign(v,0,4.819,.123,4.458,.472,'CURRY PIZZA HOUSE',ivory,'Narrow',630,2,true,true)
   sign(v,0,4.322,.122,.762,.293,'& BAR',ivory,'Narrow',710,4,true)
   shade(v,0,3.448,4.639,0,1.64,ink,l,'','Sans',0,.218,.269)
   if(l)for(let s of [-1,1]){
    v.pipe([s*2.164,3.862,0],[s*2.164,3.035,1.61],.031,iron,M.METAL)
    barnLamp(v,s*1.26,5.242,.021,l)
   }
  }
  if(i===3){
   v.box(0,3.673,.118,3.844,1.036,.325,0x8c7754,M.METAL)
   v.box(0,3.672,.286,3.789,.948,.026,0x685943,M.METAL)
   sign(v,0,3.829,.322,3.52,.512,'MOLLY TEA',0xffefda,'Fraunces',440,1,true,true)
   sign(v,0,3.364,.321,1.311,.21,'茉 莉 奶 白',0xffead8,'Heiti TC',400,4,true)
   v.box(0,3.123,.292,w+.025,.108,.781,0xa39177,M.METAL)
   if(l){
    for(let k=-3;k<=3;k++)v.pole(k*.46,.437,3.049,.028,.046,0xffedce,M.GLOW,.046,9)
    for(let s of [-1,1])v.box(s*(w/2+.106),1.692,.031,.199,3.101,.112,0xe2ceb0,M.STONE)
   }
  }
 }
 f.box(19.31,3.512,-.21,.38,7.024,.42,red,M.BRICK)
 f.box(9.75,7.067,-.12,19.5,.119,.386,0xe2c8ae,M.STONE)
 if(l){
  f.box(9.75,6.969,.036,19.5,.098,.177,0x95513e,M.BRICK)
  for(let [x,x1] of [[.05,5.036],[5.236,9.942],[10.02,14.91],[15.07,19.394]]){
   let k=f.sub((x+x1)*.5,0)
   k.box(0,6.717,.016,x1-x,.096,.068,0x9e593f,M.BRICK)
   if(l===2)for(let s of [-1,1])k.box(s*(x1-x)/2,6.41,.015,.083,.696,.073,0xaa5644,M.BRICK)
  }
 }
}

// Salon seating and the queue run down opposite sides of the counter.
export function lunchRoom(b,table,seat,person){
 let f=arch(b)
 units.forEach(([left,right,d,h,n],i)=>{
  const v=f.sub((left+right)/2,-d,0,.165)
  if(i<3){
   let side=i===1?-1:1
   for(let j=0;j<(i===0?3:2);j++){
    const t=v.sub(side*((right-left)*.5-.684),-1.614-j*1.816)
    table?.(t,i,j)
    for(let s of [-1,1]){
     let q=t.sub(0,s*.585,s===1?pi:0)
     seat?.(q,i,j,s)
    }
   }
   person?.(v,.123,-6.752,1.95,0)
   person?.(v,-side*.496,-4.515,-1.327,1)
   if(i!==2)person?.(v,-side*.528,-3.164,-1.45,2)
  }else{
   person?.(v,.348,-4.186,1.37,0)
   person?.(v,-.915,-4.462,1.56,0)
   person?.(v,.621,-2.12,-1.444,1)
   person?.(v,.043,-1.651,-1.253,2)
  }
 })
}
function tables(b,l){
 lunchRoom(b,(q,i,j)=>{
  const wood=[0xa6733c,0xe3d6bc,0x986548][i]
  q.box(0,.728,0,.924,.052,.658,wood,i===1?M.STONE:M.PLANK)
  q.pole(0,0,.023,.684,.053,iron,M.METAL)
  q.pole(0,0,.001,.026,.256,iron,M.METAL)
  if(l<2)return
  q.box(.345,.846,.018,.107,.161,.165,0x63605c,M.METAL)
  q.box(.345,.896,.016,.078,.122,.125,paper)
  for(let s of [-1,1]){
   q.pole(.203,s*.115,.755,.142,.037,0xfff0d8,M.STONE,.054,8)
   q.pole(.203,s*.115,.896,.011,.059,0xf8d593,M.STONE)
   q.pole(.204,s*.115,.904,.091,.006,0xdb4036,M.STONE)
   if(i===0)q.box(-.093,.778,s*.151,.369,.043,.218,[0xb7532d,paper][j%2],M.FABRIC)
  }
  if(i===2){
   q.pole(-.128,0,.766,.047,.204,0xcf7e36,M.STONE,.213,14)
   q.pole(-.128,0,.812,.009,.175,0xffb859,M.STONE,.177,14)
   for(let j=0;j<9;j++)q.pole(-.128+sin(j*2.364)*.119,cos(j*2.364)*.119,.822,.006,.023,0xab3724,M.STONE,.021,7)
  }
 },(q,i)=>chair(q,l,[pine,denim,0x8f5039][i]))
}
function taqueria(f,w,l){
 const q=f.sub(0,-5.75)
 counter(q,3.757,1.12,.991,0x70513d,0xc48e4a)
 q.box(0,1.693,-2.443,4.114,.739,.684,silver,M.METAL)
 for(let i=-1;i<=1;i++){
  const v=f.sub(i*1.124,-7.288)
  v.box(0,2.601,0,1.102,.739,.078,ink,M.METAL)
  v.box(0,2.601,.042,1.023,.684,.012,tints[i+1],M.GLOW)
  sign(v,0,2.609,.053,.906,.182,['BURRITOS','TACOS','AGUAS FRESCAS'][i+1],ink,'Narrow',730)
 }
 // Tinted tile field, cut-paper fiesta pennants and salsa jars.
 for(let s of [-1,1]){
  const v=f.sub(s*(w/2-.006),-3.819,s*pi/2)
  v.box(0,.838,0,7.615,1.352,.073,0x3e7460,M.STONE)
  v.box(0,1.51,.038,7.698,.086,.107,0xab633b,M.PLANK)
  for(let j=0;j<5;j++)v.box(j*1.41-2.813,2.569,.063,.776,1.093,.061,0xbb763f,M.PLANK)
  if(l)for(let i=0;i<30;i++)v.front((i-14.5)*.252,1.332,.041,.243,.243,tints[i%6],M.STONE)
  if(l===2)for(let j=0;j<5;j++){
   let p=j*1.41-2.813
   v.front(p,2.569,.096,.634,.969,tints[(j+2)%6])
   v.disk(p,2.696,.101,.214,.214,0xfde8ba,M.PLA)
   for(let i=0;i<3;i++)v.front(p,2.33-i*.055,.101,.48-i*.058,.018,ink)
  }
 }
 if(!l)return
 for(let k=0;k<3;k++){
  let v=f.sub(0,-1.354-k*2.04)
  for(let i=-6;i<=6;i++){
   const x=i*.336,y=3.069+x*x*.089,c=tints[(i+6+k*2)%6]
   v.front(x,y,0,.272,.321,c,M.FABRIC)
   v.beam([x-.193,y+.157,0],[x+.193,y+.157+x*.064,0],.014,.016,bronze)
   if(l===2)v.disk(x,y,.002,.064,.067,tint(c,1.374),M.FABRIC,8)
  }
 }
 tablet(q,-1.122,.251,1.121,l)
 for(let i=0;i<4;i++){
  let t=q.sub(i*.424-.131,.018)
  t.pole(0,0,1.126,.233,.109,tints[i],M.STONE,.142,10)
  t.pole(0,0,1.362,.039,.148,paper,M.STONE,.114)
  t.pole(0,0,1.408,.034,.028,iron,M.METAL)
 }
 menu(f,-1.807,1.687,.017,.693,.95,'LA CORNETA',['TACOS','CARNE ASADA','CARNITAS','POLLO ASADO','AL PASTOR'],'#134835')
}
function gyros(q,w,l){
 const v=q.sub(0,-5.673)
 counter(v,3.719,1.136,1.006,ivory,silver,M.STONE)
 v.box(0,1.791,-2.617,3.835,2.136,.655,silver,M.METAL)
 v.box(0,2.728,-1.878,3.935,.462,1.222,0x757973,M.METAL)
 // Souvlaki skewers over drip trays
 for(let i=-1;i<=1;i++){
  let p=v.sub(.967*i,-1.785)
  p.box(0,1.891,-.18,.693,1.201,.376,0x413638,M.METAL)
  p.box(0,1.842,.009,.551,.994,.013,0xe58547,M.GLOW)
  p.pole(0,.291,1.21,1.326,.021,silver,M.CHROME)
  p.pole(0,.291,1.149,.077,.285,silver,M.METAL,.345)
  p.pole(0,.291,1.371,.698,.113,[0xcb8645,0x834728,0xd69055][i+1],M.PLANK,.278,10)
 }
 let p=q.sub(w/2-.023,-2.91,pi/2)
 p.box(0,1.406,.016,5.639,1.958,.053,0xf3e9d6,M.STONE)
 for(let j=-1;j<=1;j++)p.box(.177,1.654+j*.718,.045,5.911,.089,.019,denim,M.METAL)
 if(!l)return
 tablet(v,-.588,.112,1.145,l)
 sign(p,0,1.692,.126,1.658,1.658,greek())
 tracklights(v,0,1.475,3.366,w-.38,4,l)
 const lists=[['GYROS','PITA','CHICKEN','BEEF + LAMB','FALAFEL'],['SOUVLAKI','FRIES','TZATZIKI','YOGURT','BAKLAVA']]
 for(let [k,m]of lists.entries())menu(q,-1.066+k*.788,1.606,.014,.687,.932,m[0],m.slice(1),'#f5eee0','#203a59')
 sign(q,.97,1.344,.017,1.169,1.169,greek())
}
function pies(q,w,l){
 let v=q.sub(0,-5.718)
 counter(v,3.944,1.24,.61,0x574536,0x88552d)
 tracklights(q,0,-3.911,3.18,3.986,4,l)
 v.box(0,2.004,-2.358,3.71,2.261,.832,0x322e2d,M.METAL)
 for(let i=0;i<4;i++)v.box(0,1.292+i*.439,-1.735,3.438,.046,.38,0xb47744,M.PLANK)
 let r=rng(320)
 if(l)for(let j=0;j<3;j++){
  for(let i=0;i<16;i++){
   let x=(i-7.5)*.193,y=1.324+j*.438
   v.pole(x,-1.739,y,.207,.063,r.pick([0xb15431,0x4c885c,0xc7a053,0x335842]),M.METAL,.062,6)
   if(l===2)v.pole(x,-1.741,y+.137,.08,.065,r.pick([0xecd7a2,paper,red]),M.STONE,.064,6)
   v.pole(x,-1.741,y+.206,.113,.042,0x474b2a,M.METAL,.02,6)
  }
 }
 if(!l)return
 for(let s of [-1,1]){
  let t=q.sub(s*(w*.5-.112),-3.241,s*pi/2)
  t.box(0,2.194,0,1.635,.969,.122,ink,M.METAL)
  t.box(0,2.21,.065,1.547,.864,.016,0x486962,M.GLOW)
  t.box(0,2.445,.076,1.539,.264,.019,0x616c81,M.STONE)
  for(let j=0;j<5;j++)t.front(j*.33-.66,2.051,.089,.019,.462,paper)
  q.pole(s*1.374,-1.37,2.569,.831,.022,iron,M.METAL)
  q.pole(s*1.374,-1.37,2.446,.23,.224,0xcb7433,M.METAL,.053,10)
  q.pole(s*1.374,-1.37,2.418,.033,.179,0xffc466,M.GLOW)
 }
 tablet(v,-1.25,.049,1.247,l)
 menu(q,-1.827,1.599,.021,.602,.892,'HOUSE PIES',['TANDOORI','CHICKEN','PANEER','VEGGIE'],'#251d1a','#f7dcc1')
}

function molly(q,w,l){
 const p=q.sub(0,-3.334)
 counter(p,w-.284,1.08,.72,0x937253,paper)
 p.box(0,2.274,-3.203,w,1.679,.163,0xe6c588,M.GLOW)
 for(let i=0;i<3;i++){
  const f=p.sub(-1.043+i*1.043,-2.96)
  f.box(0,2.238,0,1.015,.749,.048,ink,M.METAL)
  f.box(0,2.238,.026,.972,.704,.021,0xeddcb3,M.GLOW)
  sign(f,0,2.192,.038,.763,.159,['JASMINE','OAT','MATCHA'][i],0x753432,'Sans',480)
  f.front(0,2.441,.038,.649,.054,rose)
 }
 for(let s of [-1,1]){
  const t=q.sub(s*(w/2-.012),-2.859,s*pi/2)
  t.box(.214,1.386,.016,5.175,2.456,.032,0xc89e65,M.STONE)
  for(let j=0;j<6;j++)t.box(j*.865-1.955,1.44,.056,.844,2.486,.051,0xecc98f,M.STUCCO)
  t.box(.166,2.744,.088,5.479,.119,.229,0xffedc7,M.GLOW)
  sign(t,0,1.764,.102,1.995,.396,'MOLLY TEA',0x734f29,'Fraunces',540)
 }
 if(!l)return
 tablet(p,.481,.167,1.083,l)
 for(let i=0;i<16;i++){
  let t=p.sub(-1.386+i%4*.149,-.207+Math.floor(i/4)*.143)
  t.pole(0,0,1.085,.175,.054,i%2?rose:ivory,M.STONE,.065,9)
  t.pole(0,0,1.261,.021,.069,jas,M.METAL)
  if(l===2)t.front(0,1.173,.063,.071,.036,tint(jas,.9),M.FABRIC)
 }
 for(let i=0;i<8;i++)p.box(.255,1.089+.021*i,.191,.284,.015,.273,0xe7a4a8,M.FABRIC)
 menu(q,1.507,1.674,.047,.528,.759,'MOLLY TEA',['SNOWY','JASMINE','EARL GREY','WHITE'], '#faedda','#714436')
 q.box(-1.501,.701,-.541,.564,1.088,.561,0x9b7644,M.METAL)
 let t=q.sub(-1.501,-.52)
 t.pole(0,0,1.249,.398,.162,0xfff9ec,M.STONE,.123,10)
 let r=rng(318)
 for(let j=0;j<24;j++){
  let x=r.b(-.234,.241),z=r.b(-.189,.185),h=r.b(1.836,2.254)
  t.beam([x*.25,1.631,0],[x,h,z],.012,.014,0x596f44)
  t.ball(x,h,z,.064,j%3?paper:rose,M.STONE,.072,.051,5)
 }
}
export function lunch(b,rec,l){
 rear(b,rec,l,0xac694d,M.BRICK)
 const f=arch(b)
 outside(f,l)
 for(let [i,[a,b,d,h,n,c,wall,floor]]of units.entries()){
  let w=b-a,v=f.sub((a+b)*.5,0),q=reveal(f,(a+b)/2,w,.161,h,d,i===3?0xf0d6b2:0x72443b,i===3?M.STONE:M.BRICK)
  room(q,w,h,i===3?6.742:9.048,wall,floor,i===1?0xe3d2bb:i===3?ivory:0x514239)
  const dw=i===0?2.032:i===3?1.421:1.796,dp=i===1?.007:i===2?-.223:i===3?-.144:.06
  entry(q,dp,0,dw,h,c,l,n,i!==3,2.458)
  for(let s of [-1,1]){
   let k=(w-dw)*.5-s*dp
   glazing(q,s*(w-k)*.5,k,.16,h,1,c,l,0,i===3?0:2.458,.058,.51)
  }
  if(!l){q.front(0,h*.5,-7.316,w,h,wall);continue}
  const fitout=[taqueria,gyros,pies,molly][i]
  fitout(q,w,l)
  if(l===2){
   for(let s of [-1,1])v.pole(s*w*.331,-d*.51,h-.038,.047,.075,0xffeabd,M.GLOW,.085,9)
   v.box(-w*.457,1.435,-d*.318,.146,.146,.141,iron,M.METAL)
   v.disk(-w*.457,1.435,-d*.318+.074,.046,.046,silver,M.CHROME,9)
  }
 }
 if(l)tables(b,l)
}
