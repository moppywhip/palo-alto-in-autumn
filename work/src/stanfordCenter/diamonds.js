// Stanford store, looking in from Garden Walk. The two brass ovals
// line up under the crystal pendants. The individual watch galleries
// are set out in the order shown by CH Premier's own photograph.
import {TAU,M,pi,sin,cos} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {glass,glazing} from '../display.js'
import {necklace} from '../stanfordMall/merch.js'
import {desk} from '../stanfordMall/retail.js'
import {letters,chrome,brass,glow,soffitLamp} from '../stanfordMall/shopfront.js'
import {install} from './structures.js'
import {gold,marble,bone,steel,sides,paper,pane,shopDoor,shell,furnishing,lamps,visit,rug,stool} from './promenade.js'
import {jewelry,dial,wrist} from './jewelry.js'
import {cover} from './via.js'
import {premier as u} from './jPlan.js'

const H=3.902,T=6.654,P=pi/2
const straw=0xb59b6b,clay=0x876744,ebony=0x353034,amber=0xdbba72,linen=0xe8d8c4
const indigo=0x202537,moss=0x222c23,umber=0x403229,prism=0xdde3e5
function portal(p,l){
 const {w,entry,width}=u,x=entry-width*.5,X=entry+width*.5
 for(let [a,b] of [[0,.302],[w-.296,w]])pane(p,a,b,T,linen,.158,0,.371,M.TRAVERTINE)
 pane(p,.284,w-.279,T,linen,.094,H,.296,M.TRAVERTINE)
 // The elevated return above the two central bays follows the roof
 // scan. Its supports are set back behind the jambs at walking height.
 p.box(w*.5,5.851,1.411,w-.013,1.876,3.191,0xe1d3bb,M.LIMESTONE)
 p.box(w*.5,6.869,1.381,w-.012,.169,3.304,steel,M.METAL)
 p.box(w*.5,4.863,1.439,w-.03,.113,3.174,straw,M.METAL)
 p.box(w*.5,4.357,.191,w-.419,.911,.283,ebony,M.METAL)
 p.box(w*.5,4.362,.351,w-.472,.809,.032,0x4c4339,M.METAL)
 letters(p,entry,4.346,.394,5.029,.441,'CH PREMIER JEWELERS',paper,'Baskerville',580,3,true,.047)
 letters(p,entry,5.756,3.038,3.167,.633,'CH',clay,'Baskerville',570,3,false,.065)
 for(let j=0;j<6;j++)soffitLamp(p,(j+.5)*w/6,4.808,1.98,l,clay,.087)
 for(let [a,b]of [[.298,x],[X,w-.298]]){
  const m=(a+b)*.5
  glazing(p,m,b-a,.037,H,2,straw,l,-.15,3.198,.045,.212)
  p.box(m,.084,-.148,b-a,.169,.229,straw,M.METAL)
  p.box(m,H-.097,-.088,b-a,.176,.207,straw,M.METAL)
 }
 shopDoor(p,u,l,H,clay,-.217,straw,3.198)
 for(let x0 of [x,X])p.box(x0,H*.5,-.097,.087,H,.211,straw,M.CHROME)
 p.flat(entry,.008,-1.079,width-.066,1.618,0x846954,M.FABRIC)
}
function facets(){
 return pic('brass and diamond fans',312,166,(g,w,h)=>{
  let s=g.createLinearGradient(0,0,w,h)
  s.addColorStop(0,'#6e5e4c');s.addColorStop(.53,'#a79072');s.addColorStop(1,'#675140')
  g.fillStyle=s;g.fillRect(0,0,w,h);g.strokeStyle='#faedcd';g.lineWidth=1.7
  for(let i=0;i<3;i++){
   let x=i*w*.5,y=i===1?h*.637:h*.487
   let rays=[[-123,73],[-79,12],[-35,12],[12,0],[61,17],[102,71],[66,h],[28,h],[-47,h],[-89,h]]
   g.beginPath()
   for(let j of rays){g.moveTo(x,y);g.lineTo(x+j[0],j[1])}
   g.stroke();g.beginPath()
   for(let j of rays)g.lineTo(x+j[0],j[1])
   g.closePath();g.stroke()
  }
 })
}
function vitrine(p,l,w,d,kind){
 p.box(0,.419,0,w,.822,d,0xc1aa75,M.METAL)
 p.front(0,.395,d*.5+.003,w-.056,.607,0xffffff,M.SIGN,facets())
 sign(p,0,.769,d*.5+.018,.709,.052,'CH PREMIER JEWELERS',bone,'Baskerville',537,1,true,true)
 p.box(0,.886,0,w-.146,.166,d-.076,paper,M.LIMESTONE)
 p.box(0,1.984,0,w,.106,d,straw,M.METAL)
 p.box(0,1.922,0,w-.097,.023,d-.118,glow,M.GLOW)
 glass(p,0,w,.931,1.928,d*.499,.18)
 for(let s of sides){
  for(let t of sides)p.box(s*w*.496,1.398,t*d*.496,.018,1.041,.018,chrome,M.CHROME)
  glass(p.sub(0,0,s*P),0,d,.943,1.918,w/2,.221)
 }
 const c=kind<2?indigo:paper
 p.box(0,1.393,-d*.341,w-.137,.971,.037,kind%2?ebony:moss,M.FABRIC)
 p.box(0,1.016,-.021,w-.173,.108,d-.222,c,M.FABRIC)
 if(kind===0||kind===3){
  for(let i=-1;i<=1;i++)wrist(p.sub(i*.213,.028,.229*i,1.069),l,c,kind===3?gold:chrome,i===0?1.636:1.269)
  sign(p,0,1.736,-d*.314,.681,.123,kind?'HUBLOT':'LONGINES',bone,'Baskerville',571,2,true)
 }else{
  p.box(0,1.129,0,.447,.141,.331,c,M.FABRIC)
  necklace(p.sub(0,-.011,.156,1.193),c,l,1.662)
  for(let s of sides)necklace(p.sub(.282*s,.096,s*.216,1.076),c,l,.845)
 }
}
function cascade(q,l){
 q.pole(0,0,H-.158,.146,.638,straw,M.METAL,.637,l?30:12)
 q.pole(0,0,H-.164,.019,.536,glow,M.GLOW,.536,l?30:12)
 for(let k=0;k<3;k++){
  const r=.595-k*.151,n=l===2?41-k*7:l?17:8,y=3.768-.317*k
  q.pole(0,0,y-.368,.025,r,straw,M.CHROME,r,n)
  for(let i=0;i<n;i++){
   const a=(i+.284*k)*TAU/n,R=r-.016
   let p=q.sub(R*cos(a),R*sin(a),a)
   p.pole(0,0,y-.373,.317,l?.017:.032,chrome,M.CHROME,.013,4)
   if(l)for(let j=0;j<3;j++){
    const h=y-.336+j*.101
    const c=(i*13+j*7+k)%6===0?glow:prism
    p.pole(0,0,h,.065,.009,c,c===glow?M.GLOW:M.CHROME,.041,5)
    p.pole(0,0,h+.065,.032,.035,bone,M.GLAZE,.007,5)
   }
  }
 }
}
function oval(p,l,w,d,k){
 // Elliptical islands, including curved glass, matt suede trays and
 // the brass beads following the contour of the top and bottom.
 const n=l?32:16,foot=.067,top=.818
 const ring=(a,y,r=1)=>[cos(a)*w*.5*r,y,sin(a)*d*.5*r]
 const center=p.p(0,top,0)
 for(let i=0;i<n;i++){
  const a=TAU*i/n,b=TAU*(i+1)/n
  const band=(y,Y,c,m,r=1)=>{
   const q=(t,h)=>p.p(...ring(t,h,r))
   p.b.quad(q(a,y),q(a,Y),q(b,Y),q(b,y),c,m)
  }
  band(0,foot,ebony,M.METAL,.913)
  band(foot,top,straw,M.METAL)
  band(top,1.222,0x320000,78)
  for(let h of [foot,top,1.215])p.pipe(ring(a,h),ring(b,h),h===foot?.032:.014,straw,M.CHROME,undefined,5,false)
  if(i%(n/8)===0)p.pipe(ring(a,top),ring(a,1.216),.011,straw,M.CHROME)
  p.b.tri(center,p.p(...ring(b,top)),p.p(...ring(a,top)),paper,M.FABRIC)
  p.b.tri(p.p(0,1.222,0),p.p(...ring(b,1.222)),p.p(...ring(a,1.222)),0x320000,78)
 }
 for(let i=0;i<12;i++){
  const a=TAU*i/12,[x,y,z]=ring(a,top,.741),f=p.sub(x,z,a-P,y)
  f.box(0,.027,0,.236,.053,.203,linen,M.FABRIC)
  if((i+k)%3===0)necklace(f.sub(0,0,0,.057),paper,l,1.017)
  else wrist(f.sub(0,0,0,.057),l,i%2?paper:indigo,i%3?gold:chrome,1.332)
 }
 p.pole(0,0,top,.163,.197,marble,M.LIMESTONE,.19,12)
 necklace(p.sub(0,0,0,.972),paper,l,.893)
 cascade(p,l)
}
function gallery(q,l,w,d,[name,c]){
 const x=w/2-.067
 q.box(0,H/2,-d*.5+.063,w,H,.125,c,M.MAPLE)
 q.box(0,2.27,-.138,w-.255,1.538,.159,0x1b1b1e,M.METAL)
 q.box(0,1.316,-.059,w-.187,.079,.441,straw,M.METAL)
 for(let s of sides)q.box(s*x,H/2,-.085,.061,H,.399,straw,M.METAL)
 q.box(0,H-.084,.041,w,.167,d+.098,straw,M.METAL)
 q.box(0,H-.183,.104,w-.193,.027,.177,glow,M.GLOW)
 letters(q,0,2.666,-.042,Math.min(2.094,w-.369),.232,name,bone,'Baskerville',510,2,true,.012)
 if(name==='HUBLOT'||name==='LONGINES'){
  dial(q.sub(0,.019,0,1.941),.402,name==='HUBLOT'?chrome:straw,indigo,paper)
 }else{
  for(let i=-1;i<=1;i++){
   const t=q.sub(w*i*.239,.026,0,1.465)
   t.box(0,.259,-.039,.468,.516,.057,c,M.FABRIC)
   t.box(0,.061,0,.367,.09,.227,marble,M.MAPLE)
   wrist(t.sub(0,.028,0,.109),l,i?indigo:amber,i?chrome:straw,2.32)
  }
 }
 jewelry(q.sub(0,.083),l,w-.152,d-.077,[c,straw,linen,1,.895])
}
function counter(q,l,w,d){
 q.box(0,1.942,0,w,H,.184,linen,M.TRAVERTINE)
 for(let s of sides){
  const t=q.sub(s*2.476,.165)
  t.box(0,1.874,0,2.499,3.755,.149,clay,M.MAPLE)
  letters(t,0,2.707,.107,1.962,.162,s<0?'JAEGER-LECOULTRE':'VACHERON CONSTANTIN',bone,'Baskerville',525,1,true,.011)
  t.box(0,1.931,.109,1.063,1.006,.079,straw,M.METAL)
  t.box(0,1.931,.168,1.009,.949,.044,indigo,M.MATTE)
  dial(t.sub(0,.243,0,1.914),.369,gold,ivory,ebony)
 }
 letters(q,0,2.443,.137,1.991,.24,'CH PREMIER JEWELERS',umber,'Baskerville',536,1,false,.031)
}
const ivory=0xe7d9c6
export function crystal(plan){
 const {q,w}=u
 cover(plan,u,H,T,linen,M.LIMESTONE)
 shell(plan,u,{height:H,ceiling:bone,wallColor:marble,wallMat:M.MAPLE,paving:M.LIMESTONE,finish:0xdbc7af})
 const put=(...args)=>furnishing(plan,u,...args)
 install(plan,q.sub(w*.5,0),(f,_,l)=>portal(f.sub(-w*.5,0),l),null,5.602)
 for(let i=0;i<4;i++)put([.991,2.122,6.087,7.261][i],-.851,0,1.052,.872,vitrine,i)
 for(let i=0;i<2;i++){
  const z=-4.036-i*4.792
  put(4.074,z,0,2.855,1.896,oval,i)
  put(4.074,z,0,3.525,2.736,(q,l,w,d)=>rug(q,w,d,0x8b725e,0x947c64),0,false)
 }
 const names=[['LONGINES','OMEGA','BLANCPAIN','BREGUET'],['TAG Heuer','HUBLOT','IWC','ZENITH']]
 for(let i=0;i<2;i++)for(let j=0;j<4;j++){
  const name=names[i][j]
  put(i?7.531:.694,-2.756-j*2.572,i?P:-P,2.568,.887,gallery,[name,[indigo,moss,umber,ebony][j]])
 }
 put(4.091,-14.368,0,7.806,.619,counter)
 put(4.066,-12.683,0,2.719,.799,(p,l,w,d)=>desk(p,l,w,d,straw,M.METAL,marble,'CH PREMIER',bone))
 for(let i=0;i<2;i++){
  put(i?6.776:1.422,-12.677,0,1.897,.628,jewelry,[umber,straw,bone,1,.817])
  put(i?6.676:1.449,-11.743,pi,.536,.581,stool,[0x6a5046,straw])
 }
 visit(plan,u,[[2.732,-5.884,2.079,31,ebony],[1.776,-6.066,2.706,37],[6.191,-7.191,pi,29],[4.216,-13.607,0,25,indigo]])
 for(let x of [.957,2.619,5.521,7.242]){
  lamps(plan,u,[[x,-1.067,x,-13.458,15]],H,.059,brass)
  put(x,-7.21,0,.127,13.592,(p,l,w,d)=>{
   p.box(0,H-.029,0,w,.058,d,amber,M.METAL)
   p.box(0,H-.062,0,w*.556,.008,d-.164,glow,M.GLOW)
  },0,false)
 }
}
