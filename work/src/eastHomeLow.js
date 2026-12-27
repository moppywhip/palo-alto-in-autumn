// Mid-century court apartments and the paired flats at 515 Homer.
// The survey records the garage roof at the back of the duplex but
// only the residential wing occurs in the original building ring.
import {Frame,unit} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {hipped,sconce,downspout} from './woodwork.js'
import {skin,pair,pave,border,cart,curbGate,chimney} from './eastHomeParts.js'
import {slider,boxDoor,rail,siding,drive,cooler} from './eastHomeModern.js'
import {overheadPanels} from './eastHomeEmma.js'
import {parkKip} from './eastHomeKipling.js'
import {chair} from './props.js'
import {slats} from './eastHomeContemporary.js'
import {bush,tuft,pots} from './garden.js'

const h=pi/2,cream=0xf0e8d9,porcelain=0xf5f4eb,biscuit=0xd5c6b2,coal=0x393731,indigo=0x43575a
const silver=0xadaba6,warm=0xbaac97,reed=0xb79972,umber=0x70452b,walnut=0x79553c,roof=0x88786a
const sage=0xa8b5a1,jade=0x437161,plant=0x536235,cypress=0x3c5133,clay=0x954d37,yew=0x475536
const moss=0x67764e,teal=0x4b686a,bluestone=0x706b63,stone=0xa79981,lime=0x84994d,canary=0xf5ca6a
const concrete=0xb4ac9e,blacktop=0x797774,glaze=0x819492,copper=0x905e42,linen=0xede4d1

const coveredStalls=[
// Parking occupies the east end of the ground floor at 525. The ceiling
// line at 2.56 m is most visible in the slot facing the next property.
 [0,1,0xd7d5c6],[1,4,0x373b3b],[3,2,0xb3bdc0],[4,11,0x704131],
 [5,6,0x253349],[7,0,0xe2e1d9],[9,8,0x303236],[10,2,0x8d8e85],
 [11,6,0x41454a],[12,1,0xc7beae],[14,9,0x918b7b],[15,3,0xe1e4df]
].map(([i,type,color])=>[589.063+.077*(i%5),360.077+i*2.593,i%4===1?.027:pi+.006*(i%3-1),type,color,.146])
export const lowCars=[[560.859,411.197,-h-.021,11,0xb9b9b8,.146],...coveredStalls]

export function installLow(data){
 // Leave the overhang and the sixteen carport stalls open to the lane.
 // A recessed walkway connects the front garden to the courtyard.
 let r=data.b.find(r=>r[0]===55828)
 if(!r)return
 r[4]=[584.192,407.717,591.177,407.717,591.177,400.515,586.346,400.515,
  586.346,358.553,591.177,358.553,591.177,357.329,584.891,357.329,584.891,355.88,
  576.173,355.88,576.173,357.522,574.384,357.522,574.384,356.049,570.497,356.049,
  570.497,357.635,569.203,357.635,569.203,377.623,577.994,377.623,
  577.994,366.261,584.192,366.261]
 r[5]=0
 r[7]=[0,1,3,5,6,8,10,12,15,16,17,18,19]
}
function flatWindow(q,l,w,t,n,drop=0){
 slider(q,l,0,0,.008,w,t,n,cream,drop,glaze)
 for(let s of pair){
  q.box(s*(w*.5+.076),0,.059,.088,t+.208,.109,cream,M.PLANK,29)
  q.box(0,s*(t*.5+.076),.059,w+.212,.092,.127,cream,M.PLANK,29)
 }
 if(l===2){
  let j=w*(n===3?.25:.5-1/n)
  for(let x of [-j,j]){
   if(x===0&&n===2)continue
   q.front(x+.024,-.081,.114,.028,.194,0x5d5a51,M.METAL)
  }
  if(drop>0){
   q.box(0,t*.5-drop*t,.075,w-.105,.031,.022,biscuit,M.PLANK)
   for(let x of [-.294,.289])q.box(x*w,t*.5-drop*t*.5,.059,.011,t*drop,.009,warm,M.METAL)
  }
 }
}
function paired(q,l){
 q.box(0,.176,.626,2.421,.157,1.235,warm,M.CONCRETE,31)
 q.box(0,2.607,.666,2.836,.118,1.393,biscuit,M.PLANK,63)
 q.box(0,2.614,1.352,2.973,.186,.118,cream,M.PLANK)
 for(let s of pair){
  const u=.551*s
  boxDoor(q.sub(u,0,0,.249),l,s>0?0x305653:0x6b5241,false)
  if(l)sign(q,u,2.083,.192,.281,.147,s<0?"515":"517",cream,"Sans",680,4)
  q.box(1.182*s,1.419,1.117,.117,2.357,.117,cream,M.PLANK,31)
  q.box(1.356*s,2.616,.631,.097,.184,1.362,cream,M.PLANK)
  if(l){
   let p=q.sub(u,.175)
   p.front(0,1.677,.016,.645,.337,glaze,M.WINDOW,[0,0,1,1])
   for(let k of pair)p.box(k*.121,1.677,.031,.042,.35,.034,biscuit,M.PLANK)
   p.front(0,1.38,.027,.246,.061,reed,M.CHROME)
   for(let y of [.614,1.019])p.front(0,y,.013,.684,.323,s>0?0x32504c:0x634434,M.PLANK)
   q.box(1.183*s,2.143,1.118,.135,.044,.134,biscuit,M.PLANK)
   q.box(1.181*s,.384,1.119,.164,.317,.162,stone,M.STONE)
   q.beam([1.181*s,2.214,1.117],[1.181*s,2.561,.558],.073,.087,cream,M.PLANK)
  }
 }
 sconce(q,0,2.443,.07,l)
 if(l===2){
  q.flat(.486,.259,.521,.732,.414,umber,M.FABRIC)
  q.flat(-.577,.259,.477,.726,.318,copper,M.FABRIC)
 }
}
function rearLow(q,l){
 skin(q,3.936,-17.973,3.711,8.288,.041,2.651,biscuit,M.STUCCO)
 hipped(q.sub(3.917,-17.961),4.071,8.757,2.693,3.354,roof,cream,l)
 overheadPanels(q.sub(3.928,-13.829),l,2.943,2.146,cream,true,4)
 for(let i=0;i<3;i++)slider(q.sub(2.081,-15.233-i*2.294,h),l,0,1.761,0,.951,.757,2,cream,.31)
 downspout(q,2.231,-13.824,2.582,cream,l)
 drive(q.sub(3.924,-13.793),3.352,3.469,stone)
 q.flat(-1.446,.143,-20.37,6.852,4.081,0xa47957,M.BRICKWALK)
 q.pole(-1.381,-20.879,.148,.758,.044,coal,M.METAL,.046,6)
 q.pole(-1.381,-20.879,.883,.057,.581,walnut,M.PLANK,.581,14)
 for(let k of pair)chair(q.sub(-1.382+.862*k,-20.839,k*h,.15),l,walnut)
 if(l){
  pots(q,-2.916,-19.04,rng(16517),l,1.259,canary,.143)
  pots(q,1.425,-21.532,rng(15517),l,1.154,0xdf8b78,.143)
  cart(q.sub(6.195,-14.546,-h),l,0x324c62)
 }
}
function homer515(b,r,l,nav){
 const q=new Frame(b,559.191,408.016,-.007)
 if(nav){
  parkKip(nav,lowCars[0])
  nav.rect(q,3.938,-17.973,3.711,8.301)
  nav.rect(q,-1.491,.698,2.437,1.228,.041)
  nav.rect(q,-1.382,-20.879,2.221,1.027,.026)
  nav.rect(q,5.53,-3.843,.453,1.632)
  nav.rect(q,6.435,-.626,1.905,.121)
  nav.rect(q,4.028,1.528,1.101,2.439,.045)
  nav.rect(q,-2.154,2.863,1.318,1.142)
  nav.rect(q,-4.278,4.88,5.529,1.291,.018)
  nav.rect(q,-6.414,-11.772,1.257,23.841)
  nav.rect(q,6.875,-11.971,1.129,21.6)
  return
 }
 skin(q,-.014,-5.133,11.073,10.278,.026,5.231,biscuit,M.STUCCO)
 skin(q,-1.339,-12.955,6.849,5.786,.044,5.124,biscuit,M.STUCCO)
 skin(q,.126,-16.786,3.862,3.091,.05,5.123,biscuit,M.STUCCO)
 hipped(q.sub(-.036,-5.104),11.667,10.966,5.263,6.894,roof,cream,l)
 hipped(q.sub(-1.405,-11.417),7.325,9.429,5.135,6.281,roof,cream,l)
 hipped(q.sub(.087,-15.841),4.49,5.612,5.131,5.813,roof,cream,l)
 chimney(q.sub(5.375,-3.847),l,.622,1.507,.057,6.574,0x9c6246,stone)
 skin(q,5.449,-3.836,.554,2.217,.057,2.489,0x945d49,M.BRICK)
 q.box(0,.388,.011,11.094,.465,.062,0x988870,M.STONE,29)
 siding(q.sub(.009,.016),l,11.061,2.682,5.139,0x91a397,.194)
 q.box(0,2.621,.066,11.092,.169,.171,cream,M.PLANK)
 const L=q.sub(-5.55,-5.126,h),D=q.sub(5.523,-5.126,-h)
 for(let p of [L,D]){
  siding(p.sub(0,.014),l,10.219,2.674,5.134,0x92a297,.194)
  p.box(0,2.618,.063,10.26,.167,.177,cream,M.PLANK)
  for(let s of pair){
   let x=s*(p===D?3.546:2.702)
   flatWindow(p.sub(x,.027,0,4.018),l,1.529,1.327,2,s>0?.582:-.263)
   flatWindow(p.sub(x,.012,0,1.634),l,1.529,1.301,2,.249)
  }
 }
 flatWindow(q.sub(-4.051,.038,0,1.462),l,2.122,1.528,3,-.321)
 flatWindow(q.sub(4.448,.037,0,1.458),l,1.421,1.603,2,.446)
 flatWindow(q.sub(-3.752,.043,0,4.073),l,2.762,1.193,3,.252)
 flatWindow(q.sub(-.931,.046,0,4.03),l,1.871,1.164,2,.678)
 flatWindow(q.sub(2.889,.041,0,3.971),l,3.875,1.828,4,-.297)
 for(let x of [1.965,3.814])q.box(x,3.995,.096,.082,1.823,.094,cream,M.PLANK)
 for(let k of pair){
  downspout(q,5.398*k,.073,5.218,cream,l)
  let p=q.sub(k<0?-4.764:2.088,-12.493,k<0?h:-h)
  for(let y of [1.655,4.026])slider(p,l,0,y,.037,1.725,1.221,2,cream,.52)
 }
 for(let y of [1.631,3.99])flatWindow(q.sub(.171,-18.331,pi,y),l,2.422,1.462,3,.29)
 boxDoor(q.sub(-3.51,-15.848,pi,.226),l,teal,true)
 paired(q.sub(-1.501,.018),l)
 overheadPanels(q.sub(1.574,.034),l,3.046,2.212,0xe9e3d8,true,5)
 drive(q.sub(1.629,.057),3.391,6.194,0xada599)
 pave(q.sub(-.549,.318),1.234,5.939,.141,concrete,M.CONCRETE,5)
 for(let s of pair)q.flat(1.652+.881*s,.151,3.101,.07,5.417,tint(stone,.853),M.CONCRETE)
 q.flat(-1.136,.146,1.672,2.228,.805,concrete,M.CONCRETE)
 q.flat(-4.053,.121,3.139,5.731,6.224,moss,M.MOSS)
 q.flat(5.309,.123,3.167,3.883,6.172,moss,M.MOSS)
 border(q.sub(-4.266,4.947),l,5.559,1.142,1.296,cypress,0,6825,true)
 border(q.sub(-6.39,-11.651,h),l,25.482,1.422,1.733,plant,0,15515,true)
 border(q.sub(6.764,-12.098,h),l,21.44,.976,2.077,yew,0,16000,true)
 border(q.sub(-3.77,.661),l,1.766,1.158,.704,plant,0xd38078,5511)
 border(q.sub(-2.156,2.842),l,1.617,1.398,1.528,yew,0,44)
 border(q.sub(4.281,1.491,h),l,2.266,1.115,1.312,cypress,0xd4926a,2)
 rearLow(q,l)
 curbGate(q.sub(6.418,-.653),l,1.677,1.731,walnut)
 slats(q.sub(6.91,-12.886,h),l,24.031,1.827,walnut)
 if(l){
  let R=rng(35151)
  pots(q,-2.59,1.289,R,l,1,canary,.246)
  for(let i=0;i<13;i++)tuft(q,R.b(-6.751,-3.229),.125,R.b(3.319,4.569),R.b(.161,.482),R.b(.202,.617),lime,R)
  for(let i=0;i<7;i++)tuft(q,R.b(4.451,6.59),.119,R.b(2.816,5.711),.481,.382,sage,R)
  bush(q,-4.7,.128,.586,.877,1.186,cypress,R,l)
 }
}


// The mono-pitch along the lane rises to just over eight metres,
// a storey above the lower wings. The front wing overlaps the
// low edge of this roof, leaving a high, deep entrance across the court.
function sloping(q,l,x,X,z,Z,L,H,base,c,roof,edge){
 const A=q.p(x,L,z),B=q.p(X,H,z),C=q.p(X,H,Z),D=q.p(x,L,Z)
 const n=unit(L-H,X-x,0)
 q.b.quad(A,D,C,B,roof,M.AGGREGATE,n)
 q.b.quad(q.p(x,L-.108,z),q.p(X,H-.108,z),q.p(X,H-.108,Z),q.p(x,L-.108,Z),edge,M.PLANK,[0,-1,0])
 for(let k of pair){
  let v=k>0?Z:z,u=k>0?X:x,y=k>0?H:L
  q.beam([x,L-.077,v],[X,H-.077,v],.183,.102,edge,M.PLANK)
  q.box(u,y-.072,(z+Z)/2,.123,.191,Z-z+.088,edge,M.PLANK)
  if(l>1){
   q.beam([x,L+.017,v],[X,H+.017,v],.042,.141,coal,M.METAL)
   q.box(u,y+.033,(z+Z)/2,.143,.046,Z-z+.11,coal,M.METAL)
  }
 }
 // The strip between the horizontal apartment ceiling and roof.
 if(!base)return
 let a=x+.344,b=X-.314,d=z+.366,e=Z-.375
 for(let k of pair){
  let v=k>0?e:d,u=k>0?b:a,y=k>0?H:L
  q.b.quad(q.p(a,base,v),q.p(b,base,v),q.p(b,H-.096,v),q.p(a,L-.108,v),c,M.STUCCO,[0,0,k])
  q.b.quad(q.p(u,base,d),q.p(u,base,e),q.p(u,y-.124,e),q.p(u,y-.102,d),c,M.STUCCO,[k,0,0])
 }
}
function stalls(q,l){
 const start=358.782,step=2.593
 q.flat(592.151,.133,380.086,10.237,54.911,blacktop,M.ROAD)
 q.flat(589.378,.145,379.63,6.1,41.759,0x979084,M.CONCRETE)
 q.box(586.362,1.233,379.573,.174,2.286,42.021,0x807567,M.CONCRETE,31)
 q.box(591.127,2.392,379.592,.319,.377,42.345,0x9b907e,M.CONCRETE,63)
 for(let i=0;i<17;i++){
  let z=start+step*i
  if(l)q.flat(589.482,.151,z,5.818,.067,biscuit,M.WHITELINE)
  if(i%2===0){
   q.box(591.011,1.279,z,.183,2.359,.236,copper,M.METAL,31)
   q.box(591.013,.391,z,.266,.498,.317,bluestone,M.CONCRETE,31)
   q.box(588.79,2.327,z,4.614,.213,.233,0x8a8072,M.CONCRETE)
   if(l===2)for(let k of pair)q.box(591.111,.632,z+k*.078,.037,.445,.033,canary,M.METAL)
   if(i===16)continue
  }
  let v=z+step/2
  q.box(586.836,.197,v,.18,.129,1.479,concrete,M.CONCRETE)
  if(l>0){
   let p=q.sub(591.291,v,-h)
   p.front(0,2.407,.005,.311,.183,coal,M.METAL)
   if(l===2)sign(p,0,2.408,.016,.229,.138,String(i+1),linen,'Sans',680,2)
   if(i%4===1){
    q.box(589.493,2.312,v,.155,.071,1.219,0xf7eacc,M.GLOW)
    cooler(q.sub(586.568,v,0,1.718),l,.371,.782,.346)
   }
  }
 }
 if(!l)return
 const P=q.sub(591.182,403.837,-h)
 cart(P.sub(-2.377,.673,h),l,0x2e4d43)
 cart(P.sub(-1.427,.721,h-.022),l,0x33526a)
 cart(P.sub(-.426,.724,h+.111),l,0x3d3d38)
 slats(P.sub(-1.311,1.286),l,3.268,1.428,walnut)
 P.box(1.254,1.523,.141,.732,.938,.219,silver,M.METAL,31)
 for(let i=0;i<4;i++)P.disk(.999+.166*i,1.692,.264,.066,.067,bluestone,M.METAL,8)
 P.pole(1.173,.164,.14,1.008,.031,silver,M.METAL)
}
function breezeblock(q,l,w,t){
 q.box(0,.204,0,w,.163,.279,warm,M.TRAVERTINE)
 q.box(0,t,0,w+.07,.116,.266,biscuit,M.TRAVERTINE)
 const n=Math.round(w/.335),m=Math.round(t/.337),dx=w/n,dy=(t-.225)/m
 if(l<2){
  q.box(0,.207+t*.416,0,w,t-.179,.11,tint(cream,.775),M.FENCE)
  return
 }
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),.224+(t-.228)*.5,0,.042,t-.228,.224,biscuit,M.STUCCO,31)
 for(let j=0;j<m;j++){
  let y=.225+dy*j
  q.box(0,y,0,w,.049,.226,biscuit,M.STUCCO)
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5)
   let k=i%2?1:-1
   q.beam([x-.49*dx*k,y,.028],[x+.49*dx*k,y+dy,.028],.061,.157,cream,M.STUCCO)
  }
 }
}
// The shaded approach reveals the swimming pool through the steel gate.
function portico(q,l){
 q.box(582.491,2.872,403.398,3.371,.393,8.622,0x776b5d,M.STUCCO)
 q.box(582.49,2.918,407.752,3.462,.214,.156,walnut,M.PLANK)
 q.box(582.424,2.69,403.343,3.163,.053,8.691,walnut,M.PLANK)
 q.box(582.334,1.363,400.303,3.381,2.447,.107,coal,M.FENCE)
 q.box(582.819,1.273,400.513,.144,.157,.079,silver,M.METAL)
 q.box(582.763,1.284,400.59,.212,.041,.04,walnut,M.METAL)
 for(let i=0;i<22;i++)q.box(580.972+i*.149,1.384,400.396,.028,2.419,.033,teal,M.METAL)
 for(let x of [581.71,582.907])q.box(x,1.393,400.442,.077,2.427,.058,teal,M.METAL)
 for(let y of [.271,1.132,2.528])q.box(582.492,y,400.427,3.271,.075,.051,teal,M.METAL)
 q.box(582.177,2.892,407.868,2.471,.641,.119,teal,M.PLANK)
 q.box(582.214,2.878,407.945,2.541,.059,.198,0x615743,M.METAL)
 if(l){
  sign(q,582.171,2.894,408.057,1.15,.384,'525',linen,'Sans',645,6)
  let f=q.sub(580.819,404.521,-h)
  f.box(0,1.271,.136,2.374,1.044,.234,bluestone,M.METAL)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const a=.57*(j-1.5),y=.919+i*.238
   f.box(a,y,.264,.553,.218,.051,tint(silver,1.039+(i*3+j)%7*.013),M.METAL)
   if(l===2){
    f.front(a-.089,y,.298,.183,.058,biscuit,M.POSTER)
    f.disk(a+.18,y,.308,.029,.029,coal,M.METAL,6)
   }
  }
  let p=q.sub(584.184,405.934,h)
  p.box(0,1.326,.084,.298,.307,.131,silver,M.METAL)
  p.front(0,1.391,.163,.212,.082,teal)
  if(l===2)for(let j=0;j<3;j++)for(let k=0;k<3;k++)p.disk((j-1)*.046,1.222+k*.04,.169,.012,.012,bluestone,M.METAL,5)
  for(let z of [401.544,404.196,406.705])q.pole(582.336,z,2.627,.052,.134,0xffebc7,M.GLOW,.133,8)
 }
}
function twoFlights(p,l,n,y,Y,t=.265){
 const d=(Y-y)/n,w=1.137
 for(let j=0;j<n;j++)p.box(0,Y-(j+.47)*d,(j+.5)*t,w,.106,t+.043,concrete,M.CONCRETE)
 for(let k of pair){
  let x=.503*k
  p.beam([x,Y-.153,0],[x,y-.084,n*t],.155,.106,coal,M.METAL)
  for(let j=0;j<3;j++)p.beam([x,Y+.898-.301*j,0],[x,y+.887-.301*j,n*t],.031,.039,coal,M.METAL)
  for(let j=0;j<=n;j+=Math.max(1,Math.floor(n/3)))p.box(x,Y+.375-d*j,j*t,.061,1.062,.064,coal,M.METAL)
 }
}
function gallery525(q,l){
 const p=q.sub(584.143,382.181,h)
 p.box(0,.182,.572,31.91,.101,1.059,concrete,M.CONCRETE)
 for(let k of [0,1]){
  let y=2.684+2.617*k,end=k?1.482:2.532
  p.box(0,y-.105,end*.496,31.922,.194,end,concrete,M.CONCRETE)
  p.box(0,y-.087,end,31.976,.284,.115,jade,M.PLANK)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*7.724
   let z=y+1.324
   slider(p,l,x-1.392,z,.056,2.902,1.392,3,cream,(j+k)%3===2?.582:-.311,glaze)
   slider(p,l,x+.942,z+.153,.043,.993,.851,2,cream,j%2===0?.73:0,glaze)
   boxDoor(p.sub(x+2.637,.061,0,y),l,j%2===1?teal:walnut,false)
   sconce(p,x+1.886,z+.333,.097,l)
   if(l>1){
    pots(p,x+1.194,.467,rng(781+k*587+j),l,1,j%2?canary:0,y+.034)
    p.flat(x+2.651,y+.008,.418,.66,.431,walnut,M.FABRIC)
   }
  }
  for(let [x,w]of [[-14.98,1.845],[-5.013,8.151],[6.532,9.934],[14.71,2.496]])rail(p.sub(x,end-.037),l,w,y,1.017,teal,4)
  for(let [x,w]of [[-11.68,5.232],[.34,2.498],[12.47,1.882]])if(k)rail(p.sub(x,end-.04),l,w,y,1.023,teal,4)
 }
 for(let z of [368.356,374.986,380.976,387.089,392.637,397.428]){
  q.box(582.891,2.717,z,.126,5.225,.125,teal,M.METAL)
  q.box(582.892,.379,z,.211,.495,.217,stone,M.CONCRETE)
  q.box(582.913,6.348,z,.123,2.119,.123,teal,M.METAL)
 }
 twoFlights(p.sub(11.456,3.238),l,16,.164,2.684)
 twoFlights(p.sub(13.726,2.05,pi),l,16,2.684,5.301)
 twoFlights(p.sub(-13.8,3.239),l,16,.164,2.684)
 twoFlights(p.sub(-11.624,2.05,pi),l,16,2.684,5.301)
 p.box(-13.809,2.594,3.141,1.736,.211,1.414,concrete,M.CONCRETE)
 p.box(11.521,2.599,3.149,2.015,.219,1.437,concrete,M.CONCRETE)
}
// A low rectangular pool, coping in short lengths, two ladders and
// shallow metalwork along the brown strip near the barbecue.
function pool525(f,l){
 f.flat(0,.142,.116,12.993,12.428,concrete,M.AGGREGATE)
 f.flat(0,.179,0,9.181,5.331,0x358690,M.GLASS)
 for(let s of pair){
  let x=4.682*s,z=2.738*s
  f.box(x,.194,0,.212,.116,5.678,cream,M.TRAVERTINE)
  f.box(0,.195,z,9.342,.118,.204,cream,M.TRAVERTINE)
  if(l===2){
   for(let j=0;j<14;j++)f.flat(x,.256,(j-6.5)*.373,.204,.018,warm,M.CONCRETE)
   for(let j=0;j<24;j++)f.flat((j-11.5)*.381,.258,z,.017,.193,warm,M.CONCRETE)
  }
  for(let a of pair){
   const u=3.552*s+a*.263
   f.pipe([u,.155,2.441*s],[u,.641,2.759*s],.032,silver,M.CHROME)
   f.pipe([u,.642,2.759*s],[u,.634,3.094*s],.032,silver,M.CHROME)
   f.pipe([u,.634,3.094*s],[u,.155,3.186*s],.032,silver,M.CHROME)
  }
 }
 for(let [x,z,a,w]of [[.029,-5.931,0,12.038],[.029,4.812,0,12.139],[6.05,-.518,h,10.781],[-6,-.534,h,10.759]]){
  let p=f.sub(x,z,a)
  p.box(0,.93,0,w,1.572,.083,teal,M.FENCE)
  p.box(0,1.73,0,w+.031,.046,.112,indigo,M.METAL)
  for(let j=0;j<=6;j++)p.box(w*(j/6-.5),.937,0,.064,1.651,.064,indigo,M.METAL)
 }
 if(!l)return
 let a=f.sub(-2.471,6.706,.12)
 a.box(0,.555,0,2.279,.814,.749,stone,M.SPLITFACE)
 a.box(0,.976,0,2.404,.108,.836,cream,M.TRAVERTINE)
 a.box(-.31,1.204,0,1.013,.352,.608,coal,M.METAL)
 a.box(-.314,1.348,0,1.089,.102,.619,silver,M.METAL)
 for(let i=0;i<3;i++)a.disk(-.565+i*.251,1.121,.32,.064,.064,coal,M.METAL,7)
 for(let j=0;j<5;j++)chair(f.sub(-2.488+j*1.226,-4.497,.241-.088*j,.144),l,biscuit,indigo)
}


function upper525(q,l){
 // The south end of the gallery turns the corner as an enclosed
 // bridge. A recessed panel sits below each tall end window.
 skin(q,587.682,382.526,6.99,50.382,2.533,6.991,0xb9a284,M.STUCCO)
 q.box(587.66,2.55,382.524,6.987,.078,50.363,0x766b59,M.CONCRETE,63)
 skin(q,585.23,379.503,2.211,42.211,.041,2.549,0x887960,M.STUCCO)
 skin(q,587.674,357.944,6.983,1.229,.04,2.541,warm,M.STUCCO)
 skin(q,587.676,404.112,6.999,7.189,.04,2.585,0xc6b699,M.STUCCO)
 skin(q,582.48,403.51,3.36,8.417,2.989,6.991,biscuit,M.STUCCO)
 skin(q,577.007,401.398,7.591,10.63,.037,5.563,0xcfbca3,M.STUCCO)
 skin(q,577.511,395.722,2.831,1.074,.035,5.566,0xb19880,M.STUCCO)
 skin(q,573.576,367.619,8.789,20.013,.034,5.553,0xc6ac8a,M.STUCCO)
 skin(q,581.08,361.889,6.267,8.742,.037,5.559,0xccb99e,M.STUCCO)
 skin(q,580.484,356.94,8.619,2.123,.035,5.549,0xc0ad91,M.STUCCO)
 skin(q,572.43,357.061,3.916,2.071,.038,5.545,biscuit,M.STUCCO)
 sloping(q,l,583.723,592.621,356.993,408.139,7.396,8.144,6.963,0xb7a281,biscuit,teal)
 sloping(q,l,580.458,583.71,398.881,408.154,7.108,7.391,6.939,biscuit,warm,teal)
 sloping(q,l,582.235,583.765,366.284,398.926,7.103,7.388,0,biscuit,stone,teal)
 sloping(q,l,572.855,581.338,395.772,407.097,5.846,5.993,5.448,0xc2aa91,concrete,indigo)
 sloping(q,l,575.798,579.162,394.739,395.768,5.911,5.956,5.468,0xc6b799,concrete,indigo)
 sloping(q,l,568.828,578.284,357.161,377.997,5.844,6.077,5.488,0xbfa986,concrete,indigo)
 sloping(q,l,578.269,584.21,357.176,366.699,6.061,6.253,5.458,biscuit,concrete,indigo)
 sloping(q,l,570.084,574.807,355.67,357.155,5.893,5.983,5.492,biscuit,concrete,indigo)
 sloping(q,l,575.842,585.262,355.541,357.15,6.032,6.306,5.492,biscuit,concrete,indigo)
 // Far side of the street wing is hidden from Homer and opens
 // onto the pool. The two top bedrooms face the long view south.
 for(let j=0;j<2;j++){
  let y=1.525+j*2.663
  const wall=q.sub(577.02,406.725)
  wall.box(-2.562,y-.154,.043,2.529,2.676,.219,0xaa8a6a,M.SPLITFACE)
  slider(wall,l,-2.367,y+.165,.173,1.668,1.042,2,biscuit,j?.783:-.268,glaze)
  let p=wall.sub(1.223,.018)
  slider(p,l,0,y-.044,0,4.062,1.797,3,cream,j?-.318:.561,glaze)
  p.box(0,y-1.016,.027,4.439,.169,.227,teal,M.PLANK)
  p.box(0,y+.955,.027,4.364,.125,.212,teal,M.PLANK)
  for(let k of pair)p.box(2.13*k,y,.026,.148,1.971,.217,teal,M.PLANK)
  p.box(0,y+.422,.097,4.101,.057,.056,cream,M.METAL)
  slider(q.sub(573.184,401.515,h),l,-2.646,y+.107,.045,2.134,1.281,2,linen,.482,glaze)
  slider(q.sub(573.187,401.515,h),l,2.419,y+.082,.045,2.482,1.519,2,linen,j?.769:-.292,glaze)
  let e=q.sub(577.844,396.074,pi)
  slider(e,l,2.894,y,.021,1.943,1.546,2,cream,0,glaze)
  boxDoor(e.sub(-2.149,.033,0,.191+j*2.619),l,teal,false)
  slider(q.sub(580.044,366.278),l,.993,y+.146,.018,2.706,1.332,3,cream,j?.491:0)
  boxDoor(q.sub(583.538,366.287,0,.247+j*2.609),l,walnut,false)
  slider(q.sub(573.765,377.631),l,-1.231,y+.065,.028,3.31,1.507,3,cream,j?-.265:.516)
  boxDoor(q.sub(576.988,377.631,0,.256+j*2.561),l,teal,true)
  for(let v of [360.863,369.457,374.891]){
   slider(q.sub(569.174,v,h),l,0,y+.107,.027,2.366,1.227,3,linen,.481)
   if(v>367)slider(q.sub(577.971,v,-h),l,0,y,.046,2.589,1.587,3,cream,.266)
  }
 }
 twoFlights(q.sub(579.886,394.866,pi),l,16,.167,2.807)
 q.box(579.983,2.701,395.384,1.478,.212,1.324,concrete,M.CONCRETE)
 q.box(580.919,2.673,394.932,1.651,.217,.986,stone,M.CONCRETE)
 q.box(578.821,2.712,372.27,1.571,.178,12.012,warm,M.CONCRETE)
 q.box(581.363,2.719,366.976,3.881,.185,1.486,warm,M.CONCRETE)
 q.box(576.899,2.723,378.369,5.329,.177,1.405,warm,M.CONCRETE)
 rail(q.sub(579.563,372.648,h),l,11.031,2.808,.946,teal)
 rail(q.sub(577.035,379.076),l,5.184,2.808,.946,teal)
 for(let x of [575.513,579.25])q.box(x,1.389,378.763,.121,2.668,.131,teal,M.METAL)
 for(let z of [368.931,374.217])q.box(579.328,1.384,z,.124,2.727,.126,teal,M.METAL)
 for(let y of [3.883,6.401]){
  let p=q.sub(585.984,407.721)
  p.box(-3.231,y+.037,.072,3.911,2.482,.164,0x9e7c5f,M.SPLITFACE)
  slider(p,l,-3.569,y-.066,.171,2.101,1.118,2,cream,y<4?-.247:.656)
  slider(p,l,2.271,y,.018,4.592,1.541,3,cream,y<4?.287:-.318)
  p.box(2.267,y+.392,.084,4.597,.046,.062,cream,M.METAL)
  p.box(2.272,y-.951,.063,4.963,.177,.236,teal,M.PLANK)
  for(let s of pair)p.box(2.267+2.393*s,y,.076,.111,1.974,.213,teal,M.PLANK)
 }
 for(let j=0;j<6;j++){
  let p=q.sub(591.193,361.611+j*8.167,-h)
  p.box(-3.937,5.083,.057,.182,5.097,.221,teal,M.PLANK)
  for(let y of [3.779,6.484]){
   slider(p,l,-1.788,y,.018,2.248,1.277,2,linen,j%2?.511:.283)
   slider(p,l,1.734,y+.129,.018,2.996,1.167,3,cream,j%3===1?-.211:.538)
  }
  if(l===2&&j%2)downspout(p.sub(0,0,0,2.389),3.956,.063,5.321,biscuit,l)
 }
 if(l){
  // Lockers and the utility room are under the central stair.
  let p=q.sub(584.121,382.189,h)
  p.box(0,.844,.013,29.693,.092,.097,teal,M.PLANK)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*5.53
   boxDoor(p.sub(x,.029,0,.233),l,j===1?teal:0x84745d,j===2)
   p.box(x,1.672,.223,.296,.122,.026,silver,M.METAL)
   p.box(x+2.591,1.492,.096,2.782,1.205,.182,0x766857,M.METAL)
   if(l===2){
    for(let i=0;i<12;i++)p.box(x+2.594,.968+.096*i,.199,2.64,.077,.047,concrete,M.METAL,17)
    sconce(p,x+.788,1.796,.087,l)
   }
  }
 }
 let d=q.sub(585.721,407.73)
 breezeblock(d.sub(1.781,.097),l,2.714,2.401)
 slider(d,l,4.143,1.371,.06,1.239,1.426,2,teal,.553)
 d.box(-.314,1.271,.147,.933,2.56,.373,copper,M.SPLITFACE)
 if(l)for(let v of [378.41,397.538])cooler(q.sub(589.216,v,0,7.98),l,.766,.81,.41)
}
function homer525(b,r,l,nav){
 const q=new Frame(b,0,0)
 if(nav){
  for(let a of coveredStalls)parkKip(nav,a)
  nav.rect(q,577.011,401.393,7.612,10.634)
  nav.rect(q,577.49,395.584,2.848,.994)
  nav.rect(q,582.478,400.382,3.353,.083)
  nav.rect(q,580.926,404.531,.241,2.376)
  nav.post(q,583.584,406.917,.374)
  nav.post(q,581.332,402.577,.36)
  for(let [x,z]of [[584.176,408.927],[580.336,408.032],[572.504,411.28]])nav.rect(q,x,z,1.711,1.076,.019)
  nav.rect(q,570.639,410.069,2.433,1.847,.033)
  nav.rect(q,573.522,383.223,12.153,10.913)
  nav.rect(q,571.236,390.476,2.534,1.041)
  nav.rect(q,592.047,402.543,1.071,3.383)
  nav.rect(q,582.227,394.423,3.249,6.403)
  nav.rect(q,582.284,370.747,3.332,7.693)
  nav.rect(q,579.955,393.227,1.193,5.555)
  for(let i=0;i<17;i+=2)nav.post(q,591.013,358.782+2.593*i,.138)
  for(let [x,z]of [[575.513,378.763],[579.25,378.763],[579.328,368.931],[579.328,374.217],[582.891,380.976],[582.891,387.089]])nav.post(q,x,z,.104)
  nav.rect(q,575.539,407.488,4.793,.908)
  nav.rect(q,588.236,409.006,6.442,1.673)
  nav.rect(q,568.281,400.241,1.517,26.839)
  return
 }
 upper525(q,l)
 stalls(q,l)
 portico(q,l)
 gallery525(q,l)
 pool525(q.sub(573.527,383.794),l)
 q.flat(575.837,.121,395.296,16.208,37.529,moss,M.MOSS)
 q.flat(580.257,.123,370.741,6,11.191,moss,M.MOSS)
 q.flat(582.585,.141,382.673,2.827,31.849,concrete,M.AGGREGATE)
 q.flat(582.476,.144,403.631,3.406,9.551,stone,M.AGGREGATE)
 q.flat(580.572,.141,390.46,4.221,12.099,concrete,M.AGGREGATE)
 q.flat(582.957,.136,410.783,17.218,6.546,moss,M.MOSS)
 pave(q.sub(582.612,407.841),1.665,6.381,.147,concrete,M.CONCRETE,5)
 q.flat(581.767,.152,411.713,.072,5.026,biscuit,M.STONE)
 q.flat(583.454,.152,411.694,.069,5.033,biscuit,M.STONE)
 drive(q.sub(594.251,407.519),5.911,6.71,blacktop)
 q.flat(594.514,.143,407.281,5.454,.541,blacktop,M.ROAD)
 border(q.sub(568.296,400.245,h),l,26.821,1.628,1.82,cypress,0,5570,true)
 border(q.sub(575.492,407.513),l,4.711,1.085,1.024,plant,0,5541,true)
 border(q.sub(588.233,408.812),l,6.408,1.625,.872,plant,0,5254)
 border(q.sub(570.619,410.066),l,2.701,2.054,1.391,yew,0xdb9270,2315)
 border(q.sub(590.625,411.283,h),l,3.568,.943,.75,yew,canary,2460)
 border(q.sub(573.265,391.864),l,3.347,1.481,.812,moss,0,6705)
 border(q.sub(586.185,413.414),l,4.991,1.289,.422,plant,0,2555,true)
 border(q.sub(576.518,413.551),l,5.351,1.138,.437,plant,0,6830,true)
 for(let [x,z,t]of [[584.176,408.927,1.148],[580.336,408.032,1.347],[572.504,411.28,.82]]){
  q.box(x,.207,z,1.711,.212,1.076,warm,M.TRAVERTINE)
  q.flat(x,.32,z,1.551,.937,umber,M.SOIL)
  if(l)bush(q,x,.314,z,.623,t,plant,rng(x*9),l,0xd28173)
 }
 if(!l)return
 let R=rng(5525)
 pots(q,583.584,406.917,R,l,1.13,canary,.146)
 pots(q,581.332,402.577,R,l,1,0xb47466,.146)
 pots(q,589.152,407.983,R,l,1,0xf9907f,.146)
 for(let j=0;j<12;j++)tuft(q,R.b(584.365,590.437),.13,R.b(409.315,410.316),R.b(.219,.691),R.b(.279,.529),R.pick([plant,moss,lime]),R)
 for(let j=0;j<8;j++)tuft(q,R.b(571.781,577.147),.133,R.b(407.521,408.618),.445,.359,plant,R)
}
export const lowHomer={55849:homer515,55828:homer525}
