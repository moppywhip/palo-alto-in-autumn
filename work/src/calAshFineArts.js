// The one surviving porthole, raised Fine Arts letters and projecting
// cinema marquee. Keep the return on the west end readable along Cal Ave.
import {M,pi,TAU,cos,sin,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glazing} from './display.js'
import {swingPair} from './doors.js'
import {aluminum,ink,enamel} from './calAshMasonry.js'
import {catEntry,catHalf,entryWidth,entryDepth} from './calAshCatPlan.js'
const pale=0xf4e3aa,base=0xefdfbb,trim=0x337256,green=0x29704e,blue=0x224959,
 brighter=0x409065,creamy=0xffedc7,paint=0xe1dccb,ivory=0xf3eede,gold=0xe7ca88,
 shade=0x9c7956,rust=0x694338,black=0x292825
const H=8.772
function surround(q,l){
 const a=3.429,b=7.489,s=1.013,r=.663,left=-catHalf,right=catHalf
 const slab=(x,X,y,Y,faces)=>q.box((x+X)/2,(y+Y)/2,-.178,X-x,Y-y,.36,pale,M.STUCCO,faces)
 slab(left,a-s,2.788,H,59)
 slab(a+s,right,2.788,H,55)
 slab(a-s,a+s,2.788,b-s,35)
 slab(a-s,a+s,b+s,H,19)
 const n=l===2?40:l?24:16
 const pt=(j,edge,z)=>{const u=j*TAU/n,c=cos(u),v=sin(u)
  const t=edge?s/Math.max(Math.abs(c),Math.abs(v)):r
  return q.p(a+c*t,b+v*t,z)
 }
 for(let i=0;i<n;i++){
  q.b.quad(pt(i,0,.002),pt(i,1,.002),pt(i+1,1,.002),pt(i+1,0,.002),pale,M.STUCCO)
  q.b.quad(pt(i,1,-.358),pt(i,0,-.358),pt(i+1,0,-.358),pt(i+1,1,-.358),0xd6ca9c,M.STUCCO)
  q.b.quad(pt(i,0,-.36),pt(i,0,.006),pt(i+1,0,.006),pt(i+1,0,-.36),green,M.METAL)
 }
 q.ring(a,b,.014,r-.003,r-.003,.086,trim,M.METAL,n,0,TAU)
 for(let v of [-1,1]){
  const x=(catHalf-.109)*v
  q.box(x,5.931,.088,.261,5.648,.286,trim,M.METAL,61)
  if(l)q.box(x,5.942,.181,.184,5.594,.125,green,M.METAL,61)
 }
 q.box(0,8.655,.072,9.741,.258,.331,trim,M.METAL,61)
 if(l){
  q.box(0,8.734,.093,9.749,.099,.354,green,M.METAL,61)
  for(let y of [4.438,5.471,6.511,7.531]){
   const end=y>7?2.676:4.648
   q.box((end-4.633)/2,y,.015,end+4.638,.021,.016,0xc7b98d,M.STUCCO,29)
   if(y>7)q.box(4.337,y,.015,.554,.021,.016,0xc7b98d,M.STUCCO,29)
  }
  for(let x of [-4.712,4.715])for(let i=0;i<5;i++)
   q.front(x,3.859+.034*i,.249,.137,.012,0x183531,M.MATTE)
 }
}
// Each open letter has a metal channel and a cream strip along its face.
const letters={
 F:[.316,[0,0,0,1,.316,1],[0,.536,.233,.536]],
 I:[.061,[.028,0,.028,.724]],
 N:[.287,[0,0,0,.716,.287,0,.287,.716]],
 E:[.254,[.254,.716,0,.716,0,0,.257,0],[0,.369,.214,.369]],
 A:[.452,[0,0,.221,1,.452,0],[.086,.343,.368,.343]],
 R:[.292,[0,0,0,.716,.176,.716,.262,.653,.273,.497,.212,.406,.02,.351],[.092,.362,.293,0]],
 T:[.377,[.189,0,.189,.707],[0,.716,.377,.716]],
 S:[.267,[.246,.617,.209,.697,.067,.705,.006,.653,.006,.485,.244,.269,.251,.077,.191,0,.064,0,.001,.063]]
}
function topLetters(f,l){
 if(!l)return
 const p=f.sub(.681,1.884,0,3.973)
 p.box(1.8,.082,-.022,3.758,.173,.158,trim,M.METAL,63)
 let x=.123
 for(let c of 'FINE ARTS'){
  if(c===' '){x+=.24;continue}
  const [w,...strokes]=letters[c]
  for(let line of strokes)for(let i=0;i<line.length-2;i+=2){
   const from=[x+line[i],.102+line[i+1]*.724],to=[x+line[i+2],.102+line[i+3]*.724]
   p.beam([...from,0],[...to,0],.103,.061,shade,M.METAL)
   if(l===2)p.pipe([...from,.054],[...to,.054],.015,0xffe3b5,M.GLOW,.015,4,false)
  }
  x+=w+.114
 }
}
function cinemaSign(q,l){
 const w=9.447,d=2.048,y=3.428,h=.991
 q.box(0,y,.982,w,h,d,green,M.METAL,63)
 q.box(0,2.918,.986,w-.196,.034,d-.121,ivory,M.MATTE,47)
 const panel=(f,W,main)=>{
  f.box(0,y,0,W-.231,h-.144,.044,ivory,M.METAL,29)
  if(!l)return
  for(let i=-1;i<=1;i++)f.box(0,y+i*.212,.029,W-.196,.019,.018,0x4d5253,M.METAL,29)
  if(main){
   sign(f,-.021,y+.135,.055,3.589,.224,'MINI CAT TOWN',blue,'Sans',660,9,false,true)
   sign(f,.018,y-.129,.055,6.312,.188,'KITTEN LOUNGE   •   ADOPTION CENTER',blue,'Sans',610,6)
  }else for(let i=0;i<2;i++)
   sign(f,0,y+.119-i*.237,.052,i?1.31:.741,.184,i?'CAT TOWN':'MINI',blue,'Sans',640,4)
 }
 panel(q.sub(0,2.013),w,true)
 for(let s of [-1,1])panel(q.sub((w/2+.009)*s,.977,-s*pi/2),d,false)
 topLetters(q,l)
 if(!l)return
 for(let i=-3;i<=3;i++){
  const x=1.228*i
  q.box(x,2.851,1.541,.186,.074,.183,aluminum,M.METAL,47)
  q.box(x,2.807,1.555,.153,.029,.139,creamy,M.GLOW,47)
 }
 q.box(2.044,2.796,.519,.749,.114,.225,ivory,M.METAL,47)
 q.box(2.044,2.723,.519,.686,.038,.182,0xffefbd,M.GLOW,47)
}
function towns(){
 return pic('429 windows evening skyline',734,69,(p,w,h)=>{
  // A new paper-cut landscape of cats and little town houses.
  const cols=['#e97c65','#639b83','#3d6b7b','#ecc469','#53768b','#eea29d']
  p.fillStyle='#b9dcd5';p.fillRect(0,0,w,h)
  for(let i=0;i<22;i++){
   const x=2+i*34,H=17+i*13%28
   p.fillStyle=cols[i*7%6]
   if(i%4===2){
    p.fillRect(x+12,h-H,6,H)
    p.beginPath();p.moveTo(x,h-14);p.lineTo(x+15,5);p.lineTo(x+32,h-14);p.fill()
   }else if(i%3===1){
    p.beginPath();p.ellipse(x+15,h-18,16,14,0,0,TAU);p.fill()
    for(let s of [-1,1]){
     p.beginPath();p.moveTo(x+15+14*s,h-17);p.lineTo(x+15+15*s,h-41)
     p.lineTo(x+15+s*2,h-26);p.fill()
     p.fillStyle='#173442';p.fillRect(x+14+s*6,h-22,3,3)
     p.fillStyle=cols[i*7%6]
    }
   }else{
    p.fillRect(x,h-H,31,H)
    p.beginPath();p.moveTo(x-2,h-H);p.lineTo(x+17,h-H-19);p.lineTo(x+33,h-H);p.fill()
    p.fillStyle='#ffeecd';p.fillRect(x+12,h-15,9,15)
    if(H>25)p.fillRect(x+4,h-H+4,6,6)
   }
  }
 })
}
export function catDoors(q,l,g){
 swingPair(q.sub(catEntry,-entryDepth),l,g,entryWidth,2.325,aluminum)
 swingPair(q.sub(catEntry,-5.647),l,g,entryWidth,2.194,ivory)
}
export function theatreFace(q,l){
 surround(q,l)
 cinemaSign(q,l)
 const frame=(x,b,w,h,d,c=base)=>q.box(x,b+h*.5,-d*.5,w,h,d,c,M.STUCCO,63)
 frame(-4.187,-.094,1.263,3.036,.475)
 frame(-1.572,-.068,4.125,.546,.469,0xe9dfca)
 frame(.556,-.061,.437,2.992,1.528)
 frame(4.461,-.08,.717,2.952,1.539)
 frame(2.318,2.658,3.672,.241,1.532)
 frame(-1.653,2.712,4.31,.206,.493)
 q.box(2.417,.001,-.718,3.617,.022,1.637,0x975644,M.STONE,17)
 q.box(-1.585,.479,-.09,4.142,.076,.483,aluminum,M.METAL,31)
 if(!l){
  q.front(-1.602,1.594,-.201,4.233,2.239,0x546b69,M.GLASS)
  q.front(2.443,1.451,-1.158,3.312,2.867,0x4a6358,M.GLASS)
  return
 }
 glazing(q,-1.592,3.902,.496,2.706,1,aluminum,l,-.214,0,.057,.293)
 q.front(-1.592,.631,-.138,3.863,.212,ivory,M.SIGN,towns())
 for(let x of [-3.544,.359])q.box(x,1.609,-.109,.074,2.211,.143,aluminum,M.METAL,31)
 // The casing carries vertical 429 numerals and a short green return.
 for(let [i,d]of [...'429'].entries())sign(q,.56,2.183-i*.249,.018,.192,.208,d,black,'Sans',690,1)
 const s=q.sub(3.484,-1.262)
 s.box(0,1.364,-.073,1.388,2.633,.162,base,M.STUCCO,31)
 s.box(-.069,1.213,.039,.911,2.401,.089,green,M.PLANK,31)
 s.box(-.069,1.608,.099,.698,1.13,.038,0x537466,M.WINDOW,29)
 s.box(.263,.932,.129,.07,.07,.12,aluminum,M.CHROME,31)
 s.box(-.573,1.533,.094,.116,.531,.04,aluminum,M.METAL,29)
 s.front(-.069,1.145,.124,.566,.084,brighter,M.METAL)
 for(let i=0;i<2;i++)sign(s,.48,.743-i*.171,.026,.214,.107,i?'431':'427',black,'Sans',580,3)
 q.box(catEntry,2.496,-entryDepth,entryWidth+.194,.344,.239,base,M.STUCCO,63)
 q.box(.805,1.332,-entryDepth,.174,2.696,.274,base,M.STUCCO,31)
 catDoors(q,l)
}
