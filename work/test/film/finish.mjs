// Assemble 3,720 lossless RGB frames (60 fps) with the original mix.
// Run in work. See README.md alongside this file for capture instructions.
import {spawnSync} from 'node:child_process'
import {dirname,join} from 'node:path'
import assert from 'node:assert/strict'

const [take,mix,output,quality='master',webSource]=process.argv.slice(2)
assert(take&&mix&&output&&['master','draft'].includes(quality))
assert(!webSource||quality==='master'&&webSource!==output,'Use a separate file for the lossless HD edit')
const draft=quality==='draft',titleDir=dirname(output)
const fps=60,n=60*fps,lap=2*fps
const start=n-8.5*fps,tail=n-start
const width=draft?960:3840,height=width/2,dx=Math.round(260*width/1920)
const graphics=[
 ['velvet',0,52.43,1.68],
 ['sycamore',dx,52.84,1.08],
 ['avenue',dx,53.14,1.12],
 ['season',dx,53.78,1.07],
 ['filmcredit',0,54.23,.884]
]
function run(exe,args){
 const result=spawnSync(exe,args,{stdio:'inherit'})
 if(result.error)throw result.error
 if(result.status!==0)process.exit(result.status||1)
}
run(process.execPath,['test/film/titles.mjs',String(width/1920),titleDir])
const reset='settb=1/60,setpts=N'
const convert='in_range=full:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd'
const graph=[
 `[0:v]scale=${width}:${height}:${convert},format=yuv420p,setsar=1,split=4[a][b][c][d]`,
 `[a]trim=end_frame=${start},${reset}[before]`,
 `[b]trim=start_frame=${start}:end_frame=${start+lap},${reset}[sun]`,
 `[c]trim=start_frame=${start+lap}:end_frame=${start+lap*2},${reset}[blue]`,
 `[d]trim=start_frame=${start+lap*2}:end_frame=${n+lap},${reset}[after]`,
 // The sun and dusk cameras move in lockstep. Delimit the overlap by
 // frame index to keep every frame on the original musical downbeat.
 `[sun][blue]blend=all_expr='A+(B-A)*(N-0.5)/${lap}':shortest=1[dissolve]`,
 `[dissolve][after]concat=n=2:v=1:a=0,${reset}[base0]`
]
const inputs=['-probesize','96M','-i',take,'-i',mix]
for(let [i,[name,x,t,d]]of graphics.entries()){
 inputs.push('-framerate','60','-i',join(titleDir,name+'.png'))
 const frame=Math.round(t*fps)-start,length=Math.round(d*fps)
 graph.push(`[${i+2}:v]scale=${width}:${height}:${convert},format=yuva420p,loop=-1:1:0,trim=end_frame=${tail},${reset},fade=t=in:s=${frame}:n=${length}:alpha=1[g${i}]`)
 graph.push(`[base${i}][g${i}]overlay=x=${x}:y=0:shortest=1[base${i+1}]`)
}
graph.push(`[before][base${graphics.length}]concat=n=2:v=1:a=0,${reset},fade=out:s=${n-89}:n=85[v]`)
// Keep fine branches out of an extra compression pass. Scale the finished
// picture before the master encoder and save those HD samples losslessly.
if(webSource)graph.push('[v]split=2[release][hd]',
 '[hd]scale=1920:960:flags=lanczos+accurate_rnd,format=yuv420p[web]')
const timing=['-map','1:a:0','-fps_mode','cfr','-r','60','-video_track_timescale','60000','-c:a','copy']
const tags=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
 '-metadata','title=Palo Alto in Autumn','-metadata','comment=Captured in the Mac game. Map data © OpenStreetMap contributors. Sources and vehicle credits at github.com/moppywhip/palo-alto-in-autumn']
run(process.env.FFMPEG||'ffmpeg',[
 '-hide_banner','-nostdin','-n','-loglevel','warning','-stats','-stats_period','5','-filter_complex_threads','5',
 ...inputs,'-filter_complex',graph.join(';'),'-map',webSource?'[release]':'[v]',...timing,
 '-c:v','libx264','-preset',draft?'veryfast':'medium',
 '-threads','10','-crf',draft?'15':'16','-g','120','-keyint_min','12',
 '-x264-params','colorprim=bt709:transfer=bt709:colormatrix=bt709',
 '-profile:v','high','-level:v',draft?'4.2':'5.2','-maxrate',draft?'37M':'175M','-bufsize',draft?'48M':'190M',
 ...tags,'-movflags','+faststart',output,
 ...(webSource?['-map','[web]',...timing,'-c:v','libx264','-threads','4','-preset','ultrafast',
  '-qp','0','-g','60',...tags,webSource]:[])
])
