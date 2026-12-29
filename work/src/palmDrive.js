// Palm Drive splits east of the stone gates. Each edge and the
// planted median follow their own bends, then meet University Circle
// a little east of the bridge. z is positive toward the High School.
import {connected,westEnd} from './campusBoundary.js'
import {palmGates} from './palmGates.js'
import {M,cos,sin,atan2,abs,pi,hypot,min,max,mix,ceil,round,rng,tint,smooth} from './palette.js'
import {Frame,T,segment,up} from './mesh.js'
import {wall,buildPatch,ribbon,position,between} from './pathPaving.js'
import {camCenter,north,south,spanPoint} from './caminoCut.js'
import {curve,arc,join,rev,cut,inset,band,paint,curb,zebra,arrow,warning,pavementWord,grate,asphalt,walk,cream,concrete,yellow,paintY} from './macArthurPaving.js'

const tile=0x716f6c,apron=0xbeb5a5,mixBed=0x878046,sideY=.249
export const gateSlope=-.423
const median=16.724
const approach= x=>46.817+gateSlope*(x+470.195)
const deck=(x,v=median)=>v-.2327*(x+382)
const west=[-728,-674,-632,-598,-563,-536,-505,-487,-476,-468,-463].map((x,i)=>{
 // Broaden on the campus side. Match the center paint and the two
 // shared paths at their surveyed joins before the Palo Road crossing.
 const z=approach(x)
 if(connected&&x< -487){
  const f=smooth(-487,westEnd,x)
  const a=z-f*max(-.51,2.093+.01267*(x-westEnd))
  return [x,a-13.768,a-6.634-.763*f,a,a,a+6.824+.403*f,a+13.791]
 }
 return [x,z-13.768,z-6.634,z,z,z+6.824,z+13.791]
})
const split=[
 [-460,28.989,35.148,42.402,42.402,49.89,55.917],
 [-454,25.696,31.994,38.623,38.623,48.44,54.331],
 [-450,22.784,29.57,36.807,37.346,47.425,52.712],
 [-446,20.557,27.151,34.362,36.377,46.029,51.033],
 [-441,17.724,24.448,31.537,34.92,44.575,49.101],
 [-435,15.208,21.454,28.719,32.984,42.678,46.324],
 [-430,12.054,18.807,26.938,31.351,41.063,44.909],
 [-425,8.673,15.891,25.419,29.646,39.479,43.502],
 [-420,6.918,12.34,24.25,26.12,37.968,42.211],
 [-418,6.339,11.41,24.149,24.149,37.346,41.684],
 [-413,7.933,11.896,23.956,23.956,34.712,39.372],
 [-408.4,7.527,12.611,22.921,22.921,31.918,38.293]
]
const bridge=[-405.4,-399.1,-394,-388,-382,-376,-371,-366,-361,-357,-353].map(x=>[x,...[north,8.026,15.701,17.747,25.441,south].map(t=>deck(x,t))])
// Shorten the raised nose at the two stop lines.
for(let i of [0,bridge.length-1]){
 const q=bridge[i]
 q[3]=q[4]=deck(q[0])
}
const throat=[
 [-350.5,-6.665,-1.088,9.177,9.177,16.927,24.751],
 [-347,-7.792,-3.959,7.315,7.315,14.33,24.814],
 [-344,-8.975,-6.77,5.462,5.462,13.137,23.765]
]
export const stations=[...west,...split,...bridge,...throat]
const paved=connected?stations.filter(r=>r[0]>=westEnd):stations
const edge=(k,p=paved)=>p.map(row=>[row[0],row[k]])
const seg=(p,a,z)=>p.filter(([x])=>x>=a&&x<=z)
const centerline=stations.map(([x,n,a,r,t])=>[x,(r+t)*.5])
export const driveAxis=[...centerline,[-339,4.507],[-332,3.354],[-324,2.087],[-316,1.003],[-310,.294],[-303,0]]
export function palmLateral(x,side){
 return 1.616+1.238*smooth(-433,-405,x)*smooth(-322,-359,x)
     +2.426*smooth(-459,-431,x)*smooth(-410,-427,x)
     -.684*smooth(-366,-348,x)*smooth(-322,-343,x)
     -(side<0?.485*smooth(-472,-448,x)*smooth(-428,-441,x):0)
     -.349*smooth(-368,-350,x)*smooth(-331,-342,x)
     -(side>0?.284*smooth(-356,-351,x)*smooth(-333,-343,x):0)
}
export function palmRoutes(data){
 // The base map supplied a synthetic westward continuation as well
 // as the actual curve from OpenStreetMap. Replace both together.
 data.b=data.b.filter(r=>r[0]!==51466)
 data.r=data.r.filter(r=>!(r[0]==='Palm Drive'||r[0]==='University Avenue'&&r[6][0]===-485))
 if(connected){
  // Two canopy centroids from the laser returns fell on the shared
  // path. Keep the mature trees on their respective soil verges.
  for(const p of data.t){
   if(p[0]===-525.25&&p[1]===53.75)p[1]=49.53
   if(p[0]===-531.25&&p[1]===53.25)p[1]=51.56
   if(p[2]!==7||p[0]> -478||p[0]<westEnd)continue
   const x=p[0],s=p[1]<approach(x)?-1:1,k=s<0?2:5
   const i=west.findIndex(q=>q[0]>=x),a=west[i-1],b=west[i]
   const line=mix(a[k],b[k],(x-a[0])/(b[0]-a[0]))
   p[1]=line+s*max(1.18,min(2.056,s*(p[1]-line)))
  }
 }
 const pivot=driveAxis.findIndex(v=>v[0]===-413)
 data.r.push(['Palm Drive',6.34,3.49,3.713,3,0,driveAxis.slice(0,pivot+1).filter(p=>!connected||p[0]>=westEnd).flat()])
 data.r.push(['University Avenue',8.63,1.737,4.376,3,0,driveAxis.slice(pivot).flat()])
}
function plate(p,c=tile,m=M.ROAD,y=asphalt,k=27,skin=1,label='Palm Drive'){
 return buildPatch(p.map(a=>position(a,y)),label,c,m,k,{cut:true,upper:true,skin,palm:true})
}
function rowBand(A,B,...opt){
 for(let i=1;i<A.length;i++)plate([A[i-1],B[i-1],B[i],A[i]],...opt)
}
function deckGrid(){
 // The lawn verges at the gate divide the paths from the pavement.
 // Both gate paths stay centred on the arched openings.
 const N=edge(2),S=edge(5)
 rowBand(N,edge(3));rowBand(edge(4),S)
 for(let i=1;i<paved.length;i++){
  const p=paved[i-1],q=paved[i],x=p[0],X=q[0]
  if(p[3]!==p[4]||q[3]!==q[4]){
   const a=[[x,p[3]],[x,p[4]],[X,q[4]],[X,q[3]]]
   const bridge=x>=-405.5
   plate(a,bridge?0xc3b7a2:0x69783c,bridge?M.CONCRETE:M.GRASS,.26,25,bridge?2:0)
  }
  const points=(k,s,t)=>[[x,p[k]+s],[x,p[k]+t],[X,q[k]+t],[X,q[k]+s]]
  if(x< -463){
   if(connected&&x< -487){
    // The original base has a straight, constant-width cut. Back the
    // taper of each path with soil down to the intact lawn.
    const border=(x,side)=>[x,approach(x)+side*14.5]
    const under=plate([border(x,-1),border(x,1),border(X,1),border(X,-1)],0x86984a,M.GRASS,.102,0,0)
    under.size=5.5
   }
   for(let d of [-1,1]){
    const k=d<0?2:5
    const offsets=row=>{
     const f=connected?smooth(-487,westEnd,row[0]):0
     const lawn=mix(2.925,d<0?4.269:4.391,f),outside=mix(6.786,d<0?7.52:7.665,f)
     return [0,d*lawn,d*outside].map(z=>[row[0],row[k]+z])
    }
    const [a,b,c]=offsets(p),[e,f,g]=offsets(q)
    plate([a,b,f,e],mixBed,M.GRASS,.179,18,0)
    plate([b,c,g,f],0x736d65,M.ROAD,.188,10,2)
    if(connected){
     const cap=[c,g].map(v=>position(v,.188))
     buildPatch([cap[0],cap[1],position(g,.087),position(c,.087)],'Palm Drive',0x706753,M.CONCRETE,-1)
    }
   }
  }else for(let side of [-1,1]){
   const a=side===1?5:2,b=a+side
   const curb=[[x,p[a]],[X,q[a]]],outer=[[x,p[b]],[X,q[b]]]
   const v=[curb[0],outer[0],outer[1],curb[1]]
   if(side===1&&(x>=-353||x>=-420&&x< -408.4))continue
   if(side===-1&&x>=-425&&x< -413)continue
   if(side<0&&x< -425){
    const f=x=>smooth(-427,-451,x)
    const r=[[x,p[a]-f(x)*2.803-.15],[X,q[a]-f(X)*2.803-.15]]
    rowBand(curb,r,0x817441,M.SOIL,.183,19,0)
    rowBand(r,outer,0x847b73,M.ROAD,.188,10,2)
   }else{
    const level=x< -418?.188:sideY
    plate(v,x< -418?0x88847c:apron,x< -418?M.ROAD:M.CONCRETE,level,10,2)
   }
  }
 }
}
deckGrid()

// Side lanes reach the bridge intersections at grade. The tall trees
// stand on the narrow shoulders between ramps and the sunken highway.
function curved(points,n=9){
 let a=[points[0]]
 for(let i=1;i<points.length;i+=3)a=join(a,curve(...points.slice(i-1,i+3),n))
 return a
}
const ne=curved([[-425,15.891],[-418.531,8.397],[-417.11,-.55],[-415.025,-11.93],[-411.392,-30.631],[-406.075,-57.069],[-401.332,-84.395],[-397.52,-107.216],[-390.75,-137.964],[-389.846,-154.727]])
const nw=curved([[-413,11.896],[-417.139,8.662],[-409.47,-3.316],[-407.449,-11.44],[-403.015,-33.799],[-397.694,-57.751],[-393.321,-82.42],[-390.341,-100.335],[-385.012,-126.766],[-384.166,-153.207]])
const slip=seg(edge(5),-353,-344)
const se=curved([slip[0],[-353.411,18.855],[-353.562,23.71],[-353.894,28.613],[-354.746,43.422],[-359.778,64.355],[-363.337,82.684],[-368.921,111.84],[-376.347,138.136],[-381.382,178.946]])
const sw=curved([slip.at(-1),[-345.948,17.427],[-345.976,22.869],[-346.363,28.17],[-347.764,43.951],[-352.543,65.788],[-356.536,84.861],[-361.662,114.11],[-369.416,139.122],[-375.674,179.393]])
const southWest=curved([[-420,37.968],[-420.512,43.969],[-419.712,48.241],[-420.328,55.414],[-422.617,79.995],[-424.492,101.278],[-427.863,127.135],[-429.947,142.646],[-432.386,170.147],[-434.871,181.684]])
const southEast=curved([[-408.4,31.918],[-411.339,37.001],[-412.439,45.289],[-412.889,56.824],[-414.622,79.4],[-416.667,102.446],[-419.482,127.617],[-421.678,146.562],[-424.451,165.181],[-427.664,182.237]])
const returns=[[ne,nw],[se,sw],[southWest,southEast]]
function fan(p,...opt){
 const v=p.map(([x,z])=>new T.Vector2(x,z))
 for(const tri of T.ShapeUtils.triangulateShape(v,[]))plate(tri.map(i=>p[i]),...opt)
}
for(const [i,[a,b]] of returns.entries()){
 const roadEnd=[seg(edge(2),-425,-413),slip,seg(edge(5),-420,-408.4)][i]
 for(let j=1;j<a.length;j++){
  for(let [p,d] of i===1?[[a[j],1]]:[[b[j],-1]]){
   const edge=camCenter(p[1])+d*23.45
   if((p[0]-edge)*d<0)p[0]=edge
  }
 }
 rowBand(a.slice(1),b.slice(1))
 fan([...roadEnd,b[1],a[1]])
}
const railN=seg(edge(1),-405.4,-353),railS=seg(edge(6),-405.4,-353)
function fence(p){
 for(let i=1;i<p.length;i++)wall(p[i-1],p[i],.182,1)
}
for(let p of [railN,railS])fence(p)


function parapet(b,p,l){
 const f=segment(b,...p[0],...p.at(-1)),w=f.len,z=0
 const grey=0x737a7b,lip=0xd6cec0,lower=0xbfb5a4
 const n=round(w/3.128),d=w/n
 f.box(0,.607,z,w,.932,.334,lower,M.CONCRETE)
 f.box(0,.312,z,w,.433,.396,0xaba293,M.CONCRETE)
 f.box(0,1.102,z,w,.115,.374,lip,M.CONCRETE)
 f.box(0,1.181,z,w,.055,.115,grey,M.METAL)
 f.box(0,2.437,z,w,.069,.078,grey,M.METAL)
 for(let i=0;i<=n;i++){
  let x=i*d-w/2
  f.box(x,1.805,z,.062,1.316,.073,grey,M.METAL)
  f.box(x,1.194,z,.161,.146,.181,grey,M.METAL)
  if(!l||i===n)continue
  const q=f.sub(x,0,0)
  q.front(d/2,1.808,0,d,1.239,0x626c6a,M.FENCE,[64,0,64+d*.561,.752])
  q.ring(d/2,1.221,0,d/2-.026,1.204,.033,grey,M.METAL,12)
  if(l===2)for(let j=0;j<4;j++){
   const a=d*(j+.5)/4
   for(let side of [0,pi]){
    const r=q.sub(a,0,side)
    r.arch(0,.516,.168,.428,.426,0xafa696,M.CONCRETE)
    r.ring(0,.73,.177,.214,.214,.041,0xcfc4b4,M.STONE)
    for(let s of [-1,1])r.box(.235*s,.617,.167,.042,.226,.022,0xd6cabb,M.STONE)
   }
  }
 }
}
function paintDeck(b,_,l){
 for(let p of [railN,railS])parapet(b,p,l)
 for(let side of [-1,1]){
  const k=side<0?2:5,m=side<0?3:4
  for(let [a,z]of side<0?[[-728,-425],[-413,-344]]:[[-728,-420],[-408.4,-353]]){
   const e=seg(edge(k),a,z)
   curb(b,e,concrete,.177,([x])=>x> -417?.263:.213)
   if(a> -415||a< -460)paint(b,inset(e,-side*.256),cream,.1)
  }
  for(let p of seg(edge(2),-398,-361)){
   const x=p[0]
   const t=side<0?north:south
   paint(b,[[x,deck(x,t)],[x,deck(x,side<0?8.041:25.428)]],0x9c9081,.021,sideY+.003,M.MATTE)
  }
  for(let p of [seg(edge(m),-454,-418),seg(edge(m),-405.4,-353)]){
   curb(b,p,concrete,.154,.277)
   paint(b,inset(p,.209*side),yellow,.117)
  }
  const line=seg(edge(k),-728,-463)
  const guide=inset(line,-side*3.117)
  for(let i=1;i<guide.length;i++){
   const f=segment(b,...guide[i-1],...guide[i])
   const n=round(f.len/10.17)
   for(let j=0;j<n;j++)f.flat(f.len*((j+.5)/n-.5),paintY,0,2.796,.099,cream,M.WHITELINE)
  }
  paint(b,inset(seg(centerline,connected?westEnd:-728,-454),.113*side),yellow,.115)
  const stripe=seg(edge(k),-405.4,-353)
  for(let i=1;i<stripe.length;i++){
   const a=stripe[i-1][0],c=stripe[i][0],t=median+side*4.743
   const end=mix(a,c,(i%2?1:.01))
   paint(b,[[a,deck(a,t)],[end,deck(end,t)]],cream,.128)
  }
 }
 for(let [a,d] of returns){
  for(let [p,t] of [[a,1],[d,-1]]){
   curb(b,p,concrete,.178,.214)
   paint(b,inset(p,t*(p[4][1]<0?.247:-.247)),cream,.092)
  }
  const middle=a.map((p,i)=>cut(p,d[i],.5))
  for(let i=2;i<middle.length;i+=2)paint(b,[middle[i-1],cut(middle[i-1],middle[i],.605)],cream,.11)
 }
 // Crossings between the campus-side shared path and the loop.
 for(let [A,B,width]of [[[-419.27,9.764],[-411.963,8.795],2.944],[[-418.882,38.12],[-409.137,35.102],3.17],[[-354.296,21.929],[-345.336,21.313],3.083],[[-410.671,12.811],[-410.099,33.271],3.708],[[-342.111,-6.058],[-340.631,11.622],3.633]]){
  const n=round(hypot(A[0]-B[0],A[1]-B[1])/1.126)
  zebra(b,A,B,width,n)
 }
 for(let [x,t,angle] of [[-391.387,13.781,-1.792],[-375.119,19.88,1.34]]){
  const q=new Frame(b,x,deck(x,t),angle)
  arrow(q)
 }
}
export function palmScene(insert){
 palmGates(insert)
 insert(-500,41.19,paintDeck,null,251)
}
