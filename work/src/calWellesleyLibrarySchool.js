// Small storage annex, playroom stoop and east edge of the play yard.
// The open shade frame is distinct from the canvas over the play area.
import {M,pi,tint} from './palette.js'
import {ash} from './calAshPlan.js'
import {pane,downpipe} from './calAshMasonry.js'
import {facet} from './willowApproachCraft.js'
import {court} from './calWellesleyLibraryPaving.js'
import {plaster,white,frame} from './calWellesleyLibraryCasements.js'
import {barrel,tilePlane} from './calWellesleyLibraryRoof.js'
import {left,littleDoor,rear} from './calWellesleyLibraryWest.js'
import {perimeter} from './calWellesleyLibraryFence.js'

const f=ash(null),iron=0x36332d,cedar=0x804d2a,red=0xb37a59,clay=0xb96f51
const oak=0xc08347,last=-522.916,end=-516.798,out=-111.744
// Brick paths in the classroom court. Leave the dark planted pockets
// on both sides of the path to the timber steps. A shallow concrete
// route in front of the picnic tables continues under the trellis.
court.put(f,[-524.844,-107.992,-524.662,-98.119,-521.978,-98.119,-522.128,-95.551,
 -513.788,-95.551,-513.744,-94.289,-521.734,-94.289,-521.734,-90.875,
 -523.101,-90.875,-523.101,-96.676,-526.251,-96.676,-526.31,-108.04],
 .176,red,M.HERRINGBONE,.051)
court.slab(-531.295,-525.947,-106.207,-98.861,0xc2b5a2,M.AGGREGATE,.165)
court.slab(-536.848,-522.826,-106.618,-105.234,0xc6b6a1,M.CONCRETE,.184)
court.slab(-537.138,-535.594,-105.736,-95.529,0xc1b09b,M.CONCRETE,.169)
court.slab(-525.463,-515.297,-97.029,-96.582,0x6d4b29,M.SOIL,.172)
court.slab(-517.607,-513.042,-111.852,-109.758,0xb3a392,M.AGGREGATE,.161)
court.slab(-513.637,-511.041,-111.258,-109.797,0x99664d,M.HERRINGBONE,.154)

function annex(f,l,g){
 const x=(last+end)/2,W=end-last,z=(out+rear)/2,d=rear-out
 if(g){
  g.rect(f,x,z,W,d,.053)
  return
 }
 const h=2.835
 f.box(x,h/2,z,W,h,d,white,M.STUCCO,14)
 const b=f.sub(x,out,pi)
 littleDoor(b,l,.625,.252,.989,2.092)
 b.box(-1.182,1.382,.098,.751,1.947,.243,0x958d7c,M.METAL,31)
 if(l)for(let i=0;i<7;i++)b.front(-1.171,.588+i*.051,.226,.58,.021,0x504c44,M.METAL)
 const depth=d+.669,w=W*.5+.278
 tilePlane(b,[-w,-depth,w,-depth,w,.292,-w,.292],(u,v)=>2.952-.186*v,clay)
 barrel(b.sub(0,.292),l,w*2,2.899,.186)
 for(let s of [-1,1]){
  const q=b.sub(s*(w-.279),0,-s*pi/2)
  const a=q.p(-s*d,h,.007),c=q.p(0,h,.007)
  q.b.tri(s>0?a:c,s>0?c:a,q.p(-s*d,3.205,.007),plaster,M.STUCCO)
  b.beam([s*w,2.815,.29],[s*w,3.304,-depth],.107,.137,cedar,M.PLANK)
 }
 downpipe(b,l,2.744,2.878,.104,0x614331)
}
// The room steps out under the timber cross-bracing. The short tiled
// side run is lower than the pitch of the main roof.
function endWall(f,l){
 const a=f.sub(left,-102.395,pi/2)
 const w=5.648,z=1.671
 a.box(0,1.498,.763,w,2.969,z,white,M.STUCCO,13)
 for(let s of [-1,1])
  pane(a,l,s*1.784,1.864,1.598,1.11,1.616,frame,0x6d6247,4,3,false,.035)
 const q=a.sub(0,1.584)
 littleDoor(q,l,0,.419,.908,2.106)
 tilePlane(a,[-3.116,-.113,3.116,-.113,3.116,1.955,-3.116,1.955],(x,v)=>3.658-v*.278)
 barrel(a.sub(0,1.955),l,6.232,3.113,.278)
 for(let s of [-1,1]){
  const p=a.sub(s*w/2,0,-s*pi/2)
  p.box(-s*.837,3.041,.003,1.667,.182,.071,white,M.STUCCO,1)
  const at=(x,h)=>p.p(x,h,.039)
  p.b.tri(at(-s*1.664,3.06),at(0,3.06),at(0,3.584),white,M.STUCCO)
  a.beam([3.061*s,3.597,-.112],[3.061*s,3.046,1.951],.145,.083,cedar,M.PLANK)
 }
 q.box(0,.264,.446,1.271,.321,.793,0xbeb6a7,M.AGGREGATE,29)
 q.box(0,.192,.991,1.294,.214,.307,0xcec4aa,M.AGGREGATE,29)
}
function stair(f,l){
 const a=f.sub(-514.681,-97.087)
 const b=a.sub(0,.732)
 b.box(0,.27,0,1.793,.284,1.514,red,M.BRICKWALK,31)
 b.box(0,.211,.91,1.788,.165,.31,0xb47c5c,M.BRICKWALK,31)
 const run=5.978
 facet(a,[-run,1.361,-.868,1.361,-.868,.172,-run,.172],
   u=>.411+.043*(u+.87),red,M.BRICKWALK,.181,0x8d553c)
 if(!l)return
 // Timber edging, iron pickets and the flat returns at each landing.
 for(let z of [.17,1.365]){
  const c=z<.4?0x89624a:0x9c684c
  const rail=(u,y)=>[u,y,z]
  const up=u=>.411+.043*(u+.87)
  a.beam(rail(-run,.174),rail(-.867,.406),.094,.074,c,M.BRICK)
  a.pipe(rail(-run,1.069),rail(-.867,1.301),.024,iron,M.METAL,.024,6)
  const n=l===2?39:12
  for(let i=0;i<=n;i++){
   const u=-run+(run-.869)*i/n
   a.box(u,up(u)+.438,z,.028,.885,.026,iron,M.IRON,15)
  }
 }
 for(let s of [-1,1]){
  a.pipe([s*.869,1.298,1.363],[s*.869,1.216,1.818],.029,iron,M.METAL,.029,7)
  a.pipe([s*.869,.267,1.806],[s*.869,1.212,1.806],.022,iron,M.METAL,.022,7)
  if(s>0)a.pipe([s*.869,1.303,.166],[s*.869,1.298,1.367],.022,iron,M.METAL,.022,7)
 }
}
function picnic(q,l,small=false){
 const h=small?.489:.602,w=small?1.307:1.397,plank=small?.123:.148
 for(let s of [-1,1]){
  q.box(0,h*.61,s*.478,w,.052,.21,oak,M.PLANK,31)
  q.box(0,h,s*plank,w,.06,plank-.006,oak,M.PLANK)
  q.box(s*w*.358,h*.614-.052,0,.083,.088,1.181,0x9b5b2e,M.PLANK)
  for(let a of [-1,1])q.beam([s*w*.358,.002,.423*a],[s*w*.358,h-.017,.114*a],.083,.072,0xb46f36,M.PLANK)
 }
 q.box(0,h,0,w,.06,plank-.006,0xcd9356,M.PLANK)
 if(l===2)for(let s of [-1,1])
  q.box(.536*s,h-.081,0,.081,.089,.509,0xb37239,M.PLANK)
}
function shade(f,l){
 // Positions and direction of the posts follow the two rows of
 // circles and squares shown in the 2016 plan.
 const q=f.sub(-527.824,-102.168),xs=[-3.146,-.821,1.421,3.129],zs=[-2.891,-1.563,1.579,2.872]
 for(let x of xs){
  q.box(x,2.708,0,.179,.213,6.872,cedar,M.STAINED)
  for(let z of zs){
   q.box(x,1.404,z,.164,2.673,.17,0x815032,M.STAINED,15)
   if(l){
    q.box(x,.29,z,.176,.227,.183,0x554a3d,M.METAL,15)
    if(Math.abs(z)>2)q.beam([x,2.102,z],[x,2.663,z-Math.sign(z)*.677],.112,.104,cedar,M.PLANK)
   }
  }
 }
 for(let z of zs)q.box(0,2.89,z,6.903,.173,.13,0x935e35,M.STAINED)
 const n=l?21:8
 for(let i=0;i<=n;i++){
  const x=3.358*(i*2/n-1)
  q.box(x,3.036,0,l?.126:.281,.144,6.832,tint(0x926441,.96+.05*(i%4)),M.PLANK,63)
 }
 if(!l)return
 for(let [x,z,a]of [[-1.871,-.576,.073],[-1.917,.891,.049],[.312,.665,-.018],[2.172,-.442,pi/2]])
  picnic(q.sub(x,z,a,.167),l,x>0)
}
export function school(f,l,g){
 perimeter(f,l,g)
 annex(f,l,g)
 if(!g){
  endWall(f,l)
  stair(f,l)
  shade(f,l)
 }
}
