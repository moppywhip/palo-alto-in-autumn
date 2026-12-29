'use strict'
const byId=id=>document.getElementById(id)
const shots=[
 ['university','University Avenue',79],
 ['union','Local Union 271',59],
 ['lincoln','Lincoln Avenue',68],
 ['hawthorne','Hawthorne Avenue',70],
 ['village','Town & Country Village',81],
 ['boichik','Boichik Bagels',79],
 ['wildseed','Wildseed',66],
 ['parklet','University Parklet',35],
 ['manresa','Manresa Bread',77],
 ['counter','At the Bar',60],
 ['caltrain','Embarcadero Bike Path',48],
 ['paly','Palo Alto High School',64],
 ['stadium','Viking Stadium',46],
 ['creek','San Francisquito Creek',48],
 ['willow','Willow Place Bridge',75]
]
const gallery=byId('gallery'),still=byId('still')
let at=0,pending=0,request=0
function fullView(){
 still.src=shown.src
 still.alt=shots[at][1]+' in Palo Alto in Autumn'
 byId('place').textContent=shots[at][1]
 const take=byId('lunch'),name=shots[at][0]
 const sphere={university:'university',union:'local-union',counter:'bar',parklet:'local-union/180/-2/65',wildseed:'mural',caltrain:'caltrain',paly:'paly',stadium:'stadium',creek:'creek',willow:'willow'}[name]
 const link=byId('turn')
 link.hidden=!sphere
 if(sphere)link.href='look/#'+sphere
 const tour=name==='wildseed'?'wildseed':['union','counter','parklet'].includes(name)?'union':null
 take.hidden=!tour
 if(tour){
  take.dataset.take=tour
  take.href=visits[tour].src
  take.querySelector('span').textContent=visits[tour].duration
  take.setAttribute('aria-label',visits[tour].label)
 }
}
let [shown,next]=document.querySelectorAll('.scene')
const thin=matchMedia('(max-width:750px)')
function align(scene,index){
 scene.style.objectPosition=thin.matches?shots[index][2]+'% 40%':''
}
thin.addEventListener('change',()=>align(shown,at))
align(shown,0)
async function show(delta){
 const id=++request
 pending=(pending+delta+shots.length)%shots.length
 const [file,label]=shots[pending]
 const preview=new Image()
 preview.src=file+'.webp'+(['union','counter','parklet'].includes(file)?'?v=50':file==='wildseed'?'?v=46':'')
 try{await preview.decode()}catch(e){
  if(request===id){
   pending=at
   byId(gallery.open?'place':'caption').textContent='Try again'
  }
  return
 }
 if(id!==request)return
 at=pending
 next.src=preview.src
 align(next,at)
 shown.classList.remove('front')
 next.classList.add('front')
 ;[shown,next]=[next,shown]
 byId('caption').textContent=label
 document.querySelector('.number').textContent=String(at+1).padStart(2,'0')
 if(gallery.open)fullView()
}
byId('back').onclick=byId('previous').onclick=()=>show(-1)
byId('forward').onclick=byId('next').onclick=()=>show(1)
document.addEventListener('keydown',event=>{
 if(document.querySelector('dialog[open]:not(#gallery)')||event.altKey||event.metaKey||event.ctrlKey)return
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
  event.preventDefault()
  show(event.key==='ArrowRight'?1:-1)
 }
})
const film=byId('film'),video=film.querySelector('video')
const title=film.querySelector('p>span'),saveFilm=byId('filmHD')
const trailer={
 key:'theatre',name:'the trailer',duration:'1:00',
 src:video.getAttribute('src'),poster:video.dataset.poster,label:video.getAttribute('aria-label'),
 captions:'sounds.vtt',file:saveFilm.download,about:title.textContent,action:'Save HD'
}
const visits={
 union:{
  key:'local-union',name:'Local Union 271',
  src:'local-union.mp4?v=50',poster:'union.webp?v=50',captions:'lunch.vtt',duration:'0:36',
  label:'Walk inside Local Union 271 from University Avenue, with ambient sound',
  file:'Local Union 271.mp4',about:'Local Union 271 · Preview 50',action:'Save walk'
 },
 wildseed:{
  key:'wildseed',name:'Wildseed',
  src:'wildseed.mp4?v=46',poster:'wildseed.webp?v=46',captions:'terrace.vtt',duration:'0:30',
  label:'Walk through Wildseed at Town & Country, with ambient sound',
  file:'Wildseed.mp4',about:'Wildseed · Preview 46',action:'Save walk'
 }
}
const saver=byId('saver')
const saveData=navigator.connection?.saveData===true
saver.setAttribute('aria-checked',String(saveData))
function stream(info){
 return info===trailer&&saver.getAttribute('aria-checked')==='true'?'autumn-small.mp4?v=walk51':info.src
}
let currentFilm=trailer
function showFilm(info){
 currentFilm=info
 video.poster=info.poster
 const lunch=info!==trailer
 if(video.getAttribute('src')!==stream(info)){
  video.pause()
  video.setAttribute('aria-label',info.label)
  video.querySelector('track').src=info.captions
  video.src=stream(info)
  saveFilm.href=info.src
  saveFilm.download=info.file
  saveFilm.lastChild.nodeValue=info.action
  title.textContent=info.about
  film.classList.toggle('inside',lunch)
  film.setAttribute('aria-label',lunch?'Restaurant walkthrough':'Game trailer')
  film.querySelector('.close').setAttribute('aria-label',lunch?'Close walk':'Close trailer')
 }
}
saver.onclick=()=>{
 if(currentFilm!==trailer)return
 const {currentTime,paused,ended,playbackRate}=video
 const captions=video.textTracks[0]?.mode
 saver.setAttribute('aria-checked',String(saver.getAttribute('aria-checked')!=='true'))
 // Both files have identical timestamps. Keep the current shot and
 // preserve the user gesture needed to resume with sound on mobile.
 video.src=stream(trailer)
 if(currentTime&&!ended)video.currentTime=currentTime
 video.playbackRate=playbackRate
 if(captions)video.textTracks[0].mode=captions
 if(!paused&&!ended)video.play().catch(()=>{})
}
for(const [source,target] of Object.entries({guide:'help',watch:'film',about:'credits',share:'sharing',enlarge:'gallery'})){
 const trigger=byId(source),dialog=byId(target)
 if(typeof dialog.showModal!=='function')continue
 trigger.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  if(dialog===gallery)fullView()
  if(dialog===film)showFilm(trailer)
  dialog.showModal()
  dialog.scrollTop=0
  if(dialog===film)video.play().catch(()=>{})
  if(target==='sharing')prepareShare()
 })
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const box=dialog.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
 })
}
for(const link of document.querySelectorAll('a[data-take]')){
 if(!film.showModal)break
 link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  showFilm(visits[link.dataset.take])
  film.showModal()
  video.play().catch(()=>{})
 })
}
const sharing=byId('sharing'),linkInput=byId('url')
// Keep subsecond cues for short shots. The copied link always names the
// film, so the same time can be shared in any of the three walks.
function cueTime(info,t){
 if(!info||!Number.isFinite(t)||t<=0)return 0
 const [m,s]=info.duration.split(':').map(Number)
 const seconds=Math.floor(t*1000)/1000
 return seconds<m*60+s?seconds:0
}
function timeLabel(t){
 const [s,part]=String(t).split('.')
 return Math.floor(+s/60)+':'+String(+s%60).padStart(2,'0')+(part?'.'+part:'')
}
function prepareShare(info){
 byId('sharingTitle').textContent=info?'Share '+info.name:'Share the walk'
 sharing.querySelector('p').textContent=info?'This link opens the video. Close it to explore the game.':'One link for the trailer and the Mac game.'
 sharing.querySelector('label[for=url]').textContent=info?'Video link':'Game link'
 const t=cueTime(info,video.currentTime),toggle=byId('includeTime')
 byId('cue').hidden=!t
 byId('cueTime').textContent=timeLabel(t)
 toggle.checked=!!t&&!startFilm.hidden
 const base=linkInput.defaultValue+(info?'?watch='+info.key:'')
 function updateLink(){
  byId('status').textContent=''
  linkInput.value=base+(toggle.checked&&t?'&t='+t:'')
  linkInput.scrollLeft=0
 }
 toggle.onchange=updateLink
 updateLink()
}
byId('shareFilm').onclick=()=>{
 video.pause()
 prepareShare(currentFilm)
 sharing.showModal()
}
// Let a shared link lead straight to the right player. Sound starts on Play.
const query=new URLSearchParams(location.search),requested=query.get('watch')
const linkedFilm=[trailer,...Object.values(visits)].find(f=>f.key===requested)
const startFilm=byId('startFilm')
function playerControls(){
 startFilm.hidden=true
 video.controls=true
}
startFilm.onclick=()=>{
 playerControls()
 video.play().catch(()=>{})
}
video.addEventListener('click',()=>{if(!startFilm.hidden)startFilm.click()})
video.addEventListener('play',playerControls)
if(linkedFilm&&film.showModal){
 video.controls=false
 showFilm(linkedFilm)
 const offset=cueTime(linkedFilm,Number(query.get('t')))
 if(offset||!saveData)video.preload='metadata'
 if(offset)video.currentTime=offset
 startFilm.hidden=false
 const label=offset?'from '+timeLabel(offset):linkedFilm.duration
 startFilm.querySelector('span').textContent=label
 startFilm.setAttribute('aria-label','Play '+linkedFilm.name+', '+label)
 film.showModal()
 startFilm.focus({preventScroll:true})
}
film.addEventListener('close',()=>{
 video.pause()
 playerControls()
 if(linkedFilm&&location.protocol!=='file:'){
  const url=new URL(location.href)
  url.searchParams.delete('watch')
  url.searchParams.delete('t')
  history.replaceState(history.state,'',url)
 }
})
byId('url').onclick=e=>e.target.select()
byId('copy').onclick=async()=>{
 const input=byId('url')
 try{
  await navigator.clipboard.writeText(input.value)
  byId('status').textContent='Copied'
 }catch(e){
  input.select()
  byId('status').textContent='Select and copy the link above'
 }
}
byId('save').onclick=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 const help=byId('help')
 if(help.showModal&&!help.open)help.showModal()
}
const layer=document.querySelector('.breeze')
for(const [x,duration,delay,size] of [[5,18,3,8],[21,13,0,7],[50,11,2,12],[63,17,11,8],[80,14,5,13],[88,12,9,7],[44,18,12,10]]){
 const leaf=new Image()
 leaf.src='plane.svg'
 leaf.alt=''
 leaf.width=size
 leaf.style.cssText='--x:'+x+'%;--speed:'+duration+'s;--delay:-'+delay+'s'
 layer.append(leaf)
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&!video.paused&&!document.pictureInPictureElement)video.pause()
})
