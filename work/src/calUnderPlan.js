// Two crossings a block apart. California Avenue passes under *both*
// Alma and the railway, while the station passage joins the platforms.
// Build the map, nav surfaces, tunnel walls and openings from one survey.
import {T} from './mesh.js'
import {bowdenPaths,bowdenWalk} from './bowdenPlan.js'
import {M,clamp,mix} from './palette.js'
import {buildPatch,position,between,ribbon,pathLevel,wall,paving as pavement,edgeWalls} from './pathPaving.js'
import {calOffset,parkHead,parkMouth,almaMouth,almaHead,point,opening,half,upperPlaza,plazaEntries,westRamp,eastRamp,westCourt} from './calUnderCuts.js'

export const parkY=.153,platformY=.455,low=-4.106
export const street='California Avenue Tunnel',passage='California Avenue Station Underpass'
const under=name=>({street:name,grade:(x,z)=>pathLevel(x,z,true)?.y??low})
const main=under(street),station=under(passage)
let enabled=false,installed=null
function here(x,z){
 return enabled&&(z>2483&&z<2498&&x> -235&&x< -134||z>2565&&z<2647&&x> -210&&x< -183)&&pathLevel(x,z,true)
}
export const calUnderAt=(x,z)=>here(x,z)?z<2500?main:station:null
export const overCalUnder=(x,z)=>!!here(x,z)?.q?.roofed

const center=([z,x,X])=>[(x+X)/2,z]
const cross=([z,x,X])=>[[x,z],[X,z]]
const [WN,WR,WL]=westRamp.map(center),[EN,ER,EL]=eastRamp.map(center)
const map=(x,z)=>[x,z+calOffset]
const westToe=map(-202.337,2630.931),eastToe=map(-184.664,2630.656),turn=map(-206.475,2630.926)
// Cartographic centerlines. A dashed line means a covered portion, not
// every below-grade patch. The little west stair has three separate runs.
const mainLine=(points,tunnel=false,w=half*2)=>({name:street,w,points,tunnel})
const platformLine=(points,tunnel=false,w=2.24)=>({name:passage,w,points,tunnel})
export const calUnderPaths=[
 ...bowdenPaths,
 mainLine([[-268.388,2479.56],[-265.532,2483.801],[-263.042,2486.503],[-257.094,2490.252],[-241.007,2494.047],point(parkHead)]),
 mainLine([[-254.667,2496.161],[-245.47,2494.878],[-241.007,2494.047]],false,2.05),
 mainLine([[-241.007,2494.047],[-237.614,2495.877],[-234.626,2496.86],[-228.769,2497.869],[-222.404,2497.476],[-216.985,2496.995],[-214.749,2497.461],[-214.134,2498.114]],false,2.24),
 mainLine([point(parkHead),point(parkMouth)]),
 mainLine([point(parkMouth),point(almaMouth)],true),
 mainLine([point(almaMouth),point(almaHead)]),
 mainLine([point(almaHead),[-134.38,2486.48],[-134.46,2485.36],[-135.54,2483.21],[-135.796,2481.30],map(-136.371,2472.23)],false,2.11),
 platformLine([map(-200.337,2563.776),map(-204.013,2563.85),WN,WR]),
 platformLine([WR,WL],true),
 platformLine([WL,map(-203.523,2626.737),map(-202.362,2629.089),westToe,map(-201.575,2630.931)]),
 platformLine([map(-201.575,2630.931),map(-185.813,2630.656)],true,2.85),
 platformLine([westToe,turn,map(-207.456,2625.426),map(-208.58,2623.055)]),
 platformLine([turn,map(-207.344,2636.055),map(-209.267,2637.541)]),
 platformLine([map(-186.791,2563.267),map(-184.529,2563.283),EN,ER]),
 platformLine([ER,EL],true),
 platformLine([EL,eastToe,center(eastRamp[5]),map(-184.726,2644.678),map(-187.212,2644.736)]),
 platformLine([map(-185.813,2630.656),eastToe],false,2.85)
]

// Keep the surveyed 12.2% down grades. The local datum is flat outside
// the crossing, so let the difference between the actual east and west
// street elevations taper out beside the short, level apron at Alma.
export const sections=[
 [parkHead,parkY],[-233.561,.096],[-208.115,-3.008],[parkMouth,-3.062],
 [almaMouth,-2.842],[-160.421,-2.792],[-138.213,.071],[-137.251,parkY],[almaHead,parkY]
]
export function depth(x){
 for(let i=1;i<sections.length;i++){
  const [X,h]=sections[i]
  if(x>X)continue
  const [a,y]=sections[i-1]
  return mix(y,h,clamp((x-a)/(X-a)))
 }
 return parkY
}
// Two staggered sets of blue walk-bike rails. Preserve a through line
// for a walking bicycle and for the navigator's 75 cm sampling grid.
export const maze=[
 [-197.778,-1,.102],[-194.014,1,.11],
 [-174.465,1,.223],[-172.249,-1,.097]
]
export const flight=[],bays=[],skirts=[],bridges=[],planters=[]
const brown=0xbdb5a7,stone=0xb9b4ac
function floor(points,y,name,color,material,weight,options={},holes=[]){
 const v=p=>p.map(([x,z])=>new T.Vector2(x,z))
 const all=points.concat(...holes)
 for(const tri of T.ShapeUtils.triangulateShape(v(points),holes.map(v))){
  buildPatch(tri.map(i=>position(all[i],y)),name,color,material,weight,options)
 }
}
function plazaRamps(){
 const panel=(points,c=0xb8aea2,mat=M.CONCRETE)=>buildPatch(points,'California Avenue Plaza',c,mat,10)
 const at=(a,b,t)=>a.map((x,i)=>(1-t)*x+t*b[i])
 const raised=p=>position(p,parkY)
 for(const strip of plazaEntries){
  for(let i=1;i<strip.length;i++){
   const a=strip[i-1],b=strip[i]
   const y=p=>p.low?.026:parkY
   // Terrain uses a millimetre grid. Keep the foot a few millimetres
   // into the road so no thin strip can report grass height at a seam.
   const foot=p=>position(p.low?at(p.toe,p.lip,-.008):p.toe,y(p))
   const sample=(s,t)=>at(position(s.lip,y(s)),raised(s.top),t)
   panel([foot(a),foot(b),sample(b,0),sample(a,0)],0x968c81)
   if(!a.low||!b.low){
    panel([sample(a,0),sample(b,0),raised(b.top),raised(a.top)])
    continue
   }
   // The detectable strip is embedded flush with the slope.
   for(const [j,k] of [[0,.083],[.083,.465],[.465,1]]){
    const warning=j===.083
    panel([sample(a,j),sample(b,j),sample(b,k),sample(a,k)],
          warning?0x938a7e:0xbeb6a8,warning?M.AGGREGATE:M.CONCRETE)
   }
  }
 }
}
function streetCut(){
 plazaRamps()
 floor(upperPlaza,parkY,'California Avenue Plaza',0xb7a896,M.CONCRETE,10,{},[opening(parkHead,parkMouth,half+.046)])
 for(let i=1;i<sections.length;i++){
  const [x,y]=sections[i-1],[X,h]=sections[i]
  const roofed=x===parkMouth
  ribbon(point(x,-half),point(x,half),point(X,half),point(X,-half),y,h,
   street,brown,M.CONCRETE,9,{lower:true,roofed,ao:roofed?.84:1})
  for(let side of [-half,half])wall(point(x,side),point(X,side),.061,roofed?-1:0)
 }
 for(let x of [parkMouth,almaMouth])wall(point(x,-half),point(x,half),.09,1)
 for(let [x,s,end] of maze)wall(point(x,s*half),point(x,s*end),.057,-1)
}
// Vertical faces, rails, collision and step edges share endpoints. Side
// walls underneath a platform are deliberately absent at platform level.
const skirt=(a,b,y,h,head=platformY,kind='rail',layer=0)=>{
 wall(a,b,.068,layer)
 skirts.push({a,b,y,h,head,kind})
}
const crosscut=(a,b,kind)=>{
 wall(a,b,.077,1)
 bridges.push({a,b,kind})
}
const paving=(a,b,y,h,roofed=false,weight=10,color=stone)=>{
 ribbon(a[0],a[1],b[1],b[0],y,h,passage,color,M.CONCRETE,weight,{lower:true,roofed,ao:roofed?.79:.96})
}
const section=(a,b,t)=>a.map((p,i)=>between(p,b[i],t))
function northRamp(rows,east){
 const z=rows[0][0],roof=rows[1][0],end=rows[2][0]
 // The 3DEP returns show six ~8.25% runs with level breaks, one break
 // just inside the covered deck. Interpolate the widths on each side.
 const edge=s=>s<=roof?section(cross(rows[0]),cross(rows[1]),(s-z)/(roof-z)):
                   section(cross(rows[1]),cross(rows[2]),(s-roof)/(end-roof))
 const stops=[[z,platformY]],rest=1.373,len=(end-z-rest*5)/6
 for(let j=1;j<=6;j++){
  const at=z+j*len+(j-1)*rest,h=mix(platformY,low,j/6)
  stops.push([at,h])
  if(j<6)stops.push([at+rest,h])
 }
 const at=stops.findIndex(([s])=>s>=roof)
 const [s,y]=stops[at-1],[S,h]=stops[at]
 if(S-roof>.00001)stops.splice(at,0,[roof,mix(y,h,(roof-s)/(S-s))])
 for(let j=1;j<stops.length;j++){
  const [u,Y]=stops[j-1],[v,H]=stops[j],under=u>=roof
  const a=edge(u),b=edge(v)
  paving(a,b,Y,H,under)
  bays.push({a,b,y:Y,h:H,under,east})
  for(let i=0;i<2;i++){
   const kind=under?'under':east&&i?'fence':'rail'
   skirt(a[i],b[i],Y,H,platformY,kind,under?-1:0)
  }
 }
 crosscut(...cross(rows[1]),'ramp')
 crosscut(...cross(rows[2]),'ramp')
}
// Each tread is the same patch for collision, routing and concrete.
function climb(a,b,y,h,n,style,side=null){
 const marks=[]
 const row=i=>{
  const p=section(a,b,i/n)
  if(side){
   const {k,jog}=side
   p[1]=i<=k?between(a[1],jog,i/k):between(jog,b[1],(i-k)/(n-k))
  }
  return p
 }
 for(let i=0;i<n;i++){
  const A=row(i),B=row(i+1),H=mix(y,h,(i+1)/n)
  paving(A,B,H,H,false,17,i%2?0xaca696:0xb5b0a1)
  marks.push({a:A,b:B,y:mix(y,h,i/n),h:H})
 }
 flight.push({a,b,y,h,marks,style})
}
const bridgeWest=[westCourt[4],westCourt[5]]
const bridgeEast=[cross(eastRamp[3])[0],cross(eastRamp[4])[0]]
export const bore=[bridgeWest,bridgeEast]
function eastSide(){
 const top=cross(eastRamp[2]),u=cross(eastRamp[3]),v=cross(eastRamp[4]),end=cross(eastRamp[5])
 const a=section(v,end,.124),b=section(v,end,.498),c=section(v,end,.651)
 const h=mix(low,platformY,.52)
 paving(top,u,low,low)
 paving(u,v,low,low)
 paving(v,a,low,low)
 climb(a,b,low,h,14,'east')
 paving(b,c,h,h)
 climb(c,end,h,platformY,13,'east')
 skirt(top[0],u[0],low,low)
 skirt(v[0],end[0],low,low)
 skirt(top[1],u[1],low,low,platformY,'fence')
 skirt(u[1],v[1],low,low,platformY,'fence')
 skirt(v[1],end[1],low,low,platformY,'fence')
}
function westSide(){
 const w=westCourt,p=westRamp.slice(2).map(cross)
 for(let i=1;i<p.length;i++){
  paving(p[i-1],p[i],low,low)
  skirt(p[i-1][1],p[i][1],low,low)
  skirt(p[i-1][0],p[i][0],low,low,low+.949,'bed')
 }
 const foot=[p[3][0],[-203.115,w[5][1]]]
 const top=[[-205.217,w[4][1]],[-205.217,w[5][1]]]
 const back=[4,5].map(i=>between(w[14],w[13],(w[i][1]-w[14][1])/(w[13][1]-w[14][1])))
 const landing=low+1.579
 paving(foot,bridgeWest,low,low)
 climb(foot,top,low,landing,9,'central')
 paving(top,back,landing,landing)
 for(const side of [0,1]){
  const a=[top[side],back[side]],b=side?[w[11],w[12]]:[w[16],w[15]]
  const jog=w[14-side],k=side?12:14
  climb(a,b,landing,platformY,17,'fork',{k,jog})
  skirt(foot[side],top[side],low,low,landing+.08,'riser')
  skirt(a[0],b[0],landing,landing,platformY,'riser')
  const H=mix(landing,platformY,k/17)
  skirt(a[1],jog,landing,H)
  skirt(jog,b[1],H,platformY)
 }
 skirt(back[0],back[1],landing,landing)
 // The low planting pockets each side of the central flight tuck under
 // the two branching runs. The larger garden sits up at platform level.
 const lip=low+.949
 const tip=between(top[1],w[11],.877)
 const north=[...p.map(([l])=>l),top[0],w[16],w[17]]
 const south=[w[5],w[6],w[7],w[8],tip,top[1],foot[1]]
 planters.push([north,lip],[south,lip],[[w[8],w[9],w[10],w[11],tip],platformY])
 skirt(w[5],foot[1],low,low,lip,'bed')
 for(let i=5;i<8;i++)skirt(w[i],w[i+1],lip-.025,lip-.025)
 skirt(w[8],tip,lip-.025,lip-.025)
 for(let i=8;i<11;i++)skirt(w[i],w[i+1],.014,.014)
 skirt(w[16],w[17],lip-.025,lip-.025)
 skirt(w[17],w[0],lip-.025,lip-.025)
}
// The west stair and upper end of the ramp open on the station side
// of the parking lot. Carry the platform across the top landings and
// taper the outside edge down to the asphalt, following its actual kerb.
function westWalk(){
 const w=westCourt
 const lane=[[-208.97,2560.728],[-209.095,2567.246],[-207.386,2570.284],
  [-207.333,2576.526],[-207.488,2619.461],[-209.969,2623.374],[-210.008,2643.655],
  [-209.838,2644.175],[-209.529,2644.529],[-209.074,2644.801],[-208.559,2644.969],
  [-208.126,2644.909],[-207.505,2644.655],[-205.831,2643.016]]
 const rim=lane.map(([x,z])=>map(x,z))
 const inset=[[-207.421,2560.465],[-207.474,2567.124],[-206.517,2570.284],
  [-206.48,2576.526],[-206.535,2619.461],[-208.915,2623.374],[-208.947,2642.729],
  [-208.882,2642.959],[-208.740,2643.138],[-208.511,2643.295],[-208.149,2643.305],
  [-207.899,2643.238],[-207.643,2643.087],[-205.893,2641.936]].map(p=>map(...p))
 const right=[map(-203.63,2556.09),map(-202.89,2563.83),cross(westRamp[0])[1],
  ...westRamp.slice(0,3).map(t=>cross(t)[0]),...w.slice(10).reverse(),
  map(-204.237,2640.808),map(-204.267,2643.474)]
 const name='California Avenue Station'
 floor([...right,...inset.slice().reverse()],platformY,name,stone,M.CONCRETE,10)
 for(let i=1;i<rim.length;i++)ribbon(rim[i-1],rim[i],inset[i],inset[i-1],.139,platformY,name,stone,M.CONCRETE,11)
 for(let [i,p]of [[0,right[0]],[13,right.at(-1)]]){
  buildPatch([position(p,platformY),position(inset[i],platformY),position(rim[i],.139)],
   name,stone,M.CONCRETE,11)
 }
}
function stationCut(){
 westWalk()
 northRamp(westRamp,false)
 northRamp(eastRamp,true)
 paving(bridgeWest,bridgeEast,low,low,true)
 for(let i=0;i<2;i++)skirt(bridgeWest[i],bridgeEast[i],low,low,platformY,'crossing',-1)
 crosscut(...bridgeWest,'passage')
 crosscut(...bridgeEast,'passage')
 eastSide()
 westSide()
}
// Map previews may open more than one survey in the same JS process.
// Register spatial queries just once. Detach the render and barrier
// lists on an older map and hide these triangles from either path level.
export function prepareCalUnder(data){
 const active=!!data?.oldPaloAlto
 if(enabled===active)return
 enabled=active
 if(!installed){
  const p=pavement.length,w=edgeWalls.length
  streetCut()
  stationCut()
  bowdenWalk()
  const rows=pavement.slice(p)
  installed={rows,walls:edgeWalls.slice(w),flags:rows.map(q=>[q.lower,q.roofed])}
  return
 }
 const {rows,walls,flags}=installed
 for(let i=0;i<rows.length;i++){
  rows[i].lower=active?flags[i][0]:false
  rows[i].roofed=active?flags[i][1]:true
 }
 for(const [all,ours]of [[pavement,rows],[edgeWalls,walls]]){
  if(active)all.push(...ours)
  else{
   const old=new Set(ours)
   for(let i=all.length-1;i>=0;i--)if(old.has(all[i]))all.splice(i,1)
  }
 }
}
