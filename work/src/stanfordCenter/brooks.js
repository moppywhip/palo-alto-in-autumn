// Eastern wing at 450. Both glazed entrances open into the low part of
// the gallery. Tailoring windows turn the corner towards Neiman Marcus.
import {M,pi,tint,sin,rng} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {glazing} from '../display.js'
import {entryPair} from '../stanfordMall/lease.js'
import {slab} from '../stanfordMall/shopfront.js'
import {rack,desk} from '../stanfordMall/retail.js'
import {folded,form,shoe,stack} from '../stanfordMall/merch.js'
import {edge} from './leases.js'
import {shell,sides,furnishing,visit,sofa,rug,sideTable,lamps} from './promenade.js'
import {install} from './structures.js'
import {brickFace,cap} from './rivian.js'
import {brooks as u} from './orchardPlan.js'
const P=pi/2,G=3.982,H=5.013,L=6.365
const milk=0xece6d9,navy=0x233044,gold=0xc19444,piping=0xcfb77e,oak=0x63452f,cherry=0x4d3021
const chalk=0xf8f4e6,iron=0x444239,sand=0xc3ab8c,fern=0x596052
const wool=[0x232831,0x2b3950,0x31384a,0x48454b,0x66605f,0x868281,0x282c2a,0xb7aea1]
const cotton=[0xebe1cd,0x9fb5c8,0x90a0b1,0xf2eddf,0xc69196,0x6f88a3,0x7996ae,0xc8d1dd]
const tie=[0x8f2733,navy,fern,0x3c5875,0x502125,0xac683b]
function name(){
 return pic('ssc.brooks:script',611,108,(g,w,h)=>{
  textFit(g,'Brooks Brothers',w*.504,h*.499,w*.964,h*.785,'Script',600,'#fff',0,true)
 })
}
function door(q,rear,l){
 const w=u.w,m=rear?w-u.entry:u.entry,d=u.width
 const left=m-d/2,right=m+d/2
 glazing(q,left/2,left,.116,3.322,left>2?2:1,navy,l,-.079,2.693,.067,.172)
 glazing(q,(w+right)*.5,w-right,.116,3.322,w-right>2?2:1,navy,l,-.079,2.693,.068,.172)
 entryPair(q,l,{entry:m,width:d},3.313,navy,-.089,piping,true,2.693)
 q.box(w/2,3.677,-.054,w,.779,.218,navy,M.METAL)
 q.box(w/2,3.353,.057,w,.027,.025,piping,M.METAL)
 q.box(w/2,3.974,.057,w,.027,.025,piping,M.METAL)
 if(l)q.front(w/2,3.653,.063,3.919,.62,chalk,M.LIT,name())
}
function wall(f,[k,w],l){
 const short=k===1||k===7
 if(short){
  brickFace(f,0,w,L,l);cap(f,w,L);return
 }
 const segments={
  2:[[1.413,6.347],[12.513,17.958]],
  3:[[2.317,9.569]],
  4:[],5:[],6:[[2.946,7.347],[8.238,13.011]]
 }
 cap(f,w,L)
 brickFace(f,0,w,L,l,0,3.81)
 const cuts=segments[k]
 let x=0
 for(let [a,b]of cuts){
  brickFace(f,x,a,3.81,l)
  brickFace(f,a,b,.376,l)
  glazing(f,(a+b)*.5,b-a,.376,3.81,k===3?4:3,navy,l,-.13,3.153,.065,.267)
  f.box((a+b)/2,.359,-.036,b-a,.081,.491,milk,M.LIMESTONE)
  f.box((a+b)/2,3.88,.399,b-a+.196,.138,1.114,milk,M.METAL)
  f.box((a+b)/2,3.845,.935,b-a+.182,.202,.153,navy,M.METAL)
  if(l)for(let j=0;j<5;j++)f.box(a+(j+.5)*(b-a)/5,3.785,.33,.123,.023,.084,0xffefc9,M.GLOW)
  x=b
 }
 brickFace(f,x,w,3.81,l)
 if((k===2||k===3)&&l){
  f.front(w/2,4.955,.052,5.512,.973,navy,M.SIGN,name())
  f.front(w/2,4.983,.064,5.513,.974,0xf2e9d4,M.SIGN,name())
 }
 if(k===5){
  f.box(2.882,1.382,0,2.156,2.781,.088,iron,M.METAL)
  for(let s of sides){
   f.box(2.882+.513*s,1.344,.049,1.018,2.679,.085,0x988b73,M.METAL)
   f.box(2.882+.103*s,1.121,.104,.033,.264,.068,iron,M.METAL)
  }
 }
}
function entryCeiling(p,_,l){
 slab(p,[[0,0],[7.728,0],[7.728,-17.808],[0,-17.808]],G,.126,milk,M.MATTE)
 const east=u.p.slice(2,8)
 slab(p,east,H,.189,milk,M.MATTE)
 slab(p,east,H+.415,.099,0x9f9685,M.ROOF)
 p.box(7.72,4.59,-8.939,.243,1.251,17.937,milk,M.MATTE)
 p.box(7.786,5.828,-8.967,.22,1.069,19.778,sand,M.BRICK)
 p.box(7.817,L,-8.944,.296,.131,19.616,milk,M.METAL)
 for(let j=0;j<5;j++){
  const q=p.sub(10.13+3.161*j,0)
  q.box(0,4.897,-8.951,.261,.256,19.087,chalk,M.MATTE)
  q.box(0,4.794,-8.951,.339,.073,19.086,sand,M.MAPLE)
 }
 for(let i=0;i<6;i++){
  const z=-1.341-3.021*i
  let w=i<3?18.742:15.013
  p.box(7.911+w/2,4.711,z,w,.109,.193,chalk,M.MATTE)
  if(l)p.box(7.911+w/2,4.675,z,w,.021,.099,0xf7e4c4,M.GLOW)
 }
}
function oxford(p,l,w,d){
 const h=2.702
 p.box(0,h*.5,-d*.5+.053,w,h,.109,0x3f291d,M.MAPLE)
 for(let i=-2;i<=2;i++)p.box(w*i*.245,h*.5,.019,.039,h,d,cherry,M.MAPLE)
 for(let i=0;i<=6;i++){
  let y=.227+i*.392
  p.box(0,y,0,w+.013,.036,d,oak,M.MAPLE)
  if(i>0)p.box(0,y-.029,d*.377,w-.155,.023,.056,0xffe4b9,M.GLOW)
  if(l&&i<6)for(let j=0;j<4;j++){
   let v=p.sub((j-1.5)*w*.245,0,0,y+.031)
   for(let n=0;n<5;n++)folded(v.sub(0,0,0,n*.062),0,0,tint(cotton[(i+2*j)%8],1-.019*n),l,w*.198,.063,.381)
  }
 }
 p.box(0,.131,0,w,.254,d+.029,oak,M.MAPLE)
 p.box(0,h,0,w+.12,.122,d+.101,cherry,M.MAPLE)
 sign(p,0,h,d*.5+.063,1.163,.073,'THE ORIGINAL OXFORD',piping,'Georgia',540,2)
}
function tailoring(q,l,w,d,k){
 q.box(0,1.635,-d*.5+.079,w,3.273,.161,navy,M.FABRIC)
 for(let s of sides)q.box(s*(w*.5-.023),1.651,0,.081,3.308,d,oak,M.MAPLE)
 for(let y of [.145,2.31,3.091,3.297])q.box(0,y,.037,w,.109,d,cherry,M.MAPLE)
 q.box(0,2.223,.256,w-.157,.031,.049,0xffe7bd,M.GLOW)
 rack(q,w-.421,l,k?cotton:wool,k?0:2,piping,2.01,true)
 if(!l)return
 for(let i=0;i<3;i++){
  const p=q.sub((i-1)*w*.271,0,0,2.382)
  for(let j=0;j<2;j++){
   p.box(0,.081+.176*j,0,.46,.147,.363,sand,M.MATTE)
   p.box(0,.15+.176*j,0,.475,.031,.378,0xe0d3b9,M.MATTE)
   p.front(0,.083+.176*j,.187,.123,.041,navy,M.MATTE)
  }
 }
}

function stripes(q,l,w,d){
 // Sloping cutaway tie shelves and a strip of silk per cubby.
 q.box(0,.48,0,w,.135,d,cherry,M.MAPLE)
 for(let s of sides)for(let t of sides)
  q.box(s*(w/2-.104),.354,t*(d/2-.115),.121,.711,.106,oak,M.MAPLE)
 if(!l)return
 for(let i=0;i<12;i++){
  let x=((i+.5)/12-.5)*(w-.17)
  const s=q.sub(x,0)
  const c=tie[i%tie.length]
  s.beam([0,.827,-.437],[0,.689,.339],w*.075,.11,oak,M.MAPLE)
  s.beam([0,.921,-.431],[0,.785,.348],.112,.061,c,M.FABRIC)
  for(let j=0;j<6;j++){
   const y=.925-.023*j,b=-.259+.124*j
   s.beam([-.051,y,b],[.051,y+.012,b-.062],.018,.014,i%2?milk:piping,M.FABRIC)
  }
  s.pipe([-.057,.841,.29],[.057,.841,.29],.073,c,M.FABRIC,.073,9)
  s.box(.104,.716,0,.022,.411,d,oak,M.MAPLE)
 }
}
function fitting(q,l,w,d){
 q.box(0,1.57,-d*.5+.081,w,3.14,.152,cherry,M.MAPLE)
 q.box(0,3.067,0,w,.14,d,oak,M.MAPLE)
 for(let i=0;i<3;i++){
  let p=q.sub((i-1)*w/3,0)
  p.box(w/6,1.531,0,.102,3.04,d,oak,M.MAPLE)
  p.box(0,2.736,d*.427,w*.333,.621,.119,navy,M.MAPLE)
  p.box(-w*.146,1.172,d*.427,.192,2.607,.134,cherry,M.MAPLE)
  p.box(0,1.163,d*.374,w*.292,2.211,.083,fern,M.FABRIC)
  for(let j=0;j<15&&l;j++)p.pole((j-7)*w*.018,d*.422+.044*sin(j*1.073),.098,2.31,.067,j%2?fern:0x566550,M.FABRIC,.053,7)
  sign(p,0,2.71,d*.427+.074,.815,.084,'FITTING  '+(i+1),milk,'Georgia',630,2)
 }
}
function display(q,l,w,d,color){
 q.box(0,.242,0,w,.482,d,cherry,M.MAPLE)
 q.box(0,.481,0,w-.061,.035,d-.016,milk,M.TRAVERTINE)
 for(let i=0;i<3;i++){
  let f=q.sub(((i-1)*w*.29),i%2?-.12:.08,-.267+i*.245,.489)
  const c=color[i*2]
  form(f,l,c,false,1.055,false)
  if(l){
   f.front(0,1.357,.126,.172,.214,0xe9e6e1,M.FABRIC)
   f.front(0,1.336,.132,.046,.243,tie[i],M.FABRIC)
   for(let s of sides)shoe(f.sub(.082*s,.314,0,.036),oak,l,.906,false)
  }
 }
}
function knit(q,l,w,d,k){
 const r=rng(q.x*1357+439)
 for(let s of sides)for(let t of sides)q.pole(s*(w/2-.139),t*(d/2-.144),0,.769,.064,cherry,M.MAPLE,.078,9)
 q.box(0,.79,0,w,.131,d,oak,M.MAPLE)
 for(let i=-2;i<=2;i++)for(let s of sides)stack(q.sub(i*w*.189,.262*s,.05*sin(i+s),.857),k[(i+2+(s+1))%8],l,r,4)
}
function sconce(q,l){
 q.pole(0,0,3.403,1.554,.016,gold,M.METAL)
 q.pole(0,0,3.39,.471,.462,0xf8e7c2,M.GLOW,.394,l?29:9)
 q.pole(0,0,3.378,.054,.464,piping,M.METAL,.464,l?30:9)
 q.pole(0,0,3.35,.054,.379,0xffefca,M.GLOW,.38,15)
}
export function haberdashery(plan){
 shell(plan,u,{height:0,front:10,more:{8:[u.w-u.entry,u.width]},paving:M.PARQUET,scale:3.254,finish:0xbd9471})
 plan.envelope(u.path,'#ba986b')
 for(let i=0;i<9;i++){
  const f=edge(u.q,u.p,i)
  if(i===8||!i)install(plan,f,door,!!i,8.46)
  else install(plan,f,wall,[i,f.len],f.len+.702)
 }
 install(plan,u.q,entryCeiling,0,35)
 const put=(...a)=>furnishing(plan,u,...a)
 put(11.638,.012,0,4.531,1.186,display,wool)
 put(23.697,.016,0,4.752,1.177,display,cotton)
 put(25.882,-4.869,P,5.621,1.442,display,wool)
 put(.823,-4.308,-P,4.619,.793,oxford)
 put(.921,-10.425,-P,4.114,.885,tailoring,false)
 put(.879,-15.626,-P,3.657,.806,tailoring,true)
 put(7.203,-6.016,0,2.91,1.019,stripes)
 put(5.992,-11.539,0,2.521,1.576,knit,cotton)
 put(17.583,.364,pi,5.217,.869,tailoring,false)
 put(12.092,-4.427,0,3.104,1.393,knit,wool)
 put(19.779,-4.391,0,3.066,1.449,knit,cotton)
 put(10.888,-9.416,-P,4.441,.913,(q,l,w,d)=>rack(q,w,l,wool,2,gold,1.938))
 put(20.939,-8.985,P,3.559,.96,(q,l,w,d)=>rack(q,w,l,cotton,0,gold,1.813))
 put(15.842,-8.249,pi,3.213,.938,sofa,[0x513224,oak])
 put(15.842,-9.863,0,1.814,.811,sideTable,[cherry,gold])
 put(15.842,-11.542,0,2.989,.968,sofa,[0xbb9e78,oak])
 put(15.86,-9.831,0,6.533,5.277,(p,l,w,d)=>rug(p,w,d,0x883e36,0xcda96d,1),null,false)
 put(19.71,-15.974,0,5.969,1.959,fitting)
 put(22.718,-11.036,P,5.128,.714,oxford)
 put(11.481,-17.759,pi,5.822,.964,tailoring,false)
 put(11.573,-14.323,0,3.981,.981,(q,l,w,d)=>desk(q,l,w,d,cherry,M.MAPLE,gold,'Brooks Brothers',milk))
 for(let x of [10.804,16.244,21.684])for(let z of [-3.261,-10.678])
  put(x,z,0,1.061,1.062,sconce,null,false)
 for(let z of [-1.828,-4.803,-7.835,-10.881,-13.941,-16.843]){
  lamps(plan,u,[[1.157,z,6.262,z,3]],3.898,.089,milk)
  lamps(plan,u,[[8.439,z,z< -8?22.008:26.317,z,z< -8?6:7]],4.645,.104,navy)
 }
 visit(plan,u,[[2.586,-10.339,3.046,26],[9.311,-11.267,.103,25],[8.165,-3.88,1.434,34],[10.423,-15.49,1.502,44,navy],[15.372,-14.014,.843,22],[23.739,-5.123,.213,31]])
}
