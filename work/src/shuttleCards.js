// Curved-side valances take the standard 36 by 11 inch interior card.
// Small prints are drawn once with the other station lettering.
import {pic,sign,textFit} from './atlas.js'
import {M,pi,cos,sin} from './palette.js'
import {display,ink,grey,silver} from './macArthurCoachPaint.js'

function card(j){
 return pic('Campus rack '+j,432,132,(c,w,h)=>{
  const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)}
  const disk=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
  const cream='#fff4d8'
  if(j===0){
   box(0,0,w,h,'#532033')
   for(let i=0;i<16;i++){
    const v=18+79*(.5+.5*sin(.905*i+.233))*(1-i*.027)
    box(17+i*9,66-v*.5,6,v,i<9?'#fa8f61':'#f7c992')
   }
   textFit(c,'Stanford Live',286,52,245,55,'Serif',620,cream)
   textFit(c,'BING CONCERT HALL',285,96,223,17,'Sans',610,cream,2.3)
  }else if(j===1){
   box(0,0,w,h,'#daebe8')
   disk(337,88,77,'#e3b775')
   const a='#155565'
   box(264,119,157,8,a)
   box(275,111,134,9,a)
   for(let i=0;i<5;i++){
    box(285+i*26,66,10,48,a);box(282+i*26,58,16,9,a)
   }
   c.beginPath();c.moveTo(266,55);c.lineTo(342,23);c.lineTo(414,55);c.fillStyle=a;c.fill()
   textFit(c,'Cantor',131,51,209,61,'Serif',632,a)
   textFit(c,'ARTS CENTER',132,97,192,19,'Sans',715,a,4)
  }else if(j===2){
   box(0,0,w,h,'#1b443b')
   disk(77,70,78,'#74956e')
   box(41,51,88,89,'#f8c97a')
   for(let x of [59,97]){
    disk(x,93,13,'#1b443b');box(x-13,93,26,43,'#1b443b')
   }
   for(let i=0;i<5;i++)box(55+i*13,60,6,11,'#1b443b')
   box(33,41,104,11,'#b54a36')
   box(48,31,74,11,'#d56c4f')
   textFit(c,'Stanford',289,52,224,56,'Serif',540,cream)
   textFit(c,'BOOKSTORE',289,96,210,18,'Sans',690,cream,4)
  }else{
   box(0,0,w,h,'#f7eee0')
   box(0,0,109,h,'#862037')
   for(let n=0;n<8;n++){
    const t=n*pi*.25
    disk(54+28*cos(t),66+28*sin(t),13,'#f1ab67')
   }
   disk(54,66,20,cream)
   textFit(c,'Marguerite',265,49,258,54,'Serif',638,'#822339')
   textFit(c,'FREE SHUTTLE',265,95,235,19,'Sans',702,'#302632',4)
  }
 })
}
export function cabinRails(f,l,s){
 const q=f.sub(s*1.207,-.49,s*pi/2)
 const half=4.39
 if(l){
  q.box(0,2.36,-.016,half*2,.306,.072,0xe3dbca,M.MATTE)
  for(let y of [2.211,2.512]){
   q.box(0,y,.023,half*2,.026,.023,grey,M.METAL,61)
   q.front(0,y+.006,.036,half*2,.009,silver,M.METAL)
  }
  for(let j=0;j<4;j++){
   const u=-3.217+j*2.154
   sign(q,u,2.361,.024,.9144,.2794,card((j+(s>0?1:3))%4))
  }
  for(let i=0;i<8;i++){
   q.front(i*1.073-3.73,2.363,.023,.012,.259,silver,M.METAL)
  }
 }
 if(l<2)return
 // The stop cable runs just above the lower window rail. Keep the
 // break at each door and return the fittings to the jambs.
 for(const [a,b] of s<0?[[-4.226,-2.12],[-.811,3.664]]:[[-4.322,3.416]]){
  f.pipe([s*1.174,1.388,a],[s*1.174,1.388,b],.006,0xe4bb62,M.MATTE,.006,5,false)
  for(let z of [a,b])f.box(s*1.209,1.388,z,.087,.063,.04,ink,M.METAL,s>0?59:55)
 }
}
export function cabinInfo(f,l,o){
 if(!l)return
 const q=f.sub(0,3.486,pi)
 q.box(0,2.378,0,1.685,.261,.107,ink,M.METAL)
 display(q,0,2.379,.055,1.622,.232,o.label,l)
 q.box(0,2.504,0,1.594,.091,.097,silver,M.METAL)
 const p=f.sub(.701,3.688,pi)
 p.box(0,1.346,0,.886,.616,.019,ink,M.METAL)
 const info=pic('P service guide',416,276,(c,w,h)=>{
  c.fillStyle='#f4edde';c.fillRect(0,0,w,h)
  c.fillStyle='#862238';c.fillRect(0,0,w,62)
  textFit(c,'Marguerite',207,32,273,48,'Serif',652,'#fff')
  c.fillStyle='#b46641';c.fillRect(59,104,12,116)
  for(const [i,name]of ['Caltrain','Palm Drive','Campus Oval'].entries()){
   const y=109+i*55
   c.beginPath();c.arc(65,y,15,0,2*pi);c.fillStyle=i===1?'#c68540':'#92283d';c.fill()
   textFit(c,name,240,y,262,32,'Sans',i===1?522:697,'#322e32')
  }
 })
 if(o.route==='P')sign(p,0,1.346,.012,.851,.569,info)
 else sign(p,0,1.346,.012,.854,.261,card(3))
 for(let s of [-1,1]){
  const t=f.sub(s*.927,2.854,pi)
  t.front(0,1.811,0,.304,.272,0x151e22,M.METAL)
  t.front(0,1.811,.003,.279,.244,0xefdfbf,M.MATTE)
  t.front(0,1.884,.005,.279,.097,0x95252d,M.MATTE)
  sign(t,0,1.884,.008,.239,.054,'PLEASE',0xffebdb,'Sans',707,1)
  sign(t,0,1.796,.008,.246,.056,'HOLD ON',0x242d38,'Sans',775,1)
  sign(t,0,1.733,.008,.223,.034,'WHILE STANDING',0x242d38,'Sans',691,1)
 }
}
