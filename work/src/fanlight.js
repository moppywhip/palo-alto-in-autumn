// A fanlight with a circular head and radial bars. The stone casing
// follows the same curve as the glass, including the depth of the reveal.
import {M,pi,cos,sin,tint} from './palette.js'
import {archedMoulding} from './mission.js'
export function fanlight(f,l,x,z,b,t,w,c,glass=0x929e98,divisions=3){
 const spring=t-w/2,r=w/2,d=spring-b
 const q=f.sub(x,z,0,spring)
 const shade=tint(c,.767)
 q.arch(0,-d,.037,w+.152,t-b+.074,shade,M.STUCCO,l?25:12)
 q.arch(0,-d,.046,w,t-b,glass,M.WINDOW,l?25:12)
 if(!l)return
 archedMoulding(q,0,0,.123,r-.014,.079,.127,c,l)
 for(let side of [-1,1]){
  q.box(side*(r+.018),-d/2,.083,.089,d+.034,.127,c,M.PLANK)
  q.box(0,(side-1)*d/2,.114,w+.124,.067,.108,c,M.PLANK)
 }
 q.box(0,-d-.061,.115,w+.222,.085,.229,tint(c,.94),M.STONE)
 for(let i=1;i<divisions;i++){
  q.box(w*(i/divisions-.5),-d/2,.071,.033,d,.034,c,M.PLANK)
 }
 if(l<2)return
 for(let j=1;j<=3;j++)q.box(0,-d*j/4,.07,w,.027,.027,c,M.PLANK)
 for(let j=1;j<6;j++){
  let a=j*pi/6
  q.beam([0,0,.063],[r*cos(a),r*sin(a),.063],.023,.025,c,M.PLANK)
 }
 q.ring(0,0,.091,.242*r,.242*r,.029,c,M.PLANK,11)
}
