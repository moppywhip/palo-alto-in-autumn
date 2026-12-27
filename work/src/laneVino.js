import {Frame,segment} from './mesh.js'
import {pi,min,max,ceil,floor,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver,pane} from './millwork.js'
import {counter} from './display.js'
import {chair,strand} from './props.js'
import {pots,bush} from './garden.js'
import {oak,lantern,menu,bottle,bottleRack} from './laneDetails.js'

import {shingleHip} from './laneTwin.js'
import {woodenSash,paintedDoor,steps} from './laneCottage.js'
import {pillar,rail,windows} from './laneKipling.js'
import {parasol} from './laneTerraces.js'
import {barrel} from './laneRamona.js'

// Vino Locale occupies the ground floor of the blue-gray duplex.
// Two separate garden rooms are visible from Kipling and the driveway.
const plaster=0xf1eee6,steel=0x9ba9b0,slate=0x787d7f,fir=0x74503a,
 brick=0xa67652,balsa=0xbe865d,clay=0x72402e,ink=0x353237,
 wine=0x8e2c3e,cloth=0x373134,mat=0x323237,umber=0x493626,pearl=0xffefd4
const vino=b=>new Frame(b,439.835,-80.695,pi/2+.014)
const patio=b=>new Frame(b,460.085,-83.366,pi/2)
const front=[
 [-4.271,1.519,.315,2],[-4.229,3.645,2.691,2],
 [-2.293,1.372,.31,2],[-2.27,3.578,-.206,3],
 [-.239,1.318,.281,2],[-.414,3.611,.993,2]
]
const back=[
 [-2.513,2.983,.047,3],[-2.507,1.188,-.38,2],[-2.454,-1.152,.14,3],
 [-2.513,-3.493,-.141,2],[.12,3.121,.122,3],[.167,-1.671,-.13,2],
 [.131,-4.219,.22,3],[2.615,3.191,-.103,2],[2.618,-1.502,.074,2],
 [2.611,-4.327,-.17,3]
]
function groups(b,visit){
 for(let [f,arr] of [[vino(b),front],[patio(b),back]]){
  for(let [j,[x,z,a,n]] of arr.entries()){
   const t=f.sub(x,z,a,.17)
   let chairs=[t.sub(-.596,.018,-pi/2-.08),t.sub(.627,-.057,pi/2-.08)]
   if(n===3)chairs.push(t.sub(.022,-.637,.086))
   visit(t,chairs,j,arr===front)
  }
 }
}
export function vinoDine(dine){
 groups(null,(q,list,j,isFront)=>{
  if(isFront?(j===1||j===4):(j!==3&&j!==1&&j!==8))return
  for(let i=0;i<list.length;i++)if(i<2)dine(list[i])
 })
}
function monogram(){
 return pic('lanes-vino',303,258,(g,w,h)=>{
  g.fillStyle='#f9efda';g.fillRect(0,0,w,h)
  g.strokeStyle='#523129';g.lineWidth=3;g.strokeRect(9,9,w-18,h-18)
  textFit(g,'vino',138,77,223,89,'Sans',641,'#402229',-2)
  textFit(g,'Locale',174,151,218,84,'Script',501,'#91263a',4)
  textFit(g,'WINE GARDEN',151,222,252,19,'Fraunces',580,'#4b352b',10)
 })
}
function glassware(q,l,x,y,z,red=true){
 if(l<2)return
 q.pole(x,z,y,.005,.037,0xcac5bc,M.GLASS,.037,7)
 q.pole(x,z,y+.005,.067,.006,0xcdc7bf,M.METAL,.004,6)
 q.pole(x,z,y+.072,.046,.015,red?wine:0xdbac62,M.GLASS,.046,7)
 q.pole(x,z,y+.118,.054,.046,0xe6e5de,M.GLASS,.043,7)
 if(l===2)q.pole(x,z,y+.169,.005,.043,0xd9dadc,M.METAL,.043,8,false)
}
function table(q,seats,j,bright,l){
 let c=bright&&j%2?0x4b423f:cloth
 q.pole(0,0,.011,.051,.227,mat,M.METAL,.205,10)
 q.pole(0,0,.057,.713,.042,mat,M.METAL,.049,6)
 q.pole(0,0,.733,.058,.448,c,M.FABRIC,.451,13)
 if(!l)return
 if(bright&&j===2||!bright&&j%3===1){
  q.pole(0,0,.541,.226,.458,c,M.FABRIC,.445,12,false)
  q.pole(0,0,.792,.083,.046,0xffd58a,M.GLOW,.036,8)
 }else bottle(q,l,-.031,.793,0,0x424729,.046,.29,pearl)
 for(let k=0;k<seats.length;k++){
  let s=seats[k]
  chair(s,l,bright?0x584038:ink,mat)
  if(l===2){
   s.ring(0,.678,-.214,.214,.253,.018,mat,M.METAL,10,0,pi)
   let v=s.sub(0,.618)
   v.pole(0,.251,.801,.011,.113,0xeae3d7,M.MATTE,.126,9)
   v.box(-.147,.807,.268,.058,.028,.177,0xe6dac4,M.FABRIC)
   glassware(v,l,.168,.796,.214,(j+k)%2===0)
  }
 }
}
function torch(q,l,tall=false){
 const c=0x727473
 q.pole(0,0,.162,.097,.265,c,M.METAL,.283,10)
 q.pole(0,0,.258,.701,.295,c,M.METAL,.219,8)
 if(tall){
  q.pole(0,0,.96,1.345,.048,0x858381,M.METAL,.038,6)
  q.pole(0,0,1.139,.892,.062,0xffcf87,M.GLOW,.043,7)
  if(l)for(let j=0;j<6;j++){
   let v=q.sub(0,0,j*pi/3)
   v.pipe([0,.781,.261],[0,2.212,.113],.016,0xb2b1ab,M.METAL,.011,5)
  }
 }else{
  q.pole(0,0,.923,1.285,.044,c,M.METAL,.052,7)
  q.pole(0,0,1.914,.344,.111,0xa59a8a,M.METAL,.169,8)
 }
 q.pole(0,0,2.187,.081,tall?.207:.394,silver,M.METAL,.138,11)
}
function panels(v,l,w,h,c,slatted=true){
 v.box(0,h,0,w,.083,.114,c,M.PLANK)
 v.box(0,.241,0,w,.162,.113,tint(c,.757),M.PLANK)
 let n=ceil(w/1.651)
 for(let j=0;j<=n;j++)v.box(w*(j/n-.5),h/2+.098,.012,.111,h-.061,.114,c,M.PLANK)
 if(!slatted){
  v.box(0,(h+.277)/2,0,w,h-.26,.068,tint(c,.824),M.PLANK)
 }else if(l){
  // Crossed timber lattice, clipped at the horizontal rails and posts.
  let a=.29,b=h-.05
  for(let s of [-1,1])for(let j=0;j<ceil((w+b-a)/.231);j++){
   let x=-w*.5-b+a+.231*j,u=max(-w*.5,x),X=min(w*.5,x+b-a)
   if(X-u<.026)continue
   v.beam([u*s,a+u-x,s*.027],[X*s,a+X-x,s*.027],.043,.039,c,M.PLANK)
  }
 }
}
function entryGarden(q,l){
 let R=rng(431)
 q.box(-.443,.112,2.784,10.058,.116,5.618,0xb98e68,M.HERRINGBONE)
 q.box(5.969,.077,-8.36,3.02,.123,27.465,0x908571,M.ROAD)
 q.box(-6.091,.066,-4.361,2.985,.121,22.071,0x7c7876,M.ROAD)
 panels(q.sub(-2.166,5.144),l,6.355,1.084,fir)
 panels(q.sub(-5.328,2.572,pi/2),l,5.166,.959,fir)
 for(let [x,z] of [[-5.081,4.803],[-2.736,4.814],[.643,4.827]])torch(q.sub(x,z),l,x!==-2.736)
 for(let x of [-3.208,-1.411])parasol(q.sub(x,2.331,0,.171),l,1.282,2.792,0x384255,false,x< -1)
 let v=q.sub(3.464,3.747,-.14)
 v.box(0,1.346,0,1.339,2.359,.12,fir,M.PLANK)
 v.box(0,1.355,.069,1.219,2.209,.085,0x433430,M.PLANK)
 sign(v,0,1.812,.134,1.106,1.002,monogram())
 sign(v,0,.999,.139,1.013,.159,'OPEN',pearl,'Fraunces',463,8)
 sign(v,0,.666,.139,1.014,.128,'LUNCH   DINNER',pearl,'Sans',571,3)
 if(l){
  let t=q.sub(.64,4.043,.312)
  barrel(t,l,.183)
  t.box(0,1.138,0,.482,.071,.456,0x9a8c7d,M.STONE)
  pots(q,.596,3.163,R,l,1.097,0xd290a4)
  pots(q,3.615,2.159,R,l,1.827,0x7e214b)
  for(let j=0;j<7;j++)bush(q,-5.167+j*.921,.158,5.022,.379,R.b(.523,.988),R.pick([0x475527,0x45602b,0x3b4e29]),R,l,j%2?0xac3142:0)
  q.box(4.471,.491,1.841,.659,.537,2.787,0x7e4734,M.PLANK)
  for(let i=0;i<6;i++)bush(q,4.371,.714,.932+i*.42,.531,R.b(.372,.888),0x305025,R,l,i%2?0xce719b:0xffebf4)
  bush(q,.629,.211,1.963,.683,1.932,0x3e5931,R,l)
  q.box(-2.148,.189,5.183,6.203,.097,.289,0x5f4934,M.SOIL)
  for(let [x,z,X,Z] of [[-5.331,.089,-5.331,5.153],[-5.331,5.153,.957,5.153],[.957,5.153,.957,.123],[-5.331,5.153,.957,.124]]){
   const [a,,b]=q.p(x,0,z),[A,,B]=q.p(X,0,Z),p=segment(q.b,a,b,A,B)
   strand(p,p.len,l,.246,3.141)
  }
  for(let x of [-5.324,.961])q.pole(x,5.135,.15,3.025,.031,mat,M.METAL,.026,6)
 }
}

function garage(b,r,l){
 const v=new Frame(b,461.978,-76.275,pi/2-.004)
 v.box(0,1.53,-3.079,6.168,2.94,6.218,steel,M.CLAP)
 for(let x of [-1.504,1.504]){
  v.box(x,1.386,.093,2.804,2.388,.128,0x748280,M.PLANK)
  for(let s of [-1,1]){
   let a=x+s*.654
   v.box(a,1.387,.182,.075,2.378,.088,plaster,M.PLANK)
   v.beam([x+s*1.304,.267,.184],[x,1.984,.184],.113,.067,plaster,M.PLANK)
   v.box(a,2.162,.167,1.158,.529,.09,plaster,M.PLANK)
   pane(v,a,1.074,1.976,2.356,3,plaster,23,l,.229,0,.042,0x81766a)
  }
  for(let y of [.196,1.894,2.471])v.box(x,y,.224,2.698,.106,.097,plaster,M.PLANK)
  for(let s of [-1,1])v.box(x+s*1.348,1.321,.195,.134,2.419,.104,plaster,M.PLANK)
  if(l)v.box(x,1.216,.214,.071,.281,.072,iron,M.METAL)
 }
 for(let x of [-2.96,0,2.96])v.box(x,1.58,.047,.161,2.908,.139,plaster,M.PLANK)
 shingleHip(v.sub(0,-3.16),l,6.579,6.66,2.979,1.32,0x5e544b,plaster)
 woodenSash(v.sub(-3.09,-3.951,pi/2),l,0,1.557,1.163,.901,2,0,plaster)
}
function backPatio(q,l){
 q.box(0,.114,-1.367,8.529,.112,12.813,0xac8163,M.HERRINGBONE)
 q.box(5.477,.091,1.229,3.153,.128,5.271,0xa1907d,M.BRICKWALK)
 panels(q.sub(-4.073,-2.633,pi/2),l,10.344,1.963,fir,false)
 panels(q.sub(0,-7.414),l,8.416,1.997,fir,false)
 for(let [x,z] of [[-1.487,2.184],[-1.466,-3.963],[2.112,-3.009]]){
  parasol(q.sub(x,z,0,.169),l,1.771,2.872,0x665449)
 }
 torch(q.sub(-1.395,.231),l)
 torch(q.sub(3.752,2.473),l,true)
 if(l){
  let R=rng(433)
  for(let x of [-3.963,3.727]){
   for(let z of [-6.793,4.025])q.pole(x,z,.143,3.282,.027,iron,M.METAL)
   strand(q.sub(x,-1.413,pi/2),10.884,l,.281,3.363)
  }
  for(let z of [-6.82,-1.411,4.045])strand(q.sub(-.117,z),7.764,l,.293,3.367)
  for(let j=0;j<10;j++)bush(q,-3.896,.258,-6.719+j*.933,.492,R.b(.867,1.921),R.pick([0x495f2b,0x637641,0x395624]),R,l,j%4===1?0xae3143:0)
  for(let j=0;j<6;j++)pots(q,-3.048+j*1.209,-6.799,R,l,1.33,0xc3486b)
  let v=q.sub(-.976,-5.885)
  counter(v,3.057,1.202,.744,umber,balsa)
  bottleRack(v,l,.041,-.111,2.326,1.226,3,oak)
  q.box(3.815,.612,4.421,.218,.883,2.344,fir,M.PLANK)
  q.box(3.824,1.081,4.424,.298,.128,2.371,balsa,M.PLANK)
 }
}
function rear(q,l){
 let a=q.sub(-3.541,-14.943,pi)
 a.box(0,1.908,-3.995,6.473,3.549,7.96,steel,M.CLAP)
 a.box(0,4.841,-4.008,6.499,2.726,7.995,0x9fabb5,M.SHAKE)
 a.box(0,3.524,-3.974,6.638,.197,8.228,plaster,M.PLANK)
 shingleHip(a.sub(0,-3.923),l,7.584,9.113,6.287,1.724,0x5d5147,plaster)
 woodenSash(a,l,.426,4.374,1.11,1.311,1,0,plaster)
 woodenSash(a,l,-1.567,1.532,1.027,1.324,1,0,plaster)
 let v=a.sub(3.263,-4.104,-pi/2)
 windows(v,l,[[-2.511,1.562,2.378,1.451,3],[-2.51,4.422,2.142,1.266,3],[1.021,4.759,1.168,1.098],[2.657,4.776,.838,1.056]])
 let x=q.sub(2.32,-12.257,pi)
 windows(x,l,[[-.934,4.401,.962,1.667],[-1.833,1.625,.721,1.335]])
 paintedDoor(x.sub(1.119,.113,0,.721),l,1.189,2.309,0x4b3e32,plaster,0,1.314)
 steps(x.sub(1.147,.444),l,1.327,.751,4,.257,0x827870,plaster)
 x.box(.422,3.498,.738,3.654,.228,1.341,0xbab5ac,M.PLANK)
 if(l){
  rail(x.sub(0,1.358),l,3.056,3.541,4.547,plaster)
  steps(x.sub(-1.181,1.387),l,1.044,3.549,16,.229,0x73695f,0xbdb7ae)
 }
}
function house(b,r,l){
 let q=vino(b),R=rng(433)
 q.box(0,1.921,-6.101,9.363,3.431,12.209,steel,M.CLAP)
 q.box(0,.518,-6.084,9.451,.713,12.223,0x78838a,M.CLAP)
 q.box(0,.865,-6.071,9.481,.105,12.349,plaster,M.PLANK)
 q.box(0,4.932,-6.096,9.38,2.782,12.237,0x9fadb8,M.SHAKE)
 q.box(0,3.632,-6.097,9.532,.213,12.407,plaster,M.PLANK)
 q.box(0,3.746,-6.09,9.651,.086,12.567,plaster,M.PLANK)
 shingleHip(q.sub(0,-5.973),l,10.446,13.151,6.416,2.466,0x6a6055,plaster)
 woodenSash(q,l,-1.913,1.603,2.11,1.679,1,0,plaster,0x877c70,0)
 q.box(-1.913,2.97,.198,2.062,.039,.033,plaster,M.PLANK)
 if(l)for(let j=0;j<8;j++)q.box(-2.806+j*.257,3.131,.206,.024,.309,.034,plaster,M.PLANK)
 windows(q,l,[[-1.989,4.122,.975,1.819],[2.067,4.127,.979,1.818]],plaster)
 for(let s of [-1,1]){
  let p=q.sub(4.702*s,-6.114,-s*pi/2)
  p.box(5.985,3.249,.091,.121,6.034,.113,plaster,M.PLANK)
  if(s===1){
   windows(p,l,[[-3.89,1.568,1.637,1.497,2],[-.238,1.646,.895,1.456],[3.014,1.613,2.117,1.408,3],[-3.784,4.496,1.173,1.476],[-.306,4.804,.762,1.107],[3.073,4.553,2.171,1.369,3]],plaster)
  }else windows(p,l,[[-3.116,1.766,2.193,1.133,3],[3.898,2.477,1.293,.672,2],[3.186,4.209,1.038,1.647]],plaster)
  if(l)for(let j=0;j<13;j++)p.box((j-6)*.967,6.244,.262,.102,.139,.561,plaster,M.PLANK)
 }
 let porch=q.sub(2.088,.531)
 porch.box(0,.543,0,4.396,.827,1.272,0x898989,M.CONCRETE)
 porch.box(0,.991,.016,4.417,.107,1.295,0x9b9a96,M.CONCRETE)
 paintedDoor(q.sub(1.855,.116,0,.984),l,1.098,2.287,0x5d392c,plaster,431,1.57)
 paintedDoor(q.sub(3.585,.027,0,1.01),l,.996,2.238,0x495049,plaster,433,1.538)
 if(l){
  for(let x of [1.849,3.584]){
   q.box(x,2.416,.419,.048,1.531,.043,umber,M.PLANK)
   for(let y of [1.966,2.379,2.767])q.box(x,y,.421,.752,.038,.048,umber,M.PLANK)
  }
  lantern(q,1.866,3.116,1.069,l,.252,mat)
  menu(q,.424,1.887,.227,.392,.543,'VINO LOCALE',l,ink,umber,plaster)
 }
 for(let s of [-1,1]){
  let v=porch.sub(1.986*s,.517)
  pillar(v,l,.989,3.441,plaster)
  v.box(0,.962,-.309,.379,1.66,.946,steel,M.SHAKE)
  v.box(0,1.831,-.277,.457,.098,1.043,plaster,M.PLANK)
 }
 porch.box(0,3.427,.13,4.701,.173,1.649,plaster,M.PLANK)
 shingleHip(porch.sub(0,.126,-pi/2),l,1.731,4.939,3.621,.338,0x625749,plaster)
 steps(q.sub(1.833,1.166),l,2.021,1.043,5,.281,0x8f8c87,plaster)
 if(l)for(let j=0;j<7;j++)bush(q,-5.134,.316,.371+j*.533,.352,R.b(.39,.675),0x4d642e,R,l)
 rear(q,l)
 entryGarden(q,l)
 backPatio(patio(b),l)
 groups(b,(q,seats,j,bright)=>table(q,seats,j,bright,l))
}
export const vinoLocale={57581:house,63902:garage}
export function vinoBarriers(g,r){
 if(r[0]===63902){g.poly(r[4]);return true}
 if(r[0]!==57581)return false
 g.poly(r[4])
 let q=vino(null),a=patio(null)
 g.rect(q,2.088,.622,4.542,1.296)
 g.rect(q,1.835,1.836,2.208,1.559)
 g.rect(q,3.507,-15.466,1.163,4.131)
 g.rect(q,1.261,-13.286,1.526,1.52)
 g.rect(q,-5.323,2.582,.164,5.293)
 g.rect(q,-2.161,5.145,6.471,.171)
 g.rect(q,3.453,3.747,1.326,.252)
 g.rect(q,4.426,1.793,.788,2.689)
 for(let [x,z,j] of [[-5.081,4.803,.243],[-2.736,4.814,.243],[.643,4.827,.244],[.64,4.043,.359],[3.556,2.159,.417],[.618,3.173,.207],[.628,1.95,.421],[-3.208,2.331,.13],[-1.411,2.331,.11]])g.post(q,x,z,j)
 for(let [x,z,w,d] of [[-4.073,-2.632,.17,10.382],[0,-7.415,8.424,.166],[-.971,-5.885,3.056,.789],[3.814,4.419,.312,2.372]])g.rect(a,x,z,w,d)
 for(let [x,z,j] of [[-1.487,2.184,.138],[-1.466,-3.963,.148],[2.112,-3.009,.141],[-1.395,.231,.243],[3.752,2.473,.247]])g.post(a,x,z,j)
 groups(null,(q,seats)=>{
  g.post(q,0,0,.417)
  for(let a of seats)g.post(a,0,0,.228)
 })
 return true
}
