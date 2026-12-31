// View from the Alma curb. A flush wood fence has boards showing
// through the ivy at the blue sign north of the driveway.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {mat,topLine} from './climbingIvy.js'

const lattice=0x694733,oak=0x523726,blue=0x3a589e
const plate=1.491
// The O is much wider than the L, and all the strokes have the same
// section. Bend the two round letters and the P from short brass strips.
function lettering(q,l){
 q.box(0,plate,.203,2.879,.479,.052,0x344473,M.METAL)
 q.front(0,plate,.232,2.871,.475,blue,M.METAL)
 if(!l)return
 const r=rng(11939),h=.134,brass=0xedd595
 for(const dx of [-1.392,1.392]){
  q.disk(dx,plate,.236,.016,.016,0x91735a,M.METAL,8)
  if(l===2)for(let j=0;j<11;j++)q.disk(dx+r.b(-.028,.027),plate+r.b(-.214,.214),.235,r.b(.002,.011),r.b(.003,.023),r.pick([0x836040,0x90684a,0x6a4d38]),M.MATTE,6)
 }
 function stroke(x,y,u,v){
  if(l===2)q.beam([x+.014,plate+y-.018,.237],[u+.014,plate+v-.018,.237],.012,.006,0x27386c,M.MATTE)
  // Frame.beam rotates around its horizontal axis on sloped strokes.
  // Round brass rods keep the same weight on the verticals and arcs.
  q.pipe([x,plate+y,.267],[u,plate+v,.267],.0094,brass,M.METAL,.0094,l===2?7:4,false)
 }
 function arc(x,y,rad,start,angle,n){
  const p=i=>[x+rad*cos(start+i*angle/n),y+rad*sin(start+i*angle/n)]
  for(let i=0;i<n;i++)stroke(...p(i),...p(i+1))
 }
 for(const x of [-1.281,.86]){
  stroke(x,-h,x,h);stroke(x-.073,h,x+.073,h)
 }
 for(const x of [-1.163,-1.029])stroke(x,-h,x,h)
 stroke(-1.163,.022,-1.029,.022)
 stroke(-.954,-h,-.954,h)
 for(let y of [-h,.013,h])stroke(-.954,y,-.849,y)
 stroke(-.594,-h,-.594,h)
 for(let y of [h,-.004])stroke(-.594,y,-.565,y)
 arc(-.565,.065,.069,-pi/2,pi,11)
 for(const x of [-.387,.468]){
  for(const s of [-1,1])stroke(x+s*.087,-h,x,h)
  stroke(x-.049,-.014,x+.049,-.014)
 }
 for(const x of [-.242,.614]){
  stroke(x,-h,x,h);stroke(x,-h,x+.131,-h)
 }
 for(const x of [.059,1.143])arc(x,0,h,0,TAU,l===2?32:18)
 if(l===2)for(let x of [-1.28,-1.029,-.954,-.594,-.387,-.242,.059,.468,.614,.86,1.143]){
  q.pipe([x,plate+h,.227],[x,plate+h,.264],.0071,0x8f7750,M.METAL)
 }
}

const north=-562.698,end=-505.675,left=-162.408,right=-152.072
const face=b=>new Frame(b,left,(north+end)/2,pi/2)
function screen(q,length,l,plaque=false){
 const half=length/2,r=rng(q.x*3.119+q.z*7.348)
 q.box(0,1.021,0,length,1.889,.132,lattice,M.PLANK)
 const n=Math.ceil(length/1.84)
 for(let i=0;i<=n;i++){
  const x=i*length/n-half
  q.box(x,.998,-.092,.128,1.997,.129,oak,M.PLANK)
 }
 for(let y of [.372,1.682])q.box(0,y,-.126,length,.108,.113,oak,M.PLANK)
 const tag=half-6.166,seed=417+q.x*3+q.z,high=topLine(2.049,3.41)
 const spans=plaque?
  [[-half,tag-1.71,.161,high],
   [tag-1.71,tag+1.71,.167,x=>1.01+.165*sin(x*4.03)+.107*cos(7.7*x)],
   [tag-1.71,tag+1.71,x=>1.892+.055*sin(x*7.81),high,false],
   [tag+1.71,half,.186,high]]:
  [[-half,half,.142,high]]
 mat(q.sub(0,.058),l,seed,spans)
 if(!plaque)return
 const f=q.sub(tag,0)
 if(l){
  for(let k=-13;k<=13;k++){
   const w=.13,x=k*w
   f.box(x,1.243,.078,w-.004,1.449,r.b(.063,.159),tint(lattice,r.b(.773,1.137)),M.PLANK,13)
   if(l===2)f.front(x-w/2,1.28,.097,.013,1.404,0x302318,M.PLANK)
  }
 }
 lettering(f,l)
}

export function ivyScreen(b,l,g){
 const q=face(b),w=end-north,d=right-left,t=q.sub(w*.5-.033,-d*.5,-pi/2)
 if(g){
  g.rect(q,0,0,w,.143,.079)
  g.rect(t,0,0,d,.146,.062)
  return
 }
 screen(q,w,l,true)
 screen(t,d,l)
}
export const insideCorner=[right,end]
