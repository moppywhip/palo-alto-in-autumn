// Embarcadero in the Village frame. The two junctions share one road
// alignment but the school crossing is at the EAST signal by the market.
// The western intersection is a pair of skew vehicle driveways.
import {villagePos as P,villageLocal,villageAngle,southLandings} from './villagePlan.js'
import {surveyAprons} from './surveyAprons.js'
import {bounds} from './mesh.js'
import {buildPatch} from './pathPaving.js'
import {M,pi,cos,sin,abs,mix} from './palette.js'

const drive='Los Trancos Lane',market='Hummingbird Way'
export const turn=[171.209095,131.302296],west=-.029098476,east=.072091594
export const cross=78.656
export function eastPoint(x,z=0){
 return [turn[0]+x*cos(east)-z*sin(east),turn[1]+x*sin(east)+z*cos(east)]
}
// Distances from the signal axis back to each respective limit line.
export const embarcaderoLights=[
 [...P(...turn),11.887,16.763],
 [...P(...eastPoint(cross)),6.663,11.121]
]
export const marketAprons=[
 [...eastPoint(cross,-6.8),east+pi,2.793,2.058,.673],
 [...eastPoint(cross,6.8),east,2.793,2.058,.673],
 [...eastPoint(cross+5.288,-6.8),east+pi,2.142,2.063,.574]
]
export const throat=[157.824,171.6498,182.631],lip=x=>124.5164+(x-throat[1])*(x<throat[1]?-.028847:.072245)
export const schoolAprons=[
 [166.098,142.399,pi/2,1.524,1.448,.341],
 [177.829,142.909,-pi/2,1.408,1.281,.361]
]
// The two sides of the signal belong to different survey tiles. The
// newer drive maintains the full width of the approach at the mouth.
function schoolCorners(city){
 const row=(x,z,n)=>city.s.find(([,p])=>p[0]===x&&p[1]===z&&p.length===n)
 const a=row(-380,761.79,22),b=row(-380.35,783.08,24)
 const pavement=row(-380,782.68,16),margin=row(-386.13,778.02,16)
 const toCampus=row(-385.015,802.332,24),towerWalk=row(-391.833,780,8)
 const c=city.s.filter(([,p])=>p[0]===-380&&p[1]===782.68&&p.length===10)
 const d=row(-380,782.68,28),e=row(-386.13,778.02,24)
 const f=row(-420,840,208)
 const k=city.k.find(p=>p[0]===-381.465&&p[1]===785.114)
 const h=city.k.find(p=>p[0]===-387.4&&p[1]===773.17)
 if(!a||!b||!toCampus||!towerWalk||!c.length||!pavement||!margin||!d||!e||!f||!k||!h)return
 const left=P(166.098,145.04),right=P(177.829,145.123)
 const w=[P(166.098,139.363),P(165.986,138.884),P(165.655,138.526),P(165.161,138.325)]
 const r=[P(177.829,140.718),P(178.004,140.309),P(178.481,139.819),P(179.427,139.123),P(180.642,138.805)]
 const edge=P(180.566,145.308),tip=P(180.589,144.226)
 a[1]=[...a[1].slice(0,2),...r.flat(),...a[1].slice(12)]
 b[1]=[...r[0],...b[1].slice(4,12),...w.slice().reverse().flat(),...left,...right]
 for(let p of c)p[1]=[...right,...edge,...tip]
 pavement[1]=[...r[0],...right,...edge,...pavement[1].slice(4,8),...r.slice(1).reverse().flat()]
 margin[1]=[...w.flat(),...margin[1].slice(8,14),...left]
 d[1]=[...r[0],...right,...tip,...P(180.678,143.553),...P(181.004,143.037),...P(181.527,142.747),...P(182.025,142.716),
  ...d[1].slice(16,20),...r.slice(1).reverse().flat()]
 e[1]=[...w.flat(),...e[1].slice(8,14),...P(161.671,143.892),...P(161.987,144.171),...towerWalk[1].slice(4,6),...towerWalk[1].slice(2,4),...left]
 toCampus[1].splice(8,6,...edge,...right,...P(178.502,158.134),...P(178.668,158.857),...P(179.051,159.484))
 f[1].splice(130,4,...right)
 k.splice(0,12,...right,...r.flat())
 h.splice(2,10,...w.slice().reverse().flat(),...left)
 // Two old plane-tree positions are clear pavement in the later
 // point cloud and orthophoto, one in the turn lane itself.
 city.t=city.t.filter(t=>!(t[0]===-378.5&&t[1]===781.6||t[0]===-373.3&&t[1]===784.4))
}
const zStart=120.488
function clip(loop,value){
 const out=[]
 for(let i=0;i<loop.length;i++){
  const p=loop[i],q=loop[(i+1)%loop.length],u=value(...p),v=value(...q)
  if(u>=0)out.push(p)
  if((u>=0)!==(v>=0)){
   const t=u/(u-v)
   if(t>.000001&&t<.999999)out.push([mix(p[0],q[0],t),mix(p[1],q[1],t)])
  }
 }
 return out
}
const near=p=>{
 const [x,z,X,Z]=bounds(p)
 return x< -358&&X> -394&&z<783&&Z>745
}
export function southernVillageSurvey(city){
 schoolCorners(city)
 // Replace the flush returns either side of the road bend by one
 // wide dip. The notch spans several survey tiles and two curb strokes.
 const [a,,b]=throat
 city.cutwalk??={}
 city.cutcurb??={}
 city.k.forEach((p,i)=>{
  if(p.length===14){
   const [x,z]=villageLocal(p[0],p[1])
   if(abs(x-199.68)<.015&&abs(z-160.15)<.015)city.cutcurb[i]=[[...p.slice(0,2),...P(208.71,155.784)]]
   return
  }
  if(p.length!==4||!near(p))return
  const [x,z]=villageLocal(p[0],p[1]),[X,Z]=villageLocal(p[2],p[3])
  if(abs(z-lip(x))>.022||abs(Z-lip(X))>.022)return
  if(x>b&&X<b)city.cutcurb[i]=[[p[0],p[1],...P(b,lip(b))]]
  if(x>a&&X<a)city.cutcurb[i]=[[...P(a,lip(a)),p[2],p[3]]]
 })
 city.s.forEach((row,i)=>{
  const [kind,p]=row
  if(!(kind===0||kind===2||kind===5)||row.length>2||!near(p))return
  let loop=Array.from({length:p.length/2},(_,i)=>villageLocal(p[i*2],p[i*2+1]))
  if(!loop.some(([x,z])=>x>147&&x<195&&z>120.5&&z<126.1&&(abs(z-lip(x))<.055||x>a&&x<b)))return
  const patches=[]
  for(const side of [x=>x-a,x=>b-x,(_,z)=>z-zStart,(_,z)=>126.1-z]){
   const piece=clip(loop,(x,z)=>-side(x,z))
   if(piece.length>=3)patches.push([kind,piece.flatMap(p=>P(...p))])
   loop=clip(loop,side)
  }
  if(loop.length>=3)city.cutwalk[i]=patches
 })
 surveyAprons(city,[...marketAprons,...schoolAprons].map(([x,z,a,...r])=>[...P(x,z),villageAngle+a,...r]),'Embarcadero')
}

function patch(tag,m,c,skin,w,...points){
 buildPatch(points.map(([x,z,y])=>{
  const [u,v]=P(x,z)
  return [u,y,v]
 }),tag,c,m,w,{skin})
}
const paving=0xbeb6a8,road=0x595658
const [a,mid,b]=throat,stations=[a,a+.82,mid,b-.82,b]
for(let i=1;i<stations.length;i++){
 const x=stations[i-1],X=stations[i]
 const apron=(m,c,w,...p)=>patch(drive,m,c,5,w,...p)
 // A low flare meets the existing sidewalk at either end.
 apron(M.AGGREGATE,paving,12,
  [x,lip(x),i===1?.14:.022],[X,lip(X),i===4?.14:.022],
  [X,zStart,.152],[x,zStart,.152])
 apron(M.ROAD,road,17,
  [x,zStart,.152],[X,zStart,.152],[X,116.998,.175],[x,116.998,.175])
}
// Connect the old scored concrete at the lot edge to the ramp on the
// market side. The divider stops short of the transverse walk.
const way=(m,c,s,w,...p)=>patch(market,m,c,s,w,...p)
way(M.CONCRETE,0xc1b9ac,2,10,[236.07,114.219,.178],[253.183,114.219,.178],[253.183,117.413,.178],[236.07,117.413,.178])
way(M.CONCRETE,0xb8af9f,2,10,[247.416,117.413,.178],[253.183,117.413,.178],[253.183,124.285,.17],[247.416,124.285,.17])
way(M.CONCRETE,paving,2,10,[247.416,124.285,.17],[253.183,124.285,.17],[253.183,127.275,.146],[247.416,127.275,.146])
way(M.ROAD,road,5,19,[253.183,114.219,.178],[258.064,114.219,.178],[259.311,125.79,.17],[253.183,125.79,.17])
way(M.AGGREGATE,paving,2,12,[253.183,125.79,.17],[259.311,125.79,.17],[259.311,127.94,.149],[253.183,127.94,.149])
// A slightly paler asphalt bed under the high-visibility school stripes.
for(const [u,U,w]of [[-2.047,-1.245,22],[-1.245,1.245,10],[1.245,2.047,22]]){
 way(M.ROAD,0x615d59,1,w,...[[u,-6.62],[U,-6.62],[U,6.62],[u,6.62]].map(([x,z])=>[...eastPoint(x+cross,z),.008]))
}
// Fan out on the campus side around the mature tree, meeting the
// service crossing without a break in the strip of pavement.
const landing=(...ps)=>patch('Arts center',M.CONCRETE,paving,2,10,...ps)
const [u,v]=eastPoint(cross,8.88)
const e=[u-1.99,v-.138,.146],f=[u+1.983,v+.154,.146]
landing(e,f,[255.683,149.715,.161],[251.862,149.852,.161])
landing([251.862,149.852,.161],[255.683,149.715,.161],[256.201,150.541,.159],[257.259,153.388,.149],[254.993,153.688,.151])

export const walkDepth=1.467
for(const [x,z,X,Z] of southLandings){
 const a=Math.atan2(Z-z,X-x),u=walkDepth*sin(a),v=walkDepth*cos(a)
 patch(drive,M.CONCRETE,paving,2,10,
  [x,z,.278],[X,Z,.278],[X-u,Z+v,.167],[x-u,z+v,.167])
}

// Behind the performing arts center the gray municipal pavement
// narrows into a curving access lane. Transition into the asphalt
// before the end of the last roadway tile, and back at the crossing.
export const serviceDrive=[
 [208.71,155.1,155.784,.013],[210.05,152.39,155.448,.148],[213.02,150.604,155.786,.149],
 [215.03,149.638,155.976,.149],[217.71,149.279,156.188,.149],
 [218.659,149.294,156.229,.15],[220.55,149.428,156.346,.15],
 [223.415,149.553,156.598,.15],[226.317,149.786,157.162,.15],
 [229.243,150.242,157.706,.15],[251.55,154.48,161.984,.15],
 [253.343,154.81,162.303,.15],[254.123,155.155,162.414,.15],
 [254.526,155.54,162.517,.15],[254.967,156.157,162.589,.15],
 [255.324,156.878,162.634,.15],[258.42,161.8,163.275,.148]
]
for(let i=1;i<serviceDrive.length;i++){
 const [x,top,base,h]=serviceDrive[i-1],[X,T,B,H]=serviceDrive[i]
 patch('Arts center',M.ROAD,0x696561,1,19,[x,top,h],[X,T,H],[X,B,H],[x,base,h])
}
