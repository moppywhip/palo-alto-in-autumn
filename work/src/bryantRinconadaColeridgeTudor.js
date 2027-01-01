// 312 Coleridge. The two city polygons meet just behind the porch.
// The long front gable has a much lower western eave where the two
// roofs intersect, so it uses the measured section across the valley.
import {M,rng,sin,cos,pi} from './palette.js'
import {sash} from './carpentry.js'
import {W,E,S,N,both,rect,gableZ,profileZ,profileX,shed} from './bryantNeighborsRoof.js'
import {lights,entry,number,porchLight,drain,reveal,vent,garage} from './bryantNeighborsTrim.js'
import {strip,loam,row,stoop,ribbon,slab} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {property} from './bryantRinconadaYard.js'

const ivory=0xe8dfcb,stucco=0xdfd8c6,umber=0x4a3931,iron=0x3b3934
const paint={color:stucco,roof:0x635950,finish:M.SLATE,trim:umber,gutter:0x4f4742,
 skirt:.327,foundation:0xbca88e}
const porch=1562.836,door=208.856,west=1565.777
const mainPlan=[207.6,porch,207.6,1568.487,209.791,1568.487,209.791,1573.168,
 213.533,1573.168,213.533,1578.288,218.331,1578.288,218.331,1573.168,218.331,porch]
const wingPlan=[201.153,west,201.153,1567.554,200.464,1567.554,200.464,1574.126,
 209.758,1574.126,209.758,1568.519,207.569,1568.519,207.569,west]
const garagePlan=rect(213.132,1590.426,219.359,1599.158)

// Thin light-coloured muntins against much darker outer casings.
function casement(q,l,x,y,w,h,panes=2){
 q.front(x,y,.022,w+.192,h+.223,umber,M.PLANK)
 sash(q,x,y,.047,w,h,panes,ivory,l,-4,0x6f8287,false)
 q.box(x,y-h*.5-.083,.112,w+.201,.071,.213,umber,M.PLANK,29)
 if(l<2)return
 const pitch=w/panes
 for(let i=0;i<panes;i++){
  const u=x+(i-(panes-1)/2)*pitch
  q.front(u,y,.123,.019,h-.072,0xd7d2c4,M.PLANK)
 }
}
function westFacade(f,l){
 const face=f.sub(201.151,west-.004,N)
 const beam=(x,y,X,Y,t=.113)=>face.beam([-x,y,.081],[-X,Y,.081],t,.116,umber,M.PLANK)
 for(const y of [3.012,4.037,5.658])beam(0,y,6.394,y,.143)
 // Two pairs of lower casements beneath narrower pairs upstairs.
 for(const u of [1.123,3.182]){
  casement(face,l,-u,1.994,1.591,1.293)
  casement(face,l,-u,4.831,1.073,1.315)
 }
 for(const [x,y]of [[.063,5.672],[.416,5.65],[1.851,5.65],[2.472,5.65],
  [3.892,5.65],[4.695,5.65],[5.586,5.65],[6.344,5.65]]){
  beam(x,3.057,x,y)
  face.box(-x,2.961,.125,.131,.424,.182,umber,M.PLANK,29)
  if(l)face.box(-x,2.739,.121,.113,.055,.133,0x634e3b,M.PLANK)
 }
 for(const x of [4.704,6.329]){
  beam(x,4.061,5.582,5.602)
  beam(x,4.032,5.582,3.073)
 }
 beam(4.72,5.671,6.319,5.671)
 const g=f.sub(200.462,1568.336,W)
 for(const y of [3.071,4.037,5.584])g.box(2.516,y,.092,6.49,.146,.147,umber,M.PLANK)
 for(const x of [-.732,.932,2.528,4.136,5.721]){
  g.box(x,4.402,.079,.133,2.781,.131,umber,M.PLANK)
  if(x>4.2)continue
  if(l)g.beam([x,4.233,.106],[x+.162,5.51,.106],.081,.071,umber,M.PLANK)
 }
 for(const z of [1568.576,1571.783,1573.117]){
  lights(g,l,z-1568.336,1.87,.991,1.491,2,-3,ivory)
  lights(g,l,z-1568.336,4.703,.994,1.141,2,-3,ivory)
 }
 drain(g,l,-.604,5.788,0x54473c)
 drain(face,l,-.088,5.638,0x493f36)
 for(const x of [201.858,204.136,206.813,208.661]){
  const q=f.sub(x,1574.132,S)
  lights(q,l,0,4.358,1.12,1.249,2,3,ivory)
  if(x<208.2)lights(q,l,0,1.714,1.235,1.426,2,2,ivory)
  else entry(q,l,.268,0x5d4631,ivory,.941,2.08,2)
 }
}
function crossWing(f,l){
 profileX(f,l,paint,200.965,212.458,201.149,null,1565.748,1571.761,5.576,
  [[1565.481,5.564],[1568.583,7.784],[1571.824,5.771]])
 // Two shallow sheds over the rear, separated by a small step.
 shed(f.sub(202.683,1574.421,S),l,paint,4.846,3.279,5.61,5.954)
 shed(f.sub(207.957,1574.524,S),l,paint,5.797,4.371,5.936,6.511)
 for(const [x,z,w,d,y]of [[200.563,1568.44,.936,1.792,5.624],[200.547,1570.857,1.049,3.28,5.799]]){
  f.box(x,y,z,w,.141,d,paint.roof,M.SLATE)
  f.box(x-.443,y-.073,z,.106,.183,d,umber,M.PLANK)
 }
}
function highBay(f,l){
 // Long slope on the entry side. The opposite slope ends over the
 // first-floor garden room, a second narrow gable facing south.
 profileZ(f,l,paint,1562.707,1573.406,porch,1573.169,207.601,218.331,4.072,
  [[207.274,4.132],[213.967,8.897],[218.721,5.552]])
 gableZ(f,l,{...paint,spring:3.102,inset:.327},213.217,1572.213,218.72,1578.832,
  3.044,4.657,null,1578.286)
 f.box(215.922,3.551,1573.113,4.815,1.213,.102,stucco,M.STUCCO)
 const face=f.sub(door,porch-.004,N)
 casement(face,l,-2.376,3.213,1.303,2.119)
 casement(face,l,-3.93,2.246,1.468,1.174)
 casement(face,l,-8.294,2.302,1.457,1.673)
 // Deep projecting upper bay on two shaped brackets.
 const bay=face.sub(-5.858,.02)
 bay.box(0,4.731,.265,2.229,2.023,.472,umber,M.PLANK)
 bay.box(0,3.636,.247,2.386,.168,.696,0x5d493b,M.PLANK)
 bay.box(0,5.774,.248,2.389,.129,.713,0x44372c,M.PLANK)
 casement(bay.sub(0,.491),l,0,4.815,1.953,1.602,3)
 for(const t of both){
  bay.box(t*.776,3.414,.123,.125,.48,.195,umber,M.PLANK)
  bay.beam([t*.776,3.149,.075],[t*.776,3.583,.517],.128,.134,umber,M.PLANK)
  const side=bay.sub(t*1.112,.252,t<0?W:E)
  lights(side,l,0,4.771,.278,1.479,1,3,ivory)
 }
 for(const z of [1564.399,1567.364,1570.687]){
  const q=f.sub(218.337,z,E)
  lights(q,l,0,1.872,1.329,1.623,2,2,ivory)
  lights(q,l,0,4.451,1.241,1.342,2,3,ivory)
 }
 lights(f.sub(215.94,1578.294,S),l,0,1.992,3.593,1.609,4,3,ivory)
 for(const z of [1574.63,1576.828])lights(f.sub(213.527,z,W),l,0,1.794,1.48,1.731,2,2,ivory)
 lights(f.sub(214.162,1573.18,S),l,0,6.198,2.591,1.752,3,3,ivory)
 drain(face,l,-9.264,5.633,0x473e31)
}

const porchFront=1561.403,base=.672
function doorway(f,l){
 const q=f.sub(door,porchFront,N)
 const spring=2.432,arch=1.737,depth=porch-porchFront
 const finish=0xe5dccd
 const back=q.sub(0,.006-depth)
 entry(back,l,base,0x57402e,0x392e29,1.019,2.133,0)
 back.front(0,2.958,.043,1.142,.227,0x776456,M.GLASS)
 for(const s of both){
  back.box(s*.564,2.955,.086,.074,.305,.085,umber,M.PLANK)
  const x=s*1.108
  q.box(x,2.036,-depth/2,.482,3.947,depth,finish,M.STUCCO)
  q.box(x,.354,-depth*.499,.516,.574,depth+.052,0xb5a38b,M.STONE)
  // Low stone cheeks at the top step, below the curved opening.
  q.box(x,.749,.193,.229,.327,.415,0xcdbfa8,M.STUCCO)
  q.box(x,.931,.183,.251,.057,.478,0xb49d80,M.STONE)
 }
 reveal(q,l,arch,spring,4.011,.342,finish,arch/2,0xd6c8b5)
 gableZ(f,l,{...paint,color:finish,spring:3.974,inset:.183},207.321,1561.202,210.391,1564.335,
  4.052,5.092,porchFront,null)
 vent(q,l,0,3.91,.371,.559,0xcfc3b4)
 const n=l?12:6
 for(let j=0;j<n;j++){
  const arc=i=>q.p(.191*cos(pi*i/n),4.171+.194*sin(pi*i/n),.035)
  f.b.tri(q.p(0,4.171,.036),arc(j),arc(j+1),0x403f38,M.IRON)
 }
 porchLight(back,l,.807,2.509)
 number(q,l,1.091,1.881,'312',iron)
 q.box(0,3.721,-.87,1.757,.244,1.133,0xd0c4ad,M.STUCCO)
 q.box(0,3.569,-.904,.882,.064,.737,0x7b6955,M.PLANK)
 q.box(0,3.492,-.904,.262,.126,.289,0xf5daa6,M.GLOW)
 if(l)for(const s of both){
  q.box(.139*s,3.483,-.904,.027,.145,.315,iron,M.IRON)
  q.box(0,3.481,-.151*s-.904,.318,.061,.013,umber,M.PLANK)
 }
}
const brick=0xa57053,grit=0xa59783
const mainGrounds=[
 strip(205.946,1553.131,219.394,1579.79,loam,M.SOIL,.116),
 strip(205.921,1553.465,217.256,1561.403,0x839048,M.GRASS,.128),
 strip(211.297,1554.378,218.322,1560.876,0x899047,M.GRASS,.133),
 strip(210.754,1559.196,217.94,1562.973,0x694934,M.SOIL,.136),
 strip(216.291,1553.369,219.233,1561.219,0x7a573e,M.SOIL,.134),
 strip(205.859,1560.932,207.34,1565.773,0x7a6347,M.SOIL,.133),
 strip(211.611,1577.914,219.254,1580.033,grit,M.AGGREGATE,.145),
 strip(217.89,1553.217,219.164,1578.169,0x96866c,M.GRAVEL,.141),
 strip(206.02,1550.531,219.255,1551.597,loam,M.SOIL,.119),
 strip(207.136,1550.462,210.197,1551.704,grit,M.BRICKWALK,.146),
 ribbon(1.351,[208.607,1553.031,208.649,1555.514,208.775,1557.863,door,1559.741,door,1561.528],brick,M.BRICKWALK,.156),
 ...stoop(door,porch,N,1.853,1.608,base,1.678,.313,0xa1745a,M.BRICKWALK,.156)
]
const mainBeds=[
 ...row(211.317,1551.042,214.756,1551.043,7,.412,.583,0x5d702d),
 ...row(205.932,1563.805,206.182,1561.523,4,.554,.776,0x4d5a2d),
 ...row(210.936,1562.023,214.682,1562.088,6,.849,1.283,0x5b6936),
 ...row(215.443,1561.843,217.254,1561.776,4,.621,.669,0x58682c),
 [216.838,1560.264,.789,1.284,0x637637],
 [214.153,1559.878,1.016,1.442,0x665d38],
 [206.677,1559.872,.798,1.154,0x4c542e],
 [211.118,1560.653,.681,.864,0x8b6835]
]
function border(f,l){
 const R=rng(99153)
 for(const [x,z,X,Z,n] of [[215.919,1551.231,219.039,1550.899,8],[210.574,1550.994,211.381,1550.994,4],
  [205.996,1550.987,206.823,1550.967,4],[206.561,1560.695,206.888,1564.815,9],
  [211.013,1560.343,212.968,1561.197,7],[214.051,1558.464,217.614,1558.989,7]]){
  for(let j=0;j<n;j++)bunch(f,l,x+(X-x)*j/n+R.b(-.139,.144),z+(Z-z)*j/n+R.b(-.136,.151),
   R.b(.241,.39),R.b(.396,.684),R.pick([0x626d2e,0x525f2e,0x778246,0x938051]))
 }
 if(!l)return
 // A thin line of darker edging marks the slightly raised lawn.
 for(const s of both)f.beam([208.633+s*.718,.143,1553.179],[208.854+s*.722,.149,1559.945],
  .068,.064,0x8d6345,M.BRICK)
 f.box(213.654,.153,1553.338,9.362,.121,.069,0x856345,M.PLANK)
}
export const coleridge312=property({
 id:51225,plan:mainPlan,extent:[205.931,1553.214,219.421,1579.824],siding:paint,
 grounds:mainGrounds,beds:mainBeds,top:[4.137,4.265,4.209,4.069,3.103,3.099,3.116,5.651,4.073],
 barriers(g){
  for(const s of both)g.wall(door+s*1.108,porchFront,door+s*1.108,porch,.251)
 },
 build(f,l){
  highBay(f,l)
  doorway(f,l)
  border(f,l)
 }
})

// The carriage drive squeezes under the low gable end at the side.
// Low curbs continue past the back corner, where paving widens.
const apron=199.748
const sideGrounds=[
 strip(198.101,1553.107,205.957,1579.914,loam,M.SOIL,.118),
 strip(201.462,1553.429,205.97,1563.45,0x839048,M.GRASS,.126),
 strip(201.158,1563.459,205.935,1565.886,0x6f523b,M.SOIL,.125),
 slab([198.223,1553.043,201.253,1553.043,201.107,1565.315,200.381,1567.422,200.37,1573.52,
  201.712,1576.046,202.217,1578.026,199.216,1579.801,198.137,1575.39],grit,M.AGGREGATE,.147),
 strip(198.248,1576.686,203.832,1580.373,0x9f8e77,M.GRAVEL,.151),
 strip(203.451,1573.877,213.751,1579.822,0xb39370,M.BRICKWALK,.152),
 strip(201.436,1550.574,205.991,1551.624,loam,M.SOIL,.119),
 ...stoop(208.661,1574.132,S,1.616,1.156,.268,1.324,.296,0xa08362,M.BRICKWALK,.152)
]
function sideDrive(f,l){
 const R=rng(66651)
 f.beam([201.361,.163,1553.273],[201.22,.163,1565.626],.113,.126,0x856956,M.CONCRETE)
 f.beam([198.143,.184,1553.247],[198.112,.184,1567.451],.105,.123,0x79685b,M.CONCRETE)
 if(l){
  for(let i=0;i<11;i++){
   const u=i<6?1.403:1.041
   f.flat(198.186+u,.149,1554.205+i*2.137,2*u,.017,0x837769,M.CONCRETE)
  }
  f.flat(199.709,.152,1553.496,2.975,.248,0xafa08a,M.CONCRETE)
 }
 for(let j=0;j<13;j++)bunch(f,l,201.644+j*.322,1551.073+R.b(-.23,.207),
  R.b(.179,.305),R.b(.327,.448),R.pick([0x696328,0x758744,0x576a31]))
}
export const coleridgeWing=property({
 id:66651,plan:wingPlan,extent:[198.109,1553.164,205.969,1579.916],siding:paint,
 top:[5.636,5.594,5.649,[5.592,5.939],5.944,5.652,5.634,5.638],
 grounds:sideGrounds,access:[[apron,1550.397,N,2.649]],
 beds:[
  ...row(201.942,1564.786,204.673,1564.911,5,.473,.576,0x4b5a2a),
  ...row(201.172,1574.753,204.248,1575.014,6,.554,.712,0x596c33),
  ...row(202.682,1578.682,206.291,1578.672,5,.531,.647,0x527733),
  [201.531,1562.433,.51,.688,0x384929]
 ],
 build(f,l){
  crossWing(f,l)
  westFacade(f,l)
  sideDrive(f,l)
 }
})
export const coleridgeGarage=property({
 id:51202,plan:garagePlan,extent:[198.131,1579.747,219.426,1599.371],siding:paint,top:2.723,
 grounds:[
  strip(198.164,1579.688,219.367,1596.386,loam,M.SOIL,.116),
  strip(199.768,1596.153,219.396,1599.319,loam,M.SOIL,.115),
  strip(198.45,1580.322,210.898,1588.787,0x78883e,M.GRASS,.122),
  strip(199.897,1589.451,212.901,1597.859,0x664c31,M.SOIL,.119),
  slab([198.295,1579.657,202.817,1579.594,210.964,1581.775,215.813,1580.687,
   218.916,1581.924,219.194,1590.571,212.034,1590.572,210.207,1585.795,204.188,1583.538,198.263,1582.15],
   0xa08f74,M.GRAVEL,.143),
  strip(213.359,1589.14,219.14,1590.571,0xb9aa94,M.AGGREGATE,.146),
  strip(212.153,1589.413,213.275,1596.997,0x8e755b,M.STONE,.146)
 ],
 fences:[
  [219.297,1578.426,219.272,1590.363,1.84,'cedar',0x85664c,.112],
  [199.788,1596.484,199.788,1599.349,1.544,'cedar',0x86684a,.102],
  [199.774,1599.342,213.024,1599.341,1.638,'cedar',0x7b6347,.111]
 ],
 beds:[
  ...row(200.664,1588.782,204.123,1587.412,5,.847,1.204,0x59642e),
  ...row(202.271,1596.224,207.981,1598.153,8,.768,.937,0x4e622c),
  ...row(211.125,1592.162,211.697,1596.537,6,.698,.919,0x56652b)
 ],
 build(f,l){
  gableZ(f,l,{...paint,spring:2.7,inset:.261},212.853,1590.071,219.668,1599.391,
   2.671,4.311,1590.426,1599.158)
  const q=f.sub(216.25,1590.419,N)
  for(const s of both){
   garage(q.sub(s*1.303,0),l,2.264,2.118,0x8d6e52,umber,4)
   drain(q,l,s*2.944,2.627,umber)
  }
  vent(q,l,0,3.221,.61,.436,umber)
  lights(f.sub(213.126,1593.619,W),l,0,1.716,2.514,1.283,3,2,ivory)
 }
})
