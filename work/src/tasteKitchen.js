// The view at the far end of 423 ends in the open kitchen.
// The left wall in dry-stacked stone, right-hand bar, wine rack and
// the row of hood panels are visible right from the street.
import {M,pi,tint,rng,cos,sin} from './palette.js'
import {tablet} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {redLamp} from './tasteFront.js'
import {counter,half} from './university423Plan.js'

const silver=0xb8b5a7,bronze=0x835025,stone=0xaa8d66,teal=0x243737
const black=0x221b19,dark=0x3f2014,cedar=0x6e3e22,cream=0xfff6df
const metal=M.METAL,wood=M.PLANK,chrome=M.CHROME,clay=M.GLAZE
const swing=-1.295

function stoneWall(q,l,w){
 q.box(0,1.471,-.061,w,2.968,.122,stone,M.SPLITFACE,13)
 if(!l)return
 const r=rng(134221)
 for(let h=.007;h<2.905;){
  const t=Math.min(r.b(.059,.152),2.95-h)
  let x=-w/2
  while(x<w/2-.004){
   let W=Math.min(w/2-x,r.b(.126,.501))
   if(x+W>w/2-.068)W=w/2-x
   const d=r.b(.011,.048)
   q.box(x+W/2,h+t/2,d/2,W-.003,t-.003,d,tint(0xc1a782,r.b(.82,1.15)),M.TRAVERTINE,l===2?61:1)
   x+=W
  }
  h+=t
 }
}
function scroll(){
 return pic('423 hanging',324,174,(g,w,h)=>{
  g.fillStyle='#e6d3aa';g.fillRect(0,0,w,h)
  const r=rng(8964)
  // A small ink landscape on a silk field.
  for(let j=0;j<5;j++){
   let x=0
   g.fillStyle=['#cec09c','#b8a686','#968566','#726556','#595043'][j]
   g.beginPath();g.moveTo(0,158)
   for(let k=0;k<102;k++){
    const y=57+19*j+sin(j+k*.116)*26+cos(j*5+k*.394)*7+r.b(-3,4)
    g.lineTo(x,y)
    if(j>1&&k%8===3){
     for(let i=0;i<3;i++){
      const H=r.b(11,21),u=x+r.b(-3,3)
      g.lineTo(u,y-4);g.lineTo(u+2,y-H);g.lineTo(u+4,y)
     }
    }
    x+=w/99
   }
   g.lineTo(w,167);g.closePath();g.fill()
  }
  g.fillStyle='#b12915';g.fillRect(23,117,18,19)
  textFit(g,'居',32,126,15,14,'Heiti TC',520,'#ddb797')
 })
}
function passThrough(f,l){
 const g=f.sub(0,-17.483),t=g.sub(swing,0)
 stoneWall(g.sub(-2.668,0),l,1.881)
 stoneWall(f.sub(half,-16.761,pi/2),l,2.511)
 t.box(0,1.459,-.08,.989,2.962,.103,0x503e31,wood)
 t.box(0,1.114,-.017,.837,2.244,.042,0x826f5f,metal)
 t.box(.194,1.602,.019,.285,.416,.054,silver,metal)
 t.front(.194,1.602,.048,.249,.381,0x333635,M.GLASS)
 t.box(-.276,.961,.017,.076,.283,.022,silver,chrome)
 t.box(0,.174,.019,.782,.301,.021,0x988e7f,metal)
 if(!l)return
 const p=g.sub(-2.751,.078,0,1.982)
 p.box(0,0,0,.938,.537,.041,cedar,wood)
 p.box(0,0,.026,.864,.473,.011,0xd6b280,M.FABRIC)
 sign(p,0,.002,.032,.809,.409,scroll())
 redLamp(f.sub(3.184,-15.926,pi/2,2.301),l)
 redLamp(f.sub(3.177,-16.386,pi/2,2.253),l)
 for(let j=-2;j<=2;j++){
  const d=j===0?17.883:16.234
  f.pole(j*1.295,-d,2.911,.043,.108,0x6c5241,metal,.121,9)
  f.pole(j*1.295,-d,2.907,.008,.081,cream,M.GLOW,.078,9)
 }
}
function hood(f,l){
 const p=f.sub(1.039,-18.901)
 p.box(0,.502,.123,3.783,.971,.62,silver,metal)
 p.box(0,1.558,-.092,3.879,1.347,.068,0x8a8982,M.TRAVERTINE)
 p.box(0,2.614,.065,3.938,.699,1.067,0x777772,metal)
 p.box(0,2.169,.057,3.964,.177,1.117,silver,chrome)
 if(!l)return
 const brands=[0xc3c4be,0xb3b1a5,0x9d9f98,0x8a877c,0xb8b4ab,0x88857a]
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.647,q=p.sub(x,.636)
  q.box(0,2.596,-.039,.641,.678,.082,brands[j],metal,13)
  q.box(.003,2.605,.003,.636,.664,.006,tint(brands[j],1.07),chrome,1)
  q.box(0,1.595,-.693,.64,1.172,.021,brands[(j+4)%6],metal,1)
  q.box(0,1.851,-.667,.626,.051,.047,0xffc56d,M.GLOW,9)
  if(l===2){
   q.box(0,1.056,-.443,.618,.132,.46,0x443a35,metal)
   q.pole(0,-.379,1.122,.042,.201,black,metal,.193,11,false)
   q.pole(0,-.379,1.167,j%2?.231:.139,.137,brands[j],chrome,.199,11)
   q.pole(0,-.379,j%2?1.398:1.306,.021,.194,black,metal,.197,10)
   q.pipe([-.142,1.274,-.341],[-.254,1.344,-.205],.019,black,metal,.024,6)
   q.pipe([.144,1.274,-.341],[.253,1.344,-.205],.019,black,metal,.024,6)
   for(let s of [-1,1])q.disk(s*.294,2.286,.009,.012,.013,silver,chrome,5)
  }
 }
 p.box(.01,2.101,.291,3.791,.034,.075,0xfff2cb,M.GLOW)
}

function rack(f,l,r){
 // The dark X-dividers to the right of the kitchen opening.
 let p=f.sub(2.314,-17.461,-.067,1.401)
 p.box(0,.748,0,1.649,1.551,.249,0x311e16,wood)
 p.box(0,.756,.127,1.548,1.466,.021,0x161516,wood)
 if(!l)return
 const X=.249,A=.755,B=1.505
 for(let i=-5;i<=5;i++){
  const x=.247*i,L=Math.max(-A,x-A),R=Math.min(A,x+A)
  for(let s of [-1,1])p.beam([L,B/2+s*(L-x),.203],[R,B/2+s*(R-x),.203],.018,.146,0x794b2c,wood)
 }
 if(l!==2)return
 for(let i=-2;i<=2;i++)for(let j=0;j<5;j++){
  const h=.264+j*X,rho=r()
  if(rho<.372)continue
  const q=p.sub(.247*i,.281,0,h)
  q.disk(0,0,-.093,.044,.044,0x4f512d,clay,7)
  q.pipe([0,0,-.143],[0,0,-.089],.052,0x353916,clay,.019,6)
  q.pipe([0,0,-.089],[0,0,.043],.021,rho<.671?0x91301c:0x706126,clay,.019,6)
  q.disk(0,0,.044,.018,.018,0xd49753,metal,6)
 }
}

function tower(p,l,i){
 p.pole(0,0,0,.027,.123,silver,chrome,.101,12)
 p.pole(0,0,.026,.421,.061,black,chrome,.063,12)
 p.pole(0,0,.443,.039,.074,silver,chrome,.081,11)
 p.pole(0,0,.478,.063,.067,black,chrome,.066,11)
 p.pole(0,0,.536,.032,.087,silver,chrome,.066,11)
 if(l!==2)return
 p.pipe([0,.382,0],[.002,.382,.153],.029,silver,chrome,.028,7)
 p.pipe([0,.382,.153],[.001,.305,.159],.021,silver,chrome,.018,7)
 p.pipe([0,.408,.134],[0,.521,.109],.017,silver,chrome,.019,7)
 p.pipe([0,.521,.109],[.003,.629,.114],.021,i?dark:black,wood,.043,9)
 p.disk(0,.587,.157,.025,.025,i?0xd6a750:0xc96b41,metal,8)
 p.box(0,.017,.102,.184,.022,.173,0x806647,metal,31)
 for(let j=-3;j<=3;j++)p.box(.019*j,.031,.128,.005,.004,.106,black,metal,31)
}

function containers(f,l,r){
 for(let i=0;i<5;i++){
  const p=f.sub(-1.982+i*.24,.04,r.b(-.011,.011),.893)
  for(let j=0,m=2+i%3;j<m;j++){
   const q=p.sub(.003*j,0,(r()-.5)*.095,j*.096)
   q.box(0,.056,0,.164,.098,.157,0xeee2d3,M.MATTE,31)
   q.box(0,.092,0,.174,.009,.161,cream,M.FABRIC,31)
   if(l===2)q.front(.012,.034,.079,.046,.017,0xaa4b35,M.MATTE)
  }
 }
 for(let [j,x]of [-.511,2.104,2.25,2.515].entries()){
  let p=f.sub(x,-.047,0,x<0?1.331:1.134)
  let y=.278+j*.053
  p.pole(0,0,.005,y,.062,cream,M.MATTE,.065,11)
  if(l===2)for(let h=.021;h<y;h+=.028)p.pole(0,0,h,.004,.066,silver,M.MATTE,.067,8,false)
 }
}

export function tasteKitchen(f,l){
 const q=f.sub(0,-counter),r=rng(44631)
 passThrough(f,l)
 hood(f,l)
 rack(f,l,r)
 q.box(-2.577,.387,-.106,2.047,.767,.475,cedar,wood)
 q.box(-2.577,.831,-.085,2.049,.119,.517,black,M.STONE)
 q.box(1.024,.516,-.109,5.095,1.017,.511,dark,wood)
 q.box(1.021,1.074,-.106,5.127,.117,.574,bronze,M.STONE)
 q.box(-.613,1.231,-.029,1.879,.187,.36,0x674732,wood)
 if(!l)return
 q.box(-.612,1.312,-.016,1.882,.042,.391,silver,metal)
 for(let i=0;i<10;i++){
  const x=-1.282+i*.517
  q.box(x,.525,.147,.482,.874,.018,tint(cedar,r.b(.761,.892)),wood)
  q.box(x,.509,.152,.389,.758,.019,dark,wood)
 }
 // Two beer towers set on the high section of counter.
 for(let i=0;i<2;i++)tower(q.sub(1.249+i*.373,-.043,0,1.134),l,i)
 tablet(q.sub(.684,-.066,pi-.146),0,0,1.134,l,2)
 tablet(q.sub(-2.676,-.059,.183),0,0,.893,l,1)
 q.box(-2.972,.917,0,.212,.051,.173,black,metal)
 q.box(-2.96,.986,-.011,.21,.091,.133,teal,metal)
 q.box(-2.962,1.039,.012,.158,.016,.037,cream,M.FABRIC)
 containers(q,l,r)
 if(l!==2)return
 for(let i=0;i<4;i++){
  const x=-1.479+i*.102
  const p=q.sub(x,-.018,0,1.339)
  const h=r.b(.113,.213),c=r.pick([0xb79a54,dark,bronze,0x34301d])
  p.pole(0,0,0,h,.04,c,clay,.04,8)
  p.pole(0,0,h-.001,.041,.041,c,clay,.021,7)
  p.pole(0,0,h+.036,.046,.022,black,metal,.021,7)
  p.pole(0,0,h+.074,.028,.021,silver,chrome,.02,8)
  p.pole(0,0,.02,h*.456,.041,cream,M.MATTE,.042,8,false)
 }
 for(let i=0;i<3;i++){
  const p=q.sub(-.981+i*.104,-.046,(r()-.5)*.041,1.335)
  p.pole(0,0,.017,.096,.038,silver,chrome,.047,9)
  for(let j=0;j<12;j++){
   const a=r.b(-.032,.032),b=r.b(-.027,.023)
   p.pipe([a,.076,b],[a*2.784,.236+r.b(-.014,.037),b*1.331],.007,j%8===2?dark:0xe9cc91,wood,.008,4)
  }
 }
 for(let i=0;i<2;i++){
  const p=q.sub(-.194+i*.305,-.018,r.b(-.088,.042),1.335)
  const c=i?0xdfba8a:0xc39c61,t=i?.318:.278
  p.box(0,t*.5,0,.242,t,.161,c,M.FABRIC,15)
  p.box(0,.057,0,.225,.097,.146,tint(c,.653),M.FABRIC)
  p.box(-.019,.167,.084,.129,.149,.006,cream,M.FABRIC)
  for(let j=0;j<4;j++)p.front(-.018,.125+.017*j,.088,.103,.004,0x392c1f,M.MATTE)
  for(let s of [-1,1]){
   p.pipe([-.055,t-.013,.071*s],[-.044,t+.086,.064*s],.006,c,M.FABRIC,.007,6)
   p.pipe([.047,t-.013,.071*s],[.039,t+.086,.064*s],.006,c,M.FABRIC,.007,6)
   p.pipe([-.044,t+.086,.064*s],[.039,t+.086,.064*s],.007,c,M.FABRIC,.007,6)
  }
 }
 for(let i=0;i<5;i++){
  const p=q.sub(3.041,-.089,0,1.132+i*.016)
  p.pole(0,0,.003,.026,.107,cream,clay,.121,13)
 }
}
