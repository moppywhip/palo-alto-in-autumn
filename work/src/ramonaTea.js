// Maruwu Seicha, suite 101. A pale oak working bar sits across from the
// fixed storefront. Both flanks of the old corner arcade still read as
// one opening. The sash facing Ramona is a low display window.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {glass,tablet} from './display.js'
import {bush,tuft} from './garden.js'
import {head,porcelain,can,body,wall,ceiling,awningTile,stile,sashDoor} from './ramonaFront.js'
import {tea,unit,y0} from './ramonaPlan.js'

const oak=0xd0a87b,birch=0xe7ca9c,ink=0x2d453a,cedar=0xad7449,matcha=0x88a539,forest=0x2c6151
const jp='"Hiragino Mincho ProN",serif',brand='丸宇製茶'
function oval(g,x,y,a,b,c,s=0){
 g.beginPath();g.ellipse(x,y,a,b,s,0,TAU);g.fillStyle=c;g.fill()
}
const mark=()=>pic('101 Seicha',522,133,(g,w,h)=>{
 // Paint both the Japanese and English faces in live type, with a
 // small sprig of tea leaves in a pair of hand-drawn ceramic rings.
 for(let a of [42,38,34]){
  g.beginPath();g.arc(68,66,a,0,TAU);g.strokeStyle='#f4ebd4';g.lineWidth=a===38?1:2;g.stroke()
 }
 for(let i=0;i<7;i++){
  let r=i*TAU/7
  oval(g,68+17*cos(r),66+17*sin(r),13,5,'#f5eed8',r+.24)
 }
 oval(g,68,66,5,5,'#f5f3e1')
 textFit(g,brand,216,48,190,43,jp,770,'#fff7da',8)
 textFit(g,'MARUWU SEICHA',404,52,177,22,'Sans',550,'#fff9e6',17,true)
 textFit(g,'Japanese tea specialty store',252,90,255,21,'Sans',450,'#fff5dd',.6)
 textFit(g,'|  日本茶専門店',439,88,107,16,jp,560,'#fffbe2',4)
})
function hills(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 const r=rng(101)
 // A tiny torii, overlapping mounds and parallel hedgerows.
 g.fillStyle='#a34b2b'
 for(let k of [1,-1])g.fillRect(k*30-3,-27,6,61)
 g.fillRect(-43,-27,86,6);g.fillRect(-38,-12,76,4)
 g.beginPath();g.moveTo(-49,-32);g.quadraticCurveTo(0,-25,49,-33);g.lineTo(44,-26);g.lineTo(-44,-26);g.fill()
 for(let [dx,dy,a,b,c]of [[-41,46,56,41,'#729044'],[32,47,48,29,'#a6b84c'],[8,59,32,29,'#385e29']]){
  g.fillStyle=c;g.beginPath();g.moveTo(dx-a,dy)
  g.quadraticCurveTo(dx,dy-2*b,dx+a,dy);g.closePath();g.fill()
  g.save();g.clip()
  g.strokeStyle='#faf0bd';g.lineWidth=.87
  for(let i=-12;i<=12;i++){
   g.beginPath();g.moveTo(dx+i*2,dy-b);g.quadraticCurveTo(dx+8*i,dy-b/2,dx+i*7,dy+7);g.stroke()
  }
  for(let i=0;i<250;i++)oval(g,r.b(-100,100),r.b(0,65),r.b(.42,2.1),.71,'#29521a6e')
  g.restore()
 }
 g.restore()
}
function cone(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 g.fillStyle='#af7341';g.beginPath();g.moveTo(-25,15);g.lineTo(23,15);g.lineTo(2,84);g.fill()
 g.fillStyle='#dfab62';g.fillRect(-31,4,62,23)
 for(let k=0;k<6;k++){
  let a=35-k*4,b=-k*13
  oval(g,k*.85,b,a,14,'#5c862b',k===5?-1:-.193)
  oval(g,-3+k*.85,b-4,a-4,11,'#b2c94c',k===5?-1:-.218)
  oval(g,6,b-4,a/2,7,'#85a837',-.283)
 }
 g.restore()
}
function latte(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 g.fillStyle='#c8ddbd';g.beginPath();g.moveTo(-31,-41);g.lineTo(31,-41);g.lineTo(26,48);g.lineTo(-26,48);g.fill()
 oval(g,0,47,26,4,'#b5c8a7')
 oval(g,0,-31,30,19,'#b8d360')
 oval(g,0,-41,31,7,'#447e22')
 g.fillStyle='#3e7142';g.fillRect(-33,-47,66,6)
 oval(g,0,-47,31,6,'#f4eed8')
 oval(g,0,16,12,12,'#41623d')
 for(let i=0;i<6;i++)oval(g,6*sin(i*pi/3),16+6*cos(i*pi/3),2,4,'#e9e9c6',-i*pi/3)
 g.restore()
}
const drinks=()=>pic('101 menu',1064,254,(g,w,h)=>{
 g.fillStyle='#fff4d8';g.fillRect(0,0,w,h)
 hills(g,96,116,.92);hills(g,564,116,.69);hills(g,1001,109,.49)
 for(let j=0;j<7;j++){
  let x=132*j+73
  for(let i=0;i<4;i++)oval(g,x+26*i,34+6*cos(x)+sin(i*3.2)*4,28-4*i,8-2*i,'#fffdfa')
 }
 cone(g,243,116,.897);latte(g,399,130,1.26);latte(g,859,128,1.303)
 oval(g,697,145,56,29,'#a0652f');oval(g,697,132,58,30,'#ecbc5d')
 oval(g,697,128,47,21,'#518132');oval(g,711,122,19,4,'#bee065')
 for(let [x,s]of [[243,'Uji Matcha Soft Serve'],[399,'Uji Matcha Latte'],[697,'Matcha Cheese Tart'],[859,'Hojicha Latte']])
  textFit(g,s,x,220,141,14,'Sans',600,'#3c492d',1)
 textFit(g,brand,544,45,150,27,jp,720,'#283e21',9)
 textFit(g,'MARUWU   SEICHA',544,73,132,12,'Sans',580,'#5c572c',13)
})
function windowPrint(i){
 return pic('101 poster '+i,143,216,(g,w,h)=>{
  g.fillStyle=i?'#31523f':'#172621';g.fillRect(0,0,w,h)
  if(i){
   for(let a of [61,65]){
    g.strokeStyle='#d3e0bb';g.lineWidth=.9;g.beginPath();g.arc(71,105,a,0,TAU);g.stroke()
   }
   latte(g,72,101,.923)
  }else{
   cone(g,99,112,.658);latte(g,43,125,.73)
  }
  textFit(g,i?'UJI MATCHA':'JAPANESE TEA',71,22,118,15,'Sans',620,'#eee3bb',11)
  textFit(g,'MARUWU  SEICHA',71,186,112,12,'Sans',560,'#f9f4df',13)
  textFit(g,'PALO ALTO',71,199,77,7,'Sans',500,'#fffce4',25)
 })
}
function boxes(f,l){
 const r=rng(470)
 for(let x of [101.25,104.683]){
  const q=f.sub(tea.x-x,.286)
  q.box(0,.187,0,2.076,.402,.527,0x604331,M.PLANK)
  q.box(0,.405,0,2.176,.103,.599,0x704f3d,M.PLANK)
  q.flat(0,.46,0,2.058,.474,0x504127,M.SOIL)
  if(l>1)for(let i=0;i<2;i++)q.box(0,.329+i*.077,.276,2.183,.027,.043,0x8c6855,M.PLANK)
  for(let i=0;i<10;i++){
   const a=(i-4.5)*.204,h=i%4===0?.418:r.b(.19,.333)
   bush(q,a,.389,r.b(-.074,.071),.218,h,r.pick([0x6a7333,0x54582b,0x486322,0x793852]),r,l,i%4?r.pick([0xb5377b,0x852862,0xe372af]):0)
   if(l&&i%4===0)tuft(q,a,.49,-.039,.217,h*1.43,0x4b7437,r)
  }
 }
}
export function teaFront(b,l){
 const f=unit(b,tea),q=f.sub(0,-.333)
 const w=6.281,h=2.594
 head(q,l,w,h,.972,porcelain,.064)
 glass(q,0,w,.492,h,0,.326)
 for(let a of [-3.112,-1.049,1.049,3.112])stile(q,l,a,.456,Math.abs(a)>2?h:h+.871,.133)
 awningTile(q,w,.489,l)
 const p=f.sub(0,.056)
 p.box(0,3.928,0,2.69,.651,.133,forest,M.METAL)
 sign(p,0,3.932,.073,2.674,.647,mark(),0xf7f2ea)
 boxes(f,l)
 if(l)for(let k=0;k<2;k++)q.front(.021-k*2.033,1.547,-.085,.579,.89,paper,M.SIGN,windowPrint(k))
 // Two white radius sashes just behind the covered sidewalk.
 const u=f.sub(tea.door,-tea.recess)
 head(u,l,2.951,2.407,1.038,porcelain,.081,oak,4.131)
 sashDoor(u,l,tea,2.951,2.417,.028,porcelain,2.277,false)
 sign(u,0,2.639,.029,.438,.183,'101',paper,'Sans',550,11)
 u.box(-1.499,2.019,1.115,.094,4.13,2.341,0xe0cba1,M.STUCCO)
 const v=new Frame(b,96.36,15.143,pi/2,y0)
 head(v,l,2.308,2.401,1.017,porcelain,.074,oak,4.091)
 glass(v,0,2.308,.482,2.401,0,.367)
 for(let a of [-1.144,-.699,.688,1.132])stile(v,l,a,.48,Math.abs(a)>.84?2.412:3.208,.071)
 awningTile(v,2.307,.48,l)
 const end=new Frame(b,95.441,16.298,pi,y0)
 end.box(0,2.064,-.079,1.867,4.181,.159,0xf1d9ae,M.STUCCO)
 end.box(0,.243,.253,1.381,.489,.47,0x70503a,M.PLANK)
 end.box(0,.493,.253,1.427,.073,.498,0x805d4a,M.PLANK)
 if(l){
  const r=rng(211)
  for(let i=-2;i<=2;i++)bush(end,i*.251,.482,.236,.232,r.b(.191,.472),0x637733,r,l,0xcb739d)
 }
 v.box(0,2.39,-.011,2.303,.078,.127,porcelain,M.METAL)
}

function room(f,l){
 let H=3.719
 // Offset on the west side keeps the staff counter and the corner
 // glazing together, with no hidden mullion through the seating area.
 const x0=-3.537,x1=3.748,d=10.356
 ceiling(f.sub((x0+x1)/2,-d/2),l,x1-x0,d,H,0xd5b386,oak)
 ceiling(f.sub(5.336,-3.674),l,3.176,2.317,H,0xd5b386,oak)
 f.flat(3.842,0,-1.258,.188,2.516,0xd5b386,M.MAPLE)
 wall(f.sub(.109,-d),H,x1-x0,birch,M.PLANK)
 wall(f.sub(x0,-d/2,-pi/2),H,d,porcelain)
 wall(f.sub(x1,-7.592,pi/2),H,5.528,birch,M.PLANK)
 wall(f.sub(5.336,-4.833),H,3.176,birch,M.PLANK)
 if(!l)return
 for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
  can(f,i*2.44,1.814+j*3.371,H,l,.088)
 }
 for(let x of [-1.206,1.886]){
  const p=f.sub(x,-5.814,0,H)
  p.box(0,-.021,0,.701,.053,.71,paper,M.METAL)
  if(l>1)for(let j=0;j<11;j++)p.box(0,-.049,(j-5)*.055,.545,.008,.025,0x837a71,M.METAL)
 }
 for(let i=0;i<28;i++)f.box(0,H-.003,-.164-i*.369,7.28,.012,.008,0xa68260,M.PLANK,32)
}
function table(f,l){
 const v=f.sub(.076,-.604)
 v.box(0,.706,0,6.413,.092,.421,oak,M.MAPLE)
 v.box(0,.476,-.137,6.109,.071,.059,cedar,M.PLANK)
 for(let i=0;i<6;i++){
  const x=2.704-i*1.049,q=f.sub(x,-1.269,pi+(i%3-1)*.154)
  q.pole(0,0,.421,.054,.201,0xe4d1b4,M.FABRIC,.195,l===2?16:8)
  if(!l)continue
  v.box(x-.072,.327,0,.053,.699,.27,cedar,M.PLANK)
  q.pole(0,0,.387,.046,.184,cedar,M.PLANK,.201,9)
  // Curved, upholstered half backs.
  for(let j=0;j<8;j++){
   let a=(j-4)*.282,b=a+.282
   const v=(t,y,b=.21)=>q.p(sin(t)*b,y,-cos(t)*b)
   q.b.quad(v(a,.563),v(b,.563),v(b,.747),v(a,.747),paper,M.FABRIC)
   q.b.quad(v(a,.747),v(b,.747),v(b,.747,.164),v(a,.747,.164),0xeadfc6,M.FABRIC)
   q.b.quad(v(b,.747,.164),v(a,.747,.164),v(a,.563,.164),v(b,.563,.164),0xe8d8bd,M.FABRIC)
   for(let k of [0,8])if(j===k||j===k-1){
    let t=k?b:a
    q.b.quad(v(t,.747,.164),v(t,.563,.164),v(t,.563),v(t,.747),0xe7d4ba,M.FABRIC)
   }
  }
  for(let j of [-1,1])for(let k of [-1,1]){
   q.pipe([j*.144,.013,k*.137],[j*.107,.41,k*.101],.016,cedar,M.PLANK,.026,5)
   if(k<0)q.pipe([j*.107,.409,-.101],[j*.123,.639,-.147],.014,cedar,M.PLANK,.018,5)
  }
  if(i===2||i===5)cup(v.sub(x-.054,-.013,0,.753),l,i===2)
 }
 const q=f.sub(5.861,-4.552)
 q.box(0,.236,0,1.343,.477,.571,cedar,M.PLANK)
 q.box(0,.482,0,1.377,.097,.556,0xb8c39c,M.FABRIC)
 q.box(0,.797,-.247,1.378,.542,.083,0xe3ddc8,M.FABRIC)
 if(l)sign(q,0,1.913,-.26,1.111,.291,mark(),paper)
}
const leaf=()=>pic('101 cup',47,49,g=>{
 oval(g,24,24,22,22,'#254634')
 for(let i=0;i<6;i++)oval(g,24+9*sin(i*pi/3),24+9*cos(i*pi/3),3,7,'#efe8bf',-i*pi/3)
})
function cup(v,l,green=true){
 const color=green?0x84ae56:0xb17e53
 v.pole(0,0,0,.148,.038,tint(color,1.359),M.MATTE,.049,9)
 v.pole(0,0,.131,.036,.049,color,M.MATTE,.049,10)
 v.pole(0,0,.167,.009,.052,0x302e25,M.METAL,.051,10)
 if(l>1){
  v.pipe([0,.171,0],[.021,.257,.002],.005,0xf9f2e4,M.PLA,.005,5)
  v.front(0,.086,.046,.041,.042,paper,M.SIGN,leaf())
  for(let j=0;j<4;j++)v.disk(.03*sin(j*pi/2),.03+j*.003,.039,.006,.007,ink,M.MATTE,7)
 }
}
function sweets(q,l){
 for(let j=0;j<3;j++){
  const p=q.sub(-.431+j*.423,.02)
  p.box(0,.021,0,.408,.048,.503,0x624227,M.MAPLE)
  for(let s of [-1,1]){
   p.box(0,.057,s*.242,.411,.059,.026,0x855630,M.PLANK)
   p.box(s*.195,.052,0,.017,.071,.469,0x855630,M.PLANK)
  }
  for(let k=0;k<3;k++)for(let m=0;m<4;m++){
   if((k+m+j*8)%9===0)continue
   const x=(k-1)*.117,z=(m-1.49)*.111
   p.pole(x,z,.043,.037,.036,0xbd7a3c,M.MATTE,.049,10)
   p.pole(x,z,.077,.008,.049,0xf1c675,M.MATTE,.051,10)
   p.pole(x,z,.085,.003,.042,[0xeed897,0xb07493,matcha][j],M.MATTE,.041,10)
   if(l>1)for(let i=0;i<10;i++)p.pole(x+.045*cos(i*.628),z+.045*sin(i*.628),.074,.008,.006,0xffd679,M.MATTE,.008,4)
  }
  p.box(0,.101,.261,.151,.082,.014,ink,M.METAL)
  sign(p,0,.101,.269,.144,.041,['Yuzu','Ube','Matcha'][j],paper,'Sans',550,4)
 }
 if(l>1)for(let k of [-1,1])q.pipe([.394,.061+k*.006,.163],[.54+k*.047,.128,-.122],.006,silver,M.CHROME,.013,5)
}
function casework(f,l){
 const q=f.sub(1.086,-6.774)
 body(q,0,0,0,5.226,.936,1.047,oak,l,birch)
 q.box(0,.063,.472,5.145,.112,.012,cedar,M.PLANK)
 q.box(0,.956,.473,5.163,.027,.013,0xffca79,M.GLOW)
 glass(q,0,5.181,1.042,1.537,.21,.213)
 q.box(0,1.538,.209,5.192,.012,.016,0x7caa9d,M.GLASS)
 if(!l)return
 for(let i=0;i<=3;i++){
  let x=(i-1.5)*1.718
  q.box(x,1.309,.209,.013,.522,.021,silver,M.METAL)
  q.box(x,1.06,.24,.071,.047,.113,silver,M.METAL)
 }
 for(let j=0;j<29;j++)q.front((j-14)*.179,.518,.47,.005,.815,0xac8255,M.PLANK)
 sweets(q.sub(1.916,-.089,0,1.053),l)
 tablet(q,.879,.316,1.049,l)
 tablet(q,.403,-.237,1.048,l)
 for(let j=0;j<3;j++)cup(q.sub(.023-j*.141,.313,0,1.052),l,j%2)
 for(let j=0;j<8;j++){
  const v=q.sub(-.731-(j%4)*.466,.014-Math.floor(j/4)*.298,0,1.059)
  v.box(0,0,0,.461,.062,.292,silver,M.METAL)
  const c=[matcha,0xac855c,0xfbe7d6,0xd09abb,0x7e645b,0xf7d8ce,0x511f25,0xc9ce93][j]
  v.box(0,.031,0,.42,.019,.257,c,M.MATTE)
  if(l>1){
   for(let i=-2;i<=2;i++)v.ball(i*.066,.041,.011,.061,tint(c,.964+.021*i),M.MATTE,.029+.003*j,.091,7)
  }
  if(j<4)v.box(0,.12,.211,.169,.104,.009,0xefe5bf,M.METAL)
 }
 for(let x of [1.251,-.41,-2.426]){
  q.box(x,1.19,.401,.146,.23,.061,0x655641,M.PLANK)
  q.front(x,1.195,.436,.127,.19,0xf8f1df)
  q.front(x,1.21,.438,.097,.134,paper,M.SIGN,windowPrint(x>1?1:0))
 }
}
function prep(f,l){
 const p=f.sub(.086,-10.007)
 body(p,0,0,0,7.142,.643,.871,0x968779,l,silver)
 wall(p.sub(0,-.306),3.719,7.115,oak,M.PLANK)
 const v=p.sub(.762,-.102)
 v.box(0,2.52,0,5.529,1.256,.141,ink,M.METAL)
 v.front(0,2.522,.074,5.481,1.207,0xf0edd5,M.LIT,drinks())
 for(let i=1;i<4;i++)v.box(5.526*(i/4-.5),2.521,.076,.012,1.217,.013,0x978e78,M.METAL)
 if(!l)return
 for(let j=-4;j<=4;j++){
  let x=j*.764
  p.box(x,.462,.343,.748,.688,.069,0xd8d5ca,M.METAL)
  p.box(x,.678,.404,.463,.027,.053,silver,M.CHROME)
  if(j>-1&&j<4){
   let h=j===2?.469:.583
   p.pole(x,.068,.911,h,.193,silver,M.METAL,.192,11)
   p.pole(x,.068,h+.896,.073,.205,iron,M.METAL,.214,13)
   p.pole(x,.069,.878,.103,.195,0x453835,M.METAL,.192,11)
   p.box(x,1.021,.287,.059,.168,.128,iron,M.METAL)
   p.box(x,1.179,.259,.071,.132,.056,0x564535,M.METAL)
   p.front(x,1.33,.267,.129,.07,paper)
  }else if(j<=0){
   p.box(x,.992,.059,.298,.252,.367,iron,M.METAL)
   p.pole(x,.04,1.11,.333,.098,0xc0bd97,M.GLASS,.142,9)
   p.pole(x,.039,1.442,.043,.143,iron,M.METAL,.134,9)
   for(let k=0;k<2;k++){
    let t=x-.193-.104*k
    p.pole(t,.096,.877,.267,.043,paper,M.MATTE,.049,8)
    for(let i=0;i<6&&l===2;i++)p.pole(t,.096,.964+i*.031,.007,.048,0xe2dfce,M.MATTE,.05,8)
   }
  }
 }
 const a=p.sub(-2.839,.068)
 a.box(0,1.674,-.036,1.035,1.522,.663,0x63645f,M.METAL)
 a.box(0,1.536,.281,.942,1.228,.065,silver,M.METAL)
 a.box(0,1.943,.355,.846,.511,.274,iron,M.METAL)
 a.box(0,1.279,.422,.807,.052,.295,silver,M.METAL)
 a.box(0,2.307,.293,.411,.117,.044,ink,M.METAL)
 for(let i=-1;i<=1;i++){
  let x=i*.253
  a.pole(x,.425,1.567,.196,.047,0xd8d6cf,M.METAL,.033,9)
  a.pipe([x,1.819,.429],[x,2.133,.576],.023,silver,M.METAL)
  a.ball(x,2.123,.577,.038,iron,M.MATTE,.089,.044,8)
 }
 sign(a,0,2.306,.318,.369,.068,'SOFT SERVE',paper,'Sans',600,9)
}
function library(f,l){
 let q=f.sub(-3.481,-7.839,-pi/2)
 q.box(0,1.936,.029,4.939,3.882,.187,oak,M.PLANK)
 q.box(0,1.64,.137,4.464,1.823,.041,0xf3cf92,M.PLANK)
 q.box(0,2.513,.266,4.403,.026,.228,0xffd8a9,M.GLOW)
 q.box(0,.527,.391,4.433,.831,.527,cedar,M.PLANK)
 q.box(0,.969,.391,4.462,.074,.552,birch,M.PLANK)
 sign(q,0,3.117,.163,2.037,.381,brand,ink,jp,670,14)
 if(!l)return
 const r=rng(102)
 for(let j=0;j<3;j++){
  const y=1.069+j*.456
  q.box(0,y,.305,4.462,.041,.302,oak,M.MAPLE)
  q.box(0,y-.031,.378,4.301,.014,.039,0xffdfa8,M.GLOW)
  for(let i=0;i<16;i++){
   if(r()<.085)continue
   let x=(i-7.5)*.264,v=q.sub(x,.288,r.b(-.082,.086),y+.023),c=r.pick([paper,matcha,0xbed36c,ink,0xbe8562,0x722a2d])
   if(i%4){
    v.box(0,.127,0,.183,.248,.094,c,M.FABRIC)
    v.box(0,.235,0,.212,.033,.071,tint(c,.81),M.FABRIC)
    if(l>1)v.front(0,.138,.048,.089,.089,0xe5d3a6,M.SIGN,leaf())
   }else{
    v.pole(0,0,0,.155,.086,c,M.METAL,.087,8)
    v.pole(0,0,.151,.029,.089,0xb99362,M.METAL,.09,8)
   }
  }
 }
 for(let i=0;i<8;i++){
  let x=(i-3.5)*.501
  q.box(x,2.491,.534,.381,.067,.124,cedar,M.PLANK)
  q.box(x,2.295,.561,.34,.337,.039,0xf9e0ad,M.FABRIC)
  sign(q,x,2.291,.586,.159,.179,brand[i%4],ink,jp,680)
 }
}
export function teaRoom(b,l){
 const f=unit(b,tea)
 room(f,l)
 table(f,l)
 casework(f,l)
 prep(f,l)
 library(f,l)
 lounge(f,l)
}

function lounge(f,l){
 const v=f.sub(-3.508,-2.768,-pi/2)
 v.box(0,.464,.032,4.938,.948,.069,birch,M.PLANK)
 v.box(0,.941,.063,4.973,.057,.117,cedar,M.MAPLE)
 v.box(-.68,.706,.247,2.091,.09,.41,oak,M.MAPLE)
 for(let i of [-1,1]){
  const p=v.sub(-.331+i*.814,.741)
  p.pole(0,0,.023,.394,.164,cedar,M.MAPLE,.142,10)
  p.pole(0,0,.39,.066,.193,0xc4ba98,M.FABRIC,.205,12)
 }
 let k=v.sub(1.701,.244)
 body(k,0,0,0,.917,.36,.989,oak,l,birch)
 k.box(0,1.141,0,.361,.273,.263,0x887052,M.PLANK)
 k.box(0,1.181,.139,.224,.022,.024,iron,M.METAL)
 k.box(0,1.206,.169,.174,.132,.013,paper,M.FABRIC)
 if(!l)return
 const r=rng(171)
 for(let i=0;i<2;i++){
  let a=v.sub(-1.223+i*1.137,.144)
  a.box(0,2.037,0,.913,1.337,.046,cedar,M.MAPLE)
  a.box(0,2.037,.024,.852,1.273,.017,0xf6edd4,M.FABRIC)
  a.front(0,2.04,.034,.701,1.061,paper,M.SIGN,windowPrint(i))
 }
 cup(v.sub(.198,.276,0,.755),l)
 for(let i=0;i<4;i++){
  let p=k.sub((i-1.5)*.156,-.038,0,1.29)
  p.pole(0,0,0,.151,.052,0x8e7f6e,M.METAL,.062,9)
  for(let j=0;j<6;j++)p.pipe([0,.098,0],[r.b(-.061,.059),r.b(.23,.289),r.b(-.043,.043)],.005,j%2?paper:0xeba778,M.MATTE,.005,5)
 }
 const u=f.sub(3.745,-8.46,pi/2)
 u.box(0,2.007,.043,1.106,1.438,.073,ink,M.MATTE)
 u.front(0,2.012,.081,.783,1.189,paper,M.SIGN,windowPrint(1))
 for(let j=0;j<4;j++)u.box(1.047+j*.241,1.837,.029,.214,2.667,.049,tint(oak,1.056-j*.039),M.PLANK)
}
