// Books Inc., suite 74. The shop has its own divided lights, two fixed
// sidelights and the long Saturn / sun sign under the Mission tiles.
import {M,pi,TAU,sin,cos,min,max,round,hex,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glass,tracklights,counter,tablet} from './display.js'
import {swing} from './doors.js'
import {booksInc} from './villageSuitePlan.js'
import {envelope} from './villageRoom.js'
import {faceBook,bindings,stack,trade} from './villageJackets.js'

const white=0xeee9dc,ivory=0xfff1ca,storm=0x636764,dark=0x2a2726,pewter=0x858278,ash=0xc69364,
 oak=0xb57a4b,walnut=0x61402e,stain=0x8d522e,trim=0xfff6e3,ruby=0xb33041,brass=0xba9442
const paint=[0x8cbd59,0x45397f,0xfac34d,0x99bb5b,0x453171,0xedc04e,0xaec64e,0x5167a6,0xd44258,0xe64938]
// The cashier faces the screen. The customer sees a separate tablet.
function register(side){
 return pic('inc-counter-'+side,226,156,(p,w,h)=>{
  p.fillStyle='#f5edda';p.fillRect(0,0,w,h)
  p.fillStyle='#353938';p.fillRect(0,0,w,25)
  textFit(p,'BOOKS INC.',49,13,78,14,'Fraunces',660,'#fcf4dd',1)
  textFit(p,side>0?'REGISTER   2':'REGISTER   1',169,13,82,10,'Sans',556,'#ede4d2',1)
  const list=side>0?['PAPERBACK','BOOKMARK','TOTE']:['FICTION','GREETING CARD']
  for(let j=0;j<list.length;j++){
   const y=43+j*24
   textFit(p,list[j],53,y,81,10,'Sans',560,'#44463b',1)
   textFit(p,'1',187,y,10,10,'Sans',670,'#44463b')
   p.fillStyle='#bcb7a3';p.fillRect(13,y+10,198,1)
  }
  p.fillStyle='#994739';p.fillRect(115,118,97,25)
  textFit(p,'CHECKOUT',163,131,70,11,'Sans',590,'#f7ead7',1)
 })
}
function planets(){
 return pic('inc-village-planets',860,99,(c,w,h)=>{
  const ink='#362d2a'
  c.fillStyle='#faf6dc';c.fillRect(0,0,w,h)
  c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(2,2,w-4,h-4)
  textFit(c,'BOOKS INC.',433,50,604,70,'Fraunces',623,ink,12)
  for(let x of [232,308]){
   c.fillStyle=ink;c.beginPath();c.moveTo(x-8,49);c.lineTo(x,35);c.lineTo(x+8,49);c.lineTo(x,64);c.fill()
  }
  for(let u of [66,w-66]){
   if(u>430)for(let i=0;i<29;i++){
    const a=i*TAU/29
    c.beginPath();c.moveTo(u,50);c.lineTo(u+42*cos(a),50+43*sin(a))
    c.lineTo(u+30*cos(a+.112),50+30*sin(a+.112));c.fillStyle=ink;c.fill()
   }
   c.fillStyle='#d5b668';c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(u,50,29,0,TAU);c.fill();c.stroke()
   for(let j=0;j<3;j++){
    c.strokeStyle='#886638';c.lineWidth=1;c.beginPath();c.ellipse(u,50,24-j*7,28,-.319,0,TAU);c.stroke()
   }
   if(u<430){
    c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.ellipse(u,50,47,10,-.412,0,TAU);c.stroke()
   }
  }
 })
}
export function bookBeam(f,v,l,y){
 const d=v.d+.219
 f.box(.053,y,d,4.237,.434,.083,0x30251d,M.PLANK)
 f.front(.053,y,d+.045,4.177,.395,0xffffff,M.SIGN,planets())
 f.box(2.548,y,d,.513,.36,.127,0x4b4136,M.PLANK)
 sign(f,2.548,y,d+.068,.406,.278,v.unit,0xfcd57b,'Fraunces',669,4)
 if(!l)return
 for(let a of [-1,1]){
  f.box(1.83*a,y+.188,d+.043,.038,.076,.241,storm,M.METAL)
  f.disk(a*1.821,y+.171,d+.049,.014,.014,brass,M.METAL,8)
 }
}
export function booksFront(f,v,l){
 const {offset:x,opening:w,recess:d}=booksInc
 f.flat(x,.014,-d/2,4.139,d+.006,0xb9a98f,M.STONE)
 f.flat(x,.019,-d-.638,2.027,.972,0x585452,M.FABRIC)
 const door=f.sub(x,-d)
 swing(door,l,null,w,2.341,storm,pewter)
 for(const [a,b,n] of [[-6.312,-1.388,3],[2.733,6.319,2]]){
  let span=(b-a)/n
  for(let i=0;i<n;i++){
   const q=f.sub(a+span*(i+.5),0),W=span-.235
   for(let side of [-1,1]){
    q.box(side*(span/2-.059),1.218,.019,.12,2.424,.161,white,M.PLANK)
    q.box(side*(W/2-.008),1.293,.021,.046,1.846,.137,white,M.PLANK)
   }
   q.box(0,.181,.018,W+.022,.362,.165,white,M.PLANK)
   q.box(0,.351,.058,W+.038,.062,.162,trim,M.PLANK)
   q.box(0,2.306,.015,W+.024,.208,.157,white,M.PLANK)
   glass(q,0,W,.364,2.212,.003,.247)
   q.box(0,1.656,.042,W,.066,.127,white,M.PLANK)
   q.box(0,1.94,.038,.051,.539,.121,white,M.PLANK)
   if(l)for(let h of [.384,1.617,1.698,2.192])
    q.box(0,h,.077,W-.021,.017,.034,tint(white,.905),M.PLANK)
  }
 }
 for(let [side,start]of [[-1,-1.388],[1,2.733]]){
  const end=x+side*w/2,u=(end+start)/2,W=Math.abs(start-end)
  // Fixed recessed leaves, and a return at right angles to the facade.
  f.box(start,1.202,-.035,.154,2.42,.195,storm,M.PLANK)
  for(let q of [f.sub(u,-d),f.sub(start,-d/2,side*pi/2)]){
   const width=q.a===f.a?W:d
   q.box(0,.16,.012,width,.306,.136,storm,M.PLANK)
   q.box(0,2.288,0,width,.239,.123,storm,M.PLANK)
   q.box(-width*.5+.018,1.222,0,.102,2.328,.133,storm,M.PLANK)
   q.box(width*.5-.019,1.223,0,.091,2.327,.133,storm,M.PLANK)
   glass(q,0,width-.071,.298,2.194,.003,.263)
  }
  if(l){
   f.box(start-side*.088,2.306,-d,.142,.075,.192,pewter,M.METAL)
   f.pole(start-side*.104,-d,2.241,.033,.038,ivory,M.GLOW,.049,9)
  }
 }
 f.box(.64,2.41,-d*.5,4.071,.041,d+.128,storm,M.PLANK)
}


function staffNote(q,x,y,z,idx,l){
 const w=.167
 q.box(x,y,z,w,.116,.015,ivory,M.MATTE,31)
 if(l===2){
  const pick=idx%3
  const note=pic('inc-hand-'+pick,166,112,(c,W,H)=>{
   c.fillStyle=['#b22e3c','#398068','#446282'][pick];c.fillRect(0,0,W,25)
   textFit(c,['STAFF PICK','JUST IN','OUR FAVORITES'][pick],83,12,143,17,'Narrow',630,'#fffaf0',9)
   textFit(c,['California','Page turners','New voices'][pick],83,46,133,25,'Script',400,'#3a2930')
   c.strokeStyle='#885a37';c.lineWidth=2.4
   for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(9,73+i*11)
    for(let x=10;x<(i===2?108:147);x+=1.47)c.lineTo(x,73+i*11+1.667*sin(x*i*.39)+2.197*cos(x*2.773+i))
    c.stroke()
   }
  })
  q.front(x,y,z+.009,w,.112,0xfff9e6,M.SIGN,note)
 }
}
function display(f,w,d,l,seed){
 const r=rng(seed)
 const q=f.sub(0,-.097)
 q.box(0,.219,0,w-.111,.428,d-.273,ash,M.PLANK)
 q.box(0,.427,0,w-.096,.042,d-.241,oak,M.PLANK)
 q.box(0,.659,-.146,w-.107,.411,.206,stain,M.PLANK)
 q.box(0,.861,-.148,w-.098,.041,.236,oak,M.PLANK)
 for(let side of [-1,1])q.box(side*(w*.5-.133),.836,-.157,.127,.772,.261,oak,M.PLANK)
 if(!l)return
 for(let row of [0,1]){
  const n=round((w-.265)/.27),Y=row?.882:.449,Z=row?-.103:.168
  for(let j=0;j<n;j++){
   const x=(w-.312)*((j+.5)/n-.5)
   const i=(j*7+seed+row*23)%48,a=r.b(.184,.237)
   if(j%3===1&&row===0)stack(q.sub(x,Z,r.b(-.065,.057),Y),116+j,a,.284,i,l)
   else faceBook(q.sub(x,Z,r.b(-.12,.128),Y),i,a,a*r.b(1.22,1.494),l)
  }
 }
 if(l===2)for(let j=-1;j<=1;j++)staffNote(f,j*w*.276,.399,d*.5-.204,j+6,l)
}

function kids(){
 return pic('inc-children',828,114,(c,w,h)=>{
  const letters='Children’s'
  const xs=[46,137,202,261,343,435,516,621,694,767]
  for(let i=0;i<letters.length;i++){
   c.save();c.translate(xs[i],h*(.5+.051*sin(i*4)));c.rotate(cos(i*2)*.085)
   for(let off of [5,0])textFit(c,letters[i],off,off+(i===8?-27:0),i===8?25:83,i===8?44:93,'Sans',780,off?'#6a4e44':hex(paint[i]),-1)
   c.restore()
  }
 })
}
function clock(){
 return pic('inc-reading-clock',132,132,(c,w,h)=>{
  c.translate(66,66);c.fillStyle='#362d26';c.beginPath();c.arc(0,0,65,0,TAU);c.fill()
  c.fillStyle='#ffedcb';c.beginPath();c.arc(0,0,59,0,TAU);c.fill()
  for(let j=0;j<12;j++)textFit(c,String(j||12),46*sin(j*pi/6),-46*cos(j*pi/6),17,13,'Narrow',661,'#302627',0)
  for(let [a,len,W]of [[1.778,41],[4.472,27]]){
   c.save();c.rotate(a);c.fillStyle='#3b2722';c.fillRect(-W/2,-len,W,len+6);c.restore()
  }
 })
}

const left=['FICTION','MYSTERY','POETRY','ESSAYS','CALIFORNIA','BIOGRAPHY','ART','HISTORY','WORLD AFFAIRS'],
 right=['CULINARY','HOME','GARDEN','TRAVEL','NATURE','SCIENCE','HEALTH','THE ARTS'],
 little=['NEW READERS','CHAPTER BOOKS','PICTURE BOOKS','ANIMALS','DRAWING','ACTIVITIES']
function bookcase(f,w,h,l,seed,names=[],kids=false){
 const r=rng(seed),n=round(w/.978),m=round((h-.267)/.315)
 const gap=w/n,p=(h-.201)/m,wood=kids?0xc88c52:stain
 f.box(0,h/2,-.252,w,h,.107,tint(walnut,.816),M.PLANK)
 f.box(0,.053,-.151,w,.106,.312,wood,M.PLANK,31)
 f.box(0,h-.053,-.115,w+.014,.107,.393,tint(wood,1.071),M.PLANK)
 for(let i=0;i<=n;i++)f.box(gap*(i-n/2),h/2,-.127,.034,h-.01,.338,wood,M.PLANK,15)
 for(let i=0;i<n;i++){
  const q=f.sub(gap*(i+.5-n/2),0)
  if(names.length&&l)sign(q,0,h-.054,.084,gap*.841,.077,names[i*names.length/n|0],ivory,'Narrow',580,11)
  for(let j=0;j<m;j++){
   const y=.096+j*p,pick=y>1.1&&y<1.91?l:min(1,l)
   q.box(0,y+.012,-.117,gap-.035,.024,.314,tint(wood,r.b(.908,1.145)),M.PLANK,l===2?49:1)
   const k=(i*19+j*7+seed)
   if(k%7===0||(kids&&j===m-1)){
    let count=round(gap/.235)
    for(let v=0;v<count;v++)faceBook(q.sub((v+.5-count/2)*(gap-.05)/count,-.044,0,y+.024),kids?32+(k+v)%16:(k+v)%33,.174,.256,pick)
   }else bindings(q.sub(0,.004,0,y+.025),gap-.033,p-.023,k,pick)
   if(l&&k%7===1)staffNote(q,r.b(-.26,.247),y-.016,.05,k,l)
  }
 }
}
function shelves(q,w,d,kind,l,seed){
 const isKid=['graphic','school','picture','gifts'].includes(kind),low=isKid||kind==='paper'
 const h=low?1.399:1.778
 const f=w>d?q.sub(0,0,-pi/2):q
 let W=min(w,d),D=max(w,d)
 const title={fiction:'FICTION',travel:'TRAVEL',nature:'SCIENCE',graphic:'GRAPHIC NOVELS',school:'MIDDLE GRADE',picture:'STORY TIME',cook:'COOKING',paper:'STATIONERY',gifts:'ACTIVITIES'}
 for(let s of [-1,1]){
  const t=f.sub((W/2-.074)*s,0,-s*pi/2)
  bookcase(t,D-.153,h,l,seed+(s+1)*43,[title[kind]],isKid)
  const end=f.sub(0,s*(D/2-.044),s===-1?pi:0)
  end.box(0,h*.5,0,W-.076,h,.051,oak,M.PLANK)
  if(!l)continue
  end.box(0,h*.5,.026,W-.127,h-.156,.043,stain,M.PLANK)
  for(let j=0;j<3;j++){
   const y=.18+j*(h-.364)/3
   end.box(0,y,.077,W-.151,.031,.13,oak,M.PLANK)
   for(let k of [-1,1])faceBook(end.sub(k*.117,.084,0,y+.016),isKid?32+(seed+j*5+k+2)%16:(seed+j*4+k+3)%32,.181,.269,l)
  }
  sign(end,0,h-.14,.051,W-.166,.091,title[kind],ivory,'Narrow',636,6)
 }
 f.box(0,h-.004,0,W-.016,.046,D-.019,tint(oak,1.071),M.PLANK,31)
 const n=round(D/.425)
 for(let u=0;u<n;u++){
  let v=D*((u+.5)/n-.5)
  const k=isKid?32+(seed+3*u)%16:(seed+u)%33
  const t=f.sub(-.038,v,(u%2?1:-1)*pi*.5,h+.02)
  if(u%4===2&&kind!=='fiction')stack(t,u+13,.183,.255,k,l)
  else{
   t.box(0,.043,-.078,.076,.092,.051,walnut,M.PLANK,31)
   faceBook(t,k,.185,.263,l)
  }
 }
}
function bestSeller(q,w,d,kind,l,seed){
 const kids=kind==='award'||kind==='animal',oak=kids?0xc09261:0x6b4831
 const f=d>w?q.sub(0,0,pi/2):q,W=max(w,d),D=min(w,d)
 const H=kids?.627:.818
 f.box(0,H*.5,0,W-.145,H-.103,D-.178,oak,M.PLANK)
 f.box(0,H-.019,0,W-.022,.049,D-.027,tint(oak,1.172),M.PLANK)
 f.box(0,.089,0,W-.083,.085,D-.037,stain,M.PLANK)
 const n=round((W-.193)/.257),m=round((D-.243)/.318),P=(W-.083)/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*P
  for(let i=0;i<m;i++){
   const z=(i+.5-m/2)*(D-.122)/m
   const key=i*5+j+7*seed
   const t=f.sub(x,z,z<0?pi:0,H+.006)
   const k=kids?32+key%16:(key+3)%32
   if(i===(m>>1)&&j%3===0){
    t.box(0,.049,-.067,.128,.095,.044,ash,M.PLANK,31)
    faceBook(t,k,.184,.27,l)
   }else stack(t,key,.176,.257,k,l)
  }
  if(l&&j%3===1)staffNote(f,x,H-.052,D*.5+.006,j,l)
 }
}
function magazineWall(f,w,l){
 f.box(0,1.043,-.347,w,2.088,.209,walnut,M.PLANK)
 const n=round(w/.264)
 for(let i=0;i<6;i++){
  const y=.112+i*.307,z=.242-i*.082
  f.box(0,y-.012,z-.064,w,.05,.363,oak,M.PLANK)
  f.box(0,y+.119,z-.141,w,.247,.048,stain,M.PLANK)
  f.box(0,y+.066,z+.019,w,.057,.023,oak,M.PLANK)
  for(let j=0;j<n;j++){
   let x=(w-.031)*((j+.5)/n-.5)
   faceBook(f.sub(x,z-.021,0,y+.017),(i*3+j+3*(j%2))%20,.231,.306,l,true)
   if(l===2&&j%3===1)faceBook(f.sub(x+.026,z-.055,0,y+.041),(i+j)%20,.194,.296,1,true)
  }
 }
 if(l){
  tracklights(f,0,.218,2.531,w-.13,6,l,storm)
  sign(f,0,2.018,-.236,1.473,.102,'MAGAZINES',white,'Narrow',692,11)
 }
}
function greetingStand(f,l,seed){
 f.box(0,1.76,0,.367,.15,.367,white,M.MATTE)
 f.pole(0,0,0,.043,.289,dark,M.METAL,.241,12)
 f.pole(0,0,.039,1.817,.029,pewter,M.METAL,.027,7)
 f.box(0,.937,0,.317,1.368,.334,oak,M.PLANK)
 for(let i=0;i<4;i++){
  const q=f.sub(0,0,i*pi*.5)
  for(let j of [-1,1])q.box(j*.226,.933,.196,.018,1.414,.018,dark,M.METAL)
  for(let v=0;v<7;v++){
   const y=.237+v*.195
   q.box(0,y,.234,.459,.024,.114,pewter,M.METAL,31)
   for(let u of [-1,1]){
    const t=q.sub(u*.109,.229,0,y+.014)
    t.box(0,.077,-.02,.151,.171,.039,ivory,M.MATTE)
    const C=tint(0xfffcf2,(u+4)/5)
    t.front(0,.089,.002,.148,.172,C,M.SIGN,trade((seed+i*18+v*3+u)%48))
   }
   if(l===2)q.box(0,y+.043,.283,.451,.009,.012,dark,M.METAL)
  }
  if(l)sign(q,0,1.761,.188,.349,.098,seed%2?'Note cards':'Greetings',ruby,'Fraunces',619,2)
 }
}

function service(f,w,d,l){
 const q=f.sub(0,0,pi)
 counter(q,w-.086,1.021,d-.109,stain,oak,M.PLANK,0)
 for(let s of [-1,1]){
  const t=q.sub(s*.881,0)
  tablet(t,0,.046,1.033,l,1)
  t.box(-.012,1.078,-.204,.338,.093,.249,dark,M.PLANK)
  t.box(0,1.269,-.219,.054,.321,.053,storm,M.METAL)
  t.box(0,1.423,-.215,.427,.302,.029,dark,M.PLANK)
  t.front(0,1.419,-.199,.387,.267,0xb4af9b,M.LIT,register(s))
  t.sub(.04,-.23,pi).front(0,1.434,.009,.145,.098,ivory,M.MATTE)
  if(l)stack(t.sub(-.436,.136,0,1.035),71,.213,.295,17,l)
 }
 sign(q,0,.596,.47,1.417,.171,'BOOKS INC.',ivory,'Fraunces',615,8)
}
function overhead(f,l){
 for(let i=0;i<7;i++){
  const z=-2.51-i*3.204
  f.box(0,2.681,z,12.748,.157,.169,white,M.PLANK)
  for(let x of [-4.171,-1.932,.491,3.041,5.166]){
   if((x>5||x< -4)&&i>0)continue
   const h=(x===.491?2.195:2.285)+.036*cos(i*3)
   f.pole(x,z,h,.421,.009,dark,M.METAL,.012,5)
   f.pole(x,z,h,.074,.153,0xffefcd,M.GLOW,.14,l===2?14:8)
   f.pole(x,z,h+.073,.081,.141,0xffefd3,M.GLOW,.079,l===2?14:8)
   f.pole(x,z,h+.151,.027,.052,storm,M.METAL,.033,8)
  }
 }
 for(let side of [-1,1]){
  const t=f.sub(side*5.517,-12,-side*pi/2)
  tracklights(t,0,0,2.582,22.353,19,l,white)
 }
 if(l)for(let k=0;k<16;k++){
  f.box(.778*k-5.812,2.717,-11.894,.041,.077,23.55,0xe6dfcc,M.PLANK)
 }
 f.pipe([-6.36,2.485,-4.285],[6.369,2.485,-4.285],.154,0xe0dacc,M.METAL,.154,l===2?16:9)
 for(let j of [-4.15,-1.61,2.117,3.662]){
  f.pipe([j-.025,2.485,-4.285],[j+.012,2.485,-4.285],.159,0xbcb7a9,M.METAL,.16,14)
 }
 f.box(0,2.407,-7.831,12.761,.704,.233,white,M.PLANK)
 f.box(-.292,2.318,-7.689,2.749,.354,.088,ruby,M.PLANK)
 sign(f,-.292,2.357,-7.642,2.564,.184,'EAT  SLEEP  READ',white,'Sans',703,8)
 sign(f,.751,2.207,-7.642,.382,.078,'LOCAL',white,'Narrow',770,4)
 f.disk(1.636,2.284,-7.628,.218,.218,dark,M.METAL,21)
 f.front(1.636,2.284,-7.624,.425,.425,white,M.SIGN,clock())
 f.box(0,2.373,-15.349,12.788,.731,.24,0xebe4d2,M.PLANK)
 f.front(.491,2.337,-15.22,3.757,.423,white,M.SIGN,kids())
}
export function booksStock(f,l){
 envelope(f,booksInc,0x716259,0xd8c5a0,0xdbc9ae,0xf3eedf,stain)
 overhead(f,l)
 let seed=15
 for(const [kind,x,z,w,d] of booksInc.pieces){
  const q=f.sub(x,z)
  const side=d>w?q.sub(0,0,x>0?pi/2:-pi/2):q
  seed+=3
  switch(kind){
   case 'display':display(q,w,d,l,seed);break
   case 'register':service(q,w,d,l);break
   case 'staff':bookcase(side.sub(0,.243),d-.077,1.956,l,seed,['ORDERS']);break
   case 'pass':
    bookcase(q.sub(0,.287),w-.027,2.073,l,seed,x<0?['MEMOIR','TRAVEL','DRAMA']:['PUZZLES','CRAFTS'])
    bookcase(q.sub(0,-.288,pi),w-.035,2.063,l,seed+8,little,true)
    q.box(-Math.sign(x)*(w/2-.026),1.016,0,.045,2.011,d-.026,oak,M.PLANK)
    break
   case 'ya':case 'young':case 'wall':
    bookcase(side.sub(0,.106),d-.055,2.163,l,seed,kind==='ya'?['YOUNG ADULT','FANTASY','NONFICTION']:kind==='young'?little:x>0?right:left,kind!=='wall')
    break
   case 'kids':bookcase(q.sub(0,.137),w-.023,2.164,l,seed,little,true);break
   case 'spinner':greetingStand(q,l,seed);break
   case 'periodicals':magazineWall(side,d-.033,l);break
   case 'picks':case 'new':case 'animal':case 'award':bestSeller(q,w,d,kind,l,seed);break
   case 'table':bestSeller(q,w,d,'award',l,seed);break
   case 'sidelight':break
   default:shelves(q,w,d,kind,l,seed)
  }
 }
}

// Low red wire bargain carts, left of the entry. Keep the board at the
// corner, with a line of sight over the baskets to the window displays.
export function bookCart(f,i,l){
 const red=0xaa3529
 if(i===4){
  for(let side of [-1,1]){
   f.beam([side*.363,.019,.412],[side*.268,1.488,.15],.05,.046,oak,M.PLANK)
   f.beam([side*.326,.018,-.001],[side*.268,1.491,.176],.041,.04,oak,M.PLANK)
  }
  f.box(0,1.082,.173,.785,1.043,.062,oak,M.PLANK)
  f.front(0,1.082,.208,.744,.99,0xc69768,M.PLANK)
  if(!l)return
  f.front(0,1.487,.213,.628,.131,0xfdefcd)
  sign(f,0,1.488,.214,.597,.074,'BOOKS INC.',dark,'Fraunces',700,6)
  for(let j=0;j<6;j++){
   let x=(j%3-1)*.232,y=j<3?1.216:.854
   f.front(x,y,.217,.207,.308,0xf6dcb5,M.SIGN,trade(7*j))
   f.disk(x,y+.134,.221,.013,.014,ruby,M.METAL,6)
  }
  return
 }
 for(let side of [-1,1]){
  for(let z of [-.009,.338]){
   let x=.394*side
   f.disk(x,.073,z,.061,.061,dark,M.METAL,9)
   f.pole(x,z,.063,.815,.016,pewter,M.METAL,.018,6)
  }
  for(let y of [.307,.855])f.box(side*.439,y,.144,.025,.034,.463,red,M.METAL)
 }
 for(let y of [.307,.854]){
  f.box(0,y,.149,.913,.042,.43,red,M.METAL)
  for(let j=0;j<4;j++){
   let n=i*4+j+round(y*12)
   stack(f.sub(.216*(j-1.5),.151,0,y+.023),n+5,.188,.246,n,l)
  }
  for(let s of [-1,1])f.box(0,y+.228,.162+s*.201,.896,.027,.02,red,M.METAL)
  if(l===2)for(let j=0;j<=15;j++)
   f.box(.058*(j-7.5),y+.129,.365,.008,.226,.009,red,M.METAL)
 }
 if(l){
  f.box(0,.948,.39,.373,.166,.013,white,M.PLANK)
  sign(f,0,.953,.398,.339,.089,'SALE',red,'Sans',713,7)
 }
}
