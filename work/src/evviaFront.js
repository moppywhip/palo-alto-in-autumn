// Sash lights, a single solid-bottom door and the narrow rusted blade.
// Entrance, kitchen and roof all use the measured diagonal street wall.
import {segment} from './mesh.js'
import {pi,TAU,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glass} from './display.js'
import {evvia,evviaDoor} from './evviaPlan.js'
const walnut=0x7c4524,mahogany=0x61311c,cedar=0xb56b31,plaster=0xe6b775
const brass=0xb69868,cream=0xf5d895,iron=0x342d2d
const wood=M.PLANK,stone=M.STONE,stucco=M.STUCCO,metal=M.METAL
function sheet(){
 return pic('420 posted menu',161,251,(g,w,h)=>{
  g.fillStyle='#f8edcf';g.fillRect(0,0,w,h)
  textFit(g,'EVVIA',w/2,23,103,19,'Fraunces',600,'#643417',16)
  textFit(g,'ESTIATORIO',w/2,41,88,8,'Sans',400,'#904227',12)
  for(let [i,title]of ['MEZETHES','HORIATIKI','MOUSSAKA','ARNISIA PAIDAKIA','GLYKA'].entries()){
   let y=61+34*i
   textFit(g,title,w/2,y,125,10,'Narrow',500,'#30221b',2)
   g.fillStyle='#6e5746'
   for(let j=0;j<3;j++)g.fillRect(22+4*j,y+10+3*j,117-8*j,1.4)
  }
  textFit(g,'420 EMERSON',w/2,234,83,8,'Sans',500,'#682d15',4)
 })
}
function rust(){
 return pic('420 forged iron',294,136,(g,w,h)=>{
  g.fillStyle='#71422a';g.fillRect(0,0,w,h)
  let r=rng(42003)
  for(let j=0;j<2700;j++){
   g.fillStyle=r.pick(['#1c121425','#e9b47e22','#91551f33','#deb05f18','#45161825'])
   g.fillRect(r()*w-4,r()*h-8,1+8*r(),1+21*r())
  }
  for(let i of [35,255])for(let j=0;j<6;j++){
   g.fillStyle='#35212038';g.fillRect(i-6+2*j,-2,3,9+r()*24)
  }
 })
}
function evviaBlade(t,l){
 const q=t.sub(0,.979,pi/2,2.592),w=1.339,h=.629
 q.box(0,0,0,w,h,.046,0x6b422c,metal)
 const a=t.sub(0,.056)
 a.box(0,3.003,.753,.038,.045,1.581,iron,metal)
 a.box(0,3.038,.035,.071,.502,.039,iron,metal)
 a.beam([0,3.267,.053],[0,3.019,.692],.028,.033,iron,metal)
 for(let u of [-1,1]){
  let p=q.sub(u*.512,0)
  p.box(0,.306,0,.098,.062,.082,iron,metal)
  p.pole(0,0,h/2,.121,.016,iron,metal,.016,5)
  if(l===2)p.ring(0,.36,.019,.025,.052,.011,0x675442,metal,9,0,TAU)
 }
 for(let s of [-1,1]){
  const f=q.sub(0,0,s<0?pi:0)
  f.front(0,0,.024,w-.008,h-.008,0xe8dbc1,M.SIGN,rust())
  for(let [z,c]of [[.029,0x201710],[.047,0xa08765]]){
   const edge=(x,y,u,v,d=.023)=>f.beam([x,y,z],[u,v,z],d,.013,c,metal)
   // Crescent E, pointed Vs with short serifs, a long I and trailing A.
   f.ring(-.486,.013,z+.011,.109,.112,.023,c,metal,21,.186*pi,1.688*pi)
   edge(-.593,.021,-.373,.02)
   for(let x of [-.201,.084]){
    edge(x-.104,.119,x-.001,-.111,.031)
    edge(x-.001,-.111,x+.096,.121,.022)
    edge(x-.136,.121,x-.061,.121,.018)
    edge(x+.059,.121,x+.117,.121,.018)
   }
   edge(.311,.126,.311,-.123,.028)
   for(let y of [-.121,.128])edge(.268,y,.357,y,.016)
   edge(.344,-.183,.504,.139)
   edge(.501,.139,.631,-.116,.031)
   edge(.448,.126,.536,.126,.018)
   edge(.426,-.004,.581,-.004,.017)
  }
 }
}
function lamp(f,x){
 f=f.sub(x,.012)
 f.box(0,2.024,.049,.074,.388,.089,iron,metal)
 f.pipe([0,1.833,.081],[0,2.303,.146],.067,0x49382c,metal,.141,11)
 f.pole(0,.149,2.289,.031,.131,0xfdc176,M.GLOW,.117,10)
}
function movingDoor(f,l){
 const w=evvia.opening,H=2.728,q=evviaDoor(f),a=q.sub(w/2,0)
 q.box(0,.016,0,w+.173,.032,.221,0x8b7458,metal)
 q.box(0,H+.037,0,w+.171,.113,.132,mahogany,wood)
 for(let s of [-1,1])q.box(s*w/2,H/2,0,.082,H,.159,mahogany,wood)
 const first=f.b.vi
 glass(q,0,w-.136,.726,H-.118,0,.268)
 q.box(0,.373,0,w-.078,.637,.086,walnut,wood)
 q.box(0,.372,.049,w-.239,.459,.021,0x965334,wood)
 for(let y of [.103,.746,1.376,2.005,2.646])q.box(0,y,0,w-.084,y===1.376||y===2.005?.061:.104,.101,walnut,wood)
 for(let s of [-1,1])q.box(s*(w/2-.088),1.361,0,.103,H-.093,.117,walnut,wood)
 if(l)for(let t of [-1,1]){
  q.pole(-.448,t*.118,.836,.696,.021,brass,M.CHROME,.021,9)
  for(let y of [.874,1.49])q.pipe([-.449,y,t*.059],[-.449,y,t*.121],.021,brass,metal)
  q.pipe([.11*t,.519,-.044],[.11*t,.521,.044],.018,iron,metal)
 }
 for(let j=first;j<f.b.vi;j++){
  f.b.v[j*5+3]=4096+a.x
  f.b.v[j*5+4]=4096+a.z
 }
 const qh=q.sub(0,0,0,H+.068)
 qh.box(0,.087,0,w+.026,.206,.176,plaster,stucco)
 sign(qh,0,.074,.093,.48,.132,'420',iron,'Fraunces',570,9)
 q.flat(0,.005,-.576,1.166,.972,0x482823,M.FABRIC)
}
function sash(v,w,H,l,closed){
 // Three horizontal lights over a panelled kneewall. The outer leaves
 // are closed. Two centre sections stand open to the dining room.
 v.box(0,.393,0,w,.747,.093,walnut,wood)
 if(l){
  v.box(0,.398,.046,w-.132,.569,.023,cedar,wood)
  v.box(0,.396,.063,w-.168,.527,.017,0x935126,wood)
 }
 glass(v,0,w-.064,.747,H-.061,.013,.258)
 for(let x of [-1,1])v.box(x*(w/2-.031),H/2,0,.062,H,.133,walnut,wood)
 for(let y of [.083,.764,1.464,2.152,H-.036])v.box(0,y,0,w-.032,.07,.144,closed?mahogany:walnut,wood)
 if(l===2)for(let y of [.787,1.489,2.177])v.front(0,y,.074,w-.06,.012,0xe3914f,wood)
}
function front(f,l){
 const w=evvia.half,H=2.849
 f.box(0,3.616,-.178,w*2,1.602,.388,plaster,stucco)
 f.box(0,4.384,-.146,w*2+.059,.108,.557,cream,stone)
 f.box(0,4.453,-.142,w*2+.094,.047,.608,0xb7a175,metal)
 f.box(0,2.99,.022,w*2,.096,.201,cream,stucco)
 const spans=[[-7.5214,-6.962],[-1.058,-.637],[5.238,5.483],[7.111,7.5214]]
 for(let [u,v]of spans){
  const t=f.sub((u+v)*.5,0),isDoor=u>5
  t.box(0,1.416,-.2,v-u,2.861,.436,plaster,stucco)
  t.box(0,.089,-.162,v-u+.038,.194,.399,0xc48f5d,stone)
  if(!isDoor){
   t.box(0,2.967,.176,.239,.123,.499,cream,stucco)
   t.beam([0,2.644,.028],[0,2.931,.333],.147,.186,cream,stucco)
  }
 }
 for(let i=0;i<2;i++){
  const a=spans[i][1],b=spans[i+1][0],W=b-a,t=f.sub((a+b)/2,-.187),pitch=(W-.121)/8
  for(let s of [-1,1])t.box(s*(W/2-.043),1.42,0,.102,2.869,.179,mahogany,wood)
  t.box(0,H-.026,0,W,.138,.196,mahogany,wood)
  t.box(0,.042,0,W,.083,.191,mahogany,wood)
  // Discreet safety pane across the opening between the jambs.
  glass(t,0,pitch*2,.083,2.746,0,.055)
  for(let j=0;j<8;j++){
   if(j===3||j===4)continue
   const v=t.sub(pitch*(j-3.5),0)
   sash(v,pitch-.003,H-.065,l,j===7)
   if(l&&i===1&&j>=6){
    const s=v.sub(0,.037)
    s.front(0,1.112,.04,.417,.569,0xf2efe0)
    s.front(0,1.323,.041,.355,.082,j===6?0x15646a:0x465457)
    if(j===7){
     s.beam([-.118,1.139,.044],[-.051,1.066,.044],.034,.012,0x38765a)
     s.beam([-.051,1.066,.044],[.113,1.232,.044],.038,.012,0x38765a)
    }else for(let e of [-1,1])for(let h=0;h<3;h++)s.front(e*.089,.93+h*.137,.044,.154,.121,e>0?0x63a598:0x5596ad)
    for(let h=0;h<3;h++)s.front(0,.864+h*.023,.046,.281,.009,0x516861)
   }
   if(l===2&&j%2===0){
    v.pole(.348,-.077,.928,.179,.012,brass,metal)
    for(let y of [.313,1.625,2.446])v.pole(-pitch/2,-.076,y,.112,.019,brass,metal)
   }
  }
  const c=t.sub(0,-.147)
  c.pole(0,0,2.375,.617,.009,iron,metal)
  c.pole(0,0,2.271,.169,.137,0x393330,metal,.027,10)
  c.pole(0,0,2.244,.039,.134,0x2b2927,metal,.142,10)
  c.pole(0,0,2.241,.009,.124,0xffd591,M.GLOW,.11,11)
 }
 f.box(5.559,1.418,-.424,.268,2.859,.114,plaster,stucco)
 f.box(7.008,1.419,-.339,.224,2.852,.189,plaster,stucco)
 movingDoor(f,l)
 f.box(5.519,1.536,-.181,.343,.582,.417,walnut,wood)
 f.front(5.519,1.536,.031,.291,.521,0xf6e8c9,M.SIGN,sheet())
 for(let x of [7.254,5.359])lamp(f,x)
 evviaBlade(f.sub(5.196,.055),l)
 // The old sidewalk canopy ends before the door and name board.
 const t=f.sub(-1.324,.063)
 for(let r of [0,1])t.box(0,3.478,r*2.766,11.977,.137,.139,0xbbae93,metal)
 for(let i=0;i<=15;i++){
  let x=(i-7.5)*.791
  t.box(x,3.517,1.387,.051,.107,2.859,0xe3d8bd,metal)
  if(i<15){
   t.flat(x+.396,3.552,1.389,.761,2.752,0x300000,78)
   if(i%4===1)t.pipe([x,3.952,.011],[x,3.538,2.674],.014,brass,metal)
  }
 }
}

// A shallow run of roof drains west to the lower service wing. The
// front and back light wells each cut a real hole through to daylight.
export const skylights=[7.104,11.992],crossBeams=[3.456,6.085,8.364,10.84,13.188]
function well(f,l,W,d,y){
 const c=0xbaa888
 for(let s of [-1,1]){
  f.box((W/2+.061)*s,y+.326,0,.122,.791,d+.232,c,stucco)
  f.box(0,y+.326,(d/2+.061)*s,W,.791,.122,c,stucco)
  f.box((W/2+.026)*s,y-.027,0,.111,.089,d+.205,walnut,wood)
  f.box(0,y-.027,(d/2+.026)*s,W+.054,.089,.111,walnut,wood)
  f.box((W/2+.06)*s,y+.74,0,.159,.196,d+.291,iron,metal)
  f.box(0,y+.74,(d/2+.06)*s,W+.149,.196,.159,iron,metal)
  const p=(x,z,h)=>f.p(W*x,y+h,d*z)
  f.b.quad(p(.53*s,.528*s,.813),p(-.53*s,.528*s,.813),p(-.53*s,0,.997),p(.53*s,0,.997),0x490000,78,undefined,[0,0,1,1])
  f.b.tri(p(.527*s,.528,.812),p(.527*s,-.528,.812),p(.527*s,0,.997),iron,metal)
  if(l)for(let j=-2;j<=2;j++)f.beam([W*.264*j,y+.817,.534*d*s],[W*.264*j,y+1.002,0],.034,.031,iron,metal)
 }
}
function ceilingPanel(f,x1,x2,d1,d2,H){
 f.box((x1+x2)/2,H+.028,-(d1+d2)/2,x2-x1,.056,d2-d1,0xd8bb89,stucco,32)
}
const xy=(q,x,z)=>{const [u,,v]=q.p(x,0,z);return [u,v]}
function returnWalls(f,l,r){
 const b=f.b,t=r[4],E=16.752,G=evvia.half,H=3.448
 const south=segment(b,t[2],t[3],t[4],t[5]),len=south.len
 const S=xy(south,len/2-E,0),N=xy(f,G,-E),K=xy(f,G,-21.5)
 const southWall=segment(b,...S,t[4],t[5])
 const southWing=segment(b,t[2],t[3],...S),join=segment(b,...N,...S)
 const back=segment(b,...K,t[2],t[3])
 for(let q of [southWall,southWing,back,join]){
  let h=q===southWing||q===back?3.354:q===southWall?4.333:4.149
  q.front(0,h/2,0,q.len,h,0xc9b292,stucco,null,[.573,.597,.872,.935])
  q.box(0,h+.05,-.022,q.len,.109,.191,0x9c9583,metal)
  if(q!==join){
   q.front(0,.308,.015,q.len,.544,0x8b7866,M.STONE)
   if(l===2)for(let s of [-1,1]){
    const x=s*(q.len/2-.218)
    q.pole(x,.062,.096,h-.158,.056,0x9f9c87,metal,.063,8)
    for(let y of [.67,1.173,2.837])q.box(x,y,.057,.147,.047,.15,0xb2b19f,metal)
   }
  }
 }
 b.poly([[...S,...N,...K,t[2],t[3]]],3.146,0x938a80,M.ROOF)
 b.poly([[...S,t[4],t[5],t[6],t[7],...N],...skylights.map(a=>[-1,1].flatMap(s=>[...xy(f,1.331*s,-a+.739*s),...xy(f,1.331*s,-a-.739*s)]))],4.096,0x988d81,M.ROOF)
 f.box(0,3.276,-E+.031,G*2-.007,1.337,.073,0xaf9e88,stucco)
 // Match the low back in the lane without arbitrary shop lettering.
 for(let x of [-5.58,3.131]){
  let q=back.sub(x,.034)
  q.box(0,1.246,0,1.296,2.291,.076,0x514e46,metal)
  q.box(0,1.254,.038,1.17,2.146,.044,0x777365,metal)
  if(!l)continue
  q.box(0,1.466,.084,.646,.563,.042,0x38434a,metal)
  if(l===2)for(let j=-4;j<=4;j++)q.box(0,1.466+.063*j,.118,.607,.022,.058,0x6d6b62,metal)
  q.pole(.441,.136,.878,.31,.018,0xc3c1b0,metal)
  q.box(0,2.497,.134,.376,.085,.254,0x544b43,metal)
  q.box(0,2.453,.134,.27,.036,.117,0xe3c27d,M.GLOW)
 }
 f.box(0,1.786,-evvia.depth-.063,14.831,3.582,.126,0xce9859,stucco)
 for(let s of [-1,1]){
  f.box(s*7.394,1.804,-7.704,.142,3.629,14.932,plaster,stucco)
  f.box(s*7.312,.077,-7.6,.031,.156,14.854,walnut,wood)
 }
 const w=2.618,d=1.451
 ceilingPanel(f,-7.41,-w/2,.078,15.122,H)
 ceilingPanel(f,w/2,7.41,.078,15.122,H)
 let j=.078
 for(let a of skylights){
  ceilingPanel(f,-w/2,w/2,j,a-d/2,H)
  well(f.sub(0,-a),l,w,d,H)
  j=a+d/2
 }
 ceilingPanel(f,-w/2,w/2,j,15.122,H)
 if(!l)return
 // Conduits, ventilators and kitchen ducts from the county point cloud.
 const grill=0xb3afa3,controls=0x50565a
 for(let [x,a,w,d,h]of [[2.849,6.259,2.762,2.54,1.343],[3.802,9.177,2.091,1.545,.667],[-3.855,13.655,1.669,.684,.391]]){
  const q=f.sub(x,-a,0,3.95)
  q.box(0,.087,0,w+.113,.159,d+.119,controls,metal)
  q.box(0,h/2+.045,0,w,h,d,grill,metal)
  q.box(0,h+.043,0,w+.081,.072,d+.062,0x8e897d,metal)
  if(l===2){
   const X=w*.412,D=d*.393
   q.front(0,h*.52,d*.5+.002,X*2,h*.633,controls,metal)
   for(let j=-4;j<=4;j++)q.box(0,h*(.52+.071*j),d*.5+.016,X*2,.022,.048,grill,metal)
   for(let a of [-1,1]){
    q.pole(X*a*.601,0,h+.081,.04,D*.711,controls,metal,D*.813,10)
    q.pole(X*a*.601,0,h+.119,.03,D*.253,grill,metal,D*.162,9)
   }
  }
 }
 for(let [x,a,h]of [[-.743,9.967,1.125],[-3.042,10.771,.618],[-3.864,5.71,1.017],[-4.513,5.84,.766],[4.265,3.107,.814],[-4.107,14.523,.441]]){
  const q=f.sub(x,-a,0,3.944)
  q.pole(0,0,.013,h,.123,grill,metal,.123,9)
  q.pole(0,0,h-.086,.122,.247,controls,metal,.258,10)
  q.pole(0,0,h+.041,.101,.315,grill,metal,.166,10)
 }
}
export function evviaFront(f,l,r){
 returnWalls(f,l,r)
 front(f,l)
}
