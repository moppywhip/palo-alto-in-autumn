// Mesquite grill, open prep counter, wood oven and copper cookware at
// Evvia. All the heat, hanging pans and serving pieces are three-dimensional.
import {pi,TAU,sin,cos,abs,rng,tint,M} from './palette.js'
import {tablet} from './display.js'
import {partition} from './evviaPlan.js'
import {bouquet} from './evviaTable.js'

const nut=0x562d1c,cedar=0x7b4025,oak=0x9e5b31,honey=0xce8b4d
const copper=0xbf692f,mellow=0x975030,brass=0xe6a966,plaster=0xe0ae72
const pewter=0x858079,silver=0xbfb8a6,porcelain=0xeee1be,charcoal=0x231e20
const wood=M.PLANK,steel=M.METAL,chrome=M.CHROME,stone=M.STONE,stucco=M.STUCCO
function cask(f,l,i){
 const staves=i%2?0xa16a38:0x93562e
 for(let s of [-1,1])f.pipe([0,0,.056],[0,0,s*.387],.341,staves,wood,.293,15)
 f.pipe([0,0,.36],[0,0,.398],.279,honey,wood,.284,15)
 for(let [z,r]of [[-.326,.314],[-.125,.331],[.209,.338],[.358,.312]]){
  f.pipe([0,0,z-.024],[0,0,z+.024],r,pewter,steel,r,16,false)
 }
 if(l===2){
  for(let j=-2;j<3;j++){
   const a=.09*j,b=Math.sqrt(.269**2-a*a)
   f.front(a,0,.401,.005,2*b,staves,wood)
  }
  f.disk(.029,-.213,.4,.014,.014,nut,wood,7)
 }
 for(let d of [-1,1])f.box(.235*d,-.276,.006,.108,.191,.695,cedar,wood)
}
function brassPlate(f,w,c,l){
 f.disk(0,0,0,w,w,c,chrome,14)
 f.disk(0,0,.015,w*.746,w*.746,tint(c,.856),chrome,14)
 f.ring(0,0,.023,w*.882,w*.882,.014,tint(c,1.212),steel,16,0,TAU)
 if(l===2)for(let i=0;i<16;i++){
  const a=i*TAU/16
  f.disk(.82*w*cos(a),.82*w*sin(a),.026,.005,.005,tint(c,1.213),steel,5)
 }
}
function ceramic(f,k,l){
 const navy=0x284373,X=k%2?.121:.176,R=k%2?.131:.103
 f.disk(0,0,0,X,R,porcelain,stone,16)
 f.ring(0,0,.003,X*.858,R*.858,.011,navy,stone,16,0,TAU)
 if(l===2){
  for(let i=0;i<11;i++){
   const a=i*TAU/11
   f.disk(X*.657*cos(a),R*.653*sin(a),.008,.012,.009,i%2?navy:0x687d87,stone,6)
  }
  f.disk(0,0,.005,X*.446,R*.444,0x94acaf,stone,10)
  f.disk(-.01,0,.007,.039,.024,porcelain,stone,9)
 }
}
function stack(q,n,l){
 if(!l)return
 if(l===1){q.pole(0,0,0,.026*n,.129,porcelain,stone,.143,8);return}
 for(let i=0;i<n;i++){
  q.pole(.003*cos(i),0,.022*i,.028,.103,i%2?porcelain:0xded7c2,stone,.138,10)
 }
 q.pole(0,0,.022*n+.005,.005,.126,0x2e4970,stone,.13,11)
 q.pole(0,0,.022*n+.009,.003,.117,porcelain,stone,.119,11)
}
function pan(f,l,i){
 const c=[copper,mellow,brass,0x955630,0xb15228,0x853f1c][i%6]
 const y=i%2?.456:.323,R=(i%4===2?.119:i%3===0?.147:.164)
 f.pole(0,0,-.167,.155,.012,pewter,chrome,.012,5)
 f.ring(0,-.153,.006,.037,.041,.013,pewter,steel,8,pi,2*pi)
 f.pipe([0,-.176,0],[0,-y+.044,0],.018,c,steel,.014,6)
 if(i%4===2){
  f.pipe([0,-.16,.011],[0,-.249,.043],.009,pewter,steel)
  f.pole(0,0,-.259,.126,R*.966,c,chrome,R,10)
  f.pole(0,0,-.149,.021,R+.011,tint(c,1.211),steel,R+.016,11)
  for(let s of [-1,1])f.box(s*R,-.201,0,.091,.023,.049,pewter,chrome)
 }else{
  const t=f.sub(0,0,0,-y)
  t.pipe([0,0,-.061],[0,0,.049],R,c,chrome,R*.846,15)
  t.pipe([0,0,.041],[0,0,.058],R*.79,tint(c,.941),steel,R*.72,14)
  if(l===2){
   t.ring(0,0,.06,R*.729,R*.729,.006,tint(c,1.243),chrome,15,0,TAU)
   t.pipe([0,0,-.076],[0,0,-.058],R*.843,tint(c,.677),steel,R,13)
   t.disk(0,R+.025,.027,.019,.018,brass,chrome,8)
   if(i%2===0)t.ring(0,-R,.006,.064,.058,.014,brass,chrome,10,pi,TAU)
  }
 }
}
function braid(f,l,k){
 f.pole(0,0,-.468,.46,.01,0x786b41,wood,.007,4)
 const r=rng(k*37)
 for(let i=0;i<11;i++){
  const t=f.sub(.033*cos(i*2.4),.036*sin(i*2.4),i*.871,-.16-.034*i)
  t.ball(0,0,0,.032,r.pick([0xf7deb7,0xe2bf91,porcelain]),stone,.036,.03,5)
  if(l===2)t.pipe([0,.013,0],[-.017,.056,.013],.013,porcelain,stone,.005,5)
 }
}
function oliveOil(t,l){
 for(let i=0;i<3;i++){
  const p=t.sub(.071*cos(i*2.27),.067*sin(i*2.27))
  p.pole(0,0,0,.206,.051,0x3f4718,chrome,.05,8)
  p.pole(0,0,.206,.053,.05,0x61611a,chrome,.016,7)
  p.pole(0,0,.251,.074,.019,0x454a1d,chrome,.016,7)
  p.pole(0,0,.321,.026,.018,pewter,chrome,.014,6)
  if(l===2)p.pipe([0,.337,0],[.029,.393,0],.008,silver,chrome,.006,5)
 }
}
function bread(t,l){
 t.pole(0,0,0,.226,.128,copper,steel,.16,12)
 t.pole(0,0,.213,.028,.174,tint(copper,1.293),chrome,.17,12)
 for(let i=-2;i<=2;i++){
  const f=t.sub(.044*i,.083*sin(i*3.62),i*.114)
  f.pipe([0,.183,0],[.058*i,.463+.064*cos(i),.036],.043,0xcf893d,stone,.057,7)
  if(l===2)for(let j=-1;j<=1;j++)f.pipe([.03*i-.026,.351+j*.052,.065],[.032*i+.036,.371+j*.052,.08],.009,0xeec080,stone,.014,4)
 }
}
function hearth(f,w,l,fire){
 f.box(0,.868,.031,w,1.736,.082,0x2e221d,M.BRICK)
 if(!l)return
 for(let j=-1;j<2;j++){
  const p=f.sub(j*.26,.197,j*-.19,.197)
  p.pipe([-.171,.027,.052],[.196,.033,-.052],.068,0x2d221e,M.BARK,.071,7)
  p.pipe([-.211,-.061,-.026],[.156,-.061,.058],.076,fire?0x9e3f19:0x282324,M.BARK,.079,8)
 }
 if(fire){
  const r=rng(521)
  f.box(0,.087,.187,w*.889,.097,.233,0xf35415,M.GLOW)
  for(let i=0;i<11;i++){
   const v=f.sub((i-5)*w/13,.211+r.b(-.051,.134),r.b(-.57,.343))
   const H=r.b(.201,.519),c=r.pick([0xea591e,0xf49022,0xffb132])
   v.pipe([0,.086,0],[r.b(-.041,.048),H+.074,-.078],.055,c,M.GLOW,.004,5,false)
   v.pipe([0,.083,.027],[0,H*.747,.002],.038,0xffbc41,M.GLOW,.004,4,false)
  }
 }
 for(let j=-5;j<=5;j++)f.pipe([j*w/12,.144,.194],[j*w/12,.216,.417],.012,iron,steel,.012,5)
 f.box(0,.187,.396,w-.074,.059,.049,charcoal,steel)
}
const iron=0x443933
function cooking(f,l,r){
 // Inward-facing service wall. The grill and bread oven flank the
 // galvanized preparation shelves behind the copper pans.
 const q=f.sub(-7.31,-7.984,-pi/2)
 q.box(0,2.653,.191,5.654,1.604,.419,plaster,stucco)
 q.box(0,1.983,.357,5.552,2.037,.204,0x643e2f,M.BRICK)
 q.box(0,.454,.418,5.601,.908,.88,pewter,steel)
 q.box(0,.917,.464,5.668,.075,.954,silver,chrome)
 q.box(0,2.395,.74,5.644,.176,.433,oak,wood)
 q.beam([0,2.414,.939],[0,3.411,.418],.257,5.628,plaster,stucco)
 const grill=q.sub(-1.562,.38)
 for(let d of [-1,1])grill.box(.922*d,1.442,.352,.197,1.106,.56,0xb77948,M.BRICK)
 const g=grill.sub(0,.187,0,.728)
 hearth(g,1.692,l,true)
 grill.box(0,1.861,.409,1.971,.288,.546,0x2a2521,M.BRICK)
 for(let i=0;i<14;i++){
  const x=(i-6.5)*.117
  grill.box(x,.989,.48,.018,.019,.523,charcoal,steel)
  if(i%3===0&&l===2)grill.ball(x,1.013,.45,.079,0x98512b,M.STONE,.034,.118,5)
 }
 grill.box(0,.872,.551,1.798,.143,.248,0x3b3631,steel)
 if(l)for(let j=-3;j<=3;j++)grill.pipe([.213*j,.884,.67],[.213*j,.884,.735],.034,iron,steel,.029,6)
 const oven=q.sub(.648,.657)
 oven.box(0,1.348,0,1.374,.806,.701,0xc18a57,stucco)
 oven.ball(0,1.67,0,.694,0xcc9566,stucco,.411,.469,12)
 oven.arch(0,1.227,.352,.861,.428,charcoal,M.MATTE,13)
 oven.ring(0,1.247,.357,.431,.417,.074,0xdfb480,stone,15)
 oven.box(0,1.208,.327,1.461,.067,.437,0x8f775d,stone)
 oven.box(0,1.29,.369,.72,.048,.029,0xea6533,M.GLOW)
 const work=q.sub(2.084,.521)
 work.front(0,1.666,.089,1.302,1.383,0x8e968d,M.TILE)
 for(let j of [0,1,2]){
  const y=1.104+.374*j
  work.box(0,y,.308,1.396,.044,.431,silver,steel)
  if(!l)continue
  for(let k=-2;k<=2;k++){
   const t=work.sub(k*.237,.334,0,y+.029)
   if((j+k)%2)t.box(0,.091,0,.157,.181,.137,r.pick([0x8f9f75,porcelain,0xd29841]),M.MATTE)
   else t.pole(0,0,0,r.b(.129,.212),.064,silver,chrome,.066,8)
  }
 }
}
function pass(f,l,r){
 const x=partition.x,MID=7.921
 const q=f.sub(-4.366,-MID,-pi/2),w=5.397
 q.box(0,.504,0,w,1.01,.772,nut,wood)
 if(l)for(let j=-6;j<=6;j++){
  const t=q.sub(j*.401,.391)
  t.box(0,.561,0,.381,.831,.043,tint(cedar,r.b(.931,1.136)),wood)
  t.box(0,.552,.024,.321,.725,.032,nut,wood)
 }
 q.box(0,1.023,0,w+.139,.096,.917,0xb7a58d,stone)
 q.box(0,1.077,0,w+.142,.039,.925,0xd3c1a1,stone)
 q.box(0,2.733,.153,w+.238,.093,.103,charcoal,steel)
 for(let j of [-2,-1,0,1,2])q.pole(j*1.311,.157,2.732,.697,.017,charcoal,steel)
 if(!l)return
 for(let j=0;j<13;j++){
  const k=q.sub((j-6)*.401,.148,r.b(-.718,.576),2.702)
  if(j===2||j===9)braid(k,l,j)
  else pan(k,l,j)
 }
 for(let x of [-2.314,-1.92,1.694,2.089])stack(q.sub(x,.157,0,1.097),r.pick([4,5,7,9]),l)
 bread(q.sub(-1.233,.103,0,1.098),l)
 oliveOil(q.sub(1.129,.116,0,1.098),l)
 q.box(0,1.117,-.091,1.089,.039,.528,0xc29051,wood)
 q.box(.323,1.158,.027,.197,.04,.069,silver,steel)
 q.box(.492,1.16,.029,.163,.041,.044,nut,wood)
 for(let i=-4;i<=4;i++){
  const p=q.sub(.053*i-.128,.099*sin(i*2.3)-.087,.172*i)
  p.ball(0,1.159,0,.049,r.pick([0xd09137,0xc08837,0xd4ad69]),stone,.042,.069,5)
 }
 const p=f.sub(x,-MID,-pi/2)
 for(let a of [-1.829,.496,2.382]){
  const lamp=p.sub(a,.025)
  lamp.pole(0,0,1.203,.277,.017,brass,chrome,.017,6)
  lamp.pole(0,0,1.465,.119,.157,0xffbb51,M.GLOW,.054,11)
  lamp.pole(0,0,1.45,.021,.16,mellow,steel,.16,12)
 }
 for(let i=-6;i<=5;i++){
  const u=-.973+i*.573
  if(abs(u+.806)<.235||abs(u+.179)<.231||abs(u-1.116)<.239)continue
  if([-1.829,.496,2.382].some(a=>abs(a-u)<.245))continue
  const t=p.sub(u,0,0,1.203)
  t.pole(0,0,0,.217,.081,0x252525,steel,.117,9)
  for(let j=0;j<15;j++){
   let v=t.sub(0,0,2.4*j),L=r.b(.521,.916),R=r.b(.044,.161),W=r.b(.013,.029),c=r.pick([0x616831,0x415629,0x36502d,0x496129,0x52713a])
   let A=v.p(0,.194,0),B=v.p(R*.61,.322*L+.173,-W),C=v.p(R,L,.009),D=v.p(R*.67,.56*L+.117,W)
   v.b.quad(A,B,C,D,c)
   if(l===2){
    const p=v.p(R*.08,.195,.002),q=v.p(.64*R,.37*L+.21,.002)
    v.b.tri(p,q,C,0x8d943d)
   }
  }
 }
}

function fireplace(f,l){
 // The broad plaster chimney breast stands between the wine rack and
 // the lower beam carrying a row of casks.
 const t=f.sub(7.298,-7.081,pi/2)
 const W=4.526
 t.box(0,.34,.38,W,.648,.842,0xbe925e,stone)
 t.box(0,1.869,.101,W,3.147,.224,plaster,stucco)
 for(let d of [-1,1]){
  const q=t.sub(d*1.515,.426)
  q.box(0,1.036,0,1.499,2.063,.863,0xd3a66a,stucco)
  q.box(0,.847,.254,.969,1.561,.484,0x9f7547,stone)
  q.box(0,.886,.478,.854,1.447,.066,0x60472e,M.BRICK)
  if(l)for(let j=0;j<5;j++)for(let k=0;k<4;k++){
   const c=(j+k)%2?0xad7440:0xc68445
   q.pipe([.181*(k-1.5),.185+j*.178,.51],[.181*(k-1.5)+.016,.207+j*.176,.537],.087,c,wood,.081,7)
  }
  q.box(-d*.578,.947,.449,.18,1.788,.278,0xc99f69,M.BRICK)
 }
 const a=t.sub(0,.406)
 a.box(0,.144,.142,1.727,.274,.785,0xa3794b,stone)
 hearth(a.sub(0,.091,0,.313),1.415,l,false)
 a.box(0,1.549,.346,1.67,.438,.284,0xae8966,M.BRICK)
 a.box(0,1.379,.503,1.446,.083,.092,nut,wood)
 t.box(0,1.797,.629,4.123,.092,.703,nut,wood)
 for(let i=-5;i<=5;i++)if(l){
  const x=.343*i+.019*cos(i*4.071),s=i%3===1||i%3===-2||i===-4,c=tint(s?brass:copper,.886+.193*sin(i*2.397)),
   q=t.sub(x,.82+.057*cos(i*3.817),.486*sin(i*1.558+2.418),1.84)
  q.pole(0,0,0,s?.146:.203,s?.102:.072,c,chrome,.092,10)
  if(i!==-3&&i!==2)q.pole(0,0,s?.137:.199,.036,.113,c,chrome,.064,10)
  if(l===2){
   if(i!==-3&&i!==2)q.pole(0,0,s?.163:.229,.031,.025,pewter,chrome,.017,6)
   for(let d of [-1,1])q.ring(d*.093,.086,0,.051,.034,.014,c,chrome,10,0,TAU)
  }
 }
 t.beam([0,2.316,.963],[0,3.45,.529],.372,4.613,plaster,stucco)
 t.box(0,2.311,.617,W+.094,.239,1.389,cedar,wood)
 t.box(0,2.439,.72,W+.121,.043,1.209,oak,wood)
 if(l)for(let j=-3;j<=3;j++){
  const p=t.sub(.624*j,1.194,.039*sin(j*2.321),2.735)
  if(j===2||j===-1){
   p.pole(0,0,-.273,.264,.113,mellow,chrome,.078,12)
   p.pole(0,0,-.009,.13,.096,brass,chrome,.053,10)
   p.ring(.067,-.062,0,.127,.117,.019,mellow,chrome,11,-pi/2,pi/2)
  }else brassPlate(p,j%2?.251:.214,j%2?copper:brass,l)
 }
}
function sideboards(f,l,r){
 const guest=f.sub(7.276,-1.869,pi/2)
 guest.box(0,.459,.103,2.674,.923,.318,0xc59554,stucco)
 guest.box(0,.934,.144,2.679,.078,.397,0xd0b180,stone)
 for(let i=-2;i<=2;i++){
  guest.box(.52*i,.46,.28,.477,.734,.056,nut,wood)
  guest.box(.52*i,.447,.314,.442,.691,.03,0x96653a,wood)
  guest.box(.52*i,.747,.338,.137,.035,.044,brass,chrome)
 }
 for(let j=0;j<3;j++){
  let y=1.514+j*.528
  guest.box(0,y,.124,2.557,.047,.273,oak,wood)
  if(l)for(let i=-3;i<=3;i++){
   const t=guest.sub(.358*i,.154,0,y+.167)
   if((j+i)%3===0)brassPlate(t,.132,copper,l)
   else ceramic(t,i+j,l)
  }
 }
 stack(guest.sub(.863,.141,0,.979),10,l)
 bouquet(guest.sub(-.606,.157,0,.978),l,.735,39)
 if(l)tablet(guest,.007,.141,.98,l)
 const back=f.sub(-5.064,-10.961,pi)
 back.box(0,1.181,0,1.863,2.348,.479,cedar,wood)
 back.box(0,1.63,.196,1.668,1.283,.219,0x3d271e,wood)
 for(let [i,y]of [.901,1.418,1.749,2.093].entries()){
  back.box(0,y,.337,1.757,.047,.234,honey,wood)
  if(!l||!i)continue
  for(let j=-5;j<=5;j++){
   const x=.143*j
   back.pole(x,.342,y+.019,.014,.039,pewter,chrome,.036,6)
   back.pole(x,.342,y+.036,.081,.005,silver,chrome,.004,4)
   back.pole(x,.342,y+.115,.089,.036,metal,chrome,.044,7,false)
  }
 }
 tablet(back,.056,.307,.932,l)
 const t=f.sub(-7.291,-4.161,-pi/2)
 t.box(0,.654,.271,1.936,1.307,.581,plaster,stucco)
 t.box(0,1.342,.287,1.991,.066,.624,0xd2b589,stone)
 stack(t.sub(-.441,.241,0,1.383),6,l)
 t.box(0,2.072,.195,2.038,.071,.338,nut,wood)
 for(let j=-2;j<=2;j++)if(l)ceramic(t.sub(j*.362,.212,.089*sin(j),2.231),j,l)
 t.box(0,2.597,.363,2.087,.175,.809,cedar,wood)
 for(let j=-1;j<=1;j++)cask(t.sub(j*.637,.399,0,3.012),l,j)
 const panel=f.sub(-7.29,-12.977,-pi/2)
 panel.box(0,2.153,.151,3.112,.061,.237,nut,wood)
 for(let j=-3;j<=3;j++)if(l){
  const t=panel.sub(.433*j,.098,0,2.328)
  if(j===-1||j===2)brassPlate(t,.147,brass,l)
  else ceramic(t,j,l)
 }
 for(let u of [-1.18,1.18]){
  panel.box(u,2.08,.078,.041,.194,.117,oak,wood)
  panel.beam([u,2.004,.031],[u,2.127,.218],.04,.044,cedar,wood)
 }
 const entry=f.sub(6.845,-4.446)
 entry.box(0,.46,.071,.568,.927,.372,oak,wood)
 entry.box(0,.959,.061,.613,.071,.413,porcelain,stone)
 bouquet(entry.sub(0,.058,.113,1.003),l,.723,416)
 const c=f.sub(5.943,-4.387)
 c.box(0,2.476,-.071,2.853,.193,.762,cedar,wood)
 c.box(0,2.147,.023,2.996,.073,.484,oak,wood)
 for(let j=-1;j<=1;j++)if(l)ceramic(c.sub(j*.574,.055,.017,2.279),j+1,l)
 for(let j=-1;j<=1;j++)cask(c.sub(j*.861,-.019,0,2.919),l,j)
}
const metal=0x98958d
export function evviaKitchen(f,l){
 const r=rng(420724)
 cooking(f,l,r)
 pass(f,l,r)
 fireplace(f,l)
 sideboards(f,l,r)
}
