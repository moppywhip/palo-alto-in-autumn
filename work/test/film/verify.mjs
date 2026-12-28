// Check the timestamps presented by a decoder, including reordered B frames.
// Compare AAC packets and their timestamps against the supplied sound mix.
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const tour=process.argv[2]
const frames=tour==='--lunch'?2160:tour==='--wildseed'?1800:3600
const [mix,...files]=process.argv.slice(frames===3600?2:3)
assert(mix&&files.length,'Pass the reference mix, then one or more exports')
function packets(file,stream){
 const table=execFileSync(process.env.FFMPEG||'ffmpeg',['-v','error','-xerror','-i',file,'-map',stream,
  '-c','copy','-f','framehash','-hash','sha256','-'],{encoding:'utf8',maxBuffer:4e6})
 const rows=table.trim().split('\n').filter(r=>!r.startsWith('#')).map(r=>r.split(',').map(c=>c.trim()))
 assert(rows.length>0)
 const [_,unit,timescale]=table.match(/#tb 0: (\d+)\/(\d+)/)
 return {rows,scale:+timescale/unit}
}
function soundtrack(file){
 const {rows,scale}=packets(file,'0:a:0')
 const hash=createHash('sha256')
 for(const [,dts,pts,dur,,digest] of rows)hash.update(JSON.stringify([dts/scale,pts/scale,dur/scale,digest]))
 return hash.digest('hex')
}
const expected=soundtrack(mix)
for(const file of files){
 const {rows,scale}=packets(file,'0:v:0')
 assert.equal(rows.length,frames,file)
 rows.sort((a,b)=>a[2]-b[2])
 for(const [i,row] of rows.entries()){
  assert.equal(+row[2]*60,i*scale,'Presentation timestamp at frame '+i)
  assert.equal(+row[3]*60,scale,'Duration at frame '+i)
 }
 assert.equal(soundtrack(file),expected,'The original audio and timing must both be preserved')
 console.log(file,'has',frames,'consecutive frames at 60 fps and matches the mix.')
}
