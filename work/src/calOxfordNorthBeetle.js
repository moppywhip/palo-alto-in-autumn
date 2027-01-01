// The ivory saloon tucked into the Oxford curb at the house
// with blue diamonds. Wheelbase 2.40 m. Local +X runs to the nose.
// Stations use the crown height, outer edge of each roof pane,
// drip rail height and breadth, then shoulder height and breadth.
// A tapered rear quarter-light shares the contour of the roof.
import {M,sin,cos,pi} from './palette.js'
import {normal,sub} from './mesh.js'

const ivory=0xf5eed9,shade=0xd5cdb9,glass=0x776752,inside=0x915e40,
 steel=0xc5c4ba,chrome=0xe9e5db,rubber=0x24201d,soot=0x3c3832,white=0xfeefd8
const body=[
 [-1.934,.455,.206,.398,.281,.373,.312],
 [-1.865,.594,.244,.528,.322,.463,.391],
 [-1.685,.786,.271,.712,.353,.631,.467],
 [-1.426,.991,.337,.885,.431,.743,.516],
 [-1.287,1.128,.317,.917,.472,.833,.536],
 [-1.202,1.193,.394,.966,.493,.877,.548],
 [-1.068,1.278,.407,1.022,.524,.913,.569],
 [-1.018,1.301,.411,1.112,.538,.943,.576],
 [-.879,1.374,.364,1.203,.545,.956,.594],
 [-.699,1.431,.372,1.284,.551,.965,.609],
 [-.426,1.484,.405,1.352,.557,.976,.625],
 [-.249,1.498,.416,1.376,.563,.983,.632],
 [-.181,1.501,.427,1.385,.565,.984,.635],
 [.126,1.492,.427,1.387,.569,.989,.64],
 [.388,1.458,.435,1.362,.565,.993,.639],
 [.475,1.413,.409,1.326,.564,.991,.637],
 [.537,1.374,.509,1.266,.562,.991,.635],
 [.664,1.175,.535,1.087,.581,.989,.626],
 [.722,1.066,.511,1.014,.584,.988,.616],
 [.783,1.04,.434,.991,.541,.909,.57],
 [1.092,1.002,.342,.957,.397,.823,.489],
 [1.429,.929,.313,.87,.367,.754,.459],
 [1.624,.81,.277,.734,.333,.593,.448],
 [1.798,.629,.263,.533,.298,.44,.417],
 [1.898,.448,.202,.391,.257,.351,.305]
]
const sideGlass=(i,j)=>j===4&&(i>=6&&i<11||i>=12&&i<17)
const windows=(i,j)=>sideGlass(i,j)||j<=1&&(i>=4&&i<8||i>=15&&i<18)
// The same seam vertices feed the enamel, stainless trim and glass.
// Each patch is lit with the normal of its neighbours so the narrowing
// front and rear cowls have a continuous highlight around their curve.
function skin(q,s,rows,finish){
 const b=q.b,I=rows.length-1,J=rows[0].length-1
 const P=rows.map(r=>r.map(v=>q.p(v[0],v[1],s*v[2])))
 const N=P.map((r,i)=>r.map((p,j)=>{
  const dx=sub(P[Math.min(I,i+1)][j],P[Math.max(0,i-1)][j])
  const dy=sub(r[Math.min(J,j+1)],r[Math.max(0,j-1)])
  return s>0?normal(dy,dx):normal(dx,dy)
 }))
 b.space(4*I*J,6*I*J)
 for(let i=0;i<I;i++)for(let j=0;j<J;j++){
  const [c,m]=finish(i,j)
  const a=b.vi
  for(let k of [0,1,2,3]){
   const u=k>=2?i+1:i,v=k===1||k===2?j+1:j
   b.vert(P[u][v],N[u][v],c,m,u/I,v/J)
  }
  if(s>0){b.idx(a,a+1,a+2);b.idx(a,a+2,a+3)}
  else{b.idx(a,a+2,a+1);b.idx(a,a+3,a+2)}
 }
}
function station([x,h,a,b,r,d,w]){
 const y=h-(h-b)*.397
 const C=Math.min(.662,w+.022)
 return [[x,h,0],[x,h-(h-y)*.14,.661*a],[x,y,a],
  [x,.517*b+.483*y,.627*r+.373*a],[x,b,r],[x,d,w],
  [x,Math.max(.338,.236+.605*(d-.236)),C],[x,.311,C-.036],[x,.227,w-.071]]
}
function trim(q,l,s,p){
 const side=(x,y,z)=>[x,y,s*z]
 const run=(i,j,I,J,r,c,m=M.METAL)=>{
  const pt=(a,b)=>side(...p[a][b])
  q.pipe(pt(i,j),pt(I,J),r,c,m,r,l===2?6:4,false)
 }
 for(let i=3;i<20;i++){
  if(l&&(i<6||i>16))run(i,4,i+1,4,.013,shade)
  if(i>=6&&i<17){
   run(i,5,i+1,5,.014,rubber)
   if(!l)continue
   run(i,4,i+1,4,.012,rubber)
   if(i===6||i===12)run(i,4,i,5,.0175,rubber)
   if(i===10||i===16)run(i+1,4,i+1,5,.0175,rubber)
   if(i===14)run(i,4,i,5,.012,steel)
  }
  if(i>=4&&i<8||i>=15&&i<18)run(i,2,i+1,2,.016,rubber)
 }
 for(let i of [4,8,15,18])for(let j=0;j<2;j++)run(i,j,i,j+1,.014,rubber)
 if(!l)return
 // Hinged door outline, bright side spear and a short pull handle.
 for(let i of [12,18])for(let j=5;j<8;j++)run(i,j,i,j+1,.0065,0x7a6d5f)
 const point=i=>{const [x,y,z]=p[i][5];return side(x,y-.057,z+.008)}
 for(let i=4;i<19;i++)q.pipe(point(i),point(i+1),.011,chrome,M.CHROME,.011,5,false)
 q.pipe(side(-.084,.853,.67),side(.052,.856,.676),.013,chrome,M.CHROME,.015,6)
 q.ball(-.088,.851,.651*s,.023,steel,M.CHROME,.02,.039,6)
 q.pipe(side(.536,1.014,.609),side(.503,1.094,.734),.012,steel,M.METAL,.011,6)
 q.ball(.496,1.117,.755*s,.027,chrome,M.CHROME,.056,.079,7)
 for(let i=4;i<19;i++){
  const a=p[i],b=p[i+1]
  if(i>=8&&i<15)continue
  // The rubber at the glass edge has a bright narrow inset.
  if(l===2)q.pipe(side(a[2][0],a[2][1]+.014,a[2][2]),
   side(b[2][0],b[2][1]+.014,b[2][2]),.005,chrome,M.CHROME,.005,4,false)
 }
}
function wheel(q,l,s,x){
 const R=.308,n=l===2?18:l?12:8
 const ring=(z,Z,r,d,c,m)=>q.pipe([x,.311,z*s],[x,.311,Z*s],r,c,m,d,n,false)
 ring(.548,.696,R,R,rubber,M.MATTE)
 ring(.696,.722,R,.279,rubber,M.MATTE)
 ring(.722,.727,.279,.206,0x312c26,M.MATTE)
 ring(.727,.728,.205,.171,shade,M.METAL)
 ring(.728,.709,.171,.135,soot,M.METAL)
 q.ball(x,.311,.703*s,.142,chrome,M.CHROME,.142,.047,l===2?11:7)
 if(l===2){
  ring(.724,.733,.22,.201,steel,M.CHROME)
  for(let i=0;i<8;i++){
   const a=i*pi/4
   q.ball(x+.152*cos(a),.311+.152*sin(a),.718*s,.024,rubber,M.MATTE,.027,.012,5)
  }
 }
}
function fender(q,l,s,x){
 const n=l===2?14:l?9:7,dir=Math.sign(x)
 const rows=[],at=u=>[cos(pi*(1.036-1.072*u)),sin(pi*(1.036-1.072*u))]
 for(let i=0;i<=n;i++){
  const [c,t]=at(i/n),hood=.498+.077*dir*c,brow=dir<0?.279:.338
  // Carry the inner flange past the narrowing hood and tail.
  rows.push([[x+c*(.606+.075*c*dir),.32+(.338+.035*dir*c)*t,.184],
   [x+c*(.623+.081*c*dir),.346+hood*t,.383],
   [x+c*(.589+.069*c*dir),.354+(.49+brow*.14)*t,.549],
   [x+c*(.535+.071*c*dir),.344+(.461+brow*.15)*t,.687],
   [x+c*.445,.319+.441*t,.76],[x+c*.391,.313+.381*t,.782],
   [x+c*.36,.313+.361*t,.774],[x+c*.357,.31+.352*t,.708]])
 }
 skin(q,s,rows,(_,j)=>j===6?[soot,M.MATTE]:[ivory,M.GLAZE])
 wheel(q,l,s,x)
}
function cabin(q,l){
 const upholstery=0xb59c7e
 q.box(0,.274,0,3.172,.119,1.034,soot,M.MATTE)
 q.box(0,.367,0,2.964,.104,.989,0x684737,M.FABRIC,16)
 q.box(.701,.718,0,.153,.418,1.038,0x584e45,M.VINYL)
 q.box(-1.096,.767,0,.293,.444,.888,inside,M.PLANK)
 q.box(-.782,.719,0,.176,.647,.987,upholstery,M.VINYL)
 q.box(-.562,.608,0,.43,.203,1.064,upholstery,M.VINYL,31)
 for(let s of [-1,1]){
  q.beam([-.222,.533,.277*s],[-.322,1.07,.277*s],.111,.449,upholstery,M.VINYL)
  q.box(.032,.479,.28*s,.52,.196,.457,inside,M.FABRIC,31)
  q.box(0,.684,.581*s,1.173,.494,.064,0x927d67,M.PLANK,s>0?2:1)
  if(!l)continue
  q.box(.109,.794,.531*s,.247,.056,.061,inside,M.FABRIC)
  q.pipe([-.304,1.062,.093*s],[-.304,1.062,.461*s],.057,upholstery,M.VINYL,.058,8)
 }
 if(!l)return
 q.box(.654,.955,0,.126,.089,.998,rubber,M.MATTE)
 q.box(.463,1.304,0,.057,.076,.214,soot,M.MATTE)
 q.pole(.472,0,1.33,.115,.013,steel,M.METAL,.011,6)
 const p=t=>[.439+.108*cos(t),.996+.129*cos(t),-.271+.17*sin(t)]
 q.pipe([.64,.783,-.267],[.438,.993,-.271],.021,steel,M.METAL,.026,6)
 for(let j=0;j<12;j++)q.pipe(p(j*pi/6),p((j+1)*pi/6),.013,soot,M.MATTE,.013,6,false)
 for(let j of [0,pi/2,pi])q.pipe([.439,.996,-.271],p(j),.011,chrome,M.METAL,.011,5)
}
function bumpers(q,l,s){
 const x=1.991*s
 const at=(u,h)=>[x-s*.117*u*u,h,.747*u]
 const N=l===2?10:6
 for(let j=0;j<N;j++){
  const u=j*2/N-1,v=(j+1)*2/N-1
  q.pipe(at(u,.37),at(v,.37),.042,chrome,M.CHROME,.042,7,false)
  if(l)q.pipe(at(u*.947,.489),at(v*.947,.489),.017,chrome,M.CHROME,.017,5,false)
 }
 for(let t of [-1,1]){
  const z=t*.434
  q.box(s*1.785,.347,z,.323,.072,.062,soot,M.METAL)
  q.pipe([x-s*.039,.277,z],[x-s*.039,.546,z],.036,chrome,M.CHROME,.027,7)
 }
}
function ends(q,l){
 const front=q.sub(1.897,0,-pi/2),rear=q.sub(-1.933,0,pi/2)
 front.box(0,.322,-.033,.567,.189,.102,ivory,M.GLAZE,47)
 rear.box(0,.327,-.034,.584,.218,.109,ivory,M.GLAZE,47)
 bumpers(q,l,-1)
 bumpers(q,l,1)
 for(let t of [-1,1]){
  const z=.574*t
  const lens=(x,y,r,c,m)=>q.pipe([x,y,z],[x+.042,y+.023,z],r,c,m,r,l===2?14:9)
  q.ball(1.673,.59,z,.137,ivory,M.GLAZE,.145,.143,l===2?10:6)
  lens(1.729,.615,.123,chrome,M.CHROME)
  lens(1.738,.622,.102,0xe4dfc7,M.GLAZE)
  q.ball(1.783,.648,z,.029,white,M.GLAZE,.091,.099,7)
  q.ball(-1.676,.562,z,.11,ivory,M.GLAZE,.114,.083,l===2?10:6)
  q.ball(-1.729,.567,z,.067,0x8e1c15,M.GLAZE,.092,.064,10)
  q.ball(-1.737,.595,z,.068,0xb63122,M.GLAZE,.07,.056,9)
  if(l){
   q.ball(1.267,.871,z,.107,steel,M.CHROME,.042,.041,6)
   q.ball(1.327,.867,z,.066,0xe7993c,M.GLAZE,.035,.041,6)
   q.pipe([-1.652,.218,.183*t],[-1.922,.184,.183*t],.022,steel,M.CHROME,.021,6)
   q.pipe([.767,1.055,.289*t],[.662,1.186,.354*t-.217],.009,soot,M.METAL,.009,5)
  }
 }
 rear.box(0,.569,-.094,.341,.179,.114,0x635949,M.METAL,31)
 rear.front(0,.579,-.028,.299,.133,0xdcdab9,M.MATTE)
 rear.box(0,.699,-.143,.294,.087,.219,ivory,M.GLAZE,61)
 rear.box(0,.711,-.07,.235,.048,.115,shade,M.METAL,61)
 if(!l)return
 for(let i=-12;i<=12;i++){
  const z=i*.026
  q.pipe([-1.473,.986-.92*z*z,z],[-1.342,1.095-.819*z*z,z],.008,0x635949,M.MATTE,.008,4,false)
 }
 const crown=[[.819,1.048,0],[1.093,1.013,0],[1.429,.942,0],[1.636,.813,0],[1.81,.635,0]]
 for(let j=1;j<crown.length;j++)q.pipe(crown[j-1],crown[j],.009,chrome,M.CHROME,.009,5)
 q.ball(1.73,.716,0,.093,chrome,M.CHROME,.054,.026,7)
}
export function oxfordBeetle(f,l,g){
 const q=f.sub(-104.551,-307.49,pi-.0061,.003)
 if(g){
  g.rect(q,0,0,3.822,1.423,.081)
  return
 }
 const panels=body.map(station)
 cabin(q,l)
 for(let s of [-1,1]){
  skin(q,s,panels,(i,j)=>windows(i,j)?[glass,M.GLASS]:[j===7?shade:ivory,M.GLAZE])
  trim(q,l,s,panels)
  for(let x of [-1.204,1.196])fender(q,l,s,x)
  q.box(.013,.279,.673*s,1.537,.077,.188,rubber,M.MATTE)
  q.box(.013,.301,.766*s,1.554,.031,.024,chrome,M.CHROME,31)
  if(!l)continue
  // Give the cabin a fabric headliner, separate from the enamel.
  for(let i=8;i<15;i++)for(let j=0;j<4;j++){
   const pt=(n,m)=>{const [x,y,z]=panels[n][m];return q.p(x,y-.015,z*s*.984)}
   const corners=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]
   if(s<0)corners.reverse()
   q.b.quad(...corners,0xa58e71,M.FABRIC)
  }
 }
 ends(q,l)
}
