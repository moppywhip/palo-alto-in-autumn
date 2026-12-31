// Two separate dials face the College junction and El Camino.
// Square pin lights step up the notch between the tower and offices.
import {M,pi,sin,cos} from './palette.js'
import {flagColors} from './laneKing.js'
import {bollard} from './calAshPlan.js'
import {sign,pic,textFit} from './atlas.js'
import {facet,skirt} from './willowApproachCraft.js'
import {black,clockWall,white,steel,bronze,beam,base,stone,nickel} from './calOxfordTerracePlan.js'

const top=15.391,metal=0x534438,cap=0x796755
function dial(){
 return pic('College Terrace Roman dial',306,306,(ctx,w,h)=>{
  ctx.translate(w/2,h/2)
  ctx.strokeStyle='#29302e';ctx.fillStyle='#292f32'
  for(let rad of [151,145,99]){
   ctx.lineWidth=rad===151?2:1.1
   ctx.beginPath();ctx.arc(0,0,rad,0,pi*2);ctx.stroke()
  }
  ctx.save()
  for(let j=0;j<60;j++){
   ctx.fillRect(-1.27,-150,j%5?1.5:3,j%5?4:7)
   ctx.rotate(pi/30)
  }
  ctx.restore()
  for(let number of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']){
   textFit(ctx,number,0,-121,number.length>3?52:43,39,'Serif',464,'#262726',1)
   ctx.rotate(pi/6)
  }
 })
}
function face(q,l,r){
 q.pipe([0,0,-.039],[0,0,.068],r+.032,bronze,M.METAL,r+.039,l?30:16)
 q.disk(0,0,.074,r,r,0xf6f2e3,M.MATTE,l?32:16)
 q.front(0,0,.079,r*2,r*2,0xffffff,M.SIGN,dial())
 for(let [a,y,w,z] of [[-.515,r*.563,.049,.103],[.08,r*.811,.026,.139]]){
  q.beam([-.169*sin(a),-.169*cos(a),z],[y*sin(a),y*cos(a),z],w,.021,black,M.METAL)
  if(l){
   const p=(u,v)=>q.p(v*sin(a)-u*cos(a),v*cos(a)+u*sin(a),z+.018)
   q.b.quad(p(w*1.39,y*.754),p(0,y*.989),p(-w*1.39,y*.754),p(0,y*.489),black,M.METAL)
  }
 }
 q.pipe([0,0,.081],[0,0,.16],.077,black,M.METAL,.069,9)
}
export function pyramid(q,l,w,d,y,rise,c=cap){
 const edge=bronze,lip=.087
 q.box(0,y-.147,0,2*w-.068,.186,2*d-.075,edge,M.METAL)
 const p=[-w,-d,w,-d,w,d,-w,d]
 skirt(q,p,()=>y,lip,edge,M.METAL)
 for(let i=0;i<4;i++){
  const s=q.sub(0,0,i*pi/2)
  const a=i%2?d:w,b=i%2?w:d
  const height=(x,z)=>y+rise*(1-z/b)
  facet(s,[-a,b,a,b,0,0],height,c,M.METAL)
  if(l){
   s.beam([-a,y+.002,b],[0,y+rise+.009,0],.061,.068,edge,M.METAL)
   const n=Math.ceil(2*a/.453)
   for(let j=1;j<n;j++){
    const x=(j/n-.5)*2*a,z=(Math.abs(x)/a)*b
    s.beam([x,y+.012,b],[x,height(x,z)+.017,z],.022,.025,0x6c5a4a,M.METAL)
   }
  }
 }
}
export function clock(q,l){
 q.box(2.671,top/2,-2.771,4.083,top,4.149,clockWall,M.STUCCO,15)
 q.box(2.69,.574,-2.804,4.165,1.147,4.2,base,M.CONCRETE,15)
 const center=q.sub(2.67,-2.774)
 pyramid(center,l,2.722,2.797,15.53,1.558,0x867054)
 for(let [a,d,r]of [[0,2.083,1.123],[pi/2,2.052,1.108]]){
  const t=center.sub(0,0,a).sub(0,d)
  face(t.sub(0,0,0,13.816),l,r)
  if(!l)continue
  for(let h of [4.378,8.784,12.019])t.front(0,h,.013,4.044,.017,0xa99985,M.STONE)
  if(a){
   t.box(0,11.024,.074,1.643,.127,.174,beam,M.METAL)
   t.box(0,11.09,.091,1.781,.054,.196,stone,M.METAL)
  }else{
   for(let y of [4.71,11.093])for(let x of [-1.085,0,1.085]){
    t.box(x,y,.036,.154,.216,.084,beam,M.METAL)
    t.box(x,y+.061,.534,.042,.048,1.088,black,M.METAL)
    t.disk(x,y+.061,1.083,.026,.025,steel,M.METAL,7)
   }
  }
 }
}
// The address is split across short facets on a paired flag standard.
function monument(q,l){
 const p=q.sub(5.408,4.782)
 p.pole(0,0,.116,.218,1.064,stone,M.CONCRETE,1.034,12)
 p.pole(0,0,.329,2.343,.91,white,M.EGGSHELL,.91,12)
 p.pole(0,0,2.67,.041,.929,nickel,M.METAL,.929,12)
 for(let i=0;i<8;i++){
  const a=i*pi/4,t=p.sub(0,0,a)
  t.box(0,1.49,.922,.716,2.373,.042,white,M.METAL)
  t.box(.356,1.489,.933,.028,2.38,.022,nickel,M.METAL,31)
  if(l&&i<4)sign(t,0,2.21,.956,.647,.228,'2100',black,'Serif',627,6)
 }
 for(let [x,z,h,k]of [[6.928,5.515,10.338,1],[9.872,5.422,10.217,-1]]){
  const a=q.sub(x,z)
  a.pole(0,0,.119,.239,.181,bronze,M.METAL,.157,8)
  a.pole(0,0,.349,h-.362,.076,beam,M.METAL,.042,9)
  a.pole(0,0,h-.054,.099,.066,steel,M.METAL,.074,8)
  a.ball(0,h+.086,0,.088,0xbc8f47,M.METAL,.094,.088,7)
  flagColors(a.sub(-.04,0,pi-.375,h-.132),k,l)
  if(l){
   a.pipe([.051,1.101,-.057],[.041,h-.086,-.011],.007,nickel,M.MATTE,.007,5)
   a.box(.081,1.227,0,.041,.161,.111,steel,M.METAL)
  }
 }
}
function trellis(q,l){
 const t=q.sub(8.398,.011)
 for(let s of [-1,1]){
  const x=1.434*s
  for(let z of [1.173,4.132]){
   t.box(x,1.979,z,.101,3.722,.108,metal,M.METAL,15)
   if(l)t.box(x,.233,z,.19,.226,.197,bronze,M.METAL)
  }
  t.box(x,3.823,1.731,.134,.151,5.623,metal,M.METAL)
 }
 for(let i=0;i<7;i++){
  const z=-.773+i*.892
  if(!l&&i%2)continue
  const pos=u=>[u,4.251-.193*u*u,z]
  for(let k=0;k<8;k++)t.beam(pos(-1.65+k*.4125),pos(-1.65+(k+1)*.4125),.091,.079,beam,M.METAL)
 }
 if(l)for(let x of [-.756,0,.756])t.box(x,4.304-.193*x*x,1.832,.056,.071,5.752,metal,M.METAL)
}
export function clockPlaza(q,l,g){
 if(g){
  bollard(g,q,5.408,4.782,.996)
  for(let [x,z]of [[6.928,5.515],[9.872,5.422],[6.964,4.143],[9.832,4.143],[6.964,1.184],[9.832,1.184]])
   bollard(g,q,x,z,.119)
  return
 }
 monument(q,l)
 trellis(q,l)
}
