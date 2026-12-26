import {cos,sin,hypot,clamp,min,max,pi} from './palette.js'
const arrows=['ArrowUp','ArrowDown','ArrowRight','ArrowLeft']
const motion=['KeyW','KeyA','KeyS','KeyD',...arrows.slice(0,2)]
export class Controls{
 constructor(game,canvas){
  this.game=game;this.down=new Set();this.drag=null;this.walk=null;this.x=this.z=0
  this.canvas=canvas
  this.stick=document.getElementById('stick');this.knob=document.getElementById('knob')
  addEventListener('pointerdown',()=>game.audio.activate(),true)
  addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return
   game.audio.activate()
   const code=e.code
   if(code==='Tab'||code==='Enter'||(code==='Space'&&document.activeElement?.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible')))return
   if(game.panel){
    if(['Escape','KeyM','KeyJ','KeyO','Slash'].includes(code)&&!e.repeat){e.preventDefault();game.action(code)}
    return
   }
   if(e.target.matches('select, input,textarea'))return
   if(arrows.includes(code)||['Space','Equal','Minus','Slash'].includes(code))e.preventDefault()
   this.down.add(code)
   if(!e.repeat){
    if(motion.includes(code))game.manual()
    else if(!arrows.includes(code))game.action(code)
   }
  })
  addEventListener('keyup',e=>this.down.delete(e.code))
  addEventListener('blur',()=>this.reset())
  document.addEventListener('visibilitychange',()=>{
   this.reset();game.audio.pause(document.hidden)
  })
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  canvas.addEventListener('dblclick',e=>{
   if(e.pointerType!=='touch'&&e.detail>=2&&!game.photo&&!game.panel)this.lock()
  })
  canvas.addEventListener('wheel',e=>{
   e.preventDefault();game.zoom(-Math.sign(e.deltaY))
  },{passive:false})
  const begin=e=>{
   if(game.panel||document.pointerLockElement||e.button!==0)return
   e.preventDefault()
   canvas.focus({preventScroll:true})
   const finger=e.pointerType==='touch'
   const joystick=e.currentTarget===this.stick||(finger&&!this.walk&&e.clientX<innerWidth*.39&&e.clientY>innerHeight*.32)
   let anchor={id:e.pointerId,x:e.clientX,z:e.clientY}
   if(joystick){
    game.manual();this.walk=anchor
    this.stick.classList.add('moving')
    this.stick.style.left=e.clientX+'px';this.stick.style.top=e.clientY+'px'
   }else if(!this.drag){
    this.drag=anchor;canvas.classList.add('turn')
   }
   e.currentTarget.setPointerCapture(e.pointerId)
  }
  canvas.addEventListener('pointerdown',begin)
  this.stick.addEventListener('pointerdown',begin)
  addEventListener('pointermove',e=>{
   if(game.panel)return
   if(document.pointerLockElement===canvas){
    game.look(e.movementX*.00232,-e.movementY*.00232);return
   }
   if(this.walk?.id===e.pointerId){
    const a=e.clientX-this.walk.x,b=e.clientY-this.walk.z,L=max(38,hypot(a,b))
    this.x=a/L;this.z=-b/L
    this.knob.style.transform='translate('+(this.x*30)+'px,'+(-this.z*30)+'px)'
   }
   if(this.drag?.id===e.pointerId){
    const v=e.pointerType==='touch'?2.37/min(innerHeight,innerWidth):.00466
    game.look((e.clientX-this.drag.x)*v,(this.drag.z-e.clientY)*v)
    this.drag.x=e.clientX;this.drag.z=e.clientY
   }
  })
  const end=e=>{
   if(this.drag?.id===e.pointerId){this.drag=null;canvas.classList.remove('turn')}
   if(this.walk?.id===e.pointerId)this.release()
  }
  for(let n of ['pointerup','pointercancel','lostpointercapture'])addEventListener(n,end)
 }
 release(){
  this.walk=null;this.x=this.z=0
  this.stick.removeAttribute('style');this.stick.classList.remove('moving')
  this.knob.removeAttribute('style')
 }
 reset(){this.down.clear();this.drag=null;this.release();this.canvas.classList.remove('turn')}
 lock(){
  if(document.pointerLockElement){document.exitPointerLock?.();return}
  if(matchMedia('(pointer:coarse)').matches||!this.canvas.requestPointerLock)return
  this.drag=null
  try{
   const p=this.canvas.requestPointerLock()
   if(p)p.catch(()=>this.game.ui.toast('Hold and drag to look around'))
  }catch{}
 }
 axes(dt){
  const d=k=>Number(this.down.has(k))
  let x=d('KeyD')-d('KeyA')+this.x,z=d('KeyW')-d('KeyS')+d('ArrowUp')-d('ArrowDown')+this.z
  let L=max(1,hypot(x,z))
  const turn=(d('ArrowRight')-d('ArrowLeft'))*dt*1.683,tilt=(d('KeyR')-d('KeyV'))*dt*1.247
  if(turn||tilt)this.game.look(turn,tilt)
  return [x/L,z/L,!!(d('ShiftLeft')||d('ShiftRight'))]
 }
}
