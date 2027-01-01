// 2310 El Camino Real. The doors are on the parking side. A small
// portion of the Cambridge roof hangs over the corner sidewalk.
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {northPanda} from './calYaleSouthParking.js'
import {sign,pic,textFit} from './atlas.js'
import {site,apron,solids,bollard,ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {glazing,entry,counter,tablet} from './display.js'
import {sash,enamel,ink,aluminum,units,service,downpipe} from './calAshMasonry.js'
import {chair} from './calAshPatios.js'
import {bush,tuft} from './garden.js'
import {lot,row,bed,hedge,lip,tarmac,access,stripedLot,arrow} from './calYaleLots.js'

const stone=0xb6aa9d,charcoal=0x62585a,red=0xac3029,pearl=0xe9e6dd,silver=0xb3b8bb
const cornice=0xd7d3c7,stucco=0xe3dece,roof=0x958e85,tan=0xc99553,wood=0x8a542e
const east=-215.205,nose=-214.48,south=-79.226,line=-86.208,north=-89.479
const tower=-220.139,join=-225.114,west=-238.205
const landscape=apron()
landscape.put(ash(null),[-238.27,-91.264,-221.846,-91.242,-214.46,-90.543,
 -214.46,-89.367,-226.631,-89.373,-238.27,-89.576],.142,0xbfb6a3,M.CONCRETE)
landscape.slab(-239.491,-238.204,-91.307,-89.669,0xbfad9c,M.CONCRETE,.145)
bed(landscape,-222.794,-221.774,-92.858,-91.798)
landscape.slab(-250.961,-215.178,-78.431,-57.493,0x756f68,M.ROAD,tarmac)
landscape.slab(-251.512,-238.492,-90.118,-78.424,0x78716a,M.ROAD,tarmac+.002)
landscape.put(ash(null),[-249.402,-92.376,-241.018,-92.344,-239.574,-90.094,
 -250.835,-90.094],.149,0xb1a28f,M.CONCRETE)
landscape.slab(-238.505,east-.012,south-.987,-77.487,0xc5b696,M.CONCRETE,.163)
landscape.slab(-216.883,-215.192,-77.493,-72.148,0xd5c5ae,M.CONCRETE,.16)
landscape.slab(-236.673,-229.947,-79.482,-77.152,0xd1c1aa,M.CONCRETE,.16)
landscape.slab(-224.459,-221.416,-77.926,-77.234,0xe4b94b,M.AGGREGATE,.178)
bed(landscape,-239.467,-237.422,-90.563,-81.312)
bed(landscape,-240.229,-238.728,-79.229,-73.231)
bed(landscape,-240.182,-237.403,-62.845,-57.617)
bed(landscape,-237.396,-224.762,-60.319,-57.456)
bed(landscape,-222.749,-215.102,-65.063,-59.36)
bed(landscape,-233.812,-232.915,-78.822,-76.827)
bed(landscape,-227.482,-226.374,-78.915,-76.68)
bed(landscape,nose,-213.601,-89.112,line-.011)
bed(landscape,east-.011,-214.358,line+.005,-79.435)
bed(landscape,-219.782,-215.468,south,-78.613)
bed(landscape,-216.709,-215.12,-77.364,-72.52)
const stalls=lot(
 row(-218.33,-74.829,-2.559,0,-pi/2,[0],5.204,false),
 row(-222.814,-74.821,-2.766,0,-pi/2,[[1,3],0,0,[0,17],0,[6,1]],5.216,false),
 row(-226.369,-63.138,-2.642,0,pi/2,[[1,9],0,[0,6],[3,14],0],5.441,false),
 // The two-way aisle continues to the credit union. Park along
 // the hedge, keeping the exit under the arrow clear to Cambridge.
 row(-248.893,-87.19,0,2.996,pi,[[10,11],[8,6],[3,14],[1,12],[6,0],[1,4],0,[9,1],[0,12],0]),
 row(-241.293,-78.804,-2.707,0,-pi/2,[[2,0]],4.827,false)
)
function lotLamp(q,l){
 q.pole(0,0,.152,.664,.256,0xc2b8a9,M.CONCRETE,.242,10,'end')
 q.box(0,3.087,0,.123,4.648,.136,sash,M.METAL,31)
 q.box(0,5.334,0,.137,.14,.844,sash,M.METAL,31)
 q.box(0,5.369,.526,.421,.148,.664,ink,M.METAL,63)
 if(l)q.box(0,5.289,.556,.326,.026,.416,0xffeac8,M.GLOW,63)
}
function parking(f,l,g){
 northPanda(f,l,g)
 for(let [x,z]of [[-215.918,-72.89],[-240.178,-67.587]]){
  if(g)bollard(g,f,x,z,.247)
  else lotLamp(f.sub(x,z,pi/2),l)
 }
 const post=f.sub(-220.879,-77.649)
 if(g)g.disc(post.x,post.z,.073)
 else{
  post.pole(0,0,.171,2.812,.035,aluminum,M.METAL,.035,7,false)
  post.box(0,2.588,.063,.426,.711,.061,0xf3eede,M.METAL,63)
  post.front(0,2.708,.097,.383,.421,0x234985,M.METAL)
  if(l){
   sign(post,0,2.686,.104,.301,.306,'♿',pearl,'Sans',625,1)
   sign(post,0,2.376,.104,.371,.093,'PARKING',0x284e7d,'Sans',650,1)
  }
 }
 for(const strip of [[-239.554,-78.611,-239.593,-73.662,.994,.71],
  [-238.239,-59.147,-225.147,-59.442,1.232,1.167],
  [-221.573,-64.122,-215.895,-64.181,1.056,.986],
  [-215.772,-63.612,-215.782,-59.641,1.124,.991]])hedge(f,g,l,...strip)
 for(const e of [[-238.637,-73.196,-238.612,-79.148],[-240.21,-73.223,-240.212,-79.148],
  [-239.512,-90.578,-239.516,-81.324],[-240.169,-62.89,-237.422,-62.876],
  [-237.422,-62.876,-237.422,-60.32,.191],[-237.422,-60.32,-224.706,-60.318],
  [-222.728,-65.13,-215.161,-65.127],[-222.768,-59.346,-222.728,-65.13,.191],
  [-238.406,-77.442,-224.458,-77.442],[-221.41,-77.442,-216.798,-77.442]])lip(f,g,l,...e)
 if(g)return stalls.block(g)
 stalls.mark(f,l)
 if(!l)return
 access(f.sub(-218.327,-73.65,-pi/2))
 stripedLot(f.sub(-220.572,-74.832,-pi/2),l,5.207,1.87)
 arrow(f.sub(-218.538,-70.662,pi))
 arrow(f.sub(-218.496,-67.112))
 arrow(f.sub(-244.573,-87.31,pi/2))
 arrow(f.sub(-241.196,-87.31,-pi/2))
}
function planters(f,l,g){
 const R=rng(2310)
 for(let [x,z,X,Z,offset]of [[-214.37,-86.184,-214.357,-79.471,.38],
  [-219.778,-78.592,-215.412,-78.592,-.326],[-215.181,-77.339,-215.184,-73.182,.816]]){
  const q=span(f,x,z,X,Z)
  if(g){
   g.rect(q,0,offset*.48,q.len,Math.abs(offset)*1.89,.081)
   continue
  }
  q.box(0,.466,0,q.len,.681,.167,stucco,M.STUCCO,31)
  q.box(0,.837,0,q.len+.025,.061,.201,pearl,M.STONE,31)
  for(let s of [-1,1])q.box((q.len-.149)*s*.5,.495,offset,.155,.735,Math.abs(offset)*2,stucco,M.STUCCO,31)
  q.box(0,.483,offset,q.len-.301,.557,Math.abs(offset)*1.718,0x835c43,M.SOIL,31)
  if(!l)continue
  for(let i=0,n=Math.ceil(q.len/.405);i<n;i++){
   const u=((i+.5)/n-.5)*(q.len-.154)
   if(offset<.612)tuft(q,u,.731,offset+R.b(-.14,.128),R.b(.454,.677),R.b(.203,.491),R.pick([0x948c43,0x989856,0x7d893c]),R)
   if(offset>0&&i%3===0)tuft(q,u,.18,-.276,.461,.369,0x94934d,R)
  }
 }
 // The sidewalk widens beside this bed. Keep the dropped Cambridge
 // approach clear for the diagonal walk to the crossing.
 if(g)return g.rect(f,-214.031,-87.684,.826,2.784,.048)
 for(let j=0;j<6;j++){
  const u=-214.039+R.b(-.12,.12),z=-88.719+.419*j
  if(l)bush(f,u,.194,z,.468,R.b(.893,1.151),R.pick([0x712f29,0x792e28,0x563732,0x4b5129]),R,1)
  else f.box(u,.661,z,.72,.849,.584,0x672d2a,M.SHRUB,31)
 }
}
// Painted sign faces with a bamboo sprig and separate raised rims.
function seal(q,l,x,y,r){
 const uv=pic('2310 circular bamboo',196,196,c=>{
  c.translate(98,98)
  for(const [rad,colour]of [[96,'#f7f2ea'],[93,'#302d33'],[91,'#f7f2ea'],[67,'#342829'],[65,'#b52421']]){
   c.fillStyle=colour
   c.beginPath()
   c.arc(0,0,rad,0,pi*2)
   c.fill()
  }
  for(const [type,s]of [['PANDA EXPRESS',1],['CHINESE KITCHEN',-1]])for(let i=0;i<type.length;i++){
   c.save()
   c.rotate(s*(i-(type.length-1)*.5)*(s===1?.217:.186))
   textFit(c,type[i],0,-s*79,15,15,'Sans',810,'#242328')
   c.restore()
  }
  c.save()
  c.rotate(.228)
  c.fillStyle='#ffead9'
  for(let j=-2;j<=1;j++)c.fillRect(-3,j*23,6,21)
  for(const [y,s]of [[24,1],[0,-1],[-24,1]]){
   c.save()
   c.translate(0,y)
   c.scale(s,1)
   c.beginPath()
   c.moveTo(0,0)
   c.quadraticCurveTo(8,-20,42,-24)
   c.quadraticCurveTo(34,-7,0,0)
   c.fill()
   c.restore()
  }
  c.restore()
 })
 q.pipe([x,y,.014],[x,y,.187],r,red,M.METAL,r,l?28:14,'end')
 q.pipe([x,y,.172],[x,y,.218],r+.004,pearl,M.METAL,r+.005,l?28:14,'end')
 q.front(x,y,.225,2*r,2*r,0xffffff,M.SIGN,uv)
}
function masonry(q,l,a,b,z,h,c=stone,base=0){
 const w=b-a,H=h-base,x=(a+b)/2,y=(h+base)/2
 q.box(x,y,-.085+z,w-.006,H,.172,c,M.STONE,63)
 if(l!==2||H<.2)return
 const n=Math.ceil(w/1.097),m=Math.ceil(H/.588),R=rng(Math.round((.37+a+h)*611))
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),v=y+H*((i+.5)/m-.5)
  q.front(u,v,z+.007,w/n-.011,H/m-.012,tint(c,R.b(.882,1.116)),M.TRAVERTINE)
 }
}
function brightBay(q,l,a,b){
 const w=b-a,x=(b+a)/2,r=q.sub(x,-.077)
 if(l)glazing(r,0,w,.702,3.026,1,silver,l,0,0,.056,.385)
 else r.front(0,1.866,-.008,w,2.322,0x43505b,M.WINDOW)
 r.box(-w*.166,1.866,.016,.051,2.335,.102,silver,M.METAL,13)
 for(let y of [1.488,2.252])r.box(-w*.334,y,.011,w*.336,.047,.113,silver,M.METAL,45)
}
function facade(q,l,w,h,opening){
 let X=0
 for(let [a,b]of opening){
  masonry(q,l,X,a,0,h)
  masonry(q,l,a,b,0,.702)
  masonry(q,l,a,b,0,h,stone,3.026)
  brightBay(q,l,a,b)
  X=b
 }
 masonry(q,l,X,w,0,h)
 q.box(w/2,h-.058-(w>6?.009:0),.019,w+.057,.131,.176,pearl,M.METAL,63)
}
function wallName(q,l){
 const W=5.113,H=.563,u=4.012,y=3.527
 const word=pic('2310 express',396,56,(c,w,h)=>textFit(c,'PANDA EXPRESS',w/2,h/2,w-5,h-8,'Sans',840,'#fff',1,true))
 sign(q,u-.037,y-.072,.038,W,H,word,0x423d42)
 sign(q,u,y,.113,W,H,word,pearl)
 sign(q,.617,2.872,.062,1.125,.389,'2310',ink,'Sans',840,1,false,true)
 if(!l)return
 q.box(u,y-.031,.054,4.912,.136,.082,0x665c5a,M.METAL,63)
}
function whiteEnd(f,l){
 const w=line-north,q=f.sub(nose,line,-pi/2),h=4.397,a=.562,b=w-.419
 q.box(a/2,h/2,-.106,a,h,.222,stucco,M.STUCCO,15)
 q.box(w-.205,h/2,-.106,.426,h,.222,stucco,M.STUCCO,15)
 q.box((a+b)/2,.349,-.106,b-a-.006,.699,.226,stucco,M.STUCCO,15)
 q.box((a+b)/2,3.716,-.106,b-a-.006,1.414,.226,stucco,M.STUCCO,15)
 brightBay(q,l,a,b)
 seal(q,l,w*.509,3.713,.499)
 q.box(w/2,4.374,.104,w+.852,.164,.735,cornice,M.STUCCO,63)
 q.box(w/2,4.466,.141,w+.913,.058,.773,pearl,M.METAL,31)
 q.sub(-.01,-.367,pi/2).box(0,2.089,-.074,.778,4.178,.148,stucco,M.STUCCO,15)
}
function portal(f,l){
 const q=f.sub(join,south),w=tower-join,x=w*.5,h=5.732
 for(let a of [.677,w-.677])masonry(q,l,a-.677,a+.677,.02,h,charcoal)
 masonry(q,l,1.354,w-1.354,.02,h,charcoal,2.714)
 q.box(x,5.671,.097,w+.212,.135,.227,cornice,M.METAL,63)
 q.box(x,5.746,.111,w+.291,.053,.263,pearl,M.METAL,31)
 seal(q,l,x,4.271,.899)
 if(l){
  entry(q,x,-.096,w-2.668,2.713,silver,l,'2310',true,2.386,.172,true)
  for(let s of [-1,1]){
   q.front(x+s*.653,1.644,.008,.489,.681,pearl,M.MATTE)
   q.front(x+s*.653,1.841,.011,.438,.221,red,M.MATTE)
   for(let i=0;i<5;i++)q.front(x+s*.653,1.652-i*.061,.015,.406-(i%3)*.047,.027,sash,M.MATTE)
  }
 }else q.front(x,1.446,-.087,2.303,2.621,0x49535b,M.WINDOW)
}
function booth(q,l,wall){
 const accent=0xb03b32
 q.box(0,.857,0,.719,.071,1.043,tan,M.PLANK,63)
 q.box(0,.519,0,.077,.631,.076,ink,M.METAL,15)
 q.box(0,.222,0,.526,.071,.449,sash,M.METAL,31)
 for(let s of [-1,1]){
  if(wall){
   q.box(s*.717,.421,0,.524,.459,1.058,wood,M.PLANK,31)
   q.box(s*.718,.632,0,.563,.115,1.059,accent,M.FABRIC,31)
   q.box(s*.917,.901,0,.139,.866,1.093,red,M.FABRIC,31)
   q.box(s*.917,1.357,0,.149,.056,1.114,wood,M.PLANK,31)
  }else chair(q.sub(s*.608,0,s*pi/2,.183),l,wood,'rail')
 }
 if(l!==2)return
 q.box(.013,.964,-.353,.117,.155,.125,silver,M.METAL,29)
 q.box(.011,1.044,-.353,.081,.038,.071,pearl,M.MATTE,31)
}
function pendant(q,l){
 q.pole(0,0,2.283,.921,.011,ink,M.METAL,.012,4,false)
 q.pole(0,0,2.169,.182,.176,red,M.MATTE,.088,l===2?12:7,false)
 q.pole(0,0,2.158,.023,.162,0xffe1ac,M.GLOW,.166,8,'start')
}
function lunch(f,l){
 if(!l)return
 const back=f.sub(-225.042,-84.536,-pi/2)
 back.box(0,1.709,-.013,10.081,3.052,.119,0xe9dfca,M.STUCCO,15)
 back.box(0,.702,.064,10.066,1.026,.056,wood,M.PLANK,15)
 back.box(0,2.095,.058,10.071,.218,.063,red,M.MATTE,15)
 counter(back.sub(.792,1.944),5.719,1.151,.816,wood,ink)
 tablet(back,-1.528,1.927,1.192,l)
 for(let i=0;i<4;i++){
  const x=2.641-i*1.031
  back.box(x,2.558,.236,.982,.607,.149,ink,M.MATTE,31)
  back.front(x,2.554,.318,.901,.545,i===0?0xcd4332:0xfceacf,M.GLOW)
  back.front(x,2.716,.325,.764,.062,i===0?pearl:red,M.MATTE)
  if(l===2)for(let j=0;j<5;j++)back.front(x-.047,2.582-j*.058,.332,.628-(j%2)*.044,.021,sash,M.MATTE)
  back.box(x,1.26,1.816,.951,.265,.553,0x949085,M.METAL,63)
  back.box(x,1.577,1.909,.964,.068,.583,silver,M.METAL,63)
  back.pole(x-.42,1.635,1.151,.409,.026,aluminum,M.METAL,.026,5,false)
 }
 for(let [x,z,a,wall]of [[-216.626,-80.173,0],[-218.757,-80.193,0],
  [-216.112,-82.367,-pi/2],[-216.173,-84.729,-pi/2],[-215.364,-87.872,-pi/2],
  [-217.708,-88.644,0,1],[-219.869,-88.644,0,1],[-219.379,-82.372,0],[-219.388,-84.467,0]]){
  booth(f.sub(x,z,a),l,wall)
  pendant(f.sub(x,z),l)
 }
 f.box(-220.127,.727,-80.933,.11,1.06,3.278,wood,M.PLANK,31)
 f.box(-220.127,1.278,-80.931,.139,.085,3.292,ink,M.METAL,31)
 f.flat(-220.415,.186,-84.423,10.993,10.277,0xae9d85,M.TILE)
 f.box(-220.413,3.211,-84.431,10.975,.107,10.147,0xf7edcf,M.STUCCO,47)
}
function backOfHouse(f,l){
 const end=f.sub(west,-89.715),X=-226.736
 end.box((X-west)/2,1.498,2.798,X-west,3.039,5.587,stucco,M.STUCCO,30)
 end.box(6.823,1.522,7.659,9.866,3.086,4.253,0xcac3b9,M.STUCCO,29)
 end.box(.964,1.493,5.531,1.945,3.034,.064,stucco,M.STUCCO,9)
 f.box((X+join)/2,1.606,-84.412,join-X+.032,3.205,10.417,stucco,M.STUCCO,31)
 f.box(-230.333,4.074,-84.512,8.536,2.395,6.143,0xc7c4b6,M.VERTICAL_SIDING,31)
 for(let h of [3.824,4.195,4.564,4.936,5.306])f.box(-230.332,h,-84.517,8.691,.079,6.371,pearl,M.METAL,63)
 for(let [u,v]of [[-238.031,-89.677],[-237.901,-84.369],[-236.223,-79.957],[-226.851,-79.964]]){
  f.box(u,3.081,v,.214,.162,.204,cornice,M.METAL,31)
 }
 units(f,l,5.24,[[-231.347,-85.414,2.185,1.579,.426],[-227.802,-82.882,1.319,1.861,.617]])
 if(!l)return
 const q=f.sub(-236.31,-79.909)
 service(q,l,3.927,.071,0x857d74,1.057,2.174)
 service(f.sub(west,-89.714,pi/2),l,4.285,.055,0x9b9486,1.187)
 for(let u of [.617,9.16])downpipe(q,l,u,3.007,.141,0xb3ac9f)
 for(let u of [1.211,4.106,7.074]){
  q.box(u,2.748,.163,.352,.164,.159,sash,M.METAL,63)
  q.box(u,2.665,.164,.278,.042,.16,0xffeace,M.GLOW,47)
 }
 for(let i=0;i<3;i++){
  const x=6.021+.431*i
  q.box(x,1.461,.163,.359,.598,.262,0xa4a7a1,M.METAL,31)
  q.disk(x,1.527,.305,.193,.192,0x595856,M.GLASS,8)
  q.pole(x,.183,.17,1.018,.031,0x877163,M.METAL,.031,6,false)
 }
}
function draw(f,l){
 const E=f.sub(east,south,-pi/2),S=f.sub(tower,south),h=4.013
 const n=f.sub(nose,north,pi),w=nose-join
 n.box(w/2,2.197,-.139,w,4.428,.282,stucco,M.STUCCO,15)
 n.box(w/2,4.269,.041,w+.021,.135,.38,pearl,M.STUCCO,63)
 n.box(w/2,4.404,.211,w+.047,.151,.616,stucco,M.STUCCO,63)
 f.box((nose+join)/2,4.302,(line+north)/2,w-.04,.139,line-north-.08,roof,M.ROOF,63)
 f.box((join+east)/2,h-.109,(south+line)/2-.106,east-join-.033,.163,south-line+.043,roof,M.ROOF,63)
 f.box((join+tower)/2,4.43,south-2.868,tower-join,2.588,5.627,charcoal,M.STONE,30)
 f.box((join+tower)/2,5.701,south-2.807,tower-join+.092,.131,5.723,cornice,M.METAL,30)
 f.box((join+tower)/2,5.793,south-2.811,tower-join+.221,.061,5.839,pearl,M.METAL,30)
 f.box((join+nose)/2,4.186,line-.066,nose-join-.087,.44,.145,stucco,M.STUCCO,63)
 f.box(join+.112,3.628,(north+line)/2,.161,1.344,line-north,stucco,M.STUCCO,15)
 f.box((join+tower)/2,3.615,line+.674,tower-join-.046,1.317,1.462,stucco,M.STUCCO,15)
 whiteEnd(f,l)
 facade(E,l,south-line,h,[[1.222,3.496],[3.709,6.118]])
 facade(S,l,east-tower-.175,h,[[.927,3.124]])
 wallName(E,l)
 portal(f,l)
 backOfHouse(f,l)
 lunch(f,l)
 planters(f,l)
 parking(f,l)
}
function walls(f,g){
 solids(g,f,[[west,-226.733,-89.703,-84.134],[-236.315,join,-89.635,-79.917],
  [join,east,north,south],[east,nose,north,line],[-226.739,join,-89.54,south]])
 planters(f,0,g)
 parking(f,0,g)
}
export const panda={...site(44645,draw,walls,landscape),extra:stalls.add}
