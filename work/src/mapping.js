import {alongTrack,bankCrossings} from './trackWalk.js'
import {point,ramps} from './homerPlan.js'
import {stops,subwayStart} from './stationPlan.js'
import {center} from './depotPlan.js'
import {railEntry} from './villagePlan.js'
import {bridges} from './creekPlan.js'
import {limits} from './grounding.js'
import {trackCenter} from './track.js'
import {TAU,sin,cos,hypot,abs} from './palette.js'
import {connected} from './campusBoundary.js'
import {inbound,ovalWalk} from './stanfordWalk.js'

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
  ['Lomita Drive',-1409,285,-.407,1.1],['Museum Way',-1382,424,1.16,1.42],
  ['El Camino Real',-504,823,-1.421,.72],['Quarry Road',-639,-263,.043,.68]
 ]:[['STANFORD',-516,343,0,.34,1]]),['HERITAGE PARK',262,489,0,.97,1]
]
export function baseMap(ctx,data,drawCampus){
 const [x,z,w,h]=mapSheet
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
 for(let t=z;t<Math.min(z+h+24,1610);t+=24)line.push(trackCenter(t),t)
 path(line,'#c8bdb2',13)
 path(line,'#9c8f7d',5)
 ctx.setLineDash([5,5]);path(line,'#fbf4e1',2.7);ctx.setLineDash([])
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
 ctx.restore()
 if(drawCampus){
  drawCampus(ctx)
  ctx.save()
  ctx.lineJoin='round';ctx.lineCap='round'
  const palm=[...inbound,...ovalWalk].flat()
  path(palm,'#fff9e6',7.5);path(palm,'#497967',3.48)
  ctx.restore()
 }
 const area=connected?[-584,-863,884,-863,884,1453,-584,1453,-584,1082,-634,1404,
  -662,1596,-728,1832,-847,2285,-857,2406,-3184,2406,-3184,-822,-1083,-822,-1065,-644,
  -993,-503,-951,-323,-921,-219,-886,-206,-768,-247,-742,-251,-695,-249,-584,-242]:
  [limits[0],limits[1],limits[2],limits[1],limits[2],limits[3],limits[0],limits[3]]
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
