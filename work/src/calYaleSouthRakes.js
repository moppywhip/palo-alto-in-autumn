// Each verge is cut at its ridge. The cottage has a thin contrasting
// metal edge and a much deeper timber fascia directly below it.
import {M,tint} from './palette.js'
import {facet} from './willowApproachCraft.js'
export function gable(q,l,w,d,eave,ridge,{
 c,trim,side,m=M.CLAP,roof=M.SHAKE,over=.326,rake=.273,back=true,
 vent=false,base=eave-.092,rear=d+rake
}={}){
 const half=w/2,W=half+over,slope=(ridge-eave)/W
 for(let s of [-1,1]){
  const x=s*W
  facet(q,[0,rake,x,rake,x,-rear,0,-rear],u=>ridge-s*slope*u,c,roof,.106,tint(trim,.867))
  q.box(x,eave-.074,(rake-rear)/2,.081,.169,rear+rake+.031,trim,M.PLANK,47)
  if(l)q.box(x,eave-.012,(rake-rear)/2,.118,.058,rear+rake+.061,tint(c,.82),M.METAL,31)
 }
 q.box(0,ridge+.017,(rake-rear)/2,.122,.052,rear+rake+.063,tint(c,1.108),roof,31)
 for(let far of back?[false,true]:[false]){
  const r=far?q.sub(0,-d,Math.PI):q
  const h=eave+slope*over-.078
  if(h>base)r.front(0,(h+base)/2,.003,w,h-base,side,m)
  r.b.tri(r.p(-half,h,.003),r.p(half,h,.003),r.p(0,ridge-.075,.003),side,m)
  const pair=(start,end,z,c,m)=>{
   const t=(x,y,v=0)=>r.p(x,ridge-slope*Math.abs(x)-y,z+v)
   for(let [a,b]of [[-W,0],[0,W]]){
    r.b.quad(t(a,end),t(b,end),t(b,start),t(a,start),c,m)
    r.b.quad(t(a,end,-.092),t(b,end,-.092),t(b,end),t(a,end),tint(c,.756),m)
   }
  }
  pair(-.018,.185,rake+.009,trim,M.PLANK)
  if(l)pair(-.031,.026,rake+.032,c,M.METAL)
  if(!l||!vent||far)continue
  const t=r.sub(0,.024,0,ridge-.553)
  t.box(0,0,0,.663,.298,.071,trim,M.PLANK,29)
  t.front(0,0,.042,.584,.219,0x474842,M.MATTE)
  for(let j=-2;j<=2;j++)t.box(0,j*.044,.056,.581,.023,.055,tint(trim,.934),M.PLANK,29)
 }
}
