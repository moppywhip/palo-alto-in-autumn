import {M,pi,TAU,tint,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'
import {lathe} from './tableware.js'
import {folio,readingLight} from './wineService.js'
import {goblet,glassWall} from './stemware.js'
const wood=0x4b3022,iron=0x362d28,ochre=0xb68c4a
function vineyard(one){
 return pic('vineyard520-'+one,437,266,(p,w,h)=>{
  const r=rng(84221+one)
  let rear=one%2
  p.fillStyle=rear?'#d9b484':'#94a6a2';p.fillRect(0,0,w,h)
  p.fillStyle='#f2c982'
  p.beginPath();p.arc(rear?347:117,67,29,0,TAU);p.fill()
  for(let j=0;j<7;j++){
   let c=['#937862','#737471','#545f55','#32483f','#95583b','#a1703c','#774a36'][j]
   let Y=x=>93+18*j+25*sin(.017*x+one*2.71-j*1.324)+18*cos(x*.008+j)
   p.fillStyle=c
   for(let i=0;i<w;i++){
    let y=Y(i)
    p.fillRect(i,y,1,h-y)
    if(j===3&&r()<.044){
     p.fillStyle='#2a4c42'
     p.beginPath();p.ellipse(i,y-21,4,r.b(14,39),-.02,0,TAU);p.fill()
     p.fillStyle=c
    }
   }
  }
  for(let j=-12;j<34;j++){
   const x0=j*23
   const z0=x0-165+one*71
   for(let k=0;k<74;k++){
    const z=k/74,t=z**1.336
    const x=x0+z0*t*.496+r.b(-2,2)
    p.fillStyle=r.pick(['#243321','#5b4020','#989050','#bb8433','#b95434'])
    p.fillRect(x,196+78*t,7+11*t,7+14*t)
   }
  }
  for(let i=0;i<21311;i++){
   p.fillStyle=r.pick(['#43362315','#ffecbd23','#c18b4831'])
   p.fillRect(w*r(),h*r(),r.b(.8,4.7),r.b(.72,1.94))
  }
 })
}
function picture(q,l,w,h,j){
 q.box(0,0,.022,w,h,.041,wood,M.PLANK)
 q.front(0,0,.045,w-.088,h-.085,0xc1a580,M.MATTE)
 q.front(0,0,.05,w-.145,h-.149,0xfff5d3,M.SIGN,vineyard(j))
 if(l===2)for(let s of [-1,1]){
  q.box(s*(w*.5-.031),0,.058,.011,h-.057,.016,ochre,M.METAL)
  q.box(0,s*(h*.5-.031),.058,w-.052,.012,.015,ochre,M.METAL)
 }
}
function tallVase(p,l){
 lathe(p,[[.101,0],[.088,.037],[.111,.283],[.072,.347],[.039,.387],[.042,.471],[.056,.487],[.047,.509]],0xf7daa3,M.GLAZE,l===2?15:8)
 if(!l)return
 const r=rng(445211)
 for(let j=0;j<14;j++){
  let a=TAU*j/14,x=r.b(.071,.284)*cos(a),z=r.b(.099,.221)*sin(a),y=r.b(.767,1.665)
  let c=r.pick([0xc34935,0xba8739,0xb5a56b,0xc4832a])
  p.pipe([0,.392,0],[x,y,z],.0041,0x67452d,M.BARK,.003,5)
  for(let k=0;k<6;k++){
   let X=x+.055*cos(k*2.413),Z=z+.054*sin(k*2.332)
   p.b.tri(p.p(x,y-.126,z),p.p(X,y-.028,Z+.03),p.p(X-.029,y+.04,Z),c,M.MATTE)
  }
 }
}
export function loungeArt(f,l){
 if(!l)return
 const wall=f.sub(4.392,-13.582,pi/2)
 picture(wall.sub(0,0,0,1.923),l,1.885,1.055,1)
 for(let i of [-1,1])picture(wall.sub(i*1.466,0,0,1.854),l,.642,.697,i<0?4:2)
 // Doorway wall of the back room. The small divided lights are
 // above a long sideboard where the hosts store the sign-in book.
 const q=f.sub(2.583,-10.619,pi)
 const glass=0x55605b
 for(let [j,x]of [-.643,.873].entries()){
  const w=j?.877:1.039,h=j?.812:1.081
  const v=q.sub(x,0,0,j?2.013:1.831)
  v.box(0,0,0,w+.061,h+.068,.083,wood,M.PLANK)
  for(let k=-1;k<=1;k++)for(let t=-1;t<=1;t++)
   v.front(k*w/3,t*h/3,.049,w/3-.034,h/3-.03,tint(glass,.9+.115*sin(k*9+t)),M.GLASS)
  v.box(0,-h*.5,.044,w+.139,.073,.136,wood,M.PLANK)
 }
 q.box(0,.464,.131,2.631,.876,.251,wood,M.PLANK)
 q.box(0,.929,.151,2.704,.075,.331,0x9e6135,M.MAPLE)
 for(let j=-2;j<=2;j++){
  q.box(j*.517,.482,.269,.498,.686,.071,0x75442c,M.MAPLE)
  q.ball(j*.517+.183,.736,.321,.018,ochre,M.METAL,.016,.014,6)
 }
 tallVase(q.sub(.281,.132,0,.971),l)
 folio(q.sub(-.414,.183,.216,.972),l,true)
 const still=f.sub(3.762,-4.676,pi/2)
 picture(still.sub(0,0,0,2.119),l,.721,.441,3)
 const menu=f.sub(4.395,-8.501,pi/2)
 picture(menu.sub(0,0,0,1.689),l,1.341,.907,5)
}

// The small dark mount to the right of the mirror, and the file of
// glass stems hanging upside down under the shelf above the sink.
function wallMount(q){
 q.disk(0,.012,.01,.119,.141,wood,M.PLANK,15)
 q.b.tri(q.p(-.083,-.092,.011),q.p(0,-.183,.011),q.p(.083,-.092,.011),wood,M.PLANK)
 q.ball(0,.016,.052,.082,0x4e2011,M.PLANK,.123,.078,9)
 for(let s of [-1,1]){
  const r=0x6d452b
  let path=[[.036,.04,.096],[.086,.097,.143],[.16,.128,.158],[.237,.099,.147],[.276,.045,.13],[.258,-.025,.084]]
  for(let k=0;k<path.length-1;k++){
   const pt=j=>[path[j][0]*s,path[j][1],path[j][2]]
   const w=j=>.021-.0036*j
   q.pipe(pt(k),pt(k+1),w(k),r,M.PLANK,w(k+1),6)
   if(k>0&&k<4)q.pipe(pt(k),[(.035+path[k][0])*s,path[k][1]+.058,.206],w(k)*.69,r,M.PLANK,.003,6)
  }
 }
}
function card(q,j){
 q.box(0,0,0,.448,.37,.048,wood,M.PLANK)
 const print=pic('520-Wine-Room-'+j,309,249,(p,w,h)=>{
  p.fillStyle=j?'#d1c398':'#eee7d2'
  p.fillRect(0,0,w,h);p.lineWidth=2;p.strokeStyle='#776445';p.strokeRect(17,18,w-34,h-36)
  textFit(p,j?'the Wine Room':'W I N E',w/2,71,211,36,j?'Script':'Fraunces',597,'#572e19',5)
  textFit(p,j?'PALO ALTO':'520 RAMONA',w/2,172,224,21,'Fraunces',581,'#503523',4)
  p.fillStyle='#813a28'
  for(let y=0;y<4;y++)for(let x=0;x<4-y;x++){
   p.beginPath();p.ellipse(138+(x+y/2)*11,101+10*y,5,6,0,0,TAU);p.fill()
  }
  p.fillRect(77,208,156,1)
 })
 q.front(0,0,.026,.393,.317,0xfff4dc,M.SIGN,print)
}
export function backBarArt(q,l){
 const rack=q.sub(-.866,-.127)
 for(let [j,y]of [1.629,2.061].entries()){
  rack.box(0,y,0,1.356,.063,.459,wood,M.MAPLE)
  for(let s of [-1,1])rack.pipe([s*.634,y,.15],[s*.634,y+.223,-.263],.008,iron,M.IRON,undefined,6)
  if(!j){
   for(let k=-5;k<=5;k++){
    const x=k*.11
    if(k!==4)goblet(rack.sub(x,.064,0,y+.032),l,0,.224)
    if(l===2&&k<3)goblet(rack.sub(x+.02,-.109,0,y+.032),1,0,.214)
    if(k>-5&&k<5){
     const g=rack.sub(x,.145)
     g.pole(0,0,1.573,.004,.037,0x98938d,M.CHROME,.037,8)
     g.pole(0,0,1.485,.09,.003,0xb2b3aa,M.CHROME,.004,6,false)
     if(l===2)lathe(g,[[.032,1.386,0xbfbaad],[.039,1.41],[.039,1.456],[.009,1.486]],glassWall(1.7),78,9)
    }
   }
   for(let i=-5;i<5;i++)rack.box(i*.11+.055,1.576,.06,.059,.017,.312,iron,M.IRON)
  }
 }
 rack.box(.026,2.184,.028,.593,.176,.297,0xb28550,M.PLANK)
 rack.box(.026,2.284,.028,.606,.023,.303,0xcf9a61,M.PLANK)
 for(let s of [-1,1])rack.box(.026+s*.222,2.189,.031,.034,.201,.308,wood,M.PLANK)
 for(let i=-4;i<5;i++)goblet(rack.sub(i*.116,.278,0,.951),l,0,.188)
 for(let j=0;j<2;j++)card(q.sub(-1.91,-.355,0,1.627+j*.467),j)
 readingLight(q.sub(-2.053,.085,0,.951),l)
 const p=q.sub(.963,-.344,0,1.886)
 p.box(0,0,0,.942,.855,.077,wood,M.PLANK)
 p.box(0,0,.026,.856,.768,.076,0x311b14,M.MAPLE)
 p.front(0,0,.067,.791,.708,ochre,M.METAL)
 p.front(0,0,.074,.77,.682,0xbcc3c0,M.MIRROR)
 wallMount(q.sub(1.887,-.354,0,1.895))
 for(let j=0;j<5;j++)q.box(-1.556,.965+j*.018,.237,.357,.016,.193,j%2?0xfcf2da:0xf0e4cf,M.FABRIC)
}
