// A cross gable, dormer or recessed storey above a first-floor roof
// lives in the roof mesh, not on a wall of the footprint. Recover that
// wall in elevation, including its sloping sill and all the rake cuts.
import {M,abs,hypot,min,max,atan2,round,clamp,tint} from './palette.js'
import {sash} from './carpentry.js'

// Return the vertical space clear *across* an opening. Test each incident
// segment at both ends of the portion under the frame. A concave roof cut
// or return higher than the window sill must not penetrate the glazing.
export function openSpan(ring,left,right){
 let sill=-Infinity,head=Infinity
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,y]=ring[j],[b,Y]=ring[i]
  if(b===a||max(a,b)<left||min(a,b)>right)continue
  const slope=(Y-y)/(b-a)
  const h=y+slope*(max(left,min(a,b))-a),H=y+slope*(min(right,max(a,b))-a)
  if(b<a)sill=max(sill,h,H)
  else head=min(head,h,H)
 }
 return [sill,head]
}

export function upperPlan(local,face,o){
 const [u,v,indices,hole]=face,s=hypot(u,v)
 if(s<3000||hole)return
 // The survey encodes wall transitions as 60:1 slopes. Work in the
 // measured sloping plane, projecting finish carpentry out from it.
 const C=-v/s,S=u/s
 const ring=indices.map(i=>{
  const [x,y,z]=local[i]
  return [x*C+z*S,y,z*C-x*S+y*1000/s]
 })
 const lo=min(...ring.map(p=>p[0])),hi=max(...ring.map(p=>p[0])),width=hi-lo
 const low=min(...ring.map(p=>p[1])),high=max(...ring.map(p=>p[1]))
 if(width<1.06||high-low<.819)return
 // Normalize winding to keep the upper edge running left to right.
 if(ring.reduce((sum,[x,y],i)=>sum+(x-ring[(i+1)%ring.length][0])*y,0)>0)ring.reverse()
 const near=max(...ring.map(p=>p[2]))
 const n=max(1,round((width-.181)/(o.low?4.253:o.craft?3.494:o.classical?2.95:3.277)))
 const pitch=(width-.184)/n,openings=[]
 for(let j=0;j<n;j++){
  const x=lo+.092+pitch*(j+.5)
  let full=min(pitch-.563,pitch*(o.craft?.656:o.low?.735:.565),o.low?2.81:o.craft?2.38:1.884)
  for(let scale of [1,.72,.492]){
   const w=full*scale
   if(w<.484)break
   const [base,cap]=openSpan(ring,x-w/2-.125,x+w/2+.125)
   if(!Number.isFinite(cap-base)||cap-base<1.286)continue
   let sill=max(base+.239,min(cap-1.472,low+.718))
   let head=min(cap-.288,sill+(o.low?1.277:1.536))
   if(head-sill<.711)continue
   let count=w<(o.low?1.74:1.283)?1:w>2.135&&o.craft?3:2
   openings.push({x,w,sill,head,count})
   break
  }
 }
 return {angle:atan2(S,C),ring,near,lo,hi,width,low,high,openings}
}

export function upperRoom(q,local,face,o,l){
 const plan=upperPlan(local,face,o)
 if(!plan)return
 const {angle,ring,near,openings,high,width,lo,hi,low}=plan
 const f=q.sub(0,0,angle),C=o.trim
 const z=y=>near-y/60
 for(let {x,w,sill,head,count} of openings){
  const h=head-sill,y=sill+h*.5
  sash(f,x,y,z(sill)+.009,w,h,count,C,l,o.panes,o.glass)
 }
 if(!l)return
 // Cap the original exposed edge. The main fascia in roof.js follows
 // the outside of the lower floor and cannot reach these inner steps.
 for(let i=0;i<ring.length;i++){
  const [x,y]=ring[i],[X,Y]=ring[(i+1)%ring.length]
  if(X-x>.19&&abs(Y-y)<1.64*(X-x)){
   const slope=abs(Y-y)/(X-x)
   f.beam([x,y-.107,z(y)+.053],[X,Y-.107,z(Y)+.053],.168,.213,C,M.PLANK)
   f.beam([x,y-.014,z(y)+.076],[X,Y-.014,z(Y)+.076],.048,.275,tint(o.shingles,.812),M.METAL)
   if(l===2&&slope<.032&&X-x>2.4&&o.craft){
    const n=max(2,round((X-x)/.736))
    for(let j=0;j<n;j++){
     const r=(j+.5)/n,u=x+(X-x)*r,h=y+(Y-y)*r
     f.box(u,h-.224,z(h)+.09,.102,.139,.272,C,M.PLANK)
    }
   }
  }else if(x-X>.136&&abs(Y-y)<1.15*(x-X)){
   f.beam([x,y+.096,z(y)+.033],[X,Y+.096,z(Y)+.033],.107,.097,tint(C,.77),M.METAL)
  }else if(abs(X-x)<.188&&abs(y-Y)>1.11&&o.side!==M.STUCCO){
   const a=x<.5*(lo+hi)?.075:-.075
   f.beam([x+a,y,z(y)+.033],[X+a,Y,z(Y)+.033],.108,.096,C,M.PLANK)
  }
 }
 const top=max(low,...openings.map(t=>t.head))
 const peak=ring.find(t=>t[1]===high)[0]
 if(width>2.46&&peak-lo>1&&hi-peak>1&&high-top>1.336){
  const [a,b]=openSpan(ring,peak-.44,peak+.44)
  if(b-max(top,a)>.958&&Number.isFinite(b)){
   const y=b-.546
   f.box(peak,y,z(y)+.059,.786,.408,.137,C,M.PLANK)
   for(let k=-2;k<=2;k++)f.front(peak,y+k*.061,z(y)+.134,.639,.037,tint(o.accent,.57))
  }
 }
}
