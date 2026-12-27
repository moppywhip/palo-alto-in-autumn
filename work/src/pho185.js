// The measured 185 University drum projects beyond the lower parapets.
// Angles start on University and increase towards Emerson.
import {Frame,segment,inside} from './mesh.js'
import {M,pi,TAU,abs,sin,cos,max,min,ceil,round,atan2,hypot,rng,tint} from './palette.js'
import {textFit,sign,pic} from './atlas.js'
import {bronze,paper,silver,iron,pane} from './millwork.js'
import {glass,glazing,entry} from './display.js'
import {diningRoom,hanoiSolids} from './hanoi.js'

function bowl(){
 return pic('pho-bowl',136,136,(g,w,h)=>{
  g.fillStyle='#fff3d2';g.beginPath();g.arc(68,68,67,0,TAU);g.fill()
  g.strokeStyle='#ba702e';g.lineWidth=3;g.stroke()
  g.fillStyle='#a92432';g.beginPath();g.arc(67,69,39,0,pi);g.fill()
  g.fillStyle='#fcdf68';g.beginPath();g.ellipse(67,68,39,11,0,0,TAU);g.fill()
  for(let i=0;i<9;i++){
   g.fillStyle=i%2?'#426025':'#963b24';g.beginPath()
   g.ellipse(44+i*6,68+sin(i*6)*7,6,4,.8,0,TAU);g.fill()
  }
  g.fillStyle='#fff3d2';g.fillRect(31,80,72,3);g.fillRect(31,86,72,3)
  g.strokeStyle='#391814';g.lineWidth=3
  for(let d of [-1,1]){g.beginPath();g.moveTo(25,35+6*d);g.lineTo(73,64+2*d);g.stroke()}
  textFit(g,'HA NOI',69,25,67,14,'Fraunces',700,'#a63424',9)
  textFit(g,'PALO ALTO',68,117,62,10,'Sans',680,'#793927',5)
 })
}
function phoScript(){
 // Write the diacritics separately so the same lettering survives when
 // the browser only has the included Latin brush face.
 return pic('pho-brush',535,143,(g,w,h)=>{
  for(let i=0;i<2;i++){
   let col=i?'#b52740':'#fff6f3'
   g.save();g.translate(5,11);g.scale(1,.951)
   g.font='400 116px Script'
   g.textBaseline='alphabetic';g.lineJoin='round';g.lineCap='round'
   g.strokeStyle=col;g.fillStyle=col
   const a='Pho Ha Noi',sx=511/g.measureText(a).width;g.scale(sx,1)
   g.lineWidth=i?1:7
   if(i)g.fillText(a,0,98);else g.strokeText(a,0,98)
   const pos=(i)=>g.measureText(a.slice(0,i)).width
   function accent(j,x1,y1,...p){
    let u=pos(j+1)-10
    g.beginPath();g.moveTo(u+x1,y1)
    for(let i=0;i<p.length;i+=2)g.lineTo(u+p[i],p[i+1])
    g.stroke()
   }
   g.lineWidth=i?4.38:9.74
   accent(2,1,53,10,50,14,46,15,41)
   accent(2,-16,27,-9,22,-2,23,0,27,-2,31,-10,37)
   accent(5,-9,26,0,39)
   accent(8,-18,40,0,27,6,40)
   accent(8,-22,109,-23,112)
   g.restore()
  }
 })
}

const X=-12.269,Z=-14.528,R=2.774,A=pi/4
const w=-24.32,e=-9.182,s=-40.509,n=-11.47,h=6.98
const ash=0x706964,stucco=0xd4cec1,gray=0x726e6b,shade=0x615e5c,cream=0xe5d6b8
const rail=0xb2b6b3,edge=0x47423d,copper=0x736156,brown=0x9c896a
const lower=.823,top=3.037
const start=-1.298,end=pi/2+1.015
const stops=[[start,-.737],[-.737,.021],[.021,.425],[.425,pi/2-.425],[pi/2-.425,1.523],[1.523,2.274],[2.274,end]]
const point=(a,r=R)=>[X+r*sin(a),Z+r*cos(a)]
const facet=(b,a,c,r=R)=>segment(b,...point(a,r),...point(c,r))
const uw=point(start)[0],ez=point(end)[1]
const plain=[
 [w,n,uw,n],[uw,n,...point(start)],
 [...point(end),e,ez],[e,ez,e,s]
]
const footprint=[
 w,s,w,n,uw,n,...stops.flatMap(([a,c],i)=>{
  if(i%2)return point(a)
  return Array.from({length:6},(_,j)=>point(a+(c-a)*j/6)).flat()
 }),...point(end),e,ez,e,s
]
export const in185=(x,z)=>x>=w&&x<=e&&z>=s&&z<=n&&inside(x,z,footprint)
const palette=[0x665244,0x7a6141,0x928164,0x736e63,0xb3966e,0x938476,0x806c5d]
function veneer(f,len,l){
 f.box(0,.483,-.045,len+.002,.685,.142,0xb2986f,M.AGGREGATE)
 f.box(0,.837,-.016,len+.007,.042,.171,0x5d5148,M.STONE)
 if(!l)return
 let r=rng(f.x-f.z*17)
 for(let j=0;j<2;j++){
  let count=ceil(len/(j?.309:.41))
  for(let k=0;k<count;k++){
   let x=len*((k+.5)/count-.5)
   f.box(x,j?.726:.375,.033,len/count-.006,j?.184:.462,.031,
    j?r.pick(palette):tint(0xc8ad85,r.b(.842,1.092)),M.AGGREGATE)
  }
 }
}
function frame(f,x){
 f.box(x,2.331,.067,.227,.229,.13,0x383d3e,17)
 f.box(x,2.331,.136,.184,.18,.037,0xe8f4f2,20)
}
function signRack(q,w,y,l){
 const rad=w*1.058
 const tex=phoScript()
 if(!l){q.front(0,y,.138,w,w*.239,0xffeae1,45,tex);return}
 // Arch the script around the smaller bowl emblem on the two flat walls.
 q.disk(0,y-.196,.093,.434,.417,bronze,17,24)
 q.front(0,y-.201,.115,.826,.826,0xffead7,22,bowl())
 for(let j=0;j<18;j++){
  const a=t=>[w*(t-.5),y+.217-rad+Math.sqrt(rad*rad-(w*(t-.5))**2)]
  const [x,z]=a(j/18),[X,Z]=a((j+1)/18),len=.249*w
  let [u,v,U,V]=tex
  const ramp=[u+(U-u)*j/18,v,u+(U-u)*(j+1)/18,V]
  for(let d of [.058,.145])q.b.quad(q.p(x,z-.5*len,d),q.p(X,Z-.5*len,d),q.p(X,Z+.5*len,d),q.p(x,z+.5*len,d),d<.1?0x20151a:0xfff1e5,d<.1?21:45,[-q.v,0,q.u],ramp)
 }
}
function canopy(f,width,y,deep,l,curve=true){
 // Each dark stripe turns over the valance. Recessed front and folding
 // wings have different head heights and projection.
 let count=2*round(width/.374)+1
 const red=0x862e31,sand=0xe8c9a4
 const profile=curve?Array.from({length:l===2?9:5},(_,i)=>{
  let t=i/(l===2?8:4)*pi/2
  return [deep*sin(t),y-.685*(1-cos(t))]
 }):[[.02,y],[deep,y-.916]]
 profile.push([deep,profile[profile.length-1][1]-.14])
 for(let i=0;i<count;i++){
  const x=(i/count-.5)*width,X=x+width/count+.0006,c=i%2?sand:red
  for(let j=1;j<profile.length;j++){
   const [d,h]=profile[j-1],[D,H]=profile[j]
   f.b.quad(f.p(x,H,D),f.p(X,H,D),f.p(X,h,d),f.p(x,h,d),c,M.FABRIC)
  }
 }
 const Y=profile[profile.length-1][1]
 for(let d of [-1,1]){
  const a=d*(width/2-.018)
  f.pipe([a,Y+.076,deep],[a,Y+.076,.03],.015,edge,17,.015,5)
  for(let j=1;j<profile.length;j++){
   const [b,H]=profile[j-1],[B,h]=profile[j]
   f.b.tri(f.p(a,H,b),f.p(a,h,B),f.p(a,Y+.018,.025),j%2||!curve?red:sand,15)
  }
 }
 f.box(0,Y+.064,deep-.046,width-.048,.034,.032,iron,17)
 if(l===2)for(let j=0;j<width/.428;j++){
  const x=width*((j+.5)/ceil(width/.428)-.5)
  f.pole(x,deep-.093,Y-.022,.108,.013,iron,17,.013,6)
  f.ball(x,Y-.041,deep-.093,.032,0xffd293,20,.045,.035,6)
 }
}
function lining(v,l,depth=.289){
 if(!l)return
 const f=v.sub(0,-depth,pi)
 const w=v.len
 f.box(0,1.81,0,w+.01,3.359,.031,0xf1e4d1,M.STUCCO)
 f.box(0,.586,.025,w+.019,.877,.032,0x9a5938,M.MAPLE)
 f.box(0,1.024,.028,w+.024,.057,.061,0x452b21,M.MAPLE)
 f.box(0,.202,.036,w+.014,.121,.053,0x37291f,M.MAPLE)
 if(l===2&&w>.61)for(let x=-w/2+.03;x<w/2;x+=.188)
  f.box(x,.616,.039,.011,.758,.009,0x573823,M.MAPLE)
}
function corridor(f,W,l,uni){
 const low=uni?.211:.923,x=uni?.596:-2.558
 const L=uni?5.806:12.883,y=uni?3.908:3.774
 f.box(0,5.078,-.139,W+.019,3.776,.27,stucco,M.STUCCO)
 f.box(0,3.149,-.146,W+.019,.22,.293,uni?ash:gray,M.STUCCO)
 f.box(0,6.816,-.027,W+.019,.285,.111,0xbca588,M.PEBBLE)
 f.box(0,6.986,-.029,W+.054,.091,.213,edge,17)
 for(let d of [-1,1]){
  let a=d>0?x+L/2:-W*.5,k=d>0?W*.5:x-L/2
  let p=f.sub((a+k)/2,0),w=k-a
  p.box(0,1.617,-.128,w+.004,3.019,.266,gray,1)
  veneer(p,w,l)
  p.len=w
  lining(p,l)
  if(uni||d<0)frame(f,x+d*(L/2+.635))
 }
 if(!uni){
  f.box(x,low/2,-.132,L+.07,low,.245,gray,1)
  veneer(f.sub(x,0),L,l)
 }
 const u=f.sub(x,0)
 if(!l)u.front(0,(low+top)*.5,-.121,L,top-low,0x706d65,M.GLASS)
 else if(uni)entry(u,0,-.099,L*.305,top,rail,l,'',true,2.431,.185)
 if(l&&uni){
  for(let d of [-1,1])glazing(u,d*L*.326,L*.348,.193,top,2,rail,l,-.122,0,.051,.32)
  u.box(0,.177,-.058,L,.078,.364,rail,17)
  for(let j=-1;j<=1;j++)u.box(j*2.017,.289,-.115,1.921,.095,.129,rail,17)
 }else if(l){
  // Two runs, each six lower fixed lites with horizontal transoms.
  for(let d of [-1,1]){
   glazing(u,d*(L*.25+.065),L*.5-.113,.895,top,6,rail,l,-.12,2.466,.059,.361)
   const q=u.sub(d*(L*.25+.065),0)
   q.box(0,.871,-.014,L*.5-.011,.084,.34,edge,17)
  }
  u.box(0,1.964,-.066,.282,2.23,.269,gray,1)
  if(l===2)for(let j=0;j<7;j++){
   let q=u.sub((j-3)*1.68,0)
   q.box(0,3.947,0,.097,.13,.08,iron)
   q.pipe([0,3.942,0],[0,4.043,.569],.014,iron,17,.019,7)
   q.pole(0,.623,3.947,.089,.137,iron,17,.047,14)
  }
 }
 if(uni)canopy(u,L+.519,y,.988,l)
 else for(let d of [-1,1])canopy(u.sub(d*(L*.25+.132),0),L*.5+.247,y,.988,l)
 signRack(u,uni?3.352:3.463,5.103,l)
}


// The revolving view in front of each upper pane should reflect the street.
function highWindow(q,width,l){
 const w=width*.552
 q.box(0,5.484,.093,w+.076,1.524,.133,0x463d36,17)
 q.front(0,5.484,.166,w,1.453,0x6b828d,16)
 for(let s of [-1,0,1]){
  q.box(w*.5*s,5.484,.183,.037,1.463,.045,rail,17)
  q.box(0,5.484+.714*s,.185,w+.044,.039,.047,rail,17)
 }
}
function sideglass(q,l,emerson){
 const W=q.len
 q.box(0,.461,-.073,W+.035,.889,.244,shade,1)
 q.box(0,2.977,-.086,W+.039,.362,.191,gray,1)
 veneer(q,W,l)
 q.box(0,.892,.021,W+.141,.079,.202,edge,17)
 for(let d of [-1,1])q.box(d*(W*.5-.09),1.852,-.08,.193,2.069,.186,gray,1)
 if(l){
  glazing(q,0,W-.338,.928,2.927,2,rail,l,-.062,2.319,.052,.359)
  if(emerson){
   const v=q.sub(.401,-.076)
   const uv=pic('hungry185',282,138,(c,w,h)=>{
    c.fillStyle='#191315';c.fillRect(0,0,w,h)
    c.strokeStyle='#4068cd';c.lineWidth=7;c.beginPath();c.ellipse(141,69,133,62,0,0,TAU);c.stroke()
    textFit(c,'OPEN',141,70,192,62,'Sans',570,'#ff2a47',8)
   })
   v.front(0,2.052,0,.589,.279,paper,M.LIT,uv)
   for(let s of [-1,1])v.box(.205*s,2.381,-.015,.007,.416,.009,edge,17)
  }
 }else q.front(0,1.862,0,W-.338,2.001,0x636a69,16)
 canopy(q.sub(0,.09),W+.336,3.697,1.164,l,false)
}
function door185(q,l){
 const span=(q.len-.164)*.5
 for(let d of [-1,1]){
  q.box(d*(span+.047),1.65,0,.096,3.043,.18,rail,17)
  const p=q.sub(d*span,0),v=p.sub(-d*span*.5,0),start=p.b.vi
  if(l)glass(v,0,span-.053,.301,2.52,0,.309)
  else v.front(0,1.447,0,span,2.377,0x4a4544,16)
  for(let s of [-1,1]){
   v.box(s*(span*.5-.032),1.353,0,.062,2.33,.077,rail,17)
   if(l){
    const x=-d*(span*.5-.129)
    v.pipe([x,.927,.09*s],[x,1.341,.09*s],.015,0x887767,19,.015,8)
    for(let y of [.927,1.341])v.box(x,y,.052*s,.023,.031,.113,rail,17)
    if(l===2&&s===1)v.pole(x,0,1.091,.028,.03,edge,17,.035,8)
   }
  }
  v.box(0,.28,0,span,.164,.084,rail,17)
  v.box(0,2.493,0,span,.113,.079,rail,17)
  const [x,,z]=p.p(0,0,0)
  for(let j=start;j<p.b.vi;j++){
   p.b.v[j*5+3]=-d*(4096+x)
   p.b.v[j*5+4]=4096+z
  }
 }
 if(l)glazing(q,0,2*span,2.612,3.067,2,rail,l,0)
 q.box(0,.158,0,q.len,.039,.246,rail,17)
 q.box(0,2.571,0,q.len,.087,.153,rail,17)
 q.box(0,3.111,-.061,q.len,.143,.282,shade,M.STUCCO)
 if(l)sign(q,0,2.743,.063,.348,.147,'185',paper,'Sans',630,11)
}
function menu(q,l){
 if(!l)return
 const uv=pic('185-plaque',179,267,(c,w,h)=>{
  c.fillStyle='#352c2a';c.fillRect(0,0,w,h)
  c.fillStyle='#a71e31';c.beginPath();c.arc(87,36,29,0,pi);c.fill()
  c.fillStyle='#d8ba7c';c.fillRect(58,35,58,4)
  textFit(c,'PHO HA NOI',89,83,129,17,'Sans',630,'#f9e6c1',9)
  for(let [i,t] of ['BEEF NOODLE SOUP','GARLIC NOODLES','RICE PLATES','VIETNAMESE COFFEE'].entries()){
   textFit(c,t,88,123+i*38,139,11,'Sans',550,'#eadfd6',1)
   c.fillStyle='#91684e';c.fillRect(58,137+i*38,63,1)
  }
 })
 q.box(0,1.557,.029,.431,.556,.064,0xbcbaba,17)
 q.front(0,1.557,.072,.387,.497,paper,21,uv)
}
function rotunda(b,l){
 const mark=phoScript()
 for(let i=0;i<stops.length;i++){
  let [a,c]=stops[i]
  const q=facet(b,a,c)
  if(i===1||i===5)sideglass(q,l,i===5)
  else if(i===3)door185(q,l)
  else{
   let steps=ceil((c-a)*12)
   for(let j=0;j<steps;j++){
    const p=facet(b,a+(c-a)*j/steps,a+(c-a)*(j+1)/steps)
    p.box(0,1.643,-.066,p.len+.029,3.068,.144,gray,1)
    veneer(p,p.len+.006,l)
    lining(p,l,.164)
   }
   if(i===2||i===4){
    let k=(a+c)*.5,t=facet(b,k-.04,k+.04,R+.014)
    frame(t,0)
    if(i===2)menu(t,l)
   }
  }
  if(i%2){
   const s=facet(b,a,c,R+.028)
   // Fill the crescent above each recessed chord.
   b.tri(q.p(-q.len/2,3.126,0),q.p(q.len/2,3.126,0),q.p(0,3.126,.273),shade,1)
   highWindow(s.sub(0,.192),q.len,l)
  }
 }
 const center=new Frame(b,X,Z,-A),steps=44
 for(let i=0;i<steps;i++){
  let a=start+(end-start)*i/steps,c=start+(end-start)*(i+1)/steps,v=facet(b,a,c)
  v.box(0,5.486,-.07,v.len+.021,4.788,.134,gray,M.STUCCO)
  v.box(0,7.812,0,v.len+.026,.284,.12,0xb19e84,M.PEBBLE)
  v.box(0,7.954,0,v.len+.032,.066,.206,edge,17)
  v.box(0,7.681,.021,v.len+.02,.027,.106,edge,17)
 }
 for(let j=0;j<24;j++){
  const a=A+(j-12)*.0634,c=a+.0634
  let v=facet(b,a,c,R+.205),w=v.len+.016
  v.box(0,3.49,0,w+.025,.28,.535,0x514f4d,17)
  v.box(0,3.663,.006,w+.027,.077,.572,0x4a4543,17)
  if(l&&j%6===3){
   v.pole(0,.234,3.274,.091,.051,edge,17,.056,8)
   v.pole(0,.233,3.268,.009,.041,0xffd08a,20,.041,9)
  }
  let p=facet(b,a,c,R+.477),[x,y,X,Y]=mark
  let uv=[x+j*(X-x)/24,y,x+(j+1)*(X-x)/24,Y]
  p.front(0,4.052,.069,p.len+.004,1.176,0xffe8e0,45,uv)
  if(l)p.front(0,4.028,.026,p.len+.005,1.176,0x301625,21,uv)
 }
 center.pole(0,0,7.776,.107,R+.009,0x675e5a,M.ROOF,R+.009,48)
 center.disk(0,6.764,R+.033,.617,.617,bronze,17,32)
 center.front(0,6.772,R+.076,1.197,1.197,paper,M.LIT,bowl())
}


function tableOutside(p,l){
 p.pole(0,0,0,.737,.04,iron,17,.034,9)
 p.pole(0,0,.006,.044,.198,iron,17,.143,9)
 p.box(0,.741,0,.617,.043,.616,brown,M.MAPLE)
 for(let j of [-1,1]){
  const q=p.sub(0,j*.548,j===1?pi:0)
  q.pole(0,0,.413,.041,.212,0x585347,15,.213,17)
  q.disk(0,.707,-.195,.202,.176,0xb39977,15,20)
  q.ring(0,.707,-.195,.212,.186,.027,edge,17,20,0,TAU)
  for(let i of [-1,1])for(let d of [-1,1])q.pipe([i*.168,0,d*.181],[i*.143,d===1?.461:.711,d*.177],.014,edge,17,.014,6)
  if(l===2){
   for(let i=-4;i<=4;i++){
    let z=.038*i,a=Math.sqrt(.181**2-z*z)
    q.box(z,.707,-.191,.011,a*1.733,.017,0xe7d9bb,15)
    q.box(0,.707+z*.895,-.186,2.14*a,.009,.014,0x504638,15)
   }
   q.pole(0,.269,.769,.113,.032,0xf3eada,M.FABRIC,.044,7)
  }
 }
}
export function sidewalk185(b,each){
 for(let x of [-20.989,-18.267,-16.717]){
  const p=new Frame(b,x,-10.731,pi/2,.152)
  each(p)
 }
}
export function pho(b,rec,l){
 const p=new Frame(b)
 // The drum rises independently above the parapet and the flat roof.
 b.poly([rec[4]],5.554,0x716d68,M.GRAVEL)
 for(let j=0;j<4;j++){
  let q=segment(b,...plain[j])
  if(j===0||j===3)corridor(q,q.len,l,j===0)
  else {
   q.box(0,3.462,-.077,q.len+.011,6.914,.177,stucco,1)
   q.box(0,1.67,-.076,q.len+.021,3.058,.188,gray,1)
   veneer(q,q.len,l)
   lining(q,l,.198)
   q.box(0,6.817,-.035,q.len+.081,.279,.131,0xbca588,83)
   q.box(0,6.986,-.021,q.len+.136,.091,.203,edge,17)
  }
 }
 p.box((w+e)*.5,2.819,s+.083,e-w,5.622,.163,ash,1)
 p.box(w+.091,2.781,(s+n)/2,.18,5.531,n-s,stucco,1)
 p.box(e-.177,6.254,(ez+s)*.5,.12,1.372,ez-s,ash,1)
 p.box((w+uw)*.5,6.254,n-.215,uw-w,1.362,.117,ash,1)
 rotunda(b,l)
 if(l){
  diningRoom(b,l,footprint)
  sidewalk185(b,q=>tableOutside(q,l))
 }
}
export function walls185(g){
 let p=new Frame(null)
 const rect=(x,z,x1,z1)=>g.rect(p,(x+x1)/2,(z+z1)/2,x1-x,z1-z,.059)
 rect(w,s,w+.182,n)
 rect(w,s,e,s+.172)
 rect(w,n-.219,uw,n)
 rect(e-.218,s,e,ez)
 for(let j of [1,2])g.wall(...plain[j],.158)
 for(let i=0;i<stops.length;i++){
  let [a,c]=stops[i]
  if(i===3){
   const f=facet(null,a,c)
   for(let d of [-1,1]){
    let x=d*(f.len/2-.076)
    g.rect(f,x,-.482,.103,1.119,.102)
    g.post(f,x,-.841,.141)
   }
  }else if(i%2)g.wall(...point(a),...point(c),.181)
  else for(let j=0;j<6;j++)g.wall(...point(a+(c-a)*j/6),...point(a+(c-a)*(j+1)/6),.154)
 }
 sidewalk185(null,q=>g.rect(q,0,0,.669,1.611,.069))
 hanoiSolids(g)
}

