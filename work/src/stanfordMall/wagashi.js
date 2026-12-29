import {pi,TAU,sin,cos,tint,rng,M} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glass,glazing,tablet} from '../display.js'
import {black,milk,glow,chrome,brass,wall,rail,letters,openPair,soffitLamp} from './shopfront.js'
import {fasciaY} from './gardenShell.js'
import {partitions,casework,runway} from './retail.js'
import {blades} from './flowers.js'
import {leafPot} from './salon.js'

// K. Minamoto. Match the local shop's off-center sign tower, shoji,
// ascending displays, green runners and checkerboard at the rear.
const anodized=0x58413b,bronze=0x65483a,seal=0x612618,gold=0xf0c47b
const oat=0xf2debd,grain=0xc98f58,grass=0x9fba5a,leaf=0x697d39
const candies=[0xf6c882,0xd88f47,0xf0d4a1,0xf5d3ca,0x98b651,0x864327,0xbc6335]
const wraps=[0xc66b39,0xbb5846,0xeae8cc,0x835139,0x85a75d,0xd26758,0xd1bd6e,0xe9b8a3]
function sealMark(){
 return pic('ssc.goldCircle',126,126,(g,w,h)=>{
  g.fillStyle='#5d2115';g.fillRect(0,0,w,h)
  g.strokeStyle='#e2be7c';g.lineWidth=7;g.beginPath();g.arc(63,63,51,5.231,11.114);g.stroke()
  for(let [i,ch]of [...'源吉兆庵'].entries())textFit(g,ch,61,28+i*24,23,25,'Serif',584,'#f3d596')
 })
}
function pendulum(q,l){
 q.box(0,.154,0,.049,.307,.047,bronze,M.MAPLE)
 q.box(0,.021,.018,.046,.039,.043,brass,M.CHROME)
 if(!l)return
 for(let j=0;j<6;j++){
  const f=q.sub(0,0,j*TAU/6)
  f.pipe([0,.028,.003],[-.023,.054,.276],.006,leaf,M.METAL,.005,3)
  blades(f,0,.011,.175,.112,.14,leaf,rng(115+j*27),5)
  if(l===2)for(let i=0;i<3;i++){
   const x=.036*i-.043,y=-.112-i*.086,z=.219+i*.037
   f.pipe([0,.032,.173],[x,y,z],.004,leaf,M.MATTE,.004,3,false)
   f.ball(x,y,z,.038,j%2?0xb02e3d:0xcc5937,M.MATTE,.042,.031,4)
  }
 }
}
function facade(q,l,{w,door}){
 const h=3.267,d=.719
 wall(q,0,.334,0,h,anodized,M.TRAVERTINE,.821,.217)
 wall(q,w-.317,w,0,h,anodized,M.TRAVERTINE,.821,.217)
 wall(q,.33,w-.314,h,1.033,anodized,M.METAL,d,.213)
 wall(q,0,w,4.3,fasciaY-4.3,anodized,M.METAL,.281,.213)
 q.box(w*.5,4.011,.381,w,.238,.468,anodized,M.METAL)
 rail(q,0,w,4.115,.046,.039,bronze,.626)
 // Clear glass entrance folded out of the way below the noren.
 const f=q.sub(0,-.436),a=door-.911,b=door+.911
 glazing(f,(a+.334)*.5,a-.334,.066,h,1,black,l,0,0,.031,.26)
 glazing(f,(b+1.071+w-.317)*.5,w-.317-b-1.071,.059,h,1,black,l,0,0,.031,.263)
 openPair(f,door,0,1.823,h,chrome,l,{split:2.693,silver:chrome})
 f.box(b+.537,h*.5,-.034,1.071,h,.127,0xe7eee6,M.GLOW)
 f.box(b+.537,1.536,.059,.719,.704,.111,seal,M.METAL)
 f.front(b+.537,1.536,.12,.691,.682,0xffffff,M.POSTER,sealMark())
 letters(q,w*.5,3.613,.276,2.996,.449,'K.MINAMOTO',milk,'Serif',623,5)
 if(!l)return
 sign(f,b+.537,2.194,.049,.966,.193,'K.MINAMOTO',black,'Serif',664,3)
 sign(f,b+.537,2.026,.049,.866,.108,'WAGASHI   ·   JAPAN',black,'Sans',653,1)
 for(let i=0;i<5;i++)soffitLamp(q,.87+i*1.19,3.222,-.073,l,bronze,.075)
 for(let i=-1;i<=1;i++){
  let h=i===0?.54:.454
  f.box(door+.598*i,3.259-h*.5,-.19,.588,h,.031,i?0xe8d9c4:0xb32926,M.FABRIC)
  if(i)f.front(door+.598*i,3.039,-.166,.297,.299,0xffffff,M.POSTER,sealMark())
 }
 let blade=q.sub(w-.297,-.059,-pi/2)
 blade.box(.252,2.776,0,.529,.373,.074,anodized,M.METAL)
 for(let a of [0,pi])sign(blade.sub(.252,0,a),0,2.764,.047,.468,.12,'K.MINAMOTO',milk,'Serif',602)
 const t=q.sub(1.283,.284,.176)
 for(let a of [0,pi]){
  const A=t.sub(0,0,a)
  A.box(0,.458,.104,.497,.724,.047,grain,M.MAPLE)
  A.front(0,.478,.134,.447,.648,0xfff4da,M.MATTE)
  A.front(0,.511,.147,.316,.321,0xffffff,M.POSTER,sealMark())
  sign(A,0,.228,.143,.392,.09,'WAGASHI',seal,'Serif',559)
  for(let v of [-1,1])A.beam([v*.261,.858,0],[v*.261,.012,.266],.045,.039,bronze,M.MAPLE)
 }
}
function shoji(q,l,w,h,n){
 q.box(0,h*.5,0,w,h,.063,0xdbc5a2,M.MATTE)
 if(!l)return
 for(let i=0;i<=n;i++){
  const t=i%4?.017:.037
  q.box((i/n-.5)*w,h*.5,.037,t,h,.025,bronze,M.PLANK)
 }
 for(let j=0;j<=9;j++)q.box(0,h*j/9,.049,w,.018,.025,bronze,M.PLANK)
}
function sweets(q,l,i,R){
 const c=R.pick(candies)
 q.box(0,.012,0,.28,.022,.221,0xffe5ca,M.MATTE)
 for(let j=0;j<(l===2?3:1);j++){
  let a=(j-1)*.087,b=j===1?-.046:.036
  if(i%4===0){
   q.ball(a,.061,b,.042,0xefbb88,M.MATTE,.053,.047,5)
   q.box(a,.111,b,.028,.009,.03,leaf,M.MATTE)
  }else if(i%4===1){
   q.pole(a,b,.023,.064,.042,c,M.MATTE,.042,7)
   q.pole(a,b,.083,.01,.041,0xf2d5a9,M.MATTE,.037,6)
  }else if(i%4===2)q.ball(a,.054,b,.046,0xefdbbc,M.MATTE,.039,.053,6)
  else q.box(a,.052,b,.074,.057,.082,c,M.FABRIC)
 }
 q.box(0,.039,.126,.147,.071,.016,milk,M.MATTE)
 if(l===2)q.front(0,.056,.139,.106,.013,seal,M.MATTE)
}
function parcel(q,c,l,s=1){
 q.box(0,.031*s,0,.302*s,.062*s,.209*s,c,M.FABRIC,31)
 q.box(0,.065*s,0,.066*s,.006,.21*s,milk,M.FABRIC)
 q.box(0,.031*s,.107*s,.066*s,.062*s,.009,milk,M.FABRIC)
 if(l===2){
  q.box(0,.07*s,0,.031*s,.004,.041*s,seal,M.MATTE)
  q.box(0,.045*s,.113*s,.298*s,.013*s,.018,tint(c,.78),M.METAL)
 }
}
function caseRun(q,l,w,levels=3){
 const R=rng(q.x*193+q.z)
 casework(q,w,.634,.844,grain,M.MAPLE,black)
 if(!l)return
 let n=Math.floor(w/.347)
 for(let j=0;j<levels;j++){
  let r=.784-.219*j,h=.648+.197*j,p=q.sub(0,.384-.1095*j-r*.5,0,h)
  p.box(0,-.083,-.1095*j,w-.031,.168,r,tint(grain,.913+.073*j),M.MAPLE)
  p.box(0,.013,-.1095*j,w-.043,.024,r,0xf9d4a3,M.MAPLE)
  p.box(0,-.028,r*.5-.1095*j,w-.029,.014,.02,glow,M.GLOW)
  for(let i=0;i<n;i++){
   let f=p.sub(((i+.5)/n-.5)*w,.227-j*.218,0,.029)
   if(j===0&&levels===3)sweets(f,l,i,R)
   else{
    let c=R.pick(wraps)
    parcel(f,c,l)
    if(l===2&&R()>.43)parcel(f.sub(.003,0,0,.069),c,l)
   }
  }
 }
 let h=.746+levels*.19
 for(let i=0;i<=2;i++)q.box((i-1)*w*.492,h*.5+.317,.429,.023,h-.634,.027,black,M.METAL)
 glass(q,0,w-.052,.644,h,.419,.24)
 q.box(0,h,.199,w,.037,.461,black,M.METAL)
 q.box(0,h-.026,.371,w-.049,.01,.074,glow,M.GLOW)
}
export const wagashi={
 width:1.812,floor:0xf0d4ac,tile:M.TRAVERTINE,
 fixtures:[[1.283,.284,.58,.526],[1.048,-2.121,1.254,2.688],[5.211,-1.433,1.837,1.307],
  [.699,-6.331,.888,5.503],[5.766,-5.694,.967,6.88],[2.641,-4.271,1.23,1.687],[3.317,-8.921,4.126,.849]],
 bulbs:[[3.141,-1.575,3.379,1.174],[1.987,-4.972,3.138,.815],[4.412,-5.813,3.261,.881],[3.428,-9.142,3.857,1.164]],
 guests:[[4.525,-4.913,-.1,21,0x5f3947],[2.296,-9.977,1.072,26,0x542627],[3.984,-9.971,1.661,32,0x3a2e29]],
 draw(q,l,s){
  const {w,d}=s
  partitions(q,w,d,3.529,oat)
  facade(q,l,s)
  if(!l)return
  for(let x of [1.179,3.341,5.421]){
   runway(q,l,x,-1.018,x,-9.251,3.49,6,milk)
   for(let i=0;i<3;i++)pendulum(q.sub(x,-2.107-i*2.59,0,3.184),l)
  }
  caseRun(q.sub(1.046,-2.125,-pi/2),l,2.674,3)
  caseRun(q.sub(.699,-6.331,-pi/2),l,5.471,3)
  caseRun(q.sub(5.766,-5.694,pi/2),l,6.842,2)
  caseRun(q.sub(5.211,-1.433),l,1.811,2)
  shoji(q.sub(5.218,-1.981),l,1.741,2.292,12)
  caseRun(q.sub(3.317,-8.921),l,4.113,3)
  tablet(q,4.81,-8.772,1.346,l)
  const back=q.sub(3.361,.166-d)
  for(let i=-11;i<=11;i++)for(let j=0;j<9;j++){
   back.front(i*.221,1.276+j*.221,.081,.221,.222,(i+j)%2?0xf0be85:milk,(i+j)%2?M.MATTE:M.GLOW)
  }
  back.box(0,2.146,.123,2.508,.657,.077,seal,M.MAPLE)
  letters(back,0,2.152,.179,2.141,.424,'宗 家  源 吉 兆 庵',gold,'Serif',501,8,false)
  let u=q.sub(2.641,-4.271)
  u.box(0,.364,0,1.23,.728,1.687,grass,M.FABRIC)
  u.box(0,.74,0,1.27,.043,1.725,0xcdd08a,M.FABRIC)
  u.front(0,.394,.852,.574,.633,paper,M.FABRIC)
  u.front(0,.458,.864,.369,.369,milk,M.POSTER,sealMark())
  const R=rng(2337)
  for(let t=-1;t<=1;t++){
   for(let j=0;j<2;j++)parcel(u.sub(.382*t,.588,0,.764+.067*j),R.pick(wraps),l,1.081)
   sweets(u.sub(.382*t,.276,0,.764),l,t+2,R)
  }
  leafPot(u.sub(.016,-.274,0,.762),l,.61,seal,true)
 }
}
const paper=0xfaf3df
