import {emerson534,bareBowls,nailShop,teaPot} from './emersonMarket.js'
import {thaiphoon} from './thaiphoon.js'
import {rose} from './rose.js'
import {sovereign} from './sovereign.js'
import {fraser} from './fraser.js'
// Looking up and down Emerson. All frames face the street, in metres relative
// to University. The individual bays follow the parcel boundaries and setback.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,max,abs,tint,rng,M,cream} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,course,reveal,shade,barnLamp,tiles,iron,paper} from './millwork.js'
import {pots} from './garden.js'
import {bookshop} from './bellsBooks.js'
const brass=0xe2bd74,linen=0xffeed4,stone=0xe1d5bd
function nail(b,rec,l){
 const w=7.132,grey=0x484644,burgundy=0x572934
 shell(b,rec,l,grey,M.CLAP,'E')
 const q=new Frame(b,-9.253,91.469,-pi/2)
 q.front(0,5.582,-.187,w,4.322,grey,M.CLAP)
 course(q,0,7.36,-.069,w,grey,[[0,.194,.183],[.158,.143,.469],[.292,.121,.546,1.276],[.381,.081,.653],[-.312,.034,.23,1.343]],M.PLANK)
 if(l)for(let j=-8;j<=8;j++)q.box(j*.423,7.353,.228,.082,.279,.284,0x837b6c,M.PLANK)
 for(let d of [-1,1]){
  const f=q.sub(1.721*d,-.041)
  f.box(0,5.439,.185,2.004,2.516,.776,grey,M.CLAP)
  for(let s of [-1,1]){
   let v=f.sub(s*1.214,.189,s<0?1.043:-1.043)
   v.box(0,5.497,0,.957,2.626,.079,grey,M.PLANK)
   pane(v,0,.649,4.829,6.349,1,0xd4c2ab,M.WINDOW,l,.07,5.934,.044)
   v.box(0,6.882,.014,1.13,.141,.36,0x272627,M.ROOF)
   v.box(0,4.293,.051,.96,.14,.165,0x3d3433,M.PLANK)
  }
  pane(f,0,1.642,4.8,6.348,1,0x91867a,M.WINDOW,l,.58,5.921,.068)
  if(l)for(let k=-5;k<=5;k++)f.front(.137*k,6.131,.63,.013,.372,0xc8b390)
  f.box(0,4.764,.624,1.964,.111,.176,tint(grey,1.4),M.PLANK)
  for(let y of [4.239,6.734,6.937])f.box(0,y,.535,2.126,.126,.423,0x332f2a,M.PLANK)
 }
 q.box(0,3.977,.033,w,.454,.388,grey,M.CLAP)
 nailShop(q,l)
}
function tea(b,rec,l){
 shell(b,rec,l,stone,M.STUCCO,'E')
 const w=7.467,dark=0x302822,f=new Frame(b,-9.211,99.136,-pi/2)
 f.front(0,5.242,-.129,w,4.849,0xebdfc9,M.STUCCO)
 let t=reveal(f,0,7.009,.162,3.141,.477,dark,M.PLANK)
 for(let s of [-1,1]){
  f.box(s*3.528,3.907,.005,.436,7.683,.333,stone,M.STUCCO)
  course(f,s*3.538,6.476,.02,.437,stone,[[0,.128,.315],[.141,.128,.385,.866],[.344,.215,.42],[.609,.346,.531],[.88,.188,.692,1.12],[1.181,.486,.588,1.075]])
 }
 teaPot(f,l)
 for(let j=-1;j<=1;j++){
  let x=j*2.239
  f.box(x,3.565,-.064,2.038,.776,.121,0xceb798,M.STUCCO)
  f.box(x,5.233,-.044,1.996,1.927,.138,dark,M.PLANK)
  let v=f.sub(x,.054)
  pane(v,0,1.875,4.373,6.07,3,dark,23,l,.006,0,.062,0x8e9793)
  if(l)for(let k=-1;k<=1;k++){
   for(let s of [-1,1]){
    let a=k*.625
    v.box(a+s*.188,5.211,.051,.023,1.705,.03,dark,M.METAL,29)
    for(let y of [.453,.594]){
     v.front(a,5.226+y*s,.092,.557,.028,dark)
     if(l===2)v.front(a,5.226+y*s,.094,.029,.24,dark)
    }
   }
  }
 }
 f.front(0,6.653,0,6.664,.424,dark,M.PLANK)
 if(l)for(let j=-6;j<=6;j++){
  f.box(j*.472,6.966,.302,.184,.161,.817,dark,M.PLANK)
  if(j%5===0)f.box(j*.472,6.882,.259,.197,.184,.921,dark,M.PLANK)
 }
 // Curved blue-green pan tiles and projecting brackets of the Mandarin Cafe.
 tiles(f,0,7.122,.003,6.879,.891,.478,0x385c59,l)
 for(let d of [-1,1])for(let k=0;k<4;k++)f.box(d*1.107,6.328+k*.133,.155+k*.046,.101+k*.03,.147,.369+k*.151,dark,M.PLANK)
}
function schmidtSign(){
 return pic('Schmidt-building',646,132,(c,w,h)=>{
  c.beginPath()
  for(let i=0;i<=w;i+=2)c.lineTo(i,11+49*((i-w/2)/(w/2))**2)
  c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle='#fef8e6';c.fill();c.strokeStyle='#504b45';c.lineWidth=6;c.stroke()
  textFit(c,'1922',w/2,39,84,25,'Fraunces',366,'#393531',8)
  textFit(c,'Schmidt   Building',w/2,79,379,44,'Blackletter',400,'#403629',7)
  c.strokeStyle='#846c4d';c.lineWidth=2
  for(let x of [63,w-63])for(let r of [8,13]){
   c.beginPath();c.moveTo(x-r,86);c.lineTo(x,86-r);c.lineTo(x+r,86);c.lineTo(x,86+r);c.closePath();c.stroke()
  }
  c.fillStyle='rgba(101,93,80,0.27)'
  for(let x=2;x<w;x+=5)c.fillRect(x,6+49*((x-w/2)/(w/2))**2,1.1,h-64)
  for(let y=1;y<h;y+=5)c.fillRect(0,y,w,.6)
 })
}
function thai(b,rec,l){
 let salmon=0xdd9979,pale=0xf9dfc6,green=0x154938
 shell(b,rec,l,salmon,M.STUCCO,'W')
 const f=new Frame(b,9.179,95.206,pi/2),w=15.327
 // Scrolled parapet above the 1922 mosaic plaque. The middles of the
 // scrolls are tangential to the long central arch.
 const curve=x=>{
  x=abs(x)
  if(x<4.076)return 6.854-.041*x*x
  if(x<5.452)return 5.426+.542*Math.sqrt(max(0,1-((x-4.076)/1.376)**2))
  if(x<6.721)return 5.418+.386*Math.sqrt(max(0,1-((x-6.086)/.635)**2))
  return 5.72-.109*sin(((x-6.722)/.941)*pi)
 }
 for(let j=0;j<68;j++){
  let x=(j/68-.5)*w,X=x+w/68,y=curve(x),Y=curve(X)
  b.quad(f.p(x,4.068,0),f.p(X,4.068,0),f.p(X,Y,0),f.p(x,y,0),salmon,M.STUCCO)
  b.quad(f.p(X,4.07,-.19),f.p(x,4.07,-.19),f.p(x,y,-.19),f.p(X,Y,-.19),salmon,M.STUCCO)
  f.beam([x,y,-.082],[X,Y,-.082],.086,.353,pale,M.STONE)
 }
 f.front(0,5.442,.038,7.104,1.471,0xffffff,M.SIGN,schmidtSign())
 course(f,0,4.202,.019,w,pale,[[.156,.093,.257],[0,.262,.168],[-.137,.092,.224,.837],[-.232,.102,.148,.977]])
 for(let [x,W]of [[-5.691,3.848],[-1.31,4.84],[4.402,6.192]]){
  const v=f.sub(x,0),str=x<-3

  for(let s of [-1,1]){
   v.box((W-.26)*s*.5,2.009,-.016,.271,4.022,.345,0xf0e0d0,M.STUCCO)
   v.box((W-.256)*s*.5,.652,.047,.315,1.191,.334,0x3e5a49,M.SLATE)
  }
  if(str){
   sovereign(b,l)
   shade(v,0,3.873,.99*W,.053,1.293,0x3c2a27,l,'','Sans',0,.693,.28)
   v.front(0,2.833,1.347,.99*W,.029,brass,M.METAL)
   continue
  }
  if(x>0)thaiphoon(b,l)
  // The curved green marquees are in separate stitched sections.
  const n=l?12:5,nw=W*.489
  const arc=(x,j)=>[x,3.235+.629*cos(j/n*pi*.5),.067+1.272*sin(j/n*pi*.5)]
  for(let j=0;j<n;j++){
   b.quad(v.p(...arc(-nw,j)),v.p(...arc(-nw,j+1)),v.p(...arc(nw,j+1)),v.p(...arc(nw,j)),0x285848,15)
   for(let s of [-1,1])b.tri(v.p(s*nw,3.231,.074),v.p(...arc(s*nw,j)),v.p(...arc(s*nw,j+1)),green,15)
   if(l)for(let k=0;k<=6;k++)v.pipe(arc(nw*(k/3-1),j),arc(nw*(k/3-1),j+1),.008,0x396352,15,.008,4)
  }
  v.box(0,2.998,1.341,nw*2,.493,.021,green,M.FABRIC)
  v.front(0,2.812,1.357,nw*2,.041,0xe58967)
  const sr=v.sub(x<0?1.914:-2.24,1.369)
  for(let k=0;k<24;k++){
   let a=k*pi*.121,d=a+.381,r=.033+k*.011,R=r+.011
   sr.beam([r*cos(a),3.137+r*sin(a),0],[R*cos(d),3.137+R*sin(d),0],.031,.024,linen,17)
  }
  sign(v,x<0?-.366:.314,3.047,1.373,W*.744,.498,x<0?'THAIPHOON':'Thaiphoon',x<0?0x79c9ae:paper,x<0?'Sans':'Script',x<0?621:400,1,false,true)
  if(x>0)sign(v,1.523,2.87,1.372,2.49,.128,'Thai Cuisine',linen,'Script',400)
  if(l>1)for(let j=0;j<W*4;j++)v.ball((j/(W*4)-.49)*W,2.684,1.323,.022,0xffebb3,M.GLOW,.034,.022,5)
 }
 const mid=f.sub(1.17,.228)
 mid.box(0,2.104,0,.494,.577,.083,0x806448,12)
 mid.front(0,2.101,.049,.454,.536,linen,1)
 mid.disk(0,2.157,.065,.158,.147,green,1,21)
 mid.ring(0,2.157,.071,.113,.11,.017,paper,1,23,0,TAU*.849)
 sign(mid,0,1.947,.072,.417,.061,'THAIPHOON',iron,'Narrow',672,3)
 for(let x of [-5.421,-2.806,-.42,2.174,4.749])barnLamp(f,x,4.539,.112,l)
 for(let x of [-3.531,1.17,7.226])pots(f,x,.433,rng(18+x),l,.908,0xf8ddcc)
}
export const emerson={59681:fraser,59682:emerson534,59683:wasson,59680:bookshop,59679:nail,59678:tea,59403:thai,51635:rose}
function wasson(b,rec,l){
 const pale=0xe3d7b5,grey=0x333d3b,w=6.997
 shell(b,rec,l,pale,M.STUCCO,'E')
 const q=new Frame(b,-9.36,69.076,-pi/2)
 q.front(0,7.072,-.247,w,6.296,pale,M.STUCCO)
 q.box(0,9.825,-.166,w,.711,.263,pale,M.STUCCO)
 course(q,0,10.0,-.047,w,pale,[[0,.308,.256],[.191,.163,.442,.726],[-.266,.116,.281,.815]])
 for(let d of [-1,1]){
  q.box(d*3.277,4.927,-.057,.406,9.454,.252,pale,M.STUCCO)
  const a=q.sub(2.34*d,0)
  a.disk(0,8.787,-.049,.197,.201,0x443b29)
  if(l)for(let i=0;i<9;i++)a.front(.127*cos(i*.698),8.79+.127*sin(i*.698),-.02,.045,.05,brass)
 }
 q.box(0,8.783,-.056,2.776,.444,.121,cream,M.STONE)
 sign(q,0,8.793,.021,2.482,.24,'WASSON BLDG.',0x604531,'Fraunces',650,4,true)
 pane(q,0,5.951,6.114,7.977,5,grey,23,l,-.087,7.365,.086,0x87928d)
 q.box(0,6.066,.012,6.09,.177,.344,grey,M.STONE)
 q.box(0,5.322,-.152,w,.993,.246,pale,M.STUCCO)
 pane(q,0,5.967,3.965,4.786,5,grey,16,l,-.146,0,.074,0x53554e)
 bareBowls(q,l)
}
