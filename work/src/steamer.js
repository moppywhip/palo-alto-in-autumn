// Pressed bamboo rings, pleated skins, green chopsticks, and the
// stainless open line at the end of the dining room at 209 University.
import {M,TAU,sin,cos,tint} from './palette.js'
import {vessel} from './ceramic.js'
import {plateStack,oil} from './cookware.js'
import {glass} from './display.js'
import {tables209,top} from './steamPlan.js'
const soy=0x28130b,sauce=0xa33316,pea=0x568029,lime=0x90b444
const food=M.MATTE,bamboo=0xceb071,bark=0x907349,oak=0xbc7539,elm=0x7e4225
const iron=0x282322,paper=0xf6f1df,ivory=0xe6e1d6,steel=0xb0aea9,dark=0x656766
const wood=M.MAPLE,metal=M.METAL,glaze=M.GLAZE
const plate=[[.512,0,.6],[.608,.115,.82],[1,.933],[.962,1],[.716,.419],[.601,.334,.81]]
const cup=[[.608,0,.624],[.752,.091],[1,.962],[.957,1],[.873,.792,.77],[.818,.781,.75,0xb97821]]
const dish=[[.613,0,.673],[1,.93],[.955,1],[.83,.711,.769],[.761,.697,.826,soy]]
const tray=[[.858,0,.689],[.975,.096,.784],[1,.973],[.96,1],[.912,.271,.678],[.862,.22,.834,paper,food]]
const pleat=[
 [.566,0,0,.7],[.929,.102,0,.823],[1,.496,.036,.98],[.815,.834,.129,1],
 [.44,.908,.24,1],[.226,.983,.325,1],[.078,1,.124,.912]
]
// Pinched tops twist gradually toward one side. Small shifts in the
// angle of each wrapper prevent the folds from lining up in the tray.
function dumpling(q,type,seed){
 const bun=type===1,shrimp=type===0,pork=type===2
 const c=shrimp?0xeadccf:bun?0xfff6dd:pork?0xdba545:0xbbb77b
 const H=bun?.051:pork?.036:.041,R=bun?.032:.027
 const b=q.b,n=16,start=b.vi,L=pleat.length
 b.space(n*L+1,n*((L-1)*6+3))
 for(let j=0;j<n;j++){
  for(let i=0;i<L;i++){
   const [r,h,m,o]=pleat[i],a=j*TAU/n+.413*h
   const k=j%2?1:-1
   const v=r*(1+k*m),x=R*v*cos(a),y=H*h,z=(shrimp?1.36:1.062)*R*v*sin(a)
   const p=q.p(x,y-.004*sin(a*3+seed)*h,z)
   const A=a+k*m*1.91+q.a,e=(i-2.35)*.394
   b.vert(p,[cos(A)*cos(e),sin(e),sin(A)*cos(e)],pork&&i>3?0xd89059:c,food,x,y,o*(1+k*m*.35))
  }
 }
 const center=b.vert(q.p(0,H*.971,0),[0,1,0],c,food,0,0,.94)
 for(let j=0;j<n;j++){
  const p=start+j*L,v=start+((j+1)%n)*L
  for(let i=0;i<L-1;i++){
   b.idx(p+i,p+i+1,v+i);b.idx(v+i,p+i+1,v+i+1)
  }
  b.idx(center,v+L-1,p+L-1)
 }
 if(pork)q.ball(.002,.037,-.001,.008,0xe7521c,food,.004,.008,5)
}
function steamer(q,l,type=0){
 if(l<2){
  q.pole(0,0,0,.082,.103,bamboo,wood,.114,9)
  q.pole(0,0,.067,.015,.115,bark,wood,.114,9,false)
  return
 }
 vessel(q,0,0,0,.242,.081,.242,bamboo,wood,tray,18)
 for(let y of [.011,.062,.076]){
  q.pole(0,0,y,.005,y<.04?.119:.123,bark,wood,y<.04?.119:.123,18,false)
 }
 for(let s of [-1,1])q.box(.119*s,.046,-.006,.006,.052,.03,0xb99361,wood)
 // Little perforations showing through the waxed lining.
 for(let i=0;i<10;i++){
  const t=TAU*i/10
  q.pole(.093*sin(t),.093*cos(t),.018,.001,.004,bark,food,.004,5)
 }
 const n=type===2?4:3
 for(let i=0;i<n;i++){
  const t=i*TAU/n+.791
  dumpling(q.sub(.054*cos(t),.054*sin(t),t-.213,.019),type,i)
 }
}
function tea(f,l,k,placed){
 const q=f.sub(0,0,0,top)
 if(l===1){
  q.pole(-.216,.476,0,.091,.028,paper,glaze,.042,6)
  if(!placed)q.pole(0,.417,0,.029,.086,paper,glaze,.109,9)
  return
 }
 // Tear-drop teacup, saucer of dark vinegar, lime-green resin sticks.
 vessel(q,-.207,0,.442,.086,.083,.086,paper,glaze,cup,10)
 vessel(q,.164,0,.422,.092,.037,.092,ivory,glaze,dish,10)
 q.box(-.129,.004,.441,.075,.007,.204,0xf6e8cc,M.FABRIC)
 if(!placed){
  vessel(q,0,0,.423,.199,.033,.199,paper,glaze,plate,14)
  const c=q.sub(0,.419,.091)
  for(let i of [-1,1])
   c.pipe([-.121,.032,.007*i],[.113,.037,.014*i],.003,lime,glaze,.005,5)
 }
 if(k%4===3){
  q.pole(-.066,.605,.008,.033,.018,iron,glaze,.016,7)
  q.pole(-.066,.605,.037,.095,.029,0x462110,glaze,.025,8)
  q.pole(-.066,.605,.127,.016,.021,sauce,glaze,.024,8)
  q.pipe([-.066,.124,.605],[-.029,.148,.604],.009,sauce,glaze,.005,6)
 }
}
function greens(p,k){
 vessel(p,0,0,0,.243,.035,.174,paper,glaze,plate,14)
 for(let i=0;i<11;i++){
  const a=2.394*i+k,x=.015*Math.sqrt(i)*cos(a),z=.015*Math.sqrt(i)*sin(a)
  const y=.051-.0028*i
  const q=p.sub(x,z,a,y)
  q.ball(0,0,0,.046,i%3?pea:0x2d4e1d,food,.009,.021,6)
  q.pipe([.024,.004,.003],[.063,.011,.002],.005,0xa7bb57,food,.008,5)
 }
}
function leg(p,x,z,h){
 p.box(x,h*.5,z,.033,h,.033,iron,metal)
}
function diningChair(q,l,i){
 let ash=tint(0xa56a3f,.911+.133*sin(i*1.901))
 q.box(0,.434,0,.436,.081,.424,ash,wood)
 q.box(0,.763,-.211,.444,.176,.049,ash,wood)
 if(l)for(let s of [-1,1]){
  leg(q,.196*s,.163,.415)
  leg(q,.196*s,-.203,.869)
  q.box(.196*s,.307,-.019,.021,.032,.39,iron,metal)
 }
 if(l===2){
  q.box(0,.419,0,.43,.039,.441,elm,wood)
  q.box(0,.652,-.212,.411,.022,.034,iron,metal)
  q.box(0,.144,-.014,.391,.022,.027,iron,metal)
  for(let s of [-1,1])q.box(0,.141,s*.176,.378,.021,.028,iron,metal)
 }
}
export function dining209(b,l){
 tables209(b,(q,w,d,i,bar)=>{
  const family=i===14
  q.box(0,top-.041,0,w,.082,d,oak,wood)
  if(!l)return
  q.box(0,top-.111,0,w-.097,.068,d-.063,elm,wood)
  if(bar){
   q.box(0,.333,-.155,w-.06,.664,.436,elm,wood)
   q.box(0,.904,-.249,w+.122,.317,.19,oak,wood)
   glass(q,0,w,1.019,1.602,-.334,.108)
   q.box(0,1.023,-.314,w+.144,.051,.167,oak,wood)
   for(let i=-3;i<=3;i++){
    q.pole(i*.711,-.327,1.007,.625,.012,steel,M.CHROME,.012,6)
    q.box(i*.711,1.587,-.325,.073,.034,.052,steel,metal)
   }
  }else for(let x of [-1,1])for(let s of [-1,1])leg(q,x*(w/2-.062),s*(d/2-.062),top-.12)
  if(l===2){
   const n=Math.round(w/.176)
   for(let j=1;j<n;j++)q.box(w*(j/n-.5),top-.001,0,.0028,.004,d-.006,0x864222,wood)
   if(family)for(let k=-2;k<=2;k++)if(k%2)greens(q.sub(k*.704,0,.063,top),k)
  }
 },(q,k,i,bar,table)=>{
  diningChair(q,l,i)
  if(!l)return
  tea(q,l,i,k>0)
  if(k>0)steamer(q.sub(0,.424,.697*i,top+.002),l,i%4)
 })
}


function orchid(q){
 vessel(q,0,0,0,.198,.217,.198,ivory,glaze,[[.67,0,.61],[.87,.071],[1,1],[.823,.912,.592,soy]],12)
 for(let s of [-1,1]){
  let old=[0,.19,0]
  for(let i=1;i<=8;i++){
   let next=[s*.12*sin(.326*i),.19+.68*sin(i*.237)+s*.048,i*.017]
   q.pipe(old,next,.004,pea,food,.004,5)
   old=next
   if(i<4)continue
   const [x,y,z]=old
   const v=q.sub(x,z,.28*sin(i),y)
   for(let k=0;k<5;k++){
    const a=k*TAU/5
    v.ball(.023*sin(a),.023*cos(a),0,.024,k%2?0xd54494:0xec74af,food,.021,.008,6)
   }
   v.ball(0,0,.008,.012,0xffcf67,glaze,.013,.01,6)
  }
  for(let i=0;i<3;i++){
   const f=q.sub(.047*s,0,s*.85*i,.23)
   f.ball(.041*s,.018,.004,.13,0x35501e,food,.018,.036,6)
  }
 }
}
export function steamKitchen(f,l){
 const q=f.sub(0,-15.998)
 q.box(.613,.459,-.256,4.562,.916,.591,dark,metal)
 q.box(.613,.919,-.255,4.608,.059,.633,steel,metal)
 q.box(0,1.409,-5.618,5.91,3.402,.2,0xb8b8b6,metal)
 q.box(.41,2.577,-4.894,4.903,1.368,.967,steel,metal)
 q.box(.133,.451,-4.931,5.47,.901,1.141,dark,metal)
 q.box(.133,.916,-4.936,5.538,.067,1.172,steel,metal)
 q.box(-2.193,2.273,-2.012,1.512,4.716,.211,0xd1c09d,M.STUCCO)
 q.box(-2.195,1.147,-1.881,1.054,2.289,.102,0x523123,wood)
 q.box(-2.528,.528,.529,.82,1.056,1.092,elm,wood)
 q.box(-2.528,1.081,.529,.871,.051,1.115,oak,wood)
 q.box(-2.341,1.213,.484,.23,.213,.166,iron,metal)
 q.box(.47,3.231,-2.682,5.332,.136,5.543,dark,metal)
 if(!l)return
 orchid(q.sub(-2.637,.873,0,1.109))
 q.box(-2.214,1.432,-1.802,.248,.152,.015,ivory,M.GLAZE)
 q.pole(-1.825,-1.792,1.011,.231,.014,steel,metal,.014,6)
 for(let j=-2;j<=2;j++)q.box(j,3.114,-2.879,.12,.044,4.845,0xfff7e6,M.GLOW)
 for(let j=-3;j<=3;j++){
  const x=.414+j*.673
  q.box(x,2.426,-4.37,.642,.772,.101,dark,metal)
  q.box(x,.486,-4.347,.63,.691,.064,steel,metal)
  q.box(x,.744,-4.293,.436,.031,.032,iron,metal)
  q.box(x,1.396,-5.496,.659,.898,.056,tint(steel,1+.137*cos(j*1.33)),metal)
  if(l===2)for(let i=-4;i<=4;i++)q.box(x+.063*i,2.426,-4.289,.024,.722,.092,steel,metal)
  if(j<1){
   q.pole(x,-4.842,.962,.114,.193,iron,metal,.224,14)
   q.pole(x,-4.842,1.013,.199,.137,0x373638,metal,.309,14,false)
   q.pipe([x,1.169,-4.608],[x+.202,1.232,-4.312],.022,iron,M.MATTE)
   q.pipe([x-.083,1.101,-4.875],[x+.164,1.451,-4.594],.012,steel,metal)
   q.pole(x,-5.243,1.237,.256,.018,steel,M.CHROME,.018,7)
   q.pipe([x,1.476,-5.243],[x,1.476,-4.957],.017,steel,M.CHROME)
  }else q.pole(x,-4.981,.951,.34,.244,steel,metal,.244,14)
 }
 if(l<2)return
 for(let i=0;i<6;i++){
  const x=1.586+i*.211
  oil(q,l,x,.952,-4.552,.237+.087*cos(i*2.73),i%2?soy:0xddad42)
  q.pole(x,-.251,.95,.149,.076,steel,metal,.085,10)
  q.pole(x,-.251,1.096,.008,.077,i%2?pea:sauce,food,.078,10)
 }
 for(let i=0;i<3;i++){
  const x=-1.392+i*.276
  plateStack(q,l,x,-.262,.953,.211,paper,3+i)
  for(let j=0;j<3+i;j++)steamer(q.sub(x+.724,-.232,0,.951+j*.082),1)
 }
 for(let i=0;i<4;i++)q.box(.376+i*.232,.977,-.246,.207,.058,.372,ivory,glaze)
}
