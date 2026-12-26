// 518 Bryant and the restaurant on Centennial Walk. Build the front bays,
// service wing, north wall, rear wing and terrace from independent frames.
import {Frame,segment,up,unit} from './mesh.js'
import {pi,TAU,cos,sin,hypot,min,max,abs,round,ceil,floor,mix,clamp,tint,blend,rng,M} from './palette.js'
import {front,shops,shopWalls} from './bryantShops.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,course,reveal,pane,door,shade,blade,canopy} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft,greens} from './garden.js'
const chalk=0xefece3,charcoal=0x242427,coal=0x393433,navy=0x19354b,copper=0xb78851
const side=b=>new Frame(b,159.79,46.62,pi)
const west=b=>new Frame(b,131.05,54.95,pi/2)
const lamp=0xffd595
export function ettanWalls(g){
 shopWalls(g)
 g.rect(side(null),5.321,.376,9.511,.796,.071)
 g.rect(side(null),15.79,1.219,7.557,2.547,.076)
 g.rect(side(null),19.658,1.978,.975,.135,.072)
 g.rect(side(null),27.011,1.21,3.523,2.44,.075)
 g.rect(west(null),-2.101,1.385,17.098,2.76,.108)
 for(let [x,z]of stools)g.rect(west(null),x,z,.469,.463,.056)
}
function profile(f){
 const v=(x,y)=>f.p(x,y,0)
 f.b.quad(v(0,6.526),v(9.54,6.526),v(9.54,7.19),v(5.289,8.291),chalk,M.STUCCO)
 f.b.tri(v(0,6.526),v(5.289,8.291),v(0,6.749),chalk,M.STUCCO)
 f.box(19.072,6.842,-.129,19.337,.656,.258,chalk,M.STUCCO)
}
export function ettan(b,r,l){
 shops(b,l)
 const f=side(b),k=west(b)
 dining(b,l)
 new Frame(b,131.05,63.28).front(14.37,3.289,0,28.74,6.58,chalk,M.STUCCO)
 service(f,l)
 shaped(k,l)
 patio(b,l)
 profile(f)
 const back=new Frame(b,159.79,63.28,pi)
 profile(back)
}

function light(q,l){
 q.box(0,1.969,.075,.192,.458,.181,coal,M.METAL)
 if(l){
  q.front(0,1.969,.174,.162,.399,lamp,M.GLOW)
  q.box(0,1.969,.176,.012,.453,.021,bronze,M.METAL)
 }
}
// Large double-arm cast-metal street sconces retained from an earlier renovation.
function longLamp(q,l){
 const c=0x414233,z=.773
 for(let y of [4.924,5.577])q.pole(0,.032,y,.169,.094,c,M.METAL)
 q.pipe([0,5.65,0],[0,5.65,z],.061,c,M.METAL,.059,8)
 const path=[[0,5.014,.065],[0,5.024,.26],[0,5.11,.39],[0,5.399,.457],[0,5.567,.541],[0,5.607,z]]
 path.forEach((p,j)=>{if(j)q.pipe(path[j-1],p,.037,c,M.METAL,.042,7)})
 q.pole(0,z,5.295,.678,.072,c,M.METAL,.063,9)
 q.pole(0,z,5.909,.134,.086,c,M.METAL,.141,8)
 q.pole(0,z,6.036,.376,.127,lamp,M.GLOW,.222,8)
 q.pole(0,z,6.404,.191,.256,c,M.METAL,.035,8)
 if(l){
  q.ball(0,5.312,z,.077,c,M.METAL)
  for(let y of [5.627,5.856,6.041])q.pole(0,z,y,.046,.144,c,M.METAL,.132,11)
  for(let j=0;j<8;j++){
   let a=TAU*j/8
   q.pipe([.138*cos(a),6.031,z+.138*sin(a)],[.239*cos(a),6.43,z+.239*sin(a)],.012,c,M.METAL,.014,4)
  }
 }
}
const jaali=()=>pic('indigo jaali',128,128,(g,w,h)=>{
 g.lineWidth=6;g.strokeStyle='#fff'
 for(let n=0;n<=2;n++)for(let m=0;m<=2;m++){
  let x=n*64,y=m*64
  for(let k=0;k<2;k++){
   g.save();g.translate(x,y);g.rotate(pi*k/4);g.strokeRect(-22,-22,44,44);g.restore()
  }
  g.beginPath();g.arc(x,y,8,0,TAU);g.stroke()
 }
})
function tile(q,x,y,z,w,h,l,c=navy,stone=false){
 if(!l||stone)q.front(x,y,z-.006,w,h,tint(c,.876),M.STONE)
 if(!l)return
 let a=ceil(w/.572),b=ceil(h/.572)
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){
  q.front(x+w*((i+.5)/a-.5),y+h*((j+.5)/b-.5),z,w/a,h/b,stone?0x59889c:c,M.SIGN,jaali())
 }
}
function etched(q,x,y,z,w,h,l){
 glazing(q,x,w,y,y+h,3,iron,l,z,y+h*.732,.044,.653)
 if(l===2){
  q.box(x,y+h*.393,z+.044,w,.037,.048,iron,M.METAL)
  q.box(x,y+h*.732,z+.079,w,.021,.056,0x937154,M.METAL)
 }
}


// The narrow mission chimney rises from the gable rather than the corner.
function chimney(f,l){
 const q=f.sub(5.307,0)
 q.box(0,7.813,.006,1.117,2.291,.734,chalk,M.STUCCO)
 course(q,0,6.78,.057,1.265,chalk,[[0,.145,.367],[-.13,.126,.267],[-.246,.107,.156]])
 q.box(0,8.77,0,1.272,.116,.888,0xcbb491,M.STONE)
 q.box(0,9.24,0,1.127,.856,.864,chalk,M.STUCCO)
 for(let [x,z,a] of [[0,.437,0],[0,-.437,pi],[-.564,0,pi*.5],[.564,0,-pi*.5]]){
  const g=q.sub(x,z,a)
  g.arch(0,8.91,0,.457,.577,0x473b2d,M.STUCCO,12)
  if(l)g.ring(0,9.247,.01,.23,.23,.064,0xe3dbc6,M.STUCCO)
 }
 q.box(0,9.635,0,1.219,.075,.97,0xe4cfab,M.STONE)
 for(let s of [-1,1]){
  q.beam([-.702,9.661,.556*s],[0,9.923,.556*s],.086,.131,0xaf6f48,M.TILE)
  q.beam([0,9.923,.556*s],[.702,9.661,.556*s],.086,.131,0xaf6f48,M.TILE)
  q.b.quad(q.p(s*.708,9.678,-.548),q.p(s*.708,9.678,.548),q.p(0,9.94,.548),q.p(0,9.94,-.548),0xa76848,M.TILE)
 }
}
function roomDoor(f,l){
 const q=f.sub(22.89,0),w=4.94,H=5.965,D=1.579
 const n=reveal(q,0,w,.145,H,D,navy,M.STUCCO)
 q.flat(0,.164,-D/2,w,D,0x4f7581,M.STONE)
 n.box(0,3.052,-.118,w,.497,.231,navy,M.TILE)
 entry(n,-.239,0,2.272,2.871,0x272331,l,'518',true,2.382)
 for(let [x,width] of [[-1.919,1.087],[1.685,1.569]])etched(n,x,.166,0,width,2.703,l)
 for(let i=-1;i<=1;i++)etched(n,i*1.644,3.283,0,1.628,2.707,l)
 for(let s of [-1,1]){
  const v=q.sub(s*w*.5,-D/2,s*pi*.5)
  tile(v,0,3.084,.019,D,5.773,l,navy,true)
  tile(q,s*(w*.5+.171),3.077,.027,.336,5.848,l,navy,true)
  q.box(s*(w*.5+.177),3.07,.03,.388,5.938,.05,charcoal,M.METAL)
 }
 tile(q,0,H-.183,.086,w+.7,.408,l,navy,true)
 q.box(0,H+.058,.043,w+.791,.134,.222,navy,M.METAL)
 if(l)for(let s of [-1,1])tile(q,s*(w*.5+.171),3.021,.076,.339,5.701,l,navy,true)
}

function service(f,l){
 // The former roll-up bay is now an inset double-height entrance.
 const wall=(a,b,h=6.61)=>f.front((a+b)/2,h*.5,0,b-a+.002,h,chalk,M.STUCCO)
 wall(0,20.42)
 wall(25.36,28.74)
 f.front(22.89,6.281,0,4.954,.634,chalk,M.STUCCO)
 f.box(18.452,7.13,0,20.619,.119,.221,charcoal,M.METAL)
 f.box(18.452,7.029,.024,20.621,.044,.164,coal,M.METAL)
 chimney(f,l)
 f.arch(1.133,4.143,.018,1.654,1.977,0x555252,M.WINDOW,21)
 f.ring(1.133,5.298,.043,.831,.831,.072,iron,M.METAL)
 pane(f,1.133,1.641,4.143,5.298,3,iron,23,l,.042,4.927)
 for(let x of [3.436,7.628,12.283]){
  let w=x>10?3.35:2.968
  pane(f,x,w,4.204,5.499,3,iron,M.WINDOW,l,.033,5.134,.052)
  f.box(x,4.137,.097,w+.139,.122,.266,0xc3b197,M.STUCCO)
 }
 f.box(5.321,.357,.336,9.452,.474,.776,0xc4ac8c,M.CONCRETE)
 f.box(5.321,.591,.376,9.511,.091,.796,0xe2d5ba,M.STONE)
 f.flat(5.321,.643,.417,9.221,.507,0x635143,M.SOIL)
 if(l){
  let r=rng(1384)
  for(let j=0;j<22;j++)tuft(f,.886+j*.417,.637,.4,.668,r.b(.289,.634),r.pick(greens),r)
  for(let j=0;j<4;j++)bush(f,1.581+2.32*j,.612,.427,.492,r.b(.716,1.284),0x60713a,r,l)
 }
 const w=f.sub(10.689,.041)
 w.box(0,1.443,0,1.125,2.557,.062,0x655f58,M.METAL)
 w.box(.374,1.184,.079,.037,.212,.037,silver,M.METAL)
 w.box(-1.019,1.747,.075,.473,.666,.142,0x978b71,M.METAL)
 if(l){
  w.box(-1.023,1.778,.157,.337,.053,.034,silver)
  for(let x of [-1.136,-.952])w.pole(x,.178,.145,1.58,.027,0x594a38,M.METAL)
 }
 for(let x of [12.565,14.294,17.071,19.203,26.465,27.712]){
  let trellis=x===14.294||x===17.071
  if(trellis)tile(f,x,1.477,.047,1.679,2.631,l,charcoal,true)
  else pane(f,x,.918,.948,2.586,2,iron,M.WINDOW,l,.04,2.032,.033)
 }
 for(let x of [19.194,26.132])pane(f,x,.877,3.713,5.361,2,iron,M.WINDOW,l,.06,4.774,.029)
 for(let [x,d]of [[15.706,5.254],[27.118,2.844]]){
  f.box(x,3.139,.264,d,.128,.631,charcoal,M.METAL)
  if(l)for(let k=-1;k<=1;k++)f.beam([x+k*d*.41,3.126,.535],[x+k*d*.41,2.77,.039],.061,.065,iron,M.METAL)
 }
 roomDoor(f,l)
 for(let x of [2.281,9.583,16.038,27.927])longLamp(f.sub(x,.057),l)
 for(let x of [11.518,18.39,19.885,25.981,27.442])light(f.sub(x,0),l)
 const signpost=f.sub(28.488,.546,pi/2)
 signpost.box(0,6.114,0,.644,2.917,.258,0x333538,M.METAL)
 if(l){
  for(let y of [5.093,7.208])f.box(28.488,y,.296,.116,.117,.574,charcoal,M.METAL)
  for(let d of [-1,1]){
   let q=signpost.sub(0,0,d>0?0:pi)
   for(let [i,L] of [...'ETTAN'].entries())sign(q,0,7.087-i*.479,.134,.311,.343,L,paper,'Sans',440,2,true)
  }
 }
}


function shaped(k,l){
 const pts=[[-8.331,7.146],[-7.416,7.146],[-6.193,8.074],[6.174,8.074],[7.395,7.146],[8.331,7.146]]
 for(let j=0;j<pts.length-1;j++){
  const [x,y]=pts[j],[X,Y]=pts[j+1]
  k.b.quad(k.p(x,5.587,0),k.p(X,5.587,0),k.p(X,Y,0),k.p(x,y,0),chalk,M.STUCCO)
  k.beam([x,y,.013],[X,Y,.013],.192,.226,charcoal,M.METAL)
  if(l)k.beam([x,y-.113,.057],[X,Y-.113,.057],.031,.126,coal,M.METAL)
 }
 const wall=(a,b,y,t)=>k.front((a+b)*.5,(y+t)*.5,0,b-a,t-y,chalk,M.STUCCO)
 const centers=[-6.704,-4.553,-1.931,.22,2.813,4.964]
 let u=-8.332
 for(let x of centers){
  const w=1.79
  wall(u,x-w/2,0,5.651)
  let v=k.sub(x,0)
  wall(x-.895,x+.895,2.851,3.282)
  const q=reveal(v,0,w,3.282,5.607,.23,charcoal)
  etched(q,0,3.282,0,w,2.325,l)
  const low=reveal(v,0,w,.161,2.855,.176,charcoal)
  entry(low,0,0,w,2.843,iron,l,0,true,2.399)
  if(l){
   for(let s of [-1,1]){
    low.box(.367*s,1.282,.072,.025,2.22,.047,iron,M.METAL)
    v.pipe([.834*s,6.195,.049],[s*.938,5.559,.705],.014,iron,M.METAL,.014,6)
    v.pipe([s*.946,5.552,.701],[s*.971,3.267,.047],.014,iron,M.METAL,.013,5)
   }
   v.box(0,3.023,.103,1.875,.143,.27,charcoal,M.METAL)
   v.pipe([-.848,3.073,.292],[.848,3.073,.292],.071,0x534b49,M.METAL,.079,8)
   shade(v,0,6.301,2.041,.015,.697,0x313037,l,'','Sans',0,.868,.074)
   for(let y of [1.299,1.881])low.box(0,y,.065,1.696,.03,.033,iron,M.METAL)
  }
  u=x+w*.5
 }
 wall(u,8.337,0,5.619)
 door(k,7.062,.029,1.074,2.363,iron,l,'',false,23)
 for(let x of [-7.967,-3.248,1.52,6.263])longLamp(k.sub(x,.075),l)
 for(let x of [-7.967,-5.627,-3.248,-.846,1.52,3.891,6.263])light(k.sub(x,.012),l)
}



// Both dining rooms and the terrace use the same tables for rendering and
// for the actors. The seats face along +Z in each chair's own frame.
const stools=[[-10.855,2.994],[-10.856,5.345],[-10.855,7.664]]
const terrace=b=>west(b).sub(0,0,0,.159)
export function patioTables(b,table,seat){
 const f=terrace(b)
 for(let [j,x] of [-8.813,-5.503,-2.173,1.193,4.501].entries()){
  const q=f.sub(x,1.235,j===0?.067:0)
  table?.(q,true)
  for(let d of [-1,1])seat?.(q.sub(.769*d,0,pi*.5*d),j,d)
 }
 const q=f.sub(-9.557,-1.86)
 table?.(q,true)
 for(let d of [-1,1])seat?.(q.sub(0,.776*d,d===1?pi:0),5,d)
 for(let i=0;i<2;i++){
  const p=side(b).sub(14.021+i*3.253,1.261,0,.159)
  table?.(p,true)
  for(let d of [-1,1])seat?.(p.sub(.757*d,0,pi*.5*d),6+i,d)
 }
}
function place(q,l,outdoor){
 const c=outdoor?0xbb8c5c:0x94795d
 q.box(0,.751,0,.977,.081,.945,outdoor?c:0xb0a290,outdoor?M.PLANK:M.STONE)
 if(!l)return
 for(let x of [-.39,.39])q.box(x,.352,0,.113,.72,.874,c,M.PLANK)
 for(let s of [-1,1]){
  q.pole(.276*s,0,.794,.022,.132,navy,M.STONE,.145,12)
  if(l>1){
   q.pole(.276*s,0,.816,.006,.128,0x596e8b,M.STONE,.11,14)
   q.box(.277*s,.802,.207*s,.236,.029,.082,0xb9a57f,M.FABRIC)
   q.pole(.171*s,.33*s,.795,.152,.042,0x829399,M.CHROME,.056,9)
   q.pole(.171*s,.33*s,.948,.006,.056,silver,M.METAL,.056,9)
   for(let j=0;j<2;j++)q.box(.277*s,.798,-(.171+j*.053)*s,.206,.012,.02,silver,M.CHROME)
  }
 }
 q.pole(0,.051,.794,.049,.051,copper,M.METAL,.057)
 q.pole(0,.051,.843,.073,.048,lamp,M.GLOW)
}


const canopies=[
 [0x953237,0xec9951,0x23172a],[0x274771,0xfff0b2,0x6e9db3],
 [0x248075,0xffcd67,0x243c3c],[0xf28f1e,0xd83012,0xffe3a9],
 [0x784370,0xf5d68c,0xe78d75],[0x81b7d5,0xfe6036,0x163357]
]
// A flower printed down each fabric panel. Cut and bend each print into
// three radial tiers. The umbrellas hang with their points facing down.
function parasol(v,l,c){
 const [cloth,accent,binding]=canopies[c]
 let u=pic('paisley'+c,64,82,(g,w,h)=>{
  let css=k=>'#'+k.toString(16).padStart(6,'0')
  g.fillStyle=css(cloth);g.fillRect(0,0,w,h)
  g.fillStyle=css(binding);g.fillRect(0,0,w,7);g.fillRect(31,0,2,h)
  for(let i of [12,34,56,78])for(let j of [10,32,54]){
   g.fillStyle=css(accent)
   g.save();g.translate(j,i)
   for(let k=0;k<6;k++){
    g.beginPath();g.ellipse(0,-5,2.3,4.6,0,0,TAU);g.fill()
    g.rotate(pi/3)
   }
   g.fillStyle=css(binding)
   g.beginPath();g.arc(0,0,3.65,0,TAU);g.fill();g.restore()
  }
 })
 let pts=[[.014,2.259],[.257,2.323],[.444,2.466],[.544,2.628]]
 for(let j=0;j<10;j++){
  const p=(i,k)=>{
   let [r,y]=pts[k],a=i*pi*.2
   return v.p(r*cos(a),y,r*sin(a))
  }
  for(let k=0;k<3;k++){
   let dy=(u[3]-u[1])/3
   v.b.quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),j%2?0xe7e0d2:0xffffff,M.SIGN,null,[u[0],u[1]+k*dy,u[2],u[1]+(k+1)*dy])
  }
  if(j%5===0){
   let a=j*pi*.2
   v.pipe([.543*cos(a),2.63,.543*sin(a)],[0,2.91,0],.007,binding,M.METAL,.007,4)
  }
 }
 if(l===2){
  v.pole(0,0,2.197,.684,.016,binding,M.METAL,.018,7)
  v.pole(0,0,2.217,.031,.041,copper,M.METAL,.043,9)
  v.ball(0,2.173,0,.041,accent,M.FABRIC,.053)
 }
}
function pergola(f,count,w,d,l,r){
 const span=w/count,c=0xb78156
 f.box(0,.012,d*.49,w+.14,.035,d+.134,0x9e8c78,M.STONE)
 f.box(0,2.977,d*.5,w+.216,.053,d+.226,0x5f0000,78)
 for(let z of [0,d]){
  f.box(0,2.864,z,w+.211,.181,.146,c,M.PLANK)
  if(l&&z>0){
   f.box(0,.093,z,w,.097,.093,charcoal,M.METAL)
   f.box(0,.884,z,w,.078,.093,charcoal,M.METAL)
   tile(f,0,.477,z,w,.759,l,charcoal)
  }
  for(let j=0;j<=count;j++){
   let x=-w*.5+span*j
   f.box(x,1.435,z,.102,2.848,.102,paper,M.STUCCO)
   if(!z)f.box(x,2.916,d*.5,.112,.108,d+.174,paper,M.STUCCO)
   if(!l)continue
   for(let s of [-1,1]){
    if(j+s<0||j+s>count)continue
    f.beam([x,2.317,z],[x+s*.423,2.819,z],.082,.088,paper,M.STUCCO)
   }
   if(z&&j<count)glass(f,x+span*.5,span-.075,.164,2.817,z,.136)
  }
 }
 for(let s of [-1,1]){
  const q=f.sub(s*w/2,d/2,-s*pi/2)
  glass(q,0,d,.112,2.827,0,.146)
  q.box(0,.861,0,d,.091,.108,charcoal,M.METAL)
  if(l)tile(q,0,.461,0,d,.775,l,charcoal)
 }
 if(!l)return
 for(let j=0;j<count;j++){
  let x0=(.5+j)*span-w*.5
  for(let s of [-1,0,1]){
   let x=x0+s*span/3
   f.box(x,2.912,d/2,.061,.108,d,c,M.PLANK)
   for(let k of [0,1])parasol(f.sub(x,d*(.254+k*.492),r()*TAU),l,floor(r()*6))
  }
  for(let k=0;k<9;k++){
   let x=x0+(k-4)*span/9,y=2.804-.148*sin(pi*(k+.5)/9)
   if(l===2||!(k%2)){
    for(let b of [0,d]){
     f.b.spray(f.p(x,y,b+.031),f.a,-.079,.823,.51,r.b(-.19,.19),r.pick(greens),M.SHRUB,up)
     if(l===2&&k%3!==1){
      let h=r.b(.167,.465)
      f.b.spray(f.p(x,y-h*.298,b+.072),f.a,-.098,.197,h,.206,0xebdfbc,M.FLOWER,up)
     }
    }
   }
   if(k%2===0){
    f.pole(x,d-.047,y-.076,.251,.009,charcoal,M.METAL,.009,4)
    f.ball(x,y-.092,d-.047,.05,lamp,M.GLOW,.07,.046,5)
   }
  }
 }
}


function urn(f,x,z,h,c,l,r,tree=false){
 let q=f.sub(x,z)
 let p=[[.016,.238],[.174,.281],[.644,.375],[.836,.393],[.929,.349],[1,.351]]
 for(let i=1;i<p.length;i++){
  let [y,w]=p[i-1],[Y,W]=p[i]
  q.pole(0,0,y*h,h*(Y-y),w,c,M.STONE,W,l>1?15:9,false)
  if(l===2)q.pole(0,0,Y*h-.033,.017,W*1.025,tint(c,.875),M.STONE,W*1.03,13)
 }
 q.pole(0,0,h-.052,.037,.351,0x584338,M.SOIL,.352,10)
 if(l){
  bush(q,0,h-.177,0,.38,.463,r.pick(greens),r,l,tree?0:0xe4c2bb)
  if(tree){
   q.pole(0,0,h-.042,.59,.041,0x855638,M.PLANK,.034)
   for(let j=0;j<21;j++){
    let a=j*2.3996,y=r.b(.091,.774),w=r.b(.264,.638)
    let p=q.p(0,h+.386,0),u=q.p(w*cos(a),h+.285+y,w*sin(a))
    q.b.tri(p,q.p(.22*cos(a)+.065*sin(a),h+.56+y*.608,.22*sin(a)-.065*cos(a)),u,r.pick(greens),M.GRASS)
    q.b.tri(p,u,q.p(.22*cos(a)-.065*sin(a),h+.56+y*.608,.22*sin(a)+.065*cos(a)),r.pick(greens),M.GRASS)
   }
  }
 }
}
function patio(b,l){
 const q=terrace(b),r=rng(3852)
 const front=side(b).sub(0,0,0,.159)
 const east=front.sub(15.621,.116)
 pergola(q.sub(-2.058,.079),5,16.755,2.404,l,r)
 pergola(front.sub(27.211,.108),1,3.061,2.24,l,r)
 pergola(east,2,6.521,2.241,l,r)
 for(let [x,z]of stools){
  q.box(x,.237,z,.391,.516,.39,0xb0a897,M.CONCRETE)
  q.box(x,.478,z,.441,.071,.441,0xd7cbbc,M.STONE)
 }
 for(let [x,z,h,c,t]of [[-10.54,2.449,.78,0xc29b73,0],[-10.54,1.758,1.04,0xad895c,1],[-6.956,2.63,.757,0x164876,0],[-3.858,2.63,1.11,0xac875c,1],[-3.119,2.648,.93,0xc4a078,0],[-.336,2.627,.583,0x215888,0],[3.069,2.63,.98,0xad8251,0],[6.214,2.637,.865,0xc29d7b,1]])urn(q,x,z,h,c,l,r,t)
 for(let [x,h,c]of [[12.032,.964,navy],[18.998,.921,0x1e4971],[25.599,1.112,0xb39872]])urn(front,x,2.125,h,c,l,r,true)
 front.box(19.662,1.311,1.974,.861,1.369,.078,navy,M.METAL)
 for(let d of [-1,1])front.box(19.662+.384*d,.541,1.974,.042,1.062,.049,charcoal,M.METAL)
 if(l){
  sign(front,19.662,1.757,2.017,.672,.146,'E T T A N',paper,'Sans',380,0,true)
  sign(front,19.662,1.573,2.017,.524,.056,'CAL • INDIAN',copper,'Sans',580,0)
  for(let k=0;k<4;k++)for(let j=0;j<3;j++)front.front(19.662,1.395-k*.181-j*.041,2.017,r.b(.277,.553),.014,k%2?0xc5b19a:0xf0daae)
 }
 patioTables(b,t=>place(t,l,true),v=>chair(v,l,0xb67e4b,0x9a673e))
}


// The opening in the building returns at x=137.6, z=55.3 is the glass
// dome. The timber rail surrounds a two-storey void beneath it.
function skylight(b,l){
 let cx=137.612,cz=55.267,n=l?24:12,r=2.689
 const pos=(i,t,dr=0)=>[cx+(r+dr)*cos(i*TAU/n)*cos(t*pi*.5),7.044+1.38*sin(t*pi*.5),cz+(r+dr)*sin(i*TAU/n)*cos(t*pi*.5)]
 let hole=[]
 for(let i=0;i<n;i++){
  const [x,,z]=pos(i,0)
  hole.push(x,z)
  for(let k=0;k<4;k++){
   let a=pos(i,k/4),d=pos(i+1,k/4)
   let e=pos(i,(k+1)/4),c=pos(i+1,(k+1)/4)
   if(k===3)b.tri(a,d,e,0x560000,78)
   else b.quad(a,d,c,e,0x560000,78)
   if(l&&i%2===0)b.tube(a,e,.034,.034,charcoal,M.METAL,5,false)
   if(!k||k===2)b.tube(a,d,k?.031:.137,k?.031:.137,bronze,M.METAL,7,false)
  }
 }
 b.poly([[131.05,46.62,131.05,63.28,150.265,63.28,150.265,46.62],hole],7.044,0xa89a84,M.ROOF)
}
const circles=()=>pic('etta discs',241,235,(g,w,h)=>{
 g.fillStyle='#182536';g.fillRect(0,0,w,h)
 for(let y=0;y<=h+24;y+=39)for(let x=0;x<=w+24;x+=40){
  g.strokeStyle='#7990a1';g.lineWidth=1.4
  for(let i=0;i<8;i++){
   let a=pi*i/4
   g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(a)*27,y+sin(a)*27);g.stroke()
  }
 }
 for(let i=0;i<27;i++){
  let x=i%5*48+25+8*sin(i*.787),y=floor(i/5)*45+22+11*cos(i*1.75),s=12.55+6.7*sin(i*13.21)
  const grad=g.createLinearGradient(x-s,y-s,x+s,y+s)
  grad.addColorStop(0,'#edc178');grad.addColorStop(.352,'#ae6d45');grad.addColorStop(1,'#7e4836')
  g.lineWidth=s*.61;g.strokeStyle=grad;g.beginPath();g.arc(x,y,s,0,TAU);g.stroke()
 }
})
const rosewood=0x704332
function balcony(g,w,l){
 g.box(0,3.451,-.029,w,.413,.074,0xddd2b9,M.STUCCO)
 if(l)tile(g,0,3.451,.012,w,.377,l,rosewood)
 for(let y of [3.668,4.492])g.box(0,y,-.055,w+.023,.109,.147,rosewood,M.PLANK)
 g.box(0,6.947,.005,w+.078,.231,.241,chalk,M.STUCCO)
 if(!l)return
 let n=ceil(w/.231)
 for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  g.pole(x,-.045,3.695,.791,.049,rosewood,M.PLANK,.039,6)
  if(l===2)g.pole(x,-.045,3.896,.201,.074,rosewood,M.PLANK,.052,7)
 }
 g.box(0,5.799,-.041,w,.176,.16,chalk,M.STUCCO)
 for(let i=-2;i<=2;i++){
  let x=i*w*.247
  g.box(x,6.354,-.043,.167,1.173,.164,chalk,M.STUCCO)
  if(i!==0)g.beam([x,5.825,-.041],[x-Math.sign(i)*w*.247,6.953,-.041],.164,.163,chalk,M.STUCCO)
 }
}
function festive(q,x,y,z,s,l,c,form){
 q.pole(x,z,y,7.055-y,.009,bronze,M.METAL,.009,4)
 if(!form){
  q.ball(x,y,z,s*.71,c,M.GLOW,s,s*.71,9)
  if(!l)return
  for(let i=-2;i<=2;i++){
   let r=s*.752*cos(i*.449)
   q.pole(x,z,y+i*s*.334,.023,r,bronze,M.METAL,r,13)
  }
  for(let j=0;j<12;j++){
   let a=pi*j/6,d=s*.712
   for(let m of [-1,1])q.pipe([x+d*cos(a),y,z+d*sin(a)],[x,y+m*s*1.082,z],.011,copper,M.METAL,.016,4)
  }
 }else{
  for(let n=0;n<4;n++){
   let r=s*(1-n*.184),h=y-n*.367*s
   q.pole(x,z,h,.2*s,r*.924,copper,M.METAL,r,19)
   if(l)for(let k=0;k<16;k++){
    let a=pi*k*.125
    q.pole(x+r*cos(a),z+r*sin(a),h-s*.472,.645*s,.042,k%2?c:lamp,M.GLOW,.028,5)
   }
  }
 }
}
export function insideTables(b,table,seat){
 const q=terrace(b)
 for(let [j,[x,z]] of [[-2.51,-1.317],[.574,-1.344],[4.173,-1.362],[5.385,-4.444],[1.999,-6.723],[-3.368,-6.66],[4.705,-8.464]].entries()){
  const v=q.sub(x,z)
  table?.(v)
  for(let s of [-1,1])seat?.(v.sub(s*.776,0,s*pi/2),j,s)
 }
}


function dining(b,l){
 const q=west(b),r=rng(1453)
 skylight(b,l)
 q.flat(0,.163,-9.481,16.661,18.97,0x835a43,M.PLANK)
 q.box(0,3.554,-14.421,16.659,7.124,.289,navy,M.STUCCO)
 for(let d of [-1,1]){
  const g=q.sub(4.09*d,-6.451,pi/2*d)
  balcony(g,9.421,l)
  // Leave the double-height, recessed Centennial entrance clear.
  const edge=d<0?6.585:8.326
  q.box((edge+4.09)*.5*d,3.474,-6.45,edge-4.09,.34,9.422,0x966645,M.PLANK)
 }
 q.box(0,3.474,-.87,16.66,.34,1.74,0x91614a,M.PLANK)
 q.box(0,3.474,-12.7,16.667,.34,3.092,0x9b6e46,M.PLANK)
 for(let d of [-1,1])balcony(q.sub(0,-6.45-4.711*d,d>0?0:pi),8.181,l)
 festive(q,.46,4.792,-6.719,.837,l,0xf7bc74,1)
 festive(q,-5.79,4.563,-5.741,.529,l,0xf3b156,0)
 const barman=q.sub(0,-10.772)
 barman.box(0,.618,0,7.822,.928,.897,0x68513f,M.PLANK)
 barman.box(0,1.104,0,7.93,.129,1.014,0xb4a18c,M.STONE)
 if(!l)return
 tile(barman,0,.619,.451,7.718,.809,l,copper)
 for(let i=0;i<4;i++){
  let h=i*.567+.836
  barman.box(0,h,-3.211,8.414,.063,.528,copper,M.METAL)
  barman.box(0,h+.047,-3.421,8.23,.03,.033,0xf2a84d,M.GLOW)
  if(l===2)for(let j=0;j<26;j++){
   if(r()<.221)continue
   let p=barman.sub(-3.813+j*.304,-3.121,0,h+.031)
   const c=r.pick([0x683917,0x52734d,0x8a883f,0x7ba0a6]),n=r.b(.134,.264)
   p.pole(0,0,0,n,.071,c,M.METAL,.069,6)
   p.pole(0,0,n,.121,.036,c,M.METAL,.022,6)
   p.pole(0,0,.052,.078,.074,paper,M.STUCCO,.074,6)
  }
 }
 for(let i=0;i<6;i++){
  let x=-6.772+2.697*i
  q.front(x,5.314,-14.257,2.704,3.34,0xffffff,M.SIGN,circles())
  if(i===0||i===5)q.front(x,1.641,-14.26,2.731,3.236,0xffdaac,M.SIGN,circles())
  q.box(x,4.202,-13.957,2.696,1.171,.443,navy,M.FABRIC)
  q.box(x,4.035,-13.398,2.692,.212,.811,0x856649,M.FABRIC)
  q.box(x,4.424,-12.811,1.52,.108,.943,0xba935d,M.PLANK)
  q.box(x,3.934,-12.811,.532,.836,.311,rosewood,M.PLANK)
  festive(q,x,5.467,-12.869,.353,l,0xffb455,0)
 }
 for(let d of [-1,1]){
  let u=q.sub(7.928*d,-7.11,d*pi*.5)
  for(let j=-1;j<2;j++){
   if(d<0&&j<=0)continue
   let x=j*3.17
   u.front(x,1.702,0,3.169,3.143,0xffffff,M.SIGN,circles())
   u.box(x,1.043,.232,3.181,1.058,.439,navy,M.FABRIC)
   u.box(x,.553,.784,3.192,.201,.651,0xb29573,M.FABRIC)
   festive(u,x,2.485,1.329,.383,l,0xfdaa54,0)
  }
  for(let h of [-3.377,-9.645]){
   const t=q.sub(d*3.486,h)
   festive(t,0,4.388,0,.367,l,0xffd2a1,0)
   if(l===2){
    t.pole(.783,0,3.025,3.833,.017,copper,M.METAL,.014,6)
    t.pole(.783,0,3.113,.277,.173,copper,M.METAL,.351,8)
    bush(t,.783,3.104,0,.509,.724,r.pick(greens),r,l)
    for(let j=0;j<4;j++)t.b.spray(t.p(.783+cos(j*pi/2)*.271,2.827,sin(j*pi/2)*.268),t.a+j*pi/2,-.051,.631,r.b(.816,1.447),0,0x5b833e,M.SHRUB,up)
   }
  }
 }
 insideTables(b,q=>place(q,l,false),q=>chair(q,l,navy,bronze))
 // Turned wood-reception stand faces the approach from the arcade.
 const v=side(b).sub(23.345,-3.228,-.243,.165)
 v.box(0,.577,0,1.407,1.154,.679,rosewood,M.PLANK)
 v.box(0,1.143,0,1.463,.107,.757,copper,M.METAL)
 tile(v,0,.632,.346,1.294,.874,l,copper)
 tablet(v,0,-.025,1.195,l)
 for(let s of [-1,1])urn(v,1.615*s,-.107,.832,navy,l,r,true)
}

