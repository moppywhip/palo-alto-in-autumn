// Woman’s Club on the Homer–Cowper corner. The assembly-room gable,
// entrance hip and side wing are three different structural profiles.
// The two splayed lights count toward the seven on the main street bay.
import {Frame,unit} from './mesh.js'
import {M,pi,sin,cos,min,max,rng,tint} from './palette.js'
import {sash,profile} from './carpentry.js'
import {hipped,course,downspout,sconce} from './woodwork.js'
import {grille} from './eastMasonry.js'
import {bush,tuft,pots,gardenTree} from './garden.js'
import {sign} from './atlas.js'
import {pair,pave,skin,border,landing,curbGate,chimney} from './eastHomeParts.js'
import {boxDoor} from './eastHomeModern.js'

const h=pi*.5,stucco=0xf4e8cf,timber=0x594031,mocha=0x473127,band=0x60503d
const pane=0xf6ecda,iron=0x3d3429,roof=0x756c5e,shingle=0x72523c,glass=0x9e9b87
const letter=0xfff0d2,low=1.246,top=4.633
const pitch=(10.034-top)/6.286
function ground(f,l,w,c=band,b=0,y=low){
 f.box(0,(y+b)/2,-.069,w,y-b,.159,c,M.CLAP,31)
 if(l)course(f,0,.025,w,b,y,c,l,.154,.017)
 f.box(0,y-.025,.048,w+.018,.117,.139,timber,M.PLANK)
 f.box(0,y+.042,.068,w+.038,.047,.18,tint(timber,1.183),M.PLA)
}
function light(f,l,w,b,t,x=0,transom=true,n=3,rows=4){
 const q=f.sub(x,.026)
 const ht=t-b,mid=(t+b)*.5
 q.front(0,mid,0,w+.064,ht+.047,iron)
 q.front(0,mid,.023,w,ht,glass,M.WINDOW,[0,0,1,1])
 for(let s of pair){
  q.box(0,mid+ht*.5*s,.058,w+.219,.111,.165,timber,M.PLANK,29)
  q.box(w*.5*s,mid,.061,.148,ht+.163,.151,timber,M.PLANK,29)
  if(l){
   q.box(0,mid+(ht*.5-.077)*s,.051,w-.121,.066,.062,pane,M.PLA,29)
   q.box((w*.5-.102)*s,mid,.051,.06,ht-.097,.057,pane,M.PLA,29)
  }
 }
 if(!l)return
 const h0=transom?ht*.69:ht,width=w-.187
 if(l>1)q.front(0,t-.085,.079,width,.027,0x645341)
 for(let j=1;j<n;j++)q.box(width*(j/n-.5),mid,.054,.029,ht-.106,.036,pane,M.PLA,29)
 for(let i=1;i<rows;i++)q.box(0,b+h0*i/rows,.049,width,.028,.053,pane,M.PLA,29)
 if(transom){
  q.box(0,b+h0,.081,w-.13,.104,.088,timber,M.PLA,29)
  q.box(0,t-(ht-h0)*.5,.053,width,.03,.063,pane,M.PLA,29)
  for(let s of pair)q.box(0,b+h0+s*.078,.043,width,.046,.062,pane,M.PLA,29)
 }
}
// Broad front bay and two smaller canted bays on the hipped wing.
function bay(f,l,n,w,t,d){
 const a=.691,D=Math.sin(a)*w,W=w*n
 const depth=d||D
 skin(f,0,depth*.5,W+.021,depth+.034,0,t+.14,band,M.CLAP)
 const q=f.sub(0,depth+.033)
 ground(q,l,W+.164)
 for(let i=0;i<n;i++)light(q,l,w,low+.119,t,w*(i-(n-1)/2),n>3)
 for(let s of pair){
  const B=f.sub((W*.5+.404*w)*s,depth*.5,a*-s)
  ground(B,l,w+.066)
  B.front(0,(t+low+.073)*.5,0,w,t-low+.073,timber,M.PLANK)
  light(B,l,w,low+.119,t,0,n>3)
  B.box(0,t+.14,.077,w+.168,.123,.194,timber,M.PLANK)
  B.box(0,low+.118,.062,w+.163,.064,.247,tint(timber,1.216),M.PLANK)
  if(l)B.box(.479*w*s,(t+low)*.5,.123,.094,t-low+.133,.154,timber,M.PLANK)
 }
 q.box(0,low+.125,.086,W+.213,.074,.235,tint(timber,1.213),M.PLANK)
 q.box(0,t+.118,.058,W+.191,.153,.157,timber,M.PLANK)
 f.box(0,t+.243,depth/2,W+1.649*w,.136,depth+.255,timber,M.PLANK)
 if(l&&n>=3)for(let i=0;i<n-1;i++){
  let x=(i+1-n/2)*w
  q.box(x,(t+low)*.5,.141,.067,t-low+.061,.122,mocha,M.PLANK)
  q.box(x,t+.111,.177,.154,.139,.179,timber,M.PLANK)
 }
}
function roofWing(f,l){
 // A short ridge perpendicular to the auditorium. Its west end and the
 // two valleys disappear under the main roof beside the inner chimney.
 const y=3.534,rise=4.417,s=21.996,x=13.488,d=-9.649,X=6.416,z=.043,Z=-19.464
 const front=f.p(s,y,z),rear=f.p(s,y,Z),p=f.p(x,y+rise,d),q=f.p(X,y+rise,d)
 const L=s-X
 f.b.tri(front,rear,p,roof,M.ROOF,unit(f.u*rise,s-x,f.v*rise),[0,0,7.1,0,3.562,3.357])
 for(let side of pair){
  const v=side>0?z:Z
  const N=unit(-side*f.v*rise,Math.abs(v-d),side*f.u*rise)
  f.b.quad(f.p(X,y,v),f.p(s,y,v),p,q,roof,M.ROOF,N,[0,0,L/2.654,0,(x-X)/2.654,4.077,0,4.077])
  f.beam([s,y,v],[x,y+rise,d],.081,.143,tint(roof,1.088),M.ROOF)
  const u=f.sub((X+s)*.5,v,side===1?0:pi)
  eaves(u,l,L,y)
 }
 f.box((x+X)/2,y+rise,d,x-X,.124,.153,tint(roof,1.087),M.ROOF)
 eaves(f.sub(s,(Z+z)/2,-h),l,z-Z,y)
}
function eaves(f,l,w,t){
 f.box(0,t-.034,-.035,w,.164,.114,timber,M.PLANK)
 f.box(0,t-.126,-.471,w,.079,1.037,0xcfc2a5,M.PLA)
 if(!l)return
 f.box(0,t+.016,.038,w,.06,.117,0x443629,M.METAL)
 let n=Math.round(w/.866)
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5)
  f.box(u,t-.233,-.487,.121,.162,.903,timber,M.PLANK)
  if(l===2){
   f.beam([u,t-.221,-.781],[u,t-.168,-.132],.12,.113,tint(timber,.891),M.PLANK)
   f.box(u,t-.184,-.076,.139,.097,.097,tint(timber,1.12),M.PLANK)
  }
 }
}
function bracket(f,l,x,y,s){
 const q=f.sub(x,.039,0,y)
 for(let j=0,n=l?9:2;j<n;j++){
  let p=a=>[s*(.936-.909*cos(a)),.886*sin(a),0]
  q.beam(p(h*j/n),p(h*(j+1)/n),.113,.144,timber,M.PLA)
 }
 if(l)q.beam([s*.155,.517,0],[s*.583,.856,0],.099,.116,timber,M.PLANK)
}
function portico(q,l){
 hipped(q.sub(0,.429),5.526,6.403,3.336,4.662,roof,timber,l,.689)
 q.box(0,3.154,.446,4.457,.136,5.014,0xded3be,M.CLAP)
 q.box(0,3.251,.429,5.496,.142,6.385,timber,M.PLANK)
 if(l)for(let i=-2;i<=2;i++)q.box(.943*i,3.106,3.185,.076,.161,.848,tint(timber,1.273),M.PLANK)
 for(let s of pair){
  const x=1.985*s
  q.box(x,2.941,.479,.297,.363,5.306,timber,M.PLA)
  for(let z of [2.764,-.917]){
   q.box(x,1.503,z,.387,2.713,.391,timber,M.PLA)
   q.box(x,.236,z,.415,.195,.424,0x847969,M.CONCRETE)
   q.box(x,2.695,z,.491,.083,.508,tint(timber,.787),M.PLA)
   q.box(x,2.769,z,.55,.074,.534,timber,M.PLA)
   bracket(q.sub(0,z),l,s*1.823,1.907,-s)
   bracket(q.sub(x,z,s*h),l,z>0?-.188:.169,1.917,z>0?-1:1)
   if(l)for(let t of pair){
    q.box(x+.151*t,1.504,z+.203,.039,2.345,.033,tint(timber,1.128),M.PLA)
    q.box(x+.194*s,1.511,z+.145*t,.046,2.367,.043,tint(timber,.784),M.PLA)
   }
  }
 }
 const head=q.sub(0,2.939)
 head.box(0,2.94,0,4.486,.384,.388,timber,M.PLA)
 // The carved board has three spear-like tails on each end.
 head.box(0,2.984,.236,4.594,.372,.117,0x69462f,M.PLA)
 for(let side of pair)for(let k of [-1,0,1]){
  const y=2.991+k*.126
  head.b.tri(head.p(side*2.271,y-.071,.295),head.p(side*2.271,y+.072,.295),head.p(side*2.651,y+.038,.295),0x69462f,M.PLA)
 }
 for(let k of [0,1])sign(head,.011*(1-k),2.983+k*.012,.308+.008*k,4.079,.361,"Woman’s Club of Palo Alto",k?letter:mocha,'Blackletter',430,.12,false,true)
 // Cast globe fixtures, stained trim, the pair of entry doors and sidelights.
 for(let z of [1.625,-.791]){
  q.pole(0,z,2.953,.179,.114,iron,M.METAL,.154,8)
  q.ball(0,2.932,z,.107,0xffe8b7,M.GLOW,.121,.106,9)
 }
 const door=q.sub(0,-1.513)
 skin(door,0,-.263,4.484,.532,.049,3.102,0x453424,M.PLANK)
 for(let s of pair){
  const x=s*.514
  const p=door.sub(x,.038)
  p.box(0,1.718,0,1.013,2.352,.108,timber,M.PLANK)
  light(p.sub(0,.057),l,.875,.964,2.773,0,false,3,5)
  p.box(0,.801,.073,.749,.254,.093,mocha,M.PLANK)
  p.box(-.398*s,1.632,.141,.053,.229,.047,0xab8854,M.METAL)
  p.pipe([-.411*s,1.532,.185],[-.411*s,1.733,.185],.016,0xcfaa65,M.CHROME)
  light(door,l,.573,.899,2.831,s*1.406,false,2,6)
  sconce(door,1.819*s,2.192,.026,l)
 }
 q.box(0,.311,-1.104,4.003,.574,1.264,0xb8aa93,M.STONE,31)
 landing(q.sub(0,-.541),l,3.316,.914,.627,3,0xc0b79f,iron)
 pave(q.sub(0,.384),3.819,3.355,.147,0xb8ad99,M.CONCRETE,3)
 q.box(1.994,1.75,-.708,.289,.154,.046,0xe3cfa9)
 sign(q,1.994,1.75,-.679,.258,.128,'475',0x43362b,'Serif',565,3)
}


function hall(f,l){
 const w=11.917,d=26.934,x=w/2
 // The return alongside the entry door is set back a metre.
 skin(f,x,-(d+1.635)/2,w,d-1.635,0,top+.035,stucco,M.STUCCO)
 skin(f,5.433,-.822,10.866,1.644,.021,top+.036,stucco,M.STUCCO)
 const q=f.sub(x,0)
 profile(q,[[-6.286,top],[0,10.034],[6.286,top]],d,roof,stucco,timber,l,M.STUCCO,M.ROOF,.649)
 q.box(0,10.038,-d/2,.119,.093,d+1.445,0x6b6058,M.ROOF)
 q.box(-.521,top-.074,.134,11.113,.239,.324,timber,M.PLANK)
 for(let s of pair){
  let p=q.sub(s*6.277,-d/2,-s*h)
  eaves(p,l,d+1.211,top)
  q.beam([s*6.264,top-.137,.29],[0,9.942,.29],.187,.58,band,M.PLANK)
  q.beam([s*6.321,top-.074,.664],[0,10.027,.664],.169,.127,timber,M.PLANK)
  q.beam([s*6.273,top+.031,.689],[0,10.071,.689],.055,.133,tint(band,1.324),M.PLANK)
 }
 // Natural timber battens follow the gable. The short outriggers are visible
 // from the sidewalk below the carved bargeboards.
 for(let j=-2;j<=2;j++){
  let u=j*1.939,y=10.016-pitch*Math.abs(u)
  q.box(u,(y+top)*.5,.087,.143,y-top,.159,timber,M.PLANK)
  if(l)q.box(u,y-.215,.388,.194,.232,.627,timber,M.PLANK)
 }
 q.box(0,8.451,.061,3.713,.131,.097,timber,M.PLANK)
 ground(f.sub(5.433,0),l,10.866)
 bay(f.sub(5.566,.046),l,5,1.263,4.315)
 const west=f.sub(0,-d/2,h)
 ground(west,l,d)
 for(let [u,n] of [[-10.11,1],[-6.34,2],[-2.271,1],[1.981,2],[6.051,2],[10.458,1]]){
  for(let j=0;j<n;j++)light(west,l,1.276,1.417,4.175,u+(j-(n-1)*.5)*1.301)
  grille(west,u,.574,.064,.528,.221,0x66533d,l)
 }
 downspout(west,d/2-.396,.112,top-.15,iron,l,.235)
 const back=q.sub(0,-d,pi)
 back.front(0,2.856,.024,w,3.466,shingle,M.SHAKE)
 back.box(0,top-.109,.073,w+.138,.163,.187,timber,M.PLANK)
 ground(back,l,w)
 for(let u of [-3.614,-2.613,.115,1.126,4.197])light(back,l,.971,1.639,3.628,u,false,2,4)
 downspout(back,-5.311,.127,top-.101,iron,l,.235)
}
function eastWing(f,l){
 // The alcove between the two wings is sheltered by the intersecting roofs.
 skin(f,16.592,-9.985,9.393,16.472,.023,3.695,stucco,M.STUCCO)
 skin(f,18.476,-1.466,5.603,.778,0,3.764,stucco,M.STUCCO)
 skin(f,10.921,-1.086,.621,1.311,.031,3.541,stucco,M.STUCCO)
 skin(f,15.141,-20.274,6.836,4.172,0,3.861,shingle,M.SHAKE)
 roofWing(f,l)
 hipped(f.sub(15.155,-19.64),8.335,6.669,3.873,5.482,roof,mocha,l,.428)
 const q=f.sub(18.475,-1.077)
 ground(q,l,5.624)
 bay(q.sub(.115,.026),l,3,.897,2.989)
 downspout(q,-2.397,.156,3.492,iron,l,.592)
 const e=f.sub(21.282,-1.077,-h)
 ground(e.sub(8.573,0),l,17.15)
 const brick=0x9b573d
 // Chimney breast and two individual side lights canted toward Cowper.
 const turn=e.sub(2.742,.021)
 turn.box(0,1.802,.261,1.656,3.446,.572,stucco,M.STUCCO)
 ground(turn.sub(0,.566),l,1.611)
 for(let s of pair){
  const edge=turn.sub(1.264*s,.296,-s*.558)
  ground(edge,l,1.146)
  light(edge,l,1.031,1.412,3.036,0,false,3,4)
  edge.box(0,3.179,.054,1.289,.145,.137,timber,M.PLANK)
 }
 chimney(turn.sub(0,.511),l,1.416,.801,0,6.958,brick,0xaf7653)
 turn.box(0,2.167,.748,1.653,2.791,.415,tint(brick,1.107),M.BRICK)
 for(let j=0;j<4;j++){
  const u=5.936+j*3.301
  for(let s of pair)light(e,l,.854,1.502,2.896,u+.439*s,false,2,4)
  e.box(u,1.384,.103,1.986,.103,.267,timber,M.PLANK)
  grille(e,u-.637,.687,.067,.51,.327,0x695744,l)
 }
 downspout(e,16.846,.119,3.437,iron,l,.411)
 for(let [x,z,y,d] of [[17,-9.853,6.548,.373],[19.642,-7.069,5.284,.216],[18.811,-11.817,5.697,.146],[19.232,-13.959,5.403,.131]]){
  f.pole(x,z,y-1.881,2.084,d*.468,0x8b8271,M.METAL,d*.489,6)
  f.pole(x,z,y+.194,.086,d*.642,0xb1ab9d,M.METAL,d*.651,8)
 }
 chimney(f.sub(11.569,-13.241),l,1.136,1.991,4.282,8.793,brick,0xb4714d)
 const rear=f.sub(15.086,-22.375,pi)
 ground(rear,l,6.886)
 boxDoor(rear.sub(-1.677,.127,0,.446),l,0x66513c,true)
 landing(rear.sub(-1.676,.073),l,1.849,1.351,.578,4,0xa59d8a,iron)
 for(let u of [.301,1.315,2.334])light(rear,l,.989,1.516,2.903,u,false,2,4)
}
export function womensClub(b,r,l,nav){
 const f=new Frame(b,479.83,410.66,.0119589514773)
 if(nav){
  nav.rect(f,5.321,1.423,9.242,2.019,.059)
  nav.rect(f,13.279,-.614,3.978,2.039,.048)
  for(let s of pair)nav.rect(f,13.278+s*1.985,2.764,.407,.408,.039)
  nav.rect(f,18.639,.275,5.667,3.289,.048)
  nav.rect(f,21.581,-3.87,1.002,3.611,.059)
  nav.rect(f,16.762,-23.019,1.922,1.44,.041)
  return
 }
 hall(f,l)
 eastWing(f,l)
 portico(f.sub(13.278,0))
 if(!l)return
 // The Japanese maple flanks the entry. The taller three trees on Homer
 // already come from the city's street tree survey.
 border(f.sub(5.409,1.667),l,9.261,1.475,1.656,0x687439,0,475,true)
 border(f.sub(10.464,2.913),l,1.111,1.046,.544,0x4d652d,0,476,true)
 border(f.sub(1.563,2.906),l,2.733,.966,.521,0x7b6e3d,0,477)
 border(f.sub(18.858,.948),l,5.813,1.993,.942,0x607635,0,478,true)
 border(f.sub(22.233,-9.251,-h),l,15.735,1.181,.849,0x697138,0xddbd63,479)
 gardenTree(f,17.196,1.54,2.073,1.314,0xab5733,4752,l)
 gardenTree(f,20.781,.083,3.785,1.769,0x907648,4753,l)
 border(f.sub(16.388,2.906),l,1.637,1.161,.416,0x536632,0,4754)
 curbGate(f.sub(-1.083,.606),l,2.135,1.574,0x6f563f,0,true)
 if(l===2){
  const R=rng(475)
  for(let j=0;j<23;j++){
   const x=15.786+R()*5.584
   tuft(f,x,.122,2.53+R()*.797,.294+R()*.337,.176+R()*.287,0x8b8747,R)
  }
  // Small frame on the wall and accessible parking placard beside the path.
  const board=f.sub(10.584,3.025,-.231)
  board.pole(0,0,.128,.827,.031,iron,M.METAL)
  board.box(0,1.079,0,.259,.294,.051,0xf0ead9,M.PLA)
  board.front(0,1.079,.033,.232,.268,0x31597b)
  board.ring(-.032,1.048,.043,.059,.059,.009,0xffffff,M.PLA,11,.747,5.686)
  board.ball(-.046,1.147,.045,.019,0xffffff)
  board.beam([-.045,1.124,.046],[-.029,1.067,.046],.017,.013,0xffffff)
  board.beam([-.031,1.065,.046],[.043,1.065,.046],.019,.013,0xffffff)
  board.beam([.043,1.065,.046],[.082,1.005,.046],.019,.013,0xffffff)
 }
}

