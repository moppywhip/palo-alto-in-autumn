// Long single-aisle houses, upholstered side walls and a low fabric
// skirt below each screen. Heights here are absolute, including the
// carpet. See aquariusPlan for the entry ramps and seating stations.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {cinema,aq,rake,stage,barEdge,deckEnd} from './aquariusPlan.js'
import {chairs430} from './aquariusChairs.js'

const felt=M.FABRIC,coal=0x171821,slate=0x343949,velvet=0x1e1a27,iron=0x242630
const head=4.317,warm=0xffedbf,ash=0xd9d8cc
const projected=[M.HILLS,M.ORCHARD]
function carpet(f,s,l){
 const W=aq.half-aq.divider
 let x=s<0?-aq.half:aq.divider
 const colors=[0x3c3945,0x36343f,0x383646,0x34343e]
 const tile=(a,b,d,D,c)=>{
  const y=rake(d),Y=rake(D)
  f.b.quad(f.p(a,y,-d),f.p(b,y,-d),f.p(b,Y,-D),f.p(a,Y,-D),c,felt)
 }
 if(l<2){
  tile(x,x+W,aq.cross,stage,colors[0])
  tile(x,x+W,stage,deckEnd,colors[2])
  tile(x,x+W,deckEnd,aq.screen,colors[1])
 }else{
  const r=rng(1969+s)
  for(let j=0;j<13;j++){
   let A=x+j*W/13,B=A+W/13
   for(let [a,b,k]of [[aq.cross,stage,1],[stage,deckEnd,37],[deckEnd,aq.screen,4]])for(let i=0;i<k;i++){
    tile(A,B,a+(b-a)*i/k,a+(b-a)*(i+1)/k,colors[(r.b(0,3.995)|0)])
   }
  }
 }
 // The sloping approach begins just beyond the bar stools.
 tile(s<0?-aq.half:barEdge,s<0?-barEdge:aq.half,aq.front,aq.cross,0x5d534b)
 const q=f.sub(s*barEdge,0,-s*pi*.5)
 q.front(s*(aq.front+aq.cross)/2,.307,0,aq.cross-aq.front,.32,iron,M.METAL)
}
function screen(f,h,l){
 const s=h?1:-1,q=f.sub(s*aq.centre,-aq.screen)
 const W=5.998,H=3.042,Y=2.621,trim=.123
 q.front(0,(head+.104)*.5,-.143,6.921,head-.061,coal,felt)
 q.box(0,Y,-.078,W+trim*2,H+trim*2,.105,0x11141a,felt)
 // The two looped projections use the same surface slots as the
 // existing light art. The renderer distinguishes the sites by block.
 q.front(0,Y,0,W,H,h?0xf7ba8a:0xd6eeff,projected[h])
 q.box(0,1.004,-.024,W+.445,.064,.092,iron,M.METAL)
 if(l){
  const n=l===2?94:37
  for(let i=0;i<n;i++){
   const X=k=>6.658*(k/n-.5)
   const bottom=k=>.131+.019*sin(k*.884)
   const edge=k=>q.p(X(k),bottom(k),.033+.03*cos(k*2.817))
   const top=k=>q.p(X(k),1.024,.018+.013*cos(k*2.817))
   q.b.quad(edge(i),edge(i+1),top(i+1),top(i),tint(velvet,.982+.182*sin(i*2.512)),felt)
  }
 }
}
function source(q,l){
 // Angled dark loudspeakers with a beveled grille and stalk.
 q.box(0,0,.106,.15,.093,.247,iron,M.METAL)
 q.beam([0,-.271,.185],[0,.272,.345],.227,.369,coal,M.IRON)
 const down=(u,v)=>q.p(u,.273*v-.047,.389+.081*v)
 q.b.quad(down(-.151,-.867),down(.151,-.867),down(.151,.867),down(-.151,.867),0x13141c,M.FABRIC)
 if(l===2)q.front(0,-.262,.34,.046,.02,0xafb0a7,M.METAL)
}
function sides(f,h,s,l){
 // s is the wall side inside this room. h distinguishes its audience,
 // h=0 for the south, left-hand room.
 const t=h?1:-1
 const x=t*aq.centre+s*(aq.half-aq.divider)/2
 const v=f.sub(x,0,s*pi*.5)
 const start=7.466,end=30.934,J=5,pitch=(end-start)/J
 const a=h?0x282b36:0x2e2b3e
 v.front(-s*(start+end)/2,head*.5,0,end-start,head,0x292831,felt)
 // Exposed relief behind lights. Battens above the dark chair rail
 // are set behind panels of blue fabric.
 for(let j=0;j<J;j++){
  const d=start+pitch*(j+.5)
  const q=v.sub(-s*d,0),y=rake(d),base=y+.713
  q.box(0,(head+base)/2,.044,pitch-.653,head-base,.073,tint(a,1+.038*cos(j*9.916+h)),felt,61)
  q.box(0,base-.027,.054,pitch-.623,.048,.099,iron,M.IRON,61)
  if(l)q.box(0,(head+base)/2,.083,.035,head-base,.029,tint(a,.778),felt,61)
  if(l)source(q.sub(.884*s,.064,-s*.244,3.208+.186*cos(j*4.713)),l)
  if(j===J-1)continue
  const D=d+pitch*.5,r=v.sub(-s*D,0),light=2.503+rake(D)*.36
  r.box(0,head*.5,.031,.497,head,.051,0x4f4855,M.FABRIC,61)
  r.box(0,light,.102,.104,.327,.099,0x857e72,M.METAL,61)
  for(let a of [-1,1]){
   r.box(.242*a,head*.5,.059,.026,head,.042,coal,M.METAL)
   r.box(0,light+.162*a,.111,.088,.01,.087,ash,M.GLOW)
  }
 }
}
function ceiling(f,s,l){
 const W=aq.half-aq.divider,xc=s*aq.centre,D=aq.screen-aq.cross+.193
 const r=f.sub(xc,-aq.cross-D/2,0,head)
 r.box(0,.011,0,W+.012,.022,D,0x272636,felt,32)
 if(l){
  const grid=0x1b1d28
  for(let i=-5;i<=5;i++)r.box(W*i/11,-.004,0,.018,.011,D,grid,M.METAL,47)
  for(let i=-18;i<=18;i++)r.box(0,-.003,D*i/37,W,.016,.014,grid,M.METAL,47)
  for(let i=-2;i<=2;i++){
   const d=4.095*i+.374,x=1.866*s
   r.box(x,-.027,d,.549,.031,.448,coal,M.METAL)
   if(l===2)for(let j=-5;j<=5;j++)r.box(x,-.051,d+j*.0321,.479,.011,.013,slate,M.METAL)
   for(let z of [-2.443,.622,2.428]){
    r.pole(z,d-.838,-.043,.051,.098,iron,M.METAL,.097,9)
    r.pole(z,d-.838,-.049,.024,.072,z===2.428?0xe4e4cc:warm,M.GLOW,.071,9)
   }
  }
 }
}
function projection(f,h,l){
 const s=h?1:-1,x=s*aq.centre
 const q=f.sub(x,-7.552,pi)
 // The rear sound wall terminates short of the aisle.
 const L=aq.side-aq.divider
 q.front(s*.765,2.271,.006,L+.016,4.219,0x2b293a,felt)
 q.box(0,3.51,.041,1.796,.547,.071,iron,M.METAL)
 q.front(0,3.517,.087,1.662,.452,0x0d101a,M.GLASS)
 q.box(.108,3.507,.092,.012,.473,.041,iron,M.METAL)
 q.disk(.617*s,3.464,.108,.061,.051,0xb2cfdd,M.GLOW,12)
 if(l)for(let x of [-1,1])q.box(x*1.497,2.396,.025,.037,3.831,.031,coal,M.METAL)
}
export function movieHalls(b,l){
 const f=cinema(b)
 for(let h of [0,1]){
  const s=h?1:-1
  carpet(f,s,l)
  screen(f,h,l)
  ceiling(f,s,l)
  for(let a of [-1,1])sides(f,h,a,l)
  projection(f,h,l)
 }
 chairs430(b,l)
}
