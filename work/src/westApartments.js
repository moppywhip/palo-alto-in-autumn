// Related 1981 buildings at the south end of the High/Emerson block. Individual
// sections come from the street walls, the public walk and leasing photographs.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

const clay=0xad6243,sand=0xdac8ad,stucco=0xe8dcc3,railColor=0x453e37,trim=0x766654
const loc=(b,i)=>i===0?new Frame(b,-11.642,253.786,-pi/2):i===1?new Frame(b,-21.137,269.993):i===2?new Frame(b,-62.801,270.12):new Frame(b,-72.38,227.513,pi/2)
function rooms(f,w,n,l,R,y0,h,deep){
 const d=w/n
 for(let i=0;i<n;i++){
  let v=f.sub((i-(n-1)/2)*d,0),a=deep||d>4.47&&n===1
  let width=a?d-.742:min(2.046,d*.604),bottom=a?y0+.219:y0+.726
  const t=y0+h-.334,z=a?-.552:-.077
  v.box(0,y0+h/2,-.651,d+.006,h,.106,0x625847,M.STUCCO)
  v.box(0,(y0+bottom)/2,-.288,d+.002,bottom-y0,.574,stucco,M.STUCCO)
  v.box(0,t+(h+y0-t)*.5,-.291,d+.003,h+y0-t,.583,stucco,M.STUCCO)
  let side=(d-width)/2
  for(let s of [-1,1])v.box(s*(d-side)/2,(bottom+t)/2,-.291,side+.008,t-bottom+.004,.582,stucco,M.STUCCO,31)
  const rc=R.pick([0xa1a19b,0x798784,0x8e948f,0x9e917f,0x8e8f7c])
  pane(v,0,width,bottom,t,a?3:2,railColor,23,l,z,0,.043,rc)
  // Dark board fronts are deliberately partial. The irregular pockets
  // either side of them are open loggias, not a continuous window ribbon.
  if(a||width>1.944&&R()>.368){
   let hrail=a?.78:.478,top=bottom+hrail
   v.box(0,bottom+hrail*.48,.037,width+.097,hrail,.073,0x534e47,M.PLANK)
   v.box(0,top,.04,width+.113,.057,.107,railColor,M.METAL)
   if(l){
    for(let j=1;j<4;j++)v.front(0,bottom+hrail*j/4,.077,width+.053,.017,0x342f2c)
    if(a&&R()>.633){
     let x=width*.336
     v.pole(x,-.226,bottom,.679,.165,0x9b644c,M.STONE,.218,8)
     bush(v,x,bottom+.638,-.239,.264,.391,0x647a4c,R,1)
    }
   }
  }
  if(l===2&&R()>.724)v.front(-width*.329,t-.167,z+.02,width*.289,.313,0xb6ac98,M.BLINDS)
 }
}
function roofEdge(f,w,h,l){
 f.box(0,h-.082,.273,w+.093,.111,.767,sand,M.PLANK)
 f.box(0,h+.038,.616,w+.151,.154,.091,railColor,M.METAL)
 tiles(f,0,h+.131,-.389,w+.186,1.076,.277,clay,l===2?1:0)
 if(l)for(let j=0;j<ceil(w/.743);j++)f.box(w*((j+.5)/ceil(w/.743)-.5),h-.197,.327,.086,.138,.611,trim,M.PLANK,29)
}
function shop(f,w,l,tag){
 let n=round(w/3.612),d=w/n
 for(let j=0;j<n;j++){
  const q=f.sub((j-(n-1)/2)*d,0)
  q.front(0,1.747,-.068,d+.009,3.486,stucco,M.STUCCO)
  if(j===0&&tag){
   door(q,-.513,.009,1.278,2.729,trim,l)
   sign(q,-.513,2.556,.156,.643,.166,tag,paper,'Sans',568,8)
   if(d>3.043)pane(q,.812,.982,.343,2.704,1,trim,23,l,.007)
  }else pane(q,0,d-.786,.847,2.732,2,trim,23,l,.032,2.241,.045,0xa09c89)
 }
}
function lowEaves(q,w,d,n,l,nav){
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*(w-.269)
  if(nav){nav.post(q,x,d-.263,.145);continue}
  q.box(x,1.748,d-.263,.181,3.211,.192,0x9a9c91,M.METAL)
  q.box(x,3.047,d-.263,.229,.146,.223,0x918e83,M.METAL)
 }
 if(nav)return
 q.flat(0,.155,d*.473,w,d+.353,0xbda48b,M.BRICKWALK)
 q.box(0,3.161,d/2,w,.171,d,stucco,M.STUCCO)
 tiles(q,0,3.285,-.139,w+.153,d+.268,.959,clay,l)
 q.box(0,3.141,d,w+.171,.167,.104,0x898a84,M.METAL)
}
function blockOffice(b,l,nav){
 const q=loc(b,3)
 const w=23.22,depth=4.548
 if(nav){
  for(let i=0;i<=6;i++)nav.rect(q,(i-3)*3.761,depth-.154,.571,.56)
  return
 }
 q.box(0,3.519,depth*.5,w,.657,depth+.155,stucco,M.STUCCO)
 q.box(0,3.354,depth,w,.074,.224,sand,M.STONE)
 q.box(0,3.903,depth,w,.078,.224,0xa59781,M.STONE)
 q.box(0,3.094,depth*.5,w,.147,depth+.128,0xc5ab8e,M.PLANK)
 for(let j=0;j<7;j++){
  let x=(j-3)*3.761
  q.box(x,1.717,depth-.154,.571,3.286,.612,stucco,M.STUCCO)
 }
 for(let j=0;j<6;j++){
  let x=(j-2.5)*3.761
  q.box(x,3.144,depth-.144,3.817,.136,.815,0xac9b82,M.STONE)
  if(l){
   for(let k=0;k<4;k++)q.box(x+(k-1.5)*.899,2.968,2.381,.091,.187,4.265,0x986943,M.PLANK)
   q.box(x,2.777,2.449,.104,.055,2.011,0xffddac,M.GLOW)
  }
 }
 q.flat(0,.153,depth/2,w,depth+.43,0xb8a28c,M.CONCRETE)
 const label=pic('block-advisors-655',259,75,(c,w,h)=>{
  c.fillStyle='#223d4b';c.fillRect(0,0,w,h)
  textFit(c,'BLOCK',164,18,68,16,'Sans',708,'#b5d562',2)
  textFit(c,'Advisors',102,44,187,48,'Sans',640,'#fff',1)
  c.fillStyle='#94bd3c';c.fillRect(209,19,34,34)
 })
 const signFrame=q.sub(-8.752,depth-.894,pi/2)
 signFrame.box(0,2.502,0,1.948,.581,.102,0x223c46,M.METAL)
 for(let s of [-1,1]){
  signFrame.box(s*.766,2.913,0,.021,.329,.019,iron,M.METAL)
  sign(signFrame.sub(0,s*.061,s>0?0:pi),0,2.509,0,1.929,.557,label)
 }
 const name=q.sub(-5.77,.757)
 name.box(0,1.491,.056,3.581,2.701,1.612,stucco,M.STUCCO)
 door(name,-.415,.89,1.191,2.642,railColor,l)
 pane(name,.657,.798,.71,2.609,1,railColor,23,l,.922)
 sign(name,-.416,1.588,1.013,.811,.229,label)
 q.box(-1.479,.78,1.493,1.296,.091,.691,railColor,M.METAL)
 for(let s of [-1,1])q.box(-1.484+s*.509,.457,1.493,.047,.651,.086,iron,M.METAL)
}
const longEdges={
 64481:[2,3,5,7,8,9,10,12,13,14],
 64482:[3,4,5,7,8,9,10,11,15,20],
 64480:[0,2,4,5,7,11,15]
}
const balconyEdges={64481:[1,9,10,14],64482:[5,9,11,15],64480:[1,2,5,11]}
const address={64481:{1:'175',3:'171',5:'185',7:'195',12:'698'},64482:{2:'165',5:'695',9:'151',11:'153',15:'155'},64480:{2:'655',4:'677',5:'685',11:'675'}}
function arches(f,w,l){
 const n=round(w/5.032),d=w/n
 f.box(0,5.419,.318,w,.816,.294,0xe6dbc4,M.STUCCO)
 for(let i=0;i<=n;i++)f.box((i/n-.5)*w,2.765,.352,.583,5.552,.291,stucco,M.STUCCO)
 for(let i=0;i<n;i++){
  let x=((i+.5)/n-.5)*w
  let radius=(d-.573)/2
  for(let k=0;k<16;k++){
   let a=k*pi/16,b=(k+1)*pi/16
   const corner=(t,y)=>f.p(x+radius*cos(t),y||2.677+radius*sin(t),.497)
   f.b.quad(corner(a),corner(a,5.076),corner(b,5.076),corner(b),stucco,M.STUCCO)
  }
  archBand(f,x,2.677,.518,2*radius,radius,.073,0xcbb79d,M.STONE,l,16)
 }
 if(l){
  f.box(-w/2,1.681,.501,.498,.723,.083,0x524c3c,M.METAL)
  for(let i=0;i<5;i++)f.front(-w/2,1.789-i*.067,.548,.357,.017,gold)
 }
}
export function complex(b,r,l){
 const id=r[0],p=r[4],h=id===64480?15.564:14.895,story=(h-3.384)/4
 const R=rng(id)
 b.poly([p],h,0xa6a099,M.GRAVEL)
 for(let i=0;i<p.length/2;i++){
  const e=edge(p,i),q=new Frame(b,e.cx,e.cz,e.a),w=e.w
  let visible=longEdges[id].includes(i),deep=balconyEdges[id].includes(i)
  q.box(0,1.724,-.401,w+.009,3.451,.804,stucco,M.STUCCO,61)
  if(w>2.881&&!(id===64481&&i===7))shop(q.sub(0,.077),w,l,address[id][i])
  if(!visible&&(!l||w<5.068)){
   q.box(0,(h+3.366)/2,-.151,w+.016,h-3.366,.301,stucco,M.STUCCO,61)
  }else{
   let N=max(1,round(w/(deep?4.151:3.732)))
   for(let k=0;k<4;k++)rooms(q,w,N,l,R,3.377+k*story,story,deep)
  }
  roofEdge(q,w,h,l)
  if(l&&w>4.721)q.pole(w*.48,.058,.122,h-.148,.042,0xab9883,M.METAL,.048,6)
  if(id===64481&&i===1)arches(q,w,l)
  if(id===64482&&i===5&&l)arches(q,w,l)
 }
 if(id===64481){
  const em=loc(b,0)
  em.box(0,1.678,-1.882,15.925,3.367,3.787,stucco,M.STUCCO)
  shop(em.sub(0,.129),15.936,l,'698')
  lowEaves(em,16.351,2.403,5,l)
  const forest=loc(b,1)
  lowEaves(forest,8.394,2.523,3,l)
  pane(forest,1.369,2.207,.816,2.733,2,trim,23,l,.169)
  forest.box(-1.322,1.565,.332,1.283,2.711,.313,railColor,M.METAL)
  door(forest,-1.322,.481,1.19,2.729,railColor,l)
  sign(forest,-1.322,1.653,.598,.643,.209,'Kalos',paper,'Sans',638,3)
  sign(forest,-1.322,2.537,.594,.561,.145,'195',paper,'Sans',531,8)
 }
 if(id===64482)lowEaves(loc(b,2),10.311,2.421,3,l)
 if(id===64480)blockOffice(b,l)
 // The tall flues along the hipped roof are useful landmarks from Homer and Forest.
 const v=id===64481?new Frame(b,-16.342,251.039):id===64482?new Frame(b,-73.183,268.905):new Frame(b,-64.441,218.167)
 v.box(0,h+.267,0,1.726,.737,1.156,sand,M.STUCCO)
 for(let j=-1;j<2;j++){
  v.pole(j*.384,0,h+.566,1.376,.123,0x554c43,M.METAL,.119,7)
  v.pole(j*.384,0,h+1.921,.18,.181,railColor,M.METAL,.127,7)
 }
}
export function complexWalls(g){
 g.rect(loc(null,0),0,-.987,15.906,2.037)
 lowEaves(loc(null,0),16.351,2.403,5,0,g)
 lowEaves(loc(null,1),8.394,2.523,3,0,g)
 lowEaves(loc(null,2),10.311,2.421,3,0,g)
 blockOffice(null,0,g)
}

