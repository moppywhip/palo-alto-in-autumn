// Forest Plaza. The street walls, ground-floor arcades and residential
// stories each have distinct footprints. Coordinates here are in meters.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


const clay=0xa76443,sand=0xdbc9ad,stucco=0xe5dbc6,slate=0x494239,trim=0x645e51
const cut=0x343739,gray=0x949896,light=0xdfd4bd,bronzeGray=0x766859,gravel=0x968c78
const block=64480,emerson=64481,clinic=64482
function streetLine(r){
 // Correct a strip of survey coverage extending into parked cars on High.
 if(r[0]===clinic)return [
  -51.46,255.44,-53.81,252.2,-67.73,248.25,-70.13,245.53,
  -74.635,249.072,-76.218,252.42,-76.178,260.128,-74.623,261.173,
  -74.664,267.133,-71.394,270.729,-68.732,270.58,-66.553,270.341,
  -60.086,270.488,-58.838,271.112,-50.691,271.083,-51.023,268.44,
  -52.281,267.3,-51.43,264.27,-52.27,261.62
 ]
 const p=r[4].slice()
 if(r[0]===block){
  p.splice(2,8,-65.68,214.532,-75.178,214.666,-75.227,238.941,-66.181,239.163)
 }else if(r[0]===emerson){
  p.splice(0,2,-11.764,245.84)
  p.splice(4,4,-38.563,260.711,-38.719,268.766)
  p.splice(10,2,-34.77,271.86)
  p.splice(12,6,-23.782,271.916,-23.69,269.855,-18.944,269.851)
  p.splice(22,8,-11.837,264.258,-11.804,262.661,-11.779,257.047,-11.758,251.366)
 }
 return p
}
function stories(r){
 let id=r[0],p=streetLine(r)
 if(id===block){
  p.splice(2,8,-65.68,216.791,-70.374,216.889,-70.391,238.94,-66.18,239.32)
 }else if(id===clinic){
  p.splice(10,14,-76.156,251.989,-76.222,260.301,-75.984,261.285,
    -75.972,267.969,-72.583,271.981,-68.408,272.103,-66.786,269.335)
 }else if(id===emerson){
  p.splice(0,2,-14.4,245.281)
  p.splice(22,8,-10.363,264.55,-12.18,262.66,-12.371,257.09,-13.193,252.63)
 }
 return p
}
export function plazaFoot(g,r){
 if(![block,clinic,emerson].includes(r[0]))return false
 g.poly(streetLine(r),.128)
 return true
}
function edges(b,p,fn){
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i)
  fn(new Frame(b,e.cx,e.cz,e.a),e.w,i)
 }
}
function plates(b,id,p,l){
 b.poly([p],3.177,0xa09179,M.ROOF)
 edges(b,p,(t,w,i)=>{
  t.box(0,1.647,-.079,w+.062,3.29,.154,stucco,M.STUCCO)
  if(w>2.056)t.box(0,.271,.015,w,.238,.079,0xb6a78f,M.STONE)
  if(id===block&&[2,3].includes(i)||id===emerson&&[1,2,3,5,7,8,12,13,14].includes(i)||id===clinic&&[5,7,8,9,10,11,13].includes(i))return
  if(w<2.91)return
  if(id===clinic&&(i===1||i===18)||id===block&&(i===5||i===11)){
   const num=id===clinic?(i===1?'155':'165'):i===5?'685':'677'
   officeDoor(t,-w*.31,.047,1.213,num,l)
   if(w>=6.052)grating(t,w*.139,w*.472,.917,2.538,round(w/3.6),cut,23,l,.037,4)
  }else{
   let n=max(1,round(w/4.726))
   for(let k=0;k<n;k++)pane(t,w*((k+.5)/n-.5),min(w/n-.873,2.348),1.186,2.562,2,trim,23,l,.036,0,.047,0x97a097)
  }
 })
}
function officeDoor(t,x,z,w,num,l,ink=paper){
 door(t,x,z,w,2.588,cut,l)
 sign(t,x,2.331,z+.117,.53,.148,num,ink,'Sans',502,4)
 if(l){
  t.flat(x,.182,z+.484,w+.266,.781,0x49433c,M.FABRIC)
  t.box(x+w*.653,1.317,z+.077,.083,.129,.117,trim,M.METAL)
 }
}
function flues(t,h){
 t.box(0,h-.034,0,1.566,.784,1.061,sand,M.STUCCO)
 for(let j=-1;j<=1;j++){
  t.pole(j*.385,0,h+.283,1.526,.122,0x544a44,M.METAL,.121,9)
  t.pole(j*.385,0,h+1.808,.177,.167,slate,M.METAL,.177,9)
  t.pole(j*.385,0,h+1.98,.113,.136,cut,M.METAL,.116,9)
 }
}
function lowEaves(q,w,d,n,l,nav){
 for(let j=0;j<=n;j++){
  const x=(j/n-.5)*(w-.243)
  if(nav){nav.post(q,x,d-.234,.128);continue}
  q.box(x,1.58,d-.234,.163,2.896,.193,gray,M.METAL)
  q.box(x,2.775,d-.234,.229,.146,.223,0x918e83,M.METAL)
  if(l){
   q.box(x,.233,d-.234,.212,.163,.242,0x806e5b,M.METAL)
   if(j<n)q.box(x+w*.5/n,2.676,d*.462,.081,.088,d*.711,0xa99e8b,M.PLANK)
  }
 }
 if(nav)return
 q.flat(0,.166,d*.471,w+.124,d+.269,0xbd9f87,M.BRICKWALK)
 q.box(0,2.827,d/2,w,.082,d,light,M.PLANK)
 q.box(0,2.746,d-.22,w,.138,.252,gray,M.METAL)
 tiles(q,0,2.967,-.074,w+.168,d+.142,.971,clay,l)
 q.box(0,2.89,d+.069,w+.216,.175,.124,gray,M.METAL)
 if(l){
  for(let j=0;j<w/.623;j++)q.beam([j*.622-w*.495,2.873,d],[j*.622-w*.495,3.798,.042],.087,.083,0x8e6552,M.PLANK)
  for(let k=0;k<max(1,round(w/8.833));k++){
   const x=w*((k+.5)/max(1,round(w/8.833))-.5)
   const p=(u,v)=>q.p(x+u,3.596-v*.327,v+d*.438)
   q.b.quad(p(-.742,0),p(.742,0),p(.742,.62),p(-.742,.62),0x9bafb0,M.GLASS)
   q.box(x,3.379,d*.438+.61,1.626,.139,.129,gray,M.METAL)
   q.box(x,3.577,d*.438,1.626,.122,.115,gray,M.METAL)
   for(let s of [-1,1])q.beam([x+s*.757,3.617,d*.438],[x+s*.757,3.422,d*.438+.615],.105,.109,gray,M.METAL)
  }
 }
}
// Recessed loggias have timber rail fronts, narrow black pilasters
// and a third, offset pane on wide bays.
function rooms(q,w,design,h,n,l,R){
 const rise=(h-3.271)/n,depth=.593
 const total=design.reduce((a,d)=>a+d[0],0)
 let cursor=-w/2
 for(let [span,opening,style]of design){
  let d=span*w/total,t=q.sub(cursor+.5*d,0),ww=min(d-.266,opening),post=(d-ww)/2
  cursor+=d
  if(opening<.43){t.box(0,(h+3.202)/2,-.36,d+.016,h-3.201,.721,stucco,M.STUCCO);continue}
  t.box(0,(h+3.189)/2,-.781,d+.011,h-3.18,.154,0x7c6c58,M.STUCCO)
  for(let k=0;k<n;k++){
   let y=3.266+k*rise,railed=style===1||style===2&&k>0
   let b=y+(railed?.458:.819),top=y+rise-.378,thick=railed?depth:.207
   t.box(0,(b+y)*.5,-.354,d+.023,b-y+.046,.708,stucco,M.STUCCO)
   t.box(0,top+(y+rise-top)*.5,-.363,d+.033,y+rise-top+.032,.726,stucco,M.STUCCO)
   for(let s of [-1,1])t.box(s*(d-post)*.5,(b+top)*.5,-.355,post+.016,top-b+.037,.709,stucco,M.STUCCO)
   let tone=R.pick([0x838683,0x98a6a3,0x97958b,0xa49c8e,0x89968e])
   pane(t,0,ww,b,top,ww>2.71?3:ww>1.183?2:1,cut,23,l,-thick,0,.052,tone)
   if(railed){
    t.box(0,b+.368,.008,ww+.043,.757,.094,0x584d43,M.PLANK)
    t.box(0,b+.763,.031,ww+.082,.062,.126,slate,M.METAL)
    if(l)for(let i=0;i<5;i++)t.front(0,b+i*.151+.023,.059,ww+.042,.017,0x312f2a,M.METAL)
    if(l>1&&R()>.691){
     let x=ww*.313
     t.pole(x,-.207,b+.048,.643,.111,0xa2614b,M.STONE,.181,7)
     bush(t,x,b+.632,-.229,.177,.259,0x697540,R,1)
    }
   }else if(l)t.box(0,b,-.065,ww+.138,.071,.389,sand,M.STONE)
   if(l===2&&R()>.708)t.front(-ww*.149,top-.173,-thick+.018,ww*.47,.321,0xbcafa0,M.BLINDS)
  }
 }
}
function cornerRoof(q,w,h,l){
 q.box(0,h-.052,.287,w+.157,.117,.799,light,M.PLANK)
 q.box(0,h+.017,.629,w+.185,.151,.135,0x534d48,M.METAL)
 tiles(q,0,h+.128,-.351,w+.267,1.131,.361,clay,l===2?1:0)
 if(l)for(let j=0;j<ceil(w/.814);j++)q.box(w*((j+.5)/ceil(w/.814)-.5),h-.171,.339,.088,.138,.649,trim,M.PLANK,29)
}

function upper(b,r,l){
 const id=r[0],p=stories(r),R=rng(id)
 let start=7,last=id===clinic?11:10
 const low=id===block?13.788:12.662,h=id===block?15.752:15.484
 b.poly([p],low-.174,gravel,M.GRAVEL)
 b.poly([p],3.172,light,M.STUCCO)
 if(id!==block){
  let tier=p.slice(2*start,2*(last+2))
  b.poly([tier],h-.206,gravel,M.GRAVEL)
  const t=segment(b,tier.at(-2),tier.at(-1),tier[0],tier[1])
  t.box(0,(low+h)/2,0,t.len,h-low+.595,.194,stucco,M.STUCCO)
  for(let x of [0,-2]){
   const f=new Frame(b,tier.at(x),tier.at(x+1))
   f.box(0,low+.498,0,.228,h-low+2.014,.251,stucco,M.STUCCO)
  }
 }
 edges(b,p,(t,w,i)=>{
  let tower=id!==block&&i>=start&&i<=last,count=tower?4:3,top=tower?h:low
  let design
  if(id===block&&i===2)design=[[1.362,.728,0],[3.434,2.244,1],[4.069,2.796,1],[2.292,.771,0],[4.154,3.214,1],[4.271,3.174,1],[2.581,.411,0]]
  else if(id===clinic&&i===5)design=[[3.617,2.331,1],[1.811,1.017,1],[3.219,2.018,1]]
  else if(id===clinic&&i===13)design=[[3.644,2.116,2],[2.124,1.066,1],[3.144,2.313,1]]
  else if(id===emerson&&i===5)design=[[4.232,2.269,1],[2.197,1.135,1],[3.192,2.103,1],[.672,0,0]]
  else if(id===emerson&&[12,13,14].includes(i))design=i===13?[[1.223,.71,1],[3.218,2.19,1]]:[[1.06,0,0],[3,1.862,1],[1.362,.459,0]]
  else if(tower)design=w>5.528?[[3.121,2.381,1],[2.639,1.691,i%2?2:1]]:w>3?[[1.242,.419,0],[3.998,3.353,1]]:[[w,w>1.611?.767:0,0]]
  else if(w<2.743)design=[[w,w>1.901?.617:0,0]]
  else design=Array.from({length:max(1,round(w/3.962))},(_,j)=>[1,(i+j)%5===3?1.131:2.141,(i+j)%3===1?1:0])
  rooms(t,w,design,top,count,l,R)
  if(id===block&&i===2){
   let p=t.sub(3.638,.006),a=[-3.951,13.753,.127],v=[0,15.913,.127],c=[3.928,13.753,.127]
   p.b.tri(p.p(...a),p.p(...c),p.p(...v),stucco,M.STUCCO)
   p.b.quad(p.p(-3.866,13.746,.807),p.p(-3.866,13.746,-6.141),p.p(0,15.994,-6.144),p.p(0,15.994,.809),clay,M.TILE)
   p.b.quad(p.p(0,15.994,.809),p.p(0,15.994,-6.144),p.p(3.866,13.746,-6.141),p.p(3.866,13.746,.807),clay,M.TILE)
   for(let d of [-1,1]){
    const x=d*4
    p.beam([0,15.914,.238],[x,13.706,.238],.224,1.131,light,M.PLANK)
    p.beam([0,16.002,.798],[x,13.824,.798],.151,.154,cut,M.METAL)
   }
   cornerRoof(t.sub(-5.693,0),10.856,low,l)
   cornerRoof(t.sub(9.214,0),3.501,low,l)
  }else cornerRoof(t,w,top,l)
  if(l&&w>4.684)t.pole(w*.493,.052,.143,top-.226,.054,0xa99886,M.METAL,.052,7)
 })
 if(id===block){
  const roof=new Frame(b,-70.354,227.941,pi/2)
  tiles(roof,0,13.889,-7.746,22.135,8.217,2.583,clay,0)
  tiles(roof.sub(0,-16.578,pi),0,13.701,-8.968,22.113,9.096,2.761,clay,0)
  for(let d of [-1,1]){
   const p=roof.sub(d*11.056,0)
   p.b.tri(p.p(0,13.673,.419),p.p(0,13.675,-16.698),p.p(0,16.466,-7.62),stucco,M.STUCCO)
   p.box(d*.034,13.584,-7.823,.497,.286,16.741,light,M.STUCCO)
  }
  flues(new Frame(b,-59.319,216.987),14.867)
 }else if(id===clinic){
  flues(new Frame(b,-74.901,254.379,pi/2),low)
  flues(new Frame(b,-55.133,269.163),low)
 }else{
  flues(new Frame(b,-14.143,252.017,pi/2),low)
  flues(new Frame(b,-31.663,270.81),low)
 }
}
function ironBench(q,l){
 if(!l)return
 for(let k=-2;k<=2;k++)q.box(0,.621,.101*k,1.421,.065,.077,slate,M.PLANK)
 for(let d of [-1,1]){
  q.box(d*.456,.559,0,.072,.045,.561,cut,M.METAL)
  for(let r of [-1,1])q.beam([d*.528,.165,r*.229],[d*.473,.566,r*.144],.047,.071,cut,M.METAL)
 }
}
function plaque(q,x,y,z,w,text){
 q.box(x,y,z,w,.287,.067,0x93866c,M.METAL)
 q.box(x,y,z+.047,w-.042,.246,.037,paper,M.METAL)
 sign(q,x,y,z+.072,w-.144,.177,text,cut,'Serif',537,2)
}
function blockOffice(b,l,g){
 const f=new Frame(b,-75.21,226.798,pi/2)
 const w=24.223,d=2.47,n=6
 const v=new Frame(b,-70.981,239.032)
 const m=segment(b,-76.988,239.706,-66.278,244.111)
 const entry=m.sub(0,.326)
 if(g){
  lowEaves(f,w,d,n,l,g)
  for(let j=0;j<=3;j++)g.rect(entry,m.len*(j/3-.5),0,.461,.562)
  g.rect(v,1.369,.548,1.477,.533)
  g.rect(v,-.123,.754,.137,1.241)
  g.rect(v,-2.337,.787,.053,1.087)
  return
 }
 lowEaves(f,w,d,n,l)
 for(let [x,W,N]of [[-6.772,4.727,3],[-1.271,4.918,3],[4.425,5.537,3],[9.886,3.993,2]]){
  f.box(x,1.776,.022,W+.179,1.592,.116,light,M.STONE)
  pane(f,x,W,1.067,2.468,N,cut,23,l,.113,0,.042,0xa2a29b)
  f.box(x,1.042,.113,W+.151,.062,.293,sand,M.STONE)
 }
 officeDoor(f,-10.46,.099,1.456,'645',l)
 sign(f,8.644,1.731,.189,1.452,.536,'TAX',0xd4d5ca,'Serif',744,6)
 // Stucco screen on the diagonal end of the arcade. The blade faces
 // the pedestrian walking up the side of 655, below the gallery.
 let q=entry
 q.box(0,3.458,0,m.len+.534,1.242,.543,stucco,M.STUCCO)
 q.box(0,3.726,.299,m.len+.582,.036,.071,0xbab096,M.STONE)
 b.poly([[-77.443,238.66,-77.45,240.255,-66.061,244.777,-65.442,238.174]],2.866,light,M.PLANK)
 q.box(0,2.938,-.104,m.len+.373,.204,.643,light,M.STONE)
 for(let k=0;k<=3;k++)q.box(m.len*(k/3-.5),1.471,0,.514,2.969,.563,stucco,M.STUCCO)
 q.flat(0,.161,-1.875,m.len+1.297,4.309,0xbfb8a5,M.CONCRETE)
 v.box(.256,2.919,.572,5.164,.237,1.253,stucco,M.STUCCO)
 v.box(-.123,1.514,.754,.129,2.761,1.241,stucco,M.STUCCO)
 for(let x of [-3.102,.598,1.791])grating(v,x,1.011,.963,2.591,3,cut,23,l,.188,5,.036,0x808683)
 door(v,-1.585,.181,1.137,2.631,cut,l)
 pane(v,-.613,.53,.772,2.571,1,cut,23,l,.196)
 const label=pic('block-advisors-655',266,78,(c,w,h)=>{
  c.fillStyle='#1a3445';c.fillRect(0,0,w,h)
  textFit(c,'BLOCK',164,18,68,16,'Sans',708,'#b5d562',2)
  textFit(c,'Advisors',102,44,187,48,'Sans',640,'#fff',1)
  c.fillStyle='#94bd3c';c.fillRect(209,19,34,34)
 })
 let plate=new Frame(b,-76.422,238.707)
 plate.box(0,2.561,0,1.684,.493,.102,0x223c46,M.METAL)
 for(let s of [-1,1]){
  plate.box(s*.618,2.846,0,.018,.158,.022,iron,M.METAL)
  sign(plate.sub(0,s*.056,s>0?0:pi),0,2.56,0,1.656,.478,label)
 }
 sign(v,-1.594,1.863,.292,.761,.204,label)
 sign(v,-1.595,2.361,.294,.426,.137,'655',paper)
 if(l){
  v.front(-1.577,1.546,.298,.254,.331,0xcec8b1,M.MATTE)
  for(let k=0;k<7;k++)v.front(-1.573,1.621-k*.03,.302,.175,.008,0x676663,M.METAL)
  v.flat(-1.601,.187,.65,1.583,.847,0x474038,M.FABRIC)
  for(let x of [-1.972,-1.103])v.pole(x,.78,2.773,.039,.089,0xffdfaa,M.GLOW)
 }
 // The iron handrail is narrow enough that both ends of the arcade remain open.
 const a=v.sub(-2.337,.787)
 for(let z of [-.52,.52])a.pole(0,z,.162,.977,.021,cut,M.METAL)
 a.pipe([0,1.141,-.53],[0,1.141,.53],.022,cut,M.METAL)
 ironBench(v.sub(1.169,.583),l)
 door(v,3.464,.159,1.011,2.516,cut,l)
 plaque(v,3.472,2.671,.152,.533,'675')
 if(l){
  v.disk(3.478,1.729,.271,.091,.073,0xc8ab37,M.METAL)
  v.front(3.24,1.52,.272,.121,.134,0x175683,M.METAL)
 }
}

function archScreen(q,n,l,g,plate=false){
 const d=q.len/n,W=.472,h=5.962,base=2.837,r=.5*(d-W),D=.383
 if(g){
  for(let k=0;k<=n;k++)g.rect(q,(k/n-.5)*q.len,0,W,D)
  return
 }
 for(let k=0;k<=n;k++)q.box((k/n-.5)*q.len,base*.52,0,W,base*1.045,D,stucco,M.STUCCO)
 for(let j=0;j<n;j++){
  let x=d*(j-(n-1)*.5),m=l?19:9
  const point=(i,z,y)=>q.p(x+r*cos(i*pi/m),y||base+r*sin(i*pi/m),z)
  for(let i=0;i<m;i++){
   for(let s of [-1,1])q.b.quad(point(i,s*D/2),point(i,s*D/2,h),point(i+1,s*D/2,h),point(i+1,s*D/2),stucco,M.STUCCO)
   q.b.quad(point(i,D/2),point(i+1,D/2),point(i+1,-D/2),point(i,-D/2),sand,M.STUCCO)
  }
 }
 q.box(0,h-.142,0,q.len+W+.037,.341,D+.011,stucco,M.STUCCO)
 for(let k=0;k<=n;k++)q.box((k/n-.5)*q.len,(h+base)/2,0,W,h-base+.032,D+.026,stucco,M.STUCCO)
 q.box(0,h+.022,0,q.len+W+.137,.097,D+.141,light,M.STONE)
 if(plate){
  q.box(q.len/2,1.558,.214,.47,.553,.067,slate,M.METAL)
  if(l)for(let j=0;j<6;j++)q.front(q.len/2,1.707-.061*j,.251,j%2?.32:.238,.013,gold,M.METAL)
 }
}
function innerCourt(b,l,g){
 archScreen(segment(b,-47.685,271.016,-42.304,271.018),1,l,g,true)
 archScreen(segment(b,-47.682,260.543,-47.684,271.016),2,l,g)
 archScreen(segment(b,-42.301,271.009,-42.322,260.697),2,l,g)
 archScreen(segment(b,-42.322,260.697,-31.061,248.792),3,l,g)
 const p=segment(b,-26.081,246.697,-39.072,260.829)
 if(g){
  g.rect(p,4.374,1.386,3.988,.643)
  g.wall(-47.38,258.991,-47.46,253.037,.172)
  return
 }
 b.poly([[-49.101,273.525,-49.284,256.869,-45.062,246.02,-31.211,244.644,-25.761,247.202,-38.471,260.505,-38.767,273.523]],.159,0xb59983,M.BRICKWALK)
 p.box(0,3.127,1.617,p.len-.121,.21,3.379,stucco,M.STUCCO)
 for(let j=0;j<4;j++){
  p.box((.5-j/3)*(p.len-.663),2.96,1.573,.119,.215,3.47,0x856750,M.PLANK)
  if(l)p.pole((.5-j/3)*(p.len-.663),1.613,2.801,.073,.099,0xffddb0,M.GLOW)
 }
 if(l){
  for(let j=0;j<16;j++)p.box((j/15-.5)*(p.len-.772),3.281,1.621,.069,.111,3.377,gray,M.METAL)
 }
 p.box(4.374,.417,1.386,3.988,.527,.741,stucco,M.STUCCO)
 p.flat(4.374,.691,1.386,3.856,.549,0x63462c,M.SOIL)
 const R=rng(175)
 if(l)for(let j=-3;j<=3;j++)bush(p,4.374+j*.511,.712,1.373,.477,.486,0x6c733f,R,l)
 const a=new Frame(b,-47.419,256.035,pi/2)
 a.box(0,.693,0,5.993,1.183,.281,stucco,M.STUCCO)
 a.box(0,1.273,0,6.062,.091,.338,sand,M.STONE)
 if(l)for(let k=0;k<3;k++)pots(p,k*3.933-6.412,.534,R,l,k===1?.846:1.121,0xbc612f)
}
const highSun=b=>new Frame(b,-74.682,264.924,pi/2)
const eastSun=b=>new Frame(b,-58.949,271.063)
const alleySun=b=>new Frame(b,-11.753,253.432,-pi/2)
const shortSun=b=>new Frame(b,-19.992,270.593)
function recessed(q,x,w,b,t,l,privacy=true){
 q.box(x,(b+t)/2,.031,w+.146,t-b+.139,.129,0xc5b69d,M.STONE)
 pane(q,x,w,b,t,Math.max(1,round(w/1.579)),cut,23,l,.116,0,.047,0x9ba29d)
 if(privacy){
  q.front(x,(b+t)*.5-.064,.143,w-.077,t-b-.192,0x819292,M.BLINDS)
  if(l)q.box(x,t-.144,.162,w-.088,.049,.037,0xbfbbb2,M.METAL)
 }
}
function patioShrub(q,l,x,z){
 const a=q.sub(x,z)
 a.pole(0,0,.154,.428,.241,paper,M.STUCCO,.302,12)
 a.pole(0,0,.568,.036,.315,paper,M.STUCCO,.321,12)
 if(l)bush(a,0,.525,0,.412,.679,0x66723a,rng(x*13+z*131),l,0xb77657)
}
function clinicForecourt(b,r,l,g){
 archScreen(segment(b,-53.64,250.384,-67.77,246.789),3,l,g,true)
 const high=highSun(b),east=eastSun(b)
 lowEaves(high,7.349,2.093,2,l,g)
 lowEaves(east,16.399,2.363,5,l,g)
 if(!g){
  const flora=rng(153)
  // Flax and manzanita at the lip of the curb beds south of the eaves.
  for(let [x,z,w] of [[-66.397,276.307,2.328],[-61.163,276.228,3.579],[-57.706,276.112,2.767]]){
   const bed=new Frame(b,x,z)
   bed.flat(0,.158,0,w,.834,0x73573e,M.SOIL)
   bed.box(0,.184,-.439,w+.021,.072,.092,sand,M.CONCRETE)
   if(l)for(let j=-1;j<=1;j++){
    const d=bed.sub(.273*j*w,flora.b(-.117,.123))
    if(j===1){
     for(let i=0;i<19;i++){
      let a=i*2.388,u=cos(a),v=sin(a),radius=flora.b(.121,.498),y=flora.b(.537,.994)-radius*.277
      d.b.tri(d.p(.083*u-.053*v,.193,.083*v+.053*u),d.p(.083*u+.062*v,.193,.083*v-.062*u),d.p(radius*u,y,radius*v),0x665448,M.SHRUB)
     }
    }else bush(d,0,.171,0,w*.146,.431,0x758046,flora,l)
   }
  }
 }
 const at=streetLine(r),e=edge(at,8),corner=new Frame(b,e.cx,e.cz,e.a)
 if(g){
  for(let d of [-1,1]){
   g.rect(corner,d*2.391,1.548,.592,.633)
   g.post(corner,d*2.337,2.158,.272)
  }
  g.rect(corner,1.609,.543,1.415,.511)
  return
 }
 edges(b,at,(q,w,i)=>{
  if(i===5){
   grating(q,-2.179,1.652,1.219,2.648,4,cut,23,l,.062,5)
   pane(q,.143,2.139,.957,2.579,2,trim,23,l,.081)
   officeDoor(q,2.632,.095,1.236,'695',l)
  }else if(i===7){
   recessed(q,-1.383,1.654,1,2.587,l)
   recessed(q,1.033,1.873,1,2.587,l)
  }else if(i===8){
   q.flat(0,.161,1.215,w+1.157,2.771,0xb99f84,M.BRICKWALK)
   q.box(0,3.021,.893,w+.469,.401,2.065,stucco,M.STUCCO)
   for(let d of [-1,1]){
    q.box(d*2.391,1.601,1.558,.591,3.196,.626,stucco,M.STUCCO)
    patioShrub(q,l,d*2.337,2.158)
   }
   recessed(q,-1.556,.821,.721,2.647,l)
   officeDoor(q,-.184,.117,1.246,'151',l)
   ironBench(q.sub(1.611,.543),l)
   let shingle=q.sub(-.313,1.372)
   shingle.box(0,2.504,0,1.924,.425,.074,0x263744,M.METAL)
   for(let d of [-1,1])shingle.pole(d*.698,0,2.675,.231,.016,slate,M.METAL)
   sign(shingle,-.023,2.537,.043,1.471,.166,'HouseMD',paper,'Serif',517,3)
   sign(shingle,-.017,2.392,.043,1.265,.082,'P L A S T I C S',paper,'Sans',492,2)
  }else if(i===9||i===10)recessed(q,0,w-.842,1.077,2.557,l)
  else if(i===11){
   recessed(q,-1.623,2.229,.937,2.625,l)
   recessed(q,1.402,2.714,.877,2.611,l)
  }else if(i===13){
   recessed(q,-2.311,2.773,.901,2.672,l)
   recessed(q,.079,1.422,1.001,2.586,l)
   door(q,2.452,.103,1.353,2.646,cut,l)
   plaque(q,1.273,1.718,.129,.551,'153')
   let p=q.sub(2.469,1.698)
   for(let d of [-1,1])p.pole(d*.458,0,2.711,.127,.013,slate,M.METAL)
   p.disk(0,2.547,.081,.852,.203,paper,M.METAL,22)
   sign(p,0,2.573,.088,1.236,.123,'BLUE TURTLE',0x3c7289,'Sans',625,5)
   sign(p,0,2.439,.088,.949,.079,'D E N T A L',0x486778,'Sans',551,3)
  }
 })
}
function eastCorner(b,r,l,g){
 const em=alleySun(b),forest=shortSun(b)
 lowEaves(em,14.814,2.238,5,l,g)
 lowEaves(forest,9.348,2.253,3,l,g)
 if(g){
  g.rect(em,-3.272,3.411,5.491,.216)
  return
 }
 em.box(-3.272,.398,3.411,5.491,.474,.227,stucco,M.STUCCO)
 em.box(-3.272,.643,3.411,5.617,.085,.272,sand,M.STONE)
 if(l)for(let j=0;j<8;j++)bush(em,-5.615+j*.697,.193,3.773,.434,.468,0x586e4b,rng(698+j*67),l)
 em.box(0,3.076,.064,15.127,.428,.399,stucco,M.STUCCO)
 recessed(em,-5.786,1.622,1.033,2.54,l)
 recessed(em,-2.746,1.84,1.034,2.552,l,false)
 recessed(em,1.467,2.161,.934,2.636,l,false)
 recessed(em,3.717,1.792,.946,2.635,l)
 door(em,5.742,.077,1.133,2.562,cut,l)
 em.box(6.903,1.546,.732,.159,2.799,1.633,stucco,M.STUCCO)
 em.box(5.077,1.978,.117,.363,.156,.06,cut,M.METAL)
 sign(em,5.073,1.976,.157,.304,.102,'698',paper,'Sans',639)
 if(l){
  for(let j=0;j<5;j++)em.front(.827+j*.292,1.782,.145,.227,.37,j===2?0xdfd5c1:0xc2c9be,M.MATTE)
  for(let k=0;k<2;k++)em.box(-2.743,1.573+k*.246,.137,.389,.086,.028,0x647577,M.METAL)
 }
 const line=streetLine(r)
 edges(b,line,(q,w,i)=>{
  if(i===1){
   let h=q.sub(-6.546,.074)
   door(h,0,.094,1.231,2.617,cut,l)
   sign(h,0,1.66,.218,.72,.183,'Kalos',paper,'Sans',591,4)
   plaque(h,1.031,1.697,.112,.576,'195')
   for(let x of [-3.219,-.026,3.643,7.061])pane(q,x,1.913,.918,2.531,2,cut,23,l,.063)
   q.box(5.648,1.216,.099,1.035,2.077,.132,sand,M.STUCCO)
  }else if(i===2){
   officeDoor(q,1.945,.148,1.222,'171',l)
   grating(q,-1.418,2.082,1.223,2.596,3,cut,23,l,.041,4)
   sign(q,1.931,1.647,.304,.838,.121,'UPSHOT',paper,'Sans',648,8)
  }else if(i===3)recessed(q,0,2.123,1.214,2.565,l)
  else if(i===5){
   for(let [x,W]of [[-3.616,1.814],[-.335,2.031],[2.957,2.551]])recessed(q,x,W,.782,2.605,l,false)
  }else if(i===7){
   recessed(q,-.963,1.79,1.036,2.543,l)
   officeDoor(q,1.031,.138,1.227,'175',l)
  }else if(i===8){
   q.box(0,1.607,0,w,2.961,.173,stucco,M.STUCCO)
   officeDoor(q,0,.126,1.567,'185',l)
  }
 })
}
export function complex(b,r,l){
 const p=streetLine(r)
 plates(b,r[0],p,l)
 upper(b,r,l)
 if(r[0]===block)blockOffice(b,l)
 else if(r[0]===clinic)clinicForecourt(b,r,l)
 else{
  eastCorner(b,r,l)
  innerCourt(b,l)
 }
}
export function complexWalls(g){
 blockOffice(null,0,g)
 for(let [id,fn] of [[clinic,clinicForecourt],[emerson,eastCorner]]){
  // Render and collision positions are shared. Only the corner at 151
  // uses an edge of the plan so no survey object is needed for the posts.
  fn(null,[id,0,0,0,[]],0,g)
 }
 innerCourt(null,0,g)
}

