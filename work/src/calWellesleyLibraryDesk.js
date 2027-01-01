// White self-service readers sit on the low side of the oak oval.
// The two computer desks in the east light share the same little
// terminal family with the staff side of the desk.
import {M,pi,sin,cos,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {pile} from './bellsBindings.js'
import {floor,east} from './calWellesleyLibraryPlan.js'

const oak=0x86512e,cream=0xe7dbbe,ink=0x253134,brass=0xbe9562
function screen(i){
 return pic('Wellesley catalogue '+i,229,146,(g,w,h)=>{
  g.fillStyle='#f3ece0';g.fillRect(0,0,w,h)
  g.fillStyle='#315856';g.fillRect(0,0,w,34)
  textFit(g,'PALO ALTO CITY LIBRARY',93,17,169,16,'Serif',650,'#f8ebc8',4)
  if(i===0){
   textFit(g,'Search the catalog',98,61,157,18,'Sans',655,'#282a2b')
   g.fillStyle='#fff';g.fillRect(15,84,198,26)
   g.strokeStyle='#695e5d';g.strokeRect(14,83,198,25)
   g.fillStyle='#aa563c';g.fillRect(173,84,39,24)
   textFit(g,'Find',192,97,29,13,'Sans',690,'#fff')
   textFit(g,'Books     •     Movies     •     Music',97,127,155,12,'Sans',640,'#285551')
  }else{
   textFit(g,'Welcome',115,67,183,27,'Serif',620,'#1b4644')
   textFit(g,'Please scan your library card',114,103,194,14,'Sans',650,'#955031')
   g.fillStyle='#504439'
   for(let j=0;j<24;j++)g.fillRect(78+3*j,119,1+j%2,16)
  }
 })
}
export function monitor(q,l,n){
 const c=n?0xd5d3c5:ink
 q.box(0,.022,0,.212,.043,.154,c,M.MATTE,31)
 q.box(0,.179,0,.071,.293,.058,c,M.METAL,15)
 q.box(0,.326,.046,.443,.296,.061,c,M.MATTE)
 q.front(0,.331,.079,.411,.261,0xfbf4ec,M.LIT,screen(n))
 if(l===2){
  q.front(.187,.193,.078,.006,.007,0x8ed5ae,M.GLOW)
  for(let k=0;k<9;k++)q.sub(0,0,pi).front(k*.022-.088,.388,-.012,.012,.043,0x434341,M.MATTE)
 }
}
export function keys(q,l){
 q.box(0,.018,0,.337,.028,.133,0x333533,M.MATTE,31)
 q.ball(.245,.023,.011,.033,ink,M.MATTE,.019,.052)
 if(l!==2)return
 for(let i=0;i<5;i++){
  q.flat(0,.034,(i-2)*.023,i===4?.157:.302,.017,0x646764,M.MATTE)
  if(i<4)for(let j=0;j<10;j++)q.flat(.029*(j-4.5),.036,(i-2)*.023,.004,.019,0x262928,M.MATTE)
 }
}
function band(q,r,R,y,Y,c,top=false,n=24){
 for(let i=0;i<n;i++){
  const A=i*2*pi/n,B=(i+1)*2*pi/n
  const at=(a,h)=>q.p(r*cos(a),h,R*sin(a))
  q.b.quad(at(B,y),at(A,y),at(A,Y),at(B,Y),tint(c,1-.055*(i%3)),M.STAINED)
  if(top)q.b.tri(q.p(0,Y,0),at(B,Y),at(A,Y),c,M.LIMESTONE)
 }
}
export const circulationZ=2.941
function ellipse(q,l,g){
 if(g){
  const outline=[]
  for(let i=0;i<16;i++){
   const [x,,z]=q.p(1.297*cos(i*pi/8),0,.626*sin(i*pi/8))
   outline.push(x,z)
  }
  g.poly(outline,.037)
  return
 }
 const top=.787
 band(q,1.153,.541,0,.149,0x403026)
 band(q,1.221,.601,.145,top-.042,oak)
 band(q,1.305,.637,top-.049,top,0xe8dec7,true)
 if(!l)return
 const t=q.sub(0,0,0,top)
 monitor(t.sub(.851,.041,-1.632),l,0)
 monitor(t.sub(-.721,-.046,1.781),l,0)
 const r=t.sub(-.039,.096)
 r.box(0,.055,0,.511,.101,.38,0xdfdaca,M.MATTE,31)
 r.box(0,.219,-.133,.176,.306,.106,cream,M.MATTE,31)
 r.box(0,.277,-.042,.212,.048,.228,cream,M.MATTE,15)
 r.flat(0,.113,.061,.301,.188,0x384956,M.GLASS)
 r.box(0,.105,.163,.272,.009,.017,0xad3d2d,M.GLOW)
 monitor(t.sub(.038,-.211,pi),l,1)
 // Upright instruction plate and stack of reserved books.
 r.box(.376,.136,.069,.181,.262,.042,0x34646c,M.MATTE)
 sign(r,.376,.173,.094,.158,.036,'CHECK OUT',0xffefcf,'Narrow',700,4)
 sign(r,.376,.106,.094,.149,.021,'Scan below',0xfff9f1,'Sans',640,1)
 pile(t.sub(-.421,.261),4,.161,3,l)
 for(let i of [-1,1])q.box(.876*i,.062,0,.212,.111,.372,0x37291f,M.STAINED,15)
}
function computers(q,l,g){
 const x=east-.397
 if(g){
  g.rect(q,x,0,.684,1.53,.032)
  return
 }
 q.box(x,.739,0,.711,.056,1.528,0xb2865c,M.MAPLE,31)
 for(let a of [-1,1])for(let b of [-1,1])
  q.box(x+a*.289,.359,b*.686,.079,.713,.076,oak,M.STAINED,15)
 q.box(x,.581,0,.091,1.154,.086,oak,M.STAINED,15)
 if(l)for(let s of [-1,1]){
  const r=q.sub(x,0,s===1?0:pi,.767)
  monitor(r.sub(-.029,.19),l,0)
  keys(r.sub(-.036,.564),l)
 }
}
function copy(q,l,g){
 if(g){
  g.rect(q,0,0,.673,.618,.034)
  return
 }
 q.box(0,.368,0,.647,.713,.599,0xa1b2c3,M.METAL,31)
 q.box(0,.747,-.168,.602,.162,.267,0x1b2834,M.MATTE,15)
 q.box(-.306,.754,.033,.102,.17,.525,0x899aac,M.MATTE,15)
 q.box(0,.873,0,.684,.091,.602,0xc3c7c9,M.MATTE,55)
 q.box(-.029,.989,0,.348,.157,.383,0x3b4a57,M.MATTE,31)
 if(!l)return
 for(let y of [.136,.329,.537]){
  q.front(0,y,.304,.547,.16,0xb8c9d2,M.MATTE)
  q.box(0,y+.034,.325,.252,.039,.04,0x413d42,M.MATTE)
 }
 q.box(.168,.853,.345,.253,.098,.121,0x182c40,M.MATTE,31)
 q.flat(.162,.909,.353,.147,.05,0x85babe,M.GLOW)
 q.flat(-.041,1.073,0,.224,.312,0xf9f7ea,M.MATTE)
}
function dial(){
 return pic('1904 circulating library clock',251,251,(c,w,h)=>{
  c.translate(w/2,h/2)
  for(let i=0;i<60;i++){
   c.fillStyle='#2d231b'
   c.fillRect(-1.42,-119,2.84,i%5===0?8.1:3.1)
   c.rotate(pi/30)
  }
  for(let i=0;i<12;i++){
   const x=91*sin(i*pi/6),y=-91*cos(i*pi/6)
   textFit(c,String(i||12),x,y,36,27,'Serif',755,'#241f1b')
  }
  c.fillStyle='#241c18'
  for(let [a,h]of [[-1.113,61],[1.399,86]]){
   c.save();c.rotate(a)
   c.fillRect(-2,-h,4,h+23)
   c.beginPath();c.ellipse(0,-h+11,4.9,11,0,0,pi*2);c.fill();c.restore()
  }
  c.beginPath();c.arc(0,0,6,0,pi*2);c.fill()
 })
}
function clock(r,l){
 if(!l)return
 // The old Carnegie branch clock hangs opposite the service counter.
 r.pipe([0,0,.017],[0,0,.126],.377,0x53301b,M.STAINED,.364,8)
 r.disk(0,0,.138,.325,.325,brass,M.METAL,24)
 r.disk(0,0,.14,.303,.303,0xe8dec1,M.MATTE,24)
 r.front(0,0,.143,.592,.592,0xffffff,M.SIGN,dial())
 r.disk(0,0,.147,.012,.012,brass,M.METAL,8)
}
export function desks(q,l,g){
 const r=q.sub(0,0,0,floor)
 ellipse(r.sub(0,circulationZ),l,g)
 computers(r,l,g)
 copy(r.sub(-3.05,-3.527,-pi/2),l,g)
 if(!g)clock(q.sub(east,0,pi/2,3.084),l)
}
