// Cross sections measured from the seat centre in the direction of travel.
// One smooth shell wraps the cushion. The padded back rolls over the top
// and narrows to leave space for the metal handhold between the shoulders.
import {M,abs,mix,cos,sin,TAU} from './palette.js'
import {normal,sub,unit,add,mul} from './mesh.js'
const edge=0x384d61,leather=0x50657a,shell=0x303e49,cord=0xb63c42,metal=0xa7adb1
const contour=[
 [0,1],[.61,.984],[.839,.972],[.944,.885],[.998,.674],[1,.339],[.977,.154],[.898,.056],[.65,.014],[0,0]
]
const coarse=[[0,1],[.818,.957],[.997,.747],[.993,.218],[.84,.058],[0,0]]
const shape=half=>[...half,...half.slice(1,-1).reverse().map(([x,v])=>[-x,v])]
const smoothShape=shape(contour),roughShape=shape(coarse)
const cushion=[
 [.361,.173,.17,-.174,shell],
 [.378,.202,.201,-.192,shell],
 [.401,.218,.222,-.208,edge],
 [.454,.219,.238,-.219,edge],
 [.479,.21,.222,-.216,leather],
 [.487,.186,.204,-.198,leather]
]
const seatBack=[
 [.392,.185,-.137,-.221,shell],
 [.479,.215,-.096,-.253,edge],
 [.594,.218,-.087,-.249,leather],
 [.824,.218,-.112,-.279,leather],
 [.982,.208,-.145,-.31,leather],
 [.986,.21,-.145,-.31,cord],
 [.994,.21,-.146,-.311,cord],
 [.997,.208,-.148,-.311,leather],
 [1.088,.181,-.162,-.329,leather],
 [1.147,.151,-.16,-.328,leather],
 [1.165,.134,-.176,-.313,leather],
 [1.173,.105,-.206,-.293,edge]
]
function section(q,rows,outline){
 const points=rows.map(([h,w,front,back])=>outline.map(([x,v])=>q.p(w*x,h,mix(back,front,v))))
 const b=q.b,n=outline.length,r=points.length
 b.space(r*n+2*n,6*r*n)
 const start=b.vi
 for(let i=0;i<r;i++){
  const row=points[i]
  for(let j=0;j<n;j++){
   const p=row[j],next=row[(j+1)%n],prior=row[(j+n-1)%n]
   const dx=unit(...sub(next,p)),dx0=unit(...sub(prior,p))
   const top=i<r-1?points[i+1][j]:p,bot=i>0?points[i-1][j]:p
   const N=normal(sub(dx,dx0),sub(top,bot))
   const [x,v]=outline[j],shade=v<.1?.734:1-.127*abs(x)
   const k=b.vert(p,N,rows[i][4],M.FABRIC,x*.315,rows[i][0],shade)
   if(i){
    const h=start+n*i+(j+1)%n
    b.idx(k-n,h-n,h);b.idx(k-n,h,k)
   }
  }
 }
 for(const i of [0,r-1]){
  const k=b.vi,N=[0,i?1:-1,0]
  for(const p of points[i])b.vert(p,N,rows[i][4],M.FABRIC,p[0],p[2])
  for(let j=2;j<n;j++){
   if(i)b.idx(k,k+j-1,k+j)
   else b.idx(k,k+j,k+j-1)
  }
 }
}
function handhold(q,s){
 // Sweep one tube through the bends, with both ends tucked into the
 // padded shoulder. Every turn shares its rim with the next segment.
 const path=[[.112,1.129,-.29],[.179,1.129,-.29],[.198,1.126,-.29],[.213,1.115,-.29],
  [.221,1.094,-.289],[.219,1.029,-.282],[.214,1.015,-.28],[.206,1.006,-.279],
  [.192,.999,-.276],[.151,.988,-.269]].map(([x,y,z])=>q.p(s*x,y,z))
 const b=q.b,n=8,axis=sub(q.p(0,0,1),q.p(0,0,0))
 b.space(n*path.length,n*6*(path.length-1))
 for(let i=0;i<path.length;i++){
  const t=unit(...sub(path[i+1]||path[i],path[i-1]||path[i]))
  const x=normal(t,axis),y=normal(t,x),k=b.vi
  for(let j=0;j<n;j++){
   const a=TAU*j/n,u=add(mul(x,cos(a)),mul(y,sin(a)))
   b.vert(add(path[i],mul(u,.011)),u,metal,M.CHROME,0,0)
   if(i){
    const p=k+j,r=k+(j+1)%n
    b.idx(p-n,r-n,r);b.idx(p-n,r,p)
   }
  }
 }
}
function dart(q,s){
 // Narrow line where the two shoulder panels meet the centre piece.
 const row=[[.997,.191,-.163],[1.018,.155,-.156],[1.044,.126,-.159],
  [1.083,.096,-.163],[1.117,.075,-.163],[1.147,.061,-.162]]
 const p=([y,x,z],u)=>q.p(s*(x+.0017*u),y,z+.0024)
 for(let j=1;j<row.length;j++){
  const a=row[j-1],b=row[j]
  q.b.quad(p(a,-s),p(a,s),p(b,s),p(b,-s),edge,M.FABRIC)
 }
}
const lowCushion=[cushion[0],cushion[2],cushion[4]]
const lowBack=seatBack.filter((_,i)=>![0,3,5,6,9,10].includes(i))
export function passengerSeat(q,l,s){
 const hi=l===2
 section(q,hi?cushion:lowCushion,hi?smoothShape:roughShape)
 section(q,hi?seatBack:lowBack,hi?smoothShape:roughShape)
 if(!hi)return
 dart(q,-1);dart(q,1)
 handhold(q,s)
 q.box(.226*s,.549,-.149,.029,.168,.065,metal,M.METAL)
 q.pipe([.226*s,.611,-.182],[.226*s,.626,.134],.019,metal,M.METAL,.02,7)
 q.box(.226*s,.641,-.023,.047,.033,.328,shell,M.MATTE,31)
 q.pipe([.203*s,.64,.139],[.249*s,.64,.139],.017,shell,M.MATTE,.017,7)
 // AC outlet below each cushion.
 q.box(0,.306,-.084,.138,.117,.261,0x222c32,M.MATTE)
 q.front(0,.302,.049,.098,.075,0x92989a)
 for(const u of [-1,1])q.front(.021*u,.308,.051,.013,.022,0x24282b)
 q.disk(0,.282,.051,.008,.008,0x24282b,M.MATTE,6)
}
