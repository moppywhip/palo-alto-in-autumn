// 436 University Avenue, west end of Birge Clark's Varsity row.
// The doorway is almost a room behind the street. Its display bays
// meet the tapered arch at the sidewalk and narrow toward the door.
import {M,pi,TAU,sin,cos,atan2,abs,sqrt,hypot,round,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {swing} from './doors.js'
import {glass} from './display.js'
import {pane} from './millwork.js'
import {wall} from './eastMasonry.js'
import {sunLogo,sunTeaser,sunLite,tileMotif} from './varsityDessertArt.js'
import {sunW,sunAt,sunInside,sunInset,sunDoorW,sunDoorH,entryTea,windowBack,windowLeft} from './university436Plan.js'

const stucco=0xf0e4cc,trim=0x704025,honey=0xa36c42,brass=0xad8556
const brown=0x462d21,black=0x24221f,rail=0x302c2b
const metal=M.METAL,wood=M.PLANK,sides=[-1,1],half=sunW/2
const archW=2.194,spring=.341,peak=3.259,archH=peak-spring
const center=(archH*archH-archW*archW)/(2*archW)
const radius=archW+center
const aperture=y=>y<=spring?archW:sqrt(radius*radius-(y-spring)**2)-center
const railY=2.569,vitrine=.079

function entryArch(f,l){
 const N=l===2?16:l?12:6
 const ys=[-.13,spring,.492]
 for(let i=1;i<=N;i++)ys.push(.492+(railY-.492)*i/N)
 for(let i=1;i<=N/2;i++)ys.push(railY+(peak-railY)*i*2/N)
 for(let s of sides){
  // Front wall, soffit and fanlight share one circular section per side.
  for(let j=1;j<ys.length;j++){
   const y=ys[j-1],Y=ys[j],u=aperture(y),U=aperture(Y)
   const pt=(x,h,z=0)=>f.p(s*x,h,z)
   const a=pt(u,y),b=pt(half,y),c=pt(half,Y),d=pt(U,Y)
   f.b.quad(a,b,c,d,stucco,M.STUCCO,[0,0,-1],[u/2.4,y/2.4,half/2.4,y/2.4,half/2.4,Y/2.4,U/2.4,Y/2.4],[.866,.865,.911,.926])
   const v=pt(u,y,-.194),w=pt(U,Y,-.194)
   f.b.quad(...(s===1?[a,d,w,v]:[v,w,d,a]),0xd2b991,M.STUCCO)
   f.b.quad(v,pt(half,y,-.194),pt(half,Y,-.194),w,0xd2bc9b,M.STUCCO,[0,0,1])
   if(y<.491)continue
   const low=y<railY-.002?windowLeft:0
   const p=pt(low,y,-vitrine),r=pt(u,y,-vitrine),t=pt(U,Y,-vitrine),k=pt(low,Y,-vitrine)
   if(U<.0001)f.b.tri(p,r,k,0x480000,78,[0,0,-1],[0,0,1,0,0,1])
   else f.b.quad(p,r,t,k,0x480000,78,[0,0,-1],[0,0,1,1])
   const bar=(o,z,a,b,color)=>f.beam([s*(u-o),y,z],[s*(U-o),Y,z],a,b,color,wood)
   bar(.023,-.063,.079,.124,trim)
   if(l)bar(.068,-.051,.023,.108,honey)
   if(l===2)bar(.051,.009,.019,.026,brass)
  }
 }
 wall(f,-half,half,peak,3.786,stucco)
 f.front(0,(peak+3.824)/2,-.178,sunW,3.824-peak,0xd3bf98,M.STUCCO)
 const x=aperture(railY)
 f.box(0,railY,-.031,x*2+.143,.087,.214,brown,wood)
 f.box(0,railY+.027,.064,x*2+.166,.031,.091,honey,wood)
 f.box(0,(railY+peak)/2,-.071,.043,peak-railY,.066,brass,metal)
 f.box(0,railY-.131,-.047,x*2+.423,.191,.167,0xcdaa79,wood)
 f.box(0,railY-.232,-.059,x*2+.443,.044,.173,brown,wood)
 sign(f,0,railY-.133,.054,.54,.193,'436',black,'Fraunces',800,9)
 f.box(0,2.311,-1.13,windowLeft*2+.237,.093,2.118,trim,wood)
 f.box(0,2.314,-2.243,sunInside*2,.161,.163,brown,wood)
 for(let i=-3;i<=3&&l;i++)f.box(i*.229,2.259,-1.165,.011,.018,1.977,0x83573a,wood)
 sign(f,.239,2.049,.069,2.486,.512,sunTeaser())
 if(l)for(let s of sides){
  const x=.239+s*1.194
  for(let y of [1.827,2.273]){
   f.pipe([x,y,.064],[x,y,.081],.013,brass,M.CHROME,.013,6)
   f.pipe([x,y,.074],[x+s*.127,2.343,-.051],.003,trim,metal,.003,4)
  }
 }
}

function tiledPlinth(f,w,l){
 f.box(0,.207,-.034,w,.532,.069,0x492b23,M.TILE,47)
 f.box(0,.451,.005,w+.019,.058,.132,trim,wood)
 if(!l)return
 const n=round(w/.158)
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){
  const x=w*((i+.5)/n-.5)
  sign(f,x,.065+j*.143,.004,w/n,.142,tileMotif(),tint(0xffffff,1-j*.026))
 }
 f.box(0,.482,.034,w+.027,.022,.083,honey,wood)
 f.box(0,.409,.021,w+.023,.017,.072,brass,metal)
}
function ornament(f,l,s){
 const q=f.sub(s*1.127,-.607,.147*s)
 q.pole(0,0,.488,.178,.079,0x966342,M.STONE,.112,8)
 q.pole(0,0,.649,.039,.124,0xdbaa66,M.STONE,.122,8)
 const r=rng(s+620)
 for(let i=0;i<(l===2?13:5);i++){
  const a=i*2.399,k=r.b(.056,.237),p=[k*cos(a),r.b(.727,.996),k*sin(a)]
  q.pipe([0,.681,0],p,.004,0x556236,M.STUCCO,.002,4)
  q.ball(p[0]*.91,p[1]-.057,p[2],.045,r.pick([0x596e43,0x425932,0x929f47]),M.STUCCO,.055,.043,5)
  if(i%2)q.ball(...p,.031,r.pick([0xf6eacf,0xe9b28d]),M.STUCCO,.024,.022,5)
 }
}
function windowBay(f,s,l){
 const width=archW-windowLeft
 const u=s*(windowLeft+.5*width),U=s*windowLeft,d=sunInset-vitrine
 const q=f.sub(u,-vitrine)
 const k=(windowLeft-windowBack)/d
 const z=-(sunInset+vitrine)/2
 const side=f.sub(s*(windowLeft+windowBack)/2,z,s*(pi/2-atan2(k,1)))
 const len=hypot(d,windowLeft-windowBack)
 tiledPlinth(q,width,l)
 tiledPlinth(side,len,l)
 glass(side,0,len,.483,2.35,.001,.226)
 side.box(0,2.323,.006,len+.075,.119,.112,trim,wood)
 f.box(U,1.421,-vitrine,.057,1.893,.083,honey,metal)
 f.box(s*windowBack,1.306,-sunInset,.104,2.273,.206,black,metal)
 f.box(s*(sunInside+windowBack)/2,.193,z,sunInside-windowBack,.553,d+.105,honey,wood,31)
 f.box(s*(sunInside+windowBack)/2,.486,z,sunInside-windowBack,.017,d+.108,0xe8cf9f,wood)
 f.box(s*(sunInside+windowBack)/2,.194,-sunInset,sunInside-windowBack,.461,.037,trim,wood)
 glass(f,s*(sunInside+windowBack)/2,sunInside-windowBack,.493,2.242,-sunInset,.125)
 sign(q,0,.797,.031,width-.051,.632,sunLite(s===1))
 if(!l)return
 const r=rng(438+s)
 if(s<0){
  ornament(f,l,s)
  const back=f.sub(-1.891,-1.711,pi)
  back.box(0,.531,.023,1.019,.073,.511,trim,wood)
  for(let j=-1;j<=1;j++){
   const u=j*.277
   back.box(u,.759,-.112,.242,.381,.193,j===1?0xb95436:0xa07147,M.FABRIC)
   back.box(u,.958,-.112,.214,.021,.137,0xddad74,M.FABRIC)
   back.front(u,.741,-.013,.141,.144,0xf9d8a6)
   sign(back,u,.76,-.009,.103,.044,sunLogo(),black)
   sign(back,u,.721,-.008,.089,.021,'Mr. Sun',black)
  }
 }
 if(s>0){
  const tray=f.sub(1.866,-1.73,pi)
  tray.box(0,.516,0,.927,.062,.307,trim,wood)
  for(let i=-2;i<=2;i++){
   const x=i*.162,c=[0x9e7b46,0x768967,0x95735a,0x7b492c,0xb46147][i+2]
   tray.pole(x,0,.545,.214,.069,c,M.GLAZE,.067,8)
   tray.pole(x,0,.752,.024,.071,0xf6dfb9,M.GLAZE,.063,8)
   tray.disk(x,.651,.068,.039,.038,0xffead8)
   sign(tray,x,.654,.069,.051,.024,sunLogo(),black)
  }
  for(let i=0;i<7;i++){
   const u=.693-i*.208
   for(let j=0;j<2;j++){
    const y=.514+j*.128,c=r.pick([0x80513a,0x5c3c2d,0xcebda0,0x355447])
    side.pole(u,-.196,y,.121,.061,c,M.GLAZE,.061,8)
    side.pole(u,-.196,y+.114,.014,.065,brass,metal,.065,8)
    side.front(u,y+.052,-.134,.078,.051,0xefdbbd)
   }
  }
  for(let [j,label]of ['QUALITY','CREATIVE','FRESH','PRECISE'].entries()){
   sign(side,-.282,1.456-j*.211,.009,.629,.099,label,0xf4efe2,'Sans',800,5)
  }
 }else{
  side.disk(.441,1.911,-.01,.211,.084,brown,M.STUCCO,18)
  sign(side,.441,1.912,.009,.329,.071,'OPEN',0xffdc7f,'Sans',600,8)
 }
 for(let j=0;j<5;j++){
  const x=s*(1.136+(j%3)*.094),y=2.137-j*.143
  f.ball(x,y,-.211-j*.197,.059,[0xadc05e,0xc14731,0xf6bc55,0x742820,0xe56c43][j],M.GLAZE,.066,.061,6)
  if(l===2)f.pole(x,-.211-j*.197,y,.836,.003,0xe4d9ad,metal,.003,4)
 }
}

function tulipStays(f,s,l){
 const u=s*1.366
 f.box(u,3.621,.026,.049,.676,.076,rail,metal)
 f.beam([u,3.539,.066],[u,3.889,.491],.043,.041,rail,metal)
 if(l<1)return
 const q=f.sub(u,.156,-s*pi/2)
 for(let [x,y,r]of [[s*.021,3.456,.087],[s*.312,3.777,.099],[s*.048,3.707,.053]]){
  for(let d of [-.018,.018])q.ring(x,y,d,r,r,.016,rail,metal,14,0,TAU)
  q.pipe([x,y,-.021],[x,y,.022],.024,rail,metal,.024,7)
 }
}
function wrought(f,l){
 const c=tint(rail,.774)
 for(let y of [3.971,4.67,4.942]){
  f.box(0,y,.538,2.841,.037,.047,rail,metal)
  for(let s of sides)f.box(s*1.409,y,.259,.051,.036,.53,c,metal)
 }
 for(let i=-7;i<=7;i++){
  const u=i*.201
  f.box(u,4.451,.535,.021,.981,.024,c,metal)
  if(l){
   f.ball(u,4.656,.533,.036,c,metal,.039,.033,5)
   if(abs(i)===7||i%2===0){
    f.pole(u,.537,4.939,.094,.012,c,metal,.011,6)
    f.ball(u,5.047,.537,.037,rail,metal,.074,.037,5)
   }
   if(i===7||i%2===0)continue
   for(let s of sides){
    f.beam([u,4.929,.535],[u+s*.086,4.806,.535],.016,.018,c,metal)
    f.beam([u,4.682,.535],[u+s*.086,4.806,.535],.017,.017,c,metal)
   }
  }
 }
 f.box(0,3.925,.541,2.858,.064,.041,rail,metal)
 if(l)for(let i=-14;i<=14;i++)f.box(i*.097,3.923,.263,.046,.055,.515,rail,metal)
 for(let s of sides){
  tulipStays(f,s,l)
  for(let i=0;i<3;i++)f.box(s*1.406,4.464,i*.193,.034,.989,.042,c,metal)
  f.box(s*1.391,3.926,.261,.068,.079,.544,rail,metal)
 }
}
function sash(f,l){
 const a=.694
 wall(f,-half,-a,3.786,6.996,stucco)
 wall(f,a,half,3.786,6.996,stucco)
 wall(f,-a,a,3.786,3.927,stucco)
 wall(f,-a,a,6.142,6.996,stucco)
 f.box(0,6.121,-.097,a*2+.074,.096,.226,0xdbc6a4,M.STUCCO)
 f.box(0,3.92,-.071,a*2+.096,.086,.247,brown,wood)
 f.front(0,5.001,-.238,a*2+.054,2.211,0x3a2f26)
 for(let s of sides){
  f.box(s*a,5.026,-.106,.059,2.224,.238,0xdfd0b2,M.STUCCO)
  pane(f,s*.325,.644,3.966,6.07,2,0x3e2d21,23,l,-.108,5.156,.041,0x918e83)
  f.box(s*.324,4.233,-.069,.598,.463,.075,brown,wood)
  if(l>0)f.front(s*.324,4.233,-.025,.481,.376,0x644632,wood)
  if(l===2){
   f.box(s*.059,4.828,-.005,.046,.102,.017,brass,metal)
   f.pipe([s*.057,4.849,.021],[s*.18,4.848,.021],.014,brass,metal)
  }
 }
}
function channelLetters(f,l){
 const t=0x211d1e
 f.box(0,3.531,.154,2.641,.481,.243,t,metal)
 const uv=sunLogo()
 for(let i=l?0:3;i<=3;i++){
  const c=i===3?0xfff9f0:0x99928c
  const z=.293+i*.018
  sign(f,-.804,3.533,z,.988,.403,uv,c,'Sans',700,0,i===3)
  sign(f,.515,3.52,z,1.494,.379,'Mr. Sun',c,'Sans',900,-2,i===3,true)
 }
 const blade=f.sub(-1.624,.437,pi/2)
 blade.box(0,3.211,0,.669,.436,.114,t,metal)
 for(let s of sides){
  const q=blade.sub(0,0,s<0?pi:0)
  sign(q,0,3.247,.062,.381,.175,uv,0xfff7dd,'Sans',700,0,true)
  sign(q,0,3.103,.064,.447,.137,'Mr. Sun',0xfff7dd,'Sans',900,0,true)
 }
 for(let y of [3.027,3.372])f.box(-1.625,y,.068,.062,.033,.199,rail,metal)
}
export function sunStreet(b,l,gable){
 const f=sunAt(b)
 entryArch(f,l)
 gable(f.sub(-half,0),sunW,6.994,7.986,stucco,l)
 for(let s of sides)windowBay(f,s,l)
 const a=entryTea(f)
 swing(a,l,null,sunDoorW,sunDoorH,black,brass,-1)
 f.box(0,.005,-1.105,windowLeft*2,.024,2.191,0xb6a689,M.CONCRETE,16)
 f.box(0,.011,-.031,1.736,.029,.085,0xbb9e79,M.STONE)
 if(l)for(let i=-1;i<=1;i++)f.flat(i*.546,.018,-1.097,.007,2.129,0x7c6957)
 sash(f,l)
 wrought(f,l)
 channelLetters(f,l)
}
