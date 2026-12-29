// The two salons share a serving wall, but have different doors,
// counters, photographs, and lights. North is positive local x.
import {pi,sin,cos,tint,M} from './palette.js'
import {sign} from './atlas.js'
import {glazing} from './display.js'
import {archBand,iron,silver,bronze} from './millwork.js'
import {island} from './restaurantPrints.js'
import {vessel} from './ceramic.js'
import {goblet,rocks} from './stemware.js'
import {roadBike,classic} from './roadbike.js'
import {tavernaFloor,tavCorner,tavDoor,tavSketch,entranceBlue,
 tavPartition,counter800,lamps800,tables800,pairPitch,seat} from './tavernaPlan.js'
const white=0xf0efe6,chalk=0xede9da,sea=0x4a7584,oak=0xaf7542,chair=0x9eae96,hemp=0xbc995e
const ebony=0x3c3029,navy=0x1b4968,brass=0xba8e4a,glassGreen=0x384636
const high=3.534

function ironwork(q,l,s,w,h){
 const c=entranceBlue,scroll=0x223239
 for(let u of [-1,1]){
  q.box(u*(w/2-.104),h*.5,0,.134,h-.127,.086,c,M.PLANK)
  q.box(u*.251,1.223,0,.029,1.21,.113,0x6299b2,M.PLANK)
 }
 q.box(0,.344,0,w-.081,.558,.089,c,M.PLANK)
 q.box(0,.344,0,w-.251,.389,.127,tint(c,.861),M.PLANK)
 q.box(0,.346,0,w-.322,.307,.146,c,M.PLANK)
 q.box(0,2.136,0,w-.083,.324,.094,c,M.PLANK)
 q.box(0,.629,0,.518,.035,.128,tint(c,1.21),M.PLANK)
 if(!l)return
 for(let j of [-1,1])archBand(q.sub(0,.054*j,j<0?pi:0),0,1.801,0,.481,.239,.1,c,M.PLANK,l,14)
 q.box(0,1.307,0,.016,1.369,.027,scroll,M.METAL)
 for(let s of [-1,1]){
  q.box(s*.202,1.222,0,.013,1.147,.022,scroll,M.METAL)
  for(let i=0;i<3;i++){
   let p=[s*.192,.667+.388*i,.019]
   for(let j=0;j<=17;j++){
    let a=j*.355,r=.116-.005*j
    let v=[s*(.099+r*cos(a)),.789+i*.391+sin(a)*r+j*.006,.019]
    q.pipe(p,v,.009,scroll,M.METAL,.009,4)
    p=v
   }
  }
 }
 archBand(q,0,1.797,.018,.414,.204,.014,scroll,M.METAL,l,14)
 for(let j of [0,1,2])q.disk(0,.72+.474*j,.018,.025,.032,scroll,M.METAL,8)
 q.box(-s*.294,1.164,.059,.058,.363,.032,iron,M.METAL)
}
export function entrance800(b,l){
 const q=tavCorner(b)
 q.box(0,-.058,.108,3.27,.105,.637,0xb4ab99,M.CONCRETE)
 tavDoor(b,l,null,ironwork)
 glazing(q,0,1.738,2.369,3.16,1,white,l,-.043,0,.091,.246)
 for(let s of [-1,1]){
  q.box(.881*s,1.603,-.013,.108,3.186,.224,white,M.PLANK)
  glazing(q,s*1.193,.544,.621,3.171,1,white,l,0,2.411,.059,.268)
  q.box(s*1.184,.237,0,.611,.808,.201,white,M.PLANK)
  q.box(s*1.184,.635,.031,.68,.086,.291,white,M.STONE)
  q.box(s*1.542,1.546,-.025,.195,3.379,.356,chalk,M.STUCCO)
 }
 const plaque=q.sub(0,.132,0,3.732)
 plaque.box(0,0,0,1.993,.382,.054,0x393b30,M.METAL)
 plaque.box(0,0,.029,1.942,.328,.02,white,M.STONE)
 sign(plaque,0,.007,.041,1.758,.224,'TAVERNA',0x292a23,'Serif',780,7)
 if(l){
  sign(q,0,2.73,.01,.406,.159,'800',white,'Serif',640,8)
  // Host stand and a small bowl of lemons beside the blue doors.
  const p=q.sub(1.293,.389,-.173)
  p.box(0,.471,0,.569,.933,.391,white,M.PLANK)
  p.box(0,.967,0,.644,.066,.477,white,M.STONE)
  for(let i=-2;i<=2;i++)p.box(i*.099,.465,.202,.093,.806,.021,chalk,M.PLANK)
  vessel(p,.031,1.001,0,.251,.105,.251,navy,M.GLAZE,undefined,12)
  for(let i=0;i<5;i++)p.ball(.031+.063*sin(1.5*i),i<4?1.096:1.143,.046*cos(i*1.5),.036,0xe5bc33,M.GLAZE,.037,.046,7)
 }
}

function wovenLight(p,l,crystal){
 const honey=0xd39b55,metal=0x72512e
 p.pole(0,0,high-.056,.067,.096,metal,M.METAL,.092,9)
 p.pole(0,0,2.661,high-2.677,.012,metal,M.METAL,.01,5)
 if(!l)return
 p.pole(0,0,2.519,.171,.035,metal,M.METAL,.042,9)
 p.ball(0,2.468,0,.073,0xffce70,M.GLOW,.086,.073,9)
 if(crystal){
  p.pole(0,0,2.656,.031,.361,brass,M.CHROME,.367,19)
  p.pole(0,0,2.552,.044,.357,honey,M.METAL,.365,18)
  for(let i=0;i<23;i++){
   const x=cos(2*pi*i/23),z=sin(2*pi*i/23)
   p.pipe([x*.345,2.656,z*.345],[x*.077,2.726,z*.077],.009,brass,M.CHROME)
   p.pipe([.343*x,2.617,.343*z],[.22*x,2.307,.22*z],.009,0xffce80,M.CHROME)
   for(let j=0;j<4;j++){
    const r=.323-j*.032
    p.ball(r*x,2.561-j*.091,r*z,.023,i%5===j?0xffdb96:0xeecc96,i%5===j?M.GLOW:M.CHROME,.043,.023,5)
   }
  }
  return
 }
 const n=l===2?26:15
 for(let i=0;i<n;i++){
  let a=i*2*pi/n,x=cos(a),z=sin(a),old
  for(let j=0;j<=7;j++){
   let r=.114+.203*sin((j/7+.08)*1.409),y=2.698-.062*j,t=[r*x,y,r*z]
   if(j)p.pipe(old,t,.008,i%2?honey:hemp,M.PLANK,.008,4)
   let angle=a+pi*2/n
   p.pipe(t,[cos(angle)*r,y,sin(angle)*r],j===7?.015:.006,j%2?oak:honey,M.PLANK,.006,4)
   old=t
  }
 }
}
function rushChair(v,l){
 v.box(0,.441,0,.43,.076,.419,hemp,M.FABRIC)
 for(let s of [-1,1]){
  v.beam([s*.202,.005,-.2],[s*.181,.894,-.246],.044,.043,chair,M.PLANK)
  v.beam([s*.201,.008,.191],[s*.194,.422,.157],.04,.042,chair,M.PLANK)
  if(l)v.box(s*.189,.213,0,.027,.027,.392,chair,M.PLANK)
 }
 v.box(0,.848,-.241,.421,.086,.047,chair,M.PLANK)
 v.box(0,.574,-.217,.395,.039,.042,chair,M.PLANK)
 if(!l)return
 v.box(0,.188,.176,.379,.024,.029,chair,M.PLANK)
 for(let i=-2;i<=2;i++)v.beam([i*.053,.568,-.22],[i*.062,.825,-.24],.023,.024,chair,M.PLANK)
 if(l===2)for(let j=-5;j<=5;j++)v.box(j*.037,.477,0,.015,.007,.39,0xc6a667,M.PLANK)
}

function dinner(p,l,busy){
 p.box(0,.742,0,.813,.068,pairPitch-.007,0xba8750,M.PLANK)
 p.box(0,.712,0,.793,.023,.702,0x96603e,M.PLANK)
 p.pole(0,0,.058,.651,.065,0x433b2b,M.METAL,.053,7)
 p.pole(0,0,.013,.056,.318,0x403329,M.METAL,.173,9)
 for(let d of [-1,1]){
  rushChair(p.sub(d*seat,0,d*pi*.5),l)
  if(!l)continue
  const q=p.sub(d*.233,0,pi*.5*d,.779)
  q.pole(0,0,.004,.022,.106,chalk,M.GLAZE,.139,12)
  q.pole(0,0,.026,.004,.106,white,M.GLAZE,.109,12)
  if(busy){
   for(let i=0;i<5;i++){
    let v=q.sub(.05*cos(i*1.407),.033*sin(i*1.407),i*.984)
    v.ball(0,.047,0,.034,[0xac602d,0xc89953,0x769239,0xb7401e,0x65813c][i],M.MATTE,.018,.042,6)
   }
  }else{
   q.box(0,.051,0,.182,.041,.071,white,M.FABRIC)
   q.box(.022,.072,.004,.048,.004,.069,0xede7d9,M.FABRIC)
  }
  if(l!==2)continue
  goblet(q.sub(-.153,-.163),l,busy?0x732c22:0,.204)
  rocks(q.sub(.145,-.153),l,.109,.03,.036)
  q.box(.164,.006,0,.014,.011,.208,silver,M.CHROME)
  q.box(-.16,.006,.023,.012,.01,.145,silver,M.CHROME)
  for(let i=-1;i<=1;i++)q.box(-.16+i*.008,.008,-.074,.004,.008,.066,silver,M.CHROME)
 }
 if(!l)return
 p.pole(0,-.263,.78,.083,.039,0xcebea0,M.GLAZE,.043,8)
 p.ball(0,.873,-.263,.013,0xffbf53,M.GLOW,.024,.012,6)
}
function flowers(p,l){
 const pot=0xd5b190
 vessel(p,0,0,0,.22,.253,.22,pot,M.GLAZE,
  [[.461,0],[.872,.174],[1,.645],[.576,.973],[.598,1],[.506,1],[.482,.804]],14)
 for(let j=0;j<9;j++){
  const a=j*2.395,x=cos(a)*.159,z=sin(a)*.163,y=.527+.131*cos(a*4)
  p.pipe([0,.213,0],[x,y,z],.004,0x58763e,M.PLANK)
  p.ball(x,y,z,.039,j%3?0x526d34:0x668440,M.MATTE,.068,.043,5)
  p.ball(x*.834,y-.053,z*.894,.026,j%4?0xf8a037:0xf1cd57,M.GLAZE,.032,.025,6)
  if(l===2)p.ball(x*.625,y-.116,z*.697,.032,0x556d36,M.MATTE,.023,.043,5)
 }
}
function print(f,l,id,tall=false){
 const w=tall?.719:.906,h=tall?.953:.718
 f.box(0,0,0,w,h,.058,white,M.PLANK)
 f.box(0,0,.034,w-.052,h-.052,.021,0xd5d1c6,M.MATTE)
 f.front(0,0,.046,w-.087,h-.085,0xf8f7ed,M.MATTE)
 if(l)f.front(0,0,.05,w-.284,h-.271,0xffffff,M.SIGN,island(id))
}
function panels(f,w,l,color=sea){
 f.box(0,high*.5,-.096,w,high+.041,.193,color,M.STUCCO)
 f.box(0,1.017,.039,w,.062,.102,white,M.PLANK)
 f.box(0,.495,.009,w,1.014,.06,0xe2e3d9,M.PLANK)
 f.box(0,.096,.048,w,.168,.053,white,M.PLANK)
 f.box(0,high-.092,.052,w,.17,.128,white,M.PLANK)
 f.box(0,high-.179,.044,w,.033,.066,chalk,M.PLANK)
 if(l){
  const n=Math.round(w/.772)
  for(let j=0;j<n;j++)f.box(((j+.5)/n-.5)*w,.56,.053,w/n-.062,.713,.031,white,M.PLANK)
 }
}
function grille(p,l,small){
 const L=small?2:4,w=.683,deep=.366
 p.box(0,0,-.061,L*w,1.369,.128,0x3e271e,M.PLANK)
 const c=small?chalk:oak
 for(let j=0;j<=L;j++)p.box((j-L*.5)*w,0,.154,.049,w*2,deep,c,M.PLANK)
 for(let j=-1;j<=1;j++)p.box(0,j*w,.14,L*w+.058,.058,deep,c,M.PLANK)
 if(!l)return
 for(let i=0;i<L;i++)for(let d of [-1,1]){
  let q=p.sub((i+.5-L*.5)*w,.224,0,d*w*.5)
  for(let s of [-1,1])q.beam([s*.314,-.32,0],[-s*.314,.33,0],.03,.213,c,M.PLANK)
  for(let t of [-1,1])for(let k=-2;k<=2;k++){
   let x=k*.103,y=t*(.268-.034*(k%2))
   q.pipe([x,y,-.142],[x,y,.092],.044,(i+k)%2?0x372328:glassGreen,M.GLAZE,.038,7)
   q.disk(x,y,.096,.023,.023,k%3?0x493b2b:0x996044,M.METAL,7)
  }
 }
}

function amphora(q,l,kind){
 const c=[0x42592d,0x4a3427,0x2d4341,0x4b2023][kind%4]
 q.pole(0,0,0,.199,.043,c,M.GLAZE,.044,7)
 if(!l)return
 q.pole(0,0,.199,.049,.044,c,M.GLAZE,.018,7)
 q.pole(0,0,.247,.083,.017,c,M.GLAZE,.015,7)
 q.pole(0,0,.316,.022,.021,kind%2?0x852c26:0xc99e60,M.METAL,.021,7)
 q.pole(0,0,.037,.089,.045,kind%5?0xe6dcc7:0xb39262,M.MATTE,.046,7)
}
function wineBar(p,l,L,small){
 const w=small?2.966:3.026,d=small?1.868:2.397
 const wall=p.sub(0,-d)
 panels(wall,L+.034,l,small?sea:white)
 wall.box(0,1,-.009,w,1.988,.452,ebony,M.PLANK)
 wall.box(0,1.466,.226,w,.914,.023,0x757269,M.GLASS)
 grille(wall.sub(0,.109,0,2.774),l,small)
 p.box(0,.511,0,L,1.022,.741,0xe7e5da,M.PLANK)
 p.box(0,1.089,0,L+.125,.129,.963,0xe9ddc9,M.STONE)
 p.box(0,1.061,.483,L+.124,.025,.026,white,M.GLAZE)
 p.box(0,.137,.379,L,.143,.091,0xd3d1c4,M.PLANK)
 p.box(0,.196,.59,L-.281,.031,.038,brass,M.CHROME)
 const inner=p
 for(let t of [-1,1]){
  p.box(t*(L/2-.101),.546,-.503,.193,1.082,1.766,white,M.PLANK)
  p.box(t*(L/2-.126),1.084,-.502,.343,.127,1.886,0xe7dccb,M.STONE)
 }
 if(!l)return
 for(let j=0;j<5;j++){
  const a=inner.sub((j-2)*(L-.543)*.215,.389)
  const width=(L-.66)*.203
  a.box(0,.61,0,width,.694,.071,chalk,M.PLANK)
  a.disk(0,.581,.047,.131,.137,0x3b7d8b,M.GLAZE,15)
  for(let k=0;k<9;k++)a.disk(.088*cos(.698*k),.58+.09*sin(.698*k),.053,.018,.018,0x194c5e,M.GLAZE,5)
  if(j%2===0)a.pipe([0,.187,0],[0,.191,.209],.015,brass,M.CHROME)
  if(small||j>1){
   const s=p.sub((j-2)*.856,.924)
   s.pole(0,0,.016,.072,.219,0x37332b,M.METAL,.165,9)
   s.pole(0,0,.084,.629,.036,iron,M.METAL,.031,7)
   s.pole(0,0,.706,.113,.217,0x694231,M.FABRIC,.229,12)
   s.box(0,.885,.193,.364,.296,.088,0x5a3b2d,M.PLANK)
  }
 }
 for(let i=0;i<3;i++){
  const y=.997+i*.372
  wall.box(0,y,.258,w,.04,.271,small?white:oak,M.PLANK)
  wall.box(0,y-.019,.335,w-.04,.017,.068,0xffdb9d,M.GLOW)
  for(let j=0;j<21;j++){
   if(j%7===5&&i!==1)continue
   amphora(wall.sub((j-10)*.131,.287,0,y+.026),l,j+3*i)
  }
 }
 for(let j=-2;j<=2;j++)amphora(p.sub((small?-.931:1.786)+j*.136,-.105,0,1.156),l,5-j)
 const plate=p.sub(.116,.105,0,1.156)
 vessel(plate,0,0,0,.416,.113,.416,0x5e8494,M.GLAZE,undefined,13)
 for(let j=0;j<8;j++)plate.ball(.128*cos(j*2.398),.126+.021*(j%3),.098*sin(j*2.398),.05,j%2?0xe68024:0xeaa732,M.GLAZE,.047,.052,7)
 flowers(p.sub(-1.984,.111,0,1.154),l)
}

export function salons(b,l){
 const f=tavernaFloor(b)
 b.poly([tavSketch],f.y,0x623f2e,M.PLANK)
 // Match the irregular wall all the way around the chamfer. A full
 // rectangular ceiling here would pass straight through the nameplate.
 for(let i=0,j=tavSketch.length-2;i<tavSketch.length;j=i,i+=2){
  const p=k=>[tavSketch[k],f.y+high,tavSketch[k+1]]
  b.tri(f.p(0,high,-5.439),p(j),p(i),0xece4d0,M.STUCCO,[0,-1,0])
 }
 // The floor stops at the chamfer. A head above the glazing separates
 // the straight sill from the sloping fabric roof outside.
 const q=tavCorner(b)
 q.box(0,3.357,-.113,3.241,.528,.352,white,M.STUCCO)
 for(let [u,d,w,a] of [[-8.788,5.67,11.337,-pi/2],[.106,11.334,17.811,0]]){
  const wall=f.sub(u,-d,a)
  panels(wall,w,l,a?sea:white)
  if(a)for(let j=0;j<6;j++)print(wall.sub(-3.911+j*1.348,.073,0,2.024),l,j+1,j%3===2)
 }
 // Dining rooms on opposite faces of the retained wall at number 806.
 for(let s of [-1,1]){
  const wall=f.sub(tavPartition+.129*s,0,-pi*s/2)
  for(let [d,w] of [[1.13,2.231],[7.731,7.173]]){
   const p=wall.sub(s*d,0)
   panels(p,w,l,s>0?sea:white)
   if(w>4)for(let j=0;j<4;j++)print(p.sub((j-1.5)*1.419,.084,0,2.049),l,j+(s>0?11:7),j%3===0)
   else print(p.sub(0,.061,0,2.038),l,15+s,true)
  }
 }
 for(let d of [2.206,4.152])f.box(tavPartition,1.71,-d,.374,3.44,.132,white,M.PLANK)
 f.box(tavPartition,3.031,-3.191,.323,1.052,1.988,white,M.STUCCO)
 f.box(tavPartition,2.509,-3.169,.375,.103,2.091,chalk,M.PLANK)
 for(let [j,[x,d,w]] of counter800.entries())wineBar(f.sub(x,-d),l,w,j===1)
 // Behind the bar and opposite the long table.
 for(let u of [-7.649,6.134,7.999]){
  const p=f.sub(u,-11.176)
  p.box(0,1.237,0,1.297,2.479,.22,0xf7f4e6,M.PLANK)
  p.box(0,1.17,.128,1.111,2.324,.071,u>7?0x618b96:0xe5e4dc,M.PLANK)
  p.front(0,1.56,.171,.686,1.24,0x454a46,M.GLASS)
  p.box(-.459,1.117,.209,.05,.294,.092,silver,M.CHROME)
 }
 const host=f.sub(-.464,-2.104)
 host.box(0,.517,0,.942,.991,.531,white,M.PLANK)
 host.box(0,1.051,0,1.008,.087,.577,oak,M.PLANK)
 host.box(0,1.116,0,.361,.038,.258,0x48525a,M.METAL)
 const stand=f.sub(8.634,-3.056,pi/2)
 for(let j of [-1,1])stand.box(j*.587,1.146,0,.039,2.292,.463,bronze,M.METAL)
 for(let j=0;j<5;j++){
  stand.box(0,.424+j*.419,0,1.202,.031,.468,oak,M.PLANK)
  if(l)for(let k=0;k<6;k++)amphora(stand.sub((k-2.5)*.168,.062,0,.441+j*.419),l,j+k)
 }
 for(let [x,d,k] of lamps800)wovenLight(f.sub(x,-d),l,k)
 tables800(f,(p,n,k)=>{
  for(let j=0;j<n;j++)dinner(p.sub(0,(.5*(1-n)+j)*pairPitch),l,k&&j===n-1)
  if(l&&n>=3)flowers(p.sub(.034,-.151,0,.78),l)
 })
 if(!l)return
 for(let i of [0,1])roadBike(f.sub(.832+i*.188,-7.526-i*.372,.083*i),l,classic,i,i?0x91989e:0x79a4b5)
 for(let x of [-7.971,-3.614,.006,4.939,7.592])for(let d of [2.42,5.228,8.131]){
  f.pole(x,-d,high-.029,.03,.109,white,M.PLANK,.107,10)
  f.pole(x,-d,high-.035,.008,.075,0xffe0b6,M.GLOW,.074,9)
 }
 const projector=f.sub(-4.344,-3.159)
 projector.box(0,3.377,0,.049,.32,.048,iron,M.METAL)
 projector.box(0,3.204,0,.357,.094,.261,white,M.METAL)
 projector.box(0,3.166,0,.329,.049,.231,0x504638,M.METAL)
 projector.disk(.085,3.208,.137,.042,.047,iron,M.GLASS,12)
}


// Join the fabric on both streets to the diagonal canopy along a single
// raised seam. Coordinates refer to the hinge and the outer valance.
export function linen800(b,l){
 const hinges=[[-9.201,449.993],[-9.156,442.362],[-9.094,434.189],[-11.454,432.028],[-17.54,432.013],[-23.613,432.018]]
 const edge=[[-7.882,450.005],[-7.797,442.367],[-7.772,433.603],[-10.937,430.726],[-17.528,430.687],[-23.618,430.716]]
 const at=([x,z],y)=>[x,y,z],div=([a,b],[x,z],t)=>[a+(x-a)*t,b+(z-b)*t]
 const seam=(a,d,w,c=0xd6d1c1)=>b.tube(a,d,w,w,c,M.METAL,5)
 for(let i=0;i<5;i++){
  const n=[6,7,4,5,5][i]
  const inner=t=>at(div(hinges[i],hinges[i+1],t),3.623)
  const fore=(t,y=2.873)=>at(div(edge[i],edge[i+1],t),y)
  b.quad(fore(0),fore(1),inner(1),inner(0),0xf4f3ee,M.FABRIC)
  b.quad(fore(0,2.711),fore(1,2.711),fore(1),fore(0),0xeeeee9,M.FABRIC)
  if(!l)continue
  seam(fore(0,2.709),fore(1,2.709),.012,0xeadfcf)
  seam(inner(0),inner(1),.024)
  for(let j=0;j<n;j++){
   const t=j/n
   seam(inner(t),fore(t),j===0?.019:.007)
   if(j===0){
    const foot=at(div(hinges[i],hinges[i+1],t),2.667)
    seam(foot,fore(t,2.827),.018,0xb7b5ac)
   }
  }
 }
 for(let i of [0,5]){
  const a=at(hinges[i],3.623),f=at(edge[i],2.873)
  b.tri(a,f,at(hinges[i],2.873),0xdedfd9,M.FABRIC)
  seam(a,f,.016)
 }
}
