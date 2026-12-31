'use strict'
// The in-game camera points east at 0 radians. Here we measure clockwise
// from the front of each panorama (game yaw -π/2). Pitch is positive up.
const stops=[
 ['university','University Avenue','Stanford Theatre',89,10,54,'right','Late sun on the marquee and the row of plane trees'],
 ['local-union','Local Union 271','At the entrance',-2.8,3.6,55,'front','Host stand, chalkboards and an open aisle to the bar'],
 ['bar','Local Union 271','By the bar',49,2,60,'right','Bottle shelves on the right and the kitchen pass ahead'],
 ['burger','Local Union 271','Burger by the windows',180,-37,69,'back','A Duck Fat 271 Burger facing the folding windows on University Avenue'],
 ['brunch','Local Union 271','French toast at a high-top',0,-37,70,'front','Berries and brioche at a high table across from the bar'],
 ['zola','Zola + BarZola','From Bryant Street',77,3.38,61,'right','Under brass pendants, the green bottle shelves face a red banquette'],
 ['soup','Zola','In the dining room',180,-37.2,66,'back','French onion soup with a browned crust in a white crock'],
 ['steak','BarZola','Across from the bar',0,-37.8,67,'front','Hanger steak frites in front of the red banquette'],
 ['wildseed','Wildseed','Town & Country',120,2,57,'right','From the entry, past the pantry and oak tables'],
 ['mural','Wildseed','By the mural',117,2,62,'right','The poppy mural at the end of the blue banquette'],
 ['pizza','Wildseed','Pizza by the windows',123.58,-34.8,67,'right','The Green Forest pizza in front of the painted poppies'],
 ['bao','Wildseed','Bao by the banquette',33.58,-34,67,'front','Crispy mushroom bao beside the blue banquette'],
 ['caltrain','Caltrain','Embarcadero Bike Path',174.8,1.72,60,'back','A double-deck train beside the fence and a line of trees along the bike path'],
 ['emerson','Emerson Street','South of Lincoln Avenue',-92.7,7.6,56,'left','Low bungalow porch and a columned entry on opposite sides of the street'],
 ['ramona','Ramona Street','Near Lincoln Avenue',-91,10,55,'left','A front porch between the trees, near Lincoln Avenue'],
 ['cowper','Cowper Street','Near Lincoln Avenue',89.2,5.4,58,'right','A curving parapet and two arched windows at the end of a brick-bordered path'],
 ['channing','Channing Avenue','At Bryant Street',27.7,14.8,64,'front','Red and gold leaves over the brick garden walls and balconies of the Woodmark'],
 ['paly','Palo Alto High School','Embarcadero Road',86,9,60,'right','Afternoon sun across the tower and arched doorway'],
 ['stadium','Viking Stadium','Palo Alto High School',91.55,7.28,53,'right','The longship above the Earl Hansen Viking Stadium gate, with the track beyond'],
 ['quad','Main Quad','Stanford',-113.3,10,56,'left','Memorial Church and its mosaic above the sandstone arcade'],
 ['memorial','Memorial Church','Stanford',-112.5,10,59,'left','Red carpet down the nave, under the timber arches and mosaic above the chancel'],
 ['carillon','Hoover Tower','Carillon',-115.68,20,68,'left','Look up at the bells, then turn to see the campus through the arches of the observation deck'],
 ['hoover','Above Stanford','Beside Hoover Tower',21.2,-11.2,53,'front','An aerial view along Palm Drive past the Oval, toward Palo Alto and the Bay'],
 ['bing','Bing Concert Hall','At the grand piano',-164.9,-9.4,57,'back','An open concert grand on the maple stage, surrounded by the tiers of red seats'],
 ['bookstore','Stanford Bookstore','Lasuen Mall',158.36,3,48,'back','The steps and arched porch looking into the bookstore'],
 ['frost','Frost Amphitheater','Stanford',-115.46,4,50,'left','Sunlight through the stage roof from the terraces of the amphitheater'],
 ['field','Stanford Stadium','South end zone',11.22,4,53,'front','The goalposts and the scoreboard seen from the end of the field'],
 ['creek','San Francisquito Creek','Below the bridges',-64.18,11,60,'left','A pool on the creek bed at sunset, under the pedestrian and rail bridges'],
 ['willow','Willow Place Bridge','San Francisquito Creek',77,-2,61,'right','The pedestrian bridge looking toward the far bank']
]
const faces=['front','right','back','left','up','down']
const $=id=>document.getElementById(id)
const canvas=$('scene'),stage=$('stage'),route=$('route'),still=$('fallback')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))
const rad=Math.PI/180
const stopIndex=key=>Math.max(0,stops.findIndex(row=>row[0]===key))
const format=n=>String(n).padStart(2,'0')
const broken='360° view unavailable. Showing an in-game still.'
let at=-1,generation=0,frame=0,yaw=0,pitch=0,fov=55
let hintTimer,noticeTimer,progressTimer,pending=[]
let horizontal=1,vertical=1,ready=false
const quiet=()=>{$('hint').classList.add('quiet');clearTimeout(hintTimer)}
function notice(message,delay=3300){
 clearTimeout(noticeTimer)
 $('notice').textContent=message
 $('notice').hidden=!message
 if(delay)noticeTimer=setTimeout(()=>$('notice').hidden=true,delay)
}

// Draw a full-screen triangle. The 98° camera gives each 90° face
// four extra degrees per edge. On a diagonal blend only the overlapping
// camera samples. Near a corner three views can contribute to a pixel.
const vertex=`#version 300 es
out vec2 screen;
void main(){
 screen=gl_VertexID==0?vec2(-1.,-1.):gl_VertexID==1?vec2(3.,-1.):vec2(-1.,3.);
 gl_Position=vec4(screen,0.,1.);
}`
const fragment=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 screen;
out vec4 colour;
uniform sampler2DArray photos;
uniform vec2 view;
uniform vec4 turn;
void main(){
 vec2 uv=screen*view;
 vec3 dir=vec3(turn.y*uv.x+turn.x*(turn.w-uv.y*turn.z),
               turn.z+uv.y*turn.w,
               -turn.x*uv.x+turn.y*(turn.w-uv.y*turn.z));
 // In each camera local +Y is up. Image upload starts at the top.
 vec3 a=abs(dir);
 vec3 weights=smoothstep(.878,1.,a/max(a.x,max(a.y,a.z)));
 weights/=dot(weights,vec3(1.));
 vec2 scale=.5/vec2(1.150368407,-1.150368407);
 vec2 x=.5+scale*vec2(dir.x>0.?-dir.z:dir.z,dir.y)/max(.001,a.x);
 vec2 y=.5+scale*vec2(dir.x,dir.y>0.?-dir.z:dir.z)/max(.001,a.y);
 vec2 z=.5+scale*vec2(dir.z>0.?dir.x:-dir.x,dir.y)/max(.001,a.z);
 vec2 dx=dFdx(x),dy=dFdy(x),ex=dFdx(y),ey=dFdy(y),fx=dFdx(z),fy=dFdy(z);
 vec3 c=vec3(0.);
 if(weights.x>0.)c+=weights.x*textureGrad(photos,vec3(x,dir.x>0.?1.:3.),dx,dy).rgb;
 if(weights.y>0.)c+=weights.y*textureGrad(photos,vec3(y,dir.y>0.?4.:5.),ex,ey).rgb;
 if(weights.z>0.)c+=weights.z*textureGrad(photos,vec3(z,dir.z>0.?0.:2.),fx,fy).rgb;
 colour=vec4(c,1.);
}`
let gl,program,photos,turn,view
function setup(){
 gl=canvas.getContext('webgl2',{antialias:false,depth:false,alpha:false,powerPreference:'low-power'})
 if(!gl)return false
 program=gl.createProgram()
 for(const [src,type] of [[vertex,gl.VERTEX_SHADER],[fragment,gl.FRAGMENT_SHADER]]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,src)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return false
  gl.attachShader(program,shader)
  gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false
 gl.useProgram(program)
 turn=gl.getUniformLocation(program,'turn')
 view=gl.getUniformLocation(program,'view')
 return true
}
function upload(list){
 const w=list[0].naturalWidth
 if(!list.every(im=>im.naturalWidth===w&&im.naturalHeight===w))throw Error('Mismatched views')
 const previous=photos
 const texture=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D_ARRAY,texture)
 const sampler=(k,v)=>gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v)
 sampler(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 sampler(gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 sampler(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
 sampler(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1+Math.floor(Math.log2(w)),gl.RGBA8,w,w,6)
 list.forEach((img,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,w,w,1,gl.RGBA,gl.UNSIGNED_BYTE,img))
 gl.generateMipmap(gl.TEXTURE_2D_ARRAY)
 if(gl.getError()!==gl.NO_ERROR||gl.isContextLost()){
  gl.deleteTexture(texture)
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,previous)
  throw Error('Graphics memory')
 }
 photos=texture
 if(previous)gl.deleteTexture(previous)
 ready=true
 draw()
}
function draw(){
 if(frame)cancelAnimationFrame(frame)
 frame=0
 if(!ready)return
 const aspect=canvas.width/canvas.height
 vertical=Math.min(1.45,1.73/aspect,Math.tan(fov*rad*.5)*Math.max(1,Math.pow(1.45/aspect,.709)))
 horizontal=vertical*aspect
 const x=yaw*rad,y=pitch*rad
 gl.viewport(0,0,canvas.width,canvas.height)
 gl.uniform2f(view,horizontal,vertical)
 gl.uniform4f(turn,Math.sin(x),Math.cos(x),Math.sin(y),Math.cos(y))
 gl.drawArrays(gl.TRIANGLES,0,3)
}
function repaint(){
 if(!frame&&ready)frame=requestAnimationFrame(draw)
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight
 const scale=Math.min(devicePixelRatio||1,2.5,Math.sqrt(7.6e6/Math.max(1,w*h)))
 canvas.width=Math.max(1,Math.round(w*scale))
 canvas.height=Math.max(1,Math.round(h*scale))
 draw()
}

// A stop starts from a small six-face preview. Swapping the textures
// leaves the user's lens untouched. Abandon any pending old location.
function setView(params=[]){
 let [,, ,a,b,c]=stops[at]
 if(params.length===3&&params.every(Number.isFinite))[a,b,c]=params
 yaw=a%360
 pitch=clamp(b,-90,90)
 fov=clamp(c,23,82)
 repaint()
}
function select(n){
 const key=stops[(n+stops.length)%stops.length][0]
 if(location.hash==='#'+key)reset()
 else location.hash=key
}
function reset(){
 setView()
 if(location.hash.includes('/'))history.replaceState(null,'','#'+stops[at][0])
}
function changeLocation(){
 const [key,...p]=location.hash.slice(1).split('/')
 if(key==='tables'){
  if(at<0)openStop(stopIndex('burger'))
  // Keep browser Back useful after picking a table or dismissing the menu.
  history.replaceState(null,'','#'+stops[at][0])
  if(!$('seats').hidden&&!choices.open)$('seats').click()
  return
 }
 if(choices.open)choices.close()
 const index=stopIndex(key)
 if(at===index)setView(p.map(Number))
 else openStop(index,p.map(Number))
}
function loadFaces(dir,prefix,id){
 let done=0
 return Promise.all(faces.map(async face=>{
  const asset=new Image()
  pending.push(asset)
  asset.src=dir+'/'+prefix+face+'.webp?v=51'
  await asset.decode()
  if(id!==generation)throw Error('Stale view')
  if(prefix!=='p-')$('stage').querySelector('.meter').style.transform='scaleX('+(.18+.82*(++done)/6)+')'
  return asset
 }))
}
async function openStop(index,params=[]){
 const id=++generation
 for(const img of pending)if(!img.complete)img.removeAttribute('src')
 pending=[]
 const first=at===-1
 at=index
 const [key,title,locationLabel,,,,face,description]=stops[at]
 $('name').textContent=title
 $('number').textContent=format(at+1)+' / '+format(stops.length)
 $('location').textContent=locationLabel
 document.title=title+' · '+locationLabel+' · Palo Alto in Autumn'
 canvas.setAttribute('aria-label',title+'. '+description)
 for(const [j,item] of Array.from(route.children).entries()){
  if(j===index){
   item.setAttribute('aria-current','location')
   item.scrollIntoView({block:'nearest',inline:'nearest',behavior:first||motion.matches?'instant':'smooth'})
  }else item.removeAttribute('aria-current')
 }
 const meter=document.querySelector('.meter')
 clearTimeout(progressTimer)
 if(!first)quiet()
 notice('')
 meter.hidden=true
 meter.style.transform='scaleX(.04)'
 const glAvailable=!!gl&&!!program&&!gl.isContextLost()
 still.alt=description
 still.src=key+'/'+(glAvailable?'p-':'s-')+face+'.webp?v=51'
 if(!glAvailable){
  canvas.hidden=$('hint').hidden=$('reset').hidden=true
  still.style.opacity=1
  return notice(broken)
 }
 // Keep the previous view still until the new location is ready.
 ready=false
 setView(params)
 canvas.hidden=false
 meter.hidden=false
 const compact=matchMedia('(max-width:760px), (pointer:coarse)').matches||navigator.connection?.saveData
 let preview=false
 try{
  const small=await loadFaces(key,'p-',id)
  if(generation!==id)return
  upload(small)
  preview=true
  still.style.opacity=0
  $('reset').hidden=false
  if(first){
   $('hint').hidden=false
   hintTimer=setTimeout(quiet,7600)
  }
  const images=await loadFaces(key,compact?'s-':'',id)
  if(generation!==id)return
  upload(images)
 }catch(error){
  if(generation!==id)return
  if(preview){
   try{
    const retry=await loadFaces(key,'s-',id)
    if(generation!==id)return
    upload(retry)
   }catch(_){
    if(generation===id)notice('Only the small preview loaded. Reload to try again.')
   }
  }else{
   canvas.hidden=$('hint').hidden=$('reset').hidden=true
   still.src=key+'/s-'+face+'.webp?v=51'
   still.style.opacity=1
   notice(broken)
  }
 }finally{
  if(id===generation){
   progressTimer=setTimeout(()=>meter.hidden=true,220)
   pending=[]
  }
 }
}
for(const [j,[key,name,where,,,,face]] of stops.entries()){
 const link=document.createElement('a'),img=new Image()
 link.href='#'+key
 link.setAttribute('aria-label',name+', '+where)
 link.title=name+' · '+where
 img.src=key+($('tables').querySelector('[href="#'+key+'"]')?'/table.webp':'/p-'+face+'.webp')+'?v=51'
 img.alt=''
 img.draggable=false
 link.appendChild(img)
 route.appendChild(link)
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
  e.preventDefault()
  select(j)
 })
}
$('prev').onclick=()=>select(at-1)
$('next').onclick=()=>select(at+1)
$('reset').onclick=reset
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault()
 ready=false
 photos=program=null
 openStop(at)
})
canvas.addEventListener('webglcontextrestored',()=>{
 if(setup())openStop(at,[yaw,pitch,fov])
})

// Match drag distance to the apparent field of view at this zoom.
const pointers=new Map()
let grip=0,last=0,clean=false
function toggleUI(){
 clean=stage.classList.toggle('clean')
 $('reveal').hidden=!clean
 for(const panel of [document.querySelector('header'),document.querySelector('footer')])panel.inert=clean
 if(clean)notice('Tap or press H to bring back controls',1700)
 else notice('')
 canvas.focus({preventScroll:true})
}
$('hide').onclick=$('reveal').onclick=toggleUI
function pan(delta,tilt){
 quiet()
 yaw=(yaw-delta)%360
 pitch=clamp(pitch+tilt,-90,90)
 repaint()
}
function zoom(k){
 quiet()
 fov=clamp(fov*k,23,82)
 repaint()
}
const distance=()=>{
 const [a,b]=pointers.values()
 return Math.hypot(a.x-b.x,a.y-b.y)
}
canvas.addEventListener('pointerdown',e=>{
 if(!ready||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(pointers.size===1)grip=0
 else grip=100
 if(pointers.size===2)last=distance()
})
canvas.addEventListener('pointermove',e=>{
 const point=pointers.get(e.pointerId)
 if(!point)return
 const dx=e.clientX-point.x,dy=e.clientY-point.y
 point.x=e.clientX
 point.y=e.clientY
 grip+=Math.abs(dx)+Math.abs(dy)
 if(pointers.size===2){
  const d=distance()
  if(last>4&&d>4)zoom(last/d)
  last=d
 }else if(pointers.size===1){
  pan(Math.atan(dx*2*horizontal/canvas.clientWidth)/rad,Math.atan(dy*2*vertical/canvas.clientHeight)/rad)
 }
})
canvas.addEventListener('pointerup',e=>{
 if(!pointers.delete(e.pointerId)||pointers.size||grip>6)return
 if(clean)toggleUI()
 else quiet()
})
canvas.addEventListener('lostpointercapture',e=>pointers.delete(e.pointerId))
canvas.addEventListener('pointercancel',e=>pointers.delete(e.pointerId))
canvas.addEventListener('dblclick',()=>{if(!clean)reset()})
canvas.addEventListener('wheel',e=>{
 if(!ready)return
 e.preventDefault()
 zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?17:e.ctrlKey?4:1)*.00138,-.36,.36)))
},{passive:false})
const expand=$('expand')
expand.hidden=!document.fullscreenEnabled
expand.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch(err){notice('Full screen is unavailable in this window')}
}
document.addEventListener('fullscreenchange',()=>{
 const full=!!document.fullscreenElement
 expand.querySelector('use').setAttribute('href',full?'#restore':'#fullscreen')
 expand.title=full?'Exit full screen':'Full screen (F)'
 expand.setAttribute('aria-label',expand.title)
 resize()
})
$('link').onclick=async()=>{
 const url=new URL(location.href)
 url.hash=[stops[at][0],...([yaw,pitch,fov].map(v=>+v.toFixed(2)))].join('/')
 try{
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
   await navigator.share({url:url.href,title:document.title})
  }else{
   await navigator.clipboard.writeText(url.href)
   notice('Link copied with your view')
  }
 }catch(err){
  if(err.name!=='AbortError')window.prompt('Copy this link',url.href)
 }
}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||$('tables').open)return
 const d=(e.shiftKey?14:5.2)*fov/55
 switch(e.key){
  case 'ArrowRight':pan(-d,0);break
  case 'ArrowLeft':pan(d,0);break
  case 'ArrowUp':pan(0,d);break
  case 'ArrowDown':pan(0,-d);break
  case '=':case '+':zoom(.9);break
  case '-':zoom(1.12);break
  case 'Home':case '0':reset();break
  case 'PageDown':select(at+1);break
  case 'PageUp':select(at-1);break
  case 'H':case 'h':toggleUI();break
  case 'Escape':if(clean)toggleUI();else return;break
  case 'f':case 'F':if(!expand.hidden&&!e.repeat)expand.click();break
  default:return
 }
 e.preventDefault()
})
window.addEventListener('hashchange',changeLocation)
window.addEventListener('resize',resize)
if(!setup())program=null
resize()

const choices=$('tables')
$('seats').hidden=typeof choices.showModal!=='function'
$('seats').onclick=()=>{
 quiet()
 choices.showModal()
 choices.scrollTop=0
}
$('dismiss').onclick=()=>choices.close()
choices.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  choices.close()
  if(link.getAttribute('href')===location.hash)reset()
 }else if(e.target===choices){
  const b=choices.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)choices.close()
 }
})
changeLocation()
