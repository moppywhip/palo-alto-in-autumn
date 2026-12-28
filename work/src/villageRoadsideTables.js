// Red and brushed-aluminium Navy chairs at the oak tables, white
// square stools at the bar. Local +z runs from the chair to its plate.
import {pi,cos,sin,TAU,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {rocks} from './stemware.js'
import {windows,stools,dining,booths,publicBar,counterRail,sillRail} from './villageRoadsidePlan.js'
const pepper=0xb2141b,scarlet=0xd42023,paper=0xfff7e5,birch=0xd8ab6c,light=0xe4c18a,straw=0xd59b50,
 cream=0xffedb7,iron=0x2f3030,chrome=0xbfc0bb,ash=0x9e9e96,pale=0xe9e8df,oak=0xa87140,umber=0x674327
const toward=(f,p)=>f.sub(p.x,p.z,p.yaw-pi/2)
export function navyChair(q,l,c){
 const h=.459,m=c===chrome?M.METAL:M.GLAZE
 q.box(0,h-.023,0,.401,.044,.387,c,m)
 if(!l){
  q.box(0,.704,-.199,.396,.31,.039,c,m)
  q.box(0,.22,0,.268,.441,.273,tint(c,.777),m)
  return
 }
 for(let k of [-1,1]){
  for(let j of [-1,1]){
   const p=[k*.204,.019,j*.191],P=[k*.169,h-.033,j*.147]
   q.beam(p,P,.031,.033,c,m)
   if(l===2)q.box(p[0],.017,p[2],.032,.023,.039,iron,M.METAL)
  }
  q.beam([k*.176,.418,-.149],[k*.188,.799,-.234],.032,.032,c,m)
  q.beam([k*.179,.243,-.161],[k*.179,.243,.168],.029,.026,c,m)
 }
 q.box(0,.241,0,.387,.029,.021,c,m)
 if(l===2){
  let last
  for(let i=0;i<=10;i++){
   const a=i*pi/10,p=[.187*cos(a),.792+.083*sin(a),-.237-.026*sin(a)]
   if(last)q.pipe(p,last,.017,c,m,.017,6)
   last=p
  }
  for(let i=-1;i<=1;i++)q.beam([i*.079,.459,-.17],[i*.082,.853,-.259],.022,.031,c,m)
  q.box(0,.548,-.185,.363,.026,.022,c,m)
 }else q.box(0,.826,-.248,.404,.093,.031,c,m)
}
export function steelStool(q,l,outer=false){
 const c=outer?0xc1c1bb:pale,h=(outer?sillRail:counterRail).seat
 q.box(0,h-.026,0,.385,.049,.356,c,M.METAL)
 if(l===2){
  q.box(0,h+.001,.025,.094,.002,.023,ash,M.METAL)
  for(let k of [-1,1])q.box(.179*k,h+.009,0,.029,.017,.353,c,M.METAL)
 }
 for(let k of [-1,1]){
  for(let j of [-1,1])q.beam([k*.189,.012,j*.176],[k*.151,h-.03,j*.138],.031,.033,c,M.METAL)
  if(l){
   q.box(.173*k,.247,0,.028,.031,.338,c,M.METAL)
   q.box(0,sillRail.top-.0155,sillRail.z*k,.338,.031,.027,c,M.METAL)
  }
 }
}
export function paperCup(q,l,k=0){
 const h=k?.148:.125,c=k===2?pepper:paper
 q.pole(0,0,0,h,.034,c,M.MATTE,.047,l===2?12:7)
 q.pole(0,0,h,.009,.048,paper,M.MATTE,.049,10)
 if(l===2){
  const t=q.sub(0,0,pi)
  for(let v of [q,t]){
   v.box(0,h*.519,.041,.056,.027,.005,k===2?paper:pepper,M.MATTE)
   sign(v,0,h*.52,.044,.051,.013,'GOTT’S',k===2?iron:paper,'Sans',770,2)
  }
  q.pipe([0,h,0],[.018,h+.094,-.031],.0043,k%2?paper:scarlet,M.MATTE,.0042,5)
 }
}
function burger(q,l,r){
 q.pole(0,0,.003,.028,.064,0xb46a24,M.GLAZE,.073,10)
 q.pole(0,0,.03,.026,.075,0x563022,M.MATTE,.072,9)
 q.sub(0,0,.743).box(0,.057,0,.134,.007,.124,0xe39723,M.GLAZE)
 q.pole(0,0,.057,.009,.069,0xbd2d19,M.GLAZE,.065,8)
 if(l===2)for(let j=0;j<7;j++){
  const p=q.sub(0,0,j*TAU/7)
  p.ball(0,.068,.049,.039,j%2?0x729334:0x96ad3c,M.MATTE,r.b(.008,.016),.037,5)
 }
 q.ball(0,.084,0,.077,0xd98a39,M.GLAZE,.033,.071,l===2?10:6)
 if(l===2)for(let i=0;i<13;i++){
  const t=r()*.054
  q.sub(0,0,TAU*r()).box(t,.116-.014*(t/.054)**2,0,.006,.002,.003,cream,M.MATTE)
 }
}
export function tray(q,l,i=0){
 const r=rng(i*7917+182),u=q.sub(0,0,r.b(-.099,.106))
 u.box(0,.008,0,.389,.014,.267,iron,M.METAL)
 u.box(0,.019,0,.368,.009,.25,paper,M.MATTE)
 for(let d of [-1,1]){
  u.box(d*.191,.021,0,.008,.027,.261,ash,M.METAL)
  u.box(0,.021,d*.131,.389,.027,.008,ash,M.METAL)
 }
 burger(u.sub(-.059,.008,.591,.022),l,r)
 u.box(.108,.042,.003,.107,.04,.163,pepper,M.MATTE)
 if(l===2)for(let k=0;k<15;k++){
  const t=u.sub(.104+r.b(-.038,.038),r.b(-.036,.036),r.b(-.71,.71))
  t.beam([0,.046,-.041],[.015,r.b(.076,.141),.042],.011,.013,r.pick([0xf0bd50,0xe39833,0xf9ca6b]),M.GLAZE)
 }
 u.pole(.059,-.085,.022,.029,.028,paper,M.MATTE,.031,7)
 u.pole(.059,-.085,.051,.002,.027,0xa62213,M.GLAZE,.026,7)
}

export function meal(q,l,i,h,a=.536){
 if(i%6!==5)tray(q.sub(0,a,0,h),l,i)
 const p=q.sub(.237,a-.063,.324,h)
 if(i%4===0)rocks(p,l,.154,.031,.044,0xa2572c)
 else paperCup(p,l,i%3)
 if(l===2){
  q.sub(-.241,a-.023,.1).box(0,h+.004,0,.068,.008,.143,0xf7f2df,M.MATTE)
  q.box(-.253,h+.011,a-.014,.011,.009,.115,iron,M.METAL)
 }
}
export function ketchup(f,l,i){
 for(let j of [-1,1]){
  const q=f.sub(j*.041,0)
  const c=j===1?0xca271a:0xe7ac28
  q.pole(0,0,0,.134,.032,c,M.GLAZE,.033,8)
  q.pole(0,0,.132,.044,.032,c,M.GLAZE,.011,8)
  q.pole(0,0,.174,.034,.012,c,M.GLAZE,.003,6)
 }
 if(!l)return
 f.box(0,.069,.093,.132,.137,.099,ash,M.METAL)
 f.box(0,.071,.146,.095,.081,.009,iron,M.METAL)
 f.box(0,.045,.16,.089,.087,.022,paper,M.MATTE)
 if(!(i%3)){
  f.pole(.049,.088,.139,.128,.007,iron,M.METAL,.005,6)
  f.box(.049,.261,.085,.106,.106,.022,pepper,M.METAL)
  sign(f,.049,.262,.098,.076,.071,String(23+3*i),paper,'Sans',780)
 }
}
function oakSlab(q,w,d,h,l,c=birch){
 q.box(0,h-.031,0,w,.062,d,c,M.PLANK)
 q.box(0,h-.078,0,w-.093,.045,d-.095,umber,M.PLANK)
 if(l===2){
  const n=Math.ceil(w/.093),a=w/n
  for(let i=0;i<n;i++){
   const x=(i+.5)*a-w*.5
   q.flat(x,h+.003,0,a-.002,d-.002,tint(c,.934+.08*cos(i*191)),M.PLANK)
  }
 }
}
export function grillTables(f,l){
 for(let [i,{x,z,chairs}]of dining.entries()){
  const q=f.sub(x,z),h=.764
  oakSlab(q,.972,3.054,h,l)
  for(let s of [-1,1]){
   q.box(0,.345,s*1.088,.104,.693,.092,iron,M.METAL)
   q.box(0,.035,s*1.088,.823,.047,.121,iron,M.METAL)
   if(l)q.box(0,.691,s*1.088,.722,.054,.229,iron,M.METAL)
  }
  for(let [j,p]of chairs.entries()){
   const v=toward(f,p)
   navyChair(v,l,(j*7+i)%5<2?scarlet:chrome)
   if(l&&p.taken)meal(v,l,i*11+j,h+.004)
  }
  if(l)ketchup(q.sub(0,-1.197,0,h+.004),l,i)
 }
 for(let [i,{x,z,chairs}]of booths.entries()){
  const q=f.sub(x,z),h=.752
  oakSlab(q,.918,1.741,h,l,light)
  for(let j of [-1,1]){
   q.box(j*.776,.231,0,.552,.429,1.982,oak,M.PLANK)
   q.box(j*.753,.447,0,.573,.074,2.01,birch,M.PLANK)
   const u=q.sub(j*1.016,0,j*pi/2)
   u.box(0,.677,-.091,2.073,.867,.138,umber,M.PLANK)
   for(let m=0;m<4;m++)u.box(0,.547+m*.155,0,2.006,.151,.163,tint(0xb07844,.951+.038*m),M.PLANK)
   u.box(0,1.138,-.052,2.136,.077,.303,birch,M.PLANK)
   q.box(0,.366,j*.494,.072,.705,.081,iron,M.METAL)
  }
  if(l){
   for(let [j,p]of chairs.entries())if(p.taken)meal(toward(f,p),l,i*7+j,h+.004)
   ketchup(q.sub(.123,-.726,0,h+.004),l,i+7)
  }
 }
 const rail=(x,z,w,h,c)=>{
  f.box(x,h-.028,z,w,.056,.486,c,M.PLANK)
  f.box(x,h-.071,z,w-.117,.058,.397,umber,M.PLANK)
  for(let d=.318;d<w;d+=1.515){
   let X=x-w/2+d
   f.box(X,h*.5,z-.036,.069,h,.091,iron,M.METAL)
   if(l)f.box(X,h-.093,z,.069,.061,.476,iron,M.METAL)
  }
 }
 rail(77.83,81.129,16.851,.803,birch)
 rail(74.17,81.89,12.901,1.012,oak)
 for(const [i,p]of windows.entries()){
  const q=toward(f,p)
  navyChair(q,l,i%5?scarlet:chrome)
  if(p.taken&&l)meal(q,l,i+53,.805,.619)
 }
 for(const [i,p]of publicBar.entries()){
  const q=toward(f,p)
  steelStool(q,l,true)
  if(p.taken&&l)meal(q,l,i+15,1.014,.629)
 }
 for(let [i,p]of stools.entries()){
  const q=toward(f,p)
  steelStool(q,l)
  if(l&&p.taken)rocks(q.sub(.129,.573,.137,1.045),l,.152,.037,.044,i%2?0xbd7225:0x693622)
 }
}
