// The three fan-shaped canopies between the old bank drive and Summit.
// All measurements use the shared party wall at Ash x = +.36 m.
import {M,pi,tint,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {room,glazing,entry,counter,tablet} from './display.js'
import {shoe,handbag} from './stanfordMall/merch.js'
import {apron,site,deck,frontage,solids} from './calAshPlan.js'
import {chair,patio} from './calAshPatios.js'
import {sash,ink,cedar,enamel,cap,shell,service,downpipe,units,shutter} from './calAshMasonry.js'

const amber=0xe5b284,cream=0xf4eed6,ash=0x48423a,terra=0xb46c47,iron=0x393636
const bays=[[-12.095,410],[-7.184,408],[-2.274,406]],W=4.774
const street=(f,x)=>f.sub(x,-13.72)
const slab=apron()
slab.slab(-14.71,.202,-14.377,-13.467,0xc4b4a5)
slab.slab(-14.334,-8.296,-8.013,-3.917,0xbab0a2,M.CONCRETE,deck)
slab.slab(-6.995,.026,-8.143,-3.926,0xcbbca5,M.CONCRETE,deck)

export const mexican=[
 {name:'Palo Alto Sol',style:{table:0x52453b,chairs:[0x444039,0x413e39],legs:sash,seat:'weave',meal:0xb87144},
  rows:[[-12.836,-5.439,.018,5,5,0xe2703e,-1],[-10.587,-5.392,-.069,5,0,0xf4d935,-1]],
  heaters:[[-9.167,-4.691],[-13.858,-6.896]],
  rails:[[-14.148,-3.982,-8.396,-3.982,0xab684a,1],[-14.121,-7.812,-14.121,-3.982,0xab684a,1]],
  flowers:[[-11.793,-7.353,.793,terra,0,1,0xd0754e,true],[-8.783,-7.293,.621,terra,0,1,0xf5bd36,true]]},
 {name:'Sun of Wolf',style:{table:0x7f6753,chairs:[0x3b3c37],legs:0x393b37,seat:'weave',round:true},
  rows:[[-5.714,-5.788,.047,5,0,0xf6d93a,-1],[-3.452,-5.817,.036,5,0,0x54bbbe,1.282],
   [-1.251,-5.7,-.068,5,5,0x977989,-1]],
  heaters:[[-4.814,-4.507],[-2.513,-4.779]],
  rails:[[-6.931,-4.022,-.127,-4.022,0x945338,1],[-.127,-4.022,-.127,-7.993,0x92553e,1]],
  flowers:[[-6.572,-7.544,.639,terra,0,1,0,true],[-2.579,-7.648,.719,terra,0,1,0xbf6e45,true]]}
]
const copy={
 410:['The Cobblery','Serif',640,15],
 408:['Palo Alto Sol Restaurant','Script',500,1],
 406:['SUN of WOLF','Serif',600,5]
}
function text(q,n,l){
 const [title,font,w,t]=copy[n]
 sign(q,0,4.119,1.177,.594,.141,''+n,iron,'Sans',600,13)
 sign(q,0,n===406?3.375:3.532,1.179,n===408?3.476:n===410?3.134:1.785,n===406?.222:.323,title,iron,font,w,t,false,true)
 if(n!==406||l!==2)return
 // Original sunburst over the lettering.
 const sun=pic('406 sunrise',180,90,(g,w,h)=>{
  g.strokeStyle='#ffffff'
  g.lineWidth=3.4
  g.beginPath()
  g.arc(w/2,h-8,31,pi,2*pi)
  for(let j=0;j<=16;j++){
   const a=Math.PI*j/16,r=j%2?52:72
   g.moveTo(90+Math.cos(a)*42,h-8-Math.sin(a)*42)
   g.lineTo(90+Math.cos(a)*r,h-8-Math.sin(a)*r)
  }
  g.stroke()
 })
 q.front(0,3.78,1.18,.878,.436,0x775740,M.SIGN,sun)
}
function fan(q,l,n){
 const w=W-.141,y=3.029,front=1.166,h=.624,c=n===406?0xf4f1ea:cream,N=l===2?14:8
 const top=x=>y+.777+h*(1-x*x)
 const a=0x5f4431
 for(let i=0;i<N;i++){
  const s=2*i/N-1,t=2*(i+1)/N-1,x=s*w*.5,X=t*w*.5
  const A=top(s),B=top(t)
  q.b.quad(q.p(x,y,front),q.p(X,y,front),q.p(X,B,front),q.p(x,A,front),c,M.FABRIC)
  q.b.quad(q.p(x,A,front),q.p(X,B,front),q.p(X,B,0),q.p(x,A,0),tint(c,.911),M.FABRIC)
  if(!l)continue
  for(let d of [0,.371])q.pipe([x,A+d,front],[X,B+d,front],.019,a,M.METAL,.019,4,false)
  if(l===2&&i%2===0){
   q.pipe([x,A+.36,front],[X+w/(2*N),top(t+1/N),front],.015,a,M.METAL,.015,4,false)
   q.pipe([x,A+.36,front],[x,A,front],.017,a,M.METAL,.017,4,false)
  }
 }
 q.box(0,y+.003,.595,w,.036,1.18,0xb9a887,M.FABRIC,47)
 for(let s of [-1,1]){
  q.box(s*(w/2-.016),y+.388,.586,.032,.786,1.165,c,M.FABRIC,15)
  if(!l)continue
  q.pipe([s*w/2,y,front],[s*w/2,top(1)+.387,front],.025,iron,M.METAL,.025,4)
  q.pipe([s*w/2,top(1)+.366,front],[s*w/2,top(1)+.38,-.02],.025,iron,M.METAL,.025,4)
 }
 if(l)text(q,n,l)
}
const shoeLeather=[0x694431,0xc49e69,0x8a3537,0x413631,0x262833,0x6a7573,0x976344,0x322a2a,0xe6d4c5]
function cobbler(q,l){
 room(q,W,3.055,7.111,0xcbb495,0x876956,0xbaa084)
 counter(q.sub(1.78,-3.966,pi/2),4.147,1.014,.775,0x84523d,0xc39561)
 const shelf=q.sub(-.515,-.673)
 shelf.box(.061,.314,0,3.039,.324,.627,0x603f2b,M.PLANK,31)
 for(let j=0;j<3;j++)shelf.box(0,.489+j*.384,0,3.017,.053,.602,0xc6a17a,M.PLANK,31)
 if(l!==2)return
 for(let s of [-1,1])shelf.box(s*1.459,.842,0,.072,.899,.601,0xa97c54,M.PLANK,31)
 const r=rng(1457)
 for(let j=0;j<2;j++)for(let i=-3;i<=3;i++)
  shoe(shelf.sub(i*.405,-.023,-.863+j*1.818,.518+j*.384),r.pick(shoeLeather),i?1:2,1.04,i%2===0)
 for(let i=0;i<5;i++)
  handbag(shelf.sub((i-2)*.506,.029,.282*i,1.282),[terra,0x534638,0xd1a35c,0xa53d39,0x4d673f][i],1,1.074,i%3)
 // Patterned hosiery beside a bank of shoeboxes. Use a single custom
 // backing card behind the foreground products.
 const socks=pic('the cobblery hosiery',413,216,(g,w,h)=>{
  g.fillStyle='#493527'
  g.fillRect(0,0,w,h)
  const palette=['#d69757','#992641','#234745','#76959a','#819146','#4a383b','#dbc582','#ae7c97']
  for(let i=0;i<17;i++)for(let j=0;j<5;j++){
   const x=24*i+6,y=43*j+1
   g.fillStyle='#f1e5cc'
   g.fillRect(x,y,18,6)
   g.fillStyle=palette[(i*3+j)%8]
   g.fillRect(x+4,y+6,14,31)
   g.fillRect(x-2,y+28,18,9)
   g.fillStyle=palette[(i*3+j+2)%8]
   for(let p=0;p<i%5;p++)g.fillRect(x+4,y+9+p*4,14,2)
  }
 })
 q.sub(-2.359,-2.738,pi/2).front(0,1.542,0,3.883,1.982,0xffffff,M.SIGN,socks)
 for(let j=0;j<5;j++){
  q.box(0,.622+.361*j,-6.28,4.354,.041,1.415,terra,M.PLANK,31)
  for(let i=-4;i<=4;i++)
   q.box(i*.441,.763+.361*j,-5.889,.431,.239,.57,r.pick(shoeLeather),M.MATTE,29)
 }
 tablet(q,1.611,-2.558,1.04,l)
 q.box(1.823,1.113,-3.634,.371,.147,.228,ash,M.METAL,31)
 q.box(1.663,1.283,-3.634,.093,.265,.144,sash,M.METAL,31)
 q.pipe([1.705,1.352,-3.641],[1.994,1.369,-3.634],.054,ash,M.METAL,.106,8,true)
 for(let i=0;i<3;i++)q.box(0,3.01,-1.206-i*2.144,2.392,.067,.234,0xffe8c8,M.GLOW,47)
}
function alcove(q,l,wolf){
 if(wolf){
  q.box(0,1.854,-.033,.773,1.293,.128,0xb39a7f,M.STUCCO,29)
  q.front(0,1.862,.034,.622,1.134,0x6a4733,M.STUCCO)
  q.box(0,1.273,.093,.767,.093,.326,enamel,M.TRAVERTINE)
  for(let i=-1;i<2;i++){
   const h=.256-.073*i
   q.pole(.137*i,.111,1.304,h,.048,0xf3d199,M.MATTE,.052,5,'end')
   q.pole(.137*i,.111,1.304+h,.083,.027,0xffb557,M.GLOW,.005,5,false)
  }
 }else{
  for(let i=-1;i<2;i++){
   const y=i?1.806:2.158,r=i?.184:.227
   q.disk(i*.488,y,.046,r,r,0xa96c3d,M.STONE,11)
   q.disk(i*.488,y,.061,r*.851,r*.851,0xf3b859,M.GLASS,11)
   q.disk(i*.488,y,.068,r*.582,r*.582,i<0?0x3a6565:0x883939,M.MATTE,9)
   q.disk(i*.488,y,.075,r*.308,r*.308,0xe4d097,M.MATTE,8)
  }
  q.box(0,1.563,.163,.23,.092,.314,ash,M.METAL,31)
  q.pole(0,.171,1.609,.288,.064,0xffc479,M.GLOW,.109,6,'end')
 }
}
function restaurant(q,l,wolf){
 const c=wolf?0xe1cfb0:0xd37146
 room(q,W,3.055,8.511,c,wolf?0x806350:0xaf6741,0xaa967b)
 counter(q.sub(1.455,-5.346,pi/2),5.73,1.235,.708,0x6e442e,0x996544)
 for(let j=0;j<3;j++){
  const z=-1.371-2.313*j
  q.box(-1.372,.888,z,1.157,.089,.884,0xa07653,M.PLANK,31)
  q.box(-1.372,.527,z,.132,.715,.152,ink,M.METAL,31)
  if(l!==2)continue
  for(let s of [-1,1])chair(q.sub(-1.384,z+s*.681,s===1?pi:0,.161),j?1:2,0x613a29,'rail',cedar)
  alcove(q.sub(-2.35,z,pi/2),l,wolf)
  q.pole(-1.38,z,2.381,.68,.014,ash,M.METAL,.014,5,false)
  q.pole(-1.38,z,2.272,.174,.202,wolf?0x533d38:0xe48649,M.METAL,.071,7,'end')
  q.pole(-1.38,z,2.237,.033,.165,0xffc784,M.GLOW,.157,7)
 }
 if(l!==2)return
 const bar=q.sub(2.313,-5.822,pi/2),r=rng(wolf?406:408)
 bar.front(0,1.817,.027,4.672,1.751,wolf?0x57483f:0x824527,M.STUCCO)
 for(let i=0;i<3;i++){
  const y=1.198+i*.478
  bar.box(0,y,.141,4.681,.063,.326,cedar,M.PLANK,31)
  for(let j=0;j<14;j++){
   const a=(j-6.5)*.309+r.b(-.063,.071),h=r.b(.174,.265)
   const c=r.pick([0x634332,0x47765e,0x92612a,0xc29456,0xa48669])
   bar.box(a,y+.029+h*.5,.12,.091,h,.087,c,M.GLASS,29)
   bar.box(a,y+h+.072,.12,.043,.088,.047,c,M.GLASS,29)
  }
 }
 for(let i=0;i<4;i++){
  q.pole(.702,-3.279-1.204*i,.161,.679,.041,ash,M.METAL,.04,6,false)
  q.pole(.702,-3.279-1.204*i,.837,.079,.214,0x72452f,M.PLANK,.214,8)
 }
}
function display(q,l,n){
 const w=W-.228,b=3.087,c=n===410?0x735344:0x353535
 // The paving runs under the door track.
 q.box(0,.117,-.217,W,.089,.53,0xb3a799,M.CONCRETE,31)
 for(let s of [-1,1])q.box(s*(W-.134)*.5,b*.5,-.132,.138,b,.357,ash,M.STUCCO,15)
 const f=q.sub(0,-.238)
 if(!l)f.front(0,1.631,0,w,2.918,0x526265,M.GLASS)
 else{
  const single=n===410,door=single?1.026:1.825
  if(single)cobbler(f,l)
  else restaurant(f,l,n===406)
  const u=w-door
  entry(f,u/2,0,door,b,c,l,null,!single,2.514,.163)
  glazing(f,-door*.5-.025,u-.046,.308,b,2,c,l,0,2.514,.055,.441)
  f.box(-door*.5-.022,.205,.009,u-.037,.215,.141,c,M.METAL,31)
  if(l===2){
   const menu=f.sub(.244,.062)
   menu.front(0,1.681,0,.263,.369,0xf0ead2,M.MATTE)
   for(let j=0;j<8;j++)menu.front(0,1.782-j*.032,.004,.214-.055*(j%2),.009,ash)
   sign(menu,0,1.822,.005,.241,.049,single?'HOURS':'MENU',ash,'Serif',600,6)
  }
 }
 fan(q,l,n)
}
function sidewalkGoods(f,l){
 // The movable shoe shelf, rotating scarf stand and hat pegs at 410.
 const rack=f.sub(-11.79,-13.125,.037,.139)
 for(let s of [-1,1])rack.box(s*.541,.624,0,.058,1.206,.367,cedar,M.PLANK,31)
 for(let j=0;j<6;j++)rack.box(0,.086+j*.224,0,1.11,.033,.414,0xab7855,M.PLANK,31)
 const stand=f.sub(-14.209,-12.961,.203,.139)
 stand.pole(0,0,.029,1.677,.028,iron,M.METAL,.026,6)
 stand.pole(0,0,.011,.066,.241,iron,M.METAL,.237,7)
 if(l<2)return
 const r=rng(41049)
 for(let j=0;j<5;j++)for(let i=-1;i<=1;i++){
  const t=rack.sub(.322*i,.011,r.b(.217,.496),.103+j*.224),c=r.pick(shoeLeather)
  for(let s of [-1,1]){
   t.box(.056*s,.027,.006,.1,.049,.288,0xe2ceb5,M.MATTE,29)
   t.box(.056*s,.075,.043,.102,.065,.183,c,M.FABRIC,29)
   t.box(.056*s,.091,-.094,.096,.096,.093,c,M.FABRIC,29)
  }
 }
 for(let i=0;i<6;i++){
  const t=stand.sub(0,0,i*pi/3)
  const y=i%2?1.207:1.546
  t.box(0,y,.159,.032,.031,.317,iron,M.METAL,31)
  if(i%2){
   const c=r.pick([0xd3a96d,0xc39356,0xf6e3b9])
   t.pole(0,.271,y,.036,.206,c,M.FABRIC,.203,9)
   t.pole(0,.271,y+.034,.127,.129,c,M.FABRIC,.088,9,'end')
   t.pole(0,.271,y+.052,.034,.127,0x865235,M.FABRIC,.115,9,false)
  }else{
   const c=r.pick([0xc87f61,0xa8b196,0xe0b46a])
   t.box(0,y-.49,.239,.215,.989,.081,c,M.FABRIC,31)
   for(let j=1;j<5;j++)t.front(0,y-j*.187,.282,.215,.046,tint(c,.648),M.FABRIC)
  }
 }
}
function building(f,l){
 shell(f,-14.73,.36,-13.72,-44.31,5.308,amber)
 const q=frontage(f,-14.73,.36,-13.72),rear=f.sub(-7.185,-44.31,pi)
 q.box(0,4.161,-.141,15.094,2.389,.283,amber,M.STUCCO,45)
 cap(q,15.116,5.44,.282,0xe2b48b,.087,-.079)
 for(let i=-1.5;i<2;i++)q.box(i*4.917,1.515,-.144,.291,3.119,.331,amber,M.STUCCO,13)
 for(let [x,n]of bays)display(street(f,x),l,n)
 for(let p of mexican)patio(p,f,l)
 if(l){
  sidewalkGoods(f,l)
  cap(rear,15.114,5.372,.278,0xdcb18a,.088,-.104)
  for(let i of [-1,0,1]){
   service(rear,l,4.909*i-.733,0,0x88694e)
   shutter(rear,l,i*4.909+1.473,2.617,.069,.997,.853,ash)
   downpipe(rear,l,4.909*i+2.219,5.236)
  }
  const side=f.sub(-14.73,-29.015,pi/2)
  side.front(13.841,2.935,.009,2.764,4.31,0xc6764b,M.STUCCO)
  side.box(13.818,4.07,.047,1.576,.423,.096,0xe9c76c,M.METAL,29)
  sign(side,13.818,4.076,.102,1.398,.189,'SHOE REPAIR',0x634125,'Narrow',700,3)
  cap(side,30.58,5.398,.257,0xe4ba94,.105,-.073)
  for(let x of [-14.74,-.539,14.57])downpipe(side,l,x,5.287,.078,0xb88662)
  units(q,l,5.308,[[-4.926,-11.56,1.474,2.343,.888],[.746,-8.297,1.971,1.433,.733],
   [2.731,-18.711,1.463,2.242,.836],[4.123,-23.55,1.773,1.861,.802]])
 }
}
function walls(f,g){
 solids(g,f,[[-14.73,.36,-13.897,-44.31]])
 g.rect(f,-11.79,-13.125,1.118,.426,.031)
 g.post(f,-14.209,-12.961,.329)
 for(let p of mexican)patio(p,f,0,g)
}
export const threeFans=site(59424,building,walls,slab)
