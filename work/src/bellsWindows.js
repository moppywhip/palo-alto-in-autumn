// Recessed tiled vestibule between two deep book windows. The three
// banks of wired clerestory glass spell the older name above the door.
import {M,pi,TAU,cos,sin,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {course} from './millwork.js'
import {glass} from './display.js'
import {displayBook,pile,cases} from './bellsBindings.js'
import {low} from './bellsPlan.js'
const green=0x21433d,forest=0x193936,brass=0xd5af67,bronze=0xaf8946,
 copper=0xbc8a42,sill=0x2e312a,old=0x543827,iron=0x1b211d,paper=0xf9eccf
function lion(f,l){
 const stone=0x666353
 f.box(0,0,0,.343,.073,.397,0x2a3330,M.STONE)
 f.box(0,.049,0,.299,.039,.34,0x596054,M.STONE)
 f.ball(0,.209,-.045,.109,stone,M.STONE,.186,.175)
 if(!l)return
 for(let s of [-1,1]){
  f.ball(.087*s,.177,-.057,.061,0x4a4a41,M.STONE,.108,.112)
  f.pole(.079*s,.096,.072,.183,.043,stone,M.STONE,.053,7)
  f.ball(.081*s,.079,.114,.046,stone,M.STONE,.021,.061,7)
  f.ball(.077*s,.419,.007,.036,stone,M.STONE,.043,.033,6)
 }
 f.ball(0,.309,.018,.122,0x4a4e43,M.STONE,.146,.141,9)
 f.ball(0,.381,.083,.096,stone,M.STONE,.087,.089,9)
 f.ball(0,.349,.148,.058,0x807b67,M.STONE,.041,.048)
 f.ball(0,.365,.193,.022,0x30312b,M.STONE,.012,.011,6)
 for(let i=-3;i<=3;i++){
  let a=i*.581
  f.ball(.103*sin(a),.369+.085*cos(a),.041,.039,0x474942,M.STONE,.043,.055,6)
 }
 for(let s of [-1,1])f.ball(.046*s,.388,.151,.014,iron,M.STONE,.009,.012,6)
}
function wiredGlass(s){
 return pic('bells-clerestory-'+s,347,231,(c,w,h)=>{
  let tone=c.createLinearGradient(0,0,w,h*.74)
  for(let [x,t]of [[0,'#62564a'],[.229,'#977e70'],[.492,'#807467'],[.666,'#b7967b'],[.896,'#917e6f'],[1,'#7c6b60']])tone.addColorStop(x,t)
  c.fillStyle=tone;c.fillRect(0,0,w,h)
  for(let j=0;j<44;j++){
   c.fillStyle='#0c0f1b46';c.fillRect(0,j*5.3,w,1.35)
   c.fillStyle='#f7dec12b';c.fillRect(0,j*5.3+2,w,1.35)
  }
  for(let j=0;j<72;j++){c.fillStyle='#39302026';c.fillRect(j*4.86,0,1.15,h)}
 })
}
function transoms(f,l){
 const W=6.911
 f.box(0,5.569,-.127,W,2.304,.289,green,M.STUCCO)
 f.box(0,4.452,-.052,W,.128,.211,forest,M.METAL)
 course(f,0,6.652,.011,W,green,[[0,.121,.116],[-.122,.062,.096,.739],[.094,.066,.145,1.083]])
 for(let [y,w,h]of [[5.017,5.773,.348],[5.972,2.673,.228],[6.422,5.791,.036]]){
  f.front(0,y,.034,w+.04,h+.041,bronze,M.METAL)
  f.front(0,y,.041,w,h,0x273131,M.STUCCO)
 }
 for(let s of [-1,1]){
  const q=f.sub(s*3.28,.018)
  q.box(0,3.378,-.043,.351,6.714,.242,green,M.STUCCO)
  q.front(0,3.484,.084,.192,6.033,bronze,M.STUCCO)
  q.front(0,3.484,.089,.143,5.994,0x283434,M.STUCCO)
  f.front(s*2.112,5.987,.043,.284,.273,bronze,M.METAL)
  f.front(s*2.112,5.987,.048,.221,.209,0x283434)
  lion(q.sub(0,-.04,s*.037,6.823),l)
 }
 if(l)for(let j=-29;j<30;j++){
  f.ball(j*.103,6.598,.113,.032,brass,M.METAL,.042,.027,6)
  f.front(.052+j*.103,6.588,.124,.016,.079,bronze)
 }
 f.box(0,3.687,-.106,6.267,1.566,.151,0xbda880,M.METAL)
 const inside=f.sub(0,-.224,pi)
 inside.box(0,5.451,.009,6.666,1.939,.136,0xe5d5b8,M.STUCCO)
 if(l)cases(inside.sub(0,.416,0,4.51),6.317,1.537,6,4,576,l,[],false)
 for(let s of [-1,0,1]){
  let q=f.sub(s*2.082,0),word=['BELL’S','BOOK','STORE'][s+1]
  q.front(0,3.663,-.017,2.09,1.511,0xfff4dc,M.SIGN,wiredGlass(s))
  glass(q,0,2.056,2.926,4.413,-.006,.357)
  for(let u of [-1,1])q.box(u*1.041,3.691,.046,.081,1.559,.157,green,M.METAL,15)
  let logo=pic('bells-type-'+word,324,82,(c,w,h)=>{
   let x=0
   for(let a of word){
    const k=a==='’'?21:word==='BELL’S'?56:word==='STORE'?61:72
    let t=c.createLinearGradient(0,10,0,73)
    t.addColorStop(0,'#fff3bd');t.addColorStop(.178,'#f1d391');t.addColorStop(.651,'#e6bf7a');t.addColorStop(1,'#ffec9b')
    textFit(c,a,(324-(word==='BELL’S'?301:word==='STORE'?305:288))/2+x+k*.5,a==='’'?15:39,k*.754,a==='’'?13:59,'Narrow',585,t)
    x+=k
   }
  })
  const insidePane=inside.sub(s*2.082,0)
  insidePane.front(0,3.664,.013,2.08,1.526,0xfde7c9,M.SIGN,wiredGlass(s))
  for(let k of [-1,1])insidePane.box(k*1.04,3.681,.053,.066,1.632,.125,old,M.PLANK)
  const size=word==='BOOK'?1.511:1.672
  sign(q,.017,3.526,.007,size,.423,logo,0x443429)
  sign(q,0,3.558,.047,size,.423,logo,0xffe3a5)
  sign(q,0,3.559,.055,size,.423,logo,0xfff1d4)
 }
 f.box(0,2.857,-.082,6.482,.205,.366,green,M.METAL)
 f.box(0,2.759,-.074,6.513,.067,.391,forest,M.PLANK)
 f.box(0,2.952,-.082,6.478,.037,.339,0x325c50,M.PLANK)
 f.box(0,2.855,-.904,6.529,.206,1.683,0x694429,M.PLANK)
}
function marble(){
 return pic('bells-verde-antico',528,105,(c,w,h)=>{
  const r=rng(6918)
  c.fillStyle='#182a27';c.fillRect(0,0,w,h)
  for(let j=0;j<398;j++){
   c.beginPath();c.ellipse(w*r(),h*r(),r.b(2,36),r.b(1,12),r.b(-.6,.48),0,TAU)
   c.fillStyle=r.pick(['#d6eee110','#22302864','#879a8627','#03090845']);c.fill()
  }
  function vein(x,y,n,a,d){
   c.beginPath();c.moveTo(x,y)
   let forks=[]
   for(let i=0;i<n;i++){
    const angle=a+r.b(-.77,.77)
    x+=cos(angle)*7.6;y+=sin(angle)*6.7
    c.lineTo(x,y)
    if(d>1&&r()<.178)forks.push([x,y,r.b(4,18),a+r.pick([1,-.772]),d*.398])
   }
   c.strokeStyle=d>1?'#bbcbbeab':'#a4ad9d8b';c.lineWidth=d;c.stroke()
   for(let args of forks)vein(...args)
  }
  for(let j=0;j<29;j++)vein(w*r(),h*r(),r.b(9,32),r.b(-.873,.617),r.b(.39,1.691))
 })
}
function flowerpot(f,i,l){
 const c=[0x92553a,0x596643,0x995039][i%3],p=[0xcf5e9b,0xede6cf,0xbd382e]
 f.pole(0,0,0,.172,.071,c,M.TERRAZZO,.119,9)
 f.pole(0,0,.171,.029,.125,c,M.STUCCO,.126,9)
 if(l===2)for(let j=0;j<9;j++){
  let a=j*2.387,x=cos(a)*.112,y=.327+.062*sin(a*.7),z=sin(a)*.124
  f.pipe([0,.17,0],[x,y,z],.007,0x406030,M.PLANK,.003,4)
  f.ball(x*.65,.279,z*.668,.056,0x647944,M.MATTE,.025,.045,5)
  f.ball(x,y,z,.045,p[i%3],M.FABRIC,.034,.045,6)
 }
}
function gate(f,s,l){
 // Grilles folded against the windows, open green door leaves and the
 // vertical D pulls at the two corners of the entrance.
 let q=f.sub(.882*s,-.763,s*pi*.5)
 q.box(0,1.425,.033,1.429,2.497,.071,forest,M.METAL)
 let a=q.sub(-.162*s,.051)
 a.front(0,1.475,.031,1.094,2.117,0x273124,M.METAL)
 glass(a,0,1.108,.421,2.503,.038,.43)
 for(let t of [-1,1])q.box(.685*t,1.402,.104,.048,2.369,.069,iron,M.METAL)
 for(let y of [.376,1.884,2.343])q.box(0,y,.124,1.38,.033,.038,iron,M.METAL)
 if(!l)return
 for(let j=-5;j<=5;j++)q.box(j*.106,1.333,.127,.014,2.184,.016,iron,M.METAL,15)
 q.pole(.379*s,.199,.923,.541,.024,brass,M.METAL,.024,9)
 for(let y of [.949,1.41])q.pipe([s*.379,y,.068],[s*.379,y,.199],.023,copper,M.METAL)
 if(s>0){
  q.box(.177,1.667,.158,.42,.179,.014,paper,M.STUCCO)
  sign(q,.177,1.665,.169,.356,.14,'OPEN',forest,'Fraunces',529,6)
 }
}
function riser(f,s,l){
 let q=f.sub(0,0,0,.545),r=rng(934+s)
 q.box(0,.079,-.657,2.235,.158,.84,s<0?0x843022:0x315746,M.FABRIC)
 const stock=s>0?[12,4,20,24,16,18,23,6,15,13,28,1,7,3,34]:[1,10,8,17,5,30,13,32,25,0,33,21,2,27,24]
 for(let j=0;j<3;j++){
  let y=.166+j*.268,z=-.271-.292*j
  if(j)q.box(0,y-.126,z-.142,2.178,.253,.284,s<0?0x843026:0x58442c,M.FABRIC)
  for(let k=0;k<5;k++){
   const i=j*5+k,x=(k-2)*.416+r.b(-.047,.056)
   let p=q.sub(x,z+r.b(-.036,.033),r.b(-.173,.153),y)
   let w=r.b(.194,.251)
   if(i%4===1)pile(p.sub(0,-.068),3111+s*i,w*.856,3,l)
   else displayBook(p,stock[i],w,w*r.b(1.218,1.474),l,.193)
   if(l===2&&k!==j){
    let t=p.sub(.082,.061)
    t.box(0,.026,0,.121,.057,.017,0xfdebc7,M.MATTE,17)
    sign(t,0,.029,.011,.112,.035,['Signed','First edition','Palo Alto','1924','Rare'][k],0x382c18,'Fraunces',521)
   }
  }
 }
 for(let k=0;k<3;k++)flowerpot(q.sub(-.811+k*.251,-1.234),k+s+1,l)
 cases(q.sub(0,-1.534,pi),2.206,1.011,2,3,s+72,l,['NEW','FEATURED'],false)
}
function vestibule(f,l){
 let p=f.sub(0,-.767,0,low)
 p.box(0,.008,0,1.713,.016,1.647,0xccc3ae,M.TERRAZZO,17)
 if(l===2)for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){
  if((i+j)%2===0)p.flat(.123*j,.018,.119*i,.024,.024,0x2c342e,M.STONE)
 }
 p.box(0,2.377,-.762,1.882,.061,.121,forest,M.PLANK)
 p.box(0,2.492,-.718,1.922,.176,.072,0x1c2822,M.METAL)
 sign(p,0,2.497,-.679,.554,.127,'536',brass,'Fraunces',463,21)
 p.box(0,.011,-1.221,1.039,.021,.652,0x33322c,M.FABRIC,17)
 if(l){
  p.pole(0,.763,2.339,.204,.005,brass,M.METAL)
  let mark=pic('bells-holiday-star',72,72,(c,w,h)=>{
   c.beginPath()
   for(let i=0;i<10;i++){
    const a=i*pi/5,r=i%2===0?35:14
    c[i?'lineTo':'moveTo'](36+sin(a)*r,36-cos(a)*r)
   }
   c.closePath();c.strokeStyle='#ffeeaf';c.lineWidth=3;c.stroke()
   c.fillStyle='#c49e4e';c.fill()
  })
  p.front(0,2.404,.882,.201,.201,0xffd692,M.LIT,mark)
  for(let j=-12;j<12;j++){
   let point=j=>[j*.246,2.617+.129*((j%6)/6)**2,.078]
   p.pipe(point(j),point(j+1),.007,iron,M.METAL,.005,4)
   let [x,y,z]=point(j)
   p.ball(x,y-.026,z,.021,0xffda9d,M.GLOW,.034,.021,5)
  }
 }
}
export function bellWindows(f,l){
 transoms(f,l)
 vestibule(f,l)
 for(let s of [-1,1]){
  let q=f.sub(2.034*s,0)
  q.box(0,.346,-.692,2.339,.409,1.473,0x27362d,M.TRAVERTINE)
  q.front(0,.34,.051,2.34,.388,0xfff2dd,M.SIGN,marble())
  q.box(0,.53,-.679,2.381,.047,1.495,0x6c7767,M.STONE)
  glass(q,0,2.257,.55,2.755,-.014,.293)
  for(let d of [-1,1])q.box(d*1.131,1.607,-.038,.048,2.313,.126,sill,M.METAL)
  q.box(0,2.685,-.032,2.267,.073,.109,sill,M.METAL)
  gate(f,s,l)
  if(l)riser(q,s,l)
  if(l){
   for(let j=-1;j<=1;j++){
    let p=q.sub(j*.707,-.357)
    p.pole(0,0,2.573,.173,.017,blackLamp,M.METAL)
    p.pole(0,0,2.468,.143,.101,brass,M.METAL,.036,9)
    p.pole(0,0,2.457,.026,.093,0xffe4b4,M.GLOW,.09,9)
   }
  }
 }
}
const blackLamp=0x362813

