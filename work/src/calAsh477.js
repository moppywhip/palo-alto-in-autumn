// A shallow one-storey pair in front of the higher commercial kitchen.
// Keep the little barber pole and the neon at the opposite ends of the row.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {room,counter,tablet,displayCase} from './display.js'
import {apron,site,deck,solids,frontage} from './calAshPlan.js'
import {patio} from './calAshPatios.js'
import {shell,cap,service,units,downpipe,shutter,ink,sash,enamel,cedar,aluminum} from './calAshMasonry.js'
import {barberPole,station,waiting} from './calAshSalon.js'
import {bay,slope,edgeLights,counterSign,chalk} from './calAshShop.js'
const yellow=0xdbc342,blue=0x188db8,red=0xc74233,green=0x298566,buff=0xe5d4b9,gray=0xa69e90
const hot=0x225d48,umber=0x694738,brick=0xa4674e
const a=-144.183,b=-136.698,join=-140.086,z=11.869
const pad=apron()
pad.slab(-155.359,-151.193,7.022,13.143,0xbfad92,M.CONCRETE,deck)
pad.slab(-151.19,-136.764,5.219,13.143,0xbfad92,M.CONCRETE,deck)
pad.slab(-144.658,-144.173,13.15,40.817,0xb3a089,M.CONCRETE,.157)
const magenta=0xb02843,sky=0x27365a
export const bagels=[{
 name:"Izzy’s Brooklyn Bagels",
 style:{table:yellow,legs:yellow,chairs:[yellow,green,red,blue],seat:'steel',coffee:true,steel:true,canopy:2.334},
 rows:[[-147.392,7.001,-.062,15,10,sky,1.285],[-144.786,7.142,.042,5,0],[-142.148,7.19,.089,15,0,magenta,1.332],
  [-145.449,10.098,-.128,5,5],[-150.359,7.119,.064,5,0]],
 flowers:[[-152.587,8.118,1.291,0x876340,pi/2,0],[-150.481,11.796,1.814,blue,.036,0,0xcb704a]]
},{
 name:"Izzy’s Brooklyn Bagels",
 style:{table:0x467258,legs:green,chairs:[0xbb7643,yellow,0xcb7e46],seat:'steel',round:true,steel:true,coffee:true},
 rows:[[-138.752,7.026,.061,5,0],[-136.887,7.865,.08,5,0]]
}]

function bagel(q,x,y,z,r,c){
 // A slightly lopsided ring with a narrow hole through the middle.
 q.ring(x,y,z,r*.46,r*.427,.47*r,c,M.MATTE,8,0,2*pi)
 q.disk(x,y,z-.024,r*.412,r*.359,tint(c,.427),M.MATTE,8)
 if(c===0xc89055||c===0xdfae70){
  for(let i=0;i<7;i++){
   const a=i*2.683
   q.front(x+r*.668*cos(a),y+r*.649*sin(a),z+.003,.009,.006,i%3?enamel:0x533f2e,M.MATTE)
  }
 }
}
function hotSign(q){
 const v=q.sub(.099,-.304)
 v.box(0,1.909,0,.981,.551,.036,0x151e20,M.METAL,31)
 for(let [y,text,c]of [[2.064,'HOT',0xff6749],[1.923,'FRESH',0x3ade96],[1.76,'BAGELS',0xff814e]])
  sign(v,0,y,.023,.796,.157,text,c,'Sans',680,1,true,true)
 for(let x of [-.362,.362])v.pole(x,0,2.187,.446,.009,sash,M.METAL,.009,4,false)
}
function shop(v,l,w){
 room(v,w-.127,3.176,8.071,0xd0ae82,0xa89074,0xc7b796)
 const q=v.sub(.798,-4.343,.115)
 counter(q,1.737,.828,.796,cedar,0xc1ae96)
 displayCase(q,0,0,1.633,.712,.611,.844,l,aluminum)
 if(l===2){
  const R=rng(477)
  for(let i=0;i<9;i++)for(let j=0;j<2;j++){
   const x=(i-4)*.164,y=.961+j*.304,z=.131+R.b(-.103,.096)
   bagel(q,x,y,z,.077,R.pick([0xb26837,0xdfae70,0xc89055,0xcc9342,0xc08a4c]))
  }
 }
 const right=v.sub(-.923,-4.536,.047)
 counter(right,1.56,1.032,.899,0x9c674b,0xeac494)
 tablet(right,-.324,.064,1.06,l)
 counterSign(right,l,.087,2.328,.235,1.195,.237,'ORDER HERE',enamel,0x882f24,'Sans',760,3)
 for(let x of [-.418,.591])right.pole(x,.211,2.437,.744,.009,sash,M.METAL,.009,5,false)
 counter(v.sub(0,-7.437),w-.298,.941,1.045,gray,aluminum,M.METAL)
 for(let i=0;i<3;i++){
  const x=(i-1)*1.197
  v.box(x,2.691,-7.913,1.126,.871,.042,0x332c26,M.METAL,29)
  v.front(x,2.691,-7.887,1.081,.823,0xe2dbc1,M.GLOW)
  if(l===2)sign(v,x,2.988,-7.881,.936,.104,['BAGELS','SPREADS','SANDWICHES'][i],0x7e2826,'Sans',730,4)
  for(let j=0;j<5;j++)v.front(x-.017*j,2.829-j*.103,-7.881,.833-.082*j,.019,umber)
 }
 for(let x of [-1.15,1.15])edgeLights(v,l,x,-2.679,3.144,1.304,3)
 // A chilled return for the house spreads, beside the cash register.
 const spreads=v.sub(-1.52,-2.839,-pi/2)
 counter(spreads,2.313,.983,.636,0x9f704f,aluminum)
 displayCase(spreads,0,0,2.289,.379,.591,.994,l)
 if(l===2)for(let i=-3;i<=3;i++){
  const x=i*.301
  spreads.pole(x,.015,1.021,.166,.119,enamel,M.GLAZE,.133,8,'end')
  spreads.pole(x,.015,1.177,.011,.119,[0xf0ddad,0xd9d391,0xdcbea1][(i+3)%3],M.MATTE,.112,8,'end')
  spreads.front(x,1.079,.141,.131,.041,hot,M.MATTE)
 }
 for(let i=0;i<3;i++){
  const t=v.sub(w*.5-.122,-1.438-1.131*i,pi/2)
  t.box(0,2.003,.019,.838,.704,.067,umber,M.PLANK,29)
  t.front(0,2.003,.062,.757,.624,enamel)
  t.front(0,2.011,.066,.619,.497,0x998779)
  for(let j=0;j<7;j++){
   const h=.201+.154*cos(j*1.886+i)
   t.front(.085*(j-3),1.764+h*.5,.069,.083,h,tint(umber,.641+.078*j),M.MATTE)
  }
 }
 hotSign(v)
}
function littleTable(f,l){
 const v=f.sub(-154.017,10.447,.07,deck)
 v.box(0,.531,0,.722,.062,.739,red,M.METAL,31)
 for(let s of [-1,1]){
  for(let t of [-1,1])v.box(s*.303,.251,t*.301,.057,.531,.06,red,M.METAL,15)
  const u=v.sub(s*.631,.016,s*pi/2)
  u.box(0,.279,0,.281,.042,.281,yellow,M.METAL,31)
  u.box(0,.422,-.125,.279,.241,.028,yellow,M.METAL,31)
  for(let s of [-1,1])u.box(s*.112,.136,0,.036,.26,.218,0xc6a43c,M.METAL,31)
 }
 // Two news boxes, then the older wire newspaper racks by the trees.
 for(let i=0;i<4;i++){
  const q=f.sub(-155.044+i*.648,12.381,pi,deck)
  const c=i===0?yellow:i===1?blue:gray
  q.box(0,.161,0,.466,.273,.371,c,M.METAL,31)
  q.box(0,.649,0,.576,.731,.496,c,M.METAL,31)
  if(l){
   q.box(0,.673,.239,.507,.527,.043,ink,M.METAL,31)
   q.front(0,.716,.265,.443,.372,0xc2b89e,M.MATTE)
   q.front(0,.821,.269,.357,.038,sash)
   q.front(-.112,.687,.269,.172,.128,0x717b78)
   for(let j=0;j<5;j++)q.front(.104,.751-j*.028,.269,.179,.008,ink)
   q.box(.193,.409,.278,.121,.033,.096,aluminum,M.CHROME,31)
  }
 }
}
function wallSign(q,l){
 // Food and drink motifs on the panel facing the bank parking lot.
 const v=q.sub(16.373,.052)
 v.box(0,1.733,0,4.184,1.953,.1,sash,M.METAL,29)
 if(!l)return
 const uv=pic('Izzy bagel preparations',393,178,(g,w,h)=>{
  g.fillStyle='#f7e8bc';g.fillRect(0,0,w,h)
  for(let [i,c]of ['#cf8b42','#bc7941','#8c4a34'].entries()){
   let x=70+124*i
   g.strokeStyle=c;g.lineWidth=31
   g.beginPath();g.ellipse(x,71,33,29,.12*(i+1),0,2*pi);g.stroke()
   const R=rng(47723+i)
   for(let n=0;n<32;n++){
    const a=R.b(0,2*pi),r=R.b(.812,1.207)
    g.fillStyle=n%3?'#fde3c6':'#442f21'
    g.fillRect(x+r*32*cos(a),71+r*26*sin(a),3,2)
   }
  }
  textFit(g,'FRESH BAGELS',w/2,141,328,24,'Serif',690,'#1a6043',6)
 })
 v.front(0,1.733,.058,4.093,1.837,0xffffff,M.SIGN,uv)
}
function barber(v,l,w){
 room(v,w-.083,2.909,7.814,0xf2dfbd,0xc5af91,0xe6cfad)
 for(let i=0;i<3;i++){
  const p=v.sub(-w/2+.056,-1.475-i*2.216,-pi/2)
  station(p,l,0x692f2c,true,false,(.107-i*.084))
  v.box(.072,2.854,-1.507-i*2.223,1.371,.084,.243,0xfff2d9,M.GLOW,47)
 }
 waiting(v.sub(w*.5-.331,-2.401,pi/2),l,1.951,0x423936)
 counter(v.sub(.793,-6.479),1.298,1.023,.728,cedar,0xbfb7a1)
 v.disk(.38,2.068,-7.797,.332,.332,ink,M.METAL,16)
 v.disk(.38,2.068,-7.782,.301,.301,enamel,M.MATTE,16)
 for(let [c,d]of [[.135,.166],[-.109,.071]])v.pipe([.38,2.067,-7.763],[.38+c,2.067+d,-7.763],.018,sash,M.METAL,.018,4,false)
}
function building(f,l){
 const q=shell(f,a,b,z,24.014,3.461,buff),s=f.sub(a,0,pi/2),width=b-a
 q.box(0,3.364,-.107,width,.837,.213,buff,M.STUCCO,61)
 cap(q,width+.059,3.835,.273,tint(buff,.74),.076,-.096)
 const r=f.sub((a+b)/2,32.343)
 r.box(0,2.582,0,width,5.166,16.756,0xd2c7b9,M.STUCCO,31)
 const p=frontage(f,a,join,z)
 const u=frontage(f,join,b,z)
 for(let x of [a+.062,join,b-.072])f.box(x,1.604,z+.029,.151,3.193,.272,0xa59a87,M.STUCCO,15)
 const vv=bay(p,l,p.len-.116,3.025,.123,brick,aluminum,.441,1.139,1,2,2.435,'477',M.BRICK)
 const vv0=bay(u,l,u.len-.099,3.014,.136,0xbd8866,enamel,1.079,1.049,-1,2,2.477,'475',M.BRICK)
 slope(p.sub(0,.026),l,p.len-.019,3.736,1.073,.947,hot,"IZZY’S BROOKLYN BAGELS",0xfff7da,'Serif',.544,.112)
 slope(u.sub(0,.024),l,u.len-.027,3.731,.971,.913,0x625b4c,["CAMPUS","BARBER SHOP"],enamel,'Sans',.578,.124)
 barberPole(u.sub(-1.582,.258),l)
 if(l){
  shop(vv,l,p.len-.174)
  barber(vv0,l,u.len-.163)
  sign(vv,1.351,2.036,.017,.438,.136,'OPEN',0xff6747,'Sans',750,1,true)
  sign(vv0,.326,1.732,.031,1.538,.147,'BARBER SHOP',0xffedd6,'Serif',670,1)
  wallSign(s,l)
  service(s,l,27.799,.058)
  service(s,l,37.733,.064)
  shutter(s,l,23.365,2.487,.052,1.017,.676,0x948367)
  shutter(s,l,35.162,2.639,.072,1.754,1.116,0x8b816a)
  downpipe(s,l,18.142,3.471)
  downpipe(s,l,25.113,5.123)
  downpipe(s,l,39.959,5.147)
  const rear=r.sub(0,8.377)
  service(rear,l,-2.266,.039)
  shutter(rear,l,1.984,2.386,.073,1.136,.841,0x8c8272)
  units(f,l,3.461,[[-142.084,22.83,1.818,1.309,1.244]])
  units(f,l,5.177,[[-138.372,29.653,1.771,3.194,.893],[-140.151,33.844,1.987,2.124,.788],
   [-139.489,37.77,1.735,2.32,.742],[-143.121,26.652,1.092,2.02,.37]])
 }
 for(let p of bagels)patio(p,f,l)
 littleTable(f,l)
 const trash=f.sub(-144.124,5.714,.095,deck)
 trash.box(0,.453,0,.672,.856,.681,0x325e4f,M.METAL,31)
 trash.box(0,.922,0,.638,.171,.638,0x1f2422,M.METAL,15)
 trash.box(0,1.029,0,.723,.065,.714,0x346553,M.METAL,31)
 chalk(f.sub(-144.934,12.434,pi+.33,.157),l,"Izzy’s",['Wild lox','Bagels','Coffee'],hot)
}
function walls(f,g){
 solids(g,f,[[a,b,z+.036,40.734],[-155.403,-152.814,12.071,12.686],[-155.057,-152.987,10.139,10.769]])
 for(let p of bagels)patio(p,f,0,g)
 g.post(f,-144.934,12.434,.319)
 g.rect(f,-144.124,5.714,.691,.687,.062)
}
export const brooklyn=site(59727,building,walls,pad)
