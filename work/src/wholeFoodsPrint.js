// Hand-drawn labels, enamel department boards and small shelf tickets.
// 365 and Whole Foods Market sell many of these kinds of items. Flavors,
// illustrative prices, colors, size and position are scene dressing.
import {M,pi,min,max,sin,cos,tint,blend,hex,rng,round} from './palette.js'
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
export function packaging(kind,n){
 const i=typeof kind==='number'?kind:String(kind).length+String(kind).charCodeAt(0)%13
 let [c,accent,feature]=schemes[(i*7+n*5)%schemes.length],dark=[0,1,2,5,8,9,11,14].includes((i*7+n*5)%schemes.length)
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
  if(beverage){
   ctx.strokeStyle=spot;ctx.lineWidth=1.3;ctx.strokeRect(5,4,w-10,h-8)
   dot(ctx,47,51,26,hex(blend(c,accent,.36)))
   for(let i=0;i<9;i++){
    const y=63+i*2
    ctx.strokeStyle=fg;ctx.lineWidth=.68
    ctx.beginPath();ctx.moveTo(17,y)
    ctx.quadraticCurveTo(35,39+i*3.1,76,y-8)
    ctx.stroke()
   }
   for(let j=0;j<3;j++){
    const x=32+j*8
    ctx.fillStyle=fg
    ctx.beginPath();ctx.moveTo(x,56);ctx.lineTo(x+1.7,30+j*5)
    ctx.lineTo(x+4.5,54);ctx.fill()
   }
   letters(ctx,wine?'VINTAGE':'CRAFT',47,16,52,7,fg,'Georgia',617,4)
   letters(ctx,title,47,91,76,16,fg,'Georgia',718,.3)
   letters(ctx,wine?'CALIFORNIA':'SMALL BATCH',47,107,56,7,fg,'Sans',530,5.2)
   return
  }
  if(health){
   ctx.fillStyle=spot
   ctx.fillRect(0,100,w,24)
   for(let j=0;j<6;j++){
    ctx.save();ctx.translate(76+j*3,97-j*7);ctx.rotate(-.846)
    dot(ctx,0,0,12,spot,4.8);ctx.restore()
   }
   roundel(ctx,47,24,18)
   letters(ctx,title,47,65,82,21,fg,'Sans',710,.1)
   letters(ctx,'WHOLE BODY',47,85,57,7,fg,'Narrow',642,5)
   return
  }
  // Illustrated food packs. Stagger the solids and a field of ingredients
  // to give the cereal and produce aisles their individual color blocks.
  ctx.fillStyle=spot
  ctx.beginPath()
  ctx.moveTo(0,97);ctx.quadraticCurveTo(47,52+(key%4)*8,w,86)
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill()
  if(key%3===0){
   dot(ctx,48,95,33,fg,19);dot(ctx,48,95,30,art,16)
   for(let i=0;i<19;i++)dot(ctx,48+r.b(-22,22),95+r.b(-9,9),r.b(1.5,4.6),i%3?bg:'#e5d891',r.b(1.5,3.8),r()*3)
  }else if(key%3===1){
   for(let i=0;i<5;i++){
    const x=20+13*i,y=88+sin(i*2.2)*13
    dot(ctx,x,y,13,art,15)
    dot(ctx,x-5,y-6,4,'rgba(255,255,255,.45)',2.3,-.677)
    dot(ctx,x+3,y-14,9,'#6e943d',4,-.664)
   }
  }else{
   for(let i=0;i<18;i++)dot(ctx,r.b(-6,93),r.b(72,121),r.b(3,10),i%2?'#f2ce7e':art,r.b(2,8),r()*4)
  }
  if(coffee||Number(kind)===1&&n<=2)roundel(ctx,47,22,17)
  else if(Number(kind)!==9&&key%3!==2)daily(ctx,31,6,32)
  else for(let j=0;j<4;j++)dot(ctx,39+j*6,19+sin(j)*4,3.8,spot,9,j-.13)
  letters(ctx,title,47,49,85,20,fg,key%2?'Narrow':'Georgia',743,key%2?1:-.6)
  ctx.fillStyle=bg
  ctx.fillRect(6,109,47,10)
  for(let j=0;j<3;j++){ctx.fillStyle=fg;ctx.fillRect(9,111+j*2.4,39-j*7,1)}
  if(key%2===0){
   dot(ctx,80,108,11,'#fcf8de')
   dot(ctx,80,108,8,'#4d7242')
   letters(ctx,'365',80,108,12,5,'white','Narrow',660,.3)
  }
 })
}
