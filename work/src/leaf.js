import {sin,cos,TAU,blend,tint} from './palette.js'
import {unit} from './mesh.js'

// Material IDs follow the scan order in assets/blades/materials.json.
// Coordinates are measured from the stem. The petiole and margin of a
// brittle leaf lift off the paving while the midrib is in contact.
const plane=[0,2,3,5,6,7,8,9,10,11,23,24,25],oak=[12,13,14,15,21,22],oval=[14,15,18,19,20,21,22]
const russet=[0xa65322,0xf6bb4d,0xa76f39,0x7f4629,0xe19929,0xa95c2f,0xcc9134,0xaa7532]
export const widthOf=i=>i<12||i===16||i===17?1:i<23?.667:.5
export function fallen(b,x,y,z,species,r,hue,size,heap){
 const broad=species===0||species===6||species===1
 let i=r.pick(broad?plane:species===3?oak:oval)
 let angle=r()*TAU,c=cos(angle),s=sin(angle)
 let w=size*widthOf(i)*r.b(.85,1.12)
 const col=tint(blend(hue,r.pick(russet),r.b(.33,.948)),r.b(.694,1.157))
 const curl=r.b(.018,.157),rise=r.b(.019,.166),ridge=r.b(-.078,.078)
 const shade=r.b(.69,.986)*(heap?.939:1)
 b.space(9,24)
 for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
  let u=k*.5*w,v=j*.5*size,h=curl*k*k+rise*j*j+ridge*j*k
  let du=-2*curl*k-ridge*j,dv=-2*rise*j-ridge*k
  let n=unit(c*du-s*dv,1,s*du+c*dv)
  let q=b.vert([x+c*u-s*v,y+h*size,z+s*u+c*v],n,col,99+i,.5+k*.5,.5+j*.5,shade*(.846+h))
  if(j>-1&&k>-1){b.idx(q-4,q-3,q);b.idx(q-4,q,q-1)}
 }
}
// A drift catches along the gutter. Wind pushes a thinner fan of
// isolated leaves under parked cars and over the path and grass.
export function carpet(b,t,{random:r,hue},grade){
 const [x,z,kind,,rad,,sw,,shape]=t
 const species=shape?.[0]??kind
 const a=sw===2,road=a||sw===1,evergreen=kind===4||kind===5
 const count=evergreen?(road?37:11):a?284:road?138:57
 const L=species===0?.182:species===3?.112:species===1?.144:.124
 const way=r()*TAU
 let offsets=[]
 for(let i=0;i<(road?5:2);i++){
  let h=r()*TAU,t=r.b(.46,1.78)
  offsets.push([cos(h)*t,sin(h)*t])
 }
 for(let i=0;i<count;i++){
  let X,Z
  let heap=i<count*.47
  if(a&&i<count*.291){
   // Search across the actual curb arcs. The curb follows the roadway
   // on either side of each bulb-out and wraps behind the tree grate.
   X=r.b(-5.85,5.85)
   let u=Math.sign(z),out=-u*2.76,edge=-u*2.76
   if(grade(X,out)>.079)continue
   let dest=u*.95
   for(let j=0;j<6;j++){
    let test=(edge+dest)*.5
    if(grade(X,test)>.079)dest=test
    else edge=test
   }
   Z=edge-u*(.098+.554*r()**3)
  }else if(heap){
   const [u,v]=r.pick(offsets),h=way+r.b(-1.52,1.52)
   let d=r.b(-.37,.62)
   X=u+d*cos(h);Z=v+d*sin(h)
  }else{
   let h=r()*TAU,d=r.b(.55,rad*1.177)
   X=d*cos(h)+.338;Z=d*sin(h)
   if(a&&i%5===0){X=r.b(-6.33,6.33);Z=-Math.sign(z)*r.b(.976,2.614)}
  }
  if(a&&Math.abs(z+Z)>13.182||X*X+Z*Z<t[5]*t[5]*.31)continue
  let Y=grade(X,Z)
  if(!heap&&!Y&&X*X+Z*Z>8.2&&r()>.39)continue
  let size=L*r.b(.634,1.316)
  if(Math.abs(grade(X,Z+size*.375)-Y)>.047||Math.abs(grade(X-size*.378,Z)-Y)>.047)continue
  Y+=Y===0?.012:.0035
  fallen(b,x+X,Y+r.b(.0002,heap?.012:.0041),z+Z,species,r,hue,size,heap)
 }
}

