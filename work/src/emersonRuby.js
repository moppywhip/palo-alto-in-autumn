// 445 Emerson. Narrow curved window heads and a projecting silver sign
// face the timber parklet. The little tables against the front retain a
// continuous public footway between the two groups of chairs.
import {M,pi,cos,sin,rng} from './palette.js'
import {Frame} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {blade,iron,bronze,silver,paper,reveal} from './millwork.js'
import {entry,room,counter,glazing} from './display.js'

const h=pi/2,nut=0x693d2a,cherry=0x935735,teak=0xb1794d,oak=0x9b6140
const bronzeBlue=0x243869,white=0xfaf5e8,slate=0x282724,ivory=0xe8dcc1,trim=0xba945a
const start=-45.803,width=7.079,deep=13.876
const tables=[
 [-2.398,1.536,24,27],[-2.398,3.641],[-2.398,5.746,22,23],[-2.398,7.851],[-2.398,9.956],
 [-.41,1.677],[-.41,3.786,30,36],[-.41,5.895],[-.41,8.004,28,29],
 [1.676,4.679],[1.676,6.823,21,31],[1.676,8.967]
]
const terrace=[-48.171,-45.913]
export function rubyGuests(at){
 const f=new Frame(null,9.15,start,h,.162)
 for(let [x,d,a,b]of tables)if(a){
  at(f,x,-d-.633,h+.038,0,a)
  at(f,x,-d+.633,-h-.061,0,b)
 }
 at(f,2.613,-2.28,1.531,1,23)
 at(f,-.628,-12.781,1.491,1,25)
}
export function rubyTables(b,each){
 for(let z of terrace)each(new Frame(b,8.571,z,h,.149))
}
export function shadePanels(y,L,l){
 // Exterior railing below a partially deployed canvas windscreen.
 const a=L/4,cloth=0xdfd9c9
 y.box(0,.138,.851,L,.133,.073,oak,M.PLANK)
 for(let i=0;i<4;i++){
  const p=y.sub(a*(i-1.5),.846)
  const h=[.63,.091,1.339,.471][i]
  for(let j=-6;j<=6;j++)p.box(j*.197,.575,.005,.079,.859,.067,nut,M.PLANK)
  p.pipe([-a*.479,2.675,.001],[a*.479,2.675,.001],.046,cloth,M.FABRIC,.046,9)
  if(!l)continue
  const n=16
  for(let j=0;j<n;j++){
   const x=a*((j+.5)/n-.5)
   p.box(x,2.687-h/2,.029,.071,h,.025,cloth,M.FABRIC)
   if(l===2&&j<n-1)p.box(x+a*.03125,2.687-h/2,.031,.064,h,.017,0xcfc9b9,M.FABRIC)
  }
  p.box(0,2.686-h,.029,a-.132,.047,.043,cloth,M.FABRIC)
 }
}
export function rubyWalls(g){
 rubyTables(null,q=>g.rect(q,0,0,1.826,.762,.056))
}
function seat(f,l){
 f.box(0,.435,0,.422,.071,.418,nut,M.PLANK)
 f.box(0,.467,0,.389,.038,.391,0x664637,M.FABRIC)
 for(let x of [-.182,.182]){
  f.beam([x,.009,-.175],[x,.961,-.224],.037,.034,oak,M.PLANK)
  f.box(x,.234,.176,.036,.462,.041,oak,M.PLANK)
 }
 f.box(0,.923,-.21,.431,.098,.047,cherry,M.PLANK)
 f.box(0,.663,-.199,.396,.295,.041,teak,M.PLANK)
 if(l!==2)return
 for(let i=-3;i<=3;i++){
  f.box(i*.047,.844,-.217,.015,.092,.024,oak,M.PLANK)
  f.front(i*.047,.669,-.176,.008,.244,0x845339,M.PLANK)
 }
 for(let j=-3;j<=3;j++)f.front(0,.672+j*.037,-.174,.377,.006,0xce915c)
}
function setting(q,l,d,k){
 const c=q.sub(.037,d*.212,d>0?0:pi,.753)
 c.box(0,.012,0,.373,.019,.241,0x77604b,M.FABRIC)
 c.box(0,.029,0,.234,.023,.216,paper,M.MATTE)
 c.box(0,.05,0,.214,.029,.203,white,M.MATTE)
 if(k&&l===2){
  const R=rng(225+k+d)
  for(let j=0;j<24;j++){
   let a=2.37*j,r=.078*Math.sqrt(j/24)
   c.box(r*cos(a),.081+(.078-r)*.53,r*sin(a),.037,.023,.029,R.pick([0x6a792e,0x947139,0xc87c32,0xddb064,0x549135]),M.MATTE)
  }
 }else c.box(0,.073,0,.169,.025,.062,0xeee6d8,M.FABRIC)
 c.pole(.203,-.075,.001,.134,.037,0xb8bdba,M.GLASS,.039,8)
 if(l===2)for(let s of [-1,1])c.box(.145*s,.04,.022,.014,.016,.191,silver,M.CHROME)
}
function table(f,l,j,k){
 const W=j<5?1.146:.936
 f.box(0,.708,0,W,.093,.774,teak,M.PLANK)
 f.box(0,.362,0,.129,.679,.166,iron,M.METAL)
 f.box(0,.034,0,.473,.06,.434,0x42413b,M.METAL)
 for(let d of [-1,1]){
  seat(f.sub(0,d*.633,d===1?pi-.035:.061),l)
  setting(f,l,d,k)
 }
 const x=-(W/2-.093)
 f.pole(x,-.02,.759,.253,.042,bronzeBlue,M.GLASS,.044,8)
 f.pole(x,-.02,1.006,.083,.045,bronzeBlue,M.GLASS,.018,8)
 f.pole(x,-.02,1.078,.052,.018,bronzeBlue,M.GLASS,.018,7)
 f.pole(x,-.02,1.118,.039,.021,silver,M.CHROME,.021,7)
}
function chandelier(f,l){
 let r=rng(f.x+f.z),glow=0xffdda3
 f.pole(0,0,2.978,.958,.016,bronze,M.METAL,.016,6)
 f.pole(0,0,2.726,.105,.158,trim,M.METAL,.204,9)
 f.ball(0,2.772,0,.247,glow,M.GLOW,.236,.247,10)
 if(l!==2)return
 // Folded faceted petals, irregular enough to read as loose clusters.
 for(let j=0;j<36;j++){
  const g=f.sub(0,0,j*2.399)
  const t=Math.asin(2*(j+.5)/36-1),R=r.b(.285,.34),x=R*cos(t),y=2.771+R*sin(t)
  let c=r.pick([0xffe6b0,white,0xfff0c6,0xffdb93,0xf6dbae])
  g.b.quad(g.p(x-.082*sin(t),y+.07*cos(t),-.085),g.p(x+.042,y+.019,0),g.p(x,y-.069,.092),g.p(x-.044,y+.052*cos(t),.071),c,j%4===1?M.GLOW:M.FABRIC)
 }
}
function canvases(q,l){
 for(let i=0;i<6;i++){
  let p=q.sub(i*2.149-5.337,0,0,2.268)
  p.box(0,0,.071,1.407,1.248,.059,0x725337,M.PLANK)
  p.front(0,0,.104,1.37,1.209,ivory)
  // Custom broad bands of water, hills and distant temple roofs.
  const sky=[0x6e8f91,0xa98171,0xc8aa72][i%3]
  p.front(0,0,.107,1.254,1.092,sky,M.FABRIC)
  p.disk(-.295,.192,.11,.145,.145,0xe4bd76,M.MATTE,17)
  for(let k=0;k<3;k++){
   const z=.113+.002*k,c=[0xb68a4e,0x616849,0x69412e][k]
   for(let j=0;j<11;j++){
    const x=(j-5.5)*.113
    const d=x=>.078+.139*sin(x*7.218+i+k)-.146*k
    p.b.quad(p.p(x,-.536,z),p.p(x+.113,-.536,z),p.p(x+.113,d(x+.113),z),p.p(x,d(x),z),c)
   }
  }
  let u=p.sub(.162+.122*cos(i*.611),.121)
  for(let j=0;j<7;j++){
   const w=.269-j*.031,y=-.227+j*.087
   u.b.tri(u.p(-w,y,.003*j),u.p(w,y,.003*j),u.p(0,y+.16,.003*j),j%2?0xb86a21:0xcd8b36)
  }
 }
}
function dining(t,l){
 room(t,width,3.901,deep,0xe5d9c1,0x75513d,0x272629,.162,.082)
 const bar=t.sub(0,-11.623)
 counter(bar,6.435,1.28,.744,0x704233,0x4e4038)
 for(let j=0;j<3;j++)chandelier(t.sub(-.139,-2.398-j*3.579),l)
 if(!l)return
 for(let s of [-1,1]){
  const f=t.sub(s*width/2,-deep/2,s*h)
  f.box(0,.783,.057,deep-.184,1.272,.118,oak,M.PLANK)
  f.box(0,1.409,.087,deep-.195,.079,.159,teak,M.PLANK)
  canvases(f,l)
 }
 for(let j=0;j<tables.length;j++){
  let [x,d,k]=tables[j]
  table(t.sub(x,-d,0,.162),l,j,k)
 }
 const back=t.sub(0,-deep+.179),r=rng(445)
 for(let j=0;j<4;j++){
  const y=1.21+j*.467
  back.box(0,y,0,5.603,.06,.337,nut,M.PLANK)
  back.box(0,y-.026,.179,5.485,.032,.022,0xffd59a,M.GLOW)
  for(let i=0;i<25;i++){
   const x=(i-12)*.216,c=r.pick([0x8d532f,bronzeBlue,0x3f4932,0xa07342,0x3c2820])
   const H=r.b(.206,.304)
   back.pole(x,0,y+.03,H,.062,c,M.GLASS,.05,7)
   back.pole(x,0,y+.022+H,.083,.025,c,M.GLASS,.023,6)
   if(l===2)back.front(x,y+H*.59,.058,.067,.109,r.pick([white,0xd68136,0xa24222]))
  }
 }
 sign(back,0,3.287,.098,3.624,.349,'Rangoon Ruby',0xffdc94,'Fraunces',538,5,true)
 const host=t.sub(2.589,-1.697)
 counter(host,1.103,1.184,.506,cherry,nut)
 host.box(.054,1.249,.036,.581,.129,.337,slate,M.PLANK)
 host.front(.043,1.249,.209,.524,.08,0xf0dfc3)
}

function doorSign(){
 return pic('445 door letters',119,141,(g,w,h)=>{
  g.strokeStyle='#e1dfce';g.lineWidth=1.25;g.strokeRect(3,4,w-6,h-8)
  textFit(g,'R R',60,53,95,83,'Fraunces',425,'#eee7d7',-17)
  textFit(g,'Rangoon Ruby',59,105,101,16,'Fraunces',635,'#fff9e2')
  textFit(g,'BURMESE CUISINE',59,121,95,8,'Narrow',521,'#eee7d7',6)
 })
}
function menu(){
 return pic('445 menu',230,184,(g,w,h)=>{
  g.fillStyle='#fffbef';g.fillRect(0,0,w,h)
  g.fillStyle='#c6a84e';g.fillRect(w*.49,15,1,h-30)
  const names=['SALADS','SOUPS','NOODLES','VEGETABLES','SEAFOOD','RICE']
  for(let i=0;i<6;i++){
   const x=56+116*(i%2),y=14+57*(i>>1)
   textFit(g,names[i],x,y,95,8,'Narrow',690,'#8d3e33',11)
   g.fillStyle='#504c44'
   for(let j=0;j<8;j++){
    g.fillRect(x-43,y+9+j*4.67,55+22*Math.abs(sin(i*6+j)),1.36)
    g.fillRect(x+38,y+9+j*4.67,9,1.36)
   }
  }
 })
}
export function rangoonRuby(q,l){
 const t=q.sub(start-q.z,0),wood=0x915638,sand=0xd5bf8d,stone=0xd9c6a2
 dining(t,l)
 t.box(0,4.301,1.133,7.489,.159,2.517,stone,M.STONE)
 t.box(0,4.348,2.312,7.511,.231,.184,0xb78a5a,M.STONE)
 for(let i=0;i<4;i++){
  t.pole(-2.739+i*1.824,1.692,4.189,.036,.086,0xffdfac,M.GLOW,.095,10)
 }
 const glass=t.sub(-.991,0)
 glazing(glass,0,4.593,.514,3.031,4,wood,l,.019,0,.087,.339)
 glazing(glass,0,4.591,3.071,4.206,5,wood,l,.017,3.626,.072,.256)
 glass.box(0,.323,.018,4.656,.412,.157,wood,M.PLANK)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*4.593/4
  glass.ring(x,2.416,.103,.472,.533,.089,wood,M.PLANK,17)
  glass.box(x,.369,.082,.866,.183,.046,nut,M.PLANK)
  glass.box(x,.364,.102,.794,.128,.025,oak,M.PLANK)
  if(l&&i%2===0)glass.front(x,1.997,.041,.347,.407,paper,M.SIGN,doorSign())
 }
 t.box(-3.425,2.157,-.025,.286,4.197,.293,sand,M.STUCCO)
 t.box(3.268,2.153,-.027,.582,4.191,.293,stone,M.STUCCO)
 t.box(2.209,3.602,-.039,1.869,1.237,.312,stone,M.STUCCO)
 let d=reveal(t,2.132,1.716,.156,3.054,.156,wood,M.PLANK,.049)
 entry(d,0,.055,1.622,3.021,wood,l,'',false,2.499,.164)
 d.box(0,.363,.088,1.602,.387,.077,nut,M.PLANK)
 for(let i=0;i<3;i++)d.front(.448*(i-1),.382,.129,.342,.204,wood,M.PLANK)
 sign(t,2.121,3.377,.127,.65,.218,'445',iron,'Sans',551,17)
 let hanging=pic('ruby',229,81,(g,w,h)=>{
  g.fillStyle='#252a2d';g.fillRect(0,0,w,h)
  g.strokeStyle='#e7dbc3';g.lineWidth=1.3;g.strokeRect(3,3,w-6,h-6)
  textFit(g,'RR',33,41,46,47,'Fraunces',420,'#efebe3',-14)
  textFit(g,'Rangoon Ruby',137,31,152,21,'Fraunces',590,'#fffaf1')
  textFit(g,'BURMESE CUISINE',137,56,139,11,'Narrow',475,'#fffaf2',7)
 })
 blade(t,3.219,3.056,.071,1.333,1.007,.376,silver,hanging,paper,l)
 t.box(3.264,1.721,.135,.644,.54,.165,silver,M.METAL)
 t.front(3.264,1.721,.219,.562,.453,paper,M.SIGN,menu())
 if(!l)return
 const p=t.sub(-3.42,.131)
 p.box(0,1.717,.026,.234,.412,.092,wood,M.PLANK)
 p.front(0,1.711,.076,.197,.369,paper)
 sign(p,0,1.748,.079,.182,.081,'445',nut,'Fraunces',600)
}
