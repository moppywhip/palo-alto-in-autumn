// Approach from Yale Street. The through lane fans right before El
// Camino to leave a separate left turn lane next to the yellow lines.
import {pi,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {turn} from './calAvenuePaint.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'

const white=0xe9e6d9,gold=0xe8b635
function line(f,x,z,X,Z,w=.127,y=.016,c=white){
 const q=span(f,x,z,X,Z)
 q.flat(0,y,0,q.len,w,c,M.WHITELINE)
}
export function westApproach(f){
 const q=span(f,-254.09,-1.647,-216.788,-1.393)
 for(const k of [-.107,.107])q.flat(0,.013,k,q.len,.098,gold,M.WHITELINE)
 line(f,-254.09,1.524,-217.024,1.727)
 // Only the leftmost lane turns north. Leave a dotted break through
 // the Wells Fargo driveway in the eastbound cycle track.
 seam(f,-254.09,-216.941,1)
 seam(f,-254.09,-216.961,-1)
 const only=pic('South California left only',180,274,(c,w,h)=>{
  textFit(c,'ONLY',w*.5,h*.5,w-4,h-6,'Narrow',754,'#fff',3)
 })
 east(f,-231.52,.003).flat(0,.022,0,2.038,2.679,white,M.SIGN,only)
 east(f,-223.637,.057).flat(0,.022,0,2.306,3.956,white,M.SIGN,turn('left'))
}
const east=(f,x,z)=>f.sub(x,z,pi/2+.0066)
const seamZ=(u,s)=>s>0?4.184+.0063*(u+254.09):-4.549+.0096*(u+254.09)
function seam(f,lo,hi,s){
 const strip=(a,b)=>line(f,a,seamZ(a,s),b,seamZ(b,s),.118)
 const gaps=s<0?[[-310.743,-281.277],[-270.14,-254.07],[-249.96,-235.34]]:[[-302.395,-288.354],[-254.355,-233.744]]
 let p=lo
 for(let [x,X] of gaps){
  if(x>=hi||X<=p)continue
  if(p<x)strip(p,x)
  for(let a=x;a<X;a+=3.655){
   const L=Math.max(p,a),R=Math.min(hi,a+1.228,X)
   if(R-L<.061)continue
   strip(L,R)
   if(s<0&&a<-282)line(f,L,seamZ(L,s)-.729,R,seamZ(R,s)-.729,1.416,.012,0x72a950)
  }
  p=Math.min(hi,X)
 }
 if(hi>p+.018)strip(p,hi)
}
// On California the lane stencil includes a rider. The front wheel and
// body are stretched to read in perspective, as on the west approach.
function rider(){
 return pic('South California rider',160,372,c=>{
  c.strokeStyle=c.fillStyle='#fff'
  c.lineWidth=7
  for(const x of [36,124]){
   c.beginPath();c.ellipse(x,298,26,61,0,0,pi*2);c.stroke()
  }
  c.lineWidth=10;c.lineCap='round';c.lineJoin='round'
  c.beginPath();c.moveTo(37,295);c.lineTo(52,217);c.lineTo(103,220)
  c.lineTo(77,292);c.lineTo(37,295);c.moveTo(124,298);c.lineTo(102,208)
  c.lineTo(112,192);c.stroke()
  c.lineWidth=17
  c.beginPath();c.moveTo(61,180);c.lineTo(79,225);c.lineTo(71,267)
  c.moveTo(65,180);c.lineTo(49,219);c.lineTo(29,239);c.stroke()
  c.lineWidth=22
  c.beginPath();c.moveTo(59,181);c.lineTo(79,142);c.stroke()
  c.lineWidth=12
  c.beginPath();c.moveTo(77,148);c.lineTo(91,182);c.lineTo(109,192);c.stroke()
  c.beginPath();c.ellipse(91,118,10,18,.217,0,pi*2);c.fill()
  c.beginPath();c.moveTo(72,91);c.lineTo(72,47)
  c.lineTo(41,57);c.lineTo(80,5);c.lineTo(119,57)
  c.lineTo(88,47);c.lineTo(88,91);c.closePath();c.fill()
 })
}

const sweep=[[-310.669,.035],[-285.304,.211],[-282.348,.031],[-279.293,-.447],
 [-275.717,-1.188],[-272.993,-1.624],[-270.523,-1.756],[-254.09,-1.647]]
function centre(f){
 // Offset the ends of consecutive strips at the angle bisector.
 const m=sweep.map(([u,v],i)=>{
  const prev=sweep[i-1]||[u-1,v-.007],next=sweep[i+1]||[u+1,v+.0066]
  const a=Math.atan2(v-prev[1],u-prev[0]),b=Math.atan2(next[1]-v,next[0]-u)
  return d=>{
   const n=d/Math.cos((a-b)/2)
   return f.p(u-Math.sin((a+b)/2)*n,.013,v+Math.cos((a+b)/2)*n)
  }
 })
 for(let i=1;i<m.length;i++)for(const k of [-.107,.107]){
  const left=m[i-1],right=m[i],a=k-.049,b=k+.049
  f.b.quad(left(a),left(b),right(b),right(a),gold,M.WHITELINE)
 }
}
function fromYale(b,_,l){
 const f=ash(b)
 centre(f)
 line(f,-266.765,1.443,-254.09,1.524)
 // Green squares continue through the old bus bay outside 550.
 seam(f,-310.622,-254.09,-1)
 seam(f,-309.704,-254.09,1)
 if(l){
  east(f,-306.127,4.772).flat(0,.025,0,1.088,3.78,white,M.SIGN,rider())
  f.sub(-288.273,-5.6,-pi/2+.009).flat(0,.025,0,1.035,3.77,white,M.SIGN,rider())
 }
}
function west(b,_,l){
 const f=ash(b)
 line(f,-354.127,-3.556,-324.135,-3.348)
 line(f,-354.127,3.356,-324.052,3.479)
 if(l)f.sub(-330.57,-4.812,-pi/2+.007).flat(0,.023,0,1.099,3.923,white,M.SIGN,rider())
}
function fromWilliams(b,_,l){
 const f=ash(b)
 const north=u=>-3.556+(u+354.127)*.0047
 const south=u=>3.356+(u+354.127)*.00675
 // The north line breaks through the junction and dashes past the
 // magnolias. The southern one runs without interruption.
 line(f,-438.955,south(-438.955),-354.127,south(-354.127))
 line(f,-438.955,north(-438.955),-421.312,north(-421.312))
 for(let u=-403.748;u< -379.63;u+=3.658){
  const x=Math.min(u+1.218,-379.69)
  line(f,u,north(u),x,north(x))
 }
 line(f,-378.127,north(-378.127),-354.127,north(-354.127))
 if(l){
  const u=-361.742
  f.sub(u,south(u)+.954,pi/2+.0067).flat(0,.026,0,1.096,3.732,white,M.SIGN,rider())
 }
}
export function avenueMarkings(insert){
 const f=ash(null)
 for(let [x,mark,r]of [[-282.5,fromYale,30.105],[-339.09,west,16.129],[-396.54,fromWilliams,43.71]]){
  const q=f.sub(x,0)
  insert(q.x,q.z,mark,null,r)
 }
}
