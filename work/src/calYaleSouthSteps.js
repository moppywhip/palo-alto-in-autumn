// Walkable approaches on the west side of Yale. Each tread shares
// its dimensions with the collision edges and the tubular handrail.
import {M,tint} from './palette.js'
import {ash,wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'

const wrought=0x34383b
export function landing(p,base,{width,depth,height,steps,stride=.291,sill=.147,
 concrete=0xab9d8b,cap=0xc0b69f,metal=wrought}) {
 const end=depth+(steps-1)*stride,step=(height-sill)/steps,f=base(ash(null))
 p.put(f,square(0,depth/2,width,depth),height,concrete,M.CONCRETE,.029,2)
 for(let i=1;i<steps;i++){
  const z=depth+(i-.5)*stride
  p.put(f,square(0,z,width-.009*i,stride+.002),height-i*step,tint(concrete,.966+.035*(i%2)),M.CONCRETE,.029,2)
 }
 const rails=(f,l,g)=>{
  const q=base(f)
  for(let s of [-1,1]){
   const x=(width/2-.05)*s
   if(g){wall(g,q,x,.04,x,end-.053,.049);continue}
   const rail=(a,b,r)=>q.pipe([x,...a],[x,...b],r,metal,M.METAL,r,l?7:5)
   const top=height+.881,low=sill+step+.895
   for(const [y,v]of [[top,.146],[top,depth-.079],[low,end-.116]]){
    q.pole(x,v,y-.891,.891,.024,metal,M.METAL,.024,6)
    if(l)q.pole(x,v,y-.886,.039,.055,metal,M.METAL,.047,7)
   }
   for(const d of l?[0,.627]:[0]){
    rail([top-d,.048],[top-d,depth-.079],d?.016:.029)
    rail([top-d,depth-.079],[low-d,end-.116],d?.016:.029)
   }
   if(l===2){
    for(let j=1;j<steps;j++){
     const u=j/steps,v=depth-.079+u*(end-depth-.037)
     q.pole(x,v,top+u*(low-top)-.633,.626,.013,metal,M.METAL,.013,5,false)
    }
   }
  }
  if(g||!l)return
  for(let i=0;i<steps;i++){
   q.box(0,height-i*step-.019,depth+i*stride,width-.011*i+.022,.044,.063,cap,M.CONCRETE,29)
  }
 }
 return {rails,end}
}
