// The Emerson edge, north to south. The two garages look onto the
// street. The entrances are tucked inside the shingled court at 1235
// and under a pediment on the campus side of the Lockey House.
import {Frame,segment,inside} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {ridge,both,glass,bronze,forest,pulls} from './castillejaTrim.js'
import {hedge} from './castillejaDrive.js'
import {band,curve,paint} from './macArthurPaving.js'
import {bush,tuft,greens} from './garden.js'
import {sign} from './atlas.js'

const A=pi/2,plaster=0xe0d6c4,white=0xece4d5,ivory=0xd9cdb8
const cedar=0xaa6b3e,tobacco=0x814a30,milk=0xd9d0c0,slate=0x5c554e
const post=0x694130,gravel=0xb0a48a,stone=0xb6ae9f,clay=0xb56e54
const apron=.146,brick=.151,stoop=.774,px=26.926,pz=1105.933,landing=2.201,tread=.374
const start=pz+landing
const path=curve([25.912,1109.782],[25.909,1116.479],[31.416,1111.872],[31.416,1118.371],20)
path.push([31.416,1124.793])
const brickPath=band(path,-2.016).flat().map(Math.fround)
const threshold=[24.376,1109.586,24.376,1110.466,29.463,1110.466,29.463,1109.586]
const lanes=[
 [[9.217,1074.056],[13.717,1074.052],[15.174,1073.915],[15.168,1079.717],
  [22.468,1079.717],[23.173,1079.155],[25.431,1079.155],[25.412,1082.745],
  [23.253,1082.745],[22.514,1081.219],[14.988,1081.219],[14.989,1080.437],[9.217,1080.439]],
 [[9.214,1099.949],[15.811,1099.678],[15.811,1105.247],[9.214,1105.374]]
].map(p=>p.flat())
export function houseFloor(x,z){
 if(x<9.214||x>42||z<1073||z>1124.793)return null
 if(x>=px-2.512&&x<=px+2.512&&z>=pz&&z<start+4*tread)
  return stoop-Math.max(0,Math.floor((z-start)/tread))*(stoop-brick)/4
 if(inside(x,z,threshold))return brick+.002
 if(inside(x,z,brickPath))return brick
 for(const p of lanes)if(inside(x,z,p))return apron
 if(z>1109.67&&z<1123.228&&x>11.9465&&x<35.0775)return .121
 if(z>1081.3175&&z<1087.3525&&x>15.5555&&x<26.0325)return .127
 return null
}

function window(q,l,x,y,w,h,n=0,c=white,blind=false){
 const p=q.sub(x,0,0,y),sill=h*.588
 p.front(0,h*.5,.028,w,h,c,M.PLANK)
 p.front(0,h*.5,.052,w-.128,h-.129,blind?0x99958b:glass,blind?M.BLINDS:M.WINDOW)
 if(!l)return
 p.box(0,sill,.073,w-.108,.054,.055,c,M.PLANK,49)
 p.box(0,h-.022,.048,w+.046,.092,.114,c,M.PLANK,27)
 p.box(0,.032,.085,w+.109,.079,.168,c,M.PLANK)
 for(const s of both)p.box(s*(w*.5-.035),h*.5,.057,.081,h,.093,c,M.PLANK,13)
 if(l===2)for(let i=1;i<n;i++)p.front((w-.126)*(i/n-.5),(sill+h-.051)*.5,.079,.031,h-sill-.038,c,M.PLANK)
}

function lantern(f,l){
 f.box(0,0,.093,.151,.267,.179,forest,M.METAL)
 if(!l)return
 f.box(0,-.047,.175,.175,.208,.137,0xffdfae,M.GLOW)
 f.pole(0,.165,.064,.09,.152,bronze,M.METAL,.036,4)
 f.box(0,-.166,.172,.184,.036,.151,forest,M.METAL)
 for(const s of both)f.box(.078*s,-.057,.238,.019,.197,.023,forest,M.METAL,15)
}

// Four sections with a recessed panel inside each. Only the pale
// Lockey door has divided panes across its upper section.
function overhead(q,l,w,lights,trim){
 const h=2.192,face=lights?white:0xe7dcca,inner=lights?0xd9d0c5:0xd8cbbb
 q.front(0,1.23,.018,w+.198,h+.137,0x4a3c37,M.STUCCO)
 q.front(0,1.238,.046,w,h,face,M.METAL)
 for(const s of both){
  q.box(s*(w*.5+.073),1.229,.113,.094,h+.048,.201,trim,M.PLANK,29)
  lantern(q.sub(s*(w*.5+.342),.012,0,1.994),l)
 }
 q.box(0,2.397,.134,w+.264,.112,.234,trim,M.PLANK,61)
 if(!l)return
 for(let i=0;i<4;i++){
  const y=.145+h*(i+.5)/4
  if(i)q.front(0,y-h/8,.054,w,.019,0x8f8474,M.MATTE)
  for(let j=0;j<4;j++){
   const x=(w-.062)*(j-1.5)*.25
   if(i===3&&lights){
    for(let k=0;k<4;k++)for(let t of both)
     q.front(x+(k-1.5)*w*.056,y+t*.091,.068,w*.049,.145,glass,M.GLASS)
   }else{
    q.front(x,y,.061,w/4-.091,.421,inner,M.METAL)
    if(l===2){
     q.box(x,y,.074,w/4-.162,.331,.041,face,M.METAL,61)
     q.front(x,y-.004,.102,w/4-.207,.278,lights?0xece4d8:0xe3d8c7,M.METAL)
    }
   }
  }
 }
}
function boardFence(f,l,g,x,z,X,Z,h){
 if(g){g.wall(x,z,X,Z,.076);return}
 const q=segment(f.b,x,z,X,Z),n=Math.ceil(q.len/2.026)
 q.box(0,h/2+.087,0,q.len,h,.077,tobacco,M.VERTICAL_SIDING,15)
 q.box(0,h+.105,0,q.len+.044,.063,.121,post,M.PLANK,31)
 for(let j=0;j<=n;j++){
  const u=q.len*(j/n-.5)
  q.box(u,(h+.244)/2,0,.138,h+.129,.138,post,M.PLANK,31)
  if(l)q.box(u,h+.217,0,.174,.066,.165,0x986041,M.PLANK,31)
  if(j<n&&l===2)for(let i=1;i<4;i++)
   q.box(u+q.len*i/(4*n),h/2+.085,0,.028,h,.094,post,M.PLANK,15)
 }
 if(l)for(const t of [.349,h-.162])q.box(0,t,.059,q.len,.089,.044,post,M.PLANK,61)
}

const loft=[
 [24.493,1072.185,32.782,1079.817],
 [25.483,1079.817,32.782,1082.349],
 [24.509,1082.349,32.782,1085.047]
]
function shingledCourt(f,l,g){
 const x=15.114,X=24.51,z=1073.508,Z=1080.013
 const roof={over:.406,verge:.428,color:slate,paint:milk,finish:cedar,
  wall:M.SHAKE,soffit:0xb6ab93,thickness:.121}
 if(g){
  g.rect(f,(x+X)/2,(z+Z)/2,X-x,Z-z)
  for(const [u,v,U,V]of loft)g.rect(f,(u+U)/2,(v+V)/2,U-u,V-v)
  return
 }
 const garage=f.sub((x+X)/2,(z+Z)/2,A),width=Z-z,depth=X-x
 garage.box(0,1.326,0,width,2.526,depth,cedar,M.SHAKE,15)
 ridge(garage,l,width,depth,2.589,4.764,{...roof,ends:1})
 const street=garage.sub(0,depth*.5)
 overhead(street,l,4.847,false,ivory)
 street.box(2.809,1.673,.099,.447,.177,.124,post,M.PLANK)
 if(l)sign(street,2.809,1.675,.166,.397,.134,'1235',white,'Serif',630,1)
 if(l===2){
  const hose=street.sub(-2.931,.174)
  for(let i=0;i<3;i++)hose.ring(0,.493,.052*i,.198+.012*i,.248,.023,0x3a5543,M.FABRIC,18,0,Math.PI*2)
  hose.pipe([-.212,.374,.099],[-.259,.138,.351],.02,forest,M.FABRIC)
  street.box(-2.916,.732,.157,.081,.2,.162,bronze,M.METAL)
 }
 const u=28.638,v=1078.616
 const main=f.sub(u,v)
 for(const [U,V,W,T]of loft)f.box((U+W)*.5,1.296,(V+T)*.5,W-U,2.477,T-V,cedar,M.SHAKE,15)
 main.box(0,3.835,0,8.31,2.624,12.889,0xa6653d,M.SHAKE,15)
 ridge(main,l,8.31,12.889,5.147,7.031,roof)
 const cross=f.sub(25.479,1077.147,A)
 cross.box(0,3.881,0,3.51,2.552,4.501,cedar,M.SHAKE,15)
 ridge(cross,l,3.51,4.501,5.157,6.302,{...roof,verge:.243,over:.294,ends:1})
 window(cross.sub(0,2.258),l,-.159,3.453,.802,1.549,0,ivory)
 const court=f.sub(24.473,1081.055,A)
 window(court,l,-1.391,3.076,1.064,1.723,0,ivory,true)
 window(court,l,.863,3.102,1.102,1.71,0,ivory)
 const bow=court.sub(2.594,0)
 bow.box(0,1.521,.169,1.834,1.209,.419,cedar,M.SHAKE,61)
 bow.front(0,1.533,.384,1.65,1.038,glass,M.GLASS)
 bow.box(0,.961,.245,1.951,.09,.379,tobacco,M.PLANK)
 const doors=court.sub(0,-.994)
 doors.front(0,1.292,.071,2.339,2.284,forest,M.PLANK)
 for(const s of both){
  const x=s*.568
  doors.box(x,1.299,.089,1.091,2.232,.088,ivory,M.PLANK)
  if(l)for(let i=-1;i<=1;i++)for(let j=0;j<5;j++)
   doors.front(x+.315*i,.446+j*.384,.143,.278,.341,glass,M.GLASS)
  else doors.front(x,1.271,.143,.923,1.949,glass,M.GLASS)
 }
 pulls(doors,0,1.278,.176,l)
 doors.box(0,2.537,.499,2.544,.104,1.173,milk,M.PLANK)
 for(const s of both){
  const end=main.sub(.021,s*6.454,s>0?0:pi)
  for(const i of [-2.791,-1.317,1.383,2.722]){
   window(end,l,i,.904,1.148,1.261,0,ivory,s===1&&i<0)
   window(end,l,i,3.546,1.052,1.392,0,ivory)
  }
  for(const j of both){
   end.box(4.081*j,2.658,.046,.09,5.02,.089,ivory,M.PLANK,13)
   if(l)end.pole(j*4.134,.143,.129,4.91,.044,ivory,M.METAL,.044,6)
  }
 }
 const back=main.sub(4.161,0,-A)
 for(let j=-2;j<=2;j++){
  window(back,l,2.527*j,.841,1.472,1.358,0,ivory,j%2===0)
  window(back,l,2.527*j,3.414,1.152,1.432,0,ivory,j===1)
 }
}
function northGarden(f,l,g){
 boardFence(f,l,g,14.913,1069.363,14.913,1073.562,1.736)
 boardFence(f,l,g,14.913,1069.363,41.245,1069.363,1.782)
 boardFence(f,l,g,14.913,1079.912,14.913,1080.026,1.825)
 boardFence(f,l,g,14.913,1081.361,14.913,1087.366,1.825)
 boardFence(f,l,g,14.913,1087.366,41.347,1087.366,1.754)
 boardFence(f,l,g,41.281,1069.363,41.281,1096.836,1.837)
 hedge(f,l,g,13.588,1081.832,13.588,1086.378,1.124,131)
 hedge(f,l,g,13.297,1070.238,13.297,1073.552,1.298,3381)
 if(g){
  g.drives.push({id:50490,f:f.sub(9.223,1076.978,A),drive:[0,0,5.411],ds:3.91})
  g.wall(15.157,1080.001,16.395,1080.001,.056)
  return
 }
 f.b.poly([lanes[0]],apron,stone,M.CONCRETE)
 f.flat(20.794,.127,1084.335,10.477,6.035,0x8a6347,M.SOIL)
 boardFence(f,l,null,15.157,1080.001,16.395,1080.001,1.785)
 for(const z of [1076.951,1079.847])paint(f.b,[[9.311,z],[15.078,z]],gravel,.022,apron+.003,M.MATTE)
 const R=rng(38142)
 for(const u of [18.018,19.477,21.073]){
  const q=f.sub(u,1080.31)
  bush(q,0,.132,.091,.418,R.b(.645,1.387),R.pick(greens),R,l)
  if(l)for(let j=0;j<3;j++)q.pole(.243*(j-1),.064,.14,1.481,.019,bronze,M.IRON,.017,5)
 }
 for(let i=0;i<5;i++)tuft(f,16.891+R.b(-1.31,2.27),.126,1085.889,R.b(.537,.842),.434,0x8e8c57,R)
}
export function emerson1235(b,_,l){
 const f=new Frame(b)
 shingledCourt(f,l,null)
 northGarden(f,l,null)
}
export function northWalls(g){
 const f=new Frame(null)
 shingledCourt(f,0,g)
 northGarden(f,0,g)
}

// A low hipped roof with a horizontal fascia, cut rafters and the
// narrow diagonal caps visible above the older plaster walls.
function hip(q,l,w,d,h,peak,o=.479,interior=null){
 const W=w/2+o,D=d/2+o,y=h+.078
 const cut=Math.min(W,D)*.967
 q.box(0,h-.025,0,2*W,.152,2*D,white,M.PLANK,47)
 for(const s of both){
  const t=q.sub(0,s*D,s>0?0:pi)
  const r=q.sub(s*W,0,-s*A)
  const edge=(f,len,depth,reach)=>{
   const a=[-len,y,0],b=[len,y,0],c=[reach,peak,-depth],d=[-reach,peak,-depth]
   q.b.quad(f.p(...a),f.p(...b),f.p(...c),f.p(...d),0x6e655d,M.ROOF)
   f.box(0,h+.015,0,len*2+.033,.151,.121,white,M.PLANK,63)
   if(l){
    f.beam(b,c,.092,.107,0x756b62,M.ROOF)
    f.box(0,h+.036,.066,len*2+.044,.069,.078,0xb5b0a3,M.METAL,29)
    if(l===2){
     const n=Math.floor((len-o)*2/.648)
     for(let i=0;i<=n;i++){
      const x=(i/n-.5)*(2*len-2*o)
      // The two hips meet above the porch. Only the exposed ends
      // need tails along their common eave.
      const [u,,v]=f.p(x,0,-o*.5)
      if(!interior||!interior(u,v))f.box(x,h-.134,-o*.5,.087,.116,o+.019,ivory,M.PLANK,45)
     }
    }
   }
  }
  edge(t,W,cut,W-cut)
  edge(r,D,cut,D-cut)
 }
 if(l)q.box(0,peak-.009,0,2*(W-cut)+.025,.087,2*(D-cut)+.025,0x73695f,M.ROOF,31)
}

const shell=[
 [27.875,1094.793,36.695,pz,5.592],
 [24.314,1100.475,27.875,pz,5.606],
 [29.019,pz,36.625,1107.855,3.34],
 [15.366,1099.121,22.905,1105.612,2.557],
 [22.905,1100.607,24.314,1105.166,2.935]
]
function lockeyBody(f,l,g){
 for(const [x,z,X,Z,h]of shell){
  const u=(x+X)*.5,v=(z+Z)*.5
  if(g){g.rect(f,u,v,X-x,Z-z);continue}
  f.box(u,(h+.036)*.5,v,X-x,h-.036,Z-z,plaster,M.STUCCO,15)
  f.box(u,.231,v,X-x+.028,.315,Z-z+.027,0xb4aa97,M.CONCRETE,31)
 }
 if(g)return
 const main=f.sub(32.285,1100.365)
 hip(main,l,8.82,11.14,5.519,7.721,.663,(x,z)=>x<27.79&&z>1100.06)
 hip(f.sub(28.087,1103.216),l,7.513,5.472,5.55,6.664,.447,x=>x>27.528)
 hip(f.sub(32.803,1106.516),l,7.606,2.678,3.289,4.034,.42)
 hip(f.sub(19.136,1102.364),l,7.539,6.491,2.584,3.806,.373)
 hip(f.sub(23.733,1102.866),l,2.215,4.562,2.884,3.485,.278)
 const east=f.sub(36.707,1100.413,-A)
 for(let i=-1;i<=1;i++){
  window(east,l,i*3.244,3.879,1.409,1.363,3)
  if(i!==-1)window(east,l,i*3.244,1.251,1.771,1.552,4,white,true)
 }
 for(const s of both){
  const q=f.sub(32.184,s===1?pz:1094.783,s===1?0:pi)
  window(q,l,-2.585,3.946,1.214,1.26,3)
  window(q,l,1.252,3.952,1.084,1.24,3)
  window(q,l,2.398,3.952,1.084,1.24,3)
  if(s===-1)for(const u of [-2.874,-1.427,1.103,2.588])
   window(q,l,u,1.264,1.217,1.49,2)
  if(l){
   q.pole(4.158,.139,.132,5.357,.043,ivory,M.METAL,.043,7)
   q.box(0,3.049,.044,8.646,.085,.107,ivory,M.PLANK,61)
  }
 }
 const windowBay=f.sub(32.803,1107.855)
 window(windowBay,l,0,1.144,2.345,1.673,4)
 for(const s of both){
  window(windowBay,l,1.748*s,1.144,1.071,1.673,2)
  window(windowBay.sub(s*3.838,-.926,-s*A),l,0,1.146,1.116,1.665,2)
  if(l){
   windowBay.box(3.68*s,1.794,.065,.091,2.986,.123,white,M.PLANK)
   windowBay.pole(s*3.705,.162,.14,2.998,.035,0xc0b8a8,M.METAL,.037,6)
  }
 }
 windowBay.box(0,1.124,.114,4.778,.143,.271,white,M.PLANK)
 const street=f.sub(15.355,1102.567,A)
 overhead(street,l,5.133,true,white)
 street.box(-2.916,1.478,.071,.439,.179,.123,forest,M.PLANK)
 if(l)sign(street,-2.916,1.48,.137,.391,.135,'1263',white,'Serif',670,1)
 const rear=f.sub(24.306,1103.262,A)
 for(const s of both)window(rear,l,1.281*s,3.711,1.238,1.448,3)
 const kitchen=f.sub(27.864,1097.718,A)
 for(const k of [-1,1]){
  window(kitchen,l,k*1.133,3.758,1.22,1.377,3)
  window(kitchen,l,k*1.133,1.361,1.374,1.196,2)
 }
 if(l){
  const q=f.sub(21.236,1105.967)
  q.box(0,1.184,0,.601,1.077,.411,0x878476,M.METAL)
  for(let t of [-.183,.183])q.pole(t,-.162,.155,2.332,.029,0x727169,M.METAL,.029,7)
 }
}

function lockeyPorch(f,l,g){
 const q=f.sub(px,pz)
 if(g){
  for(const s of both){
   g.post(q,1.787*s,1.99,.141)
   g.rect(q,1.281*s,.394,.664,.633,.037)
   g.rect(q,s*2.498,(landing+tread*4)*.5,.064,landing+tread*4,.037)
  }
  return
 }
 const span=4.306
 q.box(0,.452,landing/2,5.026,stoop*2-.904,landing,stone,M.CONCRETE,31)
 for(let j=0;j<4;j++){
  const h=stoop-j*(stoop-brick)/4,run=landing+(j+.5)*tread
  q.box(0,(h+.091)/2,run,5.019,h-.091,tread,clay,M.BRICK,15)
  q.flat(0,h,run,5.033,tread,0xb7644a,M.BRICKWALK)
  if(l)q.box(0,h-.023,run+tread/2-.021,5.063,.043,.042,0xbf7859,M.BRICKWALK)
 }
 const roof=q.sub(0,1.204)
 ridge(roof,l,span,2.714,3.514,4.259,{over:.327,verge:.242,finish:0xe8deca,
  wall:M.CLAP,paint:white,soffit:ivory,ends:1,color:slate,thickness:.151})
 q.box(0,3.448,2.457,span,.166,.332,white,M.PLANK,61)
 q.box(0,3.453,1.133,span+.05,.119,2.681,white,M.PLANK,45)
 for(const s of both){
  const x=1.787*s
  q.box(x,2.113,1.99,.235,2.743,.238,white,M.PLANK)
  q.box(x,1.014,1.99,.343,.457,.354,ivory,M.PLANK)
  q.box(x,1.258,1.99,.378,.071,.381,white,M.PLANK)
  q.box(x,3.273,1.99,.371,.193,.371,white,M.PLANK)
  q.box(x,3.385,1.99,.44,.088,.417,ivory,M.PLANK)
  q.box(s*2.009,3.294,1.262,.158,.212,2.751,white,M.PLANK,61)
  // The short lights beside the door are fixed, four panes across.
  const a=s*1.252
  q.front(a,2.645,.027,1.243,.594,white,M.PLANK)
  for(let j=-1.5;j<=1.5;j++)q.front(a+j*.283,2.646,.05,.246,.478,glass,M.WINDOW)
  if(l)q.box(a,2.358,.087,1.313,.065,.169,ivory,M.PLANK)
  q.box(1.281*s,1.277,.394,.608,.98,.593,plaster,M.STUCCO,31)
  q.box(1.281*s,1.811,.398,.682,.106,.669,white,M.PLANK)
  if(l){
   q.pole(1.281*s,.413,1.865,.263,.142,0x654234,M.PLANK,.21,8)
   q.pole(1.281*s,.413,2.109,.052,.225,0x805746,M.PLANK,.226,8)
   q.pole(1.281*s,.413,2.161,.009,.191,0x463630,M.SOIL,.191,7,'end')
  }
 }
 const door=q.sub(0,.021,0,stoop)
 door.box(0,1.077,.043,1.245,2.155,.094,ivory,M.PLANK,29)
 door.front(0,1.037,.103,1.062,2.073,0xddd3c3,M.PLANK)
 if(l){
  for(const x of [-.244,.244])for(const [y,h]of [[.354,.416],[1.087,.831],[1.751,.287]]){
   door.front(x,y,.127,.394,h,0xbeb5a6,M.PLANK)
   door.box(x,y,.153,.318,h-.084,.056,white,M.PLANK)
  }
  door.ball(.457,1.043,.196,.053,0xa57942,M.METAL)
  for(let j=-11;j<=11;j++){
   const x=j*.158,h=.516-.26*Math.abs(x)
   q.front(x,3.533+h*.5,2.575,.086,h,0x958977,M.PLANK)
  }
  q.box(0,3.518,2.593,3.986,.084,.097,white,M.PLANK,49)
  q.box(0,3.772,2.612,.127,.515,.099,white,M.PLANK,15)
 }
}

// Return the edge of the pavers down to the grass as the path
// bends away from the stoop. Both outlines share the same miters.
function brickWalk(b,p,h){
 b.poly([p],h,clay,M.BRICKWALK)
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  const x=p[i],z=p[i+1],X=p[j],Z=p[j+1]
  b.quad([X,.086,Z],[x,.086,z],[x,h,z],[X,h,Z],0x934d36,M.BRICK)
 }
}
function lockeyYard(f,l,g){
 boardFence(f,l,g,15.215,1098.978,10.479,1098.978,1.809)
 boardFence(f,l,g,10.479,1098.978,10.479,1087.588,1.809)
 boardFence(f,l,g,10.479,1087.588,14.948,1087.588,1.809)
 boardFence(f,l,g,41.283,1096.838,41.283,1112.647,1.821)
 boardFence(f,l,g,10.461,1105.912,10.461,1123.456,1.882)
 boardFence(f,l,g,10.461,1123.456,30.611,1123.456,1.882)
 boardFence(f,l,g,34.366,1123.456,39.984,1123.456,1.882)
 hedge(f,l,g,11.083,1106.159,14.899,1106.02,1.704,704,2)
 hedge(f,l,g,11.337,1107.68,11.337,1122.402,1.395,827,0)
 hedge(f,l,g,18.916,1106.593,24.15,1106.776,.672,413,0)
 hedge(f,l,g,37.646,1096.278,37.65,1105.694,1.141,1227)
 hedge(f,l,g,34.322,1114.916,37.541,1110.773,.608,711,1)
 if(g){
  g.drives.push({id:50500,f:f.sub(9.223,1102.563,A),drive:[0,0,5.181],ds:3.911})
  return
 }
 f.b.poly([lanes[1]],apron,stone,M.CONCRETE)
 brickWalk(f.b,brickPath,brick)
 brickWalk(f.b,threshold,brick+.002)
 for(const x of [11.973,14.868])
  paint(f.b,[[x,1099.889],[x,1105.212]],gravel,.022,apron+.003,M.MATTE)
 f.flat(23.512,.121,1116.449,23.131,13.558,0x6a8741,M.GRASS)
 const R=rng(9125)
 if(l)for(const s of both)
  bush(f,px+1.281*s,2.158,pz+.412,.393,.294,0x57633d,R,l)
 // Low garden lights and a strip of ivy at the bend in the walk.
 for(const [x,z]of [[29.14,1111.683],[32.463,1113.631],[33.842,1117.23],[33.945,1122.836]]){
  f.pole(x,z,.119,.379,.018,post,M.METAL,.019,6)
  f.pole(x,z,.476,.109,.068,0xd7c7a0,M.FABRIC,.064,7)
  if(l)for(let j=0;j<3;j++)f.pole(x,z,.487+j*.044,.032,.095,forest,M.METAL,j===2?.039:.072,8)
 }
 for(let i=0;i<69;i++){
  const x=R.b(33.888,40.31),z=R.b(1112.42,1122.991)
  if(i%5)bush(f,x,.103,z,R.b(.658,1.259),R.b(.197,.396),R.pick(greens),R,l)
  else tuft(f,x,.107,z,.883,R.b(.311,.719),0x7b8a3f,R)
 }
 for(let i=0;i<16;i++){
  const x=29.62+i*.441,z=R.b(1108.397,1108.927)
  bush(f,x,.111,z,R.b(.581,.909),R.b(.424,.822),R.pick(greens),R,l,i%3?0xf3d3af:0xc47c68)
  if(i%2)tuft(f,x,.112,z+.44,.703,R.b(.415,.621),0x809052,R)
 }
 for(let i=0;i<17;i++){
  const x=R.b(31.706,38.543),z=R.b(1108.787,1111.763)
  if(i%3)tuft(f,x,.111,z,.871,R.b(.312,.737),R.pick(greens),R)
  else bush(f,x,.121,z,.586,.486,R.pick(greens),R,l,i%2?0xc28662:0)
 }
}
export function lockeyHouse(b,_,l){
 const f=new Frame(b)
 lockeyBody(f,l,null)
 lockeyPorch(f,l,null)
 lockeyYard(f,l,null)
}
export function lockeyWalls(g){
 const f=new Frame(null)
 lockeyBody(f,0,g)
 lockeyPorch(f,0,g)
 lockeyYard(f,0,g)
}
