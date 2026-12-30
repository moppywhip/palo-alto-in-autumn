// Deliveries enter from Encina, Hummingbird and the narrow court opening
// off Coastal Oak. Each row starts at a corner of an individual building.
// Distances run clockwise in the local coordinates of villagePlan.js.
import {Frame} from './mesh.js'
import {fallen} from './leaf.js'
import {M,cos,pi,max,round,ceil,tint,rng,blend} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {pane,reveal} from './millwork.js'
import {entry,room} from './display.js'
import {village,arcadeGrade} from './villagePlan.js'

const cream=0xeee3cb,timber=0x574a3d,warm=0x837765,metal=0x625e55,putty=0xb7b09f,
 glass=0x485253,bronze=0x483e33,red=0xb73e31,silver=0xaba99f,iron=0x403f3b,
 charcoal=0x2c302f,light=0xffdfaa
const coats=[0xc2b79f,0xb4a489,0xbeb196,0xb8ab98,0xbcae95]
const doors=[0x837963,0x817763,0x746b5f,0x7b7368,0x66665c,0x69655e]
const openings={
 // position, suite, treatment. The ends in the arcade have display bays.
 102:[[3.87,'','louver']],
 103:[[1.843,'21','pair'],[4.849,'','vent'],[6.61,'','utility']],
 104:[[3.073,'','utility'],[8.436,'','door'],[12.048,'','louver'],[16.714,'20','lite'],[20.06,'','vent'],
  [25.01,'18','pair'],[29.457,'','utility'],[33.78,'16','door'],[37.34,'15','door'],[42.976,'13B','lite'],[46.776,'13A','pair']],
 105:[[1.241,'','vent']],
 106:[[3.816,'','pair'],[8.628,'','ribbon'],[14.868,'9','lite'],[17.389,'','utility']],
 107:[[2.612,'','louver']],
 108:[[2.967,'','utility'],[7.483,'','lite'],[12.695,'4','door'],[15.726,'3','lite']],
 110:[[2.014,'','louver'],[7.323,'','office'],[11.634,'1','pair'],[16.558,'','ribbon'],[23.63,'','ribbon']],
 203:[[5.927,'82','lite'],[9.163,'','vent'],[13.382,'75','door'],[17.434,'','utility'],
  [22.03,'74','pair'],[25.075,'','louver'],[30.374,'67','door'],[34.443,'','vent'],[39.631,'65','pair'],[44.452,'','louver'],[52.849,'','utility']],
 204:[[1.596,'','louver'],[3.964,'60','lite'],[6.782,'','vent']],
 205:[[3.55,'57','pair'],[10.976,'','utility'],[15.713,'40','pair'],[19.673,'','vent'],[25.059,'37','lite'],
  [30.482,'','ribbon'],[37.241,'36','lite'],[40.823,'35','door'],[45.626,'33','pair'],[50.365,'','louver'],[53.879,'34','door']],
 302:[[1.664,'','vent']],
 303:[[1.483,'','door'],[4.312,'109','pair'],[7.943,'','ribbon'],[12.273,'','lite'],[16.549,'','utility']],
 304:[[3.641,'','ribbon'],[8.334,'108','lite'],[12.688,'','utility'],[15.034,'','door'],[20.428,'105','lite'],
  [24.575,'','louver'],[28.741,'104','pair'],[31.978,'','vent'],[34.732,'','door']],
 305:[[2.643,'','utility'],[6.186,'103','lite']],
 306:[[5.56,'102','door'],[8.993,'','utility'],[14.48,'99','lite'],[19.072,'98','door'],[22.363,'','vent'],
  [26.038,'','louver'],[30.29,'','ribbon'],[36.498,'95','office'],[41.527,'','ribbon'],[47.615,'','utility'],
  [52.816,'88','pair'],[56.378,'','vent'],[61.434,'85','door'],[65.917,'','louver']],
 307:[[2.9,'','utility'],[7.593,'','vent']],
 402:[[6.831,'','ribbon'],[10.524,'130','pair'],[13.335,'','vent']],
 403:[[2.339,'','louver']],
 404:[[2.189,'','utility'],[5.454,'','door'],[7.24,'','vent']],
 405:[[1.96,'','vent']],
 406:[[1.958,'','door'],[6.083,'116','roll'],[10.137,'','louver']],
 407:[[1.56,'','utility']],
 408:[[2.276,'','vent'],[5.955,'','pair'],[8.528,'','louver'],[13.235,'','ribbon'],[18.331,'127','lite'],[22.926,'','ribbon']],
 502:[[5.58,'','ribbon'],[9.22,'151','lite'],[11.521,'','louver']],
 503:[[1.635,'','vent']],
 506:[[2.357,'','vent'],[6.619,'157','pair'],[9.2,'','utility'],[13.599,'158','door'],[17.753,'160','lite'],
  [21.042,'','louver'],[24.35,'161','door'],[27.189,'','vent']],
 507:[[1.484,'','utility'],[5.291,'','louver'],[8.889,'','pair'],[14.19,'','vent'],[19.73,'151','pair'],[22.748,'','utility']]
}
const aperture={
 door:[1.037,.272,2.452],lite:[1.031,.272,2.445],pair:[1.906,.272,2.479],
 office:[1.834,.272,2.504],roll:[3.877,.188,3.192],
 ribbon:[3.257,1.407,2.473],louver:[1.289,.735,2.262],vent:[.829,1.772,2.437],utility:[1.234,.482,2.331]
}
const stripes=(q,x,y,z,w,h,col,l)=>{
 q.front(x,y,z,w,h,iron,M.METAL)
 if(!l)return
 const n=round(h/(l===1?.159:.076))
 for(let i=0;i<n;i++)q.box(x,y+((i+.5)/n-.5)*h,z+.008,w-.012,h/n*.764,.048,tint(col,.85+i%4*.029),M.METAL,49)
}
const wallPack=(f,x,y,z,l)=>{
 f.box(x,y,z+.093,.324,.191,.193,bronze,M.METAL,45)
 f.box(x,y-.057,z+.142,.264,.108,.179,light,M.GLOW,45)
 if(l===2){
  f.box(x,y+.087,z+.11,.363,.058,.262,iron,M.METAL)
  for(let i=-1;i<=1;i++)f.box(x+i*.095,y-.076,z+.232,.011,.079,.011,metal,M.METAL)
 }
}
function caution(){
 return pic('tcservice',118,88,(g,w,h)=>{
  g.fillStyle='#f4eee3';g.fillRect(0,0,w,h)
  g.strokeStyle='#ac2822';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6)
  textFit(g,'KEEP',59,25,103,33,'Narrow',760,'#ad3024',1)
  textFit(g,'CLEAR',59,62,103,34,'Narrow',760,'#ad3024',1)
 })
}
// The west return leads to the office, and the north arcade has the
// service door to 95. At the spa, linen rolls sit behind the push bars.
function backOffice(q,w,b,t,l,spa){
 const D=spa?2.512:1.883
 room(q,w,t,D,spa?0xd7bda2:0xbbb099,0x867a6d,cream,b)
 // The concrete continues 6 mm above this door's sill. Give the
 // entrance mat its own top and a visible edge above the concrete.
 q.box(0,b+.0095,-.461,w*.754,.009,.684,charcoal,M.FABRIC)
 q.box(0,t-.05,-.927,.574,.039,.277,light,M.GLOW)
 const a=q.sub(0,-D+.118,0,b)
 if(spa){
  a.box(0,.971,.029,w-.164,1.954,.241,0x5e432f,M.MAPLE)
  for(let i=0;i<4;i++){
   a.box(0,.641+i*.411,.242,w-.179,.041,.443,0xb8875d,M.MAPLE)
   if(l&&i<3)for(let j=0;j<8;j++){
    const p=a.sub((j-3.5)*.183,.251,0,.749+i*.411)
    const c=(i+j)%5===1?0xcabb9e:cream
    p.pipe([0,0,-.083],[0,0,.169],.089,c,M.FABRIC,.09,10)
    if(l===2)p.disk(0,0,.174,.059,.062,tint(c,.819),M.FABRIC,10)
    p.disk(0,0,.177,.047,.045,c,M.FABRIC,9)
    if(j<7&&(i+j)%3!==0)p.pipe([.089,.15,-.087],[.089,.15,.14],.09,c,M.FABRIC,.089,10)
   }
  }
  for(let i of [-1,1])a.box(.403*i,.348,.179,.779,.532,.091,timber,M.PLANK)
  if(l===2){
   for(let i=0;i<4;i++)q.box(-.632,b+.623+i*.081,-1.311,.418,.084,.317,cream,M.FABRIC)
   q.box(-.637,b+.313,-1.317,.43,.618,.336,0xc49859,M.MAPLE)
  }
 }else{
  a.box(-.48,.918,.182,.607,1.831,.471,warm,M.METAL)
  for(let j=0;j<5;j++){
   const p=a.sub(-.48,.43,0,j*.337+.221)
   p.box(0,0,0,.581,.319,.054,putty,M.METAL)
   if(l){
    p.box(0,.012,.049,.184,.034,.064,silver,M.METAL)
    p.front(0,.089,.029,.138,.049,cream)
   }
  }
  a.box(.372,.792,.361,.908,.059,.644,timber,M.PLANK)
  a.box(.375,1.438,.017,.697,.722,.068,warm,M.PLANK)
  if(l){
   for(let i=0;i<3;i++){
    a.box(.183+i*.19,1.394+i*.069,.061,.176,.264,.009,i===2?0xe9d085:cream,M.MATTE)
    a.disk(.183+i*.19,1.507+i*.069,.068,.015,.015,red,M.METAL)
   }
   a.box(.396,.939,.362,.612,.24,.347,metal,M.METAL)
   a.box(.349,1.046,.478,.411,.013,.241,iron,M.MATTE)
   a.box(.323,1.061,.487,.302,.016,.193,cream,M.MATTE)
  }
 }
}
function accessDoor(q,w,b,t,kind,num,c,l){
 const pair=kind==='pair',h=t-b,y=(t+b)/2
 if(kind==='office'){
  backOffice(q,w,b,t,l,num==='95')
  entry(q,0,0,w,t,timber,l,num,true,2.128,b,true)
  return
 }
 q.front(0,y,0,w,h,0x423d35,M.METAL)
 if(kind==='roll'){
  q.box(0,t-.037,.157,w+.224,.218,.267,metal,M.METAL)
  q.front(0,y,.018,w-.048,h-.023,silver,M.METAL)
  if(l){
   for(let r=b+.188;r<t-.051;r+=.113)q.box(0,r,.027,w-.11,.017,.044,0x817d71,M.METAL,49)
   for(let a of [-1,1]){
    q.box(a*(w/2-.055),y,.096,.109,h,.195,iron,M.METAL)
    q.front(a*1.372,1.746,.066,.294,.228,cream,M.SIGN,caution())
    q.box(a*1.377,.463,.084,.277,.049,.062,metal,M.METAL)
   }
   q.box(0,.306,.066,w-.021,.142,.198,bronze,M.METAL)
  }
  return
 }
 const leaves=pair?2:1
 for(let i=0;i<leaves;i++){
  const u=(i-(leaves-1)*.5)*w/leaves,half=w/(2*leaves)
  q.box(u,y,.019,half*2-.014,h-.025,.026,c,M.METAL,29)
  if(l){
   const x=u+(i===0?1:-1)*(half-.122)
   q.box(u,b+.138,.036,half*2-.044,.214,.014,blend(c,silver,.57),M.METAL)
   if(i===0){
    q.box(x,1.291,.051,.102,.24,.038,metal,M.METAL)
    q.disk(x,1.38,.074,.028,.028,silver,M.CHROME,9)
    q.pipe([x,1.247,.066],[x,1.247,.139],.027,silver,M.METAL,.022,6)
    q.pipe([x+.019,1.247,.141],[x-.123,1.247,.141],.019,silver,M.METAL,.016,6)
   }
   if(kind==='lite'){
    q.box(u-.064,1.739,.051,.403,.611,.061,tint(c,.731),M.METAL)
    q.front(u-.064,1.74,.083,.347,.549,glass,M.GLASS,[0,0,1,1])
    if(l===2)for(let j=-3;j<=3;j++)q.front(u-.064,1.74+j*.072,.086,.337,.005,iron)
   }
   if(l===2)for(let Y of [b+.245,y,t-.249])q.pole(u+(i===0?-1:1)*(half-.006),.054,Y-.059,.118,.012,silver,M.METAL,.012,5)
  }
 }
 if(num&&l){
  const x=pair?-.471:0,y=kind==='lite'?2.217:1.921
  q.box(x,y,.049,.386,.174,.018,bronze,M.METAL)
  sign(q,x,y,.063,.318,.118,num,cream,'Sans',685,7)
 }else if(!num&&l===2)q.front(0,1.785,.04,.248,.186,0xffffff,M.SIGN,caution())
 if(l)q.box(0,b+.021,.136,w+.126,.043,.332,silver,M.METAL)
}
function breaker(q,w,b,t,c,l){
 q.box(0,(b+t)*.5,.08,w,t-b,.16,metal,M.METAL)
 if(!l)return
 for(let j of [-1,1]){
  let x=j*.297
  q.box(x,1.402,.183,.575,1.763,.081,c,M.METAL)
  q.box(x+.187,1.477,.242,.045,.19,.061,iron,M.METAL)
  q.front(x,1.928,.227,.145,.065,cream,M.PLANK)
  if(l===2){
   stripes(q,x,.831,.227,.408,.392,c,l)
   q.disk(x-.042,1.525,.227,.117,.117,metal,M.METAL)
   q.disk(x-.042,1.525,.233,.086,.086,0xcdcabe,M.MATTE)
   q.disk(x-.042,1.525,.239,.068,.068,0x91a59c,M.GLASS,12)
   q.box(x,1.928,.231,.059,.034,.005,red,M.METAL)
  }
 }
}
function hatch(f,x,num,kind,w,b,t,l,c){
 const d=kind==='utility'?.064:.127
 const q=reveal(f,x,w,b,t,d,tint(c,.864),M.STUCCO)
 if(kind==='utility')breaker(q,w,b,t,c,l)
 else if(kind==='louver'||kind==='vent')stripes(q,0,(b+t)*.5,.012,w,t-b,c,l)
 else if(kind==='ribbon'){
  const n=4
  pane(q,0,w,b,t,n,timber,M.BLINDS,l,0,2.174,.051,0x968d78)
  if(l===2){
   for(let i=0;i<n;i++)q.box((i-(n-1)/2)*w/n,2.163,.082,.101,.048,.037,0x483f34,M.METAL)
   f.box(x,b-.028,.046,w+.208,.116,.171,tint(putty,.818),M.CONCRETE)
  }
 }else accessDoor(q,w,b,t,kind,num,c,l)
 for(let s of [-1,1])f.box(x+s*(w*.5+.012),(t+b)*.5,-.027,.081,t-b+.139,.18,tint(c,.776),M.METAL,29)
 f.box(x,t+.025,-.022,w+.112,.089,.207,tint(c,.789),M.METAL,29)
 if(l&&b<.359){
  if(kind!=='roll')wallPack(f,x,t+.229,.012,l)
  else for(let j of [-1,1])wallPack(f,x+j*w*.53,t-.49,.014,l)
 }
}

function scupper(q,x,T,l,c){
 q.box(x,T-.081,.077,.341,.19,.21,bronze,M.METAL,29)
 q.box(x,T-.14,.15,.203,.133,.106,metal,M.METAL,29)
 if(!l)return
 q.pipe([x,.394,.104],[x,T-.162,.104],.061,c,M.METAL,.061,7)
 q.pipe([x,.397,.104],[x,.316,.226],.061,c,M.METAL,.057,7)
 for(let y of [.553,T-.693])q.box(x,y,.092,.224,.041,.177,tint(c,.732),M.METAL)
 if(l===2){
  q.flat(x,.295,.242,.267,.513,0x817762,M.CONCRETE)
  for(let s of [-1,1])q.box(x+s*.147,.303,.241,.046,.042,.513,0x9a8b73,M.CONCRETE)
 }
}
function lineSet(f,x,w,T,l,c){
 for(let k of [-1,1]){
  const X=x+.387*k,r=k===1?.021:.032
  f.pipe([X,.162,.064],[X,T-.221,.064],r,metal,M.METAL,r,7)
  if(l===2)for(let y of [.392,1.271,1.991,T-.307])f.box(X,y,.044,.107,.039,.151,silver,M.METAL)
 }
 f.box(x,T-.23,.041,w,.092,.116,c,M.METAL)
 f.box(x+.242,1.674,.082,.291,.373,.157,c,M.METAL)
 if(l===2){
  for(let i=0;i<3;i++){
   const a=x-.162+i*.111
   f.pipe([a,.278,.124],[a,.832,.124],.023,c,M.METAL)
   f.pipe([a,.832,.124],[a,.872,.024],.023,c,M.METAL)
   f.disk(a,.531,.153,.049,.049,red,M.METAL,9)
   f.disk(a,.531,.155,.026,.026,iron,M.METAL,7)
  }
  f.front(x+.242,1.738,.164,.156,.048,cream)
  f.box(x-.29,1.857,.077,.236,.406,.129,tint(c,.829),M.METAL)
 }
}
// Whole vertical sections of wall are left out of the mesh behind the
// openings. This also prevents the old door plane and plaster flashing
// through each other at an oblique angle.
export function serviceWall(f,k,i,w,H,l){
 const id=100*k+i,A=openings[id]||[],r=rng(id*17.39)
 const court=id>=203&&id<=205
 const base=coats[(k+i)%coats.length],T=H+(court?.075:.029)
 const v=f.sub(-w*.5,0)
 const courses=(a,b,y,t)=>{
  if(b<=a+.0001||t<=y+.0001)return
  const ao=h=>.594+.329*(h-.131)/(T-.131)
  v.front((a+b)/2,(t+y)*.5,0,b-a,t-y,base,M.STUCCO,null,[ao(y),ao(y),ao(t),ao(t)])
  if(y<.3&&t>.512){
   v.box((a+b)*.5,.353,.018,b-a,.309,.095,tint(base,.822),M.CONCRETE,29)
   if(l)v.box((a+b)*.5,.509,.066,b-a,.024,.05,tint(base,.937),M.CONCRETE,17)
   if(l===2)v.front((a+b)*.5,.447,.068,b-a,.036,tint(base,.716))
  }
 }
 function panel(a,b,j){
  const span=b-a
  if(span<.001)return
  const n=max(1,round(span/3.457))
  for(let u=0;u<n;u++){
   const x=a+span*(u+.5)/n,y=span/n
   const m=base
   v.front(x,(T+.131)/2,0,y,T-.131,m,M.STUCCO,null,[.594,.594,.923,.923])
   v.box(x,.353,.018,y,.309,.095,tint(m,.822),M.CONCRETE,29)
   if(l){
    v.box(x,.509,.066,y,.024,.05,tint(m,.937),M.CONCRETE,17)
    if(u>0)v.box(x-y*.5,T/2+.17,.014,.032,T-.395,.049,tint(base,.774),M.STUCCO,29)
    if(l===2&&y>1.788){
     v.front(x,.447,.067,y-.011,.036,tint(m,.716))
     for(let dx=-y*.5+.491;dx<y*.5-.096;dx+=.957)v.disk(x+dx,.367,.069,.017,.017,tint(m,.624),M.STONE,5)
    }
   }
  }
  const x=(a+b)*.5
  if(span>1.049&&(j+i)%3===0)scupper(v,x,T,l,r.pick([metal,putty,warm]))
  else if(span>2.983&&(j+id)%4!==1&&l)lineSet(v,x,span-.098,T,l,r.pick([0xb8b5aa,0x848579,0xb2a590]))
  else if(l&&span>1.38&&(j+id)%3===2){
   v.box(x,1.379,.083,.352,.488,.148,metal,M.METAL)
   v.front(x,1.435,.161,.188,.137,cream)
   if(l===2){
    v.front(x,1.473,.165,.167,.036,red)
    v.pipe([x,.178,.052],[x,1.154,.052],.021,silver,M.METAL)
   }
  }
 }
 let start=0,j=0
 for(let [at,unit,kind] of A){
  const [span,B,Y]=aperture[kind]
  const a=at-span*.5,b=at+span*.5
  if(a<start+.048||b>w-.04)throw Error('Spacing in wall '+id+' at '+at)
  panel(start,a,j++)
  courses(a,b,.131,B);courses(a,b,Y,T)
  const c=kind==='utility'?r.pick([putty,0x929188,0x9b9e96]):r.pick(doors)
  hatch(v,at,unit,kind,span,B,Y,l,c)
  start=b
 }
 panel(start,w,j)
 v.box(w*.5,T-.092,.052,w+.033,.138,.244,court?warm:timber,M.PLANK,29)
 v.box(w*.5,T+.012,.061,w+.048,.078,.277,tint(metal,.826),M.METAL,29)
 if(l){
  v.box(w*.5,T-.164,.134,w,.026,.053,bronze,M.METAL)
  if(l===2){
   const m=max(1,ceil(w/4.4))
   for(let i=0;i<m;i++)v.box((i+.39)*w/m,T+.014,.061,.024,.085,.281,tint(metal,.759),M.METAL,29)
  }
 }
}
function raisedParapet(q,x,X,z,Z,y,l){
 const w=X-x
 q.box((X+x)*.5,3.285+(y-3.285)*.5,(Z+z)*.5,w,y-3.285,Z-z,0xb6ac9b,M.STUCCO,31)
 for(let c of [0,1]){
  const f=c?q.sub(X,Z,-pi/2):q.sub(X,z,pi),b=c?Z-z:w
  f.box(b*.5,y,.054,b+.132,.095,.216,metal,M.METAL)
  f.box(b*.5,3.312,.041,b,.089,.163,0x9e937d,M.PLANK,29)
  if(l){
   const n=round(b/3.029)
   for(let j=1;j<n;j++)f.box(j*b/n,(3.284+y)*.5,.003,.036,y-3.302,.039,0x988b78,M.STUCCO)
  }
 }
}
function dockFloor(q,l){
 // The lane is open between the two staggered, unequal-height flat roofs.
 // The open rectangle is a continuation of the concrete at the storefronts.
 const s=q.sub(99.033,49.182,0,arcadeGrade)
 if(!l)return
 const r=rng(23498)
 if(l===2)for(let j=0;j<396;j++){
  const x=59*r(),side=r()<.5?-1:1
  const [X,,Z]=s.p(-24.416+x,0,side*(j%4===1?r()*3.721:3.615-r()**2*1.48))
  fallen(s.b,X,.288,Z,3,r,0xc7a247,r.b(.059,.158),false)
 }
 for(let dir of [-1,1]){
  const t=s.sub(0,dir*2.351,dir<0?0:pi)
  t.flat(0,.007,0,50.951,.196,0x827870,M.CONCRETE)
  t.flat(0,.012,.109,50.951,.032,0x9e9787,M.CONCRETE)
  for(let j=-2;j<=2;j++){
   t.flat(j*10.191,.014,0,.716,.211,iron,M.METAL)
   if(l===2)for(let k=-6;k<=6;k++)t.flat(j*10.191+k*.053,.018,0,.026,.202,silver,M.METAL)
  }
 }
 for(let X of [96.7,113.53]){
  let h=s.sub(X-99.033,-.08,-pi*.5)
  h.flat(0,.013,0,3.173,.063,0xd4c89d,M.WHITELINE)
  h.flat(0,.013,2.018,3.173,.063,0xcdbe8c,M.WHITELINE)
  for(let j=-3;j<=3;j++)h.sub(j*.428,1.009,.202).flat(0,.012,0,.061,2,0xcbbb83,M.WHITELINE)
 }
}
export function courtRoof(q,l){
 raisedParapet(q,73.493,96.429,53.144,62.539,4.408,l)
 // Add height over the pizza shop where the rear roof steps up again.
 raisedParapet(q,64.753,72.289,50.48,58.55,5.482,l)
 dockFloor(q,l)
}


function skid(q,l,a){
 const oak=0xb99568,teak=0x947047
 for(let j=-1;j<=1;j++)q.box(j*.501,.062,0,.093,.117,.961,teak,M.PLANK)
 for(let i=0;i<7;i++)q.box(0,.124,(i-3)*.148,1.167,.038,.126,tint(oak,.891+.054*(i%4)),M.PLANK)
 if(a===1)return
 for(let i=0;i<4;i++){
  let u=i%2?.262:-.262,z=i>=2?.206:-.206
  for(let j=0;j<(i%3)+1;j++){
   let f=q.sub(u,z,cos(i+j*4)*.042,.15+j*.321)
   f.box(0,.16,0,.507,.312,.384,tint(0xba9060,1+.056*cos(44*i+j)),M.MATTE,31)
   if(!l)continue
   f.flat(0,.318,0,.058,.375,0xdabc8c,M.MATTE)
   f.front(0,.163,.193,.058,.301,0xd5b27c)
   f.front(.138,.204,.195,.119,.093,cream)
   if(l===2)for(let k=0;k<10;k++)f.front(.099+.008*k,.177,.198,.003+.002*(k%2),.024,metal)
  }
 }
}
function dolly(q,l){
 const c=0xaf4227
 q.box(0,.042,.094,.475,.038,.379,silver,M.METAL)
 q.box(0,.184,-.134,.477,.133,.082,c,M.METAL)
 for(let s of [-1,1]){
  q.beam([s*.191,.033,-.041],[s*.191,1.187,-.285],.039,.042,c,M.METAL)
  q.pipe([s*.197,.134,-.171],[s*.279,.134,-.171],.129,charcoal,M.MATTE,.129,11)
  q.pipe([s*.269,.134,-.171],[s*.283,.134,-.171],.053,silver,M.METAL,.053,8)
  q.pipe([s*.185,1.183,-.285],[s*.185,1.155,-.443],.02,iron,M.METAL)
 }
 for(let j=0;j<5;j++)q.box(0,.319+j*.208,-.099-j*.044,.359,.038,.043,c,M.METAL)
 if(l)for(let j=0;j<2;j++)q.box(0,.199+j*.284,.123-j*.029,.377,.281,.347,0xba9369,M.MATTE)
}
function waste(q,l,a){
 const w=1.792,d=1.017,c=a===1?0x305355:0x36536a
 q.box(0,.727,0,w,1.076,d,c,M.METAL,31)
 q.box(0,1.261,0,w+.083,.088,d+.053,tint(c,1.163),M.METAL)
 for(let s of [-1,1]){
  q.box(s*.461,1.331,0,.902,.078,1.081,charcoal,M.MATTE)
  q.box(s*.921,.977,0,.137,.263,.967,tint(c,.922),M.METAL)
  for(let t of [-1,1])q.pipe([s*.682,.098,t*.412],[s*.749,.098,t*.412],.092,iron,M.METAL,.092,7)
  if(l)for(let i=0;i<6;i++)q.box(.082*s+.149*i*s,1.378,0,.029,.039,1.031,iron,M.MATTE)
 }
 if(!l)return
 q.front(0,.921,.514,.679,.237,cream,M.MATTE)
 sign(q,0,.924,.52,.586,.087,a===1?'COMPOST':'RECYCLING',c,'Narrow',680,3)
 q.box(0,.258,0,w+.06,.103,d+.061,tint(c,.802),M.METAL)
 for(let i of [-1,1])q.box(i*.736,.747,.517,.069,.948,.066,tint(c,.865),M.METAL)
}
function stopPost(q,l){
 q.pole(0,0,0,.885,.087,0xdbab32,M.METAL,.087,10)
 q.ball(0,.882,0,.087,0xd5a236,M.METAL,.046,.087,9)
 q.pole(0,0,0,.073,.141,metal,M.METAL,.123,9)
 if(l)for(let t of [.674,.726])q.pole(0,0,t,.041,.088,cream,M.METAL,.088,10)
}
function unload(b,[x,z,a,k,j],l){
 const q=new Frame(b,x,z,a,arcadeGrade)
 if(k===0)stopPost(q,l)
 if(k===1)skid(q,l,j)
 if(k===2)dolly(q,l)
 if(k===3)waste(q,l,j)
}
export function serviceYards(world,insert){
 const q=village(null)
 for(let [x,z,a,k,j=0] of [
  [93.862,46.125,-.055,1],[94.835,46.074,.247,2],
  [75.039,51.915,-2.807,3,1],[77.296,52.113,-3.079,3],
  [100.578,52.282,3.124,3],[102.693,52.328,-3.124,3,1],
  [113.381,46.032,.137,1,1],[108.78,52.448,2.971,2],
  [229.251,47.495,0,0],[229.25,52.04,0,0],
  [224.976,61.093,-1.502,3,1],[224.986,58.967,-1.564,3],
  [225.212,40.389,-1.613,1],[225.147,41.596,-1.483,2],
  [188.07,-34.633,3.156,3,1],[190.131,-34.623,3.15,3],
  [200.55,-34.702,2.957,2],[201.552,-34.763,3.18,1],
  [57.893,-25.691,-1.531,3],[34.883,-24.274,3.109,1],
  [96.282,-24.641,-3.106,3],[94.256,-24.608,3.128,3,1]
 ]){
  const f=q.sub(x,z,a),[w,d]=[[.218,.218],[1.154,.98],[.563,.72],[1.954,1.083]][k]
  world.nav.rect(f,0,0,w,d,.06)
  insert(f.x,f.z,unload,[f.x,f.z,f.a,k,j],1.69)
 }
 for(let [x,z] of [[123.19,45.84],[107.307,45.84],[93.062,52.624],[79.12,52.598],[229.603,50.137],[226.167,39.335],[190.931,-34.497]]){
  const t=q.sub(x,z)
  world.light.add(t.x,t.z,3.091,.293)
 }
 // A vehicle-sized return in the lidar, aligned with the alley.
 const pickup=q.sub(79.745,49.106,-.038)
 world.nav.rect(pickup,0,0,5.346,1.994,.082)
 world.lotCars.push([pickup.x,pickup.z,pickup.a,7,0xe6e4da,arcadeGrade+.003])
}
