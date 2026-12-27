// The Rose & Crown. The trompe l'oeil Tudor gable faces public lot N.
// The small red door is perpendicular to it, in the service passage.
import {Frame} from './mesh.js'
import {M,rng,pi,TAU,tint,abs,cos,sin,max,min,round} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {singleHinge,backbar,highSeat} from './sovereign.js'
const X=29.979,Z=88.707,L=-.971,R=14.098,B=-9.748,F=.162
const frame=b=>new Frame(b,X,Z,pi/2)
const lot=b=>new Frame(b,34.853,87.736,pi)
const oak=0x915737,toast=0xb88b59,wood=0x503624,walnut=0x654230,wainscot=0x9e592d
const cream=0xf4ead6,mortar=0xd5c7a9,ochre=0xd4b678,plaster=0xeae1c8,coal=0x221c1a
const brass=0xb7854e,linen=0xe9ddc1,lead=0x635950,glow=0xffce86,ruby=0x882128,dark=0x18372d
export const inRose=(x,z)=>x>X-.011&&x<X-B&&z>Z+L&&z<Z+11.042
const banner=()=>pic('Emerson English pub board',611,112,(p,w,h)=>{
 p.fillStyle='#f0e8df';p.fillRect(0,0,w,h)
 textFit(p,'The Rose & Crown',w/2,45,557,65,'Blackletter',400,'#321d1e',2)
 textFit(p,'An English Food and Ale House',w/2,92,349,18,'Serif',600,'#803a22',3)
})
const pointer=()=>pic('Emerson English pub direction',171,343,(p,w,h)=>{
 p.fillStyle='#faf7e4';p.fillRect(0,0,w,h)
 p.fillStyle='#142539';p.fillRect(3,3,w-6,191)
 for(let a of [-1,1]){
  p.beginPath();p.moveTo(84-a*100,-9);p.lineTo(84+a*100,207)
  p.lineWidth=23;p.strokeStyle='#faf7e4';p.stroke()
  p.lineWidth=11;p.strokeStyle='#a71c2d';p.stroke()
 }
 p.fillStyle='#fff6e9';p.fillRect(61,2,49,195);p.fillRect(3,76,165,46)
 p.fillStyle='#b13241';p.fillRect(71,2,29,194);p.fillRect(3,86,165,26)
 textFit(p,'Rose & Crown',w/2,225,157,24,'Blackletter',400,'#241a16',2)
 textFit(p,'Pub',w/2,266,76,39,'Blackletter',400,'#241a16',3)
 p.fillStyle='#905822';p.fillRect(23,310,120,11)
 p.beginPath();p.moveTo(24,294);p.lineTo(5,315);p.lineTo(24,338);p.fill()
})
function roseShield(i){
 return pic('Alehouse shield '+i,112,135,(p,w,h)=>{
  p.beginPath();p.moveTo(1,2);p.lineTo(111,2);p.lineTo(111,54);p.quadraticCurveTo(111,102,56,134);p.quadraticCurveTo(1,105,1,54);p.closePath()
  p.fillStyle=['#5e8984','#883a34','#4b6c7a'][i];p.fill();p.clip()
  p.fillStyle=i===0?'#f5d469':'#f7eac4';p.fillRect(47,0,18,135);p.fillRect(0,54,112,16)
  for(let k=0;k<8;k++){
   p.fillStyle=k%2?'#dfb492':'#d04f49'
   p.beginPath();p.arc(56+24*cos(k*pi/4),62+25*sin(k*pi/4),12,0,TAU);p.fill()
  }
  p.beginPath();p.arc(56,62,16,0,TAU);p.fillStyle='#edc159';p.fill()
 })
}
function painted(f,l){
 const g=f.sub(3.204,.032),umber=0x6f5041,ash=0xd9c8a8
 g.front(0,1.074,0,1.247,2.053,wood,12)
 g.arch(0,2.045,0,1.259,.297,wood,12,17)
 for(let s of [-1,1]){
  let x=.79*s
  g.front(.846*s,1.244,0,.331,2.121,0x668179,1)
  g.front(1.123*s,1.471,.006,.149,2.745,ash,1)
  g.front(.322*s,1.171,.009,.481,1.743,0x754934,12)
  g.ring(.556*s,1.942,.014,.135,.239,.044,ash,1,10)
  for(let j=0;j<9;j++)g.front(.842*s,.431+j*.191,.019,.334,.015,ash,1)
  g.front(.117*s,1.314,.025,.037,.235,brass,17)
  g.front(x*.071,2.104,.027,.074,.279,brass,17)
  g.front(s*1.322,1.988,.009,.101,3.961,umber,1)
  g.beam([0,4.974,0],[s*1.685,3.064,0],.114,.049,umber,1)
  g.beam([s*.727,4.04,.01],[s*1.303,2.927,.01],.081,.037,umber,1)
 }
 g.front(0,2.571,.022,2.641,.098,umber,1)
 g.front(0,2.999,.022,2.617,.094,umber,1)
 for(let k=0;k<4;k++)g.ring((k-1.5)*.656,2.609,.028,.281,.349,.059,umber,1,13)
 g.front(0,3.564,.022,1.275,1.036,0x8ea9ae,1)
 for(let j=0;j<6;j++)g.front((j-2.5)*.243,3.558,.036,.031,1.052,umber,1)
 for(let j=0;j<5;j++)g.front(0,3.068+j*.245,.037,1.253,.031,umber,1)
 // Paint becomes a real shallow hip above the false upper window.
 const points=[[-4.888,3.711],[1.836,3.711],[3.204,4.858],[4.879,3.711]]
 for(let i=0;i<3;i++){
  const [[a,y],[c,v]]=points.slice(i,i+2)
  f.b.quad(f.p(a,y,.121),f.p(c,v,.121),f.p(c,4.963,0),f.p(a,4.963,0),0x795846,M.SHAKE)
 }
 f.box(0,4.693,-.08,9.773,.541,.179,0x6c4a39,7)
 f.box(0,4.981,-.014,9.839,.064,.142,0x543b2e,17)
 f.box(-1.43,3.672,.051,6.905,.073,.071,umber,12)
 f.box(-1.43,2.718,.051,6.927,.088,.046,umber,12)
 for(let j=0;j<9;j++){
  let x=-4.775+j*.778
  f.beam([x,2.731,.064],[x+.361*(j%2?1:-1),3.648,.064],.077,.033,umber,12)
  if(j%2!==0)f.front(x-.035,3.218,.069,.389,.464,paper,M.SIGN,roseShield(j%3))
 }
 f.box(-.935,4.378,.151,4.321,.744,.21,wood,12)
 f.front(-.935,4.377,.259,4.287,.723,paper,M.SIGN,banner())
 for(let x of [-2.83,-1.359]){
  const q=f.sub(x,.043)
  q.box(0,1.584,0,.836,1.179,.137,walnut,12)
  q.front(0,1.588,.074,.676,.971,0x384a49,16)
  for(let s of [-1,1])q.box(0,1.58+s*.569,.041,.954,.079,.231,oak,12)
  q.box(0,.991,.173,.891,.146,.273,0x99704a,12)
  if(l){
   for(let d of [-1,1])for(let j=-4;j<=4;j++){
    const a=max(-.33,j*.187-.321),u=min(.33,j*.187+.321)
    q.beam([a,1.58+(a-j*.187)*1.495*d,.091],[u,1.58+(u-j*.187)*1.495*d,.091],.013,.018,lead,17)
   }
   for(let j=0;j<10;j++)q.ball((j-4.5)*.078,1.093,.19,.055,j%3?0x737938:0xd8a757,1,.056,.059,5)
  }
 }
 for(let x of [-4.372,.379]){
  f.box(x,1.699,.112,.047,.501,.039,lead,17)
  f.pole(x,.201,1.684,.102,.023,iron,17,.127,6)
  f.pole(x,.201,1.785,.222,.104,glow,20,.123,6)
  f.pole(x,.201,2.01,.134,.166,iron,17,.024,6)
 }
}
function threshold(q,l){
 // Inward swing from the clipped northeast corner. The small radius
 // keeps the open leaf clear of the painted wall.
 const v=q.sub(0,-.036),start=v.b.vi
 v.box(0,1.219,0,1.11,2.062,.069,ruby,12)
 for(let s of [-1,1])for(let j=0;j<2;j++){
  let x=s*.238,y=.597+j*.697
  v.box(x,y,0,.417,.573,.093,0x61191e,12)
  v.box(x,y,0,.359,.51,.103,ruby,12)
 }
 v.arch(0,1.687,.042,.918,.421,0xd8994e,20,18)
 v.ring(0,1.691,.047,.46,.42,.042,wood,12,17)
 for(let a of [.25,.5,.75])v.beam([0,1.691,.055],[.447*cos(pi*a),1.691+.409*sin(pi*a),.055],.023,.032,wood,12)
 v.box(.386,1.099,.05,.091,.46,.046,brass,17)
 v.pole(.386,.153,.948,.375,.02,brass,19)
 for(let y of [1.016,1.256])v.pipe([.381,y,.065],[.381,y,.154],.021,brass,19)
 singleHinge(v,start,-.553)
 for(let s of [-1,1])q.box(s*.617,1.242,0,.115,2.198,.263,wood,12)
 q.box(0,2.277,.005,1.288,.149,.269,wood,12)
 q.box(0,F,.015,1.301,.042,.368,walnut,12)
 // Maroon half-barrel awning and scalloped valance.
 const w=.836,h=2.301,d=1.789,m=0x3d1725
 for(let i=0;i<21;i++){
  const a=(i/21)*pi,c=(i+1)/21*pi
  let x=w*cos(a),y=h+.554*sin(a),u=w*cos(c),Y=h+.554*sin(c)
  q.b.quad(q.p(x,y,0),q.p(x,y,d),q.p(u,Y,d),q.p(u,Y,0),m,15)
  q.b.quad(q.p(x,y-.019,0),q.p(u,Y-.019,0),q.p(u,Y-.019,d),q.p(x,y-.019,d),0x512934,15)
  q.b.quad(q.p(x,y,d),q.p(u,Y,d),q.p(u,Y-.16,d),q.p(x,y-.16,d),m,15)
  q.pipe([x,y-.166,d],[u,Y-.166,d],.014,ochre,15)
  if(i%5===3)q.pipe([x,y,0],[x,y,d],.014,0x692841,15)
 }
 q.box(0,2.301,d/2,.026,.034,d,coal,17)
 for(let s of [-1,1])q.box(s*w,h,d*.5,.033,.053,d,iron,17)
 // Outline the tall gable of the mural on the return as well.
 q.box(1.073,4.62,.007,3.511,.604,.196,plaster,1)
 q.box(1.073,4.921,.007,3.541,.058,.243,walnut,12)
 const framing=0x694434
 const p=q.sub(.608,.109)
 for(let s of [-1,1]){
  p.beam([.219,4.899,0],[.219+s*1.438,3.271,0],.083,.033,framing,1)
  p.beam([.219,3.222,0],[.219+s*.809,4.019,0],.068,.031,framing,1)
  p.ring(.222+s*.509,3.18,0,.484,.716,.048,framing,1,16)
 }
 p.front(.213,3.216,.01,2.693,.074,framing,1)
 q.pole(0,.618,2.287,.033,.068,glow,20)
 for(let j=0;j<2;j++){
  let u=q.sub(-.758,.153-j*.016,j*pi)
  u.disk(0,1.513,0,.139,.219,linen,12,18)
  sign(u,0,1.517,.015,.245,.088,'547',wood,'Serif',638,3)
 }
 // Iron gate closes the kitchen passage beyond the door.
 const gate=q.sub(1.519,1.416,-pi/2)
 for(let s of [-1,1]){
  gate.box(0,1.363+.794*s,0,2.881,.039,.037,iron,M.METAL)
  gate.box(s*1.376,1.106,0,.079,2.187,.079,iron,17)
 }
 for(let i=-7;i<=7;i++){
  gate.pole(i*.177,0,.21,1.97,.014,iron,17,.014,6)
  gate.pole(i*.177,0,2.17,.132,.032,iron,17,.004,6)
  if(l&&i%2===0)gate.ring(i*.177,1.036,0,.166,.237,.013,iron,17,14,0,TAU)
 }
}

const poles=[-4.526,-1.567,1.286,4.197]
const boards=[
 ['ENGLISH PUB','Fish & Chips','Bangers & Mash','Cottage Pie','Draft Beer'],
 ['WINGS','FISH & CHIPS','BURGERS','BEST BEER IN','PALO ALTO'],
 ['Food & Drink','TAKEOUT','OPEN','TRIVIA NIGHT','TUESDAY']
]
function barrel(v,i,l){
 let random=rng(547+i)
 for(let [h,t,r,R] of [[.119,.183,.293,.328],[.302,.331,.328,.347],[.633,.273,.347,.324],[.906,.159,.324,.298]]){
  v.pole(0,0,h,t,r,0x815b42,12,R,16)
  if(l)for(let k=0;k<16;k++){
   let x=cos(k*pi/8),z=sin(k*pi/8)
   v.pipe([x*r,h,z*r],[x*R,h+t,z*R],.005,0x472f29,12,.005,5)
  }
 }
 for(let [h,r] of [[.152,.317],[.312,.335],[.543,.354],[.82,.342],[.991,.317]]){
  v.pole(0,0,h,.038,r,0x5f5d53,17,r,16)
 }
 v.pole(0,0,1.023,.047,.302,0x35261d,12,.303,16)
 if(!l||i<0)return
 let u=v.sub(0,.121,random.b(-.064,.081))
 u.box(0,1.513,0,.719,.934,.065,oak,12)
 u.front(0,1.513,.034,.686,.907,paper,21,pic('Emerson Pub board '+i,158,211,(p,w,h)=>{
  p.fillStyle='#202831';p.fillRect(0,0,w,h)
  for(let a=0;a<450;a++){
   p.fillStyle='rgba(245,225,189,.09)'
   p.fillRect(random()*w,random()*h,random.b(1,16),random.b(.1,.8))
  }
  const lines=boards[i]
  for(let j=0;j<5;j++)textFit(p,lines[j],w/2,27+j*39,w-7,j?22:31,i===1?'Narrow':'Fraunces',516,['#f8b1cb','#a9e2e7','#e2eccd','#ffa5ae','#ffdfa3'][j],1)
 }))
}
function pint(v,l,c=0x8b4917){
 v.pole(0,0,.001,.013,.036,silver,19,.036,9)
 v.pole(0,0,.014,.121,.032,c,17,.047,10)
 v.pole(0,0,.136,.022,.047,cream,15,.047,10)
 if(l===2)v.front(.016,.086,.04,.005,.097,linen,19)
}
function picnic(f,l){
 f.box(0,.783,0,1.804,.088,.637,oak,12)
 for(let t of [-1,0,1]){
  f.box(0,.847,.197*t,1.856,.051,.19,tint(toast,1+.114*t),12)
  if(t)for(let s of [-1,1]){
   f.beam([s*.677,.794,t*.225],[s*.677,.126,t*.516],.105,.099,oak,12)
   f.box(s*.677,.414,0,.098,.105,1.526,oak,12)
   f.box(0,.511,t*.667,1.851,.082,.313,toast,12)
  }
  if(l)pint(f.sub(t*.516,.117*sin(f.x+t),0,.872),l)
 }
}
function pickets(f,w,l){
 for(let y of [.361,.957])f.box(0,y,-.029,w+.033,.108,.053,toast,12)
 if(!l){f.box(0,.654,0,w,1.077,.062,toast,12);return}
 let n=round(w/.141),gen=rng(n)
 for(let i=0;i<n;i++){
  let x=(i+.5)*w/n-w/2,c=tint(0xc49162,gen.b(.877,1.167))
  f.box(x,.683,.008,.09,1.013,.035,c,12)
  f.box(x,1.194,.008,.102,.027,.041,c,12)
  f.b.tri(f.p(x-.05,1.201,.026),f.p(x+.05,1.201,.026),f.p(x,1.287,.026),c,12)
  if(l>1)for(let y of [.369,.956])f.disk(x,y,.026,.008,.008,lead,17,6)
 }
}
const tables=[-3.047,-.171,2.72]
function patio(f,l){
 const z=4.548
 let r=rng(542)
 for(let i=0;i<poles.length;i++){
  let x=poles[i]
  barrel(f.sub(x,z),i-1,l)
  f.box(x,1.724,z,.095,1.978,.098,toast,12)
  f.box(x,2.726,z,.112,.051,.115,lead,17)
  if(i){
   const start=poles[i-1],u=(x+start)/2
   pickets(f.sub(u,z),x-start-.555,l)
   f.beam([start,2.628,z],[x,2.628,z],.054,.044,walnut,12)
   const point=(j)=>[start+(x-start)*j,2.597-.121*sin(j*pi),z+.069]
   for(let j=0;j<7;j++){
    let t=point(j/7)
    f.pipe(t,point((j+1)/7),.007,iron,17,.007,5)
    f.pole(t[0],t[2],t[1]-.064,.065,.015,coal,17)
    f.ball(t[0],t[1]-.088,t[2],.029,glow,M.GLOW,.043,.029,6)
   }
   let a=f.p(start+.098,2.662,z-.111),b=f.p(x-.117,2.651,z-.111)
   let c=f.p(x-.258,3.079,.229),d=f.p(start+.192,3.081,.211),e=f.p(u,2.728,2.289)
   let tc=tint(0xebcc8b,r.b(.876,1.127))
   for(let [A,B] of [[a,b],[b,c],[c,d],[d,a]])f.b.tri(A,B,e,tc,15)
   for(let [p,q] of [[a,d],[b,c]])f.b.tube(p,q,.014,.014,ochre,15,6)
   picnic(f.sub(tables[i-1],2.544),l)
  }
 }
 let t=f.sub(poles[0],z*.5,-pi/2)
 pickets(t,4.218,l)
 // Separate opening toward the door leaves an unbroken walking strip
 // past the barrels on the side of the mural.
 pickets(f.sub(poles[3],3.632,pi/2),1.449,l)
 f.box(5.598,.104,1.256,2.88,.065,.114,ruby,14)
}
function pointerBoard(f,l){
 for(let y of [2.424,3.395]){
  f.pipe([0,y,.019],[0,y,.968],.026,iron,17)
  f.beam([0,y-.194,.041],[0,y,.499],.024,.039,iron,17)
 }
 const v=f.sub(0,.574,pi/2)
 v.box(0,2.956,0,.622,1.14,.123,iron,17)
 for(let s of [0,pi])v.sub(0,0,s).front(0,2.961,.067,.582,1.094,paper,M.SIGN,pointer())
}
function service(q,l){
 // Return wall spanning the gap at the back of the kitchen.
 q.box(12.822,2.109,1.384,2.514,4.217,2.921,0xd1b995,M.STUCCO)
 q.box(12.821,4.259,1.406,2.554,.11,2.907,walnut,M.ROOF)
 const f=q.sub(R,-1.133,-pi/2)
 f.box(0,1.359,0,1.251,2.494,.143,wood,17)
 f.box(0,1.315,.077,1.118,2.361,.146,0x615b4a,17)
 f.box(.438,1.209,.167,.052,.245,.048,silver,17)
 f.box(.359,1.208,.197,.193,.034,.033,iron,17)
 f.box(0,2.697,.28,1.484,.112,.64,iron,17)
 f.box(0,2.609,.28,.393,.064,.19,glow,20)
 if(!l)return
 for(let i=0;i<5;i++)f.front(0,.376+i*.033,.153,.713,.019,iron,17)
 for(let v of [4.915,7.291]){
  const h=q.sub(R,-v,-pi/2)
  h.box(0,2.212,.045,.97,1.239,.104,oak,12)
  h.front(0,2.244,.105,.826,1.089,0x3e4c4e,16)
  for(let d of [-1,1])h.box(d*.483,2.254,.135,.029,1.466,.101,lead,17)
  for(let j=-4;j<=4;j++)h.box(j*.106,2.231,.18,.014,1.311,.032,iron,17)
 }
 q.pole(R+.064,-2.244,.031,4.272,.066,lead,17)
 const a=q.sub(7.19,B,pi)
 for(let i=0;i<8;i++){
  let x=(i-3.5)*1.762
  a.box(x,3.69,.072,1.231,.757,.146,lead,14)
  for(let j=0;j<4;j++)a.box(x+(j-1.5)*.288,3.706,.153,.254,.666,.027,0x627172,16)
 }
 a.box(0,.291,.056,14.201,.244,.139,0x8e7867,14)
 a.pole(5.681,.127,.106,4.301,.055,lead,17)
 for(let j=0;j<3;j++)a.box(-2.555+j*.52,1.393,.179,.452,.691,.381,lead,17)
 const g=q.sub(R,-4.821,-pi/2)
 for(let k of [-1,1])g.box(0,3.381+k*.087,.107,9.671,.034,.036,lead,17)
}

const dartFace=()=>pic('Brass wire dartboard',253,253,(p,w,h)=>{
 p.save();p.translate(w/2,h/2)
 p.fillStyle='#1e1717';p.beginPath();p.arc(0,0,126,0,TAU);p.fill()
 const nums=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5]
 for(let k=0;k<20;k++){
  for(let [rad,inside,outer] of [[102,'#a1232b','#1b7351'],[96,'#191715','#e8d9b8'],[63,'#a6272d','#18634b'],[58,'#1c191b','#e9d6af']]){
   p.beginPath();p.moveTo(0,0);p.arc(0,0,rad,-.55*pi,-.45*pi);p.closePath()
   p.fillStyle=k%2?outer:inside;p.fill();p.strokeStyle='#c7bdaa';p.lineWidth=.75;p.stroke()
  }
  textFit(p,String(nums[k]),0,-112,22,13,'Narrow',443,'#eee1cf')
  p.rotate(pi/10)
 }
 for(let [rad,c] of [[10,'#1f6b3c'],[4,'#bb3328']]){
  p.fillStyle=c;p.beginPath();p.arc(0,0,rad,0,TAU);p.fill()
 }
 p.restore()
})
function scorecard(f,l){
 f.box(0,1.84,.054,.638,.983,.105,oak,12)
 f.front(0,1.844,.109,.561,.893,paper,21,pic('Pub darts score',132,231,(p,w,h)=>{
  p.fillStyle='#242222';p.fillRect(0,0,w,h)
  textFit(p,'CRICKET',66,19,111,19,'Narrow',537,'#ebae69',4)
  p.fillStyle='#dce9e5';p.fillRect(46,37,1,179);p.fillRect(86,37,1,179)
  for(let i=0;i<7;i++){
   let y=51+i*24
   textFit(p,i===6?'B':String(20-i),66,y,19,12,'Fraunces',449)
   for(let s of [-1,1])textFit(p,['X','///','O','/','//','X','/'][(i*2+s+1)%7],66+s*37,y,24,15,'Fraunces',402,'#ffd6b1')
   p.fillRect(11,y+11,110,.7)
  }
 }))
 for(let d of [-1,1]){
  let u=f.sub(d*.931,0)
  u.box(0,1.872,.058,.966,1.224,.107,walnut,12)
  u.box(0,1.871,.111,.89,1.156,.041,0xbf2025,15)
  u.disk(0,1.898,.17,.297,.297,coal,17,32)
  u.front(0,1.898,.177,.588,.588,paper,21,dartFace())
  sign(u,0,2.301,.137,.746,.134,'Budweiser',linen,'Script',400)
  sign(u,0,1.419,.137,.712,.066,'G E N U I N E',linen,'Serif',650)
  if(l===2)for(let k=-1;k<=1;k++){
   let x=.155*d*sin(11*k+4.5),y=1.913+.107*k
   u.pipe([x,y,.184],[x-.031,y+.031,.335],.006,silver,19)
   u.box(x-.031,y+.031,.313,.013,.041,.035,d>0?ruby:linen,15)
  }
 }
 f.box(0,1.071,.081,.676,.377,.054,linen,1)
 sign(f,0,1.126,.111,.588,.127,'Trivia Night',wood,'Fraunces',588)
 sign(f,0,.999,.111,.579,.052,'EVERY TUESDAY',ruby,'Serif',631)
 for(let i=-1;i<=1;i++){
  let v=f.sub(.884*i,.08,0,2.791)
  v.disk(0,0,0,.258,.258,walnut,17,19)
  v.disk(0,0,.01,.238,.238,[0xd2be79,0x556354,ruby][i+1],1,18)
  sign(v,0,0,.025,.429,.128,['ALE','STOUT','LAGER'][i+1],paper,'Blackletter',400)
 }
}
function ceiling(f,l){
 for(let x=0;x<12;x+=2.057){
  f.box(x,3.409,-4.876,.147,.193,9.646,dark,12)
  for(let z of [-2.273,-5.16,-8.248]){
   f.pole(x,z,3.283,.071,.161,walnut,17,.163,10)
   f.pole(x,z,3.28,.012,.132,glow,20,.133,10)
  }
 }
 const teams=[
  ['ENGLAND',ruby,linen],['LIVERPOOL',0xb32826,linen],['MANCHESTER',0x6e9dbb,0x291d1d],['ARSENAL',ruby,paper],
  ['CELTIC',0x0e5430,linen],['SCOTLAND',0x173065,cream],['SPURS',0x182040,cream],['CHELSEA',0x182fa4,paper]
 ]
 for(let j=0;j<8;j++){
  let x=1.197+2.041*(j%4),z=j<4?-4.743:-1.246
  let [name,col,type]=teams[j]
  const p=f.sub(x,z,pi/2)
  p.box(0,3.349,0,1.733,.203,.044,col,15)
  for(let a of [0,pi]){
   let v=p.sub(0,0,a)
   sign(v,0,3.35,.026,1.194,.129,name,type,'Narrow',710,2)
   for(let d of [-1,1]){
    for(let i=0;i<3;i++)v.front((.658+i*.067)*d,3.347,.024,.036,.204,type,15)
    if(l===2)for(let i=0;i<8;i++)v.box((.815+i*.011)*d,3.228,.013,.006,.067,.009,type,15)
   }
  }
 }
}
function brace(f,w,l){
 f.box(0,.599,.034,w,.91,.081,wainscot,12)
 f.box(0,1.102,.063,w,.094,.129,walnut,12)
 f.box(0,.218,.057,w,.113,.096,wood,12)
 f.box(0,3.258,.071,w,.136,.117,dark,12)
 let n=round(w/2.38)
 for(let i=0;i<n;i++){
  const W=w/n,p=f.sub((i+.5)*W-w/2,.037)
  p.box(0,2.12,0,.08,2.242,.082,dark,12)
  for(let d of [-1,1])p.beam([0,1.154,0],[W*.5*d,3.226,0],.088,.062,dark,12)
  if(l===2)for(let k=-7;k<8;k++)p.box(k*W/15,.636,.04,.009,.816,.016,0x81432b,12)
 }
}
const heraldry=()=>pic('Emerson stained glass',233,125,(p,w,h)=>{
 p.fillStyle='#28453d';p.fillRect(0,0,w,h)
 for(let x=-1;x<=10;x++)for(let y=-1;y<=5;y++){
  let u=x*27+8,v=y*28+7
  p.fillStyle=x===0||x===8?'#387750':y%2?'#e2d988':'#c9ce73'
  p.fillRect(u,v,25,26)
  p.beginPath();p.moveTo(u-6,v);p.lineTo(u,v-9);p.lineTo(u+6,v);p.lineTo(u,v+9);p.closePath()
  p.fillStyle='#75b0ac';p.fill();p.lineWidth=2;p.strokeStyle='#273a2d';p.stroke()
 }
 for(let j=0;j<7;j++){
  p.beginPath();p.arc(116+22*cos(j*TAU/7),62+22*sin(j*TAU/7),13,0,TAU);p.fillStyle='#ac242d';p.fill()
 }
 p.beginPath();p.arc(116,62,15,0,TAU);p.fillStyle='#ffd275';p.fill()
})
function taps(f,l){
 const q=f.sub(5.882,-7.421)
 // The island has a timber foot rail, a back ledge and a lowered soffit
 // around three sides, hung with glasses under the lights.
 q.box(0,.663,-.034,6.958,1.009,.548,wainscot,12)
 q.box(0,1.201,-.013,7.106,.124,.869,oak,12)
 q.box(0,1.184,.424,7.099,.083,.039,brass,17)
 q.box(0,.389,.427,6.926,.038,.052,brass,17)
 for(let i=-3;i<=3;i++){
  q.box(i*1.043,.633,.253,.077,.923,.079,walnut,12)
  q.box(i*1.043,.375,.364,.047,.045,.209,iron,17)
  if(i!==1)pint(q.sub(i*1.043+.186,.189,0,1.263),l,i%2?0x563210:0xbb661b)
 }
 for(let d of [-1,1]){
  q.box(3.189*d,.65,-.748,.549,1.041,1.546,wainscot,12)
  q.box(3.189*d,1.209,-.768,.701,.121,1.697,oak,12)
 }
 q.box(0,2.722,-.069,7.305,.396,1.192,dark,12)
 q.box(0,2.507,-.071,7.158,.053,1.031,linen,1)
 q.box(0,2.922,-.041,7.362,.112,1.262,walnut,12)
 for(let x of [-3.161,-1.391,1.391,3.161])q.box(x,3.181,0,.119,.678,.362,wood,12)
 for(let i=-3;i<=3;i++)q.pole(i*1.062,.227,2.462,.021,.111,0xffdfb4,M.GLOW,.112,12)
 q.box(0,2.5,-.266,6.703,.045,.24,oak,12)
 for(let j=0;j<27;j++){
  let x=(j-13)*.249
  q.pole(x,-.266,2.422,.036,.049,0xa8bdb6,19,.058,8)
  q.pole(x,-.266,2.339,.096,.012,0xb4bfbc,19)
  q.pole(x,-.266,2.239,.102,.059,0xabc0bf,19,.034,8)
 }
 const r=q.sub(0,-2.116)
 r.box(0,.685,.214,7.192,1.111,.394,0x282c2a,17)
 r.box(0,1.246,.252,7.204,.079,.504,oak,12)
 backbar(r,6.273,1.311,3,l,423)
 for(let k=0;k<3;k++){
  let s=r.sub((k-1)*2.316,.436)
  s.pole(0,0,1.273,.319,.048,brass,19,.044,9)
  s.pipe([-.396,1.553,0],[.396,1.553,0],.05,brass,19)
  for(let j=-2;j<=2;j++){
   let x=.176*j
   s.pipe([x,1.552,0],[x,1.54,.164],.023,silver,19)
   s.pole(x,.136,1.42,.121,.018,silver,19)
   s.pole(x,.117,1.559,.186,.015,brass,17,.028)
   s.disk(x,1.747,.142,.051,.066,[ruby,0xe3ba6a,0x405a68,dark,0x975538][j+2],1,10)
  }
 }
 r.box(0,2.856,.053,4.079,.488,.035,cream,15)
 sign(r,0,2.836,.079,2.596,.366,'E N G L A N D',ruby,'Sans',731,2)
 for(let d of [-1,1])r.box(d*1.736,2.855,.077,.142,.488,.038,ruby,15)
}

const insideTables=[[.194,-2.556],[.192,-4.362],[.192,-6.219],[3.379,-2.722],[6.143,-2.682],[6.088,-4.436]]
function booth(q,l,i){
 q.pole(0,0,F,.103,.252,iron,17,.166)
 q.pole(0,0,.252,.651,.048,iron,17)
 q.box(0,.903,0,1.223,.086,.673,walnut,12)
 for(let j=-3;j<=3;j++)q.box(0,.949,j*.092,1.167,.022,.086,tint(oak,1.056+.112*sin(j*2+i)),12)
 pint(q.sub(-.333,.139,0,.96),l)
 pint(q.sub(.344,-.128,0,.96),l,0x8e3916)
 q.pole(0,0,.964,.041,.119,linen,14,.128,9)
 q.box(.128,1.066,.181,.062,.209,.064,ruby,17)
 q.box(.217,1.066,.181,.067,.212,.069,ochre,17)
 for(let k of [-1,1]){
  let v=q.sub(k*.743,0,k*pi/2)
  v.box(0,.374,0,.908,.453,.444,oak,12)
  v.box(0,.643,0,.956,.098,.454,0x6c341f,15)
  v.box(0,.756,-.207,.917,1.181,.083,walnut,12)
  v.box(0,1.304,-.196,.941,.078,.131,oak,12)
  v.box(0,1.007,-.138,.882,.362,.104,0x723f29,15)
 }
}
// Crown glass over the street and kitchen doors. Four leaded lights
// down the north wall echo the painted divisions in the parking lot.
function publicRoom(q,l){
 const w=11.988,mid=5.024
 q.box(mid,3.544,-4.874,w,.125,9.695,0xb79672,M.STUCCO)
 q.box(mid,F-.072,-4.877,w,.143,9.747,0x815437,12)
 q.box(11.022,1.867,-4.877,.146,3.697,9.747,plaster,1)
 if(!l)return
 q.box(0,2.714,-.11,1.878,.816,.095,walnut,12)
 q.sub(0,-.161,pi).front(0,2.724,.004,1.737,.712,paper,22,heraldry())
 brace(q.sub(5.933,-.12,pi),9.918,l)
 brace(q.sub(L+.129,-4.881,-pi/2),9.547,l)
 brace(q.sub(10.939,-4.836,pi/2),9.538,l)
 brace(q.sub(mid,B+.125),11.77,l)
 for(let x of [1.301,3.042,5.212,7.542,9.304]){
  let p=q.sub(x,-.216,pi)
  p.box(0,1.941,0,.947,1.354,.087,wood,12)
  p.front(0,1.949,.051,.83,1.228,paper,22,heraldry())
  p.box(0,1.931,.054,.024,1.288,.022,dark,17)
  for(let y of [1.614,1.98,2.311])p.box(0,y,.056,.835,.027,.029,dark,17)
 }
 const m=q.sub(10.805,-7.963,pi/2)
 m.box(0,1.397,0,1.718,2.47,.143,walnut,12)
 for(let s of [-1,1]){
  m.box(s*.399,1.339,.069,.763,2.238,.107,dark,12)
  m.front(s*.399,1.81,.133,.613,.657,0x3a5252,16)
  m.box(s*.114,1.061,.124,.101,.43,.027,brass,17)
 }
 m.front(0,2.797,.078,1.746,.649,paper,22,heraldry())
 ceiling(q,l)
 taps(q,l)
 scorecard(q.sub(10.911,-3.236,pi/2),l)
 insideTables.forEach(([x,z],i)=>booth(q.sub(x,z,0),l,i))
 for(let i=0;i<8;i++)highSeat(q.sub(2.834+i*.863,-6.516,pi,F),l)
 for(let i=0;i<2;i++){
  let m=q.sub(L+.232,-3.581-i*3.763,-pi/2)
  m.box(0,2.658,0,1.708,1.061,.131,iron,17)
  // Silent displays over the booths. No photos, ads or recorded matches.
  m.front(0,2.665,.072,1.642,.966,0xb1c2bf,22,pic('Pitch '+i,296,160,(p,w,h)=>{
   p.fillStyle='#205931';p.fillRect(0,0,w,h)
   for(let j=0;j<10;j++){p.fillStyle=j%2?'#42723e':'#3a673d';p.fillRect(23+25*j,7,25,146)}
   p.lineWidth=1;p.strokeStyle='#e8f0d5';p.strokeRect(23,7,250,146);p.beginPath();p.arc(148,80,23,0,TAU);p.stroke()
   p.strokeRect(23,43,35,74);p.strokeRect(238,43,35,74);p.fillStyle='#f6f0da';p.fillRect(147,7,1,146)
   const r=rng(i+1)
   for(let j=0;j<21;j++){
    p.fillStyle=j%2?'#f2e7cb':'#a12a30'
    p.fillRect(r.b(30,266),r.b(18,143),4,7)
   }
   p.fillStyle='#162137';p.fillRect(4,6,88,19)
   textFit(p,i?'ENG  2 – 1  ESP':'USA  1 – 1  MEX',48,15,83,13,'Narrow',602)
  }))
 }
}
function seatPeople(q,seat){
 for(let i=0;i<8;i++)if(i!==2&&i!==6)seat(q.sub(2.834+i*.863,-6.516,-pi/2,F+.306),[27,29,25,21,25,32,33,22][i],true)
 insideTables.forEach(([x,z],i)=>{
  if(i===2||i===5)return
  for(let s of [-1,1])seat(q.sub(x+s*.743,z,s>0?pi:0,F+.026),[26,21,35,32,31,22][(i+(s===1?2:0))%6])
 })
}
export function roseGuests(dine,stand){
 const f=lot(null)
 for(let i=0;i<3;i++)for(let d of [-1,1])for(let s of [-1,1])if(i||s!==d){
  const t=f.sub(tables[i]+.402*s,2.544+d*.646,d===1?pi:0,.113)
  dine(t,[32,22,28,27,29,25,34][i*2+1+(s-d)*.5])
 }
 stand(f.sub(4.728,1.864,pi+.25),30)
}
export function rosePeople(seat,host){
 const q=frame(null)
 seatPeople(q,seat)
 host(q.sub(4.775,-8.419,pi/2,F),22)
 host(q.sub(7.136,-8.518,pi/2+.136,F),30)
}
export function roseWalls(g){
 const q=frame(null)
 for(let x of [L,11.033])g.rect(q,x,-4.886,.275,9.802,.112)
 g.rect(q,5.116,B,12.011,.263,.085)
 g.rect(q,12.581,-4.861,3.014,9.734,.089)
 g.rect(q,-.771,-.063,.448,.197,.033)
 g.rect(q,5.769,-.095,10.453,.258,.081)
 g.rect(q,-.477,-.563,.116,1.214,.063)
 g.rect(q,1.514,1.366,.065,2.812,.041)
 g.rect(q,6.667,1.382,10.044,2.721,.033)
 g.rect(q,5.882,-8.259,7.236,2.639,.041)
 g.rect(q,5.91,-6.52,6.617,.534,.056)
 for(let [x,z] of insideTables)g.rect(q,x,z,2.031,.924,.041)
 g.rect(q,10.768,-3.243,.202,2.876,.054)
 const f=lot(null)
 for(let i=0;i<poles.length;i++){
  g.post(f,poles[i],4.548,.334)
  if(i)g.rect(f,(poles[i-1]+poles[i])*.5,4.547,poles[i]-poles[i-1],.093,.074)
 }
 g.rect(f,poles[0],2.281,.094,4.553,.071)
 g.rect(f,poles[3],3.631,.094,1.453,.073)
 for(let x of tables)g.rect(f,x,2.544,1.894,1.673,.066)
}
export function rose(b,rec,l){
 const q=frame(b),f=lot(b)
 q.box(6.566,4.334,-4.871,15.061,.201,9.746,0x988b74,M.GRAVEL)
 q.box(6.566,2.22,B,15.061,4.444,.184,0xcfbba1,M.STUCCO)
 q.box(R,2.222,-4.87,.182,4.437,9.741,0xc7a988,M.STUCCO)
 f.box(0,2.192,-.089,9.748,4.477,.174,plaster,M.STUCCO)
 q.box(-.771,2.34,0,.433,4.676,.194,plaster,M.STUCCO)
 q.box(7.321,2.237,0,13.505,4.474,.189,plaster,M.STUCCO)
 q.box(0,3.354,0,1.239,2.181,.17,plaster,M.STUCCO)
 q.box(6.561,4.48,0,15.114,.129,.183,walnut,M.STONE)
 q.box(6.561,4.462,B,15.114,.129,.183,walnut,M.STONE)
 if(l){
  for(let x of [2.216,9.152]){
   q.pole(x,-4.301,4.438,.61,.064,lead,17)
   q.pole(x,-4.301,5.016,.029,.098,iron,17)
   q.box(x+.917,4.73,-6.114,1.082,.63,1.226,silver,17)
   q.pole(x+.918,-6.114,5.046,.046,.423,iron,17,.426,11)
  }
 }
 painted(f,l)
 pointerBoard(new Frame(b,10.833,87.528,pi),l)
 service(q,l)
 threshold(q,l)
 patio(f,l)
 publicRoom(q,l)
}
