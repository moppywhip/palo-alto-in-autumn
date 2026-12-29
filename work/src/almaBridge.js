// Through lanes above the station subway. Work in the local grid used
// for the rail alignment. Values below are successive edge and stripe
// readings from the county's 2025 orthophoto. The thru lanes bow west
// to make room for the two little loops down to University Avenue.
import {M,min,max,clamp,mix,abs,hypot,ceil,pi,sin,cos,atan2} from './palette.js'
import {buildPatch,position,ribbon,wall,between} from './pathPaving.js'
import {Frame,segment} from './mesh.js'
import {eastJoin,platformY,coverLine,subwayEast} from './stationPlan.js'

// z, left curb, southbound median, northbound median, right curb
const corners=[
 [-99,-180.45,-173.12,-172.88,-165.55],
 [-88,-180.45,-173.12,-172.88,-165.55],
 [-76,-180.91,-173.38,-173.13,-165.55],
 [-67,-182.73,-174.266,-174.033,-165.55],
 [-62,-184.44,-175.51,-175.287,-165.55],
 [-59,-185.55,-176.69,-176.44,-165.55],
 [-51.35,-188.476,-179.85,-179.59,-169.113],
 [-45.62,-190.63,-182.187,-181.932,-171.705],
 [-42.38,-191.84,-183.438,-183.102,-172.991],
 [-38.72,-193.292,-187.986,-184.57,-175.142],
 [-32,-196.143,-190.635,-187.243,-178.695],
 [-26,-198.745,-193.024,-189.671,-182.064],
 [-19.82,-201.575,-195.543,-192.52,-186.351],
 [-16.25,-202.963,-196.866,-194.122,-187.856],
 [-12.33,-203.964,-198.185,-195.775,-188.996],
 [-7.36,-204.544,-199.299,-196.991,-189.544],
 [-2.8,-204.658,-199.668,-197.423,-189.786],
 [2.78,-204.446,-199.578,-197.397,-189.642],
 [6.79,-203.98,-199.048,-196.919,-189.317],
 [10.68,-202.938,-197.891,-196.017,-189.065],
 [15.48,-201.216,-195.907,-194.463,-187.692],
 [19.943,-199.546,-194.284,-192.78,-185.909],
 [24.24,-197.402,-192.498,-191.11,-184.072],
 [29.78,-194.853,-189.988,-188.672,-181.629],
 [34.79,-192.521,-187.761,-186.286,-179.126],
 [38.17,-191.108,-186.014,-184.703,-177.452],
 [42.31,-189.209,-183.967,-182.847,-165.55],
 [48.14,-186.79,-181.928,-181.505,-165.55],
 [52.24,-185.097,-180.394,-180.202,-165.55],
 [58.94,-182.82,-177.014,-176.784,-165.55],
 [66.038,-181.111,-174.592,-174.346,-165.55],
 [74.21,-180.457,-173.414,-173.199,-165.55],
 [81.11,-180.45,-173.12,-172.88,-165.55],
 [93,-180.45,-173.12,-172.88,-165.55]
]
export const atAlma=z=>{
 if(z<=corners[0][0]||z>=corners.at(-1)[0])return [z,-180.45,-173.12,-172.88,-165.55]
 let i=1
 while(z>corners[i][0])i++
 const B=corners[i-1],C=corners[i],A=corners[max(0,i-2)],D=corners[min(i+1,corners.length-1)]
 const len=C[0]-B[0],t=(z-B[0])/len
 const value=k=>{
  const a=A[k],b=B[k],c=C[k],d=D[k],u=((b-a)*(c-b)>0?(c-a)*len/(C[0]-A[0]):0),v=((d-c)*(c-b)>0?(d-b)*len/(D[0]-B[0]):0)
  return mix(b,c,t*t*(3-2*t))+t*(1-t)*mix(u,-v,t)
 }
 return [z,value(1),value(2),value(3),value(4)]
}
function centerOfRoad(z){
 const [,w,l,r]=atAlma(z)
 if(z<-57||z>-30)return (l+r)*.5
 const departure=clamp((z+56)/21)
 const flare=departure*departure*(3-2*departure)
 return r-mix(.116,1.696,flare)
}
export const northboundArc=[]
for(let z=-99;z<=93;z+=3){
 // Keep turning movements continuous at the heads of the painted gore.
 const x=centerOfRoad(z)
 northboundArc.push([x,z])
}
export function medianDrift(z,side){
 if(z<=-72||z>=72)return 0
 const [,w,l,r]=atAlma(z)
 const delta=clamp((r-l-.225)*.5,0,1.544)
 if(z< -30&&z> -57){
  const k=clamp((z+56)/21),extra=1.59*k*k*(3-2*k)
  return side>0?extra:max(delta,extra)
 }
 return delta
}

// Edge of the northbound platform between the two red headhouses.
const eastEdge=(z,w)=>abs(z)>=coverLine?-200.588:min(-200.588,w-.392)
const leftOfRoad=(z,w)=>abs(z)<coverLine?eastEdge(z,w):w-2.08
const slab=(a,b,c,d,h,mat,col,weight,skin,upper=true)=>{
 if(abs(b[0]-a[0])+abs(d[0]-c[0])<.0001)return
 ribbon(a,b,c,d,h,h,'Alma Street',col,mat,weight,{upper,skin})
}
const road=0x56565a,concrete=0xb7ac9b,ochre=0xe0b464,ivory=0xeee6d3
const draw=(a,b,w,c,h=.018)=>{
 const [x,z]=a,[X,Z]=b,dx=X-x,dz=Z-z,n=hypot(dx,dz)
 if(n<.001)return
 const s=dz/n*w*.5,t=-dx/n*w*.5
 slab([x+s,z+t],[x-s,z-t],[X-s,Z-t],[X+s,Z+t],h,M.WHITELINE,c,-1)
}
const line=(x,z,X,Z,color,w=.108)=>draw([x,z],[X,Z],w,color)
const kerbs=[]
function kerb(a,b,h=.153,back=0){
 kerbs.push([a,b,h,back])
}
const knots=new Set([-99,93,-coverLine,coverLine,-10.54,10.54,-42.38,-19.82,19.943,38.17,44.23,23.875,-44.23,-23.875,59,-59,...corners.map(r=>r[0])])
for(let j=-98;j<=92;j+=2)knots.add(j)
const series=[...knots].sort((a,b)=>a-b).map(atAlma)
const deckEdges=[]
export const eastKerbs=deckEdges
for(let i=1;i<series.length;i++){
 const [z,w,l,r,e]=series[i-1],[Z,W,L,R,E]=series[i]
 const t=(z+Z)*.5
 slab([w,z],[e,z],[E,Z],[W,Z],0,M.ROAD,road,22,1)
 kerb([w,z],[W,Z])
 if(t< -42.38||t> -19.82&&t<19.943||t>38.17)kerb([e,z],[E,Z])
 if(abs(t)<coverLine){
  const u=eastEdge(z,w),v=eastEdge(Z,W)
  slab([eastJoin,z],[u,z],[v,Z],[eastJoin,Z],platformY,M.CONCRETE,concrete,10,2)
  slab([u,z],[w,z],[W,Z],[v,Z],.139,M.CONCRETE,concrete,10,2)
  deckEdges.push({x:u,z,X:v,Z})
  wall([u,z],[v,Z],.071,1)
 }else if(t>55||t< -55||t>44&&t<53){
  const x=max(-200.588,leftOfRoad(z,w)),X=max(-200.588,leftOfRoad(Z,W))
  slab([x,z],[w,z],[W,Z],[X,Z],.139,M.CONCRETE,concrete,10,2)
 }
 if(abs(t)<10.54){
  slab([e,z],[subwayEast,z],[subwayEast,Z],[E,Z],.141,M.CONCRETE,concrete,15,2)
 }
 // Two narrower gold lines separate into diagonal hatching at the bridge.
 line(l,z,L,Z,ochre,.102)
 line(r,z,R,Z,ochre,.123)
 if((Math.floor((t+103)/2)%4)===2||t>31&&t<54){
  line(r+3.412,z,R+3.412,Z,ivory,.102)
  if(w<l-6.474)line(l-3.589,z,L-3.589,Z,ivory,.101)
 }
}
for(let z=-38;z<39;z+=5.239){
 const [,w,l,r,e]=atAlma(z),[,,L,R]=atAlma(z+1.782)
 line(r,z,L,z+1.782,ochre,.191)
}


// Short links to the inner curbs of the University cloverleaf. These
// inside shoulders bend around the tip of each planted island.
const eastLoop=-165.55
function link(side,inner,outer,entry,exit){
 const join=z=>[atAlma(z)[4],z]
 const boundary=(a,b)=>series.filter(row=>row[0]>min(a,b)&&row[0]<max(a,b)).map(row=>[row[4],row[0]]).sort((c,d)=>(c[1]-d[1])*side)
 const inside=join(side*inner),outside=join(side*outer)
 const wallA=[inside,...entry,[eastLoop,23.875*side]],wallB=[outside,...exit,[eastLoop,44.23*side]]
 for(let p of [wallA,wallB])for(let j=1;j<p.length;j++)kerb(p[j-1],p[j])
 const roadEdge=[inside,...boundary(side*inner,side*outer),outside]
 const tip=[eastLoop-.183,side*32.886]
 const fan=[...roadEdge,...wallB.slice(1),[eastLoop,32.1*side],...wallA.slice().reverse()]
 for(let j=1;j<fan.length;j++)buildPatch([tip,fan[j-1],fan[j]].map(v=>position(v,0)),'University Avenue',road,M.ROAD,23,{upper:true,skin:1})
}
link(-1,19.82,42.38,[[-185.111,-21.572],[-182.959,-22.938],[-179.095,-23.541]],[[ -171.68,-41.89],[-170.144,-42.13],[-168.621,-43.066]])
link(1,19.943,38.17,[[-184.516,21.602],[-182.673,22.789],[-180.09,23.539]],[[-174.643,36.136],[-170.792,35.91],[-168.862,36.419],[-166.768,38.689],[-165.721,41.591]])
// Curb ramp and crossing at the parking lane between the northbound
// platform and the row of trees by Alma. Keep a continuous level walk.
for(let [x,z,X,Z]of [[-200.588,47.675,-187.01,51.089]]){
 slab([x,z],[X,z],[X,Z],[x,Z],.145,M.CONCRETE,0xbbb0a0,10,2)
}
// The sidewalk drops with the two outer exits. Carry its edges round
// through the beds alongside Alma, leaving a clear path off each ramp.
const toes=[]
function returnEdge(x,z,X,Z){
 deckEdges.push({x,z,X,Z})
 wall([x,z],[X,Z],.061,1)
}
for(let [z,Z] of [[-52.069,-coverLine],[coverLine,47.675],[51.089,84]]){
 const n=ceil((Z-z)/3.612)
 for(let i=0;i<n;i++)returnEdge(-200.588,mix(z,Z,i/n),-200.588,mix(z,Z,(i+1)/n))
}
returnEdge(-200.588,84,-209.029,84)
// Descend the last 2.65 m off the platform.
{
 const z=47.675,Z=51.089,at=-200.588
 buildPatch([[at,platformY,z],[at,platformY,Z],[at+2.647,.152,Z],[at+2.647,.152,z]],'Station exit',concrete,M.CONCRETE,9)
 for(let t of [z,Z]){
  const u=[at,t],v=[at+2.648,t]
  toes.push([u,v])
  wall(u,v,.052)
 }
}
const rail=0x384439
function edgeDetail(b,rows,l){
 const f=new Frame(b)
 for(let [a,c,h,back]of rows){
  const q=segment(b,...a,...c)
  q.box(0,h*.5,0,q.len+.016,h,.147,0xb4aa97,M.CONCRETE)
  if(l>0)q.box(0,h+.007,0,q.len+.016,.014,.129,0xd9cdb4,M.STONE)
 }
}
function handrails(b,posts,l){
 const f=new Frame(b)
 for(let [a,c]of posts){
  const p=[a[0],platformY,a[1]],q=[c[0],.152,c[1]]
  const top=(v,h)=>[v[0],v[1]+h,v[2]]
  b.quad(p,q,[c[0],.063,c[1]],[a[0],.063,a[1]],concrete,M.CONCRETE)
  f.beam(top(p,.041),top(q,.041),.091,.122,0xc8bdaf,M.CONCRETE)
  for(let k of [0,.5,1])f.pole(mix(a[0],c[0],k),a[1],mix(platformY,.152,k),.926,.028,0x848380,M.METAL)
  for(let h of [.595,.927])f.pipe(top(p,h),top(q,h),.024,0x969488,M.METAL)
 }
}
function edgeFence(b,edges,l){
 const f=new Frame(b)
 for(const {x,z,X,Z} of edges){
  const a=[x,.261,z],c=[X,.261,Z],n=hypot(X-x,Z-z)
  f.beam(a,c,.412,.093,0xac9e86,M.CONCRETE)
  for(const y of [.519,.711,1.324,1.641])f.pipe([x,y,z],[X,y,Z],y>1.6?.043:.027,rail,M.METAL)
  if(l>0){
   const N=ceil(n/.135)
   for(let j=0;j<N;j++){
    let k=(j+.53)/N
    f.box(mix(x,X,k),1.068,mix(z,Z,k),.017,1.093,.02,rail,M.METAL)
   }
  }
 }
 for(let j=0;j<edges.length;j++){
  const {x,z}=edges[j]
  if(j&&hypot(edges[j-1].x-x,edges[j-1].z-z)<1.4)continue
  f.pole(x,z,.42,1.265,.047,rail,M.METAL)
  if(l)f.pole(x,z,1.668,.053,.056,0x555546,M.METAL)
 }
}
export function almaAtStation(insert){
 const bins=new Map()
 for(let row of kerbs){
  let key=Math.floor(row[0][1]/42)
  if(!bins.has(key))bins.set(key,[])
  bins.get(key).push(row)
 }
 for(let [i,p]of bins)insert(-185,i*42+21,edgeDetail,p,35)
 for(let i=-3;i<=2;i++){
  const rows=deckEdges.filter(p=>Math.floor((p.z+p.Z)/72)===i)
  if(rows.length)insert(-203.792,i*36+18,edgeFence,rows,22)
 }
 for(let pair of toes)insert(-199.266,pair[0][1],handrails,[pair],2.61)
}
