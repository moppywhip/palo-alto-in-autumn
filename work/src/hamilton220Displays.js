// Optical displays in the former Hamilton gallery. A low rotating
// tower, six wall-mounted lens boards, two hanging storefront exhibits
// and a fitting area use individual pairs of glasses. Distances in m.
import {M,pi,TAU,rng,sin} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {framePair} from './university415Frames.js'
import {sides} from './hamilton220Plan.js'

export const navy=0x253449,azure=0x315981,ice=0xe9eced,brass=0xbc9964,oak=0xa67d55,walnut=0x7e573d
export const lamp=0xfff8dd,grey=0x727372,m=M.METAL
const iron=0x373431,silver=0xb9bbbc,candy=0xb34659,blue=0x3f939d
const groups=[
 ['PRODESIGN','BEVEL',0x384653],['MASUNAGA','ZERO G',0x785140],
 ['OVVO','MINIMA',0x526f73],['l.a.Eyeworks','WOOW',0x943648],
 ['TOM FORD','PRADA',0x514039],['PERSOL','RAY-BAN',0x7f3027],
 ['BURBERRY','PAUL SMITH',0x2b353e],['OAKLEY','NIKE VISION',0x343939]
]
export function eyesLogo(q,l,w,onWall=false){
 const hue=onWall?navy:ice
 const k=w/2.517,g=q.sub(-1.009*k,0)
 if(l){
  for(let s of sides)for(let i=0;i<11;i++){
   const pt=i=>{
    const x=i/5.5-1
    return [.195*k*x,k*s*.114*(1-x*x),.008]
   }
   g.beam(pt(i),pt(i+1),.012*k,.008,hue,m)
  }
  g.disk(0,0,.014,.076*k,.076*k,0x6eafc3,m,20)
  g.disk(.007*k,0,.017,.049*k,.049*k,onWall?navy:0x1b304a,M.GLAZE,18)
  g.disk(.014*k,.026*k,.019,.012*k,.014*k,ice,M.MATTE,9)
 }
 sign(q,.232*k,.048*k,.007,2.035*k,.186*k,'PALO ALTO EYES',hue,'Sans',511,6,!onWall)
 if(l)sign(q,.238*k,-.102*k,.009,1.028*k,.071*k,'OPTOMETRY',hue,'Sans',544,22)
}
function poster(i){
 // A pair of miniature landscapes painted for the sunglass displays.
 return pic('Hamilton dusk '+i,220,295,(g,w,h)=>{
  const r=rng(220+i*73),blush=i?'#dd865c':'#4b7784'
  const paper=i?'#f7dfb8':'#e4d6bc'
  g.fillStyle=paper;g.fillRect(0,0,w,h)
  g.fillStyle=blush;g.fillRect(9,9,w-18,229)
  g.fillStyle='#ffe1ac';g.beginPath();g.arc(i?61:154,67,28,0,TAU);g.fill()
  for(let k=0;k<4;k++){
   g.fillStyle=(i?['#ce654c','#a54135','#52494a','#253240']:['#85b9b3','#38737a','#365163','#243049'])[k]
   g.beginPath();g.moveTo(9,238)
   for(let x=9;x<210;x+=5)g.lineTo(x,146+24*k+21*sin(.021*x+k)+7*sin(.079*x+.21*k)+r()*4)
   g.lineTo(209,238);g.fill()
  }
  for(let j=0;j<8;j++){
   const x=i?178-j*7.4:33+j*8.4
   g.fillStyle='#2a3440';g.fillRect(x,53+j*14,3,218-(53+j*14))
   for(let k=0;k<14;k++){
    const d=24+j*14+k*3.76,rise=2+k*.9
    g.beginPath();g.moveTo(x+1,d-rise*.733);g.lineTo(x+rise+4,d+rise)
    g.lineTo(x-rise,d+rise);g.fill()
   }
  }
  for(let j=0;j<390;j++){
   g.fillStyle=r.pick(['#ffd8b325','#0e264039','#eeebe03d']);g.fillRect(r()*w,r()*h,2,2)
  }
  textFit(g,i?'SUNGLASSES':'SPORT EYEWEAR',110,268,177,13,'Sans',667,'#233144',4)
 })
}
function tags(q,x,y,z,t,w=.17,h=.024){
 q.box(x,y,z,w+.017,h+.028,.011,ice,M.MATTE,15)
 sign(q,x,y,z+.008,w,h,t,iron,'Sans',588,4)
}
function sample(q,key,sun,i=-1,col=0,detail=2){
 framePair(q,detail,key,sun,i,col)
}
export function eyeGlass(q,l,j){
 // Cables suspend the display. Keep the view through the central lens.
 const s=j?1:-1,t=q.sub(.224*s,0)
 for(let u of sides){
  q.pole(.88*u,-.628,.611,2.371,.01,silver,m,.01,7)
  q.box(.879*u,2.889,-.627,.169,.034,.064,silver,m)
 }
 q.box(0,.513,-.506,2.119,.974,.511,oak,M.MAPLE)
 q.box(0,.462,-.304,2.138,.811,.137,j?navy:0x926749,M.PLANK)
 q.box(0,1.014,-.481,2.164,.058,.656,0xf0ecde,M.TRAVERTINE)
 q.front(0,.949,-.227,2.069,.018,lamp,M.GLOW)
 for(let i=-1;i<=1;i++){
  q.box(.696*i,.515,-.771,.686,.764,.027,i%2?walnut:oak,M.MAPLE)
  q.box(.696*i,.804,-.796,.158,.023,.029,brass,m)
 }
 if(!l)return
 const a=t.sub(.427*s,-.571)
 a.box(0,1.851,0,.647,.874,.031,brass,m)
 const graphic=poster(j)
 a.front(0,1.851,.018,.628,.849,ice,M.SIGN,graphic)
 a.sub(0,0,pi).front(0,1.851,.019,.621,.845,ice,M.SIGN,graphic)
 for(let x of [-.222,.222])a.pole(x,0,2.275,.618,.003,grey,m,.003,5)
 const u=t.sub(-.592*s,-.465)
 u.ring(0,1.703,0,.519,.519,.019,brass,m,52,0,TAU)
 u.ring(0,1.703,-.018,.519,.519,.018,walnut,m,52,0,TAU)
 u.pole(0,-.013,1.04,.153,.017,brass,m)
 u.pole(0,-.013,2.23,.68,.005,brass,m)
 const r=rng(87+j*773)
 for(let k=0;k<3;k++){
  let y=1.388+.287*k,w=k===1?1.061:k===0?.852:.944
  u.box(0,y,0,w,.024,.196,0xcbd9d7,M.GLAZE)
  u.front(0,y,.099,w,.009,brass,m)
  for(let i=-1;i<=1;i++){
   const x=i*w*.358
   u.pole(x,.014,y+.012,.047,.042,ice,m,.042,10)
   sample(u.sub(x,.034,r.b(-.109,.109),y+.059),7741+j*114+k*9+i,j||k===0,j?-1:k===0?4:6,0,l)
  }
 }
 for(let i=0;i<4;i++){
  const x=s*(.218+.184*i)
  q.box(x,1.116,-.388,.16,.146,.142,i===3?azure:ice,M.LIMESTONE)
  sample(q.sub(x,-.346,r.b(-.15,.15),1.19),2748+j*71+i,i!==3||j,-1,0,l)
 }
 tags(q,.486*s,1.094,-.182,j?'PERSOL':'OAKLEY',.263,.041)
 sign(q,0,.497,-.229,1.266,.102,j?'PALO ALTO EYES':'OPTOMETRY',ice,'Sans',547,4)
 if(l===2){
  // Subtle stocking differences. A frame on a card, a folded brochure,
  // and a second pair laid slightly askew on its cleaning cloth.
  tags(q,-.451*s,1.077,-.234,j?'PRADA':'NIKE VISION')
  for(let i=0;i<3;i++){
   const o=q.sub(s*(-.304+i*.158),-.271,.089*i)
   o.flat(0,1.047,0,.147,.147,i===1?blue:0xe4dbc1,M.FABRIC)
   sample(o.sub(0,.031,.035,1.048),24933+i+j*61,i!==0)
  }
 }
}
function wallPost(t,l,w,index){
 const [first,second,dark]=groups[index]
 const window=index===5,sun=window||index===7,n=4
 const spacing=(w-.202)/n,r=rng(9821+index*9)
 // Rods in the first three bays, shallow ledges in the others.
 const shelf=index>2
 const part=w*.239,z=.283
 t.box(0,.363,.191,w,.613,.362,dark,M.MAPLE)
 t.box(0,.712,.228,w+.031,.085,.442,0xdac4a4,M.TRAVERTINE)
 t.box(0,1.511,.063,w,1.831,.096,ice,M.MATTE)
 t.box(0,2.26,.111,w,.159,.172,dark,m)
 t.box(0,2.352,.198,w+.042,.042,.353,0xc19460,m)
 if(!l)return
 for(let s of sides){
  t.box(s*part,.398,.381,w*.485,.523,.029,oak,M.MAPLE)
  t.box(s*.104,.555,.418,.092,.009,.038,brass,m)
  t.box(s*(w*.5-.019),1.502,.186,.034,1.715,.267,brass,m)
  sign(t,s*part,2.264,.201,w*.397,.069,s===1?first:second,ice,'Sans',648,5)
 }
 t.front(0,2.173,.255,w-.063,.016,lamp,M.GLOW)
 const count=index===5?5:6
 if(!shelf)for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*spacing
  t.pole(x,.156,.771,1.391,.008,silver,m,.009,6)
  for(let k=0;k<2;k++)t.box(x,.801+1.324*k,.141,.032,.036,.085,grey,m)
 }
 const color=sun?[iron,0x551e26,0x414752,0x553325]:[brass,silver,navy,0x782430,0x347780,0x454354]
 for(let k=0;k<count;k++){
  const y=.879+k*.211
  if(shelf){
   t.box(0,y-.015,.216,w-.055,.016,.214,0xa8b7b4,M.GLAZE)
   t.front(0,y-.011,.324,w-.057,.005,0x4e635e,m)
  }
  for(let j=0;j<n;j++){
   const x=(j-(n-1)*.5)*spacing
   if(!shelf)t.box(x,y-.012,.207,.021,.01,.134,grey,m)
   if((k===2||k===5)&&r()<.24)continue
   const p=t.sub(x+r.b(-.014,.014),shelf?z:.236,r.b(-.096,.091),y-.008)
   if(l===2||shelf)sample(p,4324+index*172+k*11+j,sun,-1,j%3?r.pick(color):0,l)
   if(l===2&&k%3===0&&j%2===0){
    p.front(.075,-.016,.012,.031,.017,0xe8d8c2,M.MATTE)
    p.front(.075,-.017,.014,.021,.007,0x9b8e75,m)
   }
  }
 }
 if(window){
  t.front(0,1.999,.123,w-.079,.241,navy,M.MATTE)
  sign(t,0,1.987,.133,w*.725,.066,'SUN',ice,'Sans',589,16)
 }
}
export function displays(f,l){
 const west=(z,i)=>wallPost(f.sub(28.925,z,-pi/2),l,1.318,i)
 for(let [z,i]of [[1.237,0],[2.613,1],[4.003,2],[6.486,4],[7.884,5],[9.301,3]])west(z,i)
 wallPost(f.sub(36.611,4.822,pi/2),l,1.26,6)
 wallPost(f.sub(36.611,6.19,pi/2),l,1.26,7)
 {
  const q=f.sub(28.916,5.254,-pi/2)
  q.box(0,1.372,.016,.857,1.843,.139,walnut,M.MAPLE)
  q.front(0,1.371,.089,.803,1.796,0xced4d4,M.CHROME)
  for(let x of sides)q.front(x*.387,1.397,.106,.009,1.66,lamp,M.GLOW)
 }
}
export function turntable(q,l){
 // Small carousel of acetate frames, pinning strips on both sides.
 q.box(0,.386,0,1.118,.662,.861,navy,m)
 q.box(0,.733,0,1.181,.061,.906,oak,M.MAPLE)
 q.pole(0,0,.766,.81,.28,0x807966,m,.257,16)
 if(!l)return
 const r=rng(7209)
 for(let i=0;i<6;i++){
  const p=q.sub(0,0,pi*i/3+.176).sub(0,.254)
  p.box(0,1.147,0,.302,.741,.027,i%2?0xd7b79e:0xe4e0c9,M.STONE)
  for(let j=0;j<4;j++){
   const y=.814+.177*j
   p.box(0,y+.007,.055,.071,.013,.098,brass,m)
   if(l>1||j%2)sample(p.sub(0,.079,r.b(-.051,.051),y+.014),3341+i*74+j,false,j===1?1:-1,r.pick([azure,iron,candy,blue,brass]),l)
  }
 }
 q.pole(0,0,1.532,.034,.355,brass,m,.342,16)
 q.pole(0,0,1.561,.101,.339,navy,m,.342,16)
 sign(q,0,1.612,.352,.415,.056,'COLOR',ice,'Sans',652,5)
}
