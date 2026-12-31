// Open and enclosed flights, including the level landing behind each
// top tread. The same dimensions set the walking heights and guards.
import {Frame} from './mesh.js'
import {M,clamp,tint} from './palette.js'

export function flight(x,z,a,width,landing,steps,tread,base,top,sideDoor=0){
 const q=new Frame(null,x,z,a),rise=(top-base)/steps,run=steps*tread
 const half=width/2
 function grade(u,v){
  const dx=u-x,dz=v-z,along=dz*q.u-dx*q.v
  if(Math.abs(dx*q.u+dz*q.v)>half||along<-.007||along>landing+run)return null
  return top-rise*clamp(Math.floor((along-landing)/tread),0,steps)
 }
 function walls(g){
  for(const s of [-1,1]){
   const offset=s===sideDoor?landing:0
   g.rect(q,s*(half-.045),(landing+run+offset)*.5,.05,landing+run-offset,.028)
  }
 }
 function draw(b,l,stone,metal,open=true){
  const f=new Frame(b,x,z,a)
  // Overlap the lip of the first riser with the bottom of the landing.
  if(landing>.015)f.box(0,top-.099,landing*.5,width,.198,landing,stone,M.CONCRETE)
  for(let j=0;j<steps;j++){
   const y=top-j*rise,t=landing+tread*j
   const h=open?.094:rise+.002
   f.box(0,y-h*.5,t+tread*.5,width-.019,h,tread-.001,stone,M.AGGREGATE,31)
   if(l)f.box(0,y-.023,t+tread,width-.01,.046,.031,tint(stone,1.17),M.STONE,31)
  }
  for(let s of [-1,1]){
   const u=s*(half-.068)
   const y=top+.922
   if(open)f.beam([u,top-.139,landing],[u,base-.126,landing+run],.179,.106,metal,M.METAL)
   if(landing>.279&&s!==sideDoor)f.box(u,y,landing*.5,.054,.059,landing,metal,M.METAL)
   f.beam([u,y,landing],[u,y-top+base,landing+run],.059,.061,metal,M.METAL)
   for(let j=0;j<=steps;j++){
    const h=top-rise*j,t=landing+j*tread
    if(!j||j===steps||j%4===0)f.box(u,h+.411,t,.05,1.023,.052,metal,M.METAL,13)
    if(!l||!open||j===steps)continue
    for(let k=0;k<2;k++){
     const d=(k+.5)/2
     f.box(u,h+.461-d*rise,t+tread*d,.018,.949,.043,metal,M.IRON,13)
    }
   }
   if(landing>.319&&open&&s!==sideDoor){
    const n=Math.ceil(landing/(l?.137:.35))
    for(let j=0;j<n;j++)f.box(u,top+.457,landing*j/n,.032,.936,.033,metal,M.METAL,13)
   }
  }
 }
 return {x,z,w:width,run:run+landing,top,base,grade,walls,draw}
}
