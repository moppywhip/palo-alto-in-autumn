// Movable goals at Mayfield. Two pairs face along the white touchlines.
// Small goals sit behind the gold ends or roll onto the warm-up apron.
import {M,pi} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {pitches,tilt,turf} from './calMayfieldPlan.js'

const enamel=0xf2f1ea,frame=0xbfc3bc,cord=0xe6e2d4
const senior=[3.715,2.494,2.18,.841],junior=[2.773,2.072,1.732,.652]
const spares=[
 [-300.13,214.012,pi+tilt],
 [-305.216,294.61,tilt],
 [-278.564,306.136,pi+tilt],
 [-344.146,291.524,pi/2+tilt]
]

function fabric(q,l,w,h,d,e){
 // Slack at mid-span is shared between the roof and the back. Tie the
 // sides back to the triangular struts. UVs here are metres of netting.
 const n=l===2?12:6,low=.078
 const rear=(x,t)=>{
  const slack=1-(x/w)**2
  return q.p(x,h-(h-low)*t-slack*.096*(1-t),e+(d-e)*t+slack*t*(1-t)*.452)
 }
 const rows=l===2?4:2
 for(let i=0;i<n;i++){
  const x=w*(i*2/n-1),X=w*((i+1)*2/n-1)
  const u=256+x+w,U=256+X+w
  q.b.quad(q.p(x,h,.026),q.p(X,h,.026),rear(X,0),rear(x,0),cord,M.FENCE,null,[u,0,U,e])
  for(let j=0;j<rows;j++){
   const t=j/rows,b=(j+1)/rows,tape=Math.hypot(d-e,h-low)
   q.b.quad(rear(x,t),rear(X,t),rear(X,b),rear(x,b),cord,M.FENCE,null,[u,e+t*tape,U,e+b*tape])
  }
 }
 for(const s of [-1,1]){
  const p=[q.p(w*s,low,.025),q.p(w*s,low,d),q.p(w*s,h,e),q.p(w*s,h,.025)]
  const u=[[256,0],[256+d,0],[256+e,h-low],[256,h-low]]
  for(const i of [1,2])q.b.tri(p[0],p[i],p[i+1],cord,M.FENCE,null,[...u[0],...u[i],...u[i+1]])
 }
}
function portable(q,l,g,[w,h,d,e]){
 const r=w===junior[0]?.05:.059
 for(const s of [-1,1]){
  const x=w*s
  if(g){wall(g,q,x,0,x,d,r);continue}
  q.pole(x,0,0,h,r,enamel,M.METAL,r,l?12:6,false)
  q.pipe([x,h-.012,.01],[x,h-.012,e],.038,frame,M.METAL,.038,l?8:4)
  q.pipe([x,h-.012,e],[x,.068,d],.033,frame,M.METAL,.033,l?7:4)
  q.box(x,.057,d/2,.087,.108,d,enamel,M.METAL,31)
  if(!l)continue
  // Raised transport wheels, folding axles and corner sleeves
  q.pipe([x,h-.352,e+.011],[x,h-.041,.228],.016,frame,M.METAL)
  q.box(x,.186,d-.341,.057,.301,.078,0x838d8f,M.METAL)
  q.pipe([x+s*.042,.261,d-.341],[x+s*.109,.261,d-.341],.119,0x353637,M.MATTE,.119,12)
  q.pipe([x+s*.031,.261,d-.341],[x+s*.12,.261,d-.341],.064,0xb4b6aa,M.METAL,.064,10)
  q.pipe([x,.261,d-.341],[x+s*.134,.261,d-.341],.02,0x70706e,M.METAL)
  if(l===2){
   q.pole(x,0,.025,.206,r+.004,frame,M.METAL,r+.004,12)
   q.pole(x,0,1.524,.091,r+.003,0x203974,M.MATTE,r+.003,12)
   for(let i=0;i<7;i++)q.pole(x,0,.376+.26*i,.009,r+.002,0xb7bab7,M.METAL,r+.002,12)
  }
 }
 if(g){wall(g,q,-w,d,w,d,.052);return}
 q.pipe([-w-r,h,0],[w+r,h,0],r,enamel,M.METAL,r,l?12:6)
 q.box(0,.052,d,2*w+.082,.096,.091,frame,M.METAL,31)
 fabric(q,l,w-.009,h-.019,d-.007,e)
 if(l===2)for(const s of [-1,1])for(let i=1;i<=3;i++){
  const x=s*(w-i*.144)
  q.pipe([x-.019,h,0],[x+.019,h,0],r+.003,0xb5b8af,M.METAL,r+.003,12)
 }
}
export function goalFrames(f,fn){
 for(const {u,v,r}of pitches){
  const t=f.sub(u,v,tilt,turf)
  for(const s of [-1,1])fn(t.sub(s*r,0,-s*pi/2),senior)
 }
 for(const [u,v,a] of spares)fn(f.sub(u,v,a,turf),junior)
}
function drawGoal(b,[u,v,a,dims],l){portable(ash(b).sub(u,v,a,turf),l,null,dims)}
export function addGoals(g,insert){
 const f=ash(null)
 goalFrames(f,(q,dims)=>{
  portable(q,0,g,dims)
  const x=q.x-f.x,z=q.z-f.z
  insert(q.x,q.z,drawGoal,[f.u*x+f.v*z,f.u*z-f.v*x,q.a-f.a,dims],4.49)
 })
}
