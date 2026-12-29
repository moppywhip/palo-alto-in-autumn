// West showroom. Through views along the entrance bay, a high brick
// wing, exposed white trusses, and a lower lighted retail strip.
import {pi,M,cos} from '../palette.js'
import {glazing} from '../display.js'
import {sign,pic} from '../atlas.js'
import {slab} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {bottle,folded,jacket} from '../stanfordMall/merch.js'
import {entryPair} from '../stanfordMall/lease.js'
import {edge} from './leases.js'
import {install} from './structures.js'
import {sides,here,pane,lamps,visit,furnishing,shell} from './promenade.js'
import {rivian as u} from './orchardPlan.js'
import {r1s} from './r1s.js'
const P=pi/2,warm=0xfff6e1,brick=0xe3ba93,dust=0x9d7c5e,stone=0xb7ac9c
const ebony=0x333639,warmGrey=0x888376,white=0xf4f2eb,ash=0xc2935c
const green=0x334640,gray=0x636461,iron=0x4c4d49,black=0x282b2a
const H=6.994,G=3.982,D=23.838,W=13.642,T=21.412

function label(q,x,h,z,l,w=5.44){
 if(!l)return
 sign(q,x,h-.047,z+.008,w,.712,'RIVIAN',0x8f6b51,'Avenir Next',617,10)
 sign(q,x,h,z+.032,w,.712,'RIVIAN',0x292827,'Avenir Next',674,10)
}
export function brickFace(q,a,b,h,l,z=0,y=0,depth=.338){
 pane(q,a,b,h,brick,z,y,depth,M.BRICK)
 if(!l)return
 // Slightly offset raised rowlock courses under a thin metal coping.
 for(let H=.539;H<h;H+=.734)if(H>y){
  for(let t of [-.057,.057])q.box((a+b)/2,H+t,z-.011,b-a,.028,.043,dust,M.BRICK)
  q.box((a+b)/2,H,z-.009,b-a,.094,.079,0xdab18c,M.BRICK)
 }
 if(y===0)q.box((a+b)*.5,.142,z-.062,b-a,.284,.194,stone,M.TRAVERTINE)
}
export function cap(q,w,h){
 q.box(w*.5,h,-.158,w+.035,.114,.435,white,M.METAL)
 q.box(w*.5,h-.085,-.014,w,.056,.118,0xaaa69e,M.METAL)
}
function courtyard(q,_,l){
 const h=7.893
 cap(q,W,h)
 brickFace(q,0,W,h,l,0,5.288)
 brickFace(q,0,2.935,5.288,l)
 brickFace(q,9.971,W,5.288,l)
 glazing(q,6.453,7.036,.116,5.277,4,white,l,-.149,3.181,.068,.251)
 q.box(6.453,.076,-.156,7.044,.152,.389,stone,M.LIMESTONE)
 label(q,7.489,6.371,0,l)
}
function longSide(q,_,l){
 cap(q,D,7.893)
 brickFace(q,0,D,7.893,l,0,5.783)
 brickFace(q,0,2.437,5.783,l)
 brickFace(q,2.437,12.936,.69,l)
 brickFace(q,2.437,12.936,5.783,l,0,3.462)
 brickFace(q,12.936,18.966,5.783,l)
 brickFace(q,23.042,D,5.783,l)
 glazing(q,7.687,10.499,.687,3.462,6,white,l,-.132,2.146,.069,.241)
 glazing(q,21.004,4.079,.033,5.779,2,white,l,-.133,3.483,.071,.258)
 q.box(21.004,5.724,.831,4.244,.122,1.875,white,M.METAL)
 q.box(21.004,5.56,.765,4.098,.064,1.848,0xb6ad95,M.METAL)
 label(q,15.17,6.558,0,l,5.142)
}
function outer(q,k,l){
 const w=k?1.044:4.986
 cap(q,w,7.893)
 brickFace(q,0,w,7.893,l)
}
function entrance(q,rear,l){
 const w=T-W,door=rear?w-u.entry:u.entry
 const bottom=3.75
 glazing(q,(door-u.width/2)*.5,door-u.width/2,0,bottom,1,ebony,l,-.101,2.984,.067,.271)
 const a=door+u.width/2
 glazing(q,(a+w)*.5,w-a,0,bottom,2,ebony,l,-.101,2.984,.076,.224)
 entryPair(q,l,{entry:door,width:u.width},bottom,ebony,-.115,0x9b9c99,false,2.984)
 q.box(w*.5,bottom+.21,-.131,w,.444,.374,white,M.METAL)
 // The setback of the mechanical well reveals a low canopy from the street.
 q.box(w*.5,4.076,-1.238,w,.159,2.772,white,M.METAL)
}
function overhead(q,_,l){
 // The central plant screen is recessed on both faces of the shop.
 slab(q,[[0,0],[W,0],[W,-D],[0,-D]],H,.231,white,M.MATTE)
 slab(q,[[W,-4.986],[T,-4.986],[T,-22.794],[W,-22.794]],G,.155,white,M.MATTE)
 q.box(W+.074,(H+G)*.5,-13.89,.23,H-G,17.869,brick,M.BRICK)
 q.box(W+.079,7.51,-11.9,.242,.729,23.788,brick,M.BRICK)
 q.box(W,7.884,-11.922,.421,.153,D,white,M.METAL)
 q.box(20.149,6.133,-13.837,12.832,2.284,11.882,0x9e9281,M.METAL)
 q.box(20.149,7.271,-13.837,12.913,.128,11.94,0xb5aea3,M.METAL)
 for(let i=0;i<6;i++){
  const t=q.sub(0,-2.101-3.88*i)
  t.box(6.866,6.159,0,13.128,.194,.177,white,M.METAL)
  t.box(6.866,6.91,0,13.133,.167,.186,white,M.METAL)
  if(l)for(let j=0;j<14;j++){
   t.beam([.229+j*.94,j%2?6.898:6.142,0],[.229+(j+1)*.94,j%2?6.142:6.898,0],.063,.071,white,M.METAL)
  }
 }
 q.pipe([10.778,5.895,-23.402],[10.778,5.895,-.278],.275,white,M.METAL,.289,l?14:6)
 if(!l)return
 for(let j=0;j<47;j++)q.box(.151+j*.29,6.989,-11.924,.085,.076,23.229,0xf6f2eb,M.METAL)
 for(let j=0;j<10;j++)q.pipe([10.778,5.895,-22.93+j*2.41],[10.778,5.895,-22.861+j*2.41],.303,0xc9c8bc,M.METAL,.303,12)
 for(let i=0;i<4;i++){
  const e=q.sub(2.248+i*2.921,0)
  e.box(0,4.866,-11.905,.046,.077,22.479,white,M.METAL)
  for(let j=0;j<6;j++){
   const z=-2.101-j*3.88
   e.pole(0,z,4.896,1.287,.014,white,M.METAL,.015,6)
   e.pole(.016,z,4.587,.241,.093,white,M.METAL,.105,8)
   e.pole(.016,z,4.581,.018,.076,warm,M.GLOW,.074,8)
  }
 }
}

function coastalRange(){
 // One continuous piece over the three screen panels. Drawing the fog
 // between successive ridges keeps the far mountains paler than the oaks.
 return pic('ssc.rivian:oakline',775,384,(g,w,h)=>{
  let back=g.createLinearGradient(0,0,0,h)
  back.addColorStop(0,'#57707d')
  back.addColorStop(.49,'#debb90')
  back.addColorStop(1,'#785333')
  g.fillStyle=back;g.fillRect(0,0,w,h)
  g.fillStyle='#fff0bd'
  g.beginPath();g.arc(528,128,39,0,pi*2);g.fill()
  let n=0
  for(let c of ['#958e83','#8a8171','#787060','#48514a','#3b4844','#243334']){
   n++
   g.beginPath();g.moveTo(-1,h)
   for(let x=-1;x<w+4;x+=3)g.lineTo(x,67+38*n+34*cos(.0091*x+n*3.186)+9*cos(x*.049+n*1.411)+7*cos(x*.136-n*2.115)+5*cos(x*.754))
   g.lineTo(w,h);g.closePath();g.fillStyle=c;g.fill()
  }
 })
}
function mirrorPanel(p,l,w){
 p.box(0,1.645,0,w,w*.502,.117,ebony,M.METAL)
 if(l)p.front(0,1.645,.061,w-.059,.495*w-.037,white,M.LIT,coastalRange())
 for(let j of sides)p.box(j*w/6,1.645,.067,.013,.497*w,.02,ebony,M.METAL)
 p.box(0,.39,-.062,w+.416,.734,.772,ash,M.MAPLE)
 p.box(0,.751,-.062,w+.438,.043,.8,0x785736,M.MAPLE)
}
function workbench(p,l,w,d){
 p.box(0,.793,0,w,.073,1.111,0x43443f,M.MATTE)
 for(let x of [-1.844,-.163,1.844])for(let s of sides){
  p.box(x,.379,.437*s,.074,.759,.063,ebony,M.METAL)
 }
 for(let i=-2;i<=2;i++)for(let side of sides){
  const q=p.sub(.798*i,side*.745)
  q.pole(0,0,.467,.057,.209,i%2===0?warmGrey:ebony,M.FABRIC,.22,l?19:8)
  for(let j of [-1,1])for(let k of sides)q.box(.113*j,.237,.112*k,.032,.474,.037,white,M.METAL)
  if(l&&side===1){
   q.box(0,.837,-.528,.407,.023,.344,0xc9bcaa,M.MATTE)
   q.box(0,.85,-.528,.366,.009,.303,white,M.MATTE)
   q.box(.203,.865,-.411,.114,.014,.021,0xde9e3b,M.MATTE)
  }
 }
 if(l)for(let i=0;i<3;i++)bottle(p.sub(i*.133-.771,-.317,0,.831),[white,ebony,green][i],l,1.145,0,ebony)
}
const kit=[0xe6dacb,0x464c4b,0x798074,0x50637b,0x212526]
function gear(p,l,w){
 p.box(0,1.272,-.224,w,2.545,.091,0xc5935f,M.MAPLE)
 for(let i of [0,1,2]){
  let x=(i-1)*w/3
  p.box(x,.271,0,w/3-.014,.539,.551,ash,M.MAPLE)
  for(let y of [.559,1.956,2.465])p.box(x,y,-.012,w/3,.042,.532,ash,M.MAPLE)
  if(!l)continue
  if(i===1)for(let j of [0,1,2]){
   let y=.868+j*.378
   p.box(0,y,-.011,w/3,.041,.538,ash,M.MAPLE)
   for(let m=0;m<6;m++)bottle(p.sub((m-2.5)*.176,.115,0,y+.022),kit[(m+j)%5],l,1.34,2,ebony)
  }
  else{
   p.box(x,1.814,.099,w/3,.028,.032,iron,M.METAL)
   for(let j=0;j<7;j++)jacket(p.sub(x-.587+j*.174,.061,1.418,1.079),kit[(i+j)%5],l,.966,.129)
  }
  for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)folded(p.sub(0,0,0,1.982+.082*k),x+j*.402,.041,kit[(i+j+2)%5],l)
 }
}
function materials(p,l,w){
 p.box(0,1.411,-.223,w,2.803,.094,white,M.MATTE)
 p.box(0,.546,0,w,.876,.444,ash,M.MAPLE)
 const paint=[0x284339,0xaeb6b4,0xd5d8c9,0x7e7874,0x1b2121,0x3385a2,0x7b3731]
 for(let i=-3;i<=3;i++){
  p.box(i*.462,1.831,-.103,.371,.911,.139,paint[i+3],58)
  if(l){
   p.front(i*.462,1.266,-.144,.211,.049,gray,M.MATTE)
   p.box(i*.462,1.009,.061,.337,.043,.242,kit[(i+3)%5],M.FABRIC)
  }
 }
}
function island(q,l,w,d){
 for(let s of sides)q.box((w*.5-.244)*s,.401,0,.112,.804,d-.142,ash,M.STRIP_OAK)
 q.box(0,.82,0,w,.092,d,ash,M.MAPLE)
 if(!l)return
 for(let j=-1;j<=1;j++){
  for(let i=-3;i<=3;i++)bottle(q.sub(i*.193+.426,.188*j,0,.869),kit[(i+3)%kit.length],l,1.441,2,ebony)
  folded(q.sub(0,0,0,.869+(1+j)*.084),-.683,0,kit[j+3],l,.467)
 }
}
function partition(q,l,w,d){
 q.box(0,2.114,-.021,w,4.228,d-.033,white,M.MATTE)
 q.box(.352,1.294,d*.5,1.328,2.581,.076,0xa89f8d,M.STUCCO)
 q.box(.371,1.28,d*.5+.043,1.199,2.556,.103,0xbea886,M.MAPLE)
 q.box(.822,1.186,d*.5+.14,.042,.435,.054,black,M.METAL)
}
export function space(plan){
 shell(plan,u,{front:8,height:0,more:{4:[T-W-u.entry,u.width]},paving:M.TERRAZZO,scale:5.86,finish:0xb1a99c})
 plan.envelope(u.path,'#caaa89')
 const place=(i,fn,k=0)=>install(plan,edge(u.q,u.p,i),fn,k,25.571)
 place(0,courtyard)
 place(1,outer)
 place(2,entrance,false)
 place(3,(q,k,l)=>pane(q,0,17.828,G,white,-.034,0,.152,M.MATTE))
 place(4,entrance,true)
 place(5,outer,1)
 place(6,courtyard)
 place(7,longSide)
 install(plan,u.q,overhead,null,33.179)
 const put=(...a)=>furnishing(plan,u,...a)
 put(5.729,-13.329,1.325,5.17,2.117,(p,l)=>r1s(p,{paint:0x21433a},l))
 put(5.622,-4.22,.016,4.235,1.945,workbench)
 put(.836,-4.549,-P,3.624,.819,mirrorPanel)
 put(11.572,-12.772,-P,9.946,3.52,partition)
 put(9.391,-10.24,P,4.123,.666,gear)
 put(13.719,-12.315,-P,4.257,.676,materials)
 put(19.836,-12.333,P,2.275,.928,island)
 put(5.821,-19.316,0,2.453,.921,island)
 put(17.829,-16.951,-P,2.493,1.115,island)
 put(10.554,-22.713,pi,4.026,.622,gear)
 put(20.821,-8.91,P,3.631,.748,materials)
 for(let [x,z]of [[1.033,-1.565],[12.745,-7.165],[.912,-18.426],[1.126,-6.976],[10.382,-18.973],[20.523,-19.805]]){
  put(x,z,0,.636,.669,(q,l)=>leafPot(q,l,1.215,stone))
 }
 for(let x of [2.246,5.168,8.09,11.01])for(let i=0;i<6;i++){
  const z=-2.101-i*3.88
  if(x<10||z< -18||z> -7)plan.light(...here(u.q,x,z),5.916,.935)
 }
 for(let x of [14.849,17.12,19.544])lamps(plan,u,[[x,-6.141,x,-21.78,7]],3.907,.099,white)
 visit(plan,u,[[4.438,-8.998,-1.182,30],[3.66,-13.241,-.167,22],[8.174,-9.926,1.704,29],[16.194,-9.168,2.653,35],[17.961,-13.137,-2.148,21],[4.723,-17.996,-.697,26]])
}
