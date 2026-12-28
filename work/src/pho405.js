// The 405 front has a cut-back off-white doorway, a low window facing
// the first tables, an exterior picture menu and a pink umbrella.
import {M,TAU,pi,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {wall} from './eastMasonry.js'
import {iron,silver} from './millwork.js'
import {swing} from './doors.js'
import {orchid} from './venetiaCounter.js'
import {menuPho,shore} from './university403Prints.js'
import {phoMeal} from './university403Food.js'
import {phoFrame,phoOpen,phoW,phoDoor,handout,umbrellas,phoCanopy,phoService,phoRight,phoLeft,phoTables,menuBowl,quick} from './university403Plan.js'

const stucco=M.STUCCO,wood=M.PLANK,metal=M.METAL,limestone=M.LIMESTONE
const cream=0xf2e5ce,ink=0x342621,mahogany=0x7c4b33,pale=0xf9f0db
const black=0x302828,red=0xb8381b,walnut=0x5e3724,roasted=0xb28154
const crimson=0xb22f46,cane=0xc8965a
const w=5.375,opening=2.971

function shade(q,l){
 const palm=0x583429,top=2.427,k=.928
 q.pole(0,0,.02,top+.068,.022,palm,wood,.018,8)
 q.pole(0,0,0,.032,.174,iron,metal,.161,9)
 q.pole(0,0,top+.015,.097,.055,palm,wood,.033,8)
 const n=8,a=i=>i*TAU/n+.137,point=(i,t,d=0)=>q.p(k*t*cos(a(i)),top-t*(.122+t*.154)+d,k*t*sin(a(i)))
 for(let i=0;i<n;i++){
  const c=tint(crimson,i%2?.978:1.071)
  const C=point(i,0),A=point(i,.566),B=point(i+1,.566),L=point(i,1),R=point(i+1,1)
  q.b.tri(C,B,A,c,M.FABRIC)
  q.b.quad(A,B,R,L,c,M.FABRIC)
  q.b.quad(A,point(i,.566,-.01),point(i+1,.566,-.01),B,tint(c,.722),M.FABRIC)
  q.b.quad(L,point(i,1,-.029),point(i+1,1,-.029),R,tint(c,.721),M.FABRIC)
  if(l===2){
   q.b.tube(point(i,1,-.013),point(i,.566,-.011),.009,.01,palm,metal,5)
   q.b.tube(q.p(0,1.985,0),point(i,.566,-.017),.011,.008,silver,metal,4)
  }
 }
}

function front(f,l){
 const white=0xfcf3e3,y=3.934
 wall(f,0,w,opening,6.051,cream)
 f.box(w/2,2.994,-.457,w,.087,.982,cream,stucco)
 for(let [a,b,depth]of [[0,.202,.995],[1.499,1.907,1.109],[4.436,w,.304]])
  f.box((a+b)/2,1.43,-depth*.5,b-a,3.132,depth,cream,stucco,31)
 const t=phoDoor(f)
 swing(t,l,null,phoW,phoOpen,0xf3ead6,0x787366,1)
 glazing(t,0,1.319,phoOpen+.073,opening-.036,1,cream,l,0,0,.071,.528)
 t.box(0,2.788,-.056,1.342,.44,.017,0x453938,metal)
 sign(t,0,2.763,.032,.487,.178,'405',white,'Sans',560,8)
 f.box(3.186,.277,-.119,2.591,.686,.239,0x70503b,wood)
 f.box(3.169,.618,-.047,2.65,.095,.441,0x835634,wood)
 if(l===2){
  for(let i=0;i<23;i++)
   f.box(1.948+.11*i,.249,.005,.099,.605,.026,tint(0x97664a,.898+.07*cos(i)),wood,13)
 }
 for(let s of [-1,1]){
  let p=f.sub(3.171+1.253*s,0)
  p.box(0,1.785,-.137,.113,2.352,.249,cream,stucco)
  const q=p.sub(-s*.142,-.06,pi/2)
  for(let j=0;j<2;j++){
   let a=q.sub(0,.081*j*s,(j?1:-1)*.123*s)
   glazing(a,0,.521,.691,2.925,1,white,l,0,0,.037,.265)
   if(l===2)for(let y of [1.004,1.818,2.664])a.pole(0,0,y,.094,.016,silver,metal,.014,6)
  }
 }
 f.box(3.133,2.929,-.038,2.736,.097,.121,white,metal)
 f.box(3.138,2.903,.019,2.693,.039,.06,0x634339,metal)
 // Channel letters have a wide dark return. The frame is visible
 // from Waverley against the lighter 405 parapet.
 f.box(3.034,y-.058,.089,3.795,.097,.132,0x4e453e,metal)
 for(let x of [1.337,2.786,4.459])f.box(x,y-.061,.091,.155,.334,.196,ink,metal)
 for(let i=0;i<4;i++)sign(f,3.119+.009*(3-i),y-.011*(3-i),.194+.027*i,
  3.778,.718,'PHỞ BÁNH MÌ',i<3?0x332329:0xffffff,'Narrow',820,2,false,true)
 f.disk(.681,y,.096,.384,.381,ink,0,30)
 f.disk(.681,y,.106,.337,.333,0xefd0ad,metal,30)
 f.disk(.681,y,.116,.317,.313,ink,0,30)
 sign(f,.681,y+.079,.132,.439,.142,'PHỞ',white,'Sans',800)
 sign(f,.681,y-.076,.132,.463,.106,'BÁNH MÌ',cream,'Sans',700,2)
 if(!l)return
 f.box(.832,2.921,-.509,.273,.061,.132,black,metal)
 f.pole(.901,-.497,2.813,.119,.066,0x2e2420,metal,.054,8)
 f.pole(.901,-.497,2.801,.013,.059,0xffdf98,M.GLOW,.053,9)
 for(let x of [1.913,3.419,4.611]){
  const q=f.sub(x,.004,0,3.532)
  q.pipe([0,0,0],[0,.071,.261],.018,iron,metal)
  q.pipe([0,.038,.237],[0,.067,.179],.064,black,metal,.054,8)
  q.pipe([0,.038,.256],[0,.067,.264],.051,pale,M.GLOW,.052,7)
 }
 const frame=f.sub(4.891,.007)
 frame.box(0,1.814,.029,.823,2.264,.063,0x442520,metal)
 sign(frame,0,1.803,.064,.801,2.197,menuPho(-1))
 const v=handout(f)
 v.beam([0,.015,.193],[0,.917,0],.05,.557,0x744736,wood)
 v.beam([0,.015,-.181],[0,.895,-.015],.038,.489,walnut,wood)
 v.b.quad(v.p(-.249,.051,.215),v.p(.249,.051,.215),v.p(.249,.876,.041),
  v.p(-.249,.876,.041),0xffffff,M.SIGN,[0,.205,.979],menuPho(-1))
 f.box(1.597,.612,.053,.151,.943,.163,0x946541,metal)
 f.pole(1.591,.072,1.063,.127,.134,0xb18251,metal,.116,9)
}

function chair(f,l,bistro=false){
 const c=bistro?0x60442b:walnut
 f.pole(0,0,.413,.049,.208,c,wood,.226,12)
 f.pole(0,0,.454,.023,.207,bistro?cane:black,bistro?M.FABRIC:M.MATTE,.201,14)
 for(let s of [-1,1]){
  const x=s*.155
  f.beam([x,.023,.172],[x,.422,.12],.03,.026,c,wood)
  f.beam([x,.011,-.165],[x,.876,-.216],.034,.03,c,wood)
  if(l===2){
   f.beam([x,.691,-.204],[-x,.425,-.16],.028,.021,c,wood)
   f.beam([x,.681,-.208],[-x,.869,-.215],.023,.019,c,wood)
   f.box(x,.196,.005,.024,.032,.302,c,wood)
  }
 }
 f.box(0,.841,-.211,.394,.073,.028,c,wood)
 f.box(0,.886,-.206,.433,.031,.034,mahogany,wood)
 if(l===2)for(let i=-3;i<=3;i++){
  const x=i*.046,d=Math.sqrt(.187**2-x*x)
  f.flat(x,.478,0,.009,d*2,bistro?0x9f6c46:0x41281e,wood)
 }
}
function seasoning(p,l){
 // Rectangular wood caddy with spoons, serviettes, soy and pairs of
 // chopsticks. The squeeze bottle sits just outside the box.
 p.box(0,.052,0,.228,.102,.126,roasted,wood)
 p.box(0,.104,0,.209,.008,.113,0x39251e,wood)
 p.pole(.163,0,0,.148,.041,red,M.MATTE,.039,9)
 p.pole(.163,0,.146,.034,.043,0x2e704a,metal,.022,9)
 p.pole(.163,0,.18,.044,.017,0x609d46,metal,.006,7)
 if(l!==2)return
 for(let i=0;i<5;i++)p.box(.066,.14+.017*sin(i),.017*(i-2),.069,.087,.013,white,M.FABRIC)
 for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
  const x=i*.011-.072,z=.012*j
  p.pipe([x,.088,z],[.029*i-.067,.241+.02*cos(i),.047*(j-.654)],.004,0x3b2116,wood,.005,5)
 }
 p.pole(-.013,0,.106,.072,.034,soy,metal,.027,7)
 p.pole(-.013,0,.178,.031,.03,iron,metal,.03,7)
 p.box(.124,.076,0,.005,.085,.055,0xefe8d1,M.FABRIC)
}
function pedestal(f,l,n,street=false){
 let w=n*.721
 f.box(0,menuBowl-.029,0,w,.064,.811,street?0xc3aea0:mahogany,street?M.TERRAZZO:wood)
 f.box(0,.703,0,w-.054,.063,.769,0x523626,wood,15)
 for(let s of n>1?[-1,1]:[0]){
  let x=.391*s
  f.pole(x,0,.002,.042,.283,0x282525,metal,.249,l===2?12:7)
  f.pole(x,0,.044,.612,.048,black,metal,.049,7)
  f.pole(x,0,.656,.063,.087,iron,metal,.164,8)
 }
 if(!street&&l===2)for(let a of [-.384,.384])f.box(0,menuBowl-.04,a,w,.021,.02,0x42342f,wood,3)
}
const soy=0x31251f,white=0xf5ede0
// Last two-top is out at the tree well near the optician’s left arch.
export function sideTable(q,l){
 pedestal(q,l,1,true)
 for(let s of [-1,1])chair(q.sub(s*.565,s*.023,s*pi/2-.071),l,true)
 seasoning(q.sub(-.162,-.206,.209,menuBowl+.003),l)
}
function curb(f,l){
 const p=f.sub(0,0,0,-.018)
 for(let [i,[x,z]]of umbrellas.entries()){
  const q=p.sub(x,z-.299)
  pedestal(q,l,1,true)
  chair(q.sub(.038,.491,pi+.063*cos(i)),l,true)
  if(i===0)seasoning(q.sub(-.124,-.217,.1,menuBowl+.003),l)
  if(i===1)q.pole(.217,-.211,menuBowl+.004,.131,.047,0x74432e,wood,.065,7)
  if(i===2){
   const r=q.sub(.147,-.199,.057,menuBowl+.003)
   r.box(0,.115,0,.225,.258,.038,0x312624,wood)
   sign(r,0,.124,.023,.211,.217,menuPho(1))
  }
 }
 shade(p.sub(...phoCanopy),l)
}
function dining(f,l){
 // A dark seat wraps up the long wall after the first window.
 for(let [i,d]of phoRight.entries()){
  const q=f.sub(4.711,-d,pi/2)
  let w=i===0?2.103:i>2?2.115:2.156
  q.box(0,.202,0,w,.391,.548,0x643923,wood,31)
  q.box(0,.432,.021,w-.013,.084,.523,0x352420,M.FABRIC,31)
  q.box(0,.706,-.243,w,.566,.101,black,M.FABRIC)
  if(l===2){
   q.box(0,.867,-.182,w-.061,.004,.009,0xa26f4d,wood)
   for(let i=-2;i<=2;i++)q.box(i*.403,.714,-.188,.008,.533,.006,0x161614,M.FABRIC,1)
  }
 }
 if(!l)return
 phoTables(f.b,(q,n,t,i)=>{
  pedestal(q,l,n)
  const p=q.sub(n===2?.622:-.277,-.027,pi/2,menuBowl+.004)
  seasoning(p,l)
 },(q,c,style,i)=>{
  if(style!=='banquette')chair(q,l)
  phoMeal(q,l,c,i)
 })
 curb(f,l)
}
function pendant(p,l){
 p.pole(0,0,.261,.626,.01,black,metal,.021,5)
 p.pole(0,0,.203,.106,.051,0x886348,metal,.047,7)
 p.ball(0,.097,0,.059,0xffbe67,M.GLOW,.091,.059,8)
 if(l!==2)return
 // Open black wire cages with an amber pear bulb under the brass cap.
 for(let j=0;j<12;j++){
  const q=p.sub(0,0,j*TAU/12)
  q.pipe([.034,.248,0],[.123,.126,0],.004,iron,metal,.004,4)
  q.pipe([.123,.126,0],[.093,-.008,0],.004,iron,metal,.004,4)
  q.pipe([.093,-.008,0],[.081,-.008,.0465],.004,iron,metal,.004,4)
 }
}
function paint(f,l){
 const D=16.935
 f.flat(w/2,.001,-D*.5,w-.088,D,0x8c6549,M.MAPLE)
 f.box(w/2,3.103,-D*.5,w-.072,.141,D,0xe0d1ba,stucco,32)
 f.box(w/2,1.554,-D+.062,w,3.187,.217,0x5a4234,stucco)
 for(let i of [0,1]){
  const q=f.sub(i?w-.012:.021,i?-D:0,i?pi/2:-pi/2)
  q.box(D/2,1.513,0,D,3.1,.18,0xf3d8b8,stucco,17)
  q.box(D/2,.433,.122,D-.133,.823,.083,0x80503a,wood,1)
  q.box(D/2,.867,.123,D-.141,.059,.128,0x5e392b,wood)
  q.box(D/2,.089,.152,D-.112,.135,.092,0x392720,wood)
  if(l)for(let j=0;j<71;j++)
   q.box(.604+j*.219,.439,.168,.017,.721,.022,tint(mahogany,.706+.107*sin(j)),wood,1)
 }
 if(!l)return
 for(let [i,d]of phoLeft.entries()){
  const t=f.sub(.135,-d,-pi/2)
  t.box(0,1.765,0,.959,1.331,.055,0x5d3d2a,wood)
  t.front(0,1.767,.033,.887,1.261,0xe6dfca,stucco)
  sign(t,0,1.787,.037,.803,1.102,shore(i))
 }
 f.box(5.149,1.797,-5.974,.227,1.837,11.826,0x825037,wood)
 for(let [i,d]of phoRight.entries()){
  const q=f.sub(5.048,-d,pi/2)
  const r=rng(405+i)
  q.box(0,1.867,0,1.936,1.689,.062,0x403b30,wood)
  if(l===2)for(let j=0;j<14;j++)q.box(.136*(j-6.5),1.869,.044,.083,1.643,.038,tint(roasted,r.b(.84,1.097)),wood,13)
 }
 for(let d of phoLeft)pendant(f.sub(.893,-d,0,2.277),l)
 for(let d of phoRight)pendant(f.sub(3.899,-d,0,2.184),l)
 pendant(f.sub(2.628,-.967,0,2.375),l)
 for(let x of [1.99,3.016]){
  f.box(x,2.995,-7.326,.057,.066,12.479,black,metal)
  for(let d of [1.846,3.868,6.019,8.122,10.368,13.164]){
   f.pole(x,-d,2.816,.164,.058,iron,metal,.063,9)
   f.pole(x,-d,2.806,.013,.049,0xffdec6,M.GLOW,.05,8)
  }
 }
 if(l===2){
  const r=rng(405)
  for(let i=0;i<22;i++){
   const x=.224+i*.233
   f.flat(x,.002,-7.445,.004,14.841,0x563c2f)
   for(let j=0;j<5;j++)f.flat(x+.116,.0024,-1.929-2.621*j+r.b(-.74,.76),.227,.002,0x735539)
  }
 }
}

function spigot(q,l){
 q.pole(0,0,.012,.029,.125,silver,metal,.126,11)
 q.pole(0,0,.041,.097,.109,0x383332,metal,.114,11)
 q.pole(0,0,.131,.292,.111,0xb3b1a4,M.CHROME,.12,14)
 q.pole(0,0,.421,.045,.122,black,metal,.118,12)
 q.pole(0,0,.463,.067,.021,0x4d4946,metal,.029,7)
 q.box(0,.193,.118,.042,.078,.097,black,metal)
 if(l===2){
  q.pole(0,.145,.108,.059,.021,silver,metal,.017,7)
  q.box(.004,.251,.142,.126,.047,.046,ink,metal)
  q.front(0,.327,.115,.101,.066,0xb64024)
  sign(q,0,.328,.118,.085,.052,'HOT',pale,'Narrow',860,3)
 }
}
function stock(q,l){
 // Produce crates below the wine rack.
 for(let i=0;i<2;i++){
  const p=q.sub(0,0,0,i*.283)
  p.box(0,.074,0,.632,.155,.395,0x9e704a,wood)
  for(let y of [.057,.135,.214])p.box(0,y,.186,.656,.056,.067,0xd7995d,wood)
  for(let s of [-1,1])p.box(.308*s,.103,0,.041,.236,.387,0xbe925d,wood)
  if(l===2)for(let j=-2;j<=2;j++){
   let x=j*.101
   p.ball(x,.211,.064,.055,i?0xf59121:0x7c862e,ceramic,.052,.055,5)
   if(j%2===0)p.ball(x-.018,.211,-.051,.053,i?0xd67923:0x918937,ceramic,.056,.059,5)
  }
 }
}
const ceramic=M.STONE
function counter(f,l){
 const top=1.092,D=phoService-.031
 f.box(w/2,.542,-D,w-.19,1.069,.728,0x68645d,limestone)
 f.box(w/2,top-.048,-D,w-.184,.096,.877,0x898681,M.TERRAZZO)
 f.box(w/2,.07,-D+.361,w-.363,.138,.073,0x38342d,metal)
 f.box(w/2,.839,-16.4,w-.154,1.657,.916,0x493126,wood)
 f.box(w/2,2.091,-16.581,w-.137,1.627,.414,0x33271f,wood)
 f.box(w/2,2.85,-16.381,w-.127,.099,.396,mahogany,wood)
 if(!l)return
 const card=f.sub(2.07,-12.966,-.127,top)
 card.box(0,.021,0,.371,.036,.172,0x765032,wood)
 card.box(0,.206,0,.247,.356,.021,ink,wood)
 sign(card,0,.305,.013,.195,.067,'ORDER',white,'Narrow',622,3)
 sign(card,0,.213,.013,.172,.057,'HERE',white,'Narrow',745,3)
 sign(card,0,.114,.013,.151,.045,'→',white,'Sans',721)
 const c=f.sub(3.169,-12.908)
 c.box(0,1.293,0,.049,.352,.038,iron,metal)
 c.box(0,1.436,-.012,.396,.283,.073,0x333337,metal)
 c.front(0,1.438,.029,.353,.251,0x928378,M.GLOW)
 sign(c,0,1.442,.034,.341,.232,menuPho(1))
 c.box(.013,1.112,.004,.251,.041,.168,iron,metal)
 c.box(.251,1.146,.101,.137,.072,.185,black,metal)
 c.flat(.254,1.188,.107,.108,.103,0xb9aea2,M.GLOW)
 for(let i=0;i<3;i++){
  let q=f.sub(1.143+i*1.541,-13.483,0,2.574)
  q.box(0,0,0,1.376,.803,.069,0x2c2a28,metal)
  sign(q,0,.013,.038,1.323,.802,menuPho(i),0xffead1,'Narrow',740,3,true)
  q.pole(0,0,.401,.074,.029,iron,metal,.029,7)
  q.pipe([-.266,.389,0],[.285,.389,0],.017,iron,metal,.019,6)
 }
 for(let j=0;j<2;j++)spigot(f.sub(.825+.276*j,-13.113,0,top),l)
 for(let j=0;j<3;j++){
  const q=f.sub(1.344+.142*j,-13.039,0,top)
  q.pole(0,0,0,.174+.044*j,.037,white,ceramic,.058,9)
  if(l===2)for(let i=0;i<6+j*3;i++)
   q.pole(0,0,.107+i*.013,.004,.058,0xaaa39b,metal,.059,10,false)
 }
 // A blooming orchid and a small card holder on the grey counter.
 orchid(f.sub(4.186,-13.203,-1.469,top),l)
 for(let j=0;j<3;j++){
  const q=f.sub(4.733+.113*j,-12.988,-.13+j*.071,top)
  q.box(0,.126,0,.111,.251,.226,0xb58b57,wood)
  for(let s of [-1,1])q.box(0,.261,.088*s,.103,.061,.043,0xcca87a,wood)
  q.box(0,.315,0,.074,.027,.157,0xb9965d,wood)
  q.box(0,.163,.117,.073,.112,.007,white,stucco)
 }
 for(let y of [1.717,2.168,2.667]){
  f.box(w/2,y,-16.286,w-.292,.057,.385,roasted,wood)
  f.box(w/2,y-.031,-16.217,w-.436,.017,.031,0xffe5c5,M.GLOW)
 }
 const r=rng(141)
 for(let i=0;i<36;i++){
  let x=.358+i*.134,y=i%2?1.747:2.201
  const p=f.sub(x,-16.217,-.416+r.b(-.167,.426),y)
  if(i>=25)continue
  const k=r.pick([0x33402a,0x421916,0x241b11])
  const h=r.b(.19,.24)
  p.pole(0,0,0,h,.054,k,M.GLAZE,.061,7)
  p.pole(0,0,h,.039,.061,k,M.GLAZE,.024,7)
  p.pole(0,0,h+.037,.094,.023,k,M.GLAZE,.021,7)
  if(l===2){
   p.pole(0,0,h+.107,.041,.025,i%2?0xa95b2a:0x714235,metal,.025,7)
   p.pole(0,0,.053,.115,.062,i%4?cream:0xb45532,ceramic,.065,7,false)
  }
 }
 stock(f.sub(4.488,-15.597),l)
 if(l===2)for(let j=0;j<3;j++){
  const q=f.sub(3.881+j*.276,j%2?-16.212:-16.185,0,1.73)
  for(let i=0;i<6;i++)q.pole(0,0,.041*i,.102,.072,white,ceramic,.126,10)
 }
 const k=quick(f)
 k.box(0,.434,0,.777,.864,.593,black,metal)
 k.box(0,.843,0,.827,.069,.638,0xc4ae8b,limestone)
 seasoning(k.sub(-.049,.109,.07,.878),l)
 for(let j=0;j<4;j++){
  const u=k.sub(.201,.117,0,.874)
  u.pole(0,0,.026*j,.056,.044,white,ceramic,.072,9)
 }
}

export function pho405(b,l){
 const f=phoFrame(b)
 front(f,l)
 paint(f,l)
 dining(f,l)
 counter(f,l)
}
