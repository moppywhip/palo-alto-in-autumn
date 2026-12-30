import {M,pi,sin,cos,TAU,tint} from '../palette.js'
import {seatRow} from '../benches.js'
import {rack} from '../stanfordMall/retail.js'
import {shoe} from '../stanfordMall/merch.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {bouquet,ceramic,galleryFrame,settee} from './homeDecor.js'
import {sides,furnishing,rug} from './promenade.js'
import {install} from './structures.js'
import {wilkes,high} from './wilkesPlan.js'
const P=pi/2,ivory=0xeadfce,cocoa=0x905638,cream=0xeee6d8,smoke=0x39342e,sand=0xd8bd97
const walnut=0x835738,metal=0xb39875,blush=0xb59b84,milk=0xffe7b9
const coats=[0x323135,0x2c313b,0x343435,0x363c4a,0x847567,0xded7c8]
function mirror(q,l,w,d){
 q.box(0,1.921,0,w,3.856,d-.146,blush,M.FABRIC)
 for(let j=-1;j<=1;j++){
  const p=q.sub(j*(w-.091)/3,d*.5-.052,j*-.167)
  p.box(0,1.433,0,w/3-.035,2.828,.059,metal,M.METAL)
  p.front(0,1.434,.032,w/3-.062,2.787,0xebe9e5,M.MIRROR)
  for(let s of sides)p.box(s*(w/6-.062),1.447,.041,.028,2.749,.018,milk,M.GLOW)
 }
 q.box(0,.057,d*.5,w-.013,.114,.25,metal,M.METAL)
}
function tailoring(q,l,w,d){
 q.box(0,1.82,-d*.5+.032,w,3.637,.068,sand,M.MAPLE)
 for(let s of sides)q.box((w*.5-.023)*s,1.812,0,.046,3.623,d,metal,M.MAPLE)
 for(let y of [.062,2.327,3.553]){
  q.box(0,y,0,w,.049,d,sand,M.MAPLE)
  q.box(0,y-.028,d*.36,w-.094,.016,.024,milk,M.GLOW)
 }
 rack(q.sub(0,.031),w-.211,l,coats,0,metal,2.151,true)
 if(!l)return
 q.pipe([0,2.347,0],[0,2.817,0],.023,smoke,M.METAL,.029,6)
 q.pipe([0,2.93,-.084],[0,2.93,.022],.362,walnut,M.MAPLE,.352,19)
 const p=q.sub(0,-.014,0,2.927)
 for(let i=0;i<28;i++){
  const a=i*TAU/28
  p.pipe([.081*sin(a),.081*cos(a),.038],[.355*sin(a),.355*cos(a),.027],.006,metal,M.METAL,.019,4)
 }
}
function fireplace(q,l,w,d){
 q.box(0,high*.5,-.378,w,high,.123,ivory,M.TRAVERTINE)
 q.box(0,.322,0,5.881,.635,d-.065,0xc5a572,M.MAPLE)
 q.box(0,.667,.009,5.874,.066,d,smoke,M.METAL)
 q.box(0,2.714,-.108,1.886,2.734,.523,cream,M.TRAVERTINE)
 q.box(0,2.052,.172,1.545,.933,.078,0x201d1c,M.METAL)
 q.front(0,2.052,.217,1.501,.895,0x534337,M.GLASS)
 if(l){
  for(let i=0;i<22;i++){
   const x=(i-10.5)*.056,a=.07*cos(2.771*i)
   const h=.109+.241*(.5+.5*sin(1.847*i))
   q.pipe([x,.697,0],[x+a,.71+h,.031],.052,i%3?0xffaf51:0xff6d27,M.GLOW,.003,4)
   q.pipe([x,.701,.041],[x-a,.721+h*.633,.068],.044,0xffd887,M.GLOW,.002,5)
  }
 }
 for(let s of sides){
  const f=q.sub(s*1.886,-.16)
  tailoring(q.sub(3.729*s,0),l,1.694,.832)
  for(let i=0;i<3;i++){
   const g=f.sub(0,0,0,1.372+i*.603)
   g.box(0,-.024,0,1.459,.053,.339,sand,M.MAPLE)
   g.box(0,-.062,.118,1.312,.013,.013,milk,M.GLOW)
   if(!l)continue
   const z=i===1?1:-1
   for(let j=0;j<=i;j++)g.box(z*.349,.039+j*.072,0,.439-j*.037,.071,.316,[cream,cocoa,smoke][j],M.MATTE)
   if(i===2)galleryFrame(g,-z*.201,.312,-.101,.61,.607,l,s<0?1:7)
   else ceramic(g.sub(-z*.158,0),l,.34,.139,cream,i)
  }
  if(l)for(let i=0;i<9;i++){
   const p=q.sub(s*1.632+.065*i,-.048),h=.274+.131*cos(i*1.732)
   p.box(0,.703+h*.5,0,.055,h,.203,[cocoa,smoke,blush][i%3],M.MATTE)
   p.box(0,.774,.104,.052,.012,.011,sand,M.MATTE)
  }
 }
}
function folio(q,l,w,d){
 for(let s of sides)for(let t of sides)q.box((w*.5-.027)*s,.261,(d*.5-.026)*t,.031,.524,.031,metal,M.METAL)
 q.box(0,.507,0,w,.052,d,metal,M.METAL)
 q.box(0,.54,0,w-.091,.022,d-.092,ivory,M.TRAVERTINE)
 if(!l)return
 for(let s of sides){
  bouquet(q.sub(s*w*.355,.011,0,.554),l,.459,s>0?0:1)
  q.beam([0,.613,.06],[s*.37,.821,.06],.033,.412,walnut,M.MAPLE)
  q.beam([0,.65,.06],[s*.31,.846,.06],.052,.37,cream,M.MATTE)
  q.box(0,.618-.031*s,.06,.526,.055,.361,s>0?metal:smoke,M.MATTE)
 }
}
function light(q,l){
 q.pole(0,0,3.917,.051,.149,metal,M.CHROME,.159,13)
 q.pole(0,0,3.037,.889,.016,metal,M.CHROME,.016,7)
 q.ball(0,3.021,0,.094,metal,M.CHROME)
 for(let j=0;j<15;j++){
  let f=q.sub(0,0,2.4*j),x=.419+.289*cos(j*.894),dy=.393*sin(j*1.687)
  f.pipe([0,3.011,0],[x,3.011+dy,0],.013,metal,M.CHROME,.018,6)
  f.pipe([x,3.011+dy,0],[x*1.117,3.011+dy*1.111,0],.022,metal,M.CHROME,.054,6)
  f.ball(x*1.171,3.011+dy*1.189,0,.097,milk,M.GLOW,.073,.067,l?9:5)
 }
}
function drape(q,l,w,d,c){
 q.box(0,high*.5,-.098,w,high,.115,c,M.FABRIC)
 const n=Math.round(w*6)
 if(!l)return
 for(let i=0;i<n;i++){
  const x=(i+.5)*w/n-w/2,z=.019*cos(i*1.494)
  q.pole(x,z,.038,high-.093,.096,tint(c,.948+.049*sin(i*4.1)),M.FABRIC,.082,7)
 }
}
function edge(q,l,w,d,c){
 q.box(0,high*.5,0,w,high,d,c,M.STUCCO)
 for(let s of sides)q.box(0,.083,d*.5*s,w,.162,.064,blush,M.MAPLE)
}
function round(q,l,w,d,c){
 q.pole(0,0,.02,.068,.289,metal,M.CHROME,.273,18)
 q.pole(0,0,.081,.298,.19,ivory,M.MAPLE,.113,17)
 q.pole(0,0,.367,.168,w*.324,c,M.TRAVERTINE,w*.499,25)
 q.pole(0,0,.529,.028,w*.501,c,M.LIMESTONE,w*.499,25)
 if(w<.814)bouquet(q.sub(0,0,0,.562),l,.324,0)
 else for(let i=0;i<3;i++)q.sub(.042,.02,-i*.154).box(0,.583+i*.061,0,.368,.058,.329,i===0?cream:metal,M.MATTE)
}
export function privateSalon(plan){
 const u=wilkes,put=(...a)=>furnishing(plan,u,...a)
 function chair(x,z,a,c,n=1){
  const f=put(x,z,a,n===1?.931:2.489,.878,settee,[c,walnut,cream])
  plan.nav.push(g=>seatRow(g,f.sub(0,.057),u.name,n,.743,.478))
 }
 // The club seats face across an open book, below a recessed light tray.
 put(67.682,-15.932,P,9.269,.919,fireplace)
 put(63.823,-15.946,P,2.039,.958,folio)
 chair(61.497,-15.936,-P,ivory,3)
 for(let s of sides)chair(64.333,-15.914+s*2.268,s<0?-.246:-pi+.248,cocoa)
 install(plan,u.q.sub(64.281,-15.951),(p,_,l)=>{
  rug(p,6.839,7.012,0xd5c5ac,blush,2)
  for(const s of sides){
   p.box(s*3.115,4.151,0,.564,.214,8.144,ivory,M.STUCCO)
   p.box(s*2.833,4.169,0,.037,.131,7.815,milk,M.GLOW)
   p.box(0,4.151,s*3.821,5.832,.212,.603,ivory,M.STUCCO)
   p.box(0,4.162,s*3.517,5.641,.131,.036,milk,M.GLOW)
  }
  p.box(.311,3.901,0,.186,.153,7.95,sand,M.MAPLE)
  for(let i=-4;i<=4;i++)soffitLamp(p,.311,3.813,i*.759,l,smoke,.047)
 },null,6.122)
 // Open door to the fitting room, with a full-height triptych mirror.
 put(56.913,-31.097,0,6.792,.394,drape,0xd3c5b1)
 for(let s of sides){
  put(56.913+s*3.403,-26.868,P,8.004,.177,edge,ivory)
  put(56.913+s*2.144,-22.762,0,2.674,.191,edge,cream)
 }
 put(59.826,-26.665,P,2.736,.583,mirror)
 put(53.929,-26.988,-P,3.544,.351,drape,blush)
 put(57.126,-29.606,0,.669,.669,round,cream)
 put(56.99,-27.113,0,1.19,1.187,round,ivory)
 for(let s of sides)chair(57.112+s*1.165,-29.635,s*.339,0xa06a52)
 install(plan,u.q.sub(56.913,-26.931),(q,_,l)=>{
  for(let s of sides)light(q.sub(0,1.84*s),l)
  q.box(0,4.117,0,6.733,.291,8.012,cream,M.STUCCO)
  rug(q,6.312,7.813,0xddd2c3,blush,0)
  for(let j=0;j<2;j++){
   const f=q.sub(2.259,.103+j*.383,P,.084*j)
   f.box(0,.067,0,.624,.132,.416,sand,M.MAPLE)
   for(let s of sides)shoe(f.sub(.112*s,0,0,.133),j?smoke:metal,l,1.061,true)
  }
 },null,5.537)
}
