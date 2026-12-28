// Plymire building, University Avenue. Real apertures put the high
// elliptical casements and the striped shades over the public rooms.
import {pi,TAU,sin,cos,round,M,rng,tint} from './palette.js'
import {sign,textFit,pic} from './atlas.js'
import {wall,sides} from './eastMasonry.js'
import {iron,course,silver} from './millwork.js'
import {glass} from './display.js'
import {lantern} from './props.js'
import {bush} from './garden.js'
import {strapLeaves} from './straps.js'
import {at417,wine,streetFrame,pavementPots,lampPosts,fence} from './venetiaPlan.js'

const saffron=0xf1d585,cream=0xf3e7cd,lacquer=0x99231c,wineRed=0x70221d
export function mark(f,x,y,z,w,l){
 const k=w/3.3
 // Individual raised bronze letters with the gondola swash passing
 // through the final I and A, and the red script above the VENE.
 const uv=pic('Venetia gondola',478,145,(g,W,H)=>{
  textFit(g,'VENETIA',229,90,421,83,'Fraunces',400,'#4a2119',2)
  textFit(g,'café',205,29,153,58,'Fraunces',600,'#9e2619',3,true)
  g.fillStyle='#9e2619';g.strokeStyle='#9e2619';g.lineWidth=4;g.lineCap='round'
  g.beginPath();g.moveTo(248,116);g.quadraticCurveTo(357,159,427,110)
  g.lineTo(453,72);g.lineTo(461,75);g.lineTo(443,114)
  g.quadraticCurveTo(419,148,331,138);g.lineTo(263,126);g.closePath();g.fill()
  g.beginPath();g.moveTo(280,71);g.lineTo(247,116);g.lineTo(243,130)
  g.moveTo(337,66);g.lineTo(420,101);g.lineTo(444,107);g.stroke()
  g.beginPath();g.moveTo(325,61);g.lineTo(362,48);g.lineTo(403,85)
  g.quadraticCurveTo(378,68,361,66);g.closePath();g.fill()
 })
 if(l)sign(f,x+.022*k,y-.015*k,z+.011,w,.999*k,uv,0x815c4e)
 sign(f,x,y,z+.048*k,w,.999*k,uv)
}
function ceramic(f,x,w,t=.563){
 // Alternating diamond and dot wainscot, crowned in a three-inch band.
 const count=Math.max(1,round(w/.144)),h=t-.143
 f.front(x,.143+h/2,.009,w,h,0x73482d,M.TILE)
 for(let j=0;j<count;j++){
  const u=x+((j+.5)/count-.5)*w
  for(let i=0;i<3;i++){
   const y=.215+i*(h-.061)/3
   f.front(u,y,.014,w/count-.006,(h-.091)/3,0xc7905a,M.TILE)
   if((i+j)%2){
    const v=(u,y)=>f.p(u,y,.02),W=w/count*.484,H=h*.133
    f.b.quad(v(u-W,y),v(u,y-H),v(u+W,y),v(u,y+H),0x59402e,M.TILE)
    f.disk(u,y,.026,.019,.019,0xdeb365,M.GLAZE,7)
   }else f.disk(u,y,.022,.031,.031,0x325451,M.GLAZE,7)
  }
 }
 f.box(x,t-.036,.017,w+.003,.076,.048,0xe1bc79,M.GLAZE)
 for(let j=0;j<count;j++){
  const u=x+((j+.5)/count-.5)*w
  for(let s of sides)f.disk(u+s*.032,t-.035,.045,.018,.011,0x455b46,M.GLAZE,6)
  f.disk(u,t-.036,.046,.019,.022,0x89331d,M.GLAZE,7)
 }
}
function striped(q,w,l){
 const n=round(w/.236)
 const p=q.p.bind(q),z=1.526,y=2.72
 const end=3.191
 for(let j=0;j<n;j++){
  const a=(j/n-.5)*w,c=w/n,r=j%2?0xb23c3c:0xb83b36
  // A narrow ivory stripe falls on each seam between red scallops.
  for(let [u,v,h]of [[a,a+c*.135,0xf0cda2],[a+c*.135,a+c,r]]){
   q.b.quad(p(u,y,z),p(v,y,z),p(v,end,.031),p(u,end,.031),h,M.FABRIC)
   q.front((u+v)*.5,y-.067,z,v-u,.138,h,M.FABRIC)
  }
  if(l){
   const x=a+.564*c
   q.disk(x,y-.133,z+.004,c*.433,.067,r,M.FABRIC,10)
   q.ring(x,y-.134,z+.008,c*.419,.061,.012,0xe2a67b,M.FABRIC,8,pi,TAU)
  }
 }
 q.box(0,end+.073,.095,w+.034,.128,.209,0x933734,M.METAL)
 q.box(0,y-.036,z-.034,w+.012,.064,.072,cream,M.METAL)
 if(!l)return
 for(let s of sides){
  const x=s*(w*.5-.091)
  q.box(x,3.157,.071,.098,.238,.191,0x93745c,M.METAL)
  q.beam([x,3.097,.138],[x*.685,2.861,.87],.048,.074,cream,M.METAL)
  q.beam([x*.685,2.859,.87],[x,2.661,z-.032],.056,.074,cream,M.METAL)
  q.pipe([x,3.18,.029],[x,2.697,z-.047],.014,silver,M.METAL,.011,5)
 }
}
function shadeLamp(f,x,y,c,k){
 const q=f.sub(x,0,0,y)
 q.pole(0,.081,-.094,.173,.062,c,M.METAL,.061,7)
 let p=[0,0,.063]
 for(let i=1;i<=8;i++){
  const t=i*pi/8,n=[0,.172*sin(t)-.087*i/8,.29-.217*cos(t)]
  q.pipe(p,n,.016,c,M.METAL,.016,5,false);p=n
 }
 q.pole(0,.508,-.176,.113,.046,c,M.METAL,.031,8)
 q.pole(0,.508,-.233,.066,.149,c,M.METAL,.053,9)
 q.pole(0,.508,-.254,.025,.152,c,M.METAL,.154,9)
 if(k===2){
  q.pole(0,.508,-.263,.016,.127,cream,M.GLOW,.113,8)
  q.ball(0,-.281,.508,.038,0xffe7bd,M.GLOW)
 }
}
const windowXs=[.998,2.465,3.92,7.326,8.936]
export function upper(f,l,x0,x1,xs,c,bronze=false){
 const low=bronze?4.382:4.221,h=bronze?5.942:5.831
 const r=.093,W=bronze?.462:.394,top=6.715,t=.195
 const sash=bronze?0x3d3835:lacquer
 let last=x0
 for(let x of xs){
  wall(f,last,x-W,3.181,top,c)
  wall(f,x-W,x+W,3.181,low,c)
  last=x+W
  const q=f.sub(x,0),p=q.p.bind(q)
  const casing=bronze?0x433d36:0x88211b
  for(let s of sides){
   q.sub(s*W,-t*.5,s*pi/2).front(0,(low+h)/2,0,t,h-low,tint(c,.85),M.STUCCO)
   q.box(s*(W-.02),(low+h)/2,-.104,.057,h-low,.106,casing,M.PLANK)
   if(l===2)q.box(s*.026,(low+h)/2,-.121,.041,h-low,.092,sash,M.PLANK)
  }
  glass(q,0,W*2-.02,low,h+.004,-.138,.754)
  q.box(0,low,-.096,W*2,.112,.124,casing,M.PLANK)
  for(let i=1;i<=3;i++)q.box(0,low+(h-low)*i/4,-.093,W*2,.031,.073,sash,M.PLANK)
  // The plaster is cut at the continuous ellipse, including the
  // masonry underside and the inside edge visible above the door.
  for(let j=0,n=l===2?14:6;j<n;j++){
   let a=j*pi/n,b=(j+1)*pi/n
   let u=W*cos(a),U=W*cos(b),y=h+r*sin(a),Y=h+r*sin(b)
   q.b.quad(p(U,Y,0),p(u,y,0),p(u,top,0),p(U,top,0),c,M.STUCCO)
   q.b.quad(p(U,Y,-t),p(u,y,-t),p(u,y,0),p(U,Y,0),tint(c,.764),M.STUCCO)
   q.b.tri(p(0,h,-.126),p(u,y,-.126),p(U,Y,-.126),bronze?0x453b2e:0x723029,M.PLANK)
   q.beam([u,y,-.09],[U,Y,-.09],.061,.149,casing,M.PLANK)
  }
  q.box(0,low-.089,-.016,W*2+.111,.109,.372,tint(c,.88),M.STONE)
  if(l&&x>6){
   q.box(0,low-.087,.232,.973,.207,.319,0x5f392a,M.PLANK)
   let R=rng(x)
   for(let j=-2;j<=2;j++)bush(q,.182*j,low-.025,.227,.231,.259,0x536934,R,l,j%2?0x9b2429:0xd13339)
   for(let s of sides)q.beam([s*.302,low-.317,.034],[s*.302,low-.084,.371],.029,.046,iron,M.METAL)
  }
  if(l){
   // Narrow latches, split leaves and hinges.
   for(let s of sides){
    q.pole(s*(W-.08),-.187,4.88,.077,.015,0x804a29,M.METAL,.014,5)
    q.pole(s*(W-.08),-.183,5.426,.081,.015,0x804a29,M.METAL,.014,5)
   }
   q.box(.037,4.989,-.189,.014,.136,.028,0xc89639,M.METAL)
  }
 }
 wall(f,last,x1,3.181,top,c)
}

// Harbormaster-red timber folding doors, stowed on a brass overhead track.
function folded(q,w,n,l){
 q.box(0,2.713,-.122,w+.141,.117,.228,wineRed,M.PLANK,47)
 for(let u of [-.196,-.102])q.box(0,2.655,u,w,.035,.052,0x835126,M.METAL)
 q.box(0,.008,-.194,w,.016,.179,silver,M.METAL,31)
 if(!l)return
 for(let s of sides){
  let num=s>0&&n===3?4:n
  const d=w/(num+n),c=s<0?wineRed:lacquer
  const a=q.sub(s*(w/2-.055),0)
  a.box(0,1.342,-.121,.084,2.698,.214,c,M.PLANK,15)
  for(let i=0;i<num;i++){
   const f=a.sub(-s*(.072+i*.087),-.119-d*.5,(pi/2-.03*(i%2))*s)
   glass(f,0,d-.021,.393,2.61,0,.287)
   f.box(0,.214,0,d-.018,.389,.053,c,M.PLANK)
   f.box(0,2.599,0,d-.016,.078,.059,c,M.PLANK)
   for(let k of sides)f.box(k*(d/2-.031),1.341,0,.045,2.554,.055,c,M.PLANK,15)
   if(l===2){
    for(let y of [.26,1.184,2.362])f.pole(d*.5,.015,y,.092,.017,silver,M.CHROME,.016,7)
    if(i===num-1){
     f.pole(d*.312,.077,.911,.444,.014,silver,M.CHROME,.014,7)
     for(let y of [.93,1.342])f.pipe([d*.312,y,0],[d*.312,y,.084],.013,silver,M.CHROME)
    }
   }
  }
 }
}
export function venetiaFront(b,l){
 const q=at417(b),t=at417(b,wine)
 const w=10.452,f=q.sub(-2.888,0)
 upper(f,l,0,5.776,windowXs.slice(0,3),saffron)
 upper(f,l,5.776,w,windowXs.slice(3),0xefd480)
 for(let [x,u]of [[0,.156],[5.506,6.213],[10.282,w]]){
  f.box((x+u)/2,1.486,-.107,u-x,3.391,.214,saffron,M.STUCCO,15)
  if(l)ceramic(f,(x+u)/2,u-x)
 }
 for(let [x,u,n]of [[.156,5.506,3],[6.213,10.282,2]]){
  const o=f.sub((x+u)/2,0)
  o.box(0,2.962,-.098,u-x,.439,.196,saffron,M.STUCCO,35)
  folded(o,u-x,n,l)
 }
 course(f,w/2,6.499,.025,w,wineRed,[[0,.128,.331],[.133,.155,.415,1.097],[.238,.084,.583]])
 if(l)for(let i=0;i<19;i++){
  const x=.123+i*.566
  f.box(x,6.441,.29,.113,.149,.681,0x7b2c22,M.PLANK)
  f.box(x,6.488,.288,.141,.082,.705,lacquer,M.PLANK)
  f.pipe([x-.056,6.424,.614],[x+.056,6.424,.614],.054,0xa14b38,M.PLANK,.054,8)
 }
 if(l){
  let R=rng(419417)
  for(let u of [.249,1.735,3.207,4.713,6.521,8.129,9.823])
   shadeLamp(f,u,4.566,iron,l)
  for(let x of [5.727,10.387]){
   const v=f.sub(x,0)
   v.box(0,6.037,.083,.117,.716,.136,0xbb733a,M.METAL)
   v.box(0,6.423,.123,.157,.235,.179,0xd68949,M.METAL)
   v.box(0,5.717,.159,.117,.083,.216,0x996243,M.METAL)
   v.pipe([0,5.822,.134],[0,6.157,.481],.052,0xb67440,M.METAL,.045,7)
   v.box(0,5.63,.082,.225,.065,.176,0xbd8052,M.STONE)
  }
  f.box(w-.126,5.948,.471,.164,.657,.14,0xbb8447,M.METAL)
  f.box(5.884,1.647,.078,.208,.359,.08,0x4b2f27,M.METAL)
  sign(f,5.884,1.737,.123,.176,.122,'417',cream,'Sans',700)
  sign(f,5.884,1.58,.123,.176,.122,'419',cream,'Sans',700)
  if(l===2)for(let x of [.072,5.709,10.358])for(let y of [.86,1.612])f.box(x,y,.046,.071,.105,.045,tint(saffron,R.b(.679,.891)),M.STUCCO)
 }
 mark(f,2.483,3.625,.028,2.871,l)
 striped(f.sub(2.793,0),5.489,l)
 striped(f.sub(8.249,0),4.236,l)
}
function strand(q,u,v,drop,h,l){
 const W=v-u,n=Math.max(6,round(W/.418))
 const dot=(i)=>[u+i*W/n,h-drop*4*i/n*(1-i/n),0]
 for(let i=0;i<n;i++){
  q.pipe(dot(i),dot(i+1),.009,iron,M.METAL,.009,4,false)
  const [x,y,z]=dot(i)
  if(i>0){
   if(l===2)q.pole(x,z,y-.066,.078,.024,iron,M.METAL,.018,5)
   q.ball(x,y-.084,z,.048,0xffde9e,M.GLOW,.058,.048,l===2?6:4)
  }
 }
}
export function pavement(b,l){
 const f=streetFrame(b)
 const cedar=0x9b3122,iron=0x27342d
 for(let [a,c]of fence){
  const x=(a+c)*.5,w=c-a
  f.box(x,.279,.313,w,.516,.176,cedar,M.PLANK,31)
  f.box(x,.563,.298,w+.038,.053,.251,0xb93a24,M.PLANK)
  f.box(x,1.066,.319,w+.042,.039,.05,iron,M.METAL)
  if(!l)continue
  for(let j=0,n=round(w/.117);j<=n;j++){
   const u=a+w*j/n
   f.pole(u,.342,.059,1.024,.011,iron,M.METAL,.011,5)
   f.box(u,.317,.056,.019,.075,.144,iron,M.METAL)
   if(j%4===1&&l===2){
    f.beam([u,.846,.344],[u+.232,1.047,.344],.027,.03,0xc79651,M.METAL)
    f.beam([u,.846,.344],[u-.216,1.053,.344],.027,.03,0xc79651,M.METAL)
   }
  }
 }
 if(!l)return
 const r=rng(417)
 for(let [i,[x,w]]of pavementPots.entries()){
  if(i===3){
   lantern(f.sub(x,.011),l,false,4.208)
   continue
  }
  const v=f.sub(x,-.025)
  v.box(0,.429,0,w,.784,.389,0xbd784c,M.MAPLE,15)
  v.box(0,.834,0,w+.053,.068,.439,0x915537,M.MAPLE)
  v.flat(0,.873,0,w-.042,.352,0x443129,M.SOIL)
  for(let j=0;j<2;j++)bush(v,r.b(-.046,.046),.844,r.b(-.102,.102),w*.61,.373,0x508041,r,l)
  if(l===2)strapLeaves(v,0,.849,.027,.311,r.b(.31,.528),0x749d38,r)
  if(i===2){
   v.pole(0,0,.873,.481,.025,0x6d5031,M.BARK,.016,5)
   bush(v,0,1.126,0,.353,.621,0x5d862f,r,l)
  }
 }
 for(let x of lampPosts){
  f.pole(x,.351,.031,3.212,.047,iron,M.METAL,.043,8)
  f.pole(x,.351,3.226,.129,.072,iron,M.METAL,.081,8)
  f.pipe([x,3.158,.35],[x,4.371,-3.287],.011,iron,M.METAL,.009,5)
 }
 const [u,v]=lampPosts
 strand(f.sub(0,.341),u,v,.223,3.229,l)
}
