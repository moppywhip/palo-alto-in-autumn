// The long counter on the east wall. All dimensions here are relative
// to the bar, with positive X towards University and Z towards the stools.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {pic,sign,textFit} from './atlas.js'
import {lathe} from './tableware.js'

const graphite=0x222327,black=0x17161a,steel=0xa6a59c,nickel=0x76756e,brass=0xb4945e
const glass=0x2e5300
const ink=0x352925,ivory=0xf5edd6,cypress=0x293c24


// Several distinctive paper cuts share the same printed sheet as the
// menu. The rows curve with the bottle so the printing stays continuous
// around the shoulders even in the close-up camera.
const cards=[
 ['PINOT NOIR','#eadbc5','#432c26','#8d2f2b'],['CHARDONNAY','#f2e8d6','#422f1e','#a3803c'],
 ['ROSÉ','#f1d7bd','#571f25','#c74e36'],['CABERNET','#242322','#ede4c9','#bb9952'],
 ['SAUVIGNON BLANC','#eeeee3','#394234','#718371'],['SYRAH','#741c20','#f2e0ba','#c59c54'],
 ['BOURBON','#f5e4cd','#392522','#8e2a1e'],['DRY GIN','#f4f1db','#364656','#7c916d'],
 ['APERITIVO','#a92124','#f8eacf','#e2b867'],['VERMOUTH','#f1e4cd','#363633','#934234'],
 ['RYE','#302a25','#fbeccc','#b78341'],['BITTERS','#efa345','#411f19','#973127']
]
function engraving(k){
 const [title,bg,ink,foil]=cards[k]
 return pic('271 paper '+k,128,122,(g,w,h)=>{
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  g.strokeStyle=foil;g.lineWidth=2
  if(k%3)g.strokeRect(6,6,116,110)
  else for(let y of [5,112]){
   g.fillStyle=foil;g.fillRect(0,y,w,4)
  }
  g.strokeStyle=ink;g.lineWidth=1.2
  g.save();g.translate(64,k%2?74:43)
  if(k%4===1){
   for(let j=0;j<7;j++){
    g.rotate(.89759)
    g.beginPath();g.ellipse(0,-13,5,12,0,0,TAU);g.stroke()
   }
   g.beginPath();g.arc(0,0,7,0,TAU);g.fillStyle=foil;g.fill()
  }else if(k%4===2){
   g.lineWidth=2
   for(let s of [-1,1]){
    g.beginPath();g.moveTo(0,23);g.quadraticCurveTo(s*24,11,s*20,-21);g.stroke()
    for(let i=0;i<6;i++){
     let x=s*(9+1.83*i)
     g.beginPath();g.ellipse(x,12-6*i,1.9,5,s*(i%2?.631:-.845),0,TAU)
     g.fillStyle=i%2?foil:ink;g.fill()
    }
   }
   g.fillStyle=foil;g.fillRect(-3,-13,6,23)
  }else if(k%4===0){
   g.fillStyle=foil
   g.beginPath();g.arc(12,-11,9,0,TAU);g.fill()
   for(let j=0;j<5;j++){
    g.beginPath();g.moveTo(-41,j*5+3);g.lineTo(-12,-19+j*6)
    g.lineTo(6,2+j*5);g.lineTo(21,-6+j*5);g.lineTo(41,j*5+3);g.stroke()
   }
  }else{
   g.fillStyle=foil
   for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){
    g.beginPath();g.arc((j-1.5+i/2)*9,-8+i*8,4.2,0,TAU);g.fill()
   }
   g.beginPath();g.ellipse(5,-16,3,8,.72,0,TAU);g.fill()
  }
  g.restore()
  textFit(g,title,64,k%2?28:82,102,19,k%3?'Serif':'Narrow',700,ink,2.2)
  for(let i=0;i<2;i++){
   g.fillStyle=i?foil:ink
   g.fillRect(37+i*10,98+i*5,54-i*20,2)
  }
 })
}
export function wrapPaper(f,r,y,h,style,n){
 const [u,v,X,Y]=engraving(style)
 const half=n/4,d=TAU/n
 for(let i=-half;i<half;i++){
  const point=(a,t)=>f.p((r+.0011)*sin(a*d),t,(r+.0011)*cos(a*d))
  const col=k=>u+(X-u)*(k+half)/(2*half)
  f.b.quad(point(i,y),point(i+1,y),point(i+1,y+h),point(i,y+h),
    0xfffdf9,M.SIGN,null,[col(i),v,col(i+1),Y])
 }
}

function vintage(q,l,R,j){
 const height=R.b(.275,.309),r=R.b(.036,.042),foil=R.pick([0x892f27,brass,black,0x66452f])
 const n=l===2?12:8
 // The shoulders under the manifold are lit from the top of each case.
 lathe(q,[[.001,0],[r-.003,0],[r,.009],[r,.177],[r*.94,.189],[.016,.224],[.015,height]],
   R.pick([0x222525,0x35261f,cypress,0x20291d]),M.GLAZE,n)
 q.pole(0,0,height-.044,.046,.016,foil,M.METAL,.016,n)
 if(l===2){
  wrapPaper(q,r,.049,.092+(j%3)*.008,Math.abs(j)%6,n)
  q.pole(0,0,height-.043,.004,.0166,brass,M.CHROME,.0166,n,false)
  q.pole(0,0,height-.01,.003,.0166,brass,M.CHROME,.0166,n,false)
 }else lathe(q,[[r+.001,.057],[r+.001,.151]],j%7?paper:ink,M.MATTE,n)
 return height
}
function chiller(f,l,R){
 // Glass doors below the wine machines. The shallow strip at their
 // tops is visible above the stone as the player walks down the aisle.
 f.box(0,.442,-.962,9.698,.743,.009,black,M.METAL)
 for(let j=0;j<15;j++){
  let x=(j-7)*.646,p=f.sub(x,-.855)
  if(x>-.68||x< -3.99){
   p.box(0,.433,-.052,.632,.741,.121,graphite,M.METAL)
   p.box(0,.721,.018,.42,.086,.021,black,M.METAL)
   p.box(0,.758,.032,.426,.026,.041,iron,M.METAL)
   p.front(-.218,.626,.011,.102,.027,steel,M.METAL)
   if(j%3===0&&l===2)for(let k=0;k<7;k++)p.front(0,.112+k*.024,.011,.521,.01,black,M.MATTE)
   continue
  }
  for(let s of [-1,1]){
   p.box(.31*s,.435,-.024,.022,.745,.089,iron,M.METAL)
   p.box(0,.428+.347*s,-.031,.596,.044,.096,graphite,M.METAL)
  }
  p.box(0,.424,-.046,.61,.018,.098,nickel,M.METAL)
  p.box(.241,.582,.026,.019,.269,.044,silver,M.CHROME)
  p.front(0,.426,.013,.6,.652,0x425e00,78)
  p.box(0,.782,-.044,.53,.006,.039,0xffedc3,M.GLOW)
  for(let k=0;k<6;k++){
   const at=(k-2.5)*.096
   if(x< -2.14){
    if(k!==0||j%2)vintage(p.sub(at,-.048,0,.439),l,R,j+k)
   }else{
    const c=k%3?0x568453:0xcfa63c
    for(let y of [.438,.598]){
     p.pole(at,-.049,y,.157,.033,k%4===0?paper:c,M.METAL,.034,9)
     p.pole(at,-.049,y+.15,.006,.035,steel,M.CHROME,.034,9)
     p.front(at,y+.094,-.014,.036,.026,ivory,M.MATTE)
    }
   }
   if(l===2&&k!==2)vintage(p.sub(at,-.057,0,.109),1,R,k)
  }
 }
}

function dispenser(p,l,R,j){
 // Brushed stainless trim over black enamel, with four individually
 // metered valves behind the glass and a row of blue status windows.
 p.box(0,.25,.052,.622,.49,.105,graphite,M.METAL)
 p.box(0,.256,.115,.584,.411,.018,black,M.METAL)
 for(let d of [-1,1])p.box(d*.302,.25,.196,.019,.472,.367,steel,M.METAL)
 p.box(0,.039,.209,.594,.068,.393,silver,M.METAL)
 p.box(0,.433,.223,.591,.094,.328,graphite,M.METAL)
 p.box(0,.476,.226,.598,.026,.367,nickel,M.CHROME)
 p.box(0,.385,.306,.588,.011,.118,0xf6dfae,M.GLOW)
 p.box(0,.076,.261,.599,.009,.28,steel,M.CHROME)
 p.front(0,.237,.373,.577,.314,glass,78)
 p.front(0,.386,.389,.594,.009,silver,M.METAL)
 if(l===2)for(let k=0;k<23;k++){
  p.front((k-11)*.021,.031,.407,.007,.029,iron,M.MATTE)
 }
 for(let k=0;k<4;k++){
  const x=(k-1.5)*.133
  const h=vintage(p.sub(x,.27,0,.081),l,R,k+j*4)
  const y=.081+h-.009
  p.pole(x,.27,y,.391-y,.021,nickel,M.METAL,.022,8)
  p.box(x,.434,.39,.109,.046,.011,0x334867,M.METAL)
  p.front(x,.435,.397,.083,.033,0x417ca1,M.GLOW)
  p.pipe([x,.391,.407],[x,.358,.433],.009,steel,M.CHROME)
  if(l===2){
   p.front(x,.439,.398,.047,.004,0xc2e6fa,M.GLOW)
   p.front(x,.43,.398,.065,.003,0xc2e6fa,M.MATTE)
   for(let i=-1;i<=1;i++)p.disk(x+i*.028,.406,.399,.005,.005,silver,M.METAL,8)
  }
 }
}


function tower(p,l){
 // Two stainless legs and a low bridge over the drainboard. Most of
 // the taps sit below the bottom shelf. The handles project above it.
 for(let d of [-1,1]){
  p.pole(.379*d,0,0,.291,.041,silver,M.CHROME,.039,14)
  p.pole(.379*d,0,.004,.018,.06,steel,M.CHROME,.063,14)
  p.pipe([d*.434,.295,0],[d*.472,.295,0],.061,nickel,M.CHROME,.054,13)
 }
 p.pipe([-.448,.295,0],[.448,.295,0],.056,silver,M.CHROME,.056,16)
 p.box(0,.011,.121,.946,.021,.143,iron,M.METAL)
 for(let i=0;i<7;i++){
  const x=(i-3)*.121
  const q=p.sub(x,.113,0,.306)
  q.pipe([0,0,-.101],[0,0,.034],.025,steel,M.CHROME,.021,10)
  q.pole(0,.018,-.022,.076,.021,silver,M.CHROME,.018,9)
  q.pipe([0,-.012,.019],[0,-.052,.047],.014,silver,M.CHROME,.01,7)
  if(l!==2)continue
  q.pole(0,.019,.053,.019,.023,bronze,M.CHROME,.018,9)
  if(i===0||i===1){
   q.pole(0,.018,.072,.165,.016,black,M.GLAZE,.023,10)
   q.ball(0,.242,.018,.025,brass,M.CHROME,.023,.021,10)
   if(i===1){
    q.disk(0,.265,.04,.041,.041,0xc7a946,M.METAL,15)
    q.disk(0,.265,.042,.03,.03,graphite,M.MATTE,15)
    q.disk(-.007,.271,.044,.01,.014,0xe1bb5e,M.METAL,9)
   }
  }else if(i===2){
   q.pole(0,.019,.071,.119,.011,0xad6429,M.MAPLE,.021,9)
   q.box(0,.204,.016,.082,.097,.044,0xe1ae76,M.MAPLE)
   q.disk(0,.19,.041,.034,.031,0x935224,M.MATTE,12)
   q.front(0,.186,.042,.051,.014,paper,M.MATTE)
   sign(q,0,.234,.043,.077,.018,'ALLAGASH',ink,'Narrow',700,1)
   sign(q,0,.185,.044,.046,.013,'WHITE',ink,'Sans',721)
  }else if(i===3){
   q.pole(0,.019,.07,.174,.03,0x972023,M.GLAZE,.026,11)
   q.pole(0,.019,.242,.011,.031,0xc6a75b,M.CHROME,.028,10)
   q.pole(0,.019,.253,.016,.027,0xbb3130,M.GLAZE,.019,10)
   for(let k=0;k<6;k++)q.front(.004,.11+k*.018,.049,k%2?.013:.022,.006,ivory,M.MATTE)
  }else if(i===4){
   q.box(0,.14,.019,.042,.147,.042,0xa96740,M.MAPLE)
   q.disk(0,.203,.042,.04,.042,bronze,M.METAL)
   q.disk(0,.203,.044,.034,.036,ivory,M.MATTE)
   q.disk(0,.211,.046,.018,.012,ink,M.MATTE)
  }else if(i===5){
   lathe(q.sub(0,.019),[[.024,.07],[.029,.083],[.015,.122],[.023,.176],[.034,.188],[.018,.205],[.003,.207]],paper,M.GLAZE,11)
   q.disk(0,.154,.043,.012,.024,0x41635e,M.MATTE)
  }else{
   q.pole(0,.019,.061,.154,.019,ivory,M.GLAZE,.029,10)
   q.box(0,.232,.015,.076,.087,.041,0x844640,M.MATTE)
   q.front(0,.232,.037,.062,.077,paper,M.MATTE)
   sign(q,0,.243,.04,.061,.031,'LOCAL',ink,'Narrow',708,1)
   sign(q,0,.214,.04,.055,.018,'271',ink,'Serif',708,1)
  }
 }
 if(l===2)for(let k=-17;k<=17;k++)p.flat(k*.026,.023,.123,.011,.108,steel,M.METAL)
}

function cups(q,l){
 for(let i=-1;i<=1;i++){
  const p=q.sub(i*.083,0,.11*i)
  for(let k=0;k<3;k++)p.pole(0,0,k*.041,.087,.028,paper,M.GLAZE,.038,10)
 }
 // Inverted tumblers on a wire drying rack, then four upturned stems.
 if(l===2){
  q.box(.409,.009,.021,.483,.019,.257,steel,M.METAL)
  for(let k=-1;k<=1;k++)for(let j=0;j<5;j++){
   const t=q.sub(.233+.087*j,.021+k*.085,0,.019)
   lathe(t,[[.038,0],[.033,.087],[.027,.093],[.002,.094]],glass,78,11)
   t.pole(0,0,.087,.006,.034,silver,M.CHROME,.034,10,false)
  }
  for(let k=-1;k<=1;k++)for(let d of [-1,1]){
   const t=q.sub(.792+k*.078,.067*d)
   lathe(t,[[.037,0],[.041,.049],[.025,.076],[.005,.089],[.004,.133],[.029,.138],[.002,.144]],glass,78,10)
  }
 }
}

export function cellar(f,l){
 const R=rng(27751)
 // Dark liner under the oak cases. Reflected glass comes from the
 // doors and liquor shelves instead of the blank wall behind the taps.
 f.box(-.493,1.13,-1.301,8.135,.489,.041,black,M.MATTE)
 if(!l)return
 chiller(f,l,R)
 for(let j=-1;j<=1;j++)dispenser(f.sub(-2.613+j*.63,-1.26,0,.886),l,R,j+1)
 // Two bottle rails in front of the left-hand pier, beside the register.
 const rack=f.sub(-1.238,-1.125,0,.886)
 rack.box(0,.074,-.031,.811,.148,.203,0x603827,M.MAPLE)
 rack.box(0,.029,.18,.811,.055,.106,0x653624,M.MAPLE)
 for(let j=0;j<8;j++){
  vintage(rack.sub((j-3.5)*.096,-.03,0,.15),l,R,2*j)
  if(j!==4)vintage(rack.sub((j-3.5)*.096,.172,0,.058),l,R,j+3)
 }
 rack.box(0,.089,.235,.817,.041,.012,bronze,M.METAL)
 cups(f.sub(.003,-1.087,0,.887),l)
 tower(f.sub(2.347,-.991,0,.887),l)
}


// The guests' side of the rail. The throat and rolled rim of the glass
// read against the black stone, with the metal clamp on the far side.
function jar(q,l,R,index){
 lathe(q,[[.001,.001],[.049,.001],[.053,.009],[.053,.088],[.045,.099],[.045,.119],
  [.049,.118],[.049,.124],[.043,.124],[.043,.106]],glass,78,l===2?15:9)
 const cherry=index===0,olive=index===1
 if(index<2){
  const juice=cherry?0x350f1b:0x867131
  q.pole(0,0,.006,.048,.05,juice,M.GLAZE,.05,11)
  q.pole(0,0,.093,.005,.052,nickel,M.CHROME,.052,14,false)
  const a=q.sub(0,-.046,.061,.135)
  a.pipe([0,-.018,-.013],[0,.024,.048],.049,glass,78,.05,14,false)
  a.pipe([0,.024,.048],[0,.028,.054],.051,steel,M.CHROME,.051,15,false)
  a.pipe([0,.028,.054],[0,.03,.056],.044,glass,78,.044,15)
  if(l===2){
   for(let d of [-1,1]){
    a.pipe([.03*d,-.038,0],[.046*d,-.001,.026],.0024,silver,M.CHROME)
    q.pipe([.016*d,.098,.05],[.011*d,.078,.056],.0024,silver,M.CHROME)
   }
   q.pipe([-.011,.078,.056],[.011,.078,.056],.0024,silver,M.CHROME)
  }
 }
 const count=cherry||olive?13:8
 for(let j=0;j<count;j++){
  const a=j*2.392+index
  const y=index<2?.048+.0041*j:.009+j*.0128
  const p=q.sub(.023*cos(a),.022*sin(a),a/2+index*.497,y)
  if(cherry||olive){
   p.ball(0,0,0,.015,tint(cherry?0x550e19:0x797036,R.b(.73,1.18)),M.GLAZE,.017,.014,7)
   if(olive)p.ball(.003,.013,.003,.006,0xba3923,M.MATTE,.004,.005,5)
  }else{
   const orange=index===2
   const peel=orange?0xf0bf22:0x8db643,pulp=orange?0xffde80:0xc1df84
   // Citrus half wheel. The rind continues around the curved edge.
   const r=.027
   const angle=.62+sin(j*3.6+index)*.573,u=sin(angle),v=cos(angle)
   const tip=(x,y,z)=>[x,y*v-z*u,z*v+y*u]
   let A=tip(r,0,.008),B=tip(r,0,-.008)
   for(let i=1;i<=7;i++){
    const v=i*pi/7,dx=r*cos(v),dy=r*sin(v)
    const C=tip(dx,dy,.008),D=tip(dx,dy,-.008)
    p.b.quad(p.p(...C),p.p(...D),p.p(...B),p.p(...A),peel,M.GLAZE)
    p.b.tri(p.p(...A),p.p(...C),p.p(...tip(.001,.001,.008)),pulp,M.MATTE)
    p.b.tri(p.p(...D),p.p(...B),p.p(...tip(.001,.001,-.008)),pulp,M.MATTE)
    if(l===2&&i%2)p.pipe(tip(0,0,.008),C,.0012,ivory,M.MATTE,.0008,4)
    A=C;B=D
   }
   p.b.quad(p.p(...tip(-r,0,-.008)),p.p(...tip(-r,0,.008)),p.p(...tip(r,0,.008)),p.p(...tip(r,0,-.008)),pulp,M.MATTE)
  }
 }
}
function straws(q,l,R){
 lathe(q,[[.004,.001],[.034,.001],[.045,.139],[.048,.14],[.048,.145],[.044,.145],[.042,.086]],graphite,M.METAL,12)
 q.pole(0,0,.113,.009,.045,iron,M.METAL,.045,11,false)
 for(let i=0;i<(l===2?23:11);i++){
  const a=i*2.4,r=.038*Math.sqrt(i/23),h=R.b(.189,.234)
  q.pipe([r*cos(a),.086,r*sin(a)],[r*1.27*cos(a),h,r*1.27*sin(a)],.0031,
   i%4?black:0x333339,M.MATTE,.0031,5)
 }
}
function tray(p,l,R){
 p.box(0,.009,0,.261,.014,.138,ivory,M.GLAZE)
 for(let d of [-1,1]){
  p.box(0,.019,d*.066,.256,.016,.008,ivory,M.GLAZE)
  p.box(d*.13,.02,0,.008,.017,.136,ivory,M.GLAZE)
 }
 for(let k=0;k<3;k++)p.ball((k-1)*.081,.056,.009*(k%2),.041,[0xe48922,0x94b43e,0x66a139][k],M.MATTE,.041,.04,10)
 p.ball(.037,.11,0,.037,0xe2c13a,M.MATTE,.034,.036,9)
 const q=p.sub(.231,0,.062)
 for(let d of [-1,1]){
  const t=q.sub(0,.046*d)
  lathe(t,[[.002,0],[.029,0],[.041,.107],[.043,.144],[.042,.15],[.039,.15],[.037,.106]],steel,M.CHROME,12)
 }
 q.pipe([0,.101,.022],[.052,.263,.046],.019,cypress,M.MATTE,.021,9)
 if(l===2)for(let i=0;i<8;i++){
  const a=TAU*i/8,r=R.b(.033,.056),h=R.b(.19,.289)
  const p=q.sub(0,-.047,a)
  p.pipe([0,.116,.001],[r,h,0],.003,0x50582f,M.MATTE,.002,5)
  for(let j=0;j<6;j++){
   const y=h-.011*j
   p.pipe([r*.733,y,.001],[r+.007,y+.016,j%2?.015:-.016],.005,0x577634,M.MATTE,.001,5)
  }
 }
}
function citrusTree(q,l,R){
 q.pole(0,0,0,.513,.009,iron,M.CHROME,.009,9)
 q.ball(0,.526,0,.019,bronze,M.CHROME,.024,.019,9)
 for(let j=0;j<3;j++){
  const y=.031+.158*j,r=.154-.021*j
  q.pole(0,0,y,.008,r*.779,iron,M.METAL,r*.823,14)
  for(let a of [0,.052,.067]){
   lathe(q,[[r*(.82+a*2.5),y+a],[r*(.82+a*2.5),y+a+.006]],nickel,M.CHROME,l===2?21:10)
  }
  for(let k=0;k<12;k++){
   const p=q.sub(0,0,TAU*k/12)
   p.pipe([r*.765,y,0],[r,y+.071,0],.003,iron,M.METAL,.002,5)
  }
  for(let k=0;k<9-j*2;k++){
   let a=TAU*k/(9-j*2),h=.61*r
   q.ball(cos(a)*h,y+.047,sin(a)*h,.036,tint([0xe2bc2c,0x96b444,0xe89531][j],R.b(.84,1.13)),M.MATTE,.038,.036,8)
  }
  q.ball(.014,y+.081,0,.039,j===1?0x789b44:0xf3ac33,M.MATTE,.038,.038,9)
 }
}

export function garnish(f,l){
 const R=rng(71862)
 for(let k=0;k<4;k++)jar(f.sub(-1.17-k*.121,.094,0,1.098),l,R,k)
 for(let k=0;k<2;k++)straws(f.sub(-1.878,.069+.116*k,0,1.098),l,R)
 tray(f.sub(-2.562,.112,-.012,1.098),l,R)
 citrusTree(f.sub(-3.947,.159,0,1.098),l,R)
 for(let x of [-3.465,-3.318,2.697,2.84,2.982]){
  const p=f.sub(x,.103,R.b(-.25,.294),1.098)
  lathe(p,[[.001,0],[.059,0],[.066,.013],[.064,.179],[.055,.213],[.029,.244],[.026,.303],
   [.032,.325],[.029,.333],[.026,.323],[.023,.283]],glass,78,l===2?15:9)
  p.pole(0,0,.011,.169,.061,0x457d00,78,.063,l===2?14:8)
  p.pole(0,0,.317,.008,.031,silver,M.CHROME,.032,12,false)
 }
 for(let j=0;j<4;j++){
  const u=f.sub(3.366+.108*j,.113,.145*cos(2.3*j),1.098)
  const tone=[0x93411b,0x54151d,0xad6820,0x643323][j]
  const neck=.154+.008*(j%2)
  lathe(u,[[.002,.001],[.038,.001],[.043,.009],[.043,.073],[.04,.085],
   [.023,.109],[.014,.117],[.014,neck],[.016,neck+.004]],tone,M.GLAZE,l===2?16:9)
  u.pole(0,0,neck,.014,.015,nickel,M.METAL,.011,12,false)
  u.pole(0,0,.023,.047,.0435,paper,M.FABRIC,.0435,16,false)
  if(l===2){
   wrapPaper(u,.0435,.022,.049,11,16)
   const metal=j%2?bronze:silver
   u.pole(0,0,neck+.014,.011,.009,metal,M.CHROME,.006,8)
   u.pipe([0,neck+.025,0],[.004,neck+.037,.012],.006,metal,M.CHROME,.004,8)
   u.pole(0,0,.133,.013,.0145,metal,M.METAL,.0145,10,false)
   u.pole(0,0,.073,.002,.0436,metal,M.METAL,.0436,12,false)
   u.pole(0,0,.016,.002,.0436,metal,M.METAL,.0436,12,false)
  }
 }
}
