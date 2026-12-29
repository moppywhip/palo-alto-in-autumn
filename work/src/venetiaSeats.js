// Curved canework bistro chairs, terracotta vinyl seats and coffee service.
import {steaming} from './kettle.js'
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {venetiaSeats,top,shelf} from './venetiaPlan.js'
import {sign} from './atlas.js'

const cane=0xca8850,bamboo=0xa16437,red=0xa32223
const iron=0x28272a,ivory=0xeee7d9,bone=0xe9daca
const wood=M.PLANK,steel=M.METAL,cloth=M.FABRIC,cup=M.GLAZE
function umbrella(q,l,r,c){
 const top=2.771+.055*(r-1)
 q.pole(0,0,.071,top,.024,iron,steel,.027,7)
 q.pole(0,0,top+.013,.091,.039,iron,steel,.031,6)
 q.ball(0,top+.094,0,.046,iron,steel)
 const f=q.sub(0,0,.261),pt=(a,d,h)=>f.p(cos(a)*r*d,top-h,sin(a)*r*d)
 for(let j=0;j<8;j++){
  const a=j*pi/4,b=a+pi/4
  const A=pt(a,1,.443),B=pt(b,1,.443),U=pt(a,.457,.125),V=pt(b,.457,.125)
  f.b.quad(A,B,V,U,tint(c,j%2?.996:1.05),cloth)
  f.b.tri(U,V,pt(0,0,0),tint(c,1.089),cloth)
  if(l===2){
   f.b.tube(A,B,.008,.008,tint(c,.799),cloth,5,false)
   f.b.tube(pt(a,1,.458),pt(a,.453,.147),.015,.019,0x50433b,steel,5,false)
   f.b.tube(pt(a,.453,.147),pt(0,0,.764),.009,.018,0x4a3e35,steel,5,false)
   f.b.tube(pt(a,.453,.146),pt(0,0,.01),.015,.018,0x514742,steel,5,false)
  }
 }
}
function bistro(q,l,wineRoom,guest){
 const fabric=wineRoom?0x91322a:0xac2527
 const legs=wineRoom?0x442f24:bamboo
 q.pole(0,0,.407,.038,.211,legs,wood,.218,l===2?14:7)
 q.pole(0,0,.442,.038,.221,fabric,cloth,.206,l===2?15:8)
 for(let s of [-1,1]){
  q.pipe([s*.171,.006,.191],[s*.128,.408,.143],.014,legs,wood,.018,5)
  q.pipe([s*.186,.006,-.208],[s*.128,.455,-.163],.014,legs,wood,.019,5)
  if(l===2){
   q.pipe([s*.134,.166,-.192],[s*.147,.167,.17],.011,cane,wood,.011,5)
   q.pipe([s*.162,.34,.141],[s*.121,.468,-.165],.014,legs,wood,.014,5)
  }
 }
 const root=(a,d=0)=>[.242*sin(a),.453+d*(.403-.097*(1-cos(a))),-.202*cos(a)-.082*d+.002]
 const n=l===2?9:4
 for(let i=0;i<n;i++){
  const a=(i/n-.5)*2.965,b=((i+1)/n-.5)*2.965
  const A=root(a,1),B=root(b,1),C=root(a,.231),D=root(b,.231)
  q.pipe(A,B,.017,cane,wood,.017,5,false)
  q.b.quad(q.p(...D),q.p(...C),q.p(...A),q.p(...B),tint(fabric,.877+.132*cos(a*4.124)),cloth)
  if(l===2){
   q.pipe(C,D,.014,cane,wood,.014,5,false)
   for(let j=0;j<5;j++){
    const d=.342+j*.132
    const m=root(a,d),u=root(b,d)
    m[2]-=.021;u[2]-=.021
    q.b.quad(q.p(...m),q.p(...u),q.p(u[0],u[1]+.011,u[2]),q.p(m[0],m[1]+.011,m[2]),j%2?0xd74632:0x821522,cloth)
   }
  }
 }
 for(let s of [-1,1]){
  let p=root(s*1.481,1)
  q.pipe(p,[s*.141,.419,-.123],.016,cane,wood,.015,6)
  q.pipe(p,[s*.161,.411,.139],.016,cane,wood,.019,6)
  q.pipe([s*.162,.416,.149],root(s*.853,.531),.011,cane,wood,.014,5)
  q.pipe([s*.161,.011,.188],[s*.161,.049,.186],.019,iron,steel,.019,5,false)
 }
 if(l===2&&!wineRoom){
  sign(q.sub(0,-.276,pi),0,.716,0,.208,.047,'Venetia',0xf6cb74,'Fraunces',500,1)
  if(!guest)for(let i=0;i<9;i++){
   const a=i*pi/9
   q.pipe([-.171*cos(a),.479,-.171*sin(a)],[.171*cos(a),.479,.171*sin(a)],.004,0xbd3425,cloth,.004,4,false)
  }
 }
}
function roundStool(q,l,high,k){
 const h=high?.741:.451,c=high&&k==='high'?0xb33b1f:red
 for(let x of [-1,1])for(let z of [-1,1]){
  q.pipe([.153*x,0,.153*z],[.126*x,h-.074,.126*z],.017,iron,steel,.018,5)
  if(high){
   const y=.244
   q.pipe([.146*x,y,.146*z],[.146*(x===z?x:-x),y,.146*(x===z?-z:z)],.012,iron,steel,.012,5)
  }
 }
 q.pole(0,0,h-.124,.053,.207,iron,steel,.203,9)
 q.pole(0,0,h-.092,.084,.204,c,M.VINYL,.204,l===2?14:8)
 q.pole(0,0,h-.016,.028,.204,tint(c,1.116),M.VINYL,.192,l===2?14:8)
 if(l===2&&high)q.pole(0,0,h-.095,.011,.211,0x9c6536,steel,.211,12,false)
}
function smallFlower(f,seed){
 const r=rng(seed)
 f.pole(0,0,.001,.104,.035,0x99958d,M.CHROME,.046,7)
 f.pole(0,0,.094,.022,.047,0x89837b,M.CHROME,.032,7)
 for(let j=0;j<6;j++){
  const x=r.b(-.058,.061),z=r.b(-.04,.04),y=r.b(.146,.203)
  f.pipe([0,.071,0],[x,y,z],.0036,0x628058,0,.003,4,false)
  if(j<2)f.ball(x,y,z,.021,r.pick([0x385524,0x5a843b]),0,.021,.046,5)
  else f.ball(x,y,z,.022,r.pick([0xf4964f,0xffb432,0xfeb74b,0xef552d]),M.FABRIC,.027,.021,5)
 }
}
export function espresso(q,l,id=0){
 q.pole(0,0,.004,.013,.072,bone,cup,.091,11)
 q.pole(0,0,.019,.01,.061,ivory,cup,.089,11)
 q.pole(0,0,.02,.031,.037,ivory,cup,.047,10)
 q.pole(0,0,.05,.052,.047,0xfaf0df,cup,.051,11)
 q.pole(0,0,.099,.006,.046,id%3?0x9a632e:0x5e371e,cup,.048,11)
 if(l===2)steaming(q,0,.106,0,.782)
 if(l!==2)return
 q.ring(.049,.065,0,.017,.017,.008,ivory,cup,8,-pi*.64,pi*.61)
 q.front(0,.077,.053,.029,.004,0x95291e,M.FABRIC)
 for(let s of [-1,1])q.pipe([s*.021,.043,.041],[s*.006,.088,.052],.002,0xc3341e,0,.002,4)
 if(id%3){
  q.pole(0,0,.106,.001,.022,ivory,cup,.021,10)
  for(let i=-1;i<=1;i++){
   const z=.019*i
   q.ball(0,.107,z,.018+.006*i,0xf2d6b3,cup,.003,.011,7)
  }
 }
 q.pipe([-.072,.03,-.047],[-.037,.038,.072],.003,0xb7b9ba,M.CHROME,.003,4)
 q.ball(-.067,.032,-.038,.012,silver,M.CHROME,.004,.017,5)
}
const silver=0xb6b6b7
export function wineglass(q,l,redWine=true){
 q.pole(0,0,0,.008,.036,silver,M.CHROME,.029,9)
 q.pole(0,0,.004,.094,.004,silver,M.CHROME,.004,6)
 q.pole(0,0,.096,.032,.018,redWine?0x54201b:0xdcbb67,cup,.041,10)
 q.pole(0,0,.128,.034,.041,redWine?0x731620:0xe1c071,cup,.041,10)
 q.pole(0,0,.164,.038,.04,0x260000,78,.034,10,false)
 if(l===2){
  q.pole(0,0,.20,.003,.034,0xd1cdbf,M.CHROME,.035,10,false)
  q.pipe([0,.13,.042],[.015,.198,.033],.0016,ivory,M.CHROME,.0011,4)
 }
}
function bistroTable(q,l,type,r,c,id){
 const curb=type==='curb',salon=type==='salon'
 const brass=0xad732c,R=salon?.344:.316
 q.pole(0,0,.022,.037,.206,iron,steel,.134,9)
 q.pole(0,0,.047,top-.083,.041,iron,steel,.031,7)
 q.pole(0,0,top-.082,.051,.151,iron,steel,.218,9)
 q.pole(0,0,top-.051,.042,R,brass,steel,R,l===2?16:8)
 q.pole(0,0,top-.011,.012,R-.016,salon?0xa06132:0xe39938,wood,R-.016,l===2?16:8)
 if(r)umbrella(q,l,r,c)
 if(!l)return
 if(type==='booth')smallFlower(q.sub(.022,.197,0,top),id+21)
 else if(l===2&&!r&&id%2)smallFlower(q.sub(-.008,-.124,0,top),id)
 if(l===2&&id%4!==3){
  for(let s of [-1,1]){
   const a=q.sub(s*.161,.045*sin(id+s),s*.828+id,top+.001)
   if(salon)wineglass(a,l,(id+s)%3!==0)
   else espresso(a,l,id+s)
  }
  if(!salon&&!r){
   const t=q.sub(.056,-.168,.15*sin(id),top+.002)
   t.box(0,.002,0,.066,.005,.11,ivory,M.FABRIC)
   t.box(0,.008,0,.045,.007,.078,0xa97142,M.MATTE)
  }
 }
}
export function furniture(b,l){
 if(!l)return
 let id=0
 venetiaSeats(b,(q,type,r,c)=>bistroTable(q,l,type,r,c,id++),(q,type,guest)=>{
  if(type==='banquette')return
  if(type==='cane'||type==='curb'||type==='salon')bistro(q,l,type==='salon',guest)
  else roundStool(q,l,type!=='low',type)
  if(guest&&l===2&&type==='high')espresso(q.sub(-.04,.513,.31,shelf),l,guest)
  if(guest&&l===2&&type==='bar')wineglass(q.sub(.013,.554,0,shelf),l,guest%2)
 })
}
