// Validate the plan without a renderer. A real native trace from
// film.mm adds the view-dependent camera, passing people and moving
// wheel contacts which a spline alone cannot predict.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Mirror the interpolator in film.mm. Raw angles are continuous radians,
// so a move past -pi never takes the long way around to the next key.
function channel(keys,u){
 const t=u*(keys.length-1),i=Math.min(keys.length-2,Math.floor(t)),f=t-i
 return keys[i].map((b,j)=>{
  const c=keys[i+1][j]
  const p=i===0?c-b:(c-keys[i-1][j])/2
  const q=i+2===keys.length?c-b:(keys[i+2][j]-b)/2
  return b+f*((1-f)*(1-f)*p+f*(3-2*f)*(c-b)+f*(f-1)*q)
 })
}
const difference=(a,b)=>a.map((x,i)=>x-b[i])
const size=d=>Math.hypot(...d)
const degrees=180/Math.PI
const position=(i,j,s)=>(i+.5+.55*((j+.5)/s-.5))

export function checkPlan({shots,samples,frames,fps,lap}){
 for(const [i,[seconds,light,clock,setup,...track]] of shots.entries()){
  assert.equal(samples[i],16)
  assert([0,1,2,3].includes(light)&&Number.isFinite(clock))
  assert(frames[i]>=2*fps)
  const rail=Array.isArray(setup)
  if(!rail){
   const shutter=setup.shutter??.55
   assert(shutter>0&&shutter<=1)
   assert.equal(setup.position.length,4)
   assert(setup.position.every(Number.isFinite))
   for(const edit of track){
    assert(edit.length>=5&&edit.every(Number.isFinite)&&edit[0]>0)
    assert(Number.isInteger(edit[0]*fps))
   }
   assert.equal(track.reduce((sum,row)=>sum+row[0],0),seconds)
  }
  const keys=rail?[setup,...track]:setup.boom
  if(!keys)continue
  assert(keys.length>=2)
  for(const row of keys)assert(row.length===(rail?6:5)&&row.every(Number.isFinite))
  let previous
  for(let frame=0;frame<=frames[i];frame++){
   const key=channel(keys,frame/frames[i])
   assert(key.at(-1)>=20&&key.at(-1)<=82)
   if(!rail)assert(key[1]>1.5)
   if(previous){
    const d=difference(key,previous)
    const turn=rail?Math.hypot(d[2],d[3]):Math.abs(d[0])
    assert(turn*degrees*fps<20,'Fast pan at shot '+(i+1))
    if(rail)assert(Math.hypot(d[0],d[1],d[4])*fps<4,'Fast dolly at shot '+(i+1))
    assert(Math.abs(d.at(-1))*fps<4,'Rapid lens change at shot '+(i+1))
   }
   previous=key
  }
 }
 // Compare the Sun and Blue Hour passes at each shutter sample,
 // not just at the ends of the cameras' two-second overlap.
 const a=shots.at(-2).slice(3),b=shots.at(-1).slice(3)
 const start=frames.at(-2)-lap,count=samples.at(-1)
 for(let i=0;i<lap;i++)for(let j=0;j<count;j++){
  const p=position(i,j,count)
  const delta=difference(channel(a,(start+p)/frames.at(-2)),channel(b,p/frames.at(-1)))
  assert(size(delta)<1e-10,'Misaligned dissolve at frame '+i)
 }
}

const minimum=(rows,column)=>rows.reduce((m,p)=>p[column]<m[column]?p:m)
const peak=(values)=>Math.max(0,...values)
const fixed=x=>x.toFixed(3)
function span(rows,from,to){
 return rows.slice(1).map((p,i)=>difference(p.slice(from,to),rows[i].slice(from,to)))
}
function curve(steps){
 return peak(steps.slice(1).map((d,i)=>size(difference(d,steps[i]))))
}
// A previous contact sheet can have the same number of frames after a
// small framing change. Compare the actual rails and booms against this
// shot list, allowing for either single or multi-sample trace timing.
function checkLens(row,shot,u,du){
 const setup=shot[3],rail=Array.isArray(setup)
 const keys=rail?shot.slice(3):setup.boom
 if(!keys)return
 function at(t){
  const q=channel(keys,t)
  if(rail)return [q[0],q[4],q[1],q[2],q[3],q[5]]
  const [yaw,r,eye,aim,fov]=q
  return [row[2]+r*Math.cos(yaw),row[3]+eye,row[4]+r*Math.sin(yaw),
   yaw+Math.PI+(setup.pan??0),Math.atan2(aim-eye,r),fov]
 }
 const a=at(u),b=at(u+(.5+.5*(setup.shutter??.55))*du)
 for(let j=0;j<6;j++){
  const value=row[5+j]
  assert(value>=Math.min(a[j],b[j])-.00035&&value<=Math.max(a[j],b[j])+.00035,
   'Lens differs from shot list at frame '+row[1])
 }
}
export function checkTrace(file,{shots,frames,titles,fps,roll,lap}){
 const trace=readFileSync(file,'utf8').trim().split('\n').map(s=>JSON.parse(s))
 assert.equal(trace.length,roll,'Missing frames in preflight')
 let start=0
 const issues=[]
 console.log('Shot • nearest body, wheel, lens, view, car and coach (m) @ raw frame • peak camera speed (m/s), turn (°/s), frame step change (mm)')
 for(const [i,length] of frames.entries()){
  const name=titles[i],end=start+length,rows=trace.slice(start,end)
  const setup=shots[i][3],live=!Array.isArray(setup)&&!setup.meal
  const bike=Boolean(setup.flags&1)
  for(const [n,row] of rows.entries()){
   assert(row.length===21&&row.every(Number.isFinite),name+' malformed frame '+n)
   assert.equal(row[0],i);assert.equal(row[1],start+n)
   checkLens(row,shots[i],n/length,1/length)
  }
  const body=span(rows,2,5),eye=span(rows,5,8),turn=span(rows,8,10)
  const speed=peak(eye.map(size))*fps,spin=peak(turn.map(size))*fps*degrees
  const changes=curve(eye)*1000
  const gaps=[[11,'body',.79],[12,'wheel',.61],[13,'lens',.43],[14,'view',.31],
   [18,'car',.36],[19,'coach',.36]].map(([column,label,limit])=>{
   const row=minimum(rows,column),d=row[column]
   if(d<limit)issues.push(name+' '+label+' gap '+fixed(d)+'m at '+row[1])
   return d>=99?'—':fixed(d)+'@'+row[1]
  })
  console.log(name,...gaps,fixed(speed),fixed(spin),fixed(changes))
  if(live){
   const clear=minimum(rows,20)
   if(clear[20]<.9999)issues.push(name+' obstructed follow camera at frame '+clear[1]+' ('+fixed(clear[20])+')')
   const travel=body.reduce((s,d)=>s+Math.hypot(d[0],d[2]),0)
   if(travel<(bike?7.7:2)*shots[i][0])issues.push(name+' slowed unexpectedly')
  }
  if(setup.meal){
   if(!rows.some(row=>!row[16])||!rows.at(-1)[16])issues.push(name+' meal handoff missing')
   if(rows.filter(row=>row[17]).length<fps)issues.push(name+' dish out of view')
  }
  if(speed>(bike?10:4.5)||changes>3.5)issues.push(name+' camera lurch')
  if(spin>(setup.meal?92:25))issues.push(name+' excessive turn rate')
  start=end
 }
 // Both sides of the final lighting transition must agree even after
 // the real camera and the native motion sampler have run.
 const blue=roll-frames.at(-1)
 for(let i=0;i<lap;i++){
  const a=trace[blue-lap+i],b=trace[blue+i]
  assert(size(difference(a.slice(5,11),b.slice(5,11)))<.00001,'Mismatch at frame '+(blue+i))
 }
 assert.equal(issues.length,0,issues.join('\n'))
}
