// 555 Byron, north drive. Heights follow the open centre of the ramp
// in the 3DEP returns. The sidewalk stays level across the street end.
import {M,pi} from './palette.js'
const grade=[[777.045,.139],[778.413,.016],[780.12,-.221],[784.062,-1.024],
 [790.284,-2.249],[792.418,-2.671],[794.287,-2.908],[795.195,-3.009],[796.648,-3.056]]
const edge=grade[0][0],end=grade.at(-1)[0],left=60.688,right=66.882
const center=(right+left)*.5,reach=right-left,d=end-edge
const slab=0xc6b497,plaster=0xe7d6b5,cap=0xe2cfab,iron=0x463935
export function byronGrade(x,z){
 if(x<edge||x>end||z<left||z>right)return null
 for(let j=1;j<grade.length;j++){
  const [a,b]=grade[j-1],[A,B]=grade[j]
  if(x<=A)return b+(B-b)*(x-a)/(A-a)
 }
 return null
}
// The cut at the north end of the drive crosses the z=76 boundary.
// Both tiles need the same point where the sloping apron meets the walk.
function splitApron(data){
 const [x,z,u,v,w,d]=data.surveyedAprons.find(p=>p[7]===62553&&Math.abs(p[1]-76)<1)
 const t=d+.002
 const seam=x-v*t+u*(76-z-u*t)/v
 let pieces=0
 for(let [i,[k,p]] of data.s.entries()){
  if(k!==0||!p.some((a,j)=>!(j%2)&&a===773.84&&p[j+1]===76))continue
  const rows=data.cutwalk[i]||[data.s[i]]
  for(let row of rows){
   const line=row[1],j=line.findIndex((a,n)=>!(n%2)&&a===773.84&&line[n+1]===76)
   if(j<0)continue
   const north=line.at(j-1)<76
   const a=north?w:-w
   const X=x+a*u,Z=z+a*v
   if(north)line.splice(j,2,X,Z,X-v*t,Z+u*t,seam,76)
   else line.splice(j,2,seam,76,X-v*t,Z+u*t,X,Z)
   pieces++
  }
  data.cutwalk[i]=rows
 }
 if(pieces!==2)throw Error('Missing Byron driveway seam')
}
export function cutByronDrive(data){
 splitApron(data)
 // The grass tile spans the full drop. Add a hole inside the retaining
 // walls, after both notches for the porte-cochere have been applied.
 for(let [i,[k,p]]of data.s.entries()){
  if(k||p[0]!==773.84||p[1]!==76||p[2]!==836)continue
  const row=(data.cutwalk[i]||[data.s[i]])[0]
  data.cutwalk[i]=[[...row,[edge,left-.047,end+.106,left-.047,end+.106,right+.055,edge,right+.055]]]
  return
 }
 throw Error('Byron ramp outside planting cell')
}
export function northDrive(f,l,g){
 const mid=(edge+end)/2
 if(g){
  for(let z of [left,right])g.wall(edge,z,end,z,.131)
  g.wall(end,left,end,right,.189)
  g.disc(793.624,center,.096)
  g.wall(796.672,60.778,806.539,60.757,.149)
  g.wall(806.499,60.844,806.516,68.25,.151)
  return
 }
 for(let i=1;i<grade.length;i++){
  const [a,y]=grade[i-1],[A,Y]=grade[i]
  const p=(x,h,z)=>[x,h,z]
  f.b.quad(p(a,y,right+.093),p(A,Y,right+.093),p(A,Y,left-.092),p(a,y,left-.092),slab,M.AGGREGATE)
  if(!l)continue
  const n=Math.ceil((A-a)/.321)
  for(let j=0;j<n;j++){
   const x=a+(A-a)*j/n,h=y+(Y-y)*j/n
   f.flat(x,h+.006,center,.015,reach-.214,0x95826c,M.CONCRETE)
  }
 }
 for(let s of [-1,1]){
  let z=center+s*reach*.5
  f.box(mid,-1.365,z,d+.08,3.623,.267,0xbdac94,M.AGGREGATE)
  f.box(mid,.443,z,d+.084,.08,.337,cap,M.STUCCO)
  f.box(mid+1.247,.972,z,d-2.493,1.041,.278,plaster,M.STUCCO)
  f.box(mid+1.247,1.477,z,d-2.443,.094,.303,cap,M.STONE)
  if(!l)continue
  for(let x of [779.1,783.3,787.5,791.7,795.9]){
   const q=f.sub(x,z-s*.154,s>0?pi:0)
   const y=.714+byronGrade(x,center)
   q.box(0,y,0,.303,.195,.064,iron,M.METAL)
   q.front(0,y-.041,.034,.241,.069,0xffdeab,M.GLOW)
   q.box(0,y+.043,.038,.345,.081,.048,0x675847,M.METAL)
  }
 }
 const gate=f.sub(end,center,pi/2)
 gate.box(0,-1.681,-.084,reach+.118,2.932,.139,0x181c1b,M.METAL)
 gate.box(0,.047,-.137,reach+.239,.612,.524,plaster,M.STUCCO)
 gate.box(0,.274,.039,reach+.371,.085,.353,cap,M.STONE)
 for(let x of [-3.076,3.076])gate.box(x,-1.633,.119,.281,3.479,.38,plaster,M.STUCCO)
 if(l){
  // The centre post is striped below a dark lintel recessed into the bank.
  const y=byronGrade(793.624,center)
  for(let i=0;i<11;i++)f.pole(793.624,center,y+i*.153,.156,.063,i%2?0xa04a37:0xd7cbb7,M.METAL,.064,8)
  gate.box(0,.611,-.093,reach+.26,1.156,.482,plaster,M.STUCCO)
  gate.box(0,1.193,-.115,reach+.382,.114,.628,cap,M.STONE)
  for(let i=-19;i<=19;i++)gate.box(i*.149,-1.617,.043,.028,2.788,.038,iron,M.METAL)
  for(let j=0;j<7;j++)gate.box(0,-2.977+j*.427,.061,5.954,.069,.052,iron,M.METAL)
  gate.box(0,-2.986,.844,reach-.327,.022,.19,iron,M.METAL)
  for(let i=-59;i<=59;i++)gate.flat(i*.047,-2.972,.844,.027,.162,0x646463,M.METAL)
 }
 f.box(801.618,.97,60.782,10.002,1.89,.221,plaster,M.STUCCO)
 f.box(806.516,.972,64.61,.193,1.888,7.734,plaster,M.STUCCO)
 f.box(801.618,1.919,60.782,10.089,.114,.277,cap,M.STONE)
 f.box(806.516,1.921,64.61,.254,.109,7.792,cap,M.STONE)
}
