// Around the southeast corner of Building 2. The two sides of the Peet’s
// window, including the seating strip outside, use one origin at door 77.
import {M,pi,cos,sin,tint,rng,round} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'
import {swing} from './doors.js'
import {mamahuhu,peets,forEyes,picnic} from './villageCoastalPlan.js'

const fir=0x695a47,light=0xd9c9af,ash=0xb8ad9d,stone=0xbaa084,cocoa=0x693d26,
 iron=0x26221e,chalk=0xfbf4e8,black=0x232422,steel=0xaca99e,wood=0xdca35d
const width=s=>s.hi-s.lo
export const side77=f=>f.sub(-width(peets)/2,-peets.returnLength/2,pi/2)

export function jade(f,w,h,l,dark=false){
 const c=dark?0x104439:0x19927c
 f.front(0,h*.5,0,w,h,l===2?(dark?0xbfc0a2:0xdee1c9):c,M.STONE)
 if(l!==2)return
 const r=rng(771+w*1349),n=round(w/(dark?.135:.092)),rows=round(h/(dark?.215:.224))
 for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
  const x=w*((i+.5)/n-.5),y=h*(j+.5)/rows
  const color=tint(r.pick(dark?[c,0x14463c,0x16483d]:[c,0x169781,0x209882]),r.b(.817,1.212))
  f.front(x,y,.003,w/n-.004,h/rows-.004,color,M.METAL)
  if(r()<.517)f.front(x,y+h/(2*rows)-.008,.004,w/n-.013,.005,tint(color,1.24),M.METAL)
 }
}
export function huhuMark(roundel=false){
 return pic('75 • '+(roundel?'blade':'name'),274,roundel?274:65,(g,w,h)=>{
  if(roundel){g.fillStyle='#ffdeca';g.beginPath();g.arc(137,137,136,0,2*pi);g.fill()}
  else{g.fillStyle='#ffefde';g.fillRect(0,0,w,h)}
  textFit(g,'Mamahuhu',137,h*.463,roundel?244:257,48,'Fraunces',900,'#014537',-7,true)
  if(!roundel)return
  // Two small running silhouettes beneath the arched name.
  g.fillStyle='#084838'
  for(let s of [-1,1]){
   g.save();g.translate(137,172);g.scale(s,1)
   g.beginPath();g.moveTo(2,-4);g.lineTo(8,-12);g.lineTo(31,-13)
   g.bezierCurveTo(49,-17,37,-26,54,-24);g.lineTo(51,-19)
   g.lineTo(61,-12);g.lineTo(59,-9);g.lineTo(49,-10);g.lineTo(41,1)
   g.lineTo(52,9);g.lineTo(48,11);g.lineTo(33,4);g.lineTo(18,3)
   g.lineTo(9,14);g.lineTo(3,13);g.lineTo(12,-1);g.fill();g.restore()
  }
 })
}
export function peetMark(stamp=false){
 return pic(stamp?'77 • stamp':'77 • plank',stamp?126:368,stamp?148:65,(c,w,h)=>{
  const ink=stamp?'#f9e5b6':'#2a2023'
  if(!stamp){c.fillStyle='#dfbb8b';c.fillRect(0,0,w,h)}
  const x=stamp?63:38,y=stamp?42:33,r=stamp?27:20
  c.save();c.translate(x,y);c.scale(r/20,r/20)
  c.fillStyle=ink;c.fillRect(-21,-20,18,40)
  c.beginPath();c.arc(1,-3,17,-pi/2,pi/2);c.lineTo(-8,14);c.lineTo(-8,-20);c.fill()
  textFit(c,'P',-.5,-1,24,31,'Fraunces',750,stamp?'#815637':'#bc905e',0)
  c.restore()
  textFit(c,stamp?'Peet’s':'Peet’s Coffee',stamp?63:207,stamp?97:33,stamp?118:288,stamp?42:46,'Fraunces',730,ink,-3)
  if(stamp)textFit(c,'COFFEE',63,132,86,15,'Sans',590,ink,17)
 })
}
function beam(f,x,z,w,base,l,face,number){
 const y=2.211
 f.box(x,y,z,w,.321,.086,base,M.PLANK)
 f.front(x,y,z+.047,w-.038,.293,0xffffff,M.SIGN,face)
 if(number){
  const u=x+w*.5+.29
  f.box(u,y,z,.427,.326,.074,fir,M.PLANK)
  sign(f,u,y,z+.044,.359,.247,number,0xe6c792,'Fraunces',600,4)
 }
 if(l===2)for(const s of [-1,1]){
  f.box(x+s*w*.294,y+.145,z+.044,.023,.055,.204,black,M.METAL)
  f.box(x+s*w*.294,y+.149,z+.153,.291,.047,.063,ash,M.METAL)
  f.box(x+s*w*.294,y+.119,z+.139,.258,.011,.042,0xffebc1,M.GLOW)
 }
}
function lintel(f,w){
 f.box(0,2.566,-.017,w-.013,.501,.293,fir,M.PLANK,47)
 f.box(0,2.333,.037,w-.017,.079,.184,0x55483b,M.PLANK)
}
function column(f,x,l,w=.184){
 f.box(x,1.308,.017,w,2.616,.247,fir,M.PLANK)
 if(l===2){
  f.box(x,2.391,.142,w+.012,.425,.016,tint(fir,1.061),M.METAL)
  f.box(x,2.531,.141,.632,.114,.019,tint(fir,1.062),M.METAL)
  for(const a of [-1,1])for(let j of [0,1]){
   f.disk(x+a*(.175+.089*j),2.531,.157,.016,.016,0x504942,M.METAL,7)
   f.disk(x+a*.054,2.312-.085*j,.156,.014,.014,0x473e39,M.METAL,7)
  }
 }
}
function singleDoor(f,s,l,c,h=2.234){
 const {offset:x,recess:d,opening:w,hinge}=s,b=f.sub(x,-d)
 f.flat(x,.015,-.049,w+.061,.366,steel,M.METAL)
 f.flat(x,.02,-.573,w-.025,.741,0x48433c,M.FABRIC)
 for(let j of [-1,1])f.box(x+j*(w*.5+.033),1.175,-.009-d/2,.082,2.341,d+.122,c,M.PLANK)
 f.box(x,(2.347+h)*.5,-.033,w+.176,2.347-h,.148,c,M.PLANK)
 swing(b,l,null,w,h,c,s===mamahuhu?black:steel,hinge,(q,l,k,r)=>{
  if(s!==peets)return
  q.front(0,.132,.061,w-.094,.194,steel,M.METAL)
  if(l)q.front(0,1.584,.067,.42,.495,0xffffff,M.SIGN,peetMark(true))
 })
}
function heater(f,x,w,l){
 f.box(x,2.448,.268,w,.125,.148,0x57483d,M.METAL)
 f.box(x,2.392,.319,w-.026,.05,.11,black,M.METAL)
 if(l===2){
  for(let k of [-1,1])f.box(x+k*(w/2-.035),2.427,.264,.067,.137,.224,steel,M.METAL)
  f.box(x,2.363,.337,w-.16,.008,.037,0xc66c35,M.METAL)
 }
}
function front75(f,l,d){
 const h=width(mamahuhu)*.5
 lintel(f,h*2)
 beam(f,-2.334,d+.213,1.956,fir,l,huhuMark(),'75')
 for(let x of [-h+.068,.588,h-.101])column(f,x,l,x<0?.137:.212)
 singleDoor(f,mamahuhu,l,black,2.247)
 for(const [a,b] of [[-2.898,.474],[.7,h-.213]]){
  const w=b-a,x=(a+b)/2
  f.box(x,.428,-.005,w,.856,.175,chalk,M.MATTE)
  jade(f.sub(x,.087),w,.856,l)
  f.box(x,.029,.098,w,.058,.03,black,M.METAL)
  f.box(x,.862,.035,w,.072,.185,black,M.METAL)
  glazing(f,x,w-.095,.893,2.157,4,black,l,-.007,0,.058,.261)
  f.box(x,2.261,.017,w,.161,.168,chalk,M.MATTE)
  for(const s of [-1,1])f.box(x+s*(w/2-.022),1.535,.021,.044,1.342,.136,chalk,M.MATTE)
 }
 if(!l)return
 for(let x of [-.717,2.052,3.366])heater(f,x,1.043,l)
 const blade=f.sub(-1.849,.511,pi/2)
 blade.pipe([0,2.579,0],[0,2.787,0],.009,black,M.METAL,.009,5)
 for(let a of [0,pi])blade.sub(0,0,a).front(0,2.343,.021,.535,.535,0xffffff,M.SIGN,huhuMark(true))
 if(l===2){
  f.box(-2.419,2.442,.23,.288,.155,.159,black,M.METAL)
  f.box(3.843,2.424,.218,.246,.163,.129,black,M.METAL)
  // Window accessibility decal and string lights attached to the beams.
  f.front(-2.641,1.078,.034,.139,.144,0x2a5580,M.SIGN,pic('75 • access',64,64,(g,w,h)=>{
   g.fillStyle='#ffffff';g.fillRect(0,0,w,h)
   g.strokeStyle='#152143';g.lineWidth=5;g.beginPath();g.arc(28,39,15,.47,4.54);g.stroke()
   g.beginPath();g.moveTo(28,18);g.lineTo(32,36);g.lineTo(44,36);g.lineTo(49,48);g.lineTo(55,48);g.stroke()
   g.fillStyle='#152143';g.beginPath();g.arc(28,10,6,0,2*pi);g.fill()
  }))
  for(let i=0;i<4;i++){
   const x=-4.12+i*2.076
   f.pipe([x,2.462,.194],[x+.921,2.28,3.346],.007,black,M.METAL,.008,4)
   for(let j=0;j<6;j++){
    const t=(j+.55)/6,X=x+t*.921,z=.194+3.152*t,h=2.462-.182*t
    f.pole(X,z,h-.028,.03,.012,black,M.METAL,.012,5)
    f.ball(X,h-.054,z,.018,0xffdda9,M.GLOW,.029,.017,5)
   }
  }
 }
}

function sealedWindow(f,a,b,n,l,woodBase=false){
 const w=b-a,x=(a+b)/2,h=woodBase?.237:.308
 f.box(x,h*.5,-.013,w,h,.174,woodBase?cocoa:stone,woodBase?M.PLANK:M.STONE)
 if(l===2&&!woodBase){
  const count=round(w/.306)
  for(let j=0;j<count;j++)f.front(a+w*(j+.5)/count,h*.5,.079,w/count-.006,h-.008,
   tint(stone,1+.063*sin(j*15+w)),M.STONE)
 }
 glazing(f,x,w-.083,h+.022,2.311,n,cocoa,l,.011,0,.067,.303)
 f.box(x,h+.006,.026,w,.058,.198,cocoa,M.PLANK)
 if(!l)return
 for(let j=0;j<=n;j++){
  const u=a+.0415+(w-.083)*j/n
  f.box(u,1.323,.079,j===0||j===n?.073:.062,2.326-h,.041,tint(cocoa,1.061),M.PLANK,15)
  if(l===2)for(let k of [-1,1])f.box(u+k*.027,1.323,.106,.008,2.329-h,.013,0x9e6a42,M.PLANK,15)
 }
}
function blade77(f,l){
 const q=f.sub(1.042,1.378,pi/2),h=2.23
 q.box(0,h,0,1.342,.263,.061,iron,M.PLANK)
 for(let j of [-1,1]){
  q.pole(j*.409,0,h+.119,.255,.01,iron,M.METAL)
  q.sub(0,0,j<0?pi:0).front(0,h,.035,1.324,.24,0xffffff,M.SIGN,peetMark())
 }
}
function collector(f,l){
 // The beam and the middle post continue across the two banks of clear
 // glass on Los Trancos. There is no second entrance here.
 const h=peets.returnLength*.5
 lintel(f,h*2)
 for(let x of [-h+.081,-.014])column(f,x,l)
 sealedWindow(f,-h+.175,-.112,4,l)
 sealedWindow(f,.08,h-.131,4,l)
 if(l){
  const q=f.sub(.357,1.52,pi/2)
  q.box(0,2.248,0,1.216,.247,.069,iron,M.PLANK)
  for(let s of [1,-1]){
   q.pole(s*.378,0,2.365,.192,.012,iron,M.METAL)
   q.sub(0,0,s<0?0:pi).front(0,2.248,.038,1.181,.224,0xffffff,M.SIGN,peetMark())
  }
 }
}
function highStreet(f,l,d,s){
 const h=width(s)*.5,step=h*.5,eye=s===forEyes,c=eye?0x754c33:cocoa
 lintel(f,h*2)
 for(let j=0;j<=4;j++)column(f,(j-2)*step+(j===0?.09:j===4?-.09:0),l,j===0?.204:.177)
 sealedWindow(f,-h+.197,s.offset-.623,2,l,eye)
 singleDoor(f,s,l,c)
 sealedWindow(f,s.offset+.631,-step-.101,1,l,eye)
 for(let j=1;j<=3;j++)sealedWindow(f,(j-2)*step+.095,(j-1)*step-(j===3?.189:.096),4,l,eye)
 if(eye){
  for(const [x,label,unit,w] of [[-h+.381,'FOR EYES','83',2.537],[4.889,'OPTOMETRIST','82',2.863]]){
   beam(f,x,d+.211,w,fir,l,pic(unit+' • beam',312,43,(c,w,h)=>{
    c.fillStyle='#574336';c.fillRect(0,0,w,h)
    c.strokeStyle='#f3f2e8';c.lineWidth=1.8;c.strokeRect(2,2,w-4,h-4)
    textFit(c,label,154,21.6,unit==='82'?272:211,28,'Sans',770,'#fffef7',0)
   }),unit)
  }
  if(l){
   const q=f.sub(-3.738,.824,pi/2)
   q.box(0,2.239,0,.876,.219,.058,fir,M.PLANK)
   for(let s of [-1,1]){
    q.pole(.286*s,0,2.338,.264,.009,iron,M.METAL,.008,6)
    sign(q.sub(0,0,s<0?pi:0),0,2.238,.033,.774,.123,'FOR EYES',chalk,'Sans',740,3)
   }
   const decal=f.sub(3.212,0)
   decal.front(0,1.559,.052,1.062,.177,0x293139,M.MATTE)
   sign(decal,0,1.554,.055,.955,.153,'FOR EYES',chalk,'Sans',710,1)
  }
 }else{
  beam(f,s.offset+.235,d+.215,2.896,iron,l,peetMark())
  sign(f,s.offset,2.324,.089,.196,.087,'77',0xe3b569,'Fraunces',640,13)
  if(l){
   blade77(f,l)
   heater(f,-h+1.163,1.053,l)
   heater(f,.036,1.319,l)
   f.box(-h+.41,2.454,.218,.21,.129,.169,black,M.METAL)
  }
 }
}
export function coastalFront(f,v,l){
 if(v.scene==='huhu'){
  front75(f,l,v.d)
  patio75(f,l)
 }
 else if(v.scene==='eyes')highStreet(f,l,v.d,forEyes)
 else{
  highStreet(f,l,v.d,peets)
  collector(side77(f),l)
  patio77(f,l)
 }
}

// All patio furniture fits along the wall. Leave the promenade between
// these seats and the outer line of posts clear all the way to Books Inc.
export const coffeeTables=[
 ['return',-1.617,22,0],['return',1.448,0,23],
 ['front',-.278,0,0],['front',6.218,0,33]
]
function slatChair(q,l,c){
 q.box(0,.435,0,.418,.052,.434,c,M.METAL)
 q.box(0,.731,-.203,.427,.289,.048,c,M.METAL)
 for(const k of [-1,1]){
  q.pipe([k*.211,0,.21],[k*.207,.622,.148],.016,c,M.METAL,.016,5)
  q.pipe([k*.211,0,-.233],[k*.201,.878,-.202],.016,c,M.METAL,.016,5)
  q.pipe([k*.207,.622,.148],[k*.204,.645,-.209],.017,c,M.METAL,.017,6)
 }
 if(l===2)for(let i=-3;i<4;i++)q.front(0,.731+i*.031,-.177,.394,.01,tint(c,.804),M.FABRIC)
}
export function patio75(f,l,g,dine){
 for(const [i,x] of picnic.entries()){
  const q=f.sub(x,.665)
  if(g){g.rect(q,0,0,1.609,1.093,.038);continue}
  if(dine){
   if(i===1){
    dine(q.sub(-.605,-.216,-pi/2),36)
    dine(q.sub(.605,-.213,pi/2),31)
   }
   continue
  }
  if(!l)continue
  q.box(0,.745,0,.743,.054,1.101,wood,M.MAPLE)
  if(i===1){
   q.pole(.071,-.183,.776,.023,.083,chalk,M.GLAZE,.132,12)
   q.pole(.071,-.183,.799,.004,.118,0xd4732f,M.MATTE,.11,12)
   for(let s of [-1,1]){
    q.pole(s*.213,s*.232,.773,.156,.044,0xe4aa61,M.GLAZE,.052,8)
    q.pole(s*.213,s*.232,.929,.012,.057,chalk,M.MATTE,.059,8)
    q.pipe([s*.214,.938,s*.232],[s*.222,.997,s*.243],.004,black,M.METAL,.004,5)
   }
  }
  for(let s of [-1,1]){
   q.pole(0,s*.336,.004,.028,.124,iron,M.METAL,.117,8)
   q.pole(0,s*.336,.031,.698,.041,iron,M.METAL,.041,8)
   if(i===2){
    slatChair(q.sub(s*.573,s*.076,s*(pi/2-.104)),l,0xf0b72f)
    continue
   }
   q.box(s*.611,.444,0,.307,.043,1.067,wood,M.MAPLE)
   for(let j of [-1,1])for(let k of [-1,1]){
    q.beam([s*.611+k*.14,.004,j*.394],[s*.611+k*.084,.43,j*.396],.029,.029,iron,M.METAL)
   }
  }
 }
}
export function patio77(f,l,g,dine){
 for(let [face,x,a,b] of coffeeTables){
  const q=(face==='return'?side77(f):f).sub(x,.673)
  if(g){g.rect(q,0,0,1.561,.612,.045);continue}
  if(!dine){
   if(!l)continue
   q.pole(0,0,.019,.688,.032,iron,M.METAL,.033,7)
   q.pole(0,0,.708,.035,.387,iron,M.METAL,.389,16)
   if(l===2)for(let j=0;j<4;j++){
    const p=q.sub(0,0,j*pi/2)
    p.pipe([0,.184,0],[0,.026,.319],.019,iron,M.METAL,.019,6)
    p.pipe([0,.509,0],[0,.708,.265],.017,iron,M.METAL,.017,6)
   }
  }
  for(let k of [-1,1]){
   const seat=q.sub(k*.546,.058*sin(x*13+k*2),k*pi/2+.114*cos(x*17+k*3)),person=k<0?a:b
   if(dine){if(person)dine(seat,person);continue}
   slatChair(seat,l,iron)
   if(person){
    q.pole(k*.197,.012,.743,.136,.041,0xd9bd8d,M.MATTE,.052,9)
    q.pole(k*.197,.012,.879,.017,.059,iron,M.MATTE,.057,9)
   }
  }
 }
}
