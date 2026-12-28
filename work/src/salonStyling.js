// The fitted service stations share their chair centres with the
// customers, staff, lighting and collision pass in university530Plan.js.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {strapLeaves} from './straps.js'
import {at530,stations,nails,salonSeats,desk} from './university530Plan.js'

const plate=M.CHROME,satin=M.METAL,oak=M.MAPLE,leather=M.VINYL,quartz=M.TRAVERTINE
const side=[-1,1],white=0xfffcf7,ivory=0xf5e6d3,linen=0xe7dcc8,ink=0x392722
const oakC=0xb4865f,rose=0xc58873,stone=0xd7c9bc,silk=0xd6a291,gold=0xc7934d
const warm=0xffe1af,cool=0xe4f3fa,brass=0xb98e60,feet=0xafaea3
const swatches=[
 [0x613738,0x9e644c,0x9d5344,0x803732,0x9f3924,0xab5748,0xde7971,0xe39e94,0xd0a991],
 [0xa47c62,0xf2d79d,0xf9e4c6,0xd8b2a5,0xf5b7b1,0xeea498,0xec938a,0xb7514e,0xc34252],
 [0x793a56,0x9d5473,0xb97892,0xe381a8,0xd74e76,0xb24657,0xb02431,0x911b24,0x711825],
 [0x402130,0x732d47,0x8f556a,0xc87986,0xe1a7ac,0xecc3c5,0xcb94aa,0x906779,0x603655],
 [0xa4829d,0xd49bbe,0xa394d3,0x8474ad,0x58477e,0x232543,0x2d4762,0x5e899e,0x456a6e],
 [0x927d6d,0xa8875d,0xeac898,0xb7b275,0x708275,0x476155,0x244239,0x1d2928,0x1c1918]
]
const wordmark=(f,x,y,z,w,h,c)=>sign(f,x,y,z,w,h,'Le Salon Doré',c,'Fraunces',537,1)

function lacquer(q,l,x,y,z,hue,cap){
 // A little smoked-glass lip shows beneath each pigment.
 if(l<2){
  q.box(x,y+.026,z,.043,.052,.043,hue,M.GLAZE,17)
  q.box(x,y+.075,z,.025,.047,.028,cap,satin,17)
  return
 }
 q.pole(x,z,y,.032,.025,hue,M.GLAZE,.024,7,false)
 q.pole(x,z,y+.032,.014,.024,hue,M.GLAZE,.013,7,false)
 q.pole(x,z,y+.046,.049,.013,cap,satin,.012,7)
 q.front(x,y+.023,z+.025,.017,.006,0xfbeace,satin)
}
function bottle(q,l,x,y,z,c,k=1,h=.162){
 const r=.021+.005*k,p=k===1?ink:k===2?gold:white
 q.pole(x,z,y,h*.68,r,c,M.GLAZE,r,l===2?9:6,false)
 q.pole(x,z,y+h*.68,h*.111,r,c,M.GLAZE,r*.613,7,false)
 q.pole(x,z,y+h*.784,h*.213,r*.571,p,satin,r*.617,7)
 if(l<2)return
 q.pole(x,z,y+.158*h,h*.364,r+.001,ivory,M.FABRIC,r+.001,9,false)
 q.front(x,y+.326*h,z+r+.002,r*1.182,.005,ink,oak)
 q.front(x,y+.394*h,z+r+.003,r*.761,.003,rose,oak)
 if(k===3){
  q.pole(x,z,y+h,.02,.006,ink,satin,.005,6)
  q.box(x+.011,y+h+.023,z,.048,.008,.016,ink,satin)
 }
}
function bottles(f,l,x,y,z,n,r,style){
 if(!l)return
 let c=[0x2e3133,0xeed8c7,0xa57452,0xb7aea5,0xb6c4ad,0xb26747,0xffede4]
 for(let i=0;i<n;i++){
  const k=i+style
  if(k%7===6)continue
  const j=Math.floor(k/3)
  bottle(f,l,x+i*.102,y,z+r.b(-.016,.014),c[j%7],1+j%3,.143+j%3*.027)
 }
}
function cabinet(q,l,w,h,d,n){
 q.box(0,h*.486,.5*d,w,h*.954,d,oakC,oak)
 q.box(0,h-.026,d*.5+.014,w+.018,.052,d+.044,ivory,quartz)
 if(!l)return
 for(let i=0;i<n;i++){
  const p=q.sub(w*((i+.5)/n-.5),d)
  p.box(0,h*.492,.013,w/n-.009,h-.111,.026,linen,oak,29)
  p.box(0,h-.183,.055,.124,.014,.021,gold,plate)
  for(let s of side)p.box(s*.041,h-.186,.033,.008,.012,.042,gold,satin)
 }
}
function towels(q,l,x,y,z,n){
 for(let i=0;i<n;i++){
  const j=i*.044
  const c=i===n-1||!i?0xf4e8df:0xdec6b0
  q.box(x+i*.002,y+.022+j,z,.267,.042,.211,c,M.FABRIC)
  if(l===2){
   q.pipe([x-.133,y+.022+j,z+.102],[x+.131,y+.022+j,z+.102],.021,c,M.FABRIC,.021,6)
   for(let s of side)q.box(x+s*.101,y+.022+j,z+.114,.007,.041,.019,0xcfb9a3,M.FABRIC,17)
  }
 }
}
function polish(f,l){
 const p=f.sub(1.863,-12.634)
 const w=2.899,r=rng(53011)
 cabinet(p,l,w,.673,.236,5)
 p.box(0,1.811,.047,w,2.267,.094,0xf5e8e2,oak)
 for(let s of side)p.box(s*(w/2-.013),1.817,.135,.029,2.268,.262,brass,satin)
 p.box(0,2.951,.132,w,.043,.261,brass,plate)
 wordmark(p,0,2.657,.108,2.231,.281,ink)
 p.front(0,2.344,.117,2.773,.028,warm,M.GLOW)
 if(!l)return
 for(let j=0;j<6;j++){
  const q=p.sub(0,.176,0,.844+j*.245)
  q.box(0,-.016,0,w-.051,.032,.144,gold,plate)
  q.front(0,-.017,.074,w-.124,.013,0xffeacd,M.GLOW)
  for(let i=0;i<34;i++){
   const c=swatches[j][Math.floor(i*.257)]
   if(r()<.064)continue
   lacquer(q,l,(i-16.5)*.08,0,r.b(-.012,.031),tint(c,r.b(.843,1.128)),j===1||j===4?ivory:ink)
  }
  for(let i=-2;i<=2;i++)q.box(i*.571,-.014,.079,.036,.023,.011,0xf2ecd9,satin)
 }
 const d=f.sub(-1.963,-12.663)
 d.box(0,1.194,.026,1.168,2.39,.052,0xa47a58,oak)
 d.front(0,1.161,.054,1.006,2.297,0xcfaa83,oak)
 d.box(.382,.99,.082,.163,.029,.058,brass,plate)
 d.box(0,1.722,.071,.488,.18,.019,0x593a2f,satin)
 sign(d,0,1.722,.083,.427,.089,'SKIN CARE',ivory,'Sans',531,4)
}
function manicure(f,l){
 const r=rng(5354)
 f.box(.743,.716,-7.641,.699,.051,4.918,0x956f55,oak)
 f.box(.743,.755,-7.641,.718,.033,4.941,white,quartz)
 for(let i=0;i<4;i++){
  let d=5.277+1.576*i
  const p=f.sub(.743,-d,pi/2)
  p.box(0,.372,0,.199,.636,.521,0xd9c6ae,oak)
  if(l)for(let s of side)for(let j=0;j<4;j++){
   p.box(0,.145+j*.153,s*.268,.184,.147,.024,ivory,oak)
   p.box(0,.172+j*.153,s*.284,.076,.012,.018,gold,satin)
  }
 }
 for(let [i,d] of nails.entries()){
  const q=f.sub(.743,-d,pi/2,.773)
  q.flat(0,0,0,.78,.451,0xdec7bf,M.FABRIC)
  q.box(0,.041,.007,.297,.073,.111,stone,M.FABRIC)
  if(!l)continue
  const a=q.sub(-.364,-.182,i===2?.471:.063)
  a.pole(0,0,0,.024,.092,brass,satin)
  a.pole(0,0,.024,.386,.011,brass,plate)
  a.pipe([0,.406,0],[.367,.519,.117],.014,gold,satin)
  a.box(.348,.511,.12,.177,.049,.097,ivory,satin)
  a.box(.348,.481,.12,.159,.014,.071,cool,M.GLOW)
  q.box(.407,.077,-.178,.253,.152,.241,0xf5e8e5,M.GLAZE)
  for(let s of side){
   q.front(.407,.046,-.178+s*.121,.186,.081,0x453552,satin)
   q.front(.407,.078,-.178+s*.123,.14,.008,0xd2beff,M.GLOW)
  }
  if(l<2)continue
  for(let j=0;j<4;j++)lacquer(q,l,.253+j*.069,.003,.152+r.b(-.03,.02),r.pick(swatches[i+1]),ink)
  for(let j=0;j<5;j++){
   const v=q.sub(-.368,.156,j*.086-.172)
   v.box(j*.042,.011,0,.017,.021,.145,ivory,oak)
   v.box(j*.042,.012,.092,.026,.023,.037,swatches[3-i][j],M.GLAZE)
  }
  bottle(q,l,-.49,.001,-.012,0xb28666,3)
  const v=q.sub(-.457,.182,.41)
  v.box(.01,.003,0,.038,.012,.193,0xdbb795,oak)
  v.box(-.05,.004,0,.029,.009,.141,0x99989c,satin)
 }
}
function mirror(q,l){
 // Revealed arched mirror, warm edge light and twin metal uprights.
 q.arch(0,.833,.051,1.232,1.782,brass,satin,19)
 q.arch(0,.858,.057,1.192,1.731,0xffe6c0,M.GLOW,19)
 q.arch(0,.875,.062,1.148,1.697,0xadbabd,plate,18)
 if(!l)return
 for(let s of side)q.box(s*.612,1.424,.072,.018,1.196,.029,brass,plate)
 q.ring(0,1.994,.088,.602,.608,.019,brass,plate,21)
 q.box(0,.91,.228,1.186,.072,.357,ivory,quartz)
 q.box(0,.832,.195,1.111,.079,.292,brass,satin)
}
function hair(f,l){
 const r=rng(53025)
 for(let [i,d] of stations.entries()){
  const q=f.sub(5.763,-d,pi/2)
  q.box(0,1.517,.011,1.756,3.035,.022,i%2?0xeddbc9:0xf5e3cd,oak)
  mirror(q,l)
  cabinet(q,l,1.256,.761,.372,2)
  if(!l)continue
  bottles(q,l,-.482,.947,.209,4,r,i*5)
  const drier=q.sub(.41,.271,.237,.973)
  drier.pipe([-.077,.073,0],[.098,.074,0],.049,ink,satin,.058,9)
  drier.pipe([-.146,.071,0],[-.073,.073,0],.026,0x4a3937,satin,.044,7)
  drier.pipe([.046,.076,0],[.067,-.024,.14],.019,ink,satin,.021)
  drier.pole(.104,.006,.014,.027,.051,gold,plate,.05,8)
  if(l===2){
   let p=[.067,-.024,.14]
   for(let j=1;j<14;j++){
    const t=j/13,a=t*pi
    const next=[.067+.141*t,-.018-.546*sin(a),.111+.041*sin(a)]
    drier.pipe(p,next,.006,ink,satin,.006,5,false)
    p=next
   }
   q.box(-.042,1.004,.232,.183,.012,.03,ink,satin)
   for(let j=0;j<11;j++)q.box(-.111+j*.008,1.02,.231,.003,.029,.006,ink,satin)
  }
 }
 const p=f.sub(5.735,-12.139,pi/2)
 cabinet(p,l,.687,.857,.658,2)
 towels(p,l,.046,.86,.344,5)
 if(l)bottles(p,l,-.231,.86,.113,5,r,5)
}

// Revolve the back cushion around the sitter, stopping before the arms.
function wrap(q,l,w,d,b,h,c,type){
 const n=l===2?16:8
 const pt=(i,t,u)=>{
  const a=(i/n-.5)*(type?3.021:2.276),k=.037*t
  return q.p((w+k+.047*u)*sin(a),b+h*u-.083*u*Math.abs(a),-(d+k+.014*u)*cos(a))
 }
 let part=(i,a,b,y,z,col)=>q.b.quad(pt(i,a,y),pt(i+1,a,y),pt(i+1,b,z),pt(i,b,z),col,leather)
 for(let i=0;i<n;i++){
  part(i,0,0,1,0,c)
  part(i,1,1,0,1,tint(c,.824))
  part(i,0,1,1,1,tint(c,1.029))
  if(l===2&&type&&i%3===1)part(i,-.052,-.052,.968,.128,tint(c,.932))
 }
 for(let i of [0,n])q.b.quad(pt(i,0,0),pt(i,1,0),pt(i,1,1),pt(i,0,1),c,leather)
}
function chair(q,l,k){
 const hair=k==='hair',spa=k==='spa',wait=k==='wait'
 const c=spa?0xdbb49e:wait?0xcd795a:hair?0xe0c0a6:0xb78a78
 const w=spa?.391:hair?.326:wait?.378:.262,d=spa?.346:hair?.293:.263
 const b=hair?.603:.479
 if(spa){
  q.box(0,.222,0,.867,.441,.926,oakC,oak)
  q.box(0,.089,0,.826,.085,.886,ink,oak)
 }else{
  q.pole(0,0,.007,.045,w*.902,feet,plate,w*.839,12)
  q.pole(0,0,.05,.086,w*.692,brass,plate,w*.164,10)
  q.pole(0,0,.099,b-.124,.046,feet,plate,.051,8)
  q.pole(0,0,b-.137,.046,.17,ink,satin,.23,8)
 }
 q.ball(0,b-.071,.016,w,c,leather,.097,d,l===2?12:8)
 wrap(q,l,w-.025,d,.387+(hair?.107:0),hair?.531:spa?.924:wait?.621:.474,c,!hair&&!spa)
 if(spa){
  q.ball(0,1.337,-.39,.254,0xf7e7d7,M.FABRIC,.116,.094,12)
  q.box(0,1.119,-.371,.628,.418,.141,c,leather)
  q.box(0,.254,.724,.792,.316,.791,ivory,quartz)
  q.pole(0,.709,.372,.079,.301,0xfbede3,M.GLAZE,.346,15)
  q.pole(0,.709,.451,.005,.29,0x8ca3a9,satin,.281,15)
  q.pole(0,.709,.457,.007,.061,0x585964,satin,.064,7)
  q.pole(-.287,.939,.405,.211,.016,feet,plate,.015,8)
  q.pipe([-.287,.617,.939],[-.153,.606,.801],.016,feet,plate)
  q.box(0,.39,1.172,.531,.067,.188,feet,plate)
  q.box(0,.427,1.174,.503,.081,.179,linen,M.FABRIC)
 }else if(!hair)return
 for(let s of side){
  const x=s*w
  q.box(x,b+.074,.033,.107,.221,.492,c,leather)
  q.box(x,b+.192,.024,.114,.063,.527,spa?oakC:c,spa?oak:leather)
  if(l===2){
   q.box(x+s*.057,b+.163,.03,.009,.029,.513,gold,plate)
   q.box(x,b-.032,.182,.063,.167,.035,feet,satin)
  }
 }
 if(hair){
  for(let s of side)q.pipe([s*.135,b-.089,.16],[s*.156,.152,.58],.018,feet,plate)
  q.box(0,.154,.584,.477,.032,.156,feet,plate)
  q.box(0,.176,.583,.414,.015,.13,ink,satin)
 }else if(l)towels(q,l,.387,b+.225,.117,2)
}
function panel(i){
 return pic('Dore botanicals '+i,238,244,(g,w,h)=>{
  const r=rng(i*33+5)
  g.fillStyle=['#e2d3b3','#697361','#a4694e'][i]
  g.fillRect(0,0,w,h)
  function leaf(x,y,W,H,a,c){
   g.fillStyle=c
   g.beginPath()
   g.ellipse(x,y,W,H,a,0,TAU)
   g.fill()
  }
  leaf([69,101,158][i],74,47,47,0,['#aa593b','#ecd9b5','#f1cc89'][i])
  for(let j=0;j<3;j++){
   const x=w*(j+.63)/3,u=r.b(-88,88),H=r.b(78,187)
   const c=['#744936','#ead1a5','#6c4329','#b18851','#253a2f','#e5a666'][(i*2+j*2+3)%6]
   g.lineWidth=2
   g.strokeStyle=c
   g.beginPath()
   g.moveTo(x,h)
   g.lineTo(x+u,h-H)
   g.stroke()
   for(let k=1;k<=9;k++){
    const f=k/10,s=k%2===1?1:-1
    const l=r.b(12,26),a=Math.atan2(u,H)+s*.639
    leaf(x+u*f+l*sin(a),h-H*f-l*cos(a),r.b(4,9),l,a,c)
   }
  }
 })
}
function ranges(){
 return pic('Spring ridge from the flats',486,181,(g,w,h)=>{
  g.fillStyle='#e5ceb8'
  g.fillRect(0,0,w,h)
  g.fillStyle='#f8e1ac'
  g.beginPath()
  g.arc(155,63,39,0,TAU)
  g.fill()
  for(let j=0;j<6;j++){
   const r=rng(j*837)
   g.fillStyle=['#b68d75','#b17c55','#d79754','#68725b','#784a37','#393f34'][j]
   g.beginPath()
   g.moveTo(0,h)
   for(let i=0;i<45;i++){
    const x=i*11.4
    g.lineTo(x,56+j*20+16*sin(x*.019+j)+10*cos(x*.031-j*.84)+r.b(-3,4))
   }
   g.lineTo(w,h)
   g.closePath()
   g.fill()
  }
 })
}
function spa(f,l){
 const r=rng(2160)
 for(let [i,d] of stations.slice(0,3).entries()){
  const q=f.sub(-3.819,-d,-pi/2)
  q.box(0,2.092,.078,1.079,1.112,.098,gold,plate)
  q.front(0,2.092,.13,1.032,1.066,white,oak)
  q.front(0,2.086,.137,.849,.86,white,M.SIGN,panel(i))
  q.pole(0,1.765,.011,.041,.165,feet,plate,.153,10)
  q.pole(0,1.765,.052,.287,.025,gold,plate)
  q.pole(0,1.765,.307,.088,.181,silk,leather,.191,13)
  if(l===2)q.pole(0,1.765,.34,.019,.197,ivory,leather,.198,13)
 }
 const v=f.sub(-3.786,-10.854,-pi/2)
 cabinet(v,l,.977,.847,.851,2)
 towels(v,l,-.195,.847,.471,4)
 bottles(v,l,-.313,.847,.133,7,r,2)
}
function design(){
 return pic('salon530 beauty column',156,182,(c,W,H)=>{
  c.fillStyle='#e2cfb5';c.fillRect(0,0,W,H)
  c.fillStyle='#873924';c.beginPath();c.ellipse(88,116,58,96,.23,0,TAU);c.fill()
  c.fillStyle='#dd8376';c.beginPath();c.ellipse(76,105,44,78,-.17,0,TAU);c.fill()
  c.fillStyle='#253a36';c.beginPath();c.ellipse(33,164,52,77,.16,0,TAU);c.fill()
  textFit(c,'Beauty',76,40,124,56,'Fraunces',544,'#fff5ea',-2)
  for(let y of [132,137,142,147])c.fillRect(8,y,40,1.3)
 })
}
function waiting(f,l){
 const v=f.sub(6.798,-2.721,pi/2)
 v.box(0,.227,-.054,2.762,.372,.77,0xcd795a,leather)
 v.box(0,.692,-.373,2.743,.582,.182,0xd87e67,leather)
 for(let i=0;i<2;i++)v.box(.104+i*.737,.428,.049,.729,.122,.659,silk,leather)
 v.box(0,1.935,-.546,2.471,1.051,.074,brass,satin)
 v.front(0,1.935,-.507,2.428,1.009,linen,oak)
 v.front(0,1.935,-.505,2.138,.744,white,M.SIGN,ranges())
 const q=f.sub(4.806,-2.324)
 for(let s of side)for(let t of side)q.pole(s*.323,t*.526,.008,.447,.018,brass,plate)
 q.box(0,.441,0,1.011,.062,1.399,ivory,quartz)
 q.box(0,.208,0,.743,.021,1.15,brass,plate)
 if(!l)return
 for(let j=0;j<3;j++){
  const b=q.sub(.115-j*.028,.319-j*.033,j*.356)
  b.box(0,.478+j*.013,0,.205,.012,.291,linen,oak)
  b.flat(0,.485+j*.013,0,.198,.287,white,M.SIGN,design())
 }
 const p=q.sub(0,-.26,.088,.473)
 p.pole(0,0,0,.132,.097,gold,M.GLAZE,.068,10)
 p.pole(0,0,.132,.058,.068,gold,M.GLAZE,.038,10)
 for(let j=0;j<11;j++){
  const v=p.sub(0,0,2.399*j)
  const h=.298+.044*(j%3)
  v.pipe([0,.125,0],[j*.012,h+.059,0],.002,0x586a39,satin,.003,4)
  v.ball(j*.012,h+.063,0,.037,j%2?0xfffaf3:0xf49a95,M.FABRIC,.043,.031,6)
 }
}
function plant(q,l,k){
 const h=k?.397:.476
 q.pole(0,0,.003,h,.159,ivory,M.GLAZE,.237,15)
 q.pole(0,0,h,.049,.241,brass,plate,.232,15)
 q.pole(0,0,h+.047,.008,.211,ink,M.SOIL,.209,15)
 if(l)strapLeaves(q,0,h+.042,0,.537,k?.875:1.199,0x537145,rng(530412+k))
}
function reception(f,l){
 const q=desk(f)
 q.box(0,.523,0,2.784,1.045,.57,0x79523a,oak)
 q.box(0,1.058,0,2.929,.077,.641,0xf5e8da,quartz)
 q.box(0,.162,.29,2.763,.097,.049,brass,plate)
 q.box(0,1.007,.288,2.776,.021,.041,warm,M.GLOW)
 if(l){
  for(let j=-28;j<=28;j++){
   const x=j*.048
   q.box(x,.59,.296,.044,.813,.047,j%3?0xd2ae8d:0xccab8a,oak,29)
  }
  q.box(0,.592,.332,1.311,.444,.036,0xf2e1c9,quartz)
  wordmark(q,0,.582,.355,.99,.195,ink)
 }
 const t=q.sub(.339,-.084,-.116,1.098)
 t.box(0,.024,0,.284,.039,.142,feet,satin)
 t.box(0,.149,0,.047,.221,.044,feet,satin)
 t.box(0,.257,0,.413,.299,.037,0x413334,satin)
 t.box(0,.266,.023,.377,.246,.017,feet,satin)
 if(l){
  t.disk(0,.262,.033,.033,.036,ink,plate)
  t.box(.307,.038,.167,.162,.068,.135,ink,satin)
  t.flat(.307,.074,.174,.098,.067,0x6e878e,M.GLOW)
  t.box(-.323,.074,.179,.138,.148,.083,white,oak)
  sign(t,-.323,.081,.222,.122,.052,'GIFT CARDS',ink,'Sans',530,2)
 }
 const p=f.sub(-2.578,-4.391)
 p.box(0,1.635,0,2.484,3.267,.219,0xd1b699,oak)
 p.box(0,1.713,.107,2.296,2.937,.064,0xeedec8,quartz)
 wordmark(p,0,2.074,.143,2.036,.311,0x976934)
 p.front(0,2.437,.143,.674,.017,gold,plate)
 p.front(0,1.712,.143,1.12,.011,gold,plate)
 if(l)sign(p,0,1.819,.145,.887,.092,'PALO ALTO',ink,'Sans',528,10)
 const m=f.sub(-4.369,-2.431,-pi/2)
 cabinet(m,l,3.529,.684,.313,5)
 const r=rng(5365)
 for(let j=0;j<4;j++){
  const y=.738+.377*j
  m.box(0,y,.151,3.521,.037,.281,ivory,quartz)
  m.box(0,y-.022,.236,3.481,.021,.019,warm,M.GLOW)
  for(let i=0;i<3;i++)bottles(m,l,-1.562+i*1.136,y+.021,.19,9,r,4*i+j*7)
 }
}

// Ceiling coffer over the nail desks. Short and tall shades alternate
// along the centre rosette. A lower soffit conceals the clerestory.
function finishes(f,l){
 const wash=0xf6efdf,c=0xe4d7bd,H=3.334
 f.box(1.507,-.049,-6.503,11.787,.097,12.534,0xcbaf89,quartz)
 if(l){
  const r=rng(531)
  for(let i=0;i<13;i++)for(let j=0;j<14;j++)
   f.flat(-3.931+i*.904,.001,-.718-j*.891,.899,.884,tint(0xf5e7d5,r.b(.933,1.019)),quartz)
 }
 function wall(q,d){
  q.front(0,H/2,0,d,H,wash,M.STUCCO)
  q.box(.003,.059,.017,d-.012,.116,.032,0xb58b69,oak)
  q.box(0,3.136,.028,d-.022,.109,.052,c,M.STONE)
  if(l)q.box(0,3.21,.023,d-.023,.027,.037,warm,M.GLOW)
 }
 wall(f.sub(7.389,-2.325,pi/2),4.411)
 wall(f.sub(6.591,-4.488),1.604)
 wall(f.sub(5.778,-8.581,pi/2),8.225)
 wall(f.sub(-4.381,-2.339,-pi/2),4.419)
 wall(f.sub(-4.099,-4.541),.564)
 wall(f.sub(-3.824,-8.608,-pi/2),8.149)
 wall(f.sub(.961,-12.672),9.714)
 f.box(1.499,H+.058,-6.444,11.973,.116,12.799,c,M.STUCCO,32)
 for(let s of side){
  f.box(.777+s*1.467,3.248,-8.064,.149,.149,6.949,white,M.STONE)
  f.box(.777+1.384*s,3.299,-8.064,.034,.037,6.675,warm,M.GLOW)
  f.box(.777,3.249,-8.064+s*3.377,2.781,.148,.149,white,M.STONE)
 }
 if(!l)return
 for(let d of [1.658,3.721,5.514,7.321,9.124,10.961]){
  for(let x of [-2.834,3.324,5.047]){
   f.pole(x,-d,3.303,.029,.13,brass,satin,.131,13)
   f.pole(x,-d,3.294,.017,.113,0xffe6c3,M.GLOW,.116,13)
  }
 }
 for(let [x,d]of [[.77,nails[0]],[.77,nails[1]],[.77,nails[2]],[-2.236,2.378],[4.117,2.296]]){
  const v=f.sub(x,-d,d)
  v.pole(0,0,3.267,.074,.197,brass,plate,.198,12)
  for(let j=0;j<5;j++){
   const q=v.sub(0,0,j*2.4),h=2.249+j*.148
   q.pole(.113+j*.053,0,h,3.3-h,.008,gold,satin,.008,6)
   q.pole(.113+j*.053,0,h,.132,.049,gold,plate,.051,9)
   q.ball(.113+j*.053,h-.062,0,.084,0xffe3ba,M.GLOW,.112,.084,10)
  }
 }
}
export function salonInterior(b,l){
 const f=at530(b)
 finishes(f,l)
 reception(f,l)
 waiting(f,l)
 plant(f.sub(6.808,-.783),l,0)
 plant(f.sub(4.051,-3.756),l,1)
 manicure(f,l)
 polish(f,l)
 spa(f,l)
 hair(f,l)
 salonSeats(b,(q,k,t)=>chair(q,l,t))
}
