import {M,pi,TAU,cos,sin,abs,tint,rng} from './palette.js'
import {post,cream,white,brass,iron,cherry,cinder} from './macArthurMillwork.js'
import {macFloor as F,back,house} from './macArthurPlan.js'
import {sign,pic,textFit} from './atlas.js'
const wine=0x39272b,maple=0x9b562f,oak=0x64371f,steel=0xbab9ae
const porter=0x27171a,copper=0xac6941,butter=0xffdb89
const counter=-4.272
const stools=[[-4.241],[-3.328,50],[-2.429,48],[-1.544],[-.591,25],[.272],[1.158],[2.141,49],[3.071,51],[4.174]]
const staff=[[-1.864,-5.494,1.438,45],[3.498,-5.786,1.907,44]]
export function barWalls(g,q){
 g.rect(q,0,-6.927,10.729,1.086,.064)
 g.rect(q,0,-5.587,9.001,1.683,.027)
 g.rect(q,0,counter,10.172,.882,.041)
 for(let d of [-1,1])g.rect(q,4.722*d,-5.559,.689,2.17,.041)
 for(let [x] of stools)g.post(q,x,counter+.679,.269)
 for(let [x,z]of staff)g.post(q,x,z,.198)
}
export function barPeople(at){
 const q=house(null)
 for(let [x,k]of stools)if(k)at(q.sub(0,0,0,F+.313),x,counter+.684,-pi/2+(k%2?.177:-.142),5,k,1.002)
 for(let [x,z,a,k]of staff)at(q.sub(0,0,0,F),x,z,a,1,k,1.021)
}
function spirits(q,l){
 const R=rng(911278),shelf=.416
 q.box(0,1.155,0,4.185,2.236,.297,oak,M.PLANK)
 q.box(0,1.631,.176,4.012,1.317,.115,0xffd97c,M.GLOW)
 q.box(0,2.287,.196,4.261,.107,.563,maple,M.PLANK)
 for(let d of [-1,1]){
  q.box(d*2.05,1.598,.226,.101,1.316,.346,cherry,M.PLANK)
  q.box(d*1.049,1.631,.236,.041,1.246,.196,brass,M.METAL)
  q.box(d*2.146,1.906,.133,.105,.779,.121,0x57251c,M.PLANK)
 }
 for(let j=0;j<3;j++){
  const y=.957+j*shelf
  q.box(0,y,.304,4.136,.042,.293,cinder,M.PLANK)
  q.box(0,y+.011,.451,4.158,.015,.017,brass,M.METAL)
  if(!l)continue
  for(let i=0;i<28;i++){
   const x=(i-13.5)*.139+R.b(-.009,.009),z=R.b(.297,.389)
   if(abs(abs(x)-1.049)<.05||R()<.061)continue
   const c=R.pick([0x544338,0xb85d21,0x501c0c,0x423022,0x313524,0x6d341e,0x9c713b,0x602514,0x805728,0x27402c,0x787064])
   const r=R.b(.033,.058),h=R.b(.225,.344),t=R.b(.52,.79)
   q.pole(x,z,y+.023,h*t,r,c,M.METAL,r,l===2?7:4)
   q.pole(x,z,y+.023+h*t,.037,r,c,M.METAL,r*.412,7,false)
   q.pole(x,z,y+.052+h*t,h*(1-t),r*.407,c,M.METAL,r*.432,6)
   if(l===2){
    q.pole(x,z,y+.048+h,.025,r*.452,R.pick([brass,iron,cherry]),M.METAL,r*.432,6)
    const tag=R.pick([cream,cream,white,brass,0x92312f,iron])
    q.front(x,y+.04+h*t*.477,z+r+.003,r*1.588,h*t*.512,tag)
    q.front(x,y+.053+h*t*.477,z+r+.005,r*1.173,.011,tag===iron?brass:cherry)
   }
  }
 }
}
function wineCase(f,l){
 const R=rng(1979)
 f.box(0,1.337,0,1.562,1.97,.451,porter,M.PLANK)
 for(let d of [-1,1]){
  f.box(d*.375,1.33,.263,.689,1.809,.05,0x80ff00,78)
  f.box(d*.712,1.298,.243,.052,1.897,.079,wine,M.METAL)
  f.box(d*.087,1.331,.312,.023,.446,.041,brass,M.METAL)
 }
 f.box(0,1.35,.279,.057,1.892,.062,cinder,M.METAL)
 f.box(0,2.233,.228,1.359,.047,.091,0xffd691,M.GLOW)
 for(let i=0;i<8;i++){
  let y=.473+.207*i
  f.box(0,y,.077,1.418,.053,.232,0x825733,M.PLANK)
  if(l>1)for(let j=-4;j<=4;j++){
   const x=.155*j
   f.pipe([x,y+.084,.177],[x,y+.084,.238],.051,R.pick([0x674231,0x36382d,0x522b30]),M.METAL,.05,6)
   f.disk(x,y+.084,.242,.026,.026,R.pick([brass,cream,cherry]),M.MATTE,6)
  }
 }
}
function signs(f,l){
 const p=pic('macpark five o clock',172,202,(c,w,h)=>{
  c.fillStyle='#263431';c.fillRect(0,0,w,h)
  c.strokeStyle='#b49b66';c.lineWidth=2;c.strokeRect(6,6,w-12,h-12)
  textFit(c,'AT THE BAR',w/2,25,135,19,'Georgia',600,'#f5edcc',4)
  for(let [i,label]of ['COCKTAILS','CALIFORNIA WINES','BEER ON TAP'].entries()){
   textFit(c,label,w/2,56+44*i,137,12,'Narrow',600,'#fff7d6',9)
   c.fillStyle='#c3bfae'
   for(let j=0;j<3;j++)c.fillRect(34+4*j,68+44*i+6*j,101-8*j,2)
  }
 })
 sign(f,0,1.682,.26,.833,.969,p)
}
function barStool(f,l){
 const h=.699
 f.box(0,h-.043,0,.483,.089,.426,cherry,M.PLANK)
 f.box(0,h+.029,0,.451,.078,.421,0x8c492c,M.FABRIC)
 for(let d of [-1,1]){
  for(let s of [-1,1])f.beam([.216*d,.007,.218*s],[.186*d,h-.051,.183*s],.044,.043,oak,M.PLANK)
  f.box(d*.207,.251,0,.035,.037,.399,cherry)
  f.beam([d*.208,h,-.172],[d*.248,h+.462,-.284],.041,.034,oak,M.PLANK)
 }
 f.box(0,.235,.213,.424,.037,.046,brass,M.METAL)
 f.box(0,h+.444,-.279,.492,.078,.047,cherry,M.PLANK)
 if(l)for(let j=-2;j<=2;j++)f.beam([j*.061,h+.039,-.197],[j*.076,h+.444,-.276],.025,.018,oak)
}
function taps(q,l){
 q.pole(0,0,0,.415,.047,brass,M.METAL,.045,12)
 q.pipe([-.341,.347,0],[.338,.347,0],.051,brass,M.METAL,.052,12)
 for(let i=-2;i<=2;i++){
  let x=.136*i
  q.pole(x,.057,.364,.149,.016,iron,M.METAL,.026,8)
  q.pole(x,.056,.454,.127,.022,[cherry,post,cinder,brass,cherry][i+2],M.PLANK,.033,7)
  q.pipe([x,.344,0],[x,.285,.121],.019,brass,M.METAL,.013,8)
  q.pole(x,.122,.248,.039,.013,brass,M.METAL,.014,8)
 }
 q.box(0,.009,.162,.773,.022,.173,steel,M.METAL)
}
function hanging(f,l){
 f.pole(0,0,1.882,1.113,.017,iron,M.METAL,.017,7)
 f.pole(0,0,1.886,.127,.131,brass,M.METAL,.029,12)
 f.pole(0,0,1.779,.132,.254,0x874229,M.METAL,.104,16)
 f.pole(0,0,1.757,.028,.264,brass,M.METAL,.257,15)
 f.ball(0,1.757,0,.118,0xffc265,M.GLOW,.083,.121,8)
}
export function barWork(q,l){
 const f=q.sub(0,back+.414,0,F)
 spirits(f,l)
 f.box(0,.531,.108,10.597,1.055,.641,cherry,M.PLANK)
 f.box(0,1.057,.105,10.681,.061,.699,0x402a26,M.METAL)
 f.box(0,2.318,.177,10.612,.167,.688,oak,M.PLANK)
 for(let d of [-1,1]){
  wineCase(f.sub(d*3.081,0),l)
  signs(f.sub(d*4.52,0),l)
 }
 const t=q.sub(0,counter,0,F)
 t.box(0,.512,0,10.016,.994,.652,oak,M.PLANK)
 t.box(0,1.048,0,10.239,.108,.877,0x61331e,M.PLANK)
 t.box(0,1.102,0,10.234,.028,.872,0xb06739,M.METAL)
 for(let i=-6;i<=6;i++)t.box(i*.821,.554,.336,.071,.941,.061,maple,M.PLANK)
 for(let y of [.16,.919])t.box(0,y,.361,10.026,.081,.058,maple,M.PLANK)
 t.pipe([-5.03,.206,.491],[5.03,.206,.491],.036,brass,M.METAL,.036,12)
 for(let d of [-1,1]){
  t.box(d*4.721,.512,-.966,.635,1.00,1.352,oak,M.PLANK)
  t.box(d*4.721,1.048,-1.026,.813,.109,1.162,0x673e23,M.PLANK)
  t.box(d*4.721,1.105,-1.026,.811,.022,1.163,0xb06739,M.METAL)
  for(let z of [-.68,-1.397])t.box(d*5.047,.542,z,.06,.952,.061,maple)
  for(let i=0;i<4;i++)t.pipe([d*(.59+1.264*i),.206,.317],[d*(.59+1.264*i),.206,.493],.024,brass,M.METAL)
  taps(t.sub(d*3.788,-.136,pi,1.128),l)
 }
 for(let [x] of stools)barStool(t.sub(x,.684,pi),l)
 for(let j=-2;j<=2;j++)hanging(t.sub(j*2.017,-.276),l)
 if(!l)return
 for(let [x,k]of stools)if(k){
  const g=t.sub(x+.106,.254,0,1.128)
  g.flat(0,.002,0,.121,.116,cream)
  g.pole(0,0,.01,.128,.039,k%2?0x935722:0xbe7e2a,M.METAL,.046,9)
  g.pole(0,0,.137,.024,.045,post,M.MATTE,.047,8)
  g.box(-.218,.018,.039,.168,.013,.113,wine)
 }
}

