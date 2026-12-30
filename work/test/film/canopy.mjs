// Check the published edit as well as the underlying meshes. Changes to
// camera framing or cuts in autumnFilm.mjs need new sight lines here.
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'

const files=process.argv.slice(2)
const archive=files[0]==='--preview51'
if(archive)files.shift()
assert(files.length,'Pass one or more complete 60 fps trailer files or --test')
const preview51=[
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
// Current shot windows, in 1920 x 960 coordinates. Follow the lit
// crown on Emerson down to the sidewalk and the more distant crown
// behind the lamp on University. Switch sides before the post crosses.
const shots=archive?preview51:[
 ['Emerson',0,375,10,[
  [1,106,1088,158,1582,362],
  [107,223,1140,98,1576,284],
  [224,301,1184,32,1460,212],
  [302,373,948,16,1260,174]
 ]],
 // On University the near leaves cross the upper corners. Track
 // the trees over the theatre and then the gold crown across the road.
 ['University',6.25,225,10,[
  [1,117,774,116,994,316],
  [118,223,1156,38,1484,226]
 ]],
 ['Stanford Theatre',10,300,10,[
  [1,154,1500,32,1904,236],
  [155,192,1092,20,1236,176],
  [193,244,1140,8,1360,196],
  [245,298,1440,4,1904,236]
 ]],
 ['Caltrain',27.5,225,8,[
  [1,54,928,318,1036,372],
  [55,80,906,268,1060,354],
  [81,98,910,176,1100,320],
  [99,146,946,160,1162,304],
  [147,186,924,124,1112,266],
  [187,223,920,146,1060,302]
 ]],
 // Follow the row of fronds across the road. On this bike lane
 // the closest trunks sweep past the right edge of the picture.
 ['Palm Drive',35,300,10,[
  [1,298,298,48,678,362],
  [1,298,686,204,820,388]
 ]],
 // Keep the patch above the closing titles, including the two
 // seconds of overlapping light on University.
 ['Theatre lights',50,510,10,[[1,508,1336,18,1752,174]]]
]

// Estimate motion using only foliage *outside* the measured patch.
// An edge passing through a fixed square can give a large second
// difference even while every leaf stays visible. Require the same
// translation on either side and a substantial improvement for both
// neighbours. Never optimise the displacement for the centre itself.
// One estimate per block of neighbouring patch origins. Only sample
// outside the entire block plus the radius of the search, so a pop in
// a tested patch cannot help the tracker pick a convenient direction.
const size=32,radius=8,block=24,border=52
function follow(frames,pixels,i,w,h,u,v){
 const offsets=[]
 const reach=block+size,origin=i*pixels+v*w+u
 for(let a=-26;a<reach+26;a+=7)for(let b=-26;b<reach+26;b+=7){
  if(a>=-radius&&b>=-radius&&a<=reach+radius&&b<=reach+radius)continue
  if(v+a<radius||v+a>=h-radius||u+b<radius||u+b>=w-radius)continue
  offsets.push(origin+a*w+b)
 }
 if(offsets.length<30)return [0,0]
 let stillA=0,stillB=0,best=Infinity,dx=0,dy=0
 for(const p of offsets){
  stillA+=Math.abs(frames[p-pixels]-frames[p])
  stillB+=Math.abs(frames[p+pixels]-frames[p])
 }
 if(Math.min(stillA,stillB)<offsets.length)return [0,0]
 for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
  let a=0,b=0
  const step=pixels+y*w+x
  for(const p of offsets){
   a+=Math.abs(frames[p-step]-frames[p])
   b+=Math.abs(frames[p+step]-frames[p])
   if(a+b>best)break
  }
  if(a+b<best&&a<.67*stillA&&b<.67*stillB){
   best=a+b;dx=x;dy=y
  }
 }
 return [dx,dy]
}

function check(file,[name,time,count,limit,regions]){
 const x=Math.max(0,Math.min(...regions.map(r=>r[2]))-border)
 const y=Math.max(0,Math.min(...regions.map(r=>r[3]))-border)
 const w=Math.min(1920,Math.max(...regions.map(r=>r[4]))+border)-x
 const h=Math.min(960,Math.max(...regions.map(r=>r[5]))+border)-y
 const pixels=w*h
 const frames=execFileSync(process.env.FFMPEG||'ffmpeg',[
  '-nostdin','-v','error','-xerror','-ss',String(time),'-i',file,'-map','0:v:0',
  '-vf',`scale=1920:960:flags=area,crop=${w}:${h}:${x}:${y},format=gray`,
  '-frames:v',String(count),'-f','rawvideo','-'
 ],{maxBuffer:pixels*count+65536})
 assert.equal(frames.length,pixels*count,'Incomplete shot at '+time+'s')
 const {peak,at,left,top,fixed}=measure(frames,x,y,w,h,count,regions,!archive)
 console.log(file,name,'fixed peak',fixed.toFixed(2),'checked peak',peak.toFixed(2),
  'at',(time+at/60).toFixed(3)+'s','HD ('+left+','+top+')','limit',limit)
 // Guard against sampling an entirely blank or frozen shot.
 return fixed>.1&&peak<limit
}
function measure(frames,x,y,w,h,count,regions,track=true){
 const pitch=w+1
 const ring=Array.from({length:3},()=>new Int32Array(pitch*(h+1)))
 function sum(i){
  const table=ring[i%3]
  for(let j=0;j<h;j++){
   let n=0
   const a=(h*i+j)*w,b=(j+1)*pitch+1
   for(let k=0;k<w;k++){
    n+=frames[a+k]
    table[b+k]=n+table[b+k-pitch]
   }
  }
 }
 function patch(table,p){
  const q=p+size*pitch
  return table[q+size]-table[p+size]-table[q]+table[p]
 }
 let peak=0,at=0,left=0,top=0,fixed=0
 for(const [first,last,l,t,r,b] of regions){
  assert(first>=1&&last<count-1&&first<=last&&r-l>=size&&b-t>=size)
  sum(first-1);sum(first)
  for(let i=first;i<=last;i++){
   sum(i+1)
   const prev=ring[(i+2)%3],now=ring[i%3],next=ring[(i+1)%3]
   for(let j=t-y;j<=b-y-size;j+=block)for(let k=l-x;k<=r-x-size;k+=block){
    const [dx,dy]=track?follow(frames,w*h,i,w,h,k,j):[0,0]
    const to=Math.min(j+block-1,b-y-size),end=Math.min(k+block-1,r-x-size)
    for(let v=j;v<=to;v+=4)for(let u=k;u<=end;u+=4){
     const a=v*pitch+u,c=2*patch(now,a)
     const raw=Math.abs(patch(prev,a)+patch(next,a)-c)/(size*size)
     fixed=Math.max(raw,fixed)
     const safe=u>=Math.abs(dx)&&u+size+Math.abs(dx)<=w&&v>=Math.abs(dy)&&v+size+Math.abs(dy)<=h
     const d=safe?dy*pitch+dx:0
     const change=d?Math.abs(patch(prev,a-d)+patch(next,a+d)-c)/(size*size):raw
     if(change>peak){peak=change;at=i;left=x+u;top=y+v}
    }
   }
  }
 }
 return {peak,at,left,top,fixed}
}
function controls(){
 // A steady brightness ramp interrupted by a permanent step
 // in the middle of the measured patch.
 const w=96,h=76,count=22,pixels=w*h,frames=Buffer.alloc(count*pixels)
 const run=()=>measure(frames,0,0,w,h,count,[[1,20,8,4,88,68]])
 for(let i=0;i<count;i++)frames.fill(60+i*2,i*pixels,(i+1)*pixels)
 assert.equal(run().peak,0)
 for(let i=11;i<count;i++)for(let v=20;v<52;v++){
  const p=i*pixels+v*w+24
  frames.fill(108+i*2,p,p+32)
 }
 assert.deepEqual(run(),{peak:48,at:10,left:24,top:20,fixed:48})
 // A bright sky gap moving behind the same branch. The ring around
 // the measured square shares its motion. A leaf disappearing in the
 // square, whether for one frame or for good, must still fail.
 const m=128,k=128,band=m*k,data=Buffer.alloc(5*band)
 const ranges=[[1,3,48,48,80,80]]
 function slide(type){
  for(let i=0;i<5;i++)for(let y=0;y<k;y++)for(let x=0;x<m;x++){
   const xx=x-(i-2)*4,yy=y+(i-2)*5
   const leaf=xx>=48&&xx<80&&yy>=48&&yy<80
   const change=leaf&&(type==='pop'&&i>2||type==='flash'&&i===2)
   data[i*band+y*m+x]=(xx<48?32:188)+((xx*xx+3*xx+xx*yy+7*yy+10240)%13)-(change?47:0)
  }
  return measure(data,0,0,m,k,5,ranges)
 }
 assert(slide('pan').fixed>10)
 assert(slide('pan').peak<.1)
 assert.equal(slide('flash').peak,94)
 assert.equal(slide('pop').peak,47)
 for(const [name,,length,,regions] of shots){
  for(const [a,b,x,y,r,t] of regions){
   assert(a>=1&&a<=b&&b<length-1&&x>=0&&y>=0&&r<=1920&&t<=960,name)
   assert(r-x>=32&&t-y>=32&&[x,y,r,t].every(n=>n%2===0),name)
  }
  if(!archive)for(let i=1;i<length-1;i++)assert(regions.some(([a,b])=>a<=i&&i<=b),name+' gap '+i)
 }
 console.log('Pan, flash, ramp, persistent change and canopy windows passed.')
}
for(const file of files){
 if(file==='--test')controls()
 else for(const shot of shots)if(!check(file,shot))process.exitCode=1
}
