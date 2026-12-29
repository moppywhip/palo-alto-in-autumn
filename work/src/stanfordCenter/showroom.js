// 163A is a different showroom from the one on University Avenue.
// Share only the construction of the sample blinds and curtains.
import {M,pi,cos,sin,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {letters} from '../stanfordMall/shopfront.js'
import {shadeSample} from '../ramonaShade.js'
import {cushion} from './upholstery.js'
import {shade as u} from './gPlan.js'
import {pane,shell,lamps,shopDoor,visit,sides,rug,paper,furnishing} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'

const q=u.q,H=3.578,P=pi/2,wood=0x91583b,gold=0xcdac79,trim=0x604131,pale=0xf5efe3
const linen=0xe7e1d2,steel=0x868991,ash=0x969a9d,cloud=0x798d97,coal=0x3c3934,cap=7.343

function portal(f,_,l){
 const {w,entry,width}=u
 pane(f,0,w,cap,pale,.034,3.741,.451,M.STUCCO)
 pane(f,0,.823,3.741,pale,.034,0,.451,M.STUCCO)
 pane(f,w-.796,w,3.741,pale,.034,0,.451,M.STUCCO)
 f.box(w/2,cap-.227,.071,w,.173,.259,0xc6b7a6,M.LIMESTONE)
 f.box(w/2,cap-.071,-.046,w,.177,.588,0x77716e,M.METAL)
 f.box(w/2,4.429,.221,4.288,.671,.225,coal,M.MAPLE)
 letters(f,w/2,4.427,.349,3.806,.263,'THE SHADE STORE',pale,'Avenir Next',496,3,true)
 for(let s of sides){
  const a=s<0?.837:entry+width/2,b=s<0?entry-width/2:w-.798,X=(a+b)/2
  glazing(f,X,b-a,.226,3.799,2,pale,l,-.163,2.835,.073,.335)
  f.box(X,.104,-.15,b-a,.226,.19,pale,M.LIMESTONE)
  f.box(X,2.749,-.266,b-a-.083,1.468,.027,linen,M.FABRIC)
  if(l)for(let i=0;i<6;i++){
   const m=20,step=(b-a-.104)/m
   for(let j=0;j<m;j++){
    const x=a+.052+j*step,y=2.152+i*.212
    f.beam([x,y+j%2*.127,-.244],[x+step,y+(j+1)%2*.127,-.244],.058,.013,i%2?0x677884:0xa39b8b,M.FABRIC)
   }
  }
  const c=s<0?.823:w-.796,R=w/2-.81
  const n=l?19:8
  const v=t=>[c-s*R*(1-cos(t)),2.53+1.194*sin(t),.029]
  for(let i=0;i<n;i++){
   let a=v(i*P/n),b=v((i+1)*P/n)
   const ring=[a,b,[b[0],3.779,.029],[a[0],3.779,.029]]
   if(s>0)ring.reverse()
   f.b.quad(...ring.map(t=>f.p(...t)),pale,M.STUCCO)
   f.beam(a,b,.037,.367,0xede4d5,M.LIMESTONE)
  }
 }
 shopDoor(f,u,l,3.739,pale,-.167,steel,2.841)
 sign(f,entry,2.631,.021,.603,.14,'163A',pale,'Sans',570,4)
}
function panel(q,l,w,d){
 q.box(0,H/2,-.046,w,H,.17,cloud,M.EGGSHELL)
 for(let [j,t]of ['THE','SHADE','STORE'].entries()){
  letters(q,0,2.392-j*.294,.048,j?1.454:.861,.222,t,pale,'Avenir Next',461,2,false,.035)
 }
 q.box(0,.669,.056,w,.166,.215,trim,M.MAPLE)
}
function desk(f,l,w,d,end){
 f.box(0,.461,0,w-.086,.862,d-.095,wood,M.MAPLE)
 f.box(0,.066,0,w-.181,.128,d-.151,trim,M.PLANK)
 f.box(0,.993,0,w,.238,d,wood,M.MAPLE)
 f.box(0,.882,d*.5,w,.048,.024,trim,M.MAPLE)
 f.box(0,1.136,0,w+.023,.055,d+.045,0xb39d87,M.TERRAZZO)
 for(let k=0;k<(end?1:3);k++){
  let p=f.sub((k-1)*.309*w,-.123)
  if(end)p=f.sub(0,-.112)
  p.box(0,1.186,0,.227,.017,.189,steel,M.METAL)
  p.box(0,1.282,0,.033,.185,.039,steel,M.METAL)
  p.box(0,1.397,0,.412,.288,.036,coal,M.METAL)
  if(l)p.box(0,1.421,-.023,.383,.224,.009,0x94a6ae,M.GLOW)
 }
 if(end){
  for(let j=0;j<7;j++){
   f.box(0,1.171+.014*j,.233,.632,.013,.304,tint(cloud,.775+.11*j),M.FABRIC)
  }
  return
 }
 for(let j=0;j<6;j++)f.box((j-2.5)*w/6,.479,d/2-.036,.005,.744,.055,trim,M.MAPLE)
 for(let x of [-1.222,.881]){
  let p=f.sub(x,.126)
  p.pole(0,0,1.157,.289,.108,0xa9ada2,M.GLAZE,.072,11)
  if(!l)continue
  for(let i=0;i<6;i++){
   const r=i*2.38,h=1.56+.087*sin(i)
   p.pipe([0,1.421,0],[.113*cos(r),h,.074*sin(r)],.005,0x788556,M.MATTE,.004,4)
   p.ball(.113*cos(r),h,.074*sin(r),.037,i%2?gold:pale,M.FABRIC,.037,.035,6)
  }
 }
}
function saucer(p,_,l){
 p.pole(0,0,2.565,H-2.579,.01,steel,M.CHROME,.012,5)
 p.ball(0,2.54,0,.481,0xffe6be,M.GLOW,.162,.482,12)
 if(l)for(let i=0;i<(l>1?36:18);i++){
  let f=p.sub(0,0,pi*i/(l>1?18:9))
  f.beam([.09,2.717,0],[.479,2.576,0],.008,.009,linen,M.METAL)
  f.beam([.479,2.576,0],[.389,2.442,0],.009,.009,gold,M.METAL)
 }
}
function lounge(f,l,w,d,tub){
 const n=tub?1:3
 f.box(0,.33,0,w-.047,.121,d-.05,wood,M.MAPLE)
 if(!tub){
  f.box(0,.536,-.395,w,.768,.134,trim,M.MAPLE)
  f.box(0,.218,0,w,.227,.701,trim,M.MAPLE)
 }else{
  for(let s of sides){
   const p=f.sub(s*(.5*w-.049),0)
   p.beam([0,.616,.391],[0,.178,-.391],.047,.05,wood,M.MAPLE)
   p.beam([0,.007,.326],[0,.637,.298],.051,.048,wood,M.MAPLE)
   p.beam([0,.007,-.361],[0,.698,-.287],.051,.051,wood,M.MAPLE)
   p.box(0,.648,.018,.079,.053,.754,wood,M.MAPLE)
  }
 }
 for(let j=0;j<n;j++){
  const t=f.sub((j-(n-1)*.5)*(w-.202)/n,0)
  cushion(t.sub(0,.056,0,.454),l,(w-.201)/n,.155,.643,linen)
  cushion(t.sub(0,-.287,0,.723),l,(w-.2)/n,.536,.142,linen,-.169,.035)
 }
}
function coffee(p,l,w,d){
 p.pole(0,0,.003,.031,.302,steel,M.CHROME,.311,16)
 p.pole(0,0,.028,.384,.033,steel,M.CHROME,.038,10)
 p.pole(0,0,.389,.052,.545,0xc48751,M.MAPLE,.546,l?26:13)
}
function library(p,l,w,d){
 p.box(0,.446,0,w,.864,d,wood,M.MAPLE)
 p.box(0,.89,0,w+.058,.052,d+.05,linen,M.TERRAZZO)
 for(let i=0;i<3;i++)for(let j=0;j<5;j++){
  const x=(i-1)*w/3,y=.118+j*.169
  p.box(x,y,d/2,w/3-.014,.15,.031,0x825136,M.MAPLE)
  p.box(x,y+.034,d/2+.04,.223,.014,.063,steel,M.CHROME)
 }
 if(!l)return
 for(let i=0;i<7;i++){
  const f=p.sub((i-3)*.153,0,-.4+.135*i,.924+i*.012)
  f.box(0,0,0,.276,.019,.425,tint(i%2?ash:linen,.784+i*.05),M.FABRIC)
  f.box(0,.01,.167,.181,.003,.033,paper,M.MATTE)
 }
}
export function showroom(plan){
 shell(plan,u,{height:H,paving:M.TERRAZZO,wallColor:paper,ceiling:0xe4ded6,finish:0xcec1af})
 cover(plan,u,H,cap,pale)
 install(plan,q,portal,null,u.w+.681)
 const put=(...a)=>furnishing(plan,u,...a)
 put(.266,-7.11,-P,5.711,.286,panel)
 put(2.143,-7.089,-P,5.023,.683,desk,false)
 put(4.16,-3.141,pi,2.892,.949,desk,true)
 put(4.984,-6.993,0,3.509,3.301,(p,l,w,d)=>rug(p,w,3.301,0xc9c2b3,0xe1daca),null,false)
 put(4.928,-8.47,0,2.689,.934,lounge,false)
 put(4.41,-5.382,pi+.425,.759,.813,lounge,true)
 put(5.759,-5.411,pi-.47,.763,.809,lounge,true)
 put(4.918,-7.065,0,1.089,1.089,coffee)
 put(6.191,-11.397,P,3.031,.966,library)
 put(2.363,-16.538,0,2.703,.962,library)
 for(let z of [-6.148,-8.194])install(plan,q.sub(2.234,z),saucer,0,.758)
 const samples=[
  [1,.75,0xe0d6c7,'ROMAN SHADES'],[2,.946,0x898278,'WOOD BLINDS'],
  [0,.742,0x8c929f,'DRAPERY'],[3,1.147,0xc0a991,'WOVEN WOOD'],
  [4,.996,0xd3d5d4,'SOLAR SHADES'],[0,.349,0xe3d7cb,'LINEN']
 ]
 for(let [x,z,a,n,j]of [[.243,-1.419,-P,2,1],[.244,-10.983,-P,6,4],[9.34,-12.881,P,7,0],[5.647,-20.196,P,3,3],[1.425,-21.476,0,2,3]]){
  for(let i=0;i<n;i++){
   const X=x+1.771*i*cos(a),Z=z+1.771*i*sin(a),[kind,b,c,title]=samples[(i+j)%samples.length]
   put(X-.206*sin(a),Z+.206*cos(a),a,1.743,.472,(f,l,w)=>shadeSample(f.sub(0,-.21),l,w,kind,c,b,title))
  }
 }
 lamps(plan,u,[[1.364,-2.139,1.364,-19.777,8],[5.16,-1.824,5.163,-12.418,5],[8.163,-1.413,8.165,-12.574,5],[4.204,-14.663,4.202,-20.357,4]],3.455,.068,paper)
 visit(plan,u,[[1.324,-6.219,.049,44,0x333c4b],[3.317,-6.389,pi,30,0xcd9954],[7.372,-11.411,.274,25,0x5d7857]])
}
