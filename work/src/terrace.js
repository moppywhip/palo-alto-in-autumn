// The two restaurants share a curb cut between the trees in front of
// 335–339 University. The roof limits follow the county aerial. The split
// between operators is an estimate. All tables are specified by seat centres.
import {Frame} from './mesh.js'
import {pi,M,sin,cos,TAU,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {bush} from './garden.js'
const ecru=0xffedd0,pewter=0x615d59,sand=0xb5a28a,blue=0x344c77,oak=0xb67d45,cedar=0x7b502d
const gold=0xc29958,red=0xb52b24,rust=0xb76a33,terra=0xa75933,coffee=0x482d27,ash=0x544747
const coal=0x242328,black=0x272723,leaf=0x63803a,light=0xffd68f,walnut=0x66422e
export const tablesOnUni=[[229.633,235.333],[235.37,241.468]]
const axis=-6.071,deck=3.041,plinth=.15
export function covered(b,table,person){
 for(let [j,[x,X]]of tablesOnUni.entries()){
  for(let i=0;i<3;i++){
   let id=j*3+i
   let v=new Frame(b,x+.982+i*(X-x-1.964)*.5,axis+.369,0,plinth)
   table?.(v,id)
   for(let d of [-1,1])for(let s of [-1,1]){
    let q=v.sub(s*.595,d*.311,pi*.5*s+.049*sin(id+d))
    person?.(q,id,s,d)
   }
  }
 }
}
export function patioGround(g){
 for(let [a,b]of tablesOnUni)g.rect(new Frame(null,(a+b)/2,axis),0,0,b-a,deck,.05)
 g.disc(229.212,-8.192,.238)
}
// Footed glasses, linen, water and a plate at every seat. The cutlery and
// fillings appear at the closest detail level only.
function cover(v,l,n){
 v.pole(0,0,.01,.021,.109,paper,M.STONE,.124,12)
 v.box(0,.044,.013,.154,.029,.083,n%3===2?blue:black,M.FABRIC)
 if(l<2)return
 for(let s of [-1,1])v.box(s*.048,.062,.009,.011,.012,.089,gold,M.METAL)
 v.box(.146,.017,-.009,.014,.015,.2,silver,M.CHROME)
 v.box(-.146,.018,-.019,.016,.011,.164,silver,M.CHROME)
 v.box(-.146,.018,.073,.025,.009,.045,silver,M.CHROME)
 v.pole(-.121,.154,.003,.083,.028,pewter,M.CHROME,.033,9)
 v.pole(-.121,.154,.085,.014,.034,silver,M.CHROME,.033,9)
 if(n%3===0){
  v.pole(.149,.137,.001,.006,.032,paper,M.CHROME,.031,9)
  v.pole(.149,.137,.009,.084,.006,pewter,M.CHROME,.006,6)
  v.pole(.149,.137,.087,.056,.023,0x772d28,M.STONE,.038,10)
  v.pole(.149,.137,.143,.033,.039,silver,M.CHROME,.033,9)
 }
}
function cheeseBoat(f,l){
 const n=14
 for(let s of [1,-1]){
  const edge=t=>[.165*cos(t*pi/n),.036+.007*cos(2*pi*t/n),s*.081*sin(t*pi/n)]
  for(let k=0;k<n;k++)f.pipe(edge(k),edge(k+1),.028,k%3?0xd78c36:0xc07c31,M.MATTE,.029,6)
 }
 f.ball(0,.033,0,.152,0xf0c36e,M.MATTE,.022,.081,11)
 f.ball(.041,.051,-.017,.064,ecru,M.MATTE,.014,.052,9)
 f.ball(.036,.065,-.011,.031,0xf8a614,M.MATTE,.02,.031,10)
 f.box(-.072,.066,.019,.056,.033,.043,0xfdeaa4,M.MATTE)
}
export function diningTable(q,l,id,spice=false,pair=false,dish=null){
 const h=.756,w=.764,d=pair?.692:1.29,c=spice?sand:oak
 q.box(0,h-.028,0,w,.057,d,c,spice?M.STONE:M.MAPLE)
 let n=pair?1:2
 for(let j=0;j<n;j++){
  let z=(j-(n-1)/2)*.639
  q.pole(0,z,.033,.692,.043,spice?silver:coal,M.METAL)
  q.pole(0,z,.012,.041,.226,iron,M.METAL,.094,9)
  if(!pair)q.front(0,h-.003,0,.746,.006,ash)
  if(!l)continue
  for(let s of [-1,1])cover(q.sub(s*.201,z,s*pi/2+pi,h),l,id+j+s+1)
 }
 if(!l)return
 let R=rng(21400+id)
 // Pair of olive bottles or a small carafe.
 let p=q.sub(-.052,d*.391,0,h)
 p.pole(0,0,0,.138,.034,R.pick([0x5b6032,0x784332,0x28362a]),M.MATTE,.035,9)
 p.pole(0,0,.138,.033,.035,leaf,M.MATTE,.014,8)
 p.pole(0,0,.171,.079,.014,leaf,M.MATTE,.015,8)
 p.pole(0,0,.242,.035,.017,red,M.METAL)
 p.pole(0,0,.056,.066,.0355,milk,M.STONE,.036,8)
 if(l===2){
  p.pole(.082,0,0,.091,.023,white,M.STONE,.021)
  p.pole(.082,0,.091,.011,.022,silver,M.CHROME)
 }
 if(dish){if(l===2)dish(q,l,id);return}
 if(pair&&l===2&&(id===0||id===3||id===5)){
  q.pole(0,-.021,h+.009,.02,.138,coal,M.STONE,.166,14)
  cheeseBoat(q.sub(0,-.024,pi*.5,h+.026),l)
 }
 if(!pair&&l===2&&id%3!==1){
  q.pole(0,-.014,h+.007,.021,.139,coal,M.STONE,.178,12)
  if(!spice)cheeseBoat(q.sub(0,-.014,.04,h+.034),l)
  else for(let j=0;j<3;j++){
   let x=.073*cos(TAU*j/3),z=-.012+.066*sin(TAU*j/3)
   q.pole(x,z,h+.029,.067,.053,gold,M.METAL,.064,12)
   q.pole(x,z,h+.096,.006,.056,[rust,0xa24d2c,0x636236][j],M.MATTE)
   q.pole(x+.015,z,h+.102,.004,.018,lime,M.STONE)
  }
 }
}
const milk=0xfef6dc,white=0xeddfca,lime=0xcad79c
export function diningSeat(p,l,spice=false){
 let c=spice?ash:coal
 p.box(0,.421,0,.452,.069,.448,c,M.PLANK)
 if(spice)p.box(0,.688,-.207,.434,.444,.046,c,M.FABRIC)
 else p.box(0,.814,-.21,.424,.087,.054,c,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   const pos=[s*.201,.023,d*.187]
   p.beam(pos,[s*.178,.398,d*.152],.031,.03,black,M.METAL)
  }
  p.beam([s*.185,.386,-.173],[s*.18,.831,-.209],.034,.034,black,M.METAL)
  if(!spice)p.beam([s*.172,.478,-.186],[-s*.17,.789,-.202],.014,.016,iron,M.METAL)
  else if(l===2){
   p.box(s*.232,.618,.011,.023,.038,.39,coal,M.PLANK)
   p.pole(s*.231,.173,.387,.235,.012,black,M.METAL)
  }
 }
}


export function heater(p,l){
 let h=2.171
 p.box(0,.312,0,.391,.607,.361,pewter,M.METAL)
 p.box(0,.599,0,.443,.072,.406,silver,M.METAL)
 p.box(0,.163,.191,.321,.259,.014,ash,M.METAL)
 p.pole(0,0,.633,1.332,.034,0xffc56e,M.GLOW,.01,8)
 p.box(0,2.058,0,.287,.101,.294,silver,M.METAL)
 p.box(0,h,0,.384,.051,.368,pewter,M.METAL)
 if(!l)return
 for(let s of [-1,1])for(let d of [-1,1])p.beam([s*.204,.606,d*.186],[s*.093,2.132,d*.091],.021,.022,silver,M.METAL)
 for(let j=0;j<(l===2?11:3);j++){
  let t=j/(l===2?10:2),y=.714+t*1.239,w=.179-.078*t
  for(let d of [-1,1]){
   p.box(0,y,d*w,2*w,.008,.006,iron,M.METAL)
   p.box(d*w,y,0,.006,.008,2*w,iron,M.METAL)
  }
 }
}
function pergola(q,w,l,j){
 let b=deck/2-.09,h=2.831,c=iron
 q.box(0,-.093,0,w,.177,deck,0x82796f,M.CONCRETE)
 q.box(0,-.058,-b-.071,w,.102,.118,0xc8c5be,M.STONE)
 for(let d of [-1,1]){
  q.box(0,h,b*d,w,.162,.103,c,M.METAL)
  for(let i=0;i<=3;i++){
   let x=(i/3-.5)*(w-.109)
   q.box(x,1.418,b*d,.077,h,.087,c,M.METAL)
   if(!l)continue
   q.box(x,.054,b*d,.114,.11,.115,black,M.METAL)
   q.box(x,2.729,b*d,.103,.167,.101,c,M.METAL)
   if(d>0){
    q.box(x,.376,b-.045,.105,.147,.179,0xd7bd64,M.METAL)
    q.box(x,.366,b+.042,.107,.087,.016,0xf4b13c,M.GLOW)
   }
  }
  q.box(d*(w/2-.043),h,0,.088,.143,deck,c,M.METAL)
  q.box(d*(w/2-.059),.445,0,.074,.85,deck-.22,cedar,M.PLANK)
  q.box(d*(w/2-.059),.893,0,.107,.096,deck-.059,black,M.METAL)
 }
 q.box(0,.441,b-.017,w-.09,.826,.075,oak,M.PLANK)
 for(let y of [.111,.884])q.box(0,y,b-.029,w,.102,.115,iron,M.METAL)
 if(l){
  // Ribbed white roof above 335. Adjacent cover has a translucent skin.
  const n=j?10:31
  for(let k=0;k<n;k++){
   let x=((k+.5)/n-.5)*w
   q.box(x,h+.033,0,j?.066:.156,.094,deck,j?c:0xa49d8e,M.METAL)
   if(!j&&l===2)q.box(x+.076,h+.094,0,.021,.096,deck,0xcdc8bb,M.METAL)
  }
  if(j){
   q.box(0,h+.073,0,w,.035,deck,0xa26240,78,48)
   for(let i=0;i<2;i++)for(let k=0;k<16;k++){
    let x=((k+.5)/16-.5)*w,z=i?.621:-.621
    let y=k=>2.702-.135*sin(pi*((k%8)+.5)/8)
    if(k%8!==7)q.beam([x,y(k),z],[x+w/16,y(k+1),z],.011,.011,iron,M.METAL)
    q.pole(x,z,y(k)-.068,.074,.025,black,M.METAL)
    q.ball(x,y(k)-.09,z,.036,light,M.GLOW,.051,.037,6)
   }
  }else{
   for(let i=0;i<4;i++){
    let x=(i-1.5)*w*.25
    q.box(x,2.728,0,.079,.096,deck,black,M.METAL)
    q.pole(x,-.361,2.419,.274,.016,iron,M.METAL)
    q.pole(x,-.361,2.228,.223,.113,coffee,M.METAL,.072,7)
    q.pole(x,-.361,2.219,.024,.101,light,M.GLOW,.101,7)
   }
   heater(q.sub(-w/2+.265,-1.115),l)
   heater(q.sub(w/2-.261,-1.122),l)
  }
  for(let i=0;i<3;i++){
   let x=(i-1)*w/3
   q.box(x,.992,b-.106,w/3-.115,.263,.246,coal,M.METAL)
   const R=rng(1792+i+j*8)
   for(let k=0;k<6;k++)bush(q,x-.719+k*.287,1.038,b-.105,.197,R.b(.266,.496),R.pick([leaf,0x386038,0x768335]),R,l)
  }
 }
}
function card(){
 return pic('335 Georgian table',185,312,(g,w,h)=>{
  g.fillStyle='#34312d';g.fillRect(0,0,w,h)
  textFit(g,'Bevri',93,35,132,48,'Script',400,'#bdda87')
  textFit(g,'GEORGIAN KITCHEN',93,75,148,14,'Sans',757,'#f4d59e',6)
  for(let [r,t,c]of [[89,74,'#d8d7c0'],[86,71,'#f2ebd5'],[79,64,'#344354']]){
   g.fillStyle=c;g.beginPath();g.ellipse(92,165,r,t,0,0,TAU);g.fill()
  }
  for(let [r,t,c]of [[77,36,'#9e4824'],[73,32,'#d88a39'],[62,23,'#fcde89'],[22,18,'#fff7ea'],[11,9,'#f2a321']]){
   g.fillStyle=c;g.beginPath();g.ellipse(91,165,r,t,-.413,0,TAU);g.fill()
  }
  textFit(g,'Khachapuri',92,262,142,22,'Fraunces',460,'#fbddbc')
  textFit(g,'335  UNIVERSITY',92,293,147,14,'Sans',662,'#fff',6)
 })
}
export function terrace(b,l){
 covered(b,(v,i)=>diningTable(v,l,i,i>=3),(q,i)=>diningSeat(q,l,i>=3))
 tablesOnUni.forEach(([x,X],j)=>pergola(new Frame(b,(x+X)/2,axis,0,plinth),X-x,l,j))
 let u=new Frame(b,229.212,-8.192,pi*.531,plinth)
 u.box(0,.028,0,.446,.058,.387,black,M.METAL)
 u.box(0,.736,0,.092,1.421,.047,iron,M.METAL)
 u.box(0,1.477,0,.594,.991,.091,black,M.METAL)
 if(l)for(let a of [0,pi])u.sub(0,0,a).front(0,1.481,.051,.556,.949,0xfefcf6,M.SIGN,card())
}

