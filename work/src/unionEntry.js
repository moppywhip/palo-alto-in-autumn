// University end of the room. Low furniture by the folding glass,
// three suspended boards on one wall and planted shelves opposite.
import {pi,TAU,cos,sin,rng,M,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {tablet} from './display.js'
import {iron,bronze,silver,paper} from './millwork.js'
import {sconce,trough} from './unionCraft.js'
import {archLine} from './unionTables.js'

const oak=0x945832,maple=0xb88961,stem=0x667338,coal=0x29262a
const pearl=0xf4efe1,tile=0xeae5d9,red=0x721d1a
const boards=[
 ['LOCAL UNION','Working with','Farms & Ranches','to create great','FOOD & DRINK'],
 ['LIFE','IS SO','endlessly','Delicious','✳'],
 ['If you love','GOOD FOOD','support your','LOCAL','farmers'],
 ['Please','WAIT','TO BE','Seated','']
]
function writing(id){
 return pic('271 handboard '+id,384,534,(c,w,h)=>{
  const R=rng(id+4735)
  c.fillStyle='#25252a';c.fillRect(0,0,w,h)
  c.strokeStyle='#bbb6a417';c.lineWidth=3
  for(let j=0;j<147;j++){
   const x=R()*w,y=R()*h
   c.beginPath();c.moveTo(x,y);c.lineTo(x+R.b(14,91),y+R.b(-15,21));c.stroke()
  }
  const colour='#fff6e8'
  const blit=(j,y,H,W=321)=>{
   const label=boards[id][j]
   if(!label||label==='✳')return
   const script=/[a-z]/.test(label)
   textFit(c,label,192,y,W,H,script?'Script':'Narrow',script?400:680,colour,script?0:3)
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
 // A red wheel hangs above the rail. Each point folds along
 // its ridge and throws a small shadow on the concrete behind it.
 const p=f.sub(-.143,.081,0,4.248),point=(a,r,h)=>[sin(a)*r,cos(a)*r,h]
 for(let j of [0,1])for(let k=0;k<40;k++){
  const r=.573+j*.052
  p.pipe(point(k*TAU/40,r,.038),point((k+1)*TAU/40,r,.038),.011,red,M.METAL,.011,5,false)
 }
 const A=p.p(0,0,.165),n=5
 for(let j=0;j<n;j++){
  const a=TAU*j/n,D=pi/n
  const u=p.p(...point(a,.637,.048))
  for(let d of [-1,1]){
   const B=p.p(...point(a+d*D,.223,.119))
   if(d<0)p.b.tri(A,u,B,0x4d171c,M.METAL)
   else p.b.tri(A,B,u,0x942a26,M.METAL)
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
  f.box(0,3.027,.06,18.868,.264,.106,tile,M.STUCCO)
  f.box(0,2.909,.092,18.824,.044,.091,pearl,M.STUCCO)
  for(let d of archLine){
   const p=side(d)
   p.box(0,1.928,.047,.434,3.843,.094,tile,M.STUCCO)
   p.box(0,.777,.073,.486,.091,.159,pearl,M.STUCCO)
   if(d>12&&side===right)continue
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
 chalkboards(left(6.716),l)
 const rail=left(5.304)
 rail.box(0,.971,.085,1.011,.158,.052,pearl,M.METAL)
 sign(rail,0,.973,.115,.953,.126,'FARMERS MARKET',0x332f29,'Narrow',727,-3)
 trough(left(4.67).sub(0,.186,0,2.692),.359,l,R,13)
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

// Loose fall bouquet on the host's podium. Each flower has a tilted
// receptacle, interleaved ranks of petals and a small disk of florets.
function flowers(g,l,R){
 g.pole(0,0,.003,.231,.064,0x69969a,M.GLAZE,.07,14)
 if(!l)return
 for(let i=0;i<17;i++){
  const az=i*2.4,r=(1-i/18)**.72*R.b(.184,.23)
  const x=r*cos(az),z=r*sin(az)*.839,y=R.b(.351,.414)+i*.0079
  g.pipe([0,.204,0],[x,y,z],.0035,stem,M.MATTE,.002,5)
  const f=g.sub(.76*x,.76*z,az,y-.093)
  for(let d of [-1,1]){
   const p=f.sub(0,0,1.153*d)
   const edge=s=>p.p(.052,.031,s*.023)
   p.b.quad(p.p(0,0,0),edge(1),p.p(.104,.048,0),edge(-1),d>0?0x66823e:0x406134,M.MATTE)
  }
  const color=R.pick([0xc369ae,0xcf4780,0xad3971,0xf3ebdc,0x835baa,0xc191c6])
  const q=g.sub(x,z,az,y),n=l===2?14:7
  const tilt=R.b(.253,.921),radius=R.b(.031,.064)
  const pt=(a,h,v,w=0)=>{
   const X=radius*(v*cos(a)-w*sin(a)),Z=radius*(v*sin(a)+w*cos(a))
   return q.p(X*cos(tilt)+h*sin(tilt),h*cos(tilt)-X*sin(tilt),Z)
  }
  for(let j=0;j<(l===2?3:1);j++){
   const size=1-.21*j,H=.012*j
   for(let k=0;k<n;k++){
    const a=k*TAU/n+j*.217,z=R.b(-.007,.006)
    const c=tint(color,R.b(.819,1.135))
    const a1=pt(a,.011+H+z,size,.098),a2=pt(a,.011+H+z,size,-.098)
    const b1=pt(a,.004+H,.661*size,.146),b2=pt(a,.004+H,.661*size,-.146)
    g.b.tri(pt(a,-.002,.037),b1,b2,tint(c,.817),M.FABRIC)
    g.b.quad(b2,b1,a1,a2,c,M.FABRIC)
    g.b.tri(a2,a1,pt(a,.009+H+z,size+.108),tint(c,1.064),M.FABRIC)
   }
  }
  q.ball(.009*sin(tilt),.012*cos(tilt),0,.0126,0xe0a533,M.FABRIC,.011,.012,6)
 }
}

export function welcome(q,l){
 const f=q.sub(1.591,-1.909)
 f.box(0,.504,0,1.184,1.007,.551,0x744127,M.MAPLE)
 f.box(0,1.038,0,1.231,.071,.606,maple,M.MAPLE)
 for(let j=-4;j<=4;j++)f.box(j*.126,.538,.276,.12,.882,.026,j%3?0x825136:0x77442a,M.MAPLE)
 f.box(0,.083,.002,1.21,.157,.573,0x473630,M.PLANK)
 tablet(f,.356,0,1.074,l)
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
  a.pole(-.281,.018,0,.161,.034,0xa8b7b4,M.GLAZE,.047,9)
  a.pole(-.281,.018,.156,.066,.017,pearl,M.METAL)
  a.box(-.302,.226,.02,.076,.014,.036,pearl,M.METAL)
 }
 flowers(f.sub(-.474,0,0,1.074),l,rng(341))
 // Free-standing sign on a black post by the host's little brass cart.
 const t=q.sub(.785,-2.968,-.13)
 // Two ribbed entry mats lead onto the boards between the tables.
 for(let [z,w,d]of [[-.582,1.087,1.419],[-2.087,1.211,1.475]]){
  q.box(0,.006,z,w,.012,d,0x211f20,M.FABRIC)
  q.box(0,.012,z,w-.043,.005,d-.041,0x343031,M.FABRIC)
  if(l===2)for(let j=-19;j<=19;j++)q.box(0,.015,z+j*.034,w-.064,.002,.017,0x393638,M.FABRIC,16)
 }
 t.pole(0,0,.014,1.007,.018,iron,M.METAL)
 t.pole(0,0,.002,.038,.154,iron,M.METAL,.146,12)
 t.box(0,1.249,0,.431,.692,.053,coal,M.MATTE)
 t.front(0,1.25,.029,.416,.662,paper,M.SIGN,writing(3))
 if(l){
  // The back of the chalkboard is just above eye level from the
  // tables by the door. A short folded bracket joins it to the post.
  const back=t.sub(0,0,pi)
  back.box(0,1.247,.028,.397,.657,.011,0x493c34,M.PLANK)
  back.box(0,1.112,.048,.044,.359,.029,iron,M.METAL)
  back.pipe([0,.801,0],[0,1.041,.058],.014,iron,M.METAL,.017,9)
  for(let d of [-1,1]){
   back.box(d*.205,1.249,.031,.017,.689,.022,0x312b26,M.PLANK)
   back.box(0,1.249+d*.333,.031,.401,.019,.022,0x312b26,M.PLANK)
   back.box(0,1.124+d*.109,.038,.189,.043,.008,iron,M.METAL)
   for(let s of [-1,1]){
    const p=back.sub(.074*s,.042,0,1.124+d*.109)
    p.pipe([0,0,0],[0,0,.008],.007,bronze,M.CHROME,.006,7)
   }
  }
  const c=q.sub(1.085,-2.591)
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
