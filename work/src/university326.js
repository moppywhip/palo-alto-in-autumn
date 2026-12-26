// 326–338 University. A former stepped shop front under a single incised
// parapet. X increases to the right when looking across from Florence.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,min,max,abs,rng,tint,gold} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,silver,paper,archBand,shell,reveal,shade} from './millwork.js'
import {glazing,entry,room,tracklights,tablet,counter} from './display.js'
import {chair} from './props.js'

const butter=0xeeb456,plaster=0xe6d1be,grey=0x9a9b9c,indigo=0x303e8e,ink=0x253977
const jamb=0x41342f,stone=0xf1e4d3
const base=(b)=>new Frame(b,249.38,11.47,pi)
export function rear(b,rec,l,c,m){
 // Recesses in the ground survey shouldn't appear in the roof outline.
 const R=rec[4][0],[L,Z]=rec[4].slice(-4,-2)
 const r=[...rec]
 r[4]=[R,11.47,L,11.47,L,Z,R,Z]
 shell(b,r,l,c,m,'S')
}

// A segmental arch cut from the stucco. Return the opening plane for
// clerestory framing, without a straight lintel through the glass.
function segmental(q,x,w,at,rise,wall,d,tone,edge,l){
 let t=q.sub(x,0),h=w/2,n=l?18:7,r=(rise*rise+h*h)/(2*rise),a=Math.asin(h/r)
 const p=i=>{let u=a*(2*i/n-1);return [r*sin(u),at+rise+r*(cos(u)-1)]}
 for(let i=0;i<n;i++){
  let [u,y]=p(i),[v,z]=p(i+1)
  t.b.quad(t.p(u,y,0),t.p(v,z,0),t.p(v,wall,0),t.p(u,wall,0),tone,M.STUCCO)
  t.b.quad(t.p(v,z,0),t.p(u,y,0),t.p(u,y,-d),t.p(v,z,-d),tint(tone,.799),M.STUCCO)
 }
 let f=t.sub(0,-d)
 for(let s of [-1,1]){
  t.sub(s*w*.5,-d*.5,s*pi/2).front(0,at*.5,0,d+.012,at,tint(tone,.828),M.STUCCO)
  if(l)f.box(s*(h-.021),at*.5,.02,.075,at+.045,.127,edge,M.METAL)
 }
 f.flat(0,.161,d/2,w,d,0xb3aaa1,M.STONE)
 archBand(f,0,at-.066,.054,w,rise,.1,edge,M.METAL,l)
 return f
}
function diamonds(f,l){
 // The east section stops abruptly at a documented paint break, leaving
 // the same lines visible through the newer warm ochre finish at 326.
 f.front(5.535,6.68,0,11.07,2.12,plaster,M.STUCCO)
 f.front(15.275,6.68,0,8.41,2.12,butter,M.STUCCO)
 for(let [x,w,c] of [[5.535,11.07,stone],[15.275,8.41,0xe4aa53]]){
  f.box(x,5.651,.022,w,.069,.077,c,M.STONE)
  f.box(x,7.636,.022,w,.216,.087,tint(c,.962),M.STONE)
 }
 f.box(9.74,7.742,-.092,19.48,.055,.265,0x777269,M.METAL)
 if(!l)return
 for(let i=0;i<10;i++){
  let u=i*1.948,v=min(19.48,u+1.948),dx=v-u
  for(let s of [0,1]){
   const y=5.711+s*1.794,k=(s?-1:1)*1.794/1.948
   const c=i<11?0xc8ae98:0xbc813f
   // half diagonals avoiding raised intersections
   let a=i%2?u+.015:u,b=i%2?v-.01:v
   f.beam([a,y,.005],[b,y+k*dx,.005],.044,.014,c,M.STUCCO)
   f.beam([a,y+.028,.011],[b,y+k*dx+.028,.011],.029,.032,tint(c,1.254),M.STUCCO)
  }
 }
}
function highGrid(f,l){
 const w=5.74,h=5.171,c=0xc4baaa
 f.box(.34,2.83,-.54,.68,5.66,1.08,stone,M.STUCCO)
 f.box(6.77,2.83,-.175,.70,5.66,.35,stone,M.STUCCO)
 f.box(3.55,5.408,-.56,w,.474,1.12,stone,M.STUCCO)
 let q=reveal(f,3.55,w,.155,h,1.13,stone)
 // Six lights across, the last fitout under kraft paper inside.
 room(q,5.74,h,6.31,0x9c8d80,0xa99d83,0xb1aba2)
 let t=q.sub(0,-.105)
 t.front(0,1.24,.002,w,2.147,0xbba079,M.STONE)
 if(l===2){
  let r=rng(338)
  for(let i=0;i<9;i++){
   let x=-2.87+(i+.5)*w/9
   t.front(x,1.264,.019+i*.004,w/9+.012,2.19+r()*.084,tint(0xd6bd91,r.b(.88,1.056)),M.FABRIC)
   for(let y of [.465,2.12])t.box(x,y,.054,.159,.061,.004,0xf2d4a3)
  }
 }
 glazing(q,0,w,.161,h,6,c,l,0,2.367,.044,.71)
 for(let y of [.57,1.479,3.19,4.158])q.box(0,y,.016,w,.045,.101,c,M.METAL)
 q.box(0,.326,.003,w,.33,.107,0x555253,M.STONE)
 let j=q.sub(-.008,.085)
 entry(j,0,.011,1.938,3.187,0xb2aba2,l,338,true,2.367)
 if(!l)return
 // Older lease notice, with no invented tenant, agents or phone numbers.
 let u=pic('lease338',260,95,(g,a,b)=>{
  g.fillStyle='#fff6e7';g.fillRect(0,0,a,b)
  g.fillStyle='#af2532';g.fillRect(4,4,a-8,b-8)
  textFit(g,'338 UNIVERSITY',a*.5,38,225,32,'Sans',830)
  textFit(g,'R E T A I L   S P A C E',a*.5,72,150,17)
 })
 sign(q,.69,3.661,.073,2.08,.78,u)
 q.pole(-2.605,.37,4.959,.169,.072,iron,M.METAL)
 tracklights(q,0,-.74,4.96,w-.6,5,l)
 if(l===2){
  let v=q.sub(2.3,.038)
  sign(v,0,1.244,.014,.51,.66,'338',0xede5cf,'Sans',480)
  f.pipe([.128,.348,.085],[.128,1.12,.085],.047,iron,M.METAL)
  for(let s of [-1,1]){
   let a=.164+s*.088
   f.pipe([a,.75,.07],[a,.75,.192],.058,silver,M.CHROME)
   f.disk(a,.75,.198,.06,.06,0xa53122)
  }
 }
}
function teaPoster(){
 return pic('autumnTea',203,298,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,110,298)
  grad.addColorStop(0,'#852920');grad.addColorStop(1,'#f48a46');g.fillStyle=grad;g.fillRect(0,0,w,h)
  textFit(g,'AUNTEA JENNY',102,41,174,27,'Sans',780)
  textFit(g,'COMING SOON',102,262,161,18,'Sans',630)
  let circ=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  circ(100,149,76,'#fcad6a')
  g.save();g.translate(103,156);g.rotate(.20)
  g.beginPath();g.moveTo(-40,-54);g.lineTo(-32,62);g.lineTo(32,62);g.lineTo(40,-54);g.fillStyle='#fff4e4';g.fill()
  g.fillStyle='#9a2418';g.fillRect(-43,-58,86,12);g.fillRect(-6,-82,7,26)
  textFit(g,'JENNY',0,4,65,21,'Fraunces',770,'#b53d21')
  g.restore()
  circ(148,206,24,'#d33419');circ(43,188,17,'#ffcd37')
 })
}
function tea(f,l){
 // 328. The planned fitout is behind a wrap in this snapshot.
 f.box(7.315,2.831,-.17,.39,5.662,.34,grey,M.STUCCO)
 f.box(10.72,2.831,-.17,.70,5.662,.34,grey,M.STUCCO)
 let q=segmental(f,8.94,2.86,2.941,.259,5.626,.34,grey,silver,l)
 archBand(f,8.94,3.014,.064,3.432,.319,.154,0xa3a4a6,M.STUCCO,l)
 glazing(q,0,2.86,.16,3.187,3,silver,l,0,2.338,.044,.49)
 q.front(0,1.743,-.17,2.913,3.181,0xb74526,M.FABRIC)
 entry(q,-.949,.05,.946,2.978,silver,l,328,false,2.338)
 sign(q,.489,1.286,-.117,1.792,2.211,teaPoster())
 if(l){
  sign(q,.42,2.679,-.111,1.677,.294,'AUNTEA JENNY',0xffede0,'Sans',720,2)
  sign(q,-.946,1.649,-.109,.872,.127,'COMING SOON',paper)
  f.box(8.94,.161,-.17,2.86,.018,.346,0x646966,M.STONE)
 }
}

// Indigo sign and mural. Painted brush shapes stay legible across the road.
function tiger(){
 return pic('rice-tiger',174,191,(c,w,h)=>{
  c.translate(w/2,h/2)
  const path=(p,color='#253580')=>{
   c.fillStyle=color;c.beginPath();c.moveTo(...p[0])
   for(let a of p.slice(1))c.lineTo(...a)
   c.closePath();c.fill()
  }
  const bone='#fff6e1'
  for(let k of [1,-1]){
   c.save();c.scale(k,1)
   path([[-1,-65],[29,-56],[69,-74],[57,-31],[67,5],[80,26],[60,24],[52,57],[23,70],[0,88]])
   path([[-1,-61],[30,-49],[62,-65],[48,-28],[58,4],[69,19],[53,18],[44,50],[22,63],[-1,78]],bone)
   path([[-1,-46],[28,-35],[6,-34],[9,-24],[32,-22],[6,-15],[0,6]])
   path([[55,-57],[49,-30],[33,-40]])
   path([[15,-3],[45,-18],[33,1],[23,5],[16,2]])
   path([[53,-6],[29,12],[53,3],[61,14],[42,16],[27,28],[36,47],[24,43],[22,32],[9,29],[6,21],[19,18]])
   path([[25,-1],[29,-8],[35,-10],[32,-4]],bone)
   path([[0,16],[0,7],[13,9],[2,21],[2,32],[21,48],[-1,66]])
   path([[4,40],[10,51],[12,43]],bone)
   c.restore()
  }
 })
}
export function noodleSeats(b,table,seat){
 const f=base(b)
 for(let i=0;i<4;i++)for(let side of [-1,1]){
  const q=f.sub(15.226+side*2.746,-2.019-i*2.071,0,.162)
  table?.(q,i,side)
  for(let s of [-1,1])seat?.(q.sub(0,s*.639,s>0?pi:0),i,side,s)
 }
}
function hall(q,l){
 const h=5.099
 room(q,8.214,h,11.54,0xf4b948,0x93704b,0x36467a,.16,.477)
 tracklights(q,0,-10.15,4.755,7.73,7,l,ink)
 for(let j=0;j<4;j++){
  const z=-1.602-j*2.772
  let t=q.sub(0,z)
  // The blue ceiling passes through the high arches over the dining room.
  t.box(0,1.965,0,.316,3.715,.421,butter,M.STUCCO)
  t.box(0,.765,0,.341,1.215,.433,0x293953,M.BRICK)
  for(let s of [-1,1]){
   s>0?t.b.tri(t.p(0,3.273,.211),t.p(s*1.724,5.11,.211),t.p(0,5.11,.211),butter,M.STUCCO) : t.b.tri(t.p(0,3.273,.211),t.p(0,5.11,.211),t.p(s*1.724,5.11,.211),butter,M.STUCCO)
   t.beam([0,3.2,0],[1.674*s,5.026,0],.215,.415,butter,M.STUCCO)
   t.box(2.367*s,4.785,0,3.918,.711,.424,butter,M.STUCCO)
   if(l){
    t.pole(s*1.996,0,3.599,1.327,.021,iron,M.METAL)
    t.pole(s*1.996,0,3.213,.571,.239,0xcd773f,M.METAL,.164,10)
    t.pole(s*1.996,0,3.202,.087,.201,0xffca71,M.GLOW,.23,11)
   }
  }
 }
 for(let s of [-1,1]){
  const a=q.sub(s*4.101,-5.79,s*pi/2)
  a.box(0,.761,.011,10.374,1.205,.091,0x473022,M.PLANK)
  a.box(0,1.563,.083,9.188,.842,.111,0x9c562e,M.BRICK)
  a.box(0,3.453,.187,9.472,.051,.489,0xbd8936,M.STUCCO)
  a.box(0,3.407,.271,9.21,.046,.069,0xffdaa1,M.GLOW)
  if(l){
   sign(a,.386,2.697,.108,1.48,1.42,tiger())
   for(let i=0;i<11;i++){
    const u=(i-5)*.981
    if(abs(u)<1.1)continue
    a.disk(u,2.665,.061,.318,.318,[ink,paper,0xff6954,0xc0302a][i%4],M.STONE)
    a.disk(u,2.665,.062,.226,.226,0xffcc71,M.GLOW)
   }
  }
 }
 counter(q.sub(.154,-8.755),5.64,1.203,.887,0x3a4b6c,0xffedd9)
 q.box(0,2.622,-11.913,7.787,2.727,.311,0xf2d88a,M.GLOW)
 for(let i=-4;i<=4;i++)q.box(i*.864,2.627,-11.65,.054,3.385,.217,0xb57b40,M.PLANK)
 for(let j=0;j<4;j++)q.box(0,1.563+j*.682,-11.639,7.682,.055,.285,0x55351e,M.PLANK)
 if(!l)return
 tablet(q,-.66,-8.543,1.212,l)
 if(l===2)for(let k=0;k<22;k++){
  let x=(k-10.5)*.313,y=1.607+k%3*.683
  q.pole(x,-11.58,y,.308,.082,[ink,paper,0xad3e24][k%3],M.STONE)
  q.pole(x,-11.58,y+.301,.127,.063,iron,M.STONE,.041)
 }
 noodleSeats(q.b,(v,i,s)=>{
  v.box(0,.742,0,.941,.058,.69,0x95663d,M.PLANK)
  v.pole(0,0,.022,.712,.051,iron,M.METAL)
  v.pole(0,0,.002,.037,.312,0x473f35,M.METAL)
  if(l<2)return
  for(let d of [-1,1]){
   v.pole(-.016,d*.168,.773,.121,.069,0xeae0cc,M.STONE,.136,9)
   v.pole(-.016,d*.168,.892,.004,.128,0xdd822d,M.STONE,.129,9)
   v.pole(.269*d,d*.187,.775,.13,.046,silver,M.METAL)
   for(let j of [0,1])v.beam([-.121,.897,d*(.127+j*.017)],[.104,.926,d*(.164+j*.017)],.01,.009,0x683a27,M.PLANK)
  }
 },v=>chair(v,l,0x5f432a,0x4e331e))
}
function miishien(f,l){
 let c=15.275
 for(let [x,w] of [[11.16,.18],[15.4125,.355],[19.35,.26]]){
  f.box(x,2.825,-.245,w,5.65,.49,butter,M.STUCCO)
  f.box(x,1.52,-.213,w+.031,2.728,.551,0x29355f,M.BRICK)
  if(l)f.box(x,2.925,-.085,w+.044,.065,.311,indigo,M.METAL)
 }
 hall(f.sub(c,0),l)
 for(let [x,w] of [[13.2425,3.985],[17.405,3.63]]){
  const q=segmental(f,x,w,4.557,.405,5.632,.49,butter,indigo,l)
  glazing(q,0,w,3.096,4.944,3,indigo,l,0,0,.103,.61)
  q.box(0,3.088,.005,w,.151,.291,indigo,M.METAL)
  if(x<15){
   entry(q,0,0,1.978,3.012,indigo,l,326,true,2.523)
   for(let s of [-1,1])glazing(q,s*1.49,1.0,.16,3.012,1,indigo,l)
  }else glazing(q,0,w,.16,3.012,4,indigo,l,0,0,.062)
  shade(f,x,3.195,w+.097,-.024,1.479,indigo,l,'','Sans',0,.207,.087)
  if(l===2)for(let d of [-1,1]){
   f.beam([x+d*w*.436,3.19,.042],[x+d*w*.436,2.851,1.46],.036,.038,indigo,M.METAL)
   f.box(x+d*w*.438,2.954,.671,.035,.045,1.472,indigo,M.METAL)
  }
 }
 let u=f.sub(15.08,0)
 if(l){
  u.box(0,5.328,.032,6.966,.049,.092,tint(butter,.764),M.METAL)
  for(let [x,y,w,h,t,font,weight] of [[-1.929,5.368,3.081,.474,'575  MIISHIEN','Sans',870],[-1.68,5.055,2.182,.187,'N O O D L E','Sans',800],[1.949,5.333,3.106,.496,'正宗云南过桥米线','Heiti TC',400]]){
   for(let s of [0,1])sign(u,x+.031-s*.031,y-.036+s*.036,.119+s*.022,w,h,t,s?0xfcf4e7:ink,font,weight,4,!!s,true)
  }
  u.disk(0,5.734,.133,.485,.536,0xfff9e9,M.STONE)
  sign(u,0,5.732,.158,1.04,1.21,tiger())
  let v=f.sub(12.018,-.553)
  v.disk(0,2.168,.005,.419,.255,ink,M.LIT,25)
  v.disk(0,2.168,.006,.383,.223,0x2b2822)
  sign(v,0,2.167,.007,.621,.208,'OPEN',0xff5c42,'Sans',790,3,true)
  if(l===2){
   for(let x of [11.187,15.401,19.325]){
    f.box(x,2.269,.098,.118,.243,.159,iron,M.METAL)
    f.box(x,2.278,.187,.096,.176,.033,0xf9cf87,M.GLOW)
    f.box(x,2.432,.161,.162,.045,.149,ink,M.METAL)
   }
   f.box(15.403,1.541,.075,.217,.365,.042,0x414661,M.METAL)
   f.box(15.403,1.536,.099,.175,.244,.015,0x66616a,M.GLASS)
  }
 }else sign(u,0,5.352,.15,5.89,.546,'575    MIISHIEN',paper,'Sans',770,4,true)
}
export function yunnan(b,rec,l){
 const f=base(b)
 rear(b,rec,l,0xaea091,M.STUCCO)
 diamonds(f,l)
 highGrid(f,l)
 tea(f,l)
 miishien(f,l)
}
