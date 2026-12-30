// Lossless replacements for whole shots. Keep both sets of source
// media. The editor and audio mix use the same revised frame numbers.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {join} from 'node:path'
import {shots,titles,frames,fps,lap,roll,samples} from '../autumnFilm.mjs'
import {checkPlan,checkTrace} from './motion.mjs'

const [dir,name,...takes]=process.argv.slice(2)
assert(dir&&name&&takes.length,'Specify a capture folder, new take name and replacements, e.g. train=7 palm=9')
const safe=key=>assert(/^[\w-]+$/.test(key),'Use a plain take name inside the capture folder')
safe(name)
const read=file=>readFileSync(join(dir,file),'utf8').trim()
const load=file=>JSON.parse(read(file))
function source(base,which,plan,report){
 const film=join(dir,base+'.mp4')
 assert(existsSync(film),'Missing '+film)
 const list=load(plan)
 const trace=read(report).split(/\r?\n/)
 assert.equal(list.length,shots.length,'Wrong edit length for '+base)
 const end=frames.slice(0,Math.max(...which)).reduce((sum,n)=>sum+n,0)
 assert(trace.length===roll||trace.length===end,'Incomplete report for '+base)
 let n=0,local=0
 return frames.map((size,i)=>{
  assert.equal(list[i][0],size/fps,'Mismatched duration at '+titles[i])
  const video=which.includes(i+1)
  const records=trace.slice(n,n+size)
  const row={film,start:local,size,records,setup:list[i]}
  n+=size
  if(!video)return null
  local+=size
  return row
 })
}

const order=shots.map((_,i)=>i+1)
const selected=source('takes',order,'shots.json','recorded.jsonl')
for(const spec of takes){
 const [base,ids,picks]=spec.split('=')
 safe(base)
 assert(ids&&ids.split(',').every(n=>order.includes(+n)),'Invalid shots for '+base)
 const indices=ids.split(',').map(Number)
 const use=picks?picks.split(',').map(Number):indices
 assert.equal(new Set(indices).size,indices.length)
 const alt=source(base,indices,base+'.json',base+'.jsonl')
 for(const i of use){
  assert(alt[i-1],'Missing pickup '+i+' in '+base)
  selected[i-1]=alt[i-1]
 }
}
const plan={frames,titles,fps,lap,roll,samples,shots:selected.map(row=>row.setup)}
checkPlan(plan)
const output=join(dir,name)
for(const ext of ['.mp4','.json','.jsonl'])assert(!existsSync(output+ext),'Use a fresh output name')
writeFileSync(output+'.jsonl',selected.flatMap(row=>row.records).join('\n')+'\n',{flag:'wx'})
checkTrace(output+'.jsonl',plan)
writeFileSync(output+'.json',JSON.stringify(plan.shots)+'\n',{flag:'wx'})

// Trim precisely after seeking to a preceding keyframe. A 225-frame
// cut can end halfway through a 30-frame group. Reassign the timebase
// after joining, preserving full-range RGB throughout.
const spans=[]
for(const {film,start,size} of selected){
 const prev=spans.at(-1)
 if(prev?.film===film&&prev.start+prev.size===start)prev.size+=size
 else spans.push({film,start,size})
}
const inputs=[],filters=[]
let chain=''
for(const [i,{film,start,size}] of spans.entries()){
 console.log(film,start,size)
 inputs.push('-threads','2','-probesize','96M','-ss',String(start/fps),'-t',String(size/fps),'-i',film)
 filters.push('['+i+':v]trim=end_frame='+size+',format=bgr0,settb=1/'+fps+',setpts=N[v'+i+']')
 chain+='[v'+i+']'
}
filters.push(chain+'concat=n='+spans.length+':v=1:a=0,settb=1/60000,setpts=N*1000[out]')
const result=spawnSync(process.env.FFMPEG||'ffmpeg',[
 '-nostdin','-n','-hide_banner','-loglevel','warning','-xerror','-stats','-stats_period','8',
 '-filter_complex_threads','3',...inputs,'-filter_complex',filters.join(';'),
 '-map','[out]','-an','-enc_time_base:v','1:'+fps,'-pix_fmt','bgr0','-threads','5','-c:v','libx264rgb',
 '-qp','0','-g','30','-preset','ultrafast','-fps_mode','passthrough','-video_track_timescale','60000',
 '-movflags','+frag_keyframe+empty_moov+default_base_moof',output+'.mp4'
],{stdio:'inherit'})
if(result.error)throw result.error
assert.equal(result.status,0,'Editing failed')

// Check real decoded pixels on both sides of every splice. In particular,
// a timestamp rounded to the next keyframe can silently lose 15 frames.
function sample(file,n){
 const r=spawnSync(process.env.FFMPEG||'ffmpeg',[
  '-v','error','-xerror','-nostdin','-threads','3','-ss',String(n/fps),
  '-probesize','96M','-i',file,'-frames:v','1','-map','0:v','-pix_fmt','bgr0','-f','framemd5','-'
 ],{encoding:'utf8'})
 if(r.error)throw r.error
 assert.equal(r.status,0,r.stderr)
 const digest=r.stdout.trim().split(',').at(-1).trim()
 assert(/^[a-f0-9]{32}$/.test(digest),'Missing frame '+n+' in '+file)
 return digest
}
let cursor=0
for(const {film,start,size} of spans){
 for(const d of [0,size-1])
  assert.equal(sample(output+'.mp4',cursor+d),sample(film,start+d),'Pixel mismatch at frame '+(cursor+d))
 cursor+=size
}
assert.equal(cursor,roll)
console.log('Verified',cursor,'frames across',spans.length,'spans with matching pixels at each cut')
