// Two small salons at the turn toward the gate. An L of windows on
// 10B lights three banks of product cases and the handwashing table.
import {pi,TAU,M,sin,cos,rng,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {glass} from '../display.js'
import {F,W,B,H,occitane,breitling,cut,corner} from './cornerPlan.js'
import {barrier,wall,slab,canopy,rail,letters,milk,chrome,glow,brass,black} from './shopfront.js'
import {fitOut,casement,entryPair} from './lease.js'
import {portal,litShop} from './boutique.js'
import {runs,showrooms,ticket} from './tailor.js'
import {goods,lantern} from './atelier.js'
import {casework,desk,runway,box,rounded} from './retail.js'
import {ring,leafPot} from './salon.js'
import {panel,sconce} from './fabric.js'
import {boxRug} from './fittings.js'
import {chair,beech} from './table.js'
import {exhibit,dial} from './jewellers.js'
import {bottle} from './merch.js'

const P=pi/2,golden=0xf9b732,straw=0xe0b855,leather=0xb77644,walnut=0x875334,cocoa=0x693e29
const russet=0xac714c,ink=0x242423,iron=0x3a3935,peach=0xd2a583,paper=0xe9dcc4
const watches={wood:0x403731,trim:0x36302c,base:walnut,finish:0x61544b,ink:0xf7e6c9}
const navitimer=[
 [1.69,-.728,1.826,.676,0,'dial'],[5.962,-.708,1.946,.651,0,'dial'],
 [.816,-2.976,2.763,.674,-P,'dial'],[6.415,-3.341,3.121,.634,P,'dial'],
 [3.516,-3.127,2.296,.808,.018,'dial'],[1.232,-6.021,.763,.735,-1.898,'lounge'],
 [2.249,-6.955,.781,.712,-.144,'lounge'],[2.128,-5.791,.868,.613,.088,'rest'],
 [5.157,-5.936,2.955,.74,0,'service'],[6.33,-7.119,.561,.592,0,'pot',0xaa915e],
 [4.558,-5.104,.38,.381,0,'stool'],[5.312,-5.104,.38,.38,0,'stool']]
function wing(q,x,y,z,r,c){
 const p=q.sub(x,z,0,y)
 // Airy looped capital in the yellow-lit windows and over the bar.
 const segments=[[-.09,.671],[-.206,-.412],[-.307,-.539],[-.452,-.511],[-.474,-.345],[-.341,-.054],[-.112,.214],[.166,.441],[.401,.477],[.509,.361],[.474,.201],[.297,.056],[.121,-.013],[.309,-.049],[.437,-.167],[.411,-.358],[.326,-.502],[.181,-.558],[.054,-.483],[.071,-.382]]
 for(let i=1;i<segments.length;i++){
  let a=segments[i-1],b=segments[i]
  p.pipe([a[0]*r,a[1]*r,0],[b[0]*r,b[1]*r,0],r*.042,c,M.METAL,r*.042,7)
 }
}
function pendant(f,l,x,y,z){
 f.pole(x,z,y,3.924-y,.011,ink,M.METAL)
 f.pole(x,z,y-.076,.152,.044,brass,M.CHROME,.038,7)
 if(l){
  f.ball(x,y-.151,z,.042,glow,M.GLOW,.097,.041,7)
  for(let i=0;i<6;i++){
   let q=f.sub(x,z,TAU*i/6)
   q.pipe([0,y,.042],[0,y-.249,.084],.007,brass,M.CHROME,.006,4)
   q.pipe([0,y-.249,.084],[0,y-.279,0],.006,brass,M.CHROME,.006,4)
  }
 }
}
function pilot(q,l,u){
 const {w,d}=u
 portal(q,l,u,7.531,0x393835,M.CHARCOAL,iron,3.184,.261,1,.597,0,-.128,true,0)
 wall(q,-.011,1.441,0,7.517,0x403f3b,M.CHARCOAL,.777,.662)
 let p=q.sub(1.438,.649,-.832)
 wall(p,0,.879,0,7.496,0x423e37,M.CHARCOAL,.584,.008)
 q.box(1.368,1.699,.233,.198,3.395,1.075,ink,M.METAL)
 for(let x of [1.431,2.751,4.834,6.993])q.box(x,1.669,.069,.126,3.343,.217,ink,M.METAL)
 canopy(q,1.349,w+.029,1.055,3.303,ink,0x5a4837,l,{n:4,h:.113})
 wing(q,3.896,4.741,.204,.529,golden)
 letters(q,3.898,4.031,.104,4.294,.52,'BREITLING',milk,'Sans',727,5,true,.043)
 q.box(.714,3.216,.688,1.173,1.916,.091,golden,M.METAL)
 dial(q.sub(.711,.765,0,3.223),l,.487,brass,ink,'BREITLING')
 litShop(q,l,u,3.913,0xbd8460,M.BRICK,ink,2,7,walnut)
 q.box(3.635,3.98,-d*.5,w,.144,d,iron,M.MATTE)
 if(!l)return
 // Official boutique views show the exposed brick, ochre panel, back
 // bar, dark cabinets, brass pendant cluster and saddle-brown seating.
 q.box(5.011,1.978,-7.953,3.839,3.491,.132,iron,M.METAL)
 q.box(5.016,2.179,-7.87,3.697,2.791,.065,golden,M.FABRIC)
 for(let i=0;i<35;i++)q.box(3.182+i*.109,2.167,-7.817,.013,2.781,.017,i%12?0xd8972d:0x846237,M.METAL)
 wing(q,5.044,2.32,-7.685,.964,ink)
 q.box(1.617,1.674,-7.917,1.113,3.286,.094,ink,M.METAL)
 for(let a of [-1,1])q.beam([1.617-a*.471,.168,-7.845],[1.617+a*.471,2.311,-7.845],.062,.043,0x584e44,M.METAL)
 for(let i=0;i<9;i++)q.box(1.614,2.506+.081*i,-7.857,1.023,.039,.058,iron,M.METAL)
 let side=q.sub(.171,-2.803,-P)
 side.box(0,2.331,.012,2.781,1.244,.081,iron,M.METAL)
 sign(side,0,2.306,.072,2.437,.687,'Breitling',0xf5c462,'Serif',554,1,true)
 goods(q,l,navitimer,watches,(p,w,d,k,i)=>{
  if(k==='dial')exhibit(p,l,w,d,k,i,watches)
  else if(k==='service'){
   casework(p,w,.956,d,0x836045,M.MAPLE,0xba8657)
   p.box(0,.136,.371,w-.251,.071,.019,glow,M.GLOW)
   for(let j=0;j<4;j++)bottle(p.sub(.661+j*.119,0,0,.967),0xb88144,l,1.073,2)
  }else if(k==='stool'){
   p.pole(0,0,.66,.099,.197,leather,M.FABRIC,.194,11)
   for(let x of [-.124,.124])for(let z of [-.124,.124])p.pole(x,z,0,.66,.016,ink,M.METAL)
   p.pipe([-.139,.228,-.138],[.139,.228,-.138],.017,brass,M.METAL)
  }else if(k==='lounge'){
   chair(p,l,beech,leather)
   rounded(p,.395,.133,.702,.704,.101,leather,M.FABRIC)
   p.box(0,.683,-.26,.702,.447,.189,leather,M.FABRIC)
   p.box(-.064,.68,-.153,.394,.273,.147,iron,M.FABRIC)
   for(let x of [-.323,.323]){
    p.pipe([x,.305,.282],[x,.684,.285],.012,brass,M.CHROME)
    p.pipe([x,.684,.285],[x,.684,-.271],.012,brass,M.CHROME)
   }
  }else if(k==='rest'){
   rounded(p,.031,.336,w,d,.056,cocoa,M.FABRIC)
   rounded(p,.369,.13,w,d,.064,walnut,M.FABRIC)
   for(let i=-1;i<=1;i++)for(let j of [-1,1])p.pole(i*.24,j*.144,.496,.011,.016,cocoa,M.MATTE)
  }else return false
  return true
 })
 boxRug(q.sub(1.794,-5.937),2.753,2.858,0xb29a80,walnut)
 for(let j=0;j<11;j++)pendant(q,l,1.912+.481*cos(j*3.005),2.367+.042*j,-5.898+.414*sin(j*5.124))
 for(let i=0;i<3;i++)pendant(q,l,4.544+i*.613,2.514,-6.074)
}
const ochre=0xffba37,saffron=0xe8a51c,earth=0x674325,oat=0xdebd83,navy=0x323348,olive=0x799365
const colors=[0xe7d7a1,0xb9caa0,0xd8ce77,0xb4accc,0xf2bfb1,0xfde5a8,0x4d7282]
const fragrance=[
 [-1.203,-2.239,1.982,.748,.766,'vitrine',0],[1.477,-.691,1.786,.762,0,'vitrine',2],
 [8.251,-.893,3.492,.883,0,'vitrine',4],
 [3.71,-3.656,1.94,1.016,.076,'basin'],[4.029,-6.75,2.087,.632,.766,'tray',1],
 [-1.185,-4.338,1.974,.713,-.805,'range',0],[1.426,-6.991,2.761,.723,-.805,'range',3],
 [6.596,-4.159,2.623,.69,.766,'range',2],
 [1.887,-4.89,1.997,.715,-.805,'pos'],[9.758,-1.379,.671,.582,.119,'flowers']]
function storeRow(q,l,w,k){
 const n=Math.ceil(w/.176)
 for(let j=0;j<n;j++){
  let f=q.sub((j+.5-n*.5)*w/n,0)
  let c=colors[(k+(j>>2))%7]
  if(j%4===3)f.box(0,.114,0,.123,.227,.128,c,M.MATTE)
  else bottle(f,c,l,1.38,(j+k)%3,brass)
 }
}
function lavender(p,l,w,k){
 const rand=rng(k+28)
 p.pole(0,0,0,.234,.113,0xb68b53,M.METAL,.158,11)
 for(let i=0;i<(l===2?34:14);i++){
  let a=i*2.34,b=rand.b(.093,.235),h=rand.b(.578,.728)
  p.pipe([0,.09,0],[b*cos(a),h,b*sin(a)],.006,olive,M.MATTE,.004,4,false)
  p.pipe([b*cos(a),h,b*sin(a)],[b*1.141*cos(a),h+.139,b*1.144*sin(a)],.017,i%2?0x585582:0x9187af,M.FABRIC,.012,5)
 }
}
function lMark(t,l,w,y,z,k=1){
 const a=w*.5
 t.box(a,y,z,w-.067,1.001,.118,ochre,M.METAL)
 for(let s of [-1,1]){
  t.box(a,y+.529*s,z+.041,w,.061,.169,earth,M.METAL)
  t.box(a+s*(a-.06),y,z+.063,.073,1.092,.176,earth,M.METAL)
 }
 sign(t,a,y+.117,z+.077,Math.min(w*.819,4.723)*k,.491,'L’OCCITANE',navy,'Serif',693,1)
 sign(t,a,y-.259,z+.082,Math.min(w*.62,2.612)*k,.159,'EN PROVENCE',navy,'Serif',607,3)
}
function cosmetics(q,l,u){
 const {w,p}=u
 const a=u.entry-u.width*.5,b=u.entry+u.width*.5
 // Full-height gold display boxes wrap on both returns. The corner
 // door is at forty-four degrees, between the first two openings.
 for(let j of [0,1,4]){
  let [x,z]=p[j],[X,Z]=p[(j+1)%p.length]
  const f=q.sub(x,z,Math.atan2(Z-z,X-x)),W=Math.hypot(Z-z,X-x)
  panel(f,l,0,W,5.173,7.637,0xe2e0d7,M.EGGSHELL,1.039,.074)
  for(let x of [0,W])f.box(x,2.645,.015,.119,5.266,.253,earth,M.METAL)
  if(j===1){
   wall(f,0,W,0,5.157,ochre,M.STUCCO,.179,.031)
   continue
  }
  if(j===0){
   entryPair(f,l,u,2.917,earth,-.125,brass,true,2.5)
   for(let [x,X,n]of [[.101,a,2],[b,W-.126,3]])casement(f,l,x,X,.193,2.922,n,earth,-.103)
   for(let x of [a-.076,b+.076,9.852])f.box(x,1.441,.007,.111,2.926,.196,earth,M.METAL)
  }else casement(f,l,.126,W-.126,.192,2.921,2,earth,-.079)
  for(let [x,X]of j===0?[[0,a],[b,W]]:[[0,W]])wall(f,x,X,0,.198,earth,M.METAL,.256,.089)
  lMark(f,l,W,3.429,.012)
  f.box(W*.5,4.528,-.011,W-.141,1.113,.147,navy,M.METAL)
  if(l)for(let i=1;i<W*5;i++)f.box(.2*i,4.525,.072,.041,1.093,.041,0x5f5173,M.METAL)
  for(let y of [3.988,5.143])rail(f,0,W,y,.237,.107,earth,.017)
  for(let i=0;i<=W/2;i++)f.box(i*1.967,4.568,.129,.078,1.187,.145,earth,M.METAL)
 }
 slab(q,p,3.964,.162,0xf7e6b5,M.EGGSHELL)
 for(let j of [2,3]){
  let [x,z]=p[j],[X,Z]=p[j+1]
  let t=q.sub(X,Z,Math.atan2(z-Z,x-X)),w=Math.hypot(Z-z,X-x)
  wall(t,0,w,0,4.016,paper,M.STUCCO,.112,.141)
  rail(t,0,w,.219,.104,.432,earth,.182,M.PLANK)
  rail(t,0,w,3.321,.138,.156,ochre,.166,M.METAL)
  if(l)for(let i=0;i<5;i++){
   const s=t.sub(w*(i+.5)/5,.197)
   s.box(0,2.713,.02,w/5-.072,1.011,.049,0xfae6bf,M.STUCCO)
   sign(s,0,2.724,.053,w/5-.155,.162,['AMANDE','IMMORTELLE','VERVEINE','LAVANDE','KARITÉ'][i],earth,'Serif',618,2)
  }
 }
 if(!l)return
 for(let [x,z,w,d,a,k,j=0]of fragrance){
  const t=q.sub(x,z,a)
  if(k==='range'){
   t.box(0,1.236,-.28,w,2.462,.057,oat,M.MAPLE)
   casework(t,w,.627,d,oat,M.MAPLE,earth)
   for(let i=0;i<5;i++){
    t.box(0,.643+i*.404,.031,w,.044,.598,0xd2ab6c,M.MAPLE)
    t.box(0,.617+i*.404,.264,w-.067,.027,.048,glow,M.GLOW)
    if(i<4)storeRow(t.sub(0,.137,0,.668+i*.404),l,w-.121,j+i)
   }
  }else if(k==='pos')desk(t,l,w,d,earth,M.MAPLE,oat,'L’OCCITANE',milk)
  else if(k==='flowers')lavender(t,l,w,76)
  else if(k==='basin'){
   casework(t,w,.881,d,oat,M.MAPLE,paper)
   for(let i of [-1,1]){
    let h=t.sub(.452*i,.001,0,.891)
    h.pole(0,0,.001,.058,.209,brass,M.CHROME,.252,16)
    h.pole(0,0,.054,.011,.218,0x91afa8,M.GLAZE,.214,16)
    h.pipe([0,0,-.293],[0,.277,-.293],.017,brass,M.CHROME)
    h.pipe([0,.277,-.293],[0,.277,-.119],.017,brass,M.CHROME)
    bottle(h.sub(.301,0),0xefbb67,l,1.173,2)
   }
  }else{
   casework(t,w,.743,d,k==='tray'?ochre:oat,M.MAPLE,0xe3cfac)
   t.box(0,.873,-.171,w-.096,.278,.309,0xf6dea7,M.LIMESTONE)
   storeRow(t.sub(0,-.155,0,1.012),l,w-.163,j+2)
   storeRow(t.sub(0,.172,0,.745),l,w-.123,j)
   if(w>1.5)lavender(t.sub(.04,-.114,0,1.012),l,w,j)
  }
 }
 for(let i=0;i<3;i++)lantern(q,l,3.436+i*.535,-3.687,2.626+i%2*.183,3.987,.182,earth)
 runway(q,l,.288,-2.267,6.939,-2.267,3.664,4,iron)
}
export function cornerBoutique(plan){
 showrooms(plan,[[breitling,pilot,navitimer,[[5.326,-6.932,.199,31,ink],[2.836,-4.207,-1.668,24]],M.STRIP_OAK,0x7b5435]])
 box(plan,breitling.q,.662,.268,1.473,.761)
 fitOut(plan,occitane,cosmetics,fragrance,[[.949,-5.34,.671,33,earth],[2.206,-2.577,-.46,29],[7.418,-2.074,-1.446,33]],[[1.561,-2.322,3.996,1.097],[3.326,-5.771,3.742,.912],[7.487,-1.747,3.4,.841]],M.PENNY,0xd9bb80,{flags:0})
 plan.nav.push(g=>barrier(g,occitane.q,[...occitane.p.slice(1),occitane.p[0]],.073))
}
