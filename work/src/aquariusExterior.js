// Barrel roof along the back lane and two sloping letter boards over
// the recessed vestibule. The central water mark is newly drawn for
// this game, as are the posters and the two shorts advertised here.
import {Frame,segment} from './mesh.js'
import {M,pi,TAU,sin,cos,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {glazing,glass} from './display.js'
import {swingPair} from './doors.js'
import {aq,cinema,entry430} from './aquariusPlan.js'

const trim=0x343439,slate=0x35373d,steel=0xadada2,blue=0x212f48,cream=0xd8c290
const metal=M.METAL,plaster=M.STUCCO
function roof(b,rec,l){
 const p=rec[4],T=0x9d9c90,ash=0x8a867e
 const south=segment(b,p[4],p[5],p[6],p[7]),north=segment(b,p[0],p[1],p[2],p[3])
 for(let q of [south,north]){
  q.front(0,2.421,0,q.len,4.842,T,plaster,null,[.53,.52,.938,.98])
  q.box(0,4.845,0,q.len,.077,.224,ash,metal)
  if(!l)continue
  for(let j of [-1,1]){
   const x=j*(q.len/2-1.286)
   q.pole(x,.079,.186,4.657,.061,ash,metal,.061,8)
   if(l===2)for(let y of [.451,1.934,3.517])q.box(x,y,.048,.183,.036,.129,steel,metal)
  }
 }
 const back=segment(b,p[2],p[3],p[4],p[5])
 back.front(0,1.985,0,back.len,3.97,T,plaster,null,[.48,.48,.972,.948])
 // Measured longitudinal fall and parabolic cross section. The front
 // of the crown disappears behind the street parapet.
 const roofY=(x,z)=>6.25+(x+14)*.012-.0344*(z+79.667)**2
 const row=(u,rear)=>{
  const x=rear?p[2]*(1-u)+p[4]*u:-10.113
  const z=(rear?p[3]:p[1])*(1-u)+(rear?p[5]:p[7])*u
  // A raised perimeter curb closes off the drop ceiling at both eaves.
  return [x,Math.max(4.403,roofY(x,z)),z]
 }
 const n=l?24:12
 for(let i=0;i<n;i++){
  const a=row(i/n,1),t=row((i+1)/n,1),c=row(i/n,0),d=row((i+1)/n,0)
  b.quad(a,t,d,c,tint(0x908e83,1+.017*cos(i*4.19)),M.GRAVEL)
  b.quad([a[0],3.97,a[2]],[t[0],3.97,t[2]],t,a,T,plaster)
  if(l===2&&i>0&&i<n-1){
   const q=new Frame(b)
   q.beam(a,c,.036,.041,0x8a877e,metal)
  }
 }
 // Low end cap, flanking parapets, conduit and exhaust fans.
 const f=cinema(b)
 f.box(0,4.923,-.18,14.444,2.776,.572,0x9e9c92,plaster)
 f.box(0,6.341,-.196,14.512,.075,.692,0x8d887e,metal)
 f.box(0,3.44,-1.128,14.379,.291,2.35,0x737474,plaster)
 if(!l)return
 for(let x of [-25.613,-30.561]){
  const q=new Frame(b,x,-79.641)
  q.box(0,6.459,0,2.074,.957,2.31,steel,metal)
  q.box(0,7.057,0,2.243,.231,2.411,ash,metal)
  for(let z of [-.568,.568]){
   q.pole(0,z,7.154,.171,.497,trim,metal,.51,13)
   q.pole(0,z,7.306,.038,.444,slate,metal,.438,13)
   for(let k=0;k<6;k++)q.sub(0,z,k*pi/6).box(0,7.35,0,.926,.039,.038,ash,metal)
  }
  for(let s of [-1,1]){
   q.sub(0,s*1.16,s>0?0:pi).front(0,6.661,0,1.777,.462,ash,M.IRON)
   q.pipe([s,6.684,0],[s*1.983,6.144,0],.089,T,metal)
  }
 }
 for(let x of [-5.969,5.966]){
  back.box(x,1.269,.034,1.243,2.284,.09,0x65615a,M.METAL)
  back.front(x,1.26,.091,1.101,2.173,0x86847f,M.METAL)
  back.front(x,1.657,.103,.392,.231,0xe6e0d8)
  sign(back,x,1.651,.112,.32,.103,'EXIT',0x9e302c,'Narrow',752)
  back.box(x,2.602,.097,.434,.146,.27,trim,metal)
  back.box(x,2.531,.144,.405,.056,.217,0xb99b70,M.GLOW)
  back.box(x,3.406,.07,.738,.631,.186,ash,M.IRON)
  for(let j=0;j<9;j++)back.box(x,3.157+j*.061,.175,.731,.022,.047,T,metal)
  back.pole(x*.852,.051,.152,4.518,.052,ash,metal,.051,8)
 }
 back.box(-2.001,1.852,.074,.653,1.395,.176,ash,metal)
 back.box(-2.001,1.858,.176,.516,.571,.099,0x777878,metal)
 for(let i of [-.281,.082,.216])back.pole(-2.001+i,.079,.143,3.141,.028,steel,metal,.029,7)
 back.pipe([-2.283,3.273,.085],[5.143,3.273,.085],.032,steel,metal)
}
const lightbox=()=>pic('430 wave seal',218,244,(g,w,h)=>{
 g.fillStyle='#fffef5';g.fillRect(0,0,w,h)
 const disk=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 const ink='#104473',red='#c63520',wash='#0b7a67',foam='#b0ddea'
 for(let j=0;j<11;j++){
  const a=j*pi/10
  g.beginPath()
  g.moveTo(39+cos(a)*22,68-sin(a)*22)
  g.lineTo(39+cos(a)*27,68-sin(a)*27)
  g.lineWidth=3;g.strokeStyle=ink;g.stroke()
 }
 disk(39,68,15,ink)
 disk(124,82,48,'#fdb62c')
 for(let [x,y,d,c]of [[146,46,42,red],[162,65,22,red],[145,37,28,red],[169,37,17,red],[148,24,10,red],[143,25,4,'#fffef5']])disk(x,y,d,c)
 g.fillStyle='#fbad27';g.beginPath()
 g.moveTo(34,81);g.quadraticCurveTo(85,111,152,68);g.quadraticCurveTo(151,165,34,81);g.fill()
 for(let i=0;i<4;i++){
  g.fillStyle=i%2?'#fffef5':wash;g.beginPath()
  for(let x=0;x<=w;x++)g.lineTo(x,112+i*13+9*cos(x*.046+i*.692))
  g.lineTo(w,181);g.lineTo(0,181);g.fill()
 }
 for(let j=0;j<10;j++)disk(16+j*23,149+9*cos(j*1.8),4.5,foam)
 g.fillStyle=red;g.fillRect(0,177,w,19);g.fillRect(0,199,w,6);g.fillRect(0,168,w,5)
 g.beginPath();g.ellipse(109,185,84,42,0,0,TAU);g.fill()
 textFit(g,'AQUARIUS',109,180,165,26,'Fraunces',655,'#fffdf5',2)
 textFit(g,'THEATRE',122,204,76,15,'Narrow',697,'#fffdf5',15)
})
const lettering=()=>pic('430 changeable',674,194,(g,w,h)=>{
 g.fillStyle='#fffdfa';g.fillRect(0,0,w,h)
 for(let i=0;i<9;i++){
  g.fillStyle='#e4e2de';g.fillRect(0,i*24,w,1)
  g.fillStyle='#f7f6ee';g.fillRect(0,i*24+1,w,1)
 }
 for(let [text,y]of [['THE LAST RIDGE',32],['STILL OCTOBER',96],['TICKETS AT THE BOX OFFICE',157]]){
  textFit(g,text,w/2+1,y+1,w-21,45,'Narrow',791,'#b8b7af',21)
  textFit(g,text,w/2,y,w-21,45,'Narrow',785,'#111a25',21)
 }
})
function canopy(f,l){
 // From the roof scan the folded nose falls back 1.32 m on both
 // sides. Each wing has its own letter board and crown.
 const c=[[-7.189,1.384],[-.779,2.718],[.779,2.718],[7.189,1.384]]
 const bulbs=[0x9f73fa,0x5aab98,0xc8ab6d,0xdb5b3e,0x79a9cc]
 for(let i=0;i<3;i++){
  const [x,z]=c[i],[X,Z]=c[i+1],a=f.p(x,0,z),b=f.p(X,0,Z)
  const q=segment(f.b,a[0],a[2],b[0],b[2]),W=q.len
  const face=(u,y,v)=>f.p(u,y,v)
  f.b.quad(face(x,2.993,-.05),face(X,2.993,-.05),face(X,2.993,Z),face(x,2.993,z),trim,metal)
  f.b.quad(face(x,4.904,z),face(X,4.904,Z),face(X,4.904,-.06),face(x,4.904,-.06),0xaaa99e,metal)
  q.box(0,3.969,-.064,W+.01,1.965,.137,trim,metal)
  if(i===1)q.front(0,3.962,.013,W-.076,1.855,0xd8d8d2,M.LIT,lightbox())
  else{
   q.front(0,3.962,.019,W-.086,1.841,0xd1d3d4,M.LIT,lettering())
   const title=q.sub(0,-.093)
   for(let j=0;j<3;j++)title.box(0,5.061+j*.086,-.082-j*.104,4.541-.427*j,.346+.166*j,.175,j===1?0x7b7870:0x424955,metal)
   title.box(0,5.426,.029,3.157,.968,.144,trim,metal)
   title.front(0,5.426,.114,3.066,.881,0xcfd2d5,M.GLOW)
   sign(title,0,5.33,.128,2.761,.442,'AQUARIUS',blue,'Fraunces',478,12,false,true)
   sign(title,0,5.723,.125,1.694,.114,'LANDMARK THEATRES',blue,'Sans',696,16)
   for(let r of [-1,1])title.pipe([r*1.416,5.657,-.094],[r*1.416,4.901,-1.097],.027,trim,metal)
  }
  for(let y of [3.017,4.925])q.box(0,y,.009,W+.018,.032,.044,0x544c48,metal)
  if(i!==1){
   const left=i===0,t=f.sub(left?x:X,0,left?pi/2:-pi/2)
   t.front((left?1:-1)*.692,3.957,0,1.389,1.921,trim,metal)
  }
  if(!l)continue
  const n=i===1?2:9
  for(let k=0;k<n;k++)for(let j=0;j<3;j++){
   const side=k+.5
   const u=x+(X-x)*side/n,v=z+(Z-z)*side/n
   if(v-j*.753<.112)continue
   f.pole(u,v-j*.753-.309,2.966,.053,.079,trim,M.METAL,.088,8)
   f.pole(u,v-j*.753-.309,2.961,.031,.052,bulbs[(17*i+k+3*j)%5],M.GLOW,.061,8)
  }
 }
}
const purchase=()=>pic('430 kiosk tickets',144,172,(g,w,h)=>{
 g.fillStyle='#181b21';g.fillRect(0,0,w,h)
 textFit(g,'LANDMARK',72,17,121,15,'Narrow',653,'#f2ede2',15)
 for(let [i,name]of ['THE LAST RIDGE','STILL OCTOBER'].entries()){
  const y=i*48+48
  textFit(g,name,w/2,y,127,13,'Sans',548,'#eee8de',2)
  for(let x of [31,72,113]){
   g.fillStyle='#aa4035';g.fillRect(x-16,y+11,32,16)
   textFit(g,x===31?'4:30':x===72?'7:15':'9:40',x,y+18,26,9,'Narrow',536,'#fffdea',2)
  }
 }
 textFit(g,'PICK UP TICKETS',72,152,118,13,'Narrow',670,'#e8deb4',11)
})
function kiosk(v,l){
 v.box(0,1.391,.104,.427,2.411,.604,0x292931,metal)
 v.box(0,1.443,.382,.46,.832,.193,0x17181e,metal)
 v.box(0,1.098,.518,.395,.132,.094,trim,metal)
 if(!l)return
 v.front(0,1.518,.491,.369,.467,0xb5c2ce,M.LIT,purchase())
 v.box(.161,1.089,.579,.023,.063,.021,0x1f654a,M.GLOW)
 v.front(-.023,1.077,.571,.197,.014,slate,metal)
 v.box(-.029,1.033,.552,.211,.01,.108,steel,metal)
 v.front(0,.973,.414,.308,.038,0x0a0d12,metal)
 sign(v,0,2.206,.416,.343,.086,'TICKETS',0xe9e8e2,'Sans',734,5)
 v.disk(0,.487,.418,.024,.024,steel,M.METAL)
}
function posterCase(f,s,l,film){
 const q=f.sub(s*5.253,0),W=3.636,cerulean=s<0?0x9b9891:0x45444a
 q.box(0,1.575,-.936,W,3.147,1.926,cerulean,plaster)
 q.box(0,.265,.052,W,.398,.137,slate,M.STONE)
 q.box(0,1.644,.036,2.702,2.067,.079,steel,metal)
 q.front(0,1.644,.091,2.636,1.994,0x2e2d29,metal)
 for(let d of [-1,1]){
  const x=d*.648
  q.front(x,1.652,.105,1.191,1.837,0xa99786,M.LIT,film(d*s>0?0:1))
  q.box(1.322*d,1.643,.136,.039,2.036,.117,steel,metal)
  q.box(0,1.643+d*1.017,.137,2.687,.039,.115,steel,metal)
 }
 glass(q,0,2.638,.619,2.649,.184,.467)
 if(l===2){
  q.box(0,1.651,.137,.014,1.995,.057,trim,metal)
  for(let u of [-1,1])for(let y of [.643,2.648])q.disk(u*1.323,y,.198,.011,.011,trim,metal,6)
 }
 if(s===1)sign(q,0,2.838,.042,.482,.184,'430',cream,'Fraunces',445,8)
 else{
  q.disk(1.372,2.865,.053,.133,.129,0xa53234,metal)
  q.disk(1.372,2.865,.057,.047,.034,steel,metal)
 }
}
export function theatreFront(b,rec,l,film){
 roof(b,rec,l)
 const f=cinema(b)
 canopy(f,l)
 f.flat(0,.172,-.926,7.129,2.012,0x555053,M.SLATE)
 f.box(0,3.119,-.874,7.191,.272,2.074,0x363238,M.METAL)
 f.box(0,2.979,-.982,.294,.439,1.656,trim,metal)
 f.box(0,1.478,-1.681,.297,2.932,.398,trim,metal)
 for(let s of [-1,1]){
  posterCase(f,s,l,film)
  f.box(s*3.141,1.594,-1.738,.967,3.171,.292,slate,plaster)
  f.box(s*2.765,1.512,-.892,.379,3.042,1.949,s<0?0x787673:0x313239,plaster)
  const v=entry430(f,s)
  swingPair(v,l,null,aq.gap,2.205,0x484a4c,steel)
  glazing(v,0,aq.gap,2.278,2.787,1,0x514f50,l,0,0,.047,.35)
  kiosk(f.sub(s*2.377,-1.531),l)
  f.box(s*2.163,1.499,-1.767,.332,2.981,.223,0x383439,metal)
  f.box(s*2.442,2.633,-1.727,.541,.723,.258,0x383439,metal)
  for(let x of [-.712,0,.712])f.pole(s*1.392+x,-.757,2.966,.035,.089,0xd2c6a8,M.GLOW,.102,9)
 }
}
