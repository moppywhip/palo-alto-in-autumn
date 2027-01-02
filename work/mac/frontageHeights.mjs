// A comparison for the modeller, never an automatic roof replacement.
// Lidar sees trees, eaves and temporary objects as well as the roof.
import {createCanvas} from '@napi-rs/canvas'
import {inside} from '../src/mesh.js'
import {depths} from './frontageSheet.mjs'

const {min,max,abs,ceil,floor}=Math
const missing=-99999

// The county cells are square in state plane feet. Both vectors are in
// game metres, with positive rows a quarter-turn clockwise from columns.
export function surveyGrid(record){
 const {cols,rows,centre,across,cm}=record
 const pair=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)
 if(![cols,rows].every(n=>Number.isInteger(n)&&n>=2&&n<=2048)||
    !pair(centre)||!pair(across)||!Array.isArray(cm)||cm.length!==cols*rows||
    !cm.every(Number.isInteger))throw Error('Expected a countygrid.py height grid')
 const [x,z]=centre,[u,v]=across,s=u*u+v*v
 if(!(s>0))throw Error('Height grid has no scale')
 const pixel=(a,b)=>[((a-x)*u+(b-z)*v)/s,((b-z)*u-(a-x)*v)/s]
 const world=(i,j)=>[x+i*u-j*v,z+i*v+j*u]
 return {cols,rows,cm,pixel,world}
}

// A small change in grade across neighbouring returns is consistent with
// a pitched roof. Flag abrupt edges and foliage separately in the drawing.
function smooth(cm,k,n){
 let lo=Infinity,hi=-Infinity
 for(const off of [-n,0,n])for(const d of [-1,0,1]){
  const h=cm[k+off+d]
  if(h===missing)return false
  lo=min(lo,h)
  hi=max(hi,h)
 }
 return hi-lo<126
}
function middle(xs){
 if(!xs.length)return null
 xs.sort((a,b)=>a-b)
 return Math.round((xs[floor((xs.length-1)/2)]+xs[floor(xs.length/2)])*50)/100
}

export function compare(grid,{mesh:b,report:r,f},ground=.105){
 const {pixel,world,cols,rows,cm}=grid
 const outline=r.outline.flat()
 const xs=r.outline.map(p=>p[0]),zs=r.outline.map(p=>p[1])
 const span=max(12,max(...xs)-min(...xs),max(...zs)-min(...zs))+6
 const left=(min(...xs)+max(...xs)-span)/2,top=(min(...zs)+max(...zs)-span)/2
 const corners=[0,span].flatMap(u=>[0,span].map(v=>pixel(...f.world(left+u,top+v))))
 const limits=(n,m)=>[max(0,floor(min(...corners.map(c=>c[n])))),min(m-1,ceil(max(...corners.map(c=>c[n]))))]
 const [a,A]=limits(0,cols),[b0,B]=limits(1,rows)
 if(A<=a||B<=b0)throw Error('Grid does not cover building '+r.id)
 const points=[]
 for(let k=0;k<b.vi;k++){
  const [i,j]=pixel(b.v[k*5],b.v[k*5+2])
  points.push([i-a,j-b0,b.v[k*5+1]-ground])
 }
 const depth=depths(b,points,A-a+1,B-b0+1)
 const cells=[],diff=[]
 let included=0,measured=0
 for(let j=b0;j<=B;j++)for(let i=a;i<=A;i++){
  const [x,z]=f.local(...world(i,j))
  if(x<left||z<top||x>left+span||z>top+span)continue
  const k=i+j*cols,y=depth[i-a+(j-b0)*(A-a+1)]
  const hit=cm[k]!==missing
  const model=y>1.873?y:null
  const survey=hit?cm[k]*.01:null
  let gap=null
  if(inside(x,z,outline)){
   included++
   if(hit)measured++
   if(model!==null&&survey>1.873&&i>0&&i<cols-1&&j>0&&j<rows-1&&smooth(cm,k,cols)){
    gap=survey-y
    diff.push(gap)
   }
  }
  cells.push([survey,model,gap,i-a,j-b0])
 }
 if(!measured)throw Error('No survey returns in building '+r.id)
 return {cells,span,left,top,window:[a,b0,A-a+1,B-b0+1],summary:{
  measured,interior:included,compared:diff.length,medianMetres:middle(diff),
  medianAbsoluteMetres:middle(diff.map(abs)),
  overOneMetre:diff.filter(d=>abs(d)>1).length}}
}

const ink='#163933',muted='#546861',base='#efece3',blank='#e2e6db'
const heights=['#e2e6db','#c2d9c7','#9fcfba','#7ec1af','#56ad9e','#329486','#257e79','#1a6466','#164b59','#2a3650','#1b2537']
const change=['#276eab','#78aed3','#bad5e9','#f3f1e7','#f1bc89','#dc7d46','#b64932']
const level=y=>y==null?blank:heights[max(0,min(10,floor(y)))]
const shift=d=>d==null?'#d0d4c9':change[d< -2?0:d< -1?1:d< -.4?2:d<.4?3:d<1?4:d<2?5:6]

export function drawHeights(grid,item){
 const {cells,span,left,top,window:[col0,row0,cols,rows],summary:s}=compare(grid,item)
 const r=item.report,canvas=createCanvas(1680,812),ctx=canvas.getContext('2d')
 const fill=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const label=(str,x,y,size=16,c=ink,weight=500)=>{
  ctx.fillStyle=c
  ctx.font=weight+' '+size+'px "Helvetica Neue", sans-serif'
  ctx.fillText(str,x,y)
 }
 const size=506,scale=size/span
 // Draw the source pixels as a single rotated raster. Filling screen-axis
 // squares individually would leave a false dotted pattern on flat roofs.
 const [ox,oz]=item.f.local(...grid.world(col0,row0))
 const [a,b]=item.f.local(...grid.world(col0+1,row0))
 const u0=(a-ox)*scale,v0=(b-oz)*scale
 fill('#fbfaf5',0,0,1680,812)
 label('Roof comparison   /   '+r.id,40,50,31,ink,700)
 label('Street at bottom    ·    metres above grade    ·    5 m grid',40,82,17,muted)
 label(s.compared+' smooth returns    /    '+s.measured+' inside outline',1116,49,18,ink,600)
 label(s.compared?'Median difference  '+s.medianMetres+' m     ·     '+s.overOneMetre+' exceed 1 m':'No matching surface',1116,82,17,muted)
 for(const [i,title] of ['First return','Game mesh','First return minus game'].entries()){
  const x=40+i*550,y=154
  label(title,x,y-20,21,ink,600)
  const u=p=>x+(p-left)*scale,v=p=>y+(p-top)*scale
  ctx.save()
  ctx.beginPath();ctx.rect(x,y,size,size);ctx.clip()
  fill(base,x,y,size,size)
  const raster=createCanvas(cols,rows),layer=raster.getContext('2d')
  for(const [h,H,d,col,row] of cells){
   layer.fillStyle=i===2?shift(d):level(i===0?h:H)
   layer.fillRect(col,row,1,1)
  }
  ctx.save()
  ctx.imageSmoothingEnabled=false
  ctx.setTransform(u0,v0,-v0,u0,u(ox),v(oz))
  ctx.drawImage(raster,-.5,-.5)
  ctx.restore()
  ctx.strokeStyle='#ffffff82';ctx.lineWidth=1;ctx.beginPath()
  for(let n=ceil(left/5)*5;n<=left+span;n+=5){ctx.moveTo(u(n),y);ctx.lineTo(u(n),y+size)}
  for(let n=ceil(top/5)*5;n<=top+span;n+=5){ctx.moveTo(x,v(n));ctx.lineTo(x+size,v(n))}
  ctx.stroke()
  ctx.beginPath()
  for(const [a,b] of r.outline)ctx.lineTo(u(a),v(b))
  ctx.closePath();ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.stroke()
  ctx.strokeStyle=ink;ctx.lineWidth=1;ctx.stroke()
  ctx.restore()
  for(let n=ceil(left/5)*5;n<=left+span;n+=5)label(String(n),u(n)-7,y+21,13,muted)
  for(let n=ceil(top/5)*5;n<=top+span;n+=5)label(String(n),x-30,v(n)+4,13,muted)
  const key=i===2?change:heights
  const width=size/key.length
  key.forEach((c,j)=>{
   fill(c,x+j*width,706,width+.1,17)
   label(i===2?['<−2','−2','−1','±0.4','+0.4','+1','>+2'][j]:String(j)+(j===10?'+':''),x+j*width,746,14,muted)
  })
 }
 label('Gray areas in the difference panel lack a comparable surface. Check photos for tree cover, rebuilds and changes in grade.',40,790,17,muted)
 return {summary:s,image:canvas.toBuffer('image/png')}
}
