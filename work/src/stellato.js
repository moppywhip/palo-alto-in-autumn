// 435 Emerson. Four glazed panels fold back to either side of this new
// storefront. The gelato counter runs down the long axis of the old bay.
import {normal,sub} from './mesh.js'
import {M,pi,sin,cos,rng,tint,blend} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver} from './millwork.js'
import {glass,glazing,room,tablet,counter} from './display.js'
import {shop435,counterX,counterStart,caseEdge,pitch,depth,halfWidth,floor,opening,leaf} from './stellatoPlan.js'

const h=pi/2,slate=0x323134,dark=0x1b1d1f,bone=0xf3eadc,oak=0xaa7444,
 gold=0xd2ab68,ice=0xe7f8ff,led=0x4c73ff,berry=0xe5548e,brown=0x5d3b31
const flavors=[
 ['Pistachio',0xa4ac54],['Hazelnut',0xc1a482],['Vanilla Bean',0xffefcc],['Valrhona',0x563022],
 ['Black Cherry',0xc87f81],['Dulce de Leche',0xd49b57],['Chocolate Chip',0xeed6b9],['Bavarian Mint',0xb1d4b7],
 ['Green Tea',0x879e59],['Blackberry',0x873c64],['Coconut',0xefeadd],['Walnut',0xbc9060],
 ['Mint Chip',0xb6dab7],['Caffè',0xb98a5e],['Chocolate',0x754133],['White Chocolate',0xfae8cc],
 ['Spumoni',0xe68786],['Cookies & Cream',0xe8ceae],['Banana',0xe3ce80],['Almond',0xe6c3a4],
 ['Strawberry',0xe9979a],['Lemon',0xf4e28d],['Mango',0xf1a328],['Raspberry',0xb43148],
 ['Caramel',0xd9a071],['Tiramisu',0xcbab84],['Cherry Chip',0xb76a6e],['Bacio',0x885341],
 ['Lychee',0xefe8dc],['Sorbetto',0xef7939]
]
// Individual wells have a low metal rim and a scooped surface. Do not
// texture a flat sheet here. The gaps are prominent at eye height.
function well(f,x,z,b,r,k,n,l){
 const [name,c]=flavors[k],s=.168,t=.418
 const q=f.sub(x,z)
 q.box(0,b-.028,0,s+.011,.061,t+.012,silver,M.CHROME,29)
 if(l!==2){q.front(0,b-.019,.224,.136,.043,paper);q.flat(0,b+.023,0,s,t,c);return}
 // Interpolate normals and tint across shallow scoops to keep each
 // exposed mound continuous as the player looks down through the glass.
 const N=7,T=17,phase=r.b(0,2*pi),kind=n%5
 const chips=[6,7,11,12,17,19,26].includes(k)
 const filled=r.b(.048,.086)
 const ripple=r.b(14,22),off=r.b(-.21,.187),offZ=r.b(-.31,.31)
 const p=(i,j)=>{
  const a=i/N-.5,d=j/T-.5
  const edge=Math.pow(Math.max(0,(1-4*a*a)*(1-4*d*d)),.459)
  const ridge=sin(d*ripple+phase+a*3.11)*.013+.006*sin(d*35+phase-a*1.801)
  const pocket=Math.exp(-((a-off)**2*20+(d-offZ)**2*54))*filled*.732
  let H=.004+edge*Math.max(.004,filled+ridge-pocket+r.b(-.004,.004))
  const cut=1-.056*Math.max(0,12*Math.abs(d)-5)*Math.abs(a)
  return q.p(a*s*cut,b+H,d*t)
 }
 const m=Array.from({length:N+1},(_,i)=>Array.from({length:T+1},(_,j)=>p(i,j)))
 const mesh=q.b
 mesh.space((N+1)*(T+1),N*T*6)
 for(let i=0;i<=N;i++)for(let j=0;j<=T;j++){
  const dx=sub(m[Math.min(N,i+1)][j],m[Math.max(0,i-1)][j])
  const dz=sub(m[i][Math.min(T,j+1)],m[i][Math.max(0,j-1)])
  const H=normal(dz,dx)
  const syrup=kind===1?Math.pow(Math.max(0,.844*sin(j*.928+i*.53)+.156*sin(i*.51+phase)),6):0
  const color=blend(tint(c,r.b(.949,1.066)),k===14?bone:brown,syrup*.758)
  const a=mesh.vert(m[i][j],H,color,M.MATTE,i/N,j/T,.849+.157*H[1])
  if(i&&j){
   mesh.idx(a-T-1,a,a-1)
   mesh.idx(a-T-1,a-1,a-T-2)
  }
 }
 if(chips)for(let j=0;j<14;j++){
  const u=r.b(1,N)|0,v=r.b(1,T)|0
  const X=(u/N-.5)*s,Z=(v/T-.5)*t,H=m[u][v][1]-f.y
  const c=r.pick([brown,0x512918,0x7e442f]),d=r.b(.004,.009)
  q.pipe([X-.004,H-.005,Z-.002],[X+.002,H+.006,Z+.002],d,c,M.MATTE,d*.746,4)
 }
 q.box(0,b-.015,.225,.157,.055,.013,0xefeee7,M.METAL)
 sign(q,0,b-.014,.233,.143,.039,name,dark,'Narrow',630)
}
// A case is built facing local +z. Each contains ten pairs. The slight
// step between the two rows makes the flavors visible from the pavement.
function freezer(f,l,j){
 const p=pitch-.022,R=rng(4355+j),light=0xf9f0db
 f.box(0,.566,0,p,.648,1.105,0x46474a,M.METAL)
 f.box(0,.221,-.049,p-.06,.124,.939,dark,M.METAL)
 f.box(0,.864,.004,p+.007,.125,1.132,0x686766,M.METAL)
 f.box(0,.836,.573,p,.039,.034,silver,M.CHROME)
 f.box(0,.304,.559,p,.067,.03,silver,M.METAL)
 if(l)for(let i=0;i<8;i++)f.front(.41,.411+i*.021,.554,.764,.008,0x171c21)
 const t=f.sub(0,.532)
 for(let s of [-1,1]){
  t.box(s*p/2,1.16,-.911,.036,.484,.062,silver,M.METAL)
  t.beam([s*p/2,.928,.037],[s*p/2,1.387,-.031],.028,.029,dark,M.METAL)
  const cap=t.sub(s*p/2,-.461,-s*h)
  glass(cap,0,.943,.943,1.375,0,.066)
 }
 t.flat(0,1.385,-.472,p-.011,.87,16<<16,78)
 t.box(0,1.385,-.924,p+.044,.042,.106,0x343636,M.METAL)
 for(let s of [-1,1])t.box(s*p/2,1.385,-.462,.029,.03,.909,silver,M.CHROME)
 t.box(0,1.369,-.042,p,.047,.046,silver,M.CHROME)
 t.box(0,1.345,-.087,p-.066,.016,.018,ice,M.GLOW)
 t.box(0,.936,.023,p,.036,.071,dark,M.METAL)
 t.b.quad(t.p(-p/2,.946,.032),t.p(p/2,.946,.032),t.p(p/2,1.377,-.032),t.p(-p/2,1.377,-.032),15<<16,78,null,[0,0,1,1])
 if(!l){f.box(0,1.073,0,p-.054,.197,.947,light,M.STONE);return}
 for(let i=0;i<10;i++)for(let row=0;row<2;row++){
  const n=20*j+i+10*row
  well(f,(i-4.5)*.181,row?-.229:.224,row?1.087:1.021,R,(n*23+9*j)%flavors.length,n,l)
 }
}

// Narrow sachets hang vertically on hooks at the rear of the till. Use
// original foil and label patterns in a single atlas tile for the wall.
let candyColors=['#b52024','#ce6887','#7d559f','#40889a','#f1cd25','#b63c60','#da3323','#653e2e','#c57d2c','#7bb647','#297151','#df7123']
function packets(n){
 return pic('stellato sweets '+n,404,260,(g,w,t)=>{
  const r=rng(7085+n),a=w/8,b=t/4
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
   const x=(i+.5)*a,y=(j+.5)*b,c=candyColors[(i*3+j*7+5*n)%candyColors.length]
   g.fillStyle=c;g.fillRect(x-a/2,y-b/2,a,b)
   g.fillStyle=r()<.68?'#ffedb1':'#f0f9f6';g.fillRect(x-a/2,y-b*.334,a,b*.213)
   g.fillStyle='rgba(255,255,255,.49)';g.fillRect(x-a/2,y-b*.464,a,2)
   g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-a/2,y+b*.386,a,3)
   textFit(g,['frutta','tè','baci','confetti','latte','more','limone','miele','cacao'][Math.floor(r()*9)],x,y-b*.233,a*.92,14,'Narrow',720,'#503438')
   for(let k=0;k<19;k++){
    g.fillStyle=r.pick(candyColors)
    g.beginPath();g.arc(r.b(-.33,.33)*a+x,y+r.b(-.035,.283)*b,r.b(2,6),0,2*pi);g.fill()
   }
   g.fillStyle='rgba(255,255,255,.36)';g.fillRect(x-.394*a,y-b/2,a*.069,b)
  }
 })
}
function sweets(q,l){
 const f=q.sub(-2.405,-3.465,-h),r=rng(4354)
 f.box(0,1.725,.038,4.189,2.656,.062,0x332d24,M.METAL)
 if(!l)return
 const a=packets(0),b=packets(1)
 for(let j=0;j<=9;j++){
  let y=.491+j*.269
  f.box(0,y,.114,4.191,.022,.174,0x524538,M.METAL)
  if(j===9)break
  for(let i=0;i<23;i++){
   const k=(i+7*j)%8,v=(i+2*j)%4
   if(r()<.038)continue
   let x=(i-11)*.181,z=r.b(.137,.212),w=r.b(.142,.181),t=r.b(.207,.251)
   if(l===2){
    const p=f.sub(x,z,r.b(-.098,.105))
    p.box(0,y+.138,-.031,w-.01,t-.021,.056,tint(0x946143,r.b(.612,1.363)),M.MATTE,30)
    const [a0,b0,a1,b1]=(i+j)%3?a:b
    const U=j=>a0+(a1-a0)*(k+j)/8,V=j=>b0+(b1-b0)*(v+j)/4
    p.front(0,y+.134,0,w,t,paper,M.SIGN,[U(.015),V(.015),U(.985),V(.985)])
   }else f.front(x,y+.13,z,w,t,r.pick([berry,oak,0x359090,bone,0xeda539,0x944899]))
  }
 }
}
function bulb(q,x,z,top,y,l,s=.064){
 q.pole(x,z,y+.083,top-y-.081,.0085,dark,M.METAL,.009,5,false)
 q.pole(x,z,y+.063,.061,.031,oak,M.METAL,.024,6)
 q.ball(x,y,z,s,0xffda96,M.GLOW,s*1.296,s,l===2?9:6)
}
function jar(f,x,z,y,r,l,c,t=.226){
 f.pole(x,z,y,t,r,c,M.GLASS,r,8)
 f.pole(x,z,y+t,.024,r+.008,silver,M.CHROME,r+.008,8)
 if(l===2)f.pole(x,z,y+t*.23,t*.411,r+.001,bone,M.MATTE,r+.001,8)
}
function coffee(q,l){
 const f=q.sub(-2.075,-7.134,-h)
 counter(f,2.924,1.052,.638,brown,slate)
 f.box(.086,1.328,-.112,.794,.558,.253,slate,M.METAL)
 f.box(.086,1.513,.021,.834,.198,.499,0xaf2f26,M.METAL)
 f.box(.086,1.079,.176,.811,.055,.258,silver,M.CHROME)
 for(let x of [-.125,.132,.336]){
  f.pole(x,.226,1.319,.108,.057,dark,M.METAL,.068,6)
  f.pipe([x,1.383,.212],[x+.035,1.381,.431],.014,slate,M.METAL,.028,6)
  f.front(x,1.534,.276,.151,.062,silver,M.CHROME)
  if(l===2)for(let j=-1;j<=1;j++)f.disk(x+.042*j,1.535,.279,.012,.012,iron,M.MATTE,7)
  f.pole(x,.078,1.626,.127,.048,bone,M.MATTE,.061,7)
 }
 for(let i=0;i<2;i++){
  let a=-.597-.278*i
  f.pole(a,.093,1.056,.392,.106,silver,M.METAL,.074,9)
  f.pole(a,.093,1.44,.203,.065,0x5b3525,M.GLASS,.13,10)
  f.pole(a,.093,1.64,.021,.137,dark,M.METAL,.138,8)
 }
 for(let j=0;j<3;j++){
  f.box(0,1.84+j*.32,-.156,2.87,.041,.313,oak,M.PLANK)
  for(let i=0;i<13;i++)jar(f,-1.286+i*.21,-.11,1.862+j*.32,.069,l,[0x793d22,0x9e6529,0x507437,brown][(i+j*3)%4])
 }
}

function menu(q,sandwich,l){
 const w=sandwich?2.207:1.223,t=sandwich?.944:1.372
 q.box(0,0,0,w,t,.063,slate,M.PLANK)
 if(!l)return
 const cols=sandwich?
  [['Speciale','Siciliano','Calabrese','Caprese'],['Mafioso','Stellato Special','Stanford Special','Alpino'],['Milanese','Petto di Pollo','Vegetariana','Vegana']]:
  [['Gelato','Sorbetto','Affogato','Cono','Coppa','Pint'],['Espresso','Cappuccino','Caffè Latte','Americano','Mocha','Cacao']]
 let uv=pic('Stellato board '+sandwich,sandwich?432:271,sandwich?191:303,(g,W,T)=>{
  g.fillStyle='#202024';g.fillRect(0,0,W,T)
  g.strokeStyle='#bb904f';g.lineWidth=1.3;g.strokeRect(6,6,W-12,T-12)
  textFit(g,sandwich?'PANINI':'Caffè Stellato',W/2,T*.175,W*.831,T*.146,sandwich?'Fraunces':'Script',sandwich?580:400,'#f7d894',sandwich?11:0)
  g.fillStyle='#ba995e';g.fillRect(W*.11,T*.298,W*.78,1)
  for(let j=0;j<cols.length;j++){
   const X=W*(.055+.89*(j+.5)/cols.length)
   for(let i=0;i<cols[j].length;i++)textFit(g,cols[j][i],X,T*(.381+i*.582/cols[j].length),W*(.821/cols.length),T*.076,'Narrow',575,'#fff5e5')
  }
 })
 q.front(0,0,.033,w-.022,t-.022,paper,M.SIGN,uv)
}
function catering(f,l){
 counter(f,2.241,.822,1.098,0x424548,0xaba092)
 f.box(0,1.431,-.042,2.291,.067,1.026,slate,M.METAL)
 glass(f,0,2.264,.821,1.405,.451,.141)
 for(let x of [-1.108,0,1.108])f.box(x,1.116,.442,.036,.604,.037,silver,M.CHROME)
 if(!l)return
 f.box(0,1.38,.345,2.236,.021,.03,ice,M.GLOW)
 for(let j=0;j<2;j++){
  const y=.84+j*.273
  f.box(0,y,-.061,2.218,.026,.932,0xdbd7cd,M.METAL)
  for(let i=0;i<8;i++){
   const q=f.sub((i-3.5)*.273,.179,.06*sin(i*33+j))
   if(!j){
    const c=i%3===0?0xe4bc5a:i%3===1?0x983e35:0xe8d3ab
    q.pipe([0,y+.123,.176],[0,y+.123,-.564],.096,c,M.MATTE,.108,10)
    q.disk(0,y+.123,.18,.083,.083,tint(c,1.35),M.MATTE,13)
   }else{
    q.box(0,y+.034,0,.218,.038,.358,bone,M.STONE)
    for(let k=0;k<4;k++)q.box(0,y+.079+k*.022,0,.193+.014*sin(k*i),.027,.304,[0xc48f4e,0x65933d,0xb34439,0xedd893][k],M.MATTE)
    q.ball(0,y+.156,0,.107,0xdca362,M.MATTE,.047,.149,7)
   }
   q.box(0,y+.01,.232,.138,.042,.016,bone)
  }
 }
}
function cups(f,x,z,t,n,l){
 f.pole(x,z,t,.091+n*.012,.047,0xf0dcc6,M.MATTE,.065,8)
 if(l===2)for(let i=0;i<n;i++)f.pole(x,z,t+.09+i*.012,.006,.066,paper,M.MATTE,.066,8,false)
}
function service(q,l){
 sweets(q,l)
 for(let j=0;j<3;j++)freezer(q.sub(counterX,-counterStart-(j+.5)*pitch,-h),l,j)
 const till=q.sub(counterX,-7.586,-h)
 counter(till,1.382,1.064,1.084,0x706c6b,dark,M.METAL)
 tablet(till,-.346,.106,1.066,l)
 catering(q.sub(counterX,-9.425,-h),l)
 counter(q.sub(0,-11.153),4.818,1.036,1.199,0x56433a,0xede4d3)
 if(!l)return
 coffee(q,l)
 menu(q.sub(-2.349,-.749,-h,1.984),false,l)
 menu(q.sub(-2.301,-9.793,-h,2.266),true,l)
 for(let j=0;j<3;j++){
  cups(q,-.411,-1.793-.169*j,1.396,5+j*3,l)
  cups(till,.151+j*.161,-.017,1.07,5+j*2,l)
 }
 for(let x of [-.459,-.255]){
  let r=rng(x*856)
  for(let i=0;i<6;i++){
   const z=-5.119-.214*i
   q.pole(x,z,1.393,.25,.019,0xd7a25c,M.MATTE,.087,9)
   q.pole(x,z,1.427,.115,.054,0x817d77,M.METAL,.055,7)
   if(l===2)for(let j=0;j<3;j++)q.pole(x,z,1.625+j*.023,.018,.088,tint(0xd9a55b,r.b(.91,1.178)),M.MATTE,.089,9,false)
  }
 }
 // Painted hills and terracotta roofs are our own interpretation of the
 // small, colorful landscape panel at the end of the long room.
 const p=q.sub(-.262,-depth+.039)
 p.box(0,2.241,0,2.474,1.233,.059,brown,M.PLANK)
 p.front(0,2.241,.031,2.332,1.117,0x84b1c0,M.STONE)
 for(let k=0;k<3;k++)for(let i=0;i<26;i++){
  let x=-1.153+i*.08869,F=u=>2.471-.158*k+sin(u*4.477+k*1.72)*.162+.023*cos(12*u)
  const z=.037+.004*k,c=[0x96a175,0xb8ac64,0x70804b][k]
  p.b.quad(p.p(x,1.704,z),p.p(x+.089,1.704,z),p.p(x+.089,F(x+.089),z),p.p(x,F(x),z),c)
 }
 for(let k=0;k<8;k++){
  const x=-.681+.167*k,y=2.067+.129*sin(k*2.17)
  p.front(x,y,.049,.144,.195,[bone,0xd49253,0xf1ba5d][k%3])
  p.front(x,y+.092,.052,.164,.039,0xb66238)
  p.front(x,y-.054,.053,.034,.074,brown)
 }
 q.box(1.76,1.673,-11.541,.916,1.229,.449,dark,M.METAL)
 q.box(1.76,1.697,-11.308,.883,1.18,.037,0x98938b,M.METAL)
 for(let j=0;j<12;j++)jar(q,-2.092+.186*j,-10.871,1.048,.071,l,[0x94563c,brown,bone][j%3])
}

function storefront(q,l){
 const y=2.511,w=halfWidth
 for(let s of [-1,1]){
  const side=w-leaf-s*opening,x=s*(w-side/2)
  let f=q.sub(x,-.096)
  f.box(0,.347,0,side+.065,.418,.132,slate,M.METAL)
  glazing(f,0,side,.512,y,1,dark,l,.041,0,.052,.297)
  // Folded leaves have little wheels and a bottom rail. Keep both to
  // the inside of the lintel, away from the continuous walking line.
  const door=q.sub(opening+s*(leaf+.527),.072,-s*.093)
  glazing(door,0,1.026,.191,2.459,1,slate,l,0,0,.041,.137)
  door.box(0,.285,0,1.031,.172,.101,slate,M.METAL)
  for(let j of [-1,1])door.box(j*.329,2.478,-.034,.047,.11,.043,silver,M.METAL)
  door.pole(-s*.383,.121,.951,.504,.017,iron,M.CHROME)
  for(let Y of [.961,1.417])door.pipe([-s*.383,Y,.048],[-s*.383,Y,.121],.017,iron,M.CHROME)
  q.box(opening+leaf*s,1.369,-.027,.079,2.412,.156,iron,M.METAL)
  q.box((w-.042)*s,1.589,-.083,.111,2.938,.202,slate,M.METAL)
 }
 q.box(opening,.172,-.041,leaf*2,.022,.274,0xa7a5a1,M.METAL)
 glazing(q,0,4.78,2.516,3.113,3,dark,l,-.061,0,.056,.183)
 q.box(0,2.931,-.133,4.826,.349,.134,0xbeaa90,M.PLANK)
 sign(q,0,2.675,-.024,.541,.18,'435',paper,'Sans',691,7)
 let a=q.sub(1.893,-.084)
 a.box(0,2.329,0,.897,.284,.022,dark)
 sign(a,0,2.322,.029,.813,.187,'OPEN',led,'Sans',510,13,true,true)
 for(let s of [-1,1]){
  a.box(.431*s,2.326,.026,.011,.254,.009,berry,M.GLOW)
  a.box(0,2.326+s*.12,.027,.859,.011,.009,berry,M.GLOW)
  a.box(.464*s,1.513,.031,.014,1.853,.012,led,M.GLOW)
  a.box(0,1.513+s*.929,.032,.926,.014,.012,led,M.GLOW)
 }
 // Arched awning projects a little over a metre but clears the tree
 // canopy. Brass print uses the cafe's own name and its two specialties.
 const W=4.929,c=0x2c2c30
 q.box(0,3.554,.486,W,.763,1.065,c,M.FABRIC)
 const p=(s,t)=>q.p(s*W/2,3.931+.866*sin(t),1.019-.998*(1-cos(t)))
 for(let j=0;j<9;j++){
  let u=h*j/9,v=h*(j+1)/9
  q.b.quad(p(-1,u),p(1,u),p(1,v),p(-1,v),c,M.FABRIC)
  for(let s of [-1,1])q.b.tri(p(s,u),p(s,v),q.p(s*W/2,3.931,.015),c,M.FABRIC)
 }
 q.box(0,3.219,1.024,W,.027,.012,gold,M.FABRIC)
 sign(q,0,3.638,1.028,3.876,.571,'Caffè Stellato',0xf4d18f,'Script',400,0,false,true)
 sign(q,0,3.347,1.029,2.627,.15,'ITALIAN DELI & GELATO',0xf8e0b6,'Narrow',580,11)
 for(let s of [-1,1]){
  let f=q.sub(W*s/2,.516,-s*h)
  sign(f,0,3.581,.008,.861,.291,'Stellato',gold,'Script',400)
 }
 if(!l)return
 for(let j=0;j<3;j++)q.pole((j-1)*1.604,.724,3.155,.023,.075,0xffdfb2,M.GLOW,.079,8)
 let info=q.sub(-1.792,.141)
 info.box(0,1.441,0,.368,.479,.017,slate,M.METAL)
 sign(info,0,1.533,.012,.335,.127,'Stellato',gold,'Script',400)
 sign(info,0,1.429,.015,.31,.052,'GELATO',paper,'Narrow',660,12)
 sign(info,0,1.345,.013,.31,.054,'ESPRESSO',paper,'Narrow',660,9)
 sign(info,0,1.274,.013,.31,.048,'PANINI',paper,'Narrow',660,11)
}
export function stellato(b,l){
 const q=shop435(b),w=halfWidth*2
 room(q,w,3.078,depth,0xe9e0d6,0x685450,0xa69781,floor,.027)
 q.box(.797,2.983,-6.268,.11,.172,9.871,dark,M.METAL)
 for(let i=0;i<12;i++){
  let z=-.893-i*.844
  bulb(q,.346,z,3.076,2.368+.108*sin(i*4),l)
  if(l)bulb(q,1.028,z-.235,3.07,2.479+.159*cos(i*2.73),l,.059)
 }
 if(l){
  for(let i=0;i<10;i++){
   q.pole(-1.596,-.69-i*1.016,3.053,.023,.119,0xffeccb,M.GLOW,.121,9)
   q.box(0,3.051,-1.797-i*1.036,w,.069,.047,0x957856,M.PLANK)
  }
  const t=q.sub(2.391,-5.559,h)
  t.box(0,1.397,0,10.923,.053,.074,oak,M.PLANK)
  t.box(0,.538,.063,10.89,.811,.091,0xab7951,M.PLANK)
  for(let i=0;i<6;i++){
   const p=t.sub((i-2.5)*1.761,.028)
   p.box(0,2.063,0,1.194,.861,.048,brown,M.PLANK)
   p.front(0,2.062,.026,1.128,.786,bone)
   p.front(0,2.113,.028,1.017,.593,paper,M.SIGN,print(i))
   sign(p,0,1.737,.035,.926,.089,['PANINI','CAFFÈ','SORBETTO','GELATO','AFFOGATO','CANNOLI'][i],dark,'Fraunces',603,17)
  }
  t.box(3.738,1.278,.188,4.156,.066,.264,oak,M.PLANK)
  for(let s of [2.081,3.714,5.36])t.beam([s,.981,.067],[s,1.265,.291],.043,.036,brown,M.PLANK)
 }
 service(q,l)
 storefront(q,l)
}

// Original two- or three-ink food illustrations for the framed series on
// the aisle wall. The neighboring sandwich, affogato and coffee prints
// deliberately use different silhouettes when viewed at a glancing angle.
function print(i){
 return pic('Stellato interior print '+i,304,178,(g,W,H)=>{
  const cream='#fbe8c2',ink='#392320',ochre='#e5a453',ruby='#91352c',green='#687e46'
  const oval=(x,y,a,b,c,t=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t,0,2*pi);g.fill()}
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const poly=(c,...points)=>{
   g.fillStyle=c;g.beginPath()
   for(const [x,y]of points)g.lineTo(x,y)
   g.closePath();g.fill()
  }
  const bowl=(x,y,r,c)=>{
   oval(x,y,r,r*.68,c)
   box(x-r,y-r*.2,r*2,r*.28,c)
   oval(x,y-r*.2,r,r*.238,ink)
  }
  box(0,0,W,H,['#97413c','#a96036','#356b71','#71874d','#643737','#714255'][i])
  oval(i%2?97:205,71,64,64,ochre)
  oval(149,153,101,6,ink)
  if(i===0){
   g.translate(154,93);g.rotate(-.17)
   oval(0,13,109,26,ink)
   oval(0,13,104,20,ochre)
   box(-92,-5,174,17,cream)
   for(let j=0;j<9;j++)oval(j*21-85,-2+j%2*8,20,9,j%2?ruby:green,j%2?.27:-.23)
   oval(-3,-24,107,24,ochre)
   oval(-4,-18,103,18,cream)
   for(let j=0;j<5;j++)oval(j*27-61,-24,6,14,ochre,.69)
  }else if(i===1){
   oval(153,142,84,11,cream);oval(213,96,28,22,cream);oval(216,96,18,14,ruby)
   bowl(149,101,61,cream);oval(149,89,43,6,ruby)
   for(let k=0;k<3;k++){
    let x=129+18*k
    g.beginPath();g.strokeStyle=cream;g.lineWidth=3
    g.moveTo(x,62);g.bezierCurveTo(x+19,49,x-18,39,x+4,22);g.stroke()
   }
  }else if(i===2){
   box(147,115,10,32,cream);oval(152,147,39,6,cream)
   oval(200,58,9,39,ink,.714)
   bowl(152,85,68,cream)
   oval(120,64,30,29,ruby);oval(177,62,28,28,'#e26840');oval(153,42,27,26,cream)
   oval(145,41,17,9,green,.421);oval(166,34,14,8,green,-.527)
  }else if(i===3){
   poly(ochre,[98,74],[199,74],[143,155]);poly(ink,[98,74],[120,74],[143,155])
   for(let j=0;j<5;j++)poly(cream,[110+j*7,85+j*11],[112+j*7,89+j*11],[178-j*6,87+j*11],[180-j*6,83+j*11])
   oval(122,58,29,27,'#e4988d');oval(173,64,31,27,ink);oval(154,39,26,28,cream)
   for(let j=0;j<11;j++)oval(155+16*sin(j*2),38+15*cos(j*3),3,2,ink)
  }else if(i===4){
   poly(ink,[81,65],[223,65],[201,147],[104,147])
   poly(cream,[89,68],[212,68],[196,141],[111,141])
   oval(150,79,64,17,ruby);oval(149,67,39,34,cream)
   oval(203,12,49,24,ink,-.3);poly(ink,[155,68],[150,24],[166,16],[160,71])
   oval(146,77,23,7,ink,-.224)
  }else{
   const r=rng(34923)
   for(let j=0;j<2;j++){
    g.save();g.translate(139+j*25,69+j*52);g.rotate(-.17)
    oval(-77,0,29,20,cream);oval(76,0,30,20,cream)
    poly(ink,[-67,-19],[62,-14],[74,21],[-70,21]);poly(ochre,[-70,-20],[73,-20],[63,6],[-62,16])
    for(let k=0;k<39;k++)oval(r.b(-58,59),r.b(-17,7),1.87,.961,cream)
    for(let k=0;k<20;k++)oval(r.b(71,98)*(k%2?1:-1),r.b(-11,11),3,2,k%2?green:ink)
    g.restore()
   }
  }
 })
}
