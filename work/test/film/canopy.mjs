// Check the published edit as well as the underlying meshes. Changes to
// camera framing or cuts in autumnFilm.mjs need new sight lines here.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const files=process.argv.slice(2)
assert(files.length,'Pass one or more complete 60 fps trailer files')
const shots=[
 // Start time, frame count, threshold and test windows. Each window gives
 // first and last frame within the shot, then left, top, right, bottom
 // in the HD frame. Exclude the lamp and trunk as they pass the lens.
 ['Stanford Theatre',10,300,10,[
  [1,157,1500,32,1904,236],
  [245,298,1440,4,1904,236]
 ]],
 // Follow the second tree, enlarging the box as the bicycle gets closer.
 // Stay below the low branch of the first tree.
 ['Caltrain',27.5,150,8,[
  [1,101,930,318,1064,376],
  [102,120,934,204,1150,354],
  [121,148,946,160,1162,304]
 ]]
]

function check(file,[name,time,count,limit,regions]){
 const x=Math.min(...regions.map(r=>r[2])),y=Math.min(...regions.map(r=>r[3]))
 const w=Math.max(...regions.map(r=>r[4]))-x,h=Math.max(...regions.map(r=>r[5]))-y
 const pixels=w*h
 const frames=execFileSync(process.env.FFMPEG||'ffmpeg',[
  '-nostdin','-v','error','-xerror','-ss',String(time),'-i',file,'-map','0:v:0',
  '-vf',`scale=1920:960:flags=area,crop=${w}:${h}:${x}:${y},format=gray`,
  '-frames:v',String(count),'-f','rawvideo','-'
 ],{maxBuffer:pixels*count+65536})
 assert.equal(frames.length,pixels*count,'Incomplete shot at '+time+'s')
 const size=32,pitch=w+1,area=new Int32Array(pitch*(h+1))
 let peak=0,at=0
 for(const [first,last,l,t,r,b] of regions){
  assert(first>=1&&last<count-1&&first<=last&&r-l>=size&&b-t>=size)
  // Zero the two borders of a summed-area table once for this window.
  area.fill(0)
  for(let i=first;i<=last;i++){
   // A steady pan can move a bright edge through a patch of leaves.
   // Compare the change in mean luminance on either side of this frame.
   // Summing before taking the absolute value suppresses single glints.
   for(let v=t-y;v<b-y;v++){
    let row=0
    for(let u=l-x;u<r-x;u++){
     const p=pixels*i+v*w+u
     row+=frames[p-pixels]-2*frames[p]+frames[p+pixels]
     const j=(v+1)*pitch+u+1
     area[j]=row+area[j-pitch]
    }
   }
   for(let v=t-y;v<=b-y-size;v+=4)for(let u=l-x;u<=r-x-size;u+=4){
    const a=v*pitch+u,d=a+size*pitch
    const change=Math.abs(area[d+size]+area[a]-area[a+size]-area[d])/(size*size)
    if(change>peak){peak=change;at=i}
   }
  }
 }
 console.log(file,name,'peak',peak.toFixed(2),'at',(time+at/60).toFixed(3)+'s','limit',limit)
 // Guard against sampling an entirely blank or frozen shot.
 return peak>.1&&peak<limit
}
for(const file of files)for(const shot of shots)if(!check(file,shot))process.exitCode=1
