// White cloths on the dark tiled patio, high-back padded chairs
// and the clusters of fabric drums over the private dining rooms.
import {pi,TAU,M,sin,cos,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {rounded,lamp} from '../stanfordMall/retail.js'
import {meals,tray} from './dining.js'
import {install} from './structures.js'
import {sides,lamps,furnishing,visit} from './promenade.js'
import {steak as u,top as H} from './flemingPlan.js'

const P=pi/2,black=0x252329,mocha=0x503226,brass=0xb68b56,ivory=0xf0e7dc,chestnut=0x7d4532
const wine=0x7b222a,warm=0xffebc4,beige=0xd8c7b7,ash=0x8a7765
const pearl=0xedebe6,iron=0x37302d,silver=0xc6bfb4,cocoa=0x523328
function linenChair(f,l,k,c){
 for(let s of sides)for(let t of sides)
  f.pipe([.212*s,.021,.212*t],[.161*s,.478,.168*t],.013,black,M.METAL,.026,6)
 rounded(f,.326,.127,.471,.477,.098,c,M.FABRIC,5)
 rounded(f,.411,.058,.461,.448,.083,tint(c,1.047),M.FABRIC,4)
 const n=l===2?12:7
 const point=(i,h,x)=>{let a=i*2.31/n-1.155
  return [x*sin(a),h-.034*(a*a),.009-x*cos(a)-(h-.412)*.126]}
 for(let j=0;j<n;j++){
  const A=point(j,.381,.269),B=point(j+1,.381,.269)
  const C=point(j,.946,.276),D=point(j+1,.946,.276)
  const E=point(j,.387,.213),F=point(j+1,.387,.213)
  const G=point(j,.948,.227),I=point(j+1,.948,.227)
  const face=(a,b,d,e)=>f.b.quad(...[a,b,d,e].map(v=>f.p(...v)),c,M.FABRIC)
  face(A,C,D,B);face(E,F,I,G);face(C,G,I,D)
  if(j===0)face(A,E,G,C)
  if(j===n-1)face(B,D,I,F)
 }
}
function place(f,l,visitor,k){
 tray(f,l,ivory,.139)
 for(const s of sides){
  f.box(s*.166,.014,0,.014,.015,.183,silver,M.CHROME)
  f.box(s*.166,.014,-.095,s>0?.021:.016,.015,.053,silver,M.CHROME)
  if(s<0&&l===2)for(let i=0;i<3;i++)f.box(s*.166+(i-1)*.008,.019,.107,.004,.006,.054,silver,M.CHROME)
 }
 const g=f.sub(-.199,.103)
 g.pole(0,0,.001,.006,.035,silver,M.CHROME,.041,9)
 g.pole(0,0,.005,.074,.004,silver,M.CHROME,.003,6)
 g.pole(0,0,.078,.044,.009,silver,M.CHROME,.042,9)
 g.pole(0,0,.118,.056,.041,visitor?wine:silver,visitor?M.GLAZE:M.CHROME,.037,10)
 g.pole(0,0,.172,.004,.039,silver,M.CHROME,.038,10)
 if(!visitor){
  // Folded dinner napkin. The two creases meet above the plate.
  for(const s of sides){
   const a=f.p(s*.119,.039,-.089),b=f.p(s*.099,.042,.074),c=f.p(.002,.119,.072),d=f.p(.001,.219,-.072)
   f.b.quad(a,d,c,b,black,M.FABRIC)
   f.b.quad(b,c,d,a,black,M.FABRIC)
   f.b.tri(a,d,f.p(0,.039,-.082),0x302e37,M.FABRIC)
   f.b.tri(a,f.p(0,.039,-.082),d,0x302e37,M.FABRIC)
  }
  return
 }
 const p=f.sub(-.023,-.02,k,.031)
 if(k%2<1.422){
  p.pole(0,0,0,.046,.076,0x64361e,M.MATTE,.072,10)
  p.pole(0,0,.045,.009,.073,0x8f4829,M.MATTE,.067,10)
  if(l===2)for(let i=-2;i<=2;i++)p.box(i*.021,.056,0,.006,.003,.129-Math.abs(i)*.022,0x452619,M.MATTE)
  p.pole(.016,.001,.057,.014,.023,0xd8bc75,M.MATTE,.021,8)
 }else p.ball(0,.027,0,.044,0xda854e,M.MATTE,.029,.079,9)
 for(let i=0;i<3;i++)f.pipe([.051+.013*i,.044,.094],[.091+.014*i,.057,-.039],.008,0x5b7d2f,M.MATTE,.009,5)
 f.ball(-.054,.055,.063,.038,0xdcb568,M.MATTE,.02,.02,6)
}
function fabric(p,[w,d],l){
 const n=l===2?12:5
 // One skirt per side. Curves fall between occupied places and
 // extend down at the corners where the linen is free to drape.
 for(let j=0;j<4;j++){
  const f=p.sub(0,0,j*P),a=j%2?d:w,b=j%2?w:d
  const edge=(i,k)=>{
   const t=2*i/n-1
   const y=.754-(k?(.213+.173*t**8):.006)
   return f.p((a*.5+.008)*t,y,b/2+.002+k*(.023+.018*sin(i*2.527)))
  }
  for(let i=0;i<n;i++)f.b.quad(edge(i,0),edge(i,1),edge(i+1,1),edge(i+1,0),ivory,M.FABRIC)
  const fold=f.p(a*.5+.062,.287,b*.5+.063),corner=edge(n,0)
  f.b.tri(corner,fold,edge(n,1),ivory,M.FABRIC)
  f.b.tri(corner,f.p(a*.5+.034,.363,b*.5),fold,ivory,M.FABRIC)
 }
}
function lighting(f,[n,y,offset],l){
 f.pole(0,0,H-.069,.055,.22,iron,M.METAL,.254,16)
 f.pole(0,0,y+.179,H-y-.211,.022,brass,M.METAL,.021,8)
 for(let j=0;j<n;j++){
  const g=f.sub(0,0,TAU*(j/n+offset)),d=n>1?.531:0
  if(n>1){
   g.pipe([0,y+.311,0],[d,y+.311,0],.013,brass,M.METAL,.014,6)
   g.pole(d,0,y+.232,.086,.014,iron,M.METAL,.014,5)
  }
  g.pole(d,0,y,.263,.241,ash,M.FABRIC,.24,l?16:10)
  g.pole(d,0,y-.016,.021,.24,warm,M.GLOW,.236,l?16:10)
  for(let k of [0,.269])g.pole(d,0,y+k,.019,.243,iron,M.METAL,.246,l?16:10)
 }
}
function endPanel(f,l,w,d,style){
 f.box(0,2.216,0,w,4.427,d,mocha,M.MAPLE)
 for(let s of sides){
  let q=f.sub(0,0,s<0?pi:0)
  q.box(0,.139,d*.5,w,.261,.018,iron,M.MAPLE)
  q.box(0,4.001,d*.5,w,.159,.061,brass,M.METAL)
  for(let j=1;j<Math.round(w/.878);j++){
   q.box(w*(j/Math.round(w/.878)-.5),2.053,d*.5,.01,3.699,.022,iron,M.METAL)
  }
  if(style&&s>0){
   q.box(0,1.616,d*.5+.042,w*.817,.345,.09,iron,M.METAL)
   sign(q,0,1.612,d*.5+.096,Math.min(1.472,w*.734),.133,style,0xf3dfaa,'Baskerville',573,3)
  }
 }
}
function consoleWall(q,l,w,d){
 q.box(0,2.204,-.056,w,4.403,d-.126,mocha,M.MAPLE)
 q.box(0,1.973,.158,w*.671,1.659,.119,black,M.METAL)
 q.box(0,1.973,.234,w*.671-.113,1.558,.073,0x25232a,M.GLASS)
 q.box(0,.466,0,w-.139,.922,d,chestnut,M.MAPLE)
 q.box(0,.947,.025,w,.073,d,black,M.STONE)
 for(let j=0;j<5;j++)q.box((j-2)*w*.193,.584,d*.5,w*.188,.623,.021,cocoa,M.MAPLE)
 q.box(0,3.243,.164,w-.074,.091,.391,iron,M.METAL)
 for(let j=-5;j<=5;j++){
  const f=q.sub(j*.182,.148,0,3.299)
  f.pole(0,0,0,.253,.043,j%2?wine:0x212621,M.GLAZE,.043,6)
  f.pole(0,0,.242,.092,.043,silver,M.CHROME,.019,7)
  f.pole(0,0,.331,.099,.019,wine,M.METAL,.02,7)
 }
}
function banquette(f,l,w,d){
 const a=0x44332e
 f.box(0,.163,0,w,.307,d-.065,black,M.MAPLE)
 rounded(f,.257,.201,w,d,.076,a,M.FABRIC,6)
 f.box(0,.758,-d*.393,w,1.044,.096,mocha,M.MAPLE)
 const n=Math.ceil(w/.29)
 for(let j=0;j<n;j++){
  const q=f.sub((j+.5-.5*n)*w/n,-d*.35)
  rounded(q,.383,.876,w/n-.008,.168,.062,a,M.FABRIC,5)
  if(l)q.ball(0,.927,.088,.015,brass,M.METAL,.017,.012,5)
 }
}
export function steakhouse(plan){
 const put=(...a)=>furnishing(plan,u,...a)
 function light(x,z,n=4,y=2.657){
  const f=u.q.sub(x,z)
  install(plan,f,lighting,[n,y,x*.16-z],1.103)
  lamp(plan,f,0,0,3.856,.76)
 }
 const tables=[]
 const dine=(x,z,a=0,w=1.381,guests=[],side=0)=>{
  tables.push([x,z,a,w,guests,side])
  install(plan,u.q.sub(x,z),fabric,[w,.734],.988)
 }
 // Three private rooms combine into Napa for larger events.
 const rooms=[[9.013,15.812,'YOUNTVILLE'],[15.812,23.242,'CALISTOGA'],[23.242,32.552,'RUTHERFORD']]
 for(const [i,[a,b,name]]of rooms.entries()){
  const x=(a+b)*.5,w=b-a
  put(a,-16.028,P,6.927,.174,endPanel)
  put(a+w*.24,-12.391,0,w*.443,.21,endPanel,name)
  put(b-.774,-12.391,0,1.497,.21,endPanel)
  for(const s of sides){
   let z=-16.061+s*1.543
   for(let j of sides)dine(x+(i===2?2.267:1.638)*j,z)
   light(x,z,3,2.862)
  }
  if(i!==0)put(x,-19.374,0,3.142,.674,consoleWall)
 }
 // Three covered stretches of the veranda follow the curving facade.
 put(14.013,.227,0,11.948,.236,endPanel,'VINEYARD')
 put(5.404,3.552,-P,5.579,.472,banquette)
 for(let j=0;j<3;j++)dine(6.41,1.829+j*1.787,-P,1.365,j===1?[28,27]:[],-1)
 for(let i=0;i<4;i++){
  for(let s of sides)dine(9.433+i*3.241,4.117+s*1.626,0,1.346,i===2&&s<0?[0,25,26]:[])
  light(9.448+i*3.216,4.17,3)
 }
 put(32.037,2.519,0,6.573,.214,endPanel,'SONOMA')
 for(let i=0;i<3;i++){
  dine(29.631+i*2.713,4.827,0,1.383,i===0?[37,0,31]:[])
  light(29.631+i*2.713,4.827,1)
 }
 // Leave the run through both entry doors clear between the bar
 // and the wine wall. The tables are set back from the open kitchen.
 put(16.346,-4.119,-P,6.535,.563,banquette)
 for(let i=0;i<3;i++)dine(17.151,-6.354+i*2.269,-P,1.398,i===2?[31,35,25,34]:[],-1)
 put(28.413,-3.373,0,8.391,.571,banquette)
 for(let j=0;j<3;j++)dine(25.751+j*2.706,-2.559,0,1.388,j===1?[25,28,0,35]:[],-1)
 for(const [x,z,a,guests]of [
  [20.166,-8.298,0,[22,29,37,35]],[20.166,-5.048,0,[]],[20.166,-1.922,0,[25,26,27]],
  [23.676,-9.078,P,[29,0,24]],[23.634,-5.57,P,[]],
  [26.928,-9.761,P,[]],[26.931,-5.518,P,[35,25,33,0]],
  [30.186,-9.822,0,[0,35,23,0]],
  [25.896,.723,0,[26,29,30]],[28.936,.765,0,[]],[32.102,.844,0,[31,0,27]]
 ]){
  dine(x,z,a,1.38,guests)
  light(x,z,1,2.757)
 }
 meals(plan,u,tables,{place:linenChair,dish:place,seatColor:beige,wood:ivory,surface:M.FABRIC})
 lamps(plan,u,[[2.229,-18.894,2.229,-2.105,5],[6.471,-19.273,6.471,-2.056,5],[10.921,-11.283,10.921,-1.676,4],[15.002,-11.118,14.993,-2.043,5],[18.121,-10.974,31.281,-10.929,4],[34.003,-9.237,34.203,5.398,5],[24.679,5.914,25.043,-3.014,3]],H-.009,.081,brass)
 visit(plan,u,[
  [34.753,-6.256,-1.442,44,0x2c2729],[29.472,-5.567,1.049,45,0x312a24],
  [22.032,-10.802,2.41,45,black],[14.227,4.288,-2.269,44,black],
  [27.161,4.781,-1.292,23,0x9b5847]
 ])
}
