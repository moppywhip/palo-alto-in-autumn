// The tiny bench garden and screened valve at the corner are between
// the street and the garage's retaining wall.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {pair,border} from './eastHomeParts.js'
import {palmCluster} from './eastHomeEight.js'
import {gardenTree,tuft,bush} from './garden.js'

const h=pi/2,olive=0x767855,pea=0x475d34,stone=0xb8a485,red=0xb54f3b
const raw=0x594738,oak=0x917a5b,sage=0x99a78f,pool=0x376150,iron=0x3c4238
const bench=[[352.015,293.731,.029],[352.777,295.357,2.14],[351.301,319.624,h-.035]]
function seat(q,l){
 const paint=0x8d9b85
 for(let u of pair){
  q.box(u*.763,.51,.234,.069,.746,.076,paint,M.PLANK,31)
  q.beam([u*.761,.135,-.211],[u*.761,1.066,-.37],.071,.077,paint,M.PLANK)
  q.box(u*.757,.843,-.014,.118,.064,.682,sage,M.PLANK)
 }
 for(let j=0;j<6;j++)q.box(0,.561,.244-.096*j,1.559,.063,.087,sage,M.PLANK,31)
 for(let j=0;j<(l===2?17:9);j++){
  let x=1.426*(j/(l===2?16:8)-.5)
  q.beam([x,.603,-.233],[x,1.004,-.324],.048,.057,paint,M.PLANK)
 }
 q.box(0,1.047,-.345,1.614,.091,.073,sage,M.PLANK)
 q.box(0,.694,-.251,1.557,.067,.094,paint,M.PLANK)
}
function backflow(q,l){
 const green=0x325544
 q.box(0,.157,0,1.357,.129,.892,stone,M.AGGREGATE,31)
 for(let u of pair){
  q.pole(.372*u,0,.168,.56,.053,0x6b654c,M.METAL,.056,8)
  q.pole(.372*u,0,.558,.063,.082,0x8a7561,M.METAL,.089,8)
  q.pipe([.357*u,.641,0],[.211*u,.747,0],.052,0x666649,M.METAL,.054,6)
 }
 q.pipe([-.278,.761,0],[.273,.761,0],.063,red,M.METAL,.063,8)
 q.pole(0,0,.7,.113,.118,0x97734b,M.METAL,.11,7)
 for(let s of pair){
  const f=q.sub(0,.351*s,s===1?0:pi)
  f.box(0,.26,0,1.125,.095,.057,green,M.METAL,31)
  f.box(0,1.029,0,1.141,.079,.058,pool,M.METAL,31)
  for(let u of pair)f.box(u*.536,.641,0,.058,.873,.063,green,M.METAL,29)
  if(l){
   for(let j=0;j<19;j++)f.box(.053*(j-9),.639,.006,.013,.704,.014,green,M.METAL,13)
   for(let i=0;i<10;i++)f.box(0,.337+.069*i,-.009,1.05,.011,.016,green,M.METAL,13)
  }
  const end=q.sub(s*.538,0,-s*h)
  if(l)for(let j=0;j<12;j++)end.box(.053*(j-5.5),.627,0,.014,.771,.018,green,M.METAL,13)
  end.box(0,.254,0,.722,.072,.047,green,M.METAL)
 }
 q.box(0,1.086,0,1.168,.071,.788,pool,M.METAL)
 q.box(0,1.144,.095,.157,.051,.047,iron,M.METAL)
 if(l)q.box(.384,.758,.387,.194,.101,.023,0xd3c9a5,M.METAL,29)
}
function screen(f,l){
 // The stepped garden wall ends below the small lettering, revealing
 // the parking and the white framing behind the trees.
 for(let [z,Z,t]of [[295.102,300.659,1.716],[300.663,306.714,1.501],[306.718,307.637,1.271],[307.641,308.543,1.041],[308.547,309.41,.819],[309.414,310.269,.574]]){
  f.box(353.374,(t+.357)*.5,(z+Z)/2,.221,t-.357,Z-z,0xb59473,M.PEBBLE,31)
  f.box(353.376,t-.029,(z+Z)/2,.228,.071,Z-z,0xc4a484,M.AGGREGATE,31)
 }
 const rail=f.sub(353.301,316.364,h)
 for(let i=0;i<7;i++){
  rail.box((i-3)*1.996,.723,0,.079,.784,.078,raw,M.PLANK)
  if(l)rail.box((i-3)*1.996,1.114,0,.093,.047,.089,0x655343,M.METAL)
 }
 for(let y of [.618,.987])rail.box(0,y,.033,12.077,.066,.048,oak,M.PLANK)
 if(!l)return
 const R=rng(400512)
 for(let [x,z,a,w,d,y,c]of [
  [351.077,294.946,h+.04,2.072,.49,.362,olive],
  [351.693,296.889,h,1.843,.917,.399,0x6f7b37],
  [352.823,314.808,h,3.875,1.287,1.229,pea],
  [352.997,318.785,h,1.713,.88,.829,0x415438],
  [353.229,331.467,0,5.311,.674,.53,pea],
  [374.724,294.181,0,19.573,1.206,.639,pea],
  [388.866,317.714,h,6.093,1.187,1.325,olive]
 ])border(f.sub(x,z,a),l,w,d,y,c)
 for(let z of [301.53,305.124,311.845])tuft(f,352.257,.136,z,.891,.414,0x6c7950,R)
 for(let [x,z,y]of [[351.217,294.562,1.411],[352.628,296.847,1.063],[355.681,293.991,1.231]])palmCluster(f.sub(x,z),l,y,x+z,0x637443)
 gardenTree(f,352.102,311.586,4.669,1.713,0x6f8246,1128,l,0,true)
 for(let i=0;i<13;i++){
  const x=364.335+i*1.679
  bush(f,x,.141,293.724,.541,R.b(.549,1.178),R.pick([0x496344,0x686937,0x6e7643]),R,l)
 }
}
function greens(f,l){
 f.flat(352.232,.13,294.448,2.249,3.067,0xba9b73,M.GRAVEL)
 f.flat(352.146,.142,294.476,1.653,2.432,stone,M.AGGREGATE)
 for(let [x,z,a]of bench)seat(f.sub(x,z,a),l)
 backflow(f.sub(350.967,297.394,h),l)
 if(l){
  f.flat(349.231,.145,295.198,1.083,1.439,0x645f52,M.METAL)
  const q=f.sub(351.296,322.165,h)
  q.pole(0,0,.11,1.955,.033,iron,M.METAL,.032,7)
  q.box(0,1.774,.025,.418,.615,.034,0xece7d6,M.METAL)
  q.box(0,1.774,.041,.371,.541,.019,0xbbb1a0,M.METAL)
  sign(q,0,1.909,.057,.321,.118,'400',0x3e433b,'Sans',655,3)
  sign(q,0,1.777,.058,.326,.053,'FOREST AVE',0x3e433b,'Sans',688,2)
  q.front(0,1.593,.063,.249,.031,0x3e433b)
  f.pole(347.405,321.268,.142,.902,.049,0xdb5630,M.PLA,.042,9)
  f.pole(347.405,321.268,.706,.119,.05,0xefe8d5,M.PLA,.05,9)
 }
}
function obstacles(f,g){
 for(let [x,z,a]of bench)g.rect(f.sub(x,z,a),0,0,1.617,.587,.042)
 g.rect(f,350.968,297.394,.785,1.169,.028)
 for(let [x,z]of [[351.217,294.562],[352.628,296.847],[355.681,293.991],[352.102,311.586],[351.296,322.165]])g.disc(x,z,.143)
 g.disc(347.405,321.269,.052)
 g.rect(f,352.873,314.807,1.077,3.647,.065)
}
export function corner400(f,l,g){
 if(g){obstacles(f,g);return}
 screen(f,l)
 greens(f,l)
}
