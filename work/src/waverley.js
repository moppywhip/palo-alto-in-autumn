// Two neighbouring homes immediately north of Addison. Dimensions of
// eaves, ridges and building outlines are in the city/3DEP coordinate
// system. Details that face the street were studied in January 2025 photos.
import {M,pi,TAU,cos,sin,abs,max,min,round,floor,clamp,hypot,tint,blend,rng} from './palette.js'
import {strapLeaves} from './straps.js'
import {Frame} from './mesh.js'
import {sash,spindles} from './carpentry.js'
import {hipped,dormer,downspout,course,transomDoor,sconce,stairRun} from './woodwork.js'
import {bush,tuft,pots,greens} from './garden.js'
const cloud=0xe9e7dd,trim=0xecece3,oyster=0xf1efe5,smoke=0x5a645d,tar=0x413e39,marsh=0x426860
const frontDoor=0x6c9890,boxwood=0x40582f,slate=0x47484c,soil=0x916c4b,iron=0x383832,brick=0xad6956
const pale=0xe6ebdf,white=0xf2f1ec,lilac=0xa38379
export const waverleyHouses=new Map([[50736,balconyHouse],[50737,palmHouse]])
export function waverleyCorner(data){
 if(data.waverley)return
 data.waverley=true
 // In both the 2025 overhead view and street photos, the crown is on
 // the inner side of the fence. The verge in front of it is bare.
 data.t=data.t.filter(t=>t[0]!==347.6||t[1]!==686)
 for(let t of data.t){
  if(t[0]===358&&t[1]===678.5){
   t[2]=7;t[3]=10.32;t[4]=5.182;t[5]=.811
   t[8]=[7,-16,3,16,-24,-11,-8];t[9]='Phoenix canariensis'
  }else if(t[0]===354&&t[1]===659.5){
   t[8][0]=3;t[9]='Quercus agrifolia'
  }
 }
 // A younger, multi-stem tree outside the Addison return of the fence.
 data.t.push([351.455,694.167,14,5.19,1.783,.123,0,0,[14,-13,3,73,-13,79,-82],'Lagerstroemia indica'])
 for(let b of data.b)if(waverleyHouses.has(b[0])){
  const [type,era,p]=b[11]
  // Explicit garden paths here. Keep the rear service apron available
  // to the neighbouring lot, and the corner grass clear of parked cars.
  b[11]=[type,era,[...p.slice(0,3),b[0]===50736?[-7.87,11.85]:null]]
 }
 if(data.shrub){
  const plants=[]
  for(let j=0;j<data.shrub.length;j+=3){
   let x=data.shrub[j]/8,z=data.shrub[j+1]/8
   if(x>347&&x<361.94&&z>660.27&&z<694.26)continue
   if(z>689&&z<696&&x>=361.94&&x<384.421)continue
   plants.push(data.shrub[j],data.shrub[j+1],data.shrub[j+2])
  }
  data.shrub=plants
 }
}
function porchPost(f,x,z,start,y,l,c,skin,ganged=false){
 const h=y-start
 const s=ganged?[-.178,.178]:[0]
 for(let offset of s){
  const q=f.sub(x+offset,z,0,start)
  q.box(0,h/2,0,.166,h,.177,c,M.PLANK)
  if(l){
   q.box(0,h-.108,0,.234,.187,.228,skin,M.PLANK)
   q.box(0,h-.029,0,.317,.069,.31,skin,M.PLANK)
   q.box(0,.049,0,.238,.11,.244,skin,M.PLANK)
   q.box(0,.111,0,.214,.034,.207,tint(c,1.07),M.PLANK)
   if(l===2)for(let k of [-1,1])q.box(k*.06,h*.48,.096,.017,h-.441,.015,0x465448,M.PLANK)
  }
 }
}
function pane(q,x,y,z,w,h,count,casework,l,shade){
 sash(q,x,y,z,w,h,count,casework,l,1,shade?0xa2a9a4:0x686f69)
 if(l===2&&shade){
  const lean=.19+.093*cos(x*18.632)
  for(let i=0;i<count;i++){
   let span=w/count-.161
   let a=q.sub(x-w*.5+w*(i+.5)/count,z+.024,0,y)
   a.front(0,h*(.25-lean*.3),0,span,h*(.414+lean*.6),0xb0b2aa,M.BLINDS,[0,.144,.824,.936])
   a.front(0,-h*lean*.64,.004,span,.04,0xb2ac93,M.PLANK)
  }
 }
}
function windowBox(q,x,y,z,l){
 if(l!==2)return
 let f=q.sub(x,z,0,y)
 for(let s of [-1,1])f.box(s*.262,0,.153,.048,.24,.367,tar,M.METAL)
 f.box(0,.143,.151,.756,.067,.331,0x8d7162,M.PLANK)
 const R=rng(x+y+169)
 for(let j of [-1,0,1])pots(f,j*.228,.219,R,l,.346,j===0?0xd7c7bb:0,.179)
}
function panelledWing(f,w,lo,hi,d,l,body,paint){
 const h=hi-lo
 f.box(0,(lo+hi)*.5,-d/2,w,h,d,body,M.CLAP,47)
 if(!l)return
 for(let s of [-1,1]){
  f.box(s*(w*.5-.051),(lo+hi)*.5,.014,.137,h,.121,paint,M.PLANK)
  f.box(s*(w*.5-.051),(lo+hi)*.5,-d+.07,.137,h,.164,paint,M.PLANK)
 }
 course(f,0,0,w,lo,hi,body,l,.164)
 f.box(0,lo+.096,-d*.5,w+.084,.158,d+.041,paint,M.PLANK,47)
 f.box(0,hi-.075,-d*.5,w+.08,.135,d+.094,paint,M.PLANK,47)
}
function porchFloor(f,w,z,d,top,c,l){
 f.box(0,top*.5+.041,z-d/2,w,top-.082,d,c,M.CLAP,47)
 f.box(0,top-.032,z-d/2,w+.035,.064,d+.077,tint(c,.693),M.PLANK)
 f.box(0,top-.077,z+.069,w+.064,.14,.119,c,M.PLANK)
 if(l===2){
  const n=round(w/.101)
  for(let i=0;i<n;i++)f.flat(w*((i+.5)/n-.5),top+.004,z-d/2,w/n-.004,d-.047,tint(c,.729+.036*cos(i*121)),M.PLANK)
  for(let x of [-.375,-.21,.21,.375])for(let i=0;i<5;i++)f.front(x*w,.263+i*.041,z+.013,.426,.024,tint(smoke,.637))
 }
}
function porchSide(f,start,end,depth,top,c,t,l){
 for(let side of [-1,1]){
  const a=side===1?end:start
  const w=abs(side*(a-side*depth))
  const x=(a+side*depth)*.5
  f.box(x,top*.5+.569,.033,w,top+.749,.299,c,M.CLAP)
  f.box(x,top+.91,.033,w+.124,.087,.396,t,M.PLANK)
  if(l){
   f.box(x,top+.842,.033,w+.09,.074,.336,c,M.PLANK)
   f.box(a,top+.41,.024,.114,.9,.335,c,M.PLANK)
   f.box(side*depth,top*.5+.522,.023,.157,top+.801,.392,c,M.PLANK)
  }
 }
}
function pickets(f,w,c,l,h=.918){
 const n=max(1,round(w/1.781)),d=w/n
 if(!l){
  f.front(0,h*.5+.137,0,w,h,c,M.FENCE,[0,0,w*.464,1])
  return
 }
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*w
  f.box(x,.136+h*.509,0,.099,h*1.114,.118,c,M.PLANK)
  f.box(x,h+.199,0,.132,.034,.146,tint(c,1.113),M.PLANK)
  if(j<n&&l===2){
   const count=round(d/.149)
   for(let i=0;i<count;i++)f.box(x+(i+.5)*d/count,.135+h*.524,-.041,.077,h-.04,.041,tint(c,.912+.128*cos(i*2.533)),M.PLANK,47)
  }
 }
 if(l===1)f.front(0,h*.5+.122,-.018,w,h,c,M.FENCE,[0,0,w*.464,1])
 for(let y of [.267,.132+h*.691,h+.125])f.box(0,y,.024,w,.087,.064,c,M.PLANK,47)
}
function boundary(f,nav,x,z,X,Z,c,l,h){
 const w=hypot(X-x,Z-z),a=f.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x))
 if(nav){
  let u=f.p(x,0,z),v=f.p(X,0,Z)
  nav.wall(u[0],u[2],v[0],v[2],.067)
 }else pickets(a,w,c,l,h)
}


function palmHouse(b,row,l,nav){
 let f=new Frame(b,361.63,684.839,1.5803)
 const H=.982,lights=0x46544f,doors=-.369
 // Interrupted by the brick garden walk. The same gap stays open in
 // both the walking and rendering geometry.
 const fence=0x8d9381
 const bound=(x,z,X,Z,h=.984)=>boundary(f,nav,x,z,X,Z,fence,l,h)
 bound(-7.35,10.799,doors-.929,10.799)
 bound(doors+.929,10.799,8.376,10.799)
 bound(-7.35,10.799,-7.35,-1.09)
 bound(8.376,10.799,8.376,-7.284)
 if(nav){
  nav.rect(f,doors,1.085,2.346,2.145,.081)
  nav.rect(f,0,-.019,9.66,.283,.076)
  nav.wall(...lineOf(f,-6.103,-6.76,-6.103,-10.989),.083)
  return
 }
 const paint=0xd4dace
 panelledWing(f.sub(0,-2.383),9.807,.113,3.123,10.023,l,pale,smoke)
 panelledWing(f,9.79,3.092,6.239,12.427,l,oyster,trim)
 f.box(-.481,3.125,-8.924,11.561,6.074,4.635,pale,M.CLAP,47)
 const rear=f.sub(-.597,-11.55)
 panelledWing(rear,9.183,.128,6.238,5.172,l,pale,trim)
 f.box(.987,2.053,-17.238,6.171,3.931,8.881,pale,M.CLAP,47)
 hipped(f.sub(.986,-17.506),7.152,9.316,3.539,4.971,slate,smoke,l,.386)
 hipped(f.sub(-.528,-10.817),12.011,13.904,6.103,8.616,slate,smoke,l,.405)
 hipped(f.sub(0,-5.942),11.459,13.855,6.125,9.211,slate,smoke,l,.847)
 dormer(f,2.039,-2.163,7.615,8.672,lights,cloud,tar,l)
 porchFloor(f,9.71,.022,2.61,H,paint,l)
 const a=doors-1.163,g=doors+1.163
 porchSide(f,a,g,4.822,H-.114,pale,0x66766d,l)
 f.box(0,3.241,-.013,9.944,.484,.124,cloud,M.CLAP)
 f.box(0,3.466,.083,9.971,.086,.164,trim,M.PLANK)
 f.box(0,2.982,-1.175,9.873,.128,2.432,tint(white,.813),M.PLANK)
 stairRun(f.sub(doors,.016),1.998,H,6,.336,0xb7785d,trim,l,true,true)
 for(let s of [-1,1]){
  porchPost(f,s*4.456,-.01,1.699,2.991,l,oyster,smoke,true)
  porchPost(f,doors+s*1.308,-.01,1.699,2.991,l,oyster,smoke,false)
  f.box(4.816*s,1.006,-1.248,.194,1.738,2.366,pale,M.CLAP)
  f.box(4.816*s,1.845,-1.183,.316,.099,2.37,smoke,M.PLANK)
  let xf=s*2.513+doors*.63
  pane(f,xf,4.935,.041,1.906,1.546,2,lights,l,true)
  pane(f,xf,2.194,-2.364,1.913,1.76,2,lights,l,true)
  downspout(f,s*4.793,.067,5.952,smoke,l,.699)
 }
 transomDoor(f.sub(doors,0),-2.366,H,frontDoor,smoke,l)
 sconce(f,doors+.838,2.536,-2.334,l)
 if(!l)return
 addisonSide(f,l)
 cornerBeds(b,l)
 windowBox(f,2.194,1.344,-2.365,l)
 f.box(doors+1.093,1.971,-2.241,.393,.287,.206,iron,M.METAL)
 f.box(doors+1.093,2.109,-2.215,.421,.061,.223,iron,M.METAL)
 f.box(doors,H+.021,-1.575,1.091,.024,.607,0x995e2e,M.FABRIC)
 if(l===2){
  for(let k=-5;k<=5;k++)f.flat(doors+k*.094,H+.034,-1.575,.011,.54,0x644322)
  for(let j=1;j<=19;j++)f.box(0,2.911,-j*.126,9.57,.021,.009,0x817967,M.PLANK)
 }
 let r=rng(50737)
 for(let k=0;k<2;k++)pots(f,3.12+k*.658,-1.25+.375*k,r,l,.96,0,H)
 for(let k=0;k<4;k++)pane(f,-3.78+k*2.617,4.901,-11.32,1.353,1.283,2,lights,l)
 // The shallow brick path meets a gap in the painted paling fence.
 let path=f.sub(doors,2.023)
 path.flat(0,.138,4.962,2.241,9.927,0xb37361,M.BRICKWALK)
 for(let s of [-1,1]){
  path.box(s*1.115,.129,4.9,.103,.057,9.81,0xa06252,M.BRICK)
  if(l===2)for(let j=0;j<23;j++)path.flat(s*1.115,.158,j*.424,.11,.011,0xdfb6a1)
 }
 // Irrigated lawn along Addison and three scattered beds of small shrubs.
 f.flat(5.76,.121,1.811,5.81,1.716,0x664935,M.SOIL)
 for(let j=0;j<11;j++){
  let x=g+.364+j*.674,z=r.b(.656,1.461)
  bush(f,x,.123,z,r.b(.377,.606),r.b(.434,.953),r.pick([0x57433a,0x523732,0x604436,0x55322a]),r,l)
 }
 for(let j=0;j<8;j++)bush(f,-5.952,.124,5.4+j*.632,r.b(.473,.786),r.b(.646,1.127),r.pick([0x55342c,boxwood,0x64743c]),r,l)
 for(let j=0;j<9;j++)bush(f,-6.987,.119,j*1.119,.819,r.b(.895,1.207),r.pick([0x4e533a,boxwood,0x36502e]),r,l)
 if(l===2){
  f.flat(5.734,.119,13.956,6.6,1.261,0x947153,M.SOIL)
  for(let j=0;j<11;j++)tuft(f,4.7+j*.353,.129,r.b(1.139,2.345),r.b(.5,.938),r.b(.53,1.01),0x718036,r)
 }
}
function lineOf(f,x,z,X,Z){
 const [a,,b]=f.p(x,0,z),[c,,d]=f.p(X,0,Z)
 return [a,b,c,d]
}


function balconyHouse(b,row,l,nav){
 const f=new Frame(b,360.79,669.79,1.575)
 const red=0x813220,body=0xe9e9dc,post=0xeeeae0
 const H=.784,z=-2.288
 if(nav){
  nav.rect(f,-.346,.895,2.119,1.971,.066)
  nav.rect(f,0,-.084,8.97,.146,.097)
  nav.disc(358.138,666.461,.45)
  nav.disc(354.204,672.525,.32)
  nav.disc(347.603,673.012,.29)
  nav.disc(347.543,665.817,.129)
  return
 }
 panelledWing(f.sub(.014,z),9.451,.123,6.136,10.421,l,body,trim)
 panelledWing(f.sub(.152,-12.041),9.844,.114,3.186,4.543,l,body,trim)
 hipped(f.sub(0,-7.521),12.219,11.614,6.12,8.834,slate,white,l,.812)
 hipped(f.sub(.231,-13.115),10.419,7.573,3.19,4.817,tar,trim,l,.446)
 // Right-hand chimney and broad solar array on the front hip.
 let x=4.996
 f.box(x,4.36,-5.68,1.096,8.677,.871,body,M.BRICK)
 f.box(x,8.627,-5.68,1.297,.142,1.055,trim,M.STONE)
 f.box(x,8.771,-5.68,.881,.177,.457,0x514833,M.METAL)
 for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
  let u=i*1.193,v=-1.944-j*.876
  const pt=(X,V)=>f.p(u+X,6.343+(-v-V-1.944)*.467,v+V)
  const face=(w,h,c)=>b.quad(pt(-w,h),pt(w,h),pt(w,-h),pt(-w,-h),c,M.METAL)
  face(.585,.429,0x28323f)
  if(l===2){
   for(let k of [-1,1]){
    b.tube(pt(-.589,.426*k),pt(.589,.426*k),.019,.019,0x90959a,M.METAL,4,false)
    b.tube(pt(.581*k,.429),pt(.581*k,-.429),.019,.019,0x90959a,M.METAL,4,false)
   }
   for(let k=-2;k<=2;k++)b.tube(pt(.193*k,.422),pt(.193*k,-.422),.005,.005,0x6e7684,M.METAL,4,false)
  }
 }
 // Four timber piers carrying a full-width balcony. The second-floor
 // elevation is set back by the actual depth of the lower porch.
 porchFloor(f,8.992,.018,2.432,H,white,l)
 f.box(0,3.303,-1.116,9.314,.241,2.485,trim,M.PLANK)
 f.box(0,3.426,-1.045,9.412,.087,2.501,white,M.PLANK)
 for(let [j,x] of [-4.31,-1.653,.979,4.347].entries()){
  f.box(x,2.007,-.081,.297,2.348,.332,post,M.PLANK)
  f.box(x,1.173,-.073,.402,.839,.399,white,M.CLAP)
  f.box(x,1.614,-.073,.451,.082,.439,post,M.PLANK)
  if(l){
   f.box(x,3.067,-.081,.392,.203,.374,white,M.PLANK)
   f.box(x,3.165,-.081,.485,.053,.478,tint(white,.967),M.PLANK)
  }
 }
 for(let s of [-1,1]){
  f.box(s*4.478,1.154,-1.264,.198,.827,2.285,cloud,M.CLAP)
  f.box(s*4.478,1.574,-1.264,.258,.071,2.396,trim,M.PLANK)
  let q=f.sub(4.735*s,0,-s*pi*.5)
  if(l)for(let d of [4.271,7.62,10.387]){
   for(let y of [2.181,4.924])pane(q,d*s,y,0,1.21,1.471,1,trim,l,true)
  }
  downspout(f,4.662*s,z+.043,5.983,trim,l,.472)
 }
 stairRun(f.sub(-.338,.017),1.983,H,5,.307,0x9d604d,trim,l,false,true)
 pane(f,-3.015,2.047,z+.016,1.905,1.693,2,trim,l,false)
 pane(f,2.485,2.047,z+.016,2.333,1.693,2,trim,l,false)
 transomDoor(f.sub(-.335,0),z+.021,H,red,body,l,0)
 sconce(f,.517,2.166,z+.021,l)
 if(l){
  f.box(-.615,1.836,z+.196,.109,.293,.049,0x604423,M.METAL)
  f.ball(-.615,1.846,z+.24,.042,0xba9960,M.METAL)
  pane(f,-2.011,4.971,z+.016,1.318,1.607,1,trim,l,false)
  pane(f,2.441,4.841,z+.016,1.64,1.965,2,trim,l,false)
  pane(f,.336,4.851,z+.016,1.078,2.056,1,trim,l,true)
  spindles(f,0,.033,3.462,9.187,.964,trim,l,false)
  for(let s of [-1,1])spindles(f.sub(s*4.531,-1.141,pi/2),0,0,3.462,2.373,.964,trim,l,false)
  if(l===2){
   let r=rng(510)
   for(let k of [-3.41,1.346,3.741])pots(f,k,-.584,r,l,1.088,0,H)
  }
  xeric(f,l)
 }
}


function xeric(f,l){
 const r=rng(50736),xeric=rng(1960)
 const q0=new Frame(f.b,347.543,665.817,pi/2)
 // The narrow service pole has a shallow arm and an opal cobra head.
 q0.pole(0,0,.104,7.16,.115,0x787771,M.METAL,.071,l===2?12:6)
 q0.pole(0,0,.106,.198,.188,0x85817b,M.METAL,.161,9)
 q0.pole(0,0,1.184,.232,.11,0x7e6847,M.METAL,.112,10)
 const bent=[[0,6.756,0],[0,7.107,.077],[0,7.396,.237],[0,7.663,.473],[0,7.898,.807],[0,8.109,1.243],[0,8.385,2.33],[0,8.456,3.012]]
 for(let i=1;i<bent.length;i++)q0.pipe(bent[i-1],bent[i],.047,0x99968f,M.METAL,.045,7)
 q0.ball(0,8.431,3.198,.161,0xb2b6b2,M.METAL,.073,.284,10)
 q0.ball(0,8.387,3.212,.153,0xfffaec,M.GLOW,.054,.223,10)
 if(l===2){
  let q=new Frame(f.b,347.603,673.012,pi*.477)
  q.box(0,.527,0,.437,.841,.395,0x425a45,M.METAL)
  q.box(0,.939,0,.463,.046,.431,0x57684f,M.METAL)
  for(let j=0;j<6;j++)q.front(0,.817-j*.033,.2,.232,.017,0x293a32)
 }
 f.flat(.106,.122,5.12,12.511,10.804,0xa37b54,M.SOIL)
 f.flat(-7.681,.127,1.261,2.917,19.639,0xc6bdab,M.CONCRETE)
 // Brick borders, a path of wood chips and large rounds in the front bed.
 f.flat(-.336,.133,5.88,2.007,8.711,0xaf8967,M.GRAVEL)
 for(let side of [-1,1]){
  let v=side*1.059-.308
  f.box(v,.147,4.849,.126,.062,6.476,0x926245,M.BRICK)
  for(let i=0;i<5;i++){
   let x=side*r.b(1.904,4.876),z=r.b(.292,1.341)
   bush(f,x,.129,z,.588,r.b(.501,1.115),r.pick([0x3d5329,0x506539,0x658048,0x6f7f56]),r,l)
  }
 }
 for(let i=0;i<13;i++){
  let x=-6.119+i*1.001
  bush(f,x,.126,13.27,.559,r.b(.369,.579),r.pick([0x66765a,0x717e60,0x556841]),r,l)
 }
 for(let j=0;j<22;j++){
  let x=xeric.b(-5.69,5.732),z=xeric.b(2.315,9.578)
  if(x>1.534||x< -1.731)bush(f,x,.143,z,xeric.b(.277,.642),xeric.b(.148,.398),xeric.pick([0x71754d,0x939c6e,0x708069,0x829177]),r,l)
 }
 if(l<2)return
 for(let [x,z,h]of [[2.43,6.512,.335],[3.515,6.197,.454],[3.135,7.431,.371],[1.326,4.811,.158],[-4.122,5.524,.29]]){
  f.pole(x,z,.121,h,.467,0x634634,M.BARK,.421,16,false)
  f.pole(x,z,.115+h,.008,.399,0xb8926d,M.PLANK,.399,16)
  f.pole(x,z,.126+h,.008,.28,0x9f7958,M.PLANK,.29,16)
 }
 for(let i=0;i<48;i++){
  const x=r.b(1.154,6.041),z=r.b(1.454,5.431)
  tuft(f,x,.13,z,r.b(.363,.876),r.b(.373,1.032),r.pick([0x96a436,0xa3ad49,0x5a6424,0x6c832a]),r)
 }
 for(let [x,z]of [[1.287,2.556],[4.616,8.31],[-4.051,3.724]]){
  f.pole(x,z,.131,.372,.227,0x3b818e,M.TILE,.346,14)
  f.pole(x,z,.507,.04,.351,0x56b4c1,M.TILE,.351,14)
  f.pole(x,z,.55,.018,.306,0x544133,M.SOIL,.306,14)
  tuft(f,x,.56,z,.526,.421,0x687d40,r)
 }
 // The folding white frame on the parkway (open centre, angled legs).
 let q=f.sub(3.306,13.082,pi*.396)
 for(let s of [-1,1]){
  for(let j of [-1,1])q.beam([j*.301,.15,s*.286],[j*.301,1.105,.01],.075,.079,white,M.PLANK)
  q.box(0,1.067,0,.653,.094,.072,trim,M.PLANK)
  q.box(0,.323,.245*s,.623,.078,.06,trim,M.PLANK)
  q.box(0,.663,.132*s,.541,.38,.041,0xa29982,M.PLANK)
 }
}
function addisonSide(f,l){
 const paint=0xd4dace
 let q=f.sub(4.902,-.02,-pi/2)
 for(let u of [6.87,10.316])pane(q,u,2.015,.025,1.149,1.608,1,smoke,l,true)
 for(let u of [1.357,6.933,10.514])pane(q,u,4.889,.025,1.045,1.56,1,smoke,l,false)
 // The shallow square oriel faces Addison. Two narrow windows flank
 // the projecting case, with a miniature hipped roof over the hood.
 const bay=q.sub(4.343,.821)
 panelledWing(bay,2.364,.116,3.147,.887,l,pale,trim)
 pane(bay,0,1.942,.035,1.978,1.691,2,smoke,l,true)
 for(let s of [-1,1]){
  pane(bay.sub(s*1.182,-.393,-s*pi/2),0,1.942,.016,.602,1.692,1,smoke,l,true)
  bay.box(s*1.164,1.669,.043,.102,3.071,.087,trim,M.PLANK)
 }
 hipped(bay.sub(0,-.728),3.165,2.011,3.17,3.669,slate,smoke,l,.271)
 dormer(q.sub(5.78,0),2.226,-1.982,7.364,8.48,smoke,cloud,tar,l,1)
 hipped(q.sub(10.737,-.063),2.879,1.378,3.004,3.382,slate,smoke,l,.212)
 course(q,7.416,0,9.99,.33,6.144,pale,l)
 for(let a of [2.45,7.536,12.322])q.box(a,3.235,.043,.137,5.844,.145,paint,M.PLANK)
 q.box(1.663,3.392,.056,3.336,.134,.16,trim,M.PLANK)
 q.box(9.174,3.392,.056,6.693,.134,.16,trim,M.PLANK)
 let r=q.sub(12.595,-.902)
 for(let x of [1.849,4.381,7.51])pane(r,x,2.109,.011,1.541,1.244,2,smoke,l,false)
 downspout(q,12.392,.103,6.02,trim,l,.261)
 // Eave of the small rear extension.
 hipped(r.sub(5.007,-2.764),9.327,6.684,3.427,4.806,slate,smoke,l,.344)
 const rand=rng(8822)
 for(let j=0;j<12;j++)bush(q,2.662+1.063*j,.121,j<3?1.583:1.032,.718,rand.b(.624,1.298),rand.pick(greens),rand,l)
 const n=f.sub(-4.916,0,pi/2)
 for(let u of [-3.846,-5.677]){
  pane(n,u,4.853,.025,1.132,1.442,1,smoke,l,true)
  pane(n,u,2.361,.025,1.143,1.292,1,smoke,l,true)
 }
}


function cornerBeds(b,l){
 const r=rng(376),q=new Frame(b,0,0)
 // Leave the full width of both pavement runs free.
 for(let [x,z,w,d] of [[351.22,692.061,1.177,4.017],[355.209,694.109,8.382,1.206],[364.241,697.065,23.916,1.195],[347.721,673.133,1.238,8.718]]){
  q.flat(x,.119,z,w,d,0x785238,M.SOIL)
 }
 for(let j=0;j<10;j++){
  const x=350.997+j*.806
  bush(q,x,.129,r.b(693.931,694.333),r.b(.294,.591),r.b(.291,.643),r.pick([0x798823,0x385630,0x56622f]),r,l)
 }
 for(let z of [675.278,675.692,677.413,678.591,687.782,689.117,690.494,691.863,692.966]){
  if(z<676)continue
  bush(q,350.646,.118,z,r.b(.232,.37),r.b(.264,.454),r.pick([0x8a953e,0x567239]),r,l,z>680?0xc98987:0)
 }
 // Individual clumps of strappy leaves on the tree strip.
 if(l===2)for(let j=0;j<45;j++){
  let x=352.344+j*.563
  strapLeaves(q,x,.133,r.b(696.833,697.366),r.b(.623,.909),r.b(.384,.657),r.pick([0x475c1d,0x466328,0x657e32,0x517834]),r)
 }
 const f=q.sub(349.144,674.34)
 for(let i=0;i<6;i++){
  let z=1.691+i*.64
  bush(f,1.641,.112,z,.461,r.b(.341,.523),0x738638,r,l)
 }
}

