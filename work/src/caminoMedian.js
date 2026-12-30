// El Camino between the University Avenue bridge, the shopping village,
// the athletic fields and Churchill. Offsets run east from the road survey.
// The planting stops at every driveway break and left turn opening.
import {connected} from './campusBoundary.js'
import {M,ceil,sin,cos,max,min,mix,rng,pi} from './palette.js'
import {buildPatch} from './pathPaving.js'
import {segment} from './mesh.js'
import {cluster} from './understory.js'

const baseline=[[182,-406.514],[233,-414],[433,-452],[698,-493],[1050,-551],[1404,-607]]
function interval(rows,z){
 let i=1
 while(i<rows.length-1&&rows[i][0]<z)i++
 return i
}
export function caminoX(z){
 const j=interval(baseline,z),[Z,X]=baseline[j-1],[v,u]=baseline[j]
 return mix(X,u,(z-Z)/(v-Z))
}
const dividers=[
 // South lip of the underpass, with an open bed at the bus entrance.
 [[182,-1.49,-.38],[205,-2.954,-1.118],[244,-3.24,-1.358],
  [251.8,-3.49,-1.206],[257.75,-3.67,-.123],[290.7,-3.632,.356],
  [304.16,-1.395,.556],[312.8,-.631,1.159],[343.41,-.553,1.107],[351.92,-.377,1.262]],
 // Town & Country, across from the arboretum.
 [[365.35,-.847,2.594],[369.812,-1.557,3.437],[390.52,-1.778,3.326],
  [448.34,-2.497,3.034],[466.88,-2.378,3.016],[477.2,-1.738,2.921],
  [483.71,-.062,1.531],[490.73,.109,1.494]],
 [[581.26,-.449,.958],[601.17,-.568,.917],[643.76,-.645,.796],[676.518,-.669,.876]],
 // Galvez. The leading end stays west of the northbound turn pocket.
 [[708.134,-4.92,-3.24],[751.796,-4.762,-3.093],[811.47,-4.451,-2.84],
  [841.34,-4.35,-2.694],[846.27,-4.374,-.85],[853.25,-4.305,.457],
  [928.48,-4.331,.727],[987.17,-4.161,.707],[1048.1,-4.218,.618],
  [1079.3,-4.112,.371],[1088.33,-3.792,-1.398],[1090.371,-3.513,-1.734]],
 // Continue south from the opening beside the tennis courts.
 [[1110.41,-4.291,-2.227],[1114.36,-4.643,-.477],[1152.73,-5.337,-.595],
  [1227.71,-6.43,-1.75],[1288.33,-6.404,-2.791],[1308.5,-6.37,-3.536],
  [1318.161,-6.168,-4.224],[1387.38,-5.887,-4.054]]
]
const beds=[[255.4,298.4],[368.2,481.32],null,[845.8,1087.56],[1113.6,1310.403]]
// Tall crowns, their approximate spreads and individual gaps. The
// northern bed has sparse young trees. Mature evergreens shade the
// walk south of the athletic fields.
const crowns=[
 [265.85,2,5.2,1.92],[279.45,3,5.77,2.06],[289.88,1,5.45,2.15],
 [375.72,5,5.5,1.86],[390.18,5,6.14,2.38],[410.59,5,5.45,1.99],
 [420.53,2,7.83,3.09],[431.08,0,8.3,3.41],[445.7,5,6.83,2.73],
 [462.48,2,7.61,2.71],[470.88,3,6.74,2.66],
 [850.99,5,7.37,3.47],[868.36,0,10.86,4.86],[877.33,2,6.12,2.87],
 [886.54,0,8.81,4.07],[894.27,2,7.37,2.77],[906.57,0,9.48,3.97],
 [915.61,3,7.07,2.72],[925.86,0,9.73,4.07],[943.81,3,8.26,3.83],
 [954.13,0,8.79,3.61],[968.3,2,8.37,3.67],[979.76,0,8.27,3.64],
 [1004.45,1,10.48,4.83],[1020.32,3,7.14,3.04],[1031.16,2,7.72,3.57],
 [1042.64,5,6.74,2.39],[1067.38,0,11.16,5.204],[1077.146,3,8.197,3.781],
 [1135.6,5,6.71,2.34],[1148.29,5,6.76,2.87],[1161.76,5,7.84,3.417],
 [1179.46,5,11.2,6.56],[1190.63,5,13.89,7.31],[1207.72,5,12.71,6.47],
 [1216.27,5,12.832,7.7],[1230.6,5,10.43,5.346],[1244.512,5,9.23,4.751],
 [1254.872,5,10.97,5.176],[1275.51,5,7.344,3.17],[1294.71,5,6.47,2.89]
]
function section(rows,z){
 const i=interval(rows,z),[a,l,r]=rows[i-1],[b,L,R]=rows[i]
 const x=caminoX(z),u=(z-a)/(b-a)
 return [x+mix(l,L,u),x+mix(r,R,u)]
}
const planted=new WeakSet()
export function plantMedian(data){
 if(!connected||planted.has(data))return
 planted.add(data)
 for(const [z,kind,h,r] of crowns){
  let rows=dividers.find(line=>line[0][0]<=z&&z<=line.at(-1)[0])
  const [a,b]=section(rows,z)
  data.t.push([mix(a,b,.5+.068*sin(z)),z,kind,h,r,h*.031+max(0,r-3)*.032,0,1])
 }
}
const concrete=0xbab19d,white=0xeee9d8,yellow=0xefbc57
function patch(points,planting){
 buildPatch(points,'El Camino median',planting?0x77634b:concrete,
  planting?M.SOIL:M.CONCRETE,planting?87:31,{skin:planting?0:2})
}
const runs=[]
function surface(rows,bed){
 const first=rows[0][0],last=rows.at(-1)[0]
 const station=new Set([...rows.map(a=>a[0]),...(bed||[])])
 for(let [z] of baseline)if(z>first&&z<last)station.add(z)
 for(let z=first+8;z<last-1;z+=8)station.add(z)
 // End caps and raised curb returns are part of the same surface as
 // the route planner. A narrow outline leaves space for tire tracks.
 for(let sign of [-1,1]){
  const end=sign<0?first:last,[x,a]=section(rows,end)
  if(end===182)continue
  const mid=.5*(x+a),r=(a-x)*.5
  const point=i=>[mid+r*cos(pi*i/10),.152,end+sign*r*sin(pi*i/10)]
  for(let i=0;i<10;i++){
   const u=point(i),v=point(i+1)
   patch([[mid,.152,end],u,v],false)
   runs.push({u,v,cap:true,sign})
  }
 }
 let prev
 for(let z of [...station].sort((a,b)=>a-b)){
  if(prev){
   const start=prev[0],lo=prev[1],hi=prev[2]
   const [L,R]=section(rows,z),planting=bed&&start>=bed[0]&&z<=bed[1]
   const depth=planting?.133:.152
   const a=[lo,depth,start],b=[hi,depth,start],c=[R,depth,z],d=[L,depth,z]
   patch([a,b,c,d],!!planting)
   runs.push({u:a,v:d,w:b,t:c,planting})
  }
  prev=[z,...section(rows,z)]
 }
}
if(connected)dividers.forEach((line,i)=>surface(line,beds[i]))

function raisedEdge(b,u,v,side,l){
 const q=segment(b,u[0],u[2],v[0],v[2])
 const h=.166,k=q.len*.5
 q.front(0,h/2,0,q.len,h,0x968d80,M.CONCRETE)
 q.sub(0,0,pi).front(0,h/2,0,q.len,h,0x968d80,M.CONCRETE)
 q.flat(0,h,.097*side,q.len,.21,0xcac2b3,M.CONCRETE)
 if(l){
  const part=ceil(q.len/2.59),step=q.len/part
  for(let j=1;j<=part;j++)q.flat(j*step-k-.009,h+.003,.097*side,.016,.207,0x655b51,M.CONCRETE)
  q.flat(0,.008,-.161*side,q.len,.112,yellow,M.WHITELINE)
 }
 return q
}
function details(b,{u,v,w,t,cap,sign,planting},l){
 if(cap){
  raisedEdge(b,u,v,sign>0?1:-1,l)
  return
 }
 const left=raisedEdge(b,u,v,-1,l)
 raisedEdge(b,w,t,1,l)
 const a=u[2],c=v[2],mid=(a+c)/2
 if(!planting){
  if(l&&c-a>1.37)left.flat(0,.156,(u[0]+v[0]-w[0]-t[0])*.25,.018,.47*(w[0]+t[0]-u[0]-v[0]),0x877d6d,M.CONCRETE)
  return
 }
 if(!b.growth)return
 const s=rng(1337.07+mid*3.628)
 const dry=mid<350||mid>1100&&mid<1144
 const palette=dry?[0x81763f,0x99804a,0x7b8043]:mid<500?[0x465624,0x557020,0x626f2d]:[0x424b23,0x564f20,0x57632d,0x535832]
 for(let z=a+.49;z<c;z+=s.b(1.19,1.897)){
  const d=(z-a)/(c-a)
  const x=mix(u[0],v[0],d),X=mix(w[0],t[0],d),cx=(x+X)*.5
  const offset=(X-x)*.187
  for(let side of [-1,1]){
   if(s()<(dry?.58:.205))continue
   const r=min(offset+.18,s.b(.47,1.12))
   cluster(b,cx+offset*side+s.b(-.16,.16),.115,z,r,r*s.b(.46,1.24),s.pick(palette),dry?2:0)
  }
 }
}

// East-west offsets of the two through lanes. The northbound turn
// pocket occupies the old center at Galvez, and the lanes fan around
// the two broad beds opposite Paly.
const tracks=[
 [182,-5.348,5.348],[207,-6.65,4.456],[238,-7.712,4.548],[265,-8.524,5.083],
 [291,-8.637,5.531],[314,-6.069,6.144],[347,-5.532,6.364],[377,-6.716,8.386],
 [435,-7.315,8.033],[462,-7.243,7.92],[495,-6.037,6.437],[534,-5.116,5.73],
 [612,-5.602,5.979],[664,-5.624,5.914],[678,-6.129,5.855],[710,-9.225,5.352],
 [722,-9.704,5.177],[815,-9.525,5.093],[880,-9.373,5.644],[1035,-9.317,5.633],
 [1106,-9.343,5.469],[1168,-9.964,4.418],[1239,-10.347,3.964],
 [1314,-10.178,3.356],[1368,-10.092,3.688],[1393,-9.6,4.181],[1430,-5.348,5.348]
]
export function caminoLane(z,d){
 if(z<=182||z>=1430||!connected)return d*5.348
 const j=interval(tracks,z),i=d>0?1:2
 const a=tracks[j-1],b=tracks[j]
 return -mix(a[i],b[i],(z-a[0])/(b[0]-a[0]))
}
function paint(b,[start,end],l){
 const line=(z,Z,x,X,ink,width)=>{
  const q=segment(b,caminoX(z)+x,z,caminoX(Z)+X,Z)
  q.flat(0,.014,0,q.len,width,ink,M.WHITELINE)
  return q
 }
 for(let d of [-1,1]){
  for(let z=start;z<end-.55;z+=9.154){
   const last=min(z+3.047,end)
   for(let off of [-1.697,1.697]){
    if(d===1&&z>641&&z<671&&off>0||d===-1&&z<761&&z>720&&off<0)continue
    const x=-caminoLane(z,d)+off,X=-caminoLane(last,d)+off
    const dash=line(z,last,x,X,white,.106)
    if(l&&last===z+3.047){
     const q=dash.sub(-dash.len*.5-.493,0)
     q.box(0,.018,0,.096,.031,.093,0xddd5ac,M.CONCRETE)
     if(l===2)q.front(0,.022,.049,.072,.016,0xeee8dd,M.METAL)
    }
   }
  }
 }
 if(start>=490&&end<=581.26){
  for(let x of [.018,.243])line(start,end,x,x,yellow,.094)
 }
}
export function caminoMedian(insert){
 if(!connected)return
 for(let item of runs){
  const {u,v,w,t}=item
  const x=w?(u[0]+v[0]+w[0]+t[0])*.25:(u[0]+v[0])*.5
  insert(x,.5*(u[2]+v[2]),details,item,8)
 }
 for(let [from,to] of [[182,350],[370,490.73],[490.73,581.26],[581.26,670.4],[722.6,1091.8],[1110,1386.6]]){
  for(let a=from;a<to;a+=36.616){
   const b=min(a+36.616,to),z=(a+b)*.5
   insert(caminoX(z),z,paint,[a,b],26)
  }
 }
}
