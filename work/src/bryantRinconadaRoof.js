// Steep clipped gables. A line at each shoulder divides the continuous
// side slope from the triangular hip above the attic windows.
import {M,tint} from './palette.js'
import {both} from './bryantNeighborsRoof.js'

function panel(q,skin,points,swap=false){
 const v=points.map(t=>q.p(...t))
 const m=skin.finish||M.ROOF
 const uv=points.map(([x,y,z])=>[(swap?x:z)/2.712,Math.hypot(x-points[0][0],y-points[0][1])/2.712])
 const tri=(a,b,c)=>q.b.tri(v[a],v[b],v[c],skin.roof,m,null,[...uv[a],...uv[b],...uv[c]])
 tri(0,1,2)
 if(v.length===4)tri(2,3,0)
 const back=v.reverse().map(([x,y,z])=>[x,y-.133,z])
 if(v.length===4)q.b.quad(...back,tint(skin.trim,.753),M.PLANK)
 else q.b.tri(...back,tint(skin.trim,.753),M.PLANK)
}

export function jerkinhead(q,l,skin,span,z,Z,y,Y,edge,run,base,sides){
 const {color,material=M.STUCCO,trim}=skin
 const r=span*(Y-edge)/(Y-y)
 const endA=[0,Y,z+(sides[0]?.clip?run:0)]
 const endB=[0,Y,Z-(sides[1]?.clip?run:0)]
 for(const s of both){
  const u=span*s,x=r*s
  const bottom=[[u,y,z],[u,y,Z],[x,edge,Z],[x,edge,z]]
  const top=[[x,edge,z],[x,edge,Z],endB,endA]
  if(s>0){bottom.reverse();top.reverse()}
  panel(q,skin,bottom)
  panel(q,skin,top)
  q.box(u,y-.087,(z+Z)/2,.113,.184,Z-z,trim,M.PLANK)
  if(l)q.box(u+s*.059,y-.042,(z+Z)/2,.097,.095,Z-z+.086,tint(trim,.886),M.METAL)
 }
 q.beam(endA,endB,.062,.147,skin.roof,M.ROOF)
 for(const [j,s]of both.entries()){
  const v=s>0?Z:z,peak=s>0?endB:endA
  const side=sides[j]
  if(side?.clip){
   panel(q,skin,[[-s*r,edge,v],[s*r,edge,v],peak],true)
   q.box(0,edge-.094,v,2*r+.041,.187,.101,trim,M.PLANK)
   for(const t of both)q.beam([t*r,edge,v],peak,.062,.117,tint(skin.roof,1.121),M.ROOF)
  }
  for(const t of both){
   const a=[t*span,y-.083,v],b=side?.clip?[t*r,edge-.083,v]:[0,Y-.083,v]
   q.beam(a,b,.162,.113,trim,M.PLANK)
   if(l)q.beam([a[0],a[1]+.081,v],[b[0],b[1]+.081,v],.042,.141,tint(skin.roof,.831),M.METAL)
  }
  if(!side?.wall)continue
  const wall=q.sub(0,side.wall,s===1?0:Math.PI),w=side.w
  const cap=side.clip?edge+(Y-edge)*Math.abs(v-side.wall)/run:Y
  const end=span*(Y-cap)/(Y-y),K=cap-.125
  if(end>.01)wall.front(0,(base+K)*.5,0,2*end,K-base,color,material)
  for(const t of both){
   const x=t*end,u=t*w,h=Y-.125-(Y-y)*w/span
   wall.b.quad(wall.p(x,base,0),wall.p(u,base,0),wall.p(u,h,0),wall.p(x,K,0),
    color,material,[-wall.v,0,wall.u])
  }
 }
}
