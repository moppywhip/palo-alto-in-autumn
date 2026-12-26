import {View} from './render.js'
import {World} from './world.js'
import {usage} from './atlas.js'
import {clamp,cos,sin,hypot}from './palette.js'
const $=id=>document.getElementById(id)
async function decode(text){
 const bytes=Uint8Array.from(atob(text),v=>v.charCodeAt(0))
 let raw=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 return await new Response(raw).json()
}
async function main(){
 let v=new View($('screen'))
 let source=__MAP__,tiles=__TILES__
 const [data]=await Promise.all([decode(source),v.init(tiles)])
 const w=new World(data,v)
 const p={x:72,z:6.2,y:1.77,a:-2.38,b:.116,fov:62}
 function setCam(obj={}){
  Object.assign(p,obj)
  v.cam.position.set(p.x,p.y,p.z);v.cam.rotation.set(p.b,-p.a-Math.PI/2,0,'YXZ');v.cam.fov=p.fov
 }
 setCam()
 w.update(p.x,p.z,true);v.render(0)
 $('cover').hidden=true
 let then=performance.now(),t=0,c=0,keys=new Set,drag=false
 addEventListener('resize',()=>v.resize())
 addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyT')v.setMode((v.mode+1)%4)})
 addEventListener('keyup',e=>keys.delete(e.code))
 addEventListener('pointerdown',e=>drag=true);addEventListener('pointerup',e=>drag=false)
 addEventListener('pointermove',e=>{if(drag){p.a+=e.movementX*.004;p.b=clamp(p.b-e.movementY*.004,-1.54,1.54)}})
 const down=k=>Number(keys.has(k))
 let rates=[],hold=false
 function frame(now){
  const dt=clamp((now-then)/1000,.0001,.07);then=now;t+=dt;c++
  if(hold)return requestAnimationFrame(frame)
  let forward=(down('KeyW')-down('KeyS')+down('ArrowUp')-down('ArrowDown'))*dt*(down('ShiftLeft')?7:3)
  p.a+=(down('ArrowRight')-down('ArrowLeft'))*dt*1.65
  p.x+=cos(p.a)*forward;p.z+=sin(p.a)*forward
  w.update(p.x,p.z);setCam();v.render(t)
  rates.push(dt);if(rates.length>90)rates.shift()
  requestAnimationFrame(frame)
 }
 if(__DEV__)window.qa={v,w,p,usage,run:b=>hold=!b,stats:()=>[c,Math.round(rates.length/rates.reduce((a,b)=>a+b,0)),v.r.info.render.calls,v.r.info.render.triangles,v.r.info.memory,usage(),v.w,v.h],pose(obj){
  setCam(obj);w.update(p.x,p.z,true);v.invalidate();v.render(t)
 }}
 requestAnimationFrame(frame)
}
main().catch(e=>{console.error(e);$('message').textContent=String(e);$('cover').hidden=false})
