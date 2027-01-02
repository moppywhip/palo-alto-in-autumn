import {fieldMap} from './calMayfieldPlan.js'
import {mallMap} from './stanfordMall/index.js'
import {alongTrack,bankCrossings} from './trackWalk.js'
import {point,ramps} from './homerPlan.js'
import {stops,subwayStart} from './stationPlan.js'
import {center} from './depotPlan.js'
import {railEntry} from './villagePlan.js'
import {bridges} from './creekPlan.js'
import {limits} from './grounding.js'
import {trackCenter,trackX} from './track.js'
import {calEdge,calStop} from './caltrainPlan.js'
import {calUnderPaths} from './calUnderPlan.js'
import {TAU,sin,cos,hypot,abs} from './palette.js'
import {campusEdge,terraceEdge,connected} from './campusBoundary.js'
import {inbound,ovalWalk} from './stanfordWalk.js'
import {seneca,bryant,lowell,evergreen,southCampusEdge,oxford,california,platforms,grant,southPark,sheridan,sheridanGardens,mayfield,oregon,southernEnds,southLimit,inOldPaloAlto,westOfBryant} from './oldPaloAltoBounds.js'

export const mapSheet=connected?[-3328,-960,4416,3520]:[-704,-960,1792,2560]
export const streetNames=[
 ['Palo Alto Ave',-44,-581.99,-.043,.58],['Palo Alto Ave',493,-658.58,-.45,.54],
 ['Middlefield Rd',836,-542,1.235,.58],['Sand Hill Rd',-422,-698.5,.142,.54],
 ['Willow Pl',366,-739.52,-.412,.96],['SAN FRANCISQUITO CREEK',14,-611,.02,.674,1],
 ['MENLO PARK',132,-823.4,0,.253,1],['DOWNTOWN NORTH',318,-376.2,0,.44,1],
 ['University Ave',306,0,0,0],['Lytton Ave',204,-142,0,.51],['Hamilton Ave',302,142,0,.45],
 ['Forest Ave',267,283,0,.41],['Homer Ave',260,423,0,.54],['Channing Ave',408,562,0,.41],
 ['Addison Ave',111,703,0,.53],['Lincoln Ave',420,843,0,.49],['Kingsley Ave',233,984,0,.47],
 ['Churchill Ave',-66,1404,0,.54],['Everett Ave',252,-283,0,.56],
 ['Emerson St',0,618,-1.571,.81],['High St',-85,307,-1.571,.82],
 ['Bryant St',170.7,324,-1.571,.87],['Bryant St',170.7,1093,-1.571,.82],
 ['Waverley St',341.5,825,-1.571,.82],['Cowper St',512.7,345,-1.571,.64],
 ['Webster St',683,689,-1.571,.78],['Ramona St',85,109,-1.571,1.55],
 ['Embarcadero Rd',-89,977,.564,.42],['El Camino Real',-359,531,-1.571,.36],
 ['Palm Drive',-578,93,-.399,.59],['University Circle',-287,30,-.43,1.82],
 ['Embarcadero Bike Path',-220,676,-1.571,.88],['Alma St',-176,253,-1.571,1.55],
 ['CALTRAIN',trackCenter(314),314,-1.571,.3],['DOWNTOWN',250,209,0,0,1],
 ['PROFESSORVILLE',359,898,0,0,1],['PALY',-447,1061,0,0,1],
 ...(connected?[
  ['STANFORD',-1753,347,0,0,1],['MEDICAL CENTER',-1685,-243,0,.27,1],
  ['ARBORETUM',-974,104,-.399,.28,1],['ATHLETICS',-1114,1036,0,.38,1],
  ['LAKE LAGUNITA',-2576,398,-.22,.37,1],['WHITE PLAZA',-2074,896,-.408,.74,1],
  ['MAIN QUAD',-1904,667,-.401,1.42,1],['THE OVAL',-1641,549,-.403,1.37,1],
  ['Escondido Mall',-1832,941,1.16,1.1],['Campus Drive',-1150,378,1.105,1.02],
  ['Arboretum Road',-834,48,1.37,.56],['Galvez Street',-1030,863,1.156,.73],
  ['Palm Drive',-1170,346,-.404,.355],['Serra Mall',-1795,784,1.164,.84],
  ['Lomita Drive',-1409,285,-.407,1.1],['Museum Way',-1405,361,1.16,1.42],
  ['El Camino Real',-504,823,-1.421,.72],['Quarry Road',-639,-263,.043,.68]
 ]:[['STANFORD',-516,343,0,.34,1]]),['HERITAGE PARK',262,489,0,.97,1]
]
function sheetFor(data){
 if(!data.oldPaloAlto)return mapSheet
 const left=connected?-3328:data.collegeTerrace?-2112:-1280
 return [left,-960,(data.seneca?1408:1088)-left,3904]
}
const senecaLabels=[
 ['CRESCENT PARK',1072,202,0,.52,1],
 ['Seneca St',1196.7,354,-1.571,.71],['Guinda St',1025.94,70,-1.571,.75],
 ['University Ave',1113,.21,0,.7],['Hamilton Ave',1112,142.72,0,.89],
 ['Forest Ave',1113,283.1,0,.78],['Homer Ave',1101,423.1,0,.98],
 ['Boyce Ave',1137,465.2,-.664,1.11]
]

// Use the measured street direction, including the skewed blocks west
// of Caltrain. Prefer a long, uninterrupted run to a junction stub.
function southernLabels(data){
 const roads=new Map()
 for(const [name,,,,,,p] of data.r){
  if(!name||!/(Street|Avenue|Boulevard|Road|Way|El Camino Real)$/.test(name))continue
  for(let i=2;i<p.length;i+=2){
   const x=(p[i]+p[i-2])*.5,z=(p[i+1]+p[i-1])*.5
   if(z<bryant[1]+24||!inOldPaloAlto(x-15,z-15)||!inOldPaloAlto(x+15,z+15))continue
   const dx=p[i]-p[i-2],dz=p[i+1]-p[i-1],length=hypot(dx,dz)
   // On California Avenue the longest single segment is the old
   // station loop. Put the name on the shops and the bikeway instead.
   const focus=name==='California Avenue'?-556:name==='North California Avenue'?120:x
   const score=length/(1+abs(x-focus)/110)
   if(length<6||roads.get(name)?.score>=score)continue
   const major=name.endsWith('California Avenue')||name==='Bryant Street'
   const angle=Math.atan2(dz,dx)
   const a=abs(dx)<.01*abs(dz)?-Math.PI/2:angle>=Math.PI/2?angle-Math.PI:angle< -Math.PI/2?angle+Math.PI:angle
   const short=name.replace(/^North /,'N ').replace(/^South /,'S ')
    .replace(/ Street$/,' St').replace(/ Avenue$/,' Ave').replace(/ Boulevard$/,' Blvd')
    .replace(/ Road$/,' Rd')
   roads.set(name,{score,label:[short,x,z,a,major?.4:.87]})
  }
 }
 return [['OLD PALO ALTO',96,1894,0,.18,1],
  ['SOUTHGATE',-387,1535,0,.53,1],['EVERGREEN PARK',-489,2023,-.08857,.42,1],
  ...(data.collegeTerrace?[
   ['COLLEGE TERRACE',-1489,2282,-.083,.24,1],
   ['Werry Park',-1677,2290,-.083,1.05,1],['Weisshaar Park',-1658,2500,-.083,1.05,1],
   ['Stanford Ave',-1390,2164,-.083,.62],['California Ave',-1615,2597,-.083,.78]
  ]:[]),
  ['Peers Park',-264.5,1978,-.671,.68,1],
  ['California Ave Station',trackCenter(calStop,true),calStop,-Math.PI/2,.82],
  ['MAYFIELD',-856.45,2823.56,-.08857,.655,1],
  ...Array.from(roads.values(),r=>r.label)]
}
export function mapGuide(data){
 if(!data.oldPaloAlto)return {lines:streetNames,mapSheet}
 return {lines:[...streetNames,...southernLabels(data),...(data.seneca?senecaLabels:[])],
  mapSheet:sheetFor(data),seneca:data.seneca?seneca:undefined,bryant,lowell,evergreen,oxford,california,platforms,grant,southernEnds}
}
export function baseMap(ctx,data,drawCampus){
 const [x,z,w,h]=sheetFor(data)
 const scale=ctx.canvas.width/w
 ctx.save()
 ctx.setTransform(scale,0,0,scale,-x*scale,-z*scale)
 ctx.fillStyle='#e9e4d5'
 ctx.fillRect(x,z,w,h)
 const poly=p=>{ctx.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);ctx.closePath()}
 const path=(p,c,width)=>{
  ctx.strokeStyle=c;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(p[0],p[1])
  for(let j=2;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1])
  ctx.stroke()
 }
 for(let [kind,...rings]of data.s){
  ctx.fillStyle=['#e6e6ce','#fffdf5','#f1ecdd','#f2e5ce','#edc5a6','#e4e0d5','#e9e4d9','#becfaa','#b9d2b9','#e9c0a2','#d6d3c3','#f0e3d2','#c8d8b6','#a0c18d','#cf997f','#b3baa7','#9cbda3','#82c2c5','#e3b494'][kind]
  ctx.beginPath();rings.forEach(poly);ctx.fill('evenodd')
 }
 if(data.oldPaloAlto)fieldMap(ctx,poly)
 mallMap(ctx)
 ctx.fillStyle='#b3cba180';ctx.fillRect(179,429,155,65)
 for(let [a,b,t,,r] of data.t){
  ctx.beginPath();ctx.arc(a,b,r*.93,0,TAU)
  ctx.fillStyle=t===0||t===2?'#d69f4f46':(t===1||t===6)?'#d7896656':'#8194584d';ctx.fill()
 }
 for(let rec of data.b){
  ctx.beginPath();poly(rec[4]);ctx.fillStyle=rec[1]===2?'#d8b995':rec[1]===3?'#c4afa2':'#d5c9b8'
  ctx.fill()
 }
 if(data.channel){
  ctx.save()
  ctx.lineJoin='round';ctx.lineCap='round'
  const a=data.channel.axis
  path(a,'#8d9e6c94',26);path(a,'#e6d9b7',15);path(a,'#90b3ae',6)
  for(let b of bridges){
   const p=[b.x,b.z,b.X,b.Z],w=2*b.half
   path(p,'#927c64',w+1.7);path(p,'#fffaf0',w)
  }
  for(let p of data.channel.paths){
   path(p,'#fff1cf',3.39)
   ctx.setLineDash([1.76,3.44])
   path(p,'#a24f2d',1.914)
   ctx.setLineDash([])
   ctx.fillStyle='#b2633f';ctx.beginPath();ctx.arc(p[0],p[1],2.814,0,TAU);ctx.fill()
  }
  ctx.restore()
 }
 ctx.beginPath();ctx.fillStyle='#d8b995';ctx.arc(-60.229,-16.722,4.215,0,TAU);ctx.fill()
 const line=[]
 const end=data.oldPaloAlto?southLimit+48:1610
 for(let t=z;t<Math.min(z+h+24,end);t+=24)line.push(trackCenter(t,!!data.oldPaloAlto),t)
 path(line,'#c8bdb2',13)
 path(line,'#9c8f7d',5)
 ctx.setLineDash([5,5]);path(line,'#fbf4e1',2.7);ctx.setLineDash([])
 if(data.oldPaloAlto)for(const d of [-1,1]){
  const edge=calEdge(d)
  const outer=edge.flatMap(([z,x])=>[x,z])
  const inner=edge.slice().reverse().flatMap(([z])=>[trackX(z,d,true)-d*1.706,z])
  ctx.fillStyle='#c7a380';ctx.beginPath();poly([...outer,...inner]);ctx.fill()
 }
 for(let [name,hw,,,k,,p] of data.r)if(name==='University Avenue'||name==='Embarcadero Road'){
  path(p,'#f0ce8d',hw*1.84)
  path(p,'#fee3ab',hw*1.51)
 }
 ctx.save()
 ctx.lineCap='round';ctx.lineJoin='round'
 // Draw the footways above the rail symbol, even where they dip under it.
 // A dashed line distinguishes each subway from the path on the surface.
 const link=(p,main=false)=>{
  const points=p.flat()
  path(points,'#fff9e6',main?7.8:5)
  path(points,main?'#39715b':'#679784',main?4.27:2.898)
 }
 const tunnel=points=>{
  path(points,'#fff6da',6.7)
  ctx.setLineDash([2.958,3.362]);path(points,'#327159',3.659);ctx.setLineDash([])
 }
 for(const p of bankCrossings)link(p)
 link([bankCrossings[3][0],...railEntry])
 for(const ramp of ramps){
  const mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5]
  const {A,B}=ramp.rows[0],{p}=ramp
  link([point(p.u,0),mid(A,B),...ramp.rows.map(({C,D})=>mid(C,D))])
 }
 link(alongTrack,true)
 link([point(-14.15,0),point(29.63,0)])
 tunnel([...point(0,0),...point(21.336,0)])
 ctx.fillStyle='#c7a380'
 ctx.fillRect(-244.252,-93.61,9.938,29.615)
 ctx.fillRect(-244.252,-119.29,9.938,19.04)
 ctx.fillRect(-244.252,-63.995,9.938,10.44)
 link([[-247.39,-96.658],[-234,-96.658],[-234,center],[-199.91,center],[-199.91,-140]])
 link([[-203.689,-122.98],[-203.689,-101.55]])
 link([[-230.775,-115.283],[-230.775,-138.137],[-228.042,-138.137],[-228.042,center]])
 tunnel([-234,center,-199.91,center])
 for(const s of [-1,1]){
  const from=subwayStart*s
  for(const {x,end} of stops)link([[x,from],[x,end*s]])
  tunnel([-247,from,-188,from])
 }
 if(data.oldPaloAlto){
  for(const p of calUnderPaths)if(!p.tunnel)link(p.points)
  for(const p of calUnderPaths)if(p.tunnel)tunnel(p.points.flat())
 }
 ctx.restore()
 if(drawCampus){
  drawCampus(ctx)
  ctx.save()
  ctx.lineJoin='round';ctx.lineCap='round'
  const palm=[...inbound,...ovalWalk].flat()
  path(palm,'#fff9e6',7.5);path(palm,'#497967',3.48)
  ctx.restore()
 }
 const south=data.oldPaloAlto?[lowell[2],lowell[3],bryant[2],lowell[3],bryant[2],bryant[3],
  oregon[2],oregon[1],oregon[2],oregon[3],oregon[0],oregon[3],oregon[0],oregon[1],
  platforms[2],platforms[1],platforms[2],platforms[3],platforms[0],platforms[3],
  grant[2],grant[3],southPark[2],grant[3],southPark[2],southPark[3],
  sheridan[2],southPark[3],sheridan[2],sheridan[3],
  sheridanGardens[2],sheridan[3],sheridanGardens[2],sheridanGardens[3],
  mayfield[2],mayfield[1],mayfield[2],mayfield[3],mayfield[0],mayfield[3],
  grant[0],grant[1],westOfBryant(grant[1]),grant[1],
  ...(connected?[westOfBryant(2406),2406]:[...terraceEdge[1],...terraceEdge[0]])]:[]
 const east=data.seneca?[seneca[0],seneca[1],seneca[2],seneca[1],
             seneca[2],seneca[3],seneca[0],seneca[3]]:[]
 const area=connected&&data.oldPaloAlto?
  [-1112,-863,884,-863,...east,884,1453,...south,-3184,2406,-3184,-822,-1112,-822]:
  connected?[-1112,-863,884,-863,884,1453,-584,1453,-584,1082,-634,1404,
   ...campusEdge.filter(([,v])=>v>1453&&v<=2406).flat(),campusEdge.at(-1)[0],2406,-3184,2406,-3184,-822,-1112,-822]:
  [limits[0],limits[1],limits[2],limits[1],...east,limits[2],limits[3],...south,
   ...(data.oldPaloAlto?southCampusEdge.slice(1).reverse().flat():[]),-584,data.oldPaloAlto?1082:limits[3],-584,-205,limits[0],-205]
 ctx.fillStyle='#ae9f8352';ctx.beginPath();ctx.rect(x,z,w,h);poly(area);ctx.fill('evenodd')
 ctx.setLineDash([9,14]);ctx.strokeStyle='#95886e';ctx.lineWidth=1.6;ctx.beginPath();poly(area);ctx.stroke()
 ctx.restore()
}
// Pins separate at small scales and drift back to their street coordinates when zoomed.
export function pins(places,project,radius=15){
 const p=places.map(({x,z})=>{let [a,b]=project(x,z);return [a,b,a,b]})
 for(let j=0;j<12;j++)for(let k=0;k<p.length;k++)for(let v=k+1;v<p.length;v++){
  const dx=p[k][0]-p[v][0],dz=p[k][1]-p[v][1],d=hypot(dx,dz)
  if(d<radius*2.22){
   const t=(radius*2.22-d)*.5/(d||1)
   p[k][0]+=dx*t;p[k][1]+=dz*t;p[v][0]-=dx*t;p[v][1]-=dz*t
  }
 }
 return p
}
