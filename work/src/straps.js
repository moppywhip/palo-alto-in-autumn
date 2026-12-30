import {M,sin,cos,TAU,tint,blend,rng} from './palette.js'
import {unit} from './mesh.js'

// Individual arching strap leaves and dry flower stalks, as seen at the
// bases of the plane trees on University. Wind weight follows bend length.
export function strapLeaves(f,x,y,z,w,h,c,r){
 const b=f.b,[X,Y,Z]=f.p(x,y,z),phase=r()*TAU
 const count=48+Math.floor(r()*17)
 b.space(10*count,24*count)
 for(let j=0;j<count;j++){
  const a=phase+j*2.39996+r.b(-.317,.317),u=cos(a),v=sin(a)
  const t=(j+r())/count,flat=Math.sqrt(t)
  const radius=r.b(.17,.65)*flat*w
  const size=w*r.b(.017,.039)
  const lift=h*r.b(.672,1.141)*(1-.314*t)
  const gap=w*r.b(.046,.177)*flat
  const arc=Math.min(lift/h*.727,r.b(.189,.585)*t*t)
  const twist=r.b(-1.029,1.029)
  const dry=r()<.164+.28*t
  const stem=tint(blend(c,0xd8b576,dry?r.b(.411,.89):r.b(.002,.19)),r.b(.653,1.12))
  const bend=r.b(-.125,.125)*h
  for(let i=0;i<=4;i++){
   const p=i*.25,q=p*p
   const d=gap+radius*p*(.636+.364*p),s=bend*q
   const cx=X+u*d-v*s,cz=Z+v*d+u*s
   const cy=Y+lift*p*(1-.253*q)-arc*h*q
   const dr=radius*(.636+.728*p),dy=lift*(1-.759*q)-2*arc*h*p
   const width=size*(.6+.682*p)*(1-.989*p*p*p)
   const left=cos(a+twist*p),right=sin(a+twist*p)
   const tip=tint(stem,.784+.353*p)
   const bright=.43+.652*p
   for(let k of [-1,1]){
    const norm=unit(-dy*left-k*right*.061,dr,-dy*right+k*left*.061)
    let l=b.vert([cx-k*width*right,cy,cz+k*width*left],norm,tip,126,k,p,bright)
    if(i&&k>0){b.idx(l-3,l-2,l);b.idx(l-3,l,l-1)}
   }
  }
 }
 // Tall split scapes with the remnants of pale seed pods.
 let stems=r()<.34?0:r()<.6?2:4
 for(let j=0;j<stems;j++){
  const a=phase+j*2.49,u=cos(a),v=sin(a)
  const d=w*r.b(.13,.49),tip=[x+u*d,y+h*r.b(.93,1.26),z+v*d]
  const hue=r.pick([0x928039,0xb5a372,0x89894d,0x887444])
  f.pipe([x+u*d*.38,y,z+v*d*.38],tip,.004,hue,0,.0026,3,false)
  for(let j=0;j<6;j++){
   let b=a+j*2.399,L=r.b(.024,.067)
   let top=[tip[0]+cos(b)*L,tip[1]+r.b(-.012,.072),tip[2]+sin(b)*L]
   f.pipe(tip,top,.00196,hue,0,.0013,3,false)
   if(r()>.44)f.ball(...top,.0065,tint(hue,1.12),0,.011,.006,4)
  }
 }
}


// Blue-green rosettes in exposed soil. The oldest leaves open out almost
// horizontally, with a lighter rim and a stiff, pointed tip.
export function agave(f,l,x,y,z,radius,c,r){
 if(!l)return
 const n=l===2?31:13
 const phase=r.b(0,TAU),b=f.b
 for(let i=0;i<n;i++){
  const a=(i+r())/n
  const q=f.sub(x,z,phase+i*2.39996+r.b(-.135,.135),y)
  const w=radius*r.b(.089,.148)*(1-.25*a)
  const length=radius*r.b(.831,1.147)*(1-.872*a)
  const h=radius*r.b(.796,1.089)*(.226+1.013*a)
  const t=blend(c,0xcd984a,a<.115?.328:.015)
  const stem=tint(t,r.b(.81,1.084)+.096*a)
  const shade=tint(stem,.627)
  const curl=radius*r.b(-.13,.136),rim=blend(stem,0xe6d696,r.b(.296,.494))
  const base=q.p(0,0,0),knee=q.p(.24*curl,h*.467,length*.37)
  const crown=q.p(.64*curl,h*.693,length*.729),tip=q.p(curl,h,length)
  for(let sign of [-1,1]){
   const u=q.p(.24*curl+sign*w,h*.475+.452*w,length*.35)
   const v=q.p(.64*curl+sign*w*.787,h*.724+.293*w,length*.71)
   const half=sign===1?stem:tint(stem,.878)
   b.tri(base,sign===1?knee:u,sign===1?u:knee,shade,M.MATTE)
   if(sign===1)b.quad(knee,crown,v,u,half,M.MATTE)
   else b.quad(knee,u,v,crown,half,M.MATTE)
   b.tri(tip,sign===1?v:crown,sign===1?crown:v,tint(half,1.086),M.MATTE)
   if(l<2)continue
   const edge=q.p(.64*curl+sign*w*.854,h*.724+.317*w,length*.71)
   b.tri(u,sign===1?v:edge,sign===1?edge:v,rim,M.MATTE)
   b.tri(tip,sign===1?edge:v,sign===1?v:edge,rim,M.MATTE)
  }
 }
}

// Fountain grass. The curved axes continue out of the rosette in the
// direction of each blade. Clusters of pale seed heads taper at the tip.
export function fountainGrass(f,l,x,z,r,w=.94,h=1.12){
 if(!l)return
 if(l===2)strapLeaves(f,x,.153,z,w,h,0x879748,r)
 else for(let i=0;i<3;i++)
  f.b.spray(f.p(x,.153+h*.331,z),i*2.1,.157,w,h*.845,.048,0x8b9549,M.WEED,unit(.28,.784,.151))
 const t=f.sub(x,z),phase=r()*TAU
 for(let j=0;j<(l===2?21:9);j++){
  const a=phase+j*2.39996,u=cos(a),v=sin(a),s=j/21
  const dist=w*r.b(.125,.474)*(.613+.816*s),length=h*r.b(.761,1.076)*(1-.165*s)
  const tip=[u*dist,.151+length,v*dist]
  const joint=[tip[0]*.462,.151+length*.721,tip[2]*.462]
  const color=r.pick([0xc4a772,0xe6c69c,0xefcca5,0xd2a17f,0xdabc8f])
  t.pipe([u*dist*.147,.187,v*dist*.147],joint,.0051,0x958545,M.PLANK,.004,3,false)
  t.pipe(joint,tip,l===2?.013:.022,color,M.PLANK,.006,4,false)
  if(l<2)continue
  for(let i=0;i<7;i++){
   const h=(i+.43)/8,p=h*2.39996+a
   const start=joint.map((a,k)=>a*(1-h)+tip[k]*h)
   const width=(1-h*.692)*.043
   t.pipe(start,[start[0]+cos(p)*width+dist*u*.15,start[1]+.068,start[2]+sin(p)*width+dist*v*.15],.009,tint(color,1.069),M.PLANK,.002,3,false)
  }
 }
}

export function bamboo(q,l,seed){
 const R=rng(seed)
 for(let k=0;k<(l?17:7);k++){
  let h=R.b(2.722,4.431),p=q.sub(R.b(-.63,.631),R.b(-.341,.341),R.b(0,6.28)),shift=R.b(-.246,.217)
  p.pipe([0,.164,0],[shift,h,0],.028,R.pick([0xaca55d,0x919049,0x72723f]),M.PLANK,.016,6)
  if(!l)continue
  for(let j=2;j<=6;j++){
   let x=shift*j/6,y=h*j/6
   p.pole(x,0,y-.029,.036,.032,0x787442,M.PLANK,.028,6)
   if(j<3)continue
   let d=j%2?1:-1
   p.pipe([x,y,0],[x+d*.313,y+.191,0],.009,0x686830,M.PLANK,.006,5)
   for(let e of [-1,1]){
    let v=p.sub(x+d*.217,0,e*.563)
    v.b.spray(v.p(0,y+.112,0),v.a,R.b(.031,.617),.491,.459,e*.72,R.pick([0x6d7735,0x788234,0x516538]),M.SHRUB,unit(-v.v,.717,v.u),.93)
   }
  }
 }
}
