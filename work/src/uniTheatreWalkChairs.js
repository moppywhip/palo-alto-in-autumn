// The red folding seats have a hard wine-coloured shell behind the
// upholstered back. Keep the shoulders, turned lip and the shadow below
// the seat in the silhouette even where the neighbours hide the ends.
import {pi,M,tint,sin} from './palette.js'
import {banks,cushion,rake} from './uniTheatreWalkHousePlan.js'
import {bronze,walnut,gild} from './uniTheatreWalkDecor.js'

const iron=0x342527,frame=0x44232a,vine=0x561e27,wood=M.PLANK,metal=M.METAL
const outline=[
 [-.241,.337,-.148], [.241,.337,-.148], [.262,.861,-.201], [.235,.957,-.224],
 [.158,.991,-.231],[-.158,.991,-.231],[-.235,.957,-.224],[-.262,.861,-.201]
]
function back(q,c,end){
 const {b,u,v}=q,i=b.vi
 b.space(17,84)
 const point=(x,y,z,nx,ny,nz,C,m,o)=>b.vert(q.p(x,y,z),[u*nx-v*nz,ny,v*nx+u*nz],C,m,x+.3,y,o)
 point(0,.695,-.153,0,.129,.991,c,M.FABRIC,1.065)
 for(let j=0;j<8;j++){
  const [x,y,z]=outline[j],dx=Math.sign(x)
  let [a,h,n]=j<2?[.217,-.132,.967]:j===2||j===7?[.519,.169,.838]:
   j===3||j===6?[.501,.455,.736]:[.078,.624,.777]
  point(x,y,z,dx*a,h,n,c,M.FABRIC,j<2?.688:1.021)
 }
 for(let j=0;j<8;j++){
  const [x,y,z]=outline[j],side=Math.sign(x)
  let [a,h,n]=j<2?[.185,-.128,-.974]:j===2||j===7?[.371,-.118,-.921]:
   j===3||j===6?[.409,.251,-.877]:[.041,.444,-.895]
  point(x*.991,y-(j<2?0:.024),z-.091,side*a,h,n,j<2?vine:0x66212b,M.FABRIC,j<2?.643:.959)
 }
 for(let j=1;j<9;j++){
  const a=j+i,d=(j===8?1:j+1)+i
  b.idx(i,a,d)
  if(j===1||!end&&(j===2||j===8))continue
  b.idx(a,a+8,d+8);b.idx(a,d+8,d)
 }
 for(let j=10;j<16;j++)b.idx(i+9,i+j+1,i+j)
}

function cushionUp(q,c,end){
 const p=(s,y,z)=>q.p(s*.217,y,z)
 const A=p(-1,.302,.184),B=p(1,.302,.184),C=p(1,.622,.129),D=p(-1,.622,.129)
 const E=p(-1,.357,.028),F=p(1,.357,.028),G=p(1,.641,-.012),H=p(-1,.641,-.012)
 q.b.quad(A,B,C,D,0x6f2028,M.MATTE,null,null,[.622,.622,.947,.947])
 q.b.quad(D,C,G,H,c,M.FABRIC)
 if(end){
  q.b.quad(E,A,D,H,frame,metal)
  q.b.quad(B,F,G,C,frame,metal)
 }
}
function endShoe(q,d,l){
 const p=(z,y)=>q.p(.026*d,y,z)
 const side=(C,A,B,D,E)=>{
  if(d<0)q.b.quad(B,A,E,D,C,metal)
  else q.b.quad(A,B,D,E,C,metal)
 }
 const a=p(.101,.042),b=p(-.176,.042),c=p(-.197,.623),e=p(.241,.623)
 side(frame,a,b,c,e)
 q.box(0,.062,-.047,.073,.126,.329,iron,metal,31)
 q.box(0,.359,-.122,.037,.542,.069,iron,metal,13)
 q.box(0,.569,.058,.044,.118,.384,vine,metal,15)
 if(l<2)return
 const v=q.sub(.029*d,.006,-pi*d*.5)
 v.front(0,.309,0,.171,.228,0x3b2526,metal)
 v.front(-d*.008,.423,.004,.112,.021,bronze,metal)
 v.box(0,.258,.012,.152,.064,.035,iron,metal,61)
 v.front(0,.249,.032,.093,.017,0xff9f45,M.GLOW)
 v.front(0,.239,.033,.074,.005,gild,metal)
 for(let [x,y]of [[0,.488],[.091,.067]])v.disk(x,y,.016,.012,.012,bronze,metal,6)
}
function standard(q,end,l,upper){
 if(end){
  q.box(0,.623,.021,.072,.061,.459,walnut,wood,31)
  if(!upper)endShoe(q,end,l)
  return
 }
 // Hide the inside of the centre castings under the folded cushions.
 q.flat(0,.651,.021,.061,.443,0x633828,wood)
 q.front(0,.615,.242,.061,.072,vine,wood)
 if(upper)return
 q.front(0,.298,-.048,.042,.577,iron,metal)
 q.sub(0,-.142,pi).front(0,.182,0,.061,.364,iron,metal)
}
function upperBack(q,c){
 const p=(x,y,z)=>q.p(x,y,z)
 const a=p(-.251,.346,-.135),b=p(.251,.346,-.135)
 const d=p(-.256,.896,-.196),e=p(.256,.896,-.196)
 const u=p(-.186,.988,-.235),v=p(.186,.988,-.235)
 q.b.quad(a,b,e,d,c,M.FABRIC,null,null,[.627,.627,.927,.927])
 q.b.quad(d,e,v,u,c,M.FABRIC)
 q.b.quad(u,v,p(.179,.959,-.317),p(-.179,.959,-.317),vine,wood)
}

export function seats(q,l){
 for(const bank of banks){
  const {upper,i,d,left,right,seats,curve}=bank
  if(l<2){
   if(!l||upper)continue
   const h=rake(d),w=(right-left)
   q.box(left+w/2,h+.58,-d-curve*(left+w/2)**2/2,w,.76,.341,0x852630,M.FABRIC,31)
   continue
  }
  for(const s of seats){
   const a=q.sub(s.x,-s.d,s.yaw-pi/2,s.h)
   const c=tint(upper?0xab2334:0x9e1e30,.979+.069*sin(i*55.1+s.x*41.6))
   const end=s===seats[0]||s===seats.at(-1)
   if(upper)upperBack(a,c)
   else back(a,c,end)
   if(s.side||s.guest){
    a.box(0,cushion-.051,.048,.442,.102,.467,c,M.FABRIC,31)
    if(!upper)a.box(0,.345,.037,.425,.046,.399,vine,metal,15)
   }else cushionUp(a,c,end)
  }
  for(let j=0;j<=seats.length;j++){
   const x=left+bank.step*j,v=d+curve*x*x/2
   const a=seats[Math.min(j,seats.length-1)]
   const t=q.sub(x,-v,a.yaw-pi/2,upper?a.h:rake(v))
   const end=j===0?1:j===seats.length?-1:0
   standard(t,end,l,upper)
  }
 }
}
