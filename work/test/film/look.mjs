// Capture all six directions in a single frame of simulation. Overlap
// the faces to avoid hard edges where screen-space effects meet.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,statSync} from 'node:fs'
import {createCanvas,loadImage} from '@napi-rs/canvas'

// Name, east, south, eye height, light preset and seconds on the game clock
const sites=[
 ['university',38.922,-9.362,1.717,2,74.235],
 ['local-union',135.008,-11.722,1.715,1,48.337],
 ['bar',134.974,-23.55,1.648,1,23.71],
 ['wildseed',-345.75193,728.38711,1.702,1,42.33],
 ['mural',-338.144,733.312,1.658,1,46.028],
 ['ramona',85.74,801.248,1.673,1,119.44],
 ['paly',-475.772,952.044,1.832,2,83.1],
 ['willow',323.44,-726.074,2.624,1,34.8]
]
const dir='build/look',width=2048,faces=['front','right','back','left','up','down']
const selected=process.argv.slice(2),jobs=[]
for(const name of selected)assert(sites.some(s=>s[0]===name),'Unknown stop '+name)
for(const [name,x,z,y,mode,time] of sites){
 if(selected.length&&!selected.includes(name))continue
 assert(!jobs.some(j=>j[0]===name))
 const base='test/around-'+name+'-'
 const start=['-mode',mode,'-time',time,'-view',x,z,-Math.PI/2,0,'-y',y]
 jobs.push([name,base,start])
 for(const [j,face] of faces.entries()){
  // Leave the pole just short of vertical, so the camera's right
  // vector is well defined. The error is below .002 source pixels.
  const pitch=j===4?1.570795:j===5?-1.570795:0
  const yaw=(j<4?j-1:-1)*Math.PI/2
  start.push('-look',yaw,pitch,98,'around-'+name+'-'+face)
 }
}
if(!process.env.REUSE_VIEWS){
 execFileSync('build/cubeRender',['-size',width,width,'-q',3,'-frames',32,...jobs.flatMap(j=>j[2])],{stdio:'inherit'})
}
for(const [name,base] of jobs){
 mkdirSync(dir+'/'+name,{recursive:true})
 for(const face of faces){
  const source=await loadImage(base+face+'.png')
  assert.equal(source.width,width)
  assert.equal(source.height,width)
  for(const [size,q,prefix] of [[width,91,''],[1160,89,'s-'],[272,82,'p-']]){
   const canvas=createCanvas(size,size),ctx=canvas.getContext('2d')
   ctx.imageSmoothingQuality='high'
   ctx.drawImage(source,0,0,size,size)
   const file=dir+'/'+name+'/'+prefix+face+'.webp'
   writeFileSync(file,await canvas.encode('webp',q))
   assert(statSync(file).size>512,file)
  }
 }
 console.log(name,'ready')
}
