// Limed oak ladder backs with indigo woven cushions. The plate borders,
// seat weave, napkin folds and table settings are drawn here.
import {pi,TAU,sin,cos,tint,abs,rng,M} from './palette.js'
import {pic} from './atlas.js'
import {evviaTables,backBanquette,hostTable} from './evviaPlan.js'
const linen=0xf9f3de,china=0xfeefda,navy=0x243d5c,ash=0xac753d,pine=0x74401f
const silver=0xd2cfb8,pewter=0x79736c,walnut=0x664025
const cloth=M.FABRIC,wood=M.PLANK,steel=M.METAL,glass=M.CHROME,stone=M.STONE
const cushion=()=>pic('420 indigo weave',118,118,(g,w,h)=>{
 g.fillStyle='#263236';g.fillRect(0,0,w,h)
 for(let i=0;i<7;i++)for(let j=0;j<6;j++){
  const x=10+j*19.62+(i%2)*9.73,y=8+16.9*i
  g.fillStyle='#848d77';g.beginPath();g.moveTo(x-8,y);g.lineTo(x,y-4);g.lineTo(x+8,y);g.lineTo(x,y+4);g.fill()
  g.fillStyle='#354246';g.fillRect(x-4,y-2,8,4)
  g.fillStyle='#b0a589';g.fillRect(x-2,y-1,4,2)
 }
})
const rim=()=>pic('420 blue plate',117,117,(g,w,h)=>{
 const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 for(let [r,c]of [[57,'#1a2a55'],[55,'#f7eddf'],[46,'#293c62'],[45,'#ede0cc'],[41,'#f6edda']])circle(58.5,58.5,r,c)
 for(let i=0;i<36;i++){
  const a=i*TAU/36
  const p=(r,q)=>[r*cos(a+q)+58.5,r*sin(a+q)+58.5]
  g.beginPath();g.moveTo(...p(47,.01));g.lineTo(...p(51,.045));g.lineTo(...p(54,.097));g.lineTo(...p(49,.063))
  g.fillStyle='#32466b';g.fill()
  circle(...p(51,.119),1.6,'#22396a')
 }
})
export function ladder(q,l,style='chair'){
 const high=style==='bar',h=.442+(high?.302:0)
 if(style==='banquette'||!l)return
 q.box(0,h-.044,0,.449,.061,.454,high?pine:ash,wood)
 q.box(0,h+.007,-.008,.432,.063,.421,0x344049,cloth)
 const c=high?0x724424:ash
 if(l===1){
  q.box(0,h+.235,-.233,.445,.459,.044,c,wood)
  return
 }
 q.flat(0,h+.04,-.005,.425,.416,0xeee8d3,M.SIGN,cushion())
 for(let s of [-1,1]){
  let x=.193*s
  q.beam([x,.012,-.16],[x,h+.481,-.261],.039,.037,c,wood)
  q.box(x,h*.487,.192,.041,h*.971,.043,c,wood)
  q.box(x,h-.26,-.002,.025,.029,.405,c,wood)
 }
 for(let i=0;i<2;i++)
  q.box(0,h+.24+i*.164,-.237-.018*i,.403,.088,.036,i?tint(c,1.079):c,wood)
 q.box(0,h-.233,.184,.404,.027,.024,c,wood)
 if(high)q.box(0,.298,.181,.411,.032,.036,pewter,steel)
}
function softEdge(f,w,h,d,r){
 const drops=[.497,.427,.478,.444]
 for(let i=0;i<4;i++){
  const W=(i%2?d:w)/2,t=(i%2?w:d)/2,p=f.sub(0,0,i*pi/2)
  const n=7,a=r.b(.031,.08)
  const pt=(j,atFloor)=>{
   const x=2*j/n-1
   const z=t+(atFloor?.021-.022*cos(7.2*x)+.01*cos(11*x+a):0)
   const y=atFloor?h-drops[i]-.097*x*x-.043*sin(x*3.54+a):h-.018
   return p.p(x*W*(atFloor?1.044:1),y,z)
  }
  for(let j=0;j<n;j++){
   p.b.quad(pt(j,true),pt(j+1,true),pt(j+1,false),pt(j,false),tint(linen,j%2?.96:1),cloth)
  }
  // The two ends fall below the hem where the linen turns the corner.
  const A=pt(n,true),B=pt(n,false),C=p.p(W+.044,h-.613,t+.062)
  p.b.tri(A,C,B,0xd0c2a8,cloth)
  p.b.tri(B,C,p.p(W+.038,h-.437,t-.032),0xe7dac2,cloth)
 }
}
export function linenTable(t,w,d,h,l,r,round=false){
 const base=0x30282a
 if(!l)return
 if(round){
  const n=l===2?22:10,R=w*.5
  t.pole(0,0,h-.033,.033,R,linen,cloth,R,n)
  if(l===2){
   const p=(i,k)=>{
    const a=i*TAU/n
    return t.p((R+k*.034)*cos(a),h-.025-k*(.488+.032*cos(3*a)),(R+k*.029)*sin(a))
   }
   for(let i=0;i<n;i++)t.b.quad(p(i,1),p(i,0),p(i+1,0),p(i+1,1),i%2?linen:0xded7c2,cloth)
  }
 }else{
  t.box(0,h-.027,0,w,.054,d,linen,cloth)
  if(l===2)softEdge(t,w,h,d,r)
 }
 if(l===1){t.box(0,h-.227,0,w*.91,.434,d*.93,linen,cloth);return}
 t.pole(0,0,.006,.721,.064,base,steel,.068,7)
 t.pole(0,0,.009,.036,.235,base,steel,.126,9)
}
function salad(q,r){
 for(let i=0;i<12;i++){
  const a=i*2.06,T=i/13,R=.076*(1-T),f=q.sub(R*cos(a),R*sin(a),i*.617,.034+T*.046)
  if(i%3===0)f.pole(.005,0,0,.022,.027,0x3b6626,0,.027,8)
  else if(i%3===1)f.ball(0,0,0,.029,0xd53c16,0,.017,.034,5)
  else f.box(.003,0,0,.022,.027,.043,0xecdfb7,stone,31)
 }
 for(let i=0;i<5;i++)q.ball(r.b(-.069,.071),.073,r.b(-.045,.045),.012,0x311b21,0,.011,.015,5)
}
function chops(q,r){
 for(let i=0;i<3;i++){
  const a=i*1.68+r.b(-.187,.177),f=q.sub(.047*cos(a),.058*sin(a),a,.04+.018*i)
  f.pipe([-.034,-.011,-.014],[.064,.071,.042],.008,0xf0cf97,stone,.011,5)
  f.ball(0,0,0,.042,i===1?0x7f2c13:0x9d4b24,stone,.023,.051,6)
  for(let j=-1;j<2;j++)f.flat(.013*j,.023-.003*abs(j),0,.005,.054,0x3d281c)
  f.box(-.084,-.009-i*.014,-.052,.042,.033,.052,0xf3af3f,stone,31)
 }
}
function moussaka(q){
 q.box(0,.036,0,.137,.036,.108,0x9d5027,stone,31)
 q.box(.004,.054,0,.129,.02,.11,0x601f1b,stone,31)
 q.box(0,.077,.001,.141,.034,.114,0xf3c46a,stone,31)
 for(let j=-2;j<=2;j++)q.flat(.026*j,.095,.018*sin(4*j),.022,.069,0xd38628)
 q.ball(-.051,.097,.037,.023,0x4b7427,0,.009,.017,5)
}
function pita(q){
 q.pole(0,0,.016,.043,.044,0xf9edd5,stone,.062,10)
 q.pole(0,0,.052,.01,.051,0xeadebb,0,.057,9)
 for(let i=0;i<6;i++){
  const f=q.sub(0,0,i*TAU/6)
  f.b.tri(f.p(.022,.031,.103),f.p(.039,.033,.074),f.p(.009,.065,.025),i%2?0xd29a56:0xdfaa68,stone)
  f.b.tri(f.p(-.052,.029,.081),f.p(.022,.03,.103),f.p(.009,.065,.025),0xe1a357,stone)
 }
}
export function carafe(q,l,red=true){
 if(!l)return
 q.pole(0,0,.003,.009,.034,pewter,glass,.019,8)
 q.pole(0,0,.011,.079,.005,silver,glass,.005,5)
 q.pole(0,0,.087,.029,.019,red?0x52222a:0xebd68d,glass,.039,8)
 q.pole(0,0,.115,.026,.039,red?0x6b2b29:0xe5bd69,glass,.041,8)
 q.pole(0,0,.139,.042,.041,0xb6afa1,glass,.032,8,false)
 if(l===2)q.pole(0,0,.181,.003,.032,silver,glass,.032,9,false)
}
export function place(q,k,h,style,l,r){
 if(l<2)return
 if(style==='bar'){
  if(k)carafe(q.sub(.067,.611,.12,h),l)
  return
 }
 const p=q.sub(.002,k?.443:.418,r.b(-.17,.136),h),d=k?.145:.129
 p.pole(0,0,.003,.019,d*.73,china,stone,d,13)
 p.flat(0,.023,0,d*2,d*2,0xf7eeda,M.SIGN,rim())
 if(k>0){
  const v=r.pick([chops,salad,moussaka,pita,chops])
  v(p,r)
  for(let i=0;i<6;i++)p.flat(r.b(-.094,.087),.0245,r.b(-.06,.057),.004,.011,0x618126)
 }else p.box(-.007,.032,0,.106,.015,.201,linen,cloth,31)
 if(k<=0)for(let e of [-1,1]){
  p.box(e*.183,.009,0,.017,.01,.182,pewter,glass,31)
  if(e<0)for(let i=-1;i<2;i++)p.flat(-.183+i*.009,.012,.101,.005,.04,silver,glass)
  else p.box(.18,.013,.072,.026,.009,.087,silver,glass,31)
 }
 p.pole(-.177,.174,.001,.104,.029,0xa8b9b6,glass,.037,7,false)
 if(k)carafe(p.sub(-.086,.185),l,!!(k%2))
}
export function candle(q){
 q.pole(0,0,.003,.023,.073,0x614426,steel,.076,8)
 q.pole(0,0,.024,.099,.062,0xffc16c,M.GLOW,.063,9)
 q.pole(0,0,.121,.008,.066,silver,glass,.066,9,false)
 q.ball(0,.133,0,.015,0xffe182,M.GLOW,.036,.012,5)
}
export function bouquet(q,l,scale=1,seed=27){
 const k=scale,g=0x93816d,r=rng(seed)
 q.pole(0,0,.004,.414*k,.122*k,g,steel,.153*k,12)
 q.pole(0,0,.41*k,.021*k,.157*k,0xb8a490,glass,.157*k,11)
 if(!l)return
 for(let i=0;i<(l===2?29:11);i++){
  const a=2.4*i,c=cos(a),s=sin(a),H=r.b(.684,i%2?1.161:.894)*k,R=r.b(.121,.426)*k
  let f=q.sub(R*c,R*s,a,H),green=r.pick([0x475527,0x394926,0x395026,0x405f34])
  q.pipe([.049*k*c,.384*k,.049*k*s],[R*c,H,R*s],.008*k,green,0,.002*k,4,false)
  const p=(x,y,z)=>f.p(k*x,k*y,k*z)
  f.b.quad(p(-.125,-.202,0),p(.027,-.151,-.043),p(.151,-.056,.009),p(.006,-.141,.032),green)
  f.b.quad(p(-.072,-.131,0),p(-.08,-.042,-.17),p(-.048,.066,-.24),p(-.008,-.059,-.131),tint(green,1.353))
  const d=r.pick([0xdb802c,0xa73127,0xf3bd44,linen,linen,0xb14131,0xf6f3dd])
  f.ball(0,0,0,.051*k,d,0,.052*k,.05*k,5)
  if(l===2)for(let j=0;j<6;j++){
   const v=f.sub(0,0,j*TAU/6)
   v.b.tri(v.p(.021*k,.048*k,-.023*k),v.p(.087*k,.066*k,0),v.p(.022*k,.04*k,.028*k),tint(d,1.14))
  }
 }
}
function trestle(q,w,d,h,l){
 q.box(0,h-.042,0,w,.084,d,0xb27740,wood)
 if(!l)return
 for(let s of [-1,1]){
  q.box(0,h-.136,s*(d/2-.081),w-.218,.137,.049,ash,wood)
  q.box(s*(w/2-.142),h-.135,0,.056,.129,d-.106,pine,wood)
  for(let u of [-1,1]){
   const p=q.sub(s*(w/2-.132),u*(d/2-.12))
   p.box(0,.33,0,.096,.652,.105,0x9d6236,wood)
   if(l===2)p.box(0,.093,0,.121,.072,.127,pine,wood)
  }
 }
}
export function evviaService(f,l){
 const booth=backBanquette,r=rng(1995420)
 f.box(booth.x,.255,-booth.d,booth.w,.511,.715,pine,wood)
 f.box(booth.x,.473,-booth.d,booth.w+.044,.12,.743,0x848574,cloth)
 f.box(booth.x,.731,-booth.d-.233,booth.w,.692,.137,0x696a5e,cloth)
 if(l)for(let i=0;i<6;i++){
  const x=booth.x+booth.w*((i+.5)/6-.5)
  f.box(x,.761,-booth.d-.194,booth.w/6-.012,.617,.206,0x9c9b87,cloth)
 }
 evviaTables(f.b,(q,w,d,h,type)=>{
  if(type==='oak'){
   trestle(q,w,d,h,l)
   if(l){
    bouquet(q.sub(.027,-.012,0,h),l,1.054)
    for(let x of [-.636,.672])candle(q.sub(x,.026,0,h))
   }
  }else linenTable(q,w,d,h,l,r,type==='round')
 },(q,k,h,d,s)=>{
  ladder(q,l,s)
  place(q,k,h,s,l,r)
 })
 const t=hostTable(f)
 trestle(t,1.755,.765,.891,l)
 bouquet(t.sub(.382,.017,0,.892),l,.965,419)
 if(l){
  for(let [i,a]of [.021,.103].entries()){
   const v=t.sub(-.539+i*.351,.034,a,.891)
   v.box(0,.043,0,.301,.082,.411,linen,cloth)
   v.flat(0,.085,0,.279,.391,0x9a632f,stone)
   v.flat(0,.086,.03,.242,.273,china,cloth)
   if(l===2)for(let j=0;j<10;j++)v.flat(-.014,.088,.067-.012*j,r.b(.114,.176),.003,0x5d4d48)
  }
  t.pole(.746,.282,.894,.144,.048,navy,stone,.056,7)
  for(let i=0;i<5;i++)t.pipe([.745,1.029,.278],[r.b(.672,.792),1.147,r.b(.239,.31)],.006,walnut,wood)
 }
}
