// Opposite the bridge on Palo Alto Avenue. House fronts are on both
// legs of the bend. Keep the corner porch open below its little gable.
import {Frame} from './mesh.js'
import {M,pi,tint,rng} from './palette.js'
import {wall} from './roof.js'
import {pots,bush,tuft,gardenTree} from './garden.js'
import {surveyAprons} from './surveyAprons.js'
import {fallen} from './leaf.js'
import {sign} from './atlas.js'
import {clearPlanted} from './willowApproachCanopy.js'
import {span,square,pavement,planting,facet} from './willowApproachCraft.js'
import {cottage,sash,frontDoor,vent,downpipe,gardenFence} from './willowApproachMillwork.js'

const trim=0xf2eee0,cedar=0x86664a
const plain=0xc8bcaa,soil=0x856249,h=pi/2,o=new Frame(null)
const walk=pavement()
const porch=b=>new Frame(b,290.985,-702.465,-1.56)
const stoop=b=>new Frame(b,265.36,-712.13,-pi+.0124)
const porchGrade=.583,stoopGrade=.477
const corner=porch(null),front=stoop(null)
const fences={
 57470:[[275.048,-701.94,284.449,-701.985,1.709,0x836247],[284.486,-701.818,284.493,-698.217,1.596,0x775036]],
 57472:[[257.876,-716.017,257.806,-698.39,1.845,0x544332],[257.938,-697.82,272.863,-697.71,1.73,0x68513e],[272.969,-697.804,272.92,-701.018,1.762,cedar]],
 57469:[[289.357,-692.903,289.488,-694.447,1.951,0x704d39],[289.761,-685.77,289.788,-681.732,1.833,0x795942],
 [293.024,-685.416,289.915,-685.107,.769,0x765439,true]],
 57471:[[266.976,-696.474,267.046,-680.046,1.793,0x6a4933],[267.057,-696.643,278.162,-696.393,1.712,0x83674b]],
 57467:[[291.956,-664.079,267.983,-663.946,.811,cedar,true],[267.626,-664.122,261.491,-664.171,1.301,0x775138]],
 57468:[[260.977,-680.179,260.899,-664.024,1.616,0x806048]]
}
const drive=[273.018,-716.088,272.682,-705.046,272.973,-701.722,275.445,-701.646,275.497,-716.059]
const driveCar=new Frame(null,274.308,-713.441,-h+.006)
walk.put(o,drive,.147,plain)
walk.put(front,square(0,.409,2.847,.978),stoopGrade,0x9f8264,M.PLANK)
walk.put(front,square(.024,1.07,2.466,.356),.357,0xa7977a)
walk.put(front,square(.031,1.451,2.496,.415),.251,plain)
walk.put(o,[264.469,-713.775,266.122,-713.762,266.429,-716.164,264.859,-716.178],.157,plain)
walk.put(corner,square(0,-.462,2.781,2.167),porchGrade,0xb4a288,M.AGGREGATE)
walk.put(corner,square(.043,.774,2.102,.346),.433,0xbaac95)
walk.put(corner,square(.055,1.111,2.132,.361),.291,0xb9ac97)
walk.put(corner,square(.055,1.775,2.159,1.057),.162,0xcabca6)
walk.put(o,[275.127,-697.43,276.123,-695.988,282.769,-694.991,287.77,-694.088,293.256,-694.507,
 293.257,-697.523,288.978,-697.342,284.952,-697.375,282.991,-697.246,277.854,-697.658],.143,0xaa9379,M.GRAVEL)
walk.put(o,[293.246,-694.173,289.16,-694.533,280.156,-694.703,279.716,-695.596,
 276.958,-695.621,275.917,-694.927,275.936,-693.831,277.039,-693.811,277.566,-695.271,
 278.937,-695.246,279.61,-693.566,289.465,-693.178,293.239,-693.233],.153,0xb4a48b)
walk.put(o,square(275.116,-688.989,1.823,10.199),.147,plain)
walk.put(o,[291.859,-685.914,293.24,-685.893,293.24,-687.067,291.499,-687.104,289.697,-686.589,
 284.915,-685.216,285.428,-684.258,289.915,-685.411],.146,0xbcab94)
walk.put(o,[293.226,-677.841,293.218,-674.929,282.694,-676.247,268.318,-676.777,268.201,-678.913,
 283.941,-679.025,286.649,-678.994],.149,0xc0ad93,M.AGGREGATE)
walk.put(o,[286.497,-674.817,289.236,-674.938,291.856,-673.511,293.24,-673.41,293.243,-672.102,
 291.387,-672.124,289.059,-673.341,286.588,-673.223],.154,plain)
walk.put(o,[267.852,-678.076,267.903,-673.478,269.323,-673.478,271.427,-676.833,270.227,-678.717],.151,plain)
walk.put(o,square(287.322,-674.201,1.147,2.264),.273,0xb19679,M.PLANK)
walk.put(o,square(289.087,-666.912,4.052,.781),.138,soil,M.SOIL)

function prepare(data,rec){
 if(rec[11])rec[11]=null
 if(rec[0]!==57470)return
 // These beds have their own rose rows, the fence hedge and red
 // brick edging. Keep lidar shrubs out of them and off the drive lip.
 clearPlanted(data,[...walk.slabs.map(s=>s.points),
  square(283.469,-713.287,15.897,5.288),
  square(289.218,-667.286,4.346,1.852)])
 const elm=data.t.find(t=>t[0]===272.75&&t[1]===-711.75)
 if(elm){
  // Keep the very broad canopy at the shared drive and leave the
  // overhead approach to the corner gable open.
  elm[2]=3;elm[8][0]=3
 }
 data.t.push(
  [285.314,-718.076,1,3.586,1.357,.083,3,0,[10,7,5,-18,14,7,36]],
  [291.417,-688.951,3,14.19,7.594,.735,3,0,[3,-81,46,-104,-6,72,54]],
  [259.627,-713.533,4,8.441,1.387,.247,3,0,[4,-26,-11,5,39,28,-18]],
  [260.714,-713.837,4,7.626,1.079,.192,3,0,[4,8,6,15,-9,12,43]]
 )
 if(data.k&&data.s)surveyAprons(data,[
  [274.221,-718.811,.008945,1.857,1.125,.374],
  [295.9715,-696.204,h+.00049,1.781,1.131,.354],
  [295.962,-676.672,h+.00049,1.612,1.132,.381]
 ],57470)
}
function gardenWalls(g,rec){
 const id=rec[0]
 if(id===57470){
  g.poly([...rec[4].slice(0,6),...rec[4].slice(10)])
  for(let x of [-1.155,1.164])g.rect(corner,x,.058,.188,.187)
  g.post(o,292.785,-715.347,.082)
 }else if(id===57472){
  for(let x of [-1.211,1.211])g.rect(front,x,.687,.132,.149)
  g.poly(rec[4])
  g.rect(driveCar,0,0,4.037,1.748,.083)
 }else g.poly(rec[4])
 if(id===57469)for(const [x,z,a]of bins)g.rect(o.sub(x,z,a-h),0,0,.646,.77)
 for(let [x,z,X,Z,h]of fences[id]||[])g.wall(x,z,X,Z,h>1?.064:.047)
}
const gardenScreen=(q,l,id)=>{
 for(let [x,z,X,Z,h,c,k]of fences[id]||[])gardenFence(span(q,x,z,X,Z),l,h,c,k)
}
function roses(p,l,seed){
 const r=rng(seed)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*1.127+.041,z=r.b(-.197,.165),h=r.b(.773,1.343)
  const tone=r.pick([0x70813e,0x526b39,0x76844d,0x5f773b])
  bush(p,x,.103,z,.501,h*.928,tone,r,l?1:0,0xb95c52)
  if(!l)continue
  for(let k=-1;k<=1;k++){
   const X=x+k*.171,H=h+r.b(-.186,.132),Z=z+r.b(-.171,.094)
   p.pipe([x,.104,z],[X,H,Z],.014,0x7c6a35,M.BARK,.007,4,false)
   bush(p,X,H-.243,Z,.253,.286,tone,r,1)
   const petal=r.pick([0xbf463f,0xe18e86,0xc45042,0xd58a56])
   p.ball(X,H+.023,Z,.061,petal,M.MATTE,.046,.067,5)
   if(l===2)p.ball(X-.013,H+.057,Z+.021,.031,tint(petal,1.236),M.MATTE,.027,.043,4)
  }
 }
}
function porchHouse(b,rec,l){
 const q=new Frame(b),p=porch(b),blue=0x94acb1
 walk.draw(b)
 const faces=cottage(b,rec,l,blue,M.STUCCO,trim,0x75604c,[2,3,4])
 // A shallow blue pediment at the front edge of the porch roof,
 // with a full-height wall set back between the two neighbouring wings.
 for(let i of [2,3,4]){
  const f=faces[i]
  wall(f,f.heights,2.723,blue,M.STUCCO,null)
  f.box(0,2.717,.032,f.width-(i===3?.076:.139),.164,.175,trim,M.PLANK,61)
 }
 const back=p.sub(0,-1.396)
 back.front(.012,1.548,.003,2.886,3.019,blue,M.STUCCO)
 frontDoor(back,l,-.371,porchGrade,1.006,0x80553c,trim,1)
 sash(back,l,.914,1.813,.504,1.491,1,trim,.36)
 for(let x of [-1.155,1.164]){
  p.box(x,1.645,.058,.154,2.169,.151,trim,M.PLANK,15)
  if(l)for(let [y,w,d] of [[.693,.211,.232],[.872,.201,.051],[2.576,.198,.109],[2.647,.235,.064]]){
   p.box(x,y,.058,w,d,w+.006,trim,M.PLANK,61)
  }
 }
 if(l===2){
  p.flat(-.326,porchGrade+.006,-.667,.948,.638,0x8f7557,M.FABRIC)
  p.pole(.011,-.549,2.581,.135,.137,0xccab72,M.METAL,.161,8)
  p.pole(.012,-.55,2.548,.059,.113,0xf4dfae,M.GLOW,.125,9)
 }
 for(let [index,x,w,n,curtain]of [[0,-.07,1.811,2,.149],[1,-.147,1.388,2,.164],[5,-1.228,2.24,2,.461],
  [5,1.486,1.652,2,.16],[6,-3.832,1.428,2,.11],[6,-.987,1.353,2,.33],[6,2.792,1.027,1,.567],
  [7,-1.112,2.36,3,.715],[8,-2.183,1.842,2,.214],[8,1.681,1.364,2,0],[9,-.134,1.208,2,.349]]){
  sash(faces[index],l,x,1.771,w,1.392,n,trim,curtain)
 }
 vent(faces[6],l,-4.316,3.617,.368,.784,0xc8d1ca)
 vent(faces[0],l,-.428,3.608,.387,.621,trim)
 vent(faces[7],l,-.206,3.943,.561,.479,trim)
 downpipe(faces[5],l,2.68,2.916,0x9dadae)
 downpipe(faces[6],l,6.547,2.929,0xc0c3b5)
 if(l){
  for(let x of [-3.813,-1.386,2.814,5.861])vent(faces[6],l,x,.536,.393,.125,0x858a83)
  for(let x of [-1.13,1.066])pots(p,x,.419,rng(951+x),1,.663,0xcb6c47,porchGrade-.002)
  for(let v of [.623,.944,1.259])p.flat(.051,v<.64?.589:v<1?.438:.296,v-.053,2.062,.023,0x806b5a)
 }
 const r=rng(6345)
 planting(q,l,276.416,-715.11,286.416,-714.971,9,1.105,.812,0x717e3e,589,0xcb916c)
 planting(q,l,290.609,-705.016,290.819,-708.529,4,.829,.854,0x5d793c,273)
 planting(q,l,291.699,-699.139,291.716,-701.058,3,.544,.821,0x597339,737,0xc17b4b)
 planting(q,l,286.117,-711.041,282.314,-711.352,6,.736,1.081,0x537438,685,0xb95058)
 roses(q.sub(286.168,-712.957,.006),l,144)
 roses(q.sub(291.605,-707.687,h-.09),l,234)
 gardenTree(q,289.433,-713.097,3.574,1.621,0xa78643,885,l,0xbc7b5e)
 gardenTree(q,291.169,-711.949,4.656,2.011,0x957233,489,l)
 if(l)for(let j=0;j<22;j++)tuft(q,r.b(277.411,291.33),.102,r.b(-715.246,-710.859),r.b(.579,.89),r.b(.241,.566),r.pick([0x96a154,0x997d37,0x957438]),r)
 const pole=q.sub(292.785,-715.347,pi-.15)
 pole.pole(0,0,.084,2.692,.027,0x868781,M.METAL,.029,6,false)
 pole.box(0,2.493,0,.396,.587,.054,0xebebdf,M.METAL)
 pole.front(0,2.524,.031,.353,.428,0x934333)
 sign(pole,0,2.628,.037,.16,.151,'NO',0xffefe4,'Sans',740)
 sign(pole,0,2.449,.037,.306,.124,'PARKING',0xffefe4,'Sans',730)
 gardenScreen(q,l,rec[0])
}

// The low house to the west has a dark front projecting between the
// paired white window boxes. The canopy is supported on the stoop.
function timberHouse(b,rec,l){
 const q=new Frame(b),p=stoop(b),f=cottage(b,rec,l,0x644536,M.VERTICAL_SIDING,0x654633,0x786150)
 const cream=0xe7e3d3,oak=0x724629,box=0xb2bdab,cap=0x9e7c57
 const r=rng(9481)
 for(const [i,x,w] of [[8,.071,2.806],[12,-.048,2.66]]){
  const a=f[i].sub(x,0)
  sash(a,l,0,1.803,w,1.114,3,cream,i===8?.118:.261,1)
  a.box(0,.927,.195,w+.332,.286,.355,box,M.PLANK,61)
  if(!l)continue
  a.box(0,1.082,.186,w+.367,.059,.396,0xc9cfc2,M.PLANK,61)
  a.flat(0,1.115,.205,w+.214,.234,0x655339,M.SOIL)
  for(let x of [-1.013,-.344,.344,1.013]){
   a.box(x,.922,.397,.072,.288,.051,0xd3d2c1,M.PLANK,13)
   a.box(x,.749,.116,.087,.137,.222,oak,M.PLANK,61)
  }
  if(l===2)for(let j=0;j<7;j++){
   tuft(a,(j-3)*.37,1.109,.216,.251,r.b(.081,.191),r.pick([0x839042,0x63783d,0x899b5c]),r)
  }
 }
 frontDoor(f[10],l,.094,stoopGrade,.921,oak,cream,1)
 for(let side of [-1,1]){
  p.box(side*1.211,1.607,.687,.132,2.363,.149,oak,M.PLANK,15)
  if(l){
   p.box(side*1.211,.591,.687,.186,.251,.193,cap,M.PLANK,31)
   p.beam([side*1.218,2.278,.687],[side*.791,2.731,.687],.106,.112,0x876647,M.PLANK)
  }
 }
 p.box(0,2.793,.696,2.901,.151,.157,oak,M.PLANK,61)
 for(let s of [-1,1]){
  const top=x=>3.306-.227*s*x
  const roof=[0,1.029,s*1.606,1.029,s*1.606,-.423,0,-.423]
  facet(p,roof,top,0x79624c,M.ROOF,.118,oak)
  const edge=s*1.606
  b.quad(p.p(0,3.188,1.029),p.p(edge,top(edge)-.118,1.029),p.p(edge,top(edge),1.029),p.p(0,3.306,1.029),cap,M.PLANK)
  p.box(edge,top(edge)-.062,.303,.073,.144,1.464,0x775335,M.PLANK,61)
 }
 b.tri(p.p(-1.473,2.857,.798),p.p(1.473,2.857,.798),p.p(0,3.191,.798),0x875637,M.VERTICAL_SIDING)
 if(l){
  p.flat(.095,stoopGrade+.006,.416,1.138,.594,0x645441,M.FABRIC)
  p.pole(.105,.637,2.717,.59,.021,0x533e31,M.METAL,.021,7,false)
  p.ball(.105,2.751,.637,.114,0xf0daab,M.GLOW,.143,.109,8)
  for(let x of [-1.173,1.163])pots(p,x,.348,rng(119+x),1,.682,0xb77448,stoopGrade-.002)
 }
 for(const [i,x,w,n,y=1.764,H=1.268]of [[0,.207,2.113,2],[2,.901,1.851,2],[4,.031,1.243,1],
  [7,-2.238,1.493,2],[7,.093,1.05,1,2.064,.69],[7,2.44,1.461,2],
  [13,-4.383,1.322,2],[13,-1.463,1.543,2],[13,2.01,1.041,1],[13,4.617,1.026,1]]){
  sash(f[i],l,x,y,w,H,n,cream,r.b(.151,.784))
 }
 frontDoor(f[2],l,-1.116,.187,.933,oak,0xb49f7a)
 vent(f[7],l,.442,3.5,.523,.329,0xad9578)
 downpipe(f[12],l,1.628,2.917,0x805f45)
 downpipe(f[7],l,-4.182,2.952,0x6a5138)
 downpipe(f[0],l,-1.848,2.885,0x6e513e)
 for(let i of [7,13])for(let k of [-1,0,1])vent(f[i],l,k*3.422,.534,.348,.112,0x967458)
 gardenScreen(q,l,rec[0])
 planting(q,l,258.178,-715.513,258.199,-710.142,7,1.073,1.58,0x516632,166,0xad7157)
 planting(q,l,259.226,-712.306,263.694,-712.229,5,.787,.664,0x547132,146,0xc2806c)
 planting(q,l,267.79,-711.624,271.478,-711.601,6,.714,.774,0x6b7d39,183,0xc6865f)
 planting(q,l,267.852,-715.326,272.091,-715.105,6,.627,1.091,0x537337,922,0xbb7c55)
 planting(q,l,259.005,-715.929,262.628,-715.742,4,.676,.943,0x526236,244)
 if(l){
  for(let j=0;j<23;j++){
   const x=r.pick([r.b(258.911,264.046),r.b(266.846,271.648)]),z=r.b(-715.969,-713)
   tuft(q,x,.104,z,r.b(.49,.86),r.b(.192,.416),r.pick([0x746b32,0x81924a,0xb89f47]),r)
  }
  for(let i of [-1,1]){
   const f=p.sub(i*1.413,1.447)
   f.pole(0,0,.095,.481,.025,0x635c46,M.METAL,.025,6,false)
   f.pole(0,0,.546,.081,.074,0xe6d9ad,M.GLOW,.068,7)
   f.pole(0,0,.624,.074,.142,0x615642,M.METAL,.023,7)
  }
 }
}

// A narrow, flat-roofed building on the other side of the gate.
// The paired sliders, eave vents and low brick base are visible from
// the sidewalk. The doors behind the screen are interpretive.
const bins=[[291.072,-684.216,.067,0x385f72],[291.161,-683.449,.093,0x474e41],[291.281,-682.668,.176,0x455943]]
function cart(q,l,x,z,a,c){
 const p=q.sub(x,z,a-h)
 p.box(0,.672,0,.593,.829,.652,c,M.MATTE,47)
 p.box(0,.339,.067,.543,.241,.513,tint(c,.87),M.MATTE,61)
 p.box(0,1.103,.01,.657,.092,.729,tint(c,.849),M.MATTE)
 for(let s of [-1,1]){
  const X=.308*s
  p.pipe([s*.259,.258,-.217],[s*.36,.258,-.217],.149,0x34342d,M.MATTE,.149,9)
  if(!l)continue
  p.pipe([s*.36,.258,-.217],[s*.373,.258,-.217],.051,0x8a816c,M.METAL,.051,7,'end')
  p.box(s*.203,1.147,.04,.056,.038,.487,c,M.MATTE,31)
  p.box(X,.69,.196,.054,.652,.055,c,M.MATTE,31)
  p.box(s*.224,1.04,-.387,.068,.067,.182,c,M.MATTE,31)
 }
 p.pipe([-.264,1.037,-.474],[.263,1.037,-.474],.033,tint(c,.781),M.MATTE,.033,7)
 if(l===2)p.front(-.11,.974,.329,.177,.063,0x98937f)
}
function gateHouse(b,rec,l){
 const q=new Frame(b),ivory=0xd9d3bf,white=0xece6d8
 const f=cottage(b,rec,l,ivory,M.CLAP,white,0x9a9487)
 const p=f[3]
 p.box(0,.293,.044,6.059,.325,.101,0x9f6044,M.BRICK,29)
 p.box(0,.472,.061,6.112,.063,.153,0xb8a38b,M.CONCRETE,61)
 for(let i=0;i<4;i++)vent(p.sub(0,.099),l,-2.446+1.641*i,.338,.397,.135,0x8d7666)
 for(let s of [-1,1]){
  const x=s*1.458
  sash(p,l,x,1.815,1.448,.872,2,white,s>0?.425:.184)
  if(l){
   p.front(x,1.893,.134,.047,.701,0xe7ddc8)
   p.box(x,2.308,.067,1.752,.037,.177,0xd4c5ad,M.METAL,61)
  }
 }
 for(let x of [-.813,.033,.871])vent(p,l,x,2.756,.283,.138,0xcbc1a6)
 for(let u of f){
  u.box(0,3.104,.087,u.width-.071,.157,.173,0xada392,M.PLANK,61)
  if(l)u.box(0,3.183,.101,u.width-.029,.041,.195,0x898378,M.METAL,61)
 }
 for(let i of [0,2]){
  for(let x of [-2.132,1.394])sash(f[i],l,x,1.828,1.298,.938,2,white,i?.268:.683)
  downpipe(f[i],l,4.482,3.194,0xbab29d)
 }
 sash(f[1],l,-1.364,1.829,1.701,1.006,2,trim,.386)
 frontDoor(f[1],l,1.114,.15,.946,0x67563f,trim,1)
 const gate=new Frame(b,289.436,-693.647,-h-.094)
 for(let x of [-.647,.677])gate.box(x,1.424,.047,.144,2.638,.196,white,M.PLANK,31)
 gate.box(0,2.681,.055,1.596,.193,.227,white,M.PLANK,61)
 gate.box(.031,2.784,.061,1.677,.059,.258,0x958a77,M.METAL,61)
 if(l){
  for(let y of [.337,1.895])gate.box(.02,y,.131,1.103,.071,.094,0x70573f,M.PLANK,61)
  gate.box(.427,1.147,.151,.142,.088,.089,0x433e35,M.METAL,61)
 }
 gardenScreen(q,l,rec[0])
 for(const a of bins)cart(q,l,...a)
 const r=rng(9817)
 for(let i=0;i<9;i++){
  const x=290.171+r.b(-.186,.191),z=r.b(-692.233,-687.145)
  tuft(q,x,.104,z,.593,r.b(.088,.338),r.pick([0x5c723d,0x8b8b4a,0x777d41]),r)
 }
 if(l)for(let i=0;i<18;i++){
  const z=r.b(-692.314,-687.856),x=r.b(289.891,292.673)
  fallen(b,x,.108+r()*.004,z,3,r,0x9b7343,r.b(.091,.167),false)
 }
}

// The upper storey is set over two metres behind the lower wall. Its
// measured face is part of the roof mesh between the upper and shed roofs.
function blueHouse(b,rec,l){
 const q=new Frame(b),blue=0x85a5b1,cream=0xe8e8d9,r=rng(2138)
 const f=cottage(b,rec,l,blue,M.STUCCO,cream,0x786858)
 const upper=new Frame(b,284.651,-670.454,-h-.001)
 for(const [x,w]of [[-1.853,2.176],[2.843,1.97]])upper.box(x,5.043,-.036,w+.085,1.267,.104,0x596c68,M.PLANK,61)
 sash(upper,l,-1.853,5.037,2.176,1.221,2,cream,.179)
 sash(upper,l,2.843,5.043,1.97,1.199,2,cream,.46)
 if(l){
  upper.box(.048,5.831,.032,10.171,.096,.105,cream,M.PLANK,61)
  for(let x of [-4.566,5.337])upper.box(x,5.038,.03,.145,1.738,.076,cream,M.PLANK,13)
 }
 const bay=f[6]
 frontDoor(bay,l,4.158,.273,.943,0x586d6d,cream,1)
 sash(bay,l,1.654,1.655,2.264,1.39,2,cream,.078)
 sash(bay,l,-2.319,1.654,2.72,1.397,3,cream,.32,1)
 for(const [i,x,y,w,H,n]of [[0,-1.842,1.641,1.692,1.274,2],[0,1.287,1.678,1.399,1.208,2],
  [0,-1.741,4.869,1.97,1.192,2],[0,1.317,4.911,1.429,1.188,2],[1,-.127,1.774,1.237,.938,2],
  [3,.069,1.646,1.278,1.368,2],[3,-.003,4.557,1.568,1.477,2],
  [5,-1.435,1.719,1.781,1.202,2],[5,1.707,1.929,1.341,.789,2],
  [7,-1.691,1.751,1.618,1.229,2],[7,1.66,1.802,1.265,1.206,2],[7,1.674,5.097,1.439,1.301,2],
  [9,-1.446,1.849,1.821,.861,2],[9,1.746,1.812,1.514,.921,2],[9,.927,4.872,2.114,1.228,2]]){
  sash(f[i],l,x,y,w,H,n,cream,r.b(.109,.791))
 }
 const gable=new Frame(b,282.149,-665.649,-.003)
 gable.box(-.283,5.264,-.036,1.296,1.332,.104,0x5b6a67,M.PLANK,61)
 sash(gable,l,-.283,5.264,1.232,1.277,2,cream,.78)
 vent(gable,l,-.392,6.842,.492,.294,cream)
 downpipe(f[1],l,-.964,5.499,0xc5cfc6)
 downpipe(bay,l,5.316,2.87,0xb8c8c4)
 downpipe(f[9],l,2.704,5.946,0xaaa99a)
 for(let x of [-4.935,-1.882,1.424,3.14])vent(bay,l,x,.492,.331,.131,0x7c8e88)
 if(l){
  bay.flat(4.154,.28,.537,.984,.581,0x6e624f,M.FABRIC)
  pots(bay,3.331,.337,rng(1258),1,.581,0xe8b380,.271)
  bay.box(-1.099,.368,.047,8.542,.062,.091,tint(blue,.841),M.PLANK,61)
 }
 gardenScreen(q,l,rec[0])
 for(const [x,z,X,Z]of [[291.695,-666.5,291.689,-668.515],[291.755,-668.581,290.527,-668.574],
  [290.508,-668.646,290.518,-670.354],[290.437,-670.422,291.867,-670.415],[291.912,-670.487,291.915,-671.051]]){
  const a=span(q,x,z,X,Z)
  a.box(0,.212,0,a.len,.223,.121,0x8f6d48,M.PLANK,31)
 }
 planting(q,l,287.562,-672.398,287.667,-669.022,4,.549,.637,0x56693a,358)
 planting(q,l,289.882,-665.734,291.439,-665.756,3,.619,.876,0x4e713f,728,0xc17649)
 planting(q,l,287.461,-677.069,287.569,-675.894,3,.684,1.291,0x61733c,124)
 planting(q,l,272.679,-667.405,272.642,-673.679,6,.869,1.388,0x667944,615,0xc77557)
 if(l)for(let i=0;i<24;i++){
  const x=r.b(287.784,291.241),z=r.b(-671.879,-666.962)
  tuft(q,x,.103,z,r.b(.389,.668),r.b(.237,.729),r.pick([0x858338,0x8b863f,0xbb9c4a,0x8f8a38]),r)
 }
}
function laneHouse(b,rec,l){
 const q=new Frame(b),sage=0xb5b698,clay=0x935e3c
 const f=cottage(b,rec,l,sage,M.CLAP,trim,0x74604b)
 frontDoor(f[2],l,2.918,.163,.889,clay,trim,1)
 sash(f[2],l,-2.887,1.682,1.925,1.329,2,trim,.127,2)
 sash(f[2],l,.117,1.67,1.774,1.331,2,trim,.362,2)
 sash(f[0],l,-2.17,1.783,1.448,.985,2,trim,.754)
 sash(f[0],l,1.687,1.781,1.374,.977,2,trim,.571)
 sash(f[1],l,.345,1.465,2.058,1.083,2,trim,.602)
 sash(f[3],l,-1.141,1.651,1.684,1.268,2,trim,.157,2)
 sash(f[3],l,1.368,1.892,1.023,.811,1,trim,.317)
 for(let i of [1,3])vent(f[i],l,i===3?.091:-.091,3.62,.506,.407,trim)
 downpipe(f[2],l,-4.495,2.91,0xafa98d)
 downpipe(f[0],l,-4.44,3.023,0x9d9d88)
 gardenScreen(q,l,rec[0])
 planting(q,l,268.134,-694.919,273.688,-694.958,5,.671,.93,0x566b3c,682,0xd79277)
 planting(q,l,276.656,-691.198,276.799,-686.471,5,.687,1.187,0x59753b,914,0xe8c29e)
 if(l)for(let x of [-3.97,-1.521,1.58,3.872])pots(f[2],x,.312,rng(621+x),l,.623,0xd09975,.145)
}
function rearGarage(b,rec,l){
 const q=new Frame(b),blue=0x95a8a3,paint=0xc7c7b9
 const f=cottage(b,rec,l,blue,M.VERTICAL_SIDING,paint,0x68594b),p=f[3]
 p.front(0,1.18,.057,4.516,2.116,0x675c4c)
 for(let x of [-2.328,2.328])p.box(x,1.187,.043,.126,2.127,.141,paint,M.PLANK,61)
 p.box(0,2.273,.053,4.789,.134,.16,paint,M.PLANK,61)
 for(let j=0;j<4;j++){
  const y=.435+.501*j
  p.box(0,y,.077,4.415,.482,.061,0xb6b9ad,M.PLANK,61)
  if(l)for(let i=0;i<7;i++){
   const x=.611*(i-3)
   p.front(x,y,.111,.566,.402,0x898e81)
   p.front(x,y,.116,.521,.346,j===3?0x637471:0xbcc0b0,j===3?M.WINDOW:M.PLANK)
  }
 }
 if(l)p.box(.102,.945,.146,.225,.06,.074,0x564c3e,M.METAL,61)
 sash(f[1],l,.712,1.608,1.628,.788,2,paint,.668)
 frontDoor(f[2],l,-.878,.133,.857,0x645b48,paint)
 vent(f[0],l,.243,3.259,.443,.374,paint)
 downpipe(f[3],l,-2.392,2.453,0x9a9d92)
 gardenScreen(q,l,rec[0])
 planting(q,l,262.413,-671.788,265.231,-671.732,4,.781,.762,0x657641,147)
}

// The imported roof at the back of the lane ran into the old gable.
// The survey resolves a separate shallow roof beside a lower open trellis.
// Keep the new eave and wall heights in the same format as the city roofs.
const gardenPost=[-3.013,-.104,3.049],arbor=b=>new Frame(b,271.104,-682.007,-.002)
const outbuilding=[274.561,-680.411,282.435,-680.411,282.435,-684.255,274.561,-684.255]
function utilityOutline(data,rec){
 rec[2]=2.545;rec[3]=.221
 rec[4]=outbuilding.slice()
 rec[5]=1;rec[7]=[1];rec[9]=[0,[278.498,-682.333,7.874,3.844]]
 rec[10]=[278.498,-682.333,[-4076,2137,2765,4076,2137,2765,4076,-2137,2548,-4076,-2137,2548],
  [[0,51,[0,1,2,3]]],[[2754],[2754],[2559],[2559]],[0,1,2,3]]
 clearPlanted(data,[outbuilding])
}
function utilityWalls(g){
 g.poly(outbuilding)
 for(let x of gardenPost)for(let z of [-1.367,1.393])g.rect(arbor(null),x,z,.126,.126)
}
function utility(b,rec,l){
 const oak=0x745a3c,screen=0x8c795b,trim=0xb5a185
 const f=cottage(b,rec,l,screen,M.VERTICAL_SIDING,trim,0x7c7567)
 const a=arbor(b)
 frontDoor(f[1],l,-.376,.158,.962,0x5e644f,trim)
 sash(f[0],l,-1.73,1.721,1.746,.926,2,trim,.89)
 sash(f[0],l,1.517,1.727,1.773,.936,2,trim,.4)
 vent(f[2],l,.162,1.938,.731,.215,0x8e795e)
 downpipe(f[2],l,3.606,2.545,0x786b54)
 for(let z of [-1.367,1.393]){
  for(let x of gardenPost){
   a.box(x,1.14,z,.126,2.114,.126,oak,M.PLANK,15)
   if(l)a.box(x,.208,z,.184,.221,.184,0x887862,M.CONCRETE,31)
  }
  a.box(0,2.146,z,6.472,.159,.118,0x916b48,M.PLANK,61)
 }
 const r=rng(1472)
 for(let j=-11;j<=11;j++){
  const u=j*.286
  a.box(u,2.263,.041,.069,.108,3.144,tint(oak,r.b(1,1.217)),M.PLANK,63)
 }
 if(l){
  for(let i of [0,2]){
   const x=gardenPost[i]
   for(let s of [-1,1])a.beam([x,1.704,1.37*s],[x*.853,2.127,1.37*s],.073,.071,oak,M.PLANK)
  }
  for(let j=0;j<11;j++)bush(a,r.b(-3.074,-.435),2.269,r.b(.156,1.271),r.b(.356,.675),r.b(.243,.463),
   r.pick([0x7d7836,0x8c692d,0x776c3c,0x796a2d]),r,1)
  for(let x of [-2.464,-1.739,2.531])pots(a,x,1.314,r,1,.716,0xd2a15c,.103)
 }
}
function parked(w){
 w.lotCars.push([driveCar.x,driveCar.z,driveCar.a,1,0x596769,.149])
}
export const willowCottages=[
 {id:57470,draw:porchHouse,prepare,extra:parked,walls:gardenWalls,grade:walk.grade,extent:[256,-720,296,-664]},
 {id:57472,draw:timberHouse,prepare,walls:gardenWalls},
 {id:57469,draw:gateHouse,walls:gardenWalls},
 {id:57467,draw:blueHouse,prepare,walls:gardenWalls},
 {id:57471,draw:laneHouse,walls:gardenWalls},
 {id:57468,draw:rearGarage,walls:gardenWalls},
 {id:2700339,draw:utility,prepare:utilityOutline,walls:utilityWalls}
]
