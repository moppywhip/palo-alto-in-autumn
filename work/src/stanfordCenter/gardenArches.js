// Cream masonry loggias with open sides and a set-back wall of glass.
// The doorway on the pick-up side instead has a single radial brick band.
import {M,pi,cos,sin,tint,ceil} from '../palette.js'
import {glass} from '../display.js'
import {openPair,soffitLamp,letters} from '../stanfordMall/shopfront.js'
import {install,block} from './structures.js'
import {sides} from './promenade.js'

export const brick=0xe2d5be,lintel=0x75412e,terra=0xbd6642
const red=0xad6346,light=0xf0dfca,beam=0x63362a,shadow=0x44291f,paint=0x847465
const brass=0xc1a775,iron=0x312d2c,bronze=0x574537
function arch(q,w,h,H,d,l,c=brick,band=0){
 const r=w/2,g=h-r,n=l===2?32:18
 const p=(t,z=0,radius=r)=>q.p(radius*cos(t),g+radius*sin(t),z)
 for(let i=0;i<n;i++){
  const a=pi*i/n,b=pi*(i+1)/n
  const u=(t,z=0)=>q.p(r*cos(t),H,z)
  q.b.quad(p(b),p(a),u(a),u(b),c,M.BRICK)
  q.b.quad(p(a,-d),p(b,-d),u(b,-d),u(a,-d),c,M.BRICK)
  q.b.quad(p(b,-d),p(a,-d),p(a),p(b),c,M.BRICK)
 }
 if(!band)return
 // Each of the four soldier courses projects slightly farther than the
 // one underneath it. The joints follow the radius around the opening.
 for(let k=0;k<4;k++){
  const z=.094-k*.019,R=r+k*band*.25,t=band*.25,N=l===2?85+k*6:24
  for(let j=0;j<N;j++){
   const a=pi*j/N,b=(j+1)*pi/N
   q.b.quad(p(b,z,R),p(a,z,R),p(a,z,R+t),p(b,z,R+t),tint(red,.928+.018*((j*7+k*3)%9)),M.STONE)
   if(l===2)q.b.quad(p(b-.002,z+.002,R),p(b,z+.002,R),p(b,z+.002,R+t),p(b-.002,z+.002,R+t),0x815948,M.MATTE)
   q.b.quad(p(a,z,R),p(b,z,R),p(b,z-.027,R),p(a,z-.027,R),red,M.BRICK)
  }
  for(let s of sides)q.box(s*(R+t*.5),g*.5,z-.081,t,g,.162,red,M.BRICK)
 }
}
function canopy(f,w,H,d,l,top){
 const u=top?1.496:1.278
 f.box(0,H-.141,(u-d)*.5,w+.203,.302,d+u,beam,M.PLANK)
 f.box(0,H-.299,u,w+.267,.48,.152,lintel,M.PLANK)
 if(!l)return
 const n=ceil(w/.275)
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5),cr=[0xb0684c,0x995737,0xc07858,0xbd6e4a,0xb9694c]
  f.pipe([x,H+.026,u+.114],[x,H+.416,-.56],.113,cr[(j*7)%5],M.STONE,.134,l===2?8:5)
  if(l===2)f.pipe([x,H+.02,u+.121],[x,H+.02,u+.14],.072,shadow,M.MATTE,.072,7)
 }
 for(let i=0;i<11;i++)f.box(w*(i/11-.45),H-.411,u*.5,.152,.211,u+.103,shadow,M.PLANK)
}
function tower(f,w,d,l){
 canopy(f,w+1.837,11.36,d,l,true)
 f.box(0,9.771,-.452,w,2.62,.781,brick,M.BRICK)
 f.box(0,9.941,-.036,w-.91,2.143,.166,0x635853,M.GLASS)
 for(let s of sides){
  f.box(s*(w/2-.43),9.423,-.393,.875,3.201,1.015,brick,M.BRICK)
  f.box(s*(w/2-.231),9.484,-d*.5,.47,3.328,d,brick,M.BRICK)
 }
 for(let [j,y]of [[-1,9.895],[1,9.895]]){
  const q=f.sub(j*w*.18,.015)
  q.box(0,y-1.126,0,1.537,.168,.671,brick,M.LIMESTONE)
  q.box(0,y+1.123,0,1.478,.193,.674,light,M.LIMESTONE)
  for(let s of sides)q.pipe([s*.277,y-1.055,.123],[s*.277,y+1.034,.123],.214,light,M.LIMESTONE,.191,12)
 }
 f.box(0,8.493,-.159,w+.016,.615,.717,brick,M.BRICK)
 f.box(0,8.103,-d*.5,w,.323,d+.212,brick,M.BRICK)
 f.box(0,9.534,-d+.214,w,3.273,.322,brick,M.BRICK)
}
function solar(f,w,d,l){
 const h=8.64
 f.box(0,h-.45,-d*.5,w+1,.614,d+1.073,brick,M.BRICK)
 const a=f.sub(0,.931)
 for(let j=0;j<12;j++){
  const q=a.sub((j-5.5)*2.154,0)
  q.beam([0,h+.323,-.699],[0,h+1.963,-5.818],.099,2.128,0x35343e,M.METAL)
  for(let k=0;k<=4;k++){
   q.beam([-1.067+k*.534,h+.38,-.699],[-1.067+k*.534,h+2.02,-5.818],.011,.023,0xaaa9ad,M.METAL)
  }
 }
 const q=f.sub(0,-d-4.321)
 q.box(0,12.427,-.184,22.874,4.441,.569,brick,M.BRICK)
 for(let s of sides)q.box(s*11.196,12.432,-3.141,.482,4.451,6.213,brick,M.BRICK)
 letters(q,0,12.944,.149,13.531,1.684,'NORDSTROM',0x403738,'Sans',490,7,false,.153)
}
function three(f,{width,depth:d,edge},l){
 const pitch=width/3,w=pitch-1.318
 for(let i=-1;i<=1;i++){
  const q=f.sub(i*pitch,0)
  arch(q,w,7.01,8.089,.736,l)
  if(i||edge===5)canopy(q,pitch+.016,8.52,d,l,false)
  if(l){
   for(let j of [-2.531,0,2.531]){
    q.box(j,7.892,-d*.5,.149,.176,d-.885,shadow,M.PLANK)
    for(let z of [-1.934,-d+1.376])soffitLamp(q,j,7.818,z,l,0x70482c,.105)
   }
  }
 }
 for(let i of [-1.5,-.5,.5,1.5]){
  const edge=Math.abs(i)>1
  f.box(i*pitch,4.045,-.372,1.32,8.09,.744,brick,M.BRICK)
  if(!edge)continue
  const q=f.sub(i*pitch+Math.sign(i)*.657,-d/2,-Math.sign(i)*pi/2)
  arch(q,d-1.529,5.614,8.026,.698,l)
  q.box(0,8.072,-.69,d,.281,2.124,brick,M.BRICK)
  q.box(-Math.sign(i)*(d*.5-.378),4.046,-.378,.779,8.093,.756,brick,M.BRICK)
 }
 if(edge===5)solar(f,width,d,l)
 else tower(f,pitch+1.137,d,l)
 for(let s of sides){
  const p=f.sub(s*(pitch*.5+.937),1.062)
  p.pipe([0,0,0],[0,.825,0],.318,0x978977,M.STONE,.509,13)
  p.pipe([0,.763,0],[0,.854,0],.541,0xc5bdac,M.STONE,.542,13)
  p.ball(0,1.038,0,.551,s<0?0x405023:0x58612d,M.SHRUB,.503)
 }
}

function doors(q,{width,span,edge},l){
 const half=width*.5
 // Fanlight with a broad bronze surround and dark, quartered clerestory.
 q.box(0,6.447,-.226,width,5.09,.411,0x785445,M.BRICK)
 q.box(0,5.983,-.003,7.539,3.92,.082,0x605a55,M.GLASS)
 for(let s of sides){
  const f=q.sub(s*(half+3.77)/2,0),w=half-3.77
  f.box(0,2.244,-.268,w,4.499,.491,0xa36b51,M.BRICK)
  if(w>3){
   f.box(0,2.158,-.014,w-1.643,2.611,.234,0x392920,M.METAL)
   f.box(0,2.158,.102,w-1.894,2.416,.031,0x87604b,M.GLASS)
   f.box(0,2.158,.117,w-2.168,2.132,.033,s===1?0xb18d73:0x6a6447,M.FABRIC)
   letters(f,0,2.171,.145,w*.617,.299,s===1?'NORDSTROM':'BEAUTY',light,'Sans',520,5,false,.022)
   glass(f,0,w-1.715,.903,3.408,.169,.226)
  }
  const x=s*(span*.5+(3.77-span*.5)*.5),u=3.77-span/2
  q.box(x,1.961,-.137,u,3.91,.076,0x726159,M.GLASS)
  for(let t of [-1,0,1])q.box(x+t*(u*.5-.033),1.915,-.092,.068,3.837,.117,brass,M.CHROME)
  for(let y of [.22,1.071,2.442])q.box(x,y,-.092,u,.069,.173,brass,M.CHROME)
  q.box(s*3.833,3.916,-.137,.143,7.886,.214,iron,M.METAL)
  for(let i=0;i<3;i++)q.box(s*(i+.5)*1.181,6.042,.083,.08,3.935,.1,iron,M.METAL)
 }
 q.box(0,3.874,-.017,7.622,.448,.243,bronze,M.METAL)
 q.box(0,6.209,.061,7.61,.087,.13,iron,M.METAL)
 openPair(q,0,-.076,span,3.726,paint,l,{split:2.464,silver:brass,brassKick:true})
 q.flat(0,.015,-1.676,5.873,2.973,0x494039,M.FABRIC)
 if(edge===9)letters(q,0,3.887,.114,2.184,.184,'ORDER PICKUP',light,'Sans',550,4,false)
}
function archDoor(f,{width:w,depth:d},l){
 const inner=7.661
 arch(f,inner,4.724,9.186,.924,l,brick,1.376)
 for(let s of sides){
  f.box(s*(inner+w)/4,4.594,-.464,(w-inner)/2,9.188,.928,brick,M.BRICK)
  f.box(s*(w/2-.279),4.216,-d*.5,.55,8.424,d,brick,M.BRICK)
  f.box(s*(inner/2+.093),3.231,-d*.5,.231,6.462,d-.058,red,M.BRICK)
  const u=f.sub(s*4.43,.573)
  u.pipe([0,.008,0],[0,.585,0],.365,0x645547,M.AGGREGATE,.434,12)
  u.ball(0,.853,0,.416,0x45552e,M.SHRUB,.588)
 }
 f.box(0,7.441,-d*.5,w,2.256,d,brick,M.BRICK)
 f.box(0,8.756,-d*.5,w,.947,d,brick,M.BRICK)
}
export function portico(plan,e){
 const {q,depth:d,width:w,span}=e,one=e.edge===9
 install(plan,q,doors,e,w*.5+2.284)
 const f=q.sub(0,d)
 if(e.edge===4)install(plan,f,sideArcade,e,w*.5+2.479)
 else install(plan,f,one?archDoor:three,e,w*.5+2.479)
 for(let s of sides){
  const h=(span-.125)/2
  block(plan,q.sub(s*(w*.5+h)/2,-.2),w*.5-h,.542)
  if(e.edge===4){
   block(plan,f.sub(s*w*.5,-.383),1.16,.754)
   block(plan,f.sub(s*w/6,-.383),1.118,.754)
  }else if(one){
   block(plan,f.sub(s*(w+7.654)/4,-d*.5),(w-7.654)/2,d)
   block(plan,f.sub(s*4.43,.573),.755,.764)
  }else{
   for(let k of [1,3])block(plan,f.sub(k*s*w/6,-.383),1.335,.745)
   block(plan,f.sub(s*(w/6+.937),1.062),.818,.878)
  }
 }
}

function sideArcade(f,{width:w,depth:d},l){
 const p=w/3
 for(let i=-1;i<=1;i++)arch(f.sub(i*p,0),p-1.097,8.027,9.374,.806,l,brick)
 for(let j=-1.5;j<2;j++)f.box(j*p,4.688,-.409,1.104,9.376,.82,brick,M.BRICK)
 canopy(f,w+1.58,9.676,d+1.22,l,false)
 for(let s of sides)f.box(s*w/2,4.685,-d*.5,.798,9.37,d,brick,M.BRICK)
}
