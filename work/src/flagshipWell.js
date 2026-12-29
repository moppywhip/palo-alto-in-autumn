// The narrow strip alongside 270 on the 2020 plan is open to below.
// It cuts the paving AND the planting substrate under it. The well
// belongs to a private stair, outside the passage's black guard rail.
import {pi,M,sin,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {bush} from './garden.js'
const west=128.416,north=23.022,east=131.544,top=35.456,toe=29.821,X=130.045
export const courtWell=[west,north,east,north,east,toe,X,top,west,top]
const tile=0x989185,edge=0xb1a68f,plinth=0x716356,rail=0x483f3a
export function well270(b,l){
 const f=new Frame(b,0,0,0,.162)
 const risers=18,rise=.166,bottom=-risers*rise
 const step=(top-toe)/risers
 const R=rng(13591)
 const concrete=0x91877b
 // Cast retaining edges. The fourth side abuts the first riser.
 for(let i=0;i<10;i+=2){
  const x=courtWell[i],z=courtWell[i+1],X=courtWell[(i+2)%10],Z=courtWell[(i+3)%10]
  const a=Math.atan2(Z-z,X-x),u=Math.hypot(X-x,Z-z)
  const p=f.sub((X+x)/2,(Z+z)/2,a)
  p.box(0,(bottom-.021)*.5,-.045,u+.118,.031-bottom,.149,concrete,M.CONCRETE)
  if(i===2){
   p.box(0,-1.686,.021,u-.36,2.468,.018,0x576262,M.GLASS)
   for(let j=1;j<5;j++)p.box((j/5-.5)*u,-1.676,.044,.066,2.551,.068,rail,M.METAL)
  }
 }
 b.poly([courtWell],bottom+.157,0x786f62,M.CONCRETE)
 const center=(west+X)/2,w=X-west
 f.box(center,.014,top+.451,w+.09,.061,.908,concrete,M.CONCRETE)
 f.box(center,bottom+.021,(toe+north)/2,w,.082,toe-north,concrete,M.CONCRETE)
 for(let j=0;j<risers;j++){
  const z=top-(j+.5)*step,h=-(j+1)*rise
  f.box(center,(h+bottom)*.5,z,w-.025,h-bottom+.017,step+.001,tint(tile,R.b(.96,1.02)),M.CONCRETE)
  f.box(center,h+.011,z-step*.5+.018,w-.031,.021,.042,edge,M.METAL)
 }
 // The bounding walls sweep inwards by the lower treads. Each run has
 // its own continuous, descending handrail and footings.
 for(let s of [-1,1]){
  let last=null
  const n=risers*2
  for(let j=0;j<=n;j++){
   const t=j/n,ease=sin(pi*t)
   const u=center+s*(.701-.24*ease+.055*sin(3*pi*t))
   const z=top-(top-toe)*t,h=bottom*t
   const pt=[u,h+.95,z]
   if(last){
    f.pipe(last,pt,.025,rail,M.METAL,.025,9)
    f.beam([last[0]+.044*s,last[1]-.158,last[2]],[u+.044*s,h+.792,z],.116,.079,edge,M.CONCRETE)
    f.box(u+.047*s,(h+bottom+.779)*.5,z,.105,h-bottom+.745,step*.52,concrete,M.CONCRETE)
   }
   if(j%6===0)f.pole(u,z,h-.042,1,.017,rail,M.METAL,.018,7)
   last=pt
  }
 }
 // Shrub bed by the inside of the stair and a short lit landing.
 const bed=f.sub(130.318,26.057,0,bottom)
 bed.box(0,.296,0,1.362,.663,3.349,plinth,M.STONE)
 bed.box(0,.634,0,1.209,.047,3.206,0x594534,M.SOIL)
 for(let j=0;j<4;j++){
  const c=[0x668049,0x537344,0x758742,0x466143][j]
  bush(bed,R.b(-.168,.116),1.135,(j-1.5)*.743,.61,.63,c,R,l)
 }
 if(!l)return
 for(let z of [24.014,27.902,31.686,34.708]){
  const lo=z<toe?bottom:bottom*(top-z)/(top-toe)
  f.box(west+.028,lo+.566,z,.082,.19,.294,rail,M.METAL)
  f.box(west+.069,lo+.512,z,.008,.069,.234,0xffdfa9,M.GLOW)
 }
}
