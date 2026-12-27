// Homer between the arched entrance and 160 Homer has a striped midblock
// crossing. Two more cuts carry the one-way drives through the broad paved
// walk. The southern lot connects to High at the alley and to Emerson near
// its south end. Use the survey lines as tangents for all six level changes.
import {abs,atan2,cos,hypot,pi,sin,M,rng,tint,max,min} from './palette.js'
import {Frame,projectToSegment} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
export const crossX=-27.109
const cuts=[
 [crossX,417.479,pi,1.574,1.882,0],
 [crossX,428.38,0,1.574,1.882,0],
 [-53.486,428.363,0,2.967,1.716,.401],
 [-36.804,428.374,0,2.844,1.716,.401],
 [-79.872,468.924,-pi/2,3.14,1.441,.466],
 [-5.482,516.238,pi/2,3.428,1.434,.489]
]
function trim(p,loop,x,z,w,depth,u,v){
 const end=loop?p.length:p.length-2
 for(let i=0;i<end;i+=2){
  const j=(i+2)%p.length
  const [X,Z,t]=projectToSegment(x,z,p[i],p[i+1],p[j],p[j+1])
  if(hypot(x-X,z-Z)>.063)continue
  const a=p[j]-p[i],b=p[j+1]-p[i+1],d=hypot(a,b)
  if(min(t,1-t)*d<w+.023)continue
  const h=w*a/d,k=w*b/d
  const A=p.slice(0,i+2).concat(X-h,Z-k)
  const B=[X+h,Z+k,...p.slice(i+2)]
  const dir=a*u+b*v<0?-1:1
  if(!loop)return [A,B,[X,Z,dir*a/d,dir*b/d]]
  const ux=dir*a/d,uz=dir*b/d
  return [...A,x-h-uz*depth,z-k+ux*depth,x+h-uz*depth,z+k+ux*depth,...B]
 }
}
export function wholePaving(data){
 if(data.wholePaving)return
 for(let [x,z,a,w,d,wing] of cuts){
  let u=cos(a),v=sin(a),matched=false
  for(let i=0;i<data.k.length&&!matched;i++){
   const rows=data.cutcurb[i]||[data.k[i]]
   for(let j=0;j<rows.length;j++){
    const s=trim(rows[j],false,x,z,w-.0008,d,u,v)
    if(!s)continue
    data.cutcurb[i]=[...rows.slice(0,j),s[0],s[1],...rows.slice(j+1)]
    ;[x,z,u,v]=s[2]
    matched=true
    break
   }
  }
  if(!matched)continue
  for(let i=0;i<data.s.length;i++){
   if(data.s[i][0]!==0&&data.s[i][0]!==2)continue
   const rows=data.cutwalk[i]||[data.s[i]]
   for(let j=0;j<rows.length;j++){
    const [kind,p,...holes]=rows[j]
    const r=trim(p,true,x,z,w,d+.002,u,v)
    if(!r)continue
    const edits=data.cutwalk[i]||[data.s[i]]
    data.cutwalk[i]=[...edits.slice(0,j),[kind,r,...holes],...edits.slice(j+1)]
   }
  }
  if(!wing)data.diagonal.push([x,z,atan2(v,u),d,0,0])
  else (data.surveyedAprons??=[]).push([x,z,u,v,w,d,wing,51709,'apron'])
 }
 // Paving continues under the roof of the small dining shelter.
 data.s.push([2,[-33.785,433.076,-33.785,439.619,-27.797,439.612,-27.797,433.076]])
 // A paved apron connects the surfaced aisle to Emerson. Only the
 // parking polygon itself appears in the parking layer of the survey.
 data.s.push([6,[-10.595,512.546,-8.837,512.547,-8.847,519.971,-10.552,519.967]])
 data.s.push([6,[-28.992,520.342,-28.984,521.867,-10.54,521.834,-10.54,520.32]])
 // The median's three pollarded crowns are clear in the returns. Their
 // stems fall below the general canopy detector in this strip of parking.
 for(let [x,z,t,h,r,m] of [
  [-43.844,440.571,2,10.76,3.077,.246],[-43.813,447.992,1,7.916,2.662,.218],
  [-43.865,455.913,2,8.091,2.491,.207],[-60.421,437.503,0,14.486,4.221,.438],
  [-60.226,445.791,1,11.856,3.963,.407],[-60.232,453.698,2,7.939,1.947,.241],
  [-59.313,475.017,2,9.61,3.784,.332],[-76.823,473.465,2,6.188,2.95,.267]
 ])data.t.push([x,z,t,h,r,m,3,0,[t,-18,32,29,-49,-31,14]])
 data.wholePaving=true
}

const trafficWhite=0xf7f4e8,chrome=0xb1b6b0,asphalt=0x4b4b48
const warnings=[[-30.593,416.955,-pi/2],[-24.926,428.868,pi/2],[-33.591,431.916,0]]
function warning(t){
 return pic('whole.warning.'+t,177,177,(c,w,h)=>{
  const no=t===2
  c.fillStyle=no?'#fffdf5':'#f1e859'
  c.fillRect(0,0,w,h)
  c.strokeStyle='#16211b';c.lineWidth=4;c.strokeRect(5,5,167,167)
  c.fillStyle='#15201a'
  if(no){
   c.lineWidth=17;c.lineJoin='round';c.beginPath()
   c.moveTo(63,133);c.lineTo(63,78);c.quadraticCurveTo(63,64,85,64);c.lineTo(117,64);c.stroke()
   c.beginPath();c.moveTo(111,38);c.lineTo(138,64);c.lineTo(111,89);c.fill()
   c.strokeStyle='#b12424';c.lineWidth=13;c.beginPath();c.arc(88,88,67,0,pi*2);c.stroke()
   c.beginPath();c.moveTo(43,43);c.lineTo(134,135);c.stroke()
  }else{
   c.translate(89,89);c.rotate(pi/4)
   c.beginPath();c.arc(8,-62,11,0,pi*2);c.fill()
   c.lineCap=c.lineJoin='round';c.lineWidth=13
   for(const seq of [[[4,-41],[2,-26],[-4,-5],[-30,13],[-39,40]],[[2,-3],[14,18],[41,35]],[[-31,-15],[-11,-38],[9,-38],[22,-21],[34,-20]]]){
    c.beginPath()
    for(let [x,y]of seq)c.lineTo(x,y)
    c.stroke()
   }
   c.lineWidth=5
   for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(-41+6*j,51+10*j);c.lineTo(42-6*j,51+10*j);c.stroke()
   }
  }
 })
}
function crossingSigns(f,l){
 for(let [k,[x,z,a]] of warnings.entries()){
  const q=f.sub(x,z,a,.14),no=k===2
  q.pole(0,0,0,no?2.447:3.053,.026,chrome,M.METAL,.025,7)
  if(no){
   q.box(0,2.109,0,.627,.627,.059,chrome,M.METAL)
   if(l){
    q.front(0,2.109,.031,.618,.618,trafficWhite,M.SIGN,warning(k))
    q.box(0,1.637,0,.624,.233,.057,trafficWhite,M.METAL)
    sign(q,0,1.642,.033,.508,.078,'EXIT ONLY',asphalt,'Sans',720,0)
   }
  }else{
   const y=2.742
   for(let s of [-1,1]){
    const t=s*.019,pt=(x,v)=>q.p(x,y+v,t)
    const p=[pt(-.591,0),pt(0,-.591),pt(.591,0),pt(0,.591)]
    if(s>0&&l)q.b.quad(...p,trafficWhite,M.SIGN,null,warning(k))
    else q.b.quad(...(s>0?p:p.reverse()),s>0?0xdac75e:chrome,M.METAL)
   }
   q.box(0,2.006,0,.594,.234,.054,chrome,M.METAL)
   q.front(0,2.006,.029,.592,.229,0xe9df53)
   if(l)sign(q,0,2.003,.037,.445,.162,'↙',asphalt,'Sans',860,0)
  }
  if(l)for(let s of [-1,1])q.disk(s*.179,no?1.689:2.055,.038,.009,.009,0x829181,M.CHROME,6)
 }
}
export function wholeStreetWalls(g){
 for(let [x,z]of warnings)g.disc(x,z,.048)
}
export function wholeCrosswalk(b,k,l){
 const f=new Frame(b,0,0),q=f.sub(crossX,422.928,.000596),R=rng(774)
 // Nine broad stripes, worn where car tyres track. Keep the flared
 // approaches clear right up to the first and last bands.
 for(let j=-4;j<=4;j++){
  const z=j*1.208
  q.flat(0,.021,z,3.017,.515,tint(trafficWhite,R.b(.859,1.006)),M.WHITELINE)
  if(l===2)for(let i=0;i<7;i++){
   const x=R.b(-1.44,1.44)
   q.flat(x,.023,z+R.b(-.237,.237),R.b(.008,.058),R.b(.01,.057),0x8e8a7e,M.ROAD)
  }
 }
 q.flat(-2.092,.019,-.128,.962,.13,trafficWhite,M.WHITELINE)
 if(l){
  const stamp=pic('whole.ped',280,162,(c,w,h)=>{
   textFit(c,'PED',65,67,112,110,'Narrow',750,'#e1dbcc',3)
   textFit(c,'XING',205,67,115,110,'Narrow',750,'#e1dbcc',2)
  })
  q.sub(4.847,.137,pi/2).flat(0,.023,0,4.396,2.034,trafficWhite,M.SIGN,stamp)
  for(let k=0;k<4;k++){
   const t=q.sub(-4.097-k*.422,-4.371,-.14)
   t.flat(0,.019,0,.078,1.982,trafficWhite,M.WHITELINE)
  }
 }
 crossingSigns(f,l)
}
