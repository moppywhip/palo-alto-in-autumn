// Tender Greens on the Pear Lane cross aisle. The half-height maple
// screen divides the queue from the dining hall. A second opening near
// the till lets diners circulate to either set of booths.
import {M,pi,TAU,sin,cos,tint,rng} from '../palette.js'
import {sign,textFit,pic} from '../atlas.js'
import {glass,tablet} from '../display.js'
import {wall,rail,milk,glow,chrome,letters,black} from './shopfront.js'
import {casement,fitOut,address,roomShell,entryPair} from './lease.js'
import {box,casework,runway,rounded} from './retail.js'
import {leafPot} from './salon.js'
import {tables,cup,beech,terrace} from './table.js'
import {salad} from './pearDining.js'
import {greens as u} from './aaPlan.js'
import {high} from './aaShell.js'
const {w,d,entry:E,width:a}=u
const match=0x86a328,green=0x6b852a,moss=0x506333,lemon=0xccd543
const metal=0x73716b,sugar=0xf2eee3,maple=0xc39157,clay=0xdbc49c,bronze=0x74543a,umber=0x463d33
const H=4.133,P=pi*.5
function leaf(){
 return pic('ssc-greens-stanford',877,171,(g,w,h)=>{
  textFit(g,'tendergreens',w*.5,h*.422,w*.977,h*.718,'Sans',404,'#fff',-6)
  g.fillStyle='#83a626';g.beginPath();g.ellipse(475,125,18,37,.425,0,TAU);g.fill()
 })
}
function face(q,l){
 let A=E-a*.5,B=E+a*.5
 wall(q,0,w,3.421,high-3.421,0xdbceae,M.CUT_STONE,.314,.099)
 for(let [x,X]of [[0,.348],[A-.256,A],[B,B+.226],[w-.293,w]])wall(q,x,X,0,3.427,sugar,M.STUCCO,.341,.044)
 for(let [x,X]of [[.348,A-.253],[B+.227,w-.293]]){
  wall(q,x,X,0,.742,0xb0bc43,M.METAL,.286,.045)
  casement(q,l,x,X,.747,3.453,3,metal,-.094,.116,2.861,.292,.047)
  rail(q,x,X,.774,.309,.087,moss,-.046)
  if(l===2)for(let j=0;j<3;j++)q.box(x+(X-x)*(j+.34)/3,.367,.079,.021,.713,.017,0x878f34,M.METAL)
 }
 entryPair(q,l,u,3.439,match,-.183,metal,false,2.716)
 rail(q,A-.177,B+.173,3.354,.824,.119,match,.266)
 rail(q,0,w,3.534,.419,.107,sugar,-.014)
 rail(q,0,w,5.741,.424,.097,clay,-.029)
 if(l){
  for(let x of [1.182,3.226,7.437,9.512]){
   q.box(x,5.094,.179,.082,.427,.169,metal,M.METAL)
   q.box(x,4.991,.251,.096,.346,.054,glow,M.GLOW)
  }
  for(let s of [-1,1])q.box(E+s*(a*.5+.08),1.737,.061,.11,3.394,.142,match,M.METAL)
  address(q,l,E,2.949,-.136,.433,1050,milk)
 }
 q.front(E,4.573,.183,4.512,1.017,0x282924,M.SIGN,leaf())
}
function shade(q,l,k,y=2.657){
 q.pole(0,0,y,H-y,.012,metal,M.METAL,.013,5)
 q.pole(0,0,y,.161*k,.282*k,sugar,M.METAL,.218*k,13)
 q.pole(0,0,y-.021,.031,.265*k,0xffdfb2,M.GLOW,.255*k,11)
 q.pole(0,0,y+.135*k,.042*k,.226*k,sugar,M.METAL,.061*k,13)
}
function art(){
 return pic('ssc-greens-market',416,462,(g,w,h)=>{
  const R=rng(31)
  g.fillStyle='#f1dfbb';g.fillRect(0,0,w,h)
  for(let j=0;j<14;j++){
   let x=R()*w,y=R()*h,c=R.pick(['#516731','#a53f24','#bba044','#728339','#364d5c'])
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,38,48,.1,0,TAU);g.fill()
   g.strokeStyle='#47552d';g.lineWidth=7;g.beginPath();g.moveTo(x,y-27);g.lineTo(x+7,y-66);g.stroke()
   g.fillStyle='#72873e';g.beginPath();g.ellipse(x+18,y-58,24,7,.33,0,TAU);g.fill()
  }
 })
}
function board(){
 return pic('ssc-greens-list',441,338,(g,w,h)=>{
  g.fillStyle='#fff8ed';g.fillRect(0,0,w,h)
  for(let [i,s]of ['TENDER GREENS','', 'SALADS         PLATES','HARVEST      ROASTED CHICKEN','CAESAR              SALMON','GREENS           STEAK','', 'SIDES       FRESH JUICES'].entries()){
   textFit(g,s,w*.5,38+35*i,w-.104*w,i===0?31:19,'Sans',i<3?721:457,'#323c29',4)
  }
 })
}
const rows=[
 [2.103,-1.989,0,1.386,[20,21,,28]], [1.619,-4.992,.15,.87,[,30]], [3.499,-3.431,-.357,.827,[]],
 [7.517,-2.616,P,1.246,[24,28,,22]], [9.079,-5.141,-P,.818,[23,34],1],
 [9.079,-6.674,-P,1.301,[,23,20],1], [9.079,-8.442,-P,.822,[],1], [9.079,-10.064,-P,1.286,[27,,22],1],
 [6.291,-5.559,P,.821,[23,35],1], [6.291,-7.301,P,1.246,[,28],1], [6.291,-9.494,P,1.243,[33,26],1],
 [6.283,-11.529,P,.838,[],1], [9.061,-12.737,-P,1.282,[,27,,20],1],
 [7.214,-15.243,P,1.462,[23,24,,21]],[9.449,-16.734,0,.874,[]]
].map(([x,z,a,w,g,b])=>[x,z,a,w,g,b||0,terrace,false,salad])
const wallRows=[
 [5.238,-8.747,8.044,.146,P],
 [5.638,-8.696,8.032,.486,-P],
 [9.759,-9.189,9.911,.491,P]
]
function slats(q,l,L){
 let R=rng(144)
 q.box(0,.296,0,L,.598,.142,maple,M.MAPLE)
 for(let j=0;j<9;j++){
  let u=-L*.5,y=.627+j*.079
  while(u<L*.5){
   let v=Math.min(L*.5,u+R.b(.449,1.542))
   q.box((u+v)*.5,y,0,v-u-.008,.064,.112,tint(maple,R.b(.888,1.244)),M.MAPLE)
   u=v+(l===2&&j%2&&R()<.46?R.b(.14,.301):0)
  }
 }
 q.box(0,1.331,0,L+.041,.081,.221,clay,M.MAPLE)
 for(let i=0;i<=5;i++)q.box((i/5-.5)*L,.637,0,.044,1.269,.124,maple,M.MAPLE)
}
function booth(q,l,L){
 q.box(0,.229,0,L,.464,.479,maple,M.MAPLE)
 q.box(0,.451,.061,L,.134,.511,green,M.FABRIC)
 q.box(0,.691,-.231,L,.786,.131,green,M.FABRIC)
 for(let x=-L*.5+.727;x<L*.5;x+=.844)q.box(x,.739,-.162,.018,.656,.014,moss,M.FABRIC)
}
function service(q,l){
 const f=q.sub(2.866,-9.776,-P)
 casework(f,7.196,1.047,1.026,sugar,M.GLAZE,maple)
 casework(q.sub(2.391,-15.641),3.175,1.047,1.014,sugar,M.GLAZE,maple)
 for(let [x,z]of [[.563,-10.172],[.546,-13.935]]){
  let t=q.sub(x,z,-P)
  casework(t,3.339,.912,.733,metal,M.METAL,chrome)
  for(let a of [-1,0,1])t.box(a,.511,.397,.918,.651,.044,chrome,M.METAL)
  t.box(0,2.285,.027,3.417,.741,1.081,0x909395,M.METAL)
  t.box(0,1.903,.471,3.416,.069,.097,metal,M.METAL)
 }
 wall(q,.118,w-.135,0,H,sugar,M.GLAZE,.086,-18.378)
 if(!l)return
 // Slim rectangular white tile with staggered vertical joints.
 if(l===2){
  for(let [t,length]of [[f.sub(0,.522),7.047],[q.sub(2.391,-15.127),3.002]]){
   for(let j=1;j<5;j++)t.box(0,.079+j*.177,0,length,.008,.007,0xa9a39a,M.MATTE,1)
   for(let j=0;j<5;j++)for(let x=-length*.5+.063*(j%2);x<length*.5;x+=.128)t.box(x,.164+j*.177,0,.006,.176,.008,0xbcb5a9,M.MATTE,1)
  }
 }
 let R=rng(814)
 // Cold pans and the glass over them wrap the open kitchen line.
 for(let j=0;j<18;j++){
  let x=(j-8.5)*.371
  let t=f.sub(x,.076,0,1.059)
  t.box(0,.008,0,.324,.044,.298,chrome,M.METAL)
  let c=R.pick([0xb3b24b,0x91a334,0xe9cc95,0x566e22,0xd8892f,0xc9462a,0x854126])
  t.flat(0,.034,0,.289,.257,c,M.MATTE)
  if(l===2)for(let i=0;i<8;i++)t.ball(R.b(-.123,.123),.044,R.b(-.119,.119),.033,tint(c,R.b(.771,1.362)),M.MATTE,.021,.035,5)
 }
 glass(f,.021,7.042,1.059,1.557,.431,.233)
 for(let x of [-3.481,-1.694,0,1.697,3.487])f.box(x,1.363,.451,.021,.607,.021,metal,M.METAL)
 f.box(0,1.568,.189,7.007,.033,.539,chrome,M.METAL)
 for(let x of [-3.631,-1.157,1.111,3.681])shade(f.sub(x,.017),l,.816,2.546)
 tablet(q,2.169,-15.381,1.056,l)
 let wallArt=board()
 q.front(2.387,2.252,-18.316,3.127,2.071,milk,M.SIGN,wallArt)
 q.sub(.161,-6.577,-P).front(0,2.438,.014,2.009,1.419,milk,M.SIGN,wallArt)
 q.box(3.98,3.836,-11.373,.28,.589,11.061,maple,M.MAPLE)
 for(let x of [1.381,3.084])leafPot(q.sub(x,-15.419,0,1.069),l,.514,0xb65c48,true)
}
function draw(q,l){
 face(q,l)
 roomShell(q,u,H,sugar,M.STUCCO,15,maple)
 service(q,l)
 let i=0
 for(let [x,z,L,D,a]of wallRows){
  let t=q.sub(x,z,a)
  if(!i++)slats(t,l,L)
  else booth(t,l,L)
 }
 if(!l)return
 tables(q,l,null,rows,terrace)
 for(let x of [2.555,7.664])runway(q,l,x,-.751,x,-17.36,H-.077,10,milk)
 for(let z of [-2.717,-5.61,-8.739,-12.121,-15.231])for(let x of [6.317,9.109])shade(q.sub(x,z),l,1.164)
 for(let z of [-4.362,-9.423,-14.067])q.sub(w-.164,z,P).front(0,2.493,.016,1.777,1.912,milk,M.SIGN,art())
 for(let z of [-2.911,-5.113,-8.037,-11.178,-14.42,-17.083]){
  q.box(7.937,H-.102,z,5.071,.177,.137,sugar,M.EGGSHELL)
 }
 for(let x of [1.195,2.126,3.162,7.056,8.151,9.413]){
  let f=q.sub(x,-.775)
  rounded(f,.632,.07,.382,.391,.111,lemon,M.METAL)
  for(let s of [-1,1])for(let k of [-1,1])f.box(.139*s,.318,.164*k,.024,.632,.022,chrome,M.METAL)
 }
}
export function tenderGreens(plan){
 fitOut(plan,u,draw,[...wallRows,[2.873,-9.777,1.041,7.176],[2.361,-15.655,3.195,1.041],[.539,-11.915,.82,7.519],[5.271,-18.381,10.282,.22],[2.216,-.805,3.051,.491],[8.178,-.781,3.379,.515]],
 [[1.682,-8.237,-.132,32,0x212626],[1.749,-11.201,-.039,27,0x262721],[1.636,-14.114,.057,29,0x333134],[2.741,-16.718,1.58,26,0x242424],[3.912,-8.13,3.053,21,0x344340],[4.206,-10.763,2.986,30,0xbd8449],[4.011,-12.193,3.041,25,0x653529],[5.716,-3.24,-1.192,38,0x5f5953]],
 [[2.166,-2.282,3.79,.912],[7.256,-2.841,3.991,1.024],[3.065,-7.777,4.088,1.121],[7.971,-7.083,3.661,1.078],[2.762,-12.657,3.773,1.043],[7.771,-11.551,3.924,.951],[3.225,-16.294,3.78,1.016],[8.115,-15.816,3.173,.938]],M.CONCRETE,0xa4927f)
 tables(u.q,1,plan,rows,terrace)
}
