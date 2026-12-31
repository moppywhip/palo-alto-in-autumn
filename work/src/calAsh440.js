// Country Sun on the corner of Mimosa. Metal shade stems rise from a
// shallow bench wall. They are interpreted as folded bronze canopies.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {bin} from './props.js'
import {room,counter,tablet} from './display.js'
import {tuft,bush} from './garden.js'
import {site,apron,deck,frontage,solids,outline} from './calAshPlan.js'
import {enamel,ink,sash,aluminum,cedar,shell,cap,units,shutter,service,downpipe} from './calAshMasonry.js'
import {bay,edgeLights,shelves,chalk} from './calAshShop.js'
import {patio,bikeRack} from './calAshPatios.js'

const white=0xf4eee2,leaf=0x226445,deep=0x17533b,peridot=0x558d58,base=0x9d8a70
const left=-79.155,right=-64.031,face=-13.913,center=(left+right)*.5
const shadeWall=[[-74.524,-8.986,-72.353,-8.057],[-72.35,-8.053,-64.841,-7.997]]
const plan=apron()
plan.slab(-72.553,-62.936,-6.479,-4.036,0xbb8c76,M.BRICKWALK,.134)
plan.slab(-79.153,-64.079,-14.513,-13.596,0xb4a78f,M.AGGREGATE,.157)
plan.slab(-78.97,-64.182,-13.593,-10.392,0xb9ad99,M.CONCRETE,deck)
plan.slab(-79.103,-63.854,-46.943,-46.282,0xbdaf96,M.CONCRETE)
plan.slab(-63.999,-63.511,-45.906,-13.912,0xbdaf96,M.CONCRETE,.164)
export const picnic=[{name:'Country Sun',base:deck,
 style:{table:0x81918c,steel:true,round:true,seat:'steel',legs:0x566d65,chairs:[0x627d75,0x71918b],coffee:true},
 rows:[[-77.463,-11.903,pi/2,5,1],[-65.782,-11.851,pi/2,5,0]],
 flowers:[[-75.738,-12.963,.517,base,0,1,0xf2e2af,true],[-72.884,-13.194,.499,base,0,1,0,true]]}]
const racks=[-71.207,-70.047,-68.887,-67.727,-66.567,-65.407]
const posts=[-72.277,-64.113,-63.076]

// Two depths of autumn produce share open trays. No flat poster of food.
function produce(q,l,n){
 const r=rng(788+n),fruit=[0x9d3025,0xbc5232,0xe49c29,0x85a147,0x558b33,0xb24331]
 q.box(0,.503,0,2.051,.677,.984,0x73482b,M.PLANK,31)
 for(let i=0;i<2;i++){
  const y=.829+i*.166,z=.22-.47*i
  q.box(0,y,z,2.081,.119,.474,0xab7848,M.PLANK,31)
  for(let j=-1;j<=1;j++){
   const v=q.sub(j*.673,z),c=fruit[n?i*3+j+1:4-j-i*2]
   v.box(0,y+.052,0,.641,.08,.4,tint(c,.802),M.MATTE,29)
   if(l<2)continue
   for(let k=0;k<7;k++){
    const x=(k%4-1.5)*.15+(k>3?.061:0)
    v.pole(x,r.b(-.044,.04)+(k>3?-.102:.093),y+.083,r.b(.069,.126),.074,tint(c,r.b(.874,1.147)),M.MATTE,.055,5,'end')
   }
   v.box(0,y+.063,.241,.176,.117,.016,0xf0deab,M.MATTE,29)
   v.front(0,y+.072,.251,.139,.016,ink)
  }
 }
}
function market(q,l){
 const v=q.sub(0,-.292)
 room(v,14.817,3.121,9.136,0xa9966e,0xa19373,0x9c896c)
 counter(v.sub(-2.433,-2.317,-pi/2),3.483,1.084,.784,0x8f6740,0xcfa77e)
 counter(v.sub(1.736,-3.482,-pi/2),3.567,1.084,.741,0x815934,0x9e7955)
 for(let i=0;i<3;i++)produce(v.sub(-6.341+i*2.093,-.807),l,i%2)
 if(l===2){
  shelves(v.sub(-4.742,-3.482),l,4.912,1.823,4,'food',71)
  shelves(v.sub(4.491,-5.681),l,4.604,1.882,5,'food',79)
  shelves(v.sub(.049,-8.57),l,4.718,1.99,4,'food',90)
  for(let a of [-2.433,1.736]){
   const z=a<0?-1.746:-2.861
   tablet(v,a,z,1.129,l)
   v.box(a-.131,1.128,z-.343,.287,.084,.28,aluminum,M.METAL,31)
  }
  for(let i=-2;i<=2;i++){
   v.box(i*3.173,2.942,-4.372,.107,.071,8.174,0xffebca,M.GLOW,47)
   v.front(i*3.173,2.395,-4.672,1.623,.376,deep,M.METAL)
   sign(v,i*3.173,2.389,-4.668,1.464,.213,['Produce','Grocery','Organic','Vitamins','Bulk'][i+2],enamel,'Serif',600,5)
  }
 }
}
// Paired sliding doors between wider windows. Deep green paint backs
// part of the right window and leaves the middle open to the checkouts.
function street(q,l){
 q.box(0,4.627,-.134,15.127,2.798,.268,white,M.STUCCO,47)
 cap(q,15.196,6.082,.392,0xd2ccbb,.088,-.102)
 for(let s of [-1,1])q.box(s*7.446,1.573,-.119,.237,3.362,.243,white,M.STUCCO,13)
 if(l)market(q,l)
 const f=bay(q,l,14.722,3.159,.292,white,0xb2b2a5,.282,1.971,0,4,2.451,'440')
 f.front(4.892,.903,-.051,4.945,1.451,deep,M.MATTE)
 if(l)for(let s of [-1,1]){
  const x=1.814*s
  f.front(x,1.794,-.105,.896,.948,0xe4bd6c,M.MATTE)
  f.disk(x,1.851,-.098,.216,.216,0xc96944,M.MATTE,12)
  sign(f,x,1.535,-.091,.74,.143,s<0?'Local':'Organic',ink,'Serif',600,4)
 }
 // Green roll-down shade across the glazing with a shallow flat hood.
 q.box(.037,3.196,.911,15.28,.131,2.055,leaf,M.METAL,47)
 q.box(.029,3.096,1.951,15.284,.252,.102,deep,M.FABRIC,47)
 q.front(.025,3.021,2.006,15.269,.054,peridot,M.FABRIC)
 if(l){
  for(let i=-3;i<=3;i++)q.beam([2.414*i,3.094,.049],[2.414*i,3.091,1.891],.076,.068,white,M.METAL)
  edgeLights(q,l,0,.874,3.049,13.419,7)
 }
 // Store name and a small original peach medallion.
 q.box(.007,4.443,.057,6.603,1.416,.157,0xeee8cd,M.STUCCO,29)
 if(!l)return
 sign(q,.802,4.763,.149,4.758,.517,'COUNTRY SUN',deep,'Sans',750,4,false,true)
 sign(q,.802,4.151,.149,4.641,.488,'Natural Foods',leaf,'Sans',670,3,false,true)
 q.disk(-2.279,4.445,.146,.636,.636,0xe3a89b,M.MATTE,24)
 q.disk(-2.279,4.445,.15,.455,.455,0xf3c7ab,M.MATTE,24)
 for(let j=0;j<12;j++){
  const a=j*TAU/12,pt=(a,r)=>q.p(-2.279+r*cos(a),4.445+r*sin(a),.153)
  q.b.tri(pt(a-.143,.434),pt(a,.61),pt(a+.143,.434),0xa85243,M.MATTE)
 }
 sign(q,-2.279,4.453,.158,.683,.172,'440',deep,'Serif',600,7)
}
function bronze(q,l,h,t){
 const v=q.sub(0,0,t,h),n=l===2?7:5
 v.pole(0,0,-h,h,.036,0x837969,M.METAL,.033,6,false)
 for(let i=0;i<n;i++){
  const a=i*TAU/n,b=(i+1)*TAU/n
  const c=i%2?0x96734c:0xac8a5d
  const p=(a,r,y)=>v.p(cos(a)*r,y,sin(a)*r)
  const u=p(a,.731,.321),w=p(b,.731,.321),k=p((a+b)/2,.972,.544)
  v.b.tri(v.p(0,0,0),w,u,tint(c,.824),M.METAL)
  v.b.tri(u,w,k,c,M.METAL)
  if(l===2)v.b.tube(v.p(0,0,0),k,.012,.009,0x796544,M.METAL,4,false)
 }
}
function plaza(f,l,g){
 for(let p of picnic)patio(p,f,l,g)
 for(const [a,b,c,d]of shadeWall){
  const yaw=Math.atan2(d-b,c-a),q=f.sub((a+c)/2,(b+d)/2,yaw,.129),w=Math.hypot(d-b,c-a)
  if(g)g.rect(q,0,0,w,.56,.035)
  else{
   q.box(0,.309,0,w,.652,.498,0xb39a80,M.AGGREGATE,31)
   q.box(0,.651,0,w+.017,.084,.574,0xc5a784,M.CONCRETE,31)
   if(l===2){
    const r=rng(440)
    for(let j=0;j<w-.137;j+=.461)tuft(q,j-w/2+.211,.009,.423,.562,r.b(.221,.411),0x758239,r)
   }
  }
 }
 for(let i=0;i<6;i++){
  const x=-73.516+i*1.637,z=i?-8.11:-8.576
  if(!g)bronze(f.sub(x,z,0,.154),l,2.189+.258*(i%2),.142*i)
 }
 for(let [i,x]of racks.entries()){
  const c=i===2?0x6395af:i===4?0x31362a:0
  if(g)g.rect(f,x,-5.334,c?.576:.094,c?1.898:.698,.045)
  else bikeRack(f.sub(x,-5.334,-pi/2,.139),l,c)
 }
 for(let x of posts){
  if(g){g.post(f,x,-5.286,.114);continue}
  f.pole(x,-5.286,.128,.946,.091,aluminum,M.METAL,.097,8,'end')
  if(l)for(let y of [.722,.971])f.pole(x,-5.286,y,.047,.098,0xeae9d8,M.METAL,.101,7,false)
 }
 if(g){
  g.post(f,-63.98,-9.057,.359)
  g.rect(f,-62.973,-8.501,.791,.574,.033)
  return
 }
 bin(f.sub(-63.98,-9.057,0,.133),l)
 chalk(f.sub(-62.973,-8.501,-.547,.133),l,'Country Sun',['Organic','Produce','Daily'])
}
function building(f,l){
 const q=shell(f,left,right,face,-46.373,4.761,white,M.STUCCO,0)
 street(q,l)
 const barrel=(x,z)=>q.p(x,6.034-.0223*x*x,z)
 for(let j=0,n=l===2?12:6;j<n;j++){
  const u=(right-left)*(j/n-.5),v=u+q.len/n
  q.b.quad(barrel(u,-.173),barrel(v,-.173),barrel(v,-32.438),barrel(u,-32.438),0xb9b2a3,M.ROOF)
  q.b.quad(q.p(v,4.732,-32.441),q.p(u,4.732,-32.441),barrel(u,-32.441),barrel(v,-32.441),enamel,M.STUCCO)
 }
 const back=shell(f,-84.601,-79.123,-26.666,-36.769,3.665,0xc5b7a3)
 back.front(0,1.841,0,5.467,3.662,0xc5b7a3,M.STUCCO)
 const side=f.sub(right,-30.139,-pi/2),rear=f.sub(center,-46.373,pi)
 if(l){
  for(let x of [-14.626,-6.06,6.641,13.899])downpipe(side,l,x,4.917,.093,0xe5ddc7)
  shutter(side,l,-6.759,2.728,.071,.741,.416,0xb7a99a)
  for(let x of [-6.116,4.457])service(rear,l,x,.048,0xb3ab92)
  shutter(rear,l,-1.117,2.917,.091,1.961,.821,aluminum)
  units(q,l,6.034,[[.348,-8.427,1.998,2.897,1.228],[2.77,-25.964,1.261,1.641,1.074]])
 }
 plaza(f,l)
}
function walls(f,g){
 outline(g,f,[left,-14.118,right,-14.118,right,-46.373,left,-46.373,left,-36.769,
  -84.601,-36.769,-84.601,-26.666,left,-26.666])
 plaza(f,0,g)
}
export const country=site(59407,building,walls,plan)
