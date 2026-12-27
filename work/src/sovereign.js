// 541 Emerson. An independent cocktail bar in the first bay of the
// Schmidt Building. Under the same ownership as 547, with no public
// access through the shared kitchen. Reference notes in emerson541.md.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint,rng,TAU} from './palette.js'
import {iron,paper,silver} from './millwork.js'
import {glazing,tablet} from './display.js'
import {sign,pic,textFit} from './atlas.js'
const brass=0xcfa76b,copper=0x9a632f,light=0xffd696,frost=0xf0e2b1,ornament=0xdcb778
const brown=0x2d180e,sable=0x4c2a1b,mahogany=0x734330,warm=0xa06947
const spruce=0x254034,deep=0x1d3027
const F=.162,X=9.179,Z=89.515,L=-1.836,R=1.809,back=-13.855
const frame=b=>new Frame(b,X,Z,pi/2)
export const inSovereign=(x,z)=>x>X+.62&&x<X-back&&z>Z+L&&z<Z+R
// Very small objects share the bottle rack orientation. Neck height,
// profile, foil and the stock on each board vary independently.
export function backbar(f,width,y,rows,l,seed){
 const random=rng(seed),labels=[0xf0eacd,0x30252c,0x681913,0x1d323e,0xa77c48,0xddcaae,0xa1b8aa,0x333332]
 const liquids=[0x947557,0x36452f,0x283c21,0x2e1913,0x603019,0x976222,0x92b7b4,0xc49d54,0x594b2e,0x9d431a,0x263e43]
 for(let j=0;j<rows;j++){
  let h=y+j*.406
  f.box(0,h-.023,.105,width,.046,.238,mahogany,M.PLANK)
  f.box(0,h-.009,.223,width,.009,.008,brass,17)
  if(!l)continue
  f.box(0,h-.043,.174,width*.947,.009,.011,0xffc373,M.GLOW)
  for(let x=-width/2+.078;x<width/2-.068;x+=.131){
   let tall=random()>.433,a=tall?.212:.155,wide=random.b(.034,.053),neck=random.b(.05,.102),col=random.pick(liquids)
   let q=f.sub(x+random.b(-.012,.012),random.b(.087,.164)),name=random.pick(labels),lid=random.pick(labels)
   q.pole(0,0,h,a,wide,col,M.METAL,wide,7)
   q.pole(0,0,h+a,.041,wide,col,M.METAL,.018,7)
   q.pole(0,0,h+a+.04,neck,.018,col,M.METAL,.016,6)
   if(l<2)continue
   q.pole(0,0,h+a+.027+neck,.035,.021,lid,M.METAL,.022,6)
   q.pole(0,0,h+a*.217,a*.619,wide+.001,name,M.FABRIC,wide+.001,7)
   q.front(0,h+a*.596,wide+.004,wide*1.47,.012,lid)
   q.front(0,h+a*.414,wide+.004,wide*1.05,.004,lid)
  }
 }
}
export function highSeat(f,l,high=true){
 const h=high?.765:.458
 f.box(0,h-.044,0,.439,.069,.442,brown,M.PLANK)
 f.box(0,h+.017,0,.427,.069,.428,0x41261b,M.FABRIC)
 for(let s of [-1,1]){
  f.beam([s*.189,0,-.198],[s*.189,h+.438,-.242],.038,.041,sable,M.PLANK)
  f.beam([s*.186,0,.203],[s*.186,h-.06,.181],.038,.041,sable,M.PLANK)
  if(l)f.box(s*.19,h*.344,0,.027,.036,.412,sable,12)
 }
 for(let i=0;i<3;i++)f.box(0,h+.164+i*.111,-.228-i*.004,.392,.082,.034,sable,M.PLANK)
 f.box(0,h*.355,.192,.39,.037,.037,brass,M.METAL)
}
function pendant(f,r,l){
 // A pair of concentric bronze hoops suspended on fine stays.
 f.pole(0,0,2.651,.968,.022,brass,M.METAL)
 f.pole(0,0,3.581,.039,.176,brass,M.METAL)
 for(let k=0;k<2;k++){
  let rad=r*(k?.662:1),n=k?12:18,y=k?2.461:2.841
  const xyz=(u,Y)=>[rad*cos(u*TAU/n),Y,rad*sin(u*TAU/n)]
  for(let i=0;i<n;i++){
   let [x,,z]=xyz(i,y)
   f.beam(xyz(i,y),xyz(i+1,y),.062,.033,copper,M.METAL)
   if(i%(k?4:6)===0)f.pipe([x,y,z],[0,3.531,0],.011,brass,M.METAL)
   f.pole(x,z,y+.012,.046,.03,brass,17,.042,7)
   f.pole(x,z,y+.046,.109,.018,frost,M.FABRIC,.018,6)
   if(l)f.ball(x,y+.187,z,.024,light,M.GLOW,.051,.025,6)
  }
 }
}
// The right-hand arm, looking through the door, returns across the
// front. Leave the whole flagstone strip on the left open to visitors.
const outline=q=>q.sub(1.803,-7.226,pi/2)
function seating(f,chair){
 for(let i=0;i<11;i++)chair(f.sub(-.336,-3.904-i*.681,-pi/2),i)
 for(let i=0;i<3;i++)chair(f.sub(.395+i*.511,-2.941,pi),11+i)
}
export function sovereignGuests(dine,stand){
 const f=frame(null)
 seating(f,(q,i)=>{if([0,2,3,6,7,9,13].includes(i))dine(q.sub(0,0,.041*((i%3)-1),F+.306),[21,29,31,25,32,30,26][i%7])})
 // Bar staff remain inside the counter.
 stand(f.sub(1.021,-5.852,pi,F),23)
 stand(f.sub(1.02,-8.695,pi-.14,F),33)
}
export function schmidtWalls(g){
 const f=frame(null)
 g.rect(f,L,-8.954,.176,17.908)
 g.rect(f,7.524,-8.991,11.59,18.016,.098)
 g.rect(f,1.369,-15.753,6.401,4.178,.085)
 for(let s of [-1,1])g.rect(f,s*1.183,-.453,1.211,.939,.037)
 g.rect(f,.465,-1.325,.179,1.063,.045)
 g.rect(f,.888,-7.193,1.916,7.651,.036)
 g.rect(f,-1.702,-7.172,.304,9.578,.031)
 g.rect(f,-1.568,-12.389,.526,1.693,.044)
 g.rect(f,-.369,-13.213,1.51,.852,.041)
 g.rect(f,1.521,-12.474,.563,2.451,.041)
 seating(f,(q,i)=>g.rect(q,0,0,.474,.513,.032))
 // The kitchen return closes the slot between the front and back roofs.
 g.poly([27.09,100.265,29.991,100.265,29.991,102.805,27.09,102.805],.062)
 for(let x of [-3.531,1.17,7.226])g.post(f,x+5.691,.433,.189)
}
// Hinges move as rigid groups. Doors and their push plates are given
// one hinge position in the vertex stream, in world coordinates.
export function singleHinge(v,start,dx){
 const h=v.sub(dx,0)
 for(let i=start;i<v.b.vi;i++){
  v.b.v[i*5+3]=-Math.sign(dx)*(4096+h.x)
  v.b.v[i*5+4]=4096+h.z
 }
}
function front(q,l){
 const w=3.487,c=0x201d1c,b=2.505
 for(let s of [-1,1]){
  const v=q.sub(1.133*s,-.166)
  v.box(0,.382,0,1.216,.511,.162,deep,12)
  glazing(v,0,1.177,.63,3.725,1,c,l,0,b,.079,.33)
  v.box(0,1.489,0,1.132,.022,.051,brass,M.METAL)
  v.box(0,.406,.071,1.117,.367,.027,brass,17)
  v.box(0,.406,.088,1.082,.329,.027,spruce,12)
  // Glazed returns to the recessed entrance.
  const side=q.sub(.583*s,-.504,s*pi/2)
  glazing(side,0,.68,.397,3.621,1,c,l,0,b,.048,.325)
  side.box(0,.298,0,.663,.43,.133,deep,12)
 }
 q.box(0,.082,-.514,1.26,.155,.963,0xc6b7a7,M.HERRINGBONE)
 const v=q.sub(0,-.831)
 glazing(v,0,1.143,b,3.681,2,c,l,0,0,.049,.453)
 v.box(0,.163,0,1.103,.023,.214,brass,17)
 sign(v,0,2.724,.064,.507,.185,'541',paper,'Fraunces',547,7)
 const start=v.b.vi
 glazing(v,0,1.067,.209,b-.087,1,c,l,0,0,.065,.45)
 v.box(0,.353,.013,1.075,.339,.106,deep,12)
 v.pole(-.387,.148,.973,.571,.021,brass,19)
 for(let y of [1.027,1.486])v.pipe([-.387,y,.032],[-.387,y,.147],.018,brass,19)
 v.box(.277,2.332,-.087,.39,.085,.072,brown,17)
 singleHinge(v,start,.536)
 for(let s of [-1,1]){
  const u=q.sub(s*1.131,-.109)
  sign(u,0,1.816,0,1.089,.198,'SOVEREIGN',ornament,'Serif',412,10,false,true)
  sign(u,0,1.666,0,.71,.063,'C O C K T A I L   B A R',frost,'Sans',446,1)
  u.front(0,1.733,0,.711,.006,ornament,17)
 }
 q.box(0,3.845,-.072,w+.133,.496,.289,0xe2c5aa,M.STUCCO)
 q.box(0,3.653,-.445,w,.146,.953,sable,M.PLANK)
}

const menu=()=>pic('sovereign list',149,197,(p,w,h)=>{
 p.fillStyle='#f6f0da';p.fillRect(0,0,w,h)
 textFit(p,'SOVEREIGN',w*.5,19,128,13,'Serif',539,'#38261d',11)
 p.fillStyle='#b18b50';p.fillRect(17,31,w-34,1)
 let random=rng(541)
 for(let i=0;i<12;i++){
  let y=41+12*i
  p.fillStyle='#433021';p.fillRect(16,y,random.b(38,64),2);p.fillRect(w-24,y,8,2)
  p.fillStyle='#9b8672';p.fillRect(16,y+4,random.b(72,91),2)
 }
})
function pennant(f,x,z){
 // Art deco screen panels surround the staff doorway. Deep walnut
 // against the shade of green seen in the December 2026 room photos.
 f=f.sub(x,z)
 f.box(0,2.28,0,.506,1.53,.085,brown,12)
 for(let s of [-1,1]){
  f.box(s*.226,2.28,.047,.018,1.507,.022,ornament,17)
  f.beam([s*.241,3.019,0],[0,3.129,0],.063,.074,mahogany,12)
 }
 for(let j=0;j<9;j++)for(let s of [-1,1]){
  const h=1.589+.163*j
  f.beam([s*.209,h,.046],[0,h+.151,.046],.015,.018,warm,17)
  f.beam([s*.209,h+.15,.046],[0,h,.046],.012,.021,brass,17)
 }
}
function ledges(f,l){
 let q=outline(f)
 // The two ends flank a deep gap for staff. Downlights under the
 // shelves pick out the bottles and stainless steel well.
 q.box(0,2.909,.072,12.621,.336,.137,mahogany,12)
 q.box(0,2.72,.079,12.621,.043,.158,brown,12)
 for(let x of [-5.63,-2.345,1.849,5.49]){
  q.box(x,1.467,.04,.133,2.709,.086,mahogany,12)
  q.box(x,3.288,.043,.136,.456,.088,mahogany,12)
  q.beam([x,3.327,.115],[x,3.59,.449],.076,.089,warm,12)
 }
 backbar(q.sub(-.249,0),3.716,1.295,3,l,541)
 q.box(-.257,.696,.268,4.089,1.047,.535,iron,17)
 q.box(-.257,1.201,.28,4.119,.039,.583,silver,17)
 for(let i=0;i<5;i++){
  let x=-1.854+i*.803
  q.box(x,.75,.542,.729,.787,.054,0x434443,17)
  q.front(x,.713,.571,.658,.511,0x506462,16)
  q.box(x,1.074,.59,.47,.052,.051,silver,19)
 }
 for(let s of [-1,1]){
  const x=-.248+s*2.529
  q.box(x,1.173,.23,.929,2.024,.515,brown,12)
  q.front(x,1.347,.497,.853,1.59,0x314444,16)
  q.box(x,2.143,.489,.902,.027,.03,0xbd6053,M.GLOW)
  if(l)for(let j=0;j<3;j++)q.front(x,1.115+j*.334,.502,.836,.011,silver,19)
 }
 const d=f.sub(-1.778,-7.158,-pi/2)
 d.box(0,2.011,.066,9.326,1.532,.141,brown,12)
 for(let j=0;j<5;j++){
  let x=(j-2)*1.812
  d.front(x,2.018,.148,1.726,1.424,0x9aab9e,M.GLASS)
  for(let s of [-1,1])d.box(x+s*.878,2.01,.163,.014,1.493,.036,brass,17)
 }
 d.box(0,1.227,.136,9.517,.074,.264,mahogany,12)
 d.box(0,2.875,.097,9.524,.208,.193,mahogany,12)
 d.box(0,.583,.051,10.082,.883,.106,sable,12)
 for(let k=-8;k<=8;k++)d.box(k*.583,.578,.12,.062,.751,.038,warm,12)
}
function bartop(f,l){
 let q=f.sub(.316,-7.161,pi/2)
 q.box(0,.702,0,7.418,1.074,.527,brown,M.PLANK)
 q.box(0,1.239,0,7.548,.081,.761,mahogany,M.PLANK)
 q.box(0,1.224,.394,7.549,.014,.013,brass,17)
 q.box(0,1.114,.267,7.361,.074,.041,warm,12)
 for(let i=0;i<8;i++){
  let p=q.sub((i-3.5)*.908,.263)
  p.box(0,.766,.012,.84,.488,.053,sable,12)
  p.box(0,.763,.035,.775,.411,.023,brown,12)
  p.pole(0,.422,F,.279,.021,brass,17)
  if(!l)continue
  p.front(0,1.009,.039,.828,.017,warm)
  if(i%3!==1){
   p.pole(0,.052,1.281,.012,.048,ornament,17)
   p.pole(0,.052,1.291,.046,.033,frost,M.METAL)
   p.pole(0,.052,1.34,.03,.027,light,M.GLOW)
   p.pole(.212,.187,1.273,.086,.039,0x946541,M.METAL,.043)
   p.pole(.212,.187,1.356,.018,.042,0xe1e6d6,M.CHROME,.043)
  }
  p.flat(-.214,1.282,.206,.165,.225,paper,M.SIGN,menu())
 }
 q.pipe([-3.548,.427,.421],[3.548,.427,.421],.027,brass,M.METAL)
 f.box(1.192,.694,-3.72,1.199,1.064,.555,brown,M.PLANK)
 f.box(1.229,1.239,-3.764,1.191,.081,.801,mahogany,M.PLANK)
 f.box(1.229,1.224,-3.368,1.194,.016,.025,brass,17)
 tablet(f.sub(.862,-3.817,pi),0,0,1.28,l)
 for(let j=0;j<5;j++){
  let hue=[0x272eb1,0x2b8b72,0x7aac34,0x203bad,0x8d1949][j]
  let x=1.112+.119*j
  f.pole(x,-3.748,1.273,.23,.039,hue,17,.041,7)
  f.pole(x,-3.748,1.493,.065,.019,hue,17,.018,6)
  f.pole(x,-3.748,1.554,.026,.021,silver,19,.021,6)
 }
 seating(f,q=>highSeat(q.sub(0,0,0,F),l))
}
export function sovereign(b,l){
 const f=frame(b)
 f.box(0,.082,back/2,3.647,.159,-back,0x957458,M.PLANK)
 f.box(0,3.689,back/2,3.646,.181,-back,mahogany,12)
 f.box(0,1.867,back,3.647,3.732,.194,spruce,M.STUCCO)
 for(let x of [L,R])f.box(x,1.939,back/2,.156,3.913,-back,spruce,M.STUCCO)
 front(f,l)
 if(!l)return
 for(let i=0;i<9;i++){
  const z=-.734-i*1.522
  f.box(0,3.525,z,3.613,.136,.111,brown,12)
  for(let x of [-.867,.867]){
   const q=f.sub(x,z-.736)
   q.box(0,3.492,.002,.139,.149,1.54,sable,12)
   q.box(0,3.438,-.026,.173,.038,1.539,warm,12)
   q.pole(-x*.511,0,3.583,.021,.083,0xffdda5,M.GLOW,.082,9)
  }
  if(l===2)for(let j=0;j<3;j++){
   let x=1.713*(j-1)*.754
   f.box(x,3.58,z-.749,1.093,.023,1.282,0x5d3928,12)
  }
 }
 // Plank ends break up the long expanse of floor.
 for(let j=-7;j<=7;j++){
  for(let i=0;i<7;i++){
   let z=-1.096-i*2.029+.479*(j%2)
   if(z<back+1||z>-1)continue
   f.flat(j*.222,.163,z,.221,2.026,tint(0x825d45,1+.117*sin(i+j*5)),M.PLANK)
  }
 }
 pendant(f.sub(-.141,-5.62),.828,l)
 pendant(f.sub(-.141,-9.441),.79,l)
 ledges(f,l)
 bartop(f,l)
 const q=f.sub(-1.167,back+.104)
 q.box(0,1.32,0,1.027,2.316,.145,brown,12)
 q.box(0,1.309,.076,.948,2.249,.079,deep,12)
 q.box(.346,1.161,.153,.137,.034,.061,brass,17)
 sign(q,0,1.782,.125,.471,.072,'STAFF ONLY',frost,'Serif',541,3)
 for(let j=-1;j<=1;j++)pennant(f,.501+j*.522,back+.116)
 f.box(-.283,.574,-13.138,1.273,.819,.641,sable,12)
 f.box(-.283,1.003,-13.138,1.346,.079,.692,warm,12)
 for(let j=0;j<3;j++)f.pole(j*.111,-13.154,1.042,.079,.039,brass,17)
 for(let s of [-1,1]){
  let v=f.sub(1.532*s,-12.46,s*pi/2)
  v.box(0,.647,0,1.739,.932,.382,sable,12)
  v.box(0,1.147,0,1.761,.083,.426,warm,12)
  if(l===2)for(let j=0;j<5;j++)v.front((j-2)*.318,.677,.203,.297,.695,mahogany,12)
 }
}
