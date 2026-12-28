// Steam, 209 University Avenue. Stucco and bronze at the street, a
// covered table bay and a second line of glazing back at the entrance.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'
import {steam,steamFrame,frontDoor} from './steamPlan.js'
import {dining209,steamKitchen} from './steamer.js'
const wine=0x773d34,copper=0x985143,ivory=0xede1cd,cream=0xf6efda
const ash=0xb37d50,oak=0x955935,teak=0x683c26,walnut=0x482919
const iron=0x252126,black=0x242121,alum=0xa99a87,gold=0xba8850
const wood=M.MAPLE,metal=M.METAL,wall=M.STUCCO
// The letters stand proud of the panel. The strokes on the angled
// characters keep their width when seen side-on from the theatre.
function wordmark(f,l){
 const mark=f.sub(1.012,.157,0,4.634),step=.703
 if(!l){
  sign(f,1.012,4.634,.172,3.356,.563,'STEAM',wine,'Sans',506,27,false,true)
  return
 }
 const q=(i)=>mark.sub((i-2)*step,0)
 const c=0x7a3c34
 const stroke=(a,x,y,X,Y,w=.051)=>a.beam([x,y,.068],[X,Y,.068],w,.098,c,metal)
 const S=q(0)
 // Sweep the two bowls of the S as a single extrusion. Compute each
 // join once so neighboring stroke segments cannot shimmer at a seam.
 const pts=[]
 for(let [t,u,v,w] of [
  [[.123,.141],[.091,.261],[-.151,.246],[-.138,.103]],
  [[-.138,.103],[-.129,-.029],[.153,.048],[.143,-.113]],
  [[.143,-.113],[.133,-.249],[-.112,-.254],[-.144,-.128]]
 ]){
  for(let i=0;i<10;i++){
   const a=i/10,b=1-a
   pts.push([0,1].map(j=>b*b*b*t[j]+3*b*b*a*u[j]+3*b*a*a*v[j]+a*a*a*w[j]))
  }
 }
 pts.push([-.144,-.128])
 let prev
 for(let j=0;j<pts.length;j++){
  const [x,y]=pts[j],p=pts[j-1]||pts[j],n=pts[j+1]||pts[j]
  const a=Math.atan2(n[1]-p[1],n[0]-p[0])
  const next=[[-1,.117],[1,.117],[1,.019],[-1,.019]].map(([s,z])=>S.p(x-.026*sin(a)*s,y+.026*cos(a)*s,z))
  if(prev)for(let h=0;h<4;h++){
   const k=(h+1)%4
   S.b.quad(prev[h],next[h],next[k],prev[k],c,metal)
  }
  if(!j)S.b.quad(...next,c,metal)
  if(j===pts.length-1)S.b.quad(...next.slice().reverse(),c,metal)
  prev=next
 }
 stroke(q(1),-.168,.212,.168,.212)
 stroke(q(1),0,-.237,0,.187)
 stroke(q(2),-.13,-.237,-.13,.237)
 for(let i of [-1,0,1])stroke(q(2),-.103,.212*i,i===0?.104:.138,.212*i)
 for(let s of [-1,1]){
  stroke(q(3),s*.174,-.229,0,.229,.055)
  stroke(q(4),s*.185,-.236,s*.185,.239)
  stroke(q(4),s*.167,.229,0,-.215,.048)
 }
 stroke(q(3),-.105,-.067,.105,-.067,.042)
 for(let i=0;i<5;i++)for(let v of [-1,1])
  q(i).pipe([0,.154*v,-.025],[0,.154*v,.036],.009,walnut,metal,.009,6)
 f.box(1.029,4.278,.162,3.361,.021,.024,c,metal)
}
function lunchMenu(){
 return pic('steam209.menu',356,474,(g,w,h)=>{
  g.fillStyle='#f9f4e9';g.fillRect(0,0,w,h)
  textFit(g,'S T E A M',w/2,29,184,23,'Sans',500,'#663127',3)
  textFit(g,'209  UNIVERSITY  AVENUE',178,51,215,10,'Sans',600,'#956443',1.4)
  const dishes=['Shanghai Soup Dumplings','Har Gow','Chive Dumplings','Pork Siu Mai','BBQ Pork Buns','Sticky Rice in Lotus Leaf','Garlic String Beans','Honey Walnut Prawns','Spicy Wontons','Scallion Pancake','Dan Dan Noodles','Egg Custard Buns']
  for(let i=0;i<12;i++){
   const x=65+i%3*113,y=104+Math.floor(i/3)*99
   g.fillStyle='#b97d4a';g.beginPath();g.arc(x,y,31,0,2*pi);g.fill()
   g.fillStyle='#6e412a';g.beginPath();g.arc(x,y,27,0,2*pi);g.fill()
   for(let j=0;j<4;j++){
    const u=x+(j%2?11:-11),v=y+(j>1?11:-11)
    g.beginPath();g.arc(u,v,10,0,2*pi);g.fillStyle=['#e7dec6','#ece5d9','#adbd82','#e3ad58','#f8f2e5','#626530','#618329','#b96834','#d79755','#b98131','#b56537','#e6bc77'][i];g.fill()
    g.beginPath();g.arc(u+1,v-3,3,0,2*pi);g.fillStyle='#fff8';g.fill()
   }
   textFit(g,dishes[i],x,y+44,108,12,'Sans',600,'#482719',0)
  }
 })
}
function street(f,l){
 const top=5.936,H=3.013
 for(let s of [-1,1]){
  f.box(s*3.007,top/2,-.867,.32,top,2.23,wine,wall)
  f.box(s*3.008,.069,.157,.313,.151,.201,teak,M.STONE)
  f.box(s*3.008,top,.075,.346,.058,.411,copper,metal)
 }
 f.box(0,5.815,-.027,5.737,.251,.46,wine,wall)
 f.box(0,5.958,-.051,5.744,.056,.507,copper,metal)
 f.box(0,4.788,-.197,5.711,1.877,.673,ivory,wall)
 f.box(0,3.448,-.427,5.72,.864,.6,0xded1bc,wall)
 f.box(0,3.021,-.119,5.632,.046,.116,0xc3b49c,metal)
 if(l){
  for(let i=-1;i<=1;i++)f.box(1.353*i,4.779,.141,.008,1.76,.011,0xc0b49a,wall)
  for(let i=-13;i<=13;i++){
   const h=.251+sin(i*1.674)*.034
   f.pipe([i*.207,3.849,-.031],[i*.207,3.849-h,-.031],.004,0xbeafa1,metal,.004,4)
   f.pole(i*.207,-.031,3.821-h,.038,.009,i%4?cream:alum,i%4?M.GLOW:metal,.008,5)
  }
  const panel=f.sub(-2.764,-.92,-pi/2)
  panel.box(0,1.609,0,.957,1.161,.042,alum,M.METAL)
  panel.front(0,1.61,.023,.898,1.128,cream,M.SIGN,lunchMenu())
  f.box(-2.996,1.642,.262,.339,.527,.042,alum,M.METAL)
  f.front(-2.996,1.642,.286,.31,.492,cream,M.SIGN,lunchMenu())
  f.box(-2.728,2.614,-1.795,.162,.365,.178,iron,metal)
 }
 wordmark(f,l)
 sign(f,-2.014,2.746,-2.063,.434,.155,'209',cream,'Sans',500,3)
 f.box(0,3.167,-1.253,5.736,.279,2.236,0x945035,wood)
 for(let i=-1;i<=1;i++)down(f,i*1.884,-1.187,3.028,l)
 for(let s of [-1,1]){
  f.box(2.82*s,1.523,-1.172,.048,3.055,2.062,s<0?ivory:teak,s<0?wall:wood)
  if(l)f.box(2.792*s,.078,-1.14,.061,.152,2.23,teak,M.STONE)
 }
 // A security grille is rolled away during service. Its guides run
 // down either side of the opening, in front of the patio tables.
 for(let s of [-1,1])f.box(2.79*s,H/2,-.061,.077,H,.087,black,metal)
 f.flat(0,.0018,-1.131,5.747,2.279,0x8b7863,M.SLATE)
 f.flat(steam.door,.008,-1.228,1.205,1.453,0x49423c,M.FABRIC)
 const {recess}=steam
 frontDoor(f.b,l)
 const p=f.sub(0,-recess)
 glazing(p,.712,4.137,.067,2.479,4,teak,l,.004,0,.053,.269)
 glazing(p,.006,5.594,2.482,3.178,5,teak,l,.002,0,.047,.219)
 p.box(-2.728,1.419,0,.22,2.864,.16,walnut,wood)
 p.box(2.818,1.569,0,.232,3.145,.23,walnut,wood)
 p.box(.716,.064,.012,4.134,.117,.126,teak,wood)
 if(l)for(let i=0;i<4;i++){
  let x=.712+(i-1.5)*1.03425
  for(let y of [.269,1.197,2.354]){
   p.box(x+.477,y,.026,.058,.093,.131,alum,M.CHROME)
  }
  if(i===0)p.pole(x-.389,.102,.9,.451,.014,gold,metal,.014,7)
 }
}
function down(f,x,z,y,l){
 if(l)f.pole(x,z,y-.037,.041,.085,black,metal,.081,9)
 f.pole(x,z,y-.044,.012,.063,0xffecd2,M.GLOW,.062,9)
}


// The slats turn the corner of the extractor and break into pendant
// lights over the left seating. Open clerestory above the kitchen bar.
function hall(f,l){
 const r=rng(20909),z=-13.527
 const w=5.93,H=4.648
 f.box(0,H+.089,z,w+.221,.178,22.706,0x94532c,wood)
 f.box(0,3.832,-2.212,w+.033,1.677,.176,0xa45a31,wood)
 f.box(0,1.94,-23.994,w+.053,5.976,.252,0x807163,wall)
 for(let s of [-1,1]){
  f.box(3.064*s,H/2,-13.069,.18,H+.106,22.329,0xf4e8d2,wall)
  f.box(2.966*s,.177,-13.049,.036,.341,21.834,walnut,wood)
  f.box(2.957*s,.382,-11.359,.044,.081,18.373,oak,wood)
  f.box(s*2.881,H-.039,-11.213,.224,.135,17.825,walnut,wood)
  if(l)for(let j=0;j<7;j++){
   f.box(s*2.907,.577,-3.185-j*1.786,.122,1.025,1.753,tint(ash,r.b(.861,1.092)),wood)
   f.box(s*2.853,1.103,-3.185-j*1.786,.155,.052,1.755,oak,wood)
  }
 }
 f.flat(0,.002,-13.052,5.998,21.695,0x937764,M.PLANK)
 if(l){
  for(let i=0;i<22;i++){
   let x=(i-10.5)*.269
   for(let j=0;j<4;j++){
    const d=2.184+j*3.397
    f.flat(x,.006,-d-1.698,.263,3.386,tint(0x8a7868,r.b(.853,1.177)),M.PLANK)
   }
  }
  f.box(0,H-.045,-11.408,4.751,.134,3.118,ash,wood)
  f.box(0,H-.128,-11.408,4.633,.046,3.007,0xfff5df,M.GLOW)
  for(let s of [-1,1]){
   f.box(1.836*s,H-.03,-6.408,.128,.085,3.768,walnut,metal)
   for(let j=0;j<5;j++){
    let z=-3.292-j*1.462
    for(let u of [-1,1])down(f,s*1.002+.119*u,z,H,l)
   }
  }
  for(let j=0;j<7;j++){
   const d=3.551+1.726*j
   const X=-2.724
   for(let i=0;i<3;i++){
    const D=d+.132*i
    f.box(X-.103,2.868,-D,.203,3.431,.098,tint(0x744227,r.b(.885,1.16)),wood)
    f.box(X+.009,2.868,-D,.021,3.422,.096,0xbd7846,wood)
   }
   const y=2.424+sin(j*2.89)*.207
   f.pole(-2.247,-d,H-.049,.063,.079,iron,metal,.067,7)
   f.pole(-2.247,-d,y+.984,H-1.005-y,.007,black,metal,.007,5)
   f.box(-2.247,y+.523,-d,.164,1.063,.153,0xffe9bd,M.GLOW)
   for(let u of [-1,1]){
    f.box(-2.247,y+.518,-d+u*.087,.183,1.118,.037,oak,wood)
    f.box(-2.149,y+.518,-d+u*.073,.031,1.118,.052,ash,wood)
   }
  }
  for(let j=0;j<6;j++){
   const d=3.528+j*1.813
   f.box(2.942,2.814,-d,.066,3.278,.026,0xd6bfa2,wall)
   f.box(2.874,3.403,-d,.152,.343,.191,tint(ash,.894),wood)
   f.box(2.789,3.403,-d,.031,.311,.161,0xffe1ac,M.GLOW)
  }
 }
 // Vary the faces, widths and gaps of the vertical boards above the open pass.
 f.box(.609,3.445,-16.332,4.668,2.424,1.951,0x4a2a1c,wood)
 f.box(.601,2.231,-16.011,4.698,.081,1.552,0x8c522f,wood)
 if(l)for(let j=0;j<28;j++){
  const w=.1667,x=.61+w*(j-13.5),d=r.b(.083,.22)
  f.box(x,3.443,-15.374+d*.5,w-.021,2.369,d,r.pick([walnut,teak,oak,0x834525,ash]),wood)
  f.box(x-.057,3.448,-15.371+d,.016,2.356,.029,0xcc9866,wood)
 }
 for(let j=0;j<6;j++)down(f,-1.291+j*.739,-15.524,2.186,l)
}
export function buildSteam(b,l){
 const f=steamFrame(b)
 street(f,l)
 hall(f,l)
 steamKitchen(f,l)
 dining209(b,l)
}
