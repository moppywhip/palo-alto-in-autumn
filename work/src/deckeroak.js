// Decker Oak, 384–396 University. The projecting corners are in Flemish
// brick. The big arched windows above the shop doors light the second floor.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,abs,round,min,max,tint,rng} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {shell,pane,archBand,reveal,course,bronze,paper,iron,silver} from './millwork.js'
import {entry,room,glass,glazing,tracklights} from './display.js'
const brick=0xa95841,terra=0xbe7855,red=0x9c4e3b
const gold=0xd4b987,oak=0xba875f,stone=0x514744,cream=0xede5d9,black=0x252227
const roof=10.353
const swag=()=>pic("oak leaf and fruit",196,136,(g,w,h)=>{
 // Paired oak-leaf drops and garland on a moulded terracotta plaque.
 g.fillStyle="#c2815b";g.fillRect(0,0,w,h)
 function circle(x,y,a,b,r){
  for(let [d,c]of [[4,"#834738"],[0,"#edab77"],[1.96,"#bd724b"]]){
   g.beginPath();g.ellipse(x,y+d,a,b,r,0,TAU);g.fillStyle=c;g.fill()
  }
 }
 for(let s of [-1,1]){
  g.save();g.translate(w/2,0);g.scale(s,1)
  for(let j=0;j<12;j++){
   let y=32+j*5.2,x=72+4*sin(j/3)
   circle(x,y,6,9,0)
   if(!(j%2))for(let s of [-1,1])circle(x+s*8,y+7,4.3,11,-s*.6)
  }
  circle(72,104,8.6,11,0)
  for(let j=0;j<8;j++){
   let x=j*7,y=85-59*(x/59)**2
   g.save();g.translate(x,y);g.rotate(-Math.atan(2*x/59))
   circle(0,0,6,9,0)
   for(let s of [-1,1])circle(0,s*9,9,5.5,s*.53)
   g.restore()
  }
  for(let j=0;j<5;j++)circle(71+12*cos(TAU*j/5),21+9*sin(TAU*j/5),9,6,TAU*j/5)
  circle(71,20,7,7,0);circle(34,16,14,6,.375);circle(19,32,17,7,-.51)
  circle(7,20,6,14,-.089);circle(0,45,7,8,0)
  g.restore()
 }
})
const keyband=()=>pic("glazed meander",376,45,(g,w,h)=>{
 g.fillStyle='#b3684d';g.fillRect(0,0,w,h)
 for(let i=-1;i<5;i++)for(let [a,c]of [[4,"#6e3727"],[0,"#d19770"]]){
  g.save();g.translate(75.2*i,a)
  g.beginPath();g.strokeStyle=c;g.lineWidth=5.6
  g.moveTo(0,26);g.lineTo(-16,26);g.lineTo(-16,16);g.lineTo(13,16);g.lineTo(13,36)
  g.lineTo(-28,36);g.lineTo(-28,5);g.lineTo(25,5);g.lineTo(25,26);g.lineTo(42,26)
  g.lineTo(42,16);g.lineTo(36,16);g.stroke();g.restore()
 }
})
function garland(f,x,l){
 f.box(x,6.343,.018,1.207,.824,.044,terra,M.STONE,29)
 if(!l)return
 f.front(x,6.343,.043,1.14,.762,0xffffff,M.SIGN,swag())
 for(let k of [-1,1])f.box(x,6.343+k*.405,.044,1.212,.035,.026,red,M.STONE)
 if(l===2){
  for(let j=0;j<15;j++){
   let t=(j-7)/7
   f.disk(x+.339*t,6.235+.326*t*t,.048,.071,.072,tint(terra,1-.12*abs(t)),M.STONE,7)
  }
  for(let s of [-1,1]){
   f.disk(x+s*.418,6.595,.069,.111,.094,tint(terra,1.135),M.STONE,9)
   f.disk(x+s*.418,6.595,.074,.063,.05,terra,M.STONE,8)
  }
 }
}
function upper(f,w,centers,l){
 // Spandrels, soldier courses, narrow sashes and cast ornament. The rear
 // office windows follow the conference rooms on the Waverley elevation.
 f.front(w/2,7.89,-.336,w,5.116,brick,M.BRICK)
 f.box(w/2,6.142,-.142,w,1.166,.284,brick,M.BRICK)
 f.box(w/2,9.492,-.142,w,1.728,.284,brick,M.BRICK)
 let a=0
 for(const x of centers){
  const q=reveal(f,x,1.122,6.728,8.628,.283,brick,M.BRICK)
  f.front((x-.561+a)/2,7.676,0,x-.561-a,1.902,brick,M.BRICK)
  pane(q,0,1.129,6.731,8.628,1,cream,M.WINDOW,l,.003,7.788,.074)
  q.box(0,6.719,.136,1.176,.073,.416,terra,M.STONE)
  f.box(x,8.742,-.023,1.281,.228,.093,tint(brick,.87),M.BRICK,29)
  if(l){
   for(let j=0;j<16;j++)f.front(x+(j-7.5)*.079,8.733,.027,.071,.21,tint(brick,.907+.204*sin(x+j*3)),M.STUCCO)
   q.box(0,8.606,.092,1.142,.167,.081,cream,M.METAL)
   if(l===2)q.box(0,7.783,.109,1.113,.04,.085,cream,M.METAL)
  }
  garland(f,x,l)
  a=x+.561
 }
 f.front((a+w)/2,7.676,0,w-a,1.902,brick,M.BRICK)
 course(f,w/2,5.77,-.008,w,red,[[0,.206,.04],[.149,.068,.058,1.144],[3.397,.115,.119],[3.497,.119,.173,1.132],[3.637,.188,.204,.722],[3.816,.13,.31,1.12],[3.951,.162,.352,1.135],[4.062,.081,.379,.837],[4.508,.125,.163,.714]],M.BRICK)
 f.box(w/2,9.649,.202,w+.021,.047,.325,0x514541,M.METAL)
 if(l){
  let n=round(w/1.585)
  for(let j=0;j<n;j++)f.front((j+.5)*w/n,9.404,.201,w/n,.181,0xffffff,M.SIGN,keyband())
  for(let j=0;j<round(w/.159);j++)f.box((j+.5)*w/round(w/.159),9.348,.251,.081,.102,.101,0x9a593f,M.STONE,45)
 }
}


// A true vaulted reveal. The edge is continuous with both jambs, so a
// player looking straight up from the threshold sees the round soffit.
function arch(f,x,z,b,t,w,deep,top,c,m,l){
 const u=f.sub(x,z),r=w*.5,y=t-r,n=l?19:8
 for(let i=0;i<n;i++){
  const point=j=>[-r*cos(pi*j/n),y+r*sin(pi*j/n)]
  let [X,Y]=point(i),[a,d]=point(i+1)
  f.b.quad(u.p(X,Y,0),u.p(a,d,0),u.p(a,top,0),u.p(X,top,0),c,m)
  f.b.quad(u.p(a,d,0),u.p(X,Y,0),u.p(X,Y,-deep),u.p(a,d,-deep),tint(c,.793),m)
 }
 for(let s of [-1,1])u.sub(s*r,-deep*.5,s*pi/2).front(0,(b+y)/2,0,deep,y-b,c,m,null,[.83,.51,.7,.87])
 u.flat(0,b,-deep*.5,w,deep,stone,M.SLATE)
 return u.sub(0,-deep)
}
function ironwork(f,x,w,l){
 f.box(x,3.728,.127,w,.049,.049,iron,M.METAL)
 f.box(x,3.164,.072,w,.031,.045,iron,M.METAL)
 if(!l)return
 let n=round(w/.158)
 for(let j=0;j<n;j++){
  let a=x+w*((j+.5)/n-.5),steps=l===2?7:1
  for(let k=0;k<steps;k++){
   let p=i=>[a,3.177+i/steps*.559,.076+.046*(i/steps)+.102*sin(i*pi/steps)]
   const A=p(k),B=p(k+1)
   f.beam(A,B,.019,.018,iron,M.METAL)
  }
 }
}
function grille(q,x,w,l,fan=false,small=false){
 let h=small?3.964:3.123,t=5.421,c=cream,w2=w-.118
 if(small)q.front(x,3.547,0,w,.883,brick,M.BRICK)
 const s=reveal(q,x,w,h,t,.285,brick,M.BRICK)
 const n=round(w/.34)
 pane(s,0,w,h,t,n,c,M.WINDOW,l,0,t-.393,.037,0xdecab1)
 s.box(0,t+.016,.138,w+.04,.193,.319,cream,M.METAL)
 s.box(0,h-.033,.131,w+.055,.114,.389,cream,M.STONE)
 if(!l)return
 for(let j=1;j<3;j++)s.box(0,h+(t-h)*j*.25,.059,w2,.037,.044,c,M.METAL)
 if(fan){
  let a=3.284,r=1.503
  s.box(0,a-.13,.151,3.34,.203,.128,c,M.METAL)
  // Fanlight seen above the recessed double entrance.
  archBand(s,0,a,.251,2*r,r,.184,c,M.STUCCO,l,36)
  archBand(s,0,a,.242,1.192,.596,.061,c,M.METAL,l,23)
  for(let i=1;i<8;i++){
   let u=pi*i/8
   s.beam([.64*cos(u),a+.64*sin(u),.229],[r*cos(u),a+r*sin(u),.229],.039,.042,c,M.METAL)
  }
  for(let d of [-1,1])s.box(d*1.585,a-.084,.187,.167,.197,.124,c,M.STUCCO)
 }else if(!small)ironwork(q,x,w,l)
}
function frontBay(f,x,w,l,shutter=false){
 grille(f,x,w,l)
 const q=reveal(f,x,w,.187,3.111,.247,brick,M.BRICK)
 q.box(0,.297,0,w,.34,.538,stone,M.STONE)
 glass(q,0,w,.435,2.982,0,.288)
 for(let [h,v]of [[.482,.061],[2.912,.147]])q.box(0,h,.03,w,v,.087,cream,M.METAL)
 q.box(0,3.021,.061,w,.218,.197,cream,M.STUCCO)
 if(!shutter)rrsign(f,x,3.091,.166,min(2.544,w*.78),l)
}
function rrsign(q,x,y,z,w,l){
 const logo=pic('real real wordmark',408,56,(g)=>{
  textFit(g,'THE',31,26,53,21,'Georgia',525,'#fff',4)
  textFit(g,'REALREAL',234,27,344,39,'Georgia',557,'#fff',3)
 })
 if(l)q.front(x,y-.009,z-.009,w,.323,0xa29886,M.SIGN,logo)
 q.front(x,y,z,w,.323,black,M.SIGN,logo)
}
function archedSales(f,x,l){
 grille(f,x,4.853,l,true)
 const d=f.sub(x,0)
 d.box(0,2.949,-.318,1.847,.349,.739,cream,M.STUCCO)
 for(let s of [-1,1]){
  d.front(s*1.074,1.575,0,.372,3.145,brick,M.BRICK)
  d.front(s*2.377,1.566,0,.105,3.133,brick,M.BRICK)
  const u=arch(d,1.795*s,0,.411,2.713,1.07,.129,3.119,brick,M.BRICK,l)
  archBand(u,0,2.178,.147,1.07,.535,.091,brick,M.BRICK,l,23,red)
  glass(u,0,1.068,.418,2.713,.003,.298)
  u.box(0,.267,.008,1.134,.397,.312,stone,M.STONE)
  u.box(0,.499,.074,1.177,.071,.136,cream,M.STONE)
  u.box(0,.849,-.327,.728,.725,.62,cream,M.LIMESTONE)
 }
 const u=reveal(d,0,1.777,.162,2.794,1.123,cream,M.STUCCO)
 entry(u,0,0,1.779,2.798,bronze,l,'396',true,2.436)
 rrsign(d,0,2.923,.062,1.78,l)
}
function piers(f,holes,w,l){
 let a=0
 for(let [x,b]of holes.concat([[w,w]])){
  if(x>a){
   f.box((x+a)*.5,2.79,-.161,x-a,5.58,.322,brick,M.BRICK)
   if(l)f.box((x+a)*.5,.173,-.126,x-a+.011,.322,.264,tint(brick,.608),M.BRICK)
  }
  a=b
 }
}


function stationery(f,l){
 const q=f.sub(13.005,0),w=3.535
 grille(q,0,w,l)
 const letter=0xf6f3e9
 q.box(0,2.85,-.038,w,.554,.076,letter,M.STUCCO)
 q.box(0,2.272,-.066,1.294,.742,.132,letter,M.STUCCO)
 q.box(0,2.103,-.083,1.16,.26,.17,letter,M.STUCCO)
 const logo=()=>pic('delicate stationery',384,62,g=>{
  textFit(g,'LETTER  PERFECT',192,31,365,44,'Fraunces',329,'#fff',4)
 })
 if(l)q.front(0,2.852,.013,2.582,.334,0x866a4a,M.SIGN,logo())
 q.front(0,2.862,.033,2.579,.322,gold,M.SIGN,logo())
 for(let s of [-1,1]){
  q.box(1.736*s,1.32,-.033,.063,2.641,.066,letter,M.STUCCO)
  q.box(.617*s,1.162,-.044,.064,2.325,.088,letter,M.STUCCO)
  let k=s<0?.822:.883
  let r=arch(q,1.169*s,0,.174,2.583,1.073,k,2.587,letter,M.STUCCO,l)
  // arched multi-light doors, back from the shared white display
  r.box(0,.366,0,1.048,.399,.133,letter,M.STUCCO)
  for(let j of [-1,1])r.box(j*.501,1.244,.023,.083,2.061,.117,letter,M.STUCCO)
  if(s<0){
   glass(r,0,.939,.566,2.556,.033,.164)
   r.box(-.072,.567,-.622,.878,.79,.641,oak,M.PLANK)
   for(let j=-1;j<=1;j++)r.box(j*.285,.989,-.619,.202,.091,.325,[0xe1abb1,0xe5c599,0x8badaa][j+1],M.FABRIC)
  }else pane(r,0,.938,.549,2.571,1,cream,M.GLASS,l,0,1.509,.038,0x706759)
  for(let j=0;j<5;j++)r.box(0,.548+j*.333,.078,.975,.036,.029,letter,M.METAL)
  for(let j of [-1,1])r.box(j*.173,1.199,.079,.024,1.338,.027,letter,M.METAL)
  archBand(r,0,1.886,.111,.406,.201,.029,letter,M.METAL,l,11)
  if(l){
   archBand(q,1.169*s,2.046,.014,1.074,.534,.026,letter,M.STUCCO,l)
   r.box(-.475*s,1.079,.106,.087,.534,.016,gold,M.CHROME)
   r.pole(-.475*s,.176,.913,.36,.024,gold,M.CHROME)
   for(let j=0;j<5;j++){
    const u=(j+.5)*pi/5
    r.beam([.217*cos(u),1.87+.217*sin(u),.121],[.484*cos(u),2.022+.46*sin(u),.121],.021,.027,cream,M.METAL)
   }
   sign(q,s*.356,2.257,.023,.223,.108,s<0?'384':'394',stone,'Fraunces',443,4)
  }
 }
 // Orders, wrapping paper and tall rows of greetings.
 room(q.sub(-.535,0),2.389,2.655,5.633,0xf2dfc8,oak,cream)
 q.box(-.042,.33,-.061,1.273,.406,.129,letter,M.STUCCO)
 glazing(q,0,1.139,.524,2.046,3,letter,l,-.064,0,.028,.22)
 for(let j=1;j<4;j++)q.box(0,.532+.375*j,-.026,1.16,.035,.076,letter,M.STUCCO)
 if(!l)return
 const petal=()=>pic('paper butterflies',123,88,(g,w,h)=>{
  g.fillStyle='#fff'
  for(let s of [-1,1]){
   g.beginPath();g.ellipse(61.5+s*28,29,29,18,.66*s,0,TAU);g.fill()
   g.beginPath();g.ellipse(61.5+s*20,60,19,14,-.841*s,0,TAU);g.fill()
  }
  g.fillRect(59,30,5,33)
  g.strokeStyle='#7d5939';g.lineWidth=1.5
  for(let s of [-1,1])for(let j=0;j<4;j++){
   g.beginPath();g.moveTo(61.5,39);g.quadraticCurveTo(62+s*(7+6*j),37,59+s*(24+7*j),6+10*j);g.stroke()
  }
 })
 // Paper butterflies suspended over the display and a basket of stems.
 q.pole(-1.557,-.151,.174,.287,.092,bronze,M.PLANK,.136,14)
 q.pole(-1.557,-.151,.438,.052,.142,0x755c41,M.PLANK,.14,14)
 const petalColors=[0xf3cd6b,0xc44464,0xe27b59,0x8ca1e5,0xf4aaac,0xfdf6cf,0xc73947]
 for(let i=0;i<19;i++){
  const theta=i*13.41,a=-1.57+.117*cos(theta),y=.843+.312*sin(i*32.2),d=-.126+.091*sin(theta)
  q.pipe([-1.555,.414,-.158],[a,y,d],.005,0x526133,M.STUCCO,.004,4)
  q.disk(a,y,d,.069,.051,petalColors[i%7],M.FABRIC,7)
  q.disk(a+.01,y+.013,d+.008,.041,.04,petalColors[(i+3)%7],M.FABRIC,7)
 }
 for(let i=0;i<6;i++){
  let x=-1.559+.35*i,y=1.487+.51*cos(1.243*i)
  q.front(x,y,-1.437,.204,.157,petalColors[5-i],M.SIGN,petal())
  q.box(x,y/2+1.281,-1.444,.0025,2.562-y,.0025,cream)
 }
 const cards=pic("foil greeting cards",177,77,g=>{
  for(let j=0;j<3;j++){
   let u=59*j
   g.fillStyle=['#ecd7a5','#c48171','#a0baba'][j]
   g.fillRect(u+1,1,56,74)
   g.strokeStyle='#fff9ce'
   g.lineWidth=3;g.strokeRect(u+5,5,48,66)
   textFit(g,['Hello','Love','Thanks'][j],u+29.5,28,43,17,'Script',400,'#52453b')
   for(let i=0;i<5;i++){
    g.beginPath();g.ellipse(u+29+6*cos(i*TAU/5),49+6*sin(i*TAU/5),3,6,i*TAU/5,0,TAU);g.fillStyle='#fffbf3';g.fill()
   }
  }
 })
 const colors=[0xb75849,0x9dbab8,0xeee3d5,0xffbd88,0xd6a292,0x4c6f62,0xe9ce9c,0x6e6477]
 const R=rng(384)
 for(let j=0;j<4;j++){
  let y=.569+.365*j
  q.box(0,y,-.36,1.099,.033,.551,cream,M.PLANK)
   if(l===2&&j!==1)q.front(j===3?-.228:.227,y+.118,-.115,.434,.207,0xffffff,M.SIGN,cards)
  for(let n=0;n<6;n++){
   let v=q.sub(-.429+n*.167,-R.b(.194,.513),R.b(-.832,.672),y+.014)
   let a=.123,h=R.b(.139,.263)
   v.box(0,h/2,0,a,h,.077,R.pick(colors),M.FABRIC)
   if(l===2){
    v.front(0,h/2,.041,.014,h,gold,M.METAL)
    v.front(0,h*.578,.043,a,.016,gold,M.METAL)
   }
  }
 }
 for(let j=-1;j<=1;j+=2){
  const v=q.sub(-.55+j*1.027,-3.284,j*pi/2)
  for(let k=0;k<6;k++){
   v.box(0,.471+k*.284,.094,3.241,.047,.237,oak,M.PLANK)
   for(let n=0;n<(l===2?16:7);n++){
    let x=(n/(l===2?15:6)-.5)*3.082,h=R.b(.155,.237),c=R.pick(colors)
    v.front(x,.487+k*.284+h*.5,.208,l===2?.169:.402,h,c,M.FABRIC)
    if(l===2)v.disk(x,.473+k*.284+h*.626,.217,.061,.061,tint(c,.683),M.STUCCO,6)
   }
  }
 }
 tracklights(q,-.614,-1.288,2.551,1.454,3,l)
 const plaque=pic('decker plaque',142,82,g=>{
  g.fillStyle='#5c897e';g.fillRect(0,0,142,82)
  textFit(g,'DECKER OAK',71,19,130,19,'Georgia',600,'#273834')
  textFit(g,'BUILDING',71,42,90,16,'Georgia',660,'#273834')
  textFit(g,'1925',71,65,41,16,'Georgia',600,'#273834')
 })
 q.box(2.02,1.781,.031,.397,.255,.062,bronze,M.METAL)
 q.front(2.02,1.781,.065,.388,.243,0xffffff,M.SIGN,plaque)
}


function waverley(q,l){
 // Side entrance one bay from the intersection and a run of deep square
 // displays. This centre line is shared with the collision footprint.
 const w=28.93,side=[[.733,2.855],[3.439,5.608],[6.315,8.522],[9.303,11.447],
 [12.113,14.306],[15.15,17.298],[18.163,20.344],[21.246,23.201],[23.957,28.214]]
 piers(q,side,w,l)
 for(let i=0;i<7;i++){
  const [a,b]=side[i],x=(a+b)/2,u=b-a
  grille(q,x,u,l,false,true)
  const v=reveal(q,x,u,.385,3.173,.26,brick,M.BRICK)
  v.box(0,.229,.052,u,.483,.428,stone,M.STONE)
  v.box(0,3.375,.076,u,.411,.38,brick,M.BRICK)
  v.box(0,2.911,0,u,.481,.141,cream,M.STUCCO)
  glass(v,0,u,.432,2.746,0,.289)
  v.box(0,.514,-.014,u,.112,.218,cream,M.STONE)
  if(!l)continue
  v.box(0,2.764,-.012,u,.087,.204,cream,M.STONE)
  v.box(0,.687,-.781,1.359,.412,.822,i%2?0xb69f86:cream,M.LIMESTONE)
  v.box(0,2.156,-1.785,u,4.163,.23,[cream,0x5e7067,cream,0xad9077,cream,0x678d81,cream][i],M.STUCCO)
  tracklights(v,0,-.244,2.634,1.329,2,l,cream)
  if(i%2===0){
   for(let s of [-1,1])tote(v.sub(.31*s,-.77,s*.32,.886),s===1?black:0xa54638,l)
  }else{
   skirt(v.sub(0,-.914,0,.894),i===1?0x704740:0xc3ab8d,l,true)
  }
 }
 const x=22.2235,u=1.955
 grille(q,x,u,l,false,true)
 q.box(x,3.427,-.136,u,.828,.273,brick,M.BRICK)
 const v=reveal(q,x,u,.165,3.083,1.027,cream)
 entry(v,0,0,u,3.088,bronze,l,'',true,2.481)
 q.box(x,3.178,.213,2.035,.483,.52,cream,M.STONE)
 rrsign(q,x,3.18,.49,1.838,l)
 frontBay(q,26.0855,4.257,l)
 upper(q,w,[1.713,4.56,7.432,10.477,13.25,16.338,19.256,22.263,25.126,27.072],l)
}
export function decker(b,r,l){
 const f=new Frame(b,332.3,11.47,pi),w=15.3,d=28.93
 const rec=r.slice()
 rec[4]=[332.3,40.4,332.3,11.47,317,11.47,317,40.4]
 shell(b,rec,l,brick,M.BRICK,'ES')
 piers(f,[[.711,4.971],[5.8195,10.6725],[11.2375,14.7725]],w,l)
 upper(f,w,[1.772,3.628,6.324,8.163,10.002,12.553,14.103],l)
 frontBay(f,2.841,4.26,l)
 archedSales(f,8.246,l)
 stationery(f,l)
 shop(f,l)
 waverley(new Frame(b,332.3,40.4,-pi/2),l)
 f.box(-.16,9.713,.158,.316,.34,.315,brick,M.BRICK)
 f.box(-.177,9.79,.175,.358,.061,.36,stone,M.STONE)
}


// The interior and window displays are an interpretation. Keep a clear
// sight line across the corner through the two large plates of glass.
function tote(f,c,l){
 const rim=tint(c,.814)
 f.box(0,.106,0,.345,.202,.136,c,M.FABRIC)
 f.box(0,.215,.002,.334,.038,.127,rim,M.FABRIC)
 if(l===2){
  f.box(0,.151,.077,.056,.063,.016,gold,M.CHROME)
  f.disk(0,.159,.086,.021,.021,bronze,M.METAL,7)
 }
 for(let z of [-.044,.044]){
  for(let j=0;j<6;j++){
   const p=k=>[.12*cos(pi*k/6),.222+.094*sin(pi*k/6),z]
   f.beam(p(j),p(j+1),.02,.021,c,M.FABRIC)
  }
 }
}
function skirt(f,c,l,form){
 // A series of oval sections, gathered at the waist, with a separate neck.
 let n=l<2?8:16
 const cut=[[0,.259,.169],[.19,.219,.13],[.635,.134,.112],[.872,.168,.122],[.998,.201,.09],[1.045,.104,.064]]
 const p=(i,j)=>{
  let [y,w,d]=cut[j],a=TAU*i/n,k=1+(j<2?.079:.025)*cos(a*5)
  return f.p(w*sin(a)*k,y+.009*(j<1?cos(a*4):0),d*cos(a)*k)
 }
 for(let j=0;j<cut.length-1;j++)for(let i=0;i<n;i++)f.b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),c,M.FABRIC)
 if(form){
  f.pole(0,0,1.041,.131,.068,0xd3b899,M.PLANK,.06,9)
  f.pole(0,0,1.169,.048,.041,gold,M.CHROME,.022,8)
  f.pole(0,0,-.19,.202,.023,gold,M.CHROME)
 }
 if(l===2){
  f.pole(0,0,.622,.041,.146,bronze,M.FABRIC,.146,13)
  f.box(0,.643,.144,.062,.042,.019,gold,M.CHROME)
  if(form)for(let i=0;i<6;i++)f.disk(0,.68+i*.048,.123,.009,.009,gold,M.CHROME,6)
 }
}
function shop(f,l){
 f.box(5.714,.095,-12.714,11.411,.145,25.37,0xd6c6b8,M.LIMESTONE)
 f.box(5.66,3.228,-12.777,11.315,.251,25.535,cream,M.STUCCO)
 f.box(11.11,1.613,-12.294,.145,3.221,24.544,cream,M.STUCCO)
 f.front(5.696,1.631,-12.951,11.358,3.279,0x99988d,M.STUCCO)
 f.front(5.696,1.631,-24.42,11.358,3.279,0xb3a798,M.STUCCO)
 if(!l)return
 f.box(2.041,.288,-1.983,3.141,.221,3.097,0xf4eee2,M.LIMESTONE)
 for(let [x,z,c,a]of [[1.267,-1.213,0x7a4341,.513],[2.541,-1.605,cream,-.202],[1.267,-2.876,0x483e42,1.18]]){
  f.pole(x,z,.366,.295,.246,0xe1d5c4,M.STONE,.244,16)
  skirt(f.sub(x,z,a,.664),c,l,true)
 }
 for(let [x,z,c,a]of [[3.528,-.953,0x313242,.367],[.911,-1.971,0xae7747,1.231],[6.434,-.453,0x943d43,-.156],[10.049,-.439,0x3d5151,.159]]){
  let y=x>4?1.211:.947
  if(x<4)f.box(x,.698,z,.475,.536,.481,0x9f7763,M.PLANK)
  tote(f.sub(x,z,a,y),c,l)
 }
 for(let [x,z,a,w] of [[2.814,-1.066,0,3.61],[1.201,-2.935,pi/2,3.852],[8.196,-.67,0,4.563],[5.693,-4.074,0,7.561],[5.448,-8.969,0,8.579],[5.221,-11.473,0,8.56]])tracklights(f.sub(x,z,a),0,0,3.089,w,5,l)
 // Mirrors behind the rails, low freestanding cases and oval stools
 const R=rng(396)
 for(let j=0;j<3;j++){
  let z=-3.664-3.091*j,v=f.sub(10.225,z,pi/2)
  v.front(0,1.531,-.659,2.066,2.531,0xafb4ab,M.GLASS)
  for(let x of [-1.103,1.103])v.pole(x,0,.173,1.792,.027,gold,M.CHROME)
  v.pipe([-1.116,1.928,0],[1.116,1.928,0],.024,gold,M.CHROME)
  for(let i=-4;i<=4;i++){
   let x=.184*i
   v.pipe([x,1.782,0],[x,1.931,0],.014,bronze,M.METAL)
   skirt(v.sub(x,0,-1.247,.773),R.pick([0x445f55,0xf1ddc4,0xd1a579,0x5a3334,0x34333a]),l,false)
  }
 }
 for(let j=0;j<3;j++){
  let z=-4.384-j*3.186
  f.box(5.093,.63,z,2.207,.916,.996,0x788276,M.FABRIC)
  f.box(5.093,1.109,z,2.267,.074,1.03,cream,M.LIMESTONE)
  for(let i=0;i<4;i++)tote(f.sub(4.316+.527*i,z,R.b(-.297,.295),1.166),R.pick([0xb8996b,0x6f5255,0x4e3d37]),l)
 }
}

