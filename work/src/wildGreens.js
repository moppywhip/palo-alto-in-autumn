// The plant rail is at eye height. Model leaves as folded blades with
// a midrib, a rolled tip and a slightly asymmetric, sagging outer edge.
import {M,pi,sin,cos,rng,tint,blend} from './palette.js'
import {vessel} from './ceramic.js'
import {wallPots,boothZ} from './wildPlan.js'

const leaves=[0x527b21,0x435f22,0x6b8924,0x324812,0x789835,0x394d1f,0xa09c3b]
const veins=[0xb4ad48,0xbabd60,0xd5cc7e]
export function fern(q,l,r,size=1,n=15,ivy=false){
 if(!l)return
 for(let i=0;i<(l===2?n:5);i++){
  const x=r.b(-.058,.058)*size,z=r.b(-.052,.041)*size
  const a=i*2.399+r.b(-.08,.101),p=q.sub(x,z,a)
  const d=size*r.b(.031,.146),H=r.b(.068,.181)*size
  const hanging=ivy&&i%5===0
  const h=hanging?-r.b(.096,.25)*size:H
  const w=r.b(.018,.071)*size,L=r.b(.063,.171)*size
  const bend=hanging?L*.141:r.b(.4,1.074)*L,lift=hanging?-L:r.b(-.62,.74)*L
  const start=hanging?.136*size:d
  const c=r.pick(leaves)
  const base=hanging?0x99ac52:blend(c,0x9c9f2e,r()*.413)
  if(hanging){
   p.pipe([0,0,0],[start,.039,0],.003,base,M.MATTE,.002,4,false)
   p.pipe([start,.039,0],[start,h,0],.002,base,M.MATTE,.002,4,false)
  }else p.b.tri(p.p(0,0,-.002),p.p(0,0,.002),p.p(start,h,0),base)
  const f=p.sub(start,0,0,h)
  const head=f.p(0,0,0),mid=f.p(bend*.56,lift*.5+w*.617,0),tip=f.p(bend,lift,.006)
  const v=r.b(-.49,.69)*w
  for(let s of [-1,1]){
   const left=f.p(-.016,w*.36+s*v*.91,w*.45*s)
   const right=f.p(bend*.466,lift*.5+w*.881+s*v,s*w)
   const paint=tint(c,s===1?1.081:.913)
   f.b.quad(head,left,right,mid,paint)
   f.b.tri(mid,right,tip,blend(paint,base,.48))
   if(l===2&&i%6===0)f.b.tri(left,mid,f.p(bend*.422,lift*.46+w*.964+s*v,s*w*.841),base)
  }
  if(l===2)f.b.tri(head,f.p(bend*.53,lift*.5+w*.699,.002),tip,r.pick(veins))
 }
}
export function planter(q,c,l,r,s=.94,ivy=false){
 const R=.111*s,h=.167*s
 vessel(q,0,0,0,2*R,h,2*R,c,M.GLAZE,[[.72,0],[.79,.026],[.971,.833],[1,1],[.896,.986],[.864,.921,.483,0x44301c,M.MATTE]],10)
 const p=q.sub(0,0,0,h*.92)
 fern(p,l,r,s*.934,19,ivy)
}
function sling(q,l,r){
 const y=r.b(1.692,1.816),h=.154
 const p=q.sub(0,0,0,y)
 const rope=0xe4cfac,clay=0xab5629
 planter(p,clay,l,r,.918,true)
 p.pole(0,0,h*.66,h*.331,.097,0xfff4ed,M.GLAZE,.104,14,false)
 if(!l)return
 const n=3,knot=2.268-y
 for(let j=0;j<n;j++){
  const a=j*2*pi/n,u=.106*cos(a),v=.106*sin(a)
  p.pipe([.027*cos(a),-.019,.027*sin(a)],[u,.126,v],.005,rope,M.FABRIC,.005,4)
  p.pipe([u,.126,v],[0,knot,0],.005,rope,M.FABRIC,.004,4)
  if(l===2){
   p.pipe([0,.001,0],[u,.047,v],.006,rope,M.FABRIC,.004,5)
   p.ball(u,.121,v,.011,rope,M.FABRIC,.019,.01,4)
  }
 }
 q.pole(0,0,2.262,.071,.011,rope,M.FABRIC,.01,6)
 q.pole(0,0,2.307,.193,.004,0xae9e83,M.METAL,.004,4)
 p.pole(0,0,-.105,.095,.011,rope,M.FABRIC,.003,7)
}
export function botanical(f,l){
 const r=rng(177555)
 for(let i=0;i<58;i++){
  const x=173.824+i*.247,radius=r.b(.681,1.378)
  const q=f.sub(x,boothZ+r.b(-.026,.026),0,1.389)
  q.ball(0,.039,0,.167,r.pick(leaves),M.MATTE,.072*radius,.145,5)
  if(l)fern(q,l,r,radius,13,i%3===1)
 }
 for(let x of wallPots)sling(f.sub(x,79.939),l,r)
}

export function sprigs(p,l,r,s=1){
 const blue=0x1e4056
 vessel(p,0,.001,0,.154*s,.293*s,.154*s,blue,M.GLAZE,[[.837,0],[1,.191],[.936,.627],[.776,.719],[.592,.754],[.615,.916],[.779,1],[.583,.991]],14)
 if(!l)return
 for(let i=0;i<16;i++){
  const a=i*2.411,d=r.b(.051,.236)*s,h=r.b(.43,.783)*s
  const v=p.sub(0,0,a)
  v.pipe([0,.256*s,0],[d*.664,h*.844,0],.003,0x787a27,M.MATTE,.002,4)
  v.pipe([d*.664,h*.844,0],[d,h,0],.003,0x6f751d,M.MATTE,.002,4)
  const c=r.pick([0xe19824,0xea6f22,0x97281d,0xe8bb25,0xd14512])
  v.ball(d,h,0,.025*s,c,M.MATTE,.021*s,.027*s,5)
  for(let j=0;j<8;j++){
   let u=j*pi/4
   const X=d+cos(u)*s*.041,Z=sin(u)*s*.041
   v.b.tri(v.p(d,h-.012*s,0),v.p(X,h+.017*s,Z),v.p(X+.014*s,h+.034*s,Z+.016*s),tint(c,1.156))
  }
 }
}
