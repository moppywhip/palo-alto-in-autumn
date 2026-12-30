import {pi,TAU,M,rng,sin,cos} from '../palette.js'
import {glazing} from '../display.js'
import {entryPair} from '../stanfordMall/lease.js'
import {lamp} from '../stanfordMall/retail.js'
import {sides} from './promenade.js'
import {install,block} from './structures.js'

const brass=0x936c3f,glass=0x8d7054,amber=0xffbf6c,metal=0xa68f74,linen=0xffe5b5
// Multi-ring drop lights. A lit core behind the cut prisms keeps
// separate points of light in reflection when the crystal gets small.
function lustre(f,[height,r,n,version],l){
 const rnd=rng(f.x+f.z*.16)
 const h=r*1.342,step=h/n,low=height-h
 f.pole(0,0,height+.026,version-height,.024,brass,M.METAL,.018,7)
 f.pole(0,0,version-.062,.062,.131,metal,M.METAL,.142,10)
 f.pole(0,0,low,.975*h,.057,brass,M.METAL,.32*r,12)
 for(let j=0;j<n;j++){
  const rad=r*(.202+.798*(j+1)/n),y=low+j*step
  f.pole(0,0,y+.042,step+.018,.724*rad,j%2?amber:linen,M.GLOW,.744*rad,l?16:10)
  f.pole(0,0,y+step,.041,rad+.018,brass,M.METAL,rad,l?24:12)
  const count=Math.max(9,Math.min(54,Math.ceil(rad*TAU/(l===2?.101:l?.163:.356))))
  for(let i=0;i<count;i++){
   const a=TAU*(i+j*.5)/count,g=f.sub(rad*sin(a),rad*cos(a),-a)
   const v=rad*TAU/count,d=rnd.b(.866,1.218)*step
   if(l&&i%4===0)f.pipe([rad*sin(a),y+step,rad*cos(a)],[0,height+.042,0],.009,brass,M.METAL,.011,4,false)
   const c=rnd.pick([0xe8bd86,0xa1784a,0xfce4ab,0xeee5d3,0xe29749])
   g.box(0,y+.477*step,0,v*.39,d,v*.302,c,M.CHROME)
   if(l){
    g.box(-.338*v,y+.45*step,.013,v*.149,d*.905,.031,glass,M.GLASS)
    g.box(.324*v,y+.547*step,.026,v*.163,.683*d,.012,rnd.pick([amber,linen,0xf9c690]),i%3===1?M.GLOW:M.METAL)
    if(l===2)g.pole(0,.012,y+step*.506-d*.5-.081,.084,.006,linen,i%5===3?M.GLOW:M.CHROME,.036,5)
   }
  }
 }
}
export function light(plan,f,height,r,n,top){
 install(plan,f,lustre,[height,r,n,top],r+.272)
 lamp(plan,f,0,0,r*1.22+2.407,.886+r*.223)
}
const stone=0xd3c0ab,slate=0x887667
function font(p,_,l){
 // Stepped basin with a turned centre pedestal. Each spill follows
 // the same parabolic free fall as the two pools at the Plaza.
 const w=2.651,d=4.202,N=l?32:16
 p.box(0,.184,0,w,.373,d,stone,M.TRAVERTINE)
 for(let s of sides){
  p.box(s*w/2,.296,0,.134,.361,d+.072,stone,M.LIMESTONE)
  p.box(0,.296,s*d/2,w,.361,.139,stone,M.LIMESTONE)
  p.box(s*w/2,.483,0,.179,.051,d+.152,0xe0cbb2,M.TRAVERTINE)
  p.box(0,.483,s*d/2,w-.177,.051,.18,0xe0cbb2,M.TRAVERTINE)
 }
 p.flat(0,.446,0,w-.106,d-.104,0x9d9687,M.MILLPOND,[32,d,32+w,0])
 p.pole(0,0,.417,.103,.466,stone,M.TRAVERTINE,.405,N)
 p.pole(0,0,.518,.548,.39,stone,M.TRAVERTINE,.22,N)
 p.pole(0,0,1.024,.146,.227,stone,M.TRAVERTINE,.427,N)
 p.pole(0,0,1.14,.116,.425,stone,M.LIMESTONE,.821,N)
 p.pole(0,0,1.249,.084,.821,stone,M.LIMESTONE,.884,N)
 p.pole(0,0,1.328,.013,.875,0x7b9296,M.MILLPOND,.861,N)
 p.pole(0,0,1.34,.042,.069,brass,M.METAL,.063,10)
 const x=(j,t)=>{
  const a=TAU*j/N,r=.87+.201*t
  return p.p(r*sin(a),1.34-.908*t*t,r*cos(a))
 }
 const m=l?6:3
 for(let i=0;i<N;i++){
  for(let j=0;j<m;j++){
   const a=j/m,b=(j+1)/m
   p.b.quad(x(i,b),x(i+1,b),x(i+1,a),x(i,a),0x8a9995,M.SPILLWAY,null,
    [5.51*i/N,.432*b,5.51*(i+1)/N,.432*a])
  }
 }
 for(let x of sides)for(let z of sides){
  p.pole(.787*x,1.482*z,.443,.008,.106,slate,M.METAL,.106,11)
  p.pole(.787*x,1.482*z,.449,.007,.079,amber,M.GLOW,.078,10)
 }
}
export const ridge=16.167,ridgeY=5.431,edgeY=3.941,front=9.445,wide=7.601
function glassRoof(f,_,l){
 const steel=0x7d7368,trim=0xa49888,bar=0x584a3c
 const T=(x,z)=>f.p(x,ridgeY-Math.abs(z)/front*(ridgeY-edgeY),z)
 for(let s of sides){
  const z=front*s
  f.b.quad(T(-wide,z),T(wide,z),T(wide,0),T(-wide,0),0x7eff00,78,null,[0,0,1,1])
  f.box(0,edgeY,z,2*wide+.23,.237,.214,steel,M.METAL)
  f.box(0,edgeY-.126,z,2*wide+.251,.046,.231,trim,M.METAL)
  for(let i=1;i<=3;i++){
   const b=z*i/4,y=ridgeY-i*.25*(ridgeY-edgeY)
   f.box(0,y-.061,b,wide*2,.135,.065,steel,M.METAL)
  }
  const end=f.sub(s*wide,0,-pi*.5*s)
  end.b.tri(end.p(-front,edgeY,0),end.p(front,edgeY,0),end.p(0,ridgeY,0),0x630000,78,null,[0,0,1,0,.5,1])
  end.box(0,edgeY,0,front*2,.141,.156,trim,M.METAL)
  for(let i=-6;i<=6;i++){
   const v=i*front/7,b=(1-Math.abs(i)/7)*(ridgeY-edgeY)
   end.box(v,edgeY+b*.5,0,.057,b,.092,steel,M.METAL)
  }
  if(s<0){
   glazing(end,0,2*front,.049,edgeY,14,steel,l,0,2.851,.063,.378)
   end.box(0,.106,0,front*2,.218,.256,stone,M.LIMESTONE)
  }
  const side=f.sub(0,z,s>0?0:pi)
  const center=5.553*s,r=1.07
  for(let [x,X]of [[-wide,center-r],[center+r,wide]])
   glazing(side,(X+x)*.5,X-x,.071,edgeY,Math.max(1,Math.round((X-x)/1.274)),steel,l,0,2.817,.081,.367)
  entryPair(side,l,{entry:center,width:r*2},edgeY,steel,0,brass,true,2.817)
  for(let v of [-1,1])side.box(v*wide,edgeY*.5,.018,.198,edgeY+.138,.218,steel,M.METAL)
 }
 f.box(0,ridgeY,0,wide*2+.338,.226,.147,bar,M.METAL)
 for(let i=-9;i<=9;i++){
  const x=wide*i/9,big=i%3===0
  for(let s of sides){
   const a=[x,ridgeY-.073,0],b=[x,edgeY-.085,s*front]
   f.beam(a,b,big?.248:.122,big?.102:.059,steel,M.METAL)
   if(l)f.beam([x,ridgeY+.058,0],[x,edgeY+.053,s*front],.039,big?.137:.106,trim,M.METAL)
   if(l&&big){
    f.box(x,edgeY+1.034,s*1.127,.059,.421,.055,bar,M.METAL)
    f.pole(x,s*1.127,edgeY+.776,.086,.04,linen,M.GLOW,.044,6)
   }
  }
 }
}
export function pavilion(plan,u){
 const q=u.q.sub(ridge,0)
 install(plan,q,glassRoof,null,12.688)
 for(let s of sides){
  for(let [a,b]of [[-wide,4.483],[6.623,wide]])block(plan,q.sub((a+b)*.5,s*front),b-a,.143)
 }
 block(plan,q.sub(-wide,0),.169,front*2)
 install(plan,q,font,null,2.613)
 block(plan,q,2.743,4.334)
 light(plan,q,4.994,1.339,7,ridgeY)
 for(let x of [-4.876,4.877])for(let z of [-5.113,0,5.113])
  light(plan,q.sub(x,z),z?4.13:4.585,z?.636:.746,5,z?4.477:5.349)
}
