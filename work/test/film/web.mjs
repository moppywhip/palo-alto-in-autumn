// Build the 60 fps copy that plays on the game page. Leave enough room
// for sound and the MP4 index under GitHub's 100 MiB object limit.
import {spawnSync} from 'node:child_process'
import {statSync,existsSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const [master,output,mode='hd']=process.argv.slice(2)
assert(master&&output&&existsSync(master)&&!existsSync(output),'Pass the lossless HD edit or 4K master and a new .mp4 output path')
assert(['hd','--small'].includes(mode),'Use --small for the data saver version')
const small=mode==='--small'
const size=small?'1280:640':'1920:960'
// The first shots have more motion and foliage than the rest of the film.
// Bound the short bitrate peaks as well as the average on a slow link.
const [rate,peak,buffer,gop]=small?['4380k','6140k','4175k','90']:['13280k','24M','32M','120']
const scratch=mkdtempSync(join(tmpdir(),'autumn-film-'))
try{
 for(const pass of [1,2]){
  const args=[
   '-nostdin','-hide_banner','-loglevel','warning','-stats','-stats_period','5',
   '-filter_threads',small?'3':'4',...(small?['-threads','4']:[]),
   '-i',master,'-map','0:v:0','-vf',`scale=${size}:flags=lanczos+accurate_rnd,format=yuv420p`,
   '-c:v','libx264','-profile:v','high','-level:v','4.2','-preset','slow','-threads',small?'8':'10',
   '-b:v',rate,'-maxrate',peak,'-bufsize',buffer,'-g',gop,'-keyint_min','12',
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
