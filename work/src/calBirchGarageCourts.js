// Side gardens enclose the garage on three streets. The Birch edge
// alternates concrete troughs and slatted bench seats under the stair.
import {M,tint,pi,rng,cos,sin} from './palette.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {metal,paper,dark} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {slab} from './calBirchGaragePlan.js'
const trim=0xb9ada0,brown=0xa86440,rail=0x494b45
const sage=[0x888537,0x8a8b40,0x677338,0x526337,0x616137,0x69783c,0x7b894d]
function grass(q,l,r,x){
 const p=q.sub(x,r.b(-.165,.187))
 const c=r.pick(sage)
 tuft(p,0,-.02,0,.842,r.b(.319,.593),c,r)
 if(l)tuft(p,.128,-.017,.151,.596,r.b(.328,.523),r.pick(sage),r)
 if(l===2){
  for(let j=0;j<5;j++){
   const a=j*2.399,d=r.b(.089,.359),h=r.b(.227,.434)
   const u=p.sub(0,0,a)
   u.b.quad(u.p(-.012,-.006,0),u.p(.012,.008,0),u.p(.009,h,d),u.p(-.007,h,d),tint(c,1.21),M.MATTE)
  }
 }
}
function trough(q,l,g,w,d,h,low=false){
 if(g){g.rect(q,0,0,w,d,.027);return}
 const r=rng(w*371)
 const n=Math.ceil(w/3.343)
 q.box(0,h/2-.007,0,w,h+.014,d,trim,M.CONCRETE,15)
 for(let s of [-1,1]){
  q.box(0,h-.034,s*(d*.5-.047),w,.071,.093,0xc9beac,M.STONE,19)
  q.box(s*(w*.5-.04),h-.034,0,.092,.071,d-.19,0xc9beac,M.STONE,28)
 }
 q.flat(0,h-.048,0,w-.106,d-.116,0x604938,M.SOIL)
 if(l)for(let i=1;i<n;i++)q.front((i/n-.5)*w,h/2,d/2+.005,.012,h-.061,0x8a8178,M.CONCRETE)
 const p=q.sub(0,0,0,h-.028)
 if(low){
  for(let x=-w/2+.234;x<w/2-.12;x+=.409)grass(p,l,r,x)
 }else{
  for(let x=-w/2+.486;x<w/2-.139;x+=.953){
   bush(p,x,.002,-.021,.589,r.b(.661,1.029),r.pick(sage.slice(2)),r,l)
   if(l)grass(p,l,r,x)
  }
  if(l)for(let x=-w/2+.641;x<w/2-.221;x+=1.745)flax(p,l,r,x,.138,r.b(.652,1.028),x<0)
 }
}
function bench(q,l,g,w){
 if(g){
  g.rect(q,0,-.107,w,.782,.021)
  seatRow(g,q,'Birch Street',Math.floor((w-.49)/.982),.982,.467)
  return
 }
 q.box(0,.184,-.091,w-.082,.375,.754,trim,M.CONCRETE,31)
 q.box(0,.594,-.343,w,.542,.076,0x684331,M.PLANK,47)
 for(let j=0;j<5;j++){
  q.box(0,.421,.22-j*.104,w,.093,.091,tint(brown,j%2?.964:1.073),M.PLANK,31)
  q.box(0,.495+j*.109,-.297,w+.013,.096,.078,tint(brown,j%2?1.08:.992),M.PLANK,61)
 }
 const n=5
 for(let i=0;i<n;i++){
  const x=(i-2)*1.964
  q.box(x,.601,.141,.043,.301,.047,rail,M.METAL,15)
  q.box(x,.745,-.048,.058,.048,.447,rail,M.METAL,63)
  if(l)for(let j=0;j<5;j++)q.disk(x,.5+j*.109,-.255,.009,.009,metal,M.METAL,6)
 }
}
const concreteBoxes=[[10.883,91.273,2.147,1.432,1.767],[12.915,91.332,1.711,1.456,1.319]]
function utilities(f,l,g){
 for(let [x,z,w,d,h]of concreteBoxes){
  const p=f.sub(x,z,pi/2)
  if(g){g.rect(p,0,0,w,d,.048);continue}
  p.box(0,.041,0,w+.146,.094,d+.164,trim,M.CONCRETE,31)
  p.box(0,h/2+.047,0,w,h,d,0x637454,M.METAL,31)
  p.box(0,h+.061,0,w+.071,.055,d+.062,0x54654d,M.METAL,31)
  p.front(0,h*.5+.044,d*.5+.008,.019,h-.032,dark,M.METAL)
  if(l)for(let s of [-1,1]){
   p.box(s*.083,h*.471,d/2+.019,.04,.243,.052,dark,M.METAL,61)
   for(let j=0;j<7;j++)p.front(s*w*.254,.241+j*.033,d*.5+.004,w*.319,.017,rail,M.MATTE)
  }
 }
 for(let [x,z,a]of [[6.66,66.777,pi/2],[6.67,85.264,pi/2],[21.138,97.851,0],[50.814,98.471,0],
  [65.311,98.127,0],[104.611,63.83,-pi/2],[104.852,82.413,-pi/2]]){
  const q=f.sub(x,z,a)
  if(g){g.post(q,0,0,.096);continue}
  q.pole(0,0,-.02,.427,.121,rail,M.METAL,.103,7,false)
  q.pole(0,0,.384,4.109,.072,rail,M.METAL,.055,8,false)
  for(let t of [-1,1])q.beam([.036*t,4.122,0],[.286*t,4.489,0],.042,.038,rail,M.METAL)
  q.pole(0,0,4.454,.059,.279,0xffe8bd,M.GLOW,.349,10)
  q.pole(0,0,4.509,.093,.374,rail,M.METAL,.403,10)
  q.pole(0,0,4.598,.081,.413,rail,M.METAL,.137,10)
 }
}
function gateway(f,l,g){
 const q=f.sub(9.563,63.517,pi/2)
 if(g){g.post(q,0,0,.103);return}
 q.pole(0,0,-.015,2.833,.074,0xbc4c35,M.METAL,.074,8)
 q.box(-.715,2.753,0,1.731,.422,.114,0x3e5856,M.METAL)
 sign(q,-.714,2.754,.059,1.439,.296,'PARKING',paper,'Sans',675,1)
 for(let s of [-1,1])q.box(s*.083,1.031,.016,.146,.121,.137,0x974636,M.METAL,31)
}
const soil=0x614a36
function wells(f,l){
 const xs=[15.73,23.29,27.47,31.44,38.69,44.23,53.53,61.87,69.53,76.43]
 const zs=[98.49,98.27,97.94,98.29,98.28,97.95,98.34,98.39,98.43,98.52]
 const trees=xs.map((x,i)=>[x,zs[i],1.021]).concat([[6.64,63.44,.935],[6.69,71.18,.942],
  [6.61,79.13,.911],[6.65,87.08,.974],[104.83,67.07,.823],[104.92,78.91,.791],[104.88,90.14,.803]])
 for(let [x,z,w]of trees){
  const q=f.sub(x,z),r=rng(x*100)
  q.flat(0,.004,0,w+.04,w+.04,0x84786a,M.CONCRETE)
  q.flat(0,.007,0,w,w,soil,M.SOIL)
  if(l<2)continue
  for(let j=0;j<14;j++){
   const a=j*2.399,radius=r.b(.163,w*.439)
   q.sub(cos(a)*radius,sin(a)*radius,a).flat(0,.011+j*.0005,0,.086,.036,r.pick([0x866448,0x5e4933,0xb07737]),M.MATTE)
  }
 }
}
export function shermanCourts(q,l,g){
 const f=q.sub(0,0,0,slab)
 trough(f.sub(48.126,96.747),l,g,66.362,.883,.794,true)
 trough(f.sub(8.661,79.905,pi/2),l,g,18.449,.886,.867)
 trough(f.sub(8.653,67.168,pi/2),l,g,6.498,.899,.832)
 for(let [z,w]of [[65.549,9.013],[83.709,8.941]])bench(f.sub(102.971,z,-pi/2),l,g,w)
 for(let [z,w]of [[74.509,8.821],[91.569,6.629]])trough(f.sub(102.793,z,-pi/2),l,g,w,.879,.754)
 trough(f.sub(98.611,96.739),l,g,6.738,1.026,.818)
 utilities(f,l,g)
 gateway(f,l,g)
 if(!g)wells(f,l)
}
