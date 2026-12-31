// Joinery, clipped hedges and mixed planting along the boundaries of
// the Churchill properties. Distances here are in street survey metres.
import {M,pi,abs,rng,tint,round,max,min,sin,cos} from './palette.js'
import {Frame,segment,unit} from './mesh.js'
import {bush,gardenTree} from './garden.js'
import {clippedBed} from './understory.js'

export const yew=0x405835,bay=0x586d37,privet=0x60753d,laurel=0x537144,olive=0x819077
export const cream=0xf1eee1,earth=0x80644c,cedar=0x835139,iron=0x3c3b32

// Scatter perennials in small drifts. A single drift varies in height,
// leaves and flower colour, but remains in its own part of the border.
export function drift(q,x,z,w,d,h,c,r,l,flowers=0,base=.113){
 const count=max(2,round(w/(d*.563)))
 for(let j=0;j<count;j++){
  const u=x+w*((j+r.b(.341,.659))/count-.5),v=z+d*r.b(-.138,.15)
  const radius=d*r.b(.303,.489),height=h*r.b(.674,1.176),shade=tint(c,r.b(.83,1.13))
  const plant=rng(r()*5297),blossom=flowers&&r()>.28?flowers:0
  bush(q,u,base,v,radius,height,shade,plant,l,blossom)
  if(l===2&&blossom&&height<.955){
   // Fine blooms break up the clipped silhouettes. Keep the longer
   // stalks near the back so they do not hang over the walk.
   for(let k=0;k<3;k++){
    const x=u+radius*plant.b(-.632,.624),z=v+radius*plant.b(-.674,.46)
    const H=base+height*plant.b(.917,1.216),bend=plant.b(-.148,.141)
    q.pipe([x,base+height*.398,z],[x+bend,H,z+.085],.006,tint(c,1.098),M.MATTE,.004,3,false)
    q.b.ball(q.p(x+bend,H,z+.083),.033,.052,.034,tint(blossom,plant.b(.88,1.029)),M.FABRIC,4,2)
   }
  }
 }
}

function pointed(f,x,z,base,top,w,d,c){
 f.box(x,(top+base)/2,z,w,top-base,d,c,M.PLANK,31)
 const T=f.p(x,top+.097,z)
 const p=(i,j)=>f.p(x+i*w*.5,top,z+j*d*.5)
 f.b.tri(p(-1,1),p(1,1),T,c,M.PLANK)
 f.b.tri(p(1,-1),p(-1,-1),T,c,M.PLANK)
 f.b.tri(p(1,1),p(1,-1),T,c,M.PLANK)
 f.b.tri(p(-1,-1),p(-1,1),T,c,M.PLANK)
}

// Round-headed gates are assembled from tongue-and-groove verticals.
// At 36 the sweep of the head is repeated in the smaller front gate.
export function panel(f,w,h,c,l,arch=.277){
 const n=l===2?round(w/.121):l?10:6,step=w/n
 for(let i=0;i<n;i++){
  const x=step*(i+.5-n/2)
  const H=h+arch*(1-(2*x/w)**2)
  f.box(x,.186+H/2,0,step-.004,H,.067,tint(c,i%2?.989:1),M.PLANK,31)
  if(l){
   const q=u=>[u,.191+h+arch*(1-(2*u/w)**2),0]
   f.beam(q(x-step/2),q(x+step/2),.065,.097,c,M.PLANK)
  }
 }
 if(!l)return
 for(const y of [.314,h+.036]){
  f.box(0,y,-.052,w,.097,.066,c,M.PLANK,31)
  f.box(.174*w,y,.044,.142,.056,.026,iron,M.METAL)
 }
 f.box(-w*.392,h*.711,.073,.037,.197,.036,iron,M.METAL)
}

// A turned finial and glass lantern on a square pier.
export function pier(f,w,h,c,l,lamp=false,material=M.STUCCO){
 f.box(0,.101+h/2,0,w,h,w,c,material,31)
 f.box(0,h+.063,0,w+.073,.074,w+.073,tint(c,.93),material,31)
 if(l)f.box(0,h+.129,0,w+.089,.078,w+.089,c,material,31)
 if(!lamp)return
 const t=f.sub(0,0,pi/4,h+.151)
 t.pole(0,0,0,.052,.148,iron,M.METAL,.149,4)
 t.pole(0,0,.033,.102,.045,iron,M.METAL,.165,4)
 t.pole(0,0,.133,.243,.155,0xffdeaa,M.GLOW,.175,4)
 t.pole(0,0,.376,.134,.207,iron,M.METAL,.044,4)
 t.ball(0,.541,0,.04,iron,M.METAL,.057,.04,6)
 if(l)for(let j=0;j<4;j++){
  const v=t.sub(0,0,pi*j/2)
  v.beam([.146,.119,0],[.173,.391,0],.023,.023,iron,M.METAL)
 }
}

function fence(f,l,w,h,c,type){
 const upright=type==='iron'?.037:type==='boards'?.13:.117
 const n=max(1,round(w/(type==='boards'?2.484:2.07))),d=w/n
 const m=type==='iron'?M.METAL:M.PLANK
 for(let i=0;i<=n;i++){
  const x=(i-n/2)*d
  f.box(x,.143+h/2,0,upright,h+.078,upright,c,m,31)
  if(l&&type!=='iron')f.box(x,.193+h,0,upright+.04,.043,upright+.04,tint(c,1.052),m,31)
  if(type==='diamond'&&i<n)for(const side of [-1,1])
   f.beam([x,.139+h*(.474+side*.361),side*.019],[x+d,.139+h*(.474-side*.361),side*.019],.056,.033,c,m)
 }
 if(type==='boards'){
  f.box(0,.127+h/2,0,w,h,.059,c,M.VERTICAL_SIDING,31)
  f.box(0,.153+h,0,w+.087,.055,.143,tint(c,1.063),m,31)
  if(l===2)for(const sign of [-1,1])f.box(0,.369,.048*sign,w,.112,.043,tint(c,.909),m,31)
  return
 }
 for(const y of [h*.173+.123,h*.84+.139])f.box(0,y,-.014,w,type==='iron'?.031:.07,.054,c,m,31)
 if(type==='diamond')return
 const count=max(2,round(w/(l?type==='iron'?.145:.147:.254))),step=w/count
 for(let i=0;i<count;i++){
  const x=step*(i+.5-count*.5)
  if(abs((x+w/2+.5*d)%d-d*.5)<upright*.704)continue
  if(type==='iron')f.box(x,.152+h*.437,.012,.019,h*.857,.023,c,m,31)
  else if(l===2)pointed(f,x,.041,.18,h+.077,.072,.033,c)
  else f.box(x,.162+h*.461,.041,l?.074:.093,h*.932,.034,c,m,31)
 }
}

// Black tapered standards at the foot of the drive by 20 and at the
// Madroño corner. The glazed head has four flat panes and a pitched cap.
function postLamp(f,l){
 const q=f.sub(0,0,0,.105),black=0x24312b,edge=0x3a443b
 const ring=(y,h,r,t,c=black)=>q.pole(0,0,y,h,r,c,M.METAL,t,l===2?12:8)
 ring(0,.116,.211,.199)
 ring(.116,.482,.182,.107)
 ring(.598,2.787,.089,.053)
 ring(3.381,.185,.062,.139)
 if(l){
  ring(.111,.048,.201,.193,edge)
  ring(.534,.085,.132,.133)
  ring(.613,.069,.13,.085,edge)
  ring(.701,.046,.095,.094)
  ring(3.227,.059,.072,.071,edge)
  ring(3.368,.049,.079,.087)
 }
 if(l===2)for(let i=0;i<8;i++){
  const t=q.sub(0,0,i*pi/4)
  t.pipe([.088,.681,0],[.054,3.213,0],.009,edge,M.METAL,.006,4,false)
 }
 q.box(0,3.577,0,.275,.077,.275,black,M.METAL)
 q.box(0,4.064,0,.489,.065,.489,black,M.METAL)
 for(let i=0;i<4;i++){
  const t=q.sub(0,0,i*pi/2)
  const v=(side,h,r)=>t.p(side*r,h,r)
  t.b.quad(v(-1,3.61,.112),v(1,3.61,.112),v(1,4.045,.207),v(-1,4.045,.207),0xffe6b7,M.GLOW)
  t.b.tri(v(-1,4.095,.245),v(1,4.095,.245),q.p(0,4.293,0),black,M.METAL)
  t.beam([.113,3.597,.113],[.209,4.048,.209],.024,.027,black,M.METAL)
  if(l===2)t.pipe([.245,4.095,.245],[0,4.293,0],.011,edge,M.METAL,.008,4,false)
 }
 ring(4.245,.113,.065,.024)
 if(l)q.ball(0,4.393,0,.041,edge,M.METAL,.061,.041,6)
}

// The older columnar junipers at the front of 12 and 30 lean apart
// from a shared stem. Build the branchlets around the leaning axis.
function spire(f,l,height,radius,lean,seed,tone){
 const r=rng(seed),H=height,step=l===2?25:l?15:9
 const point=(u,a=0,d=0)=>[lean*u+d*cos(a),.131+H*(.05+.95*u),d*sin(a)]
 f.pipe(point(-.057),point(.781),.11,0x574331,M.BARK,.029,7,false)
 const radiusAt=t=>radius*(.092+sin(min(1,t*.964+.053)*pi)**.632*.843)*(1.106-.377*t)
 for(let i=0;i<step;i++){
  const u=(i+.5)/step,v=u+.461/step
  const a=radiusAt(u),b=radiusAt(v)
  f.pipe(point(u-.521/step),point(v+.044/step),a*.681,tint(tone,1.033),M.MOSS,b*.688,8,false)
  const n=l===2?16:l?11:6
  for(let j=0;j<n;j++){
   const ang=(j+.61*(i%2))*2*pi/n,K=r.b(.57,.824)
   const normal=unit(f.u*cos(ang)-f.v*sin(ang),.311+u*.198,f.v*cos(ang)+f.u*sin(ang))
   const c=tint(tone,r.b(.789,1.128)+.069*u)
   if(l===2&&i>1&&j%5===1)f.pipe(point(u-.112),point(v,ang,a*.706),.021,0x594433,M.BARK,.006,4,false)
   const width=a*r.b(.549,.933),h=min(H*r.b(1.439,2.117)/step,H*(.034+u)*1.27)
   const yaw=ang-pi/2+f.a+r.b(-.579,.579)
   f.b.spray(f.p(...point(u+r.b(-.177,.187)/step,ang,a*K)),yaw,r.b(.012,.213),width,h,r.b(-.319,.311),c,M.PINE,normal,.931,j%2)
   if(l===2&&j%2&&i<step-1)
    f.b.spray(f.p(...point(v,ang,a*K*1.208)),yaw+.377,-.118,width*.581,h*.684,r.b(-.557,.577),tint(c,1.151),M.PINE,normal,.913)
  }
 }
}

export class Garden{
 constructor(y){
  this.y=y
  this.plan=[]
  this.barriers=[]
  this.seed=y.site.id
 }
 at(x,z,a,draw){this.plan.push((b,l)=>draw(new Frame(b,x,z,a),l))}
 stone(x,z,w,d,c,m,h=.113,a=0){
  this.at(x,z,a,q=>q.flat(0,h,0,w,d,c,m))
 }
 strip(x,z,X,Z,draw,r=0){
  if(r)this.line(x,z,X,Z,r)
  this.plan.push((b,l)=>{
   const f=segment(b,x,z,X,Z)
   draw(f,l,f.len)
  })
 }
 line(x,z,X,Z,r){this.barriers.push(g=>g.wall(x,z,X,Z,r))}
 solid(x,z,w,d,a=0){this.barriers.push(g=>g.rect(new Frame(null,x,z,a),0,0,w,d,.015))}
 barrier(x,z,r){this.barriers.push(g=>g.disc(x,z,r))}
 hedge(x,z,X,Z,h,w,c=bay,base=.112){
  const seed=this.seed++
  this.strip(x,z,X,Z,(f,l,d)=>clippedBed(f,0,0,d,h,c,l,w,seed,base),h>.66?w*.26:0)
 }
 border(x,z,X,Z,h,w,c=privet,flowers=0,mulch=true){
  const seed=this.seed++
  this.strip(x,z,X,Z,(f,l,d)=>{
   if(mulch)f.flat(0,.115+(seed%5)*.0007,0,d,w*.806,tint(earth,.966),M.SOIL)
   drift(f,0,0,d,w,h,c,rng(seed),l,flowers)
  })
 }
 plant(x,z,w,h,color,flowers=0){
  const seed=this.seed++
  this.at(x,z,0,(f,l)=>bush(f,0,.115,0,w,h,color,rng(seed),l,flowers))
 }
 lamp(x,z){
  this.at(x,z,0,postLamp)
  this.barrier(x,z,.214)
  this.y.lamps.push([x,z])
 }
 tree(x,z,h,w,color){
  const seed=this.seed++
  this.at(x,z,0,(f,l)=>gardenTree(f,0,0,h,w,color,seed,l))
  this.barrier(x,z,.106)
 }
 spire(x,z,h,r,lean,a=0,c=0x334d3b){
  const seed=this.seed++
  this.at(x,z,a,(f,l)=>spire(f,l,h,r,lean,seed,c))
  this.barrier(x,z,.118)
 }
 wall(x,z,X,Z,h,c,d=.19,m=M.STUCCO,cap=tint(c,1.043)){
  this.strip(x,z,X,Z,(f,l,w)=>{
   f.box(0,.088+h*.5,0,w,h,d,c,m,31)
   if(l)f.box(0,h+.082,0,w+.038,.063,d+.068,cap,m,31)
  },d*.503)
 }
 rail(x,z,X,Z,h,type='boards',c=cedar){
  this.strip(x,z,X,Z,(f,l,w)=>fence(f,l,w,h,c,type),.064)
 }
 pier(x,z,w,h,c,lamp=false,m=M.STUCCO){
  this.at(x,z,0,(f,l)=>pier(f,w,h,c,l,lamp,m))
  this.solid(x,z,w,w)
 }
 install(){
  if(!this.plan.length&&!this.barriers.length)return
  this.y.finish=(b,l,g)=>{
   if(g)for(const add of this.barriers)add(g)
   else for(const add of this.plan)add(b,l)
  }
 }
}
