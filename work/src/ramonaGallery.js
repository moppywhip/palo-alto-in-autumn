// The turn of the stair at Plaza Ramona rests on a single post. The
// jewellery looks out through bowed panes to the south of the risers.
// Its door is further around the corner, under the arcade.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,max,min,hypot,atan2,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,silver,paper,bronze} from './millwork.js'
import {glass,entry,tracklights} from './display.js'
import {bush} from './garden.js'
import {stile} from './ramonaFront.js'

const leaf=0xe8bc5a,white=0xffeecf,cream=0xf8e6c1,tan=0xd4a867
const gems=[0xc54843,0x2f746c,0xe09243,0x4e6285,0x744637,0x88d2cf,0xdda145]
const lettering=()=>pic('De Novo',424,169,(g,w,h)=>{
 g.lineCap='round';g.lineJoin='round';g.lineWidth=8.5;g.strokeStyle='#fff'
 g.beginPath()
 g.moveTo(57,16);g.lineTo(57,60)
 g.bezierCurveTo(4,57,2,131,56,131)
 g.moveTo(74,130);g.bezierCurveTo(60,27,119,39,118,103)
 g.lineTo(71,103);g.lineTo(110,103)
 g.moveTo(160,131);g.lineTo(160,61);g.bezierCurveTo(197,57,194,129,212,133);g.lineTo(212,62)
 g.moveTo(285,65);g.bezierCurveTo(292,115,309,134,328,134);g.lineTo(328,62)
 for(let x of [249,365]){
  g.moveTo(x+23,97);g.ellipse(x,97,23,36,0,0,TAU)
 }
 g.stroke()
 textFit(g,'fine contemporary jewelry',208,155,382,20,'Sans',650,'#fff',5)
})
const hearts=()=>pic('Heart enamel',286,295,(g,w,h)=>{
 const colors=['#3b5554','#cbd69b','#653129','#fff9ce','#943644','#49623b','#ffcb67']
 g.fillStyle='#edcb86';g.fillRect(0,0,w,h)
 g.lineWidth=5;g.lineJoin='round'
 for(let i=0;i<16;i++){
  g.save();g.translate(39+Math.floor(i/4)*69,42+i%4*69);g.rotate(.43*sin(i*3.81))
  g.beginPath();g.moveTo(0,22)
  g.bezierCurveTo(12,3,27,-1,19,-14);g.quadraticCurveTo(11,-26,0,-10)
  g.bezierCurveTo(-23,-41,-34,3,0,22);g.closePath()
  g.strokeStyle=colors[(i*3+6)%7];g.stroke()
  if(i%3===0){g.fillStyle=colors[(i*3+2)%7];g.fill()}
  g.restore()
 }
})
function pillar(b,l){
 const f=new Frame(b,100.754,42.028,pi/2),N=l===2?32:16
 let ivory=0xf6e3bd
 for(let [y,h,r,R]of [[.107,.047,.435,.435],[.147,.531,.414,.413],[.674,.039,.431,.428],[.71,1.813,.375,.367],[2.511,.091,.386,.414]]){
  f.pole(0,0,y,h,r,ivory,M.STUCCO,R,N)
 }
 // Three tiers of curving flutes. A shadow line separates the lips.
 const n=l===2?64:l?32:16,m=l===2?6:l?4:3
 let ring=(j,a,t)=>{
  const u=TAU*j/n,phi=pi*.5*a
  const s=(.5-.5*cos(u*8))**.28
  let w=.389+.284*t+.31*sin(phi)
  w*=.83+.17*s
  return f.p(w*sin(u),2.578+.414*t+.428*(1-cos(phi)),w*cos(u))
 }
 for(let t=0;t<3;t++)for(let j=0;j<n;j++){
  for(let k=0;k<m;k++){
   const p=(s,i)=>ring(j+s,i/m,t)
   f.b.quad(p(0,k),p(1,k),p(1,k+1),p(0,k+1),t%2?cream:ivory,M.STUCCO)
  }
  if(t<2)f.b.quad(ring(j,1,t),ring(j+1,1,t),ring(j+1,0,t+1),ring(j,0,t+1),0xd8bf98,M.STUCCO)
 }
 f.pole(0,0,3.806,.092,1.226,cream,M.STUCCO,1.253,N)
 const v=f.sub(0,1.358,-.012)
 v.box(0,3.489,0,.918,.477,.068,0x302d36,M.METAL)
 for(let i of [-1,1])v.pole(.209*i,0,3.703,.194,.012,iron,M.METAL)
 sign(v,0,3.47,.039,.871,.379,lettering(),0xffdd71,'Sans',440,0,true)
}
function casework(f,w,l,j){
 const d=.562,y=.801,h=.357,s=0xe1b477
 f.box(0,y/2-.023,0,w,y-.096,d,s,M.MAPLE)
 f.box(0,.037,0,w-.109,.074,d-.094,0x645035,M.PLANK)
 f.box(0,y-.055,0,w+.016,.064,d+.013,0xb28b48,M.PLANK)
 f.box(0,y-.013,0,w-.036,.017,d-.026,white,M.GLOW)
 f.box(0,y+h,-.018,w+.008,.018,d+.006,goldTrim,M.METAL)
 if(!l)return
 glass(f,0,w-.028,y,y+h,d/2,.069)
 f.box(0,y+h-.029,.213,w-.064,.016,.018,0xffd88c,M.GLOW)
 for(let a of [-1,1]){
  f.box(a*(w/2-.011),y+h/2,.278,.021,h,.021,goldTrim,M.METAL)
  f.front(a*w*.229,.416,.284,.009,.613,0x976640)
  f.pole(a*.043,.314,.531,.087,.009,bronze,M.CHROME)
 }
 const n=Math.max(3,Math.round(w/.266))
 for(let i=0;i<n;i++){
  const v=f.sub(w*((i+.5)/n-.5),.041*sin(i)-.05,.112*cos(j+i),y)
  const c=gems[(i+j)%7]
  if(i%3===1){
   v.box(0,.026,0,.186,.058,.164,0xf0e5c8,M.FABRIC)
   for(let k of [-1,1]){
    const x=k*.035
    v.pipe([x,.053,.057],[x,.135,-.055],.017,leaf,M.CHROME,.017,7)
    v.ball(x,.142,-.053,.021,c,M.CHROME,.027,.014,6)
   }
  }else{
   let a=(i+j)%5===1?0x392e27:0xfff8e7
   v.ball(0,.066,0,.093,a,M.FABRIC,.068,.065,6)
   v.pole(0,0,.069,.116,.08,a,M.FABRIC,.041,9)
   v.pole(0,0,.18,.014,.044,a,M.FABRIC,.043,9)
   for(let s of [-1,1])v.pipe([s*.062,.157,.013],[0,.092,.082],.0047,leaf,M.CHROME,.005,5)
   v.ball(0,.082,.084,.016,c,M.CHROME,.023,.015,7)
   if(l===2)for(let i=0;i<7;i++)v.ball((i-3)*.018,.089+.023*Math.abs(i-3),.078-.018*Math.abs(i-3),.0098,leaf,M.CHROME,.009,.009,5)
  }
  if(l===2){
   v.box(0,.006,.185,.146,.011,.078,white,M.MATTE)
   v.front(0,.012,.219,.087,.006,bronze)
  }
 }
}
const goldTrim=0xe9bf81
function gallery(b,l){
 const f=new Frame(b,100.643,39.475,pi/2,.153)
 f.flat(-.972,0,-2.983,5.756,6.38,0xd8bb93,M.TRAVERTINE)
 f.box(-.921,3.46,-3.191,5.721,.162,5.958,0xffebc5,M.STUCCO,32)
 f.front(-.953,1.747,-6.171,5.793,3.499,0xdabe84,M.STUCCO)
 for(let [x,a]of [[-3.795,-pi/2],[1.871,pi/2]]){
  const v=f.sub(x,-3.161,a)
  if(x<0)v.front(0,1.742,0,6.118,3.473,0xb1804b,M.STUCCO)
  else v.front(-1.362,1.746,0,3.311,3.481,0x886542,M.STUCCO)
 }
 // Faceted glass and the sea-green mosaic plinth wrap into the arcade.
 const arc=(i)=>[-1.983+.659*i,.133*cos((i-2)*.826)+.021]
 for(let j=0;j<6;j++){
  let [x,d]=arc(j),[X,D]=arc(j+1)
  const q=f.sub((x+X)/2,(d+D)/2,atan2(D-d,X-x)),w=hypot(X-x,D-d)
  const h=min(3.398,1.449+.476*j)
  q.box(0,.114,0,w+.002,.218,.129,0x337879,M.METAL)
  q.box(0,.238,.006,w+.004,.031,.151,0x629995,M.METAL)
  glass(q,0,w+.002,.243,h+.214,-.005,.156)
  q.box(-w/2,(h+.423)/2,-.007,.014,h-.077,.026,goldTrim,M.METAL)
  if(l){
   q.front(0,.12,.066,w,.006,0xbbb797)
   for(let k=1;k<=6;k++)q.front(w*(k/6-.5),.12,.067,.006,.216,0xe4caa9)
   if(j%2===1)sign(q,0,.414,.011,.304,.128,lettering(),0xb09065)
  }
 }
 casework(f.sub(.122,-.796),2.366,l,0)
 casework(f.sub(-1.02,-2.803,.616),1.533,l,4)
 casework(f.sub(-2.114,-3.612,1.186),1.513,l,3)
 casework(f.sub(-3.142,-1.761,-pi/2),1.927,l,1)
 casework(f.sub(1.453,-4.479,pi/2),1.939,l,4)
 casework(f.sub(.094,-5.754),1.719,l,5)
 if(!l)return
 f.box(-.751,1.888,-5.983,1.755,1.786,.063,0x473626,M.PLANK)
 sign(f,-.751,1.895,-5.944,1.647,1.68,hearts(),0xffecda,'Sans',640,0,true)
 for(let i=0;i<3;i++)tracklights(f,-.663,-.737-1.973*i,3.216,4.897,9,l,goldTrim)
 for(let i=0;i<3;i++){
  const x=-2.086+i*1.832,d=2.165+i*.438
  f.pole(x,-d,2.241,1.156,.01,bronze,M.METAL)
  f.pole(x,-d,1.812,.464,.182,0xffe8a9,M.GLOW,.157,12)
  if(l===2)for(let j=0;j<6;j++)f.pole(x+.158*sin(j*pi/3),-d+.158*cos(j*pi/3),1.847,.381,.006,leaf,M.METAL,.006,4)
 }
 for(let x of [-2.061,-.649,.841])f.box(x,3.056,-3.066,.721,.071,.729,cream,M.GLOW)
 // Bench ends, a jewelry stand and casting shadow under the lamps.
 f.pole(1.469,-.354,.005,.437,.029,bronze,M.METAL)
 f.pole(1.469,-.354,.442,.08,.157,0x766248,M.FABRIC,.163,10)
 f.pole(.842,-3.418,.006,1.056,.101,bronze,M.METAL,.079,10)
 f.pole(.842,-3.418,1.017,.058,.483,tan,M.MAPLE,.485,10)
 for(let k of [-1,1]){
  f.pole(k*.626+.831,-3.421,0,.587,.023,bronze,M.METAL)
  f.pole(k*.626+.831,-3.421,.58,.071,.173,0x463929,M.PLANK,.162,9)
 }
}
// Outside the jewellery shop there are two quite different doorways.
// One opens under the flight and a second is on the office landing.
function doors(b,l){
 const f=new Frame(b,102.392,41.378),c=0x41372f
 f.box(0,.117,.159,2.102,.058,.327,silver,M.LIMESTONE)
 f.flat(0,.151,.638,2.234,.953,0x302e2c,M.FABRIC)
 for(let s of [-1,1]){
  const v=f.sub(s*.497,.041)
  glass(v,0,.964,.182,2.527,.008,.223)
  v.box(0,.313,0,.975,.349,.091,c,M.METAL)
  v.box(0,2.48,0,.998,.091,.103,c,M.METAL)
  stile(v,l,-s*.487,.18,2.537,.032,c)
  stile(v,l,s*.477,.18,2.537,.077,c)
  if(l){
   for(let k=0;k<10;k++){
    const p=i=>[-s*(.301+.086*sin(i*pi/10)),1.204+.218*cos(i*pi/10),.139+.058*sin(i*pi/10)]
    v.pipe(p(k),p(k+1),.019,goldTrim,M.CHROME,.02,6,false)
   }
   for(let y of [.978,1.431])v.pipe([-s*.301,y,.015],[-s*.301,y,.143],.019,goldTrim,M.CHROME)
   v.box(0,2.379,-.067,.476,.079,.072,bronze,M.METAL)
  }
 }
 for(let [x,w]of [[-1.364,.764],[1.264,.571]]){
  f.box(x,1.963,.038,w,3.67,.324,cream,M.LIMESTONE)
  f.box(x,.362,.059,w+.061,.422,.369,0xe4cfb2,M.LIMESTONE)
  f.box(x,2.518,.037,w+.093,.114,.429,cream,M.STUCCO)
 }
 f.box(.064,3.087,.025,3.199,1.127,.293,cream,M.STUCCO)
 for(let i=0;i<4;i++)f.box(0,2.586+i*.074,.189+i*.028,2.282,.066,.14,cream,M.STONE)
 const v=f.sub(.637,.997,pi/2)
 v.box(0,3.033,0,1.021,.598,.105,0x976847,M.METAL)
 v.front(0,3.033,.054,.963,.537,0xc3995e,M.METAL)
 v.box(0,3.78,0,.927,.08,.168,0x684126,M.METAL)
 for(let s of [-1,1])v.pole(s*.302,0,3.314,.654,.016,iron,M.METAL)
 sign(v,0,3.042,.059,.842,.354,lettering(),0x553829)
 if(l){
  let q=f.sub(-1.331,.615)
  q.box(0,.429,0,.417,.561,.419,0xa86046,M.STONE)
  q.box(0,.713,0,.466,.069,.471,0xbd7752,M.STONE)
  for(let i=0;i<3;i++)bush(q,.081*cos(i*2),.754,.082*sin(i*2),.211,.41,0x5d742a,rng(730+i),l,i%2?0xf1cbd3:0xd94b62)
  f.box(1.185,1.409,.261,.086,.162,.154,c,M.METAL)
 }
}
export function deNovo(b,l){
 pillar(b,l)
 gallery(b,l)
 doors(b,l)
}

// Recessed building lobbies. No speculative retail or hours on the
// service doors. The smaller return reuses the old arched transom.
export function vestibule(v,l,w,h,shallow=false){
 const c=shallow?0x7d6958:0x433833,d=shallow?2.586:2.727
 entry(v,0,.005,w-.057,h,c,l,null,true,2.487,.158,true)
 v.box(0,.115,-d/2,w,.09,d,0xb5a589,M.TRAVERTINE)
 v.box(0,h+.061,-d/2,w+.007,.118,d,0xf6dad1,M.STUCCO)
 v.front(0,h/2+.078,-d,w+.033,h-.156,0xbfad91,M.LIMESTONE)
 v.flat(0,.162,-.625,w-.157,1.125,0x4a4036,M.FABRIC)
 v.box(0,1.272,.018,w-.103,.096,.116,c,M.METAL)
 sign(v,0,2.718,.083,.479,.165,'250',paper,'Sans',550,6)
 for(let s of [-1,1]){
  const a=v.sub(s*w*.5,-d/2,s*pi/2)
  a.front(0,h/2+.079,0,d,h-.158,0xdfcbab,M.STUCCO)
  const k=s*(w/2-.171)
  v.box(k,1.452,-d+.034,.193,2.582,.154,0x85614d,M.PLANK)
  v.box(k,2.369,-d+.11,.083,.238,.064,0xffdc8d,M.GLOW)
 }
 v.box(0,1.316,-d+.056,w-.748,2.392,.116,0x514438,M.METAL)
 v.box(0,1.347,-d+.114,w-.888,2.247,.061,shallow?0x76513f:silver,shallow?M.PLANK:M.METAL)
 v.box(0,1.346,-d+.144,.018,2.221,.021,iron,M.METAL)
 if(l){
  v.pole(0,-1.236,h-.066,.057,.173,0xffdfb8,M.GLOW,.149,10)
  v.box(-w/2+.108,1.395,-.916,.232,.547,.331,0x53433a,M.METAL)
  for(let k=-1;k<=1;k++)v.box(-w/2+.11,1.41+k*.109,-.745,.187,.066,.029,0xe0bf91,M.METAL)
  if(shallow){
   let g=v.sub(w/2-.327,-1.591)
   g.pole(0,0,.16,.613,.139,0x776253,M.STONE,.214,11)
   bush(g,0,.741,0,.263,.659,0x375935,rng(144),l,0)
  }else sign(v,0,2.058,.041,1.422,.124,'LOBBY ENTRANCE',paper,'Sans',430,4)
 }
}
