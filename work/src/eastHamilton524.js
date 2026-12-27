// 524 Hamilton. The rentable floor at street level is only a quarter
// of the floor above. The remaining depth is parking, a lane-side
// screen and a pair of separate service and access cores.
import {Frame,unit} from './mesh.js'
import {M,pi,abs,round,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {entry,glazing} from './display.js'
import {chair,hoop} from './props.js'
import {tuft,bush} from './garden.js'
import {grille,letters} from './eastMasonry.js'
import {border,pair} from './eastHomeParts.js'
import {parkKip} from './eastHomeKipling.js'

const h=pi/2,plaster=0xe2ddd2,cream=0xf2eee8,silver=0xb7b8b6
const ledge=0x8e928b,wall=0xb9b8af,steel=0x696e6d,ink=0x2a3436
const ash=0xc5b8a4,oak=0x976446,terra=0xab6745,meranti=0x7f4a37
const paving=0xc8bba9,seat=0x3d4242,cushion=0xaab4ad,turf=0x657338
const soil=0x69482e,amber=0xf8deb3,ground=.16,lower=3.324
const x0=581.706,z0=154.193,S=11.982,D=41.778
const facade=b=>new Frame(b,x0,z0,pi)
const groundfloor=[
 [0,.207],[3.151,.207],[3.151,.471],[8.994,.471],[8.994,3.736],[S,3.736],
 [S,20.329],[5.812,20.329],[5.812,27.876],[0,27.876],[0,18.291],
 [2.923,18.291],[2.923,5.373],[0,5.373]
]
const parking=[
 [1.493,30.734,3,0x353f4e],
 [4.169,30.773,11,0xddd6ca],
 [7.564,38.472,2,0x595645]
]
export const parking524=parking.map(([u,z,k,c],j)=>[x0-u,z0+z,(j===2?-1:1)*h+.008*j,k,c,.146])
export function survey524(data){
 const rec=data.b.find(a=>a[0]===57626)
 if(!rec)return
 rec[2]=14.271
 rec[4]=groundfloor.flatMap(([u,d])=>[x0-u,z0+d])
}
export function height524(x,z){
 if(x<567.654||x>582.219||z<151.409||z>196.321)return null
 if(z>174.471)return .145
 if(z<174.471&&x<568.694&&z>155.731)return .126
 return ground
}
function walls(f,u,U,z,Z,b,t,c,m=M.STUCCO){
 f.box((u+U)*.5,(b+t)*.5,-(z+Z)*.5,U-u,t-b,Z-z,c,m,31)
}
function lanePost(f,u,z,w=.39){
 f.box(u,1.721,-z,w,3.19,w,0xbdbfbb,M.METAL,31)
 f.box(u,.279,-z,w+.033,.298,w+.033,ledge,M.METAL)
}
// Slight blue solar tint in the broad fixed panes. Leave the entrance
// door clear and the office dividers less reflective.
function fixed(q,x,w,b,t,z,density,n,c,thick=.052){
 const Y=(b+t)*.5
 q.front(x,Y,z,w,t-b,round(255*density)<<16,78,[-3,0,-2,1])
 if(!n)return
 for(let j=0;j<=n;j++)q.box(x+(j/n-.5)*w,Y,z+.007,thick,t-b+.012,.104,c,M.METAL)
 for(let a of [b,t])q.box(x,a,z+.007,w+.031,.078,.133,c,M.METAL)
}
function conference(f,l){
 // A wider boardroom, with a clear corner looking out to Lane 59.
 const c=f.sub(8.737,-9.771,0,ground)
 c.box(0,.011,0,5.713,.026,3.872,0x98978b,M.FABRIC)
 c.box(0,.764,0,3.977,.089,1.201,0xb48056,M.PLANK)
 c.box(0,.727,0,3.979,.014,1.206,0x825036,M.PLANK)
 for(let s of pair){
  c.box(1.453*s,.367,0,.106,.709,.89,ink,M.METAL)
  for(let k=0;k<4;k++){
   let u=(k-1.5)*.924
   let t=c.sub(u,.983*s+(k===2&&s===1?.318:0),s>0?pi-.023:.09)
   t.pole(0,0,.086,.414,.033,silver,M.CHROME)
   t.box(0,.51,0,.477,.122,.444,seat,M.FABRIC)
   t.box(0,.796,-.205,.482,.491,.064,seat,M.FABRIC)
   if(l!==2)continue
   for(let j of pair){
    t.box(.246*j,.651,-.06,.034,.204,.044,steel,M.METAL)
    t.box(.246*j,.723,-.028,.044,.044,.232,seat,M.METAL)
    t.box(.159*j,.087,0,.327,.055,.042,silver,M.METAL)
   }
   t.box(0,.086,0,.039,.051,.567,steel,M.METAL)
   t.box(0,.776,-.171,.381,.324,.022,0x505453,M.FABRIC)
   if(k!==1)c.box(u,.817,.364*s,.309,.014,.214,0xe3d5bf,M.PLANK)
  }
 }
 c.box(-3.136,1.563,0,.064,3.059,5.799,wall,M.STUCCO)
 c.box(-3.072,1.761,0,.103,1.115,1.997,ink,M.METAL)
 c.box(-3.014,1.761,0,.031,1.034,1.913,0x344451,M.GLASS)
 for(let s of pair){
  let t=c.sub(0,s*2.937)
  glazing(t,0,6.399,.026,3.078,4,silver,l,0,0,.027,.215)
  if(l)for(let k=-25;k<=25;k++)t.disk(k*.114,1.137,.039,.014,.014,plaster,M.MATTE,6)
 }
 if(!l)return
 for(let s of pair){
  c.pipe([s*1.46,2.616,0],[s*1.46,3.141,0],.009,steel,M.METAL)
  c.box(s*.997,.821,0,.229,.031,.088,ink,M.METAL)
 }
 c.box(0,2.625,0,3.644,.056,.104,steel,M.METAL)
 c.box(0,2.591,0,3.581,.022,.077,0xffefce,M.GLOW)
 c.box(.169,.865,.027,.285,.103,.214,ink,M.METAL)
 c.box(.168,.883,.134,.246,.072,.011,0x4d5e64,M.GLASS)
}
function lobby(f,l){
 const R=rng(524)
 // Street-facing commercial entry. The door in the back service core
 // belongs to a separate lobby. Keep the front corner transparent.
 f.box(7.441,.106,-10.291,9.11,.087,20.31,ash,M.LIMESTONE)
 f.box(7.469,3.274,-10.391,9.069,.073,20.028,0xd8cfbd,M.STUCCO)
 walls(f,0,3.151,.207,5.373,.12,lower,plaster,M.AGGREGATE)
 walls(f,2.994,5.423,3.924,6.633,.12,lower,plaster)
 walls(f,3.047,5.483,6.642,6.768,ground,lower,wall)
 walls(f,2.926,3.174,5.398,20.259,.12,lower,plaster)
 const front=f.sub(0,-.471)
 fixed(front,4.893,3.443,.18,3.239,0,.337)
 entry(front,7.579,-.008,1.86,3.258,silver,l,null,true,2.734,ground,true)
 fixed(front,8.766,.422,.18,3.239,0,.337)
 for(let x of [3.178,6.607,8.557,8.973])front.box(x,1.725,0,.047,3.101,.124,silver,M.METAL)
 for(let y of [.198,3.228])front.box(6.085,y,0,5.83,.072,.147,silver,M.METAL)
 const right=f.sub(8.995,-2.067,-h)
 fixed(right,0,3.279,.181,3.227,0,.291,2,silver,.047)
 const corner=f.sub(10.512,-3.736)
 fixed(corner,0,2.973,.197,3.226,0,.319,2,silver)
 const long=f.sub(S,-12.036,-h)
 fixed(long,0,16.501,.195,3.213,0,.291,12,silver,.049)
 for(let j=0;j<5;j++)lanePost(f,12.239,.942+3.865*j,j===0?.438:.338)
 // Office lobby elevator with flush metal doors, narrow transom and a
 // recessed push plate in the timber return.
 let e=f.sub(4.154,-3.912)
 e.box(0,1.421,.074,1.761,2.662,.11,steel,M.METAL)
 for(let s of pair)e.box(.359*s,1.344,.147,.711,2.365,.058,silver,M.METAL)
 e.box(0,2.625,.147,.422,.119,.065,ink,M.METAL)
 e.box(.965,1.345,.069,.159,.348,.046,steel,M.METAL)
 if(l)for(let y of [1.287,1.403])e.disk(.965,y,.111,.028,.03,amber,M.GLOW,9)
 f.box(7.228,1.743,-6.617,3.927,3.141,.121,0xe4dac5,M.LIMESTONE)
 f.box(6.52,1.815,-6.487,.839,1.183,.098,0x584e41,M.PLANK)
 f.front(6.52,1.815,-6.434,.761,1.101,cream,M.STUCCO)
 for(let j=0;j<9;j++)f.front(6.221+j*.074,1.83+.142*Math.sin(j*1.06),-6.422,.049,.386,R.pick([meranti,0xa16c42,0x5d8192]))
 // The office address is current. Letter sizes on the small directory
 // plate are inferred. No retail tenancy is attributed to this lobby.
 let a=f.sub(4.246,-.374)
 a.box(0,1.666,0,1.238,.227,.031,0x384649,M.METAL)
 sign(a,0,1.677,.019,1.036,.083,'Bain Capital Ventures',plaster,'Sans',539,1)
 if(!l)return
 f.box(7.55,.183,-1.545,2.789,.029,1.689,0x4f5250,M.FABRIC)
 for(let s of pair){
  f.box(6.427+s*1.577,3.204,-2.498,.086,.072,3.971,silver,M.METAL)
  f.box(6.426+s*1.577,3.159,-2.498,.061,.021,3.91,0xfaf1d5,M.GLOW)
 }
 f.box(8.152,.429,-5.464,1.493,.533,.786,0x726756,M.PLANK)
 f.box(8.152,.747,-5.456,1.485,.207,.76,cushion,M.FABRIC)
 f.box(8.152,.947,-5.812,1.558,.597,.22,cushion,M.FABRIC)
 for(let x of [3.355,8.529]){
  f.pole(x,-2.475,.163,.561,.17,0x767260,M.STONE,.213,11)
  for(let i=0;i<5;i++)tuft(f,x,.684,-2.475,.618,R.b(.578,1.234),0x3d5e36,R)
 }
 conference(f,l)
 for(let j=0;j<2;j++){
  let u=6.341+j*3.093
  f.box(u,.911,-16.655,2.682,.084,1.313,ash,M.PLANK)
  for(let s of pair){
   f.box(u+s*1.237,.497,-16.651,.097,.763,1.127,ink,M.METAL)
   chair(f.sub(u+.619*s,-15.727,pi,.149),l,seat,silver)
   f.box(u+s*.514,1.472,-16.649,.827,.535,.061,0x394344,M.METAL)
   f.box(u+s*.514,1.178,-16.661,.089,.461,.047,silver,M.METAL)
  }
 }
 walls(f,3.11,5.13,17.49,20.335,ground,lower,wall)
 walls(f,5.11,12.075,20.227,20.331,ground,lower,plaster)
}


function timber(q,l,w,b,t,seed){
 const N=round((t-b)/.151),r=(t-b)/N
 q.box(0,(b+t)/2,-.117,w,t-b,.223,meranti,M.MATTE)
 if(!l)return
 const R=rng(seed)
 for(let k=0;k<N;k++){
  let y=b+r*(k+.5)
  const c=tint(terra,R.b(.925,1.048))
  if(l===1)q.front(0,y,.004,w,r-.012,c,M.MATTE)
  else{
   // The horizontal boards actually wrap around the cantilever. Butt
   // joints move from course to course. The bottom one casts a reveal.
   let a=-w*.5
   while(a<w*.5-.024){
    let m=a===-w*.5?R.b(1.05,3.64):R.b(3.197,4.351)
    const end=w*.5-a-m<.85?w*.5:a+m
    q.box((end+a)/2,y,.007,end-a-.004,r-.009,.028,tint(c,R.b(.969,1.039)),M.MATTE,17)
    a=end
   }
  }
 }
 for(let y of [b+.021,t-.024])q.box(0,y,-.021,w+.043,.049,.112,0x714332,M.METAL)
}
function picture(q,l,w,n,seed){
 const R=rng(seed),pitch=w/n
 let sill=5.303,top=7.754
 timber(q,l,w,lower,sill,seed)
 timber(q,l,w,top,9.531,seed*3)
 q.box(0,9.564,-.103,w+.04,.076,.261,steel,M.METAL)
 q.box(0,5.293,-.027,w+.051,.062,.212,silver,M.METAL)
 q.box(0,7.771,-.031,w+.02,.063,.18,steel,M.METAL)
 const frame=q.sub(0,-.076)
 if(!l){
  frame.front(0,6.539,.007,w,2.469,0x73888a,M.WINDOW,[0,0,1,1])
  return
 }
 fixed(frame,0,w,sill,top,0,.378,n,0x939996,.061)
 for(let i=0;i<n;i++){
  let u=(i+.5)*pitch-w/2,d=R.pick([.108,.136,.227,.547,.986,1.924,2.279])
  if(seed===524&&i===3)d=1.788
  let f=frame.sub(u,0)
  f.box(0,top-.042,-.149,pitch-.027,.094,.135,silver,M.METAL)
  if(d>.141){
   f.front(0,top-d/2-.03,-.155,pitch-.058,d,tint(0xd3d5c5,R.b(.833,1.064)),M.FABRIC)
   f.box(0,top-d-.024,-.156,pitch-.075,.022,.028,silver,M.METAL)
  }
  if(i%5===4)f.box(-pitch*.47,6.56,-.314,.161,2.431,.494,plaster,M.STUCCO)
 }
}
function ribbon(q,l,w,n,b,t,c=0x687d83){
 const H=t-b,y=(b+t)*.5
 q.box(0,y,.039,w+.192,H+.176,.074,ink,M.METAL,29)
 q.front(0,y,.093,w,H,c,M.WINDOW,[0,0,1,1])
 if(!l)return
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),y,.113,.062,H,.069,steel,M.METAL,29)
 for(let Y of [b,t])q.box(0,Y,.115,w+.119,.063,.119,steel,M.METAL)
}
function terrace(f,l){
 // The third floor sits well back from Hamilton. Its main roof falls
 // about 70cm southward from the short terrace above the front glass.
 const a=3.731,X=12.476,Z=6.295,z=40.461,Y=12.967,y=12.238
 walls(f,a,X,Z,z,8.651,11.876,plaster)
 f.b.quad(f.p(a,Y,-Z),f.p(X,Y,-Z),f.p(X,y,-z),f.p(a,y,-z),0xd8d7ce,M.ROOF,unit(f.v*(Y-y),z-Z,-f.u*(Y-y)))
 const top=v=>Y-(v-Z)*(Y-y)/(z-Z)
 for(let x of [a,X]){
  const N=(x===a?-1:1)
  f.b.quad(f.p(x,11.85,-Z),f.p(x,Y,-Z),f.p(x,y,-z),f.p(x,11.85,-z),plaster,M.STUCCO,[N*f.u,0,N*f.v])
  f.beam([x,Y,-Z],[x,y,-z],.103,.111,ledge,M.METAL)
 }
 f.box(8.084,12.414,-Z,8.724,1.121,.062,plaster,M.STUCCO)
 f.box(8.089,12.013,-z,8.725,.446,.066,plaster,M.STUCCO)
 f.box(8.096,Y,-Z,8.864,.103,.152,ledge,M.METAL)
 f.box(8.099,y+.166,-z,8.859,.36,.176,wall,M.AGGREGATE)
 ribbon(f.sub(8.224,-Z+.026),l,7.918,7,8.791,11.781)
 ribbon(f.sub(8.145,-z-.045,pi),l,7.617,6,8.856,11.467)
 for(let [v,w,n] of [[8.981,3.567,3],[16.233,6.425,5],[23.438,5.228,4],[30.199,4.723,5],[36.899,3.961,3]]){
  ribbon(f.sub(X,-v,-h),l,w,n,9.106,11.312)
  if(v<15)ribbon(f.sub(a,-v,h),l,w,n,9.147,11.306)
 }
 // Rooftop mechanical equipment has an asymmetric screen, with a much
 // higher rectangle over the stair in the middle.
 walls(f,.018,4.561,16.241,22.886,8.84,12.091,plaster)
 walls(f,.102,5.701,23.026,31.142,11.716,13.667,0xb6b4ac,M.METAL)
 f.flat(2.91,13.682,-27.078,5.372,7.682,0x827d75,M.ROOF)
 for(let j=0;j<3;j++){
  const u=1.041+j*1.756
  f.box(u,13.867,-28.731,1.385,.761,1.631,0xc7c6bd,M.METAL)
  if(l){
   f.pole(u,-28.731,14.248,.041,.511,steel,M.METAL,.522,13)
   f.pole(u,-28.731,14.291,.018,.398,ink,M.METAL,.421,13)
   for(let n=-4;n<=4;n++)f.box(u+n*.088,14.317,-28.731,.019,.022,.693,ledge,M.METAL)
  }
 }
 walls(f,.037,3.907,31.29,36.615,8.848,12.388,plaster)
 f.box(1.957,12.927,-35.49,3.178,1.173,2.147,wall,M.METAL)
 if(!l)return
 for(let t of [0,1,2,3]){
  const v=7.733+t*8.141
  f.box(8.099,top(v)+.034,-v,8.841,.062,.114,0xb8b4ab,M.METAL)
 }
 const R=rng(524771)
 for(let u of [4.079,12.147]){
  f.box(u,8.889,-2.029,.563,.481,2.147,0x8a7c6b,M.AGGREGATE)
  f.flat(u,9.141,-2.029,.451,2.005,soil,M.SOIL)
  for(let i=0;i<5;i++)bush(f,u,9.124,-1.235-.416*i,.344,R.b(.441,.846),0x627334,R,l)
 }
 const t=f.sub(9.272,-3.928,0,8.743)
 t.pole(0,0,0,.663,.047,silver,M.METAL)
 t.pole(0,0,.667,.064,.488,ash,M.PLANK,.488,18)
 for(let s of pair)chair(t.sub(s*.793,0,h*s+.281),l,oak,ink)
}
function upstairs(f,l){
 // Thin metal drip between the horizontal wood siding and narrow
 // silver window wall. The return follows the lane for 22 metres.
 const U=13.289,A=3.64,F=.02,stop=22.166
 walls(f,.018,3.624,-.179,5.346,3.318,11.089,plaster,M.AGGREGATE)
 f.box(1.818,11.099,-2.587,3.643,.09,5.691,ledge,M.METAL)
 f.box(1.818,3.259,-2.578,3.621,.14,5.537,0x918e89,M.AGGREGATE)
 f.box(8.454,3.545,-11.076,9.684,.459,22.134,terra,M.PLANK)
 f.box(8.491,5.022,-11.071,9.596,.561,22.041,ash,M.STUCCO)
 f.box(8.474,8.131,-11.104,9.613,1.06,22.075,plaster,M.STUCCO)
 f.flat(8.462,8.675,-11.077,9.383,21.715,0xb8b3a4,M.AGGREGATE)
 picture(f.sub((A+U)/2,F),l,U-A,10,524)
 picture(f.sub(U,-stop/2,-h),l,stop,22,107)
 // The upper office is visible through the glass on two sides.
 // A long table and suspended lines of light show behind the blinds.
 f.box(3.752,6.409,-11.209,.169,3.381,22.318,wall,M.STUCCO)
 f.box(8.311,6.438,-21.933,9.57,3.273,.215,wall,M.STUCCO)
 if(l){
  for(let j=0;j<4;j++){
   let v=3.501+4.565*j
   f.box(8.977,7.417,-v,6.124,.063,.106,steel,M.METAL)
   f.box(8.977,7.378,-v,6.113,.018,.092,0xffedc9,M.GLOW)
   for(let x of [6.287,11.611])f.pole(x,-v,7.409,.434,.011,steel,M.METAL)
   f.box(8.867,5.517,-v,4.281,.083,1.612,ash,M.PLANK)
   for(let s of pair){
    f.box(8.867+s*1.753,5.199,-v,.083,.667,1.325,ink,M.METAL)
    f.box(8.867+s*2.538,5.547,-v,.107,1.217,.639,seat,M.FABRIC)
   }
  }
  for(let i=0;i<3;i++)f.pole(12.281,-(4.817+7.781*i),5.269,2.503,.172,plaster,M.AGGREGATE)
 }
 walls(f,0,3.75,17.986,stop,lower,8.925,plaster,M.AGGREGATE)
 walls(f,.104,12.563,stop,D,lower,8.911,plaster,M.AGGREGATE)
 const lane=f.sub(12.564,-31.737,-h)
 ribbon(lane,l,14.61,13,4.876,7.708)
 ribbon(f.sub(.098,-24.473,h),l,8.581,7,4.839,7.715)
 ribbon(f.sub(.098,-34.416,h),l,5.283,4,4.921,7.717)
 ribbon(f.sub(6.084,-D,pi),l,9.436,8,4.969,7.721)
 // East return wall faces the small planted court behind the stair.
 ribbon(f.sub(3.621,-11.629,h),l,10.491,9,4.817,7.647)
 if(l)for(let k=0;k<5;k++)lane.front(-8.634+4.307*k,5.971,.006,.012,5.331,0xa79e92)
 terrace(f,l)
}


function service(f,l){
 const R=rng(254)
 // The covered drive is open to Lane 59 in the long gap between two
 // screen walls. Back-of-house doors on the opposite wall lead to the
 // private lift and the stairs. The small room at the rear is a bin bay.
 walls(f,0,5.813,18.291,27.876,.106,lower,wall,M.AGGREGATE)
 walls(f,.018,3.215,37.43,D,.134,lower,plaster)
 walls(f,.023,.197,27.869,37.531,.143,lower,wall)
 walls(f,.168,5.762,34.116,34.264,.143,lower,wall)
 walls(f,11.188,11.492,22.478,28.422,.119,lower,plaster)
 walls(f,11.241,11.543,38.413,41.756,.129,lower,plaster)
 f.box(6.333,3.271,-31.323,12.289,.15,20.62,0xb5ac9b,M.STUCCO)
 f.box(6.911,3.214,-21.687,12.72,.179,2.623,ash,M.STUCCO)
 f.box(7.123,.099,-31.231,13.719,.089,20.56,0x999890,M.CONCRETE)
 f.flat(6.857,.145,-31.188,14.273,20.839,0x97938a,M.AGGREGATE)
 for(let [z,u,w]of [[22.603,5.821,1.178],[26.68,5.821,1.079],[38.527,3.221,1.444],[40.633,3.221,1.466]]){
  let t=f.sub(u,-z,-h)
  t.box(0,1.339,.018,w,2.42,.092,steel,M.METAL)
  t.front(0,1.358,.079,w-.146,2.257,z<30?0x8e8f85:0x736d64,M.METAL)
  if(z<30){
   t.front(0,1.636,.092,w-.217,1.482,0x687676,M.WINDOW,[0,0,1,1])
   t.box(0,2.581,.073,w+.033,.069,.126,silver,M.METAL)
  }else grille(t,0,.528,.093,w-.404,.39,steel,l)
  t.box(w*.38,1.143,.099,.095,.264,.041,0x959285,M.METAL)
  t.box(w*.38-.062,1.18,.149,.177,.029,.042,silver,M.CHROME)
 }
 const stop=5.796
 for(let i=0;i<3;i++){
  f.flat(.261+i*2.741,.151,-30.757,.075,5.29,0xe4dfcd,M.WHITELINE)
  f.flat(stop+.138+i*2.63,.151,-38.619,.076,5.173,0xdfddcb,M.WHITELINE)
 }
 for(let j=0;j<2;j++){
  let u=1.569+j*2.747
  f.box(u,.225,-28.37,1.646,.167,.161,ash,M.AGGREGATE)
  f.box(7.272+j*2.64,.225,-40.84,1.652,.167,.161,ash,M.AGGREGATE)
 }
 if(!l)return
 for(let q of [f.sub(11.347,-25.503,-h),f.sub(11.395,-40.143,-h)]){
  let w=q.z>192?3.325:5.897
  q.box(0,1.432,.174,w,2.094,.083,meranti,M.MATTE)
  for(let j=0;j<15;j++)q.box(0,.443+j*.142,.233,w+.006,.108,.039,tint(oak,R.b(.728,.95)),M.MATTE,17)
  q.box(0,2.534,.167,w+.036,.056,.213,steel,M.METAL)
 }
 for(let z of [21.188,25.719,29.822,33.801,37.775,40.445]){
  if(z>22)f.box(6.317,3.042,-z,12.324,.409,.249,0xa7a49e,M.AGGREGATE)
  for(let x of [3.169,8.581]){
   if(z<28&&x<5)continue
   f.box(x,3.068,-z+.47,1.642,.104,.176,steel,M.METAL)
   f.box(x,3.007,-z+.47,1.617,.036,.136,0xefdfbc,M.GLOW)
  }
 }
 f.pipe([9.191,2.754,-21.664],[9.191,2.754,-41.619],.036,0x965243,M.METAL)
 for(let j=0;j<9;j++){
  let z=21.774+2.378*j
  f.pole(9.191,-z,2.74,.434,.015,steel,M.METAL)
  f.pole(9.191,-z,2.656,.096,.015,0x824337,M.METAL,.026)
  f.pole(9.191,-z,2.631,.019,.046,steel,M.METAL)
 }
 f.box(5.83,1.331,-24.53,.176,1.013,.735,steel,M.METAL)
 for(let j of [-1,0,1])f.pole(5.829,-24.526+j*.227,1.825,1.366,.043,silver,M.METAL)
 f.box(11.037,.36,-29.039,.171,.455,.171,0xca971c,M.METAL)
}
function outside(f,l){
 // A long reddish planter fronts the dark low wall. The two hoops stand
 // just beyond the address tablet. Light bronze channels catch the sun.
 const R=rng(2524)
 f.flat(7.013,ground,-9.201,14.687,23.983,paving,M.AGGREGATE)
 f.flat(8.257,.166,1.269,10.022,2.983,0xcabcaa,M.LIMESTONE)
 f.flat(-.134,.152,-10.43,.771,23.143,wall,M.CONCRETE)
 f.box(3.414,.452,1.235,7.148,.641,1.531,0xaa755e,M.SPLITFACE)
 f.box(3.417,.798,1.247,7.168,.057,1.572,0xb88874,M.AGGREGATE)
 f.box(3.716,.514,.42,7.482,.741,.253,0x495758,M.METAL)
 f.box(6.992,.574,.928,1.756,.847,.583,0x405052,M.METAL)
 f.box(6.995,1.007,.931,1.782,.044,.627,0x677278,M.METAL)
 f.box(.977,.621,1.155,2.001,.779,.976,0x526365,M.METAL)
 f.box(.982,1.019,1.155,2.036,.047,.993,0x687879,M.METAL)
 f.flat(3.331,.837,1.239,6.791,1.267,soil,M.SOIL)
 letters(f,7.353,.811,1.269,.637,.265,'524',cream,'Sans',559,4)
 f.box(13.111,.232,-11.884,.638,.171,19.687,0xaf9b7e,M.AGGREGATE)
 f.flat(13.111,.323,-11.884,.544,19.62,soil,M.SOIL)
 if(l){
  for(let j=0;j<=5;j++)f.flat(8.658,.171,2.697-j*.548,9.136,.009,0x988672)
  for(let j=0;j<=6;j++)f.flat(3.944+j*1.471,.172,1.298,.01,2.847,0xab9989)
  for(let j=0;j<3;j++)f.front(3.424,.278+j*.192,2.009,7.087,.012,0x866959)
  for(let i=0;i<11;i++)for(let j=0;j<3;j++){
   let u=.093+i*.594+(j%2)*.301
   f.front(u,.366+j*.191,2.013,.008,.182,0x96705d)
  }
  for(let i=0;i<14;i++)bush(f,1.994+i*.296,.819,1.336,.269,R.b(.196,.339),R.pick([turf,0x596d35,0x62773e]),R,l)
  for(let i=0;i<7;i++)tuft(f,.444+.213*i,.87,1.786,.394,R.b(.18,.353),0x656c34,R)
  for(let i=0;i<48;i++){
   let z=-2.39-i*.402
   bush(f,13.103,.298,z,.317,R.b(.36,.566),R.pick([0x6a783c,turf,0x67783f,0x536d32]),R,l)
  }
  for(let u of [8.369,9.092]){
   const a=f.sub(u,1.473,-.36,.145)
   hoop(a,l)
   for(let s of pair)a.pole(.331*s,0,.006,.028,.094,silver,M.METAL,.084,12)
  }
  let b=f.sub(1.468,1.657)
  b.box(0,.849,.072,.424,.162,.019,0x904538,M.METAL)
  for(let i of [-1,0,1])b.pipe([i*.133,.712,.121],[i*.133,.712,.291],.046,0x8b613d,M.METAL)
 }
 // Narrow court between the two stair towers on the east. Fence,
 // gate and planting are visible from the next driveway.
 let a=f.sub(0,-11.79,h)
 a.box(0,1.008,0,12.74,1.796,.087,0x49352b,M.PLANK)
 a.box(0,1.921,.012,12.812,.058,.158,steel,M.METAL)
 for(let j=-3;j<=3;j++)a.box(j*2.041,1.014,.064,.073,1.863,.084,steel,M.METAL)
 if(l){
  for(let j=0;j<13;j++)a.box(0,.234+j*.129,.069,12.802,.103,.054,tint(oak,R.b(.722,.953)),M.MATTE,17)
  border(a.sub(.044,-.639),l,12.287,1.062,2.371,0x566536,0,4524)
  a.box(2.967,1.089,.129,1.02,1.568,.056,0x695849,M.PLANK)
  a.box(3.299,1.04,.213,.071,.212,.083,steel,M.CHROME)
 }
}
export function hayes524(b,rec,l,g){
 const f=facade(b)
 if(g){
  g.rect(f,3.414,1.217,7.161,1.596)
  g.rect(f,6.997,.933,1.751,.612)
  for(let u of [8.369,9.092])g.rect(f.sub(u,1.473,-.36),0,0,.713,.058,.034)
  g.rect(f,13.111,-11.884,.617,19.623)
  for(let j=0;j<5;j++)g.rect(f,12.239,-.942-3.865*j,.368,.373)
  g.rect(f,.009,-11.79,.247,12.814)
  g.rect(f,1.616,-39.607,3.207,D-37.426)
  g.rect(f,.111,-32.688,.187,9.651)
  g.rect(f,2.877,-34.193,5.704,.174)
  g.rect(f,11.328,-25.461,.504,5.941)
  g.rect(f,11.393,-40.089,.501,3.34)
  g.rect(f,11.04,-29.039,.183,.188)
  for(let car of parking524)parkKip(g,car)
  return
 }
 lobby(f,l)
 service(f,l)
 upstairs(f,l)
 outside(f,l)
}
