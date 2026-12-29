// Capture all six directions in a single frame of simulation. Overlap
// the faces to avoid hard edges where screen-space effects meet.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdirSync,writeFileSync,statSync} from 'node:fs'
import {createCanvas,loadImage} from '@napi-rs/canvas'
import {diningSeats} from '../../src/dining.js'

// Resolve from the current game seats and use the actual sit and order
// controls. The seated observer supplies the eye position on all six faces.
function table(name,id,dish,time){
 const seat=diningSeats.find(s=>s.table.id===id)
 assert(seat,'Missing seat '+id)
 return [name,...seat.table.approach,null,1,time,['-sit','-orderAt',dish,245],seat.center]
}
// Name, east, south, eye height, light preset and seconds on the game clock
const sites=[
 ['university',38.922,-9.362,1.717,2,74.235],
 ['local-union',135.008,-11.722,1.715,1,48.337],
 ['bar',134.974,-23.55,1.648,1,23.71],
 table('burger','271-6a',1,58.337),
 table('brunch','271-12b',2,58.337),
 ['wildseed',-345.75193,728.38711,1.702,1,42.33],
 ['mural',-338.144,733.312,1.658,1,46.028],
 table('pizza','poppies',2,58.337),
 table('bao','shibori',1,58.337),
 // The bicycle passes this point in the Caltrain shot. Stand at walking
 // height under the same branch while the train passes the fence.
 ['caltrain',-230.969,82.039,1.724,1,25.78],
 ['emerson',-4.018,888.033,1.683,2,66.51],
 ['ramona',85.74,801.248,1.673,1,119.44],
 ['paly',-475.772,952.044,1.832,2,83.1],
 ['stadium',-326.164,1225.366,1.732,2,72.08],
 ['creek',-155.02,-692,-6.16,2,59.25],
 ['willow',323.44,-726.074,2.624,1,34.8]
]
const dir='build/look',width=2048,faces=['front','right','back','left','up','down']
const selected=process.argv.slice(2),jobs=[]
for(const name of selected)assert(sites.some(s=>s[0]===name),'Unknown stop '+name)
for(const [name,x,z,y,mode,time,action,yaw0] of sites){
 if(selected.length&&!selected.includes(name))continue
 assert(!jobs.some(j=>j[0]===name))
 const base='test/around-'+name+'-'
 const start=['-mode',mode,'-time',time,'-view',x,z,yaw0??-Math.PI/2,0]
 start.push(...(action||['-y',y]))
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

// A forward-facing cube image mostly shows the far side of the room.
// Use the same meal and clock with the seated lens angled at the plate.
const tables=sites.filter(s=>s[6]&&(!selected.length||selected.includes(s[0])))
if(tables.length){
 const angles=tables.flatMap(([name,x,z,,mode,time,action,yaw])=>
  ['-mode',mode,'-time',time,'-view',x,z,yaw,0,...action,'-look',yaw,-.77,45,'dish-'+name])
 if(!process.env.REUSE_VIEWS){
  execFileSync('build/cubeRender',['-frames',25,'-size',760,520,'-q',3,...angles],{stdio:'inherit'})
 }
 for(const [name] of tables){
  const plate=await loadImage('test/dish-'+name+'.png')
  const canvas=createCanvas(480,328),ctx=canvas.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(plate,0,0,480,328)
  writeFileSync(dir+'/'+name+'/table.webp',await canvas.encode('webp',91))
 }
}
