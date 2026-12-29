// The shallow curved portion of the north passage fans out around
// the counter at 606 and the small optician. The optical displays
// follow the skew room, leaving the rear fitting table accessible.
import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {letters} from '../stanfordMall/shopfront.js'
import {pair} from '../stanfordMall/charms.js'
import {desk} from '../stanfordMall/retail.js'
import {edge} from './leases.js'
import {furnishing,lamps,shopDoor,pane,shell,visit,sides} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {exchange as teller,glasses as eye} from './circlePlan.js'

const P=pi/2,lead=0x47413e,bone=0xeee1cc,cream=0xf8f0db,ash=0xb08c68
const ink=0x203853,bronze=0xb88b43,chrome=0xb9b6a6,teal=0x317373
const wall=0xe6dccc,ground=0xada091,ivory=0xfff5db,wine=0x641e22
const H=4.21,T=7.973
function front(f,glasses,l){
 const u=glasses?eye:teller
 const {w,entry,width}=u
 const a=entry-width/2,b=entry+width/2
 const trim=glasses?lead:ink
 for(let [x,X]of [[0,.369],[w-.369,w]])pane(f,x,X,T,wall,.087)
 for(let [x,X]of [[.369,a],[b,w-.369]]){
  const low=glasses?.438:.879
  f.box((x+X)/2,low*.5,-.025,X-x,low,.334,glasses?ash:ground,glasses?M.MAPLE:M.CUT_STONE)
  glazing(f,(x+X)/2,X-x,low,2.862,2,trim,l,-.068,2.445,.064,.27)
 }
 shopDoor(f,u,l,2.862,trim,-.071,chrome,2.445)
 pane(f,.368,w-.368,T,wall,.057,2.87)
 if(glasses){
  f.box(w*.5,3.329,.115,4.293,.704,.166,lead,M.METAL)
  if(l)letters(f,w/2,3.314,.207,3.639,.353,'PROSPECTACLES',cream,'Serif',540,3)
  let r=f.sub(w-.437,.125,P)
  r.box(.492,2.884,.036,1.032,.034,.067,lead,M.METAL)
  for(let s of sides){
   const b=r.sub(.623,s*.019,s===1?0:pi)
   if(l)pair(b.sub(0,.036,0,2.591),l,0x64543e,4.941,true)
  }
 }else{
  f.box(w/2,3.307,.121,w-.745,.86,.161,ink,M.METAL)
  f.box(w/2,2.947,.213,w-.769,.025,.044,bronze,M.METAL)
  f.disk(1.448,3.351,.22,.696,.329,bronze,M.METAL,24)
  f.disk(1.448,3.351,.24,.648,.291,ink,M.METAL,24)
  if(l){
   sign(f,1.448,3.352,.257,.821,.27,'CXI',ivory,'Serif',671,1,true)
   letters(f,4.141,3.459,.237,3.523,.248,'CURRENCY EXCHANGE',cream,'Sans',635,2)
   letters(f,4.13,3.158,.238,2.597,.171,'INTERNATIONAL',0xf1bf52,'Sans',572,4)
  }
 }
}
function counter(p,l,w,d){
 const t=w/2
 p.box(0,.504,0,w,1.014,d,ink,M.MATTE)
 p.box(0,1.034,0,w+.046,.091,d+.046,cream,M.TRAVERTINE)
 p.box(0,.901,d*.511,w,.045,.021,bronze,M.METAL)
 p.box(0,2.501,0,w,.055,.118,ink,M.METAL)
 for(let i of [-1,0,1])p.box(i*t,1.745,.031,.059,1.529,.129,ink,M.METAL)
 for(let s of sides){
  const q=p.sub(s*t*.5,0)
  glazing(q,0,t,1.252,2.487,1,ink,l,0,0,.021,.31)
  q.box(0,1.087,.063,.567,.014,.274,lead,M.METAL)
  q.box(0,1.095,.052,.516,.019,.223,0xa1a5a4,M.CHROME)
  q.disk(0,1.698,.04,.126,.126,chrome,M.METAL,13)
  q.disk(0,1.698,.045,.094,.094,lead,M.METAL,13)
  q.box(-.677,1.293,-.216,.446,.319,.089,lead,M.METAL)
  q.box(-.677,1.129,-.218,.072,.225,.062,lead,M.METAL)
  if(!l)continue
  for(let j=-3;j<=3;j++)q.box(0,1.701+.021*j,.052,.123,.005,.018,chrome,M.METAL)
  sign(q,0,2.273,.069,.206,.175,s===1?'2':'1',ivory,'Sans',612,2)
  let r=q.sub(.726,.294,.122)
  r.box(0,1.161,0,.169,.154,.025,ink,M.MATTE)
  r.box(0,1.171,.017,.146,.123,.012,0xa6c3c6,M.GLOW)
 }
 // Currency names and flags only. This is a static cabinet, with no rates.
 const table=p.sub(0,-1.718)
 table.box(0,2.444,0,2.428,1.334,.087,ink,M.METAL)
 if(!l)return
 for(let [i,[t,c]] of [['EUR',0x3754a6],['JPY',0xe0caba],['GBP',0xc46b64],['MXN',0x3b8958],
    ['CAD',0xe75952],['AUD',0x4877a3],['CHF',0x913535],['KRW',0xf5f0dc]].entries()){
  const x=i<4?-.553:.543,y=2.829-i%4*.247
  table.box(x-.253,y,.052,.213,.144,.014,c,M.MATTE)
  sign(table,x+.113,y,.057,.319,.123,t,cream,'Sans',588,3)
 }
}
const tones=[0x5a443b,0xa2795b,0x2a393a,0x82586a,0x715141,0x493736,wine,ink]
function optical(p,l,w,d,low){
 const n=Math.floor(w/.285),height=low?1.46:2.365,t=low?3:7
 p.box(0,.357,0,w,.713,d,ash,M.MAPLE)
 p.box(0,.728,0,w,.038,d,ivory,M.MAPLE)
 for(let s of sides)p.box(s*w*.494,.71+height*.234,0,.052,height*.486,d,ash,M.METAL)
 if(!low)p.box(0,1.554,-.152,w,1.736,.067,bone,M.MATTE)
 for(let i=0;i<t;i++){
  const y=.754+i*.219
  p.box(0,y,0,w,.027,d-.031,chrome,M.METAL)
  if(l)for(let j=0;j<n;j++){
   pair(p.sub(((j+.5)/n-.5)*(w-.074),.093,0,y+.015),l,tones[(i+3*j)%8],1.08,(j+i)%3===1)
  }
 }
 p.box(0,height+.021,0,w,.062,d,bone,M.MAPLE)
 p.box(0,height-.031,.083,w,.021,.058,cream,M.GLOW)
}
function fitTable(f,l,w,d){
 desk(f,l,w,d,0x80543a,M.MAPLE,ivory)
 if(!l)return
 for(let j=0;j<4;j++)pair(f.sub(.341*(j-1.5),.154,0,1.035),l,tones[3+j],1.174,j===0)
 let mirror=f.sub(-.859,0,-.355,1.038)
 mirror.box(0,.229,0,.267,.435,.061,chrome,M.METAL)
 mirror.box(0,.255,.041,.205,.336,.014,0xb6afa1,M.MIRROR)
}
export function innerWindows(plan){
 for(let u of [teller,eye]){
  const optometry=u===eye
  cover(plan,u,H,T,wall)
  shell(plan,u,{height:H,paving:optometry?M.STRIP_OAK:M.TERRAZZO,finish:optometry?0xcbac89:0xc4b196})
  install(plan,u.q,front,optometry,u.w+.018)
 }
 furnishing(plan,teller,3.499,-3.704,0,6.379,.739,counter)
 for(let [i,z]of [[1,-1.345],[1,-2.496],[5.43,-1.354],[5.43,-2.522]]){
  furnishing(plan,teller,i,z,0,.286,.286,(q,l)=>{
   q.pole(0,0,0,.044,.143,ink,M.METAL,.133,8)
   q.pole(0,0,.043,.943,.033,chrome,M.CHROME,.033,6)
   if(z> -2)q.box(0,.874,-.578,.014,.078,1.169,ink,M.FABRIC)
  })
 }
 lamps(plan,teller,[[1.1,-1.441,6.012,-1.441,4],[1.2,-3.222,6.103,-3.222,4]],H)
 visit(plan,teller,[[1.834,-4.716,1.529,34],[4.891,-4.713,1.599,26],[4.716,-2.791,-1.561,21]])
 // Use the wall directions from the lot, not a box on the wrong axes.
 for(let i of [1,3]){
  let f=edge(eye.q,eye.p,i),len=i===1?6.693:5.415,X=i===1?5.99:4.441
  let x=f.x-eye.q.x,z=f.z-eye.q.z,a=f.a-eye.q.a
  let t=x*eye.q.u+z*eye.q.v+X*Math.cos(a)+.532*Math.sin(a)
  let r=z*eye.q.u-x*eye.q.v+X*Math.sin(a)-.532*Math.cos(a)
  furnishing(plan,eye,t,r,a+pi,len,.417,optical,false)
 }
 furnishing(plan,eye,1.331,-.618,0,1.162,.394,optical,true)
 furnishing(plan,eye,4.961,-.584,0,1.438,.426,optical,true)
 furnishing(plan,eye,.061,-6.634,-.377,2.541,.769,fitTable)
 lamps(plan,eye,[[1.732,-1.94,-.065,-6.777,5],[4.368,-1.661,2.435,-7.743,5]],H)
 visit(plan,eye,[[1.313,-7.893,1.097,27],[.173,-5.676,-1.673,33],[3.719,-3.399,-.343,36]])
}
