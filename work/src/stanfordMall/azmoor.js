// The three small suites between the Cuyana shop and the projecting
// dining room. In local shop coordinates, the public walk is at z=0.
import {M,pi,cos,sin,TAU,rng,tint} from '../palette.js'
import {sign,textFit,pic} from '../atlas.js'
import {glass} from '../display.js'
import {sees,reed,galanter,T} from './courtPlan.js'
import {rail,wall,openPair,letters,milk,glow,black,chrome,brass} from './shopfront.js'
import {portal,litShop,awning,blade} from './boutique.js'
import {spots,mirror,boxRug} from './fittings.js'
import {desk,casework,rounded,globe} from './retail.js'
import {leafPot,portrait} from './salon.js'
import {bottle} from './merch.js'
import {bench} from './table.js'
import {showrooms,ticket} from './tailor.js'
import {ribbons} from './sweet.js'
import {styling} from './studios.js'
const P=pi/2,ivory=0xf4eee1,porcelain=0xe7dfcc,coal=0x252423,lava=0xb43826,ink=0x482734,plum=0x6e3946
const hazel=0xb8937a,copper=0xa47852,cocoa=0x52372a,brown=0xa65b33,linen=0xebdfca
const boxes=[
 [1.253,-1.122,1.881,.754,0,'display'],[5.961,-1.12,1.839,.741,0,'display'],
 [.52,-3.831,3.316,.568,-P,'shelf'],[6.811,-4.022,3.503,.537,P,'shelf'],
 [3.373,-4.772,1.357,1.414,-.007,'bags'],[.524,-8.616,3.933,.601,-P,'shelf'],
 [6.775,-7.827,3.177,.651,P,'shelf'],[2.167,-8.943,2.859,.824,0,'tray',1],
 [4.998,-8.945,2.774,.828,0,'tray',2],[1.157,-10.732,2.759,.947,P,'tray',4],
 [5.811,-10.762,2.524,.724,P,'pay'],[4.561,-12.244,3.769,.646,0,'shelf'],
 [2.239,-14.342,3.258,.733,0,'shelf'],[5.306,-15.983,2.819,.676,0,'bags']]
function stripe(q,l,x,z,d,h,c){
 q.box(x,h*.493,z,.181,h,d,c,M.METAL)
 if(l)for(let j=0;j<8;j++)q.box(x,h-.171*j,z,.207,.039,d+.033,milk,M.METAL)
}
function bonbons(p,l,w,d,j){
 const R=rng(j*1097)
 casework(p,w,.788,d,milk,M.MAPLE,black)
 p.box(0,1.291,-d*.317,w,.931,.106,milk,M.MAPLE)
 p.box(0,1.662,-.045,w,.094,d,black,M.MAPLE)
 p.box(0,1.6,.036,w-.042,.032,d-.152,glow,M.GLOW)
 let n=Math.max(2,Math.floor(w/.441))
 for(let k=0;k<3;k++)for(let i=0;i<n;i++){
  const a=p.sub((i+.5-n*.5)*w/n,-d*.21+k*.243,0,1.101-.13*k),c=R.pick([0x794129,0x553528,0xe5d0a1,0x985438,0x4b2d22])
  a.box(0,-.072,0,w/n-.024,.171,.241,ivory,M.METAL)
  a.box(0,.022,0,w/n-.028,.037,.196,c,M.MATTE)
  if(l===2)for(let m=0;m<4;m++)for(let v of [-1,0,1]){
   const x=(m-1.5)*(w/n-.064)/4,z=.057*v
   let b=tint(c,.842+R()*.35)
   if((i+k)%2===0)a.ball(x,.051,z,.034,b,M.MATTE,.024,.027,5)
   else a.box(x,.053,z,.054,.031,.051,b,M.MATTE)
   if(R()>.48)a.box(x,.074,z,.014,.007,.036,milk,M.PLA,31)
  }
  a.box(0,.03,.119,.17,.061,.014,milk,M.METAL)
  a.box(0,.044,.129,.127,.008,.007,black,M.METAL)
 }
 glass(p,0,w,.812,1.583,d*.477,.221)
 for(let s of [-1,1])p.box(s*(w-.029)*.5,1.233,d*.47,.043,.877,.042,black,M.METAL)
}
function sampler(p,l,w,d,j){
 const red=j===1?0xb21e11:0xd8372d
 casework(p,w,.733,d,milk,M.MAPLE,coal)
 const n=Math.floor(w/.367)
 for(let i=0;i<n;i++){
  let x=(i+.5-n*.5)*(w-.077)/n
  for(let m=0;m<1+(i%3);m++){
   let t=p.sub(x,.087,.061*m,.744+m*.156)
   t.box(0,.077,0,.328,.147,.25,ivory,M.MATTE)
   t.box(0,.079,.001,.067,.16,.26,i%2?red:coal,M.FABRIC)
   t.box(0,.078,.003,.339,.03,.267,i%2?red:coal,M.FABRIC)
   t.box(0,.164,0,.352,.014,.249,coal,M.MATTE)
   t.disk(0,.082,.142,.053,.053,milk,M.METAL,11)
   t.disk(0,.082,.145,.036,.036,black,M.METAL,9)
   if(l===2)for(let s of [-1,1])t.ball(s*.053,.192,0,.061,red,M.FABRIC,.021,.04,6)
  }
 }
}
function candy(q,l,u){
 const {w,d}=u
 portal(q,l,u,T,porcelain,M.TILE,black,3.457,.264,2,.366,2.759,-.106,true,0)
 for(let x of [.132,w-.126])stripe(q,l,x,.052,.331,3.449,black)
 rail(q,.002,w-.003,3.506,.251,.149,black,.101)
 rail(q,.002,w-.003,4.962,.251,.16,black,.101)
 q.box(w*.5,4.236,.142,w-.037,1.362,.182,milk,M.MAPLE)
 letters(q,2.024,4.281,.274,2.356,.782,'See’s',coal,'Serif',652,1,false,.042)
 letters(q,4.907,4.225,.274,3.183,.522,'CANDIES',coal,'Serif',514,5,false,.042)
 awning(q,l,w*.5,w-.062,2.963,1.017,black,'',milk,black)
 for(let i=0;i<10;i++){
  const x=.211+i*.72
  q.beam([x,3.424,.012],[x,2.989,1.02],.367,.036,ivory,M.FABRIC)
  q.box(x,2.871,1.038,.366,.2,.047,ivory,M.FABRIC)
 }
 blade(q,l,w-.312,3.832,.4,black,'See’s',milk)
 litShop(q,l,u,3.854,milk,M.TILE,coal,3,15,coal)
 if(!l)return
 spots(q,l,boxes,(p,w,d,k,j)=>{
  if(k==='display')return sampler(p,l,w,d,1)
  if(k==='shelf')return ribbons(p,l,w,d,milk)
  if(k==='bags')return sampler(p,l,w,d,2)
  if(k==='tray')return bonbons(p,l,w,d,j)
  if(k==='pay')return desk(p,l,w,d,milk,M.MAPLE,coal,'See’s',black)
 })
 q.box(3.731,2.19,-13.11,w-.459,3.557,.083,white,M.PLANK)
 for(let z of [-2.211,-5.187,-8.879])for(let x of [1.529,3.611,5.829])globe(q,x,2.477,z,.148,coal,3.851,l)
 ticket(q,l,-8.211,3.633,3.181,'CHOCOLATES',black,chrome,3.852)
}
const white=0xfaf5ec
const treatments=[
 [1.062,-1.241,1.694,.581,0,'swatch'],[4.72,-.853,1.487,.491,0,'light'],
 [1.566,-3.741,2.017,.777,0,'bar'],[4.794,-3.597,1.61,.597,0,'bench'],
 [5.28,-5.541,1.418,.544,P,'swatch'],[.747,-5.511,1.402,.53,-P,'swatch'],
 [1.781,-16.863,1.822,1.277,0,'rinse'],[4.171,-16.853,1.776,1.275,0,'rinse']]
for(let z of [-7.293,-9.431,-11.723,-14.131])for(let s of [-1,1]){
 treatments.push([s<0?.468:5.391,z,1.813,.539,s*P,'color'],[s<0?1.574:4.319,z,.891,.811,-s*P,'style'])
}
const tints=[0x382d2b,0x452a26,0x733926,0x844c40,0x6b4730,0xc89360,0xd0a77c,0xcbc4ad]
function hairBar(p,l,w,d){
 casework(p,w,.653,d,plum,M.MAPLE,chrome)
 p.box(0,1.473,-d*.43,w,1.637,.074,plum,M.MAPLE)
 sign(p,0,2.123,-.13,w*.84,.161,'FIND YOUR SHADE',milk,'Sans',618,3)
 for(let i=0;i<4;i++){
  const y=.66+i*.324
  p.box(0,y,0,w,.037,d,ivory,M.MAPLE)
  for(let j=0;j<8;j++){
   let x=(j-3.5)*(w-.044)/8
   let t=p.sub(x,.044,0,y+.025)
   t.box(0,.118,0,w*.1,.229,.091,milk,M.MATTE)
   t.box(0,.142,.053,w*.098,.146,.022,tints[(i+j)%8],M.MATTE)
   t.box(0,.048,.052,w*.061,.014,.014,ink,M.METAL)
   if(l===2)t.pipe([0,.142,.073],[.026,.078,.102],.009,tints[(i+j+2)%8],M.METAL,.004,5)
  }
 }
}
function hue(p,l,w){
 p.box(0,.582,0,w,1.129,.432,plum,M.MAPLE)
 p.box(0,1.046,.016,w+.041,.058,.494,ivory,M.LIMESTONE)
 mirror(p.sub(0,-.083),l,w-.41,1.752,copper,1.078,.061)
 for(let v of [-1,1])p.box((w-.22)*v*.5,1.874,-.039,.041,1.682,.077,glow,M.GLOW)
 for(let j=0;j<4;j++)bottle(p.sub(-.727+j*.139,.064,0,1.073),tints[5+j%3],l,.918+j*.09,1,plum)
 p.pole(.536,.122,1.065,.084,.081,coal,M.METAL,.142,9)
 p.pipe([.568,1.123,.101],[.677,1.276,.134],.013,copper,M.METAL,.011,5)
}
function coloring(q,l,u){
 const {w}=u
 portal(q,l,u,T,ink,M.STUCCO,copper,3.415,.247,1,.137,2.764,-.174,true,0)
 q.box(w*.501,4.125,.089,w-.459,1.036,.179,plum,M.METAL)
 letters(q,2.928,4.257,.214,4.169,.419,'MADISON REED',white,'Sans',437,5)
 letters(q,2.931,3.891,.211,2.731,.201,'HAIR COLOR BAR',white,'Sans',491,7)
 litShop(q,l,u,3.676,0xe5d2c2,M.STUCCO,ink,2,15,plum)
 if(!l)return
 spots(q,l,treatments,(p,w,d,k)=>{
  if(k==='swatch')return hairBar(p,l,w,d)
  if(k==='light'){
   p.box(0,1.537,0,w,2.431,.099,copper,M.METAL)
   p.front(0,1.537,.059,w-.11,2.31,0xffffff,M.POSTER,portrait(1))
   return
  }
  if(k==='bench')return bench(p,w,l,hazel,plum)
  if(k==='style')return styling(p,l)
  if(k==='rinse')return styling(p,l,true)
  if(k==='bar')return desk(p,l,w,d,plum,M.MAPLE,porcelain,'MADISON REED',milk)
  if(k==='color')return hue(p,l,w)
 })
 for(let x of [1.234,1.924,2.612])globe(q,x,2.379,-3.799,.114,copper,3.67,l)
 for(let j=0;j<8;j++){
  let o=q.sub(2.87,-5.651-j*1.487)
  o.box(0,3.517,0,4.647,.063,.091,copper,M.METAL)
  o.box(0,3.471,0,4.192,.047,.077,glow,M.GLOW)
 }
}
const forms=[
 [1.121,-1.032,1.612,.948,-.247,'lounge',0],[4.807,-1.212,1.529,.918,.144,'lounge',1],
 [1.118,-3.931,1.709,.976,-1.391,'lounge',2],[4.789,-3.723,1.787,.988,1.501,'lounge',3],
 [1.192,-5.919,1.623,.877,.176,'lounge',1],[4.291,-5.717,2.248,.778,0,'desk'],
 [2.928,-7.307,4.892,.538,0,'samples']]
const colors=[0x666b6b,0xd7cfc4,0xc9a389,0x9ca5a0]
function hotSeat(p,l,w,d,c){
 const n=l===2?24:12
 for(let j=0;j<n;j++){
  let a=j*TAU/n,b=(j+1)*TAU/n
  const vertex=(t,k)=>{
   let h=.434+Math.pow(.5-.5*sin(t),2.83)*.397
   return[k*w*.47*cos(t),h+(k>.95?.058:0),k*d*.459*sin(t)]
  }
  const side=t=>{let [x,y,z]=vertex(t,1);return [x,y-.082,z]}
  let A=vertex(a,1),B=vertex(b,1),C=vertex(a,.71),D=vertex(b,.71)
  const f=v=>p.p(...v)
  p.b.quad(f(A),f(B),f(D),f(C),c,M.STUCCO)
  p.b.quad(f(B),f(A),f(C),f(D),tint(c,.972),M.STUCCO)
  p.b.quad(f(A),f(side(a)),f(side(b)),f(B),tint(c,.868),M.STUCCO)
  p.b.tri(f(D),f(C),p.p(0,.445,0),c,M.STUCCO)
  p.b.tri(f(C),f(D),p.p(0,.426,0),tint(c,.814),M.STUCCO)
 }
 for(let s of [-1,1]){
  for(let v of [-1,1])p.pipe([w*.347*s,.01,d*.304*v],[w*.279*s,v<0?.674:.426,d*.182*v],.021,brass,M.METAL,.02,6)
  p.pipe([w*.348*s,.023,-d*.287],[w*.348*s,.023,d*.287],.018,brass,M.METAL,.018,6)
 }
 if(l)p.pipe([-.093,.363,-.099],[-.227,.03,-.311],.008,black,M.MATTE,.007,5)
}
function heat(q,l,u){
 portal(q,l,u,T,0xc9c0ad,M.CUT_STONE,black,3.518,.193,1,.149,0,-.128,true,0)
 letters(q,u.w*.5,4.279,.121,4.693,.481,'Galanter & Jones',coal,'Serif',624,1)
 litShop(q,l,u,3.994,ivory,M.STUCCO,coal,2)
 if(!l)return
 spots(q,l,forms,(p,w,d,k,j)=>{
  if(k==='desk')return desk(p,l,w,d,porcelain,M.MAPLE,brass,'G & J',coal)
  if(k==='lounge')return hotSeat(p,l,w,d,colors[j])
  p.box(0,1.442,0,w,2.681,.178,hazel,M.MAPLE)
  for(let i=0;i<8;i++){
   let x=(i-3.5)*.541
   p.box(x,1.347,.138,.491,.637,.198,colors[i%4],M.STUCCO)
   p.box(x,.878,.133,.329,.079,.064,ivory,M.METAL)
  }
  sign(p,0,2.107,.127,3.331,.247,'HEATED OUTDOOR FURNITURE',white,'Sans',593,3)
 })
 for(let x of [1.131,4.772])boxRug(q.sub(x,-3.773),1.817,2.368,0xccc3b1,ivory)
}
export function azmoor(plan){
 showrooms(plan,[
  [sees,candy,boxes,[[2.453,-10.427,.163,24,milk],[4.123,-10.196,.019,29,milk],[2.091,-7.765,3.198,27],[4.457,-7.741,-2.983,20],[1.72,-4.212,.029,38]],M.CHECKS,milk],
  [reed,coloring,treatments,[[1.741,-4.909,.306,25,ink],[1.766,-2.743,-3.193,23],[3.433,-8.302,1.802,21,black],[2.49,-12.141,-1.436,27,black],[4.173,-15.337,-3.076,30,ink]],M.TERRAZZO,0xd9c4ba],
  [galanter,heat,forms,[[4.014,-6.622,.112,25,coal],[3.421,-4.593,-2.861,28],[2.238,-3.714,1.018,31]],M.CUT_STONE,0xcabcaa]
 ])
 plan.bench(reed.q.sub(4.794,-3.597),2,.74,.464)
 plan.seat(reed.q.sub(4.404,-3.592),25)
}
