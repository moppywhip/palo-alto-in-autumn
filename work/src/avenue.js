import {Frame,segment} from './mesh.js'
import {M,abs,cos,sin,pi,TAU,rng,tint,min,max,round,floor} from './palette.js'
import {seatRow} from './benches.js'
import {bush,greens,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {bench} from './props.js'
import {tassoStripEnd} from './universityCurb.js'
import {pic} from './atlas.js'

// Fit whole groups of parking spaces between the surveyed curb projections.
// Both rows face into the curb from the right-hand travel lane. The 45°
// stripe tips project farther along the block than their bases.
export function stalls(road,guides){
 const [name,hw,,,,,pts]=road,blocks=[]
 if(name!=='University Avenue'||pts[0]<-87||pts[0]>682)return blocks
 const [wells,beds]=guides
 const a=pts[0],b=pts[2],slot=round(a/85.43)
 const f=new Frame(null,0,0)
 for(let side of [-1,1]){
  let angled=side*((slot&1)?-1:1)<0
  const strip=(start,end)=>{
   const tasso=side>0&&start<tassoStripEnd&&end>tassoStripEnd
   if(tasso)end=tassoStripEnd
   const space=end-start
   const n=floor(angled?(space-2.43)/3.31:space/(tasso?5.82:5.94))
   if(n<1)return
   const stride=min(angled?3.889:6.69,(space-(angled?2.43:0))/n)
   const mid=(start+end)/2
   const first=mid-stride*n*.5
   let line=i=>f.sub(first+i*stride,side*(angled?6.07:6.414),angled?pi*.25:pi*.5)
   for(let i=0;i<n;i++){
    let x=first+(i+.5)*stride-(angled?side*1.037:0)
    let z=side*(angled?5.033:6.361),rot=(angled?pi*.25:0)+(side<0?pi:0)
    blocks.push({x,z,rot,q:line(i),last:i===n-1?line(i+1):null,angled,side})
   }
  }
  let t=a+11.25
  for(let [x,z] of beds)if(z*side>0&&x>a+9&&x<b-9&&x<(a+b)*.5)t=x+5.821
  let stop=b-11.25
  for(let [x,z] of beds)if(z*side>0&&x>a+9&&x<b-9&&x>(a+b)*.5)stop=x-5.821
  for(let [x,z] of wells)if(z*side>0&&x>a&&x<b){
   strip(t,x-1.023)
   t=max(t,x+1.023)
  }
  strip(t,stop)
 }
 return blocks
}
export function parkingPaint(b,road,guides){
 for(let {q,angled,last} of stalls(road,guides)){
  for(let u of last?[q,last]:[q]){
   u.b=b;u.flat(0,.017,0,angled?3.365:2.061,.071,0xdedbd3,M.WHITELINE)
  }
 }
}

// On the corner walls the oak motif alternates silhouette and cut-out.
const iron=0x312e2d
function casting(){
 return pic('oak rail',266,64,(c,w,h)=>{
  c.fillStyle='#fff'
  c.beginPath()
  c.moveTo(0,63);c.lineTo(0,61)
  c.bezierCurveTo(67,61,81,6,133,5);c.bezierCurveTo(185,5,202,61,266,61)
  c.lineTo(266,64);c.fill()
  const leaf=(x,y,a,s,cut)=>{
   c.save()
   c.translate(x,y);c.scale(s,s);c.rotate(a)
   if(cut)c.globalCompositeOperation='destination-out'
   c.beginPath()
   c.moveTo(-1,0);c.lineTo(-1,-9)
   c.bezierCurveTo(-17,-15,-10,-20,-6,-17)
   c.bezierCurveTo(-19,-27,-12,-33,-6,-26)
   c.bezierCurveTo(-15,-42,-8,-41,-4,-36)
   c.bezierCurveTo(-6,-52,6,-52,4,-36)
   c.bezierCurveTo(8,-41,15,-42,6,-26)
   c.bezierCurveTo(12,-33,19,-27,6,-17)
   c.bezierCurveTo(10,-20,17,-15,1,-9);c.lineTo(1,0)
   c.fill()
   c.restore()
  }
  for(let s of [-1,1]){
   leaf(133+121*s,63,-s*.087,1.19,false)
   leaf(133+118*s,62,-s*.632,1.116,false)
   leaf(133+69*s,42,-s*.57,1.14,false)
   leaf(133+66*s,42,s*.3,.873,false)
   leaf(133+5*s,57,s*.574,.966,true)
  }
  leaf(133,57,0,.98,true)
  c.fillRect(0,60,w,4);c.fillRect(0,0,w,4)
 })
}

function seat(f,l){
 const w=2.156
 if(l!==2){bench(f,w,l,0xba9a75,iron);return}
 for(let j=0;j<4;j++){
  let h=.433+.008*abs(j-1),z=.212-j*.133
  f.box(0,h,z,w,.076,.112,tint(0xd0af89,.994-.043*cos(3*j)),M.STUCCO)
  for(let x of [-1.081,1.081])f.sub(x,z,x>0?-pi/2:pi/2).disk(0,h,0,.009,.009,0x58504b,M.METAL,7)
 }
 for(let j=0;j<3;j++)f.box(0,.598+j*.136,-.236-j*.029,w,.104,.057,tint(0xc09b78,1-.031*j),M.STUCCO)
 for(let x of [-1.027,.012,1.027]){
  f.box(x,.36,-.003,.042,.055,.522,iron,M.METAL)
  f.beam([x,.036,.123],[x,.38,.124],.096,.061,iron,M.METAL)
  f.box(x,.05,.039,.083,.049,.421,iron,M.METAL)
  f.beam([x,.36,-.207],[x,.92,-.333],.054,.051,iron,M.METAL)
  f.box(x,.538,.281,.047,.35,.028,iron,M.METAL)
  f.box(x,.724,-.017,.046,.03,.506,iron,M.METAL)
  f.beam([x,.685,.284],[x,.724,.225],.043,.032,iron,M.METAL)
  for(let j=0;j<3;j++)f.disk(x,.598+j*.136,-.202-j*.029,.009,.009,0x665042,M.METAL,7)
 }
}
function capSection(q,length,l,index){
 const stone=0xb7a998
 q.box(0,.403,0,length+.031,.569,.225,stone,M.CONCRETE,31,[.62,.62,1,1])
 q.box(0,.647,0,length+.013,.08,.246,0x907866,M.CONCRETE,31)
 if(!l){q.box(0,.729,0,length+.019,.084,.257,0x447680,M.METAL,31);return}
 q.box(0,.737,0,length+.006,.109,.211,0x5a8381,M.TILE,31)
 if(l===2){
  let n=round(length/.221)
  for(let i=0;i<n;i++){
   const x1=i*length/n-length*.5,x2=x1+length/n
   const c=tint(0x387886,1.03+.127*sin(i*2.97+index*6))
   q.box((x1+x2)*.5,.777,0,x2-x1-.004,.044,.173,c,M.METAL,31)
   for(let z of [-.087,.087])q.pipe([x1+.002,.742,z],[x2-.002,.742,z],.058,c,M.METAL,.058,8,false)
   if(i%2===0)for(let s of [-1,1])q.box(x1,.397,.114*s,.013,.524,.003,0x8f7765,M.STUCCO,3)
  }
 }
 q.box(0,.988,0,length+.053,.023,.034,iron,M.METAL,31)
 q.box(0,.812,0,length+.053,.017,.029,iron,M.METAL,31)
 let n=max(1,round(length/.742))
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*length
  q.box(x,.894,0,.027,.247,.042,iron,M.METAL,31)
  if(i<n)q.front(x+length/(2*n),.901,0,length/n,.167,iron,M.SIGN,casting())
 }
}
function corner(b,v,l){
 const {x,z,second}=v,f=new Frame(b,x,z,z<0?pi:0)
 const r=rng(x*1.63-z*7)
 // A flared end toward the first parking space, one curved wall along
 // the gutter and a pair of short returns around each soil pocket.
 const pts=[[-3.83,-.306],[-3.7,-.458],[-2.641,-.736],[2.643,-.736],[3.7,-.458],[3.83,-.306]]
 for(let i=1;i<pts.length;i++){
  let a=pts[i-1],p=pts[i],q=segment(b,...a,...p)
  capSection(f.sub(q.x,q.z,q.a),q.len,l,i)
 }
 for(let s of [-1,1]){
  const h=f.sub(3.812*s,.181,s*pi/2)
  h.box(0,.409,0,1.136,.551,.218,0xb9ad9c,M.CONCRETE,31)
  h.box(0,.709,0,1.161,.072,.24,0xb8a89c,M.STONE,31)
  f.box(3.038*s,.34,.691,1.531,.432,.19,0xb5a38e,M.CONCRETE,31)
  f.flat(2.987*s,.377,.013,1.379,1.217,0x614733,M.SOIL)
  f.box(2.3*s,.354,.067,.124,.422,1.339,0xb19d8a,M.CONCRETE,31)
  if(!l)continue
  for(let j=0;j<7;j++){
   let u=3.02*s+.507*cos(j*TAU/7),w=.11+.435*sin(j*TAU/7)
   bush(f,u,.345,w,.284,r.b(.271,.685),r.pick(greens),r,l,j%6?0:0xf9d46e)
   if(l===2)strapLeaves(f,u,.357,w,.48,r.b(.369,.735),0x918442,r)
  }
 }
 if(l){
  for(let i of [-1,1]){
   const q=f.sub(i*1.105,-.214,0,.154)
   if(i<0||second)seat(q,l)
   else{
    q.box(0,.211,-.073,2.211,.398,.62,0xa09381,M.CONCRETE,31)
    for(let j=-2;j<=2;j++)bush(q,j*.431,.412,-.061,.36,r.b(.196,.551),0x618247,r,l,j%2?0xffcc80:0)
   }
  }
 }
}

function pocket(b,v,level){
 const [x,z,occupied]=v,f=new Frame(b,x,z,z<0?pi:0),r=rng(x*9.13+z*7.61)
 if(!level)return
 f.pole(0,.928,.144,.059,.684,0x634939,M.SOIL,.676,16)
 f.flat(0,.201,1.262,1.334,.807,0x644734,M.SOIL)
 if(level===2){
  f.box(0,.197,1.746,1.357,.065,.126,0x8b7163,M.BRICK,31)
  for(let s of [-1,1])f.box(.68*s,.186,1.352,.062,.083,.783,0x8c7263,M.BRICK,31)
 }
 if(!occupied)bush(f,0,.19,.931,.637,r.b(.51,.876),r.pick(greens),r,level,0xe2d096)
 for(let j=0;j<(level===2?11:4);j++){
  let a=j*2.4
  let u=.476*cos(a),v=.94+.527*sin(a)
  if(level===2)strapLeaves(f,u,.196,v,r.b(.406,.547),r.b(.481,.902),r.pick([0x787b38,0x5c7838,0x858b4d,0x6c813a]),r)
  else tuft(f,u,.171,v,r.b(.416,.642),r.b(.448,.876),r.pick([0x73772d,0x678348,0xa98d43,0x688156]),r)
 }
}
export const twoSeats=(x,z)=>abs(x)<35||rng(x+z)()>.378
export function avenue(world,insert){
 const {data,nav}=world,[wells,beds]=data.edgeGuides
 nav.rect(new Frame(null,245.476,8.447),0,0,.843,.654,.043)
 insert(245.476,8.447,cabinet,[245.476,8.447],1)
 for(let [x,z] of beds){
  const f=new Frame(null,x,z,z<0?pi:0)
  nav.rect(f,0,-.312,7.754,.995,.072)
  for(let i of [-1,1])if(i<0||twoSeats(x,z))seatRow(nav,f.sub(i*1.105,-.214,0,.154),'University',2,1.02,.474)
  for(let s of [-1,1])nav.rect(f,3.01*s,.216,1.591,1.192,.068)
  insert(x,z,corner,{x,z,second:twoSeats(x,z)},5)
 }
 for(let [x,z] of wells){
  const f=new Frame(null,x,z,z<0?pi:0)
  nav.rect(f,0,1.162,1.223,1.164,.051)
  let tree=data.t.some(t=>t[7]===1&&abs(t[0]-x)<.5&&t[1]*z>0)
  insert(x,z,pocket,[x,z,tree],2)
 }
}

// Painted signal box beside the Florence crossing. The pattern is original,
// using the marine blue ground, crescents and small red accents on the site.
function paintedPanel(){
 return pic('signal-wrap',105,183,c=>{
  c.fillStyle='#245397';c.fillRect(0,0,105,183)
  const circle=(x,y,r,h)=>{
   c.fillStyle=h;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
  }
  circle(-12,12,55,'#162d61');circle(-21,21,46,'#4fadd0')
  circle(1,94,35,'#f3c7a0');circle(-3,89,32,'#183d78')
  circle(28,106,10,'#ed5631')
  circle(104,158,48,'#e44922');circle(98,173,35,'#17618c')
  circle(88,84,35,'#1b4164');circle(81,80,29,'#2760a1')
  circle(88,65,6,'#efc093')
  c.fillStyle='#bde0eb';c.fillRect(59,18,19,48)
  c.fillStyle='#056cae';c.fillRect(50,24,17,48)
  c.fillStyle='#eb5b28';c.fillRect(84,0,7,49)
 })
}
function cabinet(b,rec,l){
 const [x,z]=rec,f=new Frame(b,x,z,pi)
 f.box(0,.214,0,.91,.132,.691,0x777778,M.CONCRETE)
 f.box(0,1.039,0,.753,1.563,.579,0x1b4268,M.METAL)
 f.box(0,1.821,0,.809,.048,.607,0x356795,M.METAL)
 if(!l)return
 for(let s of [0,1,2,3]){
  let q=f.sub(0,0,s*pi/2),w=s%2?.579:.753,d=s%2?.377:.29
  q.front(0,1.048,d+.003,w,1.529,0xffffff,M.SIGN,paintedPanel())
  if(l<2)continue
  q.box(w*.346,1.07,d+.017,.037,.136,.029,0x7d888b,M.CHROME)
  if(s%2)for(let i=0;i<6;i++)q.box(0,.449+i*.027,d+.011,.416,.018,.016,0x192948,M.METAL)
  if(!s){
   q.box(.16,1.665,d+.009,.172,.085,.017,0xd0d2ce,M.METAL)
   for(let i=0;i<3;i++)q.box(.16,1.643+i*.022,d+.018,.123,.007,.003,iron,M.METAL)
  }
 }
}
