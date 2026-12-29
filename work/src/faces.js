import {M,TAU,pi,abs,sin,cos,min,blend} from './palette.js'
import {patch,lineOf,thread} from './tailor.js'
import {skin} from './cornea.js'
import {contours,headShape,expression} from './portrait.js'
import {hairStyle} from './locks.js'
import {tousle} from './playerHair.js'
import {helmet,underHelmet} from './helmet.js'

const fibre=77
// Bones 16–19 move the eyes, lower lip, hair and upper eyelid.
// Cyclists use those slots for the wheels and pedals.
function weight(b,i,k,p){
 const j=i*5
 b.v[j+3]=p>=1?k:1
 b.v[j+4]=p>=1||p<=0?b.v[j+3]:k+min(.9999,p)
}
function fittings(s){
 const {level,tone,world,extra,span,r}=s,fine=level===2
 const dark=0x251c1c
 if(extra==='phones'){
  for(let d of [-1,1]){
   s.ell(world(-1,81,span*87*d),39,42,19,dark,M.MATTE)
   if(fine){
    s.ell(world(-1,82,span*97*d),34.6,37,14,0x494847,M.METAL)
    s.ell(world(-1,82,span*100*d),31,34,13,0x302f2f,M.MATTE)
   }
  }
  const band=(u,v)=>world(20*(.5-v),92+153*sin(pi*u),span*97.31*cos(pi*u))
  for(let t of [0,1])s.sew(lineOf(fine?22:9,u=>band(u,t)),5.141,dark,fibre)
  s.surface(fine?22:9,1,1,(u,v)=>[band(u,v),dark,fibre],false)
 }
 if(extra==='shades'||extra==='glasses'){
  const shades=extra==='shades',color=shades?0x242026:r.pick([0x713a21,0x242226,0x49423d,0x946333,0x43251d])
  const curve=shades?.793:r.b(.584,1.011),square=a=>Math.sign(a)*abs(a)**curve
  const h=shades?20.74:r.b(15.961,19.28)
  const thick=shades?2.089:r.b(.916,1.636),m=shades?M.MATTE:M.METAL
  const center=s.eyes+1.387,w=min(center-6.82,shades?26.18:r.b(22.327,25.039))
  // The bridge follows this nose. The lenses bow back a little toward
  // the hinge, so the temple stays over the ear on a narrower face.
  const x=s.front(99,0)+5.363
  const lens=z=>x-.003411*z*z
  const section=(u,p=1)=>{
   const z=square(cos(u*TAU))*p,y=square(sin(u*TAU))*p
   const a=center+w*z+.873*y
   return [lens(a),98+h*y+.831*z,a]
  }
  const [bridge,rise,reach]=section(.459)
  s.sew(lineOf(fine?11:5,u=>world(bridge+.697*sin(u*pi),rise+3.289*sin(u*pi),(2*u-1)*reach)),thick,color,m)
  for(let d of [-1,1]){
   const at=(u,p=1)=>{
    const [X,Y,Z]=section(u,p)
    return world(X,Y,d*Z)
   }
   const n=fine?32:s.cabin?11:16
   s.sew(lineOf(n,(_,i)=>at(i/n)),thick,color,m,s.cabin?4:6,true)
   if(shades)s.surface(n,4,1,(u,v)=>[at(u,v),blend(0x272632,0x5b4642,.5+.5*sin(u*TAU)*v),M.MATTE],true,d<0)
   const hinge=at(.054)
   s.sew([hinge,world(79,105,d*65.96*span),world(42,107,d*73.31*span),
    world(8,105.4,d*76.85*span),world(-9,102,d*77*span),world(-19,91,d*75*span)],thick*1.115,color,m)
   if(fine){
    s.ell(hinge,1.976,1.553,1.804,0xc99054,M.METAL)
    const pad=s.front(94,reach+1.752)
    s.ell(world(pad+2.025,94,(reach+1.752)*d),2.99,4.27,1.542,blend(tone,0x442422,.226))
   }
  }
 }
}

export function streetFace(b,level,tone,hair,cut,extra,width,id,player=false,cabin=false){
 const start=b.vi
 const moving=level===2&&cut!=='helmet'
 const s={b,level,tone,hair,cut,extra,width,id,player,cabin,...contours(id,width,player)}
 const rigid=(i)=>{for(;i<b.vi;i++)weight(b,i,1,0)}
 s.sew=(pts,r,c,m=skin,n=5,closed=false)=>{
  const i=b.vi
  thread(b,pts,Array.isArray(r)?r.map(u=>u*.001):r*.001,c,m,n,closed)
  rigid(i)
 }
 s.ell=(p,x,y,z,c,m=skin,n=level===2?10:7,k=level===2?7:4)=>{
  const i=b.vi
  b.ball(p,x*.001,y*.001,z*.001,c,m,n,k)
  rigid(i)
 }
 s.surface=(cols,rows,k,fn,closed=true,flip=false)=>{
  const base=b.vi,parts=[]
  patch(b,cols,rows,(...args)=>{
   const v=fn(...args)
   parts.push(v[4]??0);return v
  },closed,flip)
  for(let i=base;i<b.vi;i++)weight(b,i,k,moving?parts[i-base]:0)
 }
 headShape(s)
 if(level)expression(s)
 const riding=cut==='helmet'
 if(player){
  const hair=b.vi,parts=[]
  tousle(b,riding?underHelmet(s.world):s.world,tone,s.hair,level===2,parts)
  rigid(hair)
  if(moving)for(const [a,c,bone,w] of parts)for(let i=a;i<c;i++)weight(b,i,bone,w(i-a))
 }else hairStyle(s)
 if(level)fittings(s)
 if(riding){
  const first=b.vi
  const shell=player?0xf1dfbf:[0x325967,0xdaba91,0x435461,0x9e342d][id-40]??0x365157
  helmet(b,s.world,level,shell,player?0x375b54:0xede0c1,s.span)
  rigid(first)
 }
 // Keep glasses, ears and hair together through each change of distance,
 // leaving the pivot of the eyelid on the head joint's original eye line.
 for(let i=start;i<b.vi;i++){
  const k=5*i
  b.v[k]*=s.scale
  b.v[k+1]=s.pivot+(b.v[k+1]-s.pivot)*s.scale
  b.v[k+2]*=s.scale
 }
}
