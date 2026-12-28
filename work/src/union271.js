// Local Union 271. Projecting band, five steel sashes, the round plaques
// and the glazed leaves are based on the City's 2024 historic evaluation.
// The raised skylights and the service run follow sections of the 3DEP scan.
import {M,pi,TAU,sin,cos,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {tables,unoccupied,available,pendants271} from './unionTables.js'
import {pic,textFit,sign} from './atlas.js'
import {silver,iron,bronze,paper} from './millwork.js'
import {tablet} from './display.js'
import {pass} from './unionPass.js'
import {backBar,monitor} from './unionBar.js'
import {painted,chair,slab,cruet,linenRoll,filaments,marquee,trough,wallGarden,sconce,corbel,track} from './unionCraft.js'
import {bush} from './garden.js'

const X=134.93,Z=-11.43,W=7.62,H=7.935,D=30.464,F=.162
const enamel=0x537284,teal=0x7ea2a0,slate=0x394e61,turquoise=0xbad2d0
const stucco=0xf7f5eb,fawn=0xe6e1d8,oak=0x9e6034,maple=0xba8352,walnut=0x67442d,coffee=0x48372f
const brass=0xc49e5d,brushed=0x896340,coal=0x27252a,alabaster=0xfff1d8,glow=0xffbc57
const life=0xbd3c29,ash=0x8f857b,green=0x39503c,source=0xffdda6
const frame=(b,y=0)=>new Frame(b,X,Z,0,y)
export const in271=(x,z)=>Math.abs(x-X)<W*.5&&z<=Z&&z>Z-17.97
const floral=()=>pic('271 relief',142,142,(c,w,h)=>{
 c.save();c.translate(w*.5,h*.5)
 function disk(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
 }
 disk(0,0,70,'#415d6c');disk(0,0,66,'#96b6c3');disk(0,0,62,'#5f798a')
 for(let a=0;a<4;a++){
  c.save();c.rotate(a*pi/2)
  disk(0,34,26,'#b2bfcc');disk(0,33,24,'#3c586f');disk(0,35,21,'#7193a4')
  disk(0,34,7,'#466479');disk(0,34,5,'#95a9b6')
  for(let b=0;b<5;b++){
   let v=b*TAU/5
   disk(12*sin(v),36+12*cos(v),5.5,'#466479')
   disk(12*sin(v),34+12*cos(v),4.7,'#95afbc')
  }
  c.rotate(pi/4)
  for(let d of [-1,1]){
   c.fillStyle='#50677a';c.beginPath();c.moveTo(d*3,18);c.lineTo(d*14,57);c.lineTo(-d*2,59);c.fill()
   c.fillStyle='#99b6c3';c.beginPath();c.moveTo(0,22);c.lineTo(8*d,54);c.lineTo(0,50);c.fill()
  }
  c.restore()
 }
 disk(0,0,12,'#4a6874');disk(0,0,9,'#9eb7c6');disk(0,0,5,'#5e8597')
 c.restore()
})
const stamp=()=>pic('271 window',136,136,(g,w,h)=>{
 g.strokeStyle='#fff';g.lineWidth=3
 for(let r of [60,64,48]){
  g.beginPath();g.arc(68,68,r,0,TAU);g.stroke()
 }
 textFit(g,'LOCAL',68,33,56,13,'Narrow',700,'#fff',11)
 textFit(g,'271',68,68,93,49,'Narrow',638,'#fff',3)
 textFit(g,'UNION',68,103,59,13,'Narrow',700,'#fff',11)
})
const menu=()=>pic('271 host',153,205,(c,w,h)=>{
 let r=rng(271)
 c.fillStyle='#fff6e8';c.fillRect(0,0,w,h)
 textFit(c,'LOCAL UNION 271',76,17,126,14,'Narrow',830,'#352624',6)
 for(let j=0;j<4;j++){
  let x=39+j%2*73,y=38+79*(j>>1)
  textFit(c,['TO SHARE','GARDEN','FARM','DRINKS'][j],x,y,61,9,'Sans',652,'#6d392d')
  for(let i=0;i<8;i++){
   c.fillStyle=i%2?'#a39685':'#453c37'
   c.fillRect(x-28,y+8+i*8.23,r.b(31,47),1.29)
   c.fillRect(x+21,y+8+i*8.23,6.1,1.29)
   c.fillStyle='#908678';c.fillRect(x-28,y+11+i*8.23,r.b(28,37),.96)
  }
 }
})
function blueband(b,q,l){
 q.box(0,6.874,-.159,W,2.051,.307,stucco,M.STUCCO)
 q.box(0,7.874,-.071,W+.077,.16,.278,enamel,M.STONE)
 q.box(0,7.749,.019,W,.046,.164,slate,M.STONE)
 q.box(0,7.683,-.033,W,.104,.207,enamel,M.STONE)
 // Each ceramic tile wraps the bevel and ends in a downward point.
 const n=28,span=W/n
 for(let j=0;j<n;j++){
  let x=(j+.5)*span-W/2
  const l=tint(enamel,j%3?1:.947)
  q.box(x,7.581,.031,span-.007,.159,.114,l,M.STONE)
  b.tri(q.p(x,7.398,.089),q.p(x+span/2-.005,7.51,.089),q.p(x-span/2+.005,7.51,.089),l,M.STONE)
  for(let d of [-1,1])q.beam([x,7.399,.033],[x+d*span*.48,7.492,.033],.027,.144,slate,M.STONE)
 }
 q.box(0,3.44,-.127,W,.746,.299,stucco,M.STUCCO)
 for(let s of [-1,1]){
  let v=q.sub(s*2.609,0)
  v.disk(0,6.741,.048,.453,.454,enamel,M.STONE,32)
  v.disk(0,6.747,.061,.435,.433,slate,M.STONE,32)
  v.front(0,6.749,.07,.856,.856,paper,M.SIGN,floral())
  q.box(3.41*s,4.807,-.142,.801,2.132,.307,stucco,M.STUCCO)
 }
 // Steel casement mullions seen in the 2024 close-up, single opening to
 // the dining room behind, with a blue metal header below each sawtooth.
 for(let i=-2;i<=2;i++){
  let x=i*1.274,r=q.sub(x,-.204),w=.906
  if(i<2)q.box(x+.637,4.825,-.142,.368,2.086,.299,stucco,M.STUCCO)
  q.box(x,3.783,-.129,w+.061,.09,.33,fawn,M.STONE)
  q.box(x,5.733,-.145,w,.251,.141,slate,M.METAL)
  r.front(0,4.729,0,w,1.882,0x81ff00,78)
  for(let j=0;j<=3;j++)r.box(w*(j/3-.5),4.713,.027,j%3?.022:.045,1.842,.067,iron,M.METAL)
  for(let j=0;j<=6;j++)r.box(0,3.837+.297*j,.023,w,j%6?.019:.052,.079,iron,M.METAL)
  if(!l)continue
  for(let j=0;j<6;j++){
   const h=w/12,u=x+(j-2.5)*h*2
   let A=q.p(u,5.724,.043),L=q.p(u-h,5.865,.043),R=q.p(u+h,5.865,.043),P=q.p(u,5.724,-.128)
   b.tri(A,R,L,stucco,M.STUCCO)
   b.tri(A,P,R,fawn,M.STUCCO)
   b.tri(A,L,P,stucco,M.STUCCO)
  }
 }
 q.box(0,3.156,-.031,W-.417,.251,.385,walnut,M.PLANK)
 q.box(0,3.324,.058,W-.403,.119,.403,coal,M.METAL)
}


function panel(q,w,l,central=false){
 // A folded leaf, kept entirely behind its own brass pivot.
 q.front(0,1.556,0,w-.086,2.661,0x63ff00,78)
 for(let d of [-1,1]){
  q.box((w/2-.052)*d,1.487,0,.103,2.926,.073,teal,M.PLANK)
  q.box(0,d>0?2.907:.11,0,w,.195,.089,teal,M.PLANK)
 }
 if(!l)return
 for(let d of [-1,1]){
  q.box(d*(w/2-.101),1.533,0,.021,2.61,.089,turquoise,M.PLANK)
  for(let y of [.28,1.486,2.675])q.pole(d*w/2,0,y,.113,.016,brushed,M.CHROME)
 }
 if(central){
  sign(q,0,1.59,.047,.519,.519,stamp(),paper)
  for(let d of [-1,1])for(let j=0;j<2;j++){
   let y=1.064+j*.178
   q.pipe([-.617,y,.036*d],[-.43,y,.134*d],.024,brass,M.CHROME)
   q.pipe([-.427,y,.134*d],[.314,y,.134*d],.027,brass,M.CHROME)
   q.pipe([.311,y,.134*d],[.429,y,.038*d],.024,brass,M.CHROME)
  }
 }
}
function frontage(q,l){
 // Three openings to the air, four accordion panes to each side of
 // the central door. This is the lunch arrangement with the door open.
 for(let d of [-1,1]){
  q.box(d*3.527,1.491,-.172,.612,3.387,.356,stucco,M.STUCCO)
  q.box(d*3.231,1.483,-.067,.132,3.117,.132,teal,M.PLANK)
  q.box(d*.782,1.49,-.07,.119,3.04,.196,teal,M.PLANK)
  q.box(d*3.529,1.409,.092,.49,.822,.158,walnut,M.PLANK)
  q.box(d*3.529,1.401,.172,.444,.769,.017,bronze,M.METAL)
  q.front(d*3.529,1.402,.191,.392,.693,paper,M.SIGN,menu())
  q.box(d*3.529,1.809,.15,.528,.058,.267,oak,M.PLANK)
  q.box(d*3.529,1.774,.209,.408,.018,.067,glow,M.GLOW)
  for(let j=0;j<4;j++){
   let x=d*(3.102-.106*j)
   panel(q.sub(x,-.303,pi*.5+(j%2?.053:-.053)),.602,l)
  }
  q.box(d*1.987,2.94,-.088,2.414,.135,.161,teal,M.PLANK)
  q.box(d*1.987,0,-.054,2.414,.017,.124,brushed,M.METAL)
 }
 panel(q.sub(.737,-.792,pi*.5),1.457,l,true)
 q.box(0,2.941,-.079,1.583,.152,.203,teal,M.PLANK)
 q.box(0,3.057,.319,6.876,.168,.677,coal,M.FABRIC)
 q.box(0,2.987,.689,6.934,.077,.071,iron,M.METAL)
 if(l){
  for(let i=-2;i<=2;i++){
   const t=q.sub(i*1.311,0)
   t.pipe([0,3.013,0],[0,2.961,.701],.022,iron,M.METAL)
   t.box(0,2.867,.391,.642,.061,.132,bronze,M.METAL)
   t.box(0,2.833,.373,.563,.016,.082,glow,M.GLOW)
  }
  const blade=q.sub(-3.605,.619)
  blade.pipe([0,2.979,-.62],[0,2.979,.653],.027,iron,M.METAL)
  for(let d of [-1,1]){
   blade.pole(0,d*.362,2.743,.233,.014,iron,M.METAL)
   let u=blade.sub(.058*d,0,-pi/2*d)
   u.front(0,2.601,.017,.998,.344,0x634631,M.MAPLE)
   sign(u,0,2.623,.028,.963,.189,'LOCAL UNION',paper,'Narrow',660,8)
   sign(u,0,2.486,.028,.275,.074,'2 7 1',alabaster,'Sans',622)
   u.box(0,2.571,-.043,1.07,.411,.103,walnut,M.PLANK)
  }
  sign(q,0,2.942,.038,.366,.1,'271',paper,'Sans',650,9)
 }
}


function fan(q,z,l){
 const f=q.sub(0,z)
 f.pole(0,0,4.071,1.963,.026,coal,M.METAL)
 f.pole(0,0,4.01,.241,.174,iron,M.METAL,.111,13)
 f.pole(0,0,3.938,.102,.114,bronze,M.METAL,.177,14)
 for(let j=0;j<5;j++){
  const r=f.sub(0,0,j*TAU/5)
  const idx=q.b.vi
  r.box(.629,4.076,0,.8,.039,.163,coffee,M.PLANK)
  r.box(.232,4.072,0,.19,.028,.082,iron,M.METAL)
  for(let i=idx;i<q.b.vi;i++){
   q.b.v[i*5+3]=8192+f.x
   q.b.v[i*5+4]=8192+f.z
  }
 }
 if(l){
  f.pole(0,0,5.966,.063,.127,stucco,M.METAL,.15)
  f.pole(0,0,4.02,.051,.185,brushed,M.METAL)
 }
}
function rib(q,z,l){
 let v=q.sub(0,z)
 const curve=x=>5.26-.0446*x*x
 // Swept arc of the truss, with a matching plaster return on both faces.
 for(let j=-8;j<8;j++){
  let x=3.598*j/8,u=x+3.598/8
  let y=curve(x),h=curve(u)
  v.beam([x,y,0],[u,h,0],.094,.267,fawn,M.STUCCO)
  for(let d of [-1,1]){
   let f=v.sub(0,.103*d,d===1?0:pi)
   f.b.quad(f.p(x,y,0),f.p(u,h,0),f.p(u,6.037,0),f.p(x,6.037,0),stucco,M.STUCCO)
  }
 }
 for(let d of [-1,1]){
  corbel(v.sub(3.544*d,0,d*pi/2),l)
 }
}
function rooflight(q,z,l){
 const f=q.sub(0,z),d=1.146,w=1.734
 for(let s of [-1,1]){
  f.box(s*(w+.094),6.292,0,.202,.787,2*d+.279,fawn,M.STUCCO)
  f.box(0,6.292,s*(d+.078),2*w+.331,.787,.179,fawn,M.STUCCO)
  f.box(s*w,6.725,0,.082,.104,2*d+.093,iron,M.METAL)
  f.box(0,6.726,s*d,w*2,.099,.096,bronze,M.METAL)
  for(let i=-2;i<=2;i++){
   let a=[i*w/2,6.741,s*d],u=[i*w/2,7.178,0]
   f.beam(a,u,.052,.053,iron,M.METAL)
  }
  for(let k=0;k<3;k++)f.box(0,6.741+.437*k/3,s*d*(1-k/3),2*w,.037,.043,silver,M.METAL)
  let a=f.p(-w,6.726,d*s),b=f.p(w,6.726,d*s),c=f.p(w,7.16,0),e=f.p(-w,7.16,0)
  if(s>0)f.b.quad(a,b,c,e,0x6bff15,78)
  else f.b.quad(b,a,e,c,0x6bff15,78)
  f.b.tri(f.p(w*s,6.702,d*s),f.p(w*s,6.702,-d*s),f.p(w*s,7.191,0),silver,M.METAL)
 }
 f.box(0,7.185,0,w*2+.11,.061,.071,silver,M.METAL)
 f.box(0,5.895,0,w*2,.072,.064,bronze,M.METAL)
 for(let i=-2;i<=2;i++)f.box(w*i/2,5.904,0,.038,.064,2*d,bronze,M.METAL)
}
function envelope(b,l){
 const f=frame(b)
 f.box(0,F-.081,-D/2,W,F,D,0xa8815a,M.MAPLE)
 // High, smooth white walls over a pale brick dado.
 for(let s of [-1,1]){
  f.box(s*3.687,3.291,-D/2-.077,.238,6.527,D-.154,fawn,M.STUCCO)
  f.box(s*3.664,2.814,-9.144,.261,5.364,17.968,0xf7f6ef,painted)
  f.box(s*3.53,4.534,-9.108,.166,.113,17.991,stucco,M.STUCCO)
  f.box(s*3.521,.267,-9.122,.086,.178,17.713,walnut,M.PLANK)
  f.box(s*3.686,6.569,-D/2,.263,.138,D,ash,M.STONE)
  f.box(s*3.566,7.062,-.68,.089,1.611,1.268,stucco,M.STUCCO)
 }
 let tail=-.129
 for(let nz of [-9.782,-18.9]){
  f.box(0,6.102,(tail+nz+1.146)/2,W-.096,.309,tail-nz-1.146,stucco,M.STUCCO)
  for(let s of [-1,1])f.box(s*2.76,6.102,nz,2.047,.309,2.31,stucco,M.STUCCO)
  rooflight(f,nz,l)
  tail=nz-1.146
 }
 f.box(0,6.102,(tail-D)/2,W-.016,.309,tail+D,stucco,M.STUCCO)
 f.box(0,6.796,-.671,W-.103,1.489,.137,fawn,M.STUCCO)
 f.box(0,3.142,-22.072,W-.235,5.874,.233,stucco,M.STUCCO)
 if(l){
  for(let z of [-.484,-4.436,-8.029,-11.817,-15.691,-20.604])rib(f,z,l)
  for(let z of [-2.284,-6.329,-13.743,-17.214])fan(f,z,l)
  for(let z of [-2.284,-6.329,-9.782,-13.743,-17.214])track(f.sub(0,z),l)
  for(let s of [-1,1])for(let k=0;k<5;k++){
   let y=5.88,z=-2.107-k*3.841
   f.pole(2.711*s,z,y,.103,.167,iron,M.METAL,.177,8)
   f.pole(2.711*s,z,y-.004,.006,.122,alabaster,M.GLOW)
  }
 }
 for(let [x,z,h]of [[2.152,-24.233,.951],[-1.109,-26.315,1.209],[1.012,-27.194,.851]]){
  f.box(x,6.242+h/2,z,1.468,h,1.617,0x9b9489,M.METAL)
  f.box(x,6.255+h,z,1.523,.091,1.683,silver,M.METAL)
  f.pole(x,z,6.306+h,.092,.413,iron,M.METAL)
 }
}


const board=()=>pic('Local Union easel',212,328,(g,w,h)=>{
 g.fillStyle='#262628';g.fillRect(0,0,w,h)
 const type=(text,y,size,ink='#f3e4bf',width=178)=>textFit(g,text,106,y,width,size,'Serif',639,ink)
 type('LOCAL UNION',27,23)
 type('2   7   1',58,17,'#e19861',78)
 for(let i=0;i<3;i++){
  let y=77+84*i
  g.strokeStyle='#b8d8cb';g.lineWidth=2;g.beginPath();g.moveTo(16,y);g.lineTo(196,y);g.stroke()
  type(['BRUNCH','COCKTAILS','DINNER'][i],y+24,23,'#f7ebd9')
  type(['Benedicts & scrambles','Bay Area spirits','From the farm'][i],y+56,16,'#a4caae')
 }
})
function spritz(f,x,z,y,k){
 f.pole(x,z,y,.014,.043,silver,M.CHROME,.037)
 f.pole(x,z,y+.014,.086,.007,silver,M.CHROME)
 f.pole(x,z,y+.094,.069,.03,k%3===0?0xa23418:k%3===1?0xdc8b29:0xe0bb6c,M.METAL,.051)
 f.pole(x,z,y+.163,.046,.051,silver,M.CHROME,.055)
 f.pipe([x-.034,y+.172,z],[x-.039,y+.23,z-.022],.013,0xe8b745,M.MATTE,.023,5)
}
function bottle(f,x,y,z,R,l,k){
 const c=R.pick([0x59611f,0x9e6028,0x788056,0x922c15,0xa68027,0x283f24,0x58211a,0x523d2c])
 let r=R.b(.032,.055),h=R.b(.142,.217)
 f.pole(x,z,y,h,r,c,M.METAL,r,7)
 f.pole(x,z,y+h,r*.89,r,c,M.METAL,.016,7)
 f.pole(x,z,y+h+r*.89,.059,.016,c,M.METAL,.018,7)
 if(!l)return
 f.pole(x,z,y+.038,h*.51,r+.0015,k%7===0?life:k%11===0?teal:k%4===0?coal:fawn,M.STONE,r+.0015,7)
 if(l===2&&k%3===0)f.pole(x,z,y+h+r*.89+.043,.04,.019,k%2?bronze:brass,M.METAL,.019,7)
}
function bar(f,l){
 const q=f.sub(2.105,-8.881,pi/2)
 q.box(0,.526,.272,10.558,1.047,.594,coffee,M.PLANK)
 q.box(0,1.042,.311,10.757,.11,.914,coal,M.LIMESTONE)
 q.box(0,.98,.703,10.581,.051,.107,brushed,M.METAL)
 q.pipe([-5.19,.184,.761],[5.22,.184,.761],.028,brass,M.CHROME)
 q.box(0,.412,-1.245,10.746,.822,.472,walnut,M.PLANK)
 q.box(0,.851,-1.081,10.796,.068,.691,bronze,M.STONE)
 if(l)for(let i=0;i<23;i++){
  let x=(i-11)*.447
  q.box(x,.55,.571,.058,.824,.027,oak,M.PLANK)
  if(i%2===0)q.pipe([x,.201,.576],[x,.18,.766],.015,brushed,M.CHROME)
 }
 backBar(q,l)
 for(let j=0;j<12;j++){
  let p=q.sub(j*.872-4.769,1.112)
  p.pole(0,0,.019,.563,.036,iron,M.METAL)
  p.pole(0,0,0,.068,.207,iron,M.METAL,.131)
  p.pole(0,0,.619,.087,.189,coal,M.FABRIC,.211,11)
  p.pole(0,0,.571,.048,.178,walnut,M.METAL)
  if(!l)continue
  p.pole(0,0,.249,.019,.153,brushed,M.METAL)
  if(j%3===2)q.box(j*.872-4.769,1.113,.551,.231,.011,.31,fawn,M.FABRIC)
  else spritz(q,j*.872-4.769,.522,1.102,j)
 }
 for(let i of [-4.618,-.534,2.812]){
  let p=q.sub(i,-.751)
  p.pipe([0,.878,0],[0,1.463,0],.036,silver,M.CHROME)
  p.pipe([-.389,1.459,0],[.389,1.459,0],.052,silver,M.CHROME)
  for(let j=-2;j<=2;j++){
   p.pipe([j*.156,1.451,0],[j*.156,1.451,.157],.021,brass,M.CHROME)
   p.pole(j*.156,.149,1.447,.212,.017,j%3?walnut:alabaster,M.PLANK,.033)
  }
 }
 const R=rng(3814)
 for(let j=0;j<17;j++){
  let p=q.sub(-4.795+.499*j,.096)
  if(!(j%4)){
   p.pole(0,0,1.107,.108,.103,silver,M.METAL,.129)
   if(l)for(let k=0;k<12;k++)p.ball(R.b(-.083,.083),R.b(1.212,1.263),R.b(-.071,.079),.033,k%2?0xe59422:0xc9be48,M.MATTE,.031,.039,5)
  }
  else if(j%4===1)for(let k=0;k<3;k++)bottle(p,-.126+k*.126,1.098,0,R,l,k)
  else p.pole(0,0,1.108,.201,.064,bronze,M.METAL,.096)
 }
 tablet(f,1.794,-3.931,1.109,l)
}


export function unionGuests(sit,bartend){
 tables(null,null,(p,j,s,d)=>{
  if(unoccupied(j,s,d))return
  sit(p,(j*7+3*s+d+19)%16+20,(j+s+2*d+9)%3!==1)
 })
 const f=frame(null,F)
 for(let j of [0,1,4,5,6,9,10]){
  sit(f.sub(.993,j*.872-13.65,-pi/2+(j%3-.5)*.108,.249),20+(j*3+3)%16)
 }
 for(let [x,z,a,n]of [[2.603,-5.327,2.912,31],[2.668,-10.078,3.372,27],[2.619,-13.314,3.112,25],[.305,-18.431,1.87,47]]){
  bartend(f,x,z,a,n)
 }
}
function meal(v,j,l){
 slab(v,j,l)
 for(let d of [-1,1]){
  let t=v.sub(0,d*.315)
  t.pole(0,0,0,.029,.205,iron,M.METAL)
  t.pole(0,0,.026,.679,.038,iron,M.METAL)
  if(!l)continue
  for(let s of [-1,1]){
   if(available(j,s,d))continue
   let p=t.sub(s*.225,0,s*pi/2,.788)
   if(unoccupied(j,s,d)){
    // Leave the paper band on the linen until the guest arrives.
    linenRoll(p,l)
    continue
   }
   p.pole(0,0,0,.013,.121,paper,M.STONE,.13,11)
   p.box(.141,.006,.015,.017,.014,.182,silver,M.CHROME)
   p.box(-.143,.006,.016,.014,.013,.179,silver,M.CHROME)
   if((j+s*d)%2)p.box(-.031,.029,.014,.179,.029,.103,alabaster,M.FABRIC)
   else if(j%3===2){
    p.pole(0,0,.011,.063,.067,paper,M.STONE,.106,10)
    p.pole(0,0,.072,.009,.099,0xe48922,M.MATTE)
    for(let i=0;i<4;i++)p.ball(.059*cos(i),.081,.051*sin(i),.017,green,M.MATTE,.01,.023,4)
   }else{
    p.pole(0,0,.013,.045,.09,0x944a16,M.MATTE)
    p.pole(0,0,.058,.017,.099,0xb3c54c,M.MATTE)
    p.pole(0,0,.075,.009,.097,life,M.MATTE)
    p.pole(0,0,.084,.019,.094,0xb57721,M.MATTE)
    p.ball(0,.095,0,.092,0xdba953,M.MATTE,.047,.094,8)
   }
   spritz(p,.125,.163,.005,j)
  }
 }
 cruet(v,j,l)
}
function dining(q,l){
 if(l){
  tables(q.b,(p,j)=>meal(p,j,l),(p,j)=>chair(p,l,j))
  bar(q,l)
 }
 const R=rng(735)
 const left=d=>q.sub(-3.503,-d,-pi/2),right=d=>q.sub(3.503,-d,pi/2)
 // Looking back towards University, plants step up on the left and a
 // wood lintel runs the full width under the five clerestory windows.
 wallGarden(right(1.851),l,R)
 marquee(right(1.714).sub(0,.082,0,3.558),'EAT')
 for(let d of [2.011,4.481])wallGarden(left(d),l,R)
 for(let d of [3.237,5.785,8.745,11.793,14.641,16.941])sconce(left(d).sub(0,.087,0,2.035),l)
 for(let d of [7.251,10.269]){
  const f=left(d)
  f.box(0,2.101,.012,2.271,1.783,.119,oak,M.MAPLE)
  f.front(0,2.115,.079,2.061,1.571,0x98918b,M.CHROME)
  f.box(0,1.221,.067,2.314,.083,.192,walnut,M.PLANK)
  for(let s of [-1,1]){
   f.box(1.092*s,2.102,.079,.027,1.752,.026,maple,M.MAPLE)
   f.box(0,2.11+s*.829,.079,2.217,.04,.027,maple,M.MAPLE)
  }
  if(l)trough(f.sub(d>8?.856:-.881,.047,0,2.971),.539,l,R,9)
 }
 for(let d of [13.173,15.766]){
  const f=left(d)
  f.box(0,2.408,.04,2.31,1.592,.169,walnut,M.MAPLE)
  monitor(f,0,2.393,.212,2.051,l)
  f.box(0,1.67,.151,2.411,.067,.314,oak,M.MAPLE)
  if(l===2){
   f.box(0,3.339,.081,2.392,.077,.194,oak,M.MAPLE)
   for(let j=0;j<7;j++)bottle(f,(j-3)*.258,3.379,.096,R,1,j)
  }
 }
 const entry=q.sub(0,-.599,pi)
 for(let i=0;i<4;i++)entry.box(0,3.092+i*.123,.009,7.104,.123,.192,i%2?oak:walnut,M.MAPLE)
 for(let x of [-2,0,2])trough(entry.sub(x,.093,0,3.576),1.066,l,R,6)
 for(let x of [-2.7,-1.176])for(let d of pendants271){
  filaments(q.sub(x,-d),l,R)
 }
 pass(q,l)
 let p=q.sub(2.921,-1.429)
 p.box(0,.507,0,.893,1.007,.589,coffee,M.PLANK)
 p.box(0,1.033,0,.961,.058,.657,maple,M.MAPLE)
 tablet(p,.171,0,1.061,l)
 p.front(0,.581,.303,.538,.755,paper,M.SIGN,board())
 p.pole(-.291,0,1.062,.169,.097,teal,M.STONE,.129)
 if(l)bush(p,-.291,1.328,0,.161,.149,green,R,1)
}


function lane(q,l){
 const f=q.sub(0,-D,pi)
 f.box(0,3.171,-.123,W,6.333,.234,fawn,M.BRICK)
 f.box(0,6.394,-.061,W,.149,.226,stucco,M.STONE)
 for(let x of [-3.159,-2.158,.027,2.466]){
  let p=f.sub(x,.008),w=x<-1?.694:1.951
  p.box(0,4.533,.017,w,2.066,.188,bronze,M.METAL)
  p.front(0,4.531,.119,w-.131,1.956,0x677574,M.GLASS)
  if(!l)continue
  for(let i=1;i<7;i++){
   p.box(0,3.548+.28*i,.136,w,.027,.056,iron,M.METAL)
   p.box((i/7-.5)*w,4.531,.141,.026,1.984,.05,iron,M.METAL)
  }
  p.box(0,3.479,.083,w+.114,.11,.26,stucco,M.STONE)
 }
 f.box(1.531,1.262,.053,1.253,2.369,.164,iron,M.METAL)
 f.box(1.562,1.228,.116,1.089,2.239,.083,walnut,M.PLANK)
 f.box(1.361,1.131,.171,.109,.038,.094,brushed,M.METAL)
 f.box(1.746,2.574,.511,2.166,.109,1.319,stucco,M.STONE)
 f.box(1.16,3.729,.21,.391,.532,.271,iron,M.METAL)
 f.front(1.16,3.688,.354,.303,.269,glow,M.GLOW)
 if(!l)return
 f.pole(-1.393,.143,.176,6.518,.063,silver,M.METAL)
 f.box(-1.746,2.221,.181,.582,.821,.314,tint(stucco,.893),M.METAL)
 f.box(-.275,2.107,.174,.874,1.132,.423,iron,M.METAL)
 for(let j=-3;j<=3;j++)f.beam([-.27+j*.105,1.541,.415],[-.314+j*.105,2.664,.199],.034,.056,silver,M.METAL)
 for(let i=0;i<2;i++){
  let p=f.sub(2.512+i*.482,.517)
  p.pole(0,0,.147,.609,.215,silver,M.CHROME,.22,11)
  for(let y of [.183,.282,.517,.729])p.pole(0,0,y,.033,.237,bronze,M.CHROME)
  p.pole(0,0,.399,.095,.233,life,M.METAL)
 }
 for(let d of [-1,1]){
  let p=f.sub(3.202*d,.101)
  p.pole(0,0,.141,6.121,.031,bronze,M.METAL)
  p.pipe([0,2.712,0],[-3.212*d,2.871,.056],.024,iron,M.METAL)
 }
}
export function unionWalls(g){
 const q=frame(null)
 g.rect(q,0,-23.847,W,13.258,.063)
 for(let d of [-1,1]){
  g.rect(q,3.622*d,-9.211,.567,18.39,.084)
  g.rect(q,d*3.235,-.228,1.046,.847,.047)
 }
 g.rect(q,.774,-.778,.158,1.493,.063)
 g.rect(q,-.783,0,.146,.167,.054)
 g.rect(q,2.911,-1.465,.987,.716,.073)
 g.rect(q,2.286,-8.927,3.09,10.821,.042)
 g.rect(q,3.33,-2.247,.277,2.673,.046)
 tables(null,p=>g.rect(p,0,0,1.688,1.302,.052))
 // Skip the narrow service gaps by the walls.
 g.rect(q,-3.253,-8.904,.548,14.886,.078)
}
export function union271(b,r,l){
 const f=frame(b),q=frame(b,F)
 envelope(b,l)
 blueband(b,f,l)
 frontage(q,l)
 dining(q,l)
 lane(f,l)
}
