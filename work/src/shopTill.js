// Customer display, cashier screen and contactless reader. Coordinates
// refer to the center of the foot and the top surface of the counter.
import {M,pi,hex} from './palette.js'
import {tablet} from './display.js'
import {pic,textFit} from './atlas.js'

function screen(name,tone,items,staff){
 const accent=hex(tone),ink='#323239'
 return pic('register / '+name+' / '+staff,272,190,(g,w,h)=>{
  g.fillStyle='#f6f4ea';g.fillRect(0,0,w,h)
  g.fillStyle=accent;g.fillRect(0,0,w,staff?34:54)
  textFit(g,name,w/2,staff?17:27,w-24,staff?19:26,'Sans',680,'#fff')
  if(staff){
   for(const [i,item] of items.entries()){
    let x=6+89*(i%3),y=41+47*Math.floor(i/3)
    g.fillStyle=i===2?accent:'#e4e2d9'
    g.fillRect(x,y,83,41)
    textFit(g,item,x+41,y+19,73,12,'Sans',612,i===2?'#fff':ink)
   }
   g.fillStyle=ink;g.fillRect(0,141,w,49)
   textFit(g,'Review order',w/2,165,w-40,18,'Sans',650,'#fff')
  }else{
   textFit(g,'Welcome',136,99,223,33,'Serif',539,ink)
   textFit(g,'PALO ALTO',136,150,192,14,'Sans',634,accent,3)
  }
 })
}
function reader(name,c){
 return pic('tap / '+name,108,124,(g,w,h)=>{
  g.fillStyle=hex(c);g.fillRect(0,0,w,h)
  g.lineCap='round';g.lineWidth=3.7;g.strokeStyle='#fff'
  for(let i=0;i<4;i++){
   g.beginPath();g.arc(29,46,13.3+i*9.7,-.677,.677);g.stroke()
  }
  textFit(g,'Tap or insert',54,97,94,13,'Sans',680,'#fff')
 })
}
const iron=0x2b2929
export function register(q,l,name,c,items,depth=.339){
 tablet(q,0,0,0,l)
 const t=q.sub(0,depth)
 t.box(0,.071,0,.081,.142,.076,0x63615c,M.METAL)
 t.box(0,.167,0,.147,.183,.079,iron,M.MATTE)
 if(l===2){
  q.front(0,.2065,.018,.304,.219,0xedede8,M.LIT,screen(name,c,items,false))
  q.sub(0,0,pi).front(0,.2065,.017,.304,.219,0xf7f6f1,M.LIT,screen(name,c,items,true))
  t.front(0,.185,.041,.119,.123,0xeeeef0,M.LIT,reader(name,c))
  t.front(0,.101,.041,.096,.008,0x111111)
  t.front(-.047,.111,.041,.014,.004,0x9ac845,M.GLOW)
 }
}
