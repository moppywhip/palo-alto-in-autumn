// Suite 15. A single big light, a white jamb on the right and the
// biscuit-shaped blade on a chain outside the bakery.
import {pi,TAU,M,rng,sin,cos,tint,hex} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,tablet} from './display.js'
import {envelope,shopDoor,boarding,plaque,placard} from './villageRoom.js'
import {cookie as suite} from './villageSuitePlan.js'

const white=0xf7f3ea,milk=0xe3d8cb,silver=0xb5b9b9,cream=0xffedce,foil=0x969597,orange=0xe67035,
 copper=0xb9502d,iron=0x403734,dark=0x302625,pale=0xfff7e9,maple=0xdda870

function cookieMark(){
 return pic('bakery-bite',208,208,(p,w,h)=>{
  // Round sign with three little scallops out of the edge.
  for(const k of [1,.956]){
   p.save();p.translate(w/2,h/2);p.scale(k,k)
   p.fillStyle=k===1?'#fff7e9':'#b94f2b'
   p.beginPath();p.arc(0,0,101,-.628,4.904)
   p.quadraticCurveTo(21,-80,41,-83)
   p.quadraticCurveTo(46,-67,62,-72)
   p.quadraticCurveTo(72,-53,82,-59)
   p.fill();p.restore()
  }
  textFit(p,'Antoine’s',104,97,173,77,'Script',400,'#fffbef',0)
  textFit(p,'COOKIE',104,139,92,18,'Narrow',640,'#fffbef',11)
  textFit(p,'SHOP',104,164,63,17,'Narrow',640,'#fffbef',11)
 })
}
export function cookieBeam(q,v,l,y){
 plaque(q,v,l,y,-.182,3.307,pic('cookie-house-front',521,55,(p,w,h)=>{
  p.fillStyle='#f9f5ed';p.fillRect(0,0,w,h)
  textFit(p,'Antoine’s',186,29,161,48,'Script',450,'#494043',0)
  p.fillStyle='#58494a';p.fillRect(280,14,2,29)
  textFit(p,'COOKIE SHOP',365,28,135,22,'Narrow',630,'#493e3a',11)
 }))
 if(!l)return
 const blade=q.sub(-.394,1.153,pi/2)
 for(let k of [-1,1]){
  blade.pole(.161*k,0,2.512,.257,.009,iron,M.METAL,.009,6)
  const t=blade.sub(0,0,k===1?0:pi)
  t.front(0,2.356,.012,.522,.522,white,M.SIGN,cookieMark())
 }
 q.box(-.394,2.731,.751,.092,.06,1.414,iron,M.PLANK)
}


const flavors=[
 ['Milk Chocolate',0xdf9b56,0x683a26],['Dark Chocolate',0xc37c3d,0x40251c],
 ['Toffee',0xdf9c53,0x944c1d],['Honeycomb',0xe19e45,0x80441d],
 ['Cookies & Cream',0xd2a771,0x30211c],['Oatmeal',0xbc783d,0x674125],
 ['Chocolate Walnut',0xc7803a,0x562b17],['Double Chocolate',0x6c3e2b,0x351f18]
]
function round(p,x,y,r,c){
 p.fillStyle=c;p.beginPath();p.arc(x,y,r,0,TAU);p.fill()
}
function biscuit(p,x,y,r,t,i){
 const [,d,ch]=flavors[t],roll=rng(137+i*742)
 round(p,x,y,r,hex(tint(d,.755)))
 round(p,x,y-.022*r,r*.943,hex(d))
 for(let j=0;j<44;j++){
  const a=roll()*TAU,u=Math.sqrt(roll())*r*.812
  const c=j<30?d:ch
  round(p,x+u*cos(a),y+u*sin(a),r*roll.b(.042,.148),hex(tint(c,roll.b(.78,1.219))))
 }
}
function windowSheet(){
 return pic('fresh-cookie-sheet',278,183,(p,w,h)=>{
  p.fillStyle='#fdf9f2';p.fillRect(0,0,w,h)
  textFit(p,'Antoine’s',w/2,23,148,33,'Script',400,'#b74a21')
  for(let i=0;i<8;i++){
   const x=37+i%4*68,y=67+(i>>2)*69
   biscuit(p,x,y,23,i,i)
   textFit(p,flavors[i][0],x,y+31,62,11,'Narrow',640,'#4e3020')
  }
 })
}
export function cookieFront(f,v,l){
 shopDoor(f,v,l,suite,{b:.419,spacing:3.5,glassStrength:.29})
 if(!l)return
 f.front(-.682,1.579,.016,.649,.649,white,M.SIGN,cookieMark())
 f.front(.023,.979,.012,.513,.338,white,M.SIGN,windowSheet())
 for(let [x,w,h,b,c] of [[-1.787,.316,.539,.517,white],[-1.415,.382,.374,.518,white],[-.437,.433,.291,.514,milk],[.436,.247,.304,.858,0x406441],[.063,.247,.273,.518,white],[.368,.249,.27,.516,milk]]){
  f.front(x,b+h/2,.014,w,h,c,M.MATTE)
  if(l===2){
   f.disk(x,b+h*.704,.019,w*.102,w*.102,c===white?copper:white,M.MATTE,8)
   for(let i=0;i<7;i++)f.front(x,b+h*(.111+i*.059),.019,w*(i%3===1?.577:.76),.008,c===white?0x8d8074:0xbaa798)
  }
 }
 sign(f,-.447,.623,.025,.291,.044,'PALO ALTO',iron,'Narrow',680,5)
}
function bakingTray(f,y,w,d,n,m,t,l,cards=false){
 f.box(0,y,0,w,.017,d,silver,M.CHROME,31)
 f.flat(0,y+.011,0,w-.031,d-.021,cream,M.MATTE)
 for(const k of [-1,1]){
  f.box(k*(w*.5-.008),y+.013,0,.014,.027,d,foil,M.METAL,31)
  f.box(0,y+.012,k*(d*.5-.007),w,.026,.012,silver,M.METAL,31)
 }
 if(!l)return
 const roll=rng(t*7+y)
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  if(roll()<.079)continue
  const id=cards?(t*4+Math.floor(i*4/n))%8:t%8
  const r=Math.min(.064,w/n*.439,d/m*.441)*roll.b(.922,1.034)
  const x=w*((i+.5)/n-.5)+roll.b(-.005,.005),z=d*((j+.5)/m-.5)+roll.b(-.006,.006)
  const [,dough,piece]=flavors[id]
  f.pole(x,z,y+.011,.016,r,tint(dough,roll.b(.74,.913)),M.MATTE,r*.927,l===2?9:6)
  if(l===2){
   const art=pic('cookie-top-'+id,69,69,p=>biscuit(p,34,34,33,id,id+1))
   f.sub(x,z,roll()*pi).flat(0,y+.028,0,r*1.982,r*1.982,white,M.SIGN,art)
   if(cards&&j===m-1){
    for(let e=0;e<3;e++){
     const a=e*2.052+i
     f.pole(x+r*.415*cos(a),z+r*.415*sin(a),y+.028,.005,.007,piece,M.MATTE,.005,5)
    }
   }
  }
 }
 if(cards)for(let j=0;j<4;j++){
  const x=w*((j+.5)/4-.5)
  f.box(x,y+.049,d/2+.022,.227,.066,.011,white,M.MATTE)
  sign(f,x,y+.05,d/2+.029,.192,.032,flavors[(4*t+j)%8][0],iron,'Narrow',560,1)
 }
}
function cart(f,l){
 for(let x of [-.376,.376])for(let z of [-.411,.411]){
  f.box(x,.882,z,.028,1.551,.031,foil,M.CHROME)
  if(l===2){
   f.pipe([x,.074,z-.019],[x,.074,z+.018],.063,iron,M.METAL,.063,10)
   f.disk(x,.074,z+.021,.027,.027,silver,M.METAL,8)
  }
 }
 for(let y of [.124,1.651])f.box(0,y,0,.812,.046,.852,foil,M.CHROME)
 for(let i=0;i<10;i++){
  const y=.279+i*.133
  for(let x of [-.346,.346])f.box(x,y,0,.044,.017,.823,silver,M.CHROME,31)
  if([0,3,5,7,8].includes(i))bakingTray(f,y+.021,.694,.817,4,5,i,l)
 }
 // Transparent guard on the open side of the speed rack.
 glass(f,0,.76,.141,1.62,.426,.087)
}
function showcase(q,w,d,l){
 q.box(0,.34,0,w,.639,d,0xdfae87,M.PLANK)
 boarding(q,0,.354,d*.5,.994*w,.569,milk,.031,.133)
 q.box(0,.078,d*.5,w,.098,.047,0x875d46,M.PLANK)
 for(let k of [0,1,2]){
  const y=.692+k*.278
  q.box(0,y,0,w,.032,d+.009,silver,M.METAL)
  if(k<2)bakingTray(q.sub(0,.035),y+.033,w-.088,d-.272,12,3,k,l,true)
  if(k>0)q.box(0,y-.023,d*.5-.054,w-.08,.014,.018,0xffe8bf,M.GLOW)
 }
 for(let k of [-1,1]){
  for(let i of [-1,1])q.box(k*(w*.5-.017),.978,i*(d*.5-.022),.027,.617,.037,foil,M.METAL)
  glass(q.sub(k*(w*.5-.011),0,-k*pi*.5),0,d-.04,.698,1.232,0,.089)
 }
 glass(q,0,w-.021,.706,1.229,d*.5-.021,.168)
 q.box(0,1.269,0,w+.013,.037,d+.013,milk,M.STONE)
 if(l===2){
  placard(q,.679,1.449,.236,.438,.291,windowSheet())
  q.box(.679,1.302,.217,.446,.032,.108,iron,M.METAL)
  for(let x of [-.84,-.665,-.49]){
   q.pole(x,-.163,1.286,.224,.071,0xd6bc92,M.MATTE,.088,9)
   q.pole(x,-.163,1.511,.022,.088,copper,M.MATTE,.071,9)
  }
 }
}
function packing(q,w,d,l){
 q.box(0,.48,0,w,.924,d,white,M.PLANK)
 q.box(0,.971,0,w+.031,.072,d+.027,maple,M.PLANK)
 q.box(0,.093,d*.5,w,.119,.04,milk,M.PLANK)
 q.front(0,.562,d*.5+.011,.526,.526,pale,M.SIGN,cookieMark())
 tablet(q,.414,.13,1.012,l)
 if(l===2){
  const stack=q.sub(-.597,.035,-.123)
  for(let i=0;i<5;i++){
   stack.box(0,1.037+.062*i,0,.372,.061,.256,pale,M.MATTE,31)
   stack.box(0,1.054+.062*i,0,.376,.024,.267,milk,M.MATTE,31)
  }
  stack.flat(0,1.319,0,.156,.156,white,M.SIGN,cookieMark())
  q.box(.045,1.074,-.083,.215,.128,.229,iron,M.METAL)
  q.box(.046,1.132,-.027,.1,.057,.072,white,M.MATTE)
 }
}
function kitchen(f,l){
 const z=-5.151
 for(let j of [-1,1])f.box(1.721*j,1.367,z,.764,2.743,.09,orange,M.STUCCO)
 f.box(0,.482,z,2.689,.969,.097,orange,M.STUCCO)
 f.box(0,2.459,z,2.689,.585,.097,orange,M.STUCCO)
 f.box(0,.993,z,2.789,.074,.452,maple,M.PLANK)
 for(let k of [-1,1]){
  const q=f.sub(k*.737,-6.423)
  q.box(0,1.035,0,1.333,2.077,.82,0x837e79,M.METAL)
  for(let i=0;i<3;i++){
   const y=.496+.612*i
   q.box(0,y,.416,1.244,.543,.037,silver,M.CHROME)
   q.box(-.079,y,.441,.924,.329,.027,dark,M.METAL)
   q.box(-.079,y,.488,.984,.039,.044,foil,M.METAL)
   q.disk(.508,y,.446,.043,.043,iron,M.METAL,8)
   q.disk(.509,y+.146,.438,.017,.017,0xff9934,M.GLOW,8)
  }
 }
 for(let i=0;i<4;i++){
  f.pole(.875+i*.113,z+.056,1.032,.19,.051,cream,M.MATTE,.047,8)
  f.pole(.875+i*.113,z+.056,1.224,.013,.053,copper,M.METAL,.053,8)
 }
 if(l===2)sign(f,0,2.417,z+.064,1.394,.149,'Antoine’s',white,'Script',400,0)
}
export function cookieStock(f,l){
 envelope(f,suite,0xeab890,0xf5dfc8,0xd0c6bc,0xe66d32,0xaf693e)
 if(!l)return
 for(let j of [-1,0,1]){
  const x=j*1.39
  f.box(x,2.656,-3.168,.087,.193,5.878,orange,M.PLANK)
  for(let z of [-1.746,-4.809]){
   f.box(x+.284,2.652,z,.058,.073,1.684,milk,M.METAL)
   f.box(x+.284,2.612,z,.038,.017,1.634,0xffe7b9,M.GLOW)
  }
 }
 f.pole(-.043,-2.891,2.278,.486,.007,dark,M.METAL)
 f.pole(-.043,-2.891,2.153,.14,.111,foil,M.CHROME,.041,13)
 f.ball(-.043,2.135,-2.891,.064,0xffdea5,M.GLOW)
 for(let [kind,x,z,w,d] of suite.pieces){
  const q=f.sub(x,z)
  if(kind==='cooling')cart(q.sub(0,0,.17),l)
  if(kind==='case')showcase(q,w,d,l)
  if(kind==='till')packing(q,w,d,l)
  if(kind==='wrap'){
   const side=q.sub(0,0,-pi/2)
   side.box(0,.463,0,d,.924,w,white,M.PLANK)
   side.box(0,.943,0,d+.033,.067,w+.021,maple,M.PLANK)
   for(let i=-1;i<=1;i++){
    side.box(i*.432,1.104,0,.372,.231,.253,milk,M.MATTE)
    side.front(i*.432,1.107,.132,.154,.154,white,M.SIGN,cookieMark())
   }
   side.front(0,1.692,-.274,1.269,.836,white,M.SIGN,windowSheet())
  }
 }
 kitchen(f,l)
 const q=f.sub(2.059,-2.329,pi/2)
 q.front(0,1.725,0,1.396,.739,0xfbe0bf,M.MATTE)
 sign(q,0,1.842,.01,1.054,.265,'Antoine’s',copper,'Script',400,0)
 sign(q,0,1.543,.01,.762,.102,'COOKIE SHOP',dark,'Narrow',670,14)
}
