// The Cardinal Tech tables face the stair well. Give each device an
// actual hinge and two surfaces so the screen can be seen from above
// and the alloy lid from the staircase.
import {pi,M,rng} from '../palette.js'
import {pic,textFit,sign} from '../atlas.js'
import {tablet} from '../display.js'
import {shelves} from './jackets.js'
import {pegBoard,stock} from './firstFloor.js'
import {book,edge,wing,hub,rear,back,place} from './bookPlan.js'

const graphite=0x272429,alloy=0xb8b4b1,birch=0xd6ad73,oak=0xa56e41,plaster=0xf4eee1
function desktop(k){
 return pic('Bookstore demo '+k,144,92,(g,w,h)=>{
  const R=rng(175+k*294)
  g.fillStyle=['#f5b271','#bec6da','#93b3b6','#e9c38f','#ced8e9'][k%5]
  g.fillRect(0,0,w,h)
  const palette=['#2e5457','#487578','#21334f','#416f91','#824948','#9c5c46','#c1845e']
  if(k%3===2){
   g.fillStyle='#fbf9f1';g.fillRect(0,0,w,h)
   g.fillStyle='#c9362f';g.fillRect(0,0,w,9)
   textFit(g,'Stanford',23,5,36,7,'Serif',580,'#fff')
   textFit(g,'University',26,24,40,9,'Serif',590,'#151c32')
   for(let y=0;y<10;y++)for(let x=0;x<3;x++){
    g.fillStyle='#676668'
    g.fillRect(x*45+6,36+y*3.65,R.b(22,41),1.83)
   }
   return
  }
  for(let i=0;i<10;i++){
   const c=palette[(i+k)%palette.length]
   g.fillStyle=c
   const x0=R.b(31,102),y=R.b(5,13)+8*i
   g.beginPath()
   g.moveTo(0,94);g.lineTo(0,y+9)
   g.bezierCurveTo(x0,y-35,x0-12,y+33,144,y+2);g.lineTo(144,94)
   g.fill()
  }
  for(let i=0;i<8;i++){
   g.fillStyle=R.pick(['#e3eaf4','#eabd74','#ce6834','#dce5b3'])
   g.fillRect(38+9*i,82,7,7)
  }
 })
}
export function laptop(q,k,l){
 const c=k%3?alloy:0x575759
 q.box(0,.006,0,.337,.011,.231,c,M.METAL)
 if(l)q.flat(0,.012,-.036,.308,.111,graphite,M.MATTE)
 if(l===2){
  q.flat(0,.0123,.061,.122,.068,0xa7a3a0,M.METAL)
  for(let i=0;i<6;i++)q.flat(0,.0127,-.078+.017*i,.309,.002,c,M.METAL)
  for(let i=-6;i<=6;i++)q.flat(i*.021,.013,-.038,.002,.103,c,M.METAL)
 }
 q.beam([0,0,-.105],[0,.217,-.162],.009,.335,c,M.METAL)
 if(l){
  const v=(x,y,d=.097)=>q.p(x,y,-d-.263*y)
  q.b.quad(v(-.162,.016),v(.162,.016),v(.162,.212),v(-.162,.212),graphite,M.MATTE)
  q.b.quad(v(-.154,.022,.095),v(.154,.022,.095),v(.154,.201,.095),v(-.154,.201,.095),0xffffff,M.POSTER,null,desktop(k%5))
 }
}
function stations(q,k,l){
 q.box(0,.109,0,3.191,.205,.807,0x926b4c,M.MAPLE)
 q.box(0,.502,0,3.327,.711,.923,birch,M.MAPLE)
 q.box(0,.885,0,3.514,.087,1.016,plaster,M.MATTE)
 for(let s of [-1,1]){
  const f=q.sub(0,.221*s,s<0?pi:0,.929)
  for(let i=-2;i<=2;i++){
   const g=f.sub(i*.691,0)
   laptop(g,k+(s<0?7:2)+i,l)
   if(l){
    g.box(.229,.008,.053,.064,.014,.117,alloy,M.METAL)
    g.pole(.231,-.099,.001,.028,.033,0x736e66,M.METAL,.036,7)
    g.box(.234,.077,-.099,.114,.094,.011,plaster,M.MATTE)
    sign(g,.234,.079,-.092,.093,.067,i%2?'Air':'Pro',graphite,'Sans',620,.37)
   }
  }
 }
}
function wallOfCases(q,k,l){
 q.box(0,1.141,0,3.044,2.282,.166,oak,M.MAPLE)
 q.box(0,.217,.126,3.02,.391,.414,birch,M.MAPLE)
 q.box(0,2.196,.122,3.04,.133,.344,birch,M.MAPLE)
 q.box(0,1.316,.089,2.967,1.581,.084,plaster,M.MATTE)
 const colors=[0xf9f6e7,0x30313a,0xe0c9bb,0x949fb8,0xc97758,0x95aba7,0x9ab7ba,0x9e2a28]
 const t=rng(k+42)
 for(let j=0;j<5;j++){
  const y=.609+j*.317
  q.box(0,y-.103,.139,2.972,.011,.081,alloy,M.METAL)
  for(let i=0;i<15;i++){
   const x=(i-7)*.194,ink=t.pick(colors)
   if(t()<.08)continue
   q.box(x,y,.176,.147,.237,.047,plaster,M.MATTE)
   q.box(x,y-.014,.206,.102,.181,.019,ink,M.MATTE)
   if(l===2){
    q.box(x+.033,y+.044,.216,.024,.036,.004,graphite,M.MATTE)
    q.front(x,y+.094,.204,.077,.008,0x8b7976,M.MATTE)
   }
  }
 }
}
function service(q,k,l){
 q.box(0,.476,0,1.863,.937,.612,plaster,M.MATTE)
 q.box(0,.969,0,1.973,.072,.681,birch,M.MAPLE)
 tablet(q,.438,.073,1.009,l,0)
 q.box(-.149,1.212,-.105,.065,.428,.054,alloy,M.METAL)
 q.box(-.149,1.359,-.117,.603,.373,.039,graphite,M.METAL)
 if(l)q.front(-.149,1.36,-.096,.566,.331,0xffffff,M.POSTER,desktop(2))
}
function way(q,label,l){
 const w=label.length*.115+.441
 for(let s of [-1,1])q.pole(s*(w/2-.151),0,2.619,1.694,.009,graphite,M.METAL,.009,4)
 q.box(0,2.443,0,w,.464,.068,graphite,M.METAL)
 q.box(0,2.218,.001,w,.024,.088,birch,M.METAL)
 for(let a of [0,pi])sign(q.sub(0,0,a),0,2.439,.037,w-.234,.161,label,plaster,'Serif',626,1.7)
}
export function upstairs(upper){
 const f=book(null,1),put=stock(upper,f)
 for(let j=-4;j<=4;j++)put(3.141*j,-edge-.389,pi,2.958,.436,pegBoard,j+19)
 for(let i=0;i<7;i++){
  const x=4.465*(i-3)
  put(x,-(Math.abs(i-3)<=1?back:rear)+.358,0,4.462,.445,shelves,{n:4,rows:6,seed:i*7+26,title:['ENGINEERING','BUSINESS','DESIGN','GENERAL BOOKS','NEW RELEASES','LANGUAGES','REFERENCE'][i]})
 }
 for(let i=0;i<3;i++)put(-wing+.297,-10.23-i*3.151,-pi/2,3.074,.514,wallOfCases,i+13)
 put(-wing+.255,-20.341,-pi/2,2.232,.423,shelves,{n:2,rows:6,seed:65,title:'SOFTWARE'})
 put(-14.347,-11.684,-pi/2,3.514,1.022,stations,6)
 put(-14.347,-16.647,-pi/2,3.514,1.022,stations,11)
 put(-15.675,-7.396,-pi/2,1.972,.692,service,2)
 put(-16.121,-18.823,-pi/2,1.961,.687,service,8)
 place(upper,f.sub(-13.314,hub,-pi/2),3,way,'CARDINAL TECH CENTER')
 place(upper,f.sub(13.314,hub,pi/2),3,way,'BOOKSTORE CAFÉ')
}
