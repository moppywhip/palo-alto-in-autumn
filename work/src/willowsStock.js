// Shop goods have their own small-format cards. The back runs are almost
// entirely glass bottles, with the cooler wall on the left hand side.
import {M,pi,cos,sin,rng,tint,round,min,max,hex} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,tablet} from './display.js'
import {vitrine,cabinet} from './wholeFoodsCounters.js'
import {apple,pumpkin,banana,stems} from './wholeFoodsHarvest.js'
import {hall,marketRuns,produceBins,boots} from './willowsPlan.js'
const pine=0xb7814e,oak=0x865237,ash=0x574432,steel=0x939991,cream=0xfce8bc
const white=0xf4ebd8,chrome=0xd2cfbf,iron=0x2f3028,green=0x2c4d37,red=0x983525
const yellow=0xfcc455,black=0x222523
const families={
 0:['Granola','Cinnamon','Quinoa','Rolled oats','Maple','Basmati','Soft wheat','Pancakes'],
 1:['Lemon tea','Chocolate','Darjeeling','Chamomile','Espresso','Green tea','Dark roast','Decaf'],
 2:['Crackers','Fig bars','Cookies','Popcorn','Tortillas','Chips','Pretzels','Peanuts'],
 3:['Tomato','Kidney beans','Albacore','Black beans','Artichokes','Olives','Lentils','Sweet corn'],
 4:['Linguine','Penne','Farfalle','Fusilli','Pesto','Olive oil','Polenta','Ravioli'],
 beer:['Pale Ale','Double IPA','Sculpin','Stout','Hazy IPA','Porter','Emperial','Lager'],
 wine:['Merlot','Riesling','Sauvignon','Rosé','Syrah','Pinot Noir','Zinfandel','Brut'],
 cold:['Orange','Milk','Cold Brew','Lemonade','Cream','Apple','Cider','Water']
}
const makers=['Sierra Nevada','Maharaja','Ballast Point','AleSmith','California','Old Viscosity','Stone','Session']
const regions=['Russian River','Central Coast','Monterey','Sonoma','Santa Cruz','Carneros','Mendocino','Napa Valley']
const colors=[0xa44232,0x134937,0xe7c671,0x30536b,0xe68436,0x802d30,0x69864c,0x5b3749]
function wrapper(k,n){
 const wine=k==='wine',beer=k==='beer',c=colors[(n+(wine?4:beer?1:2))%8]
 const s=families[k][n],ink=wine?'#3b2b22':'#fff6da',band=wine?hex(c):'#f0cd93'
 return pic('WM goods '+s+' '+k,93,114,(g,w,h)=>{
  g.fillStyle=wine?'#faf1d4':hex(c)
  g.fillRect(0,0,w,h)
  g.lineWidth=1.6;g.strokeStyle=band;g.strokeRect(5,5,w-10,h-10)
  textFit(g,wine?regions[n]:beer?makers[n]:['PANTRY','GROCER','BAKED','HARVEST','IMPORTED','CHILLED'][k==='cold'?5:k],46,17,75,12,'Serif',700,ink,2)
  g.save();g.translate(46,47)
  if(!wine)g.fillStyle=hex(tint(c,.68))
  else g.fillStyle=hex(c)
  g.beginPath();g.ellipse(0,0,22,16,0,0,pi*2);g.fill()
  g.fillStyle=band
  if(wine){
   for(let i=0;i<3;i++)for(let j=0;j<3-i;j++){
    g.beginPath();g.fillStyle='#eecf8f';g.ellipse(-8+i*4+j*8,-6+i*7,4,4,0,0,pi*2);g.fill()
   }
  }else{
   g.beginPath();g.moveTo(-19,4);g.lineTo(-7,-6);g.lineTo(-3,0);g.lineTo(7,-10);g.lineTo(18,5);g.lineTo(0,10);g.fill()
   g.fillStyle=ink;g.fillRect(-9,5,16,2)
  }
  g.restore()
  textFit(g,s,46,79,74,18,wine?'Serif':'Narrow',720,ink,1,wine)
  textFit(g,wine?'CALIFORNIA':beer?'CRAFT BEER':'PREMIUM',46,98,65,8,'Sans',650,ink,3)
 })
}

function bottles(q,x,y,z,w,h,k,n,l){
 // A slight shoulder, reduced neck with a foil cap, and a curved paper
 // wrap. The back rows borrow the colours but keep the actual necks.
 const wine=k==='wine',r=w*.451,c=wine?(n===1||n===3?0xa77b48:n===2?0x77853e:0x293030):n===4?0x2b4429:0x593421
 const neck=r*.369,N=l===2?6:5
 q.pole(x,z,y,h*.635,r,c,M.VINYL,r,N,false)
 q.pole(x,z,y+h*.635,h*.136,r,c,M.VINYL,neck,N,false)
 q.pole(x,z,y+h*.771,h*.229,neck,n%2?iron:colors[n],M.METAL,neck,5,true)
 const M1=y+h*.103,M2=y+h*.541,U=wrapper(k,n)
 for(let j=0;j<2;j++){
  const a=1.366*(j-1),b=a+1.366
  const v=(t,y)=>q.p(x+sin(t)*(r+.005),y,z+cos(t)*(r+.006))
  const u=i=>U[0]+(U[2]-U[0])*i/2
  q.b.quad(v(a,M1),v(b,M1),v(b,M2),v(a,M2),0xffffff,M.SIGN,null,[u(j),U[1],u(j+1),U[3]])
 }
}
function section(f,w,depth,y,h,k,n,l,R){
 const drinks=k==='wine'||k==='beer',can=k===3||k==='cold'
 const N=round((w-.012)/(drinks?.107:can?.118:k===2?.182:.156)),s=(w-.01)/N
 const H=h*R.b(.703,.931),gap=R()<.26?Math.floor(R()*N):-1
 const c=colors[(n+(k==='wine'?4:k==='beer'?1:2))%8]
 const left=-w/2+.005
 f.box(0,y+H*.394,-depth*.56,w-.021,H*.786,depth*.283,tint(c,.617),M.MATTE,29)
 if(!l)return
 for(let i=0;i<N;i++){
  const x=left+s*(i+.5),z=-s*.61-R.b(.008,.033)-(i===gap?.149:0),height=H*R.b(.978,1.017)
  if(l===2&&drinks){
   bottles(f,x,y,z,s*.943,height,k,n,l)
   if(i%2===0&&i!==gap)f.pole(x+.017,z-.154,y+height*.65,height*.296,.017,iron,M.IRON,.017,4)
   continue
  }
  const d=s*.737,Y=height*(drinks?.648:.981)
  if(k===2&&l===2){
   // Crimped snack pouches have a different silhouette from boxes.
   const q=f.sub(x,z,R.b(-.184,.184),y),uv=wrapper(k,n)
   const A=(a,b,z)=>q.p(s*a,b*Y,d*z)
   const a=A(-.443,.01,.416),b=A(.443,.01,.416),top=A(.463,.849,.407),left=A(-.463,.849,.397)
   q.b.quad(a,b,top,left,0xffffff,M.SIGN,null,uv)
   q.b.quad(left,top,A(.448,.978,.103),A(-.448,.962,.119),c,M.VINYL)
   q.b.quad(a,left,A(-.432,.954,-.313),A(-.412,0,-.413),tint(c,.791),M.MATTE)
   q.b.quad(b,A(.411,0,-.415),A(.436,.954,-.316),top,tint(c,.879),M.MATTE)
   q.box(0,Y*.965,.011,s*.957,.023,.031,tint(c,1.37),M.VINYL)
   continue
  }
  if(can&&l===2)f.pole(x,z,y,Y,d*.58,c,M.VINYL,d*.613,7)
  else f.box(x,y+.5*Y,z,s-.014,Y,d,tint(c,R.b(.875,1.075)),M.MATTE,29)
  if(drinks)f.box(x,y+height*.79,z,.031,height*.343,.031,iron,M.VINYL,29)
  if(l===2||i%2===0)f.front(x,y+Y*.528,z+d*(can&&l===2?.63:.519),s*.827,Y*.786,0xffffff,M.SIGN,wrapper(k,n))
 }
 if(l===2){
  const spot=R.b(-w*.365,w*.377),hot=R()<.207
  f.box(spot,y-.025,.012,.106,.045,.008,hot?yellow:white,M.MATTE,17)
  f.front(spot,y-.019,.017,.082,.008,iron,M.IRON)
  for(let i=0;i<3;i++)f.front(spot-.028+.028*i,y-.034,.017,.014,.006,iron,M.IRON)
  if(hot){
   f.box(spot,y-.076,.017,.139,.081,.006,yellow,M.MATTE,17)
   sign(f,spot,y-.077,.023,.113,.045,'SALE',red,'Narrow',800)
  }
 }
}
const names=['BREAKFAST','TEA  &  COFFEE','SNACKS','PANTRY','RED WINE','CALIFORNIA','CRAFT BEER','ITALIAN']
function shelf(q,W,H,D,k,l,j,R){
 const rows=k==='wine'?4:k==='beer'?5:4,rise=(H-.171)/rows,n=round(W/1.223),w=W/n
 const timber=k==='wine'||k==='beer'
 q.box(0,.094,-D*.491,W-.035,.188,D-.039,ash,M.PLANK,31)
 q.box(0,H*.505,-D+.021,W-.049,H-.02,.038,timber?oak:cream,M.PLANK)
 for(let i=0;i<=rows;i++){
  const y=.171+rise*i
  q.box(0,y-.026,-D*.483,W-.008,.045,D*.976,timber?pine:white,timber?M.PLANK:M.METAL,31)
  q.box(0,y-.024,.007,W-.005,.047,.014,timber?oak:steel,M.METAL,17)
  if(i===rows)break
  for(let a=0;a<n;a++)section(q.sub((a+.5-.5*n)*w,0),w,D,y,rise-.021,k,(a*7+2*i+j)%8,l,R)
 }
 for(let a=0;a<=n;a++){
  const x=(a-n*.5)*w
  q.box(x,H*.5,-D*.479,.04,H,D*.94,timber?oak:cream,timber?M.PLANK:M.METAL,31)
  if(l)q.box(x,H*.5,-.015,.051,H+.012,.034,timber?pine:steel,M.METAL)
 }
}
function aisle(b,[i,row],l){
 const [x,d,w,L,h,k]=row
 const f=hall(b).sub(x,-d),R=rng(i+61)
 for(let s of [-1,1]){
  shelf(f.sub(s*w/2,0,-s*pi*.5),L-.096,h,w/2,k,l,i+(s===1?3:0),R)
  const q=f.sub(0,s*L*.5,s>0?0:pi)
  q.box(0,h*.5,-.027,w+.012,h,.055,pine,M.PLANK)
  q.box(0,h-.128,.012,w-.045,.215,.045,green,M.PLANK)
  const label=names[(i%2)*4+Math.floor(i/2)]
  sign(q,0,h-.129,.041,.887,.157,label,cream,'Narrow',701,2)
  if(!l)continue
  for(let j=0;j<3;j++){
   const y=.243+j*((h-.611)/3)
   q.box(0,y-.048,.087,w+.037,.085,.193,oak,M.PLANK)
   section(q.sub(0,.168),.961,.19,y,(h-.637)/3,k,(3*j+i)%8,l,R)
   q.box(0,y+.029,.199,w-.021,.027,.017,chrome,M.METAL)
  }
 }
}
function cooler(q,w,k,l,n,r){
 const H=2.302
 q.box(0,H*.5,-.781,w,H,.126,iron,M.METAL,31)
 q.box(0,.113,-.431,w,.212,.843,metalGrey,M.METAL,31)
 q.box(0,H-.133,-.422,w,.319,.888,black,M.METAL)
 q.box(0,2.003,-.167,w,.058,.048,0xfaf8e1,M.GLOW)
 q.box(0,.098,.014,w-.04,.062,.026,black,M.METAL)
 const col=round(w/.837),W=w/col
 const rows=4
 if(l)for(let j=0;j<rows;j++){
  const y=.291+j*.416
  q.box(0,y-.019,-.384,w-.024,.037,.637,steel,M.METAL,17)
  for(let i=0;i<col;i++){
   const x=(i+.5-.5*col)*W
   section(q.sub(x,-.127),W-.025,.583,y,.385,k,(3*i+j+n)%8,l,r)
  }
 }
 for(let i=0;i<=col;i++){
  const x=(i-col*.5)*W
  q.box(x,1.089,-.052,.058,1.862,.129,chrome,M.METAL)
  if(i===col)continue
  glass(q,x+.5*W,W-.065,.207,1.974,.003,.296)
  if(l)q.box(x+.078,1.03,.034,.029,.597,.053,iron,M.METAL)
 }
 sign(q,0,2.171,.037,w*.839,.183,k==='cold'?(n%2?'MILK  &  CREAM':'COLD DRINKS'):['PALE ALE','LOCAL BEER','IMPORTS','LAGER'][n%4],cream,'Narrow',673,4)
}
const metalGrey=0x656861
function walls(b,_,l){
 const q=hall(b),r=rng(611)
 for(let j=0;j<6;j++){
  const f=q.sub(-9.392,-3.298-j*3.672,-pi*.5)
  cooler(f,3.659,j<3?'cold':'beer',l,j,r)
 }
 for(let j=0;j<5;j++){
  const f=q.sub(-7.774+j*3.891,-23.871)
  cooler(f,3.867,j<4?'beer':'cold',l,j,r)
 }
 const s=q.sub(0,-24.816)
 for(let j=0;j<3;j++){
  const x=(j-1)*6.024
  s.box(x,3.139,.108,5.963,.837,.178,[green,red,green][j],M.PLANK)
  sign(s,x,3.168,.206,5.18,.485,['SPECIALTY BEER','THE WILLOWS MARKET','FINE WINE'][j],cream,'Serif',690,2,false,true)
  if(l)for(let i of [-1,1])s.box(x,3.134+i*.379,.196,5.793,.034,.027,yellow,M.METAL)
 }
 for(let j=0;j<7;j++){
  const t=q.sub(-10.204,-2.947-j*3.15,-pi*.5)
  t.box(0,3.086,0,2.764,.924,.039,[red,green,0x274251][j%3],M.METAL)
  sign(t,0,3.111,.023,2.486,.556,['CHILLED','FRESH DAIRY','COLD BREW','CIDER','WEST COAST','LAGERS','STOUT'][j],white,'Serif',681,2)
 }
}

const specialties=[
 ['DELI','Build a sandwich','Roast turkey','Chicken salad','Pastrami','Ham & Swiss','Roast beef'],
 ['ON THE SIDE','Salads & sides','Potato salad','Olive medley','Macaroni salad','Cole slaw','Fresh fruit'],
 ['FROM THE PIT','Barbecue','Smoked brisket','Baby back ribs','Chicken','Pulled pork','Tri-tip'],
 ['BREAD','Choose your roll','Sourdough','Dutch crunch','French','Wheat','Rye']
]
function chalkboard(i){
 return pic('Willows deli '+i,363,271,(g,w,h)=>{
  const dark=i===2?'#482a22':'#27372e',d=specialties[i],c='#f8e4b2'
  g.fillStyle=dark;g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle=c;g.strokeRect(8,8,w-16,h-16)
  textFit(g,d[0],w*.5,37,w-41,29,'Serif',785,c,4)
  textFit(g,d[1],w*.5,73,w-45,23,'Script',621,'#e3b452',1,true)
  g.fillStyle=c;g.fillRect(28,95,w-56,1.3)
  for(let j=0;j<5;j++){
   const y=116+j*29
   textFit(g,d[j+2],w*.5,y,w-93,19,'Sans',525,'#fbf3dc',1)
   g.beginPath();g.ellipse(42,y,3,3,0,0,pi*2);g.fill()
  }
 })
}
const trays=['ROAST BEEF','TURKEY','SALAMI','HAM','CHEDDAR','PROVOLONE','SWISS','BRIE','POTATO','SLAW','KALE','CHICKEN','OLIVES','PASTA','CAESAR','CORN']
const fillings=[0x9e4835,0xdda586,0xc55b42,0xbb6449,0xffaf31,0xf4d483,0xffefb8,0xd9d1ac,0xe4bf75,0xe8d5a6,0x638239,0xc7834e,0x4c7136,0xd68942,0x7f8d35,0xfbd34e]
function foodTray(q,k,l,r){
 q.box(0,.023,0,.523,.057,.31,chrome,M.METAL,31)
 q.box(0,.057,0,.486,.036,.286,iron,M.IRON,31)
 if(!l)return
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.105
  if(k<4)q.pipe([x-.041,.136,.006],[x+.045,.144,-.016],.089,fillings[k],M.MATTE,.081,8)
  else if(k<8)q.box(x,.126,-.027,.089,.117,.178,tint(fillings[k],r.b(.904,1.057)),M.MATTE,31)
  else{
   q.ball(x,.101,0,.071,fillings[k],M.STUCCO,r.b(.051,.083),.123,5)
   if(l===2)for(let i=0;i<5;i++)q.ball(x+r.b(-.055,.054),.151,r.b(-.057,.067),.021,r.pick([0xe5cf7c,0x973e21,fillings[k],0x4c7028]),M.MATTE,.023,.035,4)
  }
 }
 q.box(-.023,.156,.132,.233,.098,.014,green,M.MATTE,31)
 sign(q,-.022,.157,.145,.204,.051,trays[k],white,'Narrow',704)
}
function deli(b,_,l){
 const r=rng(63),f=hall(b),q=f.sub(7.202,-11.207,pi*.5)
 const wall=f.sub(10.219,-11.207,pi*.5)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*2.678,s=q.sub(x,0),t=wall.sub(x,0)
  vitrine(s,2.655,1.16,l,1.348,.552)
  for(let j=0;j<4;j++)for(let z=0;z<2;z++){
   const g=s.sub((j-1.5)*.59,.286-z*.371,r.b(-.054,.036),.624+z*.087)
   if(z)g.box(0,-.049,0,.559,.097,.359,black,M.METAL,31)
   foodTray(g,i*4+(j+z)%4,l,r)
  }
  t.box(0,2.183,.015,2.674,3.98,.122,0xe1c380,M.STUCCO)
  t.box(0,1.496,.087,2.663,1.387,.079,0xe6e2d1,M.TILE)
  t.box(0,2.247,.112,2.671,.082,.057,green,M.METAL)
  t.box(0,3.026,.097,2.588,1.367,.121,oak,M.PLANK)
  sign(t,0,3.024,.173,2.443,1.271,chalkboard(i))
  cabinet(t.sub(0,.509),2.662,.928,.954,l,false)
  if(l){
   for(let j=-1;j<=1;j++){
    const g=t.sub(.755*j,.471)
    if(i===1||i===2){
     g.box(0,1.049,0,.661,.217,.604,steel,M.METAL,31)
     g.box(0,1.191,0,.609,.066,.562,black,M.IRON)
     g.box(0,1.326,-.228,.638,.217,.115,chrome,M.METAL)
     for(let k=0;k<3;k++)g.pole((k-1)*.163,.011,1.199,.044,.064,0xf1d499,M.STUCCO)
    }else for(let j=0;j<3;j++){
     const x=.175*(j-1)
     g.pole(x,0,.956,.308,.063,[red,cream,yellow][j],M.VINYL,.062)
     g.pole(x,0,1.258,.092,.046,white,M.VINYL,.011)
    }
   }
   for(let j=-4;j<=4;j++)if((j+i)%4!==0){
    const u=s.sub(j*.213,.119,r.b(-.177,.177),1.353)
    if((j+i)%3===0){
     for(let k=0;k<3;k++){
      u.pole(0,0,k*.071,.07,.098,0xd19655,M.STUCCO,.099,7)
      u.pole(0,0,.052+k*.071,.023,.103,cream,M.VINYL,.105,7)
     }
    }else{
     u.ball(0,.105,0,.112,0xca7c39,M.STUCCO,.097,.136,6)
     u.front(0,.089,.121,.105,.049,yellow,M.MATTE)
     u.pole(0,0,.126,.114,.061,0xeee2bf,M.VINYL,.027,7,false)
    }
   }
   if(i%2===0){
    s.pole(.834,0,1.339,.238,.095,green,M.VINYL,.131)
    stems(s.sub(.834,0),1.401,.097,.334,i?3:0,l,r)
   }
   for(let j=-5;j<=5;j++)if((j+i)%7!==2){
    const x=j*.218
    s.box(x,.303,.588,.198,.291,.086,colors[(j+i+5)%8],M.MATTE,29)
    s.front(x,.314,.635,.191,.263,0xffffff,M.SIGN,wrapper(2,(j+i+5)%8))
   }
  }
 }
 const hot=q.sub(-6.704,.124)
 hot.box(0,1.631,.259,.164,3.234,.189,pine,M.PLANK)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*1.737
  q.pole(x,.215,2.507,1.53,.011,black,M.METAL)
  q.pole(x,.215,2.431,.216,.23,0x903420,M.METAL,.049,11,false)
  q.pole(x,.215,2.424,.022,.206,0xffefb2,M.GLOW,.206,11)
 }
 const s=f.sub(8.123,-19.682)
 cabinet(s,3.78,3.427,.829,l)
 for(let i=0;i<3;i++){
  const x=(i-1)*1.19
  s.box(x,1.823,-.533,1.142,1.994,2.16,steel,M.METAL,31)
  for(let j=0;j<3;j++){
   const y=1.235+j*.581
   s.front(x,y,.555,1.019,.438,black,M.WINDOW)
   s.box(x,y+.176,.601,.974,.051,.091,chrome,M.METAL)
   if(l)for(let k=0;k<4;k++)s.ball(x+.19*(k-1.5),.934,1.04,.117,0xde9141,M.STUCCO,.116,.311,6)
  }
 }
}

function fruits(f,w,d,k,l,r){
 f.box(0,.314,0,w-.104,.619,d-.088,oak,M.PLANK,31)
 f.box(0,.604,0,w,.109,d,pine,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*(w*.5-.018),.707,0,.041,.271,d,pine,M.PLANK)
  for(let i=0;i<4;i++)f.box(0,.139+i*.163,s*(d*.5-.031),w-.038,.124,.041,pine,M.PLANK)
 }
 const n=max(1,round(w/.695)),m=max(1,round(d/.758))
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const z=(i+.5-m*.5)*d/m,x=(j+.5-n*.5)*w/n
  const id=(3*j+i+k)%6,A=w/n,B=d/m
  const q=f.sub(x,z),c=[0xa9241b,0xc9ad47,0xdd6622,0xd69536,0x86a238,0xa05532][id]
  q.box(0,.685,0,A-.018,.122,B-.019,ash,M.PLANK)
  q.box(0,.761,0,A-.074,.041,B-.084,c,M.STUCCO)
  if(!l)continue
  for(let a of [-1,1]){
   q.box(a*(A*.5-.029),.764,0,.026,.124,B-.063,pine,M.PLANK)
   q.box(0,.766,a*(B*.5-.027),A-.037,.133,.022,oak,M.PLANK)
  }
  const u=id===2?3:4,v=id===2?3:id===1?2:4
  for(let j=0;j<u;j++)for(let h=0;h<v;h++){
   const x=(j+.5-u*.5)*(A-.053)/u,z=(h+.5-v*.5)*(B-.047)/v
   const size=min((A-.09)/u,(B-.09)/v)*r.b(.42,.529)
   const y=.772+size*r.b(.82,1.08)
   if(id===2)pumpkin(q,x,y,z,size,c,0,r)
   else if(id===1&&l===2)banana(q,x,y-.033,z,.755,l,r)
   else apple(q,x,y,z,size,tint(c,r.b(.916,1.11)),j===1||h===v-1?l:1,r)
  }
  q.box(.056,1.003,0,.018,.422,.026,green,M.IRON)
  q.box(.055,1.178,.014,.37,.136,.026,green,M.PLANK)
  sign(q.sub(.055,-.006,pi),0,1.184,.002,.327,.083,['APPLES','BANANAS','PUMPKINS','PEACHES','PEARS','ONIONS'][id],cream,'Narrow',679)
  sign(q,.056,1.184,.031,.327,.083,['APPLES','BANANAS','PUMPKINS','PEACHES','PEARS','ONIONS'][id],cream,'Narrow',679)
 }
}
function till(b,_,l){
 const f=hall(b),r=rng(6001988)
 for(let [i,[x,d,w,h]]of produceBins.entries())fruits(f.sub(x,-d),w,h,i,l,r)
 for(let [i,[x,d,w,h]]of boots.entries()){
  const q=f.sub(x,-d,pi*.5)
  cabinet(q,h,w,.903,l)
  if(i===0){
   tablet(q,0,.201,.902,l)
   tablet(q.sub(.29,-.25,pi),0,0,.906,l,1)
   q.box(-.91,.917,0,1.019,.036,.771,black,M.VINYL)
   q.box(.97,.986,.079,.764,.158,.564,green,M.METAL,31)
   if(l)for(let j=0;j<3;j++)section(q.sub(.969,.423),.705,.356,1.084+j*.192,.225,2,j,l,r)
   q.pole(-.899,-.371,.882,1.541,.029,steel,M.METAL)
   const t=f.sub(x+.376,-3.53)
   t.box(0,2.194,0,1.206,.317,.124,green,M.METAL)
   sign(t,0,2.191,.071,1.113,.206,'CHECKOUT',white,'Narrow',762,2,true)
  }
  if(i===1){
   q.box(0,1.317,-.167,h-.037,.761,w*.5,ash,M.PLANK)
   shelf(q.sub(0,w*.486,0,.91),h-.036,.36,.923,2,l,i,r)
   for(let j=-2;j<=2;j++)q.box(.255*j,1.884,.055,.186,.366,.348,pine,M.PLANK)
  }
  if(i===2){
   for(let j=-1;j<=1;j++)for(let k of [-1,1]){
    const s=q.sub(j*.319,k*.365)
    s.pole(0,0,.908,.277,.139,0x596055,M.IRON,.163)
    stems(s,.961,.117,.376,j*2+(k+1)/2+2,l,r,5)
   }
  }
 }
 const h=f.sub(.011,-3.193,pi)
 h.box(0,3.205,0,17.535,.453,.071,green,M.PLANK)
 sign(h,0,3.211,.042,5.162,.267,'Thank you for shopping local',cream,'Script',607)
 for(let s of [-1,1])h.box(s*5.691,3.212,.042,5.016,.022,.017,yellow,M.METAL)
}
export function willowsStock(world,insert){
 if(!world.data.channel)return
 const f=hall(null)
 for(let [i,row]of marketRuns.entries()){
  const q=f.sub(row[0],-row[1])
  insert(q.x,q.z,aisle,[i,row],row[3]*.54)
 }
 for(const [u,v,fn,d]of [[7.074,-12.339,deli,12],[0,-9,till,17],[-4.663,-15.436,walls,18]]){
  const q=f.sub(u,v)
  insert(q.x,q.z,fn,null,d)
 }
}
