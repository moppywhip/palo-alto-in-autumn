// Ivy for adjoining public structures. 400 University uses the detailed
// clipped walls and trailing shoots in university400Ivy.js.
import {M,sin,cos,abs,ceil,max,min,rng,tint} from './palette.js'
import {unit} from './mesh.js'

// Individual sprays over a continuous mat of ivy. The lower profile follows
// the clipped arches and subsides before the exposed brick at the east end.
export function ivy(f,l,w,H,profile,seed,plaque=0){
 let R=rng(seed)
 const n=ceil(w/.42)
 const points=[]
 for(let i=0;i<=n;i++){
  const u=w*i/n
  const h=min(H+.031,profile(u)+R.b(-.106,.115))
  points.push([u,h,H+R.b(-.079,.09),R.b(.081,.125)])
 }
 for(let i=0;i<n;i++){
  const [u,y,h,d]=points[i],[v,t,H2,D]=points[i+1]
  if(y>=h&&t>=H2)continue
  f.b.quad(f.p(u,y,d),f.p(v,t,D),f.p(v,H2,D),f.p(u,h,d),0x334a29,M.MOSS,
   unit(-f.v,.081,f.u),[u/2.365,y/2.365,v/2.365,H2/2.365],[.664,.725,.964,.99])
  if(!l)continue
  const count=ceil(max(h-y,.01)/(l===2?.264:.457))
  for(let k=0;k<=count;k++){
   let x=u+R()*(v-u),z=d+R.b(.02,.139),Y=y+(h-y)*k/count
   let face=f.a+R.b(-.324,.317),up=R.b(.091,.533)
   let sz=R.b(.542,.841)*(l===1?1.32:1)
   const color=tint(R.pick([0x304628,0x425f30,0x55622b,0x354f2e,0x4d6633,0x566637,0x445327]),R.b(.884,1.142))
   const p=f.p(x,Y+R.b(-.082,.073),z)
   f.b.spray(p,face,R.b(-.381,.239),sz,sz*R.b(.813,1.18),R.b(-1,1),color,M.SHRUB,unit(-sin(face),up,cos(face)),R.b(.784,1.102),k%2)
   if(l===2&&(k===0||R()<.247)&&abs(x-plaque)>1.88){
    let N=unit(-sin(face),R.b(-.112,.341),cos(face))
    f.b.spray(f.p(x,Y-.127,z+.069),face,R.b(-.55,.34),.436,.522,R.b(-.713,.561),0x6b762e,M.SHRUB,N,.954)
   }
  }
 }
}

export {bank,bankEast} from './university400.js'
export {bankNav} from './university400Plan.js'
export {office428} from './university428.js'
