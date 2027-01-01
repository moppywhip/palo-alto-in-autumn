// Two pale gravel tracks run into the shade on the west side of the
// Cambridge junction. The fence changes from solid boards to open
// pickets along the south lawn. The tyre marks undulate independently.
import {M,pi,rng,tint} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {fence} from './calCollegeWestYards.js'
import {bush,tuft} from './garden.js'
import {hedge} from './calYaleLots.js'
import {span} from './willowApproachCraft.js'
import {sign} from './atlas.js'

const moss=0x657039,post=0x505337,track=0xc09f85
const gravel=0xa38b74,steel=0x8b8983
const crown=u=>-102.583+.133*Math.sin((u+327)*.478)+.014*(u+327)
export function gardenFloor(y){
 const f=ash(null)
 y.put(f,[-364.295,-100.323,-326.5,-100.09,-326.451,-75.826,-364.498,-76.027],
  .142,0x7c8241,M.GRASS)
 y.put(f,[-357.211,-105.591,-326.439,-105.292,-326.381,-100.076,
  -349.612,-100.291,-358.229,-99.122],.146,moss,M.GRASS)
 y.put(f,[-357.606,-104.825,-344.779,-104.915,-333.134,-104.418,-326.358,-104.543,
  -326.423,-100.675,-340.723,-101.04,-351.323,-101.128,-356.736,-100.343],
  .154,gravel,M.GRAVEL)
 y.slab(-330.751,-326.267,-87.881,-76.835,0x765232,M.SOIL,.146)
 y.put(f,[-332.168,-82.698,-326.281,-82.735,-326.356,-81.121,-331.079,-80.964],
  .158,0xaa9076,M.BRICKWALK)
 y.slab(-324.886,-324.222,-99.978,-87.736,0x777a42,M.GRASS,.145)
 y.slab(-324.903,-324.277,-87.626,-76.859,0x7c8040,M.GRASS,.146)
}
function trackway(f,l,r){
 const colors=[0xaf907b,0xd4b79b,0xb5a587,0x846e58]
 for(const s of [-1,1]){
  const n=56
  let prev
  for(let i=0;i<=n;i++){
   const u=-326.47-(29.849/n)*i
   const v=crown(u)+.807*s+.02*Math.cos(i*.614)
   const w=.321+.058*Math.sin(i*.747)+r.b(-.081,.081)
   const p=(z)=>f.p(u,.157,z)
   const cur=[p(v-w),p(v+w)]
   if(prev)f.b.quad(prev[0],prev[1],cur[1],cur[0],tint(track,r.b(.978,1.028)),M.GRAVEL,[0,1,0])
   prev=cur
   if(!l)continue
   const edge=v+s*r.b(.443,.896)
   if(i%2===0)tuft(f,u,.158,edge,r.b(.087,.281),r.b(.064,.293),0x77864a,r)
   if(i>5&&i%4===0)tuft(f,u,.16,v-s*r.b(.635,.949),.174,r.b(.048,.128),0x767531,r)
   if(l===2)for(let j=0;j<4;j++){
    const a=r.b(-.471,.465),b=r.b(-.618,.618),d=r.b(.009,.031)
    f.ball(u+a,.156,v+b,d,r.pick(colors),M.PEBBLE,d*.312,d*.75,4)
   }
  }
 }
}
function nearFence(f,l,g){
 const left=[-326.837,-100.186],turn=[-344.66,-100.31],back=[-355.936,-100.363]
 fence(f,l,g,left,turn,post,1.04,true)
 fence(f,l,g,[-344.791,-100.311],back,0x62603d,.995,true)
 fence(f,l,g,[-326.71,-100.138],[-326.629,-88.103],0x5e593e,1.004,true)
 fence(f,l,g,[-326.614,-79.171],[-326.553,-76.137],0x5d5238,1.082,true)
 fence(f,l,g,[-326.692,-76.124],[-346.921,-76.254],0x6f614a,1.102,true)
 if(g)return
 for(let [a,b]of [[left,turn],[turn,back]]){
  const q=span(f,...a,...b)
  const n=Math.ceil(q.len/2.381)
  for(let i=0;i<n;i++){
   const x=q.len*(i/n-.5)
   q.box(x,.651,.034,.126,1.112,.135,post,M.PLANK,31)
   if(l)q.box(x,1.187,.04,.146,.052,.152,0x756c49,M.PLANK,31)
  }
 }
}
function curb(q,l){
 q.pole(0,0,.123,2.547,.036,steel,M.METAL,.033,7)
 q.pole(0,0,.14,.149,.059,0x696760,M.IRON,.047,7)
 q.box(0,2.45,.057,.342,.471,.036,steel,M.METAL)
 q.front(0,2.45,.079,.328,.458,0xe4e2d8,M.METAL)
 q.front(0,2.45,.084,.307,.429,0x2d6252,M.METAL)
 q.front(0,2.45,.089,.284,.408,0xeceae1,M.METAL)
 if(!l)return
 sign(q,0,2.514,.096,.216,.063,'PARKING',0x2e614f,'Sans',700)
 for(let j=0;j<3;j++)q.front(0,2.442-.053*j,.098,.192-.024*j,.014,0x4a7863,M.MATTE)
}
export function gravelYard(f,l,g){
 nearFence(f,l,g)
 hedge(f,g,l,-326.984,-87.527,-326.94,-83.121,.751,.78,.14)
 hedge(f,g,l,-327.088,-80.544,-327.035,-77.369,.854,.638,.15)
 if(g)return bollard(g,f,-324.463,-83.391,.064)
 const r=rng(44359)
 curb(f.sub(-324.463,-83.391,-pi/2-.137),l)
 trackway(f,l,r)
 for(let i=0;i<11;i++){
  const v=-99.183+i*.733
  bush(f,r.b(-347.57,-345.322),.15,v,r.b(.468,1.011),r.b(.918,2.131),
   r.pick([0x7a792d,0x586232,0x536a39]),r,1,i%5?0:0xce8a64)
 }
 // Short, patchy hedgerow along the wire side of the pickets.
 for(let j=0;j<20;j++){
  const x=-330.228-j*.831
  bush(f,x,.149,r.b(-100.151,-99.686),r.b(.481,.896),r.b(.886,2.038),
   r.pick([0x73622d,0x755635,0x5d592a]),r,1)
 }
 if(!l)return
 for(let j=0;j<43;j++){
  const x=r.b(-354.906,-326.65),z=r.b(-100.998,-100.183)
  tuft(f,x,.154,z,r.b(.148,.467),r.b(.151,.495),0x788c42,r)
  tuft(f,x,.154,r.b(-105.277,-104.388),.247,.247,0x697636,r)
 }
 for(let i=0;i<16;i++){
  const z=-87.312+i*.637
  if(z> -83&&z< -80.694)continue
  tuft(f,r.b(-330.612,-328.136),.153,z,.307,.374,r.pick([0x6f8334,0x807133]),r)
 }
}
