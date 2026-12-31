// The two changing boards meet the folded, illuminated chevron ribbon
// above the ticket booth. From the ground the red metal returns on the
// lettering and the run of neon underneath are as visible as the board.
import {M,pi,TAU,sin,cos,hypot,atan2} from './palette.js'
import {pic,textFit} from './atlas.js'

const oxblood=0x752326,enamel=0xbc2432,frame=0x30242b,metal=M.METAL
const ivory=0xfff6df,opal=0xffdd9e,sides=[-1,1]
const base=3.183,top=5.622,tip=3.016,margin=.328,corner=.242

function changeBoard(){
 return pic('221 Top Hat and Roberta',958,504,(g,w,h)=>{
  const r=h/9
  g.fillStyle='#fff2cc';g.fillRect(0,0,w,h)
  const band=g.createLinearGradient(0,0,0,h)
  band.addColorStop(0,'#bea16f5c');band.addColorStop(.45,'#ffeab421');band.addColorStop(1,'#d6ab6755')
  g.fillStyle=band;g.fillRect(0,0,w,h)
  for(let i=0;i<w;i+=13){
   g.fillStyle='#c8a6674d';g.fillRect(i,0,2,h)
   g.fillStyle='#fffbd4cc';g.fillRect(i+2,0,3,h)
  }
  for(let j=0;j<=9;j++){
   g.fillStyle='#87776494';g.fillRect(0,j*r,w,2)
   g.fillStyle='#fff7eb';g.fillRect(0,j*r-2,w,2)
  }
  for(let [t,y,big]of [['THURSDAY  -  SUNDAY',.5],['ASTAIRE',2,1],['& ROGERS',4,1],['TOP HAT',6.5],['ROBERTA',7.5]]){
   const n=big?100:47
   for(let i of [1,0])textFit(g,t,w*.5+3*i,y*r+3*i,w*.91,n,'Narrow',700,i?'#9d7f50ad':big?'#ac1b2b':'#105640',big?6:9)
  }
 })
}

// Pen center lines on the four-metre steel mesh. Cubics are sampled
// once per mesh detail and shared between the two sides of the marquee.
const strokes=[
 // S
 [[1.039,.784],[.829,.974,.167,.883,.357,.613],[.409,.541,.691,.454,.714,.326],
  [.759,.063,.006,.039,.077,.283],[.112,.407,.372,.412,.493,.357]],
 // t and the long crossing stroke
 [[.72,.194],[.868,.213,1.142,.583,1.255,.709]],
 [[1.255,.709],[1.175,.595,.794,.132,1.124,.152],[1.219,.161,1.323,.292,1.408,.365]],
 [[.853,.56],[1.054,.535,1.408,.585,1.714,.539]],
 // a
 [[1.633,.418],[1.433,.539,1.156,.181,1.375,.145],[1.475,.126,1.597,.334,1.669,.417]],
 [[1.669,.417],[1.561,.243,1.571,.052,1.761,.21],[1.819,.266,1.909,.382,1.95,.455]],
 // n
 [[1.95,.455],[1.811,.136]],
 [[1.811,.136],[1.94,.277,2.11,.517,2.158,.419],[2.204,.326,1.962,.012,2.267,.205],[2.4,.292,2.49,.428,2.589,.616]],
 // f
 [[2.299,.017],[2.382,.273,2.525,.856,2.693,.785],[2.821,.729,2.565,.438,2.325,.363]],
 [[2.435,.398],[2.568,.341,2.676,.15,2.537,.014]],
 // o
 [[2.937,.451],[2.738,.537,2.542,.179,2.781,.152],[2.968,.138,3.033,.353,2.944,.428]],
 // r
 [[2.944,.428],[2.989,.278,3.071,.252,3.139,.46]],
 [[3.139,.46],[3.188,.372,3.289,.378,3.312,.33],[3.235,.189,3.3,.007,3.539,.283]],
 // d
 [[3.831,.396],[3.662,.567,3.357,.213,3.549,.153],[3.744,.093,3.896,.59,3.946,.764]],
 [[3.946,.764],[3.894,.571,3.696,.151,3.954,.153]]
]
const splines=[]
function letters(l){
 if(splines[l])return splines[l]
 return splines[l]=strokes.map(path=>{
  const out=[path[0]]
  for(let p of path.slice(1)){
   if(p.length===2){out.push(p);continue}
   const a=out.at(-1),n=l===2?9:5
   for(let i=1;i<=n;i++){
    let t=i/n,s=1-t
    out.push([0,1].map(j=>a[j]*s**3+3*p[j]*t*s*s+3*p[j+2]*t*t*s+p[j+4]*t**3))
   }
  }
  return out
 })
}

function printScript(){
 return pic('221 Stanford enamel',970,258,(g,w,h)=>{
  g.scale(w/4.05,-h/1.07);g.translate(0,-1.006)
  g.lineCap='round';g.lineJoin='round'
  for(let [v,c]of [[.128,'#9d2731'],[.098,'#ebc098'],[.068,'#ef8558'],[.032,'#ffecc3']]){
   g.strokeStyle=c;g.lineWidth=v
   for(let a of letters(1)){
    g.beginPath();g.moveTo(...a[0])
    for(let p of a.slice(1))g.lineTo(...p)
    g.stroke()
   }
  }
 })
}
function script(q,l,length){
 const span=length-.228
 if(!l){
  q.front(0,top+.493,.19,span,1.079,0xffead0,M.LIT,printScript())
  return
 }
 const paths=letters(l)
 for(let [i,path]of paths.entries()){
  const z=.163+i*.0017
  const pts=path.map(([x,y])=>[(x/4.05-.5)*span,top+.064+y])
  const cross=pts.map(([x,y],j)=>{
   const a=pts[j-1]||pts[0],b=pts[j+1]||pts[j],dx=b[0]-a[0],dy=b[1]-a[1]
   const len=hypot(dx,dy)||1
   return (r,d)=>q.p(x-dy*r/len,y+dx*r/len,d)
  })
  for(let j=1;j<pts.length;j++){
   const a=cross[j-1],b=cross[j]
   // Continuous channel returns and three nested paint / glass bands.
   q.b.quad(a(.054,-.015),b(.054,-.015),b(.054,z),a(.054,z),enamel,metal)
   q.b.quad(a(-.054,z),b(-.054,z),b(-.054,-.015),a(-.054,-.015),oxblood,metal)
   q.b.quad(a(-.055,z),b(-.055,z),b(.055,z),a(.055,z),ivory,metal)
   if(l===2){
    q.b.quad(a(-.036,z+.004),b(-.036,z+.004),b(.036,z+.004),a(.036,z+.004),0xe9846a,metal)
    q.b.quad(a(-.021,z+.009),b(-.021,z+.009),b(.021,z+.009),a(.021,z+.009),0xea8447,M.GLOW)
   }
   q.b.quad(a(-.011,z+.017),b(-.011,z+.017),b(.011,z+.017),a(.011,z+.017),0xffedbe,M.GLOW)
  }
  for(let j of [0,pts.length-1]){
   const [x,y]=pts[j]
   q.pipe([x,y,-.011],[x,y,z],.052,oxblood,metal,.052,8,false)
   q.disk(x,y,z+.001,.052,.052,ivory,metal,10)
   q.disk(x,y,z+.011,.033,.033,0xce7554,metal,9)
   q.disk(x,y,z+.018,.013,.013,0xffedbc,M.GLOW,8)
  }
 }
}

function face(q,l,w,side){
 const y=(base+top)*.5,H=top-base
 const W=w-.279,h=H-.263
 q.box(0,y,-.094,w,H,.192,enamel,metal)
 q.box(0,y,.013,w-.096,H-.093,.067,frame,metal)
 q.box(0,y,.05,w-.19,H-.187,.041,0x362c2f,metal)
 q.front(0,y,.074,W,h,0xf5e7d9,M.LIT,changeBoard())
 for(let end of sides){
  q.box(0,y+end*H*.482,.012,w+.013,.062,.077,end<0?oxblood:enamel,metal)
  q.box(end*(W*.5+.012),y,.079,.031,h+.023,.032,0x6f6350,metal)
 }
 if(l){
  for(let i=0;i<=9;i++)q.box(0,y+(i/9-.5)*h,.088,W,.011,.024,0xb3a88d,metal)
  if(l===2)for(let i=0;i<=9;i++)for(let s of sides){
   q.disk(s*(W*.5+.017),y+(i/9-.5)*h,.099,.006,.006,0x312f33,metal,6)
  }
 }
 const N=l?16:8
 function a(i){
  const t=i/N
  const u=side<0?t:1-t
  return [w*(t-.5),top+.85+.153*cos(TAU*(u-.04))+.08*u]
 }
 for(let i=0;i<N;i++){
  const [x,v]=a(i),[X,V]=a(i+1)
  q.b.quad(q.p(x,top,-.055),q.p(X,top,-.055),q.p(X,V,-.055),q.p(x,v,-.055),
   0x3c3532,M.FENCE,null,[i*.36,0,(i+1)*.36,1.165])
  q.beam([x,v,-.044],[X,V,-.044],.043,.054,frame,metal)
  if(l&&i%4===0)q.box(x,(top+v)*.5,-.094,.039,v-top,.047,frame,metal)
 }
 script(q,l,w)
}

// Arc length s travels down the nose, around the rounded sheet-metal
// corner, then all the way back along the underside toward the booth.
const arc=corner*pi/2,heel=base+.12,under=heel-corner
function path(s,d=0){
 if(s>0)return [heel+s,tip+d]
 if(s< -arc)return [under-d,tip-corner+arc+s]
 const a=s/corner
 return [heel+(corner+d)*sin(a),tip-corner+(corner+d)*cos(a)]
}
function arrow(q,l,t,index){
 const p=(x,y,d)=>q.p(x,...path(t+y,d))
 const bright=index%5!==2
 for(let s of sides){
  const x=s*.281
  q.b.quad(p(0,-.09,.003),p(x,.015,.003),p(x,.174,.003),p(0,.062,.003),enamel,metal)
  if(l){
   for(let [a,b]of [[-.09,.015],[.062,.174]])q.b.quad(p(0,a,.004),p(x,b,.004),p(x,b,.034),p(0,a,.034),oxblood,metal)
   q.b.quad(p(0,-.09,.034),p(x,.015,.034),p(x,.174,.034),p(0,.062,.034),enamel,metal)
   const color=bright?0xff7159:0xb66e68,m=bright?M.GLOW:metal
   const glow=(u,v,U,V)=>{
    const [y,z]=path(t+v,.057),[Y,Z]=path(t+V,.057)
    q.pipe([s*u,y,z],[s*U,Y,Z],.0091,color,m,.0091,l===2?6:4,false)
   }
   glow(.008,-.085,.267,.017)
   glow(.267,.017,.267,.16)
   glow(.267,.16,.007,.058)
   if(l===2){
    const [y,z]=path(t-.03,.03),[Y,Z]=path(t-.03,.059)
    q.pipe([s*.027,y,z],[s*.027,Y,Z],.014,frame,metal,.013,6)
   }
  }
 }
}
function ribbon(f,l){
 const n=13,start=3.437,end=-3.049
 const span=[start,0,...Array.from({length:n},(_,i)=>-(i+1)*arc/n),end]
 const p=(u,s,d)=>f.p(u,...path(s,d))
 for(let j=1;j<span.length;j++){
  const s=span[j-1],S=span[j]
  f.b.quad(p(-margin,S,0),p(margin,S,0),p(margin,s,0),p(-margin,s,0),ivory,metal)
  for(let side of sides){
   const x=side*margin
   f.b.quad(p(x,S,0),p(x,S,-.205),p(x,s,-.205),p(x,s,0),0xd1bfa4,metal)
   if(l)f.b.quad(p(x+side*.006,S,-.038),p(x+side*.006,S,-.159),
    p(x+side*.006,s,-.159),p(x+side*.006,s,-.038),0xe0d7bf,metal)
  }
 }
 f.box(0,heel+start,-.12+tip,.658,.031,.246,ivory,metal)
 f.box(0,heel+start*.5,tip-.201,.659,start,.028,oxblood,metal)
 for(let i=-10;i<=10;i++)arrow(f,l,.033+i*.309,i+10)
 if(!l)return
 for(let s of sides)for(let i=0;i<56;i++){
  const t=start-.078-.114*i,[y,z]=path(t,-.109)
  const lit=i%4!==1
  if(l===2)f.pipe([s*.32,y,z],[s*.36,y,z],.024,frame,metal,.019,6,false)
  f.ball(s*.365,y,z,.03,lit?opal:0xb4a98a,lit?M.GLOW:metal,.026,.026,5)
 }
}
function soffit(f,l){
 const z=2.751
 // A narrow centre step follows the chevron channel.
 for(let s of sides){
  const p=(x,y,z)=>f.p(x*s,y,z)
  f.b.quad(p(.25,base,-.124),p(3.762,base,-.124),p(3.762,base,.245),p(.25,base,z+.075),
   ivory,metal,[0,-1,0])
  f.b.quad(p(.25,top,-.124),p(.25,top,z+.07),p(3.762,top,.236),p(3.762,top,-.124),
   0x81524b,metal,[0,1,0])
  if(!l)continue
  for(let [x,d]of [[.691,.274],[1.385,.274],[2.146,.274],[2.935,.274],
   [.644,.992],[1.403,.878],[2.213,.723],[.627,1.741],[1.299,1.382]]){
   f.pole(s*x,d,base-.023,.026,.085,0x564538,metal,.09,11,false)
   f.pole(s*x,d,base-.027,.011,.064,opal,M.GLOW,.068,11)
  }
  for(let [x,d]of [[1.221,1.971],[3.137,.528]])f.pipe([s*x,top-.009,d],[s*x,7.536,-.064],.018,0x493e35,metal,.018,6)
 }
 f.box(0,top-.035,1.387,.551,.092,2.834,0x73574e,metal)
}
export function marquee(f,l){
 soffit(f,l)
 const dx=3.751-.292,dz=2.748-.213,angle=atan2(dz,dx)
 for(let s of sides)face(f.sub(s*(.292+dx*.5),.213+dz*.5,-s*angle),l,hypot(dx,dz),s)
 ribbon(f,l)
}
