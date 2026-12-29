// A suite is defined by its measured front line. Local x runs along the
// shop window. Negative z enters the unit from the pedestrian lane.
// The rendered room, directory target, light-grid and collision all use
// those same dimensions. Architectural details are supplied per shop.
import {M,pi} from '../palette.js'
import {glazing} from '../display.js'
import {sign} from '../atlas.js'
import {point,range,room,local,footprint,along} from './axis.js'
import {box,division,fill,lamp,partitions,rackway,stand,worker} from './retail.js'
import {black,brass,chrome,openPair,rail,span,wall} from './shopfront.js'

export function suite(name,number,basis,x,z,a,w,d,entry,width=2.032,reach=2.813,offset=-1.411,poly=null){
 const f=b=>basis(b).sub(x,z,a)
 const q=f(null)
 const p=poly||range(0,-d,w,0)
 const r=room(name,footprint(q,p),point(q,entry,offset),q.y)
 r.address='180 El Camino Real, Suite '+number
 r.arrival=[...point(q,entry,reach),q.a-pi/2]
 return {name,number,w,d,entry,width,f,q,p,r}
}
export function fitOut(plan,u,draw,items,guests,lamps,mat,c,options={}){
 const {q,w,d,entry,width,p}=u
 fill(plan,q,p,c,mat,options.scale||0)
 plan.nav.push(g=>division(g,q,w,d,entry,width,options.flags??7))
 rackway(plan,q,items)
 for(let guest of guests)stand(plan,q,...guest)
 for(let spot of lamps)lamp(plan,q,...spot)
 worker(plan,q,w,d,draw,u)
}
export function casement(f,l,x,X,sill,h,frames,c,z=-.091,d=.114,bar=0,k=.406,gauge=.049){
 if(X-x<.025)return
 glazing(f,(x+X)*.5,X-x,sill,h,frames,c,l,z,bar,gauge,k)
 rail(f,x,X,sill,d,.065,c,z)
 rail(f,x,X,h,d,.076,c,z)
 if(l)for(let x1 of [x,X])f.box(x1,(h+sill)*.5,z,gauge+.024,h-sill,d,c,M.METAL,15)
}
export function entryPair(q,l,u,h,c,depth=-.138,trim=chrome,kick=true,split=2.327){
 const {entry:x,width:w}=u
 openPair(q,x,depth,w-.062,h,c,l,{silver:trim,brassKick:kick,split})
 for(let r of [x-w*.5,x+w*.5])q.box(r,h*.5,depth,.083,h,.159,c,M.METAL)
 rail(q,x-w*.5-.046,x+w*.5+.046,h,.158,.094,c,depth)
}
export function roomShell(q,u,h,c,m=M.STUCCO,flags=15,base=null){
 const {w,d}=u
 partitions(q,w,d,h,c,m,flags)
 if(base!==null){
  if(flags&1)q.box(.127,.068,-d*.5,.042,.136,d-.142,base,M.MAPLE,31)
  if(flags&2)q.box(w-.127,.068,-d*.5,.042,.136,d-.142,base,M.MAPLE,31)
  if(flags&4)rail(q,.133,w-.133,.068,.043,.136,base,.127-d,M.MAPLE)
 }
}
export function address(q,l,x,y,z,width,text,c=black){
 if(l===2)sign(q,x,y,z,width,.082,String(text),c,'Sans',650,5)
}
export function lining(q,x,y,z,w,h,c,frame=black,d=.071,mat=M.STUCCO){
 q.box(x,y+h*.5,z,w,h,d,c,mat,1)
 for(let t of [-1,1])q.box(x+t*w*.5,y+h*.5,z+.042,.046,h+.069,d,frame,M.METAL)
 for(let h1 of [y,y+h])q.box(x,h1,z+.039,w,.037,d,frame,M.METAL)
}
