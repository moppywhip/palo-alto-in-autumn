// Building 2. The bank sits in the deeper row beside Books Inc. The
// lobby, private offices and artwork are an interpretation of the branch.
import {M,pi,sin,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {chase} from './villageSuitePlan.js'
import {shopDoor,envelope,placard,boarding} from './villageRoom.js'
import {cushion} from './upholstery.js'
import {sprig} from './villageParlor.js'
import {glazing,counter,tablet} from './display.js'
const cobalt=0x005da9,navy=0x162e45,ash=0x936e4e,elm=0xbd9469,cloud=0xf4f2eb,flax=0xded7c7,
 zinc=0xaaa9ab,chrome=0x9ba0a2,light=0xeaf2fc,slate=0x383c41,ink=0x21232a,grey=0x69696b

function octagon(c,x,y,r,col){
 c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=col
 for(let i=0;i<4;i++){
  c.beginPath();c.moveTo(-.452,-.998);c.lineTo(.466,-.998);c.lineTo(.977,-.487);c.lineTo(-.452,-.487);c.closePath();c.fill()
  c.rotate(pi/2)
 }
 c.restore()
}
export function bankMark(window=false){
 return pic(window?'chase-window':'chase-banner',454,104,(c,w,h)=>{
  if(!window){c.fillStyle='#075aa8';c.fillRect(0,0,w,h)}
  textFit(c,'CHASE',175,55,299,67,'Sans',764,'#ffffff',5)
  octagon(c,389,52,40,window?'#0d63be':'#fff')
 })
}
// Cut-paper foothills, oaks and the long arcade below Hoover Tower.
const panorama=()=>pic('chase-foothills',992,344,(c,w,h)=>{
 const r=rng(571)
 c.fillStyle='#bedadc';c.fillRect(0,0,w,h)
 const rect=(x,y,W,H,col)=>{c.fillStyle=col;c.fillRect(x,y,W,H)}
 const arc=(x,y,R,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,R,0,pi*2);c.fill()}
 arc(245,100,59,'#fff0bd')
 let row=0
 for(let col of ['#86b2c1','#678c9d','#5a807f','#316166']){
  c.fillStyle=col;c.beginPath();c.moveTo(-1,h)
  for(let x=-6;x<w+37;x+=21)c.lineTo(x,133+row*42+25*sin(x*.009+row*2)+12*sin(x*.026-row)+r.b(-5,5))
  c.lineTo(w+1,h);c.closePath();c.fill();row++
 }
 const roof='#aa4c34',sand='#efd5a4',shade='#af855b'
 for(let i=0;i<32;i++)arc(i*34,r.b(211,258),r.b(23,51),r.pick(['#ae702f','#db963b','#184c58','#54766b']))
 rect(645,108,52,139,sand);rect(683,108,14,139,shade)
 arc(671,82,22,roof);rect(645,82,52,35,sand);rect(683,82,14,35,shade)
 rect(641,103,60,5,roof);rect(641,78,60,5,shade);rect(668,44,4,17,roof)
 for(let x=649;x<696;x+=10){
  arc(x+3,92,3,'#164052');rect(x,92,6,9,'#164052')
  rect(x+1,118,3,98,x>682?shade:'#d0a774')
 }
 rect(463,221,400,44,sand);rect(451,212,424,10,roof)
 for(let x=471;x<854;x+=25){
  arc(x+9,239,9,'#654534');rect(x,239,18,27,'#654534')
 }
 rect(0,265,w,80,'#c5a35e');rect(0,282,w,10,'#f4da9a')
 for(let x of [0,72,109,181,370,441,870,936,990]){
  const y=r.b(98,225)
  rect(x-6,y,12,322-y,'#213b42')
  for(let i=0;i<25;i++){
   const dx=r.b(-79,65),dy=r.b(-31,43)
   arc(x+dx,y+dy,r.b(13,33),r.pick(dy<0?['#df753c','#f6b554','#d45331']:['#b3422b','#c05527','#7f4437']))
  }
 }
})
const kiosk=()=>pic('chase-contact',236,182,(c,w,h)=>{
 c.fillStyle='#004a88';c.fillRect(0,0,w,h)
 octagon(c,w/2,42,17,'#f9f7ef')
 textFit(c,'Welcome',w/2,94,188,30,'Sans',520)
 textFit(c,'Tap or insert your card',w/2,139,200,15,'Sans',390)
})
const poster=()=>pic('chase-neighbors',216,316,(c,w,h)=>{
 c.fillStyle='#f5f4eb';c.fillRect(0,0,w,h)
 octagon(c,37,38,16,'#0869ba')
 textFit(c,'PALO ALTO',120,39,112,16,'Sans',760,'#164568',2)
 textFit(c,'Let’s talk.',w/2,108,173,32,'Sans',676,'#015ba6',-1)
 textFit(c,'Meet your local team',w/2,149,175,14,'Sans',422,'#254865')
 for(let j=0;j<5;j++){
  c.fillStyle=['#6fb2ce','#f5ac46','#3c8572','#0d6da2','#173b60'][j]
  c.beginPath();c.moveTo(0,h)
  for(let x=-2;x<w+7;x+=4)c.lineTo(x,h-89+18*j+21*Math.sin(j+x*.016))
  c.lineTo(w,h);c.fill()
 }
})
export function chaseFront(f,v,l){
 shopDoor(f,v,l,chase,{b:.196,h:2.166,spacing:1.592,bar:2.032,glassStrength:.207,hardware:chrome})
 // Small safety decals on the sidelights, set clear of the swinging leaves.
 for(let s of [-1,1]){
  f.front(s*1.967,1.372,.042,1.033,.237,0xffffff,M.SIGN,bankMark(true))
  for(let i=0;i<2;i++)f.front(s*(1.977+i*1.672),.753,.027,1.578,.022,0xb9cbdb,M.MATTE)
 }
 if(l)placard(f,3.687,1.412,-.211,.81,1.184,poster())
}
function machines(f,l){
 const q=f.sub(3.413,-2.372,pi*.5)
 q.box(0,1.363,-.534,4.691,2.726,1.056,cobalt,M.MATTE)
 q.box(0,.059,.021,4.661,.118,.097,slate,M.METAL)
 for(let x of [-.931,.931]){
  q.box(x,1.108,.09,1.052,1.899,.202,0x989fa6,M.METAL)
  q.box(x,1.105,.191,.978,1.798,.057,0xd1d6da,M.METAL)
  q.box(x,1.387,.218,.895,.759,.061,ink,M.MATTE)
  q.front(x-.088,1.398,.253,.562,.433,0xffffff,M.LIT,kiosk())
  q.box(x,.828,.248,1.017,.089,.328,zinc,M.METAL)
  if(!l)continue
  for(let s of [-1,1])q.box(x+s*.464,1.309,.296,.047,.947,.189,grey,M.METAL)
  q.box(x+.317,1.293,.264,.156,.065,.063,0x349277,M.GLOW)
  q.box(x+.317,1.293,.301,.128,.018,.026,ink)
  q.box(x,.604,.228,.481,.081,.038,ink)
  q.box(x,.632,.257,.444,.015,.027,chrome,M.CHROME)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)q.box(x+i*.042-.061,.882,.251+j*.045,.034,.019,.034,i===3?0x689977:slate,M.METAL)
  sign(q,x,2.326,.012,1.142,.119,'ATM',cloud,'Sans',559,8)
 }
}


function armchair(q,l,c){
 const shell=tint(c,.848),n=l===2?11:6
 for(let x of [-.298,.298])for(let z of [-.133,.307])
  q.pipe([x,.026,z],[x*.851,.279,z*.864],.021,zinc,M.METAL,.026,n)
 cushion(q,l,0,.298,.087,.733,.193,.651,shell)
 cushion(q,l,0,.418,.11,.58,.108,.546,c)
 cushion(q,l,0,.606,-.177,.727,.674,.159,c,-1,.097)
 for(let s of [-1,1])cushion(q,l,.336*s,.519,.137,.098,.304,.552,shell)
}
function parlor(f,l){
 const wall=f.sub(-4.535,-7.618,-pi/2)
 wall.box(0,1.377,-.011,4.946,2.669,.039,elm,M.PLANK)
 if(l)for(let j=0;j<39;j++)wall.box((j-19)*.126,1.375,.032,.081,2.656,.034,j%3===1?elm:ash,M.PLANK)
 placard(wall,0,1.695,.109,3.86,1.338,panorama())
 wall.box(0,2.682,.138,4.245,.086,.261,cloud,M.MATTE)
 wall.box(0,2.636,.169,4.197,.012,.09,light,M.GLOW)
 wall.box(0,.429,.264,4.689,.854,.427,ash,M.PLANK)
 wall.box(0,.858,.233,4.689,.065,.563,flax,M.STONE)
 for(let i=-1;i<=1;i++){
  const q=f.sub(-3.422,-7.587+1.447*i,-pi/2+.234*i)
  armchair(q,l,i?0x4b7a9a:0x2d505e)
 }
 for(let z of [-6.86,-8.314]){
  const q=f.sub(-3.313,z)
  q.pole(0,0,.021,.517,.211,elm,M.PLANK,.162,13)
  q.pole(0,0,.534,.051,.223,cloud,M.STONE,.223,17)
  if(l){
   for(let i=0;i<4;i++)q.sub(0,0,i*.069+.245).box(0,.595+i*.012,0,.231,.011,.279,i%2?0xd0b064:navy,M.MATTE)
   q.box(.021,.647,0,.124,.011,.148,cloud,M.MATTE)
  }
 }
}
function advisers(f,l){
 const offices=f.sub(1.598,-9.044,pi*.5)
 offices.flat(0,.009,-1.487,8.476,2.963,0x495458,M.FABRIC)
 for(let x of [-4.18,0,4.18])offices.box(x,1.38,-1.487,.092,2.739,2.97,cloud,M.MATTE)
 for(let i of [-1,1]){
  const q=offices.sub(i*2.091,0)
  glazing(q,0,4.103,.078,2.477,4,slate,l,.003,0,.028,.214)
  q.box(0,2.61,0,4.109,.263,.176,slate,M.METAL)
  q.box(0,.056,0,4.121,.112,.187,slate,M.METAL)
  for(let j=0;j<6;j++)q.front(0,.74+j*.054,.016,4.045,.042,j===5?0xd5dbdf:0xa2b0be,M.MATTE)
  q.pole(-1.128,.116,.867,.748,.017,zinc,M.CHROME)
  for(let y of [.89,1.584])q.pipe([-1.128,y,.018],[-1.128,y,.118],.017,zinc,M.CHROME)
  const table=q.sub(-.206,-1.563,pi/2)
  for(let x of [-.763,.763])table.box(x,.376,0,.053,.747,.733,elm,M.PLANK)
  table.box(0,.758,0,1.723,.065,.792,elm,M.PLANK)
  tablet(table,.374,.054,.793,l)
  armchair(q.sub(-1.223,-1.413,-pi/2),l,0x4e5662)
  armchair(q.sub(.444,-1.553,pi/2-.153),l,0x374557)
  const cabinet=q.sub(0,-2.716)
  counter(cabinet,3.97,.851,.454,ash,flax,M.PLANK,0)
  sprig(cabinet,1.424,.891,0,l,.884)
  if(l){
   placard(cabinet,0,1.677,-.179,.632,.927,poster())
   for(let j=0;j<8;j++)cabinet.box(-1.714+.108*j,1.073,.016,.101,.407,.271,j%3===0?cobalt:cloud,M.MATTE)
   for(let k of [-1,1])q.box(k*.917,2.665,-1.643,.996,.039,.066,light,M.GLOW)
  }
 }
}
function counters(f,l){
 const q=f.sub(-1.523,-10.993)
 const back=q.sub(0,-2.244)
 back.box(0,1.357,0,6.051,2.668,.071,cobalt,M.MATTE)
 back.front(0,1.952,.054,2.717,.621,0xffffff,M.LIT,bankMark())
 counter(back,5.936,.946,.466,ash,flax,M.PLANK,0)
 for(let i=0;i<3;i++){
  let t=q.sub((i-1)*1.982,0)
  counter(t,1.922,1.009,.767,elm,cloud,M.PLANK,0)
  t.box(0,.487,.398,1.899,.866,.019,ash,M.PLANK)
  t.box(0,.921,.418,1.886,.016,.017,light,M.GLOW)
  tablet(t,-.523,-.089,1.027,l)
  tablet(t,.318,.273,1.027,l,1)
  if(!l)continue
  t.box(.725,1.106,.235,.262,.198,.069,navy,M.MATTE)
  sign(t,.725,1.12,.272,.187,.139,String(i+1),cloud,'Sans',569,1)
  for(let j=0;j<6;j++)t.box((j-2.5)*.299,.478,.415,.012,.823,.025,elm,M.PLANK)
 }
 for(let x of [-.991,.991]){
  q.box(x,1.237,0,.057,.52,.761,cobalt,M.MATTE)
  q.box(x,1.47,0,.066,.059,.765,zinc,M.METAL)
 }
 const desk=f.sub(-2.479,-3.419,-pi*.5)
 counter(desk,1.586,1.019,.673,cobalt,cloud,M.PLANK,0)
 desk.box(-.748,.489,-.344,.094,.97,1.087,elm,M.PLANK)
 desk.front(0,.591,.346,1.037,.237,0xffffff,M.SIGN,bankMark())
 tablet(desk,.349,.031,1.043,l)
 sprig(desk,-.496,1.054,.046,l,.564)
 const slips=f.sub(.99,-7.539,pi/2)
 counter(slips,2.131,1.028,1.023,ash,cloud,M.STONE,0)
 if(!l)return
 boarding(slips,0,.489,.53,2.128,.879,elm,.042,.096)
 for(let x of [-.467,.467]){
  const tray=slips.sub(x,-.231)
  tray.box(0,1.089,0,.682,.12,.139,chrome,M.METAL)
  for(let i=-1;i<=1;i++){
   tray.box(i*.213,1.144,.05,.188,.147,.032,i?cloud:0xc0d6da,M.MATTE)
   tray.box(i*.213,1.189,.067,.145,.01,.004,cobalt,M.MATTE)
  }
  tray.pole(.283,.51,1.044,.036,.054,zinc,M.CHROME)
  tray.pipe([.283,1.078,.51],[.319,1.195,.491],.009,ink,M.MATTE)
 }
}
export function chaseStock(f,l){
 envelope(f,chase,0xe4dfd6,0xe7e4dc,0xf2efe5,0xf0f2ef,grey)
 machines(f,l);parlor(f,l);advisers(f,l);counters(f,l)
 const inside=f.sub(-2.892,-.372,pi)
 placard(inside,0,1.276,.013,.862,1.261,poster())
 placard(f,-2.892,1.276,-.318,.862,1.261,poster())
 for(let s of [-1,1])inside.pole(s*.341,0,.022,2.692,.019,zinc,M.CHROME)
 sprig(f,-4.068,0,-1.172,l,1.315)
 sprig(f,2.762,0,-4.24,l,1.224)
 placard(f.sub(-4.572,-2.856,-pi/2),0,1.611,.03,.574,.84,poster())
 for(let k=0;k<5;k++){
  let z=-1.293-k*2.598
  for(let x of [-3.563,-1.417,.723]){
   f.box(x,2.71,z,1.452,.077,.242,zinc,M.METAL)
   f.box(x,2.661,z,1.388,.026,.17,light,M.GLOW)
   if(l&&k%2===1)for(let j=-2;j<=2;j++)f.box(x,2.734,z+.508+j*.039,1.279,.034,.017,grey,M.METAL)
  }
 }
}
