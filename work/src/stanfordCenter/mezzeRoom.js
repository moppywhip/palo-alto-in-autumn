// Crossed canework on the bench backs, olive trees breaking through
// each island and three different settings for the shared plates.
import {M,pi,rng,TAU,sin,cos} from '../palette.js'
import {pic} from '../atlas.js'
import {install} from './structures.js'
import {sides} from './promenade.js'
import {tableBlock,meals,tray} from './dining.js'
import {mezze as u} from './eePlan.js'
const f=u.q,P=pi/2,linen=0xffeed9,oak=0xc09060,honey=0xcd9c70,navy=0x272f42,brass=0xb29253
const iron=0x2f2520,blue=0x384960,wheat=0xc58649,snow=0xe9e0ce,clay=0xddc9ad
function cane(){
 return pic('Zaytinya • caned oak',462,256,(g,w,h)=>{
  g.fillStyle='#775235';g.fillRect(0,0,w,h)
  const u=w/27,v=h/15
  for(let i=-16;i<45;i++){
   g.beginPath();g.strokeStyle='#b78551';g.lineWidth=3.88
   g.moveTo(0,i*v);g.lineTo(w,i*v);g.moveTo(i*u,0);g.lineTo(i*u,h);g.stroke()
   g.beginPath();g.strokeStyle='#d9ad7a';g.lineWidth=2.42
   g.moveTo(i*u,0);g.lineTo(i*u+15*u,h);g.moveTo(i*u,0);g.lineTo(i*u-15*u,h);g.stroke()
  }
  for(let j=0;j<16;j++)for(let i=0;i<28;i++){
   g.fillStyle=(j+i)%2?'#d6a772':'#b78350'
   g.fillRect(u*i-1.97,v*j-2.26,3.94,4.566)
  }
 })
}
function confit(){
 return pic('Zaytinya • coupe',166,166,(g,w,h)=>{
  g.fillStyle='#fcf6eb';g.fillRect(0,0,w,h)
  g.translate(w/2,h/2);g.lineWidth=3.58;g.strokeStyle='#304369'
  for(let j=0;j<14;j++){
   g.rotate(TAU/14)
   g.beginPath();g.moveTo(0,19);g.bezierCurveTo(-20,72,-7,87,0,69)
   g.bezierCurveTo(7,87,20,72,0,19);g.stroke()
  }
  g.beginPath();g.arc(0,0,80,0,TAU);g.stroke()
 })
}
function plate(f,l){
 tray(f,l,snow,.123)
 if(l===2){
  const [u,v,a,b]=confit(),C=f.p(0,.031,0)
  const T=i=>TAU*i/20,m=i=>[.118*sin(T(i)),.118*cos(T(i))]
  const uv=([x,z])=>[(u+a)*.5+x*4.12*(a-u),(v+b)*.5+z*4.12*(b-v)]
  for(let i=0;i<20;i++){
   const p=m(i),q=m(i+1)
   f.b.tri(C,f.p(p[0],.031,p[1]),f.p(q[0],.031,q[1]),linen,M.SIGN,null,[...uv([0,0]),...uv(p),...uv(q)])
  }
 }
}
export function mezze(f,l,who,k){
 const r=rng(k+4)
 plate(f,l)
 const gold=0xb79767
 f.box(.157,.006,.012,.078,.012,.231,linen,M.FABRIC)
 f.box(.157,.017,-.005,.012,.009,.19,gold,M.CHROME)
 f.box(.157,.016,.067,.026,.01,.043,gold,M.CHROME)
 if(k%2>1){
  f.pole(-.198,.099,0,.079,.041,0x51522d,M.GLASS,.045,9)
  f.pole(-.198,.099,.075,.012,.038,0xffeab1,M.GLOW,.037,9)
 }else{
  f.pole(-.193,.106,.003,.017,.033,linen,M.CHROME,.033,8)
  f.pole(-.193,.106,.016,.076,.005,linen,M.CHROME,.005,6)
  f.pole(-.193,.106,.077,.084,.041,0x776053,M.GLASS,.033,9)
 }
 if(!who)return
 if(k%3<1){
  f.pole(0,0,.035,.028,.087,0xe4ba81,M.MATTE,.089,14)
  f.pole(0,0,.062,.004,.047,0xd29738,M.GLAZE,.046,12)
  for(let i=0;i<8;i++)f.ball(r.b(-.046,.046),.068,r.b(-.039,.039),.012,r.pick([0xa24e2c,0x778039]),M.MATTE,.009,.012,5)
 }else if(k%3<2){
  for(let i=0;i<4;i++){
   const q=f.sub(0,0,i*.536)
   q.ball(-.019,.056+i*.012,-.019,.079,i===3?0xdda455:wheat,M.MATTE,.016,.055,9)
   if(i===3)for(let j=0;j<8;j++)q.ball(r.b(-.06,.027),.104,r.b(-.054,.013),.009,0x996030,M.MATTE,.003,.006,5)
  }
 }else{
  for(let i=0;i<2;i++)f.sub(.061-i*.087,.014,-.434).box(0,.056,0,.054,.045,.154,0x855032,M.MATTE)
  for(let i=0;i<10;i++)f.ball(r.b(-.08,.081),.088,r.b(-.078,.062),.016,r.pick([0x719244,0xc84622,0xe4cf88]),M.MATTE,.009,.012,6)
 }
}
export function oakChair(q,l){
 q.pole(0,0,.363,.041,.22,oak,M.MAPLE,.222,13)
 q.pole(0,0,.396,.069,.227,linen,M.FABRIC,.215,l?15:10)
 for(let s of sides){
  const x=.192*s
  q.beam([x,.005,.196],[x*.86,.388,.146],.033,.039,oak,M.MAPLE)
  q.beam([x,.005,-.202],[x,.789,-.178],.033,.038,oak,M.MAPLE)
  if(l)q.pipe([x,.724,-.142],[x,.724,-.126],.013,brass,M.METAL,.012,6)
 }
 const n=l?8:3,p=t=>[.292*sin(t),.773,-.257+.289*(1-cos(t))]
 for(let i=0;i<n;i++)q.beam(p(-.999+i*1.998/n),p(-.999+(i+1)*1.998/n),.153,.031,honey,M.MAPLE)
}
function banquette(q,w,l){
 const n=Math.round(w/1.37)
 q.box(0,.212,.019,w,.288,.536,honey,M.MAPLE)
 q.box(0,.777,-.242,w,.944,.101,honey,M.MAPLE)
 for(let i=0;i<n;i++){
  const dx=w/n,x=dx*(i+.5)-w/2
  q.box(x,.404,.027,dx-.007,.128,.522,navy,M.FABRIC)
  q.box(x,.709,-.157,dx-.012,.483,.139,blue,M.FABRIC)
  if(!l)continue
  for(let j=0;j<7;j++)q.front(x+(j-3)*dx/7,.721,-.083,.017,.428,clay,M.FABRIC)
  for(let s of sides){
   const p=q.sub(x,-.239,s>0?0:pi)
   p.front(0,1.072,.058,dx-.092,.231,linen,M.SIGN,cane())
   p.box(-dx*.5+.026,1.063,.024,.055,.393,.112,honey,M.MAPLE)
   p.box(0,.947,.023,dx,.046,.088,honey,M.MAPLE)
   if(s<0)p.front(0,.587,.056,dx-.093,.567,linen,M.SIGN,cane())
  }
 }
 for(let i=0;i<=n;i++)for(let z of [-.248,.217])q.box((i/n-.5)*(w-.089),.092,z,.047,.18,.049,oak,M.MAPLE)
 for(let s of sides){
  const f=q.sub(s*w*.5,.003,-s*P)
  f.box(0,.813,-.053,.558,.771,.093,honey,M.MAPLE)
  f.front(0,.807,.005,.482,.658,linen,M.SIGN,cane())
 }
}
function olive(f,seed,l){
 const R=rng(seed)
 const bark=0x695444
 f.pole(0,0,.015,.523,.324,clay,M.STONE,.402,14)
 f.pole(0,0,.511,.076,.413,honey,M.STONE,.409,14)
 f.pole(0,0,.573,.011,.388,0x3a2518,M.SOIL,.385,14)
 let last=[0,.536,0]
 for(let next of [[.031,1.06,-.02],[-.048,1.698,.067],[.036,2.129,-.07]]){
  f.pipe(last,next,.064,bark,M.BARK,.049,8);last=next
 }
 const tones=[0x555e36,0x79814f,0x6a764a,0x4b603b,0x66804c]
 for(let i=0;i<14;i++){
  const a=TAU*i*.618,d=R.b(.412,.956),v=R.b(1.71,2.14)
  const p=[d*.44*sin(a),v+R.b(.245,.633),d*.44*cos(a)]
  const q=[d*sin(a),3.322+R.b(-.317,.399)-.37*d,d*cos(a)]
  f.pipe([-.03,v,.011],p,.024,bark,M.BARK,.014,6,false)
  f.pipe(p,q,.015,bark,M.BARK,.009,5,false)
  for(let j=0;j<8;j++){
   const b=[q[0]+R.b(-.253,.219),q[1]+R.b(-.281,.487),q[2]+R.b(-.229,.263)]
   const c=R.pick(tones),size=R.b(.277,.508),turn=R()*TAU
   if(!l&&j%3)continue
   if(l)f.pipe(q,b,.009,bark,M.BARK,.004,4,false)
   for(let k=0;k<(l===2?3:2);k++)
    f.b.spray(f.p(...b),turn+2.275*k,(j%4-2)*.344,size,size*.933,sin(a+j)*.546,c,M.SHRUB,[0,.953,.3],.959,k%2)
  }
 }
}
function column(q,H,l){
 q.pole(0,0,.002,H,.319,linen,M.LIMESTONE,.319,l?27:12)
 q.pole(0,0,.012,H-.742,.346,honey,M.MAPLE,.346,l?32:12)
 for(let h of [.012,H-.746])q.pole(0,0,h,.039,.362,brass,M.METAL,.362,l?27:12)
 if(l)for(let j=0;j<44;j++){
  const a=TAU*j/44
  q.pole(.346*sin(a),.346*cos(a),.049,H-.806,.019,oak,M.MAPLE,.018,6)
 }
}
export function diningRoom(plan,H){
 const tables=[]
 const booth=(x,z,a,w)=>{
  const q=f.sub(x,z,a)
  install(plan,q,banquette,w,w*.5+.623)
  tableBlock(plan,u,q,w,.562)
 }
 // Low, long window table, clear of the direct path from the door.
 booth(9.022,-.729,pi,9.658)
 for(let i=0;i<6;i++)tables.push([5.011+i*1.594,-1.424,0,i%2?.861:1.281,
   [[30,27,29,36],[0,0],[31,25,0,0],[24,21],[0,0,0,0],[29,23]][i],1])
 for(let i=0;i<3;i++){
  const x=4.007+i*6.639
  for(let s of sides){
   booth(x+.824*s,-8.886,-s*P,3.336)
   for(let j=0;j<2;j++){
    const w=1.337,k=i*4+(s+1)+j
    let who=[[23,35,30,27],[24,32,0,0],[0,31,0,25],[25,37,0,0],[35,24,31,25],[28,31,0,0],[0,0,0,0],[0,0,0,0],[35,30,28,31],[21,28,27,23],[25,33,0,0],[0,0,29,25]][k]
    tables.push([x+1.519*s,-8.886+.834*(j?1:-1),-s*P,w,who,-1])
   }
  }
  const g=f.sub(x,-8.886)
  tableBlock(plan,u,g,1.031,3.224)
  install(plan,g,(q,_,l)=>{
   q.box(0,.413,0,1.154,.837,3.198,oak,M.MAPLE)
   for(let s of sides)q.box(0,.937,1.02*s,1.075,.231,1.084,snow,M.STONE)
   olive(q.sub(0,0,0,.43),9851+i,l)
  },i,2.612)
 }
 for(let i=0;i<4;i++){
  const x=4.003+i*5.763
  const q=f.sub(x,-5.058)
  tableBlock(plan,u,q,.68,.68)
  install(plan,q,column,H,.83)
 }
 booth(10.892,-15.246,0,20.442)
 for(let i=0;i<10;i++){
  const who=[[25,28],[0,0,29,22],[32,31,0,0],[0,0],[32,33,28,36],[0,0,0,0],[27,30],[35,27,23,31],[33,25,0,0],[0,0]][i]
  tables.push([1.794+i*2.031,-14.551,0,i%3===0?.879:1.441,who,-1])
 }
 meals(plan,u,tables,{wood:oak,place:oakChair,dish:mezze})
}
