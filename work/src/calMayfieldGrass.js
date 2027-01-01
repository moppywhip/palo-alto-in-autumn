// Stiff rushes along the access path and finer straw-coloured clumps
// at the base of the sculpture. Fan the outer blades low and let only
// the flowering stems reach the top of the clump.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {bush} from './garden.js'
import {unit} from './mesh.js'

const beds=[
 [-231.75,379.961,-226.623,375.815,1.231],
 [-235.427,382.625,-231.422,380.597,1.277],
 [-237.341,383.094,-237.07,388.192,1.339],
 [-236.399,384.953,-232.169,382.511,1.116],
 [-240.951,383.089,-240.938,387.456,1.228],
 [-242.41,382.556,-244.31,384.277,1.376],
 [-230.196,377.556,-227.991,375.983,1.408],
 [-225.473,378.399,-223.549,376.334,1.226],
 [-229.499,383.662,-227.553,384.746,.318],
 [-227.209,384.694,-224.896,384.125,.279],
 [-225.016,383.647,-224.758,380.826,.294]
]
export function blades(q,x,z,h,r,l){
 const dry=h<.59,wide=dry?.53:1.11,b=q.b
 const n=l===2?71:l===1?33:12
 const angle=r.b(0,2*pi)
 for(let i=0;i<n;i++){
  const a=angle+i*2.39996,dx=cos(a),dz=sin(a)
  const lean=r.b(.035,.967),seed=i%7===3
  const height=h*r.b(.788,1.141)*(seed?1.137:1-.462*lean*lean)
  const sweep=wide*(.071+.607*lean)*(seed?.512:1)
  const side=r.b(-.247,.235)*wide
  const width=(seed?.0055:r.b(.009,.027))*(l===2?1:l===1?1.324:1.701)*(dry?.587:1)
  const pt=(t,w)=>{
   const reach=wide*.163*lean+sweep*t*(.269+.731*t)
   const out=side*t+width*w
   return q.p(x+reach*dx-dz*out,.103+height*(1.26-.26*t)*t,z+reach*dz+dx*out)
  }
  const N=unit(q.u*dx-q.v*dz,.25+lean*.66,q.v*dx+q.u*dz)
  const c=r.pick(dry?[0xd3b873,0xba9858,0xb59b65,0x9f8547]:
    [0x53502c,0x404325,0x414827,0x6b613a,0x57512e,0x444029,0x393e2c])
  const left=pt(.473,-.844),right=pt(.473,.844)
  b.quad(pt(0,-1),pt(0,1),right,left,c,M.MATTE,N,null,[.51,.51,.832,.832])
  const L=pt(.807,-.491),R=pt(.807,.491)
  b.quad(left,right,R,L,tint(c,1.095),M.MATTE,N)
  b.tri(L,R,pt(1,0),tint(c,1.196),M.MATTE,N)
  if(seed&&l){
   b.quad(pt(.921,-1.54),pt(.921,1.54),pt(1.056,.46),pt(1.056,-.46),
    dry?0xc8a572:0x8d734f,M.MATTE,N)
  }
 }
}
function reeds(b,p,l){
 const q=span(ash(b),...p),r=rng(Math.round(119514*p[0])),dry=p[4]<.59
 const n=Math.ceil(q.len/(dry?.407:.539))
 for(let i=0;i<n;i++){
  const x=((i+r.b(.269,.738))/n-.5)*q.len,z=r.b(-.227,.227)
  const h=p[4]*r.b(.839,1.116)
  if(!dry)bush(q,x,.106,z,.65,.611*h,0x363e28,r,1)
  blades(q,x,z,h,rng(Math.floor(-p[0]*15349+i*34667)),l)
 }
}
export function addGrasses(insert){
 const f=ash(null)
 for(const p of beds){
  const q=span(f,...p)
  insert(q.x,q.z,reeds,p,q.len/2+1.88)
 }
}
