// East side of the historic district from the south wall of Plaza Ramona
// to Hamilton. Each building keeps its own opening and tile profiles.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {parasol} from './laneTerraces.js'
const ram=(b,z,x=94.521)=>new Frame(b,x,z,pi/2)
const clay=0xa86244,casa=0xeddabb,grille=0x373530
function guard(f,w,b,l,d=.276,c=iron){
 let y=b+.862
 f.box(0,b,d/2,w,.086,d,c,M.METAL)
 for(let [L,q] of [[w,f.sub(0,d)],...[1,-1].map(s=>[d,f.sub(s*w*.5,d*.5,pi*.5)])]){
  q.box(0,y,0,L+.038,.051,.052,c,M.METAL)
  q.box(0,b+.1,0,L,.031,.036,c,M.METAL)
  if(!l)continue
  let n=round(L/.141)
  for(let j=0;j<=n;j++){
   let x=(j/n-.5)*L
   q.box(x,b+.416,0,j%8===0?.037:.022,.851,.024,c,M.METAL,13)
   if(l===2&&j%2===1)q.box(x,b+.621,0,.041,.152,.042,c,M.METAL)
  }
 }
}
// A true louvered pair with a projecting metal rail and shallow tile hood.
function french(f,l,x,w,y,t,c=wall,trim=grille){
 let q=sash(f,l,x,w,y,t,c,trim,2,0,.181,.042)
 if(l){
  for(let s of [-1,1])q.box(s*w*.25,(y+t)/2,.054,.021,t-y,.029,trim,M.METAL)
  let N=round((t-y)/.44)
  for(let k=1;k<N;k++)q.box(0,y+(t-y)*k/N,.061,w,.023,.027,trim,M.METAL)
 }
}
const wall=0xf4ead5
function shutter(q,l,x,y,w,h,c,closed=false){
 q.box(x,y,.051,w,h,.086,c,M.PLANK)
 if(l===2)for(let j=0;j<14;j++)q.box(x,y+(j-6.5)*h/15,.104,w-.084,.039,.041,tint(c,j%2?1.211:1.082),M.PLANK,21)
}
function nolaTower(f,l){
 let width=5.821,top=9.946
 let low=[[-.721,1.256,4.329,6.786],[.721,1.256,4.329,6.786]],high=[[0,3.211,7.768,9.032]]
 walls(f,-width/2,width/2,4.199,7.421,low,wall)
 walls(f,-width/2,width/2,7.421,top,high,wall)
 for(let [x,w,y,Y] of low)french(f,l,x,w,y,Y,wall)
 for(let s of [-1,1]){
  shutter(f,l,s*1.72,5.551,.582,2.49,0x78634f)
  for(let k=0;k<2;k++)f.box(s*(1.973+k*.371),9.408,.113,.173,.782,.271,0xe0d2b8,M.STUCCO)
 }
 let tileUV=emblem('nolatiles',32,32,[['✣',16,16,27,27,'Sans',440,1,'#507275']],'#ece4ca')
 if(l===2)for(let j=0;j<14;j++)f.front(0,4.478+.168*j,.013,.163,.161,paper,M.SIGN,tileUV)
 guard(f.sub(0,.002),3.788,4.215,l,.503,grille)
 for(let s of [-1,1])f.beam([s*1.432,3.928,0],[s*1.432,4.185,.479],.046,.035,grille,M.METAL)
 let t=sash(f,l,0,3.211,7.768,9.032,wall,grille,6,8.381,.173,.042)
 redTile(f,l,4.19,7.346,-.021,.659,.276,clay,.574)
 redTile(f,l,width+.337,9.877,-.971,1.938,.417,clay,1.056)
 for(let s of [-1,1]){
  let q=f.sub(s*width/2,-1.811,-s*pi/2)
  q.front(0,8.426,0,3.654,3.109,wall,M.STUCCO)
 }
 f.flat(0,10.206,-1.988,width,2.122,clay,M.TILE)
 f.sub(0,-3.029,pi).front(0,8.502,0,width,3.234,wall,M.STUCCO)
}
function nolaRoom(f,l,w,s){
 let q=reveal(f,0,w,.642,2.965,.284,aged,M.PLANK)
 q.box(0,.412,.101,w,.498,.201,casa,M.STUCCO)
 let signUV=emblem('nola',162,68,[['NOLA',81,21,146,35,'Fraunces',780,7],['PALO ALTO',81,54,96,13,'Sans',530,13]])
 if(!l){pane(q,0,w,.681,2.945,3,aged,50,0);return}
 room(q,w,3.228,4.989,0x966342,0x886044,0xb58d61)
 glazing(q,0,w,.643,2.927,3,aged,l,0,2.578,.071)
 counter(q.sub(s*.194,-2.784),w-.655,1.251,.746,aged,0x987759)
 bottleRack(q,l,0,-4.218,w-.366,1.315,3,aged)
 pendants(q,l,.086,-1.658,2.179,3.192,w-.765,3,0x9e4c35)
 sign(q,0,1.885,.037,1.112,.529,signUV,0xf3e5c3)
 for(let k=-1;k<=1;k++){
  let x=k*.857+s*.21
  q.pole(x,-2,.159,.787,.051,iron,M.METAL)
  q.pole(x,-2,.94,.11,.239,0x61382c,M.PLANK)
  q.box(x,1.329,-2.218,.389,.411,.071,oak,M.PLANK)
 }
 for(let k=0;k<3;k++)bottle(q,l,s*.127+k*.138,1.267,-2.703,k%2?0x574437:0x243c23)
}
function nola(b,rec,l){
 shell(b,[rec[0],2,7.262,0,rec[4]],l,tint(wall,.916),M.STUCCO,['W'])
 let w=14.874,f=ram(b,79.041),portal=4.196,entryW=4.433
 let bays=[[-4.988,3.82,.627,3.147],[0,entryW,.128,portal],[4.988,3.821,.627,3.147]]
 walls(f,-w/2,w/2,.089,portal,bays,wall)
 for(let s of [-1,1]){
  let v=f.sub(s*4.988,0)
  nolaRoom(v,l,3.829,s)
  shade(v,0,3.241,4.191,.021,1.461,0x9c8364,l,'','Sans',0,.639,.147)
  let openings=[[-.826,1.348,4.861,6.226],[.826,1.348,4.861,6.226]]
  walls(v,-2.265,2.265,portal,7.164,openings,wall)
  for(let [x,W,y,t] of openings)french(v,l,x,W,y,t)
  redTile(v,l,4.716,6.941,-3.526,4.165,1.121,clay,.707)
  if(l){
   let x=s*2.642
   lantern(f,x,2.881,.225,l)
   pots(f,x,.418,rng(535+s),l,1.11,0x956152)
   f.box(x,1.166,.471,.146,1.666,.114,0x68422e,M.PLANK)
   let R=rng(6421+s)
   for(let k=0;k<13;k++){
    let x1=x+.739*sin(k*1.73),y=k*.481+.81
    f.pipe([x,.105+y,.26],[x1,y+.724,.158],.021,oak,M.PLANK,.014,5)
    bush(f,x1,y+.687,.172,.226,.291,0x766032,R,1,k%2?0xb05445:0)
   }
  }
 }
 nolaTower(f,l)
 let q=arcade(f,entryW,.14,2.213,1.887,portal,1.884,l,wall)
 f.flat(0,.158,-.984,entryW,2.003,0xae704e,M.TILE)
 q.front(0,3.702,0,entryW,.981,casa,M.STUCCO)
 if(l){
  room(q,entryW,3.352,6.629,0xb68a66,0x946a49,0xc29b81)
  entry(q,0,0,1.933,3.233,aged,l,'535')
  for(let s of [-1,1]){
   glazing(q,s*1.551,1.173,.519,3.233,2,aged,l,0,2.451,.063,.439)
   q.box(s*1.554,.281,0,1.168,.529,.164,aged,M.PLANK)
   let side=q.sub(s*1.983,-3.718,s*pi/2)
   bottleRack(side,l,0,0,2.523,.817,5)
  }
  lantern(q,0,2.944,.733,l,.694)
  let logo=emblem('nolaportal',202,84,[['NOLA',101,24,166,42,'Fraunces',790,4],['RESTAURANT & BAR',101,64,186,16,'Sans',560,8]])
  sign(q,0,2.039,.078,1.263,.511,logo,0xffdfaa)
  menu(f,-2.329,1.594,.019,.482,.671,'NOLA',l,aged)
 }else pane(q,0,entryW,.174,3.238,3,aged,50,0)
 // Pavement canopy with thin square steel posts and outdoor place settings.
 let canopyW=10.323
 f.box(0,3.343,1.286,canopyW,.092,2.412,0x574c41,M.PLANK)
 for(let x of [-4.977,0,4.977]){
  let v=x||-2.02
  f.box(v,1.709,2.352,.097,3.159,.097,iron,M.METAL)
  f.beam([v,2.701,2.334],[v,3.324,1.739],.077,.085,iron,M.METAL)
 }
 f.box(2.023,1.709,2.352,.097,3.159,.097,iron,M.METAL)
 for(let j=-6;j<=6;j++)f.box(j*.834,3.269,1.334,.11,.124,2.733,aged,M.PLANK)
 f.box(0,3.208,2.416,canopyW+.123,.191,.216,0x353633,M.METAL)
 if(l)for(let x of [-4.244,-2.884,2.898,4.174]){
  let q=f.sub(x,1.213,0,.153)
  q.pole(0,0,.697,.071,.371,oak,M.PLANK,.372,12)
  q.pole(0,0,.026,.681,.041,iron,M.METAL)
  for(let s of [-1,1])chair(q.sub(0,s*.61,s===1?pi:0),l,aged)
  cups(q,l,-.164,.768,.154)
 }
}


// A run of the dark, variegated glazed tile that survives below the lights.
function tilePlinth(f,l,w,y,h,c=0x547165){
 f.box(0,y+h/2,0,w,h,.119,c,M.STONE)
 if(l===2){
  let r=rng(f.x+f.z),n=round(w/.151),m=round(h/.141)
  f.front(0,y+h/2,.062,w,h,0x927b60,M.STONE)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)f.front(w*((i+.5)/n-.5),y+h*(j+.5)/m,.065,w/n-.009,h/m-.009,tint(c,r.b(.834,1.2)),M.METAL)
 }
 f.box(0,y+h+.023,.024,w+.039,.051,.187,tint(c,.815),M.STONE)
}
function tv(q,l,w,variant){
 let h=w*.563,screen=pic('ramona-tv'+variant,157,89,(g,W,H)=>{
  let r=rng(718+variant),wide=variant===1
  g.fillStyle=wide?'#57843d':'#73914a';g.fillRect(0,0,W,H)
  g.fillStyle='#b2ca8b'
  for(let i=0;i<8;i++){
   let x=21*i-8
   g.fillRect(x,0,1.3,H)
   for(let j=0;j<5;j++){g.fillRect(x+j*4.2,29,1,3);g.fillRect(x+j*4.2,59,1,3)}
  }
  for(let j=0;j<18;j++){
   g.fillStyle=j%2?'#c24445':'#eaece1'
   let x=r.b(13,145),y=r.b(14,65)
   g.fillRect(x,y,3,7)
   g.fillStyle='#262c34';g.fillRect(x,y+5,3.5,4.8)
  }
  g.fillStyle='#2d3949';g.fillRect(0,H-16,W,16)
  textFit(g,wide?'  17      10     4th     4:17':'   7     13     3rd     0:37',78,H-8,142,10,'Narrow',760,'#eaece2',7)
 })
 q.box(0,2.322,0,w+.077,h+.072,.134,0x232627,M.METAL)
 q.front(0,2.322,.071,w,h,paper,M.LIT,screen)
}


function proTile(f,l,w){
 f.box(0,.39,0,w,.473,.165,0x507765,M.STONE)
 if(!l)return
 let pattern=pic('ramona-glaze',186,58,(g,W,H)=>{
  g.fillStyle='#cdbe91';g.fillRect(0,0,W,H)
  function tile(c,...p){
   g.fillStyle=c;g.beginPath()
   for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
   g.closePath();g.fill()
  }
  for(let k=0;k<=4;k++){
   g.save();g.translate(k*46,0)
   for(let y of [1,50]){
    g.fillStyle='#a26440';g.fillRect(1,y,22,7)
    g.fillStyle='#3b4f54';g.fillRect(24,y,21,7)
   }
   tile('#47675c',-7,8,7,8,2,14,-2,14)
   tile('#47675c',-7,50,7,50,2,44,-2,44)
   tile('#667957',-4,17,0,15,4,17,4,40,0,43,-4,40)
   tile('#6c8956',7,17,13,10,31,10,39,17,32,21,14,21)
   tile('#6c8956',7,42,13,48,31,48,39,42,32,37,14,37)
   tile('#849853',6,19,12,23,12,35,6,39)
   tile('#849853',40,19,34,23,34,35,40,39)
   tile('#7a925d',14,23,32,23,32,35,14,35)
   g.restore()
  }
 })
 for(let j=0,n=round(w/1.377);j<n;j++)f.front(w*((j+.5)/n-.5),.386,.084,w/n+.003,.471,paper,M.SIGN,pattern)
 f.box(0,.661,.037,w,.076,.198,0x785849,M.PLANK)
}
function proInk(left){
 return pic('pro-paper-'+left,269,174,(g,W,H)=>{
  g.fillStyle=left?'#9ec5bb':'#a9cbc0';g.fillRect(0,0,W,H)
  let r=rng(left?544:254)
  for(let i=0;i<81;i++){
   g.fillStyle=i%2?'#b8d1bf':'#a9d0bf'
   g.fillRect(r.b(0,W),r.b(0,H),r.b(6,38),.74)
  }
  if(left){
   for(let [j,label] of ['BREWS','SPIRITS','CHEERS'].entries()){
    textFit(g,label,134,38+j*55,229,40,'Narrow',790,'#365956',28)
 
   }
  }else{
   for(let [j,label] of ['REVIVAL','FOR    THE','WIN'].entries())textFit(g,label,[66,134,196][j],43+j*22,159,17,'Sans',760,'#fffce5',7)
  }
  let x=left?66:65,y=left?107:134
  textFit(g,'The Pro',x,y,81,26,'Script',740,'#c35857',1,true)
  g.fillStyle='#c35857';g.beginPath();g.moveTo(x-37,y+11);g.lineTo(x-33,y+16);g.lineTo(x+29,y+6);g.closePath();g.fill()
  textFit(g,'1964',x+17,y+16,26,6,'Sans',660,'#c35857',9)
 })
}
function thePro(b,r,l){
 shell(b,[r[0],2,6.01,0,r[4]],l,wall,M.STUCCO,['W'])
 let f=ram(b,91.791),w=10.646,W=9.447,D=2.863,glassW=(W-D)/2,c=0x544337,T=3.308
 walls(f,-w/2,w/2,.097,3.803,[[0,W,.146,T]],wall)
 for(let s of [-1,1]){
  let x=s*(D+glassW)*.5
  proTile(f.sub(x,0),l,glassW)
  let q=f.sub(x,0)
  glazing(q,0,glassW,.707,T,2,c,l,0,0,.067,.307)
  if(l)q.front(0,2,-.037,glassW-.037,2.61,paper,M.SIGN,proInk(s===-1))
  else q.front(0,2,-.034,glassW,2.623,0x7daba0)
  q.box(0,3.345,.077,glassW+.051,.118,.164,c,M.PLANK)
  q.box(0,3.434,.185,glassW+.055,.13,.324,0x393633,M.FABRIC)
  let X=.475,d=1.288,u=hypot(X,d),a=-s*atan2(d,X)
  let t=f.sub(s*(D*.5-X*.5),-d*.5,-a)
  proTile(t,l,u)
  glazing(t,0,u,.707,T,1,c,l,0,2.848,.058)
 }
 f.box(0,.073,-.687,W,.152,1.475,0x946a50,M.TILE)
 f.box(0,3.372,-.617,D,.133,1.447,c,M.STUCCO)
 shade(f,0,3.494,D,.019,1.342,0x302e2e,l,'','Sans',0,.268,.134)
 let v=f.sub(0,-1.298)
 if(l){
  room(v,W-.224,3.597,6.166,0x94654d,0xb48262,0x5e4f40)
  v.box(0,2.929,0,D-.876,.786,.087,c,M.PLANK)
  for(let s of [-1,1]){
   let q=v.sub(s*.624,.362,-s*.881)
   entry(q,0,0,.965,2.534,oak,l,'',false,2.271)
   q.box(0,.422,0,.946,.428,.105,oak,M.PLANK)
   q.box(0,1.089,.082,.867,.052,.072,gild,M.METAL)
  }
  sign(v,0,2.787,.051,.623,.183,'541',paper,'Sans',610,5)
  let mark=emblem('thepro',185,63,[['The Pro',92,26,174,42,'Script',790,2,'#9bf887',true]])
  f.flat(.022,.154,-.536,1.294,.561,0x91dd76,M.LIT,mark)
  counter(v.sub(.732,-3.059),5.267,1.207,.701,0x674331,0xd5b386)
  bottleRack(v,l,.195,-5.672,4.669,1.179,2,aged)
  for(let k=-2;k<=2;k++){
   let x=k*1.567
   let t=v.sub(x,-4.339,-.08*k)
   tv(t,l,1.456,k%2===0?0:1)
   let r=v.sub(x,-1.937)
   r.pole(0,0,.149,.767,.052,aged,M.METAL)
   r.pole(0,0,.913,.114,.219,oak,M.PLANK,.218,10)
   r.box(0,1.117,.176,.418,.331,.047,0x3f372f,M.PLANK)
  }
  for(let k of [-1,1])pendants(v,l,k*2,-2.181,2.392,3.387,1.559,2,0x85674b)
  for(let k=0;k<7;k++)bottle(v,l,1.569+.182*k,1.213,-3.015,k%2?0x60302c:0x343723)
 }else pane(v,0,D-.764,.156,T,2,c,50,0)
 // Timber screen of the second story. Tall individual rails bridge the
 // corbel course and the underside of the projecting rafters.
 let win=[-4.116,-2.057,0,2.057,4.116].map(x=>[x,1.201,4.158,5.889])
 walls(f,-w/2,w/2,3.803,6.391,win,wall)
 let post=0x395448
 for(let [x,W,y,t] of win)french(f,l,x,W,y,t,wall,post)
 for(let j=0;j<=5;j++){
  let x=(j-2.5)*2.057
  f.box(x,5.191,.087,.187,2.495,.211,post,M.PLANK)
  f.box(x,3.823,.168,.195,.191,.352,oak,M.PLANK)
  f.box(x,6.127,.178,.341,.151,.3,aged,M.PLANK)
 }
 f.box(0,4.003,.062,w,.202,.226,post,M.PLANK)
 redTile(f,l,w+.167,6.191,-3.911,4.517,1.378,clay,.81)
 // Former savings and loan arch to the south of the timber facade.
 let a=ram(b,99.721),A=5.307
 walls(a,-A/2,A/2,.052,5.335,[[0,4.195,.102,5.335]],wall)
 let q=arcade(a,4.195,.101,2.219,2.066,5.335,.711,l,wall)
 q.box(0,.109,.341,4.195,.114,.701,0xa97151,M.TILE)
 pane(q,0,4.195,.153,4.301,3,aged,50,l,0,2.479,.073)
 q.box(0,.358,.027,4.161,.383,.132,0x483129,M.PLANK)
 for(let s of [-1,1])a.ring(0,2.219,.04+s*.012,2.137+s*.091,2.131+s*.091,.069,wall,M.STONE,24)
 if(l)for(let j=-11;j<=11;j++){
  let y=2.219+2.065*Math.sqrt(1-(j/12)**2)
  q.box(j*.168,(2.484+y)/2,.084,.024,y-2.484,.031,iron,M.METAL)
  if(l===2)q.ring(j*.168,2.816,.093,.071,.182,.016,iron,M.METAL,12,0,TAU)
 }
 redTile(a,l,A+.013,5.296,-3.62,4.128,1.131,clay,.584)
}


const medic=0xf0dfc4,bronzed=0x4a3833
// The narrow rectangular sash and the runs of arched top-floor windows
// belong to a single building with two street elevations.
function topTier(f,w,y,H,n,l,h=.754){
 let size=w/n,win=size-.225
 for(let j=0;j<n;j++){
  let x=(j+.5-n/2)*size,q=f.sub(x,0)
  let v=arcade(q,win,y,H-h,h,w>10?17.061:16.862,.316,l,medic)
  for(let s of [-1,1])q.box(s*(win/2+.057),y+1.647,-.152,.115,3.294,.309,medic,M.STUCCO)
  pane(v,0,win,y,H,2,bronzed,23,l,0,y+.949,.039,0xa79d8e)
  if(l)for(let s of [-1,1])q.box(s*(win/2+.053),H-h,.003,.166,.098,.162,medic,M.STONE)
  q.flat(0,y,-.146,size,.379,medic,M.STONE)
 }
}
function upperTier(f,l,w,n,wide,h1,h2){
 let C=medic
 let rows=[6.443,10.478]
 for(let [j,y] of rows.entries()){
  let b=j===0?5.224:9.487,t=j===0?9.487:13.287
  let holes=Array.from({length:n},(_,k)=>[w*.858*((k+.5-n/2)/(n-1)),1.296,y,y+2.348])
  walls(f,-w/2,w/2,b,t,holes,C)
  for(let [i,[x,W,b,t]] of holes.entries()){
   let shade=[0xb6b0a1,0xa39e8f,0xc9af94,0xc4beaf][(i+2*j)%4]
   let v=sash(f,l,x,W,b,t,C,0x4b443b,2,b+1.688,.219,.041,shade)
   if(l===2){
    v.box(0,b+.827,.052,W,.027,.031,grille,M.METAL)
    for(let s of [-1,1])v.box(s*.317,b+1.177,.047,.024,t-b,.037,grille,M.METAL)
    if(i%4===1&&j===1)v.front(0,t-.629,.031,W,1.223,0x9c9381,M.FABRIC)
   }
  }
 }
 if(wide){
  f.box(0,5.771,.275,w,.238,.554,C,M.STUCCO)
  course(f,0,5.896,.379,w,C,[[0,.114,.244],[.106,.135,.172],[.196,.082,.099]],M.STONE)
  guard(f,w,5.992,l,.514)
  let n=round((w-.278)/1.141)
  for(let i=0;i<=n;i++){
   let x=(w-.306)*(i/n-.5)
   f.beam([x,5.106,0],[x,5.788,.473],.219,.194,C,M.STUCCO)
   f.box(x,5.615,.169,.213,.247,.385,C,M.STUCCO)
  }
 }else{
  guard(f,.462*w,6.174,l,.54)
  for(let s of [-1,1])f.beam([s*.219*w,5.552,0],[s*.219*w,6.197,.511],.044,.047,iron,M.METAL)
 }
 if(w>13){
  guard(f,.264*w,10.087,l,.495)
  for(let s of [-1,0,1])f.beam([s*.12*w,9.357,0],[s*.12*w,10.074,.488],.043,.049,iron,M.METAL)
 }
 let y=13.767
 let strip=wide?w*.669:w*.764,N=wide?round(strip/1.535):round(strip/1.228)
 let openings=[[0,strip,y,17.061]]
 if(wide)openings.push(...[-1,1].map(s=>[s*w*.426,1.052,y+.251,y+2.167]))
 walls(f,-w/2,w/2,13.287,h1,openings,C)
 if(wide)for(let s of [-1,1])sash(f,l,s*w*.426,1.052,y+.251,y+2.167,C,bronzed,2,15.166,.234,.037)
 topTier(f,strip,y,16.371,N,l,.707)
 if(!wide)f.front(0,17.033,0,strip,.342,C,M.STUCCO)
 if(h2>0){
  f.b.tri(f.p(-w/2,h1,0),f.p(w/2,h1,0),f.p(0,h1+h2,0),C,M.STUCCO)
  for(let s of [-1,1])f.beam([s*w/2,h1,.042],[0,h1+h2,.042],.143,.219,clay,M.TILE)
  f.front(0,h1+.603,.031,.712,.64,0x534b42,M.METAL)
  if(l)for(let j=-2;j<=2;j++)f.box(0,h1+.605+j*.103,.063,.67,.028,.052,aged,M.PLANK)
 }else redTile(f,l,w+.068,h1-.169,-2.449,2.814,.994,clay,.411)
}
function warbyGlass(v,l,W,i){
 let c=0x43352e
 if(!l){pane(v,0,W,.163,4.42,2,c,55,l);return}
 room(v,W,4.427,6.66,0xdcc4a1,0x976c53,0xe6d6b9)
 let q=v.sub(0,-5.122)
 counter(q,W-.144,1.136,.643,c,0xb98556)
 for(let s of [-1,1]){
  let q=v.sub(s*(W/2-.087),-2.99,s*pi/2)
  q.box(0,1.787,-.031,4.55,1.953,.161,c,M.PLANK)
  q.front(0,1.789,.057,4.417,1.782,0xe2cda1,M.PLANK)
  for(let j=0;j<6;j++){
   let y=1.012+j*.285
   q.box(0,y,.113,4.429,.028,.194,0x805535,M.PLANK)
   if(l===2)for(let k=-4;k<=4;k++){
    let x=k*.441
    for(let r of [-1,1])q.ring(x+.055*r,y+.067,.209,.039,.032,.011,(k+j)%3?bronzed:0x65798b,M.METAL,7,0,TAU)
    q.box(x,y+.073,.206,.192,.011,.013,aged)
   }
  }
 }
 tracklights(v,0,-1.218,3.132,W-.842,4,l)
 pendants(v,l,-.141,-3.38,2.673,4.17,W-.843,3,0xb79c6c)
 if(i===0){
  entry(v,0,0,1.767,3.101,bronzed,l,'555')
  for(let s of [-1,1])glazing(v,(W+1.77)*s/4,(W-1.77)*.5,.182,3.102,1,bronzed,l)
 }else{
  glazing(v,0,W,.594,3.131,2,bronzed,l)
  tilePlinth(v,l,W,.114,.447,0x766450)
  counter(v.sub(0,-.511),W-.391,.891,.586,0x735244,0xe0caa9)
  for(let k=-3;k<=3;k++){
   let q=v.sub(k*.464,-.448),H=1.132+.207*cos(k*2)
   q.box(0,(H+.887)*.5,0,.222,H-.884,.188,k%2?paper:0x89a1ad,M.STONE)
   for(let s of [-1,1])q.ring(s*.058,H+.061,.099,.047,.037,.011,aged,M.METAL,11,0,TAU)
   q.box(0,H+.067,.094,.218,.013,.018,aged,M.PLANK)
  }
  let letters=emblem('warbydisplay',139,101,[['WARBY',69,30,126,29,'Sans',760,8],['PARKER',69,69,126,28,'Sans',760,8]])
  sign(v,0,2.123,.047,1.24,.789,letters,paper)
 }
 pane(v,0,W,3.116,4.656,5,c,23,l,0,3.729,.044)
}
function parker(f,l,w){
 let W=(w-1.712)*.5,centers=[-w/4,w/4]
 walls(f,-w/2,w/2,.139,5.224,centers.map(x=>[x,W,.138,5.224]),medic)
 for(let [i,x] of centers.entries()){
  let v=f.sub(x,0)
  // Slightly pointed lunettes.
  let d=.427
  arcade(v,W,.151,2.434,1.714,5.224,d,l,medic)
  warbyGlass(v.sub(0,-d),l,W,i)
  v.box(0,3.094,-.007,W,.149,.347,bronzed,M.PLANK)
  v.box(0,3.197,.148,W+.067,.048,.058,0x352c29,M.PLANK)
  if(l)for(let k=0;k<10;k++)v.box((k-4.5)*W/10,2.993,.064,W/10-.025,.091,.101,bronzed,M.PLANK)
 }
 sign(f,0,4.785,.041,4.326,.38,'WARBY PARKER',0x252021,'Sans',670,12)
 sign(f,0,4.814,.065,4.326,.38,'WARBY PARKER',0x413a32,'Sans',670,12)
}


// The chamfered reveals and carved lintels belong to the original shops
// on Hamilton. The steel lamps and green pots are more recent.
function shaped(f,l,w,b,t,d,c=medic){
 let r=w*.161,drop=.376
 for(let s of [-1,1]){
  f.sub(s*w*.5,-d*.5,s*pi/2).front(0,(b+t-drop)*.5,0,d,t-drop-b,c,M.STUCCO)
  let p=(x,y,z=0)=>f.p(s*x,y,z)
  let A=p(w*.5,t-drop),B=p(w*.5-r,t),a=p(w*.5,t-drop,-d),bck=p(w*.5-r,t,-d)
  if(s===1){
   f.b.tri(A,p(w*.5,t),B,c,M.STUCCO)
   f.b.quad(A,B,bck,a,tint(c,.877),M.STUCCO)
  }else{
   f.b.tri(A,B,p(w*.5,t),c,M.STUCCO)
   f.b.quad(B,A,a,bck,tint(c,.877),M.STUCCO)
  }
 }
 f.box(0,t,-d/2,w-2*r,.014,d,c,M.STUCCO,32)
}
function greenPot(f,l,s,r=1,flower=false){
 let c=0x4f8270
 f.pole(0,0,.147,.55*r,.269*r,c,M.STONE,.366*r,11)
 f.pole(0,0,.672*r,.045,.371*r,tint(c,1.116),M.METAL,.364*r,11)
 if(!l)return
 let R=rng(s)
 bush(f,0,.655*r,0,.353*r,.461*r,0x64823d,R,l,flower?0xb76c5c:0)
 if(l===2)tuft(f,0,.695,0,.511,.658*r,0x9a755a,R)
}
function greens(f,l,W,door,left,cut=false){
 let d=.396,c=0x51382e,t=cut?3.856:4.158,b=door?.159:.729
 let q=cut?f.sub(0,-d):arcade(f,W,b,2.838,1.113,5.222,d,l,medic)
 if(cut)shaped(f,l,W,b,t,d)
 if(!door){
  tilePlinth(f,l,W,.139,.528,0x755746)
  f.flat(0,.744,-.181,W,.493,0x785e47,M.STONE)
 }
 if(l){
  room(q,W,t+.151,left?3.818:4.231,0xd8c4a3,0xb9a389,0xdccab0)
  if(door){
   entry(q,0,0,1.813,3.048,c,l,'581',true,2.495)
   for(let s of [-1,1])glazing(q,s*(W+1.804)/4,(W-1.8)/2,.162,3.048,1,c,l)
   menu(f,W*.5+.193,1.589,.029,.316,.497,'sweetgreen',l,c,0x344331,0xe0d7b3)
  }else{
   glazing(q,0,W,b,3.053,1,c,l,0,0,.064,.353)
   f.box(0,2.972,.039,W,.084,.153,c,M.PLANK)
   let R=rng(W+f.x*.471)
   for(let i=0;i<5;i++){
    let v=q.sub(W*((i+.5)/5-.5),-.561)
    v.pole(0,0,.168,.644,.151,0x665846,M.STONE,.226,7)
    bush(v,0,.77,0,.306,.736,0x45623d,R,l)
    if(l===2)tuft(v,0,.891,0,.722,1.174,0x497246,R)
   }
   for(let s of [-1,1])sign(q,s*.32,1.815,.026,.447,.091,s===1?'sweet':'green',paper,'Sans',660,1)
  }
  pendants(q,l,.119,-1.464,2.426,3.352,W*.55,2,0x754632)
  let x=left?.313:-.262
  counter(q.sub(x,-2.118),W-.676,1.132,.769,0xc3aa84,0xebdcbe)
  let R=rng(743)
  for(let j=0;j<4;j++){
   let t=q.sub(x+(j-1.5)*(W-.736)/4,-1.964)
   t.pole(0,0,1.137,.124,.116,paper,M.MATTE,.183,8)
   t.pole(0,0,1.264,.028,.146,R.pick([0x7b903e,0x7e993e,0xb3472b]),M.FABRIC,.14,9)
  }
 }else pane(q,0,W,b,t,1,c,53,0)
 pane(q,0,W,3.08,t,4,c,23,l)
 f.box(0,3.051,-.144,W,.113,.377,c,M.PLANK)
 for(let j=-5;j<=5;j++){
  let h=cut?.762:1.005-.254*(j/5)**2
  f.box(j*W/13,3.076+.5*h,-.253,.033,h,.051,c,M.PLANK)
  if(l===2)f.pole(j*W/13,-.253,3.211,.117,.051,c,M.PLANK,.051,6)
 }
}
// Both frontages share a recessed shop with a long, low carved screen.
function sweetgreen(f,l,w,ham){
 let n=ham?3:4,size=(w-.547)/n
 let holes=[]
 for(let i=0;i<n;i++){
  let x=(i+.5-n/2)*size,W=size-.654,door=i===1
  if(ham&&i===1)W-=.35
  holes.push([x,W,.156,ham?3.856:5.224])
  greens(f.sub(x,0),l,W,door,i<n/2,ham)
 }
 walls(f,-w/2,w/2,.124,5.224,holes,medic)
 if(ham){
  sign(f,0,4.497,.028,4.312,.647,'sweetgreen',0x2c302b,'Sans',640,-5)
  sign(f,0,4.528,.061,4.312,.647,'sweetgreen',0x414335,'Sans',640,-5)
 }
 for(let j=0;j<=n;j++){
  let x=(j-n/2)*size
  if(j===1||j===2)lantern(f,x,2.533,.237,l)
  if(!l||!ham&&j===0)continue
  greenPot(f.sub(x,.473),l,x+f.x,ham?1.023:.946,j%2===1)
 }
 if(ham&&l)for(let x of [-size,size]){
  let v=f.sub(x,1.279,0,.147)
  v.pole(0,0,.699,.072,.363,0xdfdac9,M.METAL,.362,16)
  v.pole(0,0,0,.711,.034,silver,M.CHROME)
  v.pole(0,0,.016,.049,.251,0xdad4c4,M.METAL,.241)
  for(let s of [-1,1])chair(v.sub(.614*s,0,s*pi/2),l,0xe5e0d1,0xe3dccd)
 }
}
function officeDoor(f,l,w){
 let W=1.993
 walls(f,-w/2,w/2,.133,5.224,[[0,W,.125,5.224]],medic)
 let v=arcade(f,W,.154,2.137,.955,5.224,.762,l,medic)
 f.flat(0,.163,-.376,W,.784,0xa16b4e,M.TILE)
 door(v,0,0,W,3.133,0x9c6741,l,'',false,23,true,.336)
 v.box(0,1.323,.128,1.856,.068,.036,0xc29162,M.PLANK)
 sign(v,0,1.658,.133,.977,.126,'wealthfront',paper,'Sans',530,3)
 let board=pic('medico-dental',209,98,(g,W,H)=>{
  g.fillStyle='#ddc8a2';g.fillRect(0,0,W,H)
  for(let i=0;i<13;i++)for(let j=0;j<6;j++)if(i===0||i===12||j===0||j===5){
   g.fillStyle=['#7b977f','#a28f65','#678585','#b1a17e'][(i+13*j)%4]
   g.fillRect(i*16+1,j*16+1,15,15)
  }
  textFit(g,'MEDICO-DENTAL',104,35,159,14,'Fraunces',590,'#505a50',5)
  textFit(g,'BUILDING',104,55,106,14,'Fraunces',600,'#505a50',6)
  textFit(g,'261',104,72,38,10,'Sans',555,'#745e46',11)
 })
 f.front(0,3.876,.017,2.412,1.112,paper,M.SIGN,board)
 greenPot(f.sub(1.421,.391),l,1441,1.182,true)
 if(l){
  // Fluted iron spike balconies above the office entrance.
  for(let j=-1;j<=1;j++){
   let x=j*.991
   f.box(x,5.254,.289,.852,.07,.599,iron,M.METAL)
   f.box(x,5.903,.526,.876,.039,.061,iron,M.METAL)
   for(let k=-3;k<=3;k++){
    f.beam([x+k*.109,5.269,.489],[x+k*.068,4.851+.07*abs(k),.164],.032,.029,grille,M.METAL)
    f.box(x+k*.109,5.587,.523,.023,.627,.043,iron,M.METAL)
   }
  }
 }
}
function tileShop(f,l,w){
 // Former Scandia bay. The 2026 showroom catalogue lists the same suite.
 let bay=w*.357,X=.302*(w-bay),W=(w-bay)*.5-.617
 let centers=[-bay*.5-X,bay*.5+X]
 walls(f,-w/2,w/2,.148,5.224,[[centers[0],W,.153,5.224],[0,bay,.151,3.112],[centers[1],W,.151,5.224]],medic)
 let r=reveal(f,0,bay,.157,3.119,.815,medic)
 if(l){
  room(r,bay,3.171,4.855,0xc3ac8d,0x94775e,0xf5e2bf)
  counter(r.sub(.113,-2.795),bay-.946,1.216,.624,0xae8457,0xebe0c9)
  tracklights(r,.134,-1.713,2.981,bay*.77,4,l)
  entry(r,0,0,1.922,3.085,aged,l,'261')
  for(let s of [-1,1])glazing(r,s*(bay+1.951)*.25,(bay-1.951)*.5,.198,3.091,1,aged,l)
 }else pane(r,0,bay,.169,3.108,3,aged,56,0)
 sign(f,0,3.588,.027,bay*.889,.351,'FIRECLAY TILE',0x553e30,'Sans',710,7)
 for(let [i,x] of centers.entries()){
  let q=f.sub(x,0)
  let v=arcade(q,W,.567,2.131,1.552,5.224,.395,l,medic)
  tilePlinth(q,l,W,.139,.432,0x755841)
  q.box(0,2.886,.038,W,.118,.327,aged,M.PLANK)
  q.box(0,2.947,.034,W,.066,.408,0x916147,M.PLANK)
  pane(v,0,W,2.895,3.911,6,aged,23,l)
  if(l){
   room(v,W,3.174,3.522,0xe1cfad,0xc9b593,0xeadabc)
   tracklights(v,0,-.934,2.925,W-.733,3,l)
   glazing(v,0,W,.551,2.857,1,aged,l,0,0,.053,.346)
   counter(v.sub(0,-.946),W-.467,.794,.741,0x8f7355,0xe9ddbd)
   let R=rng(i+163),colors=[0x457572,0x778681,0x5f6352,0x91634c,0xba9575,0xddc7a2,0xedddca]
   for(let k=0;k<3;k++){
    let g=v.sub((k-1)*(W-.346)/3,-1.451,-.071*(k-1))
    let w=(W-.681)/3
    g.box(0,1.638,0,w,1.756,.104,0xe9ddcb,M.STONE)
    let cols=k===1?5:3
    for(let a=0;a<cols;a++)for(let j=0;j<6;j++)g.front((a+.5-cols/2)*(w-.04)/cols,.941+j*.274,.059,(w-.04)/cols-.011,.263,R.pick(colors),M.STONE)
   }
   sign(v,0,1.904,.027,1.685,.253,'FIRECLAY TILE',paper,'Sans',710,6)
  }else pane(v,0,W,.555,2.881,1,aged,56,0)
  if(i)greenPot(q.sub(W*.5+.172,.432),l,829)
 }
}
function medicoDental(b,r,l){
 let C=medic
 // Four separate masses read above the eave. The stepped roof behind
 // the public gable hides a taller penthouse and the elevator core.
 shell(b,[r[0],2,16.931,0,r[4]],l,C,M.STUCCO,['W','N'])
 let west=ram(b,102.363),south=new Frame(b,94.52,131.455)
 let optical=10.339,grocery=18.753,corner=11.926,mid=4.213,showroom=14.348
 let p=west.sub(optical/2,0),g=west.sub(optical+grocery/2,0)
 parker(p,l,optical)
 sweetgreen(g,l,grocery,false)
 upperTier(p,l,optical,4,false,17.171,0)
 upperTier(g,l,grocery,8,true,17.607,0)
 let s=south.sub(corner/2,0),v=south.sub(corner+mid/2,0),u=south.sub(corner+mid+showroom/2,0)
 sweetgreen(s,l,corner,true)
 officeDoor(v,l,mid)
 tileShop(u,l,showroom)
 upperTier(s,l,corner,6,true,17.607,1.778)
 upperTier(v,l,mid,2,false,17.117,0)
 upperTier(u,l,showroom,6,true,17.089,0)
 let f=new Frame(b)
 f.box(103.9,17.981,114.953,12.365,2.131,19.713,C,M.STUCCO)
 f.box(103.9,19.183,114.953,12.462,.287,19.832,clay,M.TILE)
 f.box(101.2,19.577,117.759,4.772,.829,6.477,C,M.STUCCO)
 f.box(101.2,20.017,117.759,5.08,.156,6.542,clay,M.TILE)
 f.sub(125.007,116.86,-pi/2).box(0,6.011,.14,28.91,.11,.486,tint(C,.88),M.STONE)
 for(let i=0;i<9;i++){
  let q=f.sub(125.023,104.405+3.081*i,-pi/2)
  for(let j=0;j<3;j++)pane(q,0,1.341,6.22+3.941*j,8.666+3.941*j,2,bronzed,23,l,0,7.766+3.941*j,.053)
 }
}
export const ramonaEast={59399:nola,59397:thePro,59398:medicoDental}
export function eastWalls(g,r){
 let id=r[0]
 if(id===59399){
  let x=94.544,z=79.041
  g.poly([x,71.601,x,z-2.201,96.382,z-2.201,96.382,z+2.201,x,z+2.201,x,86.47,125,86.47,125,71.609],.087)
  for(let s of [-1,1]){
   g.wall(93.865,z+s*2.567,93.868,z+s*4.636,.417)
   g.wall(92.782,z+s*2.598,92.782,z+s*4.691,.389)
   for(let k of [2.022,4.965])g.disc(92.166,z+s*k,.093)
  }
  return true
 }
 if(id===59397){
  let p=r[4].slice()
  p.splice(2,0,94.53,90.383,95.787,90.845,95.787,92.731,94.53,93.224)
  g.poly(p,.112)
  return true
 }
 if(id===59398){
  g.poly(r[4],.079)
  for(let z of [113,117.792,122.384,126.825,131.168])g.disc(94.056,z,.361)
  for(let x of [94.811,98.599,102.379,106.17,109.992,124.573])g.disc(x,131.936,.386)
  for(let x of [96.685,104.269])g.wall(x-.675,132.743,x+.675,132.743,.371)
  return true
 }
 return false
}

