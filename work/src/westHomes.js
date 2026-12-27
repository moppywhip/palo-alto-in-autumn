import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {hip,gable,door as panelDoor} from './house.js'

// Cashel residences, Homer and Emerson. The high porch of 201 turns the corner.
// At 209, the broad cutout brackets return below the shingled front gable.
const chalk=0xf1f0e6,white=0xe4e2d8,sand=0xddd5bd,stone=0x88857c,charcoal=0x343431,roof=0x635c53,slate=0x585e5d
function sash201(q,x,w,base,l,n=1,b=2.043,t=4.004){
 q.box(x,(b+t)/2,.036,w+.262,t-b+.248,.152,base,M.PLANK)
 pane(q,x,w,b,t,n,charcoal,23,l,.122,(t+b)*.5,.043,0xadb6b7)
 q.box(x,b-.069,.121,w+.299,.126,.214,base,M.PLANK)
 q.box(x,t+.146,.096,w+.374,.091,.208,base,M.PLANK)
 if(l)for(let d of [-1,1])q.box(x+d*(w+.161)/2,(b+t)/2,.104,.077,t-b+.137,.044,base,M.PLANK)
}
function ledge(q,w,h,c,l){
 q.box(0,h-.243,0,w+.129,.327,.251,c,M.PLANK)
 q.box(0,h-.086,.106,w+.267,.083,.211,tint(c,1.05),M.PLANK)
 if(l===2){
  const n=round(w/.179)
  for(let j=0;j<n;j++)q.box(((j+.5)/n-.5)*w,h-.173,.137,.087,.101,.103,tint(c,.923),M.PLANK)
 }
}
function column(q,h,l){
 const y=1.939
 q.pole(0,0,y,h-y-.534,.151,chalk,M.PLANK,.121,l?11:6)
 for(let [b,H,r] of [[y,.131,.192],[h-.721,.073,.156],[h-.582,.115,.168],[h-.475,.108,.193]])q.pole(0,0,b,H,r,chalk,M.PLANK,r,l?11:6)
 q.box(0,h-.421,0,.451,.137,.451,chalk,M.PLANK)
 q.box(0,y-.041,0,.428,.144,.427,chalk,M.PLANK)
 if(l===2)for(let i=0;i<8;i++){
  const u=i*pi/4
  q.pole(.143*cos(u),.143*sin(u),h-.661,.118,.032,white,M.PLANK,.051,5)
  q.ball(.165*cos(u),h-.559,.165*sin(u),.045,white,M.STUCCO,.068,.045,5)
 }
}
function steps(q,w,b,l,n,c,rail){
 const d=.307
 for(let j=0;j<n;j++){
  const y=.122+(b-.122)*(n-j)/n
  q.box(0,(y+.11)/2,d*(j+.5),w,y-.11,d+.006,c,M.PLANK)
  q.box(0,y-.021,d*(j+.5),w+.049,.058,d+.04,tint(c,1.132),M.PLANK)
 }
 for(let s of [-1,1]){
  let p=q.sub(s*w*.5,0)
  p.beam([0,b+.834,.004],[0,.997,d*(n-.269)],.091,.109,rail,M.PLANK)
  p.beam([0,b-.075,.014],[0,.186,d*(n-.219)],.136,.102,rail,M.PLANK)
  for(let j of [0,n-1]){
   let y=.132+(b-.132)*(n-j-.527)/n
   p.box(0,y+.271,d*(j+.511),.134,1.245,.133,rail,M.PLANK)
   p.box(0,y+.923,d*(j+.511),.204,.066,.201,rail,M.PLANK)
  }
  if(l)for(let j=1;j<n*2-1;j++){
   let z=d*(j+.5)*.5
   let y=.123+(b-.123)*(n*d-z)/(n*d)
   p.box(0,y+.337,z,.033,.841,.039,rail,M.PLANK)
  }
 }
}
function pickets(q,w,l,c=white,h=1.174){
 const n=ceil(w/2.494),t=ceil(w/.126)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*w
  q.box(x,h/2+.197,0,.123,h,.123,c,M.PLANK)
  q.box(x,h+.187,0,.171,.073,.171,c,M.PLANK)
  q.pole(x,0,h+.223,.071,.088,c,M.PLANK,.005,4)
 }
 for(let y of [.349,h-.088])q.box(0,y,0,w,.077,.073,c,M.PLANK)
 if(!l)return
 for(let j=0;j<t;j++){
  const x=((j+.5)/t-.5)*w
  q.box(x,h*.5+.138,.066,.079,h-.137,.038,c,M.PLANK)
  q.b.tri(q.p(x-.039,h+.058,.084),q.p(x+.039,h+.058,.084),q.p(x,h+.16,.084),c,M.PLANK)
 }
}


function sideEntry(q,w,x,l){
 q.box(0,.548,0,w,1.053,.181,0xc5c1ae,M.CLAP)
 q.box(0,2.866,0,w,3.641,.169,white,M.CLAP)
 sash201(q,x,1.312,chalk,l)
 q.box(-w/2+.044,2.173,.069,.174,4.271,.135,chalk,M.PLANK)
}
function dormer(q,w,h,l){
 q.box(0,h+.434,-1.263,w,1.443,2.659,white,M.CLAP)
 hip(q.sub(0,-1.155),w+.011,2.633,h+1.294,.664,roof,chalk,l,M.ROOF)
 q.box(0,h+1.126,.155,w+.326,.129,.231,white,M.PLANK)
 sash201(q.sub(0,.081),0,w-.496,chalk,l,2,h+.138,h+.874)
}
const fences=[[11.711,412.374,4.484],[21.051,412.315,9.182],[31.178,412.495,7.23],[37.932,412.364,3.074]]
function cashel(b,r,l){
 const h=4.839,y=1.012
 const frame=new Frame(b,19.109,399.551)
 hip(frame,14.566,16.514,h,3.653,0x585959,chalk,l,M.ROOF)
 // The front and side dormers project independently through the hipped roof.
 dormer(new Frame(b,16.978,406.772),2.53,h+.154,l)
 dormer(new Frame(b,13.138,400.768,pi/2),2.966,h+.303,l)
 gable(new Frame(b,20.652,405.992),4.836,5.439,h+.267,1.751,0x514f49,white,chalk,min(l,1),M.ROOF,0,M.SHAKE,.426)
 const p=new Frame(b,20.652,408.711)
 ledge(p,5.241,h+.238,chalk,l)
 sash201(p,0,.616,chalk,l,1,h+.441,h+1.059)
 if(l)for(let d of [-1,1]){
  p.beam([d*.256,h+.474,.269],[d*-.24,h+.992,.269],.036,.035,aluminum,M.METAL)
  for(let j=0;j<2;j++)p.beam([d*(1.598+j*.427),h-.402,-.351],[d*(1.598+j*.427),h-.051,.126],.122,.146,white,M.PLANK)
 }
 // The survey generalizes the chamfers of the three-part bay.
 for(let [x,z,a,w] of [[0,0,0,2.158],[-1.748,-.587,.728,1.832],[1.748,-.587,-.728,1.832]]){
  const t=p.sub(x,z,a)
  t.box(0,2.382,-.094,w+.041,4.812,.205,white,M.CLAP)
  t.box(0,.891,.063,w+.028,.123,.142,chalk,M.PLANK)
  t.box(0,1.803,.073,w+.069,.132,.172,chalk,M.PLANK)
  sash201(t,0,w-0.484,chalk,l,1,2.029,4.017)
  t.box(0,3.455,.179,w-.427,.077,.089,charcoal,M.PLANK)
 }
 perimeter(b,r,(q,w,i)=>{
  if(i===6||i===7||i===5)return
  const trim=0xe6e1d7
  if(i===3||i===4){
   ledge(q,w,h,chalk,l)
   if(i===3){
    q.box(0,.983,.047,w,1.905,.202,white,M.CLAP)
    q.box(0,1.908,.051,w+.104,.077,.312,trim,M.PLANK)
    for(let j=-1;j<=1;j++){
     let x=j*3.481
     column(q.sub(x+1.613,.057),h,l)
     if(j<1)sash201(q.sub(x,-1.921),0,1.252,white,l)
    }
    column(q.sub(-w/2+.11,.057),h,l)
    q.box(-.613,2.726,-2.057,w-.794,3.541,.201,white,M.CLAP)
    if(l)for(let j=-1;j<=1;j++){
     q.ball(j*3.581,h-.568,-.897,.103,0xffdc99,M.GLOW,.125,.103,7)
     q.pole(j*3.581,-.897,h-.548,.124,.051,stone,M.METAL)
    }
   }
   q.box(0,4.413,-.966,w,.106,2.306,white,M.PLANK)
   return
  }
  q.box(0,h/2,-.067,w+.093,h,.17,white,M.CLAP)
  q.box(0,h-.255,.018,w+.089,.284,.183,chalk,M.PLANK)
  q.box(0,y-.087,.021,w+.086,.143,.129,trim,M.PLANK)
  q.box(w*.5,2.373,.025,.166,4.49,.175,chalk,M.PLANK)
  if(i===8){
   for(let j of [-1,1]){
    let t=q.sub(j*.798,.112)
    t.box(0,3.037,.009,1.419,1.539,.197,chalk,M.PLANK)
    grating(t,0,1.193,2.449,3.752,3,black,23,l,.108,3,.038)
   }
  }else if(w>3){
   let n=max(1,round(w/3.194))
   for(let j=0;j<n;j++){
    let x=((j+.5)/n-.5)*w
    if(i===0&&j===1)panelDoor(q.sub(x,0),0x786042,chalk,l,y)
    else sash201(q,x,min(w/n-.578,1.361),white,l)
   }
  }
  if(i===1||i===2)ledge(q,w,h,trim,l)
  if(i===1)for(let j=-1;j<=1;j++){
   q.box(j*2.733,h-.358,.996,.102,.172,2.441,white,M.PLANK)
   q.beam([j*2.733,h-.901,.051],[j*2.733,h-.411,1.566],.11,.111,chalk,M.PLANK)
  }
 })
 const front=new Frame(b,15.136,407.724)
 front.box(0,y-.103,-1.031,6.686,.195,2.407,0x776f67,M.PLANK)
 front.box(-2.238,1.003,0,2.211,1.853,.189,white,M.CLAP)
 front.box(-2.261,1.899,.017,2.304,.081,.325,chalk,M.PLANK)
 column(front.sub(-1.249,.046),h,l)
 sideEntry(front.sub(-.036,-1.86),3.113,.146,l)
 sideEntry(front.sub(2.129,-.047),1.974,-.014,l)
 const entryWall=front.sub(1.198,-.978,pi/2)
 entryWall.box(0,2.798,-.104,1.997,3.659,.181,white,M.CLAP)
 panelDoor(entryWall,0x573d2d,chalk,l,y,1.079)
 front.box(0,4.307,-.095,6.492,.199,.267,chalk,M.PLANK)
 sign(front,1.381,2.456,.148,.336,.148,'201',charcoal,'Serif',710,3)
 steps(front,2.257,y,l,5,0x777071,white)
 front.flat(0,.114,3.025,2.113,4.473,0xbcb7ac,M.CONCRETE)
 const R=rng(201)
 if(l){
  front.disk(-1.337,1.662,.111,.162,.114,0x614b2c,M.METAL,12)
  sign(front,-1.337,1.679,.132,.246,.084,'1906',0xebd497,'Serif',566,1)
  front.ball(.041,4.122,-.878,.097,0xffde9d,M.GLOW,.127,.098)
  front.pole(.041,-.878,4.193,.197,.044,stone,M.METAL)
  for(let d of [-1,1]){
   const t=front.sub(d*1.298,1.766)
   t.pole(0,0,.112,.419,.233,sand,M.STONE,.33)
   t.pole(0,0,.477,.094,.341,chalk,M.STONE)
   bush(t,0,.579,0,.301,.291,0x718441,R,l,0xa95445)
  }
  for(let j=0;j<3;j++)bush(front,2.706+j*.347,.117,.973,.741,2.269,0x455e39,R,l,0xc13d2e)
  for(let j=0;j<4;j++)bush(front,6.893+j,.118,.71,.766,1.027,0x577038,R,l)
  for(let j=0;j<3;j++)bush(front,-1.849-j*.853,.112,.643,.477,.825,0x5b6c36,R,l,0x8f414d)
 }
 for(let [x,z,w]of fences.slice(0,2))pickets(new Frame(b,x,z),w,l,white,1.009)
 pickets(new Frame(b,9.553,402.714,pi/2),19.336,l,white,.987)
 // Rear flight to the side walk sits beside the small red cottage.
 const ramp=new Frame(b,11.807,395.386,pi)
 ramp.box(0,.74,0,1.557,.313,5.068,white,M.PLANK)
 for(let d of [-1,1]){
  ramp.box(d*.747,1.253,0,.104,.931,5.031,chalk,M.PLANK)
  ramp.box(d*.747,1.743,0,.157,.072,5.113,chalk,M.PLANK)
 }
 steps(ramp.sub(0,2.507),1.449,.901,l,5,0x85817d,chalk)
}
const aluminum=0x888981,black=0x473630


function spindle(q,h,l,left,right){
 q.box(0,h*.5+.591,0,.137,h-1.233,.142,white,M.PLANK)
 q.box(0,1.727,0,.172,1.106,.155,chalk,M.PLANK)
 if(l)for(let y of [2.193,2.311,3.49,3.649,h-.314])q.box(0,y,.002,.172,.054,.179,chalk,M.PLANK)
 for(let d of [-1,1]){
  if(d===-1&&!left||d===1&&!right)continue
  const p=q.sub(0,0,0,h-.307)
  p.beam([.034*d,-.538,0],[d*.591,-.056,0],.092,.072,chalk,M.PLANK)
  p.box(d*.31,-.061,0,.594,.079,.091,chalk,M.PLANK)
  if(!l)continue
  // Loops on the sawn white board, with real holes seen against sky.
  for(let j=0;j<3;j++){
   for(let s of [-1,1]){
    let t=p.sub(.165*d*(j+1),.039*s,s===-1?pi:0)
    t.ring(0,-.384+j*.117,0,.058,.058,.021,chalk,M.PLANK,10,0,2*pi)
   }
  }
  p.ring(d*.198,-.219,.067,.093,.093,.033,chalk,M.PLANK,12,0,2*pi)
  p.disk(d*.194,-.22,.069,.027,.027,chalk,M.PLANK,8)
 }
}
function porch209(f,y,l){
 const gold=0xe6bc55
 f.box(0,2.876,-1.693,6.321,3.283,.241,0xeed078,M.CLAP)
 f.box(0,1.207,-.788,6.301,.183,1.739,0x706e67,M.PLANK)
 f.box(0,.632,-.904,6.168,1.114,1.702,white,M.CLAP)
 f.box(0,4.134,-.686,6.644,.218,2.647,chalk,M.PLANK)
 f.box(0,4.274,.166,6.666,.298,.495,white,M.PLANK)
 f.box(0,4.411,.233,6.746,.082,.557,chalk,M.PLANK)
 f.box(0,4.032,.069,6.436,.11,.162,chalk,M.PLANK)
 for(let x of [-3.057,-1.011,.826,3.056])spindle(f.sub(x,0),4.332,l,x>-3,x<3)
 for(let j=0;j<3;j++)sign(f,.829,3.036-j*.117,.108,.084,.114,'209'.charAt(j),black,'Serif',682,2)
 const d=f.sub(.042,-1.522)
 d.box(0,2.609,0,1.178,2.637,.214,chalk,M.PLANK)
 d.box(0,2.537,.105,.944,2.412,.111,white,M.PLANK)
 d.box(0,2.905,.171,.657,1.182,.052,0x635438,M.GLASS)
 if(l){
  d.front(0,2.917,.204,.638,1.139,0x908556,M.FENCE,[0,0,.443,.757])
  for(let i of [-1,0,1])for(let j of [-1,0,1]){
   d.box(i*.237,1.869+.184*j,.171,.205,.156,.029,0xd6d2c2,M.PLANK)
   d.box(i*.237,1.869+.184*j,.193,.169,.124,.021,chalk,M.PLANK)
   d.box(i*.237,1.869+.184*j,.208,.116,.081,.012,white,M.PLANK)
  }
  d.box(-.411,2.27,.189,.066,.242,.042,black,M.METAL)
  d.ball(-.411,2.297,.244,.043,brown,M.METAL)
  d.flat(0,1.313,.535,1.067,.554,0x77563b,M.FABRIC)
  d.box(0,1.319,.234,1.107,.043,.146,gold,M.METAL)
 }
 for(let x of [-2.336,-1.354])sash201(f.sub(0,-1.524),x,.832,white,l,1,1.994,4.026)
 for(let x of [1.267,2.323]){
  const p=f.sub(x,-1.481)
  p.box(0,3.007,.026,1.122,2.107,.153,chalk,M.PLANK)
  grating(p,0,.971,2.064,3.938,3,black,23,l,.114,3,.037)
 }
 for(let d of [-1,1]){
  let t=f.sub(d*2.047,.041)
  t.box(0,2.014,.028,2.071,.081,.147,chalk,M.PLANK)
  t.box(0,1.352,.027,2.081,.093,.079,white,M.PLANK)
  for(let i=-4;i<=4;i++)t.box(i*.218,1.655,.035,.049,.677,.053,chalk,M.PLANK)
 }
 if(l){
  for(let x of [-2.462,-1.591]){
   let p=f.sub(x,-.563)
   p.box(0,1.698,0,.449,.053,.478,white,M.PLANK)
   for(let d of [-1,1]){
    p.box(d*.179,1.499,.169,.044,.414,.044,chalk,M.PLANK)
    p.box(d*.179,1.723,-.191,.044,.926,.044,chalk,M.PLANK)
   }
   p.box(0,2.136,-.188,.431,.074,.041,white,M.PLANK)
  }
  f.ball(-.827,3.902,-.876,.116,0xffdfae,M.GLOW,.119,.092)
  f.pole(-.827,-.876,3.986,.126,.061,bronze,M.METAL)
 }
}
const brown=0x604139
function queenAnne(b,r,l){
 const h=4.457,y=1.288,yellow=0xeccd72
 const f=new Frame(b,35.849,409.924)
 hip(f.sub(-.871,-8.479),7.862,12.248,h+.218,2.172,roof,white,l,M.ROOF)
 hip(f.sub(-.198,-1.418),6.176,3.093,h+.04,.587,roof,chalk,l,M.ROOF)
 hip(f.sub(-1.274,-9.867),8.784,9.399,h-.102,1.603,0x695c4f,chalk,l,M.ROOF)
 let p=f.sub(-1.231,-.223)
 gable(p.sub(0,-2.774),4.511,5.543,h+.193,1.589,roof,yellow,chalk,min(l,1),M.ROOF,0,M.SHAKE,.197)
 if(l){
  for(let d of [-1,1])p.beam([d*2.203,h+.186,.163],[0,h+1.611,.161],.129,.182,white,M.PLANK)
  for(let i=0;i<5;i++){
   let n=12-2*i
   for(let j=0;j<n;j++)p.disk((j-(n-1)/2)*.226,h+.426+i*.183,.021-.002*i,.111,.146,tint(yellow,1.045-(i%2)*.079),M.SHAKE,8)
  }
  p.disk(0,5.359,.068,.147,.147,chalk,M.PLANK,12)
  p.disk(0,5.362,.076,.094,.091,charcoal,M.FENCE,10)
  p.box(0,5.234,.088,.347,.046,.188,chalk,M.PLANK)
 }
 porch209(f,y,l)
 steps(f.sub(-.076,.046),1.756,1.284,l,7,slate,chalk)
 f.flat(-.092,.117,2.736,1.56,1.842,0xbcb8aa,M.CONCRETE)
 const R=rng(209)
 if(l){
  for(let d of [-1,1]){
   for(let i=0;i<2;i++)bush(f,d*(1.771+.766*i),.112,1.164,.812,2.312,0x446237,R,l)
   let t=f.sub(d*1.277,.617)
   t.pole(0,0,.109,.477,.174,brown,M.STONE,.241)
   tuft(t,0,.518,0,.416,.986,0x426238,R)
  }
 }
 for(let [x,z,w] of fences.slice(2))pickets(new Frame(b,x,z),w,l,white,1.209)
 perimeter(b,r,(q,w,i)=>{
  if(i===0)return
  if(i===1){
   q=q.sub(-.9,0);w-=1.777
  }
  if(i===7)return
  q.box(0,h*.5,-.06,w+.096,h,.159,yellow,M.CLAP)
  q.box(0,.656,.021,w,1.029,.136,0x9a927e,M.CLAP)
  q.box(0,1.18,.067,w,.121,.177,white,M.PLANK)
  ledge(q,w,h,white,l)
  if(w<3.1)return
  const n=max(1,round(w/3.369))
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*w
   if(i===2&&j===1)panelDoor(q.sub(x,0),0x775949,chalk,l,1.104)
   else sash201(q,x,1.136,white,l,1,2.014,3.875)
  }
 })
}
function emerson761(b,r,l){
 const f=new Frame(b,12.951,387.022,pi/2)
 const h=2.796,trim=0x465956,red=0x944130
 f.box(0,h*.5,0,6.647,h,6.898,red,M.PLANK)
 f.box(0,.237,0,6.726,.257,6.923,stone,M.CONCRETE)
 gable(f,6.667,6.897,h,.854,0x5a5146,red,trim,l,M.ROOF,0,M.PLANK,.355)
 const p=f.sub(0,3.45)
 for(let s of [-1,1]){
  sash201(p,s*1.806,1.386,trim,l,1,.912,2.276)
  sash201(f.sub(s*3.339,-.114,s<0?pi/2:-pi/2),0,1.697,white,l,2,.97,2.213)
  p.box(s*3.294,1.427,.068,.145,2.651,.137,trim,M.PLANK)
 }
 if(l===2)for(let j=-14;j<=14;j++)p.box(j*.224,1.483,.01,.033,2.382,.021,0x82402e,M.PLANK)
 panelDoor(p.sub(-.15,.021),0x41504e,trim,l,.172,1.109)
 sign(p,-.159,2.591,.069,.488,.148,'761',sand,'Serif',584,7)
 p.flat(0,.127,.406,2.651,.844,0xb5ada3,M.CONCRETE)
 if(l){
  const R=rng(761)
  for(let x of [-2.58,1.994,2.718])bush(p,x,.143,.192,.707,x<0?1.01:2.39,0x66803f,R,l)
 }
}
export const homerHouses={51716:cashel,51710:queenAnne,59652:emerson761}
export function homerHouseWalls(g){
 for(let [x,z,w]of fences)g.wall(x-w/2,z,x+w/2,z,.048)
 g.wall(9.553,393.046,9.553,412.386,.056)
 g.rect(new Frame(null,15.136,407.724),0,.765,2.423,1.581)
 g.rect(new Frame(null,35.849,409.924),-.076,1.084,1.931,2.219)
 g.rect(new Frame(null,11.807,395.386,pi),0,.787,1.644,6.546)
}

