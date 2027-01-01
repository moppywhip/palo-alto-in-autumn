// Spine width and jacket height share a single plan with the shelf
// relief. The white call-number bands on the circulating copies are
// printed in the same pass, using about one megatexel for all stacks.
import {M,rng,pi,hex,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {displayBook,jacketCount} from './bellsBindings.js'

const cloth=[0x7b3c32,0x535659,0x814d3a,0xd6c594,0x25706d,0xb4783a,
 0x993934,0x184c62,0xe4e4d3,0x52564c,0x73534f,0x977baa,0x44849c,
 0x38363d,0x385370,0xb56b71,0x6e874a,0xeacf83,0x476551,0x836142,
 0xe9ccb3,0x945754,0x482329,0x4a425e,0xe3eded,0xb49c84,0xea884f]
const titles=['THE ESTUARY','GARDENS','COUNTING CROWS','THE OAKS','CITY MAPS','CRYSTALS',
 'LOCAL HISTORY','WAYFINDING','CROCHET','COOKING','BIRDS','THE INTERTIDAL ZONE',
 'METALWORK','FLIGHT','THE STAR CHART','PENINSULA','A FIELD GUIDE','POTTERY',
 'THE COAST RANGE','DISCOVERIES','TIDE POOLS','THE SANTA CRUZ MOUNTAINS',
 'MOONLIGHT','HISTORY OF GLASS','THEATRE','PALO ALTO','REDWOODS','WATERCOLOUR']
function plan(i){
 const rand=rng(72335+i),books=[]
 const same=i%4===0,fixed=rand.pick(cloth)
 let x=.006
 while(x<.987){
  const series=same&&x>.212&&x<.518
  const gap=rand()>.977?.023:.002
  let w=series?.041:rand.b(.014,.056)
  if(x+w>.975)w=.997-x
  books.push([x,w,series?.804:rand.b(.637,.931),series?fixed:rand.pick(cloth)])
  x+=w+gap
 }
 return books
}
const rows=Array.from({length:18},(_,i)=>plan(i))
function jackets(k){
 return pic('terrace circulation '+k,444,122,(c,W,H)=>{
  const R=rng(81973+k)
  c.fillStyle='#372f2a'
  c.fillRect(0,0,W,H)
  for(let [a,b,hue,col]of rows[k]){
   const x=a*W,w=b*W,h=hue*H
   const dark=col>0x78a495,ink=dark?'#271e29':'#fdeed6'
   const fade=c.createLinearGradient(x,0,x+w,0)
   for(let [step,tone]of [[0,.347],[.19,.925],[.34,1.079],[.761,.985],[1,.394]])
    fade.addColorStop(step,hex(tint(col,tone)))
   c.fillStyle=fade
   c.fillRect(x,H-h,w,h)
   c.fillStyle='#fff9e66b'
   c.fillRect(x+.73,H-h+1,w-1.6,1.4)
   c.fillStyle=R.pick([ink,'#e5a13b','#698b79','#b23a39'])
   c.fillRect(x+1,H-h+5,w-2,R.b(1.4,3.5))
   if(R()<.614)c.fillRect(x+1,H-h+9,w-2,1)
   c.save()
   c.translate(x+w*.52,H-h*.551)
   c.rotate(pi/2)
   textFit(c,R.pick(titles),0,0,h*.589,w*.636,R.pick(['Sans','Serif','Narrow']),720,ink,R.b(1,4))
   c.restore()
   const y=H-23+R.b(-1,2)
   c.fillStyle='#f7f6e4'
   c.fillRect(x+1,y,w-2,16)
   c.fillStyle=R.pick(['#cb8b39','#843f3d','#15333d','#7aa4ae'])
   c.fillRect(x+1,y,w-2,2)
   textFit(c,String(Math.floor(103+R()*870)),x+w/2,y+6,w*.79,4,'Narrow',640,'#2d3028')
   for(let i of [10,12])c.fillRect(x+w*.237,y+i,w*.52,1.11)
  }
 })
}
function spines(f,l,w,h,k,R){
 const uv=jackets(k),Z=-.093
 f.front(0,h*.5,Z,w,h,l===2?0xd8d7d0:0xfffcf5,M.SIGN,uv)
 if(l!==2)return
 const [u,v,U,V]=uv
 for(let [a,b,d,c]of rows[k]){
  if(R()<.66||b<.017)continue
  const x=(a-.5)*w,X=x+b*w,y=h*d,z=R.b(-.057,-.023)
  f.front((x+X)*.5,y*.5,z,X-x,y,0xfffaf3,M.SIGN,[u+a*(U-u),v,u+(a+b)*(U-u),v+d*(V-v)])
  f.flat((x+X)/2,y,(z+Z)/2,X-x,z-Z,0xe2d8bc,M.MATTE)
  const ink=tint(c,.789)
  for(let s of [-1,1])f.sub(s===1?X:x,(z+Z)*.5,-s*pi/2).front(0,y/2,0,z-Z,y,ink,M.FABRIC)
 }
}
export const walnut=0x704632,birch=0xc9ab80,books=0xc4b8a4
// A 25 cm deep bookcase with a darker plinth and a proud bullnose at the top.
// Place the frame at floor level, at the front edge of the shelf.
export function caseFront(f,l,w,h,bays,levels,seed,{tag='',accent=false}={}){
 const R=rng(69314+seed),tail=.107,head=.047,step=(h-tail-head)/levels,pitch=w/bays
 const c=tint(walnut,R.b(.96,1.144))
 f.box(0,h/2,-.217,w-.022,h,.083,0x443228,M.PLANK,15)
 f.box(0,tail/2,-.133,w-.024,tail,.223,tint(c,.737),M.STAINED,15)
 f.box(0,h-head*.5,-.118,w+.023,head,.277,tint(c,1.141),M.STAINED,31)
 for(let i=0;i<=bays;i++){
  const x=(i-bays*.5)*pitch
  f.box(x,h*.5,-.116,.031,h,.265,i===0||i===bays?c:books,M.STAINED,15)
 }
 for(let i=0;i<bays;i++){
  const x=(i-(bays-1)*.5)*pitch
  for(let j=0;j<levels;j++){
   const y=tail+j*step,a=f.sub(x,0,0,y)
   const k=(seed+i*5+j*7+Math.floor(R()*4))%rows.length
   a.box(0,.007,-.103,pitch-.034,.018,.224,books,M.METAL,l===2?49:1)
   spines(a.sub(0,0,0,.019),l,pitch-.028,step-.024,k,R)
   if(l&&accent&&j===Math.max(levels-3,0)&&i===seed%bays){
    a.box(0,.008,.033,.242,.021,.116,c,M.MAPLE,31)
    displayBook(a.sub(0,.048,0,.021),(seed+19)%jacketCount,step*.603,step*.882,l)
   }
  }
 }
 if(tag&&l){
  const base=Math.min(levels-1,3)*step+tail+.013
  f.box(0,base,.022,.411,.052,.024,0xf8f1d4,M.MATTE,31)
  sign(f,0,base,.037,.369,.039,tag,0x303a3b,'Narrow',700,5)
 }
}
