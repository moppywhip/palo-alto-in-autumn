// The approach from High. The office grid is set back almost ten metres
// from University. Its scalloped pavilion and raised terrace are separate.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint,min,clamp,rng} from './palette.js'
import {sign} from './atlas.js'
import {door,silver,paper,pane} from './millwork.js'
import {tuft,bush} from './garden.js'
import {pavilion,pavilionWalls,inside151,furniture151,cafeShell} from './rotunda.js'

const white=0xf7f4eb,chalk=0xe5e2db,cool=0xd1dae3,sky=0x83cffb,metal=0x42484c
const mullion=0x343336,lamp=0xffedc7
const X=-77.966,Z=-21.19,W=23.156,D=19.63,B=W/6,H=15.23,E=.389
const site=(b,y=0)=>new Frame(b,X,Z,0,y)
export {inside151}
export const patioLevel=(x,z)=>{
 if(z<Z-.92||z>-11.544||x<X-.12||x>-54.824)return null
 if(z<Z)return E
 const front=clamp((-z-11.572)/1.072)
 const side=clamp((x-X+.046)/3.82)
 return .143+(E-.143)*min(front,side)
}

function officeBay(q,w,l,a,back=false){
 const base=3.677
 const lift=x=>13.866+.335*(1-(x*2/w)**2)
 const paneBlue=back?0x76838e:sky
 // One curtain wall per structural bay, with three slender lights per
 // floor. The spandrels carry a low-sheen cool white enamel.
 q.box(0,9.492,-.413,w,11.724,.178,metal,17)
 for(let i=0;i<3;i++){
  let y=base+i*3.491
  q.box(0,y+.491,-.201,w,.986,.187,cool,17)
  for(let k=-1;k<=1;k++){
   const f=q.sub(k*w/3,0)
   const h=i===2?2.664:2.531
   f.front(0,y+.952+h*.5,-.146,w/3,h,tint(paneBlue,.959+.062*cos(.536*(i+a)*k)),16)
   if(l===2){
    f.box(w/6,y+2.185,-.105,.023,2.419,.052,metal,17)
    f.front(w/6,y+2.165,-.074,.006,2.378,silver,17)
   }
  }
  for(let h of [y,y+.974])q.box(0,h,-.103,w,.044,.097,mullion,17)
 }
 for(let s of [-1,1]){
  if(l)q.box(w*s/6,8.946,-.076,.043,10.577,.077,mullion,M.METAL)
  q.box(w*s/2,(H+base)*.5,-.061,.294,H-base+.104,.478,white,1)
  if(l)q.box(w*s/2,8.818,.184,.169,10.444,.021,paper,1)
 }
 // Low arches cut into the lintel are visible from the crosswalk.
 q.box(0,14.744,-.157,w,.982,.252,white,1)
 for(let j=0,n=l?14:5;j<n;j++){
  let x=w*(j/n-.5),X=x+w/n
  let a=lift(x),b=lift(X)
  q.b.quad(q.p(x,a,.151),q.p(X,b,.151),q.p(X,H,.151),q.p(x,H,.151),white,1)
  q.b.quad(q.p(x,a,.151),q.p(x,a,-.123),q.p(X,b,-.123),q.p(X,b,.151),0xc8c7c2,14)
  q.beam([x,a,-.075],[X,b,-.075],.049,.049,mullion,17)
 }
 q.box(0,H,.008,w+.026,.112,.407,0xc4c1ba,17)
}
function streetLobby(f,l){
 f.box(0,2.343,-.693,B,3.039,.359,slate,17)
 for(let d of [-1,1]){
  f.box(1.647*d,2.165,-.448,.491,3.21,.506,white,1)
  pane(f,d*.981,.812,.249,3.017,1,metal,M.WINDOW,l,-.382)
  f.box(d*.996,.487,-.612,1.084,.723,.688,metal,17)
 }
 pane(f,0,1.224,.223,3.008,1,metal,M.GLASS,l,-.489,2.654,.046,0x6b8794)
 f.box(0,.304,-.173,B,.071,.972,stone,14)
 f.box(0,3.243,.134,B+.041,.226,.843,white,1)
 f.box(0,3.455,-.177,B,.381,.492,slate,17)
 if(l){
  f.pole(.438,-.354,1.103,.563,.021,silver,19)
  sign(f,0,2.781,-.426,.439,.162,'151',paper,'Sans',621,8)
  f.box(1.478,1.392,-.165,.117,.271,.097,metal,17)
  f.box(1.478,1.446,-.108,.081,.05,.033,0x719599,20)
  for(let d of [-1,1]){
   f.pole(1.494*d,.312,3.024,.12,.121,metal,17)
   f.pole(1.494*d,.312,3.021,.016,.102,lamp,20)
  }
 }
}
const stone=0xc1baad,slate=0x423e3d
function highFront(f,l,d,west=true){
 const n=west?5:6,w=d/n
 for(let j=0;j<n;j++){
  let q=f.sub((j+.5)*w,0)
  officeBay(q,w,l,j,!west)
  q.box(0,1.737,-.405,w,3.871,.383,chalk,1)
  if(west||j>3){
   if(j===3&&west){
    door(q,0,-.154,1.249,3.076,mullion,l,'151')
    q.box(0,3.258,.012,1.918,.16,.925,slate,17)
   }else{
    q.box(0,.477,-.033,w,.762,.472,slate,17)
    pane(q,0,w-.357,.884,3.531,3,mullion,16,l,-.146,2.948,.045,0x628e95)
    if(l)q.box(0,.869,-.031,w-.252,.097,.243,metal,17)
   }
  }else if(j===1||j===3){
   q.box(0,1.577,-.107,2.427,2.993,.25,slate,17)
   for(let m=0;m<19;m++)q.box(0,.382+.139*m,.027,2.427,.096,.047,0x777671,17)
   if(l)q.box(0,3.215,.113,2.764,.157,.421,metal,17)
  }
  q.box(.5*w,1.817,-.062,.304,3.87,.429,white,1)
 }
}
function offices(b,l){
 let f=site(b)
 highFront(f.sub(0,-D,pi/2),l,D)
 highFront(f.sub(W,-D,pi),l,W,false)
 highFront(f.sub(W,0,-pi/2),l,D)
 f.box(W/2,15.065,-D*.5,W,.339,D,0xb2b0a9,M.GRAVEL)
 f.box(W-4.056,16.638,-D+5.159,8.052,2.912,10.371,0xc4c3be,1)
 f.box(W-4.056,18.099,-D+5.159,8.271,.169,10.453,slate,17)
 f.box(10.079,16.081,-10.426,9.397,1.769,2.62,0xced2c9,17)
 if(l)for(let j=0;j<15;j++)f.front(10.079,15.477+j*.085,-9.107,8.957,.052,metal,17)
 for(let j=0;j<6;j++){
  let q=f.sub((j+.5)*B,0)
  officeBay(q,B,l,j)
  if(!j)streetLobby(q,l)
  f.box(j*B,1.977,-.059,.308,3.692,.463,white,1)
  f.box(j*B,.569,-.03,.313,.481,.46,stone,14)
 }
 f.box(W,1.933,-.054,.324,3.683,.443,white,1)
}


const left=-72.793,right=-70.291
const soil=0x614b37,stainless=0x747675,plaster=0xddd5c7,patio=0xcec3b4
// Each run of planting and each rail appears both in the mesh and the
// movement bounds. Leave the short center stair and the High approach free.
function edges(b,l,g){
 const f=new Frame(b),r=rng(15124)
 function planter(x,z,w,d,seed){
  if(g){g.rect(f,x,z,w,d);return}
  const p=f.sub(x,z)
  p.box(0,.353,0,w,.469,d,plaster,M.STONE)
  p.box(0,.599,0,w+.027,.066,d+.033,stone,M.STONE)
  p.box(0,.638,0,w-.129,.016,d-.153,soil,M.SOIL)
  if(!l)return
  const wide=w>d,n=Math.round((wide?w:d)/.393)
  for(let j=0;j<n;j++){
   let x=wide?w*((j+.5)/n-.5):0,z=wide?0:d*((j+.5)/n-.5)
   let c=r.pick([0x7c9334,0x8e6643,0xcc8763,0x818735,0x657345,0x796249])
   if(j%3===seed)tuft(p,x,.651,z,.494,.532,c,r)
   else bush(p,x,.652,z,.263,.293,c,r,l,seed===1?0xb96764:0)
   if(l===2&&j%4===1){
    for(let i=0;i<10;i++){
     const q=p.sub(x,z,2.398*i,.652)
     let a=.174+i*.023,h=.503-i*.034
     const v=q.p(0,0,0),t=q.p(a,h,0)
     for(let s of [-1,1])q.b.tri(v,q.p(a*.371,h*.46,s*.046),t,0x638669,18)
    }
   }
  }
 }
 planter(-75.588,-11.866,4.277,.628,1)
 planter(-73.248,-15.343,.787,7.396,2)
 planter(-67.918,-11.98,4.703,.889,2)
 planter(-61.017,-11.864,8.854,.557,0)
 planter(-55.588,-12.252,1.77,1.018,1)
 if(g)g.rect(f,-55.876,-15.462,1.711,5.535)
 else{
  let v=f.sub(-55.676,-14.756,0,E)
  v.box(0,.219,0,1.239,.432,3.617,stone,14)
  v.box(0,.442,0,1.134,.039,3.514,soil,M.SOIL)
  for(let i of [-.811,.775]){
   v.pole(0,i,.446,1.512,.066,0x665443,M.BARK,.034)
   for(let j=0;j<5;j++)bush(v,.346*cos(j*2.4),1.311+.096*j,i+.274*sin(j*2.4),.511,1.011,r.pick([0x476439,0x375637,0x688544]),r,l)
  }
 }
 for(let x of [-72.661,-70.418]){
  if(g){g.rect(f,x,-12.256,.048,1.478,.062);continue}
  for(let z of [-11.695,-12.865])f.pole(x,z,.161,z>-12?.946:1.159,.019,silver,19)
  f.pipe([x,1.106,-11.695],[x,1.327,-12.865],.022,stainless,19)
  f.pipe([x,1.106,-11.695],[x,1.106,-11.461],.022,silver,19)
  f.pipe([x,1.327,-12.865],[x,1.327,-13.088],.022,silver,19)
 }
 for(let [x,w] of [[-68.078,4.317],[-60.719,9.581]]){
  const p=f.sub(x,-12.321)
  if(g){g.rect(p,0,0,w,.036,.042);continue}
  const n=Math.ceil(w/1.326)
  for(let k=0;k<=n;k++)p.pole((k/n-.5)*w,0,.31,1.104,.019,mullion,17)
  for(let i=0;i<6;i++)p.box(0,.684+.147*i,0,w,.009,.012,metal,17)
  p.box(0,1.416,0,w+.027,.051,.056,metal,17)
 }
 if(g)g.rect(f,-63.129,-12.21,4.889,.774)
}
function ground(b,l){
 const f=site(b)
 const d=8.502
 f.box((W+3.822)/2,.237,d/2,W-3.822,.304,d,patio,14)
 // The west approach climbs to the seating level from High.
 f.b.quad(f.p(0,.146,d),f.p(3.822,E,d),f.p(3.822,E,0),f.p(0,.146,0),0xbeb5a7,M.STONE)
 f.b.quad(f.p(0,.146,0),f.p(3.822,E,0),f.p(3.822,E,-.477),f.p(0,.146,-.477),slate,14)
 f.box(2.29,.194,d+.541,4.49,.097,1.096,stone,14)
 // Two treads plus the top landing. A smooth grade follows the nosings.
 for(let i=0;i<3;i++){
  let z=-11.596-i*.378
  let h=.143+(E-.143)*(i+1)/3
  f.box((left+right)/2-X,h-.078,z-Z-.194,right-left+.257,.156,.392,0xdcd6ca,M.STONE)
  f.box((left+right)/2-X,h-.004,z-Z-.023,right-left+.212,.021,.049,slate,14)
 }
 f.box(W/2+3.527,.222,d+.566,W-7.047,.147,1.139,plaster,14)
 if(l){
  for(let j=0;j<26;j++){
   let x=4.161+j*.743
   f.box(x,E+.001,d/2,.011,.001,d,0x988e82)
  }
  for(let j=1;j<12;j++)f.box((W+3.824)/2,E+.001,j*.704,W-3.825,.001,.012,0x988e82)
 }
}
export function high(b,rec,l){
 offices(b,l)
 ground(b,l)
 edges(b,l,null)
 pavilion(b,l)
 cafeShell(b,l)
 furniture151(b,l)
}
export function walls151(g){
 let q=site(null)
 g.rect(q,1.926,-D/2,3.864,D,.158)
 g.rect(q,13.514,-15.059,19.303,9.14)
 g.rect(q,W-.172,-5.323,.377,10.709,.098)
 edges(null,0,g)
 pavilionWalls(g)
}

