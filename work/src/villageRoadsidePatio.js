// Looking into Gott's from the freestanding lantern. The gate, four
// shades and walk are aligned on the same diagonal across Los Trancos.
// Under the shades, the benches run across the slope. The two nearest
// the shop run the other way, just outside the low stone returns.
import {Frame} from './mesh.js'
import {pi,round,M,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {bush,gardenTree,tuft} from './garden.js'
import {ribbon} from './pathPaving.js'
import {patio,curbCuts,lotGrade,arcadeGrade} from './villagePlan.js'
import {litWord} from './villageRoadsideRoof.js'
import {ketchup,meal} from './villageRoadsideTables.js'
import {fieldstone} from './villageLots.js'

const iron=0x322f2a,oxide=0x463831,steel=0x91877a,walnut=0x6c4935,
 cream=0xffefcf,plank=0xb1744c,stone=0xb6ac9d,base=patio(null,arcadeGrade)
const pair=[-1,1],h=.774,rail=.669,gate=4.733,chairs=[],shade=[]
function place(x,z,yaw,guests){
 const q=base.sub(x,z,yaw),people=[],i=chairs.length
 // Keep families together and leave the table across from them free.
 for(const [j,key]of guests.entries()){
  if(!key)continue
  const seat=q.sub((j%3-1)*.826,j<3?-rail:rail,j<3?0:pi)
  people.push({seat,key})
 }
 chairs.push({q,i,people})
}
place(-2.617,-3.034,0,[0,33,29,21,0,48])
place(-2.617,-1.02,0,[])
place(-2.617,.99,0,[24,0,0,35])
place(-2.617,3.001,0,[25,0,32,30,0,26])
place(2.617,-3.034,0,[0,0,0,0,23])
place(2.617,-1.02,0,[0,28,20,0,51,31])
place(2.617,.99,0,[])
place(2.617,3.001,0,[0,0,49,0,0,50])
place(-2.898,-5.635,pi/2,[0,25,0,0,20,32])
place(2.898,-5.635,-pi/2,[0,0,0,0,22])
for(const s of pair){
 shade.push([s*2.519,-2.026,s*.064,3.667],[s*2.534,2.007,-s*.054,3.621])
}

export function picnicGuests(dine){
 for(const a of chairs)for(const p of a.people)dine(p.seat,p.key)
}
function redwood(b,{q,i,people},l){
 const f=new Frame(b,q.x,q.z,q.a,q.y),r=rng(206+i*618)
 for(const s of [-1,0,1]){
  const y=s?.465:h,z=s*rail,n=s?2:5
  for(let k=0;k<n;k++){
   const t=z+(k-(n-1)/2)*.154,c=tint(plank,r.b(.827,1.053))
   f.box(0,y-.025,t,2.502,.049,.148,c,M.PLANK,31)
   if(l===2)for(const x of [-1.063,1.063])f.pole(x,t,y,.0037,.0071,steel,M.METAL,.0066,5)
  }
  for(const x of [-1.063,1.063]){
   f.box(x,y-.069,z,.096,.04,.146*n,iron,M.METAL)
   f.box(x,(y-.082)/2,z,.086,y-.084,.076,iron,M.METAL)
   if(l){
    f.box(x,.011,z,.151,.022,.129,oxide,M.METAL,31)
    for(const d of pair)f.box(x+.048*d,(y-.08)/2,z,.011,y-.085,.083,oxide,M.METAL)
   }
  }
 }
 if(!l)return
 for(const [k,{seat}]of people.entries())meal(new Frame(b,seat.x,seat.z,seat.a,seat.y),l,i*7+k,h+.001,.482)
 if(people.length>1||i===1)ketchup(f.sub(i%2?.405:-.401,-.033,i*.34,h+.001),l,i)
}

// The masonry on the garden side continues into the two short returns.
const masonry=[],hedges=[],trees=[]
for(const s of pair){
 masonry.push([s*4.216,-.106,.293,8.469])
 for(const j of pair)masonry.push([s*2.79,j*4.052,3.116,.281])
 hedges.push([s*5.025,-.212,0,1.178,7.843,.907])
 hedges.push([s*2.928,4.995,-s*.245,2.867,1.081,.689])
 trees.push([s*5.105,2.849,s<0?4.487:4.012],[s*4.917,-2.477,s<0?3.871:4.374])
}
function green(f,[x,z,a,w,d,H],l,j){
 const q=f.sub(x,z,a),r=rng(101+j*983),long=d>w,n=round((long?d:w)/.417)
 q.flat(0,.01,0,w+.117,d+.148,0x69503b,M.SOIL)
 for(let i=0;i<n;i++){
  const u=(i+.5)/n-.5
  const c=r.pick(long?[0x495137,0x393f28,0x565a39,0x6a5539]:[0x862e2d,0x813522,0x765037,0x4f4f30,0x71612b])
  bush(q,long?r.b(-.057,.057):u*w,.013,long?u*d:r.b(-.088,.069),.553,H*r.b(.89,1.114),c,r,l)
  if(l)for(const s of pair){
   const X=long?s*w*.431:u*w,Z=long?u*d:d*.411*s
   bush(q,X,.011,Z,.288,r.b(.264,.511),r.pick([0x793c27,0x7c4c26,0x534733,0x818030,0x90432f]),r,l)
   if(l===2)tuft(q,X,.024,Z,.325,r.b(.273,.418),0xa48949,r)
  }
 }
}
function arbor(q,l){
 for(const s of pair){
  const x=s*1.404
  fieldstone(q,x,0,.568,.574,.824,l,0)
  q.box(x,1.871,0,.268,2.018,.265,walnut,M.PLANK)
  q.box(x,.945,0,.293,.144,.29,oxide,M.METAL)
  q.box(x,2.921,0,.337,.096,.332,oxide,M.METAL)
  if(l)for(const y of [1.041,2.265,2.708]){
   q.box(x,y,0,.289,.063,.281,iron,M.METAL)
   for(const dir of [0,pi])q.sub(x,0,dir).disk(0,y,.148,.014,.014,steel,M.METAL,6)
  }
 }
 q.box(0,2.712,0,2.832,.198,.189,walnut,M.PLANK)
 q.box(0,2.484,0,2.731,.347,.127,oxide,M.METAL)
 litWord(q,0,2.512,.169,2.432,l)
}
// Slatted waste stations have a colour-keyed overhanging rain lid.
function bins(f,l){
 for(const [i,c]of [0x2f81a1,0x444440,0x598132].entries()){
  const q=f.sub(-4.751,-4.165-i*.696,-pi/2)
  q.pole(0,0,.038,.82,.287,iron,M.METAL,.291,14)
  if(l)for(let j=0;j<21;j++){
   const g=q.sub(0,0,j*2*pi/21)
   g.box(0,.444,.29,.072,.801,.024,0x473b31,M.PLANK)
  }
  q.pole(0,0,.817,.056,.306,c,M.METAL,.313,15)
  for(const j of pair)q.box(j*.223,.956,0,.049,.238,.213,c,M.METAL)
  q.pole(0,0,1.04,.076,.323,c,M.METAL,.241,15)
  if(!l)continue
  q.box(0,.647,.311,.259,.134,.013,cream,M.METAL)
  q.front(0,.647,.321,.246,.119,c,M.METAL)
  sign(q,0,.649,.326,.217,.057,['RECYCLE','LANDFILL','COMPOST'][i],cream,'Sans',725)
 }
}


// The top and toe meet the two grades exactly. The short curb returns
// belong to the pavement beside the ramp and leave a two-metre clear way.
// Keep the brick bed above the concrete pan wrapping the corners.
const bricks=lotGrade+.011,rise=arcadeGrade-bricks,ramp=1.526
const site=patio(null)
const point=(x,z)=>{
 const [a,,b]=site.p(x,0,z)
 return [a,b]
}
for(const [z,s]of curbCuts){
 const Z=z+s*ramp
 ribbon(point(-1.026,z),point(1.026,z),point(1.026,Z),point(-1.026,Z),
        bricks,arcadeGrade,'Los Trancos Lane',stone,M.CONCRETE,10,{skin:11})
}
const toe=curbCuts[0][0],end=curbCuts[1][0]
ribbon(point(-1.417,toe),point(1.417,toe),point(1.417,end),point(-1.417,end),
       bricks,bricks,'Los Trancos Lane',0x776559,M.HERRINGBONE,11,{
        skin:11,uv:(x,z)=>[((x-site.x)*site.u+(z-site.z)*site.v)/2.84,((x-site.x)*site.v-(z-site.z)*site.u)/2.84]})
function crossing(b,_,l){
 const q=patio(b,lotGrade)
 for(const s of pair){
  q.flat(s*1.625,.011,(toe+end)*.5,.402,end-toe,stone,M.CONCRETE)
  if(l)for(let i=1;i<8;i++)q.flat(s*1.625,.016,toe+(end-toe)*i/8,.399,.012,0x695d50)
 }
 for(const [z,s]of curbCuts){
  const f=q.sub(0,z,s<0?pi:0)
  for(const a of pair)f.box(1.083*a,.059,ramp*.5,.114,.12,ramp,0xc3b6a4,M.CONCRETE,31)
  const y=d=>bricks-lotGrade+.006+rise*d/ramp
  const p=(x,d)=>f.p(x,y(d),d)
  f.b.quad(p(-.964,.631),p(.964,.631),p(.964,.048),p(-.964,.048),0xd0954b,M.AGGREGATE)
  if(l===2)for(let k=0;k<10;k++){
   const d=.072+.058*k
   for(let i=-16;i<=16;i++)f.pole(.0578*i,d,y(d)-.002,.008,.012,0xf9b855,M.CONCRETE,.007,5)
  }
 }
}

function finish(b,_,l){
 const q=patio(b,arcadeGrade)
 for(const [x,z,w,d]of masonry)fieldstone(q,x,z,w,d,.578,l,.001)
 arbor(q.sub(0,gate),l)
 bins(q,l)
 for(const [i,row]of hedges.entries())green(q,row,l,i)
 for(const [i,[x,z,h]]of trees.entries())gardenTree(q,x,z,h,1.576,i%2?0x9d5024:0x903b32,553+i*314,l,0,true)
 // The seams in the older arcade run diagonally to this court.
 // Give the poured apron its own slab alignment, continuous to the gate.
 const width=8.871,depth=11.858
 q.flat(0,.006,-1.525,width,depth,0xb9b1a5,M.CONCRETE,[0,0,width/5.917,depth/5.929])
 q.flat(0,.007,4.644,2.173,.481,0xb9b1a5,M.AGGREGATE)
 if(l)for(const z of [3.091,-4.384])q.flat(0,.011,z,2.388,.476,0x968978,M.AGGREGATE)
}
// Table, canopy and gate collisions are placed from the same axes as
// the planks. Keep the central path empty from both approaches.
export function picnic(world,insert,canopy){
 const nav=world.nav,curb=base.sub(0,(toe+end)*.5)
 insert(curb.x,curb.z,crossing,0,7.582)
 insert(base.x,base.z,finish,0,9.341)
 for(const [x,z,w,d]of masonry)nav.rect(base,x,z,w,d,.055)
 for(const [x,z,a,w,d]of hedges)nav.rect(base.sub(x,z,a),0,0,w,d,.08)
 for(const s of pair)nav.rect(base,s*1.404,gate,.568,.574,.053)
 nav.rect(base,-4.751,-4.861,.61,2.006,.043)
 for(const a of chairs){
  insert(a.q.x,a.q.z,redwood,a,1.588)
  nav.rect(a.q,0,0,2.506,1.634,.043)
 }
 for(const [x,z,a,w]of shade){
  const f=base.sub(x,z,a)
  nav.post(f,0,0,.058)
  insert(f.x,f.z,(b,_,l)=>canopy(patio(b,arcadeGrade).sub(x,z,a),w,2.512,false,l),0,2.699)
 }
}
