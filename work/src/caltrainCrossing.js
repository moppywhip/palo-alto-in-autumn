// Churchill Avenue. The bicycle strip runs between the two eastbound
// lanes. The northern sidewalk bends toward the Embarcadero bike trail.
import {Frame,up} from './mesh.js'
import {M,pi,mix,abs,min,ceil} from './palette.js'
import {textFit,pic,sign} from './atlas.js'
import {crossbuck,lamps,tag} from './creekRail.js'
import {domes} from './caltrainStation.js'
import {northLimit,southLimit,churchillX,churchillZ,churchillAxis,churchillGrade,churchillWalk,approaches,footways,roadHalf,westApron,eastApron,highEdge} from './caltrainChurchill.js'

const alloy=0xa3a5a1,dark=0x29302f,black=0x1c2122,steel=0x606665
const white=0xe8e5d9,red=0xbb2826,oldYellow=0xeab747
const west=churchillX-highEdge,east=churchillX+highEdge
const point=(x,z,walk=false,y=0)=>[x,churchillGrade(x,walk)+y,z]
function approachesAtGrade(b,l){
 // Smooth crest at the rails. The curb drops away on approach to the
 // crossing and both sidewalks meet the same run of concrete panels.
 const asphalt=0x676764,walk=0xbeb5a7
 for(const [left,right] of [[westApron,west],[east,eastApron]]){
  const a=8
  for(let i=0;i<a;i++){
   const x=mix(left,right,i/a),X=mix(left,right,(i+1)/a)
   const c=churchillAxis(x),C=churchillAxis(X)
   const paint=(lo,hi,col,y=.012)=>b.quad(point(x,c+hi,false,y),point(X,C+hi,false,y),
    point(X,C+lo,false,y),point(x,c+lo,false,y),col,y?M.WHITELINE:M.ROAD,up)
   paint(-roadHalf,roadHalf,asphalt,0)
   paint(-2.522,-2.437,oldYellow);paint(-2.313,-2.222,oldYellow)
   paint(.478,.576,white);paint(1.863,1.977,white)
   if(left===westApron&&i===1)paint(-roadHalf,-2.7,white)
   for(const s of [-1,1]){
    const outer=s<0?northLimit:southLimit
    const kerb=c+s*roadHalf,Kerb=C+s*roadHalf
    const mid=churchillWalk(x,s),Mid=churchillWalk(X,s)
    const lane=(z,Z,k,K,col,y=0)=>b.quad(point(x,z,true,y),point(X,Z,true,y),point(X,K,true,y),point(x,k,true,y),col,M.CONCRETE,up)
    const edge=(z,Z)=>b.quad(point(x,z),point(X,Z),point(X,Z,true),point(x,z,true),0x968e80,M.CONCRETE)
    const seam=(z,Z)=>lane(z+.008,Z+.008,z-.008,Z-.008,0x88837a,.004)
    lane(s>0?outer:kerb,s>0?outer:Kerb,s>0?kerb:outer,s>0?Kerb:outer,walk)
    edge(kerb,Kerb)
    b.quad([x,.07,outer],[X,.07,outer],point(X,outer,true),point(x,outer,true),0x867e70,M.CONCRETE)
    if(l){
     seam(kerb+.181*s,Kerb+.181*s)
     seam(mid-1.322*s,Mid-1.322*s)
     if(i%2===0)b.quad(point(x,mid+1.31,true,.004),point(x+.014,mid+1.31,true,.004),
      point(x+.014,mid-1.31,true,.004),point(x,mid-1.31,true,.004),0x918d82,M.CONCRETE,up)
    }
   }
  }
 }
 // Carry the existing Alma transverse bars over the east approach.
 const span=3.24,step=(10.8-.889)/12
 for(let i=0;i<13;i++){
  const z=churchillZ+(i-6)*step,h=.224*step
  for(let k=0;k<5;k++){
   const x=-186.66+k*span/5,X=x+span/5
   b.quad(point(x,z+h,false,.026),point(X,z+h,false,.026),point(X,z-h,false,.026),
    point(x,z-h,false,.026),white,M.WHITELINE,up)
  }
 }
 // West and east limit lines, bicycle stencil beneath the control arm.
 for(const [x,v,V] of [[-204.049,-2.14,roadHalf],[-188.001,-roadHalf,-2.54]]){
  const X=x+.348,z=churchillAxis(x)
  b.quad(point(x,z+V,false,.018),point(X,z+V,false,.018),point(X,z+v,false,.018),point(x,z+v,false,.018),white,M.WHITELINE,up)
 }
}
function concretePanels(b,track){
 // A narrow flangeway on either side of each rail, with one long
 // continuous inter-track run between the two inner flanges.
 const rows=13
 const at=z=>{
  const x=track(z,1,true),X=track(z,-1,true)
  return [west,x-.807,x-.614,x+.614,x+.808,X-.808,X-.614,X+.614,X+.807,east]
 }
 for(let i=0;i<rows;i++){
  const z=mix(northLimit,southLimit,i/rows)+.006,Z=mix(northLimit,southLimit,(i+1)/rows)-.006
  const a=at(z),c=at(Z)
  for(let j=0;j<10;j+=2){
   const col=j===4?0x777671:(i+j)%3===1?0x96938b:0x9c9a91
   b.quad([c[j],.302,Z],[c[j+1],.302,Z],[a[j+1],.302,z],[a[j],.302,z],col,M.CONCRETE,up)
  }
 }
}
function paintRoad(f,l){
 // Approach stripes taper onto the west pavement. Leave the right
 // turn pocket and the central bicycle lane unobstructed.
 const ax=x=>churchillZ-.126-2.252*Math.min(1,(x+251)/44.6)
 for(const s of [-1,1]){
  const edge=x=>ax(x)+.104*s
  for(let j=0;j<5;j++){
   const x=mix(-251,westApron,j/5),X=mix(-251,westApron,(j+1)/5)
   f.b.quad([x,.021,edge(x)+.048],[X,.021,edge(X)+.048],[X,.021,edge(X)-.048],[x,.021,edge(x)-.048],oldYellow,M.WHITELINE,up)
  }
 }
 const first=-249.2
 for(let [v,V] of [[.526,2.52],[1.921,3.85]]){
  const z=churchillZ+v,Z=churchillZ+V
  f.b.quad([first,.022,Z+.056],[westApron,.022,z+.056],[westApron,.022,z-.056],[first,.022,Z-.056],white,M.WHITELINE,up)
 }
 // Gaps beside the flangeways keep the steel faces and gauge visible.
 for(let u of [-3.535,-1.998,0,2.002,3.541]){
  const w=abs(u)>3?.989:!u?2.227:1.118
  for(let t of [-2.483,-2.271,.525,1.923]){
   f.flat(churchillX+u,.312,churchillZ+t,w,.097,t<0?oldYellow:white,M.WHITELINE)
  }
 }
 if(!l)return
 const q=f.sub(-220.73,1403.652,pi/2)
 for(const d of [-1,1]){
  q.beam([-.941*d,.023,-1.929],[.941*d,.023,1.929],.134,.007,white,M.WHITELINE)
  q.flat(1.066*d,.027,0,.107,.828,white,M.WHITELINE)
  q.flat(1.269*d,.027,-.376,.378,.085,white,M.WHITELINE)
  q.flat(1.269*d,.027,.038,.378,.085,white,M.WHITELINE)
  q.flat(1.459*d,.027,-.183,.077,.398,white,M.WHITELINE)
  q.beam([1.204*d,.028,.046],[1.472*d,.028,.414],.079,.006,white,M.WHITELINE)
 }
 for(let d of [-1,1])q.flat(0,.023,d*2.362,2.906,.296,white,M.WHITELINE)
 const stencil=word=>pic('churchill-'+word,225,80,(c,w,h)=>textFit(c,word,w/2,h/2,w-4,h-6,'Narrow',750,'#f0eddc',4))
 const near=f.sub(-239.81,1404.816,pi*.494)
 near.flat(0,.027,1.918,2.453,1.266,0xffffff,M.SIGN,stencil('KEEP'))
 near.flat(0,.027,-1.843,2.689,1.266,0xffffff,M.SIGN,stencil('CLEAR'))
 // Combined through/left and dedicated right turn arrows.
 for(const d of [-1,1]){
  const a=f.sub(-229.141,d<0?1404.121:1407.942,pi*.487)
  a.flat(0,.028,.57,.165,1.646,white,M.WHITELINE)
  a.flat(d*.39,.028,-.225,.818,.17,white,M.WHITELINE)
  const head=(u,v,t)=>{
   a.b.tri(a.p(u-.389*t,.028,v-.328),a.p(u+.317*t,.028,v),a.p(u-.389*t,.028,v+.328),white,M.WHITELINE,up)
  }
  head(.841*d,-.225,d)
  if(d<0){
   a.flat(0,.029,-.558,.167,.721,white,M.WHITELINE)
   a.b.tri(a.p(-.273,.029,-.896),a.p(.273,.029,-.896),a.p(0,.029,-1.672),white,M.WHITELINE,up)
  }
 }
}
function motor(f,l,d,pedestrian=false){
 const h=churchillGrade(f.x,true)
 f.box(0,(h+.31)/2,0,.529,h+.31,.563,0x9c9a90,M.CONCRETE)
 f.pole(0,0,h+.226,pedestrian?2.018:4.024,.096,alloy,M.METAL,.079,11)
 f.box(0,1.031,0,.389,.891,.419,alloy,M.METAL)
 f.box(-d*.222,1.071,0,.091,.646,.446,steel,M.METAL)
 f.pipe([0,1.364,0],[.343*d,1.364,0],.113,black,M.METAL,.092,10)
 if(!l)return
 for(let s of [-1,1]){
  f.box(.191*s,1.027,0,.018,.725,.329,0x949791,M.METAL)
  f.box(.223*s,1.192,.116,.058,.089,.045,black,M.METAL)
  for(let j=0;j<3;j++)f.box(.213*s,.786+.057*j,0,.033,.022,.213,steel,M.METAL)
  f.pole(.201*s,.193,h+.303,.064,.027,steel,M.METAL,.026,6)
  f.pole(.201*s,-.193,h+.303,.064,.027,steel,M.METAL,.026,6)
 }
 f.pole(0,0,1.493,.056,.106,steel,M.METAL)
 const face=f.sub(0,0,-d*pi/2)
 face.box(0,1.749,.136,.342,.239,.048,0x144269,M.METAL)
 sign(face,0,1.781,.165,.308,.073,'CALTRAIN',white,'Narrow',740,1)
 if(l===2)sign(face,0,1.699,.165,.29,.054,'CHURCHILL',white,'Narrow',630,1)
}
function arm(f,d,side,length,l,pedestrian=false){
 // Pivots are perpendicular to each barrier. The mast sits clear of the
 // contact wire, so the south crossing can lift the full length straight up.
 const b=f.b,q=f.sub(.294*side,0,pi/2*d)
 const first=b.vi,w=length/(pedestrian?7:length>5?19:9)
 const thick=pedestrian?.115:.164
 q.box(-.286,1.364,0,.836,.197,.107,steel,M.METAL)
 q.box(-.58,1.364,0,.422,.289,.119,steel,M.METAL)
 for(let i=0;i<Math.round(length/w);i++){
  q.box((i+.5)*w,1.364,0,w,thick,.086,i%2?white:red,M.METAL,3|16|32)
 }
 q.pipe([0,1.364,-.079],[0,1.364,.079],.106,steel,M.METAL,.106,10)
 q.box(length,1.364,0,.024,thick,.084,red,M.METAL)
 tag(b,first,d*f.z,-4096)
 const ns=pedestrian?[.941]:[.29,.596,.973]
 for(let i=0;i<ns.length;i++){
  const x=length*ns[i],j=b.vi
  q.box(x,1.481,0,.136,.069,.075,black,M.METAL)
  q.pole(x,0,1.516,.116,.053,0xff3d26,M.GLOW,.049,l===2?11:7)
  tag(b,j,d*f.z,i%2?-4112:-4096)
 }
}
function roadSignal(b,[x,z,d,len],l){
 const f=new Frame(b,x,z),face=f.sub(0,0,-pi/2*d)
 motor(f,l,d)
 arm(f,d,d,len,l)
 lamps(face,l)
 if(l)crossbuck(face)
 f.pole(0,0,4.344,.209,.129,steel,M.METAL,.149,12)
 f.pole(0,0,4.554,.055,.182,alloy,M.METAL,.139,12)
 if(d>0)return
 // The extra eastbound flashers are cantilevered above the through lane.
 const p=new Frame(b,-201.712,1410.274,-pi/2)
 p.box(0,.314,0,.48,.528,.481,0xb6b1a6,M.CONCRETE)
 p.pole(0,0,.42,6.336,.145,alloy,M.METAL,.121,12)
 for(const y of [5.729,6.323]){
  p.pipe([0,y,0],[6.993,y,0],.059,alloy,M.METAL,.049,9)
  p.box(0,y,0,.382,.179,.373,steel,M.METAL)
 }
 for(let i=0;i<10;i++){
  const h=i%2?5.729:6.323
  p.pipe([i*.697,h,0],[(i+1)*.697,12.052-h,0],.027,steel,M.METAL,.027,6)
 }
 p.pole(6.366,0,5.109,1.253,.059,steel,M.METAL,.059,8)
 lamps(p.sub(6.366,0,pi,2.827),l)
 if(l===2){
  p.pole(0,0,6.765,.215,.078,black,M.METAL,.079,11)
  p.pole(0,0,6.994,.097,.098,0x574a40,M.METAL,.072,11)
 }
}
function pedestrianGate(b,{x,z,d,s},l){
 const f=new Frame(b,x,z+1.247*s)
 motor(f,l,d,true)
 arm(f,-s,d,2.087,l,true)
 const lampsAt=f.sub(0,0,-d*pi/2)
 lampsAt.box(0,2.202,.118,.493,.412,.09,black,M.METAL)
 for(let v of [-1,1]){
  const j=b.vi
  lampsAt.disk(.119*v,2.211,.167,.089,.089,0xff3917,M.GLOW,10)
  tag(b,j,v,-4160)
 }
 if(l){
  lampsAt.box(0,1.955,.186,.553,.038,.249,steel,M.METAL)
  lampsAt.box(0,2.428,.207,.521,.043,.259,black,M.METAL)
 }
 const X=churchillX+4.267*d,Z=churchillWalk(X,s)
 for(const e of [1.473,-1.553]){
  const u=z+e*s,v=Z+e*s
  for(let h of [.184,.961,1.093]){
   const a=point(x,u,true,h),c=point(X,v,true,h)
   new Frame(b).pipe(a,c,.031,dark,M.METAL,.031,7)
  }
  const n=l===2?ceil(abs(x-X)/.137):3
  for(let j=0;j<=n;j++){
   const t=j/n,y=mix(churchillGrade(x,true),.307,t)
   const x0=mix(x,X,t),v0=mix(u,v,t)
   new Frame(b).pole(x0,v0,y+.06,1.061,j===0||j===n?.048:.018,dark,M.METAL,undefined,6)
  }
 }
 // Adjacent single-direction emergency gate, recessed from the swept arm.
 const swing=new Frame(b,x,z-1.326*s,-d*pi/2,churchillGrade(x,true))
 for(let u of [-.393,.393])swing.pole(u,0,0,1.22,.034,alloy,M.METAL,.034,7)
 for(let y of [.16,1.036])swing.box(0,y,0,.742,.052,.049,alloy,M.METAL)
 if(l){
  for(let j=-2;j<=2;j++)swing.pole(j*.129,0,.16,.894,.013,steel,M.METAL,.013,6)
  swing.box(0,.793,.034,.548,.204,.062,red,M.METAL)
  sign(swing,0,.794,.068,.507,.105,'EXIT ONLY',white,'Narrow',720,1)
 }
 const u=x+.546*d,v=churchillWalk(u,s)+s*.08
 // Yellow truncated domes stop short of each hinged edge.
 const a=u-.25,c=u+.25,uv=domes()
 for(let i=0;i<3;i++){
  const lo=v-1.101+i*.734,hi=lo+.734
  b.quad(point(a,lo,true,.013),point(a,hi,true,.013),
   point(c,hi,true,.013),point(c,lo,true,.013),0xffffff,M.SIGN,up,uv)
 }
}
export function churchillCrossing(b,track,l){
 concretePanels(b,track)
 approachesAtGrade(b,l)
 const f=new Frame(b)
 paintRoad(f,l)
 for(const row of approaches)roadSignal(b,row,l)
 for(const q of footways)pedestrianGate(b,q,l)
}
