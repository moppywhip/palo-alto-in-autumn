// Two separately built timber dining platforms on Emerson. The northern
// one has a lower canopy, square planters, metal café chairs and string
// lights. Evvia uses undulating cream shade panels under a clear roof.
import {Frame} from './mesh.js'
import {sin,cos,pi,TAU,tint,rng,M} from './palette.js'
import {glass} from './display.js'
import {decks,deckFrame,tubs,heat,sidewalkDining} from './parkletPlan.js'
import {ladder,linenTable,place} from './evviaTable.js'

const oak=0xa3673d,slats=0x824e2c,pine=0x76462a,canvas=0xe5d6ad,chair=0x242524
const lamp=0xffcc7a,black=0x272328,pewter=0x696c68,steel=0xb2b8b9
const plank=M.PLANK,metal=M.METAL,bright=M.CHROME,cloth=M.FABRIC
function heater(t,l){
 t.pole(0,0,.023,.61,.211,pewter,bright,.199,14)
 t.pole(0,0,.606,.15,.198,steel,bright,.066,14)
 t.pole(0,0,.737,1.091,.059,steel,bright,.061,10)
 t.pole(0,0,1.78,.117,.106,black,metal,.144,11)
 t.pole(0,0,1.889,.207,.141,0xeb7754,M.GLOW,.141,14)
 t.pole(0,0,2.097,.036,.174,steel,metal,.182,12)
 t.pole(0,0,2.134,.129,.431,steel,bright,.148,18)
 if(l===2){
  t.front(0,.472,.21,.132,.084,0x151617)
  for(let i=0;i<15;i++){
   const a=i*TAU/15
   t.pole(.142*cos(a),.142*sin(a),1.881,.216,.006,black,metal,.005,4)
  }
  for(let y of [1.921,1.988,2.051])t.pole(0,0,y,.012,.149,black,metal,.148,14,false)
  for(let y of [.067,.141,.336,.579])t.pole(0,0,y,.011,.212,steel,metal,.209,11,false)
 }
}
function olive(t,w,k,l,r){
 const h=k===4?.787:k===1?.691:k===3?.491:.559
 if(k===4){
  t.box(0,h/2,0,w*2,h,.77,0x252825,metal)
  t.box(0,.042,0,w*1.829,.08,.694,black,metal)
  t.flat(0,h+.003,0,w*1.857,.724,0x4e3e30,M.SOIL)
 }else{
  let c=k===1||k===2?0xdbdcdc:0x84684b
  t.pole(0,0,.012,h,w*.654,c,M.STONE,w,11)
  t.pole(0,0,h-.076,.09,w+.013,tint(c,1.071),M.STONE,w+.016,12)
  t.pole(0,0,h+.014,.009,w-.027,0x453322,M.SOIL,w-.024,10)
 }
 const tall=k===1||k===2
 const y=h+(tall?r.b(.839,1.25):k===4?r.b(.348,.662):r.b(.236,.36))
 const spread=tall?.448:k===4?.286:.294
 const bark=0x68533a
 if(tall)t.pipe([.008,h,0],[.019,y,.063],.023,bark,M.BARK,.016,6)
 const n=l===2?(tall?13:8):5
 for(let i=0;i<n;i++){
  const a=r.b(0,TAU),X=cos(a),Z=sin(a),R=r.b(.347,.927)*spread
  const x=X*R,z=Z*R*(k===4?1.325:1)
  const Y=y+spread*r.b(-.279,.883)
  if(l===2)t.pipe([.015,tall?y-.255:h,.051],[x,Y,z],.011,bark,M.BARK,.004,4,false)
  for(let j=0;j<(l===2?6:3);j++){
   const b=a+r.b(-1.283,1.282),H=Y+r.b(-.104,.177)
   const L=r.b(.843,1.187),c=r.pick([0x63704b,0x6a7441,0x818454,0x596339,0x586542])
   t.b.spray(t.p(x+r.b(-.092,.091),H,z+r.b(-.084,.104)),b,r.b(-.649,.782),.327*L,.333*L,r.b(-1.417,1.322),c,M.SHRUB,[.8*X,.6,.8*Z],r.b(.874,1.087),j%2)
  }
 }
}
function screen(q,W,H,l,s){
 q.box(0,.544,0,W-.038,.853,.056,s?0x743c26:slats,plank)
 q.box(0,.104,0,W-.012,.112,.084,pine,plank)
 q.box(0,.981,0,W+.006,.053,.147,oak,plank)
 if(l){
  const n=Math.floor(W/.149)
  for(let j=1;j<n;j++){
   const x=(j/n-.5)*W
   q.box(x,.556,0,.011,.837,.059,0x442b21,plank,3)
  }
  if(s){
   q.box(0,2.171,0,W-.042,.079,.044,oak,plank)
   q.box(0,H-.327,0,W-.014,.377,.014,0xccae88,cloth)
   glass(q,0,W-.104,.987,H-.524,.016,.178)
  }else glass(q,0,W-.102,.998,H-.144,.009,.157)
 }
}
function braces(p,H,s,l,left,right){
 p.box(0,H/2,0,.121,H,.121,s?oak:0xb37a45,plank)
 p.box(0,.093,0,.14,.166,.14,0x51453a,metal)
 if(!l)return
 for(let u of [-1,1]){
  if(left&&u<0||right&&u>0)continue
  p.beam([0,H-.767,0],[.518*u,H-.131,0],.079,.084,oak,plank)
 }
 p.box(0,H-.241,.064,.074,.258,.013,pewter,metal)
 if(l===2)for(let d of [-1,1])for(let a of [.167,.317]){
  p.pipe([0,H-a,d*.058],[0,H-a,d*.083],.012,steel,bright,.012,5)
 }
}
function festoon(f,W,z,H,n,l){
 const p=i=>[W*i/n,H-.164*sin(pi*i/n),z]
 for(let i=1;i<=n;i++){
  f.pipe(p(i-1),p(i),.007,chair,metal,.008,4,false)
  const [x,y,Z]=p(i)
  if(i===n)continue
  if(l===2)f.pole(x,Z,y-.099,.099,.019,chair,metal,.012,5)
  f.ball(x,y-.129,Z,.034,lamp,M.GLOW,.048,.033,5)
 }
}
function sail(f,x,w,D,H){
 const n=11
 const p=(j,z,t)=>{
  const u=j/n
  return f.p(x+w*u,H-.184-.239*sin(pi*u)+.028*sin(pi*u)*z+t,z)
 }
 for(let i=0;i<n;i++){
  f.b.quad(p(i,-.067,0),p(i+1,-.067,0),p(i+1,D,0),p(i,D,0),i%2?0xe9dcb9:canvas,cloth)
  f.b.quad(p(i,-.067,.006),p(i,D,.006),p(i+1,D,.006),p(i+1,-.067,.006),0xeddfbd,cloth)
  f.b.quad(p(i,D,.005),p(i+1,D,.005),p(i+1,D,-.013),p(i,D,-.013),0xb8996e,cloth)
 }
}
function platform(f,k,s,l){
 const W=k.start-k.end,D=k.east-k.west,N=k.bays,V=D-.058
 const H=s?2.858:3.404,postX=i=>.066+(W-.132)*i/N
 const deckTop=s?0x93603c:0x836046
 f.box(W/2,-.083,D/2,W,.166,D,deckTop,plank)
 if(l){
  const n=16
  for(let i=0;i<n;i++)f.flat(W/2,.003+.0005*(i%2),D*(i+.5)/n,W-.03,D/n-.014,tint(deckTop,.936+.131*sin(i*6.709)),plank)
 }
 for(let i=0;i<=N;i++){
  const x=postX(i)
  for(let t of [.016,V])braces(f.sub(x,t),H,s,l,!i,i===N)
  if(i===N)break
  const E=postX(i+1),w=E-x
  screen(f.sub((x+E)/2,V),w,H,l,s)
  if(s&&l)for(let z of [.567,1.593])festoon(f.sub(x,0),w,z,H-.202,6,l)
 }
 for(let [x,a]of [[.066,-pi/2],[W-.066,pi/2]]){
  const t=f.sub(x,(V+.016)*.5,a)
  screen(t,V-.016,H,l,s)
  if(l)t.box(0,1.55,.039,.047,1.094,.026,oak,plank)
  t.box(0,H-.074,.003,V+.088,.128,.112,oak,plank)
 }
 for(let z of [.016,V])f.box(W/2,H-.092,z,W+.014,.171,.113,oak,plank)
 const R=s?13:17,pitch=(W-.124)/R
 for(let i=0;i<=R;i++){
  f.box(.062+i*pitch,H+.091,D/2-.123,.062,.18,D+.583,tint(oak,1.12),plank)
  if(i<R&&!s&&l)sail(f,.087+i*pitch,pitch-.048,D-.136,H)
 }
 // Clear roof assemblies. Paired faces keep glints visible from either
 // side without introducing a second opaque ceiling under the fabric.
 const p=(x,z)=>f.p(x,H+.204+.026*(D-z),z)
 f.b.quad(p(-.016,-.441),p(W+.016,-.441),p(W+.016,D+.071),p(-.016,D+.071),0x340000,78,undefined,[0,0,1,1])
 if(l===2)for(let i=1;i<14;i++){
  const z=.159*i
  f.box(W/2,H+.216+.026*(D-z),z,W-.022,.012,.017,0x9d8f7c,metal)
 }
}
function cafeSeat(q,l){
 q.box(0,.448,0,.427,.058,.413,chair,metal)
 for(let d of [-1,1]){
  const x=.194*d
  q.box(x,.244,.18,.034,.464,.032,chair,metal)
  q.beam([x,.012,-.184],[x,.872,-.242],.028,.028,chair,metal)
  if(l===2)q.box(x,.18,0,.017,.019,.369,chair,metal)
 }
 for(let i=0;i<4;i++)q.box(0,.649+i*.067,-.211-.011*i,.392,.032,.031,chair,metal)
}
export function diningDecks(b,l){
 for(let [s,k]of decks.entries())platform(deckFrame(b,s),k,s,l)
 const r=rng(412420)
 if(!l)return
 for(let [x,z,w,k]of tubs)olive(new Frame(b,x,z,0,.14),w,k,l,r)
 for(let [x,z]of heat)heater(new Frame(b,x,z,0,.149),l)
 sidewalkDining(b,(q,type,i)=>{
  if(type==='patio'){
   q.box(0,.729,0,.779,.044,.702,0x99623d,plank)
   q.pole(0,0,.011,.691,.046,black,metal,.047,6)
   q.pole(0,0,.012,.034,.244,black,metal,.142,6)
   if(l===2){
    for(let j=-2;j<=2;j++)q.flat(0,.753,.139*j,.774,.011,0x60472c,plank)
    for(let s of [-1,1])if(!i||i%2===0){
     q.pole(.181*s,.111*s,.755,.152,.041,0x985c12,bright,.048,9)
     q.pole(.181*s,.111*s,.904,.018,.048,0xffeab4,M.STONE,.05,9)
    }
   }
  }else linenTable(q,.816,.78,.754,l,r)
 },(q,k,type)=>{
  if(type==='patio')cafeSeat(q,l)
  else{
   ladder(q,l)
   place(q,k,.754,'chair',l,r)
  }
 })
}
