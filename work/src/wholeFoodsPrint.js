// Hand-drawn labels, enamel department boards and small shelf tickets.
// 365 and Whole Foods Market sell many of these kinds of items. Flavors,
// illustrative prices, colors, size and position are scene dressing.
import {M,pi,TAU,min,max,sin,cos,tint,blend,hex,rng,round} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
export const forest=0x145c43,leaf=0x397139,ink=0x222725,paper=0xf0e9d9,grain=0xc4925c,
             silver=0xa9aaa3,steel=0x696b63,wood=0xb77b43,gilt=0xe4b567
export function dot(c,x,y,r,color,R=r,a=0){
 c.fillStyle=color
 c.beginPath()
 c.ellipse(x,y,r,R,a,0,pi*2)
 c.fill()
}
export function letters(c,t,x,y,w,h,color='#fff',font='Sans',bold=650,spacing=1.6){
 textFit(c,t,x,y,w,h,font,bold,color,spacing)
}
export function roundel(c,x,y,r,fill='#12604a',front='#ffffff'){
 dot(c,x,y,r,fill)
 letters(c,'WHOLE',x-.024*r,y-.274*r,r*1.648,r*.416,front,'Georgia',774,-3)
 letters(c,'FOODS',x,y+.137*r,r*1.666,r*.401,front,'Georgia',774,-2)
 letters(c,'MARKET',x+.017*r,y+.54*r,r*1.209,r*.266,front,'Sans',680,7)
 dot(c,x+.048*r,y-.61*r,r*.119,front,r*.06,-.548)
 dot(c,x-.072*r,y-.57*r,r*.073,front,r*.03,.982)
}
export function brand(){
 return pic('whole.circle',144,144,(c,w,h)=>roundel(c,w/2,h/2,70))
}
export function daily(c,x,y,len){
 c.fillStyle='#1f2122'
 c.fillRect(x,y,len,len*.578)
 letters(c,'365',x+len*.5,y+len*.294,len*.936,len*.49,'white','Sans',880,-3)
 c.fillStyle='#fbfaf4'
 c.fillRect(x,y+len*.578,len,len*.194)
 letters(c,'WHOLE FOODS MARKET',x+len*.5,y+len*.673,len*.966,len*.128,'#1c2222','Narrow',720,.4)
}
// Common icons are drawn separately so rack ends and suspended department
// signs can be understood from the opposite end of the aisle.
export function motif(c,id,x,y,r,col='#f6ebbd',bg='#185039'){
 c.save()
 c.translate(x,y)
 c.scale(r/32,r/32)
 c.fillStyle=col
 for(let i=0;i<12;i++){
  c.save()
  c.rotate(i*pi/6)
  if(i%3===2)c.fillRect(-.66,-32,1.32,3.66)
  c.restore()
 }
 c.strokeStyle=col
 c.lineWidth=2.51
 c.lineJoin='round'
 c.lineCap='round'
 let shape=(pts,loop=false)=>{
  c.beginPath()
  c.moveTo(...pts[0])
  for(let p of pts.slice(1))c.lineTo(...p)
  if(loop)c.closePath()
  c.stroke()
 }
 const ring=(cx,cy,s,t=s)=>{
  c.beginPath()
  c.ellipse(cx,cy,s,t,0,0,pi*2)
  c.stroke()
 }
 if(id==='fish'){
  dot(c,-4,0,19,col,9.5,.09)
  shape([[11,-1],[23,-9],[21,12],[11,2]],true)
  dot(c,-16,-1,2,bg)
  shape([[-2,-8],[-7,-14],[6,-7]])
 }else if(id==='bread'){
  c.rotate(-.557)
  ring(0,0,23,11)
  for(let x of [-11,-2,7])shape([[x+4,-8],[x,2]])
 }else if(id==='bean'){
  shape([[-14,-4],[15,-4],[11,11],[6,15],[-8,15],[-13,10],[-14,-4]])
  shape([[15,-2],[21,-1],[21,5],[14,9]])
  for(let x of [-6,3,10])shape([[x,-9],[x-2,-13],[x,-17]])
  shape([[-19,18],[19,18]])
 }else if(id==='wine'){
  shape([[-9,-20],[9,-20],[11,-5],[7,0],[0,3],[-7,0],[-11,-5],[-9,-20]])
  shape([[0,3],[0,17]])
  shape([[-8,18],[8,18]])
  shape([[-10,-10],[10,-8]])
 }else if(id==='cheese'){
  shape([[-20,-2],[12,-17],[21,-4],[21,12],[-20,13]],true)
  shape([[-20,-2],[21,-4]])
  for(let x of [-11,5,14])dot(c,x,x===5?2:6,2.6,col)
 }else if(id==='rose'){
  for(let i=0;i<7;i++){
   c.save()
   c.rotate(i*pi*2/7)
   ring(0,-14,4,8)
   c.restore()
  }
  dot(c,0,0,4,col)
 }else if(id==='meat'){
  c.rotate(-.45)
  shape([[-19,-6],[-10,-12],[10,-12],[19,-5],[19,4],[13,9],[5,8],[-14,13],[-20,8]],true)
  ring(9,-2,5,4)
  shape([[-13,-2],[-1,-6],[-7,2]])
 }else if(id==='slice'){
  shape([[-13,-16],[19,-3],[-6,21]],true)
  shape([[-10,-10],[14,-1]])
  dot(c,4,3,3,col)
  dot(c,-5,7,2,col)
 }else if(id==='crate'){
  shape([[-19,-5],[19,-5],[15,14],[-15,14]],true)
  shape([[-14,-5],[-4,-17],[4,-17],[14,-5]])
  for(let x of [-8,0,8])shape([[x,0],[x,10]])
 }else{
  ring(-6,4,11,14)
  ring(6,4,11,14)
  dot(c,8,-15,8,col,3.6,-.481)
  shape([[0,-5],[-4,-19]])
 }
 c.restore()
}
export function panel(title,sub,icon='',tone=forest,w=368,h=112){
 const key=['whole.dept',title,sub,icon,tone,w,h].join('|')
 return pic(key,w,h,(c,W,H)=>{
  const fill=hex(tone)
  c.fillStyle=fill
  c.fillRect(0,0,W,H)
  const b=icon?H:0,x=(W+b)*.5,d=W-b
  c.fillStyle='rgba(255,255,255,.43)'
  c.fillRect(6,6,W-12,1.2)
  c.fillRect(6,H-7,W-12,1.2)
  if(icon){
   motif(c,icon,.551*H,.498*H,H*.399,'#fff3cd',fill)
   c.fillStyle='rgba(255,255,255,.44)'
   c.fillRect(.987*H,H*.148,1,H*.715)
  }
  letters(c,title,x-.014*d,H*(sub?.379:.514),d*.886,H*(sub?.34:.544),'#fffaf0','Sans',750,2.56)
  if(sub)letters(c,sub,x-.009*d,H*.725,d*.876,H*.172,'#f2deaa','Georgia',492,.58)
 })
}
export function board(q,x,y,z,w,h,title,sub,icon,c,l){
 q.box(x,y,z,w+.038,h+.04,.076,ink,M.METAL)
 q.box(x,y,z+.024,w,h,.043,c,M.MATTE)
 if(l)sign(q,x,y,z+.051,w-.005,h-.005,panel(title,sub,icon,c),0xfaf5ed)
}
export function suspended(q,x,z,y,w,h,title,sub,icon,c,l,top=3.86){
 const v=q.sub(x,z)
 v.box(0,y,0,w+.055,h+.056,.082,wood,M.PLANK)
 for(let s of [-1,1]){
  v.pole(s*w*.371,0,y+h*.5,max(.243,top-y-h*.5),.012,ink,M.METAL,.012,5)
  let f=v.sub(0,0,s<0?pi:0)
  f.front(0,y,.044,w,h,c,M.MATTE)
  if(l)sign(f,0,y,.047,w,h,panel(title,sub,icon,c))
 }
}
export function shelfCard(q,x,y,z,index=0,special=false,w=.116,h=.051){
 const id=['whole.rail',index%9,special].join('|')
 const uv=pic(id,102,48,(c,W,H)=>{
  c.fillStyle=special?'#f3cc47':'#f8f2de'
  c.fillRect(0,0,W,H)
  c.fillStyle=special?'#bb5a34':'#1c684a'
  c.fillRect(0,0,W,7)
  c.fillStyle='#24261f'
  for(let i=0;i<4;i++)c.fillRect(4,12+i*4,39-i*5,1.8)
  for(let i=0;i<13;i++)c.fillRect(5+i*2.71,31,i%3?.87:1.71,11)
  letters(c,(index%9+1)+'.'+['99','49','79'][index%3],73,25,52,23,'#282822','Narrow',760,1)
 })
 q.front(x,y,z,w,h,0xffffff,M.SIGN,uv)
}
export function price(q,x,y,z,w,h,title,qty,unit,c,l,post=true){
 if(post)q.box(x,y-h*.712,z-.008,.036,h*.704,.022,ink,M.METAL)
 q.box(x,y,z,w+.012,h+.014,.026,ink,M.METAL)
 if(!l)return
 const id=['whole.farm',title,qty,unit,c].join('|')
 const uv=pic(id,147,106,(ctx,W,H)=>{
  ctx.fillStyle='#232822'
  ctx.fillRect(0,0,W,H)
  ctx.fillStyle=hex(c)
  ctx.fillRect(4,4,W-8,H*.326)
  letters(ctx,title,W*.5,21,W*.89,H*.204,'#fffbec','Narrow',690,.9)
  letters(ctx,qty,W*.438,H*.674,W*.635,H*.393,'#fdf4ce','Fraunces',675,-1.2)
  letters(ctx,unit,W*.85,H*.716,W*.217,H*.134,'#fdf9e2','Sans',620,.2)
 })
 sign(q,x,y,z+.016,w,h,uv)
}

// A family defines a related run of labels rather than a random scatter
// across an aisle. Different pack shapes share a common implementation.
export const family={
 0:['RICE','LENTILS','OATS','ALMONDS','WALNUTS','PEANUTS','QUINOA','FARRO'],
 1:['COFFEE','DECAF','ESPRESSO','EARL GREY','GREEN TEA','CHAI','MINT','COCOA'],
 2:['OAT O’S','BRAN FLAKES','MUESLI','FROSTED FLAKES','OATMEAL','WAFFLE MIX','GRANOLA','RICE PUFFS'],
 3:['BLACK BEANS','KIDNEY BEANS','LENTIL SOUP','TOMATOES','PINTO BEANS','CORN','CHICKPEAS','PUMPKIN'],
 4:['FUSILLI','ORZO','PENNE','SPAGHETTI','MARINARA','OLIVE OIL','PESTO','ARRABBIATA'],
 5:['SEA SALT','TORTILLA CHIPS','POPCORN','BBQ CHIPS','PRETZELS','RICE CAKES','CRACKERS','PITA CHIPS'],
 6:['GINGER ALE','LEMON SODA','SPRING WATER','SPARKLING','APPLE JUICE','HIBISCUS','MANGO','LEMONADE'],
 7:['HONEY','MAPLE SYRUP','APPLE BUTTER','SALSA','MUSTARD','KETCHUP','TAHINI','VINEGAR'],
 8:['CACAO','DARK CHOCOLATE','ALMOND','BROWNIE MIX','COOKIES','CARAMELS','GRAHAMS','CINNAMON'],
 9:['DOG FOOD','BISCUITS','CAT FOOD','PUPPY','SALMON','CHICKEN','BEEF','TREATS'],
 10:['LAUNDRY','DISH SOAP','GLASS','LAVENDER','WASH','BATH','CITRUS','TISSUE'],
 11:['SEA SALT','PEPPER','GARLIC','CINNAMON','PARSLEY','ROSEMARY','PAPRIKA','TURMERIC'],
 12:['MOISTURIZER','HAND CREAM','FACE WASH','ALOE','SUN CARE','ROSE','HONEY','SHEA'],
 13:['OMEGA 3','B12','VITAMIN C','ZINC','PROTEIN','CALCIUM','B COMPLEX','D3'],
 14:['SHAMPOO','CONDITIONER','BODY WASH','TEA TREE','ARGAN','LAVENDER','COCONUT','GREEN TEA'],
 milk:['WHOLE MILK','LOW FAT','OAT MILK','ALMOND','SOY','KEFIR','YOGURT','CREAM'],
 beer:['LAGER','PALE ALE','PORTER','AMBER','IPA','STOUT','PILSNER','CIDER'],
 frozen:['PIZZA','VEGGIE BURGER','FRIES','RAVIOLI','BURRITO','POT PIE','BROWN RICE','SPINACH'],
 ice:['VANILLA BEAN','STRAWBERRY','MINT CHIP','MANGO','COOKIE DOUGH','MOCHA','CARAMEL','MIXED BERRY'],
 wine:['CHARDONNAY','PINOT NOIR','CABERNET','ROSÉ','RIESLING','PINOT GRIS','SYRAH','MERLOT'],
 juice:['ORANGE','LEMONADE','CARROT','GREEN','GINGER','APPLE','GRAPE','MANGO'],
 cheese:['PARMESAN','FETA','AGED CHEDDAR','MOZZARELLA','BRIE','GOAT CHEESE','SWISS','GOUDA'],
 coffee:['KONA','SUMATRA','ETHIOPIA','LIGHT ROAST','COLOMBIA','DECAF','MEDIUM','FRENCH ROAST']
}
const schemes=[
 [0x2b6052,0xe0b954,0xdb7d47],[0xbe543c,0xefb422,0x9db68c],[0x35619c,0xaac9ba,0xf5a647],
 [0xbed4b8,0x254f43,0xe98144],[0xe4b473,0x73412e,0xa4a442],[0x834c63,0xce9f69,0x703b41],
 [0xe6c448,0x354f6d,0xdd693e],[0xe9e7d8,0xa03337,0x695f47],[0x3f8779,0xe29b4e,0xe4bd96],
 [0x5d3841,0xe8bb84,0x74936e],[0xd9e4e0,0x356da0,0x349451],[0x567496,0xe0a55f,0x9fb46f],
 [0x84a43b,0xfcf0a4,0xe79c1d],[0xd1afac,0x4c3853,0x4e7b66],[0x332f29,0xdfbe7e,0x9d3634],
 [0xedd693,0x525d3d,0xe26837]
]
// Original drawings for the fronts of products. Reuse each little
// illustration at the cooler, in a shopper's cart and on the belt.
function cutFruit(c,x,y,r,tone){
 dot(c,x,y,r,tone)
 dot(c,x,y,r*.87,'#ffe6af')
 for(let i=0;i<9;i++){
  let a=i*TAU/9
  c.beginPath()
  c.moveTo(x,y)
  c.arc(x,y,r*.788,a+.029,a+TAU/9-.039)
  c.closePath()
  c.fillStyle=tone
  c.fill()
 }
}
function sprig(c,x,y,a,size,tone){
 c.save()
 c.translate(x,y)
 c.rotate(a)
 c.scale(size,size)
 c.strokeStyle='#52643d';c.lineWidth=1.64
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-6,-18,1,-41);c.stroke()
 for(let j=0;j<7;j++){
  const t=(j%2===0?1:-1)
  dot(c,-1+t*6,-8-j*5.1,8.8,tone,3.3,.78*t)
 }
 c.restore()
}
function star(c,x,y,r,tone){
 c.fillStyle=tone
 c.beginPath()
 for(let j=0;j<8;j++){
  const a=pi*j/4,t=j%2?r*.291:r
  c.lineTo(x+t*cos(a),y+t*sin(a))
 }
 c.closePath()
 c.fill()
}
function morning(c,n,R){
 dot(c,51,102,36,'rgba(21,17,10,.29)',20)
 c.fillStyle='#e6e8e4'
 c.beginPath();c.moveTo(10,89);c.lineTo(84,89)
 c.quadraticCurveTo(76,121,47,121);c.quadraticCurveTo(21,121,10,89);c.fill()
 dot(c,47,89,38,'#f8f6e9',22)
 dot(c,47,89,34,'#d5b77c',18)
 for(let i=0;i<44;i++){
  const a=R()*TAU,d=Math.sqrt(R()),x=47+cos(a)*30*d,y=88+sin(a)*16*d
  if(n===0||n===7){
   dot(c,x,y,4.6,'#985620',3.7)
   dot(c,x,y-.76,4.2,'#efd49b',3.02)
   dot(c,x,y,2.1,'#815728',1.66)
  }else{
   dot(c,x,y,R.b(2,6.3),R.pick(['#d79c4b','#efbc71','#a76931','#e5a663']),R.b(1.4,3.9),R()*pi)
  }
 }
 if(n===0||n===2||n===6){
  for(let i=0;i<4;i++)dot(c,29+5*i,82+sin(i*1.67)*8,4.8,'#5e4360',5.2)
  for(let i=0;i<3;i++)dot(c,59+5*i,94-4*i,6.4,'#c73c2f',4.5,-.63)
 }
}
function beanSoup(c,n,R){
 const beans=['#3e3433','#944331','#999443','#b73925','#a06643','#e3ba49','#d69e46','#da8031']
 dot(c,48,108,45,'#ece3c6',36)
 dot(c,48,108,41,n===2||n===3?'#8b351a':'#936238',32)
 for(let i=0;i<43;i++){
  const t=R()*TAU,d=Math.sqrt(R()),x=48+d*36*cos(t),y=108+d*27*sin(t)
  const size=n===2||n===5?3:5.51,a=R()*pi
  dot(c,x,y,size,'rgba(41,21,8,.76)',size*.849,a)
  dot(c,x,y-1,size*.963,beans[n],size*.767,a)
  dot(c,x-1.5,y-2.7,1.77,'rgba(255,239,201,.48)',.8,a)
 }
 sprig(c,68,107,.27,.72,'#458539')
}
function pasta(c,n,R){
 if(n===3){
  c.save()
  c.translate(45,87)
  c.rotate(-.286)
  for(let i=-8;i<=8;i++){
   c.fillStyle=i%2?'#c18334':'#f4ca6f'
   c.fillRect(i*3.37,-20+R()*6,3.32,71)
  }
  c.restore()
 }else if(n===1)beanSoup(c,5,R)
 else if(n<4){
  dot(c,47,101,43,'#f7db97',31)
  dot(c,47,101,38,'#a76829',28)
  for(let i=0;i<25;i++){
   const a=R()*TAU,d=Math.sqrt(R()),x=47+cos(a)*31*d,y=101+sin(a)*24*d
   c.save();c.translate(x,y);c.rotate(R()*pi)
   if(n===0)for(let j=-2;j<=2;j++)dot(c,j*3,0,5,'#e4b256',2.19,.918)
   else{
    c.fillStyle='#e6b84e';c.fillRect(-9,-3,17,6)
    dot(c,8,0,1.85,'#98531d',2.87,-.205)
   }
   c.restore()
  }
 }else{
  sprig(c,68,106,-.88,1.26,'#607e32')
  if(n===5||n===6){
   for(let i=0;i<7;i++)dot(c,21+i*8,91+sin(i*2)*13,8,'#415426',12,i)
  }else for(let i=0;i<3;i++){
   const x=22+i*23,y=i===1?104:93
   dot(c,x,y,16,'#b72d1c',15)
   dot(c,x-4,y-7,7,'#ec7553',3.8,-.482)
   star(c,x,y-12,10,'#438232')
  }
 }
}
function milkLine(c,n,title){
 const col=['#b32630','#2c627c','#935838','#cc6c35','#6c8145','#3b7e8a','#6265a0','#625033'][n]
 c.fillStyle=col;c.fillRect(0,0,94,31)
 daily(c,7,5,27)
 letters(c,n===4?'PLANT BASED':'ORGANIC',62,16,48,9,'#f9ecd8','Sans',739,1.7)
 letters(c,title,47,53,83,20,col,n%2?'Georgia':'Narrow',764,.12)
 c.fillStyle=col
 c.beginPath();c.moveTo(-4,88);c.bezierCurveTo(23,109,58,65,97,87);c.lineTo(98,127);c.lineTo(-6,127);c.fill()
 c.fillStyle='#425d36'
 c.beginPath();c.moveTo(-3,96);c.quadraticCurveTo(39,133,97,94);c.lineTo(96,130);c.lineTo(-4,131);c.fill()
 if(n>1&&n<5){
  sprig(c,44,105,-.39,.796,'#b5a254')
  sprig(c,49,102,.314,.842,'#558a4a')
 }else{
  // Red barn, silo and a fence in the foothills.
  c.fillStyle='#f1dfc5';c.fillRect(25,79,37,21)
  c.fillStyle='#be4734';c.fillRect(34,85,16,15)
  c.fillStyle='#81412b'
  c.beginPath();c.moveTo(17,80);c.lineTo(32,67);c.lineTo(52,67);c.lineTo(68,80);c.fill()
  c.fillStyle='#866951';c.fillRect(63,71,10,29)
  dot(c,68,71,5.1,'#b48b65')
  c.fillStyle='#f0efdb'
  c.fillRect(8,101,78,1.7)
  for(let i=0;i<6;i++)c.fillRect(9+i*14,97,1.7,10)
 }
 letters(c,n===6?'PLAIN':'WHOLE FOODS MARKET',47,116,79,6,'#f1e9dd','Sans',628,.9)
}
function illustration(c,kind,n,R,fg,art){
 const beverage=kind===6||kind==='juice'
 if(kind===0){dryGoods(c,n,R);return true}
 if(kind===8){sweets(c,n,R);return true}
 if(kind===7){
  if(n===0||n===1){
   petal(c,34,88,7,.186,23,'#edb242')
   petal(c,66,104,7,.27,17,'#ffeb99')
  }else if(n===3||n===5)pasta(c,4,R)
  else if(n===7||n===2){
   dot(c,46,99,28,'#b92d1a')
   dot(c,56,72,13,'#3e7d48',6,-.414)
   dot(c,34,89,8,'#f88b6f',4,-.673)
  }else dryGoods(c,n,R)
  return true
 }
 if(kind===2){morning(c,n,R);return true}
 if(kind===3){beanSoup(c,n,R);return true}
 if(kind===4){pasta(c,n,R);return true}
 if(kind===1||kind==='coffee'){
  if(kind===1&&n>=3&&n!==7){
   sprig(c,45,127,-.625,1.234,'#3e5f36')
   sprig(c,51,132,.541,1.392,'#78a143')
   dot(c,48,91,18,fg,12)
   dot(c,48,89,14,'#a67342',9)
  }else{
   for(let j=0;j<3;j++){
    c.fillStyle=['#d3a356','#955438','#593e2e'][j]
    c.beginPath();c.moveTo(-7,92+j*11)
    c.lineTo(31,71+j*14);c.lineTo(47,82+j*12)
    c.lineTo(78,69+j*14);c.lineTo(99,88+j*11)
    c.lineTo(98,131);c.lineTo(-7,131);c.fill()
   }
   dot(c,67,78,9,'#f5da95')
   dot(c,44,98,13,'#563126',20,.511)
   c.strokeStyle='#dab084';c.lineWidth=2.29;c.beginPath()
   c.moveTo(52,83);c.bezierCurveTo(36,87,49,105,36,112);c.stroke()
  }
  return true
 }
 if(beverage){
  if(kind==='juice'||n>3||n===1){
   const tone=kind==='juice'?['#e47b15','#e8ad1e','#d55125','#5b934a','#cb9346','#a7553d','#693949','#ea872a'][n]:'#dc9936'
   cutFruit(c,32,98,29,tone);cutFruit(c,71,107,24,tone)
   dot(c,52,83,16,'#568235',5.1,-.68)
  }else{
   for(let i=0;i<6;i++){
    c.strokeStyle=i%2?fg:art;c.lineWidth=3
    c.beginPath();c.moveTo(3,94+i*4.2);c.bezierCurveTo(31,71+i*5,52,112+i*4,92,82+i*6);c.stroke()
   }
   for(let i=0;i<4;i++)dot(c,24+i*8,89-i*5,2+i%2,fg)
  }
  return true
 }
 if(kind===9){
  const pet=n===2||n===4
  dot(c,47,101,28,paperTone)
  c.fillStyle=paperTone
  for(let s of [-1,1]){
   c.beginPath();c.moveTo(47+s*11,80);c.lineTo(47+s*26,pet?63:96)
   c.lineTo(47+s*27,91);c.closePath();c.fill()
   if(!pet)dot(c,47+s*26,85,10,'#68412d',17,-s*.46)
   dot(c,47+s*9,94,3.48,'#483426')
  }
  dot(c,47,103,6,'#36281b',4)
  return true
 }
 if(kind===10){
  for(let i=0;i<12;i++){
   c.strokeStyle='#e9eee8';c.lineWidth=1.63
   c.beginPath();c.arc(R.b(5,94),R.b(77,128),R.b(4,19),0,TAU);c.stroke()
  }
  for(let i=0;i<3;i++)star(c,19+27*i,82+i*7,9,'#fcf6e9')
  return true
 }
 if(kind===11){
  sprig(c,33,118,-.371,1.123,'#40562d');sprig(c,43,122,.58,1.394,'#749544')
  return true
 }
 if(kind==='ice'){
  dot(c,47,104,34,'#f8eacd',31)
  dot(c,47,105,28,n===5||n===4?'#704131':n===2?'#a5cda6':n===1?'#d56b6d':n===7?'#ae5863':'#eed0a2')
  for(let i=0;i<27;i++){
   const s=R()*TAU,r=R()*26
   dot(c,47+cos(s)*r,101+sin(s)*r,R.b(1,3.9),n===4||n===7?'#642848':'#90593b',R.b(1.8,4))
  }
  return true
 }
 if(kind==='frozen'&&n===1){
  dot(c,47,107,37,'#d59a49',12)
  dot(c,47,103,38,'#698528',6)
  dot(c,47,97,36,'#663420',7)
  dot(c,47,92,36,'#bd4323',6)
  dot(c,47,89,37,'#769037',4)
  dot(c,47,84,34,'#e6ad68',14)
  for(let i=0;i<14;i++)dot(c,R.b(25,69),R.b(75,82),1.82,'#f3dbad',.817,R()*pi)
  return true
 }
 if(kind==='frozen'&&n===2){
  for(let i=0;i<16;i++){
   c.save();c.translate(R.b(18,74),R.b(85,111));c.rotate(R.b(-1.23,1.21))
   c.fillStyle='#ab6f2c';c.fillRect(-2.8,-22,6.1,46)
   c.fillStyle='#f4c76c';c.fillRect(-1.27,-22,4.1,43)
   c.restore()
  }
  return true
 }
 if(kind==='frozen'&&n===3){pasta(c,2,R);return true}
 if(kind==='frozen'&&n===4){
  dot(c,47,104,38,'#fff4e4',16)
  for(let j=0;j<2;j++){
   dot(c,j?32:61,92,11,'#e7ba7a',24,-.495)
   dot(c,j?24:53,76,10,'#8e4823',5,-.371)
  }
  return true
 }
 if(kind==='frozen'&&n===5){
  dot(c,47,96,36,'#eeb968',27)
  for(let j=0;j<14;j++)dot(c,47+33*cos(j*TAU/14),96+24*sin(j*TAU/14),8,'#cf8744',6)
  for(let j=-1;j<2;j++)dot(c,47+11*j,91,2,'#925736',9,.531)
  return true
 }
 if(kind==='frozen'&&n===6){dryGoods(c,0,R);return true}
 if(kind==='frozen'&&n===7){
  for(let j=0;j<5;j++)sprig(c,24+9*j,117,.28*sin(j),.867,j%2?'#376629':'#538739')
  return true
 }
 if(kind==='frozen'&&n===0){
  cutFruit(c,47,101,33,'#cc8b4a')
  dot(c,47,101,26,'#e4b864')
  for(let i=0;i<8;i++)dot(c,47+17*cos(i*pi*.25),101+17*sin(i*pi*.25),5,'#be4b28')
  return true
 }
 if(kind===5){
  for(let j=0;j<9;j++){
   const x=R.b(9,84),y=R.b(80,118)
   c.save();c.translate(x,y);c.rotate(R.b(-.81,.78))
   if(n===0||n===1||n===7){
    c.fillStyle='#d89f36';c.beginPath()
    c.moveTo(-8,-9);c.lineTo(13,6);c.lineTo(-11,13);c.fill()
    c.strokeStyle='#f4d483';c.lineWidth=1.71;c.stroke()
   }else dot(c,0,0,13,'#eab75c',8.5)
   c.restore()
  }
  return true
 }
 return false
}
const paperTone='#f8ebdc'

function petal(c,x,y,N,a,r,tone){
 c.save()
 c.translate(x,y)
 c.rotate(a)
 for(let j=0;j<N;j++){
  c.rotate(TAU/N)
  dot(c,r*.722,0,r*.516,tone,r*.206)
 }
 dot(c,0,0,r*.238,'#dda742')
 c.restore()
}
function healthLine(c,kind,n,title,fg,spot,art,R){
 if(kind===13){
  c.fillStyle=spot;c.fillRect(0,0,94,11)
  c.fillStyle=art;c.fillRect(0,97,94,19)
  c.fillStyle=spot;c.fillRect(0,118,94,6)
  daily(c,31,16,32)
  letters(c,title,47,57,84,18,fg,'Narrow',755,2.1)
  letters(c,'SUPPLEMENTS',47,77,57,7,fg,'Sans',607,2)
  for(let i=0;i<15;i++){
   dot(c,27+3*i,89+3.25*sin(i*.357),R.b(1.4,2.3),art)
  }
  letters(c,n===4?'POWDER':'CAPSULES',47,107,58,7,'#fcf5dc','Narrow',691,4)
  return
 }
 if(kind===12){
  sprig(c,78,136,-.245,1.452,spot)
  sprig(c,26,123,-.738,1.319,art)
  petal(c,55,112,n%2?7:13,.4,n%2?21:14,spot)
  daily(c,35,6,24)
  letters(c,title,47,47,83,18,fg,n%2?'Georgia':'Sans',641,1)
  letters(c,'WHOLE BODY',47,68,55,6.8,fg,'Sans',606,3)
  return
 }
 if(n%3===0){
  sprig(c,49,33,.409,.583,art)
  sprig(c,52,45,-.737,.872,spot)
 }else petal(c,47,25,8,.315,16,spot)
 letters(c,title,47,54,84,19,fg,'Georgia',653,.39)
 letters(c,'WHOLE BODY',47,76,61,8,fg,'Narrow',620,5)
 c.fillStyle=spot
 c.fillRect(7,89,80,2)
 for(let j=0;j<3;j++){
  const w=67-j*7
  c.fillRect((94-w)/2,98+j*6,w,2)
 }
}
function beverageLine(c,n,wine,title,fg,bg,spot,art){
 if(wine){
  if(n===2||n===6){
   petal(c,47,48,6,.29,21,spot)
   c.strokeStyle=fg;c.lineWidth=.75
   c.strokeRect(5,5,84,114)
   letters(c,'VINTAGE',47,16,53,8,fg,'Georgia',560,5)
  }else if(n%2){
   sprig(c,47,68,-.52,1.112,spot)
   sprig(c,47,67,.421,.933,spot)
   for(let j=0;j<8;j++)dot(c,29+18*sin(j*1.4)+4*j,42+17*cos(j*1.21),6,n===1?'#f0cf94':n===3?'#dc9388':'#603e58')
   c.fillStyle=spot
   c.fillRect(14,11,66,1.1)
   c.fillRect(18,114,58,1.1)
  }else{
   c.strokeStyle=spot;c.lineWidth=1.3;c.strokeRect(5,4,84,116)
   dot(c,47,51,26,art)
   for(let i=0;i<9;i++){
    const y=63+i*2
    c.strokeStyle=fg;c.lineWidth=.68
    c.beginPath();c.moveTo(17,y)
    c.quadraticCurveTo(35,39+i*3.1,76,y-8)
    c.stroke()
   }
   for(let j=0;j<3;j++){
    const x=32+j*8
    c.fillStyle=fg
    c.beginPath();c.moveTo(x,56);c.lineTo(x+1.7,30+j*5)
    c.lineTo(x+4.5,54);c.fill()
   }
   letters(c,'VINTAGE',47,16,52,7,fg,'Georgia',617,4)
  }
  letters(c,title,47,91,76,17,fg,n%2?'Narrow':'Georgia',708,n%2?2.9:.35)
  letters(c,'CALIFORNIA',47,107,56,7,fg,'Sans',530,5.2)
 }else{
  dot(c,47,41,27,spot)
  for(let j=0;j<12;j++){
   const t=TAU*j/12
   dot(c,47+20*cos(t),41+20*sin(t),8,bg,1.051,t)
  }
  if(n%2===0)motif(c,'crate',47,41,21,fg,art)
  else sprig(c,47,53,.216,.753,art)
  c.fillStyle=fg
  c.fillRect(0,72,94,28)
  letters(c,title,47,86,86,20,bg,'Narrow',789,1.1)
  letters(c,'SMALL BATCH',47,110,66,7,fg,'Sans',591,3.1)
 }
}
function dryGoods(c,n,R){
 const tone=['#e6d8aa','#948441','#ecddbb','#d2964d','#c39969','#e2b165','#f0c480','#e3ba80'][n]
 dot(c,47,96,35,'#956235',26)
 for(let i=0;i<65;i++){
  const t=R()*TAU,d=Math.sqrt(R()),x=47+30*d*cos(t),y=95+21*d*sin(t)
  const a=R()*pi,r=n===3||n===4?5.6:n===6?2:3.77
  dot(c,x,y,r,'#915125',r*.793,a)
  dot(c,x,y-.79,r*.92,tone,r*.607,a)
 }
}
function sweets(c,n,R){
 if(n===0||n===1||n===2||n===3||n===5){
  for(let j=0;j<6;j++){
   const x=28+(j%3)*16,y=j<3?83:101
   c.save();c.translate(x,y);c.rotate(-.162)
   c.fillStyle='#38150f';c.fillRect(-8,-8,16,18)
   c.fillStyle=n===5?'#c88036':'#7f422b';c.fillRect(-7,-7,14,13)
   c.fillStyle=n===5?'#efa756':'#ab6549';c.fillRect(-7,-7,14,2)
   c.restore()
  }
  if(n===2)for(let j=0;j<3;j++)dot(c,42+j*6,113-j*4,10,'#c5884b',4,-.547)
 }else if(n===7){
  for(let j=0;j<3;j++)dot(c,28+18*j,97,7,'#a04e2c',22,-.72)
 }else{
  for(let j=0;j<2;j++){
   const x=j?30:64,y=j?93:96
   dot(c,x,y,21,'#daa156')
   for(let k=0;k<9;k++)dot(c,x+R.b(-13,13),y+R.b(-13,13),R.b(2,3.7),'#74432d')
  }
 }
}

export function packaging(kind,n){
 const i=typeof kind==='number'?kind:String(kind).length+String(kind).charCodeAt(0)%13
 let [c,accent,feature]=schemes[(i*7+n*5)%schemes.length],dark=[0,1,2,5,8,9,11,14].includes((i*7+n*5)%schemes.length)
 if(kind===12||kind===14){
  c=kind===12?[0xeee6dd,0xdbb6b5,0xe6eae4,0xb8cb86,0xdbb96e,0xe37a92,0xefd49a,0x45292e][n]:[0x14736d,0xeadccc,0x482e29,0xc9ebd0,0xeeaf78,0xb3a4d4,0xeddab8,0x486a3d][n]
  dark=kind===12?n===7:n===0||n===2||n===7
  accent=dark?0xede2bd:[0x637745,0xb65b50,0x3e7055,0x365e3c,0xb34026,0x79455c,0x6d4930,0x666126][n]
 }
 if(kind===13){
  c=n===1||n===2||n===4?0x302834:0xe8e6d9
  feature=[0x355796,0x8b3526,0xc96017,0x457d4c,0x6c4640,0x7e578f,0x535473,0x336d86][n]
  accent=blend(feature,0xc7b390,.258)
  dark=c===0x302834
 }
 if(kind==='milk'){c=n<2?0xeeeade:0xe4dbce;dark=false}
 if(kind==='ice'&&n<4){c=[0xefe2b9,0xe8ac9b,0xc0d1bf,0xf0c991][n];dark=false}
 if(kind==='wine'){c=[0xdfd8c6,0x552d30,0xd7c7ad,0xf3e5ce,0xe0cec1,0xd7d4ca,0x362d2a,0x9e8569][n];dark=n===1||n===6}
 return {c,accent,feature,front:dark?0xfef7dd:0x252d29,key:i*8+n}
}
export function wrapper(kind,n){
 n=n%8
 const {c,accent,feature,front,key}=packaging(kind,n),title=family[kind][n]
 const health=Number(kind)>11,wine=kind==='wine',coffee=kind==='coffee'
 const beverage=kind==='beer'||wine
 return pic('whole.wrapper.'+kind+'.'+n,94,124,(ctx,w,h)=>{
  const fg=hex(front),bg=hex(c),spot=hex(accent),art=hex(feature)
  const r=rng(key+489)
  ctx.fillStyle=bg
  ctx.fillRect(0,0,w,h)
  if(beverage)return beverageLine(ctx,n,wine,title,fg,bg,spot,hex(blend(c,accent,.36)))
  if(health)return healthLine(ctx,kind,n,title,fg,spot,art,r)
  if(kind==='milk')return milkLine(ctx,n,title)
  // Illustrated food packs. Stagger the solids and a field of ingredients
  // to give the cereal and produce aisles their individual color blocks.
  ctx.fillStyle=spot
  ctx.beginPath()
  ctx.moveTo(0,97);ctx.quadraticCurveTo(47,52+(key%4)*8,w,86)
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill()
  illustration(ctx,kind,n,r,fg,art)
  if(coffee||Number(kind)===1&&n<=2)roundel(ctx,47,22,17)
  else if(Number(kind)!==9&&key%3!==2)daily(ctx,31,6,32)
  else for(let j=0;j<4;j++)dot(ctx,39+j*6,19+sin(j)*4,3.8,spot,9,j-.13)
  letters(ctx,title,47,49,85,20,fg,key%2?'Narrow':'Georgia',743,key%2?1:-.6)
  ctx.fillStyle=bg
  ctx.fillRect(6,109,47,10)
  for(let j=0;j<3;j++){ctx.fillStyle=fg;ctx.fillRect(9,111+j*2.4,39-j*7,1)}
  if(key%2===0&&kind!==9){
   dot(ctx,80,108,11,'#fcf8de')
   dot(ctx,80,108,8,'#4d7242')
   letters(ctx,'365',80,108,12,5,'white','Narrow',660,.3)
  }
 })
}
