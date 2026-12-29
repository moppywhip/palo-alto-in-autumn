import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {silver,iron,paper} from './millwork.js'
import {tablet,tracklights} from './display.js'
import {shades as s,unit} from './ramonaPlan.js'
import {porcelain,head,body,ceiling,wall,sashDoor,awningTile} from './ramonaFront.js'

const walnut=0x613d2e,ink=0x342c28,linen=0xe7d8c3,white=0xf6f4ed,metal=0x756955,brass=0xa58357
export function shadeFront(b,l){
 const f=unit(b,s),q=f.sub(0,-s.recess),h=2.594,w=6.367
 head(q,l,w,h,.936,white)
 sashDoor(q,l,s,w,h,.332,porcelain,2.282,false)
 for(let k of [-1,1])awningTile(q.sub(k*2.076,0),2.216,.328,l)
 sign(q,0,2.651,.015,.531,.133,'250',paper,'Sans',630,9)
 sign(q,0,2.495,.015,.41,.074,'STE 109',paper,'Sans',460,13)
 f.box(0,3.936,.079,3.387,.557,.171,ink,M.MATTE)
 sign(f,0,3.943,.169,3.175,.321,'THE SHADE STORE',0xfffbef,'Sans',500,4,true,true)
}
export function shadeRoom(b,l){
 const f=unit(b,s),H=3.746,D=12.787
 ceiling(f.sub(0,-D*.5),l,s.w,D,H,0xc89d71,0xf5f1e6)
 wall(f.sub(0,-D),H,s.w,white)
 for(let k of [-1,1]){
  wall(f.sub(k*s.w/2,-D/2,k*pi/2),H,D,white)
  gallery(f,l,k)
  const q=f.sub(k*2.192,-.942)
  q.box(0,.427,0,1.957,.478,.518,white,M.PLANK)
  q.box(0,.714,.03,2.063,.112,.553,linen,M.MAPLE)
  if(k===1)blind(q,l,1.934,2.869,1.454,0xc2a478,true)
  else blind(q,l,1.827,2.811,1.314,0xebe0c8,false)
  if(l){
   for(let i=-1;i<=1;i++){
    let t=q.sub(i*.328,.153)
    t.box(0,.856,0,.262,.151,.207,fabrics[4*k+i+6],M.FABRIC)
    t.front(0,.866,.107,.117,.052,paper)
   }
   tracklights(f.sub(k*1.833,-6.859,k*pi/2),0,0,3.618,11.284,7,l,white)
  }
 }
 consultation(f,l)
 archive(f,l)
}

// Sunlit sample windows, with actual cloth folds and slender blind
// tilt rails. The various weights of linen gather differently below.
const fabrics=[0xeee6d5,0xab9e90,0xd2d2cb,0xd3c0a2,0xc8b491,0x948274,0x756a5f,0x8ea5a3,0xaeaead,0x627172,0xbb8b6f,0xa9a383]
function drape(f,l,w,c,k=1,opened=.5,h=2.702){
 const n=l===2?42:14
 const fold=(p,v)=>{
  const x=k*w*(.5-p*(.5-opened*.247+.11*(1-v)**2))
  const y=.216+v*(h-.248)-.023*cos(p*12*pi)*(1-v)
  const z=.213+.043*cos(p*14*pi+1.058*(1-v))+.019*(1-v)+.016*sin(v*6.23)
  return f.p(x,y,z)
 }
 const rows=[0,.017,.273,.627,.954,1]
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n
  const z=.89+.112*cos((b+a)*7*pi)
  for(let j=1;j<rows.length;j++){
   const v=rows[j-1],t=rows[j]
   f.b.quad(fold(a,v),fold(b,v),fold(b,t),fold(a,t),tint(c,z*(v===0?.87:1)),M.FABRIC,null,[a,v,b,t])
  }
 }
 if(!l)return
 for(let i=0;i<7;i++){
  const x=k*w*(.5-i/7*(.5-opened*.241))
  f.pipe([x,h-.083,.218],[x,h+.007,.204],.012,brass,M.METAL,.008,6)
 }
}
function cord(q,w,h,l){
 const x=w/2-.072
 for(let k of [-1,1])q.pipe([x+.014*k,h,.247],[x+.014*k,1.31,.247],.004,0xe4dbc0,M.METAL,.004,4,false)
 q.pole(x,.247,1.279,.059,.019,0xc3ae88,M.METAL,.018,6)
 if(l>1)for(let i=0;i<15;i++)q.pole(x-.014,.247,1.312+i*.017,.009,.006,brass,M.METAL,.006,4)
}
function blind(q,l,w,h,b,c,roman){
 const n=Math.ceil((h-b)/(roman?.162:.064)),u=(h-b)/n
 q.box(0,h,.159,w+.054,.083,.154,tint(c,.831),M.METAL)
 for(let j=0;j<n;j++){
  const y=h-(j+.5)*u
  if(!l)continue
  let z=.205+j*.00023
  if(roman){
   const t=j<3?c:tint(c,.97-.005*j)
   q.front(0,y,z,w,u+.028,t,M.FABRIC,null,[.616,.792,1,1])
   q.pipe([-w/2,y-u/2,z],[w/2,y-u/2,z],.025,t,M.FABRIC,.025,l===2?8:4)
  }else{
   const a=(x,v,d)=>q.p(x,y+v,z+d)
   q.b.quad(a(-w/2,-u*.563,.013),a(w/2,-u*.563,.013),a(w/2,u*.569,-.028),a(-w/2,u*.569,-.028),c,M.PLANK)
   if(l>1)q.box(0,y-u*.534,z+.011,w,.008,.015,tint(c,1.135),M.PLANK)
  }
 }
 if(!roman)for(let k of [-1,1])q.box(k*w*.346,(b+h)/2,.231,.012,h-b,.008,0xe8e5ce,M.FABRIC)
 q.box(0,b,.184,w,.051,.127,tint(c,.825),M.PLANK)
 if(l)cord(q,w,h,l)
}
function roller(q,w,h,b,c,l,woven){
 q.pipe([-w/2,h,.223],[w/2,h,.223],.056,c,M.FABRIC,.056,11)
 q.front(0,(h+b)/2,.227,w,h-b,c,M.FABRIC)
 q.box(0,b,.221,w,.044,.039,tint(c,.824),M.METAL)
 if(l)cord(q,w,h,l)
 if(l>1&&woven){
  for(let j=0;j<33;j++)q.front(0,b+(h-b)*(j+1)/34,.229,w,.009,tint(c,.817),M.FABRIC)
  for(let k=0;k<15;k++)q.front(w*((k+.5)/15-.5),(h+b)/2,.23,.009,h-b,tint(c,.753),M.FABRIC)
 }
}
export function shadeSample(q,l,w,kind,c,y,label){
 const t=2.895
 q.box(0,1.565,.042,w,2.846,.129,0xe2d7c5,M.STUCCO)
 q.box(0,1.679,.119,w-.122,2.474,.038,0xfff3df,M.MATTE)
 q.box(0,.289,.231,w,.226,.458,0xf5ecdb,M.METAL)
 q.box(0,2.954,.211,w,.082,.427,0xefdfc9,M.PLANK)
 q.box(0,2.902,.213,w-.188,.022,.233,0xfff7e6,M.GLOW)
 if(kind===0){
  q.pipe([-w/2,t-.076,.195],[w/2,t-.076,.195],.016,metal,M.METAL,.016,8)
  drape(q,l,w-.113,c,-1,y,2.816)
  drape(q,l,w-.113,tint(c,1.1),1,y*.86,2.816)
 }else if(kind<=2)blind(q,l,w-.143,2.799,y,c,kind===1)
 else roller(q,w-.153,2.779,y,c,l,kind===3)
 if(!l)return
 q.box(0,.539,.387,.343,.239,.026,0xe0d2b7,M.FABRIC)
 q.front(0,.548,.404,.314,.211,paper,M.MATTE)
 sign(q,0,.591,.409,.282,.042,label,ink,'Sans',580,7)
 for(let i=-1;i<=1;i++)q.front(i*.082,.506,.409,.063,.063,tint(c,1+i*.114),M.FABRIC)
}
function gallery(f,l,k){
 let v=f.sub(3.487*k,-5.804,k*pi/2)
 const sets=k>0?[[1,3,1.261,'ROMAN SHADES'],[0,1,.46,'DRAPERY'],[4,8,1.727,'SOLAR SHADES'],[2,4,.633,'WOOD BLINDS'],[1,2,.691,'RELAXED ROMAN']]:
   [[0,7,.719,'LINEN'],[3,5,.596,'WOVEN WOOD'],[1,0,1.185,'FLAT ROMAN'],[0,9,.17,'VELVET'],[4,10,.956,'ROLLER SHADES']]
 for(let [i,[kind,n,b,label]]of sets.entries())shadeSample(v.sub(1.744*(i-2),0),l,1.711,kind,fabrics[n],b,label)
 let p=v.sub(-k*5.059,0)
 p.box(0,1.422,.068,1.359,2.861,.161,0xb6a48d,M.STUCCO)
 if(l){
  for(let i=-2;i<=2;i++)for(let j=0;j<5;j++){
   const x=i*.236,y=.756+j*.407
   p.box(x,y,.181,.218,.386,.085,linen,M.METAL)
   p.front(x,y+.011,.225,.198,.338,fabrics[(i+2+j*4)%12],M.FABRIC)
   p.front(x,y-.132,.228,.109,.029,paper)
  }
  sign(p,0,3.023,.081,1.174,.126,k===1?'HARDWARE':'TEXTURES',ink,'Sans',610,14)
 }
}
function consultation(f,l){
 let v=f.sub(0,-5.198)
 for(let k of [-1,1]){
  let p=v.sub(k*.844,0)
  p.box(0,.387,0,.534,.701,1.2,0xf2ede2,M.STUCCO)
  p.box(0,.053,0,.436,.103,1.103,walnut,M.PLANK)
  if(l)for(let j=0;j<4;j++)for(let d of [0,pi]){
   const u=p.sub(0,0,d)
   u.box(0,.152+j*.163,.604,.505,.156,.036,j===2?0xf7eee0:white,M.METAL)
   u.box(0,.183+j*.163,.637,.203,.017,.032,silver,M.METAL)
  }
  // Matching presentation stools, opposite sides.
  const a=v.sub(-k*.691,k*.965,k===1?pi:0)
  a.box(0,.436,0,.474,.071,.446,0xd4c09e,M.FABRIC)
  a.box(0,.731,-.217,.438,.293,.054,0xe7d6bd,M.FABRIC)
  for(let j of [-1,1])for(let i of [-1,1])a.pipe([i*.184,.018,j*.177],[i*.173,j>0?.422:.852,j*.174],.018,metal,M.METAL,.012,5)
 }
 v.box(0,.779,0,2.314,.077,1.328,0xf2ebde,M.TRAVERTINE)
 if(!l)return
 tablet(v,-.671,-.074,.824,l)
 for(let j=0;j<5;j++){
  const p=v.sub(.374+j*.105,.369-j*.086,.373-.136*j)
  p.box(0,.823+j*.011,0,.31,.012,.438,fabrics[j+3],M.FABRIC)
  p.flat(0,.83+j*.011,-.167,.251,.079,paper)
 }
 v.box(-.341,.844,.127,.214,.042,.319,0xb7b9bc,M.METAL)
 for(let k of [0,1,2]){
  v.pole(.462,-.499,.815,.159,.041,iron,M.METAL,.038,7)
  v.pipe([.462,.929,-.499],[.445+k*.025,1.053,-.518],.006,[brass,walnut,ink][k],M.PLANK,.006,6)
 }
}
function archive(f,l){
 const q=f.sub(0,-12.715)
 q.box(0,1.852,0,7.076,3.73,.073,0x8c978e,M.STUCCO)
 sign(q,0,2.994,.078,3.476,.369,'THE SHADE STORE',0xe6cb93,'Sans',530,7,false,true)
 body(q,0,-.277,0,5.802,.531,.819,walnut,l,0xc6996c)
 let cart=f.sub(0,-8.577)
 body(cart,0,0,0,1.274,.687,.851,0xeadcc2,l,white)
 if(!l)return
 const r=rng(109)
 for(let i=0;i<6;i++){
  let x=(i-2.5)*.883,p=q.sub(x,.172)
  p.box(0,1.763,.022,.87,1.684,.18,0xf1efdf,M.PLANK)
  for(let j=0;j<5;j++){
   p.box(0,1.012+j*.312,.169,.798,.031,.302,0xe1cda9,M.PLANK)
   let y=1.179+j*.311
   for(let k=-2;k<=2;k++){
    if(r()<.045)continue
    const tone=fabrics[(i+j+k+13)%12]
    let z=.291+r()*.041
    p.box(k*.152,y,z-.073,.134,.249,.149,tone,M.FABRIC)
    if(l===2)p.front(k*.152,y-.063,z+.005,.098,.061,porcelain)
   }
  }
 }
 for(let i=-1;i<=1;i++){
  const u=cart.sub(i*.387,.009)
  u.box(0,.927,0,.366,.114,.402,tint(fabrics[5+i],.729),M.FABRIC)
  if(l>1)for(let j=0;j<8;j++)u.box(0,.883+j*.014,.057-j*.014,.377,.011,.357,fabrics[(j+i+4)%12],M.FABRIC)
 }
}
