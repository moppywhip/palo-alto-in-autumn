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
 ['parklet','University Parklet',39],
 ['manresa','Manresa Bread',77],
 ['counter','At the Bar',60],
 ['paly','Palo Alto High School',64],
 ['willow','Willow Place Bridge',75]
]
const gallery=byId('gallery'),still=byId('still')
let at=0,pending=0,request=0
function fullView(){
 still.src=shown.src
 still.alt=shots[at][1]+' in Palo Alto in Autumn'
 byId('place').textContent=shots[at][1]
 const take=byId('lunch'),name=shots[at][0]
 const sphere={university:'university',union:'local-union',counter:'bar',parklet:'local-union/180/-2/65',wildseed:'mural',paly:'paly',willow:'willow'}[name]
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
 preview.src=file+'.webp'+(['union','counter'].includes(file)?'?v=47':file==='wildseed'?'?v=46':'')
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
const title=film.querySelector('p>span'),saveFilm=film.querySelector('p>a')
const trailer={
 src:video.getAttribute('src'),poster:video.getAttribute('poster'),label:video.getAttribute('aria-label'),
 captions:'sounds.vtt',file:saveFilm.download,about:title.textContent,action:'Save trailer'
}
const visits={
 union:{
  src:'local-union.mp4?v=47',poster:'union.webp?v=47',captions:'lunch.vtt',duration:'0:36',
  label:'Walk inside Local Union 271 from University Avenue, with ambient sound',
  file:'Local Union 271.mp4',about:'Local Union 271 · Preview 47',action:'Save walk'
 },
 wildseed:{
  src:'wildseed.mp4?v=46',poster:'wildseed.webp?v=46',captions:'terrace.vtt',duration:'0:30',
  label:'Walk through Wildseed at Town & Country, with ambient sound',
  file:'Wildseed.mp4',about:'Wildseed · Preview 46',action:'Save walk'
 }
}
function showFilm(info){
 const lunch=info!==trailer
 if(video.getAttribute('src')!==info.src){
  video.pause()
  video.poster=info.poster
  video.setAttribute('aria-label',info.label)
  video.querySelector('track').src=info.captions
  video.src=saveFilm.href=info.src
  saveFilm.download=info.file
  saveFilm.lastChild.nodeValue=info.action
  title.textContent=info.about
  film.classList.toggle('inside',lunch)
  film.setAttribute('aria-label',lunch?'Restaurant walkthrough':'Game trailer')
  film.querySelector('.close').setAttribute('aria-label',lunch?'Close walk':'Close trailer')
 }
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
  if(target==='sharing')byId('status').textContent=''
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
film.addEventListener('close',()=>video.pause())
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
