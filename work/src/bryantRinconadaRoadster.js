// A compact open two-seater on the right side of the Santa Rita
// cottage. A new body, with a swept bonnet and raised lamp pods.
// Its lamps, wheels and bumpers follow the same axes as the shell.
import {M,pi,cos,sin} from './palette.js'
import {Frame,sub,normal} from './mesh.js'
import {both} from './bryantNeighborsRoof.js'

// Native glazing material slots from motors.js and autumn.metal.
const paint=58,windowGlass=59,lens=60,tail=61
const green=0x3d5b4c,black=0x292526,chrome=0xcac9ba,rubber=0x2b2b2b
const frame=b=>new Frame(b,144.473,2233.042,.035,.146)
const wheelZ=[-1.163,1.236]
const stations=[
 [-1.947,.612,.645],[-1.841,.724,.709],[-1.504,.762,.772],
 [-1.16,.777,.814],[-.751,.772,.781],[-.424,.757,.722],
 [.076,.763,.759],[.417,.767,.825],[.599,.773,.835],
 [1.012,.787,.815],[1.246,.796,.802],[1.629,.768,.76],
 [1.874,.724,.718],[1.927,.666,.678]
]
function shell(q,l){
 // Cross sections along the body, with extra stations at the wheels
 // so the lower edge can rise smoothly above each tyre.
 const samples=new Set(stations.map(p=>p[0]))
 const n=l===2?10:6
 for(const z of wheelZ)for(let i=0;i<=n;i++)samples.add(z-.372*cos(pi*i/n))
 const rings=[...samples].sort((a,b)=>a-b).map(z=>{
  const i=stations.findIndex(([v])=>v>=z)
  const [z0,w0,h0]=stations[i?i-1:0],[z1,w1,h1]=stations[i]
  const t=i?(z-z0)/(z1-z0):0
  const w=w0+(w1-w0)*t,h=h0+(h1-h0)*t
  const r=Math.min(...wheelZ.map(v=>Math.abs(v-z)))
  const arch=r>.37199?.198:.321+Math.sqrt(.372**2-r*r)
  const hump=Math.exp(-((z-1.322)**2)/.277)*.112
  const side=s=>[
   [s*(w-.024),arch,z],[s*(w+.008),Math.max(h-.177,arch+.034),z],
   [s*(w-.012),h-.084+hump*.33,z],[s*(w-.049),h+.009+hump*.793,z],
   [s*(w-.117),h+.049+hump,z],[s*(w-.183),h+.041+hump*.61,z],
   [s*(w-.252),h+.018,z]
  ]
  return [...side(-1),[0,h+.038,z],...side(1).reverse()]
 })
 const p=([x,y,z])=>q.p(x,y,z)
 // Share the tangent across neighbouring panels so the reflection of
 // the trees continues along the rounded shoulders of both wings.
 const normals=rings.map((r,i)=>r.map((_,j)=>{
  const a=rings[Math.max(0,i-1)],c=rings[Math.min(rings.length-1,i+1)]
  const along=sub(p(c[j]),p(a[j]))
  const over=sub(p(r[Math.min(r.length-1,j+1)]),p(r[Math.max(0,j-1)]))
  return normal(along,over)
 }))
 for(let i=0;i+1<rings.length;i++){
  const a=rings[i],b=rings[i+1],z=a[0][2]
  for(let j=0;j+1<a.length;j++){
   const cabin=z>=-.751&&z<.417&&j>=6&&j<8
   if(cabin){q.b.quad(p(a[j]),p(b[j]),p(b[j+1]),p(a[j+1]),black,M.MATTE);continue}
   const mesh=q.b,k=mesh.vi
   mesh.space(4,6)
   mesh.vert(p(a[j]),normals[i][j],green,paint,0,0)
   mesh.vert(p(b[j]),normals[i+1][j],green,paint,1,0)
   mesh.vert(p(b[j+1]),normals[i+1][j+1],green,paint,1,1)
   mesh.vert(p(a[j+1]),normals[i][j+1],green,paint,0,1)
   mesh.idx(k,k+1,k+2)
   mesh.idx(k,k+2,k+3)
  }
  if(l)for(const k of [2,12]){
   const a0=a[k],a1=b[k],s=k>6?1:-1
   q.pipe([a0[0]+s*.003,a0[1],z],[a1[0]+s*.003,a1[1],a1[2]],.009,chrome,M.CHROME,.009,4,false)
  }
 }
 for(const i of [0,rings.length-1]){
  const r=rings[i],a=p([0,.198,r[0][2]])
  for(let j=0;j+1<r.length;j++)q.b.tri(a,p(r[i?j+1:j]),p(r[i?j:j+1]),green,paint)
 }
 q.box(0,.197,0,1.167,.061,3.758,0x231f1b,M.MATTE,47)
}
function wheel(q,l,s,z){
 const n=l===2?16:10
 const disc=(x,y,r,c,m,d=r)=>q.pipe([s*x,.327,z],[s*y,.327,z],r,c,m,d,n,'end')
 disc(.594,.773,.326,rubber,M.MATTE)
 disc(.771,.792,.302,0x353334,M.MATTE,.269)
 disc(.793,.804,.215,chrome,M.CHROME)
 disc(.804,.811,.176,0x514d46,M.METAL,.152)
 disc(.811,.838,.119,chrome,M.CHROME,.094)
 if(l===2)for(let i=0;i<10;i++){
  const a=i*pi/5
  q.pipe([s*.811,.327+.093*sin(a),z+.093*cos(a)],
   [s*.81,.327+.179*sin(a+.39),z+.179*cos(a+.39)],.008,chrome,M.CHROME,.01,4,false)
 }
}
function trim(q,l){
 const r=q.sub(0,0,pi)
 for(const t of both){
  for(const z of wheelZ)wheel(q,l,t,z)
  q.pipe([t*.564,.671,1.66],[t*.573,.66,1.909],.147,green,paint,.139,l===2?18:l?12:8)
  q.pipe([t*.573,.66,1.908],[t*.573,.66,1.941],.141,chrome,M.CHROME,.133,l===2?18:l?12:8)
  q.pipe([t*.573,.66,1.941],[t*.573,.66,1.96],.103,0xdedbcf,lens,.086,l===2?18:l?12:8)
  q.disk(t*.603,.44,1.935,.059,.038,0xe6ac59,M.METAL,8)
  r.box(t*.528,.548,1.946,.127,.183,.033,chrome,M.CHROME)
  r.box(t*.528,.553,1.967,.099,.147,.025,0x8c392b,tail)
  for(const end of [r,q]){
   end.box(t*.444,.318,1.988,.052,.218,.102,chrome,M.CHROME)
   end.beam([t*.593,.293,1.998],[t*.732,.293,1.862],.083,.072,chrome,M.CHROME)
  }
  if(l){
   q.box(t*.776,.598,-.429,.037,.036,.183,chrome,M.CHROME)
   q.pipe([t*.718,.831,.273],[t*.822,.966,.203],.016,chrome,M.CHROME,.015,6)
   q.ball(t*.825,.968,.2,.073,chrome,M.CHROME,.064,.028,7)
  }
 }
 for(const end of [r,q])end.box(0,.293,1.998,1.201,.084,.079,chrome,M.CHROME)
 q.box(0,.517,1.931,.827,.315,.066,chrome,M.CHROME)
 q.front(0,.519,1.973,.754,.25,black,M.MATTE)
 if(l===2){
  for(const s of both)q.pipe([s*.148,.745,1.833],[s*.255,.821,.571],.009,chrome,M.CHROME,.009,5,false)
  q.pipe([0,.663,1.964],[0,.663,1.992],.036,chrome,M.CHROME,.032,8)
 }
 if(l)for(let j=-10;j<=10;j++)q.box(j*.035,.518,1.981,.012,.231,.021,0x9f9e96,M.CHROME)
}
function screen(q,l){
 const A=[-.648,.819,.515],B=[.648,.819,.515],C=[.584,1.282,.289],D=[-.584,1.282,.289]
 const pane=[A,B,C,D].map(p=>q.p(...p))
 q.b.quad(...pane,0x8a9996,windowGlass)
 q.b.quad(...pane.reverse().map(([x,y,z])=>[x,y,z-.009]),0x757a77,windowGlass)
 for(const [a,b]of [[A,B],[B,C],[C,D],[D,A]])q.beam(a,b,.034,.045,chrome,M.CHROME)
 for(const t of both){
  q.beam([t*.291,.752,-.318],[t*.291,1.037,-.476],.127,.469,0x40302a,M.FABRIC)
  if(l)q.pipe([t*.548,.754,-.414],[t*.548,1.017,-.536],.014,0xb59977,M.MATTE,.012,5)
 }
 q.box(0,.855,-.758,1.167,.138,.237,0x30302c,M.FABRIC)
}

export function roadster(f,l){
 const q=frame(f.b)
 shell(q,l)
 trim(q,l)
 screen(q,l)
}
export function carBoundary(g){
 g.rect(frame(null),0,0,1.573,4.029,.062)
}
