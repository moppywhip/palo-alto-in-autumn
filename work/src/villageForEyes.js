// 83 Coastal Oak. Soft maple, bright modular showcases, the angled
// four-sided sample display and the stepped optician's desk.
import {M,pi,round,tint,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {framePair} from './university415Frames.js'
import {glass} from './display.js'
import {envelope} from './villageRoom.js'
import {forEyes as room,panels83} from './villageCoastalPlan.js'

const birch=0xc2aa93,sand=0xa98e6d,cream=0xe1d8c9,white=0xf5f5eb,ink=0x26242a,
 walnut=0x69482e,chrome=0xbebfc0,slate=0x525054,brass=0xa19065,navy=0x183248

// Each suspended row has its own stand behind the lenses. Keep the fine
// wire rims legible in the long cases without extruding hundreds of pairs.
function frames(k,sun){
 return pic('83 • frames '+k+' '+sun,392,55,(g,w,h)=>{
  const r=rng(k+(sun?452:221)),tints=['#573629','#1c1f27','#324751','#51363b','#685549']
  for(let i=0;i<5;i++){
   if(r()<.05)continue
   const x=w*((i+.5)/5),y=26+r.b(-1,1),a=r.b(10,13),b=r.b(7,10),t=r.b(-1,1)
   const rim=r.pick(['#171619','#372725','#1a262e','#5c3936','#926140','#342229','#5c5650'])
   g.lineWidth=r.b(1.25,3.16)
   g.strokeStyle=rim;g.fillStyle=sun?r.pick(tints):'#bed3e32e'
   g.beginPath();g.moveTo(x-6,y-2);g.quadraticCurveTo(x,y-5,x+6,y-2);g.stroke()
   for(const s of [-1,1]){
    g.save();g.translate(x+(a+3)*s,y);g.scale(s,1);g.rotate(-.037*t)
    g.beginPath();g.moveTo(-a,-b*.36)
    g.bezierCurveTo(-a,-b-2,a,-b-3*t,a+2*t,-b*.48)
    g.bezierCurveTo(a+2,b*1.4,-a,b*1.69,-a,-b*.36);g.closePath()
    g.fill();g.stroke()
    g.beginPath();g.moveTo(a+1,-3);g.lineTo(a+5,-7);g.stroke()
    g.fillStyle='#f1f1ec93';g.fillRect(-6,-5,6,1.4)
    g.restore()
   }
  }
 })
}
function cabinet(q,w,count,l,start=0,sun=false){
 const cell=w/count
 q.box(0,.229,0,w,.449,.394,birch,M.MAPLE)
 q.box(0,.059,.013,w+.014,.112,.414,sand,M.PLANK)
 q.box(0,1.26,-.101,w,1.681,.153,tint(birch,.98),M.PLANK)
 q.box(0,2.13,-.003,w+.025,.123,.411,birch,M.PLANK)
 q.box(0,.476,.002,w+.019,.058,.399,cream,M.METAL)
 for(let i=0;i<count;i++){
  const p=q.sub(cell*(i+.5-count*.5),-.018)
  if((i+start)%6===2){
   p.front(0,1.288,.007,cell-.052,1.554,0xc9c9bb,M.MIRROR)
   continue
  }
  p.front(0,1.286,.009,cell-.039,1.558,0xa9b3bd,M.GLOW)
  if(!l)continue
  p.box(0,.287,.222,cell-.027,.336,.016,tint(birch,1.027),M.PLANK)
  p.box(0,.367,.248,.107,.016,.038,chrome,M.CHROME)
  p.box(0,2.054,.091,cell-.069,.027,.191,0xfff6e7,M.GLOW)
  for(let j=0;j<11;j++){
   const y=.581+j*.134
   if(l===2&&j%2===0)p.box(0,y-.058,.11,cell-.031,.012,.171,0xb7bab2,M.METAL,17)
   p.front(0,y,.171,cell-.051,.118,0xffffff,M.SIGN,frames((j*3+i*5+start)%8,sun||j>=8))
  }
  glass(p,0,cell-.019,.489,2.031,.188,.076)
 }
}
function mirror(q,l){
 q.pole(0,0,.001,.019,.088,chrome,M.CHROME,.071,11)
 q.pole(0,0,.012,.224,.011,chrome,M.CHROME,.009,9)
 q.pipe([0,.242,-.024],[0,.242,.018],.114,chrome,M.CHROME,.115,24)
 q.disk(0,.242,.021,.108,.108,0xe0ded5,M.MIRROR,21)
 if(l===2)q.ring(0,.242,.025,.104,.104,.008,chrome,M.CHROME,19,0,pi*2)
}
function trays(q,l){
 q.box(0,.022,0,.428,.036,.245,ink,M.METAL)
 q.flat(0,.043,0,.407,.231,cream,M.FABRIC)
 if(l)for(let i=0;i<4;i++)framePair(q.sub(i%2?.096:-.098,i>1?.086:-.024,0,.044),l,421+i,false)
}
function chair(q,l){
 q.box(0,.449,0,.431,.058,.434,slate,M.FABRIC)
 q.box(0,.71,-.211,.424,.279,.062,slate,M.FABRIC)
 if(!l)return
 for(let s of [-1,1]){
  const x=s*.197
  q.pipe([x,.022,-.224],[x,.022,.194],.011,ink,M.METAL,.011,5)
  q.pipe([x,.022,.194],[x,.412,.192],.012,ink,M.METAL,.011,5)
  q.pipe([x,.022,-.224],[x,.717,-.218],.011,ink,M.METAL,.011,5)
 }
}
function bench(q,w,h,d,l){
 q.box(0,.067,0,w-.055,.127,d-.06,sand,M.PLANK)
 q.box(0,h*.5,0,w,h-.069,d,birch,M.MAPLE)
 q.box(0,h-.025,0,w+.021,.049,d+.037,cream,M.LIMESTONE)
 if(!l)return
 const n=round(w/.582)
 for(let j=0;j<n;j++){
  const x=(j+(1-n)*.5)*w/n
  q.box(x,h*.519,.5*d+.011,w/n-.024,h-.224,.017,tint(birch,1.049),M.PLANK,31)
  q.box(x,h-.196,.5*d+.035,.101,.011,.044,brass,M.METAL)
 }
}
function flowers(q,l){
 q.pole(0,0,.002,.153,.075,0x845a3e,M.GLAZE,.104,10)
 q.pole(0,0,.141,.025,.112,walnut,M.PLANK,.114,10)
 for(let j=0;j<6;j++){
  const t=q.sub(0,0,j*2.399)
  t.beam([0,.139,0],[.177,.163+.032*(j%3),.04],.026,.056,j%2?0x336041:0x567437,M.SHRUB)
 }
 for(let s of [-1,1]){
  q.pipe([0,.168,0],[s*.088,.435,.014],.005,0x4a6229,M.MATTE,.004,5)
  for(let i=0;i<3;i++){
   const p=q.sub(s*(.088-i*.014),.014+i*.011,s*.213, .439-.051*i)
   for(let k=0;k<(l===2?5:3);k++){
    const a=2*pi*k/5
    p.disk(.022*Math.cos(a),.018*Math.sin(a),k*.002,.023,.017,white,M.MATTE,7)
   }
   p.disk(0,.002,.011,.011,.011,0xe0b849,M.METAL,6)
  }
 }
}
function display(q,w,d,l,second=false){
 // A-frame merchandising stands. Angle the face of the lit presentation
 // deck so that the bottom rows sit nearer the shopper.
 q.box(0,.401,0,w*.531,.771,d*.474,birch,M.PLANK)
 q.box(0,.782,0,w,.052,d,sand,M.PLANK)
 q.box(0,.064,0,w*.547,.098,d*.486,sand,M.METAL)
 for(let a of [0,pi]){
  const p=q.sub(0,0,a),h=w*.5-.021
  const z=y=>d*(.485-y*.291),r=y=>.803+.533*y
  p.b.quad(p.p(-h,r(0),z(0)),p.p(h,r(0),z(0)),p.p(h,r(1),z(1)),p.p(-h,r(1),z(1)),0xb6bcc1,M.GLOW)
  for(let s of [-1,1]){
   const t=p.sub(h*s,0,pi/2)
   t.beam([z(0),r(0),0],[z(1),r(1),0],.055,.053,birch,M.MAPLE)
   t.box(0,1.083,0,.037,.544,.039,sand,M.METAL)
  }
  if(!l)continue
  for(let j=0;j<5;j++){
   const y=r((j+.45)/5),depth=z((j+.45)/5)
   const width=w-.09,n=second?8:7
   p.box(0,y-.036,depth+.041,w-.051,.009,.093,cream,M.METAL,17)
   if(l===2)for(let k=0;k<n;k++){
    const x=width*((k+.5)/n-.5)
    if((k*5+j*8+(second?7:0))%23===2)continue
    const stand=p.sub(x,depth+.067,0,y-.029)
    stand.box(0,.01,-.032,.039,.019,.049,white,M.MATTE,25)
    framePair(stand,1,(second?915:63)+k+j*17,second&&j===4)
   }else{
    for(let k of [-1,1])p.front(k*.245*w,y,depth+.059,w*.483,.114,0xffffff,M.SIGN,frames(1+j,second))
   }
  }
 }
 q.box(0,1.343,0,w,.037,.4*d,birch,M.MAPLE)
 q.box(0,1.561,0,.032,.421,.031,chrome,M.CHROME)
 for(let a of [0,pi]){
  const p=q.sub(0,0,a)
  glass(p,0,w,1.354,1.751,.185*d,.081)
  if(!l)continue
  for(let j=0;j<2;j++){
   const y=1.372+j*.168
   p.box(0,y,.094,w,.014,.174,chrome,M.METAL)
   for(let k of [-1,0,1])framePair(p.sub(k*w*.271,.134,0,y+.011),1,23+j*19+k*7,j===1)
  }
 }
 q.box(0,1.766,0,w,.028,.391*d,cream,M.METAL)
 if(l&&!second)flowers(q.sub(0,0,0,1.781),l)
}
function monitor(p,l){
 p.box(0,.015,0,.186,.027,.128,slate,M.METAL)
 p.box(0,.119,-.027,.039,.233,.042,slate,M.METAL)
 p.box(0,.245,0,.372,.233,.034,ink,M.METAL)
 p.front(0,.249,.018,.343,.206,0x648592,M.GLOW)
 if(l===2){
  p.front(.004,.237,.021,.31,.16,0xbbbdb6,M.MATTE)
  for(let j=0;j<4;j++)p.front(-.037,.297-j*.037,.022,.18-j*.019,.009,slate,M.MATTE)
  p.box(.023,.018,.159,.349,.018,.123,ink,M.METAL)
  for(let j=0;j<4;j++)p.flat(.025,.029,.121+j*.023,.337,.019,slate,M.METAL)
  p.ball(.274,.025,.168,.029,slate,M.METAL,.019,.054,7)
 }
}
function office(f,l){
 // Fit a low stair-stepped counter between the exam rooms and the first
 // island. Keep the openings in the work surface clear for a seated pair.
 f.box(-3.024,1.341,-7.758,9.239,2.781,.213,0xe7dbcc,M.MATTE)
 f.box(1.516,1.327,-9.81,.151,2.753,4.213,cream,M.MATTE)
 for(let x of [-6.266,-.235]){
  f.box(x,1.061,-7.608,1.002,2.109,.108,sand,M.PLANK)
  f.box(x,1.029,-7.537,.941,2.04,.039,birch,M.PLANK)
  f.box(x+.342,.959,-7.499,.143,.035,.072,chrome,M.CHROME)
 }
 const ledge=f.sub(-4.12,-6.438)
 for(let i=-1;i<=1;i++){
  const w=1.108,x=i*2.26
  bench(ledge.sub(x,-.123),w,.847,.708,l)
  bench(ledge.sub(x,.156),w,.833,.462,l)
  if(!l)continue
  const q=ledge.sub(x,.197,0,.834)
  // Glass plinth for the sample drawers.
  q.box(0,.143,.023,w-.027,.286,.015,slate,M.METAL)
  q.box(0,.282,.158,w-.016,.011,.248,chrome,M.CHROME)
  glass(q,0,w,.003,.287,.296,.078)
  for(let j of [-1,0,1]){
   q.box(j*.309,.011,.134,.297,.016,.234,cream,M.FABRIC)
   framePair(q.sub(j*.309,.16,0,.02),1,i*503+j*33+8,true)
  }
  for(let j=0;j<(i<0?2:i===0?5:1);j++){
   const r=q.sub(-.213,.128,.029*Math.sin(j*5),.309+j*.051)
   r.box(0,0,0,.384,.045,.313,ink,M.METAL)
   r.box(0,.002,.159,.081,.017,.009,slate,M.METAL)
  }
  if(i!==1)monitor(q.sub(.233,-.11,pi+.092,.017),l)
 }
 for(let i of [-1,1]){
  const q=ledge.sub(i*1.129,0)
  q.box(0,.776,.039,1.162,.075,.749,cream,M.LIMESTONE)
  chair(q.sub(0,.576,pi),l)
  if(l){
   mirror(q.sub(.357,.049,0,.814),l)
   trays(q.sub(-.161,.096,.22,.815),l)
  }
 }
 if(!l)return
 const storage=ledge.sub(1.055,-1.175)
 storage.box(0,1.478,.007,2.859,1.373,.053,sand,M.PLANK)
 storage.front(0,1.78,.041,2.78,.684,0xbabec5,M.GLOW)
 for(let j=0;j<4;j++){
  for(let k of [-1,0,1])storage.front(k*.901,1.526+j*.161,.074,.896,.14,0xffffff,M.SIGN,frames((j*2+1+k)%8,j===3||k===0))
  storage.box(0,1.46+j*.161,.044,2.754,.006,.108,chrome,M.METAL,17)
 }
 const notices=ledge.sub(-1.036,-1.166)
 notices.box(0,1.598,.013,1.193,.979,.047,cream,M.PLANK)
 for(let i of [-1,0,1])for(let j of [0,1]){
  const p=notices.sub(i*.346,.039,0,1.389+j*.435)
  p.front(0,0,.004,.269,.362,white,M.MATTE)
  p.front(0,.14,.006,.189,.017,navy,M.MATTE)
  for(let r=0;r<9;r++)p.front(0,.077-r*.023,.007,r%3?.209:.174,.006,slate,M.MATTE)
 }
 for(let j=-1;j<=1;j++)for(let i=0;i<4;i++){
  storage.box(j*.828,1.091-i*.201,.04,.802,.19,.044,birch,M.MAPLE)
  storage.box(j*.828,1.099-i*.201,.088,.077,.018,.048,brass,M.METAL)
 }
}
function fitting(q,l){
 q.box(0,.761,0,.753,.061,1.427,cream,M.MAPLE)
 q.box(0,.379,0,.427,.741,1.113,birch,M.PLANK)
 for(let s of [-1,1]){
  chair(q.sub(s*.651,.178,s*pi/2),l)
  if(!l)continue
  mirror(q.sub(s*.197,-.413,s*pi/2, .794),l)
 }
 if(l)trays(q.sub(0,.233,pi/2,.795),l)
}
export function opticalStock(f,l){
 envelope(f,room,0xccad85,cream,cream,0xebe3d4,sand)
 office(f,l)
 cabinet(f.sub(-7.378,-3.787,-pi/2),6.53,6,l,0,true)
 cabinet(f.sub(7.425,-6.021,pi/2),9.509,9,l,5)
 cabinet(f.sub(4.534,-11.683),5.883,6,l,12)
 display(f.sub(-2.387,-3.376),1.619,1.336,l)
 display(f.sub(.392,-4.52,pi/2),1.691,1.513,l,true)
 for(const s of [-1,1]){
  const p=f.sub(.392,-4.52+s*1.292,s>0?0:pi)
  bench(p,1.487,.8,.881,l)
  if(l){
   mirror(p.sub(.361,.037,0,.801),l)
   trays(p.sub(-.193,.036,0,.801),1)
  }
 }
 fitting(f.sub(4.384,-8.114),l)
 for(let s of [-1,1])fitting(f.sub(4.35,-4.636+s*.742),l)
 for(let j=0;j<4;j++)chair(f.sub(-3.936+j*.531,-.61+.024*Math.sin(j*3.83),pi+.046*Math.cos(j)),l)
 for(let [i,x] of [.043,2.885,6.028].entries()){
  const q=f.sub(x,-.74,pi),w=i===2?2.171:2.783
  bench(q,w,.832,.876,l)
  if(!l)continue
  for(let k of [-1,1]){
   const p=q.sub(k*w*.244,0,0,.837)
   p.box(0,.317,0,w*.473,.633,.034,cream,M.METAL)
   for(let side of [-1,1]){
    const board=p.sub(0,0,side<0?pi:0)
    board.front(0,.324,.019,w*.421,.523,0xa8b4bb,M.GLOW)
    for(let j=0;j<4;j++)board.front(0,.123+j*.134,.133,w*.399,.132,0xffffff,M.SIGN,frames((i+j+side+1)%8,i===2))
    glass(board,0,w*.45,0,.641,.164,.069)
    board.box(0,.657,.079,w*.472,.031,.161,sand,M.METAL)
   }
  }
 }
 if(!l)return
 for(let i=-12;i<13;i++)f.box(i*.609,2.741,-5.969,.013,.013,11.918,sand,M.METAL,32)
 for(let z=-.618;z>-11.947;z-=.611)f.box(0,2.738,z,15.278,.009,.013,sand,M.METAL,32)
 for(let [x,z]of panels83){
  f.box(x,2.727,z,1.204,.035,.604,chrome,M.METAL)
  f.box(x,2.703,z,1.161,.012,.559,0xfbf7dc,M.GLOW)
  if(l===2)for(let j=-5;j<=5;j++)f.box(x+j*.096,2.698,z,.009,.015,.562,cream,M.METAL,32)
 }
 const lintel=f.sub(-3.081,-7.452)
 lintel.box(0,2.369,.007,1.716,.262,.071,navy,M.PLANK)
 sign(lintel,0,2.368,.048,1.479,.204,'FOR EYES',white,'Sans',720,4)
}
