// NM Café, upstairs. Oak dado, etched-glass divider, low cream ceiling,
// two distinct floral prints, popovers and strawberry butter at lunch.
import {M,pi,TAU,rng,cos,sin} from '../palette.js'
import {pic} from '../atlas.js'
import {glass} from '../display.js'
import {letters,soffitLamp} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {tray,tumbler,meals} from './dining.js'
import {heights,neiman,nmRoom} from './nmPlan.js'
import {block,install} from './structures.js'
const oak=0xae6731,trim=0xb48f47,linen=0xf4ecdc,tea=0x6a4030,steel=0xc2bfad
const milk=0xfffaf1,putty=0xd0c5b3,moss=0x726952,wheat=0xc18b4e
const q=neiman(null,heights[2]).sub(0,-14.682)
const cafe={q,r:nmRoom,name:'NM Café'}
const w=17.663,d=12.472
function dahlias(i){
 return pic('lunch-flowers-'+i,636,234,(g,W,H)=>{
  const R=rng(6628-i*174)
  g.fillStyle='#286454'
  g.fillRect(0,0,W,H)
  for(let j=0;j<166;j++){
   let x=R()*W,y=R()*H
   g.fillStyle=R.pick(['#0b392d','#779d82','#192e38','#426c53','#337d71'])
   g.beginPath();g.ellipse(x,y,10+R()*9,30+R()*28,pi*R(),0,TAU);g.fill()
  }
  const petals=[['#ac3346','#d54956','#ef7674','#feb5a2','#f1af7d'],['#bca49b','#fbcfc6','#ffece3','#fff8ee','#efd585'],['#bb3654','#e66373','#ff8293','#ffa8b1','#f6b776']]
  for(let [x,y,r,k]of [
   [44,84,104,0],[561,132,142,1],[98,229,103,2],[221,0,123,1],[459,49,129,0],[309,187,159,2]
  ]){
   const colors=petals[(k+i)%3],b=R()
   x=i?617-x:x
   for(let n=0;n<116;n++){
    const rad=.74*r*(1-n/122),a=b+n*2.399
    const p=x+rad*cos(a),t=y+rad*sin(a),s=rad*.27+6
    g.beginPath();g.ellipse(p,t,s*.953,s*1.8,a+R.b(-.42,.42),0,TAU)
    g.fillStyle=colors[n<108?Math.floor(R()*3+(n%2)):4];g.fill()
    g.strokeStyle='#ffe0cb76';g.lineWidth=1.7;g.stroke()
    g.strokeStyle='#64363939';g.beginPath();g.moveTo(p,t);g.lineTo(p-s*cos(a),t-s*sin(a));g.stroke()
   }
  }
 })
}
function art(p,i){
 const c=6.641
 p.box(0,0,0,c+.217,2.512,.129,oak,M.MAPLE)
 p.box(0,0,.074,c+.057,2.41,.044,milk,M.MATTE)
 p.front(0,0,.103,c,2.354,0xfff8f0,M.SIGN,dahlias(i))
}
function setting(f,l,guest,k){
 const q=f.sub(0,.005)
 const R=rng(k)
 tray(q,l,milk,.145)
 for(let s of [-1,1]){
  const p=q.sub(.169*s,0,s*.017)
  p.box(0,.012,0,.014,.008,.184,steel,M.CHROME)
  if(l===2)for(let i=-1;i<2;i++)p.box(.006*i,.014,.097,.003,.006,.044,steel,M.CHROME)
 }
 tumbler(q,.228,.101,0xc49e64)
 if(guest||k<54){
  q.pole(0,0,.023,.093,.044,0xa85c26,M.MATTE,.063,11)
  q.ball(-.003,.119,0,.071,0xca7f35,M.MATTE,.051,.061,11)
  q.ball(-.021,.149,.007,.038,wheat,M.MATTE,.026,.037,7)
  for(let i=0;i<14;i++)q.ball(R.b(-.049,.049),.151,R.b(-.03,.03),.014,R.pick([0xc98b44,0xb76d2b,0xeaaf67]),M.MATTE,.015,.013,5)
  q.pole(.084,-.037,.024,.028,.029,linen,M.GLAZE,.041,9)
  q.ball(.083,.056,-.036,.031,0xcc706a,M.MATTE,.021,.03,8)
 }else{
  const p=q.sub(-.011,.008,k*.035)
  p.box(0,.04,0,.178,.027,.115,milk,M.FABRIC)
  for(let s of [-1,1])p.beam([0,.116,0],[s*.079,.058,0],.047,.109,linen,M.FABRIC)
 }
}
function divider(f,length,l){
 f.box(0,.553,0,length,1.107,.131,oak,M.MAPLE)
 f.box(0,1.126,0,length+.045,.059,.187,trim,M.CHROME)
 f.box(0,.039,0,length,.08,.165,tea,M.MAPLE)
 const n=Math.ceil(length/2.723)
 for(let j=0;j<n;j++){
  const x=length*((j+.5)/n-.5)
  glass(f,x,length/n-.052,1.139,1.678,0,.119)
  f.pole(x-length/(2*n),0,1.11,.612,.024,trim,M.CHROME,.024,8)
 }
 f.pipe([-length/2,1.726,0],[length/2,1.726,0],.028,trim,M.CHROME,.028,9)
 f.pole(length/2,0,1.11,.612,.024,trim,M.CHROME,.024,8)
}
function wallLamp(q,l){
 q.box(0,0,0,.082,.416,.077,trim,M.METAL)
 q.pole(0,.136,-.097,.115,.059,ivory,M.GLOW,.201,13)
 q.pole(0,.136,-.119,.034,.061,trim,M.CHROME,.069,9)
}
const ivory=0xffefc9
function room(p,_,l){
 p.box(0,3.975,-d/2,w,.408,d,linen,M.STUCCO)
 p.box(0,4.19,0,w+.15,.826,.172,putty,M.STUCCO)
 p.box(0,2.303,-d,w,4.607,.204,putty,M.STUCCO)
 p.flat(0,.008,-d/2,w-.07,d,0xb9a588,M.FABRIC)
 p.box(0,.552,-d+.127,w-.072,1.122,.153,oak,M.MAPLE)
 p.box(0,1.146,-d+.156,w-.084,.042,.18,trim,M.CHROME)
 for(let s of [-1,1]){
  let a=p.sub(s*w*.5,-d/2,s*pi*.5)
  a.box(0,2.273,0,d,4.549,.204,putty,M.STUCCO)
  a.box(0,.557,.122,d,1.113,.11,oak,M.MAPLE)
  a.box(0,1.151,.149,d,.047,.132,steel,M.METAL)
  const b=p.sub(s*(w/4+1.164),0)
  divider(b,w/2-2.356,l)
  b.box(0,3.732,-.004,w/2-2.336,.199,.269,oak,M.MAPLE)
  b.box(0,3.318,-2.901,.201,.869,.202,oak,M.MAPLE)
  for(let u of [-4.387,3.781])wallLamp(a.sub(u,.082,0,2.237),l)
  if(s>0)art(a.sub(-.327,.168,0,2.288),0)
  if(l)for(let z of [-2.156,-5.835,-9.787])
   for(let i=0;i<3;i++)soffitLamp(p,s*(1.44+i*2.887),3.768,z,l,trim,.116)
 }
 art(p.sub(-2.219,-d+.181,0,2.284),1)
 for(let x of [-7.263,2.814,6.417])wallLamp(p.sub(x,-d+.19,0,2.441),l)
 // Long tufted banquette against the back wall.
 p.box(-2.267,.189,-11.913,11.783,.377,.691,tea,M.MAPLE)
 p.box(-2.267,.422,-11.886,11.86,.127,.612,0xc8b298,M.FABRIC)
 p.box(-2.267,.825,-12.173,11.92,.712,.163,0xd7c3a6,M.FABRIC)
 if(l)for(let j=0;j<76;j++)p.ball(j*.155-8.13,.74+.243*(j%2),-12.076,.022,0x997451,M.FABRIC,.022,.016,5)
 letters(p,0,3.155,.054,3.472,.542,'NM CAFÉ',0x433427,'Serif',420,11,false,.074)
 p.box(0,3.15,-.054,4.538,1.25,.202,linen,M.STUCCO)
 for(let i of [-1,1])p.box(1.834*i,3.622,-.046,.037,.751,.069,trim,M.CHROME)
}
function service(f,_,l){
 f.box(0,.537,0,3.564,1.08,1.043,oak,M.MAPLE)
 f.box(0,1.122,0,3.696,.094,1.156,linen,M.STONE)
 f.box(0,.144,.53,3.404,.053,.041,trim,M.CHROME)
 f.box(.773,1.315,0,1.277,.371,.635,0x38352d,M.METAL)
 f.box(.773,1.563,0,1.362,.174,.726,steel,M.CHROME)
 if(!l)return
 for(let j=0;j<9;j++){
  const a=f.sub(-1.416+(j%5)*.186,Math.floor(j/5)*.24,0,1.172)
  a.pole(0,0,0,.107,.044,milk,M.GLAZE,.059,9)
  a.pole(0,0,.109,.005,.049,tea,M.MATTE,.05,9)
 }
}
export function upstairsCafe(plan){
 install(plan,q,room,null,16.313)
 block(plan,q.sub(0,-d),w,.211)
 for(let s of [-1,1]){
  block(plan,q.sub(s*w*.5,-d/2),.211,d)
  block(plan,q.sub(s*(w/4+1.164),0),w/2-2.361,.171)
 }
 block(plan,q.sub(-2.267,-11.916),11.825,.681)
 const f=q.sub(6.062,-9.297)
 install(plan,f,service,null,2.263)
 block(plan,f,3.681,1.132)
 plan.stand(q.sub(6.429,-10.585,1.537),44,0xd9cebd,true)
 for(let s of [-1,1]){
  const p=q.sub(2.961*s,.665)
  install(plan,p,(a,_,l)=>leafPot(a,l,1.756,linen),0,1.36)
  block(plan,p,.618,.618)
 }
 meals(plan,cafe,[
  [-6.921,-11.179,0,.887,[21,29],-1],
  [-4.434,-11.179,0,1.346,[0,28,0,0],-1],
  [-1.405,-11.179,0,.886,[34,0],-1],
  [1.362,-11.179,0,1.337,[29,0,0,26],-1],
  [-7.166,-7.586,0,1.28,[0,0,0,0]],[-4.341,-7.586,0,1.276,[27,0,0,26]],
  [-2.123,-3.025,pi/2,.914,[]],[-5.561,-3.025,pi/2,1.339,[21,0,0,28]],
  [3.621,-4.413,0,1.266,[0,0,0,0]],[6.688,-4.413,0,.876,[25,22]],
  [1.857,-7.64,pi/2,1.173,[]],[-1.245,-7.64,pi/2,.918,[0,26]]
 ],{dish:setting,wood:0xb87a4a,seatColor:moss})
}
