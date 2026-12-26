// The low restaurant row running from Birge Clark's store to Florence.
// Bevri opens directly onto the sidewalk beneath the bowed wood transom.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,tint,M} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {silver,iron,paper,bronze,course,shell,archBand} from './millwork.js'
import {counter,tablet} from './display.js'
import {terrace,diningTable,diningSeat} from './terrace.js'
import {khazana} from './khazana.js'
const L=225.773,R=248.522,W=7.617,C=W/2,D=30.461,H=6.518
const earth=0xc29c7e,sand=0xe0c4a6,sage=0xc6b67e,wood=0x8a442c,black=0x232020
const brick=0x9f4a27,claret=0x8a2824,smoke=0x514945,blackberry=0x3c1722,peach=0xe59852
const oldgold=0xba8743,plaster=0xecdec0,olives=0x576a32,leaf=0x78ab3b,lime=0xb0c944
const ochre=0xd19e4d,walnut=0x68312b,light=0xffcc7e,grape=0x415139,ink=0x252634
export const georgian=(b,y=0)=>new Frame(b,L,-11.43,0,y)
const rug=()=>pic('Bevri kilim',268,325,(g,w,h)=>{
 g.fillStyle='#131c2e';g.fillRect(0,0,w,h)
 const colors=['#c59e62','#e8d5a9','#9c6638','#af7841','#4c6274']
 function ornament(x,y,r,step){
  g.save();g.translate(x,y)
  for(let j=0;j<8;j++){
   g.rotate(pi*.25)
   for(let k=0;k<4;k++){
    g.fillStyle=colors[(k+step)%colors.length]
    g.beginPath();g.ellipse(0,.615*r,(.176-k*.031)*r,(.32-k*.054)*r,0,0,TAU);g.fill()
   }
   for(let k=0;k<5;k++){
    let a=.39,rho=k/7*r+.26*r
    g.beginPath();g.arc(sin(a)*rho,cos(a)*rho,.049*r,0,TAU)
    g.fillStyle=colors[(step+k)%colors.length];g.fill()
   }
  }
  g.fillStyle='#a26839';g.beginPath();g.arc(0,0,.229*r,0,TAU);g.fill()
  g.restore()
 }
 for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)ornament(134+i*104,162.5+j*74,33,3)
 for(let x of [82,186])for(let k=0;k<4;k++)ornament(x,55+k*72,14,1)
 for(let i=0;i<3;i++){let a=4+i*5;g.strokeStyle=colors[i];g.lineWidth=3;g.strokeRect(a,a,w-a*2,h-a*2)}
})
const badge=()=>pic('Bevri wood lettering',334,204,(g,w,h)=>{
 textFit(g,'B',64,90,132,174,'Script',400)
 textFit(g,'evri',214,131,227,104,'Script',400,'#fff',-4)
})
function sconce(p,l){
 p.box(0,0,0,.112,.361,.132,black,M.METAL)
 for(let i=0;i<9;i++){
  const at=t=>[0,.153+.143*sin(t*pi/8),.138-.127*cos(t*pi/8)]
  p.beam(at(i),at(i+1),.022,.024,iron,M.METAL)
 }
 p.pole(0,.291,-.213,.264,.094,light,M.GLOW,.152,6)
 p.pole(0,.291,.049,.108,.184,black,M.METAL,.043,6)
 p.pole(0,.291,-.272,.062,.029,black,M.METAL,.118,6)
 p.pole(0,.291,-.368,.099,.012,iron,M.METAL,.029,6)
 if(l)for(let i=0;i<6;i++){
  let a=i*pi/3
  p.beam([.095*cos(a),-.233,.291+.095*sin(a)],[.152*cos(a),.061,.291+.152*sin(a)],.014,.014,iron,M.METAL)
 }
}
function face(f,l){
 let a=1.067,b=W-a,y=3.912,r=(b-a)*.5
 let z=-.234
 for(let s of [-1,1]){
  let x=C+(W-a)*.5*s
  f.box(x,H*.5,-.147,a,H,.294,earth,M.STUCCO)
  f.box(x,.453,-.123,a,.904,.329,0xb1a99a,M.STONE)
  f.box(x,.922,-.119,a+.01,.036,.339,0x968878,M.STONE)
  if(l)f.box(x+s*.334,3.137,.007,.016,4.402,.016,0xb38b70,M.STONE)
  sconce(f.sub(x-s*.046,0,0,3.277),l)
 }
 // Segmented stain-glass clerestory. The underside is open below the
 // track for the folding front. The timber chords follow the same curve.
 const top=t=>y+.296*(1-t*t)
 for(let j=0;j<10;j++){
  let u=j*.2-1,v=u+.2
  let x=C+u*r,X=C+v*r,h=top(u),k=top(v)
  const p=f.p(x,h,0),q=f.p(X,k,0)
  f.b.quad(p,q,f.p(X,H,0),f.p(x,H,0),earth,M.STUCCO)
  f.b.quad(p,f.p(x,h,z),f.p(X,k,z),q,sand,M.STUCCO)
  f.b.quad(f.p(x,3.297,z),f.p(X,3.297,z),f.p(X,k,z),f.p(x,h,z),0x920000,78,[0,0,1])
  f.beam([x,h-.083,z],[X,k-.083,z],.132,.193,wood,M.PLANK)
  f.box(x,(3.302+h)/2,z,.088,h-3.302,.143,wood,M.PLANK)
 }
 archBand(f,C,y,.057,2*r,.296,.095,sand,M.STONE,l)
 for(let x of [a,b])f.box(x,2.153,z,.151,3.792,.249,walnut,M.PLANK)
 f.box(C,3.249,z,2*r,.154,.318,wood,M.PLANK)
 f.box(C,3.156,-.12,2*r,.091,.384,black,M.METAL)
 for(let j=0;j<4;j++)f.box(C,3.079,.047-.135*j,2*r,.031,.131,0x887e68,M.METAL)
 course(f,C,6.101,-.017,W,sand,[[-.113,.239,.149],[.011,.073,.228],[.279,.449,.392],[.467,.079,.467],[.518,.042,.513]],M.STONE)
 f.box(C,6.658,.069,W,.081,.904,0xc99764,M.STONE)
 let n=badge()
 for(let j=0;j<(l===2?8:1);j++)f.front(C,5.129,.04+.022*j,2.351,1.511,j<7&&l===2?0x475627:leaf,M.SIGN,n)
 let leafsign=f.sub(C+.751,.187,0,5.504)
 leafsign.b.quad(leafsign.p(-.216,0,0),leafsign.p(0,-.178,0),leafsign.p(.212,0,0),leafsign.p(0,.176,0),lime,M.STONE)
 leafsign.disk(0,0,.007,.119,.127,paper,M.STONE,15)
 leafsign.disk(0,0,.011,.056,.072,peach,M.STONE,14)
 sign(f,W-.476,2.552,.013,.326,.204,'335',bronze,'Fraunces',723,2)
 // Low wall and the thin iron loops between inside and street.
 let m=2.986,w=b-m
 f.box((m+b)*.5,.528,-.103,w,.826,.324,0xb3afa3,M.STONE)
 f.box((m+b)*.5,.948,-.086,w,.038,.327,smoke,M.STONE)
 for(let y of [.981,1.17])f.box((m+b)/2,y,-.021,w,.027,.047,iron,M.METAL)
 if(l===2)for(let k=0;k<27;k++){
  let x=m+(k+.46)*w/27
  f.beam([x-.061,.984,-.018],[x,1.158,-.018],.015,.014,iron,M.METAL)
  f.beam([x+.061,.984,-.018],[x,1.158,-.018],.015,.014,iron,M.METAL)
 }
 let menu=pic('335 menu',152,106,(g,w,h)=>{
  g.fillStyle='#29282a';g.fillRect(0,0,w,h)
  textFit(g,'Bevri',76,17,64,23,'Script',400,'#dab772')
  for(let s of [-1,1])for(let k=0;k<9;k++)g.fillRect(43+s*36,34+k*7,58-11*(k%3),2)
 })
 f.box(.528,1.605,.043,.919,.673,.135,wood,M.PLANK)
 f.front(.528,1.606,.116,.831,.586,paper,M.SIGN,menu)
 counter(f.sub(2.677,-.242),.603,1.219,.564,0xad5b36,cedar)
 tablet(f,2.719,-.25,1.225,l)
}
const cedar=0x713b24


function bottle(f,c,k){
 f.pole(0,0,0,.196,.044,c,M.MATTE,.045,8)
 f.pole(0,0,.196,.041,.045,c,M.MATTE,.019,8)
 f.pole(0,0,.237,.082,.019,c,M.MATTE,.018,7)
 f.pole(0,0,.311,.043,.022,k%2?oldgold:claret,M.METAL)
 f.pole(0,0,.067,.093,.046,k%3===2?ochre:plaster,M.STONE,.046,8)
}
function salon(f,l){
 let h=4.885,d=17.501
 f.box(C,.092,-d/2,W,.131,d,smoke,M.SLATE)
 f.box(C,h,-d/2,W,.161,d,0xeee2c7,M.STUCCO)
 for(let x of [.121,W-.12])f.box(x,h/2,-d/2,.241,h,d,sage,M.STUCCO)
 f.box(C,2.481,-d,W,4.875,.133,0x897053,M.STUCCO)
 for(let i=0;i<8;i++){
  f.box(C,4.636,-1.111-i*2.108,W-.201,.334,.262,walnut,M.PLANK)
  if(l)for(let x of [1.464,3.558,5.977])f.pole(x,-1.639-i*2.109,4.753,.093,.076,ecru,M.GLOW)
 }
 const bar=f.sub(5.879,-7.497)
 counter(bar,2.637,1.166,.813,walnut,paper)
 counter(bar.sub(-.968,-1.981,pi/2),3.173,1.166,.69,0x762f2d,paper)
 for(let i=0;i<2;i++){
  const t=bar.sub(-.841+i*1.507,0)
  t.pole(0,0,2.731,2.035,.023,walnut,M.METAL)
  t.pole(0,0,2.44,.323,.166,oldgold,M.METAL,.084,12)
  t.pole(0,0,2.424,.036,.148,light,M.GLOW,.149,12)
  t.pole(0,.916,.163,.733,.041,black,M.METAL)
  t.pole(0,.916,.856,.078,.229,iron,M.MATTE,.228,11)
 }
 let g=f.sub(5.79,-10.67)
 counter(g,2.843,1.167,.633,wood,plaster)
 // Diamond wine storage. X braces, bottles above, ceramic vessels over
 // the kitchen opening and the large woven wall hanging by the bar.
 g.box(0,2.347,-.123,2.822,1.323,.221,walnut,M.PLANK)
 g.box(0,2.336,.013,2.731,1.214,.127,coal,M.STUCCO)
 for(let i=0;i<=4;i++){
  let u=-1.361+.684*i
  g.box(u,2.337,.193,.037,1.221,.272,cedar,M.PLANK)
  if(i===4)break
  for(let d of [0,1]){
   let y=1.761+d*.589
   for(let s of [-1,1])g.beam([u+.34+s*.328,y,.19],[u+.34-s*.328,y+.58,.19],.041,.205,wood,M.PLANK)
   if(l)for(let k=0;k<4;k++){
    g.disk(u+.132+.137*k,y+.057,.319,.053,.053,grape,M.MATTE,8)
    g.disk(u+.132+.137*k,y+.057,.326,.017,.017,oldgold,M.STONE,7)
   }
  }
 }
 if(l)for(let k=0;k<15;k++)bottle(g.sub(-1.164+.164*k,0,0,3.009),k%2?grape:blackberry,k)
 const kilim=rug()
 for(let z of [-3.148,-8.492]){
  f.sub(W-.276,z,pi/2).front(0,2.517,.01,2.429,2.97,paper,M.SIGN,kilim)
 }
 // The second timber door opens from the front dining room to the bar.
 for(let x of [.407,3.427,W-.415])f.box(x,1.865,-4.977,.209,3.505,.148,wood,M.PLANK)
 f.box(C,3.652,-4.971,W,.416,.218,wood,M.PLANK)
 f.box(C,4.278,-4.964,W,1.091,.227,sage,M.STUCCO)
 f.box(2.126,3.015,-11.046,4.047,3.208,.543,0xb49256,M.STUCCO)
 f.box(2.108,.656,-10.941,4.015,1.253,.781,0xb29d74,M.STONE)
 f.box(2.253,1.283,-10.842,3.758,.091,1.051,silver,M.METAL)
 f.box(1.970,1.822,-10.488,3.308,.981,.131,iron,M.METAL)
 f.box(1.975,2.29,-10.331,3.342,.041,.186,paper,M.GLOW)
 f.box(2.012,3.179,-10.656,3.811,.085,.614,pale,M.STONE)
 if(l){
  for(let k=0;k<11;k++){
   let x=.538+.304*k,y=3.232,c=[oldgold,wood,grape,brick,smoke][k%5]
   f.pole(x,-10.631,y,.12,.058,c,M.STONE,.099,9)
   f.pole(x,-10.631,y+.12,.089,.099,c,M.STONE,.032,9)
   f.pole(x,-10.631,y+.209,.069+.067*cos(k),.032,c,M.STONE,.037,9)
  }
  let v=f.sub(3.981,-10.046)
  v.box(0,2.26,0,.941,1.711,1.146,sand,M.STONE)
  v.disk(0,1.902,.587,.409,.403,coal,M.STONE,18)
  v.box(0,1.746,.589,.807,.327,.047,coal,M.STONE)
  v.box(0,1.598,.623,.772,.048,.27,brick,M.GLOW)
  for(let i=0;i<4;i++){
   let u=f.sub(1.01+1.431*i,-4.481)
   u.pole(0,0,2.589,.663,.012,bronze,M.METAL)
   u.pole(0,0,2.484,.168,.103,peach,M.METAL,.069)
   u.pole(0,0,2.462,.022,.09,light,M.GLOW)
  }
 }
}
const coal=0x282424,pale=0xbd8f63,ecru=0xffe1ae
export function tables335(b,table,seat){
 const g=georgian(b,.16)
 for(let [i,[x,z]]of [[3.86,-1.122],[5.873,-1.138],[3.986,-3.261],[5.839,-3.273],[1.288,-6.219],[1.288,-8.308]].entries()){
  let v=g.sub(x,z,i<4?0:pi/2)
  table?.(v,i)
  for(let d of [-1,1])seat?.(v.sub(d*.551,0,d*pi/2),i,d)
 }
}
export function florenceCorner(b,r,l){
 let q=georgian(b),rec=r.slice()
 rec[4]=[L,-11.43,R,-11.43,R,-11.43-D,L,-11.43-D]
 shell(b,rec,l,sand,M.STUCCO,'NE')
 face(q,l)
 salon(q,l)
 wineRoom(q,l)
 tables335(b,(v,i)=>diningTable(v,l,i,false,true),v=>diningSeat(v,l))
 terrace(b,l)
 khazana(q.sub(W,0),l)
}


// Ceramic wine jars on the millwork and a parallel rack under the print.
// The broad shoulder and conical base of the qvevri are modeled as thrown
// profiles. Keep this private-side decoration within the case perimeter.
function clay(f,v,l){
 const h=[0,.041,.135,.207,.235,.248,.269]
 const r=[.057,.073,.117,.089,.041,.038,.051]
 for(let i=0;i<6;i++)f.pole(0,0,h[i],h[i+1]-h[i],r[i],tint(v,1.012+.059*cos(2*i)),M.MATTE,r[i+1],14)
 f.pole(0,0,.268,.008,.037,black,M.MATTE,.031,14)
 if(!l)return
 for(let y of [.152,.161])f.pole(0,0,y,.006,.112,ochre,M.MATTE,.111,14)
 f.pipe([.088,.174,0],[.147,.212,0],.018,v,M.MATTE)
 f.pipe([.147,.212,0],[.039,.223,0],.018,v,M.MATTE)
}
function wineRoom(f,l){
 // Oak sideboard and ceramic display
 const p=f.sub(.391,-7.355,-pi/2)
 p.box(0,.575,-.06,3.698,.847,.351,wood,M.PLANK)
 p.box(0,1.024,-.027,3.763,.061,.358,sage,M.STONE)
 for(let x of [-1.724,-.547,.547,1.728])p.box(x,.611,.116,.037,.713,.022,cedar,M.PLANK)
 let icon=pic('335 marani',186,291,(d,w,h)=>{
  d.fillStyle='#dfc593';d.fillRect(0,0,w,h)
  d.fillStyle='#803321';d.fillRect(9,9,w-18,h-18)
  for(let j=0;j<2;j++){
   d.save()
   d.translate(w/2,149)
   d.scale(j?-1:1,1)
   d.lineWidth=4;d.strokeStyle='#e9c98b'
   d.beginPath()
   d.moveTo(61,64);d.bezierCurveTo(20,79,52,-19,45,-26)
   d.bezierCurveTo(44,-40,15,-15,46,3)
   d.bezierCurveTo(83,20,59,-48,8,-44)
   d.stroke()
   for(let i=0;i<6;i++){
    d.save()
    d.translate(51+9*sin(i*1.51),44-i*16);d.rotate(i+1.134)
    d.fillStyle='#e8c085';d.beginPath();d.ellipse(0,0,5,10,0,0,TAU);d.fill()
    d.restore()
   }
   d.restore()
  }
  for(let j=0;j<5;j++)for(let k=0;k<5-j;k++){
   d.beginPath();d.arc(93+(k-(4-j)/2)*13,131+j*14,5,0,TAU)
   d.fillStyle=j%3===2?'#a68853':'#e4c698';d.fill()
  }
  textFit(d,'GEORGIAN',93,46,136,24,'Fraunces',615,'#efd5a5',3)
  textFit(d,'WINE',93,76,136,30,'Fraunces',615,'#efd5a5',3)
  textFit(d,'Bevri',93,243,107,41,'Script',400,'#efd5a5')
 })
 p.box(0,2.249,-.119,.97,1.456,.078,walnut,M.PLANK)
 p.front(0,2.252,-.071,.913,1.394,paper,M.SIGN,icon)
 if(!l)return
 for(let j=0;j<=6;j++){
  let x=-1.54+.495*j
  if(j%3===0)clay(p.sub(x,-.027,.449*sin(j),1.056),[0x7b351e,0xca7441,0xb18654][j/3],l)
  else{
   let n=[2,5].includes(j)?7:5
   for(let k=0;k<n;k++)p.pole(x,-.032,1.069+k*.021,.017,.094,ecru,M.STONE,.115,14)
  }
 }
 // Replicate a few loose bottles and stems at both ends of the counter.
 for(let j=0;j<3;j++)bottle(f.sub(4.818+.137*j,-7.682,0,1.17),j%2?blackberry:grape,j)
 for(let j=0;j<3;j++){
  let q=f.sub(6.547+.168*j,-7.473,0,1.17)
  q.pole(0,0,.005,.013,.049,silver,M.CHROME,.046,8)
  q.pole(0,0,.013,.094,.01,peach,M.CHROME,.01,7)
  q.pole(0,0,.107,.073,.014,0x551820,M.CHROME,.055,10)
  q.pole(0,0,.18,.043,.057,0xb69265,M.CHROME,.053,10)
 }
 const cellar=f.sub(.304,-2.878,-pi/2)
 cellar.box(0,1.986,0,1.491,1.747,.067,walnut,M.PLANK)
 cellar.front(0,1.982,.049,1.423,1.663,paper,M.SIGN,rug())
 // Glass-fronted cabinet at the kitchen pass
 for(let j=0;j<4;j++){
  let g=f.sub(.935+j*.731,-10.319)
  g.box(0,1.927,-.178,.721,.761,.054,0x504233,M.METAL)
  g.box(0,1.491,-.053,.724,.039,.245,bronze,M.METAL)
  for(let i=0;i<4;i++)bottle(g.sub(-.237+i*.159,-.014,0,1.519),[grape,blackberry,oak,grape][i],i)
 }
}
const oak=0xab7235

