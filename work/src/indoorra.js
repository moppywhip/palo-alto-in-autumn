// Indoorra, 432 University Avenue. The center pair swings onto the
// covered threshold. Each side window has the narrow margin lights,
// raised bronze sill and clear upper light of the three-bay facade.
import {M,pi,rng,tint} from './palette.js'
import {glass} from './display.js'
import {swingPair} from './doors.js'
import {pic,textFit,sign} from './atlas.js'
import {letters} from './eastMasonry.js'
import {at432,width,showroom,entry432,doorW,doorH} from './university432Plan.js'
import {displayKitchens} from './indoorraKitchen.js'
import {studio} from './indoorraStudio.js'

const rose=0xa1745e,sill=0x4e4039,grout=0x74513f,brass=0xbb9459
const paper=0xfff9e9,milk=0xf7f5ef,plaster=0xf1ede2,bronze=0x302722
const metal=M.METAL,tile=M.LIMESTONE,sides=[-1,1]
const W=width/2-.187,D=showroom.depth,H=showroom.ceiling-showroom.y
export const step=3.971
const aperture=2.807,light=3.244

function consultation(){
 return pic('432 hours',268,226,(g,w,h)=>{
  g.fillStyle='#2a2927';g.fillRect(0,0,w,h)
  function line(s,y,width,H,ink='#f4efe3',tracking=6){
   textFit(g,s,w/2,y,width,H,'Sans',500,ink,tracking)
  }
  line('INDOORRA',32,211,21,'#eee7d8',22)
  line('PALO ALTO',61,102,10,'#ceb286',15)
  line('SHOWROOM HOURS',96,199,10)
  line('TUE – FRI      10 AM – 6 PM',123,207,12)
  line('SAT – SUN     11 AM – 5 PM',145,211,12)
  line('BY APPOINTMENT',191,215,16,'#d4b88e',9)
 })
}
function glazing(p,l,center){
 const w=aperture,h=light,y=h*.5,q=entry432(p)
 const rail=doorH+.035,foot=center?.001:.213
 for(let s of sides){
  // Interior reveal and panel returns.
  p.sub(s*w*.5,-.152,s*pi/2).front(0,y,0,.347,h,rose,tile)
  q.box(s*(w*.5-.045),y,.015,.103,h,.171,bronze,metal)
  q.box(s*(center?doorW*.5:w*.373),(rail+h)*.5,.014,.041,h-rail,.131,bronze,metal)
  if(l){
   q.front(s*(w*.5-.053),y,.102,.043,h,tint(bronze,1.29),metal)
   q.front(s*(w*.5-.079),y,.103,.004,h,0x89654c,metal)
  }
 }
 q.box(0,h-.023,.018,w,.104,.186,bronze,metal)
 q.box(0,rail,.019,w,.063,.134,bronze,metal)
 glass(q,0,w-.048,rail,h-.061,0,.377)
 p.box(0,h+.061,-.162,w,.115,.353,grout,tile)
 p.box(0,3.532,-.179,w,.512,.374,rose,tile)
 if(center){
  swingPair(q,l,null,doorW,doorH,bronze,brass)
  for(let s of sides){
   const x=s*(w+doorW)*.25
   glass(q,x,(w-doorW)/2-.027,.042,rail,.004,.298)
   q.box(x,.056,-.004,(w-doorW)/2-.031,.107,.113,bronze,metal)
  }
  p.flat(0,.011,-.117,w,.345,0x77665b,tile)
  if(l){
   q.box(w/2-.236,1.437,.029,.291,.263,.037,sill,metal)
   q.front(w/2-.235,1.437,.05,.278,.246,milk,M.SIGN,consultation())
   sign(q,0,2.838,.024,1.29,.141,'INDOORRA',paper,'Sans',390,24,false,true)
   q.front(0,2.694,.026,.237,.008,brass,metal)
  }
 }else{
  glass(q,0,w-.082,foot,rail,.001,.316)
  for(let s of sides)q.box(s*w*.373,(foot+rail)/2,.014,.047,rail-foot,.13,bronze,metal)
  q.box(0,foot*.5,.192,w,foot,.452,0x4b3a31,tile)
  q.box(0,foot-.033,.172,w+.039,.067,.391,bronze,metal)
  if(l)q.box(0,foot+.016,.141,w,.014,.274,0x886948,metal)
 }
}
function cladding(f,l){
 const R=rng(43218)
 for(let i=-1;i<=1;i++)glazing(f.sub(step*i,0),l,i===0)
 let x=-width/2
 for(let i=-1;i<=2;i++){
  const end=i===2?width/2:step*i-aperture*.5
  const w=end-x,q=f.sub(x+w*.5,0)
  q.box(0,1.803,-.159,w,3.94,.323,grout,tile,31)
  q.box(0,.228,.013,w-.009,.719,.234,sill,tile,29)
  q.box(0,.589,.042,w-.006,.046,.204,0x624e42,tile,29)
  for(let k=0;k<4;k++){
   const y=.983+k*.775
   q.box(0,y,.045,w-.009,.748,.113,tint(rose,R.b(.973,1.032)),tile,29)
   if(l===2)q.box(0,y-.377,.017,w-.029,.01,.124,0x876351,tile,29)
  }
  if(i===-1)letters(q,.011,1.405,.113,.528,.207,'432',0xe6ceaf,'Sans',475,3)
  x=end+aperture
 }
 // Pale applied letters on the dark recessed fascia.
 f.box(0,3.534,.021,width-.151,.419,.204,0x4e3930,metal,29)
 letters(f,0,3.525,.133,3.523,.303,'INDOORRA',0xf2eddb,'Sans',381,19)
 if(l){
  const p=f.sub(0,-.387,pi)
  p.front(0,3.543,0,W*2,.512,plaster,M.STUCCO)
  for(let s of sides){
   p.front(s*1.976,1.64,.008,1.194,3.313,milk,M.STUCCO)
   p.front(s*5.694,1.64,.009,.736,3.305,plaster,M.STUCCO)
  }
 }
}
function surface(f,l){
 f.flat(0,-.002,-D*.5,2*W,D,0xaca197,tile)
 if(l){
  const n=14,w=2*W/n,r=rng(427)
  for(let i=0;i<n;i++){
   const x=-W+(i+.5)*w
   for(let j=0;j<13;j++){
    const h=D/13,y=(j+.5)*h
    f.flat(x,.001,-y,w-.002,h-.002,tint(0xe2d9cd,r.b(.977,1.022)),tile)
   }
  }
 }
 f.box(0,H+.026,-D/2,W*2,.052,D,plaster,M.STUCCO,32)
 f.front(0,H*.5,-D,2*W,H,plaster,M.STUCCO)
 for(let s of sides){
  const q=f.sub(s*W,-D*.5,s*pi/2)
  q.front(0,H*.5,0,D,H,plaster,M.STUCCO)
  q.box(0,.057,.011,D,.114,.022,0xb8a894,tile,29)
  q.box(0,H-.25,.122,D-.622,.501,.237,plaster,M.STUCCO,45)
  q.box(0,H-.045,.24,D-.634,.023,.026,0xffebca,M.GLOW,13)
 }
 // A full-height bulkhead separates the two schemes. Its light slot
 // catches the top rail of each door along the edge of the oak kitchen.
 const wall=f.sub(0,-6.684)
 wall.box(0,3.462,-.008,7.128,.729,1.123,0xe3dacc,M.STUCCO)
 wall.box(0,3.692,.567,7.107,.018,.031,0xffefd8,M.GLOW,13)
 wall.box(0,3.637,-.574,7.048,.017,.026,0xffefcf,M.GLOW,15)
 if(!l)return
 const r=rng(432604)
 for(let sx of [-1,1]){
  for(let d of [1.186,4.062,8.697,15.167]){
   // Slots and individually aimable downlights in each side aisle.
   const q=f.sub(sx*4.079,-d)
   q.box(0,H-.019,0,2.762,.039,.057,0x564d42,metal)
   for(let i=-1;i<=1;i++){
    const x=i*1.036
    q.pole(x,0,H-.076,.076,.009,bronze,metal,.009,7)
    const a=[x,H-.072,0],b=[x+r.b(-.129,.127),H-.163,.031]
    q.pipe(a,b,.056,bronze,metal,.054,9)
    q.pipe(a,[b[0]*1.002,b[1]-.009,b[2]],.044,0xffeacf,M.GLOW,.042,9)
   }
  }
 }
 for(let d of [1.722,3.706,5.369,9.241,14.797]){
  f.box(0,H-.012,-d,4.189,.021,.083,0xbeb09d,metal)
  f.box(0,H-.029,-d,4.036,.019,.052,0xfff3da,M.GLOW,45)
 }
 // Millwork gallery reading lamp.
 const span=f.sub(-2.568,-12.241,pi/2)
 for(let x of [-.964,.964])span.pole(x,0,2.019,H-2.017,.006,bronze,metal,.006,7)
 span.box(0,2.049,0,2.277,.078,.077,0xad814e,metal)
 span.box(0,2.006,.001,2.193,.011,.054,0xffe9bd,M.GLOW,45)
}
export function indoorra(b,l){
 const f=at432(b)
 cladding(f,l)
 surface(f,l)
 displayKitchens(f,l)
 studio(f,l)
}
