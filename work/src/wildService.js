// Ordinary place settings are installed independently of the five
// tables where a guest can sit down. Keep the full cover at each of those
// places free, including the space for water and cutlery.
import {M,pi,sin,cos,tint} from './palette.js'
import {pic,textFit} from './atlas.js'
import {vessel} from './ceramic.js'
import {rocks,glassWall} from './stemware.js'

const china=0xf3eee4,cream=0xf9f4e8,silver=0xbfbcaf
const profile=[[.5,0,.63],[.62,.116],[.89,.583],[1,1],[.948,.982],[.749,.463],[.601,.316]]
const spare=()=>pic('wildseed • menu cover',142,197,(g,w,h)=>{
 g.fillStyle='#2a4855';g.fillRect(0,0,w,h)
 g.lineWidth=1.211;g.strokeStyle='#e2d6b6'
 g.strokeRect(4,4,w-8,h-8)
 textFit(g,'wildseed',w/2,33,w-23,17,'Sans',304,'#fdf0ce',3.12)
 const shade=(x,y,a)=>{
  g.save();g.translate(x,y);g.rotate(a)
  for(let i=0;i<6;i++)g.fillRect(-39,(i-3)*5.14,78,1.33)
  g.restore()
 }
 g.fillStyle='#ebdea1'
 for(const s of [-1,1])for(const d of [-1,1])shade(w/2+s*32,116+d*28,s*d*.801)
})
function linen(q){
 q.box(-.004,.025,.002,.103,.018,.198,cream,M.FABRIC,31)
 for(let i of [-1,1]){
  q.box(i*.044,.037,.004,.015,.012,.197,china,M.FABRIC,31)
  q.box(i*.029,.045,-.004,.014,.012,.196,silver,M.CHROME)
 }
 for(let i=0;i<4;i++)q.box(-.019-i*.006,.049,.088,.003,.005,.038,silver,M.CHROME)
 q.box(.024,.046,.052,.019,.009,.092,silver,M.CHROME)
}
function greens(q,r,n,scale=1){
 const colors=[0x60782a,0x375d1d,0x395117,0x247227,0x6c9930]
 for(let j=0;j<n;j++){
  const a=r.b(0,pi*2),x=cos(a),z=sin(a),d=r.b(.019,.09)*scale
  const y=.019+(.09-d)*.441
  const p=q.sub(x*d,z*d,a+r.b(-.82,.82),y+r.b(-.007,.016)),c=r.pick(colors)
  p.b.quad(p.p(-.025,.002,0),p.p(.018,.015,-.018),p.p(.037,.019,.004),p.p(.01,.024,.019),c)
  p.b.tri(p.p(-.015,0,.005),p.p(.021,.016,.008),p.p(.013,.039,.024),tint(c,1.079))
 }
}
function kale(q,r){
 greens(q,r,33)
 for(let j=0;j<7;j++){
  const p=q.sub(r.b(-.069,.063),r.b(-.068,.069),r()*pi)
  p.box(0,.053,0,.019,.017,.018,j===0?0xbc3c22:0xcd9253,M.MATTE,31)
 }
 for(let i=0;i<17;i++)q.flat(r.b(-.071,.08),r.b(.046,.066),r.b(-.061,.057),.004,.01,0xeddfc3)
}
function neatball(q,r){
 q.pole(0,0,.012,.012,.097,0xc96921,M.GLAZE,.101,11)
 for(let i=0;i<4;i++){
  const u=i*pi/2+.823,x=.054*cos(u),z=.052*sin(u)
  q.ball(x,.035,z,.032,r.pick([0x984721,0x8b4c29,0xa04a18]),M.MATTE,.029,.031,4)
  q.box(x,.062,z,.01,.004,.013,0xeecc99)
 }
 greens(q,r,13,.471)
 for(let j=0;j<6;j++)q.sub(0,0,j*.21-.66).box(0,.049,.072,.009,.006,.071,0xeb6a16)
}
function burger(q,r){
 let p=q.sub(.014,-.014,r.b(-.33,.33))
 p.pole(0,0,.014,.024,.067,0xe6a05b,M.MATTE,.061,11)
 p.pole(0,0,.036,.024,.069,0x66361c,M.MATTE,.072,10)
 p.pole(0,0,.059,.007,.063,0xc82d16,M.GLAZE,.061,9)
 for(let j=0;j<8;j++)p.sub(0,0,j*.786).box(.051,.067,0,.053,.006,.031,r.pick([0x5c8d26,0x6f9537,0x345b23]))
 p.ball(0,.079,0,.064,0xcd772a,M.MATTE,.036,.062,7)
 for(let j=0;j<9;j++){
  const v=q.sub(r.b(-.023,.027),r.b(.072,.097),r.b(-.47,.45))
  v.box(0,.027+j*.002,0,.086,.009,.01,tint(0xe9a742,r.b(.914,1.131)))
 }
}
function pizza(q,r){
 q.pole(0,0,.009,.021,.129,0xce8d45,M.MATTE,.138,17)
 q.pole(0,0,.029,.004,.12,0xefe3b6,M.GLAZE,.114,14)
 for(let j=0;j<14;j++){
  const p=q.sub(0,0,j*2.39)
  p.flat(.129,.032,-.006,.008,.013,r.pick([0xab5f29,0x8f481b]))
  p.flat(r.b(.068,.102),.034,0,.022,.018,r.pick([0xb48455,0x996542,0x56812a]))
 }
 greens(q.sub(0,0,0,.012),r,22,.94)
}
export function carafe(p){
 p.pole(0,0,0,.006,.046,0xb7bfb2,M.CHROME,.046,9)
 p.pole(0,0,.005,.145,.045,glassWall(3.1),78,.039,10,false)
 p.pole(0,0,.15,.024,.039,glassWall(3.1),78,.024,10,false)
 p.pole(0,0,.174,.045,.024,glassWall(3.1),78,.023,10,false)
 p.pole(0,0,.22,.004,.025,0xadb7af,M.CHROME,.025,10,false)
 p.pole(0,0,.106,.003,.04,0xb8c2cc,M.CHROME,.041,10)
}
export function placeSetting(q,{k,style},t,l,r){
 if(typeof k==='string'||l<2)return
 if(!t){
  if(k&&style==='oak')rocks(q.sub(-.053,.574,0,q.a<0?.947:1.067),l,.117,.031,.042,0xba6734)
  return
 }
 const p=q.sub(0,k?.443:.433,r.b(-.071,.079),t.y)
 if(!k&&r()<.097){
  p.flat(0,.003,0,.169,.227,china,M.SIGN,spare())
  return
 }
 const R=k>0?.271:.198
 vessel(p,0,.001,0,R,k>0?.028:.023,R,r.pick([china,0xe6dbca,0xf1e6da]),M.GLAZE,profile,12)
 if(k>0){
  r.pick([kale,neatball,kale,burger,pizza])(p,r)
  p.box(.166,.008,-.006,.062,.012,.148,cream,M.FABRIC,31)
 }else linen(p)
 const c=r.pick([0xc2802c,0xb73355,0x689031,0xa77a37])
 const x=t.round?-.139:-.178
 const glass=p.sub(x,t.round?.104:.127)
 if(k&&r()>.635){
  rocks(glass,l,.121,.027,.042,c)
  glass.ball(0,.118,0,.021,0xf0b641,M.MATTE,.008,.012,5)
  glass.pipe([-.018,.033,.006],[.021,.189,-.024],.002,0x322e25,M.MATTE)
 }else rocks(glass,l,.106,.029,.039)
 if(k&&t.w>1.29&&r()<.231)carafe(p.sub(.201,.106))
}
