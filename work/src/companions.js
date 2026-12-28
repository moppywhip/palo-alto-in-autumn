// The four silhouettes have separate cross sections, leg lengths,
// head proportions and markings. All dimensions are local metres.
import {Frame,Batch,unit} from './mesh.js'
import {M,TAU,pi,cos,sin,abs,min,max,hypot,smooth,mix,tint,blend,rng} from './palette.js'
import {loft,bind} from './person.js'
import {rigs,leadKey} from './canineRig.js'
const fur=M.FUR,ink=0x281e1b,black=0x19191c,white=0xf4ede1,tan=0xb9703d
const coats=[
 // back, underside, ears, throat, eyebrows, socks, collar
 [0xc68545,0xf0c88d,0xb87536,0xf0c98f,0xe4ac61,0xe4b26d,0x157274],
 [0x252728,0x38393a,0x232324,0x3c3a36,0x4a4947,0x383836,0xb73d21],
 [0x27262b,white,0x292429,white,0xc57f42,white,0x367cad],
 [0xbf6b2a,white,0xbd652d,white,0xe49643,white,0x39675a]
]
const pair=[-1,1]
function socket(b,pos,k,k2=k,r=0){
 for(let i=pos;i<b.vi;i++){
  let j=i*5,u=typeof r==='function'?r(b.v[j],b.v[j+1],b.v[j+2]):r
  b.v[j+3]=u>=.99999?k2:k
  b.v[j+4]=u>=.99999?k2:k2+u
 }
}
// Join the transverse sections with continuous normals. A small ripple in
// the outline breaks up the edge where the guard hairs catch the light.
function lengthwise(b,rows,n,pick,origin=[0,0,0],s=1,seam=0){
 const v=b.vi
 b.space(n*rows.length,6*n*rows.length)
 for(let j=0;j<rows.length;j++){
  const [x,y,h,w]=rows[j],a=rows[max(j-1,0)],c=rows[min(j+1,rows.length-1)]
  for(let i=0;i<n;i++){
   const t=TAU*i/n+seam,C=cos(t),S=sin(t),v0=C/h,u=S/w
   const height=y+C*h,depth=S*w
   const dx=-(v0*(c[1]-a[1]+C*(c[2]-a[2]))+u*S*(c[3]-a[3]))/(c[0]-a[0])
   const col=pick(C,S,x,j)
   b.vert([origin[0]+s*x,origin[1]+s*height,origin[2]+s*depth],unit(dx,v0,u),col,fur,0,0,.921+.077*C)
   if(j){
    let k=v+j*n+i,l=v+j*n+(i+1)%n
    b.idx(k-n,l-n,k);b.idx(k,l-n,l)
   }
  }
 }
 const v1=b.vi-n
 for(let i=1;i<n-1;i++){
  b.idx(v,v+i+1,v+i)
  b.idx(v1,v1+i,v1+i+1)
 }
}
function torso(b,l,i,R){
 const g=rigs[i],{H,h,S,y,r,low}=g,[back,bottom,,chest]=coats[i]
 const base=b.vi
 const waisted=i===0?.86:i===1?.8:i===2?.75:.967
 const rows=[
  [H-r*.913,h-.012,r*.248,r*.198],[H-r*.835,h-.014,r*.584,r*.556],
  [H-r*.475,h-.01,r*.828,r*.748],[H,h,r*.908,r*.827],
  [H*.562,h+.021,r*waisted,r*.707],[H*.184,h+.012,r*(waisted+.089),r*.766],
  [S*.328,y-r*.093,r*1.031,r*.854],[S*.716,y-r*.073,r*1.173,r*.949],
  [S,y,r*1.162,r*.933],[S+r*.453,y-.012,r*.964,r*.853],
  [S+r*.787,y+.014,r*.696,r*.644],[S+r*.936,y+.024,r*.289,r*.398],
  [S+r*.969,y+.027,r*.035,r*.131]]
 const paint=(C,S0,x,j)=>{
  const slope=C+.085*S0+.041*sin(29*x)
  let a=smooth(i===2?-.66:-.263,-.816,slope)
  if(i===3)a=smooth(-.312,-.473,slope)
  let color=blend(back,bottom,a)
  if(i>=2&&j>=9)color=chest
  if(i===2&&j===8&&C>.074)color=white
  if(i===2&&j<3&&C<-.281)color=tan
  return tint(color,.967+.047*C+R()*.047)
 }
 lengthwise(b,rows,l===2?28:l?16:10,paint)
 // Directional tufts along the bib, flank fringe and haunches.
 if(l===2)for(let j=1;j<rows.length-1;j++){
  const [x,Y,a,c]=rows[j],throat=x>=S
  for(let strand=0;strand<(i===1?9:48);strand++){
   const t=R()*TAU,C=cos(t),U=sin(t)
   const f=R.b(.019,.063)*(throat?.978:1)*(i===1?.342:low?.637:1)
   if(C>.42&&!throat)continue
   const v=R.b(-.008,.017),col=tint(paint(C,U,x,j),R.b(.929,1.061))
   const p=[x+v,Y+C*a,U*c],u=R.b(.0016,.0059)
   const root=(h,k)=>[p[0]+u*k+f*h*(throat?-.23:-.958),p[1]-U*u*k+f*h*(.101*C-.226-.178*h),p[2]+C*u*k+(.042+.123*h)*f*U]
   const n=unit(.074,C,U)
   const reach=root(.59,-.542),d=root(.59,.542)
   b.quad(root(0,-1),root(0,1),d,reach,col,fur,n)
   b.tri(reach,d,root(1,.213),col,fur,n)
  }
 }
 socket(b,base,1,0,x=>smooth(H*.824,S*.785,x))
}
function legs(b,l,i,R){
 const {front,back,z,size:s}=rigs[i],n=l===2?13:l?9:6
 const [coat,,,,,foot]=coats[i]
 const color=i===0?0xd39656:coat
 const lower=i===2?tan:i===3?0xd89450:tint(color,1.096)
 for(let d of pair)for(let hind of [0,1]){
  const p=hind?back:front,K=(hind?10:4)+(d===1?hind?4:3:0)
  const form=(j,rows,col)=>{
   const [x,y]=p[j],[X,Y]=p[j+1],v=b.vi
   loft(b,rows.map(([u,r,w,t=0])=>[mix(Y,y,u),mix(X,x,u)+t*s,r*s,w*s]),col,fur,n,d*z)
   bind(b,v,K+j,K+j+1,h=>.458*smooth(Y+.042*s,Y-.028*s,h))
  }
  if(hind){
   form(0,[[-.284,.037,.034],[-.091,.062,.05],[.143,.093,.062,-.013],[.444,.128,.063,-.021],[.866,.131,.055,-.018],[1.151,.104,.051],[1.406,.055,.033]],color)
   form(1,[[-.177,.017,.017],[-.028,.027,.022],[.276,.039,.031,-.016],[.547,.047,.042,-.025],[.94,.067,.05,-.02],[1.194,.064,.046]],lower)
   form(2,[[-.145,.023,.018],[.104,.024,.024],[.642,.022,.017],[.93,.025,.022],[1.157,.019,.018]],foot)
  }else{
   form(0,[[-.201,.026,.025],[-.015,.041,.042],[.212,.056,.047],[.635,.093,.065],[1.012,.094,.056],[1.18,.06,.048],[1.345,.021,.015]],color)
   form(1,[[-.089,.02,.021],[.022,.025,.024],[.303,.023,.021],[.668,.031,.032],[.933,.041,.038],[1.12,.038,.032]],i===2||i===3?foot:lower)
  }
  const x=p.at(-1)[0],v=b.vi
  loft(b,[[.003*s,x+.019*s,.045*s,.034*s],[.014*s,x+.022*s,.056*s,.038*s],
   [.032*s,x+.013*s,.051*s,.037*s],[.056*s,x,.033*s,.027*s],[.082*s,x-.004*s,.019*s,.019*s]],foot,fur,n,d*z,.82)
  if(l===2)for(let j=0;j<4;j++){
   let a=(j-1.5)*.0181*s,h=.017*s,t=x+(.064-.006*abs(j-1.5))*s
   b.ball([t,h,d*z+a],.023*s,.015*s,.011*s,tint(foot,.903+R()*.14),fur,7,4)
   b.ball([t+.021*s,.012*s,d*z+a],.004*s,.004*s,.0028*s,ink,M.MATTE,5,3)
  }
  bind(b,v,K+p.length-1)
 }
}
function ruff(b,l,i){
 const {rest,size:s,clip}=rigs[i]
 const [back,,,chest,,,band]=coats[i]
 const [x,y]=rest
 let start=b.vi
 const count=l===2?28:l?18:10
 loft(b,[[-.103,0,.106,.101],[.004,.028,.148,.122],[.059,.052,.135,.111],
  [.106,.081,.119,.092],[.151,.102,.108,.086],[.18,.124,.082,.062]].map(
  ([dy,dx,u,v])=>[y+dy*s,x+dx*s,u*s,v*s]),i<2?back:chest,fur,count)
 socket(b,start,0,2,(X,Y)=>smooth(y-.036*s,y+.109*s,Y))
 start=b.vi
 // Collar follows an ellipse perpendicular to the neck. The lead's
 // snap hook attaches to the exposed D ring high on the back.
 const f=new Frame(b)
 const point=(a,t=0)=>{
  const u=.66*cos(a),r=.144*s
  return [x+.075*s-u*r+t*.748,y+.066*s+.75*cos(a)*r+t*.664,sin(a)*.126*s]
 }
 for(let j=0;j<count;j++){
  const a=TAU*j/count,e=TAU*(j+1)/count
  const p=point(a)
  b.quad(point(a,-.018*s),point(e,-.018*s),point(e,.018*s),point(a,.018*s),band,M.MATTE,unit(-.636*cos(a),.786*cos(a),sin(a)))
  if(l)for(let d of pair)b.tube(point(a,d*.018*s),point(e,d*.018*s),.0034*s,.0034*s,tint(band,1.26),M.MATTE,5,false)
  if(l===2&&j%3===0)b.ball(p,.0027,.0027,.0027,0xd6c491,M.METAL,6,3)
 }
 if(l){
  b.tube([clip[0]-.014,clip[1]-.014,0],clip,.004,.004,0x99928b,M.CHROME,6)
  b.tube(clip,[clip[0]+.013,clip[1]-.014,0],.004,.004,0x968675,M.CHROME,6)
  f.pole(x+.168*s,.013*s,y-.054*s,.03*s,.012*s,0xc3a365,M.METAL)
 }
 bind(b,start,2)
}

function muzzle(b,l,i){
 const [back,belly,ears,throat,brow]=coats[i]
 const {crown,size:s}=rigs[i],v=b.vi,prick=i===3,marked=i>=2
 const P=(x,y,z)=>[crown[0]+s*x,crown[1]+s*y,s*z]
 const orb=(x,y,z,a,h,d,c,m=fur,N=11)=>b.ball(P(x,y,z),s*a,s*h,s*d,c,m,l===2?N:l?8:6,l===2?7:4)
 const bridge=marked?white:blend(back,belly,.279)
 const dome=prick?.107:.102
 const profile=[
  [-.119,.018,.026,.029],[-.093,.019,.072,.077],[-.045,.016,dome,.096],
  [-.003,.021,dome,.098],[.047,.022,.096,.091],[.079,.018,.073,.079],
  [.103,.011,.049,.067],[.133,.014,.039,.056],[.179,.009,.037,.044],
  [.197,.012,.026,.035],[.205,.012,.013,.022]]
 lengthwise(b,profile,l===2?24:l?14:9,(C,S,x,j)=>{
  if(marked&&j>=6)return bridge
  if(marked&&C>.012&&abs(S)<.261&&j>1)return white
  if(C<-.594&&j<7)return throat
  if(i===2&&j>=4&&C<-.089&&C>-.616)return tan
  return x>.107?bridge:tint(back,1.059+.099*C)
 },crown,s)
 orb(.127,-.029,0,.07,.024,.056,ink,M.MATTE)
 orb(.106,-.055,0,.069,.021,.045,throat)
 orb(.211,.021,0,.023,.023,.037,black,M.MATTE,14)
 for(let d of pair){
  orb(.143,-.004,.023*d,.055,.031,.034,bridge)
  orb(.071,.048,d*.064,.023,.019,.018,tint(ears,.508))
  orb(.078,.047,d*.066,.02,.014,.016,0x301e13,M.MATTE,13)
  if(l){
   orb(.087,.049,d*.072,.011,.012,.012,0x130f0f,M.MATTE)
   orb(.096,.054,d*.077,.0025,.0026,.0025,0xfae2c2,M.GLOW,6)
   orb(.061,.073,.05*d,.023,.011,.015,brow)
   orb(.227,.021,.016*d,.008,.005,.009,0x0d0c0c,M.MATTE,7)
  }
  if(l===2){
   for(let j=0;j<7;j++){
    const x=.119+(j%4)*.015,y=-.011+Math.floor(j/4)*.012
    orb(x,y,d*(.056-abs(.146-x)*.143),.0021,.0021,.0022,0x6a5240,M.MATTE,5)
   }
  }
  if(prick){
   const rows=[[-.012,-.031,.039,.043,.074],[.056,-.046,.055,.054,.089],
    [.099,-.051,.047,.052,.107],[.142,-.067,.032,.044,.126],
    [.186,-.073,.019,.024,.146],[.2,-.078,.007,.009,.147]]
   const ear=(rows,c)=>loft(b,rows.map(([y,x,a,w,z])=>[crown[1]+y*s,crown[0]+x*s,a*s,w*s,z*d*s]),c,fur,l===2?14:8)
   ear(rows,ears)
   if(l)ear([[.076,-.002,.015,.029,.096],[.114,-.019,.02,.036,.113],[.16,-.044,.009,.017,.137],[.176,-.053,.005,.003,.14]],0xc28770)
  }else{
   const dz=i===2?.037:0
   const rows=[[-.125+dz,-.018,.011,.007,.109],[-.107+dz,-.024,.042,.017,.119],
    [-.052+dz,-.047,.066,.022,.117],[.007,-.033,.059,.023,.108],[.063,-.031,.054,.031,.092],
    [.097+dz,-.041,.032,.026,.076],[.112+dz,-.054,.009,.014,.079]]
   loft(b,rows.map(([y,x,a,w,z])=>[crown[1]+y*s,crown[0]+x*s,a*s,w*s,z*d*s]),ears,fur,l===2?15:8)
  }
 }
 if(l){
  // A flattened tongue curves from the dark mouth, over the lower lip.
  const lip=[[-.095,.207,.005,.008],[-.091,.206,.009,.017],
   [-.083,.206,.01,.022],[-.069,.204,.009,.024],[-.055,.196,.012,.024],
   [-.049,.177,.028,.023],[-.046,.146,.046,.022],[-.041,.143,.038,.019],[-.038,.14,.018,.015]]
  const drop=i===2?.443:i===3?.701:.953
  const at=y=>-.039+drop*(y+.039)
  loft(b,lip.map(([y,x,a,w],j)=>[crown[1]+s*at(y),crown[0]+s*x,s*a,s*w,.004*s,1-.39*j/8]),0xd97b78,M.MATTE,l===2?14:8)
  if(l===2)b.tube(P(.207,at(-.054),.004),P(.216,at(-.088),.004),.001,.0005,0x9c5553,M.MATTE,5)
 }
 bind(b,v,3)
}
function brush(b,l,i){
 const {tail,mid,size:s}=rigs[i],start=b.vi,stub=i===3
 const [back,bottom]=coats[i],f=i===1?.54:1
 if(!stub){
  lengthwise(b,[[-.421,-.124,.012,.01],[-.39,-.14,.031*f,.019*f],
   [-.333,-.144,.049*f,.031*f],[-.243,-.113,.072*f,.045*f],
   [-.168,-.077,.076*f,.054*f],[-.077,-.036,.067*f,.059*f],
   [-.016,-.009,.061*f,.054*f],[.049,.008,.039,.041]],l?12:7,
   (C,S,x)=>i===2&&x<-.34?white:blend(back,bottom,smooth(.04,-.939,C)),tail,s)
  socket(b,start,18,19,x=>smooth(mid[0]+.116*s,mid[0]-.109*s,x))
 }else{
  b.ball(tail,.067,.061,.055,white,fur,l?12:6,l?7:4)
  bind(b,start,18)
 }
}
function leash(l){
 const b=new Batch(270),n=l?8:5
 // Every section has its own basis. The vertex attribute selects
 // a matrix rather than baking a particular leash length into the mesh.
 for(let j=0;j<20;j++){
  const r=j===0?.009:j===19?.007:.0068,k=b.vi
  b.space(n,n*6)
  for(let i=0;i<n;i++){
   const u=cos(TAU*i/n),v=sin(TAU*i/n)
   b.vert([0,u*r,v*r],[0,u,v],0x694332,M.MATTE,j,j,.95+.05*u)
   if(j){
    const a=k+i,z=k+(i+1)%n
    b.idx(a-n,z-n,a);b.idx(a,z-n,z)
   }
  }
 }
 for(let j of [0,19]){
  const k=b.vi
  b.tube([-.019,0,0],[.016,0,0],.009,.009,j?0xa79d91:ink,j?M.CHROME:M.MATTE,l?8:5)
  if(!j&&l){
   for(let m=0;m<16;m++){
    const P=u=>[.046*cos(u*pi/8)-.049,.029*sin(u*pi/8),.008*sin(u*pi/8)]
    b.tube(P(m),P(m+1),.0062,.0062,0x744330,M.MATTE,6,false)
   }
  }
  bind(b,k,j)
 }
 return b
}
export function companionMesh(id,l){
 if(id===leadKey)return leash(l)
 const b=new Batch(l===2?7200:l?3100:1536),i=id-114,R=rng(id*33)
 torso(b,l,i,R)
 legs(b,l,i,R)
 ruff(b,l,i)
 muzzle(b,l,i)
 brush(b,l,i)
 return b
}
