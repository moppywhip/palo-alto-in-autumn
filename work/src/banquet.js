// The public entrance at 140 University is on the High Street return.
// Distances measured from the middle of the University wall. Local +x
// follows University toward the train, -z toward the back of the hall.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {glass,glazing,tablet} from './display.js'
import {iron,silver,paper} from './millwork.js'
const F=.162,dark=0x442924,coffee=0x613b29,gild=0xd9aa59,stone=0xc4af8f,bone=0xe4d3b1,
 linen=0xf1e9d6,oak=0xb98a5e,sage=0x476356,bottle=0x27362c,rust=0x993928,green=0x13696a,
 gilt=0xddc493,white=0xfff9ea,mid=0x865336,toast=0xb47c4c,butter=0xffd068,bronze=0x4a392a
const cx=-100.563,cz=11.417,frame=(b,y=F)=>new Frame(b,cx,cz,pi,y)
const rz=-2.963
export const atArya=(x,z)=>x>cx-7.613&&x<cx+7.55&&z>cz+.674&&z<cz+10.342
function tapestry(){
 return pic('pomegranate-vase',170,253,(c,w,h)=>{
  let R=rng(514)
  c.fillStyle='#caa36c';c.fillRect(0,0,w,h)
  c.strokeStyle='#633121';c.lineWidth=3;c.strokeRect(4,4,w-8,h-8)
  c.fillStyle='#ecddbc';c.beginPath();c.moveTo(12,h-12);c.lineTo(12,61)
  c.bezierCurveTo(52,49,20,36,61,33);c.quadraticCurveTo(78,29,85,14)
  c.quadraticCurveTo(93,29,109,33);c.bezierCurveTo(150,36,118,49,158,61)
  c.lineTo(158,h-12);c.fill()
  for(let j=0;j<24;j++){
   let x=R.b(24,144),y=R.b(52,127)
   c.strokeStyle='#4c6443';c.lineWidth=1.3;c.beginPath();c.moveTo(85,169)
   c.quadraticCurveTo((x+85)*.5,y+24,x,y);c.stroke()
   c.fillStyle=j%3?'#526e42':'#a6522c';c.beginPath();c.ellipse(x,y,7,2.5,R()*pi,0,TAU);c.fill()
  }
  for(let j=0;j<10;j++){
   let x=R.b(37,136),y=R.b(65,131),r=R.b(5,10)
   c.fillStyle=R.pick(['#a8381e','#b65237','#822815'])
   c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
   c.fillStyle='#f0a360';c.beginPath();c.arc(x-2,y-3,1.6,0,TAU);c.fill()
  }
  c.fillStyle='#a3714f';c.fillRect(22,208,126,7)
  c.fillStyle='#2d635e';c.beginPath();c.moveTo(69,136);c.lineTo(101,136)
  c.bezierCurveTo(85,168,153,170,110,206);c.lineTo(60,206);c.bezierCurveTo(17,170,85,168,69,136);c.fill()
  c.fillStyle='#e0bf67';c.fillRect(67,136,36,3);c.fillRect(55,196,59,4)
  for(let i=-2;i<=2;i++){
   c.beginPath();c.ellipse(85+i*11,180,3,9,.1*i,0,TAU);c.fill()
  }
 })
}
function bouquet(q,w,h){
 q.box(0,0,0,w,h,.064,dark,12)
 q.front(0,0,.033,w-.03,h-.03,gild,19)
 q.front(0,0,.034,w-.066,h-.066,bone,14)
 q.front(0,0,.036,w*.795,h*.826,0xffffff,21,tapestry())
}
function chandelier(q,l,r,n,y){
 q.pole(0,0,y,.071,.129,bronze,17,.127,14)
 q.pole(0,0,y+.046,3.137-y,.014,bronze,17)
 if(l)for(let j=0;j<n;j++){
  let a=TAU*j/n,p=q.sub(r*cos(a),r*sin(a),a)
  p.pole(0,0,y-.036,.065,.061,bronze,17,.083,9)
  p.pole(0,0,y+.023,.143,.076,0xffdda3,20,.074,12)
  p.pole(0,0,y+.166,.007,.079,gild,19,.087,9)
  p.pipe([0,y,0],[-r,y+.038,0],.014,bronze,17)
  let x=r*(cos(a+TAU/n)-cos(a)),z=r*(sin(a+TAU/n)-sin(a))
  q.pipe([r*cos(a),y-.016,r*sin(a)],[r*cos(a)+x,y-.016,r*sin(a)+z],.028,gild,17)
  if(j%2)q.pipe([r*cos(a),y,r*sin(a)],[0,y+.618,0],.01,bronze,17)
 }
}
function stem(q,l){
 q.pole(0,0,.005,.007,.036,silver,19,.038,8)
 q.pole(0,0,.012,.079,.0032,linen,19,.0038,6)
 q.pole(0,0,.091,.038,.012,0xbcb9ac,19,.044,9)
 q.pole(0,0,.129,.051,.044,0x879391,19,.036,9)
 q.pole(0,0,.18,.004,.036,paper,19,.037,9)
}


const seatFabric=()=>pic('highDinner',104,116,(c,w,h)=>{
 c.fillStyle='#a67b62';c.fillRect(0,0,w,h)
 c.lineWidth=1.4;c.strokeStyle='#d8b580'
 for(let x=0;x<w+11;x+=26)for(let y=0;y<h+12;y+=29){
  c.beginPath();c.moveTo(x-13,y);c.lineTo(x,y+14);c.lineTo(x+13,y);c.lineTo(x,y-14);c.closePath();c.stroke()
  c.fillStyle=y%58===0?'#734e3d':'#6c4e41'
  for(let i=0;i<5;i++){
   let a=i*TAU/5
   c.beginPath();c.ellipse(x+4*cos(a),y+4*sin(a),4.7,2.5,a,0,TAU);c.fill()
  }
  c.fillStyle='#e8c491';c.beginPath();c.arc(x,y,2.9,0,TAU);c.fill()
 }
})
function chair(f,l,key){
 let stool=key===2,y=stool?.692:.437
 let finish=[mid,0x73443b,green][key]
 f.box(0,y-.022,0,.466,.084,.439,finish,15)
 f.box(0,y-.077,0,.441,.066,.439,coffee,12)
 for(let s of [-1,1]){
  for(let r of [-1,1]){
   f.beam([s*.207,.01,r*.185],[s*.183,y-.05,r*.159],.037,.037,dark,12)
  }
  f.beam([s*.183,y-.076,-.184],[s*.195,y+.44,-.225],.033,.04,coffee,12)
  if(stool)f.box(s*.194,.266,0,.029,.037,.337,bronze,17)
 }
 let h=stool?.326:.488
 f.box(0,y+h/2,-.213,.458,h,.074,finish,15)
 f.box(0,y+h,-.211,.468,.051,.059,finish,15)
 if(!stool&&key===0&&l===2){
  let u=f.sub(0,-.25,pi)
  u.front(0,y+h/2,.003,.425,h*.928,0xffeedf,21,seatFabric())
  f.front(0,y+h/2,-.172,.427,h*.928,0xffeedf,21,seatFabric())
 }
 if(l&&key===1){
  for(let s of [-1,1]){
   f.beam([s*.224,y,.118],[s*.223,y+.165,.115],.046,.055,finish,15)
   f.box(.224*s,y+.164,-.05,.046,.057,.366,finish,15)
  }
 }
}
function setting(q,l){
 q.pole(0,0,.003,.012,.078,linen,14,.126,13)
 if(l!==2)return
 q.pole(0,0,.015,.009,.123,white,14,.128,16)
 q.pole(0,0,.025,.006,.097,linen,14,.105,13)
 for(let s of [-1,1]){
  q.box(s*.156,.016,-.023,.014,.015,.182,silver,19)
  q.box(s*.156,.019,.064,.026,.01,.084,silver,19)
 }
 q.box(-.046,.044,.029,.134,.021,.194,0x7c5034,15)
 for(let j=0;j<3;j++)q.box(-.011,.062,.058+j*.009,.151,.004,.005,0xc09450,17)
 stem(q.sub(-.154,.143),l)
}
function votive(q){
 q.pole(0,0,0,.117,.049,0xffc952,20,.051,10)
 for(let i=0;i<6;i++){
  let h=.013+.021*i
  q.pole(0,0,h,.004,.052,gild,19,.052,10)
 }
}
function spread(q,l,n){
 const w=.736*n,h=.763,d=n>2?.977:.759
 q.box(0,h,0,w,.073,d,n===1?mid:coffee,M.MAPLE)
 q.box(0,h-.054,0,w*.967,.053,d-.061,mid,12)
 for(let i=0;i<n;i++){
  let x=.736*(i+.5-n/2)
  q.pole(x,0,0,.029,.224,bronze,17,.227,9)
  q.pole(x,0,.026,h-.079,.053,bronze,17,.067,8)
  if(!l)continue
  for(let t of [-1,1])setting(q.sub(x,-t*(d/2-.188),t===-1?pi:0,h+.036),l)
  if(i%2===0)votive(q.sub(x+.021,.032,0,h+.034))
 }
}
// Authoring the placement once keeps the chairs, collision and occupied
// seats together through every level of detail.
function service(b,table,sit){
 const f=frame(b),R=rng(4271)
 const guests=[[25,0,29,26,0,27,22,0],[30,0,32,25,0,35,21,0]]
 let v=f.sub(.927,-4.36,.009)
 table(v,8)
 for(let i=0;i<8;i++)for(let s of [-1,1]){
  sit(v.sub((i-3.5)*.736,.713*s,(s>0?pi:0)+R.b(-.102,.109)),0,guests[+(s>0)][i])
 }
 for(let j=0;j<4;j++){
  let u=f.sub(-4.028+j*3.139,-1.504,pi/2)
  table(u,1)
  for(let d of [-1,1])sit(u.sub(0,.649*d,(d===1?pi:0)+R.b(-.112,.193)),1,[[0,0],[32,36],[0,0],[22,29]][j][+(d>0)])
 }
 for(let i=0;i<9;i++){
  let x=-2.689+i*1.012
  sit(f.sub(x,-7.145,pi+R.b(-.158,.226)),2,[31,0,0,32,21,0,29,25,0][i])
 }
 table(f.sub(-5.018,-7.092,pi/2),2)
 for(let i of [-1,1])for(let d of [-1,1])sit(f.sub(-5.018+i*.649,-7.092+d*.376,i*pi/2),0,d===1?0:i===1?22:33)
}
export function banquetSeats(dine){
 service(null,()=>{},(f,key,number)=>{
  if(number)dine(key===2?f.sub(0,0,0,.244):f,number)
 })
}


function stock(p,w,l){
 let R=rng(w*19)
 p.box(0,1.037,.241,w,.133,.585,gilt,14)
 p.box(0,.554,.094,w,.858,.243,dark,12)
 p.box(0,1.812,.149,w,1.578,.156,0x34332e,16)
 p.box(0,2.65,.176,w,.18,.413,dark,12)
 for(let s of [-1,1])p.box(s*w*.5,1.295,.211,.11,2.62,.361,dark,12)
 for(let j=0;j<3;j++){
  let y=1.132+j*.443
  p.box(0,y,.266,w,.045,.304,coffee,12)
  p.box(0,y-.022,.348,w-.044,.012,.013,butter,20)
  for(let i=-w*.49+.034;i<w*.5-.083;i+=R.b(.115,.181)){
   if(l===1)continue
   let x=R.pick([bottle,bottle,dark,rust,0x39352b,0x444434,0x8c6732]),h=R.b(.274,.349),c=R.pick([linen,bone,gild,0xecddc2,rust])
   let q=p.sub(i,.34,R.b(-.162,.214),y+.022)
   q.pole(0,0,0,h*.63,.039,x,17,.041,7)
   q.pole(0,0,h*.63,h*.142,.041,x,17,.015,7)
   q.pole(0,0,h*.77,h*.234,.016,x,17,.015,6)
   q.pole(0,0,h*.939,.031,.018,bronze,17,.018,6)
   q.pole(0,0,h*.11,h*.333,.041,c,15,.042,7)
   q.front(0,h*.301,.042,.036,.012,0x8d694a)
  }
 }
}
function cantina(q,l){
 const w=9.844,x=1.305
 let back=q.sub(x,-10.229),r=q.sub(x,-8.218)
 back.front(0,1.628,.027,w,3.051,0x615142,1)
 for(let j=-1;j<=1;j++)stock(back.sub(j*3.011,0),2.826,l)
 r.box(0,.584,-.063,w,1.143,.869,dark,12)
 r.box(0,.606,.384,w-.148,.832,.025,0xf7bc55,M.GLOW)
 r.box(0,1.101,-.09,w+.103,.092,1.145,0x4b4036,M.STONE)
 r.box(0,1.152,-.092,w+.129,.037,1.153,0x584f49,17)
 for(let i=-5;i<=5;i++)r.box(.967*i,.611,.41,.073,.862,.147,coffee,12)
 r.pipe([-w*.49,.191,.627],[w*.49,.191,.627],.032,gild,19,.031,9)
 for(let j=-4;j<=4;j++)r.pipe([j*1.121,.192,.633],[j*1.121,.185,.456],.024,bronze,17)
 r.box(0,2.77,-.664,w+.031,.191,2.327,dark,12)
 r.box(0,2.819,.476,w+.104,.25,.168,stone,M.SPLITFACE)
 for(let i=-3;i<=3;i++){
  let p=r.sub(i*1.36,.011)
  p.pole(0,0,2.17,.505,.009,bronze,17,.011,6)
  p.pole(0,0,2.039,.227,.217,0x13876a,17,.026,11)
  p.pole(0,0,2.033,.019,.211,0xa5e5bd,M.GLOW,.206,11)
  if(l===2)for(let j=-1;j<=1;j++){
   let v=p.sub(j*.109,.176,0,1.174)
   stem(v,l)
   v.box(0,.006,0,.09,.008,.093,coffee,15)
  }
 }
 for(let x of [-3.573,6.127]){
  q.box(x,1.53,-8.519,.431,3.146,1.428,stone,M.SPLITFACE)
  q.box(x,1.35,-8.878,.503,2.67,.512,0xb79468,M.PEBBLE)
 }
}
function onyx(p,x,y,z,w,h,l){
 p.box(x,y,z,w,h,.068,coffee,12)
 p.front(x,y,z+.036,w-.075,h-.075,0xffdb81,20)
 if(l===2){
  for(let j=0;j<3;j++){
   const xx=x+(j-1.16)*w*.277
   p.ring(xx,y+.083*j,z+.039,w*.098,h*.308,.017,0xfaca6b,20,15,-pi*.5,pi*.5)
   p.ring(xx,y+.083*j,z+.041,w*.119,h*.325,.013,0xedb054,20,15,-pi*.5,pi*.5)
  }
 }
}
function reception(q,l){
 const a=q.sub(-5.565,-4.591,-pi/2)
 a.box(0,.526,0,1.682,1.006,.653,oak,12)
 a.box(0,1.078,0,1.745,.111,.754,linen,14)
 a.box(.123,1.156,.226,1.233,.051,.112,mid,12)
 tablet(a,0,.107,1.145,l,1)
 let e=q.sub(-6.739,-5.019)
 e.box(0,1.555,0,1.531,3.213,.378,coffee,12)
 onyx(e,.032,1.707,.182,1.202,1.234,l)
 sign(e,0,2.664,.199,1.274,.303,'ARYA',gilt,'Sans',581,4)
 let f=q.sub(-5.787,-1.294,pi)
 f.box(0,.576,0,1.859,1.144,.647,coffee,12)
 f.box(0,1.12,0,1.902,.102,.689,bronze,12)
 onyx(f,0,.594,.309,1.692,.74,l)
 f.box(0,.506,-.347,1.667,.91,.024,dark,12)
 let a2=q.sub(-5.367,-2.801)
 chandelier(a2,l,.217,6,2.311)
 for(let j=0;j<8;j++){
  let a=TAU*j/8,x=.237*cos(a),z=.237*sin(a)
  a2.pipe([x,2.561,z],[x,2.277,z],.008,bronze,17)
  a2.pipe([x,2.563,z],[0,2.811,0],.011,bronze,17)
  a2.pipe([x,2.277,z],[0,2.054,0],.009,bronze,17)
 }
}


function interior(q,l){
 const top=3.156
 q.box(0,-.076,-5.636,14.807,.152,9.662,0xd5ae85,M.MAPLE)
 // Alternating planks follow the room. The low value contrast is deliberate.
 if(l===2){
  const R=rng(650514)
  for(let i=0;i<79;i++){
   let x=i*.186-7.258,z=-10.316
   while(z<-.885){
    let len=Math.min(-.885-z,R.b(1.145,2.424))
    q.flat(x,.001,z+len/2,.184,len-.008,R.pick([0xd4ae85,0xb88e67,0xd1b597,0xc09065,0xdcb691,0xd2a172]),M.MAPLE)
    z+=len
   }
  }
 }
 q.box(0,top+.098,-5.611,14.959,.187,10.167,bone,1)
 q.box(0,1.504,-10.412,14.836,3.764,.171,stone,82)
 q.box(7.319,1.533,-5.447,.263,3.277,9.927,bone,1)
 q.box(-7.283,1.574,-7.445,.218,3.391,5.984,0x97674a,M.SPLITFACE)
 q.box(-7.282,1.496,-1.23,.312,3.253,.749,stone,M.SPLITFACE)
 for(let i=-2;i<=2;i++){
  let w=i===-2?1.194:1.244,x=i*3.505
  q.box(x,1.485,-1.073,w,3.19,.357,stone,M.SPLITFACE)
  bouquet(q.sub(x,-1.272,pi,1.935),.606,.849)
 }
 for(let x of [-7.091,7.103]){
  q.box(x,.089,-5.773,.101,.179,9.398,coffee,12)
  q.box(x,2.962,-5.747,.274,.187,9.304,dark,12)
 }
 for(let x of [-4.244,.56,5.711]){
  q.box(x,2.983,-5.818,.204,.221,9.26,coffee,M.PLANK)
  for(let z of [-1.733,-3.219,-5.771,-9.016])q.pole(x+.413,z,3.132,.031,.066,0xffe9bf,M.GLOW,.068,8)
 }
 for(let z of [-1.066,-3.018,-6.228,-9.841])q.box(0,2.938,z,14.226,.196,.219,coffee,M.PLANK)
 for(let x of [-.675,2.699])chandelier(q.sub(x,-4.368),l,.524,8,2.107)
 if(!l)return
 let end=q.sub(7.156,-4.048,pi/2)
 for(let x of [-1.11,1.11]){
  const h=end.sub(x,0)
  h.box(0,1.261,.163,1.115,2.554,.45,dark,12)
  stock(h.sub(0,.245),.894,l)
 }
 end.box(0,1.177,.28,1.172,2.31,.406,0x6c4937,12)
 for(let x of [-.358,-.182,0,.182,.358])end.box(x,1.561,.504,.037,1.511,.023,mid,12)
 end.box(0,.868,.386,1.243,.172,.592,stone,14)
 bouquet(end.sub(4.021,.031,0,1.832),1.453,1.022)
 // Timber doors lead to the private room. Close the corridor behind
 // the four-top, and take the bar and bookcase flush to the end wall.
 const v=q.sub(-5.312,-8.138)
 v.box(0,1.533,-1.091,3.736,3.156,2.18,coffee,12)
 v.box(0,2.621,.082,3.773,.401,.356,dark,12)
 for(let s of [-1,1]){
  let x=s*.545
  v.box(x,1.32,.023,1.063,2.383,.128,mid,12)
  v.front(x,1.619,.091,.824,1.419,0x374038,16)
  v.box(x,.478,.081,.838,.599,.048,coffee,12)
  v.pole(s*.132,.176,.944,.479,.023,gild,19)
  for(let y of [.955,1.396])v.pipe([s*.132,y,.102],[s*.132,y,.189],.027,gild,19)
  for(let i=-3;i<=3;i++)v.box(x+i*.122,1.624,.103,.021,1.484,.031,mid,12)
  v.box(s*1.393,1.224,.094,.478,2.506,.421,stone,82)
  bouquet(v.sub(s*1.393,.323,0,1.68),.442,.677)
 }
 v.box(-1.586,1.567,1.092,.512,3.014,2.113,0x937849,M.SPLITFACE)
 q.box(6.69,.6,-9.149,1.034,1.177,2.312,coffee,12)
 q.box(6.688,1.18,-9.151,1.154,.097,2.386,stone,14)
 q.box(6.694,.666,-1.721,.611,1.242,1.296,dark,12)
 q.box(6.693,1.337,-1.721,.631,.082,1.308,oak,12)
 votive(q.sub(6.706,-1.88,0,1.387))
 cantina(q,l)
 reception(q,l)
 service(q.b,(p,n)=>spread(p,l,n),(p,k)=>chair(p,l,k))
}
export function aryaDoors(q,w,l,side){
 let d=side?1.032:.669,z=-d
 q.box(0,.074,-d*.5,w,.145,d+.139,0xab7260,M.BRICKWALK)
 q.box(0,2.969,-d*.5,w+.053,.288,d+.177,dark,12)
 const wood=0xeee6d8
 if(!side){
  glazing(q,0,w,.166,2.941,2,wood,l,z,2.489,.092,.718)
  q.box(0,.297,z,w,.255,.083,wood,12)
  q.box(0,.329,z+.049,w-.133,.131,.035,0xc9c5ba,12)
  q.box(0,2.929,z-.031,w+.07,.348,.483,coffee,12)
  q.box(0,.201,z-.237,w+.081,.133,.511,coffee,12)
  // Interior edges and shutter hardware, leaving the view through.
  for(let s of [-1,1]){
   q.box(s*(w*.5-.023),1.532,-.917,.097,2.945,.678,coffee,12)
   q.box(s*.086,1.197,z+.11,.039,.264,.046,gild,19)
   q.pole(s*.085,z+.148,1.062,.361,.012,silver,M.CHROME)
   if(l===2){
    for(let y of [.743,1.544,2.316])q.box(s*(w/2-.022),y,z+.069,.046,.158,.044,bronze,17)
   }
  }
 }else{
  glazing(q,0,w,2.392,2.943,4,wood,l,z,0,.074,.584)
  const opening=1.864,sw=(w-opening)/2
  for(let s of [-1,1]){
   const x=s*(opening+sw)/2
   glazing(q,x,sw,.151,2.393,1,wood,l,z,0,.051,.615)
   q.box(x,.385,z,sw,.532,.123,wood,12)
   const a=q.sub(s*opening*.25,z),start=a.b.vi
   glazing(a,0,opening*.5-.017,.169,2.348,1,wood,l,0,0,.065,.405)
   a.box(0,.368,0,opening*.5-.02,.407,.11,wood,12)
   a.box(0,.391,.051,opening*.5-.165,.202,.033,0xb4926a,14)
   let hx=-s*.341
   a.box(hx,1.154,.029,.094,.381,.065,gild,19)
   a.pole(hx,.144,1.041,.304,.021,bronze,17)
   for(let y of [1.051,1.331])a.pipe([hx,y,.051],[hx,y,.141],.021,bronze,17)
   const h=q.sub(s*.932,z)
   for(let j=start;j<q.b.vi;j++){
    q.b.v[j*5+3]=-s*(4096+h.x);q.b.v[j*5+4]=4096+h.z
   }
  }
  q.box(0,.161,z,opening,.036,.238,0xb79149,17)
  sign(q,0,2.653,z+.058,.386,.163,'140',paper,'Serif',626,5)
 }
 for(let s of [-1,1])q.pole(w*s*.256,-.341,2.82,.022,.077,0xffedcf,M.GLOW,.081,9)
}
export function banquet(b,l){interior(frame(b),l)}


export function banquetWalls(g){
 const q=frame(null)
 g.rect(q,0,-.741,15.052,.259,.061)
 for(let i=-2;i<=2;i++)g.rect(q,i*3.505,-.653,1.241,1.331,.096)
 g.rect(q,7.353,-5.839,.449,9.989,.089)
 g.rect(q,6.799,-4.047,.912,3.412,.111)
 g.rect(q,-7.387,-1.041,.491,1.463,.091)
 g.rect(q,-7.387,-7.354,.491,6.985,.091)
 g.rect(q,-6.679,-1.521,1.932,.917,.052)
 g.rect(q,-6.584,-4.661,1.991,1.506,.036)
 g.rect(q,-5.841,-1.275,2.032,.755,.036)
 g.rect(q,-5.617,-4.611,.873,1.744,.036)
 g.rect(q,-6.74,-5.054,1.666,.474,.051)
 g.rect(q,1.303,-9.286,10.04,3.376,.076)
 // Open doors swing toward the jambs. Reserve the thickness of
 // each handle as well as the panel so neither clips the player's coat.
 for(let s of [-1,1])g.rect(q,-6.133,rz+s*.932,.938,.306,.04)
 g.rect(q,6.669,-1.72,.692,1.33,.03)
 g.rect(q,6.701,-9.142,1.116,2.391,.049)
 g.rect(q,-5.266,-9.155,3.856,2.375,.052)
 g.rect(q,-6.891,-7.122,.649,2.236,.051)
 g.rect(q,0,-10.423,15.037,.344,.084)
 service(null,(p,n)=>g.rect(p,0,0,n*.736,n===1?.744:.983,.012),(p,k)=>g.rect(p,0,0,.519,.554,.017))
}

