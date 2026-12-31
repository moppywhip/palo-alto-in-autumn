// Original paper illustrations for the theatre and poster collection.
// The titles and dates come from the Stanford programs and gallery.
// None of these spot drawings trace a still, likeness or poster design.
import {pi,TAU,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const ivory='#fff3d3',coal='#182035',scarlet='#b92721',gold='#ffc249',cream='#ffebb0'
const billing='FRED ASTAIRE    •    GINGER ROGERS'
const program=[
 ['Top Hat','Roberta','NOV 19 – 22','3:45    7:30','5:35    9:20'],
 ['Swing Time','Follow the Fleet','NOV 26 – 29','3:35    7:30','5:30    9:25'],
 ['Shall We Dance','Carefree','DEC 3 – 6','3:55    7:30','5:55    9:30']
]
const films={
 hat:['Top Hat',1935],robe:['Roberta',1935],time:['Swing Time',1936],fleet:['Follow the Fleet',1936],
 dance:['Shall We Dance',1937],care:['Carefree',1938],gay:['The Gay Divorcee',1934],rio:['Flying Down to Rio',1933],
 city:['City Lights',1931],general:['The General',1926],speed:['Speedy',1928],
 window:['Rear Window',1954],falls:['Niagara',1953],bus:['Bus Stop',1956],horizon:['Lost Horizon',1937],
 ghost:['The Ghost and Mrs. Muir',1947],night:['That Night in Rio',1941],hot:['Some Like It Hot',1959],
 jewel:['Gentlemen Prefer Blondes',1953],lake:['Leave Her to Heaven',1945],picnic:['Picnic',1955],
 shop:['The Shop Around the Corner',1940],louis:['Meet Me in St. Louis',1944],life:["It’s a Wonderful Life",1946],
 moon:['Moon Over Miami',1941],sing:['Singin’ in the Rain',1952],heaven:['Heaven Can Wait',1943],
 star:['Star Dust',1940],beach:['The Palm Beach Story',1942],nightfall:['On the Waterfront',1954],
 cats:['The Curse of the Cat People',1944],river:['North by Northwest',1959],
 italy:['La finestra sul cortile',1954],arret:["Arrêt d’autobus",1956],
 belge:['Monkey Business',1952],lady:['My Fair Lady',1964],dozen:['Cheaper by the Dozen',1950],
 veil:['The Seventh Veil',1945],ship:['Kidnapped',1938]
}
export const filmName=k=>films[k][0]
export const filmYear=k=>films[k][1]
export const archiveTitles=Object.keys(films)

function line(g,c,w,...points){
 g.strokeStyle=c;g.lineWidth=w
 g.beginPath();g.moveTo(...points[0])
 for(let i=1;i<points.length;i++)g.lineTo(...points[i])
 g.stroke()
}
function spot(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function box(g,c,x=0,y=0,w=280,h=420){
 g.fillStyle=c;g.fillRect(x,y,w,h)
}
function poly(g,c,...points){
 g.fillStyle=c;g.beginPath();g.moveTo(...points[0])
 for(let i=1;i<points.length;i++)g.lineTo(...points[i])
 g.closePath();g.fill()
}
function set(g,x,y,a,draw){
 g.save();g.translate(x,y);g.rotate(a);draw();g.restore()
}
function title(g,t,y,h,c,face='Narrow',w=250,angle=0,shadow=coal){
 set(g,140,y,angle,()=>{
  if(shadow)textFit(g,t,2,h*.055,w,h,face,800,shadow,2)
  textFit(g,t,0,0,w,h,face,800,c,2)
 })
}
function star(g,x,y,r,c,n=4){
 const p=[]
 for(let i=0;i<n*2;i++)p.push([x+cos(i*pi/n)*r*(i%2?.251:1),y+sin(i*pi/n)*r*(i%2?.251:1)])
 poly(g,c,...p)
}
function flare(g,x,y,r,N,c){
 for(let i=0;i<N;i++){
  const a=i*TAU/N,b=a+TAU/N*.488
  poly(g,c,[x,y],[x+r*cos(a),y+r*sin(a)],[x+r*cos(b),y+r*sin(b)])
 }
}
function city(g,y,c,k,lit=true){
 const R=rng(k)
 for(let x=-4;x<280;){
  let h=R.b(28,124),w=R.b(15,34)
  box(g,c,x,y-h,w,h+2)
  if(R()<.34){
   box(g,c,x+.15*w,y-h-11,w*.698,12)
   box(g,c,x+w*.45,y-h-34,2,31)
  }
  if(lit)for(let u=4;u<w-4;u+=6)for(let v=6;v<h-5;v+=11){
   if(R()<.525)box(g,R.pick([gold,ivory,'#e36b43']),x+u,y-v,2.86,5.56)
  }
  x+=w-.75
 }
}
function palms(g,x,y,s,c){
 set(g,x,y,-.115,()=>{
  g.scale(s,s)
  poly(g,c,[-3,0],[5,0],[1,-96],[-1,-96])
  for(let i=0;i<12;i++){
   const b=-.18-i*.242
   set(g,0,-94,b,()=>{
    g.fillStyle=c;g.beginPath();g.moveTo(0,0)
    g.quadraticCurveTo(16,-21,38,0);g.quadraticCurveTo(18,-11,0,0);g.fill()
   })
  }
 })
}
function waves(g,y,c,C){
 box(g,c,0,y,280,420-y)
 const R=rng(y)
 for(let k=0;k<69;k++)box(g,C,R.b(-25,276),R.b(y+4,417),R.b(9,74),R.b(.6,2.65))
}
function hills(g,y,colors){
 const R=rng(683+y)
 for(let [i,c]of colors.entries()){
  const p=[[0,420]]
  for(let x=-1;x<313;x+=25)p.push([x,y+i*39+R.b(-29,26)])
  poly(g,c,...p,[305,420])
 }
}
function beam(g,x,y,a,r,w,c){
 set(g,x,y,a,()=>poly(g,c,[0,0],[-w,-r],[w,-r]))
}
function sparkle(g,k,y0=0,y1=420,n=33){
 const R=rng(k)
 for(let j=0;j<n;j++)star(g,R.b(6,274),R.b(y0,y1),R.b(1.5,5.3),R.pick([ivory,cream,'#ffd38d']))
}
function deco(g,k){
 if(k==='hat'){
  box(g,'#045765')
  for(let x of [15,140,265])beam(g,x,350,(140-x)*.004,448,98,'#a7e1c483')
  sparkle(g,19,49,289,52)
  spot(g,140,176,111,111,'#f89d51')
  for(let i=1;i<9;i++)spot(g,140,175,110-i*2,110-i*2,i%2?gold:'#efa24a')
  set(g,140,161,-.276,()=>{
   spot(g,0,53,109,29,coal)
   spot(g,1,49,107,27,'#596177')
   spot(g,-5,48,101,26,coal)
   poly(g,coal,[-67,-62],[67,-62],[58,46],[-58,46])
   spot(g,0,-62,67,17,'#101226')
   spot(g,0,-63,63,15,'#41405c')
   poly(g,'#45405b',[-59,-52],[-43,-48],[-39,32],[-52,31])
   box(g,'#0d1426',47,-48,9,72)
   spot(g,0,40,58,14,scarlet)
   box(g,scarlet,-58,24,116,16)
   spot(g,0,24,58,11,coal)
   star(g,-44,40,12,ivory)
  })
  set(g,134,243,.421,()=>{
   box(g,ivory,-108,-2,222,5)
   box(g,'#522331',-122,-4,45,9);box(g,'#522331',108,-4,15,9)
   box(g,gold,-80,-5,12,11);star(g,-74,-4,13,ivory)
  })
  poly(g,scarlet,[-4,303],[292,254],[290,424],[-2,426])
  title(g,'TOP HAT',322,69,ivory,'Narrow',244,-.159)
  title(g,billing,31,16,ivory,'Narrow',231,0)
  title(g,'Music by Irving Berlin',378,17,cream,'Script',212,-.115,null)
 }else if(k==='robe'){
  box(g,'#ffdfa5')
  spot(g,211,158,105,105,'#f58868')
  city(g,336,'#ad5955',139,false)
  // A dress form, a string of pearls and the arc of a shop window.
  const plum='#582552'
  for(let s of [-1,1]){
   g.fillStyle=plum;g.beginPath();g.moveTo(208,76)
   g.quadraticCurveTo(207,194,208+s*56,271);g.lineTo(208+s*38,271)
   g.quadraticCurveTo(206,207,208,76);g.fill()
  }
  for(let i of [147,180,212])box(g,plum,207-(i-95)*.197,i,(i-95)*.394,6)
  city(g,391,plum,611)
  g.fillStyle='#39213b';g.beginPath();g.moveTo(81,74);g.lineTo(97,74)
  g.bezierCurveTo(87,109,143,84,118,136);g.bezierCurveTo(84,184,127,174,181,303)
  g.lineTo(9,303);g.bezierCurveTo(68,173,82,175,58,134);g.bezierCurveTo(33,82,86,115,81,74);g.fill()
  for(let i=0;i<6;i++)poly(g,i%2?'#603650':'#972855',[56+i*15,306],[81+i*17,306],[80+i*5,169])
  for(let i=0;i<=24;i++)spot(g,64+2*i,101+29*sin(pi*i/24),2.8,2.8,ivory)
  star(g,113,112,12,ivory)
  box(g,plum,0,0,280,51);title(g,billing,28,18,cream,'Serif',241,0,null)
  set(g,140,323,-.19,()=>{
   box(g,'#cb3648',-179,-44,358,88)
   box(g,ivory,-161,-37,322,2)
   box(g,ivory,-161,37,322,2)
  })
  title(g,'Roberta',325,66,ivory,'Script',232,-.19,plum)
 }else if(k==='time'){
  box(g,'#284881')
  flare(g,89,215,550,24,'#4269a8')
  sparkle(g,104)
  for(let [r,c]of [[94,coal],[89,gold],[84,cream],[79,ivory]])spot(g,133,189,r,r,c)
  for(let j=0;j<12;j++){
   const a=pi*j/6
   textFit(g,String(j||12),133+sin(a)*66,189-cos(a)*66,18,15,'Serif',700,coal)
  }
  for(let p of [[133,189],[171,216],[91,163]])line(g,coal,5,[133,189],p)
  spot(g,133,189,7,7,scarlet)
  for(let s of [-1,1])set(g,133,230,s*.461,()=>{
   poly(g,coal,[0,-6],[s*55,-22],[s*53,22],[2,5])
   spot(g,0,0,11,11,scarlet)
  })
   title(g,'SWING',69,61,ivory,'Fraunces',241,-.159)
   title(g,'TIME',301,74,gold,'Fraunces',231,-.159)
   title(g,billing,372,16,ivory)
 }else if(k==='fleet'){
  box(g,'#70acbc')
  spot(g,191,154,72,72,cream)
  city(g,248,'#308496',434,false)
  waves(g,246,'#1b4c76','#a8d6d8')
  for(let x of [58,144]){
   box(g,coal,x,89,4,120)
   poly(g,scarlet,[x,93],[x+26,107],[x,113])
  }
  poly(g,coal,[20,192],[253,152],[201,249],[52,249])
  poly(g,ivory,[46,187],[41,146],[137,135],[145,170])
  poly(g,cream,[21,193],[253,151],[241,171],[24,203])
  for(let j=0;j<8;j++)spot(g,36+j*25,211-j*4,4,4,gold)
  for(let j=0;j<6;j++)box(g,coal,50+j*14,154,9,13)
  for(let i=0;i<5;i++)line(g,ivory,4,[92+i*29,253+i*4],[239+i*14,254+i*4])
   title(g,billing,43,17,coal,'Narrow',225,0,null)
   title(g,'Follow the',288,38,cream,'Script',208,-.147)
   title(g,'FLEET',347,62,scarlet,'Narrow',244,-.147,ivory)
 }
}
function stage(g,k){
 if(k==='dance'){
  const c='#7c2443'
  box(g,c)
  for(let i=-3;i<=3;i++){
   const x=140+66*i
   poly(g,'#aa3d54',[x,0],[x+55,0],[140,269])
  }
  sparkle(g,19,6,180)
  // Satin lapels and the curve of the footlights.
  spot(g,140,213,111,111,cream)
  poly(g,coal,[23,284],[35,170],[111,128],[163,128],[246,170],[260,284])
  poly(g,ivory,[83,145],[140,273],[197,145],[149,119],[114,129])
  for(let i=0;i<3;i++)spot(g,140,192+18*i,3,4,coal)
  for(let s of [-1,1]){
   set(g,140,159,s*.235,()=>{
    poly(g,c,[0,0],[s*34,-15],[s*32,12],[0,3])
    spot(g,0,0,9,9,scarlet)
   })
   poly(g,'#4d4b60',[140+s*49,145],[140+s*80,180],[140+s*51,182],[140+s*67,202],[140,276])
  }
  box(g,coal,0,276,280,144)
  for(let i=0;i<9;i++)spot(g,19+i*30,276,6,6,gold)
  title(g,billing,36,16,ivory,'Narrow',242,0,null)
   title(g,'Shall We',76,41,cream,'Script',203,-.084)
   title(g,'DANCE',340,60,ivory,'Fraunces',226,-.074,c)
 }else if(k==='care'||k==='picnic'){
  const care=k==='care'
  box(g,care?'#f2b563':'#af514a')
  flare(g,122,257,433,22,care?'#ffd48b':'#d57c51')
  hills(g,263,['#779d66','#437967','#28565c'])
  if(care){
   for(let s of [-1,1]){
    const a=s*.406
    set(g,130,206,a,()=>{
     box(g,coal,-2,-118,5,173)
     box(g,'#83422b',-5,-128,11,56)
     spot(g,-s*11,59,19,7,coal)
    })
   }
   spot(g,109,294,48,6,'#244443')
   spot(g,91,272,24,24,ivory)
   for(let j=0;j<=4;j++)for(let x=0;x<j;x++)spot(g,103-x*6,265+j*5,2,2,'#baaa81')
   title(g,billing,42,15,coal,'Narrow',243,0,null)
   title(g,'Carefree',338,51,cream,'Script',219,-.104)
  }else{
   for(let i=0;i<8;i++)for(let j=0;j<5;j++){
    poly(g,(i+j)%2?ivory:scarlet,[14+i*21+j*5,282+j*8],[35+i*21+j*5,282+j*8],[40+i*21+j*5,290+j*8],[19+i*21+j*5,290+j*8])
   }
   for(let i=0;i<2;i++)spot(g,116,255,34-i*5,38-i*5,i?'#cc704b':coal)
   box(g,'#a35c33',73,255,89,41)
   for(let i=1;i<6;i++)box(g,'#d3a469',74,252+7*i,86,3)
   for(let x of [190,236])palms(g,x,267,1.143,coal)
   title(g,'PICNIC',93,61,ivory,'Serif',248,-.129)
   title(g,'WILLIAM HOLDEN   •   KIM NOVAK',360,16,cream)
  }
 }else if(k==='beach'){
  box(g,'#f9d089')
  spot(g,218,132,47,47,ivory)
  waves(g,178,'#238d8f','#60b4ab')
  poly(g,'#fee2a8',[0,224],[280,263],[280,420],[0,420])
  poly(g,'#974d39',[0,298],[280,266],[280,420],[0,420])
  poly(g,coal,[184,194],[245,194],[229,204],[192,204])
  line(g,coal,2,[212,193],[212,135])
  poly(g,ivory,[181,187],[208,139],[208,187])
  poly(g,scarlet,[214,152],[232,188],[214,188])
  spot(g,123,255,67,5,'#b56648')
  set(g,93,181,-.186,()=>{
   box(g,coal,-2,-58,5,132)
   for(let j=0;j<6;j++){
    const x=-78+26*j,c=j%2?ivory:scarlet
    poly(g,c,[0,-51],[x+26,-6],[x,-6])
    spot(g,x+13,-6,13,9,c)
   }
  })
  title(g,'THE PALM',62,51,coal,'Fraunces',238,-.082,ivory)
  title(g,'Beach Story',329,54,ivory,'Script',237,-.071)
 }else if(k==='rio'||k==='night'){
  const color=k==='rio'?'#fa8245':'#47345c'
  box(g,color)
  if(k==='night')sparkle(g,243)
  spot(g,161,181,98,98,k==='night'?cream:'#ffe18c')
  hills(g,240,['#82728d','#584672','#3b344e'])
  waves(g,265,'#2c5b79','#457a8b')
  palms(g,265,318,2.023,coal);palms(g,38,308,1.383,coal)
  if(k==='rio'){
   set(g,137,178,-.29,()=>{
    spot(g,0,0,91,11,coal);spot(g,38,-8,21,9,coal)
    poly(g,coal,[-8,-6],[-68,-59],[-42,-55],[42,0],[-11,45],[-59,52])
    poly(g,coal,[-53,-2],[-96,-31],[-82,2])
    spot(g,91,0,2,32,coal)
    for(let j=-2;j<6;j++)spot(g,-19+j*10,0,2.2,2.2,ivory)
   })
   title(g,billing,35,16,ivory,'Narrow',239)
   title(g,'Flying Down to',286,36,cream,'Script',218,-.117)
   title(g,'RIO',350,61,'#ff7d3a','Fraunces',179,-.117)
  }else{
   title(g,'That Night',66,51,cream,'Script',217,-.216)
   title(g,'IN  RIO',326,52,gold,'Narrow',186,-.153)
  }
 }else if(k==='hot'||k==='jewel'||k==='star'){
  const gem=k==='jewel'
  box(g,gem?'#e194b0':k==='star'?'#0e3152':'#a9262b')
  for(let i=0;i<9;i++)beam(g,140,340,(i-4)*.152,504,28,'#ffbb8a40')
  sparkle(g,971,8,363,56)
  if(gem){
   for(let i=0;i<30;i++){
    const x=i*9+9
    spot(g,x,86+176*sin(pi*i/29),8,8,'#92454f')
    spot(g,x,84+176*sin(pi*i/29),7,7,ivory)
   }
   poly(g,coal,[78,158],[114,126],[161,126],[202,158],[140,230])
   poly(g,'#93d3ce',[85,157],[116,129],[162,129],[195,157],[140,221])
   poly(g,ivory,[85,157],[139,130],[115,157],[139,221])
   poly(g,'#34789d',[139,221],[162,157],[195,157])
   star(g,181,145,22,ivory)
   title(g,'GENTLEMEN',52,34,scarlet,'Narrow',217,.078,ivory)
   title(g,'PREFER',302,36,ivory)
   title(g,'BLONDES',353,42,gold,'Fraunces',228,-.087)
  }else if(k==='star'){
   star(g,140,217,113,gold,5)
   star(g,140,217,93,scarlet,5)
   star(g,140,217,70,coal,5)
   title(g,'LINDA DARNELL',46,22,ivory)
   title(g,'STAR',169,47,cream,'Fraunces',181,-.23)
   title(g,'DUST',237,56,cream,'Fraunces',179,-.23)
  }else{
   set(g,76,231,-.64,()=>{
    box(g,coal,-5,-5,107,19)
    poly(g,coal,[86,-4],[153,-58],[153,56],[86,14])
    spot(g,149,-1,9,56,gold)
    spot(g,150,-1,6,44,coal)
    spot(g,30,9,48,17,coal)
    box(g,gold,0,2,85,5)
    for(let j=0;j<3;j++)box(g,gold,17+j*15,-16,8,37)
   })
   title(g,'SOME LIKE IT',73,41,ivory,'Narrow',238,-.179)
   title(g,'HOT',329,76,gold,'Narrow',217,-.179)
  }
 }
}

function railcar(g,k){
 const loco=k==='general',bus=k==='bus',trolley=k==='speed'
 const ink=loco?'#2f2731':'#162036'
 box(g,bus?'#edbc78':loco?'#ffe4a3':'#f6a559')
 spot(g,179,133,75,75,loco?'#d04a2e':ivory)
 if(trolley)city(g,266,'#8c4c45',609,true)
 else hills(g,185,['#c69767','#7f5450','#444058'])
 if(trolley){
  line(g,ink,2,[0,118],[280,87])
  line(g,ink,4,[134,172],[178,101])
 }
 set(g,136,226,trolley?-.093:0,()=>{
  for(let x of [-69,66]){
   spot(g,x,33,23,23,ink)
   spot(g,x,33,14,14,gold)
   spot(g,x,33,7,7,ink)
  }
  if(bus){
   // Streamlined coach with a stepped roof and slanted side windows.
   poly(g,'#1d555c',[-118,33],[-112,-46],[-99,-58],[35,-58],[53,-44],[91,-44],[110,-27],[121,10],[121,33])
   poly(g,ivory,[-114,-2],[118,-2],[122,26],[-118,26])
   line(g,scarlet,5,[-112,8],[118,8])
   for(let i=0;i<7;i++){
    const x=-106+28*i
    poly(g,i%3?cream:gold,[x,-9],[x+5,-37],[x+27,-37],[x+22,-9])
   }
   poly(g,ivory,[90,-10],[95,-37],[107,-23],[111,-10])
   box(g,'#1d555c',94,-3,4,34)
   for(let i=0;i<3;i++)box(g,ivory,-84+i*15,-51,9,4)
   spot(g,118,16,5,6,gold)
   for(let x of [-69,66]){
    spot(g,x,33,18,18,ink)
    spot(g,x,33,11,11,cream)
   }
   return
  }
  box(g,ink,-121,-41,243,75)
  if(loco){
   for(let i=0;i<10;i++)spot(g,83-i*13,-97-24*sin(i*.278),10+i*1.214,9+i*1.813,'#73606b')
   box(g,ink,72,-87,22,54)
   box(g,ink,65,-89,37,12)
   box(g,ink,-103,-82,72,49)
   box(g,cream,-86,-68,41,29)
   box(g,ink,-108,-85,82,7)
   for(let i=0;i<3;i++)line(g,gold,3,[-78,33+i*3],[66,26+i*3])
   spot(g,96,-31,7,7,gold)
  }else{
   box(g,scarlet,-114,-34,229,54)
   box(g,ink,-105,-52,213,24)
   box(g,cream,-113,4,229,6)
   for(let i=0;i<7;i++)box(g,i%3?cream:gold,-105+31*i,-35,22,32)
   box(g,gold,-58,-49,116,8)
  }
 })
 if(bus){
  title(g,'BUS STOP',72,59,scarlet,'Narrow',239,-.13,ivory)
  title(g,'MARILYN MONROE',344,19,cream)
 }else if(loco){
  title(g,'BUSTER KEATON',34,18,ink,'Narrow',197,0,null)
  title(g,'THE GENERAL',337,49,ivory,'Narrow',251)
 }else{
  title(g,'HAROLD LLOYD',42,27,ink,'Narrow',184,0,null)
  title(g,'SPEEDY',334,66,gold,'Narrow',245,-.16)
 }
}

function landscape(g,k){
 box(g,k==='falls'?'#b9d8cf':k==='horizon'?'#ffc568':'#594263')
 spot(g,164,124,81,81,k==='ghost'?ivory:'#ed9053')
 hills(g,196,['#c28462','#8c5755','#543949','#392b47'])
 if(k==='horizon'){
  for(let x of [12,88,177,262]){
   const y=x===88?93:132
   poly(g,coal,[x-90,266],[x,y],[x+82,266])
   poly(g,ivory,[x-34,y+64],[x,y],[x+27,y+54],[x+7,y+36],[x,y+55],[x-6,y+39])
  }
  title(g,'RONALD COLMAN',39,20,coal,'Narrow',225,0,null)
  title(g,'LOST',300,35,gold,'Serif',156)
  title(g,'HORIZON',351,53,ivory,'Narrow',235)
 }else{
  waves(g,257,'#257882','#6baaa4')
  if(k==='falls'){
   const R=rng(73)
   for(let x=21;x<238;x+=6)box(g,R.pick(['#6aa7a9','#9dc8b8',ivory]),x,178-27*sin(x*.014),7,147)
   for(let i=0;i<46;i++)spot(g,R.b(0,280),R.b(271,316),16,14,R.pick([ivory,'#ccdfd8']))
   box(g,coal,0,319,280,101)
   title(g,'NIAGARA',65,58,scarlet,'Narrow',244,.094,ivory)
   title(g,'MARILYN MONROE',360,21,ivory)
  }else if(k==='ghost'){
   poly(g,coal,[0,307],[162,221],[280,262],[280,420],[0,420])
   poly(g,ivory,[128,254],[141,121],[159,121],[172,244])
   box(g,coal,133,112,34,35)
   box(g,gold,136,119,28,16)
   poly(g,coal,[122,113],[149,92],[179,113])
   poly(g,'#ffd26b8b',[160,125],[284,139],[284,205])
   title(g,'THE GHOST',49,39,cream,'Serif',231)
   title(g,'and Mrs. Muir',336,45,ivory,'Script',231,-.154)
  }else{
   for(let x of [25,63,239])for(let j=0;j<4;j++)poly(g,coal,[x,84+j*24],[x-29,163+j*24],[x+29,163+j*24])
   title(g,'LEAVE HER',63,35,ivory,'Narrow',210)
   title(g,'TO HEAVEN',342,49,gold,'Narrow',244,-.234)
  }
 }
}
function skyline(g,k){
 const mint='#87d2bd'
 box(g,k==='shop'?'#235044':'#172c43')
 spot(g,177,153,76,76,k==='moon'||k==='life'?ivory:'#cf5747')
 sparkle(g,785,0,160,38)
 city(g,268,'#384458',88,false)
 city(g,325,'#0e1926',37)
 box(g,coal,0,323,280,99)
 if(k==='window'||k==='shop'){
  const shop=k==='shop'
  box(g,shop?'#224a3a':'#562433',10,99,260,206)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
   const x=i*60+27,y=114+j*64
   box(g,'#c67950',x-2,y-2,51,57)
   box(g,j===1&&i===2?gold:coal,x,y,47,53)
   line(g,'#c67950',2,[x,y+21],[x+47,y+21])
   if(!shop)line(g,'#c67950',2,[x+22,y],[x+22,y+53])
   if((i+j)%3)box(g,shop?'#aa372d':'#96412e',x,y,47,7)
  }
  if(shop){
   for(let j=0;j<15;j++)box(g,j%2?scarlet:cream,12+j*17,103,17,30)
   sparkle(g,548,115,318,35)
   title(g,'THE SHOP',49,44,ivory,'Narrow',206)
   title(g,'Around the Corner',352,38,cream,'Script',241)
  }else{
   title(g,'REAR',48,53,cream,'Fraunces',175)
   title(g,'WINDOW',349,58,scarlet,'Narrow',241,-.107,ivory)
  }
 }else if(k==='life'||k==='moon'){
  if(k==='moon'){
   palms(g,84,294,1.802,coal)
   waves(g,244,'#116d87',mint)
   title(g,'MOON',66,49,ivory,'Serif',231)
   title(g,'Over Miami',327,51,gold,'Script',223,-.14)
  }else{
   star(g,140,129,88,gold,5)
   star(g,140,129,57,cream,5)
   sparkle(g,825,0,294,84)
   title(g,'It’s a',250,25,ivory,'Script',118,-.073)
   title(g,'Wonderful',308,58,ivory,'Script',238,-.073)
   title(g,'LIFE',364,37,gold,'Serif',193)
  }
 }else if(k==='sing'){
  for(let i=0;i<20;i++)line(g,'#a6ccc5',1.4,[30+i*18,12],[i*18-66,315])
  set(g,129,162,-.32,()=>{
   g.strokeStyle=gold;g.lineWidth=8;g.beginPath();g.moveTo(0,-35);g.lineTo(0,76)
   g.bezierCurveTo(0,105,33,105,33,78);g.stroke()
   g.fillStyle=scarlet;g.beginPath();g.arc(0,6,85,pi,TAU);g.fill()
   for(let i=0;i<4;i++)spot(g,-64+i*42,6,21,8,cream)
  })
  title(g,'Singin’ in',295,46,ivory,'Script',212,-.1)
  title(g,'THE RAIN',353,57,gold,'Narrow',241,-.1)
 }else if(k==='cats'){
  for(let s of [-1,1]){
   const c='#050d1a'
   poly(g,c,[140+s*104,320],[140+s*100,99],[140+s*124,29],[140+s*130,328])
   for(let j=0;j<9;j++)line(g,c,4,[140+s*117,192],[140+s*47,143-j*12],[140+s*34,137-j*14])
  }
  title(g,'THE CURSE OF THE',288,17,ivory)
  title(g,'CAT PEOPLE',344,57,gold,'Narrow',247,-.144)
 }else if(k==='river'){
  set(g,140,179,-.478,()=>{
   for(let i=0;i<4;i++)set(g,0,0,i*pi/2,()=>{
    poly(g,i===0?scarlet:ivory,[0,0],[22,0],[0,-119])
    poly(g,gold,[0,0],[-22,0],[0,-119])
   })
  })
  title(g,'NORTH BY',47,34,ivory)
  title(g,'NORTHWEST',339,41,gold,'Narrow',239,-.241)
 }else{
  for(let i=0;i<3;i++)beam(g,186,246,.225-.425*i,361,34,'#f9e6ac6c')
  city(g,329,'#121525',611)
  title(g,'CITY LIGHTS',65,63,gold,'Narrow',249,-.13)
  title(g,'CHARLIE CHAPLIN',359,29,cream)
 }
}

// Not all the paper in the gallery was printed for an American release.
// Use each country's title on its own plate, with English labels below.
function overseas(g,k){
 if(k==='italy'){
  box(g,'#131827')
  for(let i=0;i<3;i++){
   box(g,['#766755','#993537','#d99651'][i],16+i*95,126-i*17,81,248)
   for(let j=0;j<7;j++)for(let m=0;m<3;m++){
    const x=21+95*i+24*m,y=131-i*17+36*j
    box(g,'#261b2d',x,y,22,30)
    const bright=j===3&&m===1&&i===1
    if(bright||((m+i)*4+j)%3)box(g,bright?'#fff0a4':'#554550',x+4,y+4,14,22)
   }
  }
  // A camera iris cut from six interlocking pieces of night sky.
  spot(g,136,214,91,91,'#1c1623')
  spot(g,136,214,86,86,'#f9ba67')
  spot(g,136,214,82,82,'#141928')
  for(let j=0;j<6;j++)set(g,136,214,j*pi/3,()=>{
   poly(g,['#394151','#564458','#665768','#716270','#474259','#414961'][j],
    [0,-76],[53,-51],[72,-11],[53,17],[30,2],[40,-18])
   line(g,'#f4b055',1.22,[0,-76],[40,-18])
  })
  spot(g,136,214,31,31,'#911e23')
  spot(g,136,214,19,19,'#ffcf6e')
  star(g,143,205,19,ivory)
  poly(g,'#151720',[0,296],[280,340],[280,420],[0,420])
  title(g,'LA FINESTRA',52,43,ivory,'Narrow',239,-.077)
  title(g,'SUL CORTILE',98,45,'#e1553e','Narrow',244,-.077,ivory)
  title(g,'ALFRED HITCHCOCK',351,21,gold,'Narrow',210,.117)
 }else if(k==='arret'){
  box(g,'#4c747b')
  spot(g,63,135,52,52,'#f4cea3')
  hills(g,176,['#a4a4a4','#6b8793','#273a4e'])
  poly(g,'#f4ddd1',[0,245],[128,231],[280,256],[280,377],[0,396])
  line(g,'#16364a',4,[171,111],[171,270])
  box(g,'#b32d37',123,123,96,74)
  box(g,'#f6b26a',130,130,82,60)
  box(g,'#b32d37',134,134,74,52)
  textFit(g,'BUS',170,160,62,31,'Narrow',630,ivory,7)
  poly(g,'#327283',[0,391],[98,238],[121,238],[254,391])
  for(let i=0;i<5;i++)box(g,'#f0e1c1',110+2*i,240+9*i*i,1+2*i,3+5*i)
  const R=rng(542)
  for(let i=0;i<327;i++){
   const x=R.b(0,283),y=R.b(0,340)
   line(g,'#f7eee3ad',R.b(1.12,2.62),[x,y],[x+4,y+7])
  }
  title(g,'ARRÊT',46,41,ivory,'Fraunces',165)
  title(g,'D’AUTOBUS',93,40,ivory,'Fraunces',241)
  set(g,140,351,-.076,()=>box(g,scarlet,-159,-23,304,46))
  title(g,'MARILYN MONROE',350,22,ivory,'Narrow',226,-.076,null)
 }else{
  box(g,'#e7f1c6')
  for(let i=-4;i<17;i++)line(g,'#b2cfaa',.858,[0,i*23],[280,135+i*23])
  const green='#10453f',sky='#468c7d'
  // A chemistry bench, fizzy potion and a pair of spectacles.
  spot(g,140,189,116,116,'#e6bf39')
  for(let j=0;j<14;j++){
   const x=48+j*31%187,y=132+Math.floor(j/6)*29
   const r=[13,21,6][j%3]
   spot(g,x,y,r,r,j%3?'#e8db97':'#fac765')
  }
  set(g,125,192,.244,()=>{
   for(let i=0;i<2;i++){
    const m=i*5
    poly(g,i?ivory:green,[-23+m,-74],[23-m,-74],[23-m,-4],[92-m,87-m],
     [-96+m,87-m],[-23+m,-4])
   }
   box(g,green,-29,-79,58,10)
   poly(g,sky,[-46,36],[13,19],[59,50],[78,76],[-82,76])
   for(let i=-5;i<=5;i++)spot(g,11*i,48+18*cos(7*i),4,4,'#cde5b8')
  })
  set(g,171,251,-.146,()=>{
   for(let s of [-1,1]){
    spot(g,s*34,0,28,22,green);spot(g,s*34,0,23,17,'#fdf4a9')
    line(g,green,5,[s*57,-10],[s*72,-36],[s*80,-33])
    line(g,ivory,3,[s*36,-9],[s*27,-1])
   }
   line(g,green,6,[-8,0],[0,-4],[10,0])
  })
  title(g,'FAIS PAS',43,41,scarlet,'Narrow',193,-.109,ivory)
  title(g,'LE SINGE !',89,48,scarlet,'Narrow',246,-.109,ivory)
  title(g,'HANG DE AAP NIET UIT!',321,25,green,'Narrow',239,0,null)
  title(g,'MONKEY BUSINESS',359,16,scarlet,'Serif',194,0,null)
 }
}

function galleryArt(g,k){
 if(k==='lady'){
  const plum='#742d53'
  box(g,'#fff0c4')
  poly(g,'#f09ca3',[0,0],[280,0],[0,238])
  for(let i=0;i<15;i++)line(g,'#b47a7543',2,[0,i*18],[280,86+i*18])
  set(g,134,187,.245,()=>{
   line(g,plum,5,[0,-94],[0,102],[-11,114],[-23,106],[-23,99])
   for(let j=-4;j<4;j++){
    const x=118*j/4,t=x+29.5,y=x*x/2150,z=t*t/2150
    g.fillStyle=j%2?ivory:plum
    g.beginPath();g.moveTo(0,-79)
    g.quadraticCurveTo(.817*x,-68,x,y)
    g.quadraticCurveTo((x+t)/2,20,t,z)
    g.quadraticCurveTo(.817*t,-68,0,-79);g.fill()
    spot(g,x,y,2.9,2.9,'#a57446')
   }
   spot(g,118,6.48,2.9,2.9,'#a57446')
   star(g,0,-79,17,'#d08050')
   spot(g,0,-79,7,7,plum)
  })
  for(let i=0;i<7;i++){
   const x=33+i*36,y=254+19*sin(i*5.7)
   line(g,'#6d8463',3,[x,y],[115,347])
   spot(g,x+14,y+26,18,7,'#648a64',.765)
   for(let j=0;j<7;j++){
    const a=j*TAU/7
    spot(g,x+10*cos(a),y+10*sin(a),10,7,i%2?'#c34a58':'#a9394b',a)
   }
   spot(g,x,y,6,6,'#fac859')
  }
  title(g,'My Fair',58,49,ivory,'Script',201,-.164,plum)
  title(g,'LADY',317,62,plum,'Fraunces',228,-.117,ivory)
  title(g,'AUDREY HEPBURN   •   REX HARRISON',369,14,plum,'Narrow',243,0,null)
 }else if(k==='dozen'){
  box(g,'#ffdc79')
  const colors=['#802637','#0d6553','#e68027','#173b51']
  for(let j=0;j<12;j++){
   const x=48+61*(j%4),y=152+58*Math.floor(j/4)
   const c=colors[(j+Math.floor(j/4))%4]
   set(g,x,y,.25*sin(j*3.11),()=>{
    box(g,c,-23,-16,46,39);box(g,ivory,-20,-13,40,33)
    box(g,c,-12,-23,24,11);box(g,ivory,-9,-20,18,7)
    for(let s of [-1,1])box(g,c,15*s,-15,2,36)
    textFit(g,String(j+1),0,3,20,16,'Serif',750,c)
   })
  }
  title(g,'CHEAPER',53,50,colors[0],'Narrow',227,-.068,ivory)
  title(g,'BY THE',96,24,colors[1],'Narrow',123,-.068,null)
  title(g,'DOZEN',335,64,colors[3],'Fraunces',246,.077,ivory)
 }else if(k==='veil'){
  box(g,'#211f36')
  for(let i=0;i<7;i++){
   const d=42*i-4
   g.fillStyle=['#235666','#31747c','#37636d','#34505d'][i%4]
   g.beginPath();g.moveTo(d,0);g.bezierCurveTo(d-14,77,d+22,195,d-9,344)
   g.lineTo(d+42,350);g.bezierCurveTo(d+70,235,d+38,60,d+39,0);g.fill()
  }
  sparkle(g,718,8,196,57)
  set(g,142,203,-.327,()=>{
   box(g,'#272132',-191,-58,381,131)
   for(let j=0;j<16;j++)box(g,ivory,-189+24*j,-51,23,111)
   for(let j=0;j<15;j++)if(j%7!==2&&j%7!==6){
    box(g,'#172433',-174+24*j,-51,15,69);box(g,'#48475a',-172+24*j,-49,11,64)
   }
  })
  title(g,'THE SEVENTH',61,40,ivory,'Narrow',237)
  title(g,'VEIL',308,77,cream,'Fraunces',232,-.144)
  title(g,'ANN TODD    •    JAMES MASON',369,16,ivory)
 }else if(k==='ship'){
  box(g,'#dba563')
  for(let i=0;i<12;i++)spot(g,100,142,94-i*5,94-i*5,i%2?'#f8cd8e':'#ffdda1')
  hills(g,229,['#c88158','#85504a'])
  waves(g,265,'#2a4c59','#5f7c74')
  poly(g,coal,[12,201],[223,226],[269,198],[210,271],[49,268])
  line(g,'#e08259',6,[16,216],[218,242],[249,215])
  for(let x of [74,139,202]){
   const y=x===139?55:91
   line(g,coal,4,[x,242],[x,y])
   poly(g,scarlet,[x,y+4],[x-25,y+7],[x-20,y+16],[x-32,y+21],[x,y+25])
   for(let j=0;j<2;j++){
    const v=y+29+j*57
    line(g,coal,4,[x-34,v],[x+27,v])
    poly(g,ivory,[x-31,v+1],[x+25,v+1],[x+31,v+36],[x+27,v+53],[x-13,v+49],[x-28,v+55],[x-22,v+27])
   }
  }
  title(g,'KIDNAPPED',324,55,ivory,'Narrow',248,-.065)
  title(g,'ROBERT LOUIS STEVENSON',372,14,gold,'Serif')
 }
}

function docksideAndDance(g,k){
 if(k==='nightfall'){
  box(g,'#443d59')
  spot(g,167,175,89,89,'#e26e4d')
  city(g,249,'#554258',553)
  waves(g,245,'#1f3441','#a38467')
  for(let x of [7,115,244])box(g,'#101822',x,213,18,64)
  box(g,'#101822',0,201,280,21)
  // Dockside crane and piled cargo.
  for(let s of [-1,1])line(g,coal,9,[65+s*26,213],[68,83])
  line(g,coal,7,[23,141],[218,65],[68,88],[31,132])
  for(let i=0;i<8;i++)line(g,coal,3,[62+i*18,92-i*3],[82+i*18,118-i*7])
  line(g,coal,2,[195,76],[195,116],[173,146],[218,146],[195,116])
  for(let [x,y] of [[169,144],[171,169],[203,169],[107,188],[132,188],[109,165]]){
   box(g,'#99604d',x,y,25,21);g.strokeStyle='#432636';g.lineWidth=2;g.strokeRect(x,y,25,21)
   line(g,'#432636',2,[x,y],[x+25,y+21])
  }
  title(g,'MARLON BRANDO',38,25,cream)
  title(g,'ON THE',297,24,ivory,'Narrow',121)
  title(g,'WATERFRONT',342,42,gold,'Narrow',247)
 }else if(k==='heaven'){
  box(g,'#426683')
  sparkle(g,613,0,389,127)
  for(let s of [-1,1])for(let i=0;i<6;i++){
   const x=140+s*(77-i*7),y=142+i*17,r=.623*s
   spot(g,x,y,14,66,ivory,r);spot(g,x,y-1,8,54,'#b9d3d1',r)
  }
  set(g,140,177,-.27,()=>{
   for(let s of [-1,1]){
    box(g,coal,s*54,-80,9,161)
    box(g,gold,-65,s*79-8,137,16)
    box(g,scarlet,-67,s*78-3,147,6)
    poly(g,ivory,[-47,s*70],[45,s*70],[35,s*29],[0,0],[-34,s*30])
   }
   poly(g,'#eda047',[-38,-48],[39,-48],[29,-33],[0,0],[-28,-32])
   poly(g,'#eda047',[-42,69],[43,69],[0,39])
   line(g,gold,2,[0,-13],[0,49])
  })
  title(g,'Heaven',52,51,ivory,'Script',188,-.115)
  title(g,'CAN WAIT',309,55,cream,'Narrow',237,.071)
  title(g,'GENE TIERNEY    DON AMECHE',370,15,ivory)
 }else if(k==='gay'){
  box(g,'#1e5a56')
  flare(g,138,180,407,26,'#397568')
  spot(g,135,193,98,98,cream)
  for(let s of [-1,1])set(g,135,186,s*.713,()=>{
   spot(g,0,-64,31,36,coal)
   spot(g,0,-64,21,24,gold)
   spot(g,0,-64,13,15,'#56364a')
   box(g,coal,-9,-31,18,111);box(g,gold,-4,-26,7,112)
   box(g,coal,-7,56,41,34);box(g,gold,0,60,28,24)
   box(g,coal,21,66,16,6)
  })
  title(g,billing,34,16,ivory,'Narrow',231,0,null)
  title(g,'THE GAY',78,41,cream,'Fraunces',219,-.094)
  title(g,'DIVORCEE',336,55,ivory,'Narrow',246,-.138)
 }else{
  box(g,'#cc524b')
  spot(g,126,181,108,108,'#f39463')
  city(g,246,'#573e45',366)
  box(g,'#252739',0,234,280,186)
  for(let s of [-1,1])for(let i=0;i<2;i++){
   line(g,'#eab674',2,[140+s*(i*3+22),239],[140+s*(i*9+97),382])
   line(g,'#513443',2,[140,126],[140+s*114,47])
  }
  for(let y=242;y<392;y+=12)box(g,'#c3806542',0,y,280,5)
  for(let [i,w]of [[1,130],[2,126],[3,121]])box(g,i%2?gold:scarlet,140-w*.5,103+i*6,w,8)
  box(g,'#a42e32',80,128,120,139);box(g,cream,78,126,124,9)
  for(let i=0;i<3;i++)box(g,i===1?'#f8db98':'#fcb759',88+37*i,143,31,58)
  for(let x of [94,184])box(g,coal,x,247,7,36)
  spot(g,140,228,22,22,coal);spot(g,140,228,16,16,gold);star(g,140,228,31,ivory,6)
  title(g,'Meet Me in',58,47,ivory,'Script',211,-.097)
  title(g,'ST. LOUIS',332,45,cream,'Fraunces',237,-.126)
 }
}

function art(g,k){
 if(['hat','robe','time','fleet'].includes(k))deco(g,k)
 else if(['dance','care','picnic','rio','night','beach','hot','jewel','star'].includes(k))stage(g,k)
 else if(['general','speed','bus'].includes(k))railcar(g,k)
 else if(['italy','arret','belge'].includes(k))overseas(g,k)
 else if(['lady','dozen','veil','ship'].includes(k))galleryArt(g,k)
 else if(['gay','heaven','nightfall','louis'].includes(k))docksideAndDance(g,k)
 else if(['horizon','falls','ghost','lake'].includes(k))landscape(g,k)
 else skyline(g,k)
 box(g,'#170f21',0,388,280,32)
 textFit(g,'STANFORD   THEATRE     •     '+filmYear(k),140,400,235,9,'Narrow',530,ivory,12)
 // Slightly foxed edges and the four original shipping folds.
 g.strokeStyle='#93764724';g.lineWidth=1.2
 for(let y of [107,207,313])line(g,'#ffe8bc27',2,[0,y],[280,y])
 line(g,'#93764724',1,[138,0],[138,420])
 const R=rng(filmYear(k))
 for(let i=0;i<1700;i++)box(g,i%2?'#fff7ed32':'#401c212c',R.b(0,280),R.b(0,420),R.b(.4,2),R.b(.45,1.4))
 g.strokeStyle='#f6e8c9';g.lineWidth=15;g.strokeRect(0,0,280,420)
}
export function poster(k){
 return pic('221 print '+k,280,420,g=>art(g,k))
}
export function insert(k){
 return pic('221 insert '+k,168,414,g=>{
  box(g,'#ebcb8a',0,0,168,414)
  g.save();g.scale(.6,.6);g.translate(0,94);art(g,k);g.restore()
  titleInsert(g,filmName(k).toUpperCase(),30,28,scarlet)
  titleInsert(g,'STANFORD',341,22,coal)
  titleInsert(g,'T H E A T R E',368,11,coal)
  for(let x of [42,126])star(g,x,391,8,scarlet,5)
  titleInsert(g,String(filmYear(k)),391,13,coal)
  g.strokeStyle=ivory;g.lineWidth=9;g.strokeRect(0,0,168,414)
 })
}
function titleInsert(g,t,y,h,c){textFit(g,t,84,y,146,h,'Narrow',710,c,7)}

export function calendar(){
 return pic('221 Nov 2026 calendar',328,493,g=>{
  const red='#9d2221'
  box(g,'#fff7e1',0,0,328,493)
  textFit(g,'Stanford Theatre',164,40,273,57,'Script',400,red)
  textFit(g,'221 UNIVERSITY AVENUE    •    PALO ALTO',164,91,281,10,'Sans',620,coal,13)
  box(g,red,0,111,328,34)
  textFit(g,billing,164,128,283,17,'Narrow',670,ivory,8)
  for(let [i,[a,b,dates,t,u]]of program.entries()){
   const y=155+i*93
   box(g,red,13,y,302,1.8)
   textFit(g,dates,68,y+43,93,16,'Narrow',700,red)
   textFit(g,a,217,y+15,178,18,'Fraunces',750,coal)
   textFit(g,t,217,y+36,146,13,'Narrow',520,red,4)
   textFit(g,b,217,y+56,177,16,'Fraunces',750,coal)
   textFit(g,u,217,y+76,151,13,'Narrow',520,red,4)
  }
  textFit(g,'THURSDAY  THROUGH  SUNDAY',164,448,267,12,'Narrow',710,red,7)
  textFit(g,'First matinee on Saturdays and Sundays only',164,470,283,11,'Sans',510,coal)
 })
}
export function rates(){
 return pic('221 box office admission',336,202,g=>{
  box(g,'#faf5e8',0,0,336,202)
  g.strokeStyle=coal;g.lineWidth=1.5;g.strokeRect(7,7,322,188)
  textFit(g,'ADMISSION',168,32,291,25,'Narrow',750,coal,22)
  box(g,coal,18,53,300,1.5)
  for(let [i,str]of ['ADULTS','SENIORS  65+','YOUTH  18 & UNDER'].entries()){
   textFit(g,str,126,76+31*i,209,19,'Narrow',610,coal,3)
   textFit(g,i?'$5':'$7',272,76+31*i,55,24,'Narrow',620,coal)
  }
  textFit(g,'CASH   •   CREDIT CARDS',168,174,275,14,'Narrow',560,scarlet,13)
 })
}
// Original landscape in lieu of the portrait on the Niagara board.
// Use thousands of droplets to soften the edge of an otherwise flat
// lithograph and leave a quiet patch for the small print in the corner.
export function fallsStudy(){
 return pic('227 waterfall',414,556,(g,w,h)=>{
  const R=rng(1953)
  const sky=g.createLinearGradient(0,0,0,290)
  sky.addColorStop(0,'#102238');sky.addColorStop(.6,'#236674');sky.addColorStop(1,'#f4ab7a')
  box(g,sky,0,0,w,h)
  for(let j=0;j<80;j++)star(g,R.b(0,w),R.b(0,183),R.b(.5,3),ivory)
  spot(g,107,152,71,71,'#ffda94')
  for(let i=0;i<2;i++){
   g.save();g.translate(i*278,6)
   city(g,275,'#30515c',4671+i,false)
   city(g,294,'#1b3e4b',5391+i)
   g.restore()
  }
  box(g,'#325f6d',0,273,w,h)
  // The stone arch of the bridge, seen through the spray.
  g.fillStyle='#11283c';g.beginPath()
  g.moveTo(-4,207);g.lineTo(w+4,191);g.lineTo(w+4,274)
  g.bezierCurveTo(283,186,126,192,-4,271);g.fill()
  for(let x=4;x<=w;x+=12)box(g,'#4a686b',x,202-x*.038,6,17)
  for(let j=0;j<=7;j++)spot(g,14+j*54,202-j*2.071,2.4,2.7,'#ffce84')
  for(let j=0;j<137;j++)box(g,'#e4f1dc6c',R.b(-14,w),R.b(278,357),R.b(4,39),R.b(.7,1.8))
  const lip=x=>313+62*sin(.012*x+.35)
  for(let x=-5;x<w;x+=2.2){
   box(g,R.pick(['#76b2ad','#f4e6c5','#4e969e','#d1e1d0','#82babd']),x,lip(x),3,262)
   box(g,'#d8f2e2db',x,lip(x)-R.b(1,4),4,R.b(3,24))
  }
  for(let j=0;j<1900;j++){
   const x=R.b(0,w),y=R.b(lip(x)-15,562)
   spot(g,x,y,R.b(.3,1.5),R.b(1.1,7.4),'#fff2d5ae')
  }
  for(let i=0;i<480;i++){
   const x=R.b(-18,w+18),d=R.b(1,47)
   spot(g,x,R.b(443+26*cos(x*.041),573),d,d,R.pick(['#e7e5d85e','#c2e2df7d','#fff1d798']))
  }
  poly(g,'#172f38',[0,476],[115,500],[248,556],[0,556])
  for(let j=0;j<10;j++){
   const x=14*j
   for(let i=0;i<4;i++){
    const y=398+i*22+j*9
    poly(g,'#11293a',[x,y],[x-17,y+53],[x+14,y+52])
   }
  }
 })
}
