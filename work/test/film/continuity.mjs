// A second pass over the finished edit. Scan the whole frame for a
// single bad exposure or a repeated frame without tapping the renderer.
// See canopy.mjs for the finer, location-specific leaf transition test.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {frames,titles,fps,roll,lap} from '../autumnFilm.mjs'

const width=480,height=240,pixels=width*height,tile=8
const area=tile*tile,margin=tile,search=5
const count=roll-lap
// The last cut is a dissolve. Keep the entire move in one segment to
// catch accidental duplicate exposures at either edge of that blend.
const segments=[]
let at=0
for(const [i,length] of frames.entries()){
 if(i===frames.length-1)break
 segments.push({title:titles[i],start:at,end:i===frames.length-2?count:at+length})
 at+=length
}

// How far does the middle exposure fall outside the luminance interval
// spanned by its neighbours? A linear or monotone change costs nothing.
function excursion(a,b,c,offset,motion){
 let d=0
 for(let v=offset;v<offset+width*tile;v+=width)for(let p=v;p<v+tile;p++){
  const x=a[p-motion],y=b[p],z=c[p+motion]
  d+=Math.max(0,Math.min(x,z)-y,y-Math.max(x,z))
 }
 return d/area
}
// Near the lens a sign or post may move by more than a tile in a
// frame. Estimate its translation on the ring outside the tile, on
// each side of this frame independently. Reject reversals, poor matches
// and large changes in speed. Where an object leaves the frame it must
// still match the preceding picture, and conversely at the leading edge.
function neighbour(b,image,x,y){
 const samples=[]
 for(let v=-8;v<tile+8;v+=2)for(let u=-8;u<tile+8;u+=2){
  if(u>=-1&&u<=tile&&v>=-1&&v<=tile)continue
  samples.push(x+u+(y+v)*width)
 }
 let best=18,match
 for(let dv=-22;dv<=22;dv++)for(let du=-22;du<=22;du++){
  let sum=0,fixed=0,n=0
  for(const p of samples){
   const q=p+dv*width+du
   if(p%width+du<0||p%width+du>=width||q<0||q>=pixels)continue
   fixed+=Math.abs(b[p]-image[p])
   sum+=Math.abs(b[p]-image[q])
   n++
  }
  if(n>=samples.length*.39&&sum<.67*fixed&&sum/n<best){
   best=sum/n;match={du,dv}
  }
 }
 return match
}
function passing(a,b,c,x,y,value){
 const prev=neighbour(b,a,x,y),next=neighbour(b,c,x,y)
 if(!prev||!next)return value
 const speed=Math.hypot(prev.du,prev.dv)
 if(speed<=search||Math.hypot(prev.du+next.du,prev.dv+next.dv)>2+.14*speed)return value
 function read(image,u,v,{du,dv}){
  return u+du>=0&&u+du<width&&v+dv>=0&&v+dv<height?image[u+du+(v+dv)*width]:undefined
 }
 let sum=0
 for(let v=y;v<y+tile;v++)for(let u=x;u<x+tile;u++){
  const m=read(a,u,v,prev),n=read(c,u,v,next),t=b[u+v*width]
  if(m===undefined&&n===undefined)return value
  const p=m??n,q=n??m
  sum+=Math.max(0,Math.min(p,q)-t,t-Math.max(p,q))
 }
 return Math.min(value,sum/area)
}
function flash(a,b,c,frame){
 let peak={value:0,frame},rapid=0,raw=0
 for(let y=margin;y<height-margin;y+=tile)for(let x=margin;x<width-margin;x+=tile){
  // Follow a translating leaf, lamp or pedestrian for three frames.
  // Only search when the stationary patch exceeds the noise floor.
  const i=x+y*width
  let value=excursion(a,b,c,i,0)
  if(value<6||value<=peak.value)continue
  for(let v=-search;v<=search&&value>peak.value;v++)
   for(let u=-search;u<=search&&value>peak.value;u++)
    value=Math.min(value,excursion(a,b,c,i,v*width+u))
  raw=Math.max(raw,value)
  if(value>12){
   const corrected=passing(a,b,c,x,y,value)
   if(corrected<value)rapid++
   value=corrected
  }
  if(value>peak.value)peak={value,frame,x:x*4,y:y*4}
 }
 return {...peak,rapid,raw}
}
function step(a,b){
 let sum=0
 for(let i=0;i<pixels;i++)sum+=Math.abs(a[i]-b[i])
 return sum/pixels
}
function jumps(steps,start){
 const errors=[]
 for(let i=0;i<steps.length;i++){
  const frame=start+i+1
  // The fade deliberately ends on four black frames.
  if(frame>=count-6)continue
  const nearby=steps.slice(Math.max(0,i-5),i+6).sort((x,y)=>x-y)
  const typical=nearby[Math.floor(nearby.length/2)],s=steps[i]
  if(s>Math.max(2,typical*4))errors.push('jump at frame '+frame)
  if(s===0||s<Math.min(.09,typical*.12))errors.push('freeze at frame '+frame)
 }
 return errors
}
function inspect(file){
 const ring=[Buffer.alloc(pixels),Buffer.alloc(pixels),Buffer.alloc(pixels)]
 let n=0,k=0,steps=[],peak={value:0,frame:0}
 let near=0,raw=0
 const issues=[]
 function accept(){
  const segment=segments[k]
  assert(segment,'Too many decoded frames')
  const a=ring[(n+1)%3],b=ring[(n+2)%3],c=ring[n%3]
  if(n>segment.start)steps.push(step(b,c))
  if(n>segment.start+1){
   const q=flash(a,b,c,n-1)
   near+=q.rapid;raw=Math.max(raw,q.raw)
   if(q.value>peak.value)peak=q
  }
  if(++n!==segment.end)return
  const label=segment.title
  for(const problem of jumps(steps,segment.start))issues.push(label+' '+problem)
  const origin=peak.x?' at '+(peak.frame/fps).toFixed(3)+'s HD ('+peak.x+','+peak.y+')':''
  console.log(label,'largest one-frame excursion',peak.value.toFixed(2)+origin)
  if(near)console.log('  fast foreground',near,'patches, original peak',raw.toFixed(2))
  raw=0;near=0
  if(peak.value>18)issues.push(label+' flash'+origin)
  peak={value:0,frame:n}
  steps=[]
  k++
 }
 return {
  buffer:()=>ring[n%3],accept,finish(){
   assert.equal(n,count,'Incorrect frame count in '+file)
   assert.equal(issues.length,0,issues.join('\n'))
  }
 }
}
async function scan(file){
 const test=inspect(file)
 const child=spawn(process.env.FFMPEG||'ffmpeg',[
  '-nostdin','-v','error','-xerror','-threads','3','-i',file,'-map','0:v:0',
  '-filter_threads','2','-vf','scale=480:240:flags=area,format=gray',
  '-fps_mode','passthrough','-f','rawvideo','-'
 ],{stdio:['ignore','pipe','inherit']})
 const closed=once(child,'close')
 let offset=0
 try{
  for await(const chunk of child.stdout){
   for(let i=0;i<chunk.length;){
    const n=chunk.copy(test.buffer(),offset,i)
    offset+=n;i+=n
    if(offset===pixels){test.accept();offset=0}
   }
  }
  assert.equal((await closed)[0],0,'Decoding failed')
  assert.equal(offset,0,'Partial last frame')
  test.finish()
 }finally{
  if(child.exitCode===null)child.kill()
 }
}

function controls(){
 // Hard edges moving three pixels per frame. A stationary comparison
 // would flag the bright strips as one-frame flashes.
 const a=Buffer.alloc(pixels),b=Buffer.alloc(pixels),c=Buffer.alloc(pixels)
 for(let i=0;i<pixels;i++){
  const x=i%width
  a[i]=x%11<3?130:35;b[i]=(x-3)%11<3?130:35;c[i]=(x-6)%11<3?130:35
 }
 assert.equal(flash(a,b,c,10).value,0)
 for(let y=48;y<56;y++)b.fill(221,width*y+112,width*y+120)
 const bad=flash(a,b,c,10)
 assert.deepEqual([bad.frame,bad.x,bad.y],[10,448,192])
 assert(bad.value>18)
 // Text on a board passes close to the edge of the picture. Keep
 // detecting a flash on top of that motion, including on the last
 // whole tile before the frame boundary.
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  const offset=j*width+i
  function paint(x){return (x*x+7*x+j*17+x*j*3+501)%121+42}
  a[offset]=paint(i+11);b[offset]=paint(i);c[offset]=paint(i-12)
 }
 for(const x of [248,464]){
  assert.equal(passing(a,b,c,x,72,60),0)
  for(let j=72;j<80;j++)b.fill(237,width*j+x,width*j+x+8)
  assert(passing(a,b,c,x,72,60)>18)
  const hit=flash(a,b,c,10)
  assert(hit.value>18)
 }
 const changes=new Array(35).fill(1)
 changes[12]=0;changes[23]=9
 assert.deepEqual(jumps(changes,600),['freeze at frame 613','jump at frame 624'])
 console.log('Pan, flash, duplicate and jump controls passed.')
}
const files=process.argv.slice(2)
assert(files.length,'Pass complete 60 fps trailer files or --test')
for(const file of files){
 if(file==='--test')controls()
 else await scan(file)
}
