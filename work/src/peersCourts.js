import {M,pi,TAU} from './palette.js'
import {tennis,basket,fenceRun,stroke,arc} from './sport.js'
import {tennis as bounds,gate} from './peersPlan.js'

const rim=0x383d3c, paint=0xf9f4df
export function hardcourts(f,l,g){
 const [x,z,X,Z]=bounds
 const opening=.756
 const rail=(a,b,c,d,screen=false)=>fenceRun(f,g,a,b,c,d,3.628,l,screen,rim,.143)
 rail(x,z,X,z,true)
 rail(x,z,x,Z)
 rail(X,z,X,Z,true)
 rail(x,Z,gate-opening,Z)
 rail(gate+opening,Z,X,Z)
 // One slightly oblique pair of blue courts in a shared green apron.
 for(const [u,v] of [[18.505,9.477],[18.797,24.48]])
  tennis(f.sub(u,v,pi/2-.0131),l,g)
 if(g)return
 const q=f.sub(gate+opening,Z-.711,pi/2)
 for(const t of [-.721,.721])q.box(t,1.709,.047,.051,3.104,.052,rim,M.METAL)
 for(const y of [.214,1.171,3.238])q.box(0,y,.047,1.46,.051,.052,rim,M.METAL)
 if(l)q.front(0,1.722,.051,1.413,2.975,rim,M.FENCE,[64,0,64.64,1.3])
 q.box(.616,1.216,.121,.126,.262,.14,0x4a4e47,M.METAL)
}
export function basketball(f,l,g){
 const court=f.sub(13.62,-48.476,-.0048)
 const half=14.728,w=7.786
 // The southern basket is set in from the outside stripe. The two
 // supports belong just behind the lines, away from the painted keys.
 const line=(q,x,z,X,Z,c=paint,d=.071)=>stroke(q,x,z,X,Z,d,c)
 for(const s of [-1,1]){
  const base=court.sub(half*s,0,-s*pi/2)
  basket(base,l,g)
  if(g)continue
  line(base,-w,0,w,0)
  line(base,-w,0,-w,-2*half)
  for(const t of [-1,1]){
   line(base,t*1.819,0,t*1.819,-5.813)
   line(base,t*6.094,0,t*6.094,-1.591)
   if(l)for(let j=0;j<4;j++)line(base,1.846*t,-1.952-.903*j,2.101*t,-1.952-.903*j,paint,.055)
  }
  line(base,-1.834,-5.813,1.834,-5.813)
  arc(base,0,-5.813,1.823,0,pi,.069,paint,.157,32)
  if(l)for(let i=0;i<10;i++)arc(base,0,-5.813,1.823,pi+pi*i/10,pi+pi*(i+.48)/10,.063,paint,.157,5)
  arc(base,0,-1.591,6.094,-pi,0,.075,paint)
 }
 if(g)return
 line(court,0,-w,0,w)
 arc(court,0,0,1.826,0,TAU,.072,paint)
}
