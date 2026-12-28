// The original clay gables wrap the front and flanks. Set back between
// them are a U-shaped terrace, the center service penthouse and the
// Cowper-side plant enclosure. Public access is from the south pergola.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {sign} from './atlas.js'
import {roofAt,openRoof,coreRoof,yuccas7,posts7,pergolas7} from './presidentRoofPlan.js'
import {terraceBar,ivy7,yucca} from './presidentBar.js'
import {terraceFurnish} from './presidentRattan.js'
import {frameArt,vase} from './graduateCraft.js'
import {movingLanding} from './graduateLobby.js'
import {cotto488,pattern488} from './graduatePrint.js'
import {liftX,liftZ,upperY} from './graduateLift.js'
import {west,east,front,back} from './graduatePlan.js'
const ivory=0xf5ecdc,white=0xece1cb,stone=0xe3d3b5,clay=0xb16542,metal=0x34312e,
 bronze=0xb47b46,leather=0x654123,walnut=0x47291b,cedar=0x845235,linen=0xeee0b4,lamp=0xffd890
const p=pi/2,pair=[-1,1]
const [W,N,E,S]=openRoof,[L,T,R,B]=coreRoof
function pavers(f,x,z,X,Z){
 const w=X-x,d=Z-z,m=Math.ceil(w/1.238),n=Math.ceil(d/1.281)
 const uv=cotto488()
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)
  f.flat(x+(i+.5)*w/m,0,z+(j+.5)*d/n,w/m,d/n,0xfff1dc,M.SIGN,uv)
}
// The roof slab is cast around the shaft. A solid box through the cab
// would bisect both the view and the passenger on every trip.
function slab(f,x,z,X,Z){
 f.box((x+X)/2,-.336,(z+Z)/2,X-x,.609,Z-z,white,M.STUCCO)
}
function slope(f,L,D,Y,l){
 const z=.088,C=clay
 f.b.quad(f.p(-L/2,Y,z),f.p(L/2,Y,z),f.p(L/2,-.71,z-D),f.p(-L/2,-.71,z-D),C,M.TILE,[0,1,0])
 if(!l)return
 const n=Math.ceil(L/.226)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*L
  f.pipe([x,Y,.088],[x,-.696,.088-D],.073,tint(C,.936+.079*cos(j*7.85)),M.TILE,.078,6,false)
 }
}
function roofShell(b,l){
 const f=roofAt(b)
 const x0=west+.026,x1=east-.036,z1=back-.02
 slab(f,x0,13.811,473.211,z1)
 slab(f,475.351,13.811,x1,z1)
 slab(f,473.211,13.811,475.351,21.683)
 slab(f,473.211,23.518,475.351,z1)
 // Hidden faces below the two eaves close the upper band over the
 // sixth-floor windows. The ridge drops away from the lounge.
 f.box((east+west)*.5,-.497,30.435,east-west,.731,.254,white,M.STUCCO)
 f.box((east+west)*.5,-.517,13.006,east-west-.174,.74,2.431,ivory,M.STUCCO)
 for(let x of [west+.134,east-.126])f.box(x,-.496,21.104,.207,.735,18.512,ivory,M.STUCCO)
 slope(roofAt(b,482.118,N-.307),31.273,4.334,1.061,l)
 slope(roofAt(b,W-.26,23.114,-p),14.994,3.304,1.054,l)
 slope(roofAt(b,497.426,23.114,p),14.956,3.302,1.061,l)
 for(let [q,w]of [[roofAt(b,W,22.794,-p),14.346],[roofAt(b,477.773,N),21.928]]){
  q.box(0,.494,-.117,w,1.108,.235,ivory,M.STUCCO,15)
  q.box(0,1.017+(w>19?.011:0),-.118,w+.039,.076,.289,stone,M.STONE)
  for(let j=0;j<Math.ceil(w/.351);j++){
   const n=Math.ceil(w/.351),x=(j/n-.5)*w
   q.pipe([x,1.044,-.136],[x+w/n,1.044,-.136],.134,
    tint(clay,.945+.132*sin(j*6.79)),M.TILE,.114,l?9:5)
  }
 }
 const wall=roofAt(b,477.739,S,pi)
 wall.box(0,.155,-.126,22.267,.404,.274,white,M.STUCCO)
 wall.box(0,.362,-.128,22.349,.085,.376,stone,M.STONE)
 wall.box(0,.071,-.477,22.258,.147,.616,stone,M.STONE)
 for(let y of [.474,.767,1.082])wall.box(0,y,-.028,22.212,.029,.037,0x9fa8a2,M.METAL)
 for(let j=0;j<=15;j++)wall.box(-11.08+j*1.479,.774,-.025,.042,.841,.053,metal,M.METAL)
 pavers(f,W,N,E,T+.007)
 pavers(f,W,T+.007,L,B)
 pavers(f,R,T+.007,E,B)
 pavers(f,W,B,E,S)
}

function door(q,l,s){
 q.box(0,1.123,.006,.826,2.246,.066,walnut,M.MAPLE)
 for(let r of pair){
  const f=q.sub(0,.013,r<0?pi:0)
  f.front(0,1.498,.029,.669,1.223,0xbeb78e,M.GLASS)
  f.front(0,.407,.029,.684,.586,cedar,M.MAPLE)
  f.front(0,.408,.033,.623,.511,leather,M.MAPLE)
  f.box(s*r*.282,1.138,.098,.038,.319,.041,bronze,M.METAL)
 }
}
function shell(b,l){
 const f=roofAt(b),z=(B+T)/2
 const block=(x,z,X,Z,h=3.317,c=ivory)=>f.box((x+X)*.5,h*.5,(z+Z)*.5,X-x,h,Z-z,c,M.STUCCO,15)
 const shaft=new Frame(b,liftX,liftZ,0)
 // Enclose the shaft and the two sliding pockets, leaving the bronze
 // doors free to translate on the lobby and rooftop tracks.
 shaft.box(1.03,(upperY+3.114)*.5,0,.133,upperY-3.132,2.347,walnut,M.PLANK)
 for(let s of pair)shaft.box(.016,upperY*.51,s*.983,2.169,upperY-.194,.184,metal,M.METAL)
 shaft.box(-1.013,upperY*.51,0,.128,upperY-.189,1.961,metal,M.METAL)
 block(L,T,R,21.482)
 block(L,21.424,473.279,B)
 block(473.237,23.697,475.407,B)
 block(478.263,21.478,R,B)
 block(475.281,B-.226,475.981,B)
 block(477.672,B-.226,478.309,B)
 block(473.432,21.46,475.436,21.598)
 block(475.316,23.67,475.453,24.978)
 block(473.19,21.624,475.327,21.714)
 block(478.123,21.425,478.315,25.019)
 f.box(476.824,2.779,24.965,1.822,.947,.309,ivory,M.STUCCO)
 f.box((R+L)*.5,3.325,z,R-L+.252,.204,B-T+.262,stone,M.STONE)
 f.box((R+L)*.5,3.475,z,R-L-.081,.104,B-T-.063,0xa3a69f,M.STONE)
 f.box(474.186,3.92,22.606,3.276,1.106,3.054,0xe4d6c4,M.STUCCO)
 f.box(474.179,4.498,22.613,3.403,.138,3.171,white,M.STONE)
 for(let x of [475.931,477.717])f.box(x,1.184,25.082,.116,2.348,.169,walnut,M.MAPLE)
 f.box(476.82,2.337,25.078,1.912,.149,.18,walnut,M.MAPLE)
 const entrance=roofAt(b,476.82,25.131)
 for(let s of pair){
  // Park the paired leaves back on their face plates.
  door(entrance.sub(s*1.281,.091,pi),l,s)
  entrance.box(s*1.12,2.143,.138,.182,.391,.204,bronze,M.METAL)
  entrance.box(s*1.117,2.162,.172,.133,.286,.177,lamp,M.GLOW)
 }
 entrance.box(0,2.669,.022,2.443,.463,.071,walnut,M.MAPLE)
 sign(entrance,0,2.683,.063,2.196,.241,'PRESIDENT’S TERRACE',linen,'Fraunces',723,3)
 movingLanding(b,l,true)
 const u=roofAt(b,476.722,21.467)
 u.box(0,1.475,.051,2.852,2.983,.181,ivory,M.STUCCO)
 u.box(0,.128,.156,2.87,.262,.085,walnut,M.MAPLE)
 u.box(0,1.662,.159,1.542,.717,.063,walnut,M.MAPLE)
 sign(u,0,1.769,.198,1.338,.198,'PRESIDENT’S TERRACE',linen,'Fraunces',718,3)
 sign(u,0,1.551,.199,1.147,.142,'ROOFTOP  ·  7',lamp,'Sans',736,6,true)
 const eastWall=roofAt(b,478.175,22.632,p)
 eastWall.box(0,1.461,-.014,2.318,2.921,.122,white,M.STUCCO)
 // The rooftop exit turns south. Put its direction in the view as the
 // doors draw back, even when the player arrives facing the end wall.
 eastWall.box(0,.11,.05,2.319,.22,.047,walnut,M.MAPLE)
 eastWall.box(0,.863,.221,1.632,.08,.368,walnut,M.MAPLE)
 eastWall.box(0,.701,.207,1.521,.246,.281,cedar,M.MAPLE)
 eastWall.box(0,.184,.196,1.372,.059,.242,cedar,M.MAPLE)
 for(let s of pair){
  for(let z of [.102,.291])eastWall.pole(s*.681,z,.016,.594,.039,walnut,M.MAPLE,.047,8)
  eastWall.front(s*.374,.695,.352,.716,.193,0x76402d,M.MAPLE)
  eastWall.ball(s*.374,.694,.37,.027,bronze,M.METAL,.028,.026,7)
  frameArt(eastWall,s*.857,1.844,.071,.336,.481,s<0?3:9,l)
 }
 vase(eastWall,-.53,.905,.231,.316,l,true)
 vase(eastWall,.61,.907,.234,.274,l,false)
 for(let i=0;i<4;i++){
  const t=eastWall.sub(.115,.217,i*.073)
  t.box(0,.921+i*.036,0,.294,.033,.214,i%2?0x713424:0x323c31,M.MAPLE)
  t.front(0,.92+i*.036,.109,.284,.026,0xc7b289,M.FABRIC)
 }
 eastWall.box(0,1.745,.083,1.323,.741,.074,walnut,M.MAPLE)
 eastWall.front(0,1.744,.121,1.274,.681,bronze,M.METAL)
 eastWall.front(0,1.742,.124,1.237,.655,0x49281e,M.PLANK)
 sign(eastWall,0,1.911,.131,.947,.151,'PRESIDENT’S',linen,'Fraunces',633,6)
 sign(eastWall,0,1.729,.132,.82,.161,'TERRACE',linen,'Fraunces',653,6)
 eastWall.front(-.017,1.563,.131,.521,.016,lamp,M.METAL)
 for(let d of pair)eastWall.beam([.17,1.563+d*.061,.132],[.259,1.563,.132],.017,.012,lamp,M.METAL)
 for(let i=0;i<2;i++)for(let j=0;j<3;j++){
  f.flat(475.4+(i+.5)*1.407,.001,21.498+(j+.5)*1.202,1.407,1.202,0xfff2d7,M.SIGN,pattern488())
 }
 f.flat(476.82,.007,24.766,1.617,.773,0x78472e,M.FABRIC)
 f.box(476.822,2.966,23.339,2.794,.156,3.569,ivory,M.STUCCO)
 for(let z of [22.661,24.278]){
  f.pole(476.773,z,2.597,.363,.149,lamp,M.GLOW,.141,8)
  f.pole(476.773,z,2.58,.036,.168,bronze,M.METAL,.163,8)
 }
}
function utility(b,l){
 const f=roofAt(b)
 f.box(488.812,1.651,22.968,.23,3.372,14.199,white,M.STUCCO)
 f.box(493.013,1.659,15.993,8.417,3.368,.293,ivory,M.STUCCO)
 f.box(493.015,1.635,29.861,8.447,3.346,.271,white,M.STUCCO)
 f.box(493.042,3.37,29.86,8.533,.117,.397,stone,M.STONE)
 f.box(488.819,3.396,22.964,.347,.158,14.287,stone,M.STONE)
 f.box(497.146,1.671,22.924,.324,3.358,14.194,ivory,M.STUCCO)
 if(!l)return
 const a=roofAt(b,488.647,21.995,p)
 for(let x of [-3.742,.354,4.12]){
  a.box(x,1.288,0,2.833,2.218,.134,0x85887b,M.METAL)
  for(let s of pair)a.box(x+s*1.396,1.292,.066,.081,2.249,.077,0x656c65,M.METAL)
  for(let j=0;j<27;j++)a.box(x,.254+j*.081,.087,2.789,.043,.057,0x676c62,M.METAL)
 }
 for(let i=0;i<3;i++)for(let j=0;j<4;j++){
  const x=489.725+1.079*i,z=24.841+1.121*j
  f.box(x,1.007,z,1.013,1.758,.957,0xbdbcb1,M.METAL)
  f.pole(x,z,1.917,.117,.351,0x626355,M.METAL,.344,9)
 }
}
export function presidentRoof(b,l){
 roofShell(b,l)
 shell(b,l)
 utility(b,l)
 terraceFurnish(b,l)
 terraceBar(b,l)
 pergola(b,l)
 strings(b,l)
 hearth(b,l)
 upperPassage(b,l)
 for(let [x,z,s]of yuccas7)yucca(roofAt(b,x,z),l,s)
}

function hearth(b,l){
 const q=roofAt(b,469.639,29.761,pi)
 const smoke=0x382320
 q.box(0,.791,.004,2.184,1.578,.158,white,M.STUCCO)
 q.box(0,.183,.318,2.003,.293,.626,0xb46541,M.TILE)
 q.box(0,1.381,.221,2.167,.386,.521,ivory,M.STUCCO)
 q.box(0,1.586,.215,2.281,.078,.591,stone,M.STONE)
 q.box(0,1.638,.22,2.322,.039,.646,white,M.STUCCO)
 for(let s of pair){
  q.box(s*.918,.709,.221,.333,1.368,.519,ivory,M.STUCCO)
  q.box(s*.624,.612,.411,.275,.791,.234,0xaa5135,M.BRICK)
  q.box(s*.498,.601,.276,.087,.755,.308,0x612e20,M.BRICK)
  q.box(s*.384,.912,.243,.097,.247,.181,smoke,M.BRICK)
 }
 // Broad shallow segmental arch, limewashed with exposed firebrick.
 q.box(0,.643,.167,1.523,1.031,.181,0xa7523b,M.BRICK)
 q.box(0,1.024,.41,1.28,.254,.237,0xae5d38,M.BRICK)
 q.box(0,.64,.29,.91,.743,.076,smoke,M.BRICK)
 q.box(0,.338,.477,1.634,.081,.339,0xb36341,M.BRICK)
 for(let i=-8;i<=8;i++){
  const x=.092*i,y=1.171-.171*(i/8)**2
  q.box(x,(1.396+y)*.5,.446,.092,1.398-y,.101,ivory,M.STUCCO)
  if(l)q.box(x,y-.039,.466,.089,.089,.167,i%3?0x8f4528:0xb65e3e,M.BRICK)
 }
 if(!l)return
 q.box(0,.449,.431,.755,.055,.183,0xeb601c,M.GLOW)
 const R=rng(595)
 for(let s of pair){
  q.pipe([s*.36,.416,.386],[-s*.321,.564,.545],.052,0x4a2616,M.BARK,.058,8)
  q.pipe([s*.395,.405,.581],[s*.271,.596,.363],.049,0x6e301e,M.BARK,.061,7)
  q.box(s*.398,.48,.548,.022,.219,.024,metal,M.METAL)
 }
 q.box(0,.505,.56,.803,.033,.031,metal,M.METAL)
 for(let j=-3;j<=3;j++){
  const x=j*.106
  q.pipe([x,.391,.533],[x,.562,.572],.009,metal,M.METAL,.012,6)
  q.ball(x,.559,.566,.018,bronze,M.METAL,.027,.016,6)
 }
 for(let j=0;j<27;j++){
  const x=R.b(-.317,.317),h=.594+.486*R()*(1-1.993*Math.abs(x)),z=R.b(.378,.536)
  const c=R.pick([0xf88c24,0xf98021,0xea4917])
  const bend=R.b(-.054,.077),m=[x+bend,.289+.474*h,z+.018]
  q.pipe([x,.461,z],m,.043,c,M.GLOW,.055,5,false)
  q.pipe(m,[x*.774-bend*.667,h,z+.012],.055,c,M.GLOW,.004,5,false)
  q.pipe([x,.447,z+.019],[x+.022,.403+h*.328,z+.062],.034,0xffd760,M.GLOW,.002,5,false)
 }
}
function wallLantern(q,l){
 q.box(0,1.97,.06,.13,.359,.141,bronze,M.METAL)
 q.box(0,1.971,.126,.183,.278,.164,lamp,M.GLOW)
 q.box(0,2.122,.14,.218,.047,.202,walnut,M.METAL)
 q.box(0,1.803,.133,.213,.046,.198,walnut,M.METAL)
 if(l)for(let s of pair)q.box(s*.079,1.965,.211,.013,.343,.016,metal,M.METAL)
}
function archScreen(q,l,w,operable=false){
 q.box(0,1.174,.042,w,2.313,.115,walnut,M.MAPLE)
 const r=w*.46
 q.arch(0,.106,.107,w-.091,2.166,0x5b422e,M.MAPLE,l?12:7)
 if(operable){
  for(let s of pair){
   q.front(s*r*.5,.844,.112,r-.033,1.381,cedar,M.MAPLE)
   q.box(s*.089,1.103,.14,.034,.19,.059,bronze,M.METAL)
  }
 }
 if(!l)return
 const m=operable?.411:1.635
 for(let k=0;k<24;k++){
  const j=k/24
  const y=1.539+(j-.5)*m
  if(y>2.222||y<=(operable?1.584:.244))continue
  const f=y>2.219-r?Math.sqrt(Math.max(.01,1-((y-2.219+r)/r)**2)):1
  q.box(0,y,.12,f*(w-.172),.022,.045,0x79522e,M.PLANK)
 }
 q.ring(0,2.227-r,.151,r,r,.048,walnut,M.MAPLE,14)
 for(let s of pair)q.box(s*(r+.021),(2.207-r)*.5,.132,.047,2.233-r,.057,woodColor,M.MAPLE)
}
const woodColor=0x57351f
function pergola(b,l){
 // Timber roof extensions cantilever south. Keep the double entrance
 // clear between the first and second runs.
 for(let k=0;k<pergolas7.length;k++){
  const [x,X]=pergolas7[k]
  const u=.5*(x+X),w=X-x,q=roofAt(b,u,B)
  for(let s of pair){
   if(k===2&&s===-1)continue
   const v=s*.5*w
   q.box(v,1.399,1.839,.156,2.808,.156,woodColor,M.MAPLE)
   q.box(v,2.651,1.837,.193,.183,.204,walnut,M.PLANK)
   q.box(v,.102,1.843,.17,.22,.179,walnut,M.METAL)
   q.beam([v,2.293,1.843],[v,2.753,1.35],.078,.092,cedar,M.PLANK)
  }
  q.box(0,2.734,1.837,w,.149,.168,woodColor,M.PLANK)
  q.box(0,2.756,.109,w,.174,.159,walnut,M.MAPLE)
  for(let y of [.47,.975,1.462])q.box(0,2.821,y,w,.119,.078,cedar,M.PLANK)
  const n=Math.ceil(w/.286)
  for(let i=0;i<n;i++)q.box(w*((i+.5)/n-.5),2.838,1.064,.05,.121,2.177,walnut,M.PLANK)
  const a=q.p(-w*.5,3.188,0),c=q.p(w*.5,3.188,0),d=q.p(-w*.5,2.909,2.309),e=q.p(w*.5,2.909,2.309)
  q.b.quad(a,d,e,c,clay,M.TILE)
  const under=([x,y,z])=>[x,y-.041,z]
  q.b.quad(under(c),under(e),under(d),under(a),cedar,M.PLANK)
  if(l){
   const n=Math.ceil(w/.142)
   for(let j=0;j<n;j++){
    const x=((j+.5)/n-.5)*w
    q.pipe([x,3.187,.001],[x,2.919,2.336],.068,tint(clay,.843+.176*sin(j*3.851)),M.TILE,.059,7)
   }
  }
  const m=k===1?4:2
  for(let j=0;j<m;j++)archScreen(q.sub(((j+.5)/m-.5)*w,.003),l,w/m-.18)
  for(let dx of [x+.276,X-.298])wallLantern(roofAt(b,dx,B+.131),l)
 }
}
function strings(b,l){
 const f=roofAt(b)
 for(let [x,z]of posts7)f.pole(x,z,.013,2.987,.033,metal,M.METAL,.028,7)
 const strings=[
  [467.049,17.29,470.315,19.417],[467.049,22.762,470.315,19.417],
  [467.049,22.762,470.315,24.969],[467.049,27.674,470.315,24.969],
  [467.049,27.674,473.274,29.755],[473.274,29.755,470.315,24.969],
  [473.274,29.755,475.578,27.146],[478.783,29.755,475.578,27.146],
  [478.783,29.755,481.067,27.146],[483.72,29.755,481.067,27.146],
  [483.72,29.755,487.177,27.146],[488.337,29.753,487.177,27.146],
  [488.337,29.753,488.323,25.072],[474.396,18.238,469.927,16.126],
  [474.396,18.238,478.668,16.129],[483.797,18.221,478.668,16.129],
  [483.797,18.221,488.211,16.129]
 ]
 for(let x of [469.927,478.668,488.211])f.pole(x,16.129,0,2.988,.026,metal,M.METAL,.026,7)
 for(let [x,z,X,Z]of strings){
  const r=Math.hypot(x-X,z-Z),n=Math.ceil(r/.514)
  let last=[x,2.982,z]
  for(let i=1;i<=n;i++){
   const t=i/n,u=x+t*(X-x),v=z+t*(Z-z)
   const y=2.982-.227*r*t*(1-t)
   const point=[u,y,v]
   f.pipe(last,point,.008,metal,M.METAL,.007,4,false)
   if(i<n){
    f.pole(u,v,y-.05,.055,.021,metal,M.METAL,.017,5)
    if(l)f.pole(u,v,y-.065,.028,.067,metal,M.METAL,.041,8)
    f.ball(u,y-.09,v,.036,0xffc571,M.GLOW,.043,.036,l?6:4)
   }
   last=point
  }
 }
}
function upperPassage(b,l){
 for(let [x,X]of [[477.013,481.916],[484.081,486.973]]){
  const w=X-x,q=roofAt(b,(x+X)/2,T,pi)
  q.box(0,.26,.239,w,.503,.495,cedar,M.MAPLE)
  q.box(0,.483,.267,w+.037,.131,.523,walnut,M.PLANK)
  const n=Math.ceil(w/.107)
  for(let j=0;j<n;j++)q.box((j/n-.5)*w,.221,.488,.091,.413,.034,woodColor,M.MAPLE)
  for(let j=0;j<Math.ceil(w/1.103);j++){
   const u=(j+.5)*w/Math.ceil(w/1.103)-w*.5
   archScreen(q.sub(u,.003),l,w/Math.ceil(w/1.103)-.116)
  }
  ivy7(q.sub(0,.026),l,w+.037,2.736)
 }
 for(let x of [473.76,476.352,482.608,484.713,486.512])wallLantern(roofAt(b,x,T-.137,pi),l)
 for(let z of [19.462,21.447,23.543]){
  const q=roofAt(b,R,z,-p)
  archScreen(q,l,1.193,true)
 }
 archScreen(roofAt(b,474.442,T,pi),l,1.471,true)
}
