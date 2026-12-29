import {M,pi,sin,cos,ceil} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {chrome,brass,black,glow} from '../stanfordMall/shopfront.js'
import {bistro,diningTable} from '../stanfordMall/table.js'
import {espresso,prep,takeout} from '../stanfordMall/counter.js'
import {leafPot} from '../stanfordMall/salon.js'
import {install,block} from './structures.js'
import {sides,walnut,pane,shopDoor,shell,furnishing,lamps,visit} from './promenade.js'
import {coffee as u} from './mPlan.js'
import {album} from './prints.js'
import {sunshade,stone,upper,lantern} from './ralph.js'

const pine=0x0c412e,green=0x075539,teal=0x194b3f,white=0xfff9ea,milk=0xfbf3de
const leather=0x6f4127,wood=0x6f3922,wenge=0x361f17
const height=3.961

function cupSign(q,k,l){
 // Painted cup with a flared rim and an open handle on the left.
 const V=(x,y,z)=>q.p(x*k,y*k,z)
 for(let z of [0,.011]){
  const c=z?pine:white,s=z?.955:1
  const A=(x,y)=>V(x*s,y*s,z)
  const contours=[[[-.859,.444],[-.554,-.335],[.561,-.335],[.859,.444]],
   [[-.936,-.296],[-.741,-.439],[.74,-.439],[.936,-.296]]]
  for(let row of contours)q.b.quad(...row.map(p=>A(...p)),c,M.GLAZE)
  for(let i=0;i<11;i++){
   const a=1.041+i*.343,b=a+.345
   const B=(t,d)=>A(-.803+cos(t)*d,.153+sin(t)*d)
   q.b.quad(B(a,.24),B(b,.24),B(b,z?.161:.133),B(a,z?.161:.133),c,M.GLAZE)
  }
 }
 sign(q,0,.307*k,.026,.899*k,.111*k,'A CUP OF',white,'Fraunces',590,4)
 sign(q,0,.089*k,.027,1.185*k,.267*k,'Ralph’s',white,'Snell Roundhand',710,-2)
 sign(q,0,-.185*k,.027,.736*k,.139*k,'COFFEE',white,'Fraunces',590,3)
 if(l)sign(q,0,-.359*k,.026,.989*k,.083*k,'NEW YORK',white,'Fraunces',550,3)
}
function cafeFront(q,_,l){
 const {entry,width,w}=u
 stone(q,l,.86)
 lantern(q,l,.426)
 stone(q.sub(4.731,0),l,1.035)
 lantern(q,l,5.251)
 upper(q,l,2.782,3.917,2)
 const a=entry-width/2,b=entry+width/2
 for(let [x,X]of [[.85,a],[b,4.732]]){
  glazing(q,(x+X)*.5,X-x,.139,2.842,X-x>1.1?2:1,pine,l,-.223,0,.056,.381)
  q.box((X+x)/2,.072,-.209,X-x,.134,.163,green,M.METAL)
 }
 shopDoor(q,u,l,2.842,pine,-.223,brass,2.502)
 q.box(2.785,3.229,-.131,3.926,.772,.221,pine,M.METAL)
 q.box(2.785,2.891,.002,3.871,.055,.112,teal,M.METAL)
 sign(q,entry-.226,3.331,.009,1.592,.438,'Ralph’s',white,'Snell Roundhand',680,-3)
 sign(q,entry-.222,3.029,.011,1.061,.144,'COFFEE',white,'Fraunces',510,4)
 for(let t of [1,-1])q.box(.93+t*.239,3.894,.481,.035,.042,1.127,pine,M.METAL)
 for(let t of [1,-1]){
  const p=q.sub(.907,.804,t*pi/2,3.443)
  p.box(0,.407,0,.898,.047,.074,pine,M.METAL)
  p.box(0,.293,.016,.034,.216,.022,pine,M.METAL)
  cupSign(p,.442,l)
 }
 const W=w-5.767
 pane(q,5.768,w,9.391,pine,0,3.946,.187,M.METAL)
 for(let t of [5.788,w-.984]){
  pane(q,t,t+.978,3.987,pine,.007,0,.181,M.METAL)
  q.box(t+.488,.32,.061,.988,.632,.176,teal,M.MAPLE)
 }
 const d=q.sub(5.768+W/2,0)
 glazing(d,0,W-1.959,.404,3.933,2,pine,l,-.132,3.07,.055,.381)
 d.box(0,.217,-.06,W-1.941,.427,.167,pine,M.MAPLE)
 cupSign(d.sub(0,-.039,0,1.938),.743,l)
 sunshade(d,l,.082,W+.103,3.952,2.546,true)
 for(let h of [4.079,5.967,7.937])d.box(0,h,0,W,.032,.054,green,M.METAL)
 for(let x of [-1.711,-.516,.644,1.804])d.box(x,6.733,.003,.026,5.261,.033,teal,M.METAL)
}
function paperCup(q,l,large=false){
 const k=large?1.127:.855
 takeout(q,l,white,white,k)
 q.pole(0,0,.029*k,.091*k,.047*k,green,M.MATTE,.053*k,10)
 if(l===2)sign(q,0,.076*k,.053*k,.066*k,.028*k,'Ralph’s',white,'Snell Roundhand',500,0)
}
function countertop(q,l,w,d){
 prep(q,l,w,pine,M.MAPLE,white,chrome,1.013)
 q.box(0,.577,d*.5,w,.88,.062,green,M.MAPLE)
 q.box(0,.121,d*.5,w,.093,.124,brass,M.CHROME)
 q.box(0,1.012,0,w+.073,.077,d+.139,white,M.TRAVERTINE)
 if(l)for(let j=0;j<57;j++)q.box(w*((.5+j)/57-.5),.583,d*.5+.032,.018,.819,.015,pine,M.MAPLE)
 const p=q.sub(.732,0,0,1.047)
 p.box(0,.227,.156,1.507,.446,.209,0xbb8152,M.MAPLE)
 p.box(0,.232,.266,1.464,.388,.027,white,M.GLAZE)
 for(let c of [-1,1]){
  p.box(0,.236+c*.223,.285,1.557,.044,.56,milk,M.TRAVERTINE)
  p.box(c*.756,.239,.312,.036,.423,.521,brass,M.CHROME)
 }
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
  const t=p.sub((i-3.5)*.168,.406,0,.101+j*.177)
  t.ball(0,0,0,.072,i<4?0xb56830:0xdbad6a,M.MATTE,.056,.049,7)
  if(l===2)for(let v of sides)t.ball(v*.052,-.021,.021,.028,0x995b2d,M.MATTE,.024,.039,6)
 }
 glazing(p,0,1.496,.04,.439,1,brass,l,.551,.206,.014,.231)
 const register=q.sub(-.718,.031,.287,1.058)
 register.pole(0,0,0,.224,.037,chrome,M.METAL,.029,7)
 register.box(0,.261,0,.423,.283,.046,white,M.GLAZE)
 register.box(0,.254,.027,.391,.239,.015,0x1a2629,M.METAL)
 if(l)sign(register,0,.256,.041,.23,.066,'Ralph’s',milk,'Snell Roundhand',600,1)
 for(let i=0;i<3;i++)paperCup(q.sub(-1.226-i*.167,.135,0,1.056),l,i===1)
}
function coffeeBar(q,l,w,d){
 prep(q,l,w,green,M.MAPLE,white,pine)
 q.box(0,.957,0,w+.09,.067,d+.061,milk,M.TRAVERTINE)
 for(let i=0;i<2;i++){
  const p=q.sub(-1.316+.938*i,-.047,0,.993)
  espresso(p,l,.867,chrome)
  for(let j=-2;j<=2;j++)paperCup(p.sub(j*.14,.016,0,.49),l)
 }
 for(let x of [.426,.838]){
  const p=q.sub(x,-.097,0,.986)
  p.box(0,.171,0,.237,.333,.32,chrome,M.METAL)
  p.pole(0,0,.334,.226,.082,wenge,M.GLAZE,.141,9)
  p.pole(0,0,.557,.027,.15,black,M.METAL,.142,9)
 }
 const a=q.sub(1.612,0)
 for(let h of [1.436,1.922,2.412,2.906]){
  a.box(0,h,-.056,.86,.048,.49,walnut,M.MAPLE)
  for(let j=0;j<3;j++){
   let p=a.sub((j-1)*.26,-.027,0,h+.021)
   p.box(0,.149,0,.212,.297,.136,j===0?green:milk,M.MATTE)
   if(l)cupSign(p.sub(0,.076,0,.143),.096,l)
  }
 }
}
function photos(q,l,width,seed){
 const n=ceil(width/.931)
 for(let j=0;j<n;j++)for(let r=0;r<2;r++){
  const k=(j*13+r*29+seed)%9,w=(width/n)*(.71+.205*sin(k)),h=.687+.199*cos(k)
  const p=q.sub((j-(n-1)*.5)*width/n,0,0,1.746+1.068*r+.087*sin(k))
  album(p,0,0,0,w,h,k,l)
 }
}
function banquette(p,l,w,d){
 p.box(0,.238,0,w,.476,d,wood,M.MAPLE)
 p.box(0,.465,0,w,.103,d,leather,M.FABRIC)
 p.box(0,.756,-d*.418,w,.685,.109,wood,M.MAPLE)
 p.box(0,.793,-d*.347,w-.034,.528,.124,leather,M.FABRIC)
 p.box(0,1.107,-d*.336,w+.018,.057,.221,wood,M.MAPLE)
 if(l)for(let i=0;i<ceil(w/.263);i++)p.box((i/ceil(w/.263)-.5)*w,.793,-d*.221,.009,.513,.011,wenge,M.MAPLE)
}
function table(plan,x,z,a,guests,outdoor=false){
 const seat=u.q.sub(x,z,a,outdoor?-.011:0)
 const draw=(p,l,plan)=>{
  diningTable(p,l,plan,.711,guests,outdoor?0:-1,bistro,true,(f,l,_,used)=>{
   if(l&&used)paperCup(f.sub(.068,0,.211,.804),l,true)
  })
  if(plan)return
  p.pole(0,0,.772,.032,.356,outdoor?pine:white,M.GLAZE,.354,17)
  p.pole(0,0,.779,.014,.36,brass,M.CHROME,.36,18)
  if(l){
   p.pole(0,0,.803,.109,.034,white,M.GLAZE,.022,8)
   for(let i=0;i<6;i++){
    let s=i*2.399
    p.ball(.043*cos(s),.93+.038*sin(i*16),.041*sin(s),.036,white,M.FABRIC,.037,.031,6)
   }
  }
 }
 draw(seat,0,plan)
 install(plan,seat,(p,_,l)=>draw(p,l,null),null,1.077)
}
function teddy(p,l){
 const toast=0xc89c67,feet=0x875538
 for(let t of sides){
  p.ball(t*.157,.19,0,.157,feet,M.FUR,.211,.207,10)
  p.ball(t*.36,.822,.045,.153,toast,M.FUR,.361,.181,11)
  p.ball(t*.234,1.554,-.029,.118,toast,M.FUR,.122,.073,9)
 }
 p.ball(0,.823,0,.344,0x77b19d,M.FABRIC,.512,.286,13)
 p.ball(0,1.371,0,.328,toast,M.FUR,.264,.266,13)
 p.ball(0,1.348,.241,.161,0xe8cd9c,M.FUR,.108,.088,10)
 p.ball(0,1.396,.315,.058,wenge,M.GLAZE,.039,.036,9)
 p.ball(0,1.578,0,.261,pine,M.FABRIC,.137,.263,11)
 p.ball(0,1.531,.217,.256,pine,M.FABRIC,.029,.193,10)
 for(let s of sides)p.ball(s*.127,1.45,.228,.024,black,M.GLAZE,.026,.022,8)
 if(l){
  p.box(0,.769,.274,.436,.716,.043,milk,M.FABRIC)
  cupSign(p.sub(0,.31,0,.928),.199,l)
 }
}
function trim(p,_,l){
 // The banquette turns around three tables. A little sill separates
 // the counter from the gallery wall. Exposed walnut beams span the room.
 p.box(4.246,height/2,-7.622,8.468,height,.193,white,M.EGGSHELL)
 p.box(8.742,height/2,-5.408,3.456,height,.216,white,M.EGGSHELL)
 p.box(5.826,height/2,-6.01,.182,height,3.188,white,M.EGGSHELL)
 p.box(5.463,height/2,-7.218,.841,height,.132,white,M.EGGSHELL)
 p.box(5.581,.538,-3.422,.297,1.067,1.881,pine,M.MAPLE)
 p.box(5.581,1.074,-3.422,.372,.054,1.924,white,M.TRAVERTINE)
 p.box(.198,height*.5,-6.319,.221,height,2.541,white,M.EGGSHELL)
 p.box(.117,height-.247,-2.051,.219,.491,2.248,wood,M.MAPLE)
 for(let [z,Z]of [[-9.792,-7.544],[-7.544,-5.072],[-5.072,-3.162],[-1.002,0]]){
  p.box(.021,height*.5,(z+Z)*.5,.173,height,Z-z,white,M.EGGSHELL)
 }
 p.box(5.289,height-.109,-.147,10.428,.192,.234,wood,M.MAPLE)
 for(let i=0;i<5;i++)p.box(1.057+i*2.123,height-.117,-3.984,.173,.206,7.731,wood,M.MAPLE)
 const h=p.sub(8.658,-5.259)
 cupSign(h.sub(0,.03,0,2.231),1.008,l)
 photos(h.sub(-1.371,0),l,.676,1)
 photos(h.sub(1.337,0),l,.698,4)
 photos(p.sub(10.248,-2.738,pi*.5),l,4.492,4)
 photos(p.sub(.394,-5.677,-pi*.5),l,3.39,8)
 photos(p.sub(.173,-.478,-pi*.5),l,.886,1)
 for(let s of [-1,1]){
  const t=p.sub(5.824+s*.12,-5.931,-pi*.5*s)
  photos(t,l,2.562,s+2)
 }
 p.box(8.641,1.061,-5.116,3.214,.913,.293,wood,M.MAPLE)
 p.box(8.639,1.494,-5.052,3.246,.109,.454,wood,M.MAPLE)
 for(let x of [6.919,10.174])leafPot(p.sub(x,-5.047,.113,1.549),l,.591,pine)
 const board=p.sub(2.232,-7.473)
 board.box(0,2.274,.061,2.513,1.483,.095,wenge,M.MAPLE)
 board.front(0,2.274,.122,2.416,1.378,white,M.EGGSHELL)
 sign(board,0,2.735,.13,1.437,.239,'Ralph’s Coffee',pine,'Fraunces',580,1)
 for(let [i,t]of ['ESPRESSO       AMERICANO','CORTADO        CAPPUCCINO','LATTE            COLD BREW','MATCHA             TEA'].entries())sign(board,0,2.427-i*.207,.128,1.86,.089,t,pine,'Fraunces',600,2)
 for(let i=0;i<4;i++){
  let x=1.379+2.24*i
  p.pole(x,-2.237,2.917,1.073,.016,brass,M.CHROME,.016,8)
  p.ball(x,2.82,-2.237,.193,glow,M.GLOW,.197,.193,13)
  p.pole(x,-2.237,2.791,.047,.201,brass,M.CHROME,.202,12)
 }
}
export function ralphsCoffee(plan){
 shell(plan,u,{front:1,skip:[5],height,door:-.209,paving:M.JADE_CHECKS,scale:.10668,finish:0xfefefe,wallColor:milk,more:{5:[7.775,2.129]}})
 const q=u.q
 install(plan,q,cafeFront,null,u.w+.62)
 install(plan,q,trim,null,13.181)
 const put=(...a)=>furnishing(plan,u,...a)
 for(let [x,z,w,d]of [[4.239,-7.666,8.421,.244],[8.693,-5.41,3.531,.262],[5.824,-6.017,.251,3.306],[5.495,-7.259,.889,.158],[5.581,-3.422,.339,1.91]])block(plan,q.sub(x,z),w,d)
 put(2.663,-4.037,0,4.086,.911,countertop)
 put(2.754,-6.949,0,4.455,.88,coffeeBar)
 put(8.653,-4.819,0,3.239,.616,banquette)
 put(10.063,-2.695,pi*.5,3.569,.603,banquette)
 put(8.675,-.562,pi,3.222,.641,banquette)
 put(4.981,-.798,-.703,.937,.665,teddy)
 for(let [x,z,a,c]of [[7.623,-4.137,0,[26,31]],[8.877,-4.137,0,[0,0]],[9.402,-2.688,pi*.5,[29,0]],[8.921,-1.238,pi,[0,0]],[7.554,-1.238,pi,[23,38]]])table(plan,x,z,a,c)
 for(let [i,x]of [6.317,7.545,8.882].entries())table(plan,x,1.376,0,[[34,0],[0,0],[22,27]][i],true)
 for(let x of [5.542,9.744]){
  const p=q.sub(x,2.072)
  install(plan,p,(p,_,l)=>{
   p.box(0,.336,0,.561,.684,.564,0xb87e40,M.MAPLE)
   p.box(0,.057,0,.611,.083,.608,wenge,M.MAPLE)
   leafPot(p.sub(0,0,0,.54),l,1.22,leather)
  },null,.58)
  block(plan,p,.639,.622)
 }
 lamps(plan,u,[[.892,-2.006,9.617,-2.006,5],[1.294,-4.857,4.966,-4.857,3],[7.188,-4.119,9.611,-4.119,2],[1.113,-6.716,4.365,-6.716,3]],height,.084,white)
 visit(plan,u,[[1.953,-5.626,1.747,29,green],[3.388,-5.422,1.593,22,pine],[1.77,-2.903,-1.532,36],[2.763,-2.704,-1.649,33],[3.778,-3.015,-1.528,31],[4.377,-2.171,-2.138,24]])
}
