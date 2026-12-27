import {Frame,edge} from './mesh.js'
import {M,pi,cos,sin,atan2,hypot,abs,max,min,round,ceil,blend,tint,rng,cream,rail,coal,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {silver,iron,paper,bronze,door,pane,barnLamp,archBand} from './millwork.js'
import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'
import {bush,pots,tuft,bed} from './garden.js'
import {perimeter,grating,strip,cap} from './westJoinery.js'
import {village,villagePos,villageLocal,villagePolygon,villageAngle} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb,trace,streetBay,pointSign} from './westEncPlan.js'

// The Dennis A. LeVett Cardiovascular Care Center. Doors at two of the
// shallow elliptical arches face Encina. The loading lane to the east
// connects with the strip of existing spaces under the rear canopy.
const phi=-.01072,width=30.621,depth=31.011
const shell=b=>village(b).sub(149.388,-91.184,phi)
const O=shell(null)
const center=15.385,doorSpan=4.168,sideEntry=28.317,recess=1.207
const floor=.388,rampFoot=5.803,rampTop=.477,rampLow=.168
const limestone=0xe7d6be,sand=0xd9c7b3,white=0xf8efdf,stone=0xf0dfc6,warmWhite=0xf5e5d2
const slate=0x444445,ironwork=0x4d4441,bronzed=0x5d5047,black=0x272728,red=0xb25744
const terra=0x9d5d40,mustard=0xa9643a,railcolor=0x9e6050,wood=0xb27a43,bark=0x654934
const flag=0xbdbab1,driveway=0x797775,cool=0xa4a19e,oxidized=0x848888,skylight=0x819297
const ink=0x403b38,blue=0x28779c,green=0x216155,oldrose=0x713c41,ruby=0x6d2937,olive=0x64704a
const roof=.098+6.127,parapet=6.739
const windows=[1.843,4.261,7.881,10.342,20.548,22.916,25.943,sideEntry]
const posts=[[13.232,.507],[17.544,.55],[13.212,5.381],[17.539,5.38]]
const fangs=[[12.253,1.436],[1.698,2.571],[3.416,1.187],[19.923,1.763],[24.123,4.74]]
const meter=[183.899,-83.779]
const apron=surface([161.468,-85.968,161.974,-88.689,162.181,-91.53,162.324,-92.741,167.459,-92.861,167.384,-91.791,167.781,-88.116,167.871,-86.195],.155,flag)
const easement=surface([179.106,-86.311,177.502,-87.116,176.455,-88.318,176.647,-91.922,179.951,-92.147,180.138,-116.146,184.006,-116.145,184.071,-89.116,191.422,-89.139,191.446,-86.232],.153,flag)
const parking=surface([182.658,-89.241,182.316,-115.914,186.379,-115.965,186.947,-89.226],.163,driveway,M.ROAD)
const roadWalk=surface([148.681,-85.899,193.971,-86.785,194.167,-84.833,148.606,-83.852],rampLow,0xc6bcb2)
function mainRamp(s){
 return s<=rampTop?floor:s>=rampFoot?rampLow:rampLow+(floor-rampLow)*(rampFoot-s)/(rampFoot-rampTop)
}
export function levettGrade(x,z){
 let X=x-O.x,Z=z-O.z
 if(abs(X)<41&&abs(Z)<26){
  let u=O.u*X+O.v*Z,v=O.u*Z-O.v*X
  if(v>=-1.369&&v<=rampFoot&&abs(u-center)<=2.184)return mainRamp(v)
  if(v>=.0&&v<=2.336&&abs(u-sideEntry)<1.088)return v>.763?.224:.313
 }
 return parking.at(x,z)??easement.at(x,z)??roadWalk.at(x,z)??apron.at(x,z)
}
export function levettFoot(g,r){
 if(r[0]!==51568)return false
 const f=shell(null)
 g.rect(f,width/2,-(depth+recess)/2,width,depth-recess,.109)
 g.rect(f,6.645,-.589,13.295,1.287)
 g.rect(f,24.06,-.598,13.097,1.352)
 for(let [x,z]of posts)g.post(f,x,z,.059)
 for(let i of [0,1])g.rect(f,posts[i][0],2.977,.044,5.018,.056)
 for(let [x,z]of fangs)g.post(f,x,z,.478)
 g.post(village(null),...meter,.134)
 g.post(f,11.626,5.031,.054)
 g.post(village(null),182.115,-113.05,.043)
 g.rect(f,31.048,-12.674,.922,1.928)
 return true
}
export function levettGuests(dine,stand){
 const f=shell(null)
 stand(f.sub(16.67,-.469,-1.943),21)
 stand(f.sub(32.041,-15.11,1.217),24)
}
// Taper the reveals around each sash. Keep the glass behind the outer
// stucco arch. The signs, porch and lanterns have independent depths.
function lunette(p,x,z,w,y,R,l,c=stone){
 const half=w*.5,n=l?13:6
 const at=i=>[x+(2*i/n-1)*half,y+4*R*(i/n)*(1-i/n)]
 for(let i=0;i<n;i++){
  let [a,b]=at(i),[A,B]=at(i+1)
  p.b.quad(p.p(a,y-.023,z),p.p(A,y-.023,z),p.p(A,B,z),p.p(a,b,z),0x435156,M.GLASS)
  if(l)p.beam([a,b,z+.024],[A,B,z+.024],.039,.052,bronzed,M.METAL)
 }
 archBand(p,x,y,z+.144,w,R,.123,c,M.STUCCO,l,14)
}
function archedWindow(p,x,y,w,h,l,j){
 const top=y+h
 pane(p,x,w,y,top,2,bronzed,j%3===1?M.BLINDS:M.WINDOW,l,.031,top-.279,.044,0xabaaa7)
 lunette(p,x,.05,w,top,.265,l)
 for(let t of [-1,1]){
  p.box(x+t*(w*.5+.071),y+h*.5,.094,.151,h+.092,.236,stone,M.STUCCO)
  if(l)p.box(x+t*(w*.5+.012),y+h*.5,.075,.03,h+.034,.082,ironwork,M.METAL)
 }
 p.box(x,y-.065,.108,w+.249,.151,.302,stone,M.STONE)
 if(l){
  p.box(x,y-.154,.127,w+.306,.052,.314,sand,M.STONE)
  if(j%3!==0)p.front(x+w*.235,y+h*.469,.054,w*.419,h*.873,tint(0xb2afa3,.897),M.BLINDS)
 }
}
function lantern(p,x,l){
 let v=p.sub(x,.222)
 v.box(0,2.536,.047,.088,.391,.109,ironwork,M.METAL)
 v.pipe([0,2.47,.074],[0,2.354,.216],.019,bronzed,M.METAL)
 v.pole(0,.266,2.196,.282,.063,0xffedc3,M.GLOW,.106,6)
 v.pole(0,.266,2.451,.095,.153,bronzed,M.METAL,.024,6)
 v.pole(0,.266,2.111,.111,.021,bronzed,M.METAL,.092,6)
 v.pole(0,.266,2.546,.071,.025,bronzed,M.METAL,.019,6)
 if(l)for(let j=0;j<6;j++){
  const u=j*pi/3
  v.pipe([.063*cos(u),2.189,.269+.063*sin(u)],[.112*cos(u),2.463,.269+.112*sin(u)],.009,ironwork,M.METAL)
 }
}
function lobby(p,l){
 const q=p.sub(center,-recess),t=2.558
 room(q,doorSpan,3.459,5.361,0xafa194,0x968476,white,floor)
 for(let s of [-1,1]){
  glazing(q,s*1.514,1.116,floor+.042,3.029,1,bronzed,l,.058,t,.057,.508)
  q.box(s*doorSpan/2,1.416,.639,.148,2.239,1.319,stone,M.STUCCO)
  q.box(s*(doorSpan*.5+.034),1.392,1.443,.133,2.301,.123,stone,M.STUCCO)
 }
 entry(q,0,.039,1.926,2.942,wood,l,'',true,2.503,floor,true)
 q.box(0,1.491,.122,1.866,.165,.069,wood,M.PLANK)
 if(l){
  for(let a of [-.926,-.074,.059,.946])q.box(a,1.451,.154,.134,2.144,.093,wood,M.PLANK)
  q.box(0,.473,.137,1.867,.129,.081,wood,M.PLANK)
  q.front(-1.383,1.645,.147,.314,.389,white)
  q.front(-1.383,1.706,.152,.297,.074,blue)
  q.front(-1.383,1.604,.156,.191,.043,green)
  q.front(1.384,1.479,.141,.441,.197,0x548288)
  for(let s of [-1,1]){
   q.box(s*.096,1.5,.208,.073,.359,.036,bronzed,M.METAL)
   q.pipe([s*.09,1.335,.262],[s*.09,1.674,.262],.024,silver,M.CHROME)
   q.box(s*.502,2.471,.214,.775,.118,.076,wood,M.PLANK)
   for(let y of [1.331,1.683])q.box(s*.089,y,.218,.037,.044,.097,silver,M.CHROME)
  }
  q.box(-.027,2.699,.188,1.332,.058,.051,bronzed,M.METAL)
  for(let x of [-1.319,1.311])q.pole(x,.55,2.665,.062,.099,0xffedc3,M.GLOW,.093,8)
  let desk=q.sub(-.656,-2.916)
  counter(desk,2.382,1.374,.896,wood,white,M.PLANK,floor)
  tablet(desk,-.223,-.074,1.413,l)
  pots(q,1.477,-1.457,rng(7823),l,1.133,0,floor)
  q.box(-1.072,1.942,-5.117,1.345,.977,.092,white,M.PLANK)
  q.front(-1.073,1.968,-5.053,1.259,.862,0x628085,M.PLANK)
 }
 // Shallow curved head of the entry survives as a real walk-through
 // opening. The soffit follows the curved trim all the way to the door.
 const half=doorSpan*.5,n=l?22:8
 const curve=i=>[half*(2*i/n-1),2.476+4*.366*(i/n)*(1-i/n)]
 let u=p.sub(center,.189)
 for(let i=0;i<n;i++){
  const [a,b]=curve(i),[A,B]=curve(i+1)
  p.b.quad(u.p(a,b,0),u.p(A,B,0),u.p(A,3.011,0),u.p(a,3.011,0),limestone,M.STUCCO)
  p.b.quad(u.p(a,b,-1.408),u.p(A,B,-1.408),u.p(A,B,0),u.p(a,b,0),sand,M.STUCCO)
 }
 archBand(p,center,2.475,.303,doorSpan,.365,.121,stone,M.STUCCO,l,24)
 for(let s of [-1,1])lantern(p,center+s*2.521,l)
 sign(u,0,3.346,.021,.838,.397,'87',ink,'Fraunces',660)
 sign(u,0,3.041,.021,1.001,.19,'ENCINA',ink,'Fraunces',659,3)
 u.box(0,3.163,.022,.721,.02,.022,ink,M.METAL)
 for(let [y,w,h,text]of [[4.637,4.471,.718,'The Dennis A. LeVett'],[4.119,4.462,.661,'Cardiovascular Care Center']]){
  if(l)sign(u,.024,y-.031,.018,w,h,text,0x978571,'Fraunces',561,0,false,true)
  sign(u,0,y,.056,w,h,text,ink,'Fraunces',561,0,false,true)
 }
}


function entry87(f,l){
 const h=roof,face=3.113
 for(let [x,w]of [[6.649,13.298],[24.056,13.129]]){
  f.box(x,(h+.063)/2,-.523,w,h-.063,1.046,sand,M.STUCCO)
  f.box(x,face+.039,.031,w,.043,.052,limestone,M.STUCCO)
  f.box(x,.24,.018,w,.268,.098,tint(sand,.887),M.CONCRETE)
 }
 f.box(center,(h+2.978)/2,-.137,6.238,h-2.978,.646,limestone,M.STUCCO)
 f.box(center,.207,-.491,4.296,.361,1.463,flag,M.STONE)
 for(let x of [center-3.049,center+3.049])f.box(x,3.421,.14,.281,6.337,.237,stone,M.STUCCO)
 lobby(f,l)
 for(let [j,x]of windows.entries()){
  const w=j%4===2?1.439:1.391
  archedWindow(f,x,3.992,w,1.416,l,j)
  if(x===sideEntry){
   const p=f.sub(x,.056)
   entry(p,0,0,1.354,2.539,wood,l,'',true,2.192,.315)
   p.box(0,1.219,.054,1.365,.096,.062,wood,M.PLANK)
   lunette(p,0,.085,1.402,2.548,.246,l)
   for(let s of [-1,1]){
    p.box(s*.769,1.472,.048,.153,2.285,.16,stone,M.STUCCO)
    p.box(s*.644,1.415,.122,.072,2.189,.091,wood,M.PLANK)
   }
   p.box(0,.167,.455,2.112,.291,.895,flag,M.CONCRETE)
   p.box(0,.135,1.501,2.143,.179,1.497,flag,M.CONCRETE)
  }else archedWindow(f,x,.784,w,1.572,l,11-j)
 }
 for(let x of [5.824,6.268,24.389])f.front(x,3.341,.023,.015,6.012,tint(sand,.899))
 if(l){
  f.pole(.086,.057,.112,6.294,.049,stone,M.METAL)
  f.disk(.624,2.472,.103,.115,.117,red,M.METAL)
  f.disk(.624,2.482,.118,.08,.08,0xde5040,M.METAL)
 }
}
function return87(f,l){
 f.box(width/2,(roof+.064)/2,-(depth+6.451)/2,width,roof-.064,depth-6.451,sand,M.STUCCO)
 for(let x of [6.606,24.036])f.box(x,(roof+.063)/2,-3.713,13.153,roof-.063,5.638,sand,M.STUCCO)
 f.box(width*.5,4.887,-3.937,5.113,2.677,6.112,limestone,M.STUCCO)
 for(let s of [0,1]){
  const p=f.sub(s*width,s?0:-depth,s?-pi/2:pi/2)
  for(let j=0;j<=9;j++){
   let x=1.711+3.099*j,skip=j===4&&s===1||j===0&&!s
   if(skip&&s)continue
   for(let k=0;k<2;k++){
    const y=k?3.952:1.079
    if(!k&&skip)continue
    if(j%3===1&&s){
     archedWindow(p,x,y,1.639,1.387,l,j+k)
     continue
    }
    pane(p,x,1.982,y,y+1.445,2,bronzed,j%2===k?M.BLINDS:M.WINDOW,l,.072,y+1.203,.052)
    p.box(x,y-.076,.075,2.113,.136,.221,limestone,M.STUCCO)
   }
  }
  for(let x of [6.226,24.141]){
   p.box(x,3.233,.056,.201,6.245,.147,stone,M.STUCCO)
   if(l)p.pole(x+.168,.107,.126,6.399,.068,stone,M.METAL)
  }
  p.box(depth*.5,3.291,.029,depth,.058,.072,stone,M.STUCCO)
  if(s){
   let q=p.sub(14.137,.083)
   entry(q,0,0,1.92,2.421,bronzed,l,'',true,2.187,.194)
   q.box(0,2.677,.527,2.94,.147,1.274,stone,M.CONCRETE)
   q.box(0,2.732,1.162,2.983,.088,.058,oxidized,M.METAL)
   for(let i of [-1,1]){
    q.pipe([i*1.191,2.712,.992],[i*1.191,3.318,.006],.017,ironwork,M.METAL)
    q.box(i*1.117,1.427,.087,.078,.278,.112,oxidized,M.METAL)
   }
   q.front(0,1.135,.097,1.814,.089,white)
   let locker=p.sub(12.724,.41)
   locker.box(0,.764,.014,1.688,1.266,.703,oxidized,M.METAL)
   locker.box(0,1.425,.021,1.754,.087,.757,cool,M.METAL)
   for(let i=0;i<3;i++){
    let a=-.537+.538*i
    locker.box(a,.767,.353,.501,1.191,.071,0xadb3b2,M.METAL)
    if(l)for(let j=0;j<7;j++)locker.front(a,.291+.048*j,.396,.342,.022,slate)
    locker.front(a+.111,.995,.394,.044,.192,slate)
   }
  }
 }
 let u=f.sub(width*.5,-depth,pi)
 for(let i=-4;i<5;i++){
  const x=i*3.207
  pane(u,x,2.093,3.811,5.34,2,bronzed,i%2?M.BLINDS:M.WINDOW,l,.109,5.096,.044)
  if(i!==-3&&i!==2) pane(u,x,2.089,1.422,2.642,2,bronzed,M.BLINDS,l,.112)
  else{
   let d=u.sub(x,.114)
   d.box(0,1.213,.019,1.429,2.249,.131,bronzed,M.METAL)
   d.box(0,1.217,.114,1.318,2.128,.094,tint(sand,.892),M.METAL)
   d.box(.39,1.17,.213,.191,.042,.08,slate,M.METAL)
   if(l)barnLamp(d,0,2.611,.095,l)
  }
 }
 if(l)for(let x of [-14.798,-11.391,-2.042,4.389,14.713])u.pole(x,.085,.114,6.535,.065,stone,M.METAL)
}
// Behind the lower parapet a long mechanical screen steps up around
// a glazed light well. The roof survey records two equipment heights.
function roof87(f,l){
 f.flat(width*.5,roof+.009,-depth*.5,width,depth,0xb4b3ad,M.ROOF)
 for(let [x,z,d,a]of [[width/2,0,width,0],[0,-depth/2,depth,pi/2],[width/2,-depth,width,pi],[width,-depth/2,depth,-pi/2]]){
  let u=f.sub(x,z,a)
  u.box(0,(parapet+roof)*.5,-.098,d+.027,parapet-roof+.046,.196,limestone,M.STUCCO)
  u.box(0,parapet-.187,.028,d+.237,.112,.358,stone,M.STONE)
  u.box(0,parapet-.091,.06,d+.319,.147,.451,limestone,M.STUCCO)
  u.box(0,parapet+.018,.071,d+.517,.064,.504,warmWhite,M.METAL)
  if(l)u.box(0,parapet-.242,.108,d+.219,.032,.188,tint(sand,.799),M.STUCCO)
 }
 let p=f.sub(14.661,-17.846)
 p.box(0,6.616,0,8.82,.746,8.021,cool,M.METAL)
 p.box(0,7.021,0,8.685,.126,7.881,skylight,M.GLASS)
 for(let k=-4;k<=4;k++)p.box(1.077*k,7.139,0,.058,.117,8.124,silver,M.METAL)
 for(let k=-3;k<=3;k++)p.box(0,7.144,1.306*k,8.836,.102,.063,silver,M.METAL)
 let v=f.sub(15.368,-25.097)
 v.box(0,6.351,-.124,21.516,.252,6.965,oxidized,M.ROOF)
 for(let [x,z,d,a]of [[0,-3.48,21.511,pi],[10.725,0,6.827,-pi/2],[-10.715,0,6.811,pi/2],[-7.921,3.29,5.649,0],[7.925,3.29,5.636,0]]){
  const q=v.sub(x,z,a)
  q.box(0,7.314,0,d,1.802,.099,cool,M.METAL)
  q.box(0,8.208,0,d+.067,.083,.196,oxidized,M.METAL)
  if(l)for(let i=0;i<12;i++)q.box(0,6.523+i*.135,.053,d,.069,.041,0x8c8a89,M.METAL)
 }
 for(let k of [-1,1])for(let i=0;i<3;i++){
  const q=v.sub(k*(6.879+i*.843),2.197-i*2.254)
  q.box(0,7.16,0,2.778,1.478,1.825,oxidized,M.METAL)
  q.box(0,7.924,0,2.789,.081,1.903,cool,M.METAL)
  q.pole(0,0,7.966,.099,.791,slate,M.METAL,.784,11)
  if(l)for(let d=0;d<13;d++)q.box(0,6.611+.084*d,.916,2.54,.027,.036,ironwork,M.METAL)
 }
 v.box(0,7.398,-.478,8.268,1.934,3.232,silver,M.METAL)
 v.flat(0,8.379,-.478,7.985,2.987,cool,M.ROOF)
}


function ramp(f,l){
 const v0=-1.165,dist=2.174
 for(let [a,b]of [[v0,rampTop],[rampTop,2.913],[2.913,rampFoot]]){
  
  f.beam([center,mainRamp(a)-.049,a],[center,mainRamp(b)-.049,b],.098,4.348,flag,M.CONCRETE)
  if(l)f.beam([center,mainRamp(a)+.001,a],[center,mainRamp(b)+.001,b],.003,.015,tint(flag,.864),M.STONE)
  f.box(center,mainRamp(b),b,4.34,.003,.018,0x978c82,M.CONCRETE)
  for(let s of [-1,1]){
   const x=center+dist*s
   f.b.quad(f.p(x,.089,a),f.p(x,.089,b),f.p(x,mainRamp(b)-.006,b),f.p(x,mainRamp(a)-.006,a),cool,M.CONCRETE)
  }
 }
 for(let i of [0,1]){
  const x=posts[i][0]
  for(let z of [.512,1.968,3.697,5.378]){
   f.pole(x,z,mainRamp(z)-.032,.872,.024,railcolor,M.METAL,.024,7)
   f.pole(x,z,mainRamp(z)-.005,.068,.067,terra,M.METAL,.066,8)
  }
  for(let dy of [.408,.86]){
   const at=z=>[x,mainRamp(z)+dy,z]
   trace(f,[at(.483),at(1.968),at(3.697),at(5.378)],.028,railcolor)
   if(l&&dy>.6)trace(f,[at(5.356),[x,mainRamp(5.42)+dy-.034,5.451],[x,mainRamp(5.43)+dy-.114,5.451],[x,mainRamp(5.416)+dy-.129,5.378]],.023,railcolor)
  }
 }
}
function gardens87(f,l){
 let R=rng(6237)
 for(let [x,w]of [[6.541,13.201],[22.094,8.752]]){
  const p=f.sub(x,2.608)
  p.box(0,.122,0,w,.045,4.986,0x7b5337,M.SOIL)
  for(let i=0;i<round(w/.46);i++){
   const X=i*.46-w*.5+.193
   let q=i%4
   if(l)tuft(p,X,.143,2.307,.831,R.b(.359,.781),0x708843,R)
   if(q>0||X>8.81)bush(p,X,.153,1.996,.371,R.b(.416,.733),R.pick([0x7b822f,0x5a7333,0x557545]),R,l,q===2?0xe4a53b:0)
  }
 }
 for(let [x,z]of fangs){
  const r=R.b(.451,.82),h=x>18?1.587:1.004
  if(x>10&&x<13&&l){
   let p=f.sub(x,z)
   for(let k=0;k<46;k++){
    const u=R.b(0,pi*2),a=R.b(.217,.993),v=p.sub(0,0,u)
    const y=1.645-a*.551
    let A=v.p(0,.166,0),B=v.p(a*.563,y*.839,-.037),D=v.p(a*.573,y*.809,.067),C=v.p(a,y,.026)
    p.b.tri(A,B,D,0x65722c,M.MATTE)
    p.b.tri(B,C,D,R.pick([0x67723b,0x7c863e,0x73864c]),M.MATTE)
   }
  }else{
   bush(f,x,.148,z,r,h,x>18?oldrose:olive,R,l)
   bush(f,x-.339,.152,z-.419,r*.93,h*.921,x>18?ruby:green,R,l)
  }
 }
 if(l){
  for(let [x,z,h]of [[18.512,1.237,1.259],[20.368,2.411,1.533],[24.845,2.683,1.381],[10.959,2.148,1.322],[8.623,1.536,.885],[6.918,3.521,.732]]){
   bush(f,x,.129,z,.871,h,x>18?R.pick([0x602331,0x6b2e45,0x755345]):R.pick([olive,0x687535]),R,l)
  }
  for(let k=0;k<10;k++){
   let X=R.b(18.991,24.511)
   bush(f,X,.165,R.b(3.68,4.61),.441,.648,olive,R,l,0xf6c348)
  }
 }
 // Short loading restriction signs on either side of the curb cut.
 let n=f.sub(11.626,5.031)
 n.pole(0,0,.136,2.193,.034,cool,M.METAL)
 n.box(0,2.055,0,.381,.686,.051,white,M.METAL)
 n.front(0,2.315,.031,.364,.141,green)
 sign(n,0,2.319,.039,.282,.103,'3 MIN',white,'Sans',635)
 sign(n,0,2.117,.038,.341,.077,'LOADING',green,'Sans',699)
 sign(n,0,2.022,.038,.232,.075,'ZONE',green,'Sans',699)
 sign(n,0,1.926,.038,.241,.071,'ONLY',green,'Sans',699)
 if(l)n.sub(0,-.031,pi).front(0,2.055,.001,.369,.671,silver,M.METAL)
}
function street87(f,l){
 let v=village(f.b)
 for(let s of [apron,easement,parking,roadWalk])s.draw(f.b)
 ramp(f,l)
 gardens87(f,l)
 let p=v.sub(148.699,-84.957,-.0176)
 for(let i=0;i<18;i++)p.flat(.436+i*2.634,rampLow+.004,0,.023,1.828,0x8d877e,M.CONCRETE)
 for(let [x,w]of [[3.847,7.53],[9.91,4.121],[15.954,7.636],[22.839,5.736],[32.645,13.205]]){
  p.box(x,rampLow-.048,.921,w,.133,.18,x>12&&x<20?white:flag,M.CONCRETE)
 }
 let m=v.sub(...meter)
 m.pole(0,0,.127,9.743,.157,bark,M.PLANK,.086,8)
 m.box(0,8.209,0,1.072,.129,.127,tint(bark,1.176),M.PLANK)
 for(let x of [-.369,.369]){
  m.pole(x,0,8.263,.227,.063,oxidized,M.METAL,.084,8)
  m.pole(x,0,8.367,.059,.093,cool,M.METAL)
 }
 for(let j=0;j<3;j++){
  m.pole(0,0,1.183+.129*j,.092,.163,j===1?0xaca231:white,M.METAL,.157,9)
 }
 let q=v.sub(183.609,-104.138,-pi/2)
 pointSign(q,.662,.031,pi,parking.y,white,1.212)
 pointSign(q,-8.174,.479,pi,parking.y,white,1.092)
 if(l){
  for(let s of [-1,1]){
   let pts=[]
   for(let i=0;i<=10;i++){
    let t=i*.1
    pts.push([145.688+s*.389+38.211*t,8.197+.268*t-3.116*(1-t)*t,-84.53+.762*t])
   }
   trace(v,pts,.018,black,M.METAL,5)
  }
  q.flat(.197,.176,1.391,17.583,.097,oldrose,M.WHITELINE)
  for(let i=0;i<8;i++)q.sub(2.947+i*1.047,.866,.664).flat(0,.178,.041,.861,.068,white,M.WHITELINE)
  let s=q.sub(8.912,-1.494)
  s.pole(0,0,.124,2.241,.029,oxidized,M.METAL)
  s.box(0,2.079,0,.433,.746,.039,white,M.METAL)
  s.front(0,2.294,.027,.402,.178,red)
  sign(s,0,2.311,.039,.352,.078,'ONE WAY',white,'Sans',709,1)
  sign(s,0,2.05,.041,.321,.099,'EXIT',red,'Sans',623,2)
  sign(s,0,1.9,.041,.328,.098,'ONLY',red,'Sans',623,2)
 }
}
export const levettBuilding={51568(b,r,l){
 const f=shell(b)
 entry87(f,l)
 return87(f,l)
 roof87(f,l)
 street87(f,l)
}}

