// 300 & 310 University. The corner folds in twice below a continuous
// projecting soffit. The glass sun screens stand clear of the mullions.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,min,max,abs,rng,tint,round,clamp} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,silver,paper,shell,reveal,pane} from './millwork.js'
import {glass,glazing,entry,room,tracklights,tablet,counter} from './display.js'
import {bush,tuft} from './garden.js'
const ivory=0xf1e8dc,bronze=0x443931,tea=0x916044,graphite=0x514947
const limestone=0xd9d4c9,aluminum=0xa9b3ae,edge=0x68999a,smoke=0x60818a
const walnut=0x996342,honey=0xecc177,black=0x2c2c2e
const pal=[
 ['#eee4d1','#234954','#984437','#bc6d51','#d2aa76'],
 ['#8f3832','#f3c57e','#e4d9bc','#355065','#7b2132'],
 ['#a1a499','#ebdbc4','#2a777a','#a75339','#dfb473'],
 ['#214559','#c8a572','#f2eed5','#a55748','#8abaa9'],
 ['#d8c383','#975e36','#843120','#efe5c7','#676750'],
 ['#698e94','#ecede1','#cccdac','#1a4c68','#be8064']
]
// Original medallions and runner borders. Texture is printed once per
// dye lot and appears both on the walls and in the floor stacks.
function rug(k){
 return pic('loom'+k,136,211,(c,w,h)=>{
  let p=pal[k%pal.length],r=rng(k+123)
  const jewel=(x,y,a,b,s,t)=>{
   c.fillStyle=p[s];c.beginPath()
   const n=t?16:8
   for(let i=0;i<n;i++){
    let rad=i%2?.613:1,angle=TAU*i/n
    c.lineTo(x+rad*a*cos(angle),y+rad*b*sin(angle))
   }
   c.closePath();c.fill()
  }
  c.fillStyle=p[0];c.fillRect(0,0,w,h)
  for(let [s,i,d] of [[1,2,2],[3,5,6],[1,11,1],[2,14,4],[1,18,2]]){
   c.strokeStyle=p[s];c.lineWidth=d;c.strokeRect(i,i,w-2*i,h-2*i)
  }
  for(let i=0;i<18;i++)for(let x of [6,w-6])jewel(x,11+i*11,4,5,i%2?2:4)
  for(let i=0;i<10;i++)for(let y of [6,h-6])jewel(18+i*11,y,4,4,i%2?4:1)
  for(let i=0;i<7;i++)for(let j=0;j<12;j++)jewel(26+i*14,27+j*14,3.3,4.2,(i+j)%4+1,true)
  if(k===2||k===4){
   for(let x of [37,68,99])for(let j=0;j<3;j++){
    let y=51+j*55
    jewel(x,y,16,27,j===1?3:2);jewel(x,y,11,13,j===1?1:4,true);jewel(x,y,6,8,0)
   }
  }else{
   jewel(68,105,49,87,1);jewel(68,105,45,72,4)
   jewel(68,105,43,52,3,true);jewel(68,105,32,42,1,true)
   jewel(68,105,24,24,2,true);jewel(68,105,12,12,0,true)
   for(let x of [30,106])for(let y of [35,175])jewel(x,y,9,12,4,true)
  }
  for(let j=0;j<1900;j++){
   c.fillStyle=r()>.5?'#32201824':'#ffeaca22';c.fillRect(r()*w,r()*h,3+r()*5,.7)
  }
 })
}
function lotus(){
 return pic('loom-type',399,86,(g,w,h)=>{
  const c='#f3c860'
  textFit(g,'artsy',84,42,157,68,'Sans',240,c,-5)
  textFit(g,'rugs',305,42,159,68,'Sans',240,c,-5)
  g.translate(194,43)
  for(let j=0;j<3;j++){
   for(let i=0;i<8;i++){
    g.rotate(pi/4)
    g.beginPath();g.moveTo(-11,0)
    g.quadraticCurveTo(-12,-15,0,-40);g.quadraticCurveTo(12,-15,11,0)
    g.fillStyle=['#d7c1e0','#a577b2','#604c89'][j];g.fill()
   }
   g.rotate(pi/8);g.scale(.78,.78)
  }
 })
}
function offices(q,w,n,l,bryant){
 const step=w/n,r=rng(n)
 const mid=9.326,top=13.641
 // Sealed dark reflective glazing and opaque shadow boxes between floors.
 q.box(0,8.899,-.393,w,9.518,.712,0xa9b4b9,M.STONE)
 for(let st=0;st<2;st++){
  const base=st===0?4.142:mid,h=st===0?1.608:1.175,y=base+h,y1=st===0?mid:top
  for(let i=0;i<n;i++){
   let t=q.sub(step*(i+.5)-w/2,0)
   const c=tint(i%3===1?0xc0c5bd:0xb0b8b9,r.b(.942,1.062))
   t.box(0,base+.5*h,.018,step-.011,h-.027,.069,c,M.METAL)
   if((i+1)%4===0&&!bryant)t.box(0,.5*(y+y1),.007,step-.009,y1-y,.07,0xc8c8bd,M.METAL)
   else t.front(0,.5*(y+y1),.03,step-.012,y1-y,st?0x87aaa9:0x799594,M.GLASS,[0,0,1,1])
   if(!l)continue
   t.box(0,y,.048,step,.036,.084,graphite,M.METAL)
   t.box(-step/2,(y+y1)/2,.03,.038,y1-y,.138,graphite,M.METAL)
   if(l===2){
    let z=t.sub(-step/2,0)
    z.box(0,base+h*.5,.019,.026,h,.119,0x7e8885,M.METAL)
    z.box(0,y1-.093,.038,.083,.154,.129,0x575f5b,M.METAL)
   }
  }
 }
 for(let i=0;i<=n;i++){
  const u=q.sub(i*step-w/2,0),h=top-4.811
  const d=.709,y=top-h/2
  if(!l){u.box(0,y,.06,.126,h,.556,0xc5cdca,M.METAL);continue}
  // Structural glass carries a fine white interlayer on the lower
  // 4.7 metres. The upper two panels are green at a glancing angle.
  const blade=u.sub(0,.432,pi/2)
  for(let [a,b,dot] of [[4.811,9.638,.937],[9.638,12.312,.308],[12.312,top,.058]]){
   let k=clamp(round(dot*255),1,255)
   blade.front(0,(a+b)/2,0,d,b-a-.022,0x96ff00|k,78,[0,0,1,1])
   u.box(0,a,d*.6,.036,.029,d+.018,edge,M.METAL)
   for(let x of [-.029,.029])u.box(x,a+.007,.143,.042,.087,.204,aluminum,M.METAL)
  }
  u.box(0,y,d+.08,.043,h,.021,edge,M.METAL)
  u.box(0,7.211,d+.095,.019,4.782,.011,0xeceee7,M.METAL)
  u.box(0,y+.114,.104,.053,h-.228,.093,ivory,M.METAL)
  if(l===2){
   for(let a of [5.222,8.962,10.183,12.819]){
    u.box(0,a,.137,.098,.084,.118,aluminum,M.METAL)
    u.box(0,a,.216,.052,.124,.063,bronze,M.METAL)
   }
  }
 }
 q.box(0,top-.044,.066,w+.082,.091,.141,0x727b78,M.METAL)
}
function soffit(f,w,d,l){
 f.box(0,3.994,0,w,.343,d,graphite,M.METAL)
 if(!l)return
 let n=round(w/1.631),pitch=w/n
 for(let i=0;i<n;i++){
  const x=pitch*(i+.5)-w/2
  f.box(x,3.803,0,pitch-.012,.071,d-.027,tint(tea,1+.105*sin(i*2.6)),M.PLANK)
  if(i%2===1){
   f.box(x-.246,3.763,.036,.267,.021,d-.417,0xf5ddb9,M.GLOW)
   f.box(x-.382,3.766,.036,.03,.029,d-.365,bronze,M.METAL)
  }
 }
}
function rugStack(q,n,w,d,l){
 let r=rng(961+n)
 q.box(0,.311,0,w+.036,.258,d+.036,0x704f36,M.PLANK)
 const count=l===2?6:2,h=.232/count
 for(let i=0;i<count;i++){
  let t=q.sub(.017*r(),r.b(-.046,.044),r.b(-.035,.041))
  t.box(0,.441+(i+.5)*h,0,w,h,d,[0xaa6341,0xd0b08b,0x2f616d,0xa07361,0x8d3e35,0xefdebf][(i+n)%6],M.FABRIC)
  if(i===count-1)t.flat(0,.442+count*h,0,w-.008,d-.008,paper,M.SIGN,rug(n%6))
 }
 if(l===2)for(let s of [-1,1])for(let j=0;j<32;j++){
  let x=(j-15.5)*w/32
  q.beam([x,.66,s*(d*.5-.036)],[x+r.b(-.01,.01),.584,s*(d*.5+r.b(.034,.081))],.011,.007,0xd7c9ac,M.FABRIC)
 }
}
function gallery(b,l){
 let f=new Frame(b,0,0)
 b.poly([[201.822,11.47,184.807,11.47,184.807,12.782,182.011,15.578,180.699,15.578,180.699,28.356,201.822,28.356]],.163,0x775b4a,M.PLANK)
 f.flat(182.86,.158,14.005,4.01,4.06,0xa68b74,M.STONE)
 f.box(191.392,3.887,20.168,22.063,.22,17.919,0x4e433c,M.STUCCO)
 // The display room has two open sides in the view from the entrance.
 for(let q of [segment(b,201.779,28.349,180.689,28.349),segment(b,201.784,11.47,201.784,28.349)]){
  // Front normal must face into the room. Opposite walls lie along +X
  // and +Z in city coordinates.
  q.box(0,1.936,-.11,q.len,3.851,.22,0x4f3729,M.PLANK)
  if(!l)continue
  let n=q.len>19?8:6
  tracklights(q,0,1.357,3.575,q.len-.84,n*2,l)
  for(let j=0;j<n;j++){
   let x=q.len*((j+.5)/n-.5)
   const t=q.sub(x,0)
   t.box(0,3.205,.056,2.08,.046,.095,0xb99d69,M.METAL)
   t.box(0,1.833,.061,1.907,2.773,.052,0x774730,M.FABRIC)
   t.front(0,1.833,.092,1.891,2.731,0xffefda,M.SIGN,rug((j+n)%6))
   t.box(0,3.398,.157,1.76,.041,.081,0xffdca1,M.GLOW)
   if(l===2)for(let k=0;k<26;k++)t.box((k-12.5)*.069,.435,.086,.026,.092,.031,0xddcb9f,M.FABRIC)
  }
 }
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  if(i+j===0)continue
  let t=f.sub(183.119+i*5.006,14.269+j*5.378,j===1?.056:-.032)
  if(i===1&&j===0){
   counter(t.sub(1.45,1.269,-pi/4),2.161,1.147,.815,0x936b4b,0xd7c6a5)
   if(l)tablet(t,1.523,1.299,1.15,l)
  }else rugStack(t,3*i+j,2.71,3.655,l)
  tracklights(t,0,.821,3.661,3.14,3,l,0x725139)
 }
 if(!l)return
 for(let i=0;i<12;i++){
  let x=197.652+i%4*.504,z=25.343+Math.floor(i/4)*.404
  const c=[0x9e8f79,0xb95535,0x597a78,0x935539][i%4],h=1.21+.461*sin(i*8)
  f.pole(x,z,.168,h,.19,c,M.FABRIC,.181,10)
  f.pole(x,z,.168+h,.006,.138,tint(c,.714),M.STONE,.138)
  for(let j of [0,.39])f.pole(x,z,.367+j,.046,.191,0xcead70,M.FABRIC)
 }
 for(let x of [185.711,194.921])for(let z of [17.044,22.507]){
  f.pole(x,z,.132,3.741,.189,0x73716b,M.METAL,.191,12)
 }
}
function galleryFront(b,l){
 // The two little stone returns and the planter follow the pavement
 // exactly, so the recess can be entered from either street.
 const r=rng(300)
 for(let f of [segment(b,201.822,11.47,184.807,11.47),segment(b,180.699,15.578,180.699,27.33)]){
  let n=round(f.len/2.383)
  f.box(0,.468,-.108,f.len,.691,.296,0xe8d8c3,M.LIMESTONE)
  f.box(0,.823,-.122,f.len,.056,.282,bronze,M.METAL)
  glazing(f,0,f.len,.842,3.783,n,0x514b41,l,-.018,0,.036,.628)
  for(let i=1;i<n;i++){
   const v=f.sub(f.len*(i/n-.5),-.162)
   v.box(0,2.301,0,.033,2.947,.366,edge,M.METAL)
   if(i%3===0)v.box(0,2.286,-.018,.273,2.978,.391,0xabc2b4,M.METAL)
   if(!l)continue
   v.box(0,.461,.183,.019,.658,.051,0xbdb2a4,M.STUCCO)
   if(l===2){
    v.box(.438,.918,.082,.204,.136,.012,paper,M.STONE)
    v.box(.438,.92,.093,.159,.033,.005,bronze,M.STONE)
   }
  }
 }
 const door=segment(b,184.807,12.782,182.011,15.578)
 door.box(0,3.341,0,door.len,.873,.246,ivory,M.LIMESTONE)
 door.box(0,2.907,.045,door.len,.181,.277,0x585146,M.METAL)
 glazing(door,0,door.len,.163,2.831,4,bronze,l,0,0,.033,.478)
 door.box(0,.168,.322,1.981,.023,.793,0x342e2b,M.FABRIC)
 sign(door,0,3.319,.127,.611,.255,'300',iron,'Sans',520,3)
 for(let s of [-1,1]){
  const t=s>0?segment(b,182.011,15.578,180.699,15.578):segment(b,184.807,11.47,184.807,12.782)
  glazing(t,0,t.len,.161,3.774,1,bronze,l)
  t.box(0,1.936,-.661,.342,3.687,.361,0xbebfb1,M.METAL)
  if(l){
   sign(door,1.477*s,1.333,.088,.756,.216,lotus())
   sign(t,0,1.333,.056,.703,.21,lotus())
   sign(t,0,3.223,.056,.541,.216,'300',paper,'Sans',540)
   door.box(s*1.005,.728,.056,.039,1.073,.06,bronze,M.METAL)
   for(let j=0;j<5;j++)door.disk(s*(.216+j*.139),1.095,.041,.021,.021,0xc4b78c,M.STONE,8)
  }
 }
 let p=new Frame(b,184.696,12.189,pi/2)
 p.box(0,.508,0,1.467,.734,.704,0xe2d6c5,M.LIMESTONE)
 p.box(0,.878,.003,1.331,.039,.594,0x57503b,M.SOIL)
 if(l)for(let j=0;j<8;j++){
  bush(p,(j-3.5)*.144,.871,.028,.184,r.b(.173,.257),j%2?0x657638:0x86a73a,r,l)
  tuft(p,(j-3.5)*.153,.873,-.066,.356,.351,0x9aae49,r)
 }
 // Full return at the corner, flush with the horizontal band above.
 soffit(new Frame(b,190.444,10.722),22.754,1.492,l)
 soffit(new Frame(b,181.937,13.505),5.738,4.074,l)
 new Frame(b,180.546,11.261).box(0,6.821,0,.268,5.424,.63,aluminum,M.METAL)
 new Frame(b,190.448,10.722).box(0,4.044,0,22.77,.254,1.517,graphite,M.METAL)
 soffit(new Frame(b,179.887,21.454,pi/2),11.827,1.631,l)
 if(l){
  // Upper canopy signs along Bryant, University, and the short return
  // facing westbound pedestrians approaching the gallery.
  for(let q of [new Frame(b,182.117,9.942,pi),new Frame(b,179.039,14.042,pi/2),new Frame(b,201.843,10.722,-pi/2)]){
   sign(q,0,3.995,.013,q.a<0?1.328:3.721,.31,lotus(),0xffefc0)
  }
 }
}
function bank(b,l){
 const f=new Frame(b,207.0485,11.47,pi)
 f.box(-2.975,1.981,-.536,.753,3.961,1.075,0xc08d70,M.STONE)
 f.box(3.919,2.096,-.503,2.641,4.248,1.01,ivory,M.LIMESTONE)
 const v=reveal(f,0,5.199,.159,4.175,1.109,0xdecdb5,M.STONE)
 glazing(v,0,5.199,.16,4.175,4,bronze,l,0,2.743,.062,.619)
 room(v,5.193,4.181,6.741,0xc7bdac,0xb4a98c,0xfaeddd)
 counter(v.sub(-.274,-4.416),3.283,1.164,.87,0x4d372d,0xa7a895)
 v.box(0,2.111,-6.617,4.62,4.103,.231,0x523426,M.PLANK)
 if(!l)return
 sign(v,0,2.375,-6.487,2.91,.554,'J.P.Morgan',0xffedcb,'Fraunces',520,-3,true,true)
 tablet(v,.382,-4.557,1.167,l)
 for(let s of [-1,1]){
  let x=s*.111
  v.box(x,1.461,.144,.035,2.476,.045,silver,M.CHROME)
  for(let y of [.447,2.486])v.box(x,y,.078,.041,.043,.138,silver,M.CHROME)
  tracklights(v,0,-3.224+s*2.113,3.944,4.381,5,l)
 }
 f.box(2.466,2.101,-.539,.33,4.147,1.113,limestone,M.STONE)
 f.box(2.456,1.417,.022,.135,.253,.069,black,M.METAL)
 f.box(2.456,1.463,.062,.063,.035,.016,0x87b1a7,M.GLOW)
 f.box(3.317,1.819,.043,1.114,.698,.096,0xeeeae8,M.METAL)
 sign(f,3.317,1.817,.099,1.068,.197,'J.P.Morgan',0x372e21,'Fraunces',490,-3,false,true)
 sign(f,-2.957,1.84,.063,.538,.163,'310',silver)
 for(let i=0;i<2;i++){
  let x=4.459+i*.511
  f.box(x,2.139,.052,.384,3.081,.129,0x322e2f,M.METAL)
  f.box(x,2.149,.125,.273,2.919,.029,0x725b49,M.METAL)
  for(let k=0;k<8;k++)f.box(x,3.395-k*.303,.151,.242,.022,.036,0xd7c490,M.GLOW)
 }
 const r=rng(312)
 f.box(-1.86,.446,-.612,1.224,.582,.698,ivory,M.STONE)
 for(let j=0;j<5;j++)bush(f,-2.333+j*.234,.696,-.621,.275,.753,0x4e7442,r,l)
}
function serviceSide(b,l){
 const q=new Frame(b,181.246,32.649,pi/2)
 q.box(0,4.201,-.16,10.64,8.402,.322,0xd3cdc4,M.STONE)
 q.box(-5.54,1.919,-.268,.57,3.879,.659,limestone,M.STONE)
 q.box(-2.03,2.006,.094,4.819,3.754,.208,0x464940,M.METAL)
 pane(q,-2.03,1.791,.412,3.219,2,bronze,M.GLASS,l,.221)
 q.box(-2.03,3.937,.337,5.242,.211,.816,black,M.METAL)
 q.box(2.568,1.821,.046,3.353,3.319,.116,0x938a7d,M.METAL)
 if(l){
  for(let i=0;i<29;i++)q.box(2.569,.312+i*.092,.128,3.263,.041,.119,0x514e48,M.METAL)
  for(let d of [-1,1])q.box(-2.03+d*.109,1.434,.344,.042,.828,.062,aluminum,M.METAL)
  q.pole(4.723,.159,.135,4.016,.063,0x8f8d81,M.METAL)
 }
}
export function artsy(b,rec,l){
 const r=[...rec]
 r[4]=[210.4,11.47,180.699,11.47,180.699,37.969,...rec[4].slice(24)]
 shell(b,r,l,limestone,M.STONE,'SW')
 new Frame(b,182.13,39.82,pi/2).box(0,6.81,-.123,3.735,13.62,.246,0xcbbda7,M.STONE)
 new Frame(b,186.631,43.171,pi/2).box(0,6.81,-.123,3.272,13.62,.246,0xcbbda7,M.STONE)
 // Recessed rooftop utility enclosure as seen in the return survey.
 const t=new Frame(b,198.171,29.663)
 t.box(0,13.858,0,15.684,.44,22.226,0x8f938e,M.GRAVEL)
 for(let s of [-1,1]){
  t.box(0,14.55,10.997*s,15.841,1.953,.194,limestone,M.METAL)
  t.box(7.821*s,14.55,0,.192,1.953,22.001,limestone,M.METAL)
 }
 offices(new Frame(b,195.55,11.217,pi),29.7,24,l,false)
 offices(new Frame(b,180.524,24.612,pi/2),26.785,21,l,true)
 t.box(-17.647,8.976,-18.209,.463,9.754,.391,ivory,M.METAL)
 t.box(-7.328,4.115,-9.648,19.978,.249,18.177,graphite,M.METAL)
 gallery(b,l)
 galleryFront(b,l)
 bank(b,l)
 serviceSide(b,l)
}
