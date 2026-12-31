// 217–201 California and the low shop row stepping down Park Boulevard.
// A higher west wing and two short covered spans enclose the service court.
import {M,rng,sin,pi,clamp} from './palette.js'
import {sign} from './atlas.js'
import {door} from './millwork.js'
import {bush,pots} from './garden.js'
import {farmFrame,farmTables,farmChairs,counterFare} from './calParkSeats.js'
import {site,glass,solid,plant,east,south,west,local,extent} from './calParkFrame.js'

const wall=0xcbbb9f,ochre=0xbcab8e,soffit=0xd0c4ac,sill=0xafa58f
const bronze=0x464137,brown=0x4a4037,espresso=0x39322d,smoke=0x777772
const chalk=0xe9e4d8,berry=0x9f4252,jade=0x6c8a42,blush=0xbf7f7c,steel=0x82807a
const lintel=0x423932,brick=0xa26954

function bay(f,l,w,n=3,tone=smoke,m=M.GLASS){
 glass(f,l,0,1.877,.002,w,2.538,n,espresso,tone,m,.077,2.54)
 f.box(0,.361,.084,w+.023,.524,.203,wall,M.TERRAZZO,29)
 f.box(0,.624,.122,w+.076,.088,.236,sill,M.CONCRETE)
 f.box(0,3.167,.088,w-.044,.116,.17,brown,M.PLANK)
}

function waxing(f,l){
 bay(f,l,6.041,4,0x88898a,M.GLASS)
 door(f,-.796,.19,1.448,2.519,espresso,l,'217',false,M.GLASS,false,.115)
 sign(f,1.471,1.802,.068,2.188,.423,'GET WAX’D',chalk,'Sans',580,4)
 if(!l)return
 for(let j=0;j<4;j++){
  const x=(j-1.5)*1.507
  if(j===1)continue
  f.front(x,1.02,.06,1.384,.681,0xb0aba7,M.BLINDS)
  for(let i=0;i<3;i++)f.front(x,1.409+i*.053,.064,1.377,.021,0xc3bfb9,M.FABRIC)
 }
 sign(f,1.461,1.602,.078,1.289,.119,'PALO  ALTO',blush,'Sans',490,4)
}
function bowls(f,l){
 bay(f,l,6.063,4,0x8c8981)
 door(f,2.292,.128,1.247,2.532,bronze,l,'213',false,M.GLASS)
 const q=f.sub(-.664,.128)
 q.box(0,2.751,.114,4.51,.983,.054,0xebe6d7,M.FABRIC)
 // Printed vinyl held to the frame by the four eyelets.
 for(let x of [-2.2,2.2])for(let y of [2.321,3.188])q.disk(x,y,.145,.028,.028,steel,M.METAL,8)
 sign(q,-.242,2.85,.153,2.081,.592,'Vitality',berry,'Serif',690,1,false,true)
 sign(q,-.174,2.443,.155,1.699,.237,'B O W L S',berry,'Sans',570)
 if(l){
  for(let [x,y,d,c] of [[-.998,2.514,.061,berry],[-1.453,2.915,.103,jade],[1.232,2.81,.204,blush],[1.417,2.883,.173,berry],[1.32,2.703,.143,0x604363]]){
   q.disk(x,y,.157+.096*d,d,d,c,M.FABRIC,10)
  }
  q.beam([1.36,2.979,.15],[1.562,3.093,.151],.065,.018,jade,M.FABRIC)
  q.front(-.224,2.314,.158,2.301,.023,jade)
  q.front(-.124,2.022,.079,.984,.317,0x503b3b)
  sign(q,-.124,2.012,.086,.781,.224,'OPEN',0xed6253,'Sans',630,2,true)
  for(let i=0;i<3;i++){
   const x=1.328-i*1.517
   q.front(x,1.225,-.05,.79,.836,[0xcba166,0xa57377,0xad9e6a][i],M.FABRIC)
   q.disk(x,1.288,-.043,.253,.253,chalk,M.FABRIC,14)
   q.disk(x,1.288,-.039,.217,.217,[berry,0x704969,jade][i],M.FABRIC,14)
   for(let j=-2;j<=2;j++)q.disk(x+j*.068,1.348-.02*j*j,-.031+.002*j,.047,.05,[0xd6a16a,0x8d5743,0x5f8d46,blush,0xe7d78f][j+2],M.FABRIC,8)
   q.front(x,.931,-.038,.443,.033,chalk)
  }
 }
}

function rara(f,l,g){
 const q=f.sub(-1.194,.847,-.031)
 if(g){g.rect(q,0,0,.76,.451,.056);return}
 // Three bays divided by narrow buff fins. The door and the freestanding
 // menu are in the second bay, beside the long row of dark transoms.
 for(let i=-1;i<=1;i++){
  const p=f.sub(i*4.354,0)
  bay(p,l,4.021,3,i===-1?0x7c8079:0x716e64)
  if(!i){
   door(p,-1.286,.174,1.19,2.534,espresso,l,'201',false,M.GLASS,true,.17)
   sign(p,.682,1.881,.101,1.718,.439,'RARA',chalk,'Serif',740,3,false,true)
   sign(p,.682,1.57,.104,1.317,.104,'N E P A L E S E',chalk,'Sans',550,1)
  }
  if(!l)continue
  for(let j=-1;j<=1;j++){
   if(!i&&j===-1)continue
   const x=j*1.351
   p.front(x,.995,.062,1.232,.384,0xa96d4d,M.PLANK)
   p.front(x,1.209,.068,1.239,.046,0x5d382c,M.PLANK)
   if(j!==0){
    p.front(x,2.284,.057,.02,.432,0x544c42,M.METAL)
    p.front(x,2.042,.062,.18,.143,0xe1b171,M.GLOW)
   }
  }
 }
 q.box(0,.473,0,.709,.723,.343,0x804c38,M.PLANK)
 q.box(0,1.168,.041,.747,.945,.14,espresso,M.PLANK)
 q.front(0,1.155,.115,.664,.861,0x343531,M.FABRIC)
 sign(q,0,1.494,.131,.472,.131,'RARA',chalk,'Serif',690,3)
 if(!l)return
 for(const x of [-.153,.153]){
  q.front(x,1.115,.126,.283,.571,chalk)
  for(let j=0;j<9;j++)q.front(x,1.336-j*.057,.13,.196+(j%2)*.047,.022,j%3===0?0x9c5f47:0x747067)
 }
 for(let j=0;j<3;j++){
  const lights=f.sub(-6.574+j*4.368,.311)
  const y=i=>3.066-.154*sin(pi*i/12)
  for(let i=1;i<=12;i++){
   lights.pipe([.364*(i-1),y(i-1),0],[.364*i,y(i),0],.008,espresso,M.METAL,.008,4)
   lights.box(.364*i,y(i)-.046,0,.041,.071,.041,0xf8c884,M.GLOW)
  }
 }
}

function corner(f,l,g){
 solid(f,g,208.524,14.254,235.681,27.245,3.587,wall)
 const q=f.sub(228.965,14.245,south)
 rara(q,l,g)
 for(let u of [208.806,215.319,222.216,226.778,231.126,235.451]){
  const w=u>224?.344:.497
  if(g)g.rect(f,u,14.12,w,.483,.043)
  else f.box(u,1.712,14.123,w,3.303,.494,wall,M.TERRAZZO)
 }
 if(g){g.rect(f,236.105,22.651,.598,3.494,.04);return}
 // Both eaves project beyond the windows. The higher screen sits behind
 // them and hides most of the exhaust ducting from California Avenue.
 f.box(223.071,3.426,19.697,29.088,.237,15.269,soffit,M.STUCCO)
 f.box(223.076,3.356,12.134,29.125,.334,.291,lintel,M.PLANK)
 f.box(237.498,3.364,19.736,.281,.335,15.149,lintel,M.PLANK)
 f.box(222.078,4.062,14.285,27.211,1.177,.256,ochre,M.VERTICAL_SIDING)
 f.box(235.535,4.056,20.751,.238,1.202,13.131,ochre,M.VERTICAL_SIDING)
 f.box(222.105,4.669,14.283,27.277,.084,.321,sill,M.METAL)
 f.box(235.539,4.674,20.754,.311,.085,13.182,sill,M.METAL)
 f.box(222.097,3.598,20.877,26.62,.063,12.616,0xc1b9a6,M.GRAVEL)
 for(let u of [209.41,212.16,215.117,219.71,222.371,224.563,227.672,230.196,233.74]){
  f.box(u,3.261,13.099,.125,.214,1.853,lintel,M.PLANK)
  if(l)f.box(u+.373,3.299,12.914,.12,.046,.251,0xe7cea3,M.GLOW)
 }
 waxing(f.sub(212.023,14.249,south),l)
 bowls(f.sub(218.714,14.249,south),l)
 const side=f.sub(235.688,20.717,east)
 for(let i=-1;i<=1;i++){
  const baySide=side.sub(4.302*i,0)
  if(i===-1){
   bay(baySide,l,4.014,3,0x7c7c70)
   door(baySide,1.316,.13,1.291,2.506,bronze,l,'',false,M.GLASS)
  }else{
   baySide.box(0,1.814,.067,4.063,2.805,.193,0xbfae95,M.STUCCO)
   baySide.box(0,.319,.114,4.093,.421,.263,0xb0a084,M.TERRAZZO)
  }
 }
 const hedge=f.sub(235.991,21.08)
 const r=rng(201)
 for(let i=0;i<7;i++){
  bush(hedge,.106,.221,.526*i,.473,2.311,r.pick([0x4b5836,0x445239,0x4a5d39]),r,l)
 }
 for(let [u,v,w,d,h]of[[212.488,20.05,1.108,1.173,.709],[217.967,20.325,.972,1.058,.746],[229.204,20.013,1.382,1.492,1.074],[233.419,24.4,1.791,1.481,.923]])plant(f,l,u,v,3.63,w,d,h)
 f.box(223.142,3.901,23.866,23.458,.434,.499,steel,M.METAL)
}

// The shaded sidewalk steps up from the old corner and drops back to the
// driveway at the south end. The raised platform has a gap in its handrail.
function level(v){
 return .146+.168*clamp(Math.min((v-31.718)/4.184,(51.318-v)/2.563))
}
function walkGrade(x,z){
 const [u,v]=local(x,z)
 if(u<234.21||u>238.43||v<27.245||v>51.318)return null
 if(u<=236.848)return level(v)
 if(v>44.426&&v<45.843&&u<237.234)return .229
 return .146
}
function porch(f,l,g){
 const corners=[27.245,31.718,35.902,44.426,45.843,48.755,51.318]
 for(let j=1;j<corners.length;j++){
  const a=corners[j-1],b=corners[j],mid=(a+b)/2
  if(g){
   if(a!==27.245&&a!==44.426)g.rect(f,236.714,mid,.061,b-a,.042)
   continue
  }
  const p=(u,v)=>f.p(u,level(v),v)
  f.b.quad(p(234.21,b),p(236.848,b),p(236.848,a),p(234.21,a),0xc4b8a6,M.CONCRETE)
  f.b.quad(p(236.848,a),p(236.848,b),f.p(236.848,.099,b),f.p(236.848,.099,a),0xafa593,M.CONCRETE)
  if(a===27.245||a===44.426)continue
  const n=Math.ceil((b-a)/2.024)
  for(let i=0;i<=n;i++){
   if(i===n&&b!==44.426&&b!==51.318)continue
   const z=a+i*(b-a)/n
   f.pole(236.716,z,level(z)-.005,.931,.021,bronze,M.METAL,.021,6)
  }
  f.beam([236.716,level(a)+.911,a],[236.716,level(b)+.911,b],.053,.083,steel,M.METAL)
  f.beam([236.716,level(a)+.212,a],[236.716,level(b)+.212,b],.031,.032,bronze,M.METAL)
 }
 if(g)return
 f.box(237.036,.191,45.134,.396,.077,1.417,sill,M.CONCRETE)
 f.flat(237.638,.146,39.281,1.579,24.066,0xbc8773,M.BRICKWALK)
}

function coffee(f,l,g){
 const q=farmFrame(f)
 if(g){farmChairs(q,g);return}
 // Far end of the raised walk, round hanging sign and a narrow grouping
 // of tables against the glass.
 for(const [i,u] of farmTables.entries()){
  const t=q.sub(u,.692)
  counterFare(t,l,i,true)
  t.pole(0,0,.157,.696,.037,espresso,M.METAL,.037,7)
  t.pole(0,0,.148,.061,.19,bronze,M.METAL,.19,10)
  t.pole(0,0,.843,.04,.363,0x896b4d,M.PLANK,.366,14)
  for(let s of [-1,1]){
   const stool=t.sub(.612*s,.064,.11*s)
   stool.box(0,.592,0,.366,.04,.392,0x78634e,M.PLANK)
   for(let a of [-1,1]){
    if(l)for(let b of [-1,1])stool.pipe([s*.163*b,.154,a*.175],[s*.152*b,.569,a*.154],.013,bronze,M.METAL,.013,4)
    stool.pipe([s*.149,.557,a*.154],[s*.206,.949,a*.151],.016,bronze,M.METAL,.016,4)
   }
   stool.box(s*.197,.916,0,.047,.127,.379,0x76624e,M.PLANK)
  }
 }
 const signFrame=q.sub(-4.974,.598)
 signFrame.box(0,2.971,-.151,.067,.062,1.166,bronze,M.METAL)
 for(let v of [-.118,.176])signFrame.pole(0,v,2.633,.342,.013,bronze,M.METAL,.013,5)
 for(let a of [-west,west]){
  const t=signFrame.sub(0,0,a)
  t.disk(0,2.469,.022,.368,.368,espresso,M.PLANK,18)
  t.disk(0,2.469,.028,.318,.318,0x4a5039,M.METAL,18)
  sign(t,0,2.55,.034,.295,.093,'THE',chalk,'Serif',580)
  sign(t,0,2.419,.035,.514,.162,'FARM',chalk,'Serif',690,1)
 }
 sign(q,2.702,2.705,.143,2.224,.43,'THE FARM',chalk,'Serif',650,3)
 sign(q,2.691,2.374,.139,1.883,.115,'ORGANIC  COFFEE',chalk,'Sans',550,3)
 q.front(-5.269,1.532,.109,.728,.409,espresso)
 q.front(-5.269,1.539,.115,.67,.371,0xb84135)
 sign(q,-5.269,1.534,.121,.612,.195,'OPEN',chalk,'Sans',620,2,true)
 if(!l)return
 const r=rng(2450)
 for(let x of [-6.14,.733,6.497])pots(q,x,.458,r,l,.764,0xc5a967)
 for(let s of [-1,1]){
  const p=q.sub(-.591+s*.312,.099)
  p.front(0,1.686,0,.551,.812,chalk)
  for(let n=0;n<10;n++)p.front(0,1.982-.064*n,.006,n%5===0?.242:.411,.016,n%5===0?jade:0x958e79)
 }
}

function salon(f,l){
 const q=f.sub(234.191,34.528,east,.033)
 sign(q,1.451,2.76,.142,2.258,.217,'JONATHAN DAVID',chalk,'Sans',630,1)
 sign(q,1.436,2.567,.147,1.314,.11,'S A L O N',chalk,'Sans',510)
 if(!l)return
 // Framed hair colour swatches against a translucent film at chair level.
 for(let u of [-.851,.491,1.847]){
  q.front(u,1.216,.124,1.28,.914,0x9d9d95,M.BLINDS)
  q.front(u,1.819,.137,.793,.571,0x4e4541,M.PLANK)
  for(let i=0;i<4;i++)q.front(u+(i-1.5)*.169,1.846,.145,.146,.328,[0x5d382b,0x895d4a,0xac7952,0xc6a678][i],M.FABRIC)
 }
}

function parkRow(f,l,g){
 solid(f,g,219.422,27.268,234.172,51.382,2.987,0xb7a98e)
 coffee(f,l,g)
 porch(f,l,g)
 if(g)return
 // The shed roof really does fall towards the hidden court. The two
 // shallow transverse spans shelter service doors, clear below 2.48 m.
 const x=219.327,X=235.981,z=27.283,Z=51.539
 const A=f.p(x,3.023,z),B=f.p(X,3.622,z),C=f.p(X,3.622,Z),D=f.p(x,3.023,Z)
 f.b.quad(D,C,B,A,0xa19684,M.GRAVEL)
 f.b.quad(f.p(x,2.869,Z),f.p(X,2.869,Z),C,D,brown,M.PLANK)
 f.b.quad(f.p(X,2.867,z),f.p(x,2.867,z),A,B,brown,M.PLANK)
 f.box(235.919,3.482,39.394,.212,.358,24.328,lintel,M.PLANK)
 f.box(235.921,3.666,39.393,.239,.051,24.349,steel,M.METAL)
 f.box(235.052,3.373,39.396,1.812,.108,24.295,soffit,M.STUCCO)
 for(let [v,d]of [[28.424,2.221],[42.465,3.501]]){
  f.box(217.693,2.713,v,3.621,.331,d,0x978d7f,M.CONCRETE)
  f.box(217.693,2.894,v,3.675,.084,d+.052,bronze,M.METAL)
 }
 for(let i=0;i<6;i++){
  const v=27.348+4.001*i
  const t=f.sub(234.184,v+2.006,east,i>=2?.154:i===1?.039:.001)
  t.box(1.959,1.621,.214,.314,3.111,.49,wall,M.STUCCO)
  t.box(1.964,3.101,.787,.168,.232,1.884,brown,M.PLANK)
  glass(t,l,0,1.759,.004,3.687,2.581,3,espresso,i<1?0x838780:0x777369,i===0?M.BLINDS:M.GLASS,.067,2.449)
  t.box(0,.347,.061,3.733,.493,.239,brick,M.BRICK)
  if(i!==3){
   const n=['2418','2426','2434','','2442','2450'][i]
   door(t,i===5?1.297:-1.258,.174,1.164,2.463,bronze,l,n,false,M.GLASS,false,.148)
  }
  if(l)t.box(.854,3.122,.696,.262,.036,.082,0xeac88f,M.GLOW)
 }
 salon(f,l)
 const yard=f.sub(219.412,39.34,west)
 for(let x of [-9.012,-5.533,-1.738,3.142,7.372]){
  door(yard,x,.018,1.16,2.444,brown,l,'',false,M.BLINDS)
  glass(yard,l,x+1.688,1.781,.009,1.683,.851,2,bronze,smoke,M.BLINDS)
 }
 const rear=f.sub(226.492,51.389)
 door(rear,-4.697,.017,1.23,2.422,brown,l,'',false,M.BLINDS)
 rear.box(1.833,.422,.076,10.981,.608,.145,brick,M.BRICK)
 for(let j=0;j<20;j++)rear.box(-3.223+j*.501,1.898,.129,.049,2.341,.084,0x8c8070,M.PLANK)
 for(let [u,v]of [[223.715,32.113],[227.88,46.314],[230.85,45.844]])plant(f,l,u,v,3.087+(u-219.422)*.036,1.612,1.881,.967)
 f.box(233.329,3.935,47.56,.092,.713,6.394,brown,M.METAL)
 if(l)for(let i=0;i<47;i++)f.box(233.386,3.941,44.394+i*.138,.065,.883,.079,bronze,M.PLANK)
}

export const raraSites=[
 site(59737,4.682,corner),
 site(59736,3.652,parkRow,{grade:walkGrade,extent:extent(234,27,239,52)})
]
