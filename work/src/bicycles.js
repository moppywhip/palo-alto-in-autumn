// 171 University. The roof scan separates the high stair enclosure at
// the west end, the metal sunshade and the bowed roof behind the offices.
import {Frame,unit} from './mesh.js'
import {pi,TAU,M,sin,cos,abs,hypot,mix,min,max,round,tint} from './palette.js'
import {glass,glazing} from './display.js'
import {iron,paper,silver,bronze} from './millwork.js'
import {pic,sign,textFit} from './atlas.js'
import {roadBike,race,gravel} from './roadbike.js'
import {outfitters,outfitterWalls} from './outfitters.js'

const X=-29.661,Z=-11.47,L=-9.906,R=5.341,west=-5.341
const width=R*2,plaster=0xeeeade,grout=0xbcb6a7,cream=0xe4dac4,ash=0x666668
const frame=0x3a3939,base=0x464745,sand=0xcdbb94,light=0xf8f1db
export const bikes171=(b,y=0)=>new Frame(b,X,Z,0,y)
export const at171=(x,z)=>x>=X-5.251&&x<=X+5.239&&z<Z-.464&&z>Z-21.614
function coping(f,l,w,h,y){
 const lift=(x)=>y+h*(1-(2*x/w)**2)
 for(let j=0,N=l?16:5;j<N;j++){
  let x=(j/N-.5)*w,X=x+w/N
  let A=lift(x),B=lift(X)
  const upper=(a,b)=>[f.p(x,A+a,b),f.p(X,B+a,b)]
  const [a,b]=upper(.058,.248),[c,d]=upper(-.036,.248)
  const [e,g]=upper(.058,-.173),[h1,h2]=upper(-.036,-.173)
  f.b.quad(c,d,b,a,0x9e9a91,M.METAL)
  f.b.quad(h1,h2,d,c,0x6a655d,M.METAL)
  f.b.quad(a,b,g,e,silver,M.METAL)
  f.b.quad(f.p(x,A,-.13),f.p(X,B,-.13),f.p(X,10.521,-.13),f.p(x,10.521,-.13),plaster,1)
 }
}
function tower(f,l){
 const W=west-L,q=f.sub(L+W*.5,0)
 q.box(0,5.254,-3.57,W,10.554,6.191,plaster,M.STUCCO)
 q.box(0,10.953,-3.293,W,.966,6.247,plaster,M.STUCCO)
 q.box(0,11.537,-3.181,W+.147,.113,7.361,0xbfb5a5,17)
 q.box(0,11.435,.211,W+.137,.108,.486,grout,1)
 q.box(0,10.553,-.147,2.696,1.857,.154,0xc8baa4,M.PEBBLE)
 q.box(0,3.906,-.204,2.724,2.291,.227,0xd2c7af,M.PEBBLE)
 for(let d of [-1,1]){
  q.box(d*(W*.25+.633),5.751,-.289,W*.5-1.256,11.356,.59,plaster,1)
  q.box(d*(W*.25+.633),.482,-.112,W*.5-1.23,.686,.336,base,M.STONE)
  if(l===2)for(let j=1;j<=3;j++)q.box(d*(W*.25+.633),.149+j*.169,.062,W*.5-1.254,.011,.015,ash,17)
  q.box(d*1.896,2.199,.066,.132,.426,.116,frame,17)
  q.box(d*1.896,2.205,.137,.09,.302,.038,0xffe9c8,M.GLOW)
 }
 q.box(0,2.785,-.369,2.548,.162,.625,grout,M.PEBBLE)
 q.box(0,1.442,-.393,2.525,2.628,.13,0x71a3a1,M.METAL)
 q.front(0,1.543,-.327,2.506,2.316,0x79bdc2,M.GLASS)
 if(l){
  for(let j of [-1,0,1]){
   q.box(j*.927,1.428,-.277,.042,2.536,.059,silver,17)
   q.box(j*1.218,1.428,-.269,.052,2.548,.064,silver,17)
  }
  q.box(0,.278,-.245,2.505,.223,.048,silver,M.METAL)
  for(let s of [-1,1])q.box(s*.071,1.155,-.205,.018,.349,.107,alloy,19)
  for(let j=1;j<6;j++)q.front(0,2.654+j*.377,-.084,2.512,.007,0xae9f92,M.PEBBLE)
 }
 const h=x=>9.306+.203*(1-(x/1.28)**2)
 // A shallow arched hood shades the separate stair hall.
 q.box(0,7.178,-.429,2.528,4.675,.084,frame,M.METAL)
 for(let j=0;j<3;j++){
  let x=(j-1)*.826
  q.front(x,(5.01+h(x))/2,-.379,.807,h(x)-5.01,0x465359,M.WINDOW)
 }
 for(let j=-1.5;j<=1.5;j++)q.box(j*.838,7.202,-.314,.056,4.487,.061,ash,M.METAL)
 for(let j=0;j<=4;j++)q.box(0,5.002+j*.974,-.319,2.546,.067,.065,ash,17)
 q.box(0,4.973,-.155,2.571,.086,.362,grout,M.STONE)
 coping(q.sub(0,.037),l,2.772,.21,9.38)
 q.box(0,10.662,-.092,.384,.703,.056,grout,M.PEBBLE)
 if(l===2)for(let j=-2;j<=2;j++)q.box(.061*j,10.67,-.055,.032,.607,.031,cream,M.STONE)
}
const alloy=0xc1bebb
function metalWindows(f,l){
 const W=9.661,half=W*.5
 // Two tiers of charcoal sash. The suspended catwalk has three spans,
 // alternating round columns and two narrow brace rods in each.
 for(let d of [-1,1]){
  f.box(d*(R-.243),7.686,-.281,.497,5.567,.603,0xd5c8b3,M.PEBBLE)
  if(l)for(let j=0;j<5;j++)f.box(d*(R-.241),5.179+j*1.066,.031,.476,.014,.028,grout,17)
 }
 f.box(0,7.719,-.57,W+.01,5.445,.13,0x2f2b2d)
 f.box(0,5.067,-.121,width+.038,.092,.757,0xb5ac9e,M.METAL)
 f.box(0,10.434,-1.207,width,.287,2.419,0x6b6864,M.METAL)
 f.box(0,10.521,.57,width+.11,.142,1.413,0x645f5d,M.METAL)
 f.box(0,10.656,1.249,width+.213,.132,.109,silver,17)
 if(!l){
  f.front(0,7.791,-.326,W,5.381,0x41515a,M.WINDOW);return
 }
 for(let j=0;j<12;j++){
  const x=W*((j+.5)/12-.5),q=f.sub(x,-.44)
  q.front(0,6.692,0,W/12-.029,3.131,tint(0x455565,.837+.127*cos(j*3)),M.GLASS)
  q.front(0,9.391,0,W/12-.029,2.107,tint(0x3c4c61,1+.104*sin(j*7.311)),M.GLASS)
  if(l===2&&j%3!==0)q.front(0,5.754,.004,W/12-.04,1.191,0x50565e,M.BLINDS)
 }
 for(let i=0;i<=12;i++)f.box((i/12-.5)*W,7.758,-.387,.046,5.441,.083,frame,17)
 for(let y of [5.118,6.434,7.446,8.283,9.461,10.387])
  f.box(0,y,-.37,W,.056,.108,frame,M.METAL)
 for(let j=0;j<=6;j++){
  let x=(j/6-.5)*W
  f.pole(x,-.231,5.109,j%2?3.172:5.294,j%2?.073:.089,0x535050,M.METAL,j%2?.073:.089,12)
  f.pole(x,-.231,5.107,.087,.108,0x403d3c,17,.099,12)
  f.box(x,8.274,.147,.083,.109,.988,ash,17)
  if(j%2)f.pipe([x,7.446,-.196],[x,8.262,.696],.019,ash,17,.019,7)
 }
 for(let j=-1;j<=1;j++){
  let v=f.sub(j*W/3,0)
  const k=W/3-.118
  for(let d of [-1,1])v.box(d*k/2,8.314,.156,.072,.125,1.112,ash,17)
  v.box(0,8.317,.681,k,.107,.056,ash,17)
  if(l===2)for(let i=1;i<=47;i++)v.box((i/48-.5)*k,8.304,.151,.029,.041,1.027,0x605f5f,M.METAL)
  else v.box(0,8.315,.168,k,.046,1.019,ash,17)
 }
}


const archHeight=x=>3.714-.437*(x/4.884)**2
function marquee(q,l){
 const w=9.748,n=l?32:8
 for(let j=0;j<n;j++){
  let x=w*(j/n-.5),X=x+w/n,y=archHeight(x),Y=archHeight(X)
  const v=(u,h,z)=>q.p(u,h,z),A=v(x,y,0),B=v(X,Y,0)
  q.b.quad(A,B,v(X,5.041,0),v(x,5.041,0),plaster,M.STUCCO)
  q.b.quad(v(x,y,-.843),v(X,Y,-.843),B,A,grout,M.STUCCO)
  q.b.quad(v(x,3.207,-.842),v(X,3.207,-.842),v(X,Y,-.842),v(x,y,-.842),plaster,M.STUCCO)
  q.b.quad(v(x,y-.034,.032),v(X,Y-.034,.032),v(X,Y+.043,.032),v(x,y+.043,.032),silver,17)
 }
 const word='PALO ALTO BICYCLES'
 if(!l){sign(q,0,4.101,.082,8.586,.603,word,0x928577,'Fraunces',420,31);return}
 let chars=word.split(''),space=c=>c==='I'?.337:c===' '? .298:.543
 let x=-chars.reduce((s,c)=>s+space(c),0)/2
 for(let c of chars){
  const k=space(c)
  x+=.5*k
  if(c!==' '){
   const t=pic('cycle-capital-'+c,81,89,(g,w,h)=>textFit(g,c,40,44,78,83,'Fraunces',367))
   const W=c==='I'?.209:.413,h=.411
   let y=archHeight(x)+.364
   for(let [a,v,z,col] of [[.056,-.046,.016,0x7b746d],[.021,-.021,.051,0x464445],[0,0,.082,0xc0bdb8]]){
    let p=(u,V)=>q.p(x+a+u,y+v+V-.038*x*u,z)
    q.b.quad(p(-W/2,-h/2),p(W/2,-h/2),p(W/2,h/2),p(-W/2,h/2),col,21,null,t)
   }
  }
  x+=.5*k
 }
 q.box(0,3.284,-.654,width-.938,.196,.576,plaster,M.STUCCO)
 q.box(0,4.078,-.982,width-.128,1.818,.446,grout,M.STUCCO)
 sign(q,0,3.477,-.761,.432,.222,'171',silver,'Fraunces',442,12)
 for(let i=-4;i<=4;i++){
  let x=i*.943
  q.pole(x,-.596,3.148,.041,.059,frame,17,.071,9)
  if(i%2===0)q.pole(x,-.596,3.144,.005,.052,0xffe9bb,20,.05,10)
 }
 const med=pic('round171',179,179,(g,w,h)=>{
  g.beginPath();g.arc(89,89,86,0,TAU);g.clip()
  g.fillStyle='#dd7135';g.fillRect(0,0,w,h)
  g.fillStyle='#e8dec5';g.fillRect(0,87,w,55)
  g.strokeStyle='#eee7d5';g.lineWidth=3;g.stroke()
  g.strokeStyle='#292424';g.lineWidth=4;g.beginPath();g.arc(89,89,79,0,TAU);g.stroke()
  // White chain and cog stamped in the orange upper half.
  g.save();g.translate(89,48);g.rotate(.246)
  g.strokeStyle='#f5eddb';g.lineWidth=5
  for(let j=0;j<5;j++){
   let y=(j-2)*12
   g.beginPath();g.ellipse(0,y,6,11,0,0,TAU);g.stroke()
  }
  g.restore()
  textFit(g,'PALO ALTO',89,102,132,18,'Fraunces',780,'#232422',4)
  textFit(g,'BICYCLES',89,125,128,18,'Fraunces',680,'#232422',4)
  textFit(g,'1930',89,149,47,10,'Sans',670,'#f1dbc3',6)
 })
 q.pipe([0,3.812,.092],[0,3.796,1.309],.016,silver,17,.016,8)
 q.pipe([0,3.815,1.053],[0,3.632,1.053],.021,silver,17,.021,7)
 q.pipe([-.051,3.246,1.053],[.051,3.246,1.053],.419,ash,17,.419,36)
 for(let d of [-1,1]){
  let a=q.sub(0,1.053,d*pi/2)
  a.front(0,3.246,.056,.828,.828,paper,M.POSTER,med)
 }
}
const halfDoor=1.155
function facade171(f,l){
 // The name is cut through a dark window banner just behind the
 // upper rim. A pair of frameless doors opens out on a narrow sill.
 const h=3.204
 for(let s of [-1,1]){
  const p=f.sub(5.101*s,0)
  p.box(0,2.532,-.397,.487,5.06,.793,plaster,M.STUCCO)
  p.box(0,.489,-.188,.51,.716,.458,base,M.STONE)
  if(l===2)for(let y of [.332,.513,.679])p.box(0,y,.044,.503,.012,.012,ash,17)
 }
 if(!l){
  f.front(0,1.667,-.513,9.749,3.086,0x36424b,M.GLASS)
  return
 }
 const q=f.sub(0,-.46)
 const emblem=pic('ride-banner',461,87,(g,w,h)=>{
  g.beginPath()
  g.moveTo(4,29);g.quadraticCurveTo(w*.5,-24,w-4,29)
  g.lineTo(w-4,h-2);g.quadraticCurveTo(w*.5,34,4,h-2);g.closePath()
  g.fillStyle='#10191a';g.fill()
  g.strokeStyle='#e7e3c9';g.lineWidth=2.4;g.stroke()
  let text='Palo Alto Bicycles',x=24
  for(let i=0;i<text.length;i++){
   let c=text[i],size=c===' '?15:/[iIl]/.test(c)?17:27
   if(/[a-z]/.test(c)){
    textFit(g,c.toUpperCase(),x+size/2,37.5+22*((x+size*.5-230)/230)**2,size*.923,24,'Fraunces',760,'#bccc67')
   }else if(c!==' ')textFit(g,c,x+size/2,33.5+22*((x+size*.5-230)/230)**2,size*.994,34,'Fraunces',700,'#c2cc69')
   x+=size
  }
 })
 const W=4.868-halfDoor
 for(let d of [-1,1]){
  let v=q.sub(d*(halfDoor+W/2),0)
  glass(v,0,W,.33,h,-.027,.286)
  v.box(0,.256,0,W,.182,.142,silver,17)
  v.box(0,3.103,0,W,.137,.172,0xaaa79c,17)
  for(let j of [-1,0,1])v.box(j*W/2,1.653,-.041,j===0?.012:.03,2.816,.053,silver,17)
  v.front(0,2.782,.037,2.207,.422,paper,45,emblem)
  let text=d<0?'RIDE':'BIKE'
  for(let j of [-2,-1,1,2]){
   const i=j<0?j+2:j+1
   sign(v,j*.839,1.641,.021,.447,.412,text[i],0xb7e2de,'Sans',910,0)
  }
  const t=q.sub(d*halfDoor,0),p=t.sub(-d*halfDoor*.5,0),first=p.b.vi
  glass(p,0,halfDoor-.026,.221,3.059,0,.226)
  for(let s of [-1,1])p.box(s*(halfDoor*.5-.01),1.631,0,.014,2.829,.027,0x678785,17)
  p.box(0,.258,0,halfDoor-.022,.167,.073,ash,17)
  p.box(0,3.106,0,halfDoor-.021,.143,.072,ash,17)
  for(let s of [-1,1]){
   let x=-d*(halfDoor*.5-.093)
   p.pole(x,s*.067,.618,1.589,.016,silver,19,.016,7)
   for(let y of [.689,1.422,2.128])p.box(x,y,.031*s,.024,.028,.076,alloy,17)
  }
  let [x,,z]=t.p(0,0,0)
  for(let j=first;j<f.b.vi;j++){
   f.b.v[j*5+3]=d*(4096+x);f.b.v[j*5+4]=4096+z
  }
 }
 q.box(0,.164,.019,2*halfDoor,.039,.17,silver,17)
 q.box(0,3.18,.016,2*halfDoor,.086,.184,silver,17)
}
function plinth(f,l){
 f.box(0,.221,0,1.987,.311,.864,0xb7afa5,M.METAL)
 const top=x=>.281+.069*(1-x*x)
 for(let j=0;j<11;j++){
  let x=j*2/11-1,u=x+2/11
  const p=(x,y,z)=>f.p(x,y,z)
  f.b.quad(p(x,.079,.442),p(u,.079,.442),p(u,top(u),.442),p(x,top(x),.442),0xd19857,80)
  f.b.quad(p(x,top(x),.448),p(u,top(u),.448),p(u,top(u)+.037,.448),p(x,top(x)+.037,.448),alloy,17)
  f.b.quad(p(x,top(x)+.031,.441),p(u,top(u)+.031,.441),p(u,.421,-.418),p(x,.421,-.418),silver,17)
 }
 for(let d of [-1,1]){
  let q=f.sub(0,0,d*pi/2)
  q.box(0,.223,.988,.876,.314,.041,alloy,17)
  for(let s of [-1,1]){
   q.pipe([s*.334,.049,.888],[s*.334,.049,.938],.049,iron,18,.049,9)
   q.box(s*.334,.109,.916,.086,.09,.076,iron,17)
  }
 }
}
function sandwich(f){
 const art=pic('sandwich171',188,249,(g,w,h)=>{
  g.fillStyle='#303237';g.fillRect(0,0,w,h)
  textFit(g,'Shop',94,41,151,55,'Script',400,'#fff5de')
  textFit(g,'Ride',94,102,139,58,'Script',400,'#fff5de')
  textFit(g,'JOIN US EVERY',94,163,153,19,'Narrow',390,'#ebe6d6',8)
  textFit(g,'SUNDAY',94,194,115,22,'Narrow',610,'#f6efe5',9)
  g.strokeStyle='#e7d8b2';g.beginPath();g.moveTo(41,223);g.lineTo(141,223);g.lineWidth=2;g.stroke()
 })
 f.box(0,.671,0,.582,.741,.057,0x9b6834,M.MAPLE)
 f.front(0,.676,.038,.536,.684,paper,45,art)
 for(let d of [-1,1])for(let k of [-1,1])
  f.beam([d*.269,.053,k>0?.072:-.469],[d*.269,1.048,.002],.036,.042,0xc2935c,M.MAPLE)
 f.pipe([-.31,1.046,0],[.31,1.046,0],.014,frame,17,.014,9)
}


function envelope(f,l){
 const W=R-L
 f.box((L+R)*.5,4.411,-29.196,W,8.822,.145,grout,M.STUCCO)
 f.box(L+.096,4.513,-14.653,.191,9.03,29.194,plaster,M.STUCCO)
 f.box(R-.046,4.543,-14.836,.091,9.087,28.886,grout,M.STUCCO)
 f.box(0,7.645,-1.986,width,5.563,2.807,grout,M.PEBBLE)
 f.box(0,9.744,-4.528,width,1.352,3.904,grout,M.PEBBLE)
 f.box(0,7.656,-5.706,width,4.438,.172,ash,M.STUCCO)
 const roof=u=>9.78-.0242*u-1.073*((u+2.263)/7.63)**2
 for(let j=0;j<15;j++){
  let x=L+W*j/15,X=x+W/15,h=roof(x),H=roof(X)
  f.b.quad(f.p(x,h,-29.301),f.p(X,H,-29.301),f.p(X,H,-3.316),f.p(x,h,-3.316),0x9f9d99,13,[.032*(x+2.263),.969,0])
  f.b.quad(f.p(X,7.718,-29.291),f.p(x,7.718,-29.291),f.p(x,h,-29.291),f.p(X,H,-29.291),ash,1)
 }
 const rear=f.sub((L+R)/2,-29.272,pi)
 rear.box(0,8.628,0,W,.16,.284,0x73716e,17)
 rear.box(-1.692,2.087,.081,4.716,4.019,.166,ash,17)
 if(l){
  for(let j=0;j<29;j++)rear.box(-1.692,.191+j*.136,.177,4.581,.121,.083,0xa3a69c,17)
  rear.box(-1.696,4.188,.251,4.983,.257,.424,frame,17)
  rear.box(2.518,1.375,.097,1.143,2.506,.117,frame,17)
  rear.box(2.517,1.345,.184,1.004,2.392,.089,0x737471,17)
  rear.box(2.874,1.173,.279,.163,.051,.089,silver,19)
  sign(rear,2.523,2.056,.247,.433,.176,'171',paper,'Sans',620,7)
  for(let j=0;j<5;j++){
   let v=rear.sub((j-2)*2.898,0)
   v.box(0,6.117,.062,2.393,1.874,.137,ash,17)
   v.front(0,6.129,.136,2.276,1.749,0x4d635e,16)
   v.box(0,6.211,.147,2.36,.047,.058,frame,17)
   v.box(0,6.087,.146,.053,1.8,.071,frame,17)
  }
  for(let d of [-1,1])rear.pole(d*6.863,.193,.164,8.364,.071,silver,17)
 }
}
export function altoBicycles(b,rec,l){
 const q=bikes171(b)
 envelope(q,l)
 metalWindows(q,l)
 tower(q,l)
 marquee(q,l)
 facade171(q,l)
 q.box(0,.133,-.227,10.666,.055,.558,0x827772,M.STONE)
 if(!l)return
 for(let d of [-1,1]){
  const f=q.sub(2.942*d,0,0,.151)
  plinth(f.sub(0,.176),l)
  f.pole(0,-1.068,0,2.857,.022,alloy,19,.026,7)
  f.box(0,.139,-.89,2.068,.107,.317,base,17)
  for(let s of [-1,1]){
   f.box(s*.537,1.267,-.887,.307,.094,.087,silver,17)
   f.box(s*.537,.19,-.887,.291,.039,.077,alloy,17)
   f.box(s*.537,1.188,-.892,.047,.104,.067,alloy,17)
   f.pipe([s*.391,1.195,-.889],[s*.514,1.289,-.889],.012,silver,17)
  }
  for(let s of [-1,1])f.beam([0,1.318,-.887],[s*.987,1.086,-.887],.06,.042,alloy,17)
  roadBike(f.sub(0,-.891,0,.198),l,d===1?gravel:race,d>0?2:3)
  roadBike(f.sub(0,-.884,0,1.313),l,race,1,d<0?0xf0ece0:0x294a82)
 }
 sandwich(q.sub(2.956,.339,.029,.547))
 outfitters(q.sub(0,0,0,.162),l)
}
export function walls171(g){
 let q=bikes171(null)
 g.rect(q,(L+west)/2,-14.646,west-L,29.292)
 g.rect(q,0,-25.422,width,7.638)
 g.rect(q,R-.07,-10.849,.142,21.661)
 for(let d of [-1,1]){
  g.rect(q,d*5.109,-10.865,.5,21.711)
  g.rect(q,d*(4.861+halfDoor)/2,-.489,4.861-halfDoor,.111)
  g.rect(q,d*2.942,-.407,2.058,2.021)
  g.rect(q,d*halfDoor,.141,.089,1.354,.059)
 }
 outfitterWalls(g,q)
}

