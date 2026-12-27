// Looking along State Route 82. r is the eastward offset in city
// coordinates. t is measured across the skew bridge on the station side.
// The 3DEP deck returns and both ground shoulders are separate surfaces.
import {M,abs,mix,smooth,min,ceil} from './palette.js'
import {sign} from './atlas.js'
import {segment,Frame} from './mesh.js'
import {ribbon,wall,buildPatch,position,pathLevel} from './pathPaving.js'
import {cream} from './macArthurPaving.js'

const name='El Camino Real'
export const camLo=-158,camHi=182,bank=22.74
const crown=-377.918,slope=-.146
export const camCenter=z=>crown+slope*z-2.024*smooth(80,157,abs(z))
export const roadAxis=Array.from({length:35},(_,i)=>[camCenter(camLo+i*10),camLo+i*10])
const depth=[
 [-158,0],[-145,-.099],[-124,-.502],[-110,-.868],[-88,-1.648],[-72,-2.386],[-44,-3.719],[-25,-4.551],[-8,-5.124],[0,-5.329],[12,-5.523],[22,-5.528],
 [31,-5.415],[46,-5.072],[67,-4.181],[89,-3.017],[110,-1.897],[132,-.992],[147,-.531],[164,-.149],[182,0]
]
export function camHeight(z){
 if(z<=camLo||z>=camHi)return 0
 for(let i=1;i<depth.length;i++){
  const [p,a]=depth[i-1],[q,b]=depth[i]
  if(q>=z)return mix(a,b,(z-p)/(q-p))
 }
}
const skew=.2327
export const north=1.379,south=32.115
export const deckT=(x,z)=>z+skew*(x+382)
export const spanPoint=(r,t)=>{
 const z=(t-skew*(crown+382+r))/(1+slope*skew)
 return [camCenter(z)+r,z]
}
export const overCamino=(x,z)=>x< -350&&x> -417&&deckT(x,z)>=north-.05&&deckT(x,z)<=south+.05
export const camino={
 street:name,
 grade(x,z){return pathLevel(x,z,true)?.y??camHeight(z)}
}
export const inCamino=(x,z)=>z>camLo&&z<camHi&&abs(x-camCenter(z))<bank-.002

const at=(z,d)=>[camCenter(z)+d,z]
const drain=12.564
const med=.715
const joins=[]
const lower={lower:true,cut:true,skin:1}
const pave=(a,b,c,d,h,H,c1,m,opt=lower,k=37)=>ribbon(a,b,c,d,h,H,name,c1,m,k,opt)
function cut(a,b){
 const h=camHeight(a),H=camHeight(b)
 const p=d=>at(a,d),q=d=>at(b,d)
 const mid=z=>.168*smooth(155,129,abs(z))
 const light=0x726f69
 for(let s of [-1,1]){
  const R=r=>p(r*s),S=r=>q(r*s)
  const strip=(r,t,c,m,opt,k,y=0,Y=y)=>pave(R(r),R(t),S(t),S(r),h+y,H+Y,c,m,opt,k)
  const gutterY=z=>.098*smooth(155,124,abs(z))
  const face=(d,l,r)=>joins.push([R(d),S(d),h,H,h+l,H+r])
  strip(med,drain,light,M.ROAD)
  strip(0,med,0xb1aa9b,M.CONCRETE,{...lower,skin:2},41,mid(a),mid(b))
  face(med,mid(a),mid(b))
  strip(med+.192,med+.305,0xefbd48,M.WHITELINE,{},-1,.013)
  strip(11.613,11.782,cream,M.WHITELINE,{},-1,.014)
  strip(drain,drain+.314,0xb6ac9b,M.CONCRETE,{...lower,skin:2},22,gutterY(a),gutterY(b))
  face(drain,gutterY(a),gutterY(b))
  const rim=z=>drain+.314+1.23*smooth(151,99,abs(z))
  const ledge=z=>.11+gutterY(z)
  buildPatch([position(R(drain+.314),h+gutterY(a)),position(R(rim(a)),h+ledge(a)),position(S(rim(b)),H+ledge(b)),position(S(drain+.314),H+gutterY(b))],name,0xa49b88,M.GRAVEL,28,{...lower,skin:0})
  // The earth continues under the deck behind the outer piers.
  for(let j=0;j<4;j++){
   const edge=(z,u)=>{
    let t=u/4,k=mix(rim(z),bank,t)
    return position(at(z,k*s),mix(camHeight(z)+ledge(z),.106,t*(1.188-.188*t)))
   }
   const pts=[edge(a,j),edge(a,j+1),edge(b,j+1),edge(b,j)]
   const t=(a+b)*.5
   const shade=abs(t-16)<13?.55:.842
   buildPatch(pts,name,j===0?0x927950:0x827c49,j===0?M.SOIL:M.GRASS,42,{...lower,skin:0,ao:shade})
  }
 }
}
for(let i=1;i<depth.length;i++){
 const a=depth[i-1][0],b=depth[i][0],n=ceil((b-a)/5.9)
 for(let j=0;j<n;j++)cut(mix(a,b,j/n),mix(a,b,(j+1)/n))
}
for(let s of [-1,1]){
 for(let j=0;j<33;j++){
  const a=-151+9.979*j,b=min(179,a+2.973)
  for(let r of [4.397,7.963])pave(at(a,s*r),at(a,s*(r+.137)),at(b,s*(r+.137)),at(b,s*r),camHeight(a)+.021,camHeight(b)+.021,cream,M.WHITELINE,{},-1)
 }
 // End the cut where the overhead clearance drops below the camera.
 for(let end of [north,south]){
  wall(spanPoint(17.467*s,end),spanPoint((bank+.84)*s,end),.166,-1)
 }
}
function gutter(b,rows,l){
 for(let [a,d,y,h,Y,H] of rows){
  const p=position(a,y-.015),q=position(d,h-.015)
  b.quad(p,q,position(d,H),position(a,Y),0x887e71,M.CONCRETE,null,null,[.54,.54,.94,.94])
 }
}
const piers=[]
for(let d of [-1,0,1]){
 const r=d*13.076
 // All three rows of rectangular piers have clipped openings at the
 // ceiling rather than a solid wall at each side of the roadway.
 const face=segment(null,...spanPoint(r,north+.498),...spanPoint(r,south-.498))
 const n=9,w=face.len/n
 const point=(x,z=0)=>{
  const [X,,Z]=face.p(x,0,z)
  return [X,Z]
 }
 for(let i=0;i<=n;i++){
  const c=w*(i-n*.5)
  wall(point(c-.153),point(c+.153),.331,-1)
 }
 piers.push({face,n,w,d})
 if(d)wall(spanPoint(17.455*d,north-.055),spanPoint(17.455*d,south+.055),.156,-1)
}
function crossing(b,v,l){
 const A=(r,t,y)=>position(spanPoint(r,t),y)
 const cement=0xbeb3a2
 const soffit=-.584
 b.quad(A(-bank,north,soffit),A(bank,north,soffit),A(bank,south,soffit),A(-bank,south,soffit),0xaf9f8b,M.CONCRETE,[0,-1,0],[3001,0,3011.19,7.562],.747)
 for(let {face,n,w,d} of piers){
  const f=new Frame(b,face.x,face.z,face.a)
  f.box(0,-.688,0,face.len+.941,.277,.768,0xb6aa99,M.CONCRETE)
  for(let i=0;i<=n;i++){
   const x=w*(i-n*.5)
   f.box(x,-3.283,0,.827,5.173,.569,cement,M.CONCRETE)
   f.box(x,-5.376,0,.94,.485,.706,0x8a8175,M.CONCRETE)
   f.box(x,-.839,0,.862,.376,.654,0xb0a18c,M.CONCRETE)
   for(let s of [-1,1]){
    if(i===n&&s>0||!i&&s<0)continue
    f.beam([x+.246*s,-1.305,0],[x+.908*s,-.661,0],.247,.562,0xb8ab99,M.CONCRETE)
    if(l===2)f.box(x+.395*s,-2.63,0,.004,2.27,.584,0xbcb09a,M.CONCRETE)
   }
   if(l&&i<n&&d){
    f.box(x+w*.5,-.761,0,.414,.263,.385,0x797569,M.METAL)
    f.box(x+w*.5,-.91,0,.35,.086,.28,0xf0dcae,M.GLOW)
   }
  }
 }
 for(let s of [-1,1]){
  const t=s<0?north+.176:south-.176
  const q=segment(b,...spanPoint(-bank,t),...spanPoint(bank,t))
  q.box(0,-.194,0,q.len+.6,.743,.499,0xbbb09b,M.CONCRETE)
  q.box(0,-.548,0,q.len+.5,.131,.521,0xb0a294,M.CONCRETE)
  const k=q.sub(s*6.697,0,s<0?Math.PI:0)
  k.box(0,-.172,.281,2.177,.659,.077,0x342d26,M.METAL)
  k.front(0,-.172,.326,2.14,.623,0xf3ac19)
  if(l){
   k.front(0,-.172,.329,2.096,.59,0x453524)
   k.front(0,-.172,.332,2.057,.547,0xf3a712)
   for(let [x,t,w,h]of [[-.694,'15',.545,.402],[-.211,'FT',.351,.249],[.351,'6',.321,.414],[.776,'IN',.324,.267]])sign(k,x,-.199,.336,w,h,t,0x241f1c,'Sans',716)
  }
 }
}
export function caminoScene(insert){
 for(let i=0;i<joins.length;i+=24){
  const items=joins.slice(i,i+24)
  const [x,z]=items[items.length>>1][0]
  insert(x,z,gutter,items,39)
 }
 insert(-381.11,16.5,crossing,null,36)
}
