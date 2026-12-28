// The opposite approaches to Lincoln. The narrow gable faces east.
// The hipped house behind the pickets faces west. See references/lincoln.md.
import {lincolnRoofs} from '../geo/lincoln.js'
import {Frame} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sash,lathe,stairs} from './carpentry.js'
import {sconce,downspout,course,transomDoor} from './woodwork.js'
import {cedarFence,shell,clipped} from './lincolnDetails.js'
import {roof} from './roof.js'
import {strapLeaves} from './straps.js'
import {bush,gardenTree,greens,tuft} from './garden.js'
import {sign} from './atlas.js'

const pearl=0xf1ede4,warm=0xe2ddd0,pale=0xb4b6ab,lichen=0xa2a89b,shade=0x687164
const putty=0x968865,cream=0xeadda8,slate=0x636168,sable=0x554f4c,glass=0x78868a
const dark=0x393733,brass=0xbf9255,earth=0x6f4832,iron=0x4f5354
const grey=0x8e9189,chalk=0xa8a096,umber=0x764936,leaf=0x3e5c36
const wood=(f,x,y,z,w,h,d,c=pearl)=>f.box(x,y,z,w,h,d,c,M.PLANK)

export const gablePair={50572:railingHouse,50609:hippedHouse}
export function gableGardens(d){
 if(!d.shrub)return
 const rest=[]
 for(let i=0;i<d.shrub.length;i+=3){
  const x=d.shrub[i]/8,z=d.shrub[i+1]/8
  if(z<811.381&&((x>=45.703&&x<77.721&&z>796.37)||(x>92.948&&x<124.91&&z>788.716)))continue
  rest.push(...d.shrub.slice(i,i+3))
 }
 d.shrub=rest
 // The broad reddish crowns either side of the walk are evident in
 // the newer aerial. Keep the ginkgos on the verge at their city points.
 d.t.push([95.874,794.825,5,7.644,3.771,.284,0,0,[5,-24,58,35,-77,84,129]],
  [97.163,792.436,14,5.199,2.072,.116,0,0,[14,61,-28,42,-31,71,11]],
  [94.783,800.967,6,5.486,2.684,.145,0,0,[6,3,-32,46,37,39,51]])
}

function porchRoof(b,key,l,trim,color){
 const [,geometry]=lincolnRoofs[key]
 roof(b,{1:1,9:[0],10:geometry},l,{color,side:M.SHAKE,trim,shingles:color,finish:M.ROOF})
}
function paving(f,x,X,z,d,l,c=chalk,slabs=4){
 const w=X-x
 f.flat((x+X)*.5,.122,z,w,d,c,M.CONCRETE)
 if(l)for(let i=1;i<slabs;i++)f.flat(x+i*w/slabs,.125,z,.011,d-.01,0x796d5e)
}
function plaque(f,text,l,x,y,z){
 if(!l)return
 const span=.081*text.length
 wood(f,x,y,z,span+.048,.158,.042,0x4d514b)
 if(l!==2)return
 for(let i=0;i<text.length;i++)
  sign(f,x-span*.5+(i+.5)*.081,y,z+.024,.069,.104,text[i],pearl,'Serif',650,0)
}

function chimney(f,x,z,top,l,brick){
 // Top returns are separate from the pitch measurements.
 f.box(x,top-1.048,z,.553,1.84,.434,brick,M.BRICK)
 f.box(x,top-.174,z,.642,.147,.502,tint(brick,1.157),M.BRICK)
 f.box(x,top-.071,z,.704,.092,.559,0xa69d90,M.CONCRETE)
 if(l===2)for(let s of [-1,1]){
  f.pole(x+.154*s,z,top-.049,.173,.118,0x653b2c,M.METAL,.107,9)
  f.pole(x+.154*s,z,top+.116,.021,.115,dark,M.METAL,.109,9)
 }
}

// Thin white gable returns, with a louver framed by a little peak
// and a shallow rail on the porch roof just below the double-hungs.
function attic(q,l){
 for(const s of [-1,1]){
  sash(q,s*1.064,5.015,.008,.953,1.484,1,pearl,l,1,glass)
  if(!l)continue
  wood(q,s*3.581,4.868,.196,1.068,.102,.666)
  wood(q,s*3.615,4.932,.192,1.114,.044,.708,tint(warm,.92))
  wood(q,s*3.697,4.754,.14,.181,.176,.372,warm)
  const edge=s<0?4.846:4.963
  q.beam([0,8.588,.316],[s*4.002,edge-.216,.316],.168,.27,pearl,M.PLANK)
  q.beam([0,8.484,.139],[s*3.792,edge-.133,.139],.106,.186,warm,M.PLANK)
  if(l===2)q.beam([0,8.637,.465],[s*3.977,edge-.125,.465],.067,.06,pearl,M.PLANK)
 }
 if(!l)return
 const v=q.sub(.009,.019,0,7.102)
 v.front(0,.041,.005,.272,.502,0x3f4543)
 for(const s of [-1,1]){
  wood(v,s*.164,.015,.057,.061,.562,.105)
  v.beam([s*.205,.268,.06],[0,.414,.06],.08,.137,pearl,M.PLANK)
 }
 wood(v,0,-.239,.08,.432,.064,.164)
 wood(v,0,.291,.054,.268,.081,.107)
 for(let j=0;j<7;j++)wood(v,0,.228-j*.067,.036,.276,.031,.049,warm)
 // Short turned spindles, a continuous weathered top and square end posts.
 const r=q.sub(0,.644)
 wood(r,0,4.059,0,3.244,.176,.193,warm)
 wood(r,0,4.409,0,3.254,.059,.132)
 wood(r,0,4.363,0,3.157,.036,.094,tint(pearl,.874))
 for(let i=-12;i<=12;i++){
  const u=i*.124
  wood(r,u,4.229,0,.042,.247,.044)
  if(l===2){
   r.pole(u,0,4.145,.076,.044,warm,M.PLANK,.022,7,false)
   r.pole(u,0,4.239,.046,.024,pearl,M.PLANK,.037,7,false)
  }
 }
 for(const s of [-1,1]){
  wood(r,s*1.591,4.256,0,.097,.404,.097)
  wood(r,s*1.591,4.459,0,.132,.043,.141)
  wood(r,s*1.591,4.392,-.281,.073,.057,.522)
  wood(r,s*1.591,4.161,-.252,.085,.067,.476,warm)
  for(let i=1;i<5;i++)wood(r,s*1.591,4.26,-.126*i,.044,.216,.043)
 }
}

const deck=.861
function paleDoor(q,l){
 const d=q.sub(.828,.016,0,deck)
 wood(d,0,1.132,.036,1.03,2.264,.078,0x3e4140)
 for(let s of [-1,1])wood(d,s*.564,1.124,.069,.102,2.287,.137)
 wood(d,0,2.304,.079,1.235,.101,.146)
 wood(d,0,2.38,.091,1.344,.051,.171)
 wood(d,0,.026,.083,1.087,.053,.222,grey)
 if(!l)return
 d.front(0,1.459,.081,.824,1.365,0x3d4748,M.WINDOW,[0,0,1,1])
 for(let s of [-1,1]){
  wood(d,s*.421,1.453,.088,.035,1.398,.042,iron)
  wood(d,0,1.46+s*.694,.089,.859,.038,.045,iron)
  wood(d,s*.219,.405,.088,.381,.548,.051,iron)
  d.front(.217*s,.403,.116,.305,.47,0x383a38,M.PLANK)
 }
 d.box(.418,1,.122,.079,.264,.024,brass,M.METAL)
 d.b.ball(d.p(.418,1.041,.163),.044,.042,.055,brass,M.METAL,9,6)
 q.flat(.853,deck+.014,.529,1.044,.596,0x796249,M.FABRIC)
 if(l===2)for(let i=0;i<14;i++)q.flat(.858,deck+.018,.296+i*.035,.975,.013,0x584331,M.FABRIC)
}
function palePorch(q,l){
 porchRoof(q.b,'1048porch',l,pearl,slate)
 q.box(0,.467,1.091,6.446,.725,2.201,lichen,M.SHAKE)
 wood(q,0,deck-.029,1.086,6.521,.059,2.221,grey)
 wood(q,0,3.107,1.158,6.583,.079,2.319,warm)
 wood(q,0,3.081,2.141,6.667,.238,.246)
 wood(q,0,3.24,2.232,6.723,.102,.219)
 wood(q,0,3.305,2.27,6.824,.049,.306,warm)
 sash(q,-1.429,2.118,.016,1.944,1.388,2,pearl,l,1,glass)
 sash(q,2.221,2.597,.012,1.263,.614,1,pearl,l,0,0x536364)
 paleDoor(q,l)
 for(let s of [-1,1]){
  const x=3.054*s
  q.box(x,1.226,1.067,.286,.769,2.133,pale,M.SHAKE)
  wood(q,x,1.643,1.046,.358,.069,2.082)
  wood(q,x,3.018,1.064,.173,.184,2.124)
  for(let k of [.133,2.062]){
   wood(q,x,2.338,k,.173,1.416,.179)
   if(!l)continue
   for(let y of [1.751,2.839])wood(q,x,y,k,.201,.089,.215,warm)
   wood(q,x,2.938,k,.276,.113,.268)
  }
 }
 for(let [x,w,post] of [[-1.608,3.172,-.044],[2.483,1.403,1.79]]){
  q.box(x,1.227,2.118,w,.764,.274,pale,M.SHAKE)
  wood(q,x,1.652,2.119,w+.082,.087,.36)
  wood(q,x,1.569,2.141,w+.049,.042,.31,warm)
  wood(q,post,1.284,2.172,.189,.891,.191)
  wood(q,post,1.739,2.166,.231,.063,.25)
  course(q,x,2.256,w-.137,.879,1.542,warm,l,.126,.031)
 }
 for(let i=0;i<4;i++){
  const a=q.sub(.878,2.333+.289*i,0,deck-(i+1)*.149)
  wood(a,0,-.077,0,1.781,.178,.289,warm)
  wood(a,0,0,.021,1.832,.049,.336,0x899493)
  if(l)wood(a,0,-.037,.151,1.765,.022,.063,0xc5c9bc)
 }
 for(let s of [-1,1]){
  const x=.879+s*.97
  wood(q,x,.548,2.342,.207,.862,.236)
  wood(q,x,.986,2.349,.26,.08,.279,grey)
  q.beam([x,.86,2.406],[x,.271,3.342],.151,.179,warm,M.PLANK)
 }
 if(l){
  wood(q,.871,3.015,1.329,.104,.149,.109,iron)
  q.pole(.871,1.329,2.794,.207,.074,0xffdf9f,M.GLOW,.099,8)
  q.pole(.871,1.329,2.772,.031,.111,dark,M.METAL,.108,8)
  plaque(q,'1048',l,.003,2.499,.097)
  downspout(q,-3.183,2.041,3.143,warm,l,.251)
 }
}

function frontGarden(f,l,nav){
 cedarFence(f.sub(57.519,796.446),23.171,1.678,l,nav,0x895735)
 cedarFence(f.sub(56.808,811.233),21.756,1.778,l,nav,0x997051,.272)
 cedarFence(f.sub(46.013,803.527,-pi/2),13.691,1.685,l,nav,0x916249)
 const gate=f.sub(72.814,808.99,-pi*.5)
 const shades=[[76.652,797.861,.761,2.131],[76.457,798.863,.902,2.258],
  [76.292,802.476,.688,1.764],[76.129,803.459,.752,1.322],[75.858,804.274,.946,1.978]]
 if(nav){
  nav.rect(gate,0,0,4.699,.081,.019)
  for(let [x,z,r] of shades)nav.disc(x,z,r*.734)
  nav.disc(74.973,806.376,.253)
  return
 }
 paving(f,72.699,77.772,808.792,3.747,l,0xb1a497,3)
 paving(f,76.117,77.793,800.834,1.863,l,0xbcb1a1,1)
 // A wide sliding timber gate set back from the street.
 for(let x of [-2.291,.022,2.321]){
  wood(gate,x,.799,0,.125,1.362,.155,warm)
  wood(gate,x,1.478,0,.153,.051,.182)
 }
 for(const y of [.319,1.272])wood(gate,0,y,-.016,4.735,.109,.09,warm)
 for(let j=0;j<29;j++)wood(gate,(j-14)*.157,.793,.046,.062,.873,.055,warm)
 if(!l)return
 const r=rng(1048.6)
 for(let [x,z,w,h] of shades)bush(f,x,.11,z,w,h,0x466033,r,l,z>802?0xfff5d9:0)
 f.flat(76.598,.116,803.74,2.146,3.682,earth,M.SOIL)
 f.flat(76.546,.117,798.161,2.282,2.869,earth,M.SOIL)
 // Light rose clusters rise above the darker foliage by the stair.
 if(l===2)for(let i=0;i<29;i++){
  const t=i*2.39996,ang=r.b(.126,1.35)
  const [x,z,w,h]=shades[r.pick([2,4])]
  const u=x+Math.cos(t)*Math.sin(ang)*w*.826,v=z+Math.sin(t)*Math.sin(ang)*w*.865
  const y=.132+h*(.544+.423*Math.cos(ang)),r0=r.b(.028,.064)
  f.b.ball([u,y,v],r0,.861*r0,.894*r0,0xf4e7cc,M.FLOWER,7,4)
  for(let j=0;j<4;j++){
   let a=t+j*1.5708
   f.b.ball([u+Math.cos(a)*r0*.804,y+r0*.154,v+Math.sin(a)*r0*.868],r0*.733,r0*.647,r0*.677,j<2?pearl:warm,M.FLOWER,6,3)
  }
 }
 for(let i=0;i<17;i++){
  const x=r.b(75.773,77.463),z=i<9?r.b(796.917,799.347):r.b(802.207,805.961)
  tuft(f,x,.116,z,r.b(.17,.318),r.b(.16,.297),r.pick(greens),r)
 }
 for(const [x,z,w,h] of [[77.31,801.998,.458,.397],[77.202,803.164,.67,.583],
  [76.98,805.224,.921,.732],[77.051,799.356,.535,.494]])
  if(l===2)strapLeaves(f,x,.112,z,w,h,0x58713c,r)
 gardenTree(f,74.973,806.376,5.46,2.39,0x57632b,74.38,l,0xd44959)
 gardenTree(f,74.681,797.105,4.573,1.813,0x4b6435,11.542,l)
 bush(f,75.569,.117,805.874,.964,1.512,leaf,r,l)
}
function railingHouse(b,row,l,nav){
 const f=new Frame(b),q=f.sub(72.848,801.71,-pi*.5)
 frontGarden(f,l,nav)
 if(nav){
  nav.rect(q,0,1.085,6.456,2.206,.064)
  nav.rect(q,.878,2.802,2.117,1.225,.037)
  nav.rect(f,66.089,806.074,5.009,1.194,.045)
  return
 }
 const [,south,back,north]=shell(b,50572,l,pale,pearl,slate,.667)
 const bay=shell(b,'1048bay',l,pale,pearl,slate,.668)
 chimney(f,67.632,805.027,9.148,l,0x8c4837)
 palePorch(q,l)
 attic(q,l)
 for(const s of [-1,1]){
  wood(q,s*3.693,2.762,.054,.149,4.245,.107)
  sash(back,s*1.699,4.971,.018,1.03,1.235,1,pearl,l,1,glass)
  sash(back,s*2.141,2.06,.011,1.49,1.451,2,pearl,l,1,glass)
 }
 for(let i=1;i<4;i++)sash(bay[i],0,2.062,.013,i===2?3.715:.629,1.47,i===2?4:1,pearl,l,1,glass)
 // The secondary windows step with the disjoint ends of the cross ridges.
 for(let x of [63.719,67.58])sash(south,x-south.x,5.858,.013,.937,1.371,1,pearl,l,1,glass)
 for(let x of [62.293,67.58])sash(north,north.x-x,5.768,.013,.892,1.311,1,pearl,l,1,glass)
 for(let x of [60.549,71.157])sash(south,x-south.x,2.22,.016,1.357,1.436,2,pearl,l,1,glass)
 for(let x of [60.115,62.891,66.277,70.473])sash(north,north.x-x,2.254,.014,1.198,1.381,1,pearl,l,1,glass)
 if(l){
  wood(back,0,.574,.06,1.263,.907,.13,grey)
  wood(back,0,1.797,.049,.994,2.101,.127,shade)
  sash(back,0,2.277,.122,.682,.792,1,pearl,l,2,glass)
  for(let s of [-1,1])wood(back,s*3.671,2.714,.041,.156,4.186,.091)
  downspout(south,5.918,.013,4.647,pearl,l,.356)
  downspout(north,6.379,.013,4.614,warm,l,.402)
 }
}


// Open boards at the street. The fence stops at the garden path.
// The tops make a shallow scallop between the capped square posts.
function pickets(f,z,Z,l,nav){
 const w=Z-z,q=f.sub(93.284,(z+Z)*.5,pi/2)
 if(nav){nav.rect(q,0,0,w,.135,.041);return}
 const n=Math.ceil(w/2.417),bay=w/n
 for(let i=0;i<=n;i++){
  const x=-w*.5+bay*i
  wood(q,x,.556,0,.142,.956,.143,warm)
  wood(q,x,1.043,0,.18,.053,.178)
  wood(q,x,1.087,0,.139,.036,.134,warm)
  if(i===n)continue
  for(let y of [.272,.695])wood(q,x+bay*.5,y,-.027,bay-.142,.068,.069,warm)
  let count=Math.round((bay-.161)/.132)
  for(let j=0;j<count;j++){
   let u=(j+.5)/count,p=x+.081+(bay-.162)*u
   let h=.744+.49*(.5-u)**2
   wood(q,p,h*.5+.151,.035,.086,h,.033,j%3===0?warm:0xf3efe5)
   if(l===2)wood(q,p,h+.167,.035,.072,.033,.029)
  }
 }
}

function hippedYard(f,l,nav){
 pickets(f,789.007,796.828,l,nav)
 pickets(f,798.339,811.448,l,nav)
 cedarFence(f.sub(114.31,789.004),20.686,1.862,l,nav,0x816047,.234)
 cedarFence(f.sub(124.453,799.442,-pi*.5),20.611,1.724,l,nav,0x9a6140,.279)
 const crowns=[[94.36,791.57,4.431,2.469,0x545d37],[97.296,795.571,5.398,2.269,0x425533],
  [94.119,799.617,3.697,1.48,0x60672c],[97.421,803.319,5.3,2.947,0x556939],
  [103.414,805.263,11.24,5.52,0x455d39],[97.428,808.609,4.696,2.189,0x56682f]]
 const plants=[[95.121,795.242,1.057,1.881],[94.783,793.57,.994,1.797],
  [98.938,793.657,1.194,2.396],[98.456,795.438,.661,1.017],[94.267,802.293,1.343,2.483],
  [96.331,800.261,1.334,2.593],[95.223,799.394,.851,1.621],[95.109,796.103,.911,2.13],[94.72,803.636,1.218,2.297],[96.572,804.278,1.614,1.994]]
 clipped(f,l,nav,[[98.952,799.73,98.95,802.074,1.51,1.31,leaf],
  [94.728,789.609,100.208,789.623,1.828,.926,0x425634]])
 if(nav){
  for(let [x,z,h] of crowns)nav.disc(x,z,h*.025)
  for(let [x,z,w] of plants)nav.disc(x,z,w*.726)
  return
 }
 paving(f,92.934,99.534,797.582,1.403,l,0x8d7f70,6)
 f.flat(95.18,.114,792.729,4.124,7.138,0x74583f,M.SOIL)
 f.flat(95.138,.114,801.512,4.097,6.064,0x6c513b,M.SOIL)
 f.flat(90.341,.118,798.18,1.308,11.883,0x856744,M.SOIL)
 if(!l)return
 const r=rng(1047.021)
 for(let [x,z,h,w,c] of crowns)gardenTree(f,x,z,h,w,c,r()*84.88,l,0,h>9)
 for(let [x,z,w,h] of plants)bush(f,x,.145,z,w,h,r.pick(greens),r,l)
 // Fan-shaped clumps on the verge, also on the garden side of the pickets.
 for(let j=0;j<18;j++){
  const x=90.315+.168*Math.sin(j*2.4),z=791.273+j*.792
  if(Math.abs(z-794.16)<.532||Math.abs(z-801.5)<.503)continue
  if(l===2)strapLeaves(f,x,.12,z,r.b(.702,1.028),r.b(.462,.814),0x789244,r)
  else tuft(f,x,.113,z,.364,.496,0x80904c,r)
 }
 for(let i=0;i<23;i++){
  const z=i<9?r.b(789.889,796.16):r.b(799.064,807.446)
  const x=r.b(93.86,97.725)
  bush(f,x,.115,z,r.b(.39,.747),r.b(.411,1.178),r.pick(greens),r,l)
 }
 for(let z of [795.571,796.348,798.978,800.27]){
  strapLeaves(f,93.721,.12,z,.793,1.06,0x688038,r)
 }
 for(let i=0;i<4;i++){
  const q=f.sub(93.917+i*1.553,798.409+.032*i)
  q.pole(0,0,.104,.275,.013,iron,M.METAL,.012,6)
  q.pole(0,0,.361,.041,.053,0xffe7c6,M.GLOW,.048,7)
  q.pole(0,0,.392,.049,.089,0x405246,M.METAL,.019,9)
 }
}

const floor=.747
function doric(q,l){
 porchRoof(q.b,'1047porch',l,warm,sable)
 q.box(0,.391,1.161,7.107,.63,2.379,0x867766,M.STONE)
 wood(q,0,floor-.037,1.201,7.213,.082,2.461,0x938879)
 wood(q,0,2.825,1.203,7.102,.097,2.451,warm)
 wood(q,0,2.789,2.312,7.127,.247,.252,warm)
 wood(q,0,2.902,2.376,7.476,.093,.314,pearl)
 for(let s of [-1,1]){
  for(let j of [1.211,3.189]){
   let x=j*s
   wood(q,x,.822,2.201,.432,.173,.416,cream)
   lathe(q,x,2.201,.885,1.831,.159,warm,l)
  }
  wood(q,3.292*s,2.741,1.109,.164,.184,2.214,warm)
  sash(q,2.166*s,1.833,.026,1.556,1.392,2,pearl,l,1,glass)
  sconce(q,.776*s,2.175,.015,l)
 }
 transomDoor(q,.011,floor,umber,warm,l,3)
 stairs(q.sub(0,2.303),2.018,floor,l,warm,false,.317,0x94897a)
 plaque(q,'1047',l,-.932,1.768,.108)
 if(l){
  for(let s of [-1,1]){
   wood(q,3.432*s,2.886,1.23,.186,.114,2.442,pearl)
   for(let j of [0,1,2,3])wood(q,(1.657+j*.383)*s,.499,2.369,.233,.121,.061,0x605343)
  }
  q.flat(.054,floor+.018,.622,1.312,.724,0x79624a,M.FABRIC)
 }
}
function hippedHouse(b,row,l,nav){
 const f=new Frame(b),q=f.sub(103.144,797.61,pi*.5)
 hippedYard(f,l,nav)
 if(nav){
  nav.rect(q,0,1.184,7.132,2.445,.052)
  nav.rect(q,0,3.006,2.103,1.393,.034)
  return
 }
 const [face,south,back,north]=shell(b,50609,l,putty,warm,sable,.528,M.CLAP)
 const [vent]=shell(b,'1047vent',l,putty,warm,sable,6.241,M.CLAP,M.ROOF,null)
 if(l){
  vent.front(0,6.655,.019,1.256,.378,0x50524c,M.PLANK)
  for(let s of [-1,1]){
   wood(vent,s*.659,6.66,.043,.071,.506,.091,warm)
   wood(vent,0,6.655+.218*s,.051,1.422,.065,.104,warm)
  }
  for(let i=-2;i<=2;i++)wood(vent,0,6.668+.079*i,.066,1.239,.03,.075,warm)
 }
 chimney(f,112.711,791.983,6.586,l,0x8d5a45)

 doric(q,l)
 for(let x of [-3.993,-1.276,1.276,3.993]){
  sash(face,x,4.928,.017,.875,1.386,1,pearl,l,1,glass)
  sash(back,x,4.862,.016,1.013,1.267,1,warm,l,1,glass)
 }
 for(const s of [-1,1]){
  sash(back,3.573*s,1.974,.01,1.818,1.389,2,warm,l,1,glass)
  for(let frame of [face,back]){
   wood(frame,s*5.609,3.255,.044,.161,5.477,.093,warm)
   wood(frame,s*5.609,5.851,.094,.296,.267,.226,pearl)
  }
 }
 for(let side of [north,south]){
  wood(side,0,5.984,.164,9.633,.233,.391,warm)
  for(let x of [-2.974,-.68,2.673]){
   sash(side,x,4.878,.009,1.239,1.432,1,warm,l,1,glass)
   sash(side,x,1.871,.018,1.419,1.523,2,warm,l,1,glass)
  }
 }
 for(let frame of [face,back])wood(frame,0,5.976,.127,11.663,.206,.312,warm)
 downspout(face,-5.472,.044,5.959,warm,l,.552)
 downspout(south,4.237,.071,5.979,warm,l,.535)
}
