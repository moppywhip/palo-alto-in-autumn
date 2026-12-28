// Suite 98. Gallery wall, blue-green ceiling beams, gift window, a
// pair of cutting tables, and the full-length side display of mouldings.
import {M,pi,TAU,tint,rng,round,sin,cos} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shopDoor,envelope} from './villageRoom.js'
import {frameShop as suite} from './villageSuitePlan.js'
import {printView} from './peninsulaPrints.js'
import {sprig} from './villageParlor.js'

const pine=0x647f79,duck=0x88a8a4,moss=0x527164,ochre=0xbda575,maple=0xc6a06b,white=0xfffcf3,
 mat=0xeee5da,ink=0x232121,pewter=0x6c6760,smoke=0x574f44,brass=0xd59c45,red=0x974232,
 navy=0x213347,lemon=0xf6c531,clay=0xb56041
const wood=[ink,maple,brass,0xc7b8a3,white,smoke,pewter,ochre,clay,red,0x69412c,navy]

function framed(q,x,y,z,w,h,c,l,n){
 const face=n<0?.024:.029,art=n===-1?jersey():n===-2?bib():n===-3?plate():n===-4?map():n===-5?contact():n>11?botanical(n%4):printView(n%8,h>w?'tall':'paper')
 q.box(x,y,z,w,h,.047,c,M.PLANK,31)
 if(!l)return
 q.front(x,y,z+.024,w-face*2,h-face*2,mat,M.MATTE)
 if(l===2){
  for(const j of [-1,1]){
   q.box(x+j*(w-face)*.5,y,z+.025,face,h,.017,c,M.PLANK,13)
   q.box(x,y+j*(h-face)*.5,z+.024,w-face*2,face,.019,c,M.PLANK,17)
  }
 }
 const a=(n<0?.124:.225)*Math.min(w,h)+face
 q.front(x,y,z+.026,w-a,h-a,white,M.SIGN,art)
}
function jersey(){
 return pic('gallery-no30',225,208,(p,w,h)=>{
  p.fillStyle='#fffaf3';p.fillRect(0,0,w,h)
  p.fillStyle='#ffc92f';p.beginPath();p.moveTo(58,13)
  p.lineTo(85,9);p.bezierCurveTo(91,27,127,27,137,9)
  p.lineTo(166,14);p.quadraticCurveTo(161,78,191,79)
  p.lineTo(191,195);p.lineTo(34,195);p.lineTo(34,81)
  p.quadraticCurveTo(67,65,58,13);p.fill()
  const ink='#18528b'
  p.strokeStyle=ink;p.lineWidth=5;p.stroke()
  textFit(p,'CURRY',112,51,96,18,'Sans',780,ink,6)
  textFit(p,'30',112,110,121,77,'Sans',785,ink,-4)
  p.lineWidth=1.6;p.strokeStyle='#af772d'
  for(let x of [41,183]){p.beginPath();p.moveTo(x,84);p.lineTo(x,191);p.stroke()}
 })
}
function map(){
 return pic('gallery-elevation',194,236,(p,w,h)=>{
  p.fillStyle='#e2d6b5';p.fillRect(0,0,w,h)
  p.save();p.beginPath();p.rect(9,9,w-18,h-52);p.clip()
  p.translate(88,100);p.rotate(-.586)
  for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
   let x=21*i,y=17*j
   p.fillStyle=(i-j)%7===1?'#8b9a78':j===0?'#c57541':'#b79770'
   p.fillRect(x,y,18,13)
   p.fillStyle='#dbbd98';p.fillRect(x+2,y+2,14,9)
  }
  p.fillStyle='#699da1'
  p.beginPath();p.moveTo(-35,-216);p.lineTo(-166,32);p.lineTo(-181,-144);p.fill()
  p.strokeStyle='#273a38';p.lineWidth=4
  p.beginPath();p.moveTo(-24,-202);p.lineTo(-24,191);p.stroke()
  p.restore()
  textFit(p,'PALO ALTO',w/2,h-23,142,17,'Fraunces',600,'#6e4032',11)
 })
}
function plate(){
 return pic('gallery-plate',193,85,(p,w,h)=>{
  p.fillStyle='#27292b';p.fillRect(0,0,w,h)
  textFit(p,'CALIFORNIA',96,16,118,11,'Narrow',645,'#d58c2c',6)
  textFit(p,'09 29 20',96,51,169,47,'Narrow',630,'#efb044',2)
 })
}
function bib(){
 return pic('running-bib',154,129,(p,w,h)=>{
  p.fillStyle='#fff9db';p.fillRect(0,0,w,h)
  p.fillStyle='#d86b2e';p.fillRect(0,0,w,34)
  textFit(p,'SAN FRANCISCO',76,18,141,13,'Sans',570,'#fff6e0',7)
  textFit(p,'5709',77,70,134,55,'Narrow',770,'#302c29')
  textFit(p,'MARATHON',77,111,102,13,'Sans',620,'#302c29',7)
 })
}
function contact(){
 return pic('frame-contact',89,294,(p,w,h)=>{
  p.fillStyle='#f9eee0';p.fillRect(0,0,w,h)
  for(let i=0;i<4;i++){
   p.save();p.translate(5,4+i*72)
   p.fillStyle='#747477';p.fillRect(0,0,79,68)
   for(let j of [-1,1]){
    p.fillStyle=j>0?'#393734':'#34363a'
    p.beginPath();p.ellipse(39+j*18,64,21,19,0,0,TAU);p.fill()
    p.beginPath();p.arc(41+j*(17-i),33+sin(i+j)*3,15,0,TAU);p.fill()
    p.fillStyle=j>0?'#d0c1b9':'#ab9280'
    p.beginPath();p.ellipse(39+j*(16-i),36+sin(i+j)*3,10,13,0,0,TAU);p.fill()
   }
   p.restore()
  }
 })
}
function botanical(i){
 const c=['#b45132','#284c47','#b78926','#607289'][i]
 return pic('silk-screen-'+i,175,223,(p,w,h)=>{
  p.fillStyle=i===2?'#eaefce':'#faf2dc';p.fillRect(0,0,w,h)
  for(let j=0;j<3;j++){
   p.save();p.translate(w*.44,201)
   p.rotate((j-1)*.421+i*.039)
   p.strokeStyle='#525e48';p.lineWidth=3;p.beginPath();p.moveTo(0,3)
   p.quadraticCurveTo(-12,-67,6,-131);p.stroke()
   p.fillStyle='#42645b'
   for(let k of [-1,1]){
    p.beginPath();p.ellipse(k*15-4,-48-j*11+k*17,8,23,k*.822,0,TAU);p.fill()
   }
   p.translate(5,-125+21*(j%2));p.fillStyle=c
   for(let k=0;k<8;k++){p.rotate(pi/4);p.beginPath();p.ellipse(0,14,8,19,0,0,TAU);p.fill()}
   p.fillStyle='#dbc688';p.beginPath();p.arc(0,0,10,0,TAU);p.fill()
   p.restore()
  }
 })
}
export function framesFront(f,v,l){
 shopDoor(f,v,l,suite,{b:.179,sill:moss,spacing:3.412,glassStrength:.216,hardware:brass})
 if(!l)return
 sign(f,-.761,1.932,.027,1.629,.142,'FRAMEBRIDGE',white,'Sans',620,8)
 f.front(.156,1.077,.027,.273,.435,navy,M.MATTE)
 sign(f,.156,1.138,.034,.225,.072,'Palo Alto',white,'Fraunces',580,4)
 sign(f,.156,1.041,.034,.22,.021,'FRAMEBRIDGE',white,'Sans',570,6)
}
function gallery(f,l){
 const q=f.sub(-2.077,0,-pi*.5)
 q.box(5.912,.479,.012,11.743,.952,.029,ochre,M.PLANK)
 for(let i=0;i<=17;i++){
  const x=.109+i*.684
  q.box(x,.468,.037,.048,.894,.028,0xcfb887,M.PLANK,13)
 }
 for(let y of [.083,.914])q.box(5.927,y,.04,11.771,.098,.031,0xceb585,M.PLANK)
 q.box(5.917,.972,.057,11.734,.043,.088,0xd6be8e,M.PLANK)
 // Unequal rows leave a deliberate space around the jersey. Dimensions
 // belong to the outside of each frame, before mat and moulding.
 const groups=[
  [.553,-4,.874,1.179],
  [1.28,12,.471,.582,2,.461,.321,9,.469,.261],
  [1.919,-5,.435,1.192],
  [2.479,-2,.553,.477,15,.534,.709],
  [3.297,0,.927,.568,5,.917,.596],
  [4.051,13,.426,.588,6,.435,.476],
  [4.736,-1,.808,.833,-3,.756,.342],
  [5.475,11,.496,.291,12,.458,.639,7,.486,.236],
  [6.184,3,.783,.573,7,.812,.632],
  [6.966,8,.579,.786,1,.602,.351],
  [7.691,15,.694,.879,4,.669,.332],
  [8.324,13,.483,.561,0,.489,.317,15,.46,.291],
  [9.028,-2,.781,.541,5,.794,.571],
  [9.708,-5,.427,1.19],
  [10.419,-4,.821,.965,4,.798,.227],
  [11.254,2,.672,.378,14,.674,.801]
 ]
 for(let [id,[x,...pieces]] of groups.entries()){
  let y=2.332
  for(let i=0;i<pieces.length;i+=3){
   const [n,w,h]=pieces.slice(i,i+3)
   const c=n===-1?0xeae4da:wood[(id*5+3*i)%wood.length]
   framed(q,x,y-h/2,.046,w,h,c,l,n)
   y-=h+.052
  }
 }
}


function frameShopCeiling(f,l){
 for(let i=0;i<16;i++){
  const z=-.259-.744*i
  f.box(0,2.611,z,4.183,.278,.139,i%3===1?0x749c9a:duck,M.PLANK)
  if(l&&i%2===0)for(let k=-1;k<=1;k++){
   const x=k*1.463
   f.pole(x,z+.133,2.495,.249,.013,ink,M.METAL)
   f.pole(x,z+.131,2.459,.106,.038,pewter,M.METAL,.03,7)
   f.ball(x,2.434,z+.131,.055,0xffe2ac,M.GLOW,.066,.055,7)
  }
 }
 for(let j of [-1,1])f.box(j*1.646,2.702,-5.866,.031,.028,11.689,ink,M.METAL)
}
function samples(f,l,w){
 // Samples ascend the entire opposite wall, sorted by finish. Short
 // shadow boxes at one end look back across the central island.
 const q=f.sub(0,0,pi/2)
 q.box(0,.482,0,w,.957,.301,mat,M.PLANK)
 q.box(0,.976,0,w+.01,.066,.342,maple,M.PLANK)
 const a=w/6
 for(let i=0;i<6;i++){
  const x=a*(i-2.5)
  q.box(x,.498,.171,a-.014,.785,.023,white,M.PLANK)
  q.box(x,.768,.203,.142,.019,.053,brass,M.METAL)
  q.box(x,1.779,-.077,a-.034,1.329,.081,0xede6da,M.MATTE)
  if(i===0||i===5){
   for(let j=0;j<2;j++){
    framed(q,x+a*.169*(j?1:-1),1.483+j*.634,.011,a*.546,.54,wood[3+i+j],l,i+j)
   }
   continue
  }
  for(let j=0;j<(l===2?13:8);j++){
   let u=x+(.5-(j+.5)/(l===2?13:8))*(a-.223)
   let width=l===2?.044:.082
   for(let k=0;k<4;k++){
    let y=1.267+k*.31,c=wood[(i*2+k+j%4)%12]
    let p=q.sub(u,.044,0,y)
    p.beam([-.109,-.034,-.006],[0,.076,-.006],width,width*.43,c,M.PLANK)
    p.beam([0,.076,-.006],[.109,-.034,-.006],width,width*.43,c,M.PLANK)
   }
  }
  if(l===2)sign(q,x,1.084,.091,.556,.053,['','WOODS','METALS','CLASSICS','COLORS'][i],ink,'Sans',510,9)
 }
}
function drawers(q,w,d,l,small){
 const h=.994
 q.box(0,.09,0,w-.115,.161,d-.098,smoke,M.PLANK)
 q.box(0,h*.47,0,w,.852,d,maple,M.PLANK)
 q.box(0,h-.052,0,w+.008,.047,d+.012,0xe8c284,M.PLANK)
 q.box(0,h-.018,0,w+.023,.046,d+.038,0xfff9ec,M.MATTE)
 if(l){
  for(let k of [-1,1]){
   const side=q.sub(k*w/2,0,-k*pi/2)
   const N=small?1:2
   for(let j=0;j<N;j++)for(let i=0;i<6;i++){
    const x=((j+.5)/N-.5)*d,y=.193+.134*i
    side.box(x,y,.008,d/N-.032,.126,.044,0xd9b479,M.PLANK,29)
    for(let s of [-1,1])side.pipe([x+s*.271,y,.023],[x+s*.271,y,.073],.018,brass,M.CHROME,.028,8)
   }
  }
  for(let k of [-1,1]){
   const end=q.sub(0,k*d*.5,k<0?pi:0)
   for(let i=0;i<6;i++)for(let j of [-1,1]){
    const x=j*w*.247,y=.193+i*.134
    end.box(x,y,.012,w*.485,.126,.051,mat,M.PLANK,31)
    end.pipe([x,y,.034],[x,y,.076],.016,brass,M.CHROME,.024,8)
   }
  }
 }
 if(small){
  sprig(q,.416,h,-.336,l,.642)
  framed(q,-.096,h+.217,.294,.318,.432,ink,l,-4)
  framed(q,-.48,h+.169,.37,.268,.332,brass,l,13)
  q.box(-.162,h+.044,.295,.673,.079,.064,maple,M.PLANK)
  q.box(.354,h+.091,.363,.228,.177,.086,navy,M.MATTE)
  sign(q,.354,h+.086,.411,.197,.034,'GIFT CARDS',white,'Sans',610,6)
  q.flat(.45,h+.014,.089,.317,.171,white,M.SIGN,printView(2))
 }else{
  for(let j of [0,1,2]){
   const x=.532*(j-1)
   q.box(x,h+.012,.041,.454,.016,1.248,wood[j*4+3],M.MATTE,31)
   if(l===2){
    for(let k=0;k<9;k++)q.box(x,h+.027,.041+(k-4)*.125,.422,.011,.107,wood[(j+k*2)%wood.length],M.PLANK,31)
   }
  }
  q.box(.077,h+.019,-.985,.718,.039,.467,white,M.MATTE)
  q.flat(.077,h+.04,-.985,.632,.376,white,M.SIGN,printView(1))
  for(let k=0;k<4;k++)q.box(-.429,h+.022+k*.026,.948,.358,.024,.493,wood[k+2],M.PLANK)
 }
}
function gifts(f,l,w,d){
 f.box(0,.284,0,w,.565,d,mat,M.PLANK)
 f.box(0,1.196,-d*.461,w,1.33,.067,mat,M.PLANK)
 for(let k of [-1,1])f.box((w-.04)*.5*k,1.142,0,.038,1.254,d,mat,M.PLANK)
 for(let i=0;i<3;i++){
  const y=.576+i*.377
  f.box(0,y,0,w,.036,d,0xe2c49c,M.PLANK)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.287,c=wood[(i+j)%wood.length]
   if(i===2&&j!==2){
    f.disk(x,y+.159,.159,.133,.146,brass,M.METAL,18)
    f.disk(x,y+.159,.163,.111,.126,mat,M.MATTE,18)
    f.front(x,y+.158,.168,.151,.165,white,M.SIGN,printView(j))
   }else framed(f,x,y+.161,.151,.244,.286,c,l,j===3?-5:i*3+j)
  }
 }
 f.box(0,1.792,0,w,.149,d,0xc7ba9f,M.PLANK)
 sign(f,0,1.799,d/2+.008,.702,.112,'Gift & Go',white,'Fraunces',620,4)
}
function rear(f,l){
 const z=-suite.depth
 f.box(0,2.434,z+.034,4.151,.628,.109,duck,M.PLANK)
 sign(f,.014,2.301,z+.097,1.768,.156,'FRAMEBRIDGE',ink,'Sans',680,8)
 // Flush green studio door and the adjacent parcel cubbies.
 f.box(-1.357,1.049,z+.069,1.027,2.092,.079,pine,M.PLANK)
 f.box(-1.347,1.031,z+.113,.919,1.978,.038,moss,M.PLANK)
 f.box(-.974,.958,z+.178,.121,.023,.032,brass,M.METAL)
 f.box(.629,1.061,z+.239,2.899,2.113,.471,pine,M.PLANK)
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
  const x=.632+.481*(i-2.5),y=.416+j*.667
  f.box(x,y,z+.482,.463,.655,.032,tint(duck,1+.018*(j+i)),M.PLANK,31)
  f.disk(x+.143,y+.066,z+.502,.021,.021,brass,M.METAL,8)
  if(l===2)sign(f,x-.122,y+.258,z+.504,.116,.048,String(i+1+j*6).padStart(2,'0'),ink,'Narrow',530,7)
 }
 for(let j of [-1,1])for(let i of [0,1]){
  const x=-1.984+i*.292,y=.85
  f.disk(x,y+j*.281,z+.057,.061,.061,0xffddab,M.GLOW,12)
 }
}
export function frameStock(f,l){
 envelope(f,suite,0xd3a77e,white,duck,0x374443,ochre)
 frameShopCeiling(f,l)
 if(!l)return
 rear(f,l)
 gallery(f,l)
 for(const [id,x,z,w,d] of suite.pieces){
  const q=f.sub(x,z)
  if(id==='gift')gifts(q,l,w,d)
  if(id==='table'||id==='counter')drawers(q,w,d,l,id==='counter')
  if(id==='sample')samples(q,l,d)
  if(id==='console'){
   const p=q.sub(0,0,-pi/2)
   for(let j of [-1,1])for(let i of [-1,1])p.box(j*.86,.451,i*.168,.034,.911,.035,ink,M.METAL)
   p.box(0,.91,0,d,.061,w,0x3a302a,M.PLANK)
   for(let j=0;j<4;j++)p.box(j*.418-.65,1.053,.02,.385,.233,.304,j%2?navy:clay,M.FABRIC)
   p.box(0,1.196,.023,1.737,.038,.392,ink,M.METAL)
   framed(p,.446,1.363,.053,.442,.294,brass,l,7)
  }
 }
}
