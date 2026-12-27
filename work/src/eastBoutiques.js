// 475, 477 and 479 University. The façade is shared, while the inset
// displays, awning, raised metal letters and internal fittings are separate.
import {M,pi,TAU,sin,cos,min,max,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,pane,shell} from './millwork.js'
import {entry,room,glazing,counter,tracklights,tablet} from './display.js'
import {side,sides,openings,letters,ceilingLamp} from './eastMasonry.js'
import {coat} from './eastVarsity.js'
const white=0xf5f2e9,umber=0x543c33,metal=0x302b2a,azure=0x10b7e0,blue=0x153482

// Folded-metal canopies and separate brackets for the fascia lettering.
function trim(f,x,w,l){
 f.box(x,3.072,.206,w,.093,.544,metal,M.METAL)
 f.box(x,3.115,.466,w,.127,.111,0x453f37,M.METAL)
 if(!l)return
 for(let i=0;i<5;i++){
  let u=x+w*((i+.5)/5-.5)
  f.box(u,3.105,.188,.055,.126,.442,metal,M.METAL)
  f.box(u,3.024,.216,.051,.024,.237,0xf6e5c9,M.GLOW)
 }
 for(let i of [-1,0,1])f.box(x+i*.836,3.246,.276,.048,.244,.053,metal,M.METAL)
}

function capsuleSign(f,l){
 const q=f.sub(1.178,.306)
 const arms=[0xe9584e,0x2985b0,0x18336f,0xeac24b]
 for(let i=0;i<4;i++){
  const c=arms[i],a=pi*.5*i
  let x=-sin(a),y=cos(a)
  q.disk(x*.178,3.539+y*.178,.046,.112,.112,c,M.METAL,13)
  q.front(x*.125,3.539+y*.125,.048,i%2?.174:.222,i%2?.222:.174,c,M.METAL)
 }
 q.disk(0,3.536,.05,.092,.092,0x5b5f58,M.METAL,13)
 letters(f,2.775,3.501,.381,2.451,.396,'CAPSULE',0x193d77,'Sans',790,4)
 if(l)for(let i=0;i<2;i++)f.box(2.568,3.361+i*.267,.24,3.264,.021,.067,0x463b35,M.METAL)
}

function heart(){
 return pic('pillHeart475',183,177,(g,w,h)=>{
  g.fillStyle='#fff'
  const draw=(x,y,a)=>{
   g.save()
   g.translate(x,y);g.rotate(a)
   g.beginPath()
   g.moveTo(-3,-5)
   g.arc(0,-5,3,pi,2*pi);g.lineTo(3,5);g.arc(0,5,3,0,pi)
   g.closePath();g.fill();g.restore()
  }
  for(let j=0;j<9;j++)for(let i=-6;i<=6;i++){
   const x=w/2+i*12,y=19+j*17
   let m=Math.abs(i)
   if(j===0&&(m<2||m>4)||j===1&&(m<1||m>5)||j>2&&m>8-j)continue
   draw(x,y,i*.087+Math.cos(j)*.16)
  }
 })
}

function pharmacy(q,l){
 let w=q.w
 if(!l){pane(q,0,w,.162,3.032,3,metal,56,l);return}
 room(q,w,3.063,4.299,0x8b9cad,0xd4d2c7,white)
 const u=-w*.5+.814
 entry(q,u,-.122,1.502,3.011,umber,l,'475',true,2.432)
 const a=w-1.581
 glazing(q,.811,a,.197,3.025,2,metal,l,0,0,.046,.432)
 q.front(.821,1.581,-.056,a-.037,2.703,0x263f58,M.FABRIC)
 sign(q,.811,1.566,.021,.813,.801,heart(),0xf0ecdc,'Sans',630,3,true)
 q.box(0,.197,.024,w,.133,.123,0x1d2223,M.METAL)
 q.box(.786,.348,.024,a,.111,.145,metal,M.METAL)
 q.box(0,3.017,.011,w,.121,.11,0x2b2421,M.METAL)
 tracklights(q,0,-1.622,3.04,w-.067,3,l)
 counter(q.sub(.21,-2.548),w-1.041,1.069,.684,0x214f6b,white)
 q.front(0,2.161,-4.225,w-.413,.938,blue)
 sign(q,.075,2.188,-4.218,2.071,.448,'CAPSULE',paper,'Sans',701,3)
 if(l<2)return
 for(let j=0;j<4;j++){
  let a=q.sub(-w/2+.074,-2.67,-pi/2)
  a.box(0,.827+j*.436,.135,2.456,.069,.36,white,M.STONE)
  for(let i=0;i<9;i++)a.box(-1.026+.263*i,.974+j*.436,.126,.18,.245,.179,[0xd5dbc8,0xebd7b9,0xdcf3ec][i%3],M.METAL)
 }
}

function curvedAwning(f,x,w,l){
 const q=f.sub(x,0)
 const col=0x393939,n=l?12:6
 const p=(x,i)=>q.p(x,2.934+1.223*cos(i*pi/2/n),.962*sin(i*pi/2/n))
 for(let i=0;i<n;i++){
  q.b.quad(p(-w/2,i+1),p(w/2,i+1),p(w/2,i),p(-w/2,i),col,M.FABRIC)
  for(let s of sides)q.b.tri(q.p(s*w*.5,2.921,.004),p(s*w*.5,i),p(s*w*.5,i+1),col,M.FABRIC,[s*q.u,0,s*q.v])
 }
 q.box(0,2.815,.957,w+.009,.261,.078,col,M.FABRIC)
 for(let s of sides)q.box(s*(w/2-.044),2.719,.471,.073,.082,.961,metal,M.METAL)
 q.box(0,2.686,.952,w,.024,.126,metal,M.METAL)
 let logo=pic('cielo477',286,74,(g,w,h)=>{
  textFit(g,'CIELO',w/2,h*.51,w*.91,59,'Sans',767,'#fff',6)
  g.clearRect(0,h*.49,w,3)
 })
 sign(q,-w*.5+.819,2.909,1.004,1.339,.357,logo,paper,'Sans',658,6,false,true)
}

// Human-scale articulated dress forms, each styled separately. Shallow
// porcelain face blanks avoid introducing portraits in the retail glass.
function form(q,h,c,l,long,j){
 const ivory=0xe9d5be,m=0x978671
 q.box(0,.043,0,.449,.077,.408,0xbbb7ad,M.METAL)
 q.pole(0,0,.069,h*.582,.021,m,M.CHROME,.021,6)
 for(let s of sides){
  q.beam([s*.102,.127,0],[s*.085,h*.576,.027],.084,.093,j===1?0x564c45:ivory,M.MATTE)
  q.box(s*.112,.097,.071,.106,.098,.233,j===1?0x42312c:0x795237,M.MAPLE)
 }
 q.pole(0,0,h*.736,.187,.059,ivory,M.MATTE,.059,7)
 if(l===2)q.ball(0,h*.898,.028,.105,ivory,M.MATTE,.145,.126,8)
 coat(q,0,h*.826,0,h*(long?.627:.393),c,l,long,0)
 if(l<2)return
 for(let s of sides){
  q.beam([s*.177,h*.582,.059],[s*.203,h*.496,.117],.072,.071,ivory,M.MATTE)
  q.ball(s*.205,h*.471,.117,.044,ivory,M.MATTE,.064,.043,6)
 }
 if(j===1){
  q.box(0,h*.542,.069,.415,.041,.023,0x39251d,M.PLANK)
  q.box(.007,h*.542,.089,.069,.052,.017,0xe9c276,M.METAL)
 }
 if(j===2)q.pole(0,-.016,h*.94,.052,.189,0x554236,M.FABRIC,.105,8)
}

function clothing(q,l){
 const w=q.w
 if(!l){pane(q,0,w,.169,3.157,4,metal,55,l);return}
 room(q,w,3.177,4.861,0xeae3d7,0xcbbaac,white)
 entry(q,-w/2+.642,-.325,1.249,3.152,umber,l,'477',false,2.583)
 const left=-w/2+1.402,v=w-1.412
 glazing(q,.699,v,.333,3.172,3,metal,l,0,0,.032,.36)
 q.box(.699,.279,.048,v+.057,.247,.164,metal,M.METAL)
 q.box(left,1.646,-.162,.068,3.059,.39,metal,M.METAL)
 q.flat(-w/2+.654,.158,-.109,1.29,.872,0x948475,M.STONE)
 q.box(.714,.291,-.81,v-.094,.249,1.456,0xebe5d8,M.LIMESTONE)
 q.front(.708,2.885,-1.639,v-.029,.223,0x78909c)
 q.front(.704,1.651,-1.701,v-.114,2.446,white,M.STUCCO)
 for(let j=0;j<4;j++){
  const x=left+v*(j+.5)/4
  q.box(x,1.684,-1.617,.624,2.052,.069,j%2?0x614c45:0x40342e,M.PLANK)
  q.front(x,1.763,-1.577,.557,1.846,j%2?0x2e2724:0x403736,M.FABRIC)
  form(q.sub(x,-.818,[.41,-.07,-.322,-.459][j],.422),1.654+j*.032,[0xa58668,0x252424,0xd2c3ac,0x343438][j],l,j===0||j===3,j)
 }
 tracklights(q,.667,-.276,3.091,v-.057,5,l,0xbcb5a5)
 tracklights(q,-.188,-3.516,3.084,w-.237,4,l,metal)
 if(l===2){
  q.box(-w/2+.216,1.762,-2.367,.061,.046,3.371,bronze,M.METAL)
  for(let j=0;j<12;j++)coat(q,-w/2+.318,1.729,-.942-.235*j,.851,[0x62695a,0xb78d6c,0x754c4b,0x53483d][j%4],l,j%4===1,pi/2)
 }
}


function carrier(f,x,l){
 const v=f.sub(x,.344)
 // A curved stack of blue arcs is legible on the slim, raised fascia.
 v.disk(-.875,3.581,.001,.349,.356,0x0878a8,M.METAL,17)
 const p=pic('attBands479',136,136,(g,w,h)=>{
  g.beginPath()
  g.arc(w*.5,h*.5,w*.496,0,TAU)
  g.clip()
  g.fillStyle='#17bce7';g.fillRect(0,0,w,h)
  g.strokeStyle='#08789b'
  for(let j=0;j<7;j++){
   g.lineWidth=j<3?3:5
   let y=j*19+4
   g.beginPath();g.moveTo(0,y)
   g.bezierCurveTo(34,y+19,92,y+14,138,y-8)
   g.stroke()
  }
 })
 sign(v,-.875,3.581,.017,.705,.699,p)
 letters(v,.374,3.543,.071,1.596,.519,'AT&T',0x43413d,'Sans',761,2)
}

function handset(q,x,y,z,c){
 const v=q.sub(x,z,0,y)
 v.box(0,.018,0,.121,.033,.153,0xd8d8cf,M.METAL)
 v.box(0,.103,-.015,.088,.154,.01,0x252522,M.METAL)
 v.front(0,.106,-.008,.077,.138,c,M.GLOW)
 v.front(0,.118,-.004,.049,.035,0xc1dceb,M.GLOW)
 v.front(0,.089,-.002,.061,.012,0xe8eff7,M.GLOW)
 v.box(0,.059,-.035,.027,.066,.03,silver,M.METAL)
}

function devices(q,l){
 if(!l){pane(q,0,q.w,.164,3.025,4,umber,56,l);return}
 const w=q.w,u=w-1.898
 room(q,w,3.086,6.181,0xdadcd5,0x979587,0x39373b)
 entry(q,-w*.5+.961,-.023,1.872,3.024,0x78492f,l,'479',true,2.385,.163,true)
 glazing(q,.947,u,.194,3.018,2,metal,l,.01,0,.032,.449)
 q.box(.949,.188,.07,u,.156,.141,metal,M.METAL)
 q.front(0,1.862,-6.131,w-.513,2.219,0x1e6494,M.STUCCO)
 sign(q,0,2.448,-6.101,1.681,.493,'AT&T',white,'Sans',707,4,true)
 for(let s of sides){
  const a=q.sub(s*(w*.5-.075),-3.315,s*pi/2)
  for(let i=0;i<4;i++){
   let x=(i-1.5)*1.244
   a.box(x,1.661,.031,1.125,1.742,.067,0xd5d5c6,M.LIMESTONE)
   a.front(x,1.952,.069,.961,.701,i%2?azure:0x227fac,M.GLOW)
   if(l===2)for(let j=0;j<3;j++)a.front(x-.307+j*.301,1.299,.077,.181,.298,metal,M.METAL)
  }
  q.box(s*1.541,3.04,-3.163,.051,.06,5.564,0x329dde,M.GLOW)
 }
 for(let i=0;i<3;i++){
  const a=q.sub(.241,-1.329-i*1.663)
  a.box(0,.948,0,2.131,.121,.783,0xc79768,M.MAPLE)
  for(let s of sides)a.box(.891*s,.531,0,.087,.803,.696,0xbb906b,M.MAPLE)
  a.box(0,2.973,0,2.427,.073,.159,0x6fc7f0,M.GLOW)
  if(l===2)for(let j=0;j<6;j++)handset(a,(j-2.5)*.32,1.008,.247,[azure,0xa03b55,0x376499,0x77446d][(j+i)%4])
 }
 for(let [x,y,k] of [[.171,1.764,0],[1.661,1.342,1]]){
  q.front(x,y,-.179,1.176,1.376,k?0x1c679d:0x148eca,M.FABRIC)
  q.front(x,y+.257,-.162,.414,.46,0x1d272f)
  q.front(x,y+.257,-.154,.367,.409,k?0x4c88a9:0xa0c4d4,M.GLOW)
  sign(q,x,y-.151,-.149,.795,.207,'AT&T',paper,'Sans',694)
  q.front(x,y-.399,-.153,.671,.036,0xc8eff7)
  q.front(x+.03,y-.506,-.153,.547,.026,0xc8eff7)
 }
}

export function boutiques(b,r,l){
 const f=side(b,r),w=f.len
 shell(b,[r[0],r[1],6.786,r[3],r[4]],l,white,M.STUCCO,'N')
 const [p,t,d]=openings(f,w,0,6.805,white,M.STUCCO,[
  [.501,4.288,.162,3.034,.556],
  [4.719,10.417,.157,3.173,.241],
  [10.805,w-.337,.159,3.042,.32]
 ])
 f.box(w/2,6.799,.024,w+.052,.098,.245,0xdbd8cc,M.METAL)
 for(let y of [4.176,5.519])f.front(w/2,y,.009,w,.026,0xada89e,M.STUCCO)
 for(let x of [.274,4.538,10.563,w-.207])f.box(x,.236,.036,.367,.207,.116,metal,M.METAL)
 pharmacy(p,l)
 clothing(t,l)
 devices(d,l)
 trim(f,2.372,4.251,l)
 trim(f,13.281,5.077,l)
 capsuleSign(f,l)
 curvedAwning(f,7.582,6.137,l)
 carrier(f,13.18,l)
 // The upper rear roof reads as a shallow barrel in the lidar.
 for(let j=0;j<10;j++){
  const x=w*j/10,u=w*(j+1)/10,h=6.78+1.28*sin(j*pi/10),H=6.78+1.28*sin((j+1)*pi/10)
  f.b.quad(f.p(x,h,-6.924),f.p(u,H,-6.924),f.p(u,H,-28.664),f.p(x,h,-28.664),0xc0b4a4,M.ROOF)
  for(let z of [-6.924,-28.664])f.b.quad(f.p(x,6.743,z),f.p(u,6.743,z),f.p(u,H,z),f.p(x,h,z),white,M.STUCCO)
 }
}

