import {sin,cos,TAU,tint,blend} from './palette.js'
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

