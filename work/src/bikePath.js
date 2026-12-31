// Steel pickets on the railroad easement and the lower dark green
// bridge rails. Interval ends are intentional breaks for the ramps,
// clinic path, Paly driveway and the trail beside Churchill.
import {M,pi,sin,cos,abs,hypot,clamp,ceil,floor,min,max,mix,rng,smooth,tint} from './palette.js'
import {Frame,unit,up,normal,sub} from './mesh.js'
import {trailX,trailY,trailWidth,bankCrossings} from './trackWalk.js'
import {pathLevel,position,between,top} from './pathPaving.js'
import {border} from './track.js'
import {bush,tuft} from './garden.js'
import {fallen} from './leaf.js'
import {textFit,pic,sign} from './atlas.js'

const iron=0x23302c,cedar=0x174438,oxide=0x2a5544,foot=0x8e8980
const shoulder=(x,z)=>pathLevel(x,z)?.y??.124
const link=(f,a,b,h,w,c,m=M.METAL)=>f.beam(a,b,h,w,c,m)
function edgeRail(b,{a,c,kind,first,last},l){
 const f=new Frame(b),picket=kind===0,deck=kind===1,gate=kind===2
 const length=hypot(c[0]-a[0],c[2]-a[2])
 const n=ceil(length/(deck?1.962:2.547))
 const col=picket?iron:deck?cedar:gate?0x6b6b60:0x77817a
 const height=picket?1.8288:deck?1.308:gate?1.134:1.074
 const y=deck?.186:.133
 const at=(k,h=0)=>[mix(a[0],c[0],k),mix(a[1],c[1],k)+h,mix(a[2],c[2],k)]
 for(let v of [y,height-.089])link(f,top(a,v),top(c,v),.051,.063,col)
 if(deck||gate){
  link(f,top(a,height),top(c,height),.074,.079,col)
  link(f,top(a,.037),top(c,.037),.124,.161,0xada9a2,M.CONCRETE)
  if(deck)link(f,top(a,.628),top(c,.628),.053,.056,oxide)
 }
 if(kind===3)link(f,top(a,.557),top(c,.557),.041,.057,col)
 const s=deck?.089:gate?.073:.068
 const N=ceil(length/n/(picket?.1143:.127))
 for(let j=0;j<=n;j++){
  if(j===n&&!last)continue
  const p=at(j/n),[x,h,z]=p
  f.box(x,h+height*.506,z,s,height+.092,s,col,M.METAL,31)
  if(!l)continue
  if(!deck)f.pole(x,z,h-.11,.164,.125,foot,M.CONCRETE,.123,8)
  f.box(x,h+height+.055,z,s+.019,.019,s+.019,tint(col,1.371),M.METAL,31)
  if(deck&&l===2){
   f.box(x,h+.122,z,.169,.037,.166,oxide,M.METAL)
   for(let u of [-1,1])for(let v of [-1,1])f.pole(x+u*.063,z+v*.064,h+.137,.02,.012,iron,M.METAL)
  }
 }
 if(kind===3||!l&&!deck)return
 for(let j=0;j<n;j++){
  for(let i=1;i<N;i++){
   const [x,h,z]=at((j+i/N)/n)
   const low=deck?.091:.067,H=height-low
   // 1-inch square bars on 4½-inch centres. A complete profile casts
   // thin stripes through the planting and remains visible at a tangent.
   const width=deck?.029:.0254
   f.box(x,h+low+H/2,z,width,H,width,col,M.METAL,31)
  }
 }
 if(!l||!(first||last))return
 if(picket){
  const pt=first?a:c
  f.pole(pt[0],pt[2],pt[1],height+.083,.069,col,M.METAL,.069,8)
 }
}
function panelLine(g,insert,path,kind,layer=0){
 for(let j=1;j<path.length;j++){
  const a=path[j-1],c=path[j]
  if(hypot(a[0]-c[0],a[2]-c[2])<.012)continue
  const x=.5*(a[0]+c[0]),z=.5*(a[2]+c[2])
  insert(x,z,edgeRail,{a,c,kind,first:j===1,last:j===path.length-1},13)
  const lev=layer===1&&z>872&&z<913?1:0
  g.wall(a[0],a[2],c[0],c[2],kind===1?.126:.061,lev)
 }
}
function rails(g,insert){
 // The near edge of the easement follows the platform and peels away
 // from the path where it forks at Homer. Set the posts out in runs.
 const runs=[
  [[-226.284,84],[-227.435,87.134],[-227.961,102.68],[-227.351,249.8],[-226.886,293.7],[-225.513,329.24],[-223.421,356.68],[-220.311,373.285],[-213.441,381.338]],
  [[-208.384,454.328],[-215.236,459.923],[-215.56,480.961],[-215.913,511.086],[-214.976,517.34],[-212.286,528.924],[-209.104,545.978],[-205.377,563.11],[-202.844,574.736],[-202.39,597.262],[-203.492,619.461],[-203.528,650.587],[-202.923,705.29],[-203.402,767.066],[-203.635,823.586],[-202.432,854.52],[-201.973,871.832],[-202.066,876.763]],
  [[-202.061,908.945],[-201.075,922.314],[-201.09,947.734],[-200.798,1027.698],[-201.144,1032.473],[-202.835,1045.01],[-203.146,1052.716],[-202.354,1109.61],[-202.633,1158.11],[-202.95,1207.733],[-202.256,1265.446],[-202.887,1315.026],[-202.588,1360.447],[-201.884,1369.12],[-202.437,1394.117],[-198.421,1397.815]]
 ]
 // Turn the existing easement fence back before the north pedestrian arm.
 if(g.city?.oldPaloAlto)runs[2].splice(-2,2,[-202.41,1393.512],[-198.421,1393.578])
 for(let marks of runs){
  const path=[]
  for(let j=1;j<marks.length;j++){
   const u=marks[j-1],v=marks[j]
   const n=ceil(hypot(v[0]-u[0],v[1]-u[1])/7.193)
   for(let i=j>1?1:0;i<=n;i++){
    const t=between(u,v,i/n)
    const z=t[1],x=t[0]
    let y=abs(x-trailX(z))<2.61&&z<1394?trailY(z)-.026:.105
    if(z>356.67&&z<382)y=mix(.61,.097,(z-356.68)/24.658)
    if(z>=454&&z<461)y=mix(.11,.566,clamp((z-454)/7))
    path.push(position(t,y))
   }
  }
  panelLine(g,insert,path,0,1)
 }
 for(let s of [-1,1]){
  const deck=[]
  for(let z of [876.822,881.01,892.214,903.617,908.907])deck.push([trailX(z)+1.694*s,trailY(z)-.026,z])
  panelLine(g,insert,deck,1,1)
 }
 // The drop at the south end of the platform follows the sloping
 // cycle route. Return the fence along the end of the station slab.
 panelLine(g,insert,[[-228.679,.442,58.11],[-228.679,.442,63.36],[-228.679,.442,71.179],
  [-228.679,.442,77.162],[-228.679,.442,83.96],[-226.28,.442,83.96],[-224.449,.442,83.96]],3)
 // Extend the rail a short way off both ends of the bicycle bridge.
 // Keep the branch along the north curb of Embarcadero clear.
 for(let [a,b] of [[873.847,876.821],[908.909,917.215]]){
  panelLine(g,insert,[a,b].map(z=>[trailX(z)-1.694,trailY(z)-.026,z]),1,1)
 }
 // Follow the slope of the upper sidewalk behind the clinic. Keep the
 // crossing at the head of the steps and both bike forks fully open.
 for(let [s,a,c]of [[-1,342,410.112],[-1,414.567,471.332],[1,347.45,377.414],[1,391.412,404.9],[1,421.294,442.049],[1,456.73,469.023]]){
  const n=ceil((c-a)/3.34),line=[]
  for(let k=0;k<=n;k++){
   const z=mix(a,c,k/n)
   line.push([trailX(z)+s*1.883,trailY(z)-.017,z])
  }
  panelLine(g,insert,line,3)
 }
 for(let s of [-1,1]){
  const points=bankCrossings[1].slice(1).map(([x,z],j)=>[x,[1.604,.965,.156][j],z+1.684*s])
  panelLine(g,insert,points,3)
 }
 for(let z of [876.822,908.907]){
  g.wall(trailX(z)+1.61,z,trailX(z)+2.236,z,.107,1)
 }
}


const hedge=[0x47622d,0x556936,0x54632c,0x697837,0x516634,0x314d33,0x425138]
const dried=[0x887943,0x877941,0xb49647,0x9f994e,0x696a38,0x7e8745]
const leaves=[0xce822d,0xbb6623,0x96572a,0xe7a33d,0xb3692f]
// Surveyed rows end at vehicle entrances. Low brambles, escaped
// vines, dried grass and drifts accumulate along the iron fence.
const bushes=[
 [87,275,1,.596,.327],[267,334,1,1.333,.783],[278,325,-1,.827,.421],[339,373,1,1.87,.882],
 [351,409,-1,.997,.417],[415.824,491,-1,1.267,.619],[468,558,1,1.541,.747],
 [482,541,-1,1.627,.739],[550,616,-1,1.982,.783],[573,696,1,1.239,.638],
 [624,711,-1,2.19,.97],[712,842,1,2.32,.945],[720,856,-1,1.945,.943],
 [844,874,1,.879,.766],[913,963,1,1.638,.676],[928,1025,-1,1.826,.922],
 [962,1038,1,1.758,.723],[1036,1145,1,1.195,.716],[1146,1227,1,1.976,.843],
 [1228,1329,1,.79,.578],[1332,1391,1,1.191,.734],[1336,1388,-1,1.674,.65]
]
function wayside(b,{z,Z,s,h,freq},l){
 const R=rng(z*13.42+s*.581)
 const f=new Frame(b)
 if(!l)return
 const c=R.pick(hedge)
 const n=ceil((Z-z)/1.256)
 for(let j=0;j<n;j++){
  const t=mix(z,Z,(j+R.b(.15,.85))/n)
  const a=trailX(t)
  const x=a+s*(s>0?R.b(2.697,3.19):R.b(2.736,3.617))
  const delta=abs(x-a)
  const p=pathLevel(x,t)
  if(p&&p.q.tag!=='shoulder'||(t>378&&t<456&&s>0))continue
  let y=.105
  const above=t>345&&t<474
  if(above&&delta>2.294)y=mix(.105,trailY(t),.1)
  const phase=sin(t*.39)+sin(t*.141)
  if(R()<freq){
   let r=h<1?R.b(.396,.835):R.b(.718,min(1.386,delta-1.416))
   let H=h*R.b(.679,1.217)+phase*.177
   bush(f,x,y-.059,t,r,max(.221,H),tint(R()<.65?c:R.pick(hedge),R.b(.899,1.119)),R,l)
  }
  if(l<2)continue
  for(let i=0;i<5;i++){
   const T=t+R.b(-.55,.55),X=trailX(T)+s*R.b(1.763,2.376),p=pathLevel(X,T)
   if(p&&p.q.tag!=='shoulder')continue
   const Y=p?.y??.113
   tuft(f,X,Y-.027,T,R.b(.393,.791),R.b(.153,.437),R.pick(R()<.645?dried:hedge),R)
   if(R()<.136)bush(f,X,Y-.067,T,R.b(.189,.411),R.b(.28,.615),R.pick(hedge),R,1)
  }
 }
}
function lane(b,{z,Z},l){
 const f=new Frame(b),R=rng(271*z+14)
 // Exactly five dashes per complete strip. Repeated floating-point
 // addition occasionally put a sixth one under the next block's paint.
 for(let i=0;i<5;i++){
  const j=z+i*3.793
  if(j>=Z)break
  const Y=t=>pathLevel(trailX(t),t)?.y??trailY(t)
  const k=min(j+1.54,1393.72)
  if(k<j||j<85)continue
  const a=[trailX(j),Y(j)+.005,j],c=[trailX(k),Y(k)+.005,k]
  const delta=t=>[t[0]-.054,t[1],t[2]],next=t=>[t[0]+.054,t[1],t[2]]
  b.quad(delta(a),delta(c),next(c),next(a),tint(0xd9b158,R.b(.758,.969)),M.WHITELINE,up)
 }
 if(l<2)return
 for(let s of [-1,1]){
  const n=ceil((Z-z)*2.193)
  for(let i=0;i<n;i++){
   let t=R.b(z,Z),x=trailX(t)+s*R.b(1.368,1.944)
   const amount=R()<.239?R.b(.22,1.224):R.b(.115,.419)
   const N=R()<.126?13:4
   for(let j=0;j<N;j++){
    const X=x+R.b(-amount,amount),T=t+R.b(-.346,.346)
    const g=pathLevel(X,T)
    if(!g||g.q.lower)continue
    fallen(b,X,g.y+R.b(.005,.017),T,j%4===0?8:0,R,R.pick(leaves),R.b(.058,.181),N>8)
   }
  }
 }
}
export function bikePath(world,insert){
 const g=world.nav
 rails(g,insert)
 for(let z=85.26;z<1394;z+=3.793*5){
  const Z=min(1394,z+3.793*5),T=(z+Z)*.5
  insert(trailX(T),T,lane,{z,Z},11)
 }
 for(let [start,end,s,h,freq] of bushes){
  for(let z=start;z<end;z+=15){
   const Z=min(end,z+15),u=.5*(z+Z)
   insert(trailX(u)+2.733*s,u,wayside,{z,Z,s,h,freq},10)
  }
 }
}
