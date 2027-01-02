'use strict'
const byId=id=>document.getElementById(id)
const shots=[
 ['university','University Avenue',79],
 ['union','Local Union 271',59],
 ['palm','Palm Drive',43],
 ['quad','Main Quad',51],
 ['coda','CoDa Courtyard',47],
 ['red-stair','CoDa’s Red Stair',57],
 ['memorial','Memorial Church',49],
 ['california-avenue','California Avenue',62],
 ['bryant','Bryant Street Bikeway',38],
 ['california-station','California Avenue Station',46],
 ['escobita','Escobita Avenue',58],
 ['mariposa','Mariposa Avenue',51],
 ['carillon','Hoover Tower',52],
 ['hoover','Above Stanford',47],
 ['bing','Bing Concert Hall',42],
 ['frost','Frost Amphitheater',50],
 ['zola','Zola + BarZola',63],
 ['lincoln','Lincoln Avenue',68],
 ['north-california','North California Avenue',41],
 ['grant','Grant Avenue at Birch',51],
 ['cowper','Cowper Street',51],
 ['channing','Channing Avenue',43],
 ['hawthorne','Hawthorne Avenue',70],
 ['village','Town & Country Village',81],
 ['boichik','Boichik Bagels',79],
 ['wildseed','Wildseed',66],
 ['parklet','University Parklet',35],
 ['manresa','Manresa Bread',77],
 ['pastry','Manresa Bread · Pastry case',57],
 ['bistro','Bistro Maxine',55],
 ['counter','At the Bar',60],
 ['caltrain','Embarcadero Bike Path',48],
 ['paly','Palo Alto High School',64],
 ['stadium','Viking Stadium',46],
 ['field','Stanford Stadium',49],
 ['garden','Sunken Garden',50],
 ['bookstore','Stanford Bookstore',48],
 ['plaza','Stanford Shopping Center',64],
 ['creek','San Francisquito Creek',48],
 ['willow','Willow Place Bridge',75]
]
byId('shot-count').textContent=shots.length
const gallery=byId('gallery'),still=byId('still')
let at=0,pending=0,request=0
function fullView(){
 still.src=shown.src
 still.alt=shots[at][1]+' in Palo Alto in Autumn'
 byId('place').textContent=shots[at][1]
 const take=byId('lunch'),name=shots[at][0]
 const sphere={university:'university',union:'local-union',counter:'bar',zola:'zola',parklet:'local-union/180/-2/65',wildseed:'mural',caltrain:'caltrain',paly:'paly',stadium:'stadium',creek:'creek',willow:'willow',quad:'quad',memorial:'memorial',bing:'bing',carillon:'carillon',hoover:'hoover',cowper:'cowper',channing:'channing',bookstore:'bookstore',field:'field',frost:'frost'}[name]
 const link=byId('turn')
 link.hidden=!sphere
 if(sphere)link.href='look/#'+sphere
 const tour=Object.hasOwn(visits,name)?name:['union','counter','parklet'].includes(name)?'union':null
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
 key:'theatre',small:'autumn-small.mp4?v=walk54',smallHeight:640,name:'the trailer',duration:'1:00',
 src:video.getAttribute('src'),poster:video.dataset.poster,label:video.getAttribute('aria-label'),
 captions:'sounds.vtt?v=54',file:saveFilm.download,about:title.textContent,action:'Save HD'
}
const visits={
 zola:{
  key:'zola',name:'Dinner on Bryant',small:'zola-small.mp4?v=52',smallHeight:720,
  src:'zola.mp4?v=52',poster:'zola.webp',captions:'zola.vtt',duration:'0:32',
  label:'Dinner on Bryant, a walk into Zola and BarZola with ambient sound',
  file:'Dinner on Bryant.mp4',about:'Zola · Preview 52',action:'Save walk'
 },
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
 return info.small&&saver.getAttribute('aria-checked')==='true'?info.small:info.src
}
// A full poster can take longer to arrive than the Play button.
// Start with a 160px copy, then replace it once the full image is decoded.
const previews={
 zola:'data:image/webp;base64,UklGRoQOAABXRUJQVlA4WAoAAAAgAAAAnwAAYwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgglgwAAHAyAJ0BKqAAZAA+uU6fSyckIqGuNzwY4BcJZADHoFYXzLBz9j927P9/6ztvp5ivOI873fQN6M/xVcs8KfOuGezh7QZcvBvjV8NT8B/xemL/1/JtqIdJr90vY3/WlH5GNSEuG2FV762kf50At1WP13fo6envX514SU90CpObhD7VWei0b10DHMeVXPFLdSxpsxi/GbSd1ec/Em9IW8Wq5PkXJ+GukMLV8yv5fDfhKpKWK6+fZ7xcGWgLnaBiAS+i1tH6SauDLN1cVS526XEe83lUB49hohdxVWUkhVvrHhlOWss0TOtSl8/5xeYDY3FjgyCkYsdWwqPD63ISSOoH3wOc0WKsjUfwDzvIJ1A8zadFpvNpRwPe1uiyBzzAkOfTXoEFwoEaerDgeXFbdGLPxkHc6r6rKMHNRPtFTde9KbL0nOAfNd2R/wUg4bs4K91Wr2M8qM5LPMmgDvZJMfwqZanrVM77eTXcgxG5cNaKkPb1Jgpx5xIXwoZaFU1HRRMGPFQ+HzVoBHV0k0EtrZwMMgyl0+7AVfWrNZTTgAAA/vK9/qQU/6D+7RZTiPK8eGYxytPb5cwnj0An2CMNHSlkF9nu9wqaqFSafUTmd1AEG57UnVE2LCripGS5XbKPDU/hs7gfd5P/LJu3mVirmmY/dT08QMYakPlQkrEsgg+AGBtGsArI4Ns9hFHrurY8pooKQtvRcpiujbAl60GZQWc82/2DiG2CkpRTfXwQzjeA8gwSJyc6u0Rsc2BucTgIjv+1ECmEeJO1Tr0O4NbLEonAu4F8kNvc2fjZxLSatHwhMBSAhYOsY6eVsveRITIRpAyba9j5FT7MhVN0lfaLnBeEU9Zv566g32aDnhBj14g40JNIZUB7SaC8lOKm0s7Kjx5LEikqw/qbuvBaLusBdZ92a/FCSaGMic6Zddt5QlVu/qjlmzDk82cObCSVaYbdY9i/xSDAsMqj8rPIgoOP8NpgYFgyARDb2HPQXTC7qjQVPnfLjDep5b2uVuRkoN0BoFJaogKj5nY/9ttoH+b+7J0bdv0O3oSYfPeOIKRfBkaVcSwm6XcXzWsvNDZdU3yzwWHM/eM7s2nyR7O3xZejMWwEPFPOZzG4XbZiVUiTcubbhxHl907dHNAs0cweC3vsHpWnMZ1qQADBADF0o/WUlogg+aV1z8icgJYpFih3L99VzHmKKJtUCCOH2hB+0tM8qVqxYVBnJ7023D1shNF1wMnDRTs110icDitlgSwYyUgZWSIGRUehM11WfzrYci/eUuDPklJZMJQQwjCYgOq+ks9KXnxDR4OjW1Nu9hGGjjDXFjdvxjTGfeB14SqY2qHYXztYsoK9UqLPrScdKjtUUw621MHqz201GFoBYjHsVeLMucKIPMqVO1lLkggHeJZY9+T7el81aXQS4vED/nfEZ4hzeyG9ea58fUTS/NAcnZqikwDjOAm6aL+KqJz09fn1w1AT2AjgAZuuAvVPbfBzO6rDmNEcQxBRcrQGSOBKtn026SBpSks2Htm1vXqDswWvdO+sZeGj02dkytpdtCuxfB+CjEMKaatB3J2qts6quYsAwWDKDgTtt4NhuyxCvnSyvuYlLyTGhcRjtW4NdbaFuVfdxIivo+N1I62zlXkzjU0uR34b3cCKfrZn1sDirgtFg6WkNJF/B1dTiJpaFbuAna3/E7pIZYcp4DDq0szRUKdYFI4zr3fae9pGVXwy6DYvk2yLYoyvAKYVrnZ4/NyeRP5kPHlD/YdDyEQz3VVdrUMqXTfrHSlKpRarZ5qWcIWcxHiDWnTMItTq2F8i+v7HRsld+KzxhuEZ/M6U4eEZD4DU4Az7JiLBrcqZFzFydJKzbZcv3uqcx5gmi/QyJbL5Q4hS3XqPdMVzuDfBUGTylrXbWmZlbFIL3sUTas+qgXf7mfFjQctOqQTLUg5VVG8PnXV624BQl/updI3M2W/sl2Sv4/Too20ju5kv1EP/IGnuH4iUbol1/9c40197BIohtf79dQprxf5857uFnAkL69l/L62mGUk+MNxUXlefParJDemFhDxk2PM2PJiynsvd6gPt68CD9HlsAaWQpITxJ1XvzAvtqGWwm3S7VaBbV5R5peF6DCPiwwkFtR4cMSnziFwwyFTVVetJ1eKhtSZ5kljHCG3SvgGNn6ATuZqVm7J1Kh8oQrJqWsWHvYahID634g1+cCx2vQrbenCq4BO8fDP+JQDL/cuwnkwcCz1zmxGiDI+U8OOlIiJvuxRJXFio+SZJoPZXD6Va8tHMdUiNuA76qJmOfNYm750LW/E6xVAnAriBGlT2PYrGlud0+v/ks5rjCapMG1C5TavfyK95xSAvN7j+E/YzvwRmiKS+aKFJjJbjFUYTcSHP0ktWRwzueeny7OkgrvDJ8doQRKKZpH2V4yOWN8TDHC41Dxnr72vtamrL6CvP5EWB2O6hsaI+Nz8lmdkE3Y9zML27TTkuN3l/72nTSkCDE2XsBk1JC3sj2E6PG+SD0vKRAQBKDVLtCp8ch8Ad9Q7oQ+Yk/9/Tme5M/snPMAAa3Royc8MuBMEEIFvDMqlrpCaSN4cw7qvinUO0hF298u07l1hkqFwmkawBZpB5orsOIoDSGPsvQLlxCEkvTJxidiXKjAmedZCquHZ4pfhOe60Xnf9Ymyle0pFagdIYw8lA62yYV9IDRpaDJ1zKqIhI9U0ponEnLcuGMa4zxMrftJvnxNiA2lJzkwH4gJyJdO9llhEflKHFsxyLZstJkqkd+lLHSIWAsCVUMd/fx4qCM5X0/c7f2EehSIQgfKLkg84PQHoiyPVlJHZvbLZJxCeFjzA31m+nfa4Hh+hPEU2OB7bXu7kdxqgTsq3Vnn/4UrClZeQcm4kbCJLL087ArN5+4T9bSXNt7RmKIvAXCQ2njMZbkDN4gXUirKhLI+yyRJlye5JjgI6Pc+seL/YAwGTtJkTYs0r86mHndEHDAek2RtFpPRICaMRQSM+zAJlXFttwLLiX2Cwc1HiGtB8Lnb1oN4uB6ObvNDFbCIoNiKQBXzaoj7pQ/s07zSIWdPE7zP05+GdpqvUrfgnCTHehkdWZKOGc7TM2jVT8E2DVtGiheJSB/TPe8rnjX7EYfZMoAG0QCAfvqwiTl4whLthRQ2eUQDcuhIzMcLkTq6/rj/W3YFv7T8Afp3dXzjUp60lmz/x/6uGghF64oQV7gteNaMrkAFQ4QhtBHQFF87uQ5de5690Gro4rOGPVCVKilcVtlAqmUDNLxuCP9yDb/21ICsjLFj+plsQdmQIFoeFw5TJ4U59Hl2f7+rexJrbUz/IoRPJM2YVFeCF/tcskpyQ9JhD7LTfHec1a8Es6IHStnOBgEPDeaWtGvsmOMs3WNXp+lyz7VSKT+vdopDrDEWplUiW0qn2okhzryqL90LZmRoc5K7oFdLV7u02kpZLgfrBxppFLWeVpXXugis+sx5MRa4wqkkPSY4T42GXCBUY05uCd0CbTEFLHCKeSpt5ZBZDch/fXXNMhmuo7NH+qInX+ln2uP0efbSxKsTdOpNlZkmL2FxQbxTdSUxZGCh3VbzYwzk8r7Ksi7812r06kid0DYHGNPX09t0q4snWPmklP+s1IbZmwVShQZ4MUSRfhPj3tadxq2JP2tynpOrKXF6CMjmZXs5k/XzD7tySDMa/fVoRGBw/MDEEn5P9mX6WxJz/MfGKcs/MT7rRfHrbyvp1FyI+xVNNLfTO0E2OBo7elXJeEgpTJgxCSHNWPPsbMnEfaZ09UV4i4j2AbaQxvUb6Fg2p5iTdSm2C0YG7tcodulLeD+22O0lVvIdPMu3dR540OaJMr4FpiN2TBhNFPW0F+jhQlJlNRhuVbDH9pE/3egh6ILt5St+pkbH2Sp996sBvWNOo9rFvkrD8TyuT4rHuUGzWVh3M0vtGNfBR5l1mMLNozFxVyboh8rW3oSY99j8Lo6wT2qMOlNDq3vjC9q+fH/gkKBRwIpb6q0FIZ8C1T9DcUzCDlynPg3As5OyjJC53qljsYQaGmQOUpfSgLfK6ID59ZmF2/Un8aj7zGBn4DS93Zth4tCf8tdnZg7HnbzSug6hqBgiU9ZNpfLJtX7mzukBcq+CuIb6dT9ju56/aqFZAOGG01oArs3QE6kduSlXC6dshwMmJE549p9kGqEIAo/Ggr5p49GEUx5X3ogc1hjBDelewtgLBLCHhMdYACma2c3bKGwADtLJspvVjcezaOf4QysC75NFINCbdxsqHLlNeKDfT4uSWr27m2RKBnsU6PQuagEQUOyDoYyG4g828ATzsFkcAAAA==',
 theatre:"data:image/webp;base64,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",
 union:"data:image/webp;base64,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",
 wildseed:"data:image/webp;base64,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"
}
let currentFilm=trailer
function showPoster(info){
 const poster=new Image()
 poster.src=info.poster
 if(poster.complete&&poster.naturalWidth){
  video.poster=poster.src
  return
 }
 video.poster=previews[info.poster.split('.')[0]]
 poster.decode().then(()=>{
  if(currentFilm===info&&video.paused)video.poster=poster.src
 }).catch(()=>{})
}
function showFilm(info){
 currentFilm=info
 showPoster(info)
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
  film.classList.toggle('wide',info===visits.zola)
  saver.hidden=!info.small
  if(info.small)saver.title='Stream at 1280 × '+info.smallHeight+' and 60 fps. Downloads stay at full quality.'
  film.setAttribute('aria-label',lunch?'Restaurant walkthrough':'Game trailer')
  film.querySelector('.close').setAttribute('aria-label',lunch?'Close walk':'Close trailer')
 }
}
saver.onclick=()=>{
 if(!currentFilm.small)return
 const {currentTime,paused,ended,playbackRate}=video
 const captions=video.textTracks[0]?.mode
 saver.setAttribute('aria-checked',String(saver.getAttribute('aria-checked')!=='true'))
 // Both files have identical timestamps. Keep the current shot and
 // preserve the user gesture needed to resume with sound on mobile.
 // When paused, load the frame under the playhead. With preload="none"
 // Chrome keeps the timestamp but leaves the previous poster on screen.
 if(currentTime&&!ended&&paused)video.preload='metadata'
 video.src=stream(currentFilm)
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
// film, so the same time can be shared in any of the films.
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
 video.preload='none'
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
