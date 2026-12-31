// Paired stops at California. VTA route numbers face approaching
// traffic. The thinner Marguerite placard is on the sidewalk side.
import {M,pi} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {seatRow} from './benches.js'
import {glass} from './display.js'

const metal=0xbabbb2,steel=0x949795,rail=0x626565,iron=0x393a39,paper=0xf8f8f0
function flag(stop){
 return pic('ECR VTA '+stop,184,262,(c,w,h)=>{
  const rect=(x,y,W,H,color)=>{c.fillStyle=color;c.fillRect(x,y,W,H)}
  const line=(s,y,width,ht,color,weight=720)=>textFit(c,s,w/2,y,width,ht,'Narrow',weight,color,1)
  rect(0,0,w,h,'#ecefe7')
  line('VTA',19,84,32,'#1e5382')
  rect(0,40,w,92,'#ba2a41')
  rect(0,132,w,88,'#147eb2')
  const target=stop===60335?'EASTRIDGE':'PALO ALTO'
  line('522',76,159,69,'#fff')
  line('RAPID  '+target,116,168,19,'#fff')
  line('22',161,113,64,'#fff')
  line(target,203,162,23,'#fff')
  line('STOP  '+stop,238,166,24,'#134b76')
 })
}
function shuttle(id){
 return pic('ECR Marguerite '+id,238,102,(c,w,h)=>{
  c.fillStyle='#f8f2de';c.fillRect(0,0,w,h)
  c.fillStyle='#8c1d30';c.fillRect(0,0,w,43)
  textFit(c,'Marguerite',w/2,21,w-23,37,'Serif',675,'#fff')
  textFit(c,'RP   SE',75,72,119,44,'Sans',685,'#821a2e')
  textFit(c,String(id),188,72,63,28,'Narrow',643,'#3c4043')
 })
}
function routeCase(q,l){
 q.box(0,1.628,-.036,.437,.663,.095,rail,M.METAL,63)
 q.front(0,1.633,.017,.403,.601,paper,M.MATTE)
 q.front(0,1.895,.021,.396,.073,0x154479,M.MATTE)
 if(!l)return
 sign(q,0,1.892,.024,.361,.052,'EL CAMINO REAL',paper,'Sans',650,0)
 for(let s of [-1,1]){
  q.front(s*.095,1.817,.023,.171,.057,s===1?0x1e7798:0xab283b,M.MATTE)
  sign(q,s*.095,1.819,.025,.122,.051,s===1?'22':'522',paper,'Sans',660,1)
  if(l===2)for(let j=0;j<14;j++){
   const u=s*.096,v=1.766-j*.026
   q.front(u,v,.023,.157,.003,j%3?steel:iron,M.METAL)
   q.front(u-.061,v+.012,.024,.027,.011,0x435861,M.MATTE)
  }
 }
 q.box(0,1.991,-.024,.482,.046,.173,steel,M.METAL,63)
}
function pole(q,l,stop,side){
 const shade=l?10:6
 const bands=stop===60335?.115:.051
 if(stop===60512){
  q.pole(0,0,.001,3.044,.034,metal,M.METAL,.031,shade,'end')
  q.pole(0,0,.001,.118,.068,steel,M.METAL,.049,shade,'end')
  q.pole(0,0,3.021,.071,.039,steel,M.METAL,.033,shade,'end')
 }
 const face=q.sub(-.197-bands,0),alt=q.sub(.239+bands,0)
 face.box(0,2.769,0,.425,.632,.079,steel,M.METAL)
 alt.box(0,2.733,0,.505,.227,.041,paper,M.METAL)
 for(let s of [-1,1]){
  const r=face.sub(0,0,s===1?0:pi)
  sign(r,0,2.771,.043,.406,.605,flag(stop))
  if(l){
   sign(alt.sub(0,0,s===1?0:pi),0,2.731,.024,.493,.209,shuttle(side))
   for(let y of [2.49,3.048])r.disk(.166*s,y,.048,.008,.006,iron,M.METAL,6)
  }
 }
 if(l){
  const v=q.sub(bands-.051,0,-pi/2)
  v.box(0,1.101,.031,.072,.076,.022,0x286b9a,M.METAL,63)
  sign(v,0,1.115,.045,.057,.024,'BUS',paper,'Sans',680,0)
  routeCase(v.sub(0,.111),l)
  for(let h of [1.423,1.751,2.708,2.777])q.pole(0,0,h,.039,bands,rail,M.METAL,bands,shade,false)
  q.box(.019,2.717,0,.799,.055,.043,steel,M.METAL,47)
 }
}
function slats(q,l,g,name){
 const width=1.984
 if(g){
  seatRow(g,q,name,2,.872,.466)
  g.rect(q,0,.012,width,.472,.04)
  return
 }
 for(let i of [-1,1]){
  const x=i*.717
  q.box(x,.225,0,.078,.443,.133,rail,M.METAL,15)
  q.box(x,.396,-.011,.078,.064,.474,rail,M.METAL,15)
  q.beam([x,.402,-.144],[x,.918,-.359],.064,.061,rail,M.METAL)
  if(l)q.box(x,.028,0,.169,.054,.219,steel,M.METAL,31)
 }
 for(let i=0;i<5;i++){
  const c=i%2?0xbebfbe:0xcacdcc
  q.box(0,.446,-.183+i*.097,width,.041,.088,c,M.METAL,31)
  q.box(0,.516+i*.091,-.201-i*.04,width,.084,.046,c,M.METAL,63)
 }
 if(l)for(let s of [-1,1]){
  q.box(.989*s,.443,.012,.042,.053,.494,steel,M.METAL,31)
  q.beam([.991*s,.473,-.196],[.991*s,.933,-.389],.047,.055,steel,M.METAL)
 }
}
export function northbound(f,l,g){
 const sign=f.sub(-181.091,-37.508,0,.134)
 if(g)g.post(sign,0,0,.069)
 else pole(sign,l,60512,126)
 slats(f.sub(-177.844,-30.718,pi/2,.143),l,g,'El Camino and California, northbound')
}
// Black arched arms along the western curb. The wide shoe, tapered
// shaft and curved tube under the main arm show in the sky at the stop.
const charcoal=0x393c43,cap=0x52575a
export function cobra(f,l,g,x,z){
 if(g){g.post(f,x,z,.174);return}
 const q=f.sub(x,z,0,.133),n=l===2?10:7
 q.pole(0,0,-.019,.143,.203,charcoal,M.METAL,.184,n,'end')
 q.pole(0,0,.119,.311,.159,charcoal,M.METAL,.108,n,'end')
 q.pole(0,0,.317,8.115,.11,charcoal,M.METAL,.067,n,'end')
 q.pole(0,0,8.412,.096,.083,cap,M.METAL,.073,n,'end')
 const arm=[[0,8.316],[.577,8.879],[1.269,9.257],[1.998,9.494],[2.686,9.526]]
 function arch(points,r){
  for(let i=1;i<points.length;i++)
   q.pipe([...points[i-1],0],[...points[i],0],r,charcoal,M.METAL,r,l===2?7:5,false)
 }
 arch(arm,.048)
 if(l){
  arch([[0,7.975],[.568,8.667],[1.264,9.173],[1.987,9.49]],.026)
  for(let h of [8.004,8.318])q.pole(0,0,h,.077,.083,cap,M.METAL,.086,n,false)
 }
 q.box(2.741,9.528,0,.523,.122,.231,cap,M.METAL,63)
 q.pole(2.891,0,9.371,.139,.171,cap,M.METAL,.207,n,false)
 q.pole(2.891,0,9.509,.112,.208,cap,M.METAL,.104,n,'end')
 q.pole(2.89,0,9.276,.106,.112,0xffedc6,M.GLOW,.163,n,true)
 if(l>1)q.pipe([2.697,9.392,0],[3.054,9.392,0],.012,iron,M.METAL,.012,4,false)
}
function shelter(q,l,g){
 const bench=q.sub(.414,-.133)
 slats(bench,l,g,'El Camino and California, southbound')
 if(g){
  g.rect(q,0,-.587,3.807,.083,.065)
  g.rect(q,-1.844,-.132,.096,.96,.046)
  return
 }
 const H=2.213,black=0x222b30
 q.box(0,H+.038,.011,3.976,.131,1.532,black,M.METAL,63)
 q.box(0,H+.116,.052,3.893,.058,1.396,cap,M.METAL,31)
 q.box(0,1.008,-.604,3.635,1.429,.062,0x2b3c42,M.METAL,63)
 for(let x of [-1.844,-.622,.622,1.844]){
  q.box(x,1.076,-.599,.097,2.171,.102,black,M.METAL,15)
  if(l){
   q.box(x,.05,-.598,.171,.092,.179,charcoal,M.METAL,31)
   q.box(x,2.132,.021,.088,.114,1.43,black,M.METAL,47)
  }
 }
 for(let a of [-1,1])q.box(-1.84,1.168,-.124+a*.467,.093,2.013,.089,black,M.METAL,15)
 q.box(-1.844,1.121,-.15,.066,1.728,.916,0x2e4045,M.METAL,63)
 if(!l)return
 glass(q,0,3.603,.193,2.135,-.555,.576)
 glass(q.sub(-1.803,-.167,-pi/2),0,.843,.207,2.104,0,.561)
 q.box(0,2.131,.273,1.398,.031,.135,0xffefc5,M.GLOW,47)
 // Route strip in the back panel, with a narrow purple cap rail
 // and stop name as seen from an approaching bus.
 q.front(.97,H+.046,.782,1.908,.098,0x655787,M.METAL)
 sign(q,.969,H+.044,.79,1.784,.061,'EL CAMINO  •  CALIFORNIA',paper,'Sans',650,1)
 q.box(-1.197,1.527,-.527,.97,.799,.079,iron,M.METAL,63)
 q.front(-1.193,1.52,-.484,.916,.718,paper,M.MATTE)
 q.front(-1.193,1.805,-.478,.916,.132,0x33618e,M.MATTE)
 sign(q,-1.198,1.805,-.473,.794,.083,'VTA  •  22 / 522',paper,'Sans',710,4)
 for(let i=0;i<2;i++){
  const y=1.395+.157*i
  q.front(-1.199,y,-.48,.776,.024,i?0xc72f39:0x1b7da8,M.MATTE)
  for(let j=0;j<(i?4:7);j++)q.disk(-1.566+.124*j*(i?2:1),y,-.473,.023,.011,iron,M.METAL,6)
 }
 sign(q,-1.192,1.245,-.478,.799,.065,'PALO ALTO    •    SAN JOSÉ',iron,'Sans',610,2)
 const side=q.sub(-1.887,-.156,pi/2)
 side.front(0,1.385,.026,.704,.461,0x296c64,M.MATTE)
 sign(side,0,1.399,.031,.617,.225,'VTA',paper,'Sans',740,2)
}
function news(q,l,g){
 if(g){g.rect(q,0,.02,2.169,.573,.037);return}
 const red=0x9e333a,blue=0x2578aa,green=0x355248
 const drop=q.sub(.822,0)
 drop.box(0,.559,0,.463,1.12,.529,red,M.METAL,31)
 drop.box(0,1.083,-.06,.454,.184,.419,red,M.METAL,31)
 if(l){
  drop.front(0,.986,.266,.39,.059,iron,M.METAL)
  drop.disk(0,.742,.271,.116,.017,paper,M.METAL,12)
  drop.disk(0,.74,.284,.045,.012,red,M.METAL,8)
  drop.box(0,.385,.271,.042,.506,.014,paper,M.METAL,15)
 }
 for(let [x,w,c]of [[.271,.604,blue],[-.536,.989,green]]){
  const v=q.sub(x,0)
  v.box(0,.251,-.053,.155,.499,.192,c,M.METAL,15)
  v.box(0,.027,-.049,.328,.053,.349,cap,M.METAL,31)
  v.box(0,.891,0,w,.901,.585,c,M.METAL,31)
  if(!l)continue
  v.front(0,.842,.294,w-.086,.489,0x253039,M.WINDOW)
  v.front(0,.834,.299,w-.152,.418,0xcccebb,M.MATTE)
  v.box(0,1.169,.313,.234,.036,.065,iron,M.METAL,31)
  sign(v,0,1.27,.298,w-.059,.067,'FREE',paper,'Sans',710,1)
  for(let i=0;i<5;i++)v.front(0,.921-i*.059,.303,w-.234-(i%2)*.041,.018,rail,M.MATTE)
 }
}
export function southbound(f,l,g){
 const x=-213.826,z=30.349
 cobra(f,l,g,x,z)
 if(!g)pole(f.sub(x,z,pi,.139),l,60335,127)
 shelter(f.sub(-215.497,18.425,-pi/2,.139),l,g)
 news(f.sub(-213.777,14.397,-pi/2,.139),l,g)
}
