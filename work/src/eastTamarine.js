// The December 2026 move announcement puts Tamarine at el PRADO in late
// 2027. Keep the black fabric valance and white tables on University.
import {Frame} from './mesh.js'
import {M,pi,TAU,cos,sin,tint,rng} from './palette.js'
import {silver,iron,paper,bronze} from './millwork.js'
import {pic,sign,textFit} from './atlas.js'
import {entry,glazing,counter,tablet,room,tracklights} from './display.js'
import {openings,sides} from './eastMasonry.js'
import {chair} from './props.js'
import {pots} from './garden.js'

const sx=611.471,sz=11.55,w=sx-597.491,d=30.226,wall=0x716651
const clear=0.152,wood=0x633723,midnight=0x211d20,velvet=0x33201e
const tables=[3.548,5.481,7.414,9.347,11.28,13.213,15.146]
const frame=b=>new Frame(b,sx,sz,pi)

function valance(){
 return pic('east:tamarine',706,191,(g,W,H)=>{
  const cx=W*.481
  g.lineWidth=2.3
  for(let i=-2;i<=2;i++){
   let q=i*.137
   g.strokeStyle=i>0?'#9e4e57':'#cb7767'
   g.beginPath()
   g.moveTo(cx,178)
   g.bezierCurveTo(cx-38+q*196,118,cx-26+q*213,73,cx+q*141,12+q*292*q)
   g.bezierCurveTo(cx+19+q*199,74,cx+33+q*191,99,cx,178)
   g.stroke()
  }
  textFit(g,'T A M A R I N E',W/2,99,370,36,'Sans',470,'#f3e4dc',8)
 })
}
function art(){
 return pic('east:tamarine-art',163,211,(g,W,H)=>{
  g.fillStyle='#a3442a';g.fillRect(0,0,W,H)
  g.fillStyle='#e9a441';g.beginPath();g.arc(118,51,31,0,TAU);g.fill()
  for(let s=0;s<4;s++){
   g.fillStyle=['#bb7036','#873a32','#5b2e2d','#352020'][s]
   g.beginPath()
   g.moveTo(0,74+43*s)
   g.bezierCurveTo(59,21+38*s,71,129+19*s,163,67+31*s)
   g.lineTo(163,H);g.lineTo(0,H);g.fill()
  }
  g.strokeStyle='#ff9d51'
  for(let i=0;i<11;i++){
   g.beginPath();g.moveTo(30+i,207);g.lineTo(45+i*2,99);g.stroke()
  }
 })
}

function lantern(f,x,z,t,r,l){
 f.pole(x,z,t,3.478-t,.01,iron,M.METAL,.01,5)
 f.ball(x,t,z,r,0xffb667,M.GLOW,r*1.19,r,l===2?12:7)
 f.pole(x,z,t-r*1.276,.088,r*.343,velvet,M.METAL,r*.343,7)
 if(l===2)for(let i=-1;i<=1;i++){
  let y=t+i*r*.511,R=r*(i?.911:1.016)
  f.pole(x,z,y,.015,R,0xe5a15f,M.FABRIC,R,10)
 }
}
function placeSetting(q,s,l,k){
 const v=q.sub(s*.195,0)
 v.pole(0,0,.792,.029,.132,0xfcf6ef,M.STONE,.138,10)
 if(l===2){
  v.pole(0,0,.815,.034,.093,0xf0eddb,M.STUCCO,.112,10)
  v.pole(0,0,.847,.011,.083,[0xcd8c54,0xbd6433,0x75924d][k%3],M.STONE,.094,8)
  v.box(0,-.002+.821,-.171,.234,.012,.015,silver,M.CHROME)
  v.box(0,.823,-.196,.219,.013,.015,silver,M.CHROME)
  v.pole(.012,.224,.806,.021,.051,silver,M.CHROME,.052,8)
  v.pole(.012,.224,.819,.075,.006,silver,M.CHROME,.006,6)
  v.pole(.012,.224,.891,.067,.036,0x8b3640,M.GLASS,.046,8)
  v.pole(.012,.224,.96,.033,.045,0xa69688,M.GLASS,.054,8)
 }
}
function cloth(q,l,w=.823,d=.761){
 q.pole(0,0,.029,.079,.224,iron,M.METAL,.199,8)
 q.pole(0,0,.029,.694,.057,iron,M.METAL,.044,8)
 q.box(0,.739,0,w,.084,d,0xe7e3d5,M.FABRIC)
 if(!l)return
 for(let i=0;i<4;i++){
  let v=q.sub(0,0,pi*i/2),k=i%2?d:w,t=(i%2?w:d)/2
  const n=l===2?10:4
  const hem=j=>v.p(k*(j/n-.5),.465+.049*sin(j*pi/n)+.013*(j%2),t+.044+.016*(j%2))
  const top=j=>v.p(k*(j/n-.5),.751,t+.003)
  for(let j=0;j<n;j++)v.b.quad(hem(j),hem(j+1),top(j+1),top(j),j%2?0xf9f3e8:0xe8e3d8,M.FABRIC)
  v.b.tri(hem(n),top(n),v.p(k/2+.048,.361,t+.047),0xe3ddd3,M.FABRIC)
 }
}
function setTable(q,l,i){
 cloth(q,l)
 for(let s of sides){
  chair(q.sub(s*.628,.001,s*pi/2),l,0x432820,0x312623)
  if(l)placeSetting(q,s,l,i+(s+1)/2)
 }
 if(l){
  q.pole(0,-.039,.795,.077,.034,0xf3e0cd,M.GLASS,.03,7)
  q.pole(0,-.039,.873,.025,.025,0xffcf6a,M.GLOW,.021,7)
 }
}
function guests(q,dine,i){
 if(i===3||i===6||i===10)return
 for(let s of sides){
  if((i===2||i===11)&&s===1)continue
  let v=q.sub(s*.628,.001,s*pi/2)
  dine(v,[21,25,29,26,27,31,34,22,35][(i*2+(s+1)/2)%9])
 }
}
function diningRoom(f,l){
 const w=13.169,q=f.sub(7.019,-.418)
 room(q,w,3.51,7.641,0x69382d,0x6b4932,0xbb8a58)
 q.front(0,1.823,-7.591,w-.026,3.361,0x7e3d2d,M.PLANK)
 for(let x of [-5.122,-2.992,-.862,1.268]){
  q.box(x,2.009,-7.507,1.547,1.966,.133,0x241c18,M.METAL)
  sign(q,x,2.017,-7.431,1.391,1.786,art(),x>0?0xb49c88:paper)
  if(l)tracklights(q,x,-6.846,3.451,1.512,2,l,bronze)
 }
 counter(q.sub(4.687,-5.274),3.52,1.265,.69,0x55302a,0xb37448,M.PLANK)
 q.box(4.667,1.97,-7.523,3.447,2.631,.193,0x291911,M.METAL)
 for(let j=0;j<3;j++){
  const y=1.107+j*.526
  q.box(4.639,y,-7.334,3.431,.048,.247,0x7d512f,M.PLANK)
  if(l)for(let i=0;i<15;i++){
   let x=3.161+i*.209
   q.pole(x,-7.288,y+.028,.225,.073,[0x394830,0x814932,0xc4a669][(i+j)%3],M.GLASS,.062,7)
   q.pole(x,-7.289,y+.239,.109,.026,0x5c4b29,M.CHROME,.024,6)
   if(l===2)q.front(x,y+.128,-7.216,.095,.101,0xe6bf85)
  }
 }
 tablet(q,4.521,-5.333,1.271,l)
 const R=rng(546)
 for(let x of [-5.688,-3.491,-1.122,.841,3.942,5.471]){
  lantern(q,x,-3.418,R.b(2.19,2.658),R.b(.139,.261),l)
 }
 if(l)for(let x of [-6.14,5.799])pots(q,x,-3.796,R,l,.998)
 for(let i=0;i<4;i++)setTable(f.sub(4.435+i*2.447,-1.936,0,clear),l,i+7)
 if(l)for(let i=0;i<3;i++)setTable(f.sub(4.732+i*2.412,-5.461,.062,clear),l,i+11)
}
function roof(f,l){
 const height=4.304
 f.box(w/2,height-.357,-d/2,w,.301,d,0x91816c,M.GRAVEL)
 f.box(w/2,height-.067,-.128,w+.036,.143,.293,0x685748,M.METAL)
 f.sub(w/2,-d,pi).front(0,2.085,0,w,4.174,0x685b4c,M.STUCCO)
 for(let s of sides)f.sub((s+1)*w/2,-d/2,-s*pi/2).front(0,2.073,0,d,4.157,wall,M.STUCCO)
 f.box(7.872,4.083,-13.859,7.241,.543,15.552,0x8c8173,M.METAL)
 if(l){
  for(let i=0;i<5;i++)f.box(3.582+i*1.291,4.366,-6.457,1.067,.573,1.461,0x87837c,M.METAL)
 }
}
export function tamarine(b,r,l){
 const f=frame(b)
 roof(f,l)
 diningRoom(f,l)
 const bays=openings(f,w,0,4.241,wall,M.STUCCO,[
  [.518,3.363,.149,3.69,.356],[3.579,7.662,.187,3.701,.397],[8.165,w-.615,.186,3.683,.392]
 ])
 let k=bays[0]
 entry(k,0,0,2.01,3.54,midnight,l,'546',true,2.469,.163,true)
 for(let s of sides)glazing(k,s*1.196,.416,.144,3.543,1,midnight,l,0,0,.056,.366)
 for(let i=1;i<3;i++)glazing(bays[i],0,bays[i].w,.182,3.581,i+2,midnight,l,0,2.228,.066,.377)
 const q=f.sub(8.473,0)
 q.box(0,3.752,.662,9.93,.134,1.774,0x352b2b,M.METAL)
 q.box(0,3.104,1.533,9.923,1.365,.071,midnight,M.FABRIC)
 sign(q,-.241,3.102,1.583,6.799,1.372,valance(),paper,'Sans',482,0,true)
 for(let s of sides){
  q.box(s*4.943,3.129,.691,.063,1.369,1.688,midnight,M.FABRIC)
  q.beam([s*4.825,3.743,-.055],[s*4.825,2.518,1.5],.035,.041,iron,M.METAL)
 }
 q.box(0,2.421,1.537,9.961,.032,.098,0x151517,M.METAL)
 k.box(0,3.115,.381,k.w-.039,1.227,.061,0xb9532c,M.FABRIC)
 k.box(0,3.756,.379,k.w,.141,.166,0x5b3426,M.METAL)
 if(l){
  for(let j=0;j<7;j++){
   let u=1.826*j-5.084
   q.pole(u,.934,3.624,.078,.09,0x4b3a2b,M.METAL,.098,7)
   q.pole(u,.934,3.617,.012,.061,0xffdbac,M.GLOW,.06,7)
  }
  k.box(1.302,1.481,.433,.296,.657,.11,0x31201a,M.METAL)
  k.front(1.302,1.478,.496,.253,.607,paper,M.STONE)
  for(let i=0;i<15;i++)k.front(1.295,1.729-i*.032,.498,.182-(i%4)*.027,.007,0x5a452e)
 }
 for(let [j,x] of tables.entries())setTable(f.sub(x,.719,0,clear),l,j)
}
export function dinnerWalls(g){
 const f=frame(null)
 for(let x of tables)g.rect(f,x,.719,1.643,.724,.061)
}
export function dinnerGuests(dine){
 const f=frame(null)
 for(let [i,x] of tables.entries())guests(f.sub(x,.719,0,clear),dine,i)
 for(let i=0;i<4;i++)guests(f.sub(4.435+i*2.447,-1.936,0,clear),dine,7+i)
}

