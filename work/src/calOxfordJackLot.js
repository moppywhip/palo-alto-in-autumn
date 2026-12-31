// 2280 El Camino. The island bends the drive-through around the
// row of three, with an exit to El Camino beyond the patio. The stall
// count includes the compact stalls and the two wide accessible ones.
import {paint,specs} from './motors.js'
import {M,pi} from './palette.js'
import {lot,row,access,arrow,stripedLot,tarmac,hedge} from './calYaleLots.js'
import {ash,apron,site} from './calAshPlan.js'
import {square,span} from './willowApproachCraft.js'
import {sign,pic,textFit} from './atlas.js'
import {jackFront} from './calOxfordJackPlan.js'
import {offer} from './calOxfordJackPrint.js'

const pale=0xf3eee0,steel=0x82837e,iron=0x403937,red=0xa42f32,blue=0x245995
const paving=0x66615f,kerb=0xbeb6a9
const cars=lot(
 row(-251.993,-144.132,-.01,2.718,pi+.006,[
  [11,19],0,[1,21],0,[3,6],[8,0],0,0,[2,10,1],0,[0,14],0,[1,4]],5.214),
 row(-234.759,-136.728,3.521,.01,-2.052,[
  0,[2,9],0,[4,0],[3,14],0,[1,3]],5.412),
 row(-209.906,-136.723,3.477,.015,-2.051,[0,0],5.369),
 row(-236.521,-125.779,2.64,.748,1.847,[[2,8],0,[0,4]],5.292)
)
const f=ash(null),p=apron(),jack=jackFront(f)
// The painted line on Cambridge terminates at the unimpeded 19' entry.
const asphalt=[-254.846,-148.742,-239.592,-148.645,-239.626,-140.632,-201.257,-140.416,
 -209.039,-111.819,-209.749,-109.186,-211.451,-108.054,-254.993,-108.303]
const backBay=[-5.737,-14.426,-5.565,-.249,-6.069,-.197,-6.192,-14.672]
const soil=[-239.818,-127.118,-239.658,-128.223,-239.212,-129.151,-238.129,-130.194,
 -237.038,-130.531,-238.636,-124.481,-239.689,-125.819]
p.put(f,asphalt,tarmac,paving,M.ROAD)
p.put(f,soil,.196,0x6f4933,M.SOIL)
p.put(jack,backBay,.151,0x8c8981,M.CONCRETE)
p.put(jack,square(-4.157,-19.922,1.003,8.784),.201,0x725a3a,M.SOIL)
p.put(jack,square(.098,-14.258,10.982,1.421),.152,0xbfb7ac,M.CONCRETE)
p.put(jack,[5.39,-13.629,5.399,.632,7.591,.766,7.49,-10.821,7.253,-11.959,6.983,-12.841],
 .15,0xc1b5a3,M.CONCRETE)
const queue=jack.sub(-6.994,-3.973,pi*.5)
function chainFence(q,g,l,n,opaque=false){
 if(g)return g.rect(q,0,0,q.len,.089,.034)
 const high=opaque?1.977:1.225
 for(let i=0;i<=n;i++)q.pole((i/n-.5)*q.len,0,.149,high+.043,.031,steel,M.METAL,.031,6,'end')
 q.box(0,high+.119,0,q.len,.046,.041,steel,M.METAL)
 q.front(0,high/2+.147,.009,q.len,high,0x94908b,M.FENCE)
 if(opaque)q.box(0,1.147,-.034,q.len,.965,.033,pale,M.FABRIC,3)
}
function pole(f,g,l,x,z){
 if(g)return g.rect(f,x,z,.519,.548,.067)
 const v=f.sub(x,z)
 v.box(0,.491,0,.568,.791,.569,kerb,M.CONCRETE,31)
 v.box(0,3.511,0,.133,5.364,.139,iron,M.METAL,31)
 v.box(0,6.041,.639,.129,.132,1.133,iron,M.METAL)
 v.box(0,5.996,1.083,.608,.213,.735,iron,M.METAL)
 if(l){
  v.box(0,5.899,1.105,.494,.091,.571,0xeee9d4,M.GLOW)
  v.box(0,.937,0,.311,.117,.305,iron,M.METAL,31)
  v.beam([0,5.441,.029],[0,6.028,.759],.049,.067,iron,M.METAL)
 }
}
function driveScreen(f,g,l){
 const r=jackFront(f),a=r.sub(.114,-25.533,-pi*.5)
 const face=r.sub(-3.716,-24.754,pi+.174)
 const arch=r.sub(-3.893,-24.957,-pi/2)
 if(g){
  g.rect(a,0,0,1.091,2.041,.039)
  g.rect(face,0,0,.421,.298,.031)
  g.rect(arch,0,0,.168,.143,.019)
  return
 }
 a.box(0,1.063,0,.396,1.881,1.877,iron,M.METAL,31)
 a.box(-.22,1.492,0,.124,1.056,1.933,red,M.METAL)
 for(let k=0;k<2;k++){
  const q=a.sub(.188,-.497+k*.988,0)
  q.box(.118,1.332,0,.593,1.577,.801,iron,M.METAL)
 }
 // A separate hanging height bar protects the covered lane.
 arch.box(0,1.607,0,.137,3.113,.136,iron,M.METAL,31)
 arch.box(1.782,3.144,0,3.691,.091,.107,iron,M.METAL)
 arch.box(2.037,2.869,.003,2.951,.166,.109,red,M.METAL)
 if(l){
  for(let x of [.867,3.301]){
   arch.pole(x,0,2.867,.281,.009,steel,M.METAL,.009,6,false)
   arch.front(x,2.871,.061,.376,.128,0xf1e8c9,M.MATTE)
  }
  sign(arch,2.066,2.871,.065,1.667,.103,'CLEARANCE',pale,'Sans',813,7)
 }
 face.box(0,.845,0,.216,1.489,.217,iron,M.METAL,31)
 face.box(0,1.448,0,.392,.761,.234,iron,M.METAL)
 if(!l)return
 face.front(0,1.269,.124,.284,.193,0x242529,M.MATTE)
 sign(face,0,1.655,.125,.317,.094,'ORDER',pale,'Narrow',777,3)
 const b=a.sub(.616,0,-pi/2)
 for(let k=0;k<3;k++){
  const x=(k-1)*.606
  b.box(x,1.416,0,.646,1.282,.123,iron,M.METAL)
  b.front(x,1.421,.071,.574,.868,pale,M.LIT,offer(k*2))
  sign(b,x,1.96,.076,.526,.086,['BURGERS','CHICKEN','SIDES'][k],pale,'Narrow',710)
 }
}
function shed(f,l,g){
 if(g)return g.rect(f,-249.103,-147.434,8.988,2.112,.046)
 const q=f.sub(-249.103,-147.434)
 q.box(0,1.316,0,8.929,2.491,2.134,0xded6c6,M.VERTICAL_SIDING,15)
 q.box(0,2.582,0,9.081,.198,2.287,0x887e72,M.TIN)
 for(let x of [-1.661,1.668]){
  q.box(x,1.199,1.074,3.212,2.277,.046,0xada699,M.VERTICAL_SIDING)
  if(l)for(let i of [-1,1])q.box(x+.226*i,1.132,1.118,.042,.309,.059,iron,M.METAL)
 }
}
export const jackStorage=site(44641,shed,(f,g)=>shed(f,0,g))
function signArrow(r){
 const plane=pic('2280 drive',132,102,(g,w,h)=>{
  textFit(g,'DRIVE',w*.5,26,123,37,'Narrow',840,'#f4eddd',4)
  textFit(g,'THRU',w*.5,73,121,37,'Narrow',840,'#f4eddd',6)
 })
 r.sub(-2.238,0,pi/2).flat(0,.152,0,1.409,1.174,pale,M.SIGN,plane)
 arrow(r)
}
function marking(f,l){
 cars.mark(f,l)
 for(let [x,z]of [[-209.886,-136.6],[-206.374,-136.496]]){
  const a=f.sub(x,z,-2.051)
  access(a)
  const b=f.sub(x-1.284,z-2.774)
  b.pole(0,0,.136,2.166,.033,steel,M.METAL,.033,6)
  b.box(0,2.117,0,.312,.461,.046,blue,M.METAL)
  sign(b,0,2.161,.029,.211,.114,'P',pale,'Sans',706)
  sign(b,0,2.038,.03,.274,.057,'ACCESS',pale,'Narrow',586)
 }
 for(let [x,z,a]of [[-245.175,-112.342,pi*.5],[-247.892,-112.633,-pi*.5],
   [-245.379,-126.48,pi*.5],[-248.347,-127.49,-pi*.5],[-233.41,-131.21,pi],
   [-206.53,-131.127,pi],[-211.466,-113.954,.126]])arrow(f.sub(x,z,a))
 stripedLot(f.sub(-208.098,-136.725,-2.051),l,5.403,.896)
 stripedLot(f.sub(-237.373,-136.063,-2.051),l,4.941,1.739)
 const q=jackFront(f)
 signArrow(q.sub(-.456,-28.358,-pi))
 for(let z of [-.463,1.11])q.flat(-7.07,.154,z,3.128,.135,pale,M.WHITELINE)
 for(let i=0;i<7;i++)q.flat(-8.316+i*.422,.155,.318,.199,1.387,pale,M.WHITELINE)
}
export function lotSlabs(ap){
 ap.slabs.push(...p.slabs)
}
export function lotDetails(f,l,g){
 const q=jackFront(f)
 if(g){
  cars.block(g)
  g.rect(queue,0,0,specs[3][0]-.128,specs[3][1]-.066,.081)
 }
 else if(l)marking(f,l)
 // Lamp at the College-side entrance and a second one near the
 // midpoint of the hedge. They face back toward the parking aisle.
 for(let [x,z]of [[-203.362,-135.976],[-221.989,-139.823],[-237.834,-109.008]])pole(f,g,l,x,z)
 chainFence(span(f,-218.222,-140.386,-201.973,-140.263),g,l,8,true)
 chainFence(span(f,-239.571,-140.582,-218.211,-140.385),g,l,11)
 chainFence(span(f,-254.591,-108.666,-254.642,-146.041),g,l,16)
 chainFence(span(q,-3.734,-24.825,-3.742,-15.769),g,l,4)
 driveScreen(f,g,l)
 hedge(f,g,l,-235.329,-140.11,-209.246,-139.829,.751,1.194)
 hedge(q,g,l,-4.231,-23.909,-4.231,-16.314,.626,.543,.196,0xece3c2)
}
export function jackParked(w){
 cars.add(w)
 w.lotCars.push([queue.x,queue.z,queue.a,3,paint[0],tarmac])
}
