// Two feathery palms and two squat sagos alternate against the pots
// and planter boxes in the venue's smaller outdoor dining yard.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {palms,planters} from './patioPlan.js'
const foliage=M.PLA,wood=M.PLANK
const ivory=0xe8e4cf,base=0x9d917c,gravel=0x66442a,leaf=0x476a2e
function pot(f,l){
 const n=l===2?20:12
 f.pole(0,0,0,.067,.262,base,M.STONE,.265,n)
 f.pole(0,0,.055,.487,.251,ivory,M.STONE,.357,n)
 f.pole(0,0,.514,.059,.371,0xfff9e8,M.STONE,.376,n)
 f.pole(0,0,.573,.009,.331,gravel,M.SOIL,.317,n)
 if(l===2){
  f.pole(0,0,.468,.017,.351,0xddd2bd,M.STONE,.361,n)
  f.pole(0,0,.127,.018,.272,0xc5bdaa,M.STONE,.279,n)
 }
}
function feather(p,l,r,T,width,up,bend,green,drop){
 const n=l===2?(drop?14:10):6
 const arc=t=>[T*t,up*t-bend*t*t,0]
 for(let i=0;i<5;i++){
  const a=.2*i,b=a+.2
  p.pipe(arc(a),arc(b),.017-.014*a,0x6b7436,foliage,.017-.014*b,4,false)
 }
 // A short split at the tips catches a second shade of light.
 for(let i=0;i<n;i++)for(let s of [-1,1]){
  const k=.084+.888*(i+r.b(.026,.714))/n
  const [x,y]=arc(k),u=T/n*.627,v=(.437+.649*sin(pi*k))*width*r.b(.761,1.057)
  const d=v*(drop?.893-.498*k:.348),a=r.b(-.146,.044)*v
  const H=p.p(x-u,y,0),F=p.p(x,y-.017,0),Y=p.p(x+d*.239-.34*u,y+.248*v+a,.487*v*s)
  const L=p.p(x+d*.256+.203*u,y+.197*v+a,.517*v*s)
  const end=p.p(x+d,y-v*(drop?.673:.08)+a,v*s)
  const c=tint(green,r.b(.785,1.2))
  const b=p.b
  b.quad(s===1?F:H,s===1?H:F,s===1?Y:L,s===1?L:Y,c,foliage)
  b.tri(s===1?L:Y,s===1?Y:L,end,tint(c,1.241),foliage)
 }
}
function palm(f,l,h,r){
 const tall=h>2,H=tall?2.172:.736
 const stalks=tall?3:1
 for(let i=0;i<stalks;i++){
  const t=f.sub(.033*i,0,i*2.322+.551,0)
  const end=[tall?.151:.001,H-i*.106,i*.018]
  const point=k=>[end[0]*k,.527+(end[1]-.527)*k,end[2]*k]
  t.pipe(point(0),point(1),tall?.034:.126,tall?0x718236:0x5d4023,M.BARK,tall?.023:.102,7)
  if(l===2){
   for(let j=0;j<8;j++){
    const u=.104+.094*j
    t.pipe(point(u),point(u+.024),tall?.035:.123,0x988450,M.BARK,tall?.033:.119,7,false)
   }
  }
  const n=tall?(i===0?10:6):l===2?19:11
  const q=t.sub(end[0],end[2],i*.556,end[1])
  for(let j=0;j<n;j++){
   const u=j/n,a=j*2.394+r.b(-.245,.289)
   const length=(tall?.712:.484)*r.b(.873,1.192)*(1-.542*u)
   const rise=(tall?.887:.378)*(1+u*.733)
   const fall=rise*(1.102-.676*u)
   const green=tint(tall?0x587d38:0x355723,r.b(.786,1.322))
   const t=q.sub(0,0,a,.133*u)
   feather(t,l,r,length,tall?.296:.142,rise,fall,green,tall)
  }
 }
}
function planter(t,l,r){
 // The waist-high white pots stand apart from the lower cedar boxes.
 t.box(0,.139,0,1.352,.262,.503,0x9c7950,wood)
 t.box(0,.105,0,1.314,.214,.512,0x8a6a42,wood)
 t.box(0,.293,0,1.383,.059,.568,0xd7b172,wood)
 t.box(0,.321,0,1.329,.018,.516,gravel,M.SOIL)
 if(l){
  for(let j=-4;j<=4;j++)t.box(j*.144,.151,.253,.137,.242,.026,tint(0xc39c67,r.b(.768,1.057)),wood)
  for(let s of [-1,1])t.box(s*.659,.168,.268,.044,.237,.031,0xe4b673,wood)
 }
 let n=l===2?23:l?14:7
 for(let i=0;i<n;i++){
  const f=t.sub(.596*(2*i/n-1),r.b(-.199,.199),r.b(0,1),.319)
  const h=r.b(.073,.157)
  for(let j=0;j<(l===2?10:5);j++){
   const b=f.sub(0,0,j*2.394)
   const c=tint(leaf,r.b(.718,1.247)),k=h*r.b(.421,1.187)
   b.b.tri(b.p(-.024,.002,-.016),b.p(.027,.001,.023),b.p(h*1.202,k,.003),c,foliage)
  }
  if(r()<.461&&l)f.ball(0,h*.791,.022,.022,r()<.5?0xecaf4e:0xffd668,M.PLA,.03,.024,5)
 }
}
export function yardPlants(f,l){
 const r=rng(412667)
 for(let [i,[x,d,h]]of palms.entries()){
  const p=f.sub(x,-d,-pi/2+.091*i)
  pot(p,l)
  palm(p,l,h,r)
 }
 for(let [x,d]of planters)planter(f.sub(x,-d,pi/2),l,r)
}
