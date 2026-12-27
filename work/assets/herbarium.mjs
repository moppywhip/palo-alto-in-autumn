// Original procedural leaf silhouettes and surface maps for the street
// inventory. UV origin at the petiole for use in both the 3D crowns and
// curled street litter. R/G in the second map are tangent normal components,
// B is the transmission term. Rebuild with node assets/herbarium.mjs.
import {writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
const {createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
const {max,min,sqrt,cos,sin,abs,PI,round,floor,pow,hypot,exp,atan2}=Math
const N=512
let seed=0
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)*2.32830643654e-10
const between=(a,b)=>a+(b-a)*rnd()
const mix=(a,b,t)=>a+t*(b-a)
const sat=t=>min(1,max(0,t))
const blend=(a,b,t)=>a.map((v,j)=>mix(v,b[j],t))
const plus=(p,q)=>[p[0]+q[0],p[1]+q[1]]
const polar=(a,r)=>[sin(a)*r,cos(a)*r]
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]]
const lerp=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)]
const normal=(p,q,w)=>{
 const [x,y]=sub(p,q),r=w/max(.00001,hypot(x,y))
 return [y*r,-x*r]
}
const layer=()=>{const c=createCanvas(N,N),g=c.getContext('2d');g.translate(0,N);g.scale(N,-N)
 g.lineCap='round';g.lineJoin='round';return g}
let shape,vascular,creases,residue
function path(ctx,points,width,grayscale=255){
 const c='rgb('+[grayscale,grayscale,grayscale].map(round).join(',')+')'
 ctx.beginPath();ctx.moveTo(...points[0])
 for(let k=1;k<points.length;k++)ctx.lineTo(...points[k])
 if(width>0){ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke()}
 else{ctx.closePath();ctx.fillStyle=c;ctx.fill()}
}
function rim(points,teeth=0){
 let edge=[]
 for(let i=0;i<points.length;i++){
  let a=points[i],b=points[(i+1)%points.length],len=hypot(...sub(b,a))
  let n=max(1,round(len/.009))
  for(let j=0;j<n;j++){
   let p=lerp(a,b,j/n)
   let off=between(-.00144,.00176)+(j%2?teeth*between(.56,1):0)
   edge.push(plus(p,normal(a,b,off)))
  }
 }
 path(shape,edge,0)
 path(residue,[...edge,edge[0]],.006,138)
}
function vein(a,b,width=1,lum=227,bend=.015,order=1){
 const v=normal(a,b,bend),steps=8
 let pts=[]
 for(let i=0;i<=steps;i++){
  let t=i/steps
  pts.push(plus(lerp(a,b,t),v.map(n=>n*(4*t*(1-t)+.012*sin(t*11+rnd())))))
 }
 for(let i=0;i<steps;i++){
  let w=width*(1-.747*i/steps)/N
  path(vascular,[pts[i],pts[i+1]],w,lum)
 }
 if(width>1.18)path(creases,pts,width*2.954/N,lum*.743)
 if(!order)return
 const axis=atan2(b[0]-a[0],b[1]-a[1]),length=hypot(...sub(b,a))
 for(let i=1;i<steps;i++){
  let d=axis+(i%2?-1:1)*between(.54,1.13)
  let end=plus(pts[i],polar(d,length*between(.152,.386)*(1-.387*i/steps)))
  vein(pts[i],end,width*.474,lum*.746,between(-.011,.011),order-1)
 }
}
const root=[.5,.016]
function stem(b,w=6,off=.017){
 const curve=Array.from({length:13},(_,i)=>plus(lerp(root,b,i/12),[off*sin(PI*i/12),0]))
 path(shape,curve,w/N)
 path(creases,curve,w/N,184)
 path(vascular,curve,(w-2.1)/N,251)
 path(shape,[root,curve[1]],(w+2.5)/N)
}
function gingko(v){
 const p=[.51+between(-.034,.018),.291+v*.012],twist=between(-.07,.06)
 const half=between(1.128,1.345)
 const notch=[.22,.051,.31][v]
 let fan=[p],prev
 let radius=a=>{
  let d=1-.48*pow(abs(a)/half,2.392)
  let r=.653*d-notch*exp(-abs(a-.025)*31)
  return r+.015*sin(13*a+v*2)+.009*cos(a*47)+.007*sin(74*a+v)+.002*sin(a*139)
 }
 const tip=(a,t=1)=>{
  const L=t*radius(a)
  return [p[0]+L*.976*sin(a+twist),p[1]+L*cos(a*.943+twist)]
 }
 for(let i=0;i<=280;i++){
  let a=half*(-1+i/140)
  fan.push(tip(a))
 }
 rim(fan);stem(p,5.418,-.018)
 // Each vein forks, with no central midrib.
 const branch=(last,l,r,d)=>{
  let a=(l+r)*.5,k=[.112,.243,.387,.566,.792,.99][d]
  let next=tip(a,min(1,k+between(-.041,.037)))
  if(next[1]<=last[1]-.01)next=tip(a,1)
  vein(last,next,1.32-.102*d,235-17*d,.005,0)
  if(d<5){
   branch(next,l,a,d+1);branch(next,a,r,d+1)
  }
 }
 for(let j=0;j<6;j++)branch(p,mix(-half,half,j/6),mix(-half,half,(j+1)/6),0)
 for(let i=-12;i<=12;i++)if(i%3)path(creases,[p,tip(i*half/13)],.009,between(78,127))
 return p
}
function star(v){
 const p=[between(.464,.536),between(.357,.39)]
 const long=v===0,thin=v===2,points=[]
 const tips=[[-.379,-.187],[-.456,.274],[.012,.572],[.445,.286],[.374,-.201]]
 for(let j=0;j<tips.length;j++){
  let tip=tips[j]
  if(j===0||j===4)tip[0]*=long?1.079:.931
  let end=plus(p,[tip[0]*.948+between(-.027,.015),tip[1]+between(-.043,.019)])
  let start=plus(p,[[-.04,-.048],[-.217,.077],[-.111,.273],[.119,.286],[.214,.062]][j])
  let out=plus(p,[[-.217,.077],[-.111,.273],[.119,.286],[.214,.062],[.036,-.046]][j])
  let ridge=lerp(p,end,.47)
  vein(p,end,4.217,247,between(-.009,.014),2)
  points.push(start)
  for(let s of [1,-1]){
   const from=s===1?start:out
   let bez=lerp(from,end,.514)
   let q=lerp(ridge,bez,thin?.763:1.113)
   for(let f=1;f<=22;f++){
    let u=s===1?f/22:1-f/22
    let k=lerp(lerp(from,q,u),lerp(q,end,u),u)
    k=plus(k,normal(p,end,-s*(.022+.012*sin(u*18))*sin(u*PI)))
    if(s===1||f<22)points.push(k)
    if(f%5===0)vein(lerp(p,end,u*.932),k,1.39,191,between(-.014,.014))
   }
  }
 }
 points.push(plus(p,[.036,-.046]))
 rim(points,.006)
 stem(p,5.82,.029*sin(v*6+1.3))
 return p
}

function elliptic(p,end,w,bend=0,teeth=0,style='oval'){
 let spine=[],outline=[],sides=[[],[]]
 let dis=normal(p,end,1)
 const many=90
 const at=(t,s)=>{
  let z=sin(t*PI),arc=bend*z+(style==='lance'?.091:0)*sin(t*PI*2)
  let k=style==='oak'?.849+.029*cos(t*PI*15+1.6*s)+.078*t:1
  let profile=w*pow(max(0,z),style==='leaflet'?.693:style==='lance'?.88:style==='oak'?.657:.737)
  if(style==='oak')profile*=1+.027*sin(t*PI*21)+.038*abs(sin(7*t*PI))
  if(style==='waxy')profile*=.761+.458*t
  if(style==='oval')profile*=1-.36*t
  if(style==='lance')profile*=1.387-.629*t
  let r=s*k*profile*(.991+.013*cos(t*34)+.017*sin(t*27+s*2))
  return plus(lerp(p,end,t),dis.map(v=>v*(arc+r)))
 }
 for(let j=0;j<=many;j++){
  spine.push(at(j/many,0));sides[0].push(at(j/many,1));sides[1].push(at(j/many,-1))
 }
 outline.push(...sides[0],...sides[1].reverse());rim(outline,teeth)
 const fine=style==='leaflet'
 for(let j=0;j<many;j++){
  let k=(fine?2.82:4.8)*(1-.756*j/many)
  path(vascular,[spine[j],spine[j+1]],k/N,247)
 }
 path(creases,spine,(fine?5.51:9.5)/N,161)
 const n=style==='lance'?19:fine?8:10
 for(let s of [-1,1]){
  for(let i=0;i<n;i++){
   let t=(i+.66+rnd()*.38)/(n+.642)
   let u=t+min(.137,.457*(1-t))*between(.76,1.191)
   const q=at(u,s*.962)
   const v=at(t,0)
   vein(v,q,fine?1.056:style==='lance'?1.347:1.857,189,s*between(.009,.027)*(fine?.295:1),fine?1:2)
   if(i>0)vein(at(t,s*.767),q,.919,144,.004,0)
  }
  if(style==='oval')for(let k=0;k<5;k++)vein(at(.1+k*.12,s*(sin(k*.5)*.76)),at(.22+k*.12,s*(sin((k+1)*.5)*.76)),2.67,203,.011,1)
 }
}
function simple(style,v){
 let p=[between(.454,.529),style==='waxy'?.139:.198]
 let end=[between(.416,.597),.967]
 let width=style==='lance'?.318:style==='oak'?.494:style==='waxy'?.426:.488
 elliptic(p,end,width*between(.909,1.024),between(-.053,.041),style==='oak'?.0016:0,style)
 stem(p,style==='waxy'?7.2:4.61,-.016)
 return p
}
function pinnate(v){
 let e=[between(.46,.541),.754]
 stem(e,4.315,0)
 let n=v===0?5:6
 for(let j=0;j<n;j++){
  let k=.17+.768*(j/(n-1))
  for(let s of [-1,1]){
   let mid=lerp(root,e,k+between(-.013,.015))
   let len=(.891+.109*sin(k*PI))*(.46-.19*k*k)*between(.924,1.011)
   let dest=plus(mid,[s*len,between(.109,.133)+.063*k])
   if(j===n-1)dest=[mid[0]+s*.188,.96+rnd()*.025]
   let base=lerp(mid,dest,.064)
   path(shape,[mid,base],2.89/N)
   elliptic(base,dest,between(.036,.054),s*between(.012,.026),0,'leaflet')
  }
 }
 return [.5,.276]
}

function lobed(v){
 const p=[between(.481,.519),.15],end=[between(.449,.55),.971]
 let pts=[]
 for(let s of [-1,1]){
  let L=[]
  const rise=between(-.027,.028)
  const dx=between(.908,1.075)
  const offset=[0,.036,-.026][v]
  for(let [h,w,y] of [[.031,.257,.139],[.193,.393,.201],[.391,.419,.244],[.576,.332,.223],[.731,.161,.193]]){
   let k=lerp(p,end,h)
   let q=plus(k,[s*w*dx*between(.899,1.039),y*between(.919,1.104)+rise])
   let l=lerp(k,q,.466+offset)
   if(L.length){
    let last=L.at(-1)
    let inside=plus(k,[s*(.119+sin(PI*h)*.04+offset),.04+rise])
    for(let j=1;j<6;j++){
     let f=j/6
     L.push(lerp(lerp(last,inside,f),lerp(inside,l,f),f))
    }
   }else L.push(lerp(k,l,.269))
   let keys=[[.489,.116],[.745,.179],[.891,.155],[.784,.334],[.851,.518],[1,1],[.728,.804],[.797,.961],[.549,.837],[.338,.823]]
   if(h>.6)keys=[[.69,.131],[1,.56],[.659,.513],[.61,.781],[.23,.773]]
   let a=0
   for(let [u,t] of keys){
    let z=[mix(k[0],q[0],u)+between(-.007,.007),mix(k[1],q[1],t)+between(-.012,.014)]
    L.push(z)
    if(h<.61&&(a===2||a===7))vein(lerp(k,q,.341),z,1.453,174,between(-.008,.012),1)
    a++
   }
   vein(k,q,3.121,242,-s*.017,2)
  }
  if(s===1)pts.push(end,...L.reverse())
  else pts.unshift(...L)
 }
 rim(pts,.0027)
 vein(p,end,5.4,247,-.006,1);stem(p,5.494,.016)
 return p
}
function shoot(v){
 let p=[.411,.129],e=[.554,.945]
 const stemAt=t=>plus(lerp(root,e,t),[-.066*sin(t*PI),0])
 path(shape,Array.from({length:24},(_,i)=>stemAt(i/23)),7.355/N)
 for(let i=0;i<50;i++){
  let t=.129+.808*i/50,s=i%2?1:-1
  let a=stemAt(t),b=plus(a,[s*between(.21,.417)*(.79+.16*sin(t*PI*2)),between(.062,.108)])
  let w=normal(a,b,.016)
  rim([a,plus(lerp(a,b,.424),w),plus(lerp(a,b,.856),w),b,sub(lerp(a,b,.618),w),a])
  vein(a,b,1.311,218,.004,0)
 }
 return p
}
function noise(){
 const K=512
 let table=Float32Array.from({length:K*K},()=>rnd()-.5)
 return (u,v)=>{
  let x=floor(u),y=floor(v),o=u-x,h=v-y
  o=o*o*(3-2*o);h=h*h*(3-2*h)
  let a=x&511,b=x+1&511,c=(y&511)*512,d=(y+1&511)*512
  return mix(mix(table[c+a],table[c+b],o),mix(table[d+a],table[d+b],o),h)
 }
}
const variants=[
 // first 26 materials belong to the paired ambientCG sets
 ['fan',1.061,[251,202,30],[229,182,45],[220,169,49]],
 ['star',1.041,[179,81,39],[207,128,32],[142,57,31]],
 ['waxy',.549,[86,111,52],[112,122,63]],
 ['lance',.249,[115,131,102],[96,124,91]],
 ['paired',.734,[213,117,47],[199,65,28]],
 ['oak',.668,[81,102,43],[99,108,44]],
 ['lobed',.737,[163,75,37],[169,107,41],[123,79,44]],
 ['oval',.584,[84,112,37],[115,121,67]],
 ['leaflet',.299,[211,108,33],[177,53,32]],
 ['shoot',.544,[147,89,32],[136,72,28]],
 ['waxy',.549,[156,87,36]]
]
const maps=[]
const snapshot=canvas=>canvas.getImageData(0,0,N,N).data
function paint(style,v,dye,id){
 seed=231067+v*11331+id*7703
 shape=layer();vascular=layer();creases=layer();residue=layer()
 let rib=style==='fan'?gingko(v):style==='star'?star(v):style==='lobed'?lobed(v):style==='paired'?pinnate(v):style==='shoot'?shoot(v):simple(style,v)
 const evergreen=['waxy','oak','oval','lance'].includes(style)
 const g=layer(),img=g.createImageData(N,N),imgN=g.createImageData(N,N)
 const h=new Float32Array(N*N),c=img.data,n=imgN.data,A=snapshot(shape),V=snapshot(vascular),F=snapshot(creases),D=snapshot(residue)
 const hash=noise()
 // Patchy yellowing, partly desiccated margins, fine stipple, blisters and
 // black pinholes. Compute a related height field for raking sunlight.
 let count=0
 const age=style==='shoot'||style==='waxy'&&dye[0]>150?.873:evergreen?.173:v===0?.293:v===1?.616:.746
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const at=y*N+x,j=at*4
  if(!A[j+3]){n[j]=n[j+1]=128;n[j+2]=121;n[j+3]=255;continue}
  const u=x/N,t=1-y/N,wx=u-rib[0],wt=t-rib[1]
  const grain=hash(192*u,195*t)+rnd()-.5,large=hash(u*5,t*5),mid=hash(u*15+1.3,t*14),fine=hash(u*47,t*47),peck=hash(u*87,t*89)
  const side=style==='star'||style==='fan'?atan2(wx,wt):wx*sin(t*4.1)
  let bend=sin(side*(style==='fan'?49:15)+large*1.7+mid*.478)
  const V1=V[j]*V[j+3]/65025,F1=F[j]*F[j+3]/65025,dry=D[j]*D[j+3]/65025
  const yellow=large+.736*mid+.424*fine+.247*grain
  const spot=sat((mid*.378+fine*.428+peck*1.078+grain*.125-.582)*19.5)
  const hole=sat((large*.513+mid*.433+fine*.86+peck*.146+grain*.082-.63)*25)
  const light=1.017+large*.148+mid*.129+fine*.166+grain*.108+peck*.136+bend*.059+F1*.087
  const weather=age*sat(.171+yellow*.686+.76*dry+spot)
  const amber=evergreen?[177,135,62]:style==='fan'?[192,125,25]:[235,170,49]
  let streak=V1*.842+F1*.196
  h[at]=V1*1.72+F1*1.318+fine*.672+peck*.372+grain*.216+mid*.853+bend*.617
  for(let i=0;i<3;i++){
   let tone=mix(dye[i],amber[i],weather)
   let dark=spot*.796+hole*.618+dry*.436
   let washed=mix(tone*light,[251,211,131][i],streak*.793)
   c[j+i]=mix(washed,[96,54,26][i],sat(dark*(age+.32)))
  }
  c[j+3]=A[j+3]*(1-hole*sat(age*2.81-1.007))
  if(c[j+3]>127)count++
  n[j+2]=(evergreen?88:168)+light*42+grain*34-streak*114-spot*61-dry*47
  n[j+3]=255
 }
 for(let at=N;at<N*(N-1);at++){
  let j=at*4
  if(!c[j+3])continue
  let x=(h[at-1]-h[at+1])*.465,y=(h[at+N]-h[at-N])*.465
  let v=127/hypot(x,y,1)
  n[j]=128+x*v;n[j+1]=128+y*v
 }
 for(let j=0;j<2;j++){
  g.putImageData(j?imgN:img,0,0)
  writeFileSync('assets/blades/ac'+(id*2+j)+'.webp',g.canvas.toBuffer('image/webp',96))
 }
 return +(count/(N*N)).toFixed(4)
}
for(let [habit,aspect,...colors] of variants){
 for(let i=0;i<colors.length;i++){
  const id=26+maps.length
  maps.push({id,habit,aspect,pigment:colors[i],coverage:paint(habit,i,colors[i],id)})
 }
}
writeFileSync('assets/blades/botanical.json',JSON.stringify({origin:'Procedural. See assets/herbarium.mjs',stem:root,maps},null,2)+'\n')
console.log(maps.map(r=>[r.id,r.habit,r.coverage].join('/')).join(' '))
