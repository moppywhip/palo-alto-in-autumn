import {M,pi,TAU,cos,sin,min,abs,round,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glazing} from './display.js'
import {lathe} from './tableware.js'
import {goblet} from './stemware.js'
import {streetDoor} from './cardinalInteriors.js'
import {dado,framed,brass,oak,mahogany,bottleGreen} from './osteriaPaper.js'
import {diningRoom} from './osteriaTables.js'
import {osteria as t,cornerPrint,partition,hostEdge,spandrels,kitchen,barD,pictureWall,lightDrops} from './osteriaPlan.js'
const {L,R,D,notch,B}=cornerPrint
const ivory=0xf2dfc7,cream=0xfff2dc,stone=0xdecbb8,green=0x283428,iron=0x302522
const wine=0x812b33,linen=0xe8d8c3,bronze=0x8d6343,cloth=0x672633,oakDark=0x291b19
const cloud=0x8c837a,silver=0xa7a197
const brow=3.061,cap=4.613,projection=1.19
function nameplate(glass){
 return pic(glass?'247-gold-leaf':'247-awning',412,114,(g,W,H)=>{
  const C=glass?'#292420':'#fff5e6',highlight=glass?'#c29251':'#fff5de'
  g.fillStyle=highlight
  if(!glass){
   g.fillRect(2,4,W-4,9)
   g.fillRect(2,76,W-4,32)
  }
  for(let [i,c]of [...'OSTERIA'].entries()){
   const x=32+57.8*i
   if(glass)textFit(g,c,x+1.7,46,55,69,'Sans',503,highlight)
   textFit(g,c,x,46,55,66,'Sans',glass?460:577,C)
   if(i!==6&&!glass){
    g.fillStyle=highlight;g.beginPath();g.moveTo(x+30,39);g.lineTo(x+33,45)
    g.lineTo(x+30,51);g.lineTo(x+27,45);g.fill()
   }
  }
  if(glass){
   g.fillStyle=highlight;g.fillRect(2,94,94,2);g.fillRect(315,94,94,2)
   textFit(g,'mangia bene!',206,94,229,37,'Script',452,C)
  }else textFit(g,'Cucina Toscana',206,92,339,34,'Script',546,'#682127',6,true)
 })
}
function canopy(q,w,l,side){
 const shift=side?-1:1
 // The deep claret fascia turns a radiused corner over the pier.
 const extension=projection-.449,W=w+extension,edge=projection
 let f=q.sub(extension*shift*.5,0)
 f.box(0,(cap+brow)*.5,edge,W,cap-brow,.061,wine,M.FABRIC)
 f.box(0,cap-.044,edge*.5,W,.097,edge,wine,M.FABRIC)
 f.box(0,brow+.029,edge*.5,W,.073,edge,mahogany,M.PLANK)
 f.box(-shift*(W*.5-.03),(cap+brow)*.5,edge*.5,.057,cap-brow,edge,wine,M.FABRIC)
 q.box(0,3.824,-.109,w,1.598,.184,iron,M.PLANK)
 q.box(0,3.099,.021,w,.082,.136,mahogany,M.PLANK)
 const logo=side?-w*.5+3.599:-w*.5+3.323
 sign(q,logo,3.919,edge+.041,3.461,.946,nameplate(false),ivory)
 const a=shift*W*.5
 const b=a-shift*(side?3.167:4.538)
 f.box(0,3.384,edge+.036,W,.027,.021,ivory,M.FABRIC)
 f.box(0,3.063,edge+.036,W,.019,.022,ivory,M.FABRIC)
 if(!l)return
 const n=round(W/1.166)
 for(let j=0;j<n;j++)f.box(W*((j+.5)/n-.5),3.931,edge+.029,.014,1.13,.008,0x71232d,M.FABRIC)
 // The two-course checked valance is confined to the corner returns.
 let m=round(abs(b-a)/.161)
 for(let j=0;j<m;j++)for(let k=0;k<2;k++){
  const x=a+(b-a)*(j+.5)/m
  f.front(x,3.151+.147*k,edge+.057,abs(b-a)/m,.147,(k+j)%2?ivory:wine,M.FABRIC)
 }
}
function rounded(q,l){
 const r=.479,e=projection-.449
 const p=(u,y,R=r)=>q.p(e+R*sin(u*pi/2),y,e+R*cos(u*pi/2))
 const n=l?10:4
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n
  q.b.quad(p(a,brow),p(b,brow),p(b,cap),p(a,cap),wine,M.FABRIC)
  q.b.tri(q.p(e,cap,e),p(b,cap),p(a,cap),wine,M.FABRIC)
  q.b.tri(q.p(e,brow,e),p(a,brow),p(b,brow),mahogany,M.PLANK)
 }
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  let u=i/5,U=u+.2,y=brow+.011+j*.151
  q.b.quad(p(u,y,.495),p(U,y,.495),p(U,y+.151,.495),p(u,y+.151,.495),(i+j)%2?ivory:wine,M.FABRIC)
 }
}
function windows(q,x,w,n,l,hem,mark){
 let p=q.sub(x,0)
 p.box(0,.233,-.041,w,.481,.161,stone,M.TRAVERTINE)
 p.box(0,.496,-.014,w,.066,.193,iron,M.METAL)
 glazing(p,0,w,.497,brow,n,iron,l,-.014,0,.042,.361)
 p.box(0,1.436,-.009,w,.033,.051,iron,M.METAL)
 for(let i=0;i<n;i++){
  const h=hem[i],v=p.sub(w*((i+.5)/n-.5),0)
  v.box(0,(3.087+h)/2,-.127,w/n-.039,3.087-h,.014,linen,M.FABRIC)
  v.box(0,h,-.12,w/n-.036,.021,.026,bronze,M.METAL)
  if(l){
   v.box(w/n*.5-.056,(h+3.02)*.5,-.168,.008,3.023-h,.008,cream,M.FABRIC)
   v.box(0,.517,.022,w/n-.027,.026,.028,cloud,M.METAL)
  }
  if(i===mark)sign(v,0,1.859,.036,min(1.441,w/n-.229),.399,nameplate(true),0xf9f2e9)
 }
}
function front(b,f,l){
 const w=t.width,e=t.opening*.5+.102,a=t.door-e,h=t.door+e
 const side=f.sub(R,-D/2,-pi/2)
 canopy(f,w,l,false)
 canopy(side,D,l,true)
 rounded(f.sub(R,0),l)
 streetDoor(t,l,b,'247',iron,.364)
 f.flat(t.door,.023,-.487,t.opening-.101,.949,wine,M.FABRIC)
 const windowEnd=R-.746
 windows(f,(a+L+.818)/2,a-L-.818,1,l,[2.814],0)
 windows(f,(h+windowEnd)/2,windowEnd-h,5,l,[1.467,1.464,1.641,2.337,2.535],1)
 windows(side,-.024,D-1.568,6,l,[2.815,2.817,2.782,2.581,2.861,2.832],4)
 for(let s of [-1,1])f.box(t.door+e*s,1.508,.01,.078,3.095,.132,iron,M.METAL)
 for(let j=0;j<3;j++)side.box(-D/2+.733+4.175*j,1.561,-.011,.111,3.131,.151,iron,M.METAL)
 if(!l)return
 // Brass hanging menu case belongs to the vestibule, on the right as
 // one approaches the door. No prices, specials or invented hours.
 let menu=f.sub(t.door+t.opening*.5-.061,-.361,pi/2)
 const sheet=pic('osteria-pasta-card',194,278,(g,W,H)=>{
  g.fillStyle='#f8eedc';g.fillRect(0,0,W,H)
  g.strokeStyle='#82433d';g.lineWidth=2;g.strokeRect(6,6,W-12,H-12)
  textFit(g,'OSTERIA',W/2,36,W-44,29,'Fraunces',526,'#312720',3)
  textFit(g,'Pasta',W/2,74,W-77,24,'Script',510,'#922f27')
  for(let [j,s]of ['Capellini al Pomodoro','Raviolini di Spinaci','Gnocchi al Pesto','Pappardelle alla Bolognese','Spaghetti alla Carbonara','Tortellini alla Panna'].entries())
   textFit(g,s,W/2,105+j*26,W-28,12,'Fraunces',587,'#422920')
 })
 menu.box(0,1.476,0,.42,.598,.062,brass,M.METAL)
 menu.front(0,1.476,.041,.382,.55,cream,M.SIGN,sheet)
}

function shutter(f,l){
 const [a,b,c,d]=spandrels
 const p=f.sub(partition,0,-pi/2)
 const y=1.919,H=3.895
 for(let [A,B]of [[0,a],[b,c],[d,kitchen]]){
  const q=p.sub((A+B)/2,0)
  q.box(0,H*.5,0,B-A,H,.333,cream,M.STUCCO)
  for(let s of [-1,1]){
   const v=q.sub(0,s*.174,s<0?pi:0)
   dado(v,B-A,l,green,A===0)
   if(A===b){
    if(l)framed(v.sub(0,.008),l,0,1.837,.443,.632,s===1?16:17)
    v.box(0,3.713,0,B-A+.108,.267,.293,mahogany,M.PLANK)
   }
  }
 }
 for(let [A,B]of [[a,b],[c,d]]){
  const r=(B-A)/2,mid=(A+B)/2
  const n=l?32:14
  for(let j=0;j<n;j++){
   const x=mid+r*cos(pi*j/n),Y=y+r*sin(pi*j/n),X=mid+r*cos(pi*(j+1)/n),T=y+r*sin(pi*(j+1)/n)
   for(let s of [-1,1]){
    const z=s*.166
    p.b.quad(p.p(x,Y,z),p.p(X,T,z),p.p(X,H,z),p.p(x,H,z),s>0?bottleGreen:green,M.MATTE)
   }
   p.b.quad(p.p(x,Y,-.166),p.p(x,Y,.166),p.p(X,T,.166),p.p(X,T,-.166),oak,M.PLANK)
  }
  for(let s of [-1,1]){
   const z=s*.182
   p.ring(mid,y,z,r,r,.079,mahogany,M.PLANK,n)
   p.ring(mid,y,z+.014*s,r+.067,r+.067,.021,brass,M.METAL,n)
   p.box(mid,3.721,z,B-A,.199,.146,mahogany,M.PLANK)
   for(let k of [-1,1]){
    let x=mid+k*r
    p.box(x,y*.5,z,.077,y,.071,mahogany,M.PLANK)
    p.box(x+.067*k,y*.5,z+s*.017,.019,y,.056,brass,M.METAL)
    p.box(x+.037*k,y,z,.201,.083,.136,oak,M.PLANK)
   }
  }
 }
}
function pendant(q,l,h,s=1){
 const n=l?12:7
 const v=q.sub(0,0,0,h)
 v.pole(0,0,.011,3.882-h,.012,brass,M.METAL,.017,6)
 v.pole(0,0,3.831-h,.09,.073,brass,M.METAL,.128,n)
 v.ball(0,.029,0,.127*s,0xffd179,M.GLOW,.186*s,.127*s,n)
 if(!l)return
 for(let i=0;i<n;i++){
  const p=v.sub(0,0,i*TAU/n),r=.182*s
  p.pipe([0,.181*s,0],[r,.154*s,0],.009,brass,M.METAL,.006,6)
  // Two ranks of glass petals around the light, each on a small loop.
  for(let k=0;k<2;k++){
   const R=r*(1-.322*k),dy=.095*s*k
   const c=k?0xffc77b:i%3?0xffe9b7:0xf5ad62
   p.ball(R,.083*s-dy,0,.029*s,c,k?M.GLAZE:M.GLOW,.113*s,.032*s,9)
   p.ball(R,.021*s-dy,0,.029*s,c,M.GLAZE,.042*s,.034*s,7)
   p.ball(R,-.023*s-dy,0,.015*s,brass,M.CHROME,.014*s,.016*s,6)
  }
 }
 v.pole(0,0,-.107*s,.031,.053*s,brass,M.CHROME,.054*s,8)
 v.ball(0,-.143*s,0,.045*s,0xffcf7f,M.GLAZE,.067*s,.039*s,8)
}
function sconce(q,l){
 q.disk(0,0,.012,.102,.133,brass,M.METAL,18)
 q.pipe([0,.016,0],[0,-.045,.165],.013,brass,M.CHROME,.011,7)
 q.pole(0,.153,-.112,.252,.019,brass,M.METAL,.019,8)
 q.pole(0,.163,.042,.282,.061,0xffdd95,M.GLOW,.066,9)
 for(let y of [.036,.331]){
  q.pole(0,.163,y,.021,.09,brass,M.METAL,.075,9)
  if(l)q.ball(0,y,.167,.032,brass,M.CHROME,.054,.03,7)
 }
 if(l)for(let j=0;j<13;j++){
  const x=.069*cos(j*TAU/13),z=.163+.069*sin(j*TAU/13)
  q.pole(x,z,.052,.279,.009,0xd99e5f,M.GLAZE,.008,5)
 }
}
function shell(f,l){
 const mat=0x733535,H=t.ceiling
 // Finish the bar and dining room as two rectangles around the return
 // in the hotel floor. Omit the front strip beneath the recessed door.
 for(let [x,X,d,Q]of [[L,R,t.offset,B],[notch,R,B,D],[L,t.door-t.opening*.5,0,t.offset],[t.door+t.opening*.5,R,0,t.offset]]){
  f.flat((x+X)/2,.004,-(d+Q)/2,X-x,Q-d,mat,M.FABRIC)
  f.box((x+X)/2,H+.077,-(d+Q)/2,X-x,.158,Q-d,0x91664a,M.PLANK,32)
 }
 const wall=f.sub(L+.049,-B/2,-pi/2)
 dado(wall,B,l,bottleGreen)
 for(let [d,h]of pictureWall)sconce(wall.sub(d-B/2,.041,0,h),l)
 const back=f.sub((notch+R)*.5,-D+.046)
 dado(back,R-notch,l,0x493334,true)
 const backLeft=f.sub((notch+L)*.5,-B+.046)
 dado(backLeft,notch-L,l,green)
 const endWall=f.sub(notch+.047,-(B+D)*.5,-pi/2)
 dado(endWall,D-B,l,green)
 framed(endWall,l,0,2.147,1.828,1.22,39)
 if(l){
  endWall.pipe([0,2.929,.068],[0,2.929,.269],.018,brass,M.METAL,.022,8)
  endWall.pipe([-.519,2.922,.261],[.519,2.922,.261],.046,brass,M.METAL,.046,12)
  endWall.box(0,2.888,.256,.977,.009,.07,0xffdcab,M.GLOW)
 }
 const privateWall=f.sub((partition+L)*.5,-kitchen)
 dado(privateWall,partition-L,l,green,true)
 if(l){
  for(let [i,[x,y,w,h]]of [[-1.524,1.714,.84,.59],[-.6,1.986,.743,.761],[.271,1.812,.738,.919],
   [1.297,1.968,.937,.683],[-1.442,2.55,.579,.759],[-.482,2.879,.961,.627],[.773,2.802,1.015,.62],
   [1.735,2.937,.621,.692],[-.677,1.354,.534,.354]].entries())
   framed(privateWall,l,x,y,w,h,i)
  for(let [i,[x,y,w,h]]of [[-1.723,1.59,1.091,.772],[-.462,1.83,1.182,.766],[.819,1.939,.948,.879],
   [1.852,1.803,.689,.962],[.611,2.942,1.376,.836],[-.718,2.845,.813,.784],[-1.668,2.641,.764,.911]].entries())
   framed(wall,l,x+.325,y,w,h,21+i)
  for(let d of [3.754,6.688,9.628,12.702]){
   const w=f.sub(R-.158,-d,pi/2)
   w.box(0,1.909,0,.139,2.803,.148,mahogany,M.PLANK)
   sconce(w.sub(0,.091,0,2.398),l)
  }
 }
 for(let [u,d,h]of lightDrops)pendant(f.sub(u,-d),l,h,1.328)
 pendant(f.sub(-3.968,-8.624),l,2.117,.881)
 for(let d of [4.678,9.298]){
  f.box(.005,3.776,-d,13.271,.311,.312,mahogany,M.PLANK)
  f.box(.005,3.591,-d,13.274,.076,.371,oak,M.PLANK)
  if(l)f.box(.005,3.579,-d,13.272,.017,.397,brass,M.METAL)
 }
 for(let x of [-2.075,2.439])f.box(x,3.794,-6.892,.181,.213,13.749,mahogany,M.PLANK)
 shutter(f,l)
}

function cabinet(q,w,l,n,depth=.66,top=1.024){
 q.box(0,top/2,0,w,top,depth,mahogany,M.PLANK)
 q.box(0,top+.018,0,w+.071,.049,depth+.101,cream,M.TRAVERTINE)
 q.box(0,top-.042,0,w+.035,.053,depth+.054,brass,M.METAL)
 if(!l)return
 const f=q.sub(0,depth*.5)
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*w
  f.box(x,top*.515,0,w/n-.042,.808,.032,oak,M.PLANK)
  f.box(x,top*.518,.008,w/n-.123,.71,.048,mahogany,M.PLANK)
  f.ball(x+w/n*.283,.737,.058,.022,brass,M.METAL)
 }
 f.box(0,.096,.04,w,.192,.081,oakDark,M.PLANK)
}
function arc(q,l,w,h=2.992){
 q.arch(0,1.089,.033,w,h-1.089,oakDark,M.PLANK,26)
 q.arch(0,1.171,.044,w-.112,h-1.214,0xa8997c,M.MIRROR,22)
 if(!l)return
 q.ring(0,h-w*.5,.089,w*.5,w*.5,.066,oak,M.PLANK,23)
 q.ring(0,h-w*.5,.094,w*.5-.048,w*.5-.049,.016,brass,M.METAL,23)
 for(let s of [-1,1])q.box(s*w*.5,(h-w*.5+1.089)*.5,.066,.087,h-w*.5-1.089,.127,oak,M.PLANK)
}
function flask(q,l,id){
 const c=[0x4c3c25,0x203527,0x3b301f,0x626442,0x5d2e1a,0x322722][id%6]
 const r=.039+.003*sin(id),h=.29+.03*sin(5.132*id)
 const cork=id%2?0x83282f:0xb78b44
 if(l===2){
  lathe(q,[[r*.721,0],[r,.005],[r,h*.602],[r*.95,h*.661],[r*.72,h*.729],[r*.348,h*.784],
   [r*.34,h*.902],[r*.371,h*.907,cork],[r*.38,h,cork],[r*.154,h,cork]],c,M.GLAZE,10)
  const white=id%3?0xe3c797:0xeaebdd
  q.pole(0,0,.054,.092,r+.001,white,M.MATTE,r+.001,10,false)
  q.disk(0,.116,r+.002,.015,.019,cork,M.MATTE,9)
  for(let j=0;j<2;j++)q.box(0,.076+.009*j,r+.002,.039,.002,.003,oak,M.MATTE)
 }else q.pole(0,0,0,h,r,c,M.METAL,r*.59,5)
}
function shelf(q,l,w,n,id){
 q.box(0,-.025,0,w,.054,.282,oak,M.PLANK)
 q.box(0,-.019,.153,w,.029,.021,brass,M.METAL)
 for(let j=0;j<n;j++)flask(q.sub(w*((j+.5)/n-.5),.039,j%3*.185),l,id+j)
}
function bar(f,l){
 // The bar wraps once behind the high stools at the north end of
 // the Ramona windows. Leave the working aisle inside the U.
 const v=f.sub(-.229,-barD+.989)
 cabinet(v,4.632,l,7,.653,.977)
 cabinet(f.sub(1.777,-11.831,-pi/2),3.022,l,5,.661,.977)
 const q=f.sub(-.023,-D+.107)
 for(let j=-1;j<=1;j++){
  let m=q.sub(j*1.497,0)
  arc(m,l,1.307,3.078)
  if(l){
   shelf(m.sub(0,.199,0,1.367),l,1.257,10,41+j*13)
   shelf(m.sub(0,.199,0,1.902),l,1.254,9,31+j*11)
  }
 }
 cabinet(q.sub(0,.364),4.758,l,6,.787,.944)
 cabinet(f.sub(4.669,-13.629),3.459,l,5,.604,.971)
 arc(q.sub(3.497,0),l,1.486)
 framed(q.sub(5.452,.019),l,0,2.067,1.272,1.958,19)
 const rail=f.sub(1.777,-11.849,-pi/2)
 rail.pipe([-1.295,.236,.514],[1.304,.236,.514],.027,brass,M.CHROME,.027,10)
 for(let s of [-1,0,1])rail.pipe([1.274*s,.238,.327],[1.274*s,.235,.514],.021,brass,M.CHROME,.021,8)
 if(l){
  for(let i=-6;i<=6;i++)goblet(q.sub(.181*i,.641,0,.995),l)
  for(let i=-1;i<=1;i++)pendant(f.sub(i*1.151,-10.185),l,2.205,.647)
  for(let i of [-1,1])sconce(q.sub(2.392*i,.152,0,2.227),l)
  // A bowl on the counter holds citrus for the bar.
  const bowl=v.sub(-.397,.121,0,1.028)
  lathe(bowl,[[.047,0],[.101,.032],[.144,.082],[.135,.087],[.067,.042]],ivory,M.GLAZE,18)
  for(let j=0;j<10;j++)bowl.ball(.086*cos(j*4.027),.092+.017*sin(j*2.197),.068*sin(j*4.027),.042,j%3?0xca9239:0x878c2c,M.GLAZE,.038,.041,7)
  for(let i=0;i<6;i++){
   flask(v.sub(.677+i*.137,.034,i*.717,1.028),l,i)
   goblet(rail.sub(.316*i-.751,.037,0,1.023),l)
  }
 }
}
function passage(f,l){
 const host=f.sub(hostEdge,-4.254,-pi/2)
 cabinet(host,3.294,l,5,.393)
 cabinet(f.sub(-5.771,-5.954),1.598,l,3,.683)
 const q=f.sub(L+.201,-4.654,-pi/2)
 cabinet(q.sub(0,.084),3.173,l,5,.417)
 const left=f.sub(L+.318,-7.61,-pi/2)
 cabinet(left,2.377,l,3,.501,.947)
 const booth=f.sub((L+partition)*.5,-9.219)
 booth.box(0,.53,.115,partition-L,.985,.451,oak,M.PLANK)
 booth.box(0,.816,.245,3.312,.689,.175,cloth,M.FABRIC)
 if(!l)return
 for(let i=0;i<3;i++){
  const p=left.sub(.686*i-.679,0,0,.99)
  for(let j=0;j<7;j++)p.pole(0,0,j*.014,.018,.093,ivory,M.GLAZE,.133,12)
 }
 shelf(q.sub(.325,.034,0,1.157),l,2.66,16,38)
 const a=host.sub(-.971,-.029,0,1.068)
 a.box(0,.027,0,.304,.047,.281,oakDark,M.METAL)
 a.box(0,.119,0,.041,.219,.052,iron,M.METAL)
 a.box(0,.228,0,.416,.236,.044,iron,M.METAL)
 a.box(0,.229,-.021,.374,.188,.016,0x637986,M.GLASS)
 const r=rng(24744)
 for(let j=0;j<7;j++){
  const p=host.sub(.101,.016,r.b(-.054,.053),1.072+j*.026)
  p.box(0,.013,0,.258,.022,.386,cloth,M.FABRIC)
  p.box(.013,.014,.014,.246,.014,.381,cream,M.FABRIC)
  p.flat(0,.024,0,.153,.05,brass,M.METAL)
 }
 const tree=host.sub(1.154,0,0,1.074)
 lathe(tree,[[.097,0],[.117,.028],[.141,.207],[.137,.279],[.114,.361],[.094,.371]],ivory,M.GLAZE,18)
 for(let j=0;j<14;j++){
  let u=tree.sub(0,0,j*2.381),a=r.b(.059,.327),H=r.b(.647,1.494)
  u.pipe([0,.287,0],[a,H,.01],.006,oak,M.PLANK,.003,5)
  for(let i=0;i<9;i++){
   const x=a*(.402+i*.075),y=.317+(H-.317)*(.422+i*.079)
   u.ball(x,y,(i%2?1:-1)*.037,.011,i%3?0x58642c:0x7c7532,M.FABRIC,.019,.059,5)
  }
 }
}
export function osteriaRoom(b,l){
 const f=t.frame(b)
 shell(f,l)
 front(b,f,l)
 diningRoom(f,l)
 bar(f,l)
 passage(f,l)
}
