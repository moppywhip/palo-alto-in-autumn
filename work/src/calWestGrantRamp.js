// The exclusion in the ground survey is 6.472 by 12.416 metres. This
// is the approach to the garage, not the interior of the garage. The
// two tracks fall at different rates. Use the very same triangles for
// both the walking height and the rendered section.
import {M,mix,pi} from './palette.js'
import {guard} from './calBirchJoinery.js'
import {sign} from './atlas.js'
const lo=-146.133,hi=-139.611,width=hi-lo
const gates=[
 [152.814,-2.063,-1.707],[153.176,-1.929,-1.476],
 [154.226,-1.619,-1.19],[155.582,-1.272,-.854],
 [157.118,-.873,-.432],[158.647,-.579,-.267],
 [160.181,-.326,-.133],[161.653,-.151,-.022],
 [162.839,-.047,.061],[164.312,.097,.129],[165.323,.137,.137]
]
const paint=0xe3deca,stone=0xb9b4aa,steel=0x6b6e69,iron=0x282c2b
export function slopeGrade(x,z){
 if(x<lo||x>hi||z<gates[0][0]||z>gates.at(-1)[0])return null
 for(let i=1;i<gates.length;i++){
  const [a,y,Y]=gates[i-1],[b,h,H]=gates[i]
  if(z>b)continue
  const s=(x-lo)/width,t=(z-a)/(b-a)
  if(s+t>=1)return h+(H-h)*s+(Y-H)*(1-t)
  return y+(Y-y)*s+(h-y)*t
 }
 return null
}
const center=(lo+hi)/2
function wall(f,l,west){
 const x=west?lo:hi,s=west?-1:1,z=159.064
 f.box(x+s*.096,-.838,z,.251,2.863,12.632,stone,M.CONCRETE,31)
 f.box(x+s*.105,.583,z,.293,.067,12.647,0xe2dbcc,M.STONE,31)
 for(let i=0;i<=8;i++){
  const v=153.051+i*1.437
  f.box(x+s*.061,.982,v,.054,.815,.054,steel,M.METAL,15)
 }
 for(let h of [.801,1.072,1.379])f.pipe([x+s*.061,h,153.021],[x+s*.061,h,164.587],.024,steel,M.METAL,.023,6)
 if(!l)return
 for(let i=0;i<5;i++){
  const v=154.004+i*2.334,h=slopeGrade(x,v)+.547
  const lamp=f.sub(x-s*.042,v,west?-pi/2:pi/2,h)
  lamp.box(0,0,0,.294,.148,.061,iron,M.METAL)
  lamp.front(0,.005,.034,.253,.076,0xffdeae,M.GLOW)
 }
}
function throat(f,l){
 const q=f.sub(center,153.167)
 q.front(0,-.713,0,6.633,3.269,0x191814,M.MATTE)
 q.box(0,1.166,-.372,6.948,.659,1.632,stone,M.CONCRETE)
 q.box(0,1.47,-.374,6.981,.084,1.673,paint,M.STONE)
 for(let s of [-1,1]){
  q.box(s*3.069,-.634,.086,.332,3.107,.436,0xaaaba3,M.CONCRETE,15)
  q.box(s*2.896,-.74,.308,.089,1.793,.049,0xc49242,M.METAL,31)
  q.box(s*1.587,.83,.1,.929,.099,.106,0xffddac,M.GLOW)
 }
 for(let j=0;j<9;j++)q.front(0,-1.638+.303*j,.023,5.944,.053,0x595950,M.METAL)
 if(l)for(let i=-22;i<=22;i++)q.box(i*.129,-.521,.056,.021,2.746,.042,steel,M.METAL,13)
 sign(q,0,1.211,.449,1.988,.168,'PARKING',iron,'Sans',670,3)
 // The covered part of the trench is separated from the drive aisle.
 for(let i=-3;i<=3;i++)q.box(i*1.1,1.902,-.998,.047,.816,.047,steel,M.METAL,15)
 q.box(0,2.299,-.994,6.69,.049,.052,steel,M.METAL)
}
export function slope(f,l,g){
 if(g){
  for(let x of [lo,hi])guard(g,f,x,152.817,x,165.329,.107)
  guard(g,f,lo,153.47,hi,153.47,.051)
  g.rect(f,center,152.953,6.889,1.653,.041)
  return
 }
 for(let i=1;i<gates.length;i++){
  const [z,y,Y]=gates[i-1],[Z,h,H]=gates[i]
  const a=f.p(lo,h,Z),b=f.p(hi,H,Z),c=f.p(hi,Y,z),d=f.p(lo,y,z)
  f.b.tri(a,b,c,0xaaa399,M.CONCRETE)
  f.b.tri(a,c,d,0xaaa399,M.CONCRETE)
  if(l){
   for(let j=1;j<=4;j++){
    const t=mix(z,Z,j*.187),v=t+.019
    const p=(x,t)=>f.p(x,slopeGrade(x,t)+.005,t)
    f.b.quad(p(lo+.033,v),p(hi-.033,v),p(hi-.033,t),p(lo+.033,t),0x79756d,M.CONCRETE)
   }
  }
  // Split the stripe on the diagonal of each concrete panel so both
  // halves sit nine millimetres above the changing crossfall.
  const p=(x,z)=>f.p(x,slopeGrade(x,z)+.009,z)
  const x=center-.051,X=center+.051
  const from=p(x,mix(Z,z,(x-lo)/width)),to=p(X,mix(Z,z,(X-lo)/width))
  f.b.quad(p(x,Z),p(X,Z),to,from,paint,M.MATTE)
  f.b.quad(from,to,p(X,z),p(x,z),paint,M.MATTE)
 }
 wall(f,l,true)
 wall(f,l,false)
 throat(f,l)
}
