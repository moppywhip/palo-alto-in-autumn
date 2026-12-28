// Entered from University, straight past the illuminated hotel marquee.
// The gallery of paintings faces Cowper and the reception tapestry
// faces the sidewalk. The original stair sits north of the lifts.
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {swing} from './doors.js'
import {glazing} from './display.js'
import {lobby,lobbyColumns,doorWidth,arrival,valetEntry,sideZ,sideW,register,hallLamps} from './graduatePlan.js'
import {walnut,oak,umber,copper,brass,cream,linen,shell,wax,iron,
 fire488,frameArt,vase,redLamp,furnishings488} from './graduateCraft.js'
import {pattern488,carving,checkInTapestry} from './graduatePrint.js'
import {landingX,liftZ,upperY,lowerY} from './graduateLift.js'
import {herberts} from './graduateBar.js'

const p=pi*.5,pair=[-1,1],offWhite=0xf5ebdb,green=0x526a44
const padded=(f,x,z,w,d,c,h=4.829,mask=63)=>f.box(x,h*.5,z,w,h,d,c,M.STUCCO,mask)
function paving(f,x,z,w,d){
 const n=Math.ceil(w/1.378),m=Math.ceil(d/1.367),W=w/n,D=d/m
 const uv=pattern488()
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const X=x+W*(i+.5),Z=z+D*(j+.5)
  f.flat(X,0,Z,W,D,0xfff9ef,M.SIGN,uv)
 }
}
function ceiling(f,l){
 // The first beam bridges the street piers. The cross-beams above the
 // west lounge stop on the line of the original interior shear wall.
 f.box(477.06,4.967,16.632,14.651,.263,10.286,offWhite,M.STUCCO)
 for(let z of [11.926,18.302])f.box(476.908,4.585,z,14.233,.514,.416,walnut,M.PLANK)
 for(let i=0;i<9;i++){
  const x=470.177+1.698*i
  f.box(x,4.656,16.678,.237,.365,9.628,umber,M.PLANK)
  if(!l)continue
  for(let z of [12.332,17.929,18.745,21.146]){
   f.box(x,4.421,z,.21,.154,.464,walnut,M.MAPLE)
   f.box(x,4.31,z+.041,.174,.086,.371,walnut,M.MAPLE)
   f.box(x,4.229,z+.067,.138,.089,.264,walnut,M.MAPLE)
  }
 }
 for(let [x,z]of lobbyColumns){
  padded(f,x,z,.463,.493,offWhite)
  f.box(x,.107,z,.49,.231,.519,walnut,M.MAPLE)
  f.box(x,4.176,z,.553,.117,.594,shell,M.STUCCO)
  f.box(x,4.263,z,.603,.104,.628,linen,M.STUCCO)
 }
 for(let x of [473.603,477.063,480.426,482.066])for(let z of [16.663,13.338,20.376]){
  f.pole(x,z,4.809,.031,.084,iron,M.METAL,.076,10)
  f.pole(x,z,4.798,.018,.058,wax,M.GLOW,.059,9)
 }
}
function salon(f,l){
 const marble=0xe2d6c5
 f.box(0,.735,.146,1.948,1.457,.293,marble,M.TRAVERTINE)
 f.box(0,1.476,.164,2.048,.116,.341,marble,M.TRAVERTINE)
 f.front(0,.663,.297,1.399,1.036,0xab5934,M.BRICK)
 fire488(f.sub(0,.299),l,1.194,.869)
 frameArt(f,0,2.913,.037,1.733,2.012,0,l,0x724624)
 if(l){
  vase(f,.291,1.531,.198,.26,l,true)
  vase(f,-.514,1.528,.169,.361,l)
  for(let s of pair){
   f.box(s*1.017,2.984,.138,.241,.045,.272,oak,M.MAPLE)
   f.beam([s*1.012,2.811,.024],[s*1.017,2.993,.227],.058,.073,walnut,M.PLANK)
   f.pole(s*1.017,.131,3.003,.297,.1,s<0?0x687c77:0x9f6849,M.GLAZE,.067,7)
   f.ball(s*1.017,3.341,.131,.064,0x8a6042,M.MATTE,.077,.068,7)
  }
 }
 let i=0
 for(let [x,y,w,h,k]of [
  [0,4.149,.694,.381,13],[-.717,4.181,.541,.388,6],[.679,4.134,.452,.308,5],
  [-1.208,1.118,.317,.52,2],[-1.36,1.724,.636,.553,6],[-1.21,2.434,.43,.686,10],
  [-1.219,3.905,.337,.522,8],[-1.72,4.109,.489,.456,9],
  [-1.917,3.588,.694,.448,7],[-1.706,2.682,.36,.606,12],[-1.928,2.209,.402,.304,4],
  [-1.785,1.027,.631,.677,5],[-2.421,1.729,.817,1.076,15],[-2.563,2.652,.731,.533,2],
  [-2.83,3.257,.462,.336,4],[-2.667,3.919,.622,.699,10],
  [1.423,.852,.597,.896,4],[1.711,1.82,1.162,.858,9],[1.522,2.691,.627,.683,7],
  [1.677,3.414,.612,.503,12],[1.532,4.121,.859,.552,10],
  [2.114,2.595,.373,.435,8],[2.584,2.937,.344,.499,9],[2.299,3.612,.357,.611,3],
  [2.643,1.269,.781,.907,15],[2.852,2.245,.705,.781,2],[2.885,3.592,.53,.481,4],
  [3.45,2.831,.671,1.202,10],[3.738,3.986,1.231,.682,7],[3.953,2.789,.24,.512,9],
  [4.346,2.937,.404,.422,11],[3.738,1.036,.985,1.045,13],[3.886,1.914,1.143,.507,5]
 ]){
  frameArt(f,-x,y,.025+i%3*.003,w,h,k,l,[umber,oak,brass,copper,walnut][i%5]);i++
 }
}
function lamp(q,l){
 q.pole(0,0,0,.034,.157,brass,M.METAL,.158,11)
 vase(q,0,.035,0,.417,l)
 q.pole(0,0,.43,.153,.023,brass,M.METAL,.023,7)
 q.pole(0,0,.479,.328,.253,0xffdeb0,M.GLOW,.178,22)
 for(let [y,r]of [[.481,.257],[.78,.184]])q.pole(0,0,y,.022,r,0xac673d,M.FABRIC,r-.008,19)
 q.ball(0,.836,0,.026,brass,M.METAL,.03,.022,7)
}
function reception(f,l){
 f.front(.173,1.766,-1.401,4.491,3.532,0xdfc8ad,M.STUCCO)
 f.pipe([-1.783,3.781,-1.305],[2.41,3.781,-1.305],.038,walnut,M.PLANK,.038,10)
 f.front(.339,2.443,-1.264,3.864,2.592,0xfff3e8,M.SIGN,checkInTapestry())
 const d=f.sub(2.463,-1.386)
 d.arch(0,.014,0,.744,2.24,0x422517,M.MAPLE)
 d.arch(0,.021,.013,.649,2.173,0x734128,M.MAPLE)
 if(l){
  for(let x of [-.214,0,.214])for(let j=0;j<8;j++)d.box(x,.146+j*.208,.028,.154,.164,.035,walnut,M.PLANK)
  d.ball(-.241,1.034,.075,.042,brass,M.METAL,.042,.052,7)
  for(let i=0;i<53;i++)f.pole(-1.569+i*.073,-1.262,1.061,.092,.011,0xd7af70,M.FABRIC,.013,4,false)
 }
 f.box(0,.543,0,4.421,1.064,.606,oak,M.MAPLE)
 f.box(0,1.096,0,4.494,.067,.731,0x824a26,M.MAPLE)
 f.box(0,.118,.036,4.41,.112,.621,walnut,M.PLANK)
 for(let i=-5;i<=5;i++){
  const x=i*.39
  f.front(x,.598,.309,.351,.799,0xffe9cc,M.SIGN,carving())
  if(l){
   for(let s of pair)f.box(x+s*.166,.594,.321,.038,.786,.053,copper,M.MAPLE)
   if(l===2)for(let j=0;j<6;j++)f.disk(x,.344+j*.102,.331,.046,.051,0x6d351c,M.GLAZE,8)
  }
 }
 for(let x of [-1.92,1.916])lamp(f.sub(x,0,0,1.129),l)
 if(!l)return
 for(let x of [-.93,.892]){
  const m=f.sub(x,-.152,.082*x,1.134)
  m.box(0,.053,0,.04,.105,.056,iron,M.METAL)
  m.box(0,.118,0,.279,.144,.021,0x463d38,M.METAL)
  m.sub(0,-.012,pi).front(0,.121,.003,.24,.122,0x476389,M.GLOW)
  m.box(.08,.011,.214,.199,.018,.117,walnut,M.METAL)
 }
 f.pole(.006,.15,1.129,.044,.072,brass,M.METAL,.039,11)
 f.ball(.002,1.187,.15,.061,brass,M.CHROME,.043,.06,9)
 f.box(-.451,1.175,.134,.242,.092,.119,0xf1e0c6,M.FABRIC)
 sign(f,-.449,1.178,.198,.211,.064,'CHECK IN',umber,'Sans',700,2)
 vase(f,1.487,1.134,.043,.316,l,true)
}

function vestibule(b,l){
 const q=arrival(b)
 swing(q,l,null,doorWidth,2.298,walnut,brass)
 const w=3.446,n=(w-doorWidth)/2,x=.5*(n+doorWidth)
 glazing(q,0,doorWidth-.048,2.321,2.73,1,walnut,l,0,0,.061,.189)
 sign(q,0,2.556,.041,.726,.208,'488',0xffd88d,'Fraunces',731,6,true)
 for(let s of pair){
  glazing(q,s*x,n-.118,.146,2.745,1,walnut,l,0,2.336,.069,.188)
  q.box(s*x,.115,-.002,n,.248,.159,walnut,M.PLANK)
  const f=q.sub(s*1.739,.848,s*p)
  f.box(0,1.944,-.126,1.861,3.891,.246,offWhite,M.STUCCO)
  for(let j=0;j<12;j++){
   const y=.207+.207*j
   f.box(.681,y,.02,.247,.197,.046,[green,copper,0x775634,0x836439,green][j%5],M.GLAZE)
   f.box(-.672,y,.013,.243,.194,.045,[copper,0x557b54,0x764636][j%3],M.GLAZE)
  }
  f.front(0,1.467,.046,.988,1.201,0x654122,M.PLANK)
  f.front(0,1.465,.054,.942,1.137,cream,M.STUCCO)
  sign(f,0,1.891,.063,.814,.196,s<0?'PRESIDENT’S':'LOU & HERBERT’S',walnut,'Fraunces',673,1)
  sign(f,0,1.747,.062,.871,.099,s<0?'TERRACE':'CAFÉ  &  BAR',walnut,'Fraunces',765,2)
  for(let j=0;j<6;j++){
   const y=1.589-j*.107
   f.front(0,y,.06,.612-(j%3)*.062,.018,0x704427,M.MAPLE)
   f.front(0,y-.034,.061,.467-(j%2)*.061,.009,0x704427,M.MAPLE)
  }
  q.box(s*1.779,3.453,-.114,.242,2.597,.226,shell,M.STUCCO)
 }
 q.box(0,3.526,.827,w+.055,1.616,1.969,walnut,M.PLANK)
 q.box(0,4.413,.858,3.808,1.217,2.301,offWhite,M.STUCCO)
 q.box(0,2.695,.884,.827,.084,.591,0xffce82,M.GLOW)
 q.box(0,2.63,.884,.494,.038,.336,wax,M.GLOW)
 q.flat(0,.007,.946,2.381,1.547,0x473027,M.FABRIC)
 q.flat(0,.009,.948,2.261,1.422,0x866447,M.FABRIC)
 q.flat(0,.011,.944,2.221,1.366,0x594638,M.FABRIC)
}
function corridorLamp(f,l,y=2.739){
 f.pole(0,0,y-.244,.257,.012,iron,M.METAL,.017,5)
 f.pole(0,0,y-.646,.425,.17,wax,M.GLOW,.17,7)
 for(let h of [y-.655,y-.247])f.pole(0,0,h,.036,.208,iron,M.METAL,.202,7)
 if(l)for(let i=0;i<7;i++){
  const a=TAU*i/7
  f.pole(.168*cos(a),.168*sin(a),y-.651,.431,.011,iron,M.METAL,.011,5)
 }
}
function panel(q,l,name,c=walnut,w=.963){
 q.box(0,1.189,0,w+.061,2.378,.106,walnut,M.MAPLE)
 q.front(0,1.141,.056,w-.039,2.302,c,M.MAPLE)
 for(let y of [.577,1.741]){
  q.front(0,y,.059,w-.149,1.024,tint(c,1.242),M.MAPLE)
  q.front(0,y,.062,w-.196,.928,tint(c,1.129),M.MAPLE)
 }
 if(l){
  q.box(.359,.996,.067,.069,.193,.021,brass,M.METAL)
  q.pipe([.365,1.03,.079],[.365,1.03,.16],.022,brass,M.METAL,.019,7)
  q.pipe([.365,1.03,.16],[.219,1.03,.16],.019,brass,M.METAL,.018,7)
  if(name){
   q.front(0,1.585,.073,.382,.189,0x6d4932,M.MAPLE)
   sign(q,0,1.591,.078,.338,.091,name,cream,'Sans',712,4)
  }
 }
}
function hall(b,l){
 const f=lobby(b),q=valetEntry(b)
 padded(f,494.602,21.578,12.085,.207,offWhite)
 padded(f,494.413,23.694,12.466,.273,shell)
 f.box(494.632,2.889,sideZ,12.335,.336,2.026,offWhite,M.STUCCO)
 for(let z of [21.689,23.54])f.box(494.554,.079,z,12.014,.188,.048,walnut,M.PLANK)
 for(let x of hallLamps)corridorLamp(lobby(b,x,sideZ),l)
 for(let [x,w,k]of [[481.191,.694,6],[484.821,.799,14],[486.663,.627,9],[487.511,.464,11]]){
  if(x<482.19)frameArt(lobby(b,x,23.633,pi),0,1.528,.017,w,.799,k,l)
  else frameArt(lobby(b,x,23.637,pi),0,1.616,.023,w,.703,k,l)
 }
 swing(q,l,null,sideW,2.238,walnut,brass,-1)
 q.box(0,2.529,.017,1.908,.493,.386,offWhite,M.STUCCO)
 for(let s of pair)q.box(s*.751,1.308,-.011,.326,2.613,.43,offWhite,M.STUCCO)
 for(let x of [493.62,495.802,497.962,499.814])panel(lobby(b,x,23.514,pi),l,'WC')
 panel(lobby(b,489.085,21.694),l,'',0x653523)
 for(let i=0;i<5;i++)frameArt(lobby(b,490.645+i*1.925,21.7),0,1.637,.037,.651,.863,13+i,l)
 for(let i=0;i<3;i++)frameArt(lobby(b,489.072+i*1.345,23.552,pi),0,1.576,.037,.613,.754,4+i,l)
 const at=lobby(b,488.478,22.613,p)
 for(let r of pair)at.box(r*.885,1.397,0,.192,2.768,.207,walnut,M.MAPLE)
 at.box(0,2.54,0,1.691,.37,.199,walnut,M.MAPLE)
 sign(at,0,2.544,.106,1.313,.167,'LOBBY',cream,'Fraunces',555,5)
}
function baluster(f,l,w){
 for(let y of [.059,.856,.923])f.box(0,y,0,w,.033,.054,iron,M.METAL)
 f.box(0,.97,0,w+.061,.061,.082,walnut,M.PLANK)
 const n=Math.ceil(w/.263)
 for(let i=0;i<=n;i++){
  const x=w*(i/n-.5)
  f.box(x,.457,0,.022,.833,.021,iron,M.METAL)
  if(i<n&&l){
   const a=x+w/(2*n)
   f.ring(a,.443,-.017,w/(2*n),.272,.015,iron,M.METAL,14,0,TAU)
   f.ring(a,.444,.017,w/(2*n),.272,.014,iron,M.METAL,14,0,TAU)
   f.disk(a,.445,.023,.052,.097,brass,M.METAL,7)
  }
 }
}
function stair(b,l){
 const f=lobby(b)
 // The mezzanine soffit is low over the corridor. Daylight reaches
 // the treads from the larger room to the west side of the stair.
 f.box(484.449,2.955,22.568,8.258,.374,2.224,walnut,M.PLANK)
 f.box(487.968,1.314,20.828,.511,2.613,1.412,walnut,M.MAPLE)
 f.box(486.182,2.437,20.097,4.634,4.862,.214,offWhite,M.STUCCO)
 f.box(488.436,2.436,20.848,.178,4.851,1.422,shell,M.STUCCO)
 f.box(486.176,4.971,21.895,4.636,.277,3.628,linen,M.STUCCO)
 f.box(481.69,4.972,22.549,4.932,.271,2.112,offWhite,M.STUCCO)
 f.box(484.09,4.042,22.444,8.681,1.826,.191,0xe5d6be,M.STUCCO)
 f.box(486.159,4.112,21.832,4.56,1.988,.172,offWhite,M.STUCCO)
 for(let j=0;j<15;j++){
  const h=.177*(j+1),x=484.077+.251*j
  f.box(x,h*.5,20.805,.25,h,1.295,oak,M.MAPLE)
  f.box(x,h,20.805,.277,.036,1.341,walnut,M.PLANK)
  const tread=lobby(b,x-.131,20.805,p)
  if(l)tread.front(0,h-.074,.005,1.204,.128,0xd0c688,M.SIGN,pattern488())
  if(j===14)continue
  f.pole(x,21.428,h,.868,.016,iron,M.METAL,.019,5)
  if(l)f.sub(x+.13,21.432,pi).ring(0,h+.502,.016,.098,.221,.018,iron,M.METAL,10,0,TAU)
 }
 f.beam([483.992,1.004,21.426],[487.559,3.503,21.426],.069,.073,walnut,M.MAPLE)
 for(let x of [488.319,483.919,480.476]){
  f.box(x,2.491,21.507,.178,4.975,.236,walnut,M.PLANK)
  f.box(x,2.611,21.494,.272,.274,.29,oak,M.MAPLE)
  f.box(x,3.207,21.498,.246,.193,.271,oak,M.MAPLE)
  for(let s of pair){
   f.beam([x,2.315,21.502],[x+s*.52,2.847,21.508],.166,.163,walnut,M.PLANK)
   if(l)f.box(x+s*.28,2.69,21.5,.48,.147,.149,walnut,M.PLANK)
  }
 }
 baluster(lobby(b,482.188,21.473,pi).sub(0,0,0,3.153),l,3.322)
 baluster(lobby(b,480.452,22.575,p).sub(0,0,0,3.153),l,2.109)
 for(let x of [482.713,485.379,487.288])corridorLamp(lobby(b,x,22.576),l,2.713)
 // Newel posts, rail and the low private-stair gate.
 const end=lobby(b,483.909,20.789,p)
 baluster(end,l,1.326)
 for(let s of pair){
  end.box(s*.627,.561,.047,.13,1.091,.134,walnut,M.MAPLE)
  end.ball(s*.627,1.157,.046,.077,brass,M.METAL,.095,.074,8)
 }
 end.box(0,.773,.078,.483,.213,.036,umber,M.METAL)
 sign(end,0,.774,.099,.397,.121,'GUESTS',brass,'Sans',715,4)
}
export function landing(q,l,level,open=false){
 // Matching bronze lift entrances. The active car supplies its own
 // jamb leaves, the old car retains the recessed black pilasters.
 const active=level>0,w=active?1.255:1.161
 for(let s of pair){
  q.box(s*(w/2+.057),1.261,0,.136,2.522,.186,walnut,M.MAPLE)
  q.box(s*(w/2+.023),1.18,.098,.038,2.377,.053,brass,M.METAL)
  if(l){
   q.box(s*(w/2+.107),1.168,.087,.024,2.296,.034,copper,M.METAL)
   q.box(s*(w/2+.066),.145,.073,.146,.277,.118,umber,M.MAPLE)
  }
 }
 q.box(0,2.37,-.052,w+.264,.309,.315,walnut,M.PLANK)
 q.box(0,2.537,-.012,w+.299,.071,.332,umber,M.MAPLE)
 q.box(0,2.238,.119,w+.111,.038,.047,brass,M.METAL)
 q.box(0,2.382,.12,.38,.177,.028,iron,M.METAL)
 sign(q,0,2.378,.137,.227,.112,level===7?'7':'1',wax,'Sans',650,4,true)
 if(!open){
  for(let s of pair){
   const x=s*(w/4-.001)
   q.box(x,1.106,-.013,w/2-.003,2.202,.077,copper,M.METAL)
   if(l)for(let y of [.584,1.622]){
    q.front(x,y,.027,w/2-.143,.919,brass,M.METAL)
    q.front(x,y,.031,w/2-.176,.88,0x935f37,M.METAL)
   }
  }
 }
 q.box(.88,1.202,.018,.117,.376,.083,0x785234,M.METAL)
 for(let s of pair)q.disk(.878,1.212+s*.079,.064,.039,.039,s<0?iron:wax,s<0?M.METAL:M.GLOW,8)
 if(active){
  q.front(0,2.775,.126,1.667,.291,0x342718,M.MAPLE)
  sign(q,0,2.772,.132,1.522,.142,level===7?'L  ·  LOBBY':'7  ·  PRESIDENT’S TERRACE',cream,'Fraunces',664,2)
 }
}
export function movingLanding(b,l,up){
 const q=lobby(b,landingX,liftZ,-p).sub(0,0,0,up?upperY-lowerY:0)
 // Landing transom, a sill and the recessed pockets for the leaves.
 q.box(0,2.746,-.046,2.368,.957,.227,offWhite,M.STUCCO)
 for(let s of pair)q.box(s*.969,1.172,.044,.674,2.352,.123,offWhite,M.STUCCO)
 q.box(0,.002,-.029,1.334,.014,.268,bronzeSill,M.METAL)
 for(let d of [-.129,-.048,.019])q.front(0,.014,d,1.243,.009,iron,M.METAL)
 landing(q,l,up?7:1,true)
}
const bronzeSill=0xb09670
function elevators(b,l){
 const f=lobby(b)
 padded(f,472.493,21.648,5.839,.224,offWhite,4.829,15)
 padded(f,479.09,22.603,2.287,2.178,offWhite)
 f.box(476.713,3.291,22.508,2.869,.522,2.288,offWhite,M.STUCCO)
 f.box(476.646,4.837,22.862,2.68,.427,2.817,linen,M.STUCCO)
 padded(f,476.784,23.792,3.059,.123,offWhite)
 movingLanding(b,l,false)
 landing(lobby(b,480.212,22.642,-p),l,0)
 frameArt(lobby(b,476.674,23.733,pi),0,1.688,.013,.924,1.289,12,l)
 frameArt(lobby(b,479.105,21.5,pi),0,1.627,.037,1.051,.983,9,l)
 corridorLamp(lobby(b,476.676,22.617),l,3.056)
}
function innerFront(b,l){
 const f=lobby(b)
 // Opaque backs above the street transoms. The glazing itself spans
 // the thickness of the returned reveals.
 f.box(474.889,3.749,11.798,10.399,2.201,.199,offWhite,M.STUCCO)
 for(let [x,w]of [[470.061,.332],[475.156,.897],[480.036,.406]]){
  f.box(x,1.627,11.766,w,3.254,.232,offWhite,M.STUCCO)
 }
 f.box(474.78,.245,11.775,10.492,.491,.179,0xceae85,M.STUCCO)
 for(let [x,w]of [[472.235,4.952],[477.784,4.294]]){
  if(x>476.34){
   // Sheer backing under the gold window transfer.
   for(let i=0;i<43;i++){
    const u=x+.058*(i-21)
    f.pole(u,11.765+.009*cos(i*2.2),.433,2.553,.043,tint(linen,.948+.075*sin(i*2.2)),M.FABRIC,.043,6)
   }
  }
  f.pipe([x-w/2,3.319,11.917],[x+w/2,3.319,11.917],.033,brass,M.METAL,.034,8)
  for(let s of pair){
   // Floor-length red damask, ruched cream inner curtains.
   const h=3.251,n=l?10:3
   for(let i=0;i<n;i++){
    const dx=s*(w*.5-.244)+.051*(i-n*.5),z=11.921+.022*sin(i*2)
    f.pole(x+dx,z,.042,h,.048,0x762230,M.FABRIC,.039,7)
   }
   for(let i=0;i<n;i++){
    const u=s*(w*.5-.543)-s*i*.064
    f.pole(x+u,11.791+.026*cos(i*2.1),.439,2.426,.049,tint(linen,.965+.085*sin(i*3)),M.FABRIC,.055,6)
   }
  }
 }
}
export function lobby488(b,l){
 const f=lobby(b)
 paving(f,469.729,11.694,14.324,9.914)
 paving(f,475.186,21.608,13.396,2.185)
 paving(f,488.582,21.653,12.262,1.999)
 ceiling(f,l)
 padded(f,469.766,16.645,.18,9.909,offWhite)
 padded(f,484.054,16.735,.186,6.939,offWhite)
 f.box(469.882,.112,16.665,.099,.202,9.813,walnut,M.MAPLE)
 f.box(483.925,.093,16.716,.091,.209,6.728,walnut,M.MAPLE)
 for(let i=0;i<3;i++)frameArt(lobby(b,483.909,15.473+i*1.367,p),0,1.762,.031,.842,1.173,i+13,l)
 salon(lobby(b,469.871,15.293,-p),l)
 reception(register(b),l)
 vestibule(b,l)
 innerFront(b,l)
 hall(b,l)
 stair(b,l)
 elevators(b,l)
 for(let z of [13.017,17.44])redLamp(lobby(b,472.262,z),l)
 herberts(b,l)
 furnishings488(b,l)
}
