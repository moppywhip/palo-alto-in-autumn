// 2275 El Camino Real. The projecting ends are taller than the
// centre bays. On Cambridge the same moulding returns across a
// one-storey wing with a long bank of frosted glass.
import {M,pi} from './palette.js'
import {span,ring} from './willowApproachCraft.js'
import {pane,units,service,downpipe,shutter} from './calAshMasonry.js'
import {ash,apron,site} from './calAshPlan.js'
import {parkingPole,kerb} from './calYaleEastDetail.js'
import {bronze,base,sand,trim,lantern,tallWindow,moulding,entrance} from './calYaleEastBronze.js'
import {hedge,bed,lot,row} from './calYaleLots.js'

// Reverse the civic ring to face the street, retaining every return.
// Separate heights give a low service wing with the roof visible from
// the public garage, east of the main offices.
const front=[
 [-162.808,-139.106],[-163.924,-135.749],[-162.612,-135.55],
 [-166.929,-120.157],[-168.844,-120.433],[-169.277,-115.196],
 [-165.559,-109.894],[-142.177,-110.491],[-139.892,-110.435],
 [-140.044,-113.311],[-142.161,-113.357],[-142.307,-118.497],
 [-144.067,-118.471],[-144.3,-134.258],[-142.523,-134.28],
 [-142.516,-133.924],[-130.642,-134.096],[-130.716,-139.209],
 [-139.578,-138.952]
]
const outline=front.flat(),F=ash(null),plate=apron(),H=9.287
const side=(f,i)=>span(f,...front[i],...front[(i+1)%front.length])
const corner=side(F,5)
plate.put(F,[-164.451,-139.113,-170.027,-118.359,-171.968,-110.109,
 -171.91,-109.739,-171.604,-109.204,-140.163,-109.122,-140.164,-111.701,
 -165.413,-111.183,-167.572,-115.335,-164.411,-131.073,-161.804,-138.944],.149,0xcbb8a3,M.TRAVERTINE)
plate.put(corner,[-1.676,-.773,-1.676,.056,1.676,.056,1.676,-.773],.159,0x9f7963,M.STONE)
for(let [x,z]of [[-168.541,-107.91],[-171.214,-119.361],[-168.522,-129.737]])
 plate.slab(x-.588,x+.601,z-.604,z+.615,0x856548,M.SOIL,.154)
plate.put(F,[-144.482,-134.219,-144.021,-110.316,-128.948,-110.138,
 -129.636,-134.388],.146,0x65635c,M.ROAD)
bed(plate,-138.417,-130.912,-113.014,-110.689)
bed(plate,-131.731,-130.545,-133.984,-125.819)
bed(plate,-135.792,-131.619,-133.843,-132.647)
const cars=lot(
 row(-141.391,-132.506,0,2.649,pi,[[3,0],0,0,[6,7],0],5.132),
 row(-135.504,-115.907,2.682,0,pi/2,[0,[11,5]],5.118)
)
function face(q,l,h,short=false){
 const w=q.len
 q.box(0,1.883,-.118,w+.007,3.824,.271,base,M.TRAVERTINE,29)
 q.box(0,(h+3.759)/2,-.122,w,h-3.759,.259,sand,M.STUCCO,29)
 moulding(q,l,h,short)
}
function relief(q,l,x,w,y,h){
 if(l!==2)return
 const u=q.sub(x,.106,0,y)
 u.box(0,0,0,w,h,.067,trim,M.STONE,29)
 for(let i=0;i<3;i++){
  const x=w*(i-1)*.256
  u.box(x,0,.043,w*.172,h*.682,.093,sand,M.STONE,31)
  u.front(x,0,.097,w*.117,h*.492,trim,M.STONE)
 }
}
function bookend(q,l){
 face(q,l,H)
 const w=Math.min(1.566,q.len*.436)
 tallWindow(q,l,.037,w,7.461)
 lantern(q,l,-q.len*.41)
 relief(q,l,.037,w+.203,3.495,.379)
 for(let s of [-1,1])for(let y of [4.329,6.774])
  relief(q,l,.037+s*(w*.5+.367),.528,y,.526)
}
function ribbon(q,l){
 const w=q.len
 face(q,l,8.229)
 const inner=w-.754
 for(let i=0;i<4;i++){
  const x=inner*((i+.5)/4-.5)
  pane(q,l,x,1.837,.041,inner/4-.599,2.134,bronze,0x557477,1,2,false,.07)
  q.box(x,.741,.143,inner/4-.534,.094,.286,trim,M.STONE,61)
  if(l){
   q.box(x,.947,.231,inner/4-.903,.41,.436,0x50542f,M.SHRUB,31)
   q.box(x,.628,.219,inner/4-.731,.416,.459,base,M.TRAVERTINE,61)
  }
 }
 pane(q,l,0,5.314,.036,inner,2.668,bronze,0x435f6b,1,8,false,.092)
 q.box(0,6.727,.396,inner+.164,.129,1.135,bronze,M.METAL,63)
 for(let i=0;i<=10;i++){
  const x=inner*(i/10-.5)
  q.pipe([x,7.414,.14],[x,6.788,.862],.029,bronze,M.METAL,.028,5)
 }
 if(l)for(let j=1;j<6;j++)
  q.box(0,6.833,.115+j*.14,inner+.01,.042,.099,0x443c33,M.METAL)
}
function cambridge(q,l){
 const w=q.len,h=5.648
 const levels=[[0,4.116,H],[4.116,8.96,8.173],[8.96,12.951,H],[12.951,w,h]]
 for(let [a,b,t]of levels){
  const v=q.sub((a+b-w)/2,0)
  v.len=b-a
  if(t===H)bookend(v,l)
  else{
   face(v,l,t,t===h)
   if(t===h){
    pane(v,l,.086,1.758,.053,v.len-1.051,2.829,bronze,0x9ebbbb,1,7,true,.081)
    lantern(v,l,v.len/2-.403)
   }else{
    pane(v,l,0,1.783,.049,v.len-.781,2.486,bronze,0x8bb1b2,1,2,true,.081)
    pane(v,l,0,5.382,.051,v.len-.879,2.893,bronze,0x54717a,1,2)
   }
  }
  if(t<8.9)for(let s of [-1,1])if(s<0||b<w-.013)
   v.sub(s*v.len/2,-2.332,s*pi/2).front(0,(t+H)/2,.033,4.746,H-t,sand,M.STUCCO)
 }
}
function roofs(f,l){
 const deck=(v,h,c)=>f.b.poly([ring(f,v)],h,c,M.ROOF)
 deck(outline,3.712,0x877f6c)
 deck([...front.slice(0,7).flat(),-152.573,-110.236,-152.733,-139.036],8.036,0xb9ac96)
 const r=f.sub(-152.791,-124.67,-pi/2)
 r.front(0,5.876,.091,28.832,4.335,sand,M.STUCCO)
 for(let [x,z,w,d]of [[-154.644,-113.184,3.948,6.077],[-158.997,-136.617,7.612,4.698]]){
  f.box(x,8.531,z,w,1.053,d,sand,M.STUCCO,15)
  f.box(x,9.156,z,w+.09,.211,d+.113,trim,M.STONE,31)
 }
 const v=f.sub(-166.417,-114.225,-.641)
 v.box(.247,-.008+8.632,-.511,7.239,1.106,3.402,sand,M.STUCCO,31)
 if(l){
  units(f,l,8.036,[[-156.147,-127.074,2.471,3.014,1.017],[-156.283,-123.361,2.451,3.085,.956]])
  units(f,l,3.712,[[-145.312,-123.854,1.112,7.392,.834],[-145.149,-131.073,1.181,4.029,.827],[-134.754,-136.614,1.949,1.992,.588]])
 }
}
function bank(f,l){
 const a=i=>side(f,i)
 bookend(a(0),l)
 face(a(1),l,H)
 ribbon(a(2),l)
 face(a(3),l,H)
 bookend(a(4),l)
 entrance(a(5),l,H)
 cambridge(a(6),l)
 for(let i=7;i<18;i++){
  const q=a(i),h=i===8||i===9?5.639:i===11||i===12?5.526:4.087
  q.front(0,h/2,0,q.len,h,base,M.STUCCO)
  q.box(0,h-.113,0,q.len+.027,.184,.271,trim,M.METAL,61)
 }
 const rear=a(12)
 service(rear,l,-3.851,.078,0x76634d,1.493,2.409)
 for(let i=0;i<3;i++)pane(rear,l,-1.172+i*3.312,1.939,.043,2.726,2.115,bronze,0x659296,1,2,true)
 for(let x of [-6.937,7.132])downpipe(rear,l,x,5.437,.131,bronze)
 shutter(a(15),l,2.972,2.494,.064,2.753,1.237,0x745e48)
 a(18).front(0,2.146,0,a(18).len,4.278,base,M.STUCCO)
 a(18).front(3.833,6.141,.042,a(18).len-7.527,3.956,sand,M.STUCCO)
 roofs(f,l)
 outside(f,l)
}
function cabinet(f,l,g){
 const q=f.sub(-172.091,-115.393,-1.301)
 if(g)return g.rect(q,0,0,.853,.593,.041)
 q.box(0,1.029,0,.813,1.806,.586,0x8f9595,M.METAL,31)
 q.box(0,1.951,0,.877,.082,.669,0xb3b2ae,M.METAL,61)
 q.box(0,1.045,.301,.744,1.719,.019,0xaeb5b2,M.METAL,29)
 if(l){
  q.box(.274,1.023,.328,.023,.178,.032,bronze,M.METAL)
  shutter(q,l,-.137,1.695,.339,.337,.097,0x8a8e8a)
 }
}
function outside(f,l,g){
 cabinet(f,l,g)
 parkingPole(f,l,g,-146.445,-107.592,.009)
 if(g)cars.block(g)
 else{
  cars.mark(f,l)
  kerb(f,l,-142.042,-107.379,-154.621,-107.341)
  f.flat(-143.673,.148,-108.104,2.309,1.128,0x979d96,M.METAL)
  f.flat(-143.67,.151,-108.099,2.18,.993,0xb1ae9f,M.METAL)
 }
 hedge(f,g,l,-137.481,-111.987,-131.741,-111.987,1.378,1.633,.189)
 hedge(f,g,l,-131.061,-132.779,-131.061,-126.178,.984,1.438,.184)
}
function walls(f,g){
 const q=side(f,5)
 const a=ring(q,[-1.612,.019,-1.612,-.689,1.612,-.689,1.612,.019])
 const b=ring(f,front.slice(0,6).flat()),c=ring(f,front.slice(6).flat())
 g.poly([...b,...a,...c],.052)
 outside(f,0,g)
}
export const jpMorgan={...site(44597,bank,walls,plate),extra:cars.add}
