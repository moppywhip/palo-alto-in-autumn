// Individual spine positions also index the foil and letterpress artwork.
// Atlas coordinates are cropped at the top of each projecting volume.
import {M,pi,TAU,sin,cos,abs,rng,hex,tint,blend,min} from './palette.js'
import {pic,sign,textFit} from './atlas.js'

const chalk=0xe9dab0
const cloth=[
 0x5d3629,0x384f47,0x923a2a,0x553430,0x9b7946,0x9d6743,
 0x293944,0x283332,0x615541,0x7a2431,0xc68c57,0x213b40,
 0x932f21,0x8f664b,0x324659,0x53303b,0xe1c7a2,0xb89878,
 0xe0d9c0,0xaf9e7d,0xd3b996,0xb7a065,0xb2a791,0xc09e85,
 0x617f7f,0xb1653b,0x767451,0x43454a,0x812416,0xe4d2a7,
 0x516579,0x373857,0xbc9f65,0x5c6336,0x385367,0x211e20]
const books=[
 ['The Mountains','of California','JOHN MUIR'],['The','QUAD','STANFORD UNIVERSITY'],
 ['Two Years','Before the Mast','RICHARD HENRY DANA'],['Treasure','Island','R. L. STEVENSON'],
 ['California','Garden','THE PACIFIC COAST'],['Leaves','of Grass','WALT WHITMAN'],
 ['The','SKETCH BOOK','WASHINGTON IRVING'],['The Wonderful','Wizard of Oz','L. FRANK BAUM'],
 ['My First Summer','in the Sierra','JOHN MUIR'],['THE','CALIFORNIAN','SAN FRANCISCO'],
 ['The Sea-Wolf','','JACK LONDON'],['The Jungle','Book','RUDYARD KIPLING'],
 ['The Secret','Garden','F. H. BURNETT'],['Walden','','H. D. THOREAU'],
 ['POEMS','','EMILY DICKINSON'],['The Time','Machine','H. G. WELLS'],
 ['The Call','of the Wild','JACK LONDON'],['The Craftsman','','GUSTAV STICKLEY'],
 ['Twenty Thousand','Leagues','JULES VERNE'],['MOBY','DICK','HERMAN MELVILLE'],
 ['Wild Flowers','of California','MARY E. PARSONS'],['A Child’s Garden','of Verses','R. L. STEVENSON'],
 ['Little','Women','LOUISA MAY ALCOTT'],['The','GOLDEN BOUGH','J. G. FRAZER'],
 ['Robinson','Crusoe','DANIEL DEFOE'],['The','STANFORD','ILLUSTRATED REVIEW'],
 ['The Odyssey','','HOMER'],['THE','TEMPEST','WILLIAM SHAKESPEARE'],
 ['Alice in','Wonderland','LEWIS CARROLL'],['The Rose','Garden','WILLIAM PAUL'],
 ['Jane Eyre','','CHARLOTTE BRONTË'],['Adventures of','Tom Sawyer','MARK TWAIN'],
 ['WHITE','FANG','JACK LONDON'],['Seven Lamps','of Architecture','JOHN RUSKIN'],
 ['The Iliad','','HOMER'],['The','Water Babies','CHARLES KINGSLEY']]
export const jacketCount=books.length
const authors='Dickens Melville Stevenson Brontë Burns Carroll Thoreau Emerson Poe Eliot Whitman Cather Hawthorne James Muir Goethe Wharton Tolstoy Wells Hardy Shelley Molière Plato Byron Keats Twain Darwin Verne Virgil Franklin Lovelace Hawthorne Petrarch Shelley Lincoln Bacon Nietzsche Austen Kipling Wilde Dante Chaucer Conrad London Humboldt Molière Shakespeare Byron Swift Tennyson Scott Shakespeare Gray Ruskin Lowell Fielding Holmes Montaigne Browning'.split(' ')
const genres='ALMANAC,THE PACIFIC,AMERICANA,THE OLD WEST,CALIFORNIA,LETTERS,SELECTED TALES,THE MOUNTAINS,THE QUAD,ESSAYS,POETRY,FIELD NOTES,LYRICS,THE AMERICAN WEST,DESIGN,LANDSCAPES,CRAFT,THE WORKS,REVIEW,PLAYS,POEMS,NOTES,DIARIES,COLLECTED WORKS,SAN FRANCISCO,ATLAS,THE VALLEY,TRAVELS,NATURAL HISTORY,STUDIES'.split(',')
function art(c,i,base){
 const r=rng(351+i)
 const gold='#f5d291',dark='#2d3935',ink=hex(blend(base,0x14171a,.46))
 function rect(x,y,w,h,b){c.fillStyle=b;c.fillRect(x,y,w,h)}
 function dot(x,y,w,h,b,angle=0){
  c.fillStyle=b;c.beginPath();c.ellipse(x,y,w,h,angle,0,TAU);c.fill()
 }
 function line(x,y,u,v,b,w=2){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=b;c.lineWidth=w;c.stroke()
 }
 function poly(points,b){
  c.beginPath();points.forEach(([x,y],j)=>c[j?'lineTo':'moveTo'](x,y));c.closePath();c.fillStyle=b;c.fill()
 }
 function arch(x,y,w,h,b){
  c.beginPath();c.moveTo(x-w/2,y);c.arc(x,y-h+w/2,w/2,pi,TAU);c.lineTo(x+w/2,y);c.fillStyle=b;c.fill()
 }
 // The Stanford arcade, hand cut from nested arches.
 if(i===3||i===24||i===26){
  // Compass rose and two fitted charts.
  rect(-58,-52,116,105,'#d4b784')
  for(let k=-4;k<=4;k++){
   line(k*12,-52,k*12,52,'#996c36',.8);line(-56,k*12,56,k*12,'#996c36',.8)
  }
  dot(.5,0,33,33,'#f4e3ac')
  for(let k=0;k<8;k++){
   let a=k*pi/4,r=k%2?26:43
   poly([[0,0],[r*sin(a),-r*cos(a)],[10*sin(a+.653),-10*cos(a+.653)]],i===3?'#872c20':'#236257')
   poly([[0,0],[r*sin(a),-r*cos(a)],[10*sin(a-.653),-10*cos(a-.653)]],'#332e28')
  }
  dot(0,0,4,4,gold)
 }else if(i===5||i===13||i===29||i===34){
  // Grasses leaning in the wind and the clustered seeds above them.
  rect(-54,-55,109,110,ink)
  dot(-17,-15,24,24,i===13?'#b35d29':'#ad8a47')
  for(let j=0;j<18;j++){
   let x=r.b(-52,52),y=r.b(-36,33),a=r.b(.08,.45)
   let c=r.pick(['#aec562','#ecbf73','#cf9935','#d2d683'])
   line(x,51,x+a*26,y,c,1.73)
   dot(x+a*26,y,2.1,11,c,a)
  }
 }else if(i===8||i===16||i===32){
  rect(-55,-55,110,110,i===8?'#6b8fa4':'#bdbd9d')
  dot(-29,-21,12,12,gold)
  for(let k=-1;k<=1;k++){
   let x=31*k,y=k===0?-38:-24
   poly([[x-54,51],[x,y],[x+47,51]],k===0?ink:'#666458')
   poly([[x-23,y+38],[x,y],[x+17,y+32],[x+3,y+14],[x-3,y+26],[x-7,y+16]],'#f6f1cb')
  }
  for(let k=0;k<4;k++)dot(-37+k*31,44,38,14,'#bda876')
 }else if(i===11||i===14||i===28){
  rect(-56,-56,112,112,ink)
  for(let k=0;k<11;k++){
   const angle=k*TAU/11
   line(0,0,42*sin(angle),42*cos(angle),gold,1.91)
   dot(23*sin(angle),23*cos(angle),6.8,15,k%2?'#b65021':'#c29561',-angle)
  }
  dot(0,0,11,11,gold);dot(0,0,7,7,ink)
 }else if(i===9||i===17||i===33){
  rect(-56,-56,112,112,'#a9c2c1')
  dot(16,-26,14,14,'#ffe5ae')
  for(let j=-4;j<=4;j++){
   let x=j*14,y=r.b(-12,21)
   rect(x-6,y,13,58,r.pick(['#926135','#a44926','#704b37']))
   poly([[x-7,y],[x,y-7],[x+7,y]],ink)
   for(let k=0;k<4;k++)rect(x-2,y+4+k*9,5,5,gold)
  }
  rect(-8,-25,16,77,'#ce9159')
  arch(0,-6,10,15,ink)
  poly([[-11,-24],[0,-44],[11,-24]],ink)
 }else if(i%8===1){
  rect(-66,-53,132,105,'#e0c399')
  dot(0,-6,32,35,'#cb9257')
  rect(-28,-15,56,31,'#e6c897')
  rect(-58,14,116,45,'#b37653')
  for(let j=-3;j<=3;j++){
   arch(j*19,54,18,39,'#f5ddaf')
   arch(j*19,54,13,34,'#633b32')
  }
  for(let x of [-17,0,17])arch(x,11,9,23,ink)
  for(let x of [-39,36]){
   line(x,47,x-1,-9,dark,3)
   for(let j=-4;j<=4;j++){
    dot(x+16*sin(j*.55),-9-9*cos(j*.55),3.4,16,dark,j*.56)
   }
  }
 }else if(i%8===2||i%8===3){
  rect(-59,-55,118,112,'#98b8b6')
  dot(-17,-16,21,21,'#fbe1a3')
  rect(-57,12,114,40,'#36718a')
  for(let j=0;j<6;j++)for(let k=-5;k<=5;k++){
   const x=k*11+(j%2)*5.5,y=15+j*6+r()*3
   line(x-5,y+1,x,y-2,'#b3d0bf',1.58);line(x,y-2,x+5,y+1,'#b3d0bf',1.58)
  }
  if(i%8===2){
   poly([[-34,11],[30,13],[21,22],[-12,22]],ink)
   line(5,14,5,-36,dark,2.6)
   poly([[3,-31],[3,6],[-29,5]],'#f2edc4')
   poly([[8,-24],[8,6],[26,7]],'#d1623c')
  }else{
   for(let j=-3;j<=3;j++){
    let x=j*11,y=-r.b(2,33)
    line(x-6,y,x,y+4,ink);line(x,y+4,x+6,y-1,ink)
   }
  }
 }else if(i%8===4||i%8===5){
  rect(-58,-52,116,105,ink)
  for(let j=-1;j<=1;j++){
   const x=j*28,y=-r.b(6,28)
   line(0,53,x,y,'#d0b859',2)
   for(let k of [-1,1])dot(x*.541+8*k,9+r.b(2,14),5,13,'#7b9946',.85*k)
   for(let k=0;k<7;k++){
    const a=TAU*k/7
    dot(x+9*sin(a),y+9*cos(a),5,11,i%2?gold:'#d26538',-a)
   }
   dot(x,y,6,6,'#543420')
  }
 }else if(i%8===6||i%8===7){
  rect(-58,-52,116,105,ink)
  for(let j=0;j<37;j++){
   let x=r.b(-52,52),y=r.b(-50,50)
   dot(x,y,1,1,gold)
   if(j%4===1){line(x-4,y,x+4,y,gold,1);line(x,y-4,x,y+4,gold,1)}
  }
  dot(.5,0,31,31,gold)
  dot(i%2?9:13,-7,28,28,ink)
  for(let j=-1;j<=1;j++){
   let x=14+j*15,y=7+j*7
   poly([[x-3,y-3],[x,y-21],[x+3,y-4],[x+18,y],[x+3,y+3],[x,y+11],[x-3,y+3],[x-10,y]],'#ffeace')
  }
 }else{
  rect(-58,-52,116,105,'#d2ae7e')
  dot(21,-26,19,19,'#ffe7b0')
  for(let j=0;j<3;j++){
   let ridge=[[-59,52]]
   for(let k=-6;k<=6;k++)ridge.push([k*10,-29+14*j+abs(k+2)*3+r.b(-10,12)])
   poly([...ridge,[59,52]],['#6d8184','#40564f','#32423c'][j])
  }
  for(let x of [-42,-30,25,33]){
   let y=r.b(-36,-9)
   line(x,y,x,56,ink,3)
   for(let j=0;j<5;j++)poly([[x-7-j,y+17+j*9],[x,y+j*9],[x+6+j,y+17+j*9]],ink)
  }
 }
}
function jacket(i){
 i%=jacketCount
 return pic('bells-jacket-'+i,151,211,(c,w,h)=>{
  const [a,b,author]=books[i],base=cloth[i]
  const title=i>=16&&i<=23||i===29?'#32281e':'#fff0c4'
  c.fillStyle=hex(base);c.fillRect(0,0,w,h)
  c.fillStyle='#0e040936';c.fillRect(3,0,5,211)
  c.fillStyle='#fff9d251';c.fillRect(8,0,2,211)
  c.strokeStyle=i%5?'#cfb984':'#eddab5';c.lineWidth=1.67;c.strokeRect(13,7,131,196)
  if(i%4===0)c.strokeRect(16,11,125,188)
  c.save();c.translate(78,121)
  c.beginPath()
  if(i%3===0)c.rect(-52,-45,104,91)
  else if(i%3===1)c.ellipse(0,0,48,49,0,0,TAU)
  else{c.moveTo(-46,48);c.arc(0,-4,46,pi,TAU);c.lineTo(46,48);c.closePath()}
  c.lineWidth=3;c.stroke();c.clip();art(c,i,base);c.restore()
  const font=i%3===1?'Narrow':i%7===5?'Blackletter':'Fraunces'
  textFit(c,a,78,b?29:42,115,b?21:33,font,615,title,3)
  if(b)textFit(c,b,78,52,114,19,font,556,title,3)
  textFit(c,author,78,187,111,12,'Narrow',620,title,8)
 })
}
export function displayBook(f,i,w=.184,h=w*1.405,l=2,k=.113){
 const c=cloth[i%cloth.length],d=w*.152
 const point=(s,y,z=0)=>f.p(s*w*.5,y,d*.5+z-y*k)
 const l0=point(-1,0),r0=point(1,0),lh=point(-1,h),rh=point(1,h)
 f.b.quad(l0,r0,rh,lh,0xfff5e5,M.SIGN,null,jacket(i))
 if(l<2)return
 let bl=point(-1,0,-d),br=point(1,0,-d),th=point(-1,h,-d),tr=point(1,h,-d)
 f.b.quad(bl,l0,lh,th,c,M.FABRIC)
 f.b.quad(r0,br,tr,rh,tint(chalk,.903),M.MATTE)
 f.b.quad(br,bl,th,tr,c,M.FABRIC)
 f.b.quad(lh,rh,tr,th,chalk,M.MATTE)
}
export function pile(f,seed,w=.205,n=5,l=2){
 const r=rng(seed)
 if(l<2){f.box(0,.018*n,0,w,n*.036,w*1.279,r.pick(cloth),M.FABRIC,31);return n*.036}
 let y=0
 for(let j=0;j<n;j++){
  const q=f.sub(r.b(-.015,.017),r.b(-.016,.016),r.b(-.138,.147)),a=w*r.b(.845,1.135),d=a*r.b(1.21,1.385),h=r.b(.023,.059),c=r.pick(cloth)
  q.box(0,y+h*.5,0,a,h,d,c,M.FABRIC,31)
  q.front(0,y+h*.5,d/2+.001,a*.99,h*.701,tint(chalk,r.b(.768,.949)))
  q.sub(-a/2-.001,0,pi*.5).front(0,y+h*.5,0,d*.937,h*.658,tint(chalk,r.b(.732,.879)))
  q.sub(a/2+.001,0,-pi*.5).front(0,y+h*.5,0,d*.94,h*.659,tint(chalk,.819))
  if(j===n-1)q.flat(0,y+h+.002,0,a,d,0xfff5dc,M.SIGN,jacket(seed%jacketCount))
  y+=h
 }
 return y
}


const stripCount=25
function plan(i){
 const r=rng(6862+i),volumes=[]
 const groupStart=i%3===0?r.b(.13,.491):2,groupColor=r.pick(cloth.slice(0,12)),groupH=r.b(.766,.974)
 let x=.002
 while(x<.989){
  const group=x>groupStart&&x<groupStart+.291
  let w=group?.041:r.b(.018,.063),gap=.0015
  if(!group&&x>.223&&r()<.046)gap=r.b(.012,.043)
  if(x+w>.969)w=1-x-.002
  let h=group?groupH:r.b(i%5?.661:.535,.984)
  volumes.push([x,w-gap,h,group?groupColor:r.pick(cloth),group])
  x+=w
 }
 return volumes
}
const strips=Array.from({length:stripCount},(_,i)=>plan(i))
function spines(i){
 return pic('bells-shelf-'+i,499,139,(c,W,H)=>{
  let r=rng(9751+i),series=r.pick(authors),roman=0
  c.fillStyle='#211715';c.fillRect(0,0,W,H)
  for(let [x,w,h,color,group] of strips[i]){
   c.save()
   x*=W;w*=W;h*=H
   c.translate(x,H-h)
   const light=color>0xb95b33,foil=light?'#39261b':'#ffe4a5',text=light?'#442d1c':'#f1e1be'
   let swatch=c.createLinearGradient(0,0,w,0)
   for(let [a,k] of [[0,.42],[.068,.69],[.221,1.13],[.688,.998],[.967,.746],[1,.407]])swatch.addColorStop(a,hex(tint(color,k)))
   c.fillStyle=swatch;c.fillRect(0,0,w,h)
   c.fillStyle='#ffffff37';c.fillRect(.76,1.2,w-.73,1.13)
   let author=group?series:r.pick(authors),style=group?0:r.pick([0,1,2,3])
   function along(x,y,name,H,W,col,font='Fraunces'){
    c.save();c.translate(x,y);c.rotate(pi*.5)
    textFit(c,name,0,0,W,H,font,600,col,4);c.restore()
   }
   if(style===0){
    for(let t of [.08,.103,.431,.694,.823,.937]){
     c.fillStyle='#311d156f';c.fillRect(1,h*t,w-2,3)
     c.fillStyle=foil;c.fillRect(1,h*t,w-2,1.1)
    }
    c.fillStyle=light?'#842d1e':'#291c1c';c.fillRect(1,h*.14,w-2,h*.253)
    along(w/2,h*.264,author,w*.604,h*.221,'#f7d187','Narrow')
    textFit(c,group?['I','II','III','IV','V','VI','VII','VIII'][roman++]:'✦',w/2,h*.564,w*.692,w*.784,'Fraunces',682,foil)
   }else if(style===1){
    textFit(c,author,w/2,.132*h,w*.861,h*.129,'Sans',660,text)
    along(w/2,h*.512,r.pick(genres),w*.709,h*.548,text,'Narrow')
    c.fillStyle=text;c.fillRect(w*.27,h*.885,.46*w,.034*h)
   }else{
    c.fillStyle=hex(r.pick(cloth));c.fillRect(1,h*.787,w-2,h*.181)
    if(style===2)along(w*.504,h*.431,author.toUpperCase(),w*.683,h*.583,text)
    else{
     along(w*.273,h*.399,author,w*.376,h*.488,text)
     along(w*.723,h*.4,r.pick(genres),w*.352,h*.587,foil,'Narrow')
    }
    textFit(c,'◆',w/2,.877*h,w*.627,h*.081,'Sans',551,'#f7d595')
   }
   for(let j=0;j<11;j++){
    c.fillStyle=r()<.415?'#dfcead5d':'#20140849'
    c.fillRect(r()*w,r()*h,r.b(.4,1.5),r.b(.4,2.43))
   }
   c.restore()
  }
 })
}
function run(f,w,h,i,r,mode){
 const [x,y,X,Y]=spines(i)
 const a=X-x,b=Y-y
 if(mode===0){
  f.front(0,h/2,-.047,w,h,0xfff8eb,M.SIGN,[x,y,X,Y])
  return
 }
 if(mode===1)f.front(0,h/2,-.094,w,h,0xc7b9a7,M.SIGN,[x,y,X,Y])
 let last={z:0}
 const base=r.b(-.057,-.036)
 for(let [u,s,t,color,group]of strips[i]){
  if(mode===1&&r()<.77)continue
  const L=(u-.5)*w,R=L+s*w,top=t*h
  let z=base+(group?r.b(-.004,.005):r.b(-.024,.022))
  const near=[f.p(L,0,z),f.p(R,0,z),f.p(R,top,z),f.p(L,top,z)]
  f.b.quad(...near,0xfef3dc,M.SIGN,null,[x+a*u,y,x+a*(u+s),y+b*t])
  const Z=-.159,c=tint(color,.804)
  if(mode===2){
   f.flat((L+R)/2,top,(z+Z)/2,(R-L)*.866,z-Z,tint(chalk,r.b(.59,.853)),M.MATTE)
   if(last.z<z||last.top<top)f.b.quad(f.p(L,0,Z),near[0],near[3],f.p(L,top,Z),c,M.FABRIC)
   if(last.z>z&&last.R!=null)f.b.quad(last.near[1],f.p(last.R,0,Z),f.p(last.R,last.top,Z),last.near[2],last.c,M.FABRIC)
   last={z,top,R,c,near}
  }else f.flat((L+R)/2,top,(z-.094)/2,(R-L)*.93,z+.094,tint(chalk,.706))
 }
}
export function shelfLabel(f,x,y,label,w=.339){
 f.box(x,y,.032,w,.069,.018,chalk,M.MATTE,31)
 sign(f,x,y,.043,w*.935,.058,label,0x261e19,'Narrow',563,5)
}
// Back plane, overhanging boards, carved frames and short subject slips.
// For close browsing, rows near the eye have individually stepped spines,
// sides and exposed page blocks. Other rows share a few larger surfaces.
export function cases(f,w,h,bays,rows,seed,l,labels=[],relief=true){
 const r=rng(seed),gap=w/bays,c=r.pick([0x805334,0x9a613a,0x8c5535,0x865536,0x71452b,0x72412b])
 const kick=h>1.42?.113:.076,cap=h>1.86?.077:.041
 const blank=h-kick-cap,pitch=blank/rows
 f.box(0,h/2,-.242,w,h,.169,0x37251c,M.PLANK)
 f.box(0,kick/2,-.081,w,kick,.188,tint(c,.768),M.STAINED,29)
 f.box(0,h-cap/2,-.127,w+.019,cap,.36,tint(c,1.118),M.STAINED,61)
 for(let j=0;j<=bays;j++){
  const x=(j-bays/2)*gap
  f.box(x,h*.5,-.122,.031,h,.29,c,M.STAINED,29)
  if(l===2)f.front(x,h*.5,.026,.018,h,tint(c,1.264),M.STAINED)
 }
 for(let j=0;j<bays;j++){
  let x=(j+.5-bays/2)*gap,q=f.sub(x,0),emph=r.b(.884,1.139)
  let y=kick,base=-1
  for(let k=0;k<rows;k++){
   let t=k+1===rows?h-cap:kick+pitch*(k+1)+r.b(-.018,.019)
   const edge=r.b(.022,.032),dy=t-y-edge
   const seedNo=Math.floor(r()*stripCount)
   const i=seedNo===base?(seedNo+9)%stripCount:seedNo
   let accent=l&&r()<.073&&dy>.211
   q.box(0,y+edge/2,-.087,gap-.031,edge,.207,tint(c,emph),M.STAINED,l===2?49:1)
   let mode=l===2&&relief&&y<2.6?(y>1.018&&y<1.91?2:1):0
   run(q.sub(0,0,0,y+edge),gap-.03,dy,i,r,mode)
   if(accent){
    const where=r.b(-.28,.28)*gap
    const p=q.sub(where,.013,r.b(-.068,.056),y+edge)
    q.box(where,y,.043,.207,.019,.11,c,M.STAINED,17)
    displayBook(p,(seed+k*7+j)%jacketCount,dy*.55,dy*.897,l,.089)
   }
   base=i;y=t
  }
  if(labels[j])shelfLabel(q,0,kick+min(rows,4)*pitch+.012,labels[j])
 }
}

