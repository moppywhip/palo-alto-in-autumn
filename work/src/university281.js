// 281 University Avenue, the 75 by 100 foot lot at Bryant. The old
// Restoration Hardware plan fixes the recessed entrance and eight columns.
// Shelves and displays are an interpretation of the current retail use.
import {M,pi,tint} from './palette.js'
import {Frame} from './mesh.js'
import {shell,course,iron,silver,paper,bronze} from './millwork.js'
import {pic,textFit,sign} from './atlas.js'
import {counter,tablet} from './display.js'
import {stock} from './mercantile.js'
const enamel=0x282627
const X=150.17,Z=-11.43,D=30.466,W=22.86,B=.162,T=4.501,H=6.343
const stucco=0xe4dcca,sand=0xc1b69e,cream=0xf0e9dc,white=0xfff9eb
const rose=0xd82433,walnut=0x654332
const post=3.688,wing=4.817,lip=2.304,leaf=1.032,inner=24.852
const shop=(b,y=0)=>new Frame(b,X,Z,0,y)
export const in281=(x,z)=>x>138.74&&x<161.6&&z<=Z&&z>Z-inner
const sideLights=[[.777,2.41],[9.583,11.716],[15.078,17.24],[20.581,22.761]]
const rows=[5.924,11.474,17.024,22.425]
const bays=[7.871,13.401,18.908,24.419]
const clear=(k=.23)=>(Math.round(k*255)<<16)|0xff00
function layout(b,column,display,till){
 const f=shop(b,B)
 let n=0
 for(let d of [-1,1]){
  for(let z of bays)column(f.sub(d*post,-z))
  for(let j=0;j<4;j++){
   const z=-rows[j]
   for(let x of [1.29,post,6.188,8.719]){
    if(d>0&&j<2&&x>6)continue
    if(j===3&&x===1.29)continue
    const w=x===post?3.28:j===3?2.971:3.616
    display(f.sub(d*x,z,pi/2),w,.865,n++)
   }
  }
  // Broad table ends in each of the two low display windows.
  for(let x of [6.726,9.443])display(f.sub(d*x,-1.019),2.105,1.029,n++,1)
  for(let j=0;j<5;j++){
   if(d>0&&j===1)continue
   display(f.sub(d*10.894,-4.997-j*4.224,d*pi/2),3.839,.533,n++,2)
  }
  display(f.sub(d*1.571,-24.288),2.847,.541,n++,2)
  display(f.sub(d*7.756,-24.291),5.941,.541,n++,2)
 }
 till(f.sub(8.216,-8.613,pi/2))
}
export function store281Walls(g){
 const f=shop(null)
 g.rect(f,0,-(D+inner)*.5,W,D-inner,.051)
 g.rect(f,0,-24.542,W-.561,.807,.081)
 for(let d of [-1,1]){
  g.rect(f,d*11.236,-inner/2,.388,inner,.076)
  g.rect(f,d*(W/2+lip)*.5,-.161,W/2-lip,.394,.071)
  g.rect(f,d*lip,-1.259,.218,2.364,.069)
  g.rect(f,d*(lip+leaf)/2,-2.32,lip-leaf,.164,.053)
  g.rect(f,d*leaf,-1.825,.08,1.037,.104)
  g.rect(f,d*11.063,-.405,.87,.846,.073)
  g.rect(f,d*wing,-.214,1.732,.539,.085)
 }
 layout(null,
  q=>g.rect(q,0,0,.414,.414,.031),
  (q,w,d)=>g.rect(q,0,0,w,d,.059),
  q=>g.rect(q,0,0,5.592,1.061,.049))
}
// Keep all aisles and both sides of the register accessible. Angles face
// the shelf being browsed, in the same local coordinates as the fixtures.
export function shoppers281(person){
 const f=shop(null,B)
 for(let [x,z,a,k,pose,s] of [
  [7.116,6.587,.013,29,1],[7.173,7.433,-.179,22,1],[9.362,6.72,pi,27,3],
  [9.446,9.388,pi,24,3],[7.124,9.361,.052,26,1],
  [-6.333,2.686,-1.532,32,0],[-7.045,2.534,-1.174,26,0,.92],
  [5.461,4.682,.021,23,0],[-2.021,4.893,.065,21,0],
  [-7.914,6.944,3.112,31,0],[-2.952,11.197,3.086,30,0],
  [3.024,12.133,.058,34,0],[-4.405,11.178,-.15,21,0,.957],
  [2.471,14.058,.137,27,2],[3.398,14.114,-3.055,25,1],
  [-8.072,16.454,-3.078,28,0],[9.956,17.156,.012,23,0],
  [5.479,17.614,.202,26,0],[-6.924,22.048,.074,20,0],
  [2.126,23.258,-1.539,35,0],[1.444,23.189,-1.66,27,0,.84],
 ])person(f,x,-z,a,pose,k,s||1)
}
function doors(q,l){
 const h=2.717
 q.box(0,B+.013,.032,leaf*2,.026,.262,silver,M.METAL)
 q.box(0,h+.074,.015,2*leaf+.116,.152,.233,enamel,M.METAL)
 for(let s of [-1,1]){
  const b=q.b,x=leaf*s
  q.box(x,(h+B)/2,0,.083,h-B,.211,enamel,M.METAL)
  const k=b.vi
  q.front(x*.5,1.456,0,leaf-.088,2.481,clear(.357),78,[0,0,1,1])
  for(let u of [.061,leaf-.049])q.box(s*u,1.456,0,.078,2.5,.094,enamel,M.METAL)
  q.box(x*.5,.304,0,leaf-.067,.223,.109,enamel,M.METAL)
  q.box(x*.5,h-.088,0,leaf-.067,.116,.104,enamel,M.METAL)
  q.box(x*.5,.258,0,leaf-.131,.128,.113,silver,M.CHROME)
  q.pole(s*.169,.159,.886,.707,.024,iron,M.METAL)
  for(let y of [.934,1.562])q.pipe([s*.169,y,0],[s*.169,y,.166],.022,iron,M.METAL)
  q.box(x*.5,1.074,-.073,.911,.049,.08,bronze,M.METAL)
  const [X,,Z]=q.p(x,0,0)
  for(let i=k;i<b.vi;i++){
   b.v[i*5+3]=-s*(4096+X)
   b.v[i*5+4]=4096+Z
  }
 }
 if(l)sign(q,0,3.218,.073,.716,.215,'281',paper,'Sans',576,7)
}
function windowGrid(q,w,n,l,base=.294,door=false){
 // The old transoms retain a fine two-by-four grid over each glazed bay.
 const y=3.371,t=4.276,dx=w/n
 if(!door){
  q.box(0,base/2+.02,-.153,w,base+.038,.463,stucco,M.STUCCO)
  q.box(0,base,.017,w+.063,.069,.28,sand,M.STONE)
  q.front(0,(base+y)/2,0,w,y-base,clear(.337),78,[0,0,1,1])
 }else{
  doors(q,l)
  q.front(0,3.114,0,w,.566,clear(.301),78,[0,0,1,1])
 }
 q.front(0,(t+y)/2,0,w,t-y,clear(.42),78,[0,0,1,1])
 for(let h of [y,t])q.box(0,h,0,w+.092,.136,.157,enamel,M.METAL)
 q.box(0,(y+t)/2,0,w,.045,.076,enamel,M.METAL)
 for(let j=0;j<=n;j++){
  const a=(j/n-.5)*w
  q.box(a,door?(t+y)/2:(base+t)/2,0,.088,door?t-y:t-base,.154,enamel,M.METAL)
  if(j===n||!l)continue
  for(let i=1;i<4;i++)q.box(a+dx*i/4,(t+y)/2,0,.031,t-y,.057,enamel,M.METAL)
 }
}


function fascia(q,n){
 q.box(n/2,(H+4.241)*.5,-.206,n,H-4.241,.465,stucco,M.STUCCO)
 course(q,n/2,4.376,-.035,n+.213,stucco,[
  [-.041,.098,.102,.881],[.033,.046,.136],[.086,.054,.171],
  [.141,.053,.224,.942],[.234,.128,.244],[.349,.097,.122,.891],
  [1.581,.067,.081,.967],[1.67,.092,.124],[1.738,.059,.165,.922],
  [1.815,.114,.196],[1.891,.056,.235,.947],[1.964,.101,.268]])
}
const lettering=()=>pic('pa281white',326,89,(c,w,h)=>{
 // Print on the till and display plaque
 textFit(c,'MINISO',w/2,h/2,w-8,h-9,'Sans',746,'#fff',6)
})
const bag=()=>pic('pa281bag',125,145,(c,w,h)=>{
 c.fillStyle='#e31937'
 c.beginPath();c.roundRect(5,24,115,116,[7,7,15,15]);c.fill()
 c.lineWidth=7;c.strokeStyle='#e31937'
 c.beginPath();c.arc(62,28,22,pi,2*pi);c.stroke()
 textFit(c,'MINI',63,61,99,32,'Sans',785,'#fff',8)
 textFit(c,'SO',43,103,55,30,'Sans',733,'#fff',7)
 c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=6
 c.beginPath();c.moveTo(84,93);c.lineTo(88,93);c.moveTo(105,93);c.lineTo(108,93)
 c.moveTo(83,106);c.quadraticCurveTo(96,124,109,106);c.stroke()
})
function crest(q,l){
 // Only the bag sign above the central alcove on University. Bryant
 // carries a second one between the tall black transoms.
 q.box(0,5.304,.077,.892,.827,.128,rose,M.METAL)
 sign(q,0,5.452,.154,1.007,1.17,bag(),white,'Sans',632,1,true)
}
function wallLight(q,x,l){
 q.box(x,3.329,.083,.161,.674,.174,iron,M.METAL)
 q.pipe([x,3.54,.099],[x,3.654,.299],.028,bronze,M.METAL)
 q.box(x,3.29,.304,.219,.571,.153,0xffce8a,M.GLOW)
 for(let y of [2.994,3.583])q.box(x,y,.308,.291,.068,.237,iron,M.METAL)
 if(l)for(let s of [-1,1])for(let d of [-1,1])q.box(x+s*.112,3.29,.304+d*.08,.026,.561,.026,iron,M.METAL)
}
function front(q,l){
 fascia(q.sub(-W/2,0),W)
 crest(q,l)
 for(let s of [-1,1]){
  const u=q.sub(wing*s,0)
  u.box(0,2.153,-.232,1.749,4.317,.484,stucco,M.STUCCO)
  u.box(0,.319,-.166,1.798,.311,.521,sand,M.STONE)
  for(let d of [-1,1])u.box(.745*d,2.17,.041,.055,3.677,.059,cream,M.STONE)
  wallLight(u,0,l)
  const corner=q.sub(11.077*s,0)
  corner.box(0,2.164,-.317,.709,4.345,.673,stucco,M.STUCCO)
  course(corner,0,4.322,.009,.815,cream,[[-.196,.174,.079],[-.084,.054,.158]])
  corner.box(0,.267,-.296,.826,.516,.83,sand,M.STONE)
  windowGrid(q.sub(s*8.217,-.238),5.126,3,l)
  windowGrid(q.sub(s*3.129,-.217),1.674,1,l)
  const side=q.sub(s*lip,-1.266,s*pi/2)
  side.box(0,2.25,-.172,2.253,4.515,.34,enamel,M.METAL)
  side.box(0,1.803,-.021,1.936,2.681,.061,stucco,M.STUCCO)
  side.box(0,.237,.009,2.273,.448,.094,sand,M.STONE)
  const p=q.sub(s*(leaf+lip)*.5,-2.32)
  windowGrid(p,lip-leaf,1,l,.244)
  p.box(0,.323,-.118,lip-leaf,.292,.189,stucco,M.STONE)
 }
 q.box(0,4.448,-1.313,lip*2,.311,2.348,enamel,M.METAL)
 windowGrid(q.sub(0,-2.32),2*leaf,1,l,.203,true)
 q.flat(0,.166,-1.149,lip*2,2.304,0xd9c9b3,M.TRAVERTINE)
 q.flat(0,.174,-1.708,2.045,1.14,0x392d29,M.FABRIC)
 for(let s of [-1,1]){
  q.pole(s*1.436,-1.408,4.231,.058,.129,bronze,M.METAL)
  q.pole(s*1.436,-1.408,4.224,.018,.096,0xffe1a7,M.GLOW)
 }
 if(l){
  let v=q.sub(-1.736,-2.212)
  v.box(0,1.779,0,.616,.691,.014,white,M.STONE)
  sign(v,0,1.968,.012,.444,.101,'OPEN',rose,'Sans',774,7)
  for(let j=0;j<6;j++)v.front(0,1.843-j*.051,.012,.419-j%2*.075,.018,bronze)
  let m=q.sub(2.271,-1.078,pi/2)
  m.box(0,1.723,0,1.131,1.662,.046,iron,M.METAL)
  m.box(0,1.723,.027,1.091,1.626,.032,0xf6e2d1,M.STUCCO)
  m.box(0,2.337,.041,1.086,.362,.024,rose,M.METAL)
  sign(m,0,2.335,.06,.869,.23,lettering(),white)
  sign(m,0,1.354,.055,.964,.147,'Autumn picks',0x894831,'Fraunces',724,3)
  sign(m,0,1.151,.055,.769,.081,'PALO ALTO',walnut,'Sans',587,11)
  for(let h of [-1,0,1]){
   let v=m.sub(.264*h,.056)
   v.disk(0,1.785-.048*h,0,.192,.234,[0x9c6b3b,0xd88631,0xb64d43][h+1],M.FABRIC,12)
   for(let s of [-1,1])v.disk(s*.057,1.801-.048*h,.007,.022,.025,iron,M.FABRIC,8)
   v.disk(0,1.734-.048*h,.01,.061,.043,white,M.FABRIC,8)
   v.disk(0,1.758-.048*h,.014,.028,.019,iron,M.FABRIC,8)
  }
 }
}


function interior(q,l){
 q.box(0,B-.058,-inner/2,22.539,.116,inner,0x564d47,M.STONE,48)
 q.box(0,T+.066,-inner/2,W-.418,.133,inner,cream,M.STUCCO,48)
 q.box(-11.201,2.243,-inner/2,.339,T,inner,white,M.STUCCO)
 q.box(0,2.264,-inner-.129,W,T,.269,white,M.STUCCO)
 q.box(0,1.21,-24.561,W-.583,2.314,.554,cream,M.MAPLE)
 for(let [x,label] of [[-7.738,'PLUSH'],[-1.726,'TRAVEL'],[1.697,'LIVING'],[7.747,'CARE']]){
  q.box(x,2.944,-inner+.082,3.087,.786,.147,x<0?0xf4afab:0x99bec3,M.STUCCO)
  sign(q,x,2.943,-inner+.168,2.782,.381,label,white,'Sans',636,17,true)
 }
 q.box(0,T-.388,-7.87,21.956,.767,.621,cream,M.STUCCO)
 q.box(0,3.491,-inner+.031,21.989,.042,.171,0xffefdf,M.GLOW)
 if(!l)return
 for(let s of [-1,1]){
  let x=s*post,u=q.sub(x,-17.036)
  u.box(0,T-.186,0,.547,.374,15.411,white,M.STUCCO)
  u.box(0,T-.171,9.887,.547,.344,4.592,white,M.STUCCO)
  u.box(0,T-.132,5.491,.547,.262,3.629,white,M.STUCCO)
 }
 for(let j=-3;j<=3;j++){
  const x=j*3.041
  for(let k=0;k<3;k++){
   const start=[1.746,8.311,16.773][k],length=[5.706,8.316,7.714][k]
   let z=-start-length*.5
   q.box(x,T-.082,z,.103,.144,length,silver,M.METAL)
   for(let n=0;n<4;n++){
    let v=z+length*((n+.5)/4-.5)
    q.pole(x,v,T-.324,.208,.097,white,M.METAL)
    q.pole(x,v,T-.343,.019,.08,0xfffff4,M.GLOW)
   }
  }
 }
 for(let i=0;i<=9;i++){
  let u=q.sub(-11.012,-1.567-i*2.401,-pi/2)
  u.box(0,2.97,.057,2.351,.922,.12,[0x98b8b6,0xe9b7ca,0xffd290,0xe5afa2][i%4],M.STUCCO)
  sign(u,0,2.987,.123,1.983,.489,['Palo Alto','Cozy Days','Little Joys','Autumn'][i%4],white,'Fraunces',645,1,true)
 }
 for(let s of [-1,1]){
  let qx=q.sub(s*10.91,-4.683,s*pi/2)
  qx.box(0,3.687,.139,3.652,.079,.489,white,M.METAL)
  qx.box(0,3.64,.238,3.592,.028,.121,0xffe8c4,M.GLOW)
 }
}
function checkout(q,l){
 const c=q.sub(0,0,0,-B)
 counter(c,5.565,1.115,1.018,white,stucco,M.METAL)
 c.box(0,.562,.521,5.414,.548,.026,rose,M.METAL)
 sign(c,0,.584,.544,1.616,.41,lettering(),white,'Sans',706,1,true)
 c.box(0,3.24,0,2.814,.713,.173,rose,M.METAL)
 sign(c,0,3.24,.101,2.248,.266,'CHECKOUT',white,'Sans',681,8,true)
 for(let d of [-1,1]){
  c.pole(1.229*d,0,3.54,.942,.016,silver,M.METAL)
  let v=c.sub(1.728*d,0)
  v.box(0,1.137,0,.562,.083,.463,iron,M.METAL)
  tablet(v,0,0,1.185,l)
  tablet(v,.581,.174,1.12,l,1)
  v.box(-.482,1.178,-.087,.253,.153,.19,white,M.STONE)
  v.box(-.491,1.254,-.085,.164,.019,.02,iron,M.METAL)
  v.box(0,1.147,.318,.76,.076,.267,0x413e41,M.FABRIC)
  let b=v.sub(.272,-.32)
  b.box(0,1.387,.013,.414,.529,.186,paper,M.STUCCO)
  if(l){
   sign(b,0,1.39,.111,.299,.326,bag(),white)
   for(let s of [-1,1]){
    b.pipe([.108*s,1.601,.094],[.078*s,1.763,.065],.008,rose,M.METAL)
    b.pipe([.078*s,1.763,.065],[0,1.79,.065],.008,rose,M.METAL)
   }
  }
 }
}


function bryant(q,l){
 // The eastern side faces Bryant. A decal blocks each lower pane.
 // The old dark transoms and short stone lintels are visible above them.
 fascia(q,D)
 q.box(D/2,2.202,-.243,D-.046,4.31,.447,stucco,M.STUCCO)
 q.box(D/2,.293,-.237,D-.126,.568,.493,tint(stucco,.909),M.STONE)
 for(let [j,[a,b]]of sideLights.entries()){
  const x=(a+b)*.5,w=b-a
  q.box(x,2.03,.013,w,3.426,.137,iron,M.METAL)
  q.box(x,1.738,.094,w-.13,2.511,.077,j?paper:0x355370,M.STONE)
  q.box(x,3.799,.086,w+.249,.122,.261,cream,M.STONE)
  q.box(x,3.899,.103,w+.411,.098,.369,sand,M.STONE)
  q.box(x,.342,.068,w+.073,.116,.221,sand,M.STONE)
  q.front(x,3.411,.087,w-.119,.556,0x433e36,M.GLASS)
  q.box(x,3.401,.099,w,.038,.044,iron,M.METAL)
  for(let k=-2;k<=2;k++)q.box(x+k*w/6,3.411,.097,.034,.568,.041,iron,M.METAL)
  if(j)sign(q,x,1.926,.142,.591,.685,bag(),white)
  else{
   sign(q,x,2.668,.146,w*.795,.281,'PLUSH',white,'Sans',735,5)
   for(let k=0;k<4;k++){
    let u=x+(k%2-.5)*.542,y=1.19+Math.floor(k/2)*.637
    q.disk(u,y,.142,.301,.347,[0x519baf,0x69babc,0x716daa,0xb9deeb][k],M.STONE)
    for(let d of [-1,1])q.disk(u+.111*d,y+.062,.154,.025,.03,iron,M.FABRIC,7)
    q.disk(u,y,.156,.049,.034,white,M.FABRIC,9)
   }
  }
 }
 const u=q.sub(6.082,0)
 u.box(0,2.477,.068,1.482,1.497,.162,rose,M.METAL)
 sign(u,0,2.646,.162,1.774,2.086,bag(),white,'Sans',662,1,true)
 for(let s of [-1,1]){
  u.pipe([s*1.336,4.133,.006],[s*1.336,4.19,.462],.026,cream,M.METAL)
  u.box(1.336*s,4.131,.454,.19,.116,.147,cream,M.METAL)
  u.box(1.336*s,4.065,.454,.141,.023,.091,0xffdeb9,M.GLOW)
 }
 u.disk(6.632,4.025,.069,.107,.107,rose,M.METAL,9)
}
export function miniso(b,r,l){
 // The west wall is shared with Local Union. No projecting rear
 // entrance, gas meters or shutoff boxes on the restaurant side.
 shell(b,r,l,stucco,M.STUCCO,'NE','W')
 const f=shop(b)
 interior(f,l)
 front(f,l)
 bryant(f.sub(W/2,0,-pi/2),l)
 layout(b,
  q=>{
   q.box(0,T/2,0,.411,T,.411,white,M.STUCCO)
   q.box(0,.133,0,.476,.266,.476,sand,M.STONE)
   q.box(0,3.945,0,.519,.154,.519,cream,M.STONE)
   if(l){
    q.box(0,3.861,0,.469,.052,.469,stucco,M.STONE)
    q.box(0,4.061,0,.651,.106,.651,white,M.STONE)
   }
  },
  (q,w,d,j,form)=>stock(q,w,d,j,l,form),
  q=>checkout(q,l))
}
