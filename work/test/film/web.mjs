// Build the 60 fps copy that plays on the game page. Leave enough room
// for sound and the MP4 index under GitHub's 100 MiB object limit.
import {spawnSync} from 'node:child_process'
import {statSync,existsSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const [master,output]=process.argv.slice(2)
assert(master&&output&&existsSync(master)&&!existsSync(output),'Pass the lossless HD edit or 4K master and a new .mp4 output path')
const scratch=mkdtempSync(join(tmpdir(),'autumn-film-'))
try{
 for(const pass of [1,2]){
  const args=[
   '-nostdin','-hide_banner','-loglevel','warning','-stats','-stats_period','5','-filter_threads','4',
   '-i',master,'-map','0:v:0','-vf','scale=1920:960:flags=lanczos+accurate_rnd,format=yuv420p',
   '-c:v','libx264','-profile:v','high','-level:v','4.2','-preset','slow','-threads','10',
   '-b:v','13280k','-maxrate','24M','-bufsize','32M','-g','120','-keyint_min','12',
   '-x264-params','colorprim=bt709:transfer=bt709:colormatrix=bt709',
   '-color_trc','bt709','-colorspace','bt709','-color_primaries','bt709',
   '-fps_mode','passthrough','-pass',String(pass),'-passlogfile',join(scratch,'web')
  ]
  args.push(...(pass===1?['-y','-an','-f','null','/dev/null']:
   ['-n','-map','0:a:0','-c:a','copy','-video_track_timescale','60000','-movflags','+faststart',output]))
  const result=spawnSync(process.env.FFMPEG||'ffmpeg',args,{stdio:'inherit'})
  if(result.error)throw result.error
  assert.equal(result.status,0,'Web encode failed on pass '+pass)
 }
 assert(statSync(output).size<100*1024*1024,'Too large for Pages')
}finally{
 rmSync(scratch,{recursive:true,force:true})
}
