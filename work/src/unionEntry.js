// University end of the room. Low furniture by the folding glass,
// three suspended boards on one wall and planted shelves opposite.
import {pi,TAU,cos,sin,rng,M,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {menuCard} from './unionCard.js'
import {iron,bronze,silver,paper} from './millwork.js'
import {sconce,trough,leaf,trail,formwork} from './unionCraft.js'
import {bouquet} from './unionFlowers.js'
import {archLine,settings} from './unionTables.js'

const oak=0x804d32,maple=0x97664c,stem=0x667338,coal=0x29262a
const pearl=0xf4efe1,tile=0xeae5d9,red=0x490f1a
const boards=[
 ['LOCAL UNION','Working with','Farms & Ranches','to create great','FOOD & DRINK'],
 ['LIFE','IS SO','endlessly','Delicious','✳'],
 ['If you love','GOOD FOOD','support your','LOCAL','farmers'],
 ['Please','WAIT','TO BE','Seated','']
]
function writing(id){
 return pic('271 handboard '+id,384,534,(c,w,h)=>{
  const R=rng(id+4735)
  c.fillStyle='#1c242a';c.fillRect(0,0,w,h)
  c.strokeStyle='#bbb6a417';c.lineWidth=3
  for(let j=0;j<147;j++){
   const x=R()*w,y=R()*h
   c.beginPath();c.moveTo(x,y);c.lineTo(x+R.b(14,91),y+R.b(-15,21));c.stroke()
  }
  const colour='#fffcfb'
  const blit=(j,y,H,W=321)=>{
   const label=boards[id][j]
   if(!label||label==='✳')return
   const script=/[a-z]/.test(label)
   textFit(c,label,192,y,W,H,script?'Script':'Narrow',script?529:723,colour,script?0:3)
  }
  if(id===3){
   blit(0,89,133,331);blit(1,211,109,310);blit(2,321,71,275);blit(3,415,129,334)
  }else if(id===1){
   blit(0,94,124);blit(1,206,77,224);blit(2,303,117);blit(3,416,124)
  }else{
   blit(0,76,85);blit(1,181,97);blit(2,269,82);blit(3,365,91);blit(4,453,77)
  }
  c.strokeStyle='#e3dcca';c.lineWidth=3.8
  for(let z of [1,-1]){
   c.save();c.translate(w*.5,h-21);c.scale(z,1)
   c.beginPath();c.moveTo(1,-480);c.bezierCurveTo(46,-503,136,-465,160,-491)
   c.bezierCurveTo(187,-526,104,-509,149,-487);c.stroke()
   c.lineWidth=2.77
   for(let i=0;i<3;i++){
    c.beginPath();c.arc(135-i*14,-503+i*3,2.67,0,TAU);c.stroke()
   }
   if(id===1||id===3){
    c.save();c.translate(137,-327)
    c.beginPath();c.moveTo(-29,0);c.bezierCurveTo(63,-27,23,-62,0,-43)
    c.bezierCurveTo(-13,-33,1,-20,9,-30)
    c.moveTo(-30,6);c.bezierCurveTo(63,-5,36,42,18,43)
    c.bezierCurveTo(-7,40,6,15,17,24);c.stroke()
    c.restore()
   }
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(65,-32,96,28,147,-23)
   c.bezierCurveTo(174,-55,129,-61,139,-38);c.stroke()
   for(let i=0;i<4;i++){
    const x=100+i*12
    c.beginPath();c.ellipse(x,-13-i*2,8,3.5,-.8,0,TAU);c.stroke()
   }
   c.restore()
  }
  c.fillStyle='#1c181e80'
  for(let k=0;k<2400;k++)c.fillRect(R()*w,R()*h,R.b(.43,2.6),R.b(.47,2.024))
 })
}

function chalkboards(f,l){
 f.pipe([-1.618,2.727,.106],[1.618,2.727,.106],.026,0x654131,M.METAL)
 for(let j=-1;j<=1;j++){
  let p=f.sub(j*1.061,.085,.013*j)
  for(let d of [-1,1]){
   p.box(.486*d,1.909,.051,.054,1.268,.093,maple,M.MAPLE)
   p.box(0,1.909+.606*d,.05,.923,.054,.093,oak,M.MAPLE)
   p.pipe([d*.381,2.547,.071],[d*.381,2.734,.024],.011,iron,M.METAL)
   if(l===2)p.ball(d*.379,2.714,.034,.036,bronze,M.METAL,.035,.035,7)
  }
  p.box(0,1.909,.028,.926,1.17,.064,0x2d2928,M.MATTE)
  p.front(0,1.909,.064,.921,1.158,paper,M.SIGN,writing(j+1))
 }
 // The iron compass above the menus. Its long points run to the inner
 // hoop, with short intermediate points and wire letters between rings.
 const p=f.sub(-.187,.081,0,4.248),point=(a,r,h)=>[sin(a)*r,cos(a)*r,h]
 const n=l===2?64:32
 for(let r of [.439,.603])for(let k=0;k<n;k++)
  p.pipe(point(k*TAU/n,r,.048),point((k+1)*TAU/n,r,.048),.012,red,M.METAL,.012,6,false)
 const A=p.p(0,0,.171)
 for(let j=0;j<8;j++){
  const a=TAU*j/8,D=pi/8
  const u=p.p(...point(a,j%2?.329:.441,.048))
  for(let d of [-1,1]){
   const B=p.p(...point(a+d*D,.158,.094))
   if(d<0)p.b.tri(A,u,B,0x320e17,M.METAL)
   else p.b.tri(A,B,u,0x701d27,M.METAL)
  }
  if(j%2){
   p.pipe(point(a,.321,.048),point(a,.605,.048),.009,red,M.METAL,.009,6,false)
   p.pipe(point(a,.5,-.077),point(a,.5,.051),.009,iron,M.METAL,.009,5)
  }
 }
 if(l<2)return
 const letters=[
  [[-1,-1],[-1,1],[1,-1],[1,1]],
  [[1,1],[-1,1],[-1,0],[.68,0],[-1,0],[-1,-1],[1,-1]],
  [[.96,.8],[.62,1],[-.54,1],[-.99,.73],[-.99,.31],[-.66,.08],[.62,-.12],[.95,-.35],[.95,-.75],[.58,-1],[-.59,-1],[-1,-.75]],
  [[-1.5,1],[-.82,-1],[0,.67],[.82,-1],[1.5,1]]
 ]
 for(let j=0;j<4;j++){
  const [x,y]=point(j*pi/2,.522,0)
  const pts=letters[j].map(([u,v])=>[x+u*.045,y+v*.072,.049])
  for(let i=1;i<pts.length;i++){
   if(j===1&&i===4)continue
   p.pipe(pts[i-1],pts[i],.009,red,M.METAL,.009,6)
  }
 }
}

function print(f,l,j){
 const uv=pic('271 orchard '+j,202,261,(c,w,h)=>{
  const R=rng(74643+j)
  c.fillStyle='#fff4d8';c.fillRect(0,0,w,h)
  c.strokeStyle='#65724e';c.lineWidth=3;c.beginPath()
  c.moveTo(94,224);c.bezierCurveTo(76,164,99,143,124,32);c.stroke()
  for(let k=0;k<11;k++){
   const x=102+(k%2?31:-32)+R.b(-12,12),y=201-k*14
   c.fillStyle=k%2?'#7c8865':'#486750'
   c.beginPath();c.ellipse(x,y,38,11,k%2?-.71:.681,0,TAU);c.fill()
   if(k%3===0)for(let i=-1;i<=1;i++){
    c.fillStyle=i===1?'#b8552f':'#c98844'
    c.beginPath();c.arc(x+R.b(-14,18),y+R.b(-18,9),12,0,TAU);c.fill()
   }
  }
 })
 f.box(0,2.573,.173,.488,.039,.367,oak,M.MAPLE)
 f.box(0,2.796,.066,.309,.409,.033,oak,M.MAPLE)
 if(l)f.front(0,2.793,.086,.275,.374,pearl,M.SIGN,uv)
 f.box(0,1.39,.061,.317,.319,.109,oak,M.MAPLE)
 if(l){
  const R=rng(25+j)
  for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++){
   const r=R.b(.018,.036)
   f.ball(i*.036+R.b(-.012,.012),1.39+k*.036+R.b(-.01,.01),.112+R.b(0,.023),r,tint(stem,R.b(.463,1.112)),M.MATTE,r*.93,r*.881,6)
  }
 }
}
export function walls(q,l,R){
 const left=d=>q.sub(-3.516,-d,-pi/2),right=d=>q.sub(3.516,-d,pi/2)
 // White board-formed concrete between the plaster piers.
 for(let side of [left,right]){
  const f=side(9.973)
  f.box(0,.889,.045,18.766,.059,.096,pearl,M.STUCCO)
  f.box(0,3.027,.06,18.868,.264,.106,pearl,formwork)
  f.box(0,2.909,.092,18.824,.044,.091,pearl,formwork)
  for(let d of archLine){
   const p=side(d)
   p.box(0,1.928,.047,.434,3.843,.094,tile,M.STUCCO)
   p.box(0,.777,.073,.486,.091,.159,pearl,M.STUCCO)
   // The carving beside the espresso machine occupies this pier.
   if(side===right&&d>8)continue
   sconce(p.sub(0,.094,0,2.094),l)
   if(d<11&&(side===right||d>6))print(p.sub(0,.101),l,d>5?1:0)
  }
  if(l===2)for(let y of [3.449,3.47,3.827]){
   f.pipe([-9.438,y,.012],[9.438,y,.012],.006,0xb9b3a8,M.METAL,.006,5)
  }
 }
 for(let d of [2.555,6.742]){
  const f=right(d)
  for(let [x,h,w]of [[-.462,2.576,1.936],[.376,1.919,1.398],[-.209,1.224,2.641]])
   trough(f.sub(x,.011,0,h),w,l,R,9)
 }
 // Wall details on the chalkboard side go from artwork to the
 // large gold-brown mirror just opposite the espresso machine.
 const p=left(2.677)
 const art=pic('271 hills',396,231,(c,w,h)=>{
  c.fillStyle='#e3cba2';c.fillRect(0,0,w,h)
  for(let k=0;k<6;k++){
   c.fillStyle=['#9b9b8b','#6f7b72','#445e4e','#684977','#492e5b','#2c304d'][k]
   c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w;x+=2)c.lineTo(x,48+k*26+21*sin(.017*x+k)+3*sin(x*.38))
   c.lineTo(w,h);c.fill()
  }
  let R=rng(2291)
  for(let i=0;i<11;i++){
   c.fillStyle=i%2?'#936499':'#593673'
   for(let x=0;x<13;x++){
    const s=2+x
    c.fillRect(208+(i-5)*s*3,115+x*8+R()*2,s*1.61,.757*s)
   }
  }
 })
 p.box(0,1.937,.056,1.853,1.224,.097,oak,M.MAPLE)
 p.front(0,1.938,.106,1.771,1.138,paper,M.MATTE)
 p.front(0,1.937,.11,1.567,.935,paper,M.SIGN,art)
 chalkboards(left(6.716).sub(0,0,0,.074),l)
 const rail=left(5.304)
 rail.box(0,.971,.085,1.011,.158,.052,pearl,M.METAL)
 sign(rail,0,.973,.115,.953,.126,'FARMERS MARKET',0x332f29,'Narrow',727,-3)
 // One short shelf above the wall light. The two vines hang down
 // either side of the glass, free of the chalkboard frame.
 const shelf=left(4.616).sub(0,.111,0,2.735),vine=rng(1624)
 shelf.box(0,0,.102,.382,.034,.257,oak,M.MAPLE)
 for(let s of [-1,1])shelf.box(s*.128,-.053,.036,.027,.086,.072,bronze,M.METAL)
 shelf.pole(0,.111,.017,.111,.117,0x623d29,M.PLANK,.136,14)
 shelf.pole(0,.111,.126,.017,.139,red,M.METAL,.14,14)
 if(l){
  for(let i=0;i<(l===2?28:14);i++){
   const a=2.4*i
   leaf(shelf.sub(cos(a)*.071,.106+.071*sin(a),a,.139),vine,l,vine.b(.089,.163),vine.b(-.106,.184))
  }
  for(let d of [-1,1]){
   const g=shelf.sub(.096*d,.187,0,.141)
   g.pipe([0,0,0],[d*.048,.02,.077],.0046,stem,M.MATTE,.004,5)
   trail(g.sub(d*.048,.077,0,.02),vine,l,d>0?11:16)
  }
 }
 // The second, smaller arrow is visible from the bar, above the plants
 // next to the folding glass at the University end of the room.
 const arrow=right(2.223).sub(0,.169,0,3.899)
 arrow.box(0,0,.016,1.402,.626,.148,0x693b2f,M.MAPLE)
 arrow.box(0,0,.083,1.321,.556,.031,0xa45936,M.METAL)
 sign(arrow,0,.064,.103,1.22,.406,'EAT!',0x772c16,'Narrow',828,7)
 arrow.box(.066,-.175,.108,.797,.036,.014,coal,M.MATTE)
 for(let s of [-1,1])arrow.pipe([-.461,-.176,.112],[-.291,-.175+s*.043,.112],.015,coal,M.MATTE)
 const lamps=[[-.545,-.081],[-.545,.035],[-.545,.182],[-.425,.182],[-.426,.048],[-.423,-.081],
 [-.25,-.079],[-.211,.014],[-.157,.146],[-.107,.023],[-.071,-.083],
 [.052,.181],[.176,.181],[.296,.181],[.176,.061],[.176,-.075],[.484,.17],[.484,.069],[.484,-.083]]
 for(let [x,y]of lamps)arrow.ball(x,y,.132,.024,0xff983e,M.GLOW,.024,.017,7)

 const extinguisher=left(8.541)
 extinguisher.pole(0,.105,.968,.403,.076,0xc13f2e,M.GLAZE,.08,11)
 extinguisher.pole(0,.105,1.369,.061,.063,iron,M.METAL,.022,8)
 extinguisher.box(0,1.446,.108,.168,.034,.044,coal,M.METAL)
 extinguisher.front(0,1.132,.188,.086,.168,paper,M.FABRIC)
 const t=left(10.978)
 t.box(0,2.116,.093,2.86,1.821,.181,oak,M.MAPLE)
 t.front(0,2.111,.188,2.638,1.589,0xabb4b8,M.CHROME)
 for(let d of [-1,1]){
  t.box(1.33*d,2.107,.196,.042,1.66,.033,maple,M.MAPLE)
  t.box(0,2.102+.812*d,.196,2.622,.038,.034,maple,M.MAPLE)
 }
 trough(t.sub(1.624,.079,0,2.23),.424,l,R,13)
}

// The register faces the host. The small guest card faces the street.
function register(f,l){
 const p=f.sub(.347,-.036,pi+.067,1.074)
 p.box(0,.012,0,.218,.023,.156,iron,M.METAL)
 p.box(0,.069,.023,.083,.131,.029,iron,M.METAL)
 p.box(0,.188,0,.327,.231,.031,0x232121,M.MATTE)
 if(l!==2)return
 const book=pic('271 front desk',304,206,(c,w,h)=>{
  c.fillStyle='#26313a';c.fillRect(0,0,w,h)
  textFit(c,'LOCAL UNION  271',67,13,111,13,'Serif',714,'#fff4d2')
  textFit(c,'FLOOR PLAN',254,14,79,12,'Narrow',714,'#ffffff')
  c.fillStyle='#ecebe3';c.fillRect(4,26,w-8,h-30)
  const table=(x,y,a,b,free)=>{
   c.fillStyle=free?'#46816e':'#b5886b'
   c.fillRect(x,y,a,b)
   c.strokeStyle='#554c493d'
   c.strokeRect(x,y,a,b)
  }
  for(const [x,d,,,occupied]of settings){
   const X=16+d*14,Y=114+x*18
   table(X-6,Y-11,12,22,!occupied)
   c.fillStyle='#6d6962'
   for(let s of [-1,1])for(let k of [-1,1])c.fillRect(X+8*s-1.5,Y+6*k-2,3,4)
  }
  c.fillStyle='#51636a'
  c.fillRect(131,159,132,19)
  c.fillRect(34,142,18,34)
  c.fillRect(8,39,13,152)
  c.fillRect(279,34,13,157)
  for(let j=0;j<11;j++)table(133+j*11.74,147,6,7,j===4)
 })
 p.front(0,.188,.016,.303,.205,paper,M.LIT,book)
 p.ball(0,.297,.016,.0035,0x767b8a,M.CHROME,.0035,.002,6)
 const clip=f.sub(.253,.174,.049,1.074)
 clip.box(0,.008,0,.141,.016,.083,coal,M.METAL)
 clip.box(0,.118,0,.129,.193,.013,oak,M.MAPLE)
 clip.front(0,.111,.008,.123,.171,0xffffff,M.SIGN,menuCard())
 clip.box(0,.204,.009,.067,.017,.014,coal,M.METAL)
 for(let k=0;k<2;k++){
  const pack=clip.sub(.112,.008,-.061,k*.076)
  pack.box(0,.044,0,.083,.076,.094,coal,M.MATTE)
  for(let j=-1;j<=1;j++)pack.front(j*.024,.043,.048,.021,.066,pearl,M.FABRIC)
 }
}

export function welcome(q,l){
 const f=q.sub(1.431,-2.113)
 f.box(0,.504,0,1.184,1.007,.551,0x503629,M.MAPLE)
 f.box(0,1.038,0,1.231,.071,.606,0x865537,M.MAPLE)
 for(let j=-4;j<=4;j++)f.box(j*.126,.538,.276,.12,.882,.026,j%3?0x684431:0x593628,M.MAPLE)
 f.box(0,.083,.002,1.21,.157,.573,0x473630,M.PLANK)
 register(f,l)
 const menus=f.sub(.981,-.09)
 menus.box(0,.453,0,.702,.913,.512,oak,M.MAPLE)
 menus.box(0,.918,0,.721,.046,.534,maple,M.MAPLE)
 if(l)for(let i=0;i<13;i++){
  const a=menus.sub(.073*sin(i*7),.024,.07*cos(i))
  a.box(0,.95+.017*i,0,.285,.016,.367,i%3?coal:0x594d40,M.PLANK)
  a.front(0,.95+.017*i,.184,.253,.009,paper,M.FABRIC)
 }
 const a=f.sub(-.006,-.037,0,1.074)
 a.box(0,.076,0,.381,.152,.243,pearl,M.GLAZE)
 a.box(0,.157,0,.394,.022,.256,pearl,M.METAL)
 a.flat(0,.168,0,.352,.183,0x685241,M.MATTE)
 if(l){
  sign(a,0,.093,.127,.292,.061,'FARM HOUSE',0x483b30,'Serif',680,5)
  for(let i=0;i<4;i++)a.ball((i-1.5)*.078,.168,.018,.048,i%2?0xe68a27:0xf8b740,M.GLAZE)
  // Pump bottle and a tumbler of paper-wrapped picks at the left lip.
  const soap=f.sub(-.521,.158,0,1.074)
  soap.box(0,.084,0,.08,.16,.066,0x9dbaba,M.GLAZE)
  soap.box(0,.157,0,.074,.019,.062,0xb5cdca,M.CHROME)
  soap.pole(0,0,.165,.032,.024,pearl,M.METAL)
  soap.pole(0,0,.196,.022,.008,pearl,M.METAL)
  soap.box(-.027,.222,0,.086,.011,.019,pearl,M.METAL)
  soap.box(-.061,.214,0,.019,.011,.016,pearl,M.METAL)
  soap.box(0,.093,.033,.067,.109,.003,0xf7f2df,M.MATTE)
  soap.front(0,.128,.035,.066,.022,0x7e2f41,M.MATTE)
  for(let y of [.061,.067,.073,.091,.096])soap.front(0,y,.035,.044,.0018,0x33525d,M.MATTE)
  const glass=f.sub(-.397,.192,0,1.074)
  glass.pole(0,0,0,.102,.031,0x374d00,78,.048,16,false)
  glass.pole(0,0,0,.011,.033,silver,M.CHROME,.035,16)
  const R=rng(1661)
  for(let i=0;i<39;i++){
   const a=2.4*i,r=.041*Math.sqrt(i/39)
   const c=R.pick([0xf0bd77,0xcfa26b,0xfcde9b,0xe8e8ab,0xb7d584])
   glass.pipe([.016*cos(a),.008,.017*sin(a)],[cos(a)*r,R.b(.113,.151),sin(a)*r],.003,c,M.MATTE,.005,5)
  }
  // Rub marks in the pale paint of the wood caddy.
  for(let k=0;k<34;k++){
   const w=R.b(.008,.057)
   a.front(R.b(-.186+w*.5,.186-w*.5),.008+.00414*k,.1227,w,R.b(.0011,.0031),0xb19a7d,M.MATTE)
  }
 }
 bouquet(f.sub(-.412,-.126,0,1.074),l)
 // Free-standing sign on a black post by the host's little brass cart.
 const t=q.sub(.646,-3.147,.254)
 // Two ribbed entry mats lead onto the boards between the tables.
 for(let [z,w,d]of [[-.582,1.087,1.419],[-2.087,1.211,1.475]]){
  q.box(0,.006,z,w,.012,d,0x211f20,M.FABRIC)
  q.box(0,.012,z,w-.043,.005,d-.041,0x343031,M.FABRIC)
  if(l===2)for(let j=-19;j<=19;j++)q.box(0,.015,z+j*.034,w-.064,.002,.017,0x393638,M.FABRIC,16)
 }
 t.pole(0,0,.014,1.15,.018,iron,M.METAL)
 t.pole(0,0,.002,.038,.154,iron,M.METAL,.146,12)
 t.box(0,1.377,0,.365,.617,.053,coal,M.MATTE)
 t.front(0,1.378,.029,.351,.583,paper,M.SIGN,writing(3))
 if(l){
  // The back of the chalkboard is just above eye level from the
  // tables by the door. A short folded bracket joins it to the post.
  const back=t.sub(0,0,pi)
  back.box(0,1.374,.028,.339,.591,.011,0x493c34,M.PLANK)
  back.box(0,1.249,.048,.044,.359,.029,iron,M.METAL)
  back.pipe([0,.937,0],[0,1.178,.058],.014,iron,M.METAL,.017,9)
  for(let d of [-1,1]){
   back.box(d*.176,1.377,.031,.017,.617,.022,0x312b26,M.PLANK)
   back.box(0,1.377+d*.292,.031,.334,.019,.022,0x312b26,M.PLANK)
   back.box(0,1.261+d*.109,.038,.189,.043,.008,iron,M.METAL)
   for(let s of [-1,1]){
    const p=back.sub(.074*s,.042,0,1.261+d*.109)
    p.pipe([0,0,0],[0,0,.008],.007,bronze,M.CHROME,.006,7)
   }
  }
  const c=q.sub(1.024,-2.733)
  for(let d of [-1,1]){
   for(let s of [-1,1]){
    c.pole(.191*d,.284*s,.041,.733,.009,bronze,M.CHROME)
    c.ball(.191*d,.041,.284*s,.036,iron,M.METAL)
   }
   c.pipe([.191*d,.771,-.285],[.191*d,.771,.285],.009,bronze,M.CHROME)
   c.pipe([-.191,.729,.284*d],[.191,.729,.284*d],.01,bronze,M.CHROME)
  }
  for(let y of [.142,.369,.671])c.box(0,y,0,.373,.031,.558,maple,M.MAPLE)
  for(let i=0;i<4;i++)c.box(0,.704+i*.018,.044,.257,.017,.429,0x3c322c,M.PLANK)
 }
}

// View from the dining room. A continuous plank header over the folded
// leaves, with the exit light above the woodwork, at the sill of the
// centre casement. The door mechanisms themselves are on the street side.
export function header(q,l){
 const f=q.sub(0,-.696,pi),R=rng(271012)
 const colors=[0x593924,0x623d28,0x543829,0x674731]
 f.box(0,3.329,-.111,7.017,.603,.183,0x352822,M.MAPLE)
 f.box(0,3.018,.011,6.432,.043,.085,bronze,M.METAL)
 f.box(0,3.636,-.084,7.082,.067,.44,0x4d382c,M.MAPLE)
 for(let k=0;k<4;k++){
  const y=3.104+k*.148,split=k%2?1.71:-1.033
  for(let [left,right]of [[-3.514,split-.004],[split+.003,3.514]]){
   const w=right-left
   f.box((left+right)*.5,y,.002,w,.14,.081,tint(colors[k],R.b(.91,1.071)),M.MAPLE)
   if(l===2)for(let j=0;j<3;j++){
    const x=R.b(left+.109,right-.109),yy=y+R.b(-.049,.042)
    f.disk(x,yy,.044,R.b(.023,.058),R.b(.006,.012),0x463126,M.MAPLE,9)
    f.disk(x-.004,yy,.045,.016,.005,0x332318,M.MAPLE,8)
   }
  }
  if(l)for(let x of [-3.175,-1.914,-.638,.638,1.914,3.175]){
   f.pipe([x,y+.011,.041],[x,y+.011,.049],.013,bronze,M.METAL,.013,6)
  }
 }
 f.box(0,3.739,.037,.356,.179,.104,iron,M.METAL)
 f.box(0,3.739,.092,.339,.163,.015,0x036139,M.GLOW)
 sign(f,0,3.738,.103,.309,.117,'EXIT',0xeaffd6,'Sans',743,5,true)
 if(l)for(let i of [-1,1])for(let j=0;j<2;j++){
  let x=(.637+j*1.274)*i
  f.pole(x,-.039,3.651,.097,.046,bronze,M.METAL,.041,10)
  f.pole(x,-.039,3.748,.048,.036,0xffd587,M.GLOW,.051,10)
 }
}
