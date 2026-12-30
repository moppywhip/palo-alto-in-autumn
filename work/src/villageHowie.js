// Howie's. The cork dining wall is opposite the wine bar. The grey
// post-and-beam screen opens into a second dining area with banquettes.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {envelope} from './villageRoom.js'
import {pic,textFit} from './atlas.js'
import {vessel} from './ceramic.js'
import {plateStack,dish} from './cookware.js'
import {tablet} from './display.js'
import {howie,globes60,tables60,stools60,portion60} from './villageValleyPlan.js'
import {howieCard,howieMark} from './villageValleyArt.js'
const cork=0x9b4d32,wood=0xb27747,oak=0xe3ae70,bamboo=0xcb965d,brick=0xb54222,grey=0x797267,
 cream=0xf5ebdb,white=0xfffdf9,iron=0x38312c,house=0x6d3125,fern=0x45512d,brass=0xb99460,
 steel=0xafb2b3,metal=0x73685d,dark=0x231e1d,bean=0x5e3422,glass=0xc4c9be,red=0xb72116
const menu=[
 ['White Wine','Howie White','Jules Taylor','Scarpetta','Pence Ranch','Tiamo'],
 ['Red Wine','Howie Red','Pinot Noir','Merlot','Sangiovese','Cabernet'],
 ['Beer','Draught','Scrimshaw','Allagash White','Boont Amber','Offshoot IPA'],
 ['Slice Specials','Big Boy Slice','with a soft drink','Add a half salad']
]
function chalkboard(i){
 return pic('60 • board '+i,159,211,(g,w,h)=>{
  g.fillStyle='#271f1f';g.fillRect(0,0,w,h)
  g.strokeStyle='#edd1a5';g.lineWidth=1.3;g.strokeRect(8,27,w-16,h-36)
  g.fillStyle='#271f1f';g.fillRect(24,15,w-48,21)
  const ink='#faebd9',accent='#ffc974'
  const [title,...items]=menu[i]
  g.beginPath();g.fillStyle='#c53d2b'
  for(let j=0;j<28;j++){
   const a=j*pi/14,r=j%2?20+5*cos(7*j):10
   g.lineTo(79+1.23*r*cos(a),23+r*sin(a))
  }
  g.closePath();g.fill()
  textFit(g,title,80,21,w-37,20,'Fraunces',612,ink,-1)
  const r=rng(13741+i)
  for(let [k,name]of items.entries()){
   const y=55+k*(130/items.length)
   g.save();g.translate(79,y);g.rotate(r.b(-.065,.045))
   textFit(g,name,0,0,121,k===0?16:13,'"Chalkboard SE",Sans',500,k===2?accent:ink,-1)
   g.restore()
   if(!i)textFit(g,['Sauvignon Blanc','Sauvignon Blanc','Pinot Grigio','Chardonnay','Prosecco'][k],79,y+12,114,9,'Script',400,accent,0)
   else{
    g.fillStyle='#c58f6b';g.fillRect(r.b(15,25),y+16,119,.61)
   }
  }
  textFit(g,i<2?'glass   |   bottle':i===2?'ENJOY!':'Howie’s',79,183,95,11,'Script',500,ink)
 })
}
function ingredients(id){
 // Two monochrome ingredient studies on the long wall and a muted
 // graphic trio over the rear seats. All are drawn into the atlas.
 return pic('60 • print '+id,id<2?274:187,209,(g,w,h)=>{
  const r=rng(60+id*127)
  const oval=(x,y,u,v,c,angle=0)=>{
   g.beginPath();g.ellipse(x,y,u,v,angle,0,pi*2);g.fillStyle=c;g.fill()
  }
  g.fillStyle=id<2?'#312b31':'#dbcbb5';g.fillRect(0,0,w,h)
  if(id<2){
   const shade=k=>'rgb('+k+','+Math.round(k*.983)+','+Math.round(k*1.051)+')'
   for(let j=0;j<172;j++){
    const x=r()*w,y=r()*h,k=Math.round(r.b(41,72))
    oval(x,y,r.b(7,27),r.b(5,14),shade(k),-.8)
   }
   if(!id){
    for(let y of [100,112,122,131]){
     const u=(y-100)*.48
     for(let k of [-1,1]){
      oval(137+k*(32+u),y+7,53,15,shade(67),k*-.499)
      oval(137+k*(32+u),y,51,12,shade(112),k*-.499)
     }
    }
    oval(137,91,66,26,shade(175))
    for(let j=0;j<3191;j++){
     const x=137+r.b(-1,1)*r.b(23,141),y=r.b(-11,99)
     oval(x,y,r.b(.32,3.13),r.b(.3,3.34),shade(Math.round(r.b(99,216))))
    }
   }else for(let j=0;j<18;j++){
    const x=r.b(19,259),y=r.b(4,213),a=r.b(-1,1)
    oval(x,y,34,31,shade(38));oval(x+1,y-2,31,28,shade(84))
    oval(x+8,y-9,22,16,shade(132),a);oval(x+11,y-14,9,4,shade(185),a)
    for(let m=0;m<5;m++)oval(x+9*cos(a+1.26*m),y+9*sin(a+1.26*m),13,3,shade(57),a+1.26*m)
   }
   for(let j=0;j<5000;j++){
    const k=Math.round(r.b(22,211))
    g.fillStyle=shade(k);g.fillRect(r()*w,r()*h,.813,.822)
   }
   return
  }
  // Ink on warm paper. The two lines in the center panel are the
  // visible fragment of the lettering behind the service post.
  const ink='#51463f',page='#efe1ca'
  const line=(...p)=>{
   g.beginPath();g.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
   g.stroke()
  }
  g.fillStyle=page;g.fillRect(0,0,w,h)
  g.strokeStyle=ink;g.lineWidth=1.6;g.lineJoin='round'
  g.strokeRect(3,4,w-6,h-9)
  line(4,31,w-3,31)
  for(let j=0;j<3;j++)for(let x=6;x<w-16;){
   const a=Math.min(w-7-x,r.b(5,13)),y=10+j*7
   line(x,y,x+a*.29,y-2,x+a*.571,y+.6,x+a*.843,y-1,x+a,y)
   x+=a+2.5
  }
  if(id===3){
   g.save();g.translate(7,33);g.rotate(-.015)
   for(let j=0;j<2;j++)textFit(g,['ME','BA'][j],89,43+j*81,171,77,'Sans',900,'#453d38',-5)
   g.restore()
  }else{
   // Illustrate the prep table, peel and oven in a pair of original
   // line drawings, with a different crop at either end of the bank.
   if(id===4){g.translate(188,0);g.scale(-1,1)}
   for(let x=6;x<85;x+=14)line(x,78,x+9,73,x+21,74)
   g.lineWidth=3
   line(8,144,8,92,16,74,30,65,49,63,62,69,75,89,75,144)
   line(16,144,16,100,22,88,32,81,53,81,63,93,68,104,68,144)
   for(let j=0;j<19;j++){
    const x=20+j*2.27
    line(x,143,x+r.b(-5,4),104+8*cos(j*.322))
   }
   g.lineWidth=1.5
   for(let y of [147,151,174,182,191])line(4,y,63,y-1,163,y+1,183,y+2)
   oval(126,149,43,18,ink);oval(126,144,42,18,page)
   for(let i=0;i<14;i++){
    const x=126+r.b(-29,29),y=144+r.b(-8,8)
    oval(x,y,5,3,ink);oval(x,y,4,2,page)
   }
   line(158,153,182,168,182,173,153,156)
   for(let j=0;j<17;j++){
    const a=j*.369,b=132+46*cos(a),d=85+38*sin(a)
    line(b,d,b+9*cos(a),d+10*sin(a))
   }
   if(id===2){
    g.lineWidth=2.5
    line(87,86,98,71,132,65,159,69,169,81,157,88,114,97,88,90)
    line(92,86,128,77,151,74,168,81)
    line(109,102,96,111,81,116)
    line(151,104,160,110,175,111)
   }else for(let i of [0,1,2]){
    const x=[114,148,127][i],y=[86,94,66][i]
    oval(x,y,17,16,ink);oval(x-1,y,15,13,page)
    for(let j=0;j<5;j++)oval(x+6*cos(1.256*j),y+6*sin(1.256*j),6,2,ink,j*1.256)
   }
  }
  for(let i=0;i<3317;i++){
   g.fillStyle=r()<.5?'#b5a89688':'#90817366'
   g.fillRect(r()*w,r()*h,r.b(.5,1.7),r.b(.5,1.8))
  }
 })
}
function light(f,x,z,l,i){
 const y=i%3===0?2.259:2.296,r=i===0?.396:.312
 f.pole(x,z,y+.149,.459,.007,steel,M.METAL,.007,6)
 const shell=[[.234,0],[.491,.083],[.821,.256],[1,.478],[.96,.594],[.793,.745],[.525,.88],[.206,.998]]
 vessel(f,x,y-.158,z,2*r,.318,2*r,0xffe0b4,M.GLOW,shell,l===2?24:11)
 f.pole(x,z,y-.169,.019,.088,metal,M.METAL,.088,12)
 f.pole(x,z,y-.173,.005,.066,0xffcd81,M.GLOW,.067,11)
 if(l===2)for(let k=0;k<23;k++){
  const a=k*2*pi/23
  for(let j=1;j<shell.length;j++){
   const p=m=>[x+(r*shell[m][0]+.002)*cos(a),y-.158+.318*shell[m][1],z+(r*shell[m][0]+.002)*sin(a)]
   f.pipe(p(j-1),p(j),.0017,0xf2cfa7,M.MATTE,.0017,4,false)
  }
 }
}
function sconce(q,l){
 const shape=[[.196,0],[.42,.117],[.833,.482],[1,.768],[.879,.905],[.421,1]]
 vessel(q,0,1.623,.094,.201,.398,.174,0xffdeb0,M.GLOW,shape,l?13:7)
 q.box(0,1.843,.024,.124,.161,.073,brass,M.METAL)
}
function rafters(f,l){
 const wall=f.sub(-3.924,-4.612,-pi/2)
 wall.box(0,1.385,.006,9.187,2.741,.053,cork,M.FABRIC)
 if(l){
  // Horizontal cork courses behind the monochrome prints.
  for(let j=0;j<52;j++){
   const h=.044+j*.0525
   wall.box(0,h,.033,9.174,.051,.008,tint(0x924b31,.928+.081*cos(j*4)),M.FABRIC)
  }
 }
 for(let i=0;i<3;i++)sconce(wall.sub(-3.327+3.357*i,0),l)
 for(let j=0;j<6;j++){
  const z=-.476-j*2.561
  for(let k of [-1,1])f.beam([0,2.702,z],[k*3.939,2.444,z],.158,.188,grey,M.PLANK)
 }
 for(let [i,[x,z]]of globes60.entries())light(f,x,z,l,i)
 if(!l)return
 for(let j=0;j<2;j++){
  const p=wall.sub(-1.529+3.39*j,.067),w=1.326
  p.box(0,1.683,0,w,1.021,.042,bean,M.PLANK)
  p.front(0,1.683,.026,w-.019,.999,white,M.SIGN,ingredients(j))
 }
 for(let k of [-1,1]){
  const x=k*1.879
  f.pipe([x,2.463,-.264],[x,2.463,-13.92],.038,metal,M.METAL,.038,8)
  f.box(k*.984,2.54,-6.961,.06,.039,13.751,iron,M.METAL)
  for(let j=0;j<=8;j++){
   const p=f.sub(k*.974,-.612-1.565*j)
   p.pipe([0,2.542,0],[k*.079,2.388,0],.044,iron,M.METAL,.057,8)
   p.pole(k*.079,0,2.381,.018,.039,0xffc287,M.GLOW,.039,8)
  }
 }
 if(l===2)for(let j=-19;j<=19;j++)f.box(j*.193,2.731,-7.171,.187,.047,13.906,tint(grey,.919+.093*cos(j*2)),M.PLANK,47)
}
function wine(q,l,i){
 const green=i%3===1?0x394026:0x2b2923,top=i%5===0?house:tint(steel,.663)
 if(!l)return
 q.pole(0,0,0,.201,.037,green,M.GLAZE,.038,7)
 q.pole(0,0,.201,.032,.038,green,M.GLAZE,.014,7,false)
 q.pole(0,0,.233,.064,.014,green,M.GLAZE,.014,7)
 q.pole(0,0,.297,.042,.016,top,M.METAL,.013,7)
 if(l===2){
  const label=i%7===2?brick:i%5===1?metal:cream
  q.pole(0,0,.054,.104,.0378,label,M.MATTE,.0384,8,false)
  q.front(0,.124,.041,.043,.023,bean,M.MATTE)
 }
}
function tap(q,l,i){
 q.pole(0,0,.001,.443,.028,steel,M.CHROME,.028,9)
 q.pole(0,0,0,.049,.062,steel,M.METAL,.054,9)
 if(!l)return
 for(let k of [-1,1]){
  const x=.099*k
  q.pipe([0,.351,0],[x,.355,-.084],.022,steel,M.CHROME,.028,8)
  q.pole(x,-.071,.399,.159,.014,steel,M.METAL,.018,6)
  q.pole(x,-.071,.548,.145,.018,i===1?house:fern,M.GLAZE,.031,8)
  q.pole(x,-.093,.286,.121,.017,steel,M.METAL,.021,7)
  q.disk(x,.627,-.034,.042,.047,cream,M.MATTE,10)
 }
}
function metalSeat(q,l){
 q.box(0,.719,0,.419,.041,.411,steel,M.METAL)
 for(let s of [-1,1]){
  q.pipe([s*.224,.009,.203],[s*.194,.713,.175],.014,steel,M.CHROME,.017,7)
  q.pipe([s*.227,.009,-.208],[s*.192,.72,-.186],.015,steel,M.CHROME,.017,7)
  q.pipe([s*.195,.708,-.18],[s*.199,1.207,-.239],.017,steel,M.CHROME,.016,7)
  if(l)q.pipe([s*.215,.216,.208],[s*.215,.218,-.22],.013,steel,M.METAL,.013,5)
 }
 const {reach,top}=howie.footrest
 q.box(0,top-.0155,reach,.448,.031,.03,steel,M.METAL)
 for(let k=0;k<6;k++)q.box(0,.813+.067*k,-.199-.007*k,.377,.032,.016,steel,M.METAL)
}
function drink(q,l,k){
 const r=.037,c=[0x95b3ae,0xd28e34,0xa8552c,0xe0c76d,0xa8bbba][k%5]
 q.pole(0,0,.001,.163,r,c,M.GLAZE,.048,9)
 q.pole(0,0,.164,.012,.048,k%5===1||k%5===2?0xf4ddb2:tint(c,1.18),M.MATTE,.048,9)
 if(l===2){
  q.pole(0,0,.174,.011,.049,glass,M.GLASS,.05,11)
  q.box(.023,.086,.033,.007,.13,.007,tint(c,1.27),M.GLAZE)
  if(k%5===3)q.pipe([0,.067,0],[-.067,.253,.013],.004,white,M.MATTE,.004,5)
 }
}
function bar(f,l){
 const q=f.sub(1.963,-5.322,pi/2)
 q.box(0,.498,0,7.582,.993,.718,0x89512d,M.PLANK)
 q.box(0,1.016,.038,7.639,.071,.872,wood,M.MAPLE)
 q.box(0,1.044,.478,7.636,.013,.017,brass,M.CHROME)
 for(let x of [-2.322,.214,2.889])tap(q.sub(x,-.146,0,1.057),l,x>0?1:0)
 for(let [i,{x,z,used}]of stools60.entries()){
  metalSeat(f.sub(x,z,-pi/2+(used?0:.103*sin(i*7))),l)
  if(used)drink(f.sub(1.721,z+.123,0,1.056),l,i)
 }
 q.pipe([-3.618,.189,.498],[3.612,.189,.498],.019,brass,M.METAL,.019,9)
 const wall=f.sub(3.899,-5.321,pi/2)
 wall.box(0,1.378,0,7.763,2.748,.049,0xe4be90,M.STUCCO)
 wall.box(0,.446,.292,7.778,.892,.512,0x9d6945,M.PLANK)
 wall.box(0,.915,.287,7.764,.056,.606,steel,M.METAL)
 wall.box(.197,1.407,.066,5.769,.401,.058,iron,M.METAL)
 wall.box(.177,1.212,.162,5.869,.044,.272,bean,M.PLANK)
 for(let i=0;i<4;i++){
  const x=i*1.343-1.956
  wall.box(x,2.042,.094,.68,.882,.058,bean,M.PLANK)
  wall.front(x,2.042,.127,.629,.817,white,M.SIGN,chalkboard(i))
 }
 sconce(wall.sub(-1.326,0),l)
 sconce(wall.sub(1.435,0),l)
 if(!l)return
 if(l===2)for(let j=0;j<174;j++)q.box(-3.769+j*.0433,.553,.366,.03,.863,.026,tint(wood,.824+.146*sin(6.47*j)),M.PLANK,31)
 for(let i=0;i<49;i++){
  const x=-2.558+i*.113
  if(i%14===4||i===29||i===33)continue
  wine(wall.sub(x,.205,.174*cos(i*128),1.235),l,i)
  if(i%3!==1||i%7===2)continue
  const p=wall.sub(x,.237,0,1.182)
  p.pole(0,0,-.025,.021,.039,glass,M.GLAZE,.041,8)
  p.pole(0,0,-.083,.065,.006,glass,M.GLASS,.007,6)
  p.pole(0,0,-.191,.11,.051,glass,M.GLASS,.016,8)
 }
 for(let i=0;i<4;i++){
  const p=wall.sub(1.971+i*.291,.437,0,.953)
  p.box(0,.169,0,.231,.329,.023,iron,M.METAL)
  p.front(0,.163,.014,.214,.296,white,M.SIGN,howieCard(i%2))
 }
 wall.box(-3.143,1.988,.1,1.01,.628,.098,dark,M.METAL)
 // Small television. A distant view of an empty baseball diamond.
 wall.front(-3.143,1.988,.155,.967,.567,white,M.LIT,pic('60 • game',125,76,(g,w,h)=>{
  g.fillStyle='#3f6a48';g.fillRect(0,0,w,h)
  g.fillStyle='#433b3e';g.fillRect(0,0,w,21)
  for(let j=0;j<16;j++){g.fillStyle=j%2?'#636953':'#5e7652';g.fillRect(j*9,19,7,32)}
  g.save();g.translate(62,48);g.rotate(.785)
  g.fillStyle='#ad7758';g.fillRect(-17,-17,34,34)
  g.fillStyle='#4f7543';g.fillRect(-11,-11,22,22);g.restore()
 }))
}

function mapleSeat(q,l){
 q.box(0,.435,0,.408,.047,.435,bamboo,M.MAPLE)
 q.box(0,.387,0,.36,.056,.377,wood,M.MAPLE)
 q.box(0,.818,-.221,.429,.096,.039,oak,M.MAPLE)
 for(let k of [-1,1]){
  q.box(k*.17,.216,.179,.034,.421,.036,oak,M.MAPLE)
  q.beam([k*.187,.008,-.189],[k*.172,.415,-.173],.044,.039,oak,M.MAPLE)
  q.beam([k*.172,.414,-.173],[k*.187,.836,-.218],.039,.041,bamboo,M.MAPLE)
  if(l)q.box(k*.166,.204,0,.02,.031,.397,wood,M.MAPLE)
 }
 if(l)for(let i=-2;i<=2;i++)q.beam([i*.067,.436,-.186],[i*.069,.794,-.21],.038,.017,oak,M.MAPLE)
}
export function roundPie(q,l,i){
 const r=rng(4612+i),potato=i%4===0,sausage=i%4===1||i%4===3
 q.pole(0,0,.002,.014,.202,metal,M.METAL,.217,16)
 q.pole(0,0,.017,.021,.194,0xb46628,M.MATTE,.196,17)
 q.pole(0,0,.038,.007,.181,potato?0xedbe78:0xad3418,M.MATTE,.173,17)
 if(!l)return
 for(let j=0;j<24;j++){
  const a=2*pi*j/24,z=.19*cos(a),x=.19*sin(a),s=tint(0xc47c40,r.b(.716,1.247))
  q.ball(x,.042,z,.029,s,M.MATTE,r.b(.011,.022),.028,5)
 }
 const n=l===2?29:12
 for(let j=0;j<n;j++){
  let a=j*2.411,d=.141*Math.sqrt((j+.6)/n),x=d*cos(a),z=d*sin(a)
  q.pole(x,z,.045,.004,.029,0xf3cf83,M.MATTE,r.b(.017,.043),6)
  if(j%3===1){
   const y=d+.011
   q.pole(y*sin(a),y*cos(a),.051,.005,.02,potato?0xf4dfaa:0xb03a21,M.MATTE,.021,8)
  }
  if(l!==2)continue
  if(sausage&&j%3===2)q.ball(x,.056,z,.019,0x945332,M.MATTE,.011,.024,5)
  const u=q.sub(x,z,a,.056+.002*(j%3))
  if(sausage||i%4===2){
   const c=sausage?0x87314a:0x4a6928
   u.beam([-.021,0,0],[.014,.004,.011],sausage?.006:.011,.007,c,M.MATTE)
   if(!sausage)u.beam([-.016,.004,.013],[.019,.001,-.011],.014,.006,fern,M.MATTE)
  }else u.box(0,0,0,.023,.007,.012,potato?0xad6041:fern,M.MATTE)
 }
 if(l===2)for(let j=0;j<4;j++){
  const p=q.sub(0,0,j*pi/4)
  p.box(0,.054,.001,.404,.002,.0027,0x79401e,M.MATTE)
 }
}
function serving(p,l,i){
 const food=portion60(i),salad=food==='salad'
 if(salad)dish(p,l,0,0,0,.208,white)
 else plateStack(p,l,0,0,0,.228,cream,1)
 if(l!==2)return
 if(salad){
  const r=rng(i+13906)
  for(let j=0;j<17;j++){
   const a=j*2.398,m=Math.sqrt(j/16)*.073,c=r.pick([0xa1ae4e,0x69752e,0xa3bc68,0x667337,0xc4ce79])
   const leaf=p.sub(m*sin(a),m*cos(a),a,.109-m*.35+r.b(-.009,.004))
   leaf.beam([-.019,0,0],[.021,.023,.007],.026,.015,c,M.MATTE)
   if(j%4===0)leaf.box(0,.027,0,.018,.013,.017,0xc58b46,M.MATTE)
  }
 }else if(food==='pizza'){
  const q=p.sub(0,0,1.371*(i%4),.032)
  const a=q.p(-.064,0,-.036),b=q.p(0,0,.085),c=q.p(.069,0,-.036)
  q.b.tri(a,b,c,0xe9ae52,M.MATTE,[0,1,0])
  q.pipe([-.061,.005,-.036],[.069,.006,-.036],.012,0xb86d2d,M.MATTE,.014,7)
  q.pole(.007,-.001,.002,.006,.019,0xb33115,M.MATTE,.02,8)
  q.box(-.026,.006,-.016,.019,.012,.013,0x8d3a2f,M.MATTE)
  q.box(.011,.008,.023,.011,.008,.017,fern,M.MATTE)
 }
}
function pepper(q,l){
 q.box(0,.039,0,.231,.064,.142,iron,M.METAL)
 q.box(0,.102,-.021,.146,.126,.032,cream,M.MATTE)
 if(l===2)for(let i=0;i<6;i++)q.box(-.054+.019*i,.167+.006*cos(i),-.016,.013,.025,.008,white,M.MATTE)
 for(let k of [-1,1]){
  q.pole(k*.063,.033,.054,.074,.031,k<0?cream:0x7a3829,M.GLAZE,.027,7)
  q.pole(k*.063,.033,.128,.015,.031,k>0?red:steel,M.METAL,.031,8)
 }
}
// Perforated backs have holes on both faces and turned rails at the
// edges. A printed cutout keeps the pattern light enough for the patio.
function redSeat(p,l){
 const enamel=0xc63422
 p.box(0,.435,0,.428,.028,.423,enamel,M.METAL)
 p.box(0,.416,.003,.434,.021,.389,0xa92619,M.METAL)
 for(let side of [-1,1]){
  const x=.203*side
  p.pipe([x,.017,.187],[x,.442,.177],.019,enamel,M.METAL,.017,7)
  p.pipe([x,.017,-.196],[x,.811,-.211],.018,enamel,M.METAL,.016,7)
  p.pipe([x,.314,.197],[x,.312,-.189],.009,enamel,M.METAL,.009,5)
 }
 p.pipe([-.201,.823,-.211],[.201,.823,-.211],.017,enamel,M.METAL,.017,7)
 p.box(0,.559,-.212,.414,.027,.031,enamel,M.METAL)
 if(!l){p.box(0,.69,-.211,.41,.259,.017,enamel,M.METAL);return}
 const pattern=pic('60 • terrace',109,73,(c,w,h)=>{
  c.fillStyle='#bc2d23';c.fillRect(0,0,w,h)
  c.globalCompositeOperation='destination-out'
  for(let j=0;j<7;j++)for(let k=0;k<11;k++){
   c.beginPath();c.arc(k*9+8+(j%2)*3,j*9+8,2.53,0,pi*2);c.fill()
  }
  c.globalCompositeOperation='source-over'
 })
 for(let a of [0,pi])p.sub(0,-.211,a).front(0,.689,.006,.397,.256,white,M.SIGN,pattern)
}
export function terrace60(f,l,seats,id){
 f.pole(0,0,.008,.036,.312,iron,M.METAL,.28,11)
 f.pole(0,0,.045,.66,.041,iron,M.METAL,.039,8)
 for(let k of [-1,1])f.box(0,.678,.264*k,1.192,.061,.047,iron,M.METAL)
 for(let j=-8;j<=8;j++)f.box(j*.076,.726,0,.072,.041,.788,tint(wood,1.03+.087*sin(j*7+id)),M.MAPLE)
 if(l&&seats.some(s=>s.model))roundPie(f.sub(.013,0,id*.121,.747),l,id+2)
 for(let [k,{seat,model}]of seats.entries()){
  const j=k%2?1:-1,s=k>1?1:-1
  const p=seat.a-f.a+(model?0:.122*sin(k+id))
  redSeat(f.sub(j*.317,s*.608,p),l)
  if(!l||!model)continue
  const q=f.sub(j*.412,s*.213,0,.747)
  serving(q,l,2*id+k+3)
  q.box(j*.133,.004,0,.054,.008,.141,cream,M.MATTE)
  q.box(j*.133,.01,0,.011,.006,.137,steel,M.METAL)
  drink(f.sub(j*.492,s*.056,0,.747),l,id+k)
 }
 if(l)pepper(f.sub(-.29,.013,pi*.5,.747),l)
}
function place(q,l,t,i){
 q.pole(0,0,.011,.045,.299,iron,M.METAL,.266,9)
 q.pole(0,0,.057,.643,.067,iron,M.METAL,.056,8)
 q.box(0,.714,0,t.dx,.057,t.dz,tint(bamboo,.83+sin(i*16)*.036),M.MAPLE)
 if(l){
  const trays=t.seats.filter(v=>v.occupied)
  if(trays.length>1)roundPie(q.sub(t.dx<.8?-.121:0,0,0,.745),l,i)
  else if(trays.length)plateStack(q,l,-.046,.024,.744,.242,cream,2)
  else plateStack(q,l,-.19,-.225,.745,.196,white,3)
  const side=t.dx<.8?-.239:-.478
  if(!trays.length||t.dx>.8)pepper(q.sub(t.dx<.8?.216:side,-.048,0,.746),l)
 }
}
function dining(f,l){
 for(let [i,t] of tables60.entries()){
  place(f.sub(t.x,t.z),l,t,i)
  for(let [j,seat]of t.seats.entries()){
   const {x,z,occupied,bench,plate}=seat,k=Math.sign(z-t.z)
   const s=occupied?0:.031*sin((j-1)*3.033+i)
   if(!bench)mapleSeat(f.sub(x+s,z+s,k===1?pi+s*4:s*4),l)
   if(!l||!occupied)continue
   const u=(x<t.x?-1:1)
   const p=f.sub(plate.x,plate.z,0,plate.top)
   serving(p,l,plate.number)
   p.box(u*.137,.002,.018,.052,.006,.15,cream,M.MATTE)
   if(l===2)p.box(u*.137,.008,.018,.009,.008,.144,steel,M.CHROME)
   drink(p.sub(t.dx>.8?u*.217:-.456,-k*.032),l,i+j)
  }
 }
 f.box(-.28,.426,-13.797,7.197,.097,.687,bean,M.MAPLE)
 f.box(-.303,.263,-13.826,7.227,.332,.568,house,M.PLANK)
 for(let i=0;i<11;i++){
  const x=-3.522+i*.632
  f.box(x,.449,-13.798,.626,.092,.694,tint(0x8e3724,.935+.058*cos(i*27)),M.VINYL)
  f.box(x,.762,-14.057,.621,.654,.092,tint(house,.942+.069*sin(i*131)),M.VINYL)
  if(l)f.box(x,.941,-14.009,.609,.009,.017,0x984833,M.VINYL)
 }
}
function rear(f,l){
 const q=f.sub(0,-9.347)
 q.box(0,2.393,0,7.871,.332,.245,grey,M.PLANK)
 q.box(.731,1.158,0,.249,2.311,.238,grey,M.PLANK)
 q.box(-3.069,1.155,0,.199,2.31,.229,grey,M.PLANK)
 q.box(2.301,.42,-.056,3.03,.832,.447,0x896448,M.PLANK)
 q.box(2.302,.877,-.044,3.274,.109,.542,oak,M.MAPLE)
 q.box(1.103,2.04,0,.082,.978,.123,grey,M.PLANK)
 q.beam([3.188,2.237,0],[3.875,1.769,0],.172,.176,grey,M.PLANK)
 q.beam([.773,1.927,0],[1.121,2.26,0],.123,.154,grey,M.PLANK)
 q.box(2.521,2.501,.143,2.831,.093,.083,grey,M.PLANK)
 for(let x of [-3.07,.731]){
  q.box(x,2.366,.153,.727,.186,.043,0x60584e,M.METAL)
  if(l===2)for(let i=0;i<4;i++)q.disk(x+(i<2?1:-1)*(.233+.069*(i%2)),2.367,.183,.023,.023,iron,M.METAL,8)
 }
 for(let i=0;i<5;i++){
  const p=q.sub(-3.533,-.072,0,.487+i*.379)
  p.box(0,0,0,.745,.043,.453,grey,M.PLANK)
  if(l===2)for(let j=-2;j<=2;j++){
   const x=j*.114
   if(i>1){
    p.pole(x,.02,.021,.136,.041,glass,M.GLASS,.043,7)
    p.pole(x,.019,.148,.013,.044,steel,M.METAL,.044,7)
   }else p.pole(x,.035,.022,.135,.041,0x825135,M.GLAZE,.046,8)
  }
 }
 const p=f.sub(3.831,-12.064,pi/2)
 p.box(0,1.378,0,4.203,2.743,.178,0x995031,M.PLANK)
 p.box(0,.582,.309,4.084,1.127,.662,tint(steel,.794),M.METAL)
 p.box(.148,1.628,.194,2.098,.918,.235,cream,M.STUCCO)
 p.box(.183,1.484,.339,1.852,.143,.219,iron,M.METAL)
 p.front(.127,1.29,.34,1.831,.322,dark,M.MATTE)
 p.box(.133,1.148,.394,2.121,.04,.426,steel,M.METAL)
 p.box(.079,2.205,.196,2.324,.232,.334,steel,M.METAL)
 if(!l)return
 p.front(.136,1.319,.344,1.682,.102,0x9c4819,M.MATTE)
 for(let k=0;k<7;k++){
  const x=-1.755+.582*k
  p.box(x,.552,.646,.564,.946,.029,steel,M.METAL)
  p.box(x,.969,.683,.339,.031,.043,metal,M.METAL)
  p.box(x,.973,.705,.298,.016,.011,steel,M.CHROME)
  p.box(x,1.096,.66,.47,.035,.028,iron,M.METAL)
  p.box(x+.177,1.096,.681,.021,.018,.015,k%3?0xd89f65:red,M.GLOW)
  if(l===2)for(let j=0;j<4;j++)p.box(x,.191+j*.038,.666,.408,.013,.012,metal,M.METAL)
 }
 for(let k=0;k<4;k++){
  const x=-.411+.343*k
  p.box(x,1.274,.378,.313,.019,.087,0x865439,M.STONE)
  p.pole(x,.406,1.286,.035,.105,0x9e4f1e,M.MATTE,.111,12)
  p.pole(x,.407,1.32,.013,.091,0xf0b563,M.MATTE,.087,12)
  if(l===2)for(let j=0;j<3;j++)p.pole(x+.044*cos(j*2),.409+.032*sin(j*2),1.334,.006,.013,red,M.MATTE,.014,7)
 }
 for(let k=0;k<14;k++)p.box(-.878+.146*k,2.193,.373,.113,.148,.038,metal,M.METAL)
 p.box(.077,2.126,.441,2.016,.029,.056,0xffb466,M.GLOW)
 for(let j=0;j<2;j++){
  const t=q.sub(1.537+1.029*j,-.057,.093*j)
  tablet(t,0,0,.941,l)
  t.box(0,1.143,.023,.34,.24,.021,steel,M.METAL)
  t.box(0,1.121,.053,.131,.108,.045,metal,M.METAL)
  t.box(0,1.026,.091,.067,.149,.11,steel,M.METAL)
  t.box(0,.956,.123,.247,.017,.168,steel,M.METAL)
  if(l===2)for(let k=0;k<9;k++)t.box(k*.027-.108,1.227,.036,.013,.021,.01,metal,M.METAL)
 }
 for(let i=0;i<6;i++){
  const p=q.sub(3.266,-.013,.011*sin(i))
  p.box(0,.978+i*.049,0,.413,.047,.409,i%2?0xf5dfbf:0xf2ece0,M.MATTE)
  p.front(0,.978+i*.049,.211,.362,.041,white,M.SIGN,howieMark())
 }
 for(let i=0;i<3;i++){
  const x=-2.683+i*2.13
  f.box(x,1.837,-14.159,1.691,1.234,.048,cream,M.PLANK)
  f.front(x,1.836,-14.132,1.657,1.204,white,M.SIGN,ingredients(2+i))
 }
}
function oilScreen(f,l){
 // Glass in iron channels at the dining-room end of the bar. The
 // olive-colored insert has a brighter meniscus below the upper rail.
 const q=f.sub(.863,-7.879,pi/2)
 for(let y of [.856,1.801])q.box(0,y,0,2.757,.062,.079,iron,M.METAL)
 for(let side of [-1,1])q.box(side*1.249,1.283,0,.034,2.526,.034,iron,M.METAL)
 for(let j=-3;j<=3;j++){
  const x=j*.372
  q.front(x,1.335,0,.362,.89,j%3?0x330000:0x690023,78,[0,0,1,1])
  q.box(x-.184,1.334,0,.009,.908,.037,metal,M.METAL)
  if(l&&j%3===0){
   q.box(x,1.732,0,.363,.008,.033,0xc3ad2e,M.GLAZE)
   for(let i of [-1,1])q.box(x+i*.17,1.312,0,.011,.846,.031,0xa2901c,M.GLAZE)
  }
 }
}
function host(f,l){
 f.box(2.676,.499,-.622,2.287,.957,.722,wood,M.PLANK)
 f.box(2.676,.974,-.628,2.329,.077,.776,bamboo,M.MAPLE)
 if(!l)return
 for(let j=-31;j<=31;j++)f.box(2.676+j*.036,.518,-.254,.027,.877,.035,tint(wood,.814+.144*sin(29*j)),M.PLANK,31)
 for(let j=0;j<3;j++){
  const p=f.sub(1.915+j*.441,-.625,.174*sin(j*2),1.017)
  p.box(0,.023,0,.351,.043,.436,cream,M.MATTE)
  p.flat(0,.046,0,.347,.42,white,M.SIGN,howieCard(j%2))
 }
 tablet(f,3.351,-.647,1.021,l)
}
function floor(q,w,d){
 // One level surface. The matching short pile weaves meet at the
 // edges of the squares without an extra floor behind them.
 const N=13,R=23
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){
  const x=w*((i+.5)/N-.5),z=-d*(j+.5)/R
  const c=i>=7&&j<15?0x463f36:(i+j)%2?0x654934:0x402924
  q.flat(x,0,z,w/N,d/R,tint(c,1+.047*cos(i*3+j*92)),M.FABRIC,[512+i*w/N,j*d/R,512+(i+1)*w/N,(j+1)*d/R])
 }
}
export function howieStock(f,l){
 envelope(f,howie,floor,0xdca487,cork,grey,house)
 host(f,l)
 bar(f,l)
 oilScreen(f,l)
 rear(f,l)
 dining(f,l)
 rafters(f,l)
}
