// The mirrored back bar has two tall wood cases and open liquor
// shelves in the middle. Framing is in metres from the bartender's side.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {trough,leaf,trail} from './unionCraft.js'
import {lathe} from './tableware.js'

const walnut=0x71452a,oak=0x956242,edge=0xbb8d5c,copper=0xc47e4f,ebony=0x201e1c,glass=0x547c11
// Original diagram of a game seen from the upper sideline for the bar TVs.
const game=()=>pic('271 sideline',432,243,(c,w,h)=>{
 const R=rng(7129)
 function block(x,y,W,H,fill){c.fillStyle=fill;c.fillRect(x,y,W,H)}
 function line(x,y,u,v,width,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 const grass='#477554',snow='#edece0',cardinal='#a32339',gold='#ffc343',blue='#112449',night='#121b28'
 block(0,0,w,h,grass)
 for(let i=-9;i<=9;i++){
  const x=w/2+84*i
  line(x,237,216+i*65,26,55,i%2?'#477b4b':'#4b8150')
  line(x,237,216+i*65,26,1.7,'#d8e3cf')
  for(let t of [103,151]){
   for(let k=0;k<10;k++)block(215+(68+t*.067)*(i+k*.1),t,1.35,4.1,'#ebefdc')
  }
  if(Math.abs(i)<4)textFit(c,''+(50-10*Math.abs(i)),x,188,23,16,'Narrow',740,'#d4e2c8')
 }
 block(0,0,w,28,night);block(0,25,w,9,'#c0aea1');block(0,33,w,3,snow)
 for(let k=0;k<317;k++){
  const x=R()*w,y=R()*22
  block(x,y,2+R()*5,4,R.pick([gold,blue,'#d1b09a','#982134','#f8f4ea','#95382c']))
 }
 for(let j=0;j<64;j++){
  const x=R()*w,y=21+R()*6
  line(x,y,x+.4,y-8,3,x>210?cardinal:snow);block(x-1.5,y-11,3.5,3,snow)
 }
 line(236,35,246,211,2,gold)
 line(177,35,151,211,2,'#326e9c')
 for(let side of [-1,1])for(let j=0;j<11;j++){
  const x=side<0?162-(j<6?R()*8:R.b(24,72)):180+(j<5?R()*11:R.b(39,132))
  const y=j<6?95+j*10:38+R()*126
  const kit=side<0?cardinal:snow,pants=side<0?snow:blue
  c.fillStyle='#24432e';c.beginPath();c.ellipse(x,y,7,2.2,.08,0,TAU);c.fill()
  for(let d of [-1,1]){
   line(x+d*4,y,x+d*1.6,y-7,2.8,pants)
   line(x-side*2,y-9,x-side*5,y-6,2.3,'#8c5848')
  }
  line(x,y-5,x-side*2,y-11,6.6,kit)
  block(x-side*3-2,y-16,5,5,side<0?snow:gold)
 }
 block(18,208,396,26,night);block(26,208,113,26,blue);block(139,208,161,26,cardinal)
 for(let [x,t,b] of [[64,'CAL',53],[116,'14',29],[204,'STANFORD',101],[277,'17',25],[353,'4TH    2:37',93]])
  textFit(c,t,x,221,b,15,'Narrow',723,snow,3)
})
// The second broadcast is a high view down an indoor rink.
const rink=()=>pic('271 hockey',426,240,(c,w,h)=>{
 const R=rng(2719)
 function oval(x,y,U,V,fill,stroke,lw=1.76){
  c.beginPath();c.ellipse(x,y,U,V,0,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
 }
 const line=(x,y,u,v,color,lw)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=lw;c.strokeStyle=color;c.stroke()
 }
 const ice='#c7dbeb',teal='#005a64',blue='#235ec1',red='#ba454b',night='#22283f'
 c.fillStyle=night;c.fillRect(0,0,w,h)
 for(let i=0;i<510;i++){
  const x=w*R(),y=R()*31
  c.fillStyle=R.pick(['#15334b','#2c7490','#489ca9','#dbd2bd','#363348'])
  c.fillRect(x,y,R.b(3,9),R.b(3,7))
 }
 c.fillStyle='#f1f0df';c.fillRect(0,34,w,27)
 c.fillStyle=ice;c.fillRect(0,61,w,151)
 for(let k=0;k<9;k++){
  line(k*52,31,k*52,61,'#67707f',1.3)
  line(k*52+11,49,k*52+38,49,k%2?blue:red,6.4)
 }
 line(0,61,w,61,'#ffc66d',3.7)
 line(265,62,262,215,blue,5.4)
 line(339,62,341,215,red,2.8)
 oval(339,129,43,29,null,blue)
 oval(340,129,13,9,teal)
 for(let y of [87,177]){
  oval(139,y,42,24,null,red);oval(139,y,4,2.4,red)
  for(let d of [-1,1])line(134,y+15*d,144,y+15*d,red,2.1)
 }
 for(let d of [-1,1])for(let j=0;j<5;j++){
  const x=172+d*(j?R.b(11,157):100),y=j?R.b(82,190):132
  const kit=d<0?teal:'#fffbef'
  oval(x,y,12,2.21,'#92afc9')
  for(let s of [-1,1])line(x,y-7,x+s*6,y,night,3.6)
  line(x,y-7,x-d*6,y-16,kit,9)
  line(x,y-12,x-d*11,y-10,kit,3.81)
  line(x-d*4,y-14,x-d*19,y+1,night,1.63)
  line(x-d*19,y+1,x-d*24,y,night,2.34)
  oval(x-6*d,y-19,3.8,3.3,d<0?night:kit)
 }
 oval(146,142,2.4,1.29,night)
 c.fillStyle=teal;c.fillRect(0,210,192,30)
 textFit(c,'SAN JOSE   2',94,224,133,17,'Narrow',696,'#fff',6)
 textFit(c,'LA   1       3RD    8:42',309,224,203,16,'Narrow',644,'#fff',4)
})
export function monitor(f,x,y,z,w,l,ice=false){
 const h=.5625*w
 f.box(x,y,z,w+.049,h+.067,.113,ebony,M.METAL)
 f.front(x,y,z+.062,w,h,0xb6b9c3,M.LIT,ice?rink():game())
 if(l===2){
  f.box(x,y-h/2-.021,z+.039,w-.016,.011,.037,0x3a3d43,M.METAL)
  f.front(x+w*.42,y-h/2-.021,z+.062,.012,.006,0x87db8b,M.GLOW)
 }
}
export function bottle(q,x,y,z,R,l,k){
 const shape=k%6
 const c=R.pick([0x46351e,0x214644,0xa35626,0x717f56,0x763121,0xd8c489,0x2c4025,0x45291e,0x7c4325,0x9dabb1])
 let r=R.b(.032,.049),h=R.b(.132,.209),n=l===2?8:6
 const p=q.sub(x,z,0,y)
 const neck=h+(shape===3?.071:.041)
 p.pole(0,0,0,h,r,c,M.METAL,r,n)
 p.pole(0,0,h,neck-h,r,c,M.METAL,.014,n,false)
 p.pole(0,0,neck,.059,.014,c,M.METAL,.014,n)
 if(l<2)return
 const label=shape===0?0xc74826:shape===3?0x414a4b:shape===4?0xe6cab1:k%7?paper:0x292b35
 const ink=shape===0||shape===3?paper:ebony
 p.pole(0,0,.031,h*.542,r+.0019,label,M.MATTE,r+.0019,n,false)
 p.pole(0,0,neck+.041,.025,.0167,k%3?ebony:edge,M.METAL,.017,n)
 const a=p.sub(0,0,R.b(-.43,.43))
 const center=.031+h*.271
 const crest=shape===0?0xe7bf86:k%2?0xa33625:0x996c3c
 a.disk(0,center+h*.11,r+.0027,.012,.012,crest,M.MATTE,7)
 a.front(0,center-h*.043,r+.0028,r*1.18,.008,ink,M.MATTE)
 a.front(0,center-h*.126,r+.0027,r*.72,.0034,ink,M.MATTE)
 a.front(r*.274,h-.009,r+.0004,.0034,.036,0xc0c5b8,M.METAL)
}
function cooperage(f,x,l){
 const p=f.sub(x,.271)
 p.pipe([0,1.643,-.159],[0,1.643,.147],.136,oak,M.MAPLE,.142,l===2?15:8)
 p.disk(0,1.643,.15,.129,.129,edge,M.PLANK,16)
 p.box(0,1.514,.008,.286,.047,.205,walnut,M.MAPLE)
 if(l===2){
  for(let z of [-.106,.058,.127])p.pipe([0,1.643,z-.011],[0,1.643,z+.011],.148,bronze,M.METAL,.149,14)
  sign(p,0,1.659,.155,.185,.038,'271',walnut,'Serif',750)
  p.pipe([0,1.561,.146],[0,1.561,.195],.013,edge,M.METAL)
  p.pole(0,.19,1.543,.058,.008,silver,M.CHROME)
 }
}
// On the stiles, four rose copper mugs hang one below another. Glasses
// slide into brass runners just below the shelf. There are refrigerators
// under the left television, so only the side bays have glass racks there.
function mugs(q,x,l){
 const f=q.sub(x,.498,0,1.642)
 f.pipe([0,-.381,0],[0,.259,0],.007,bronze,M.METAL,.007,7)
 for(let j=0;j<4;j++){
  const y=.185-j*.14,d=x<0?1:-1
  let p=f.sub(.038*d,.025,.16*sin(j),y)
  lathe(p,[[.003,0],[.041,0],[.045,.012],[.048,.087],[.05,.089],[.05,.096],[.046,.096],[.045,.087],[.041,.009],[.002,.008]],copper,M.METAL,l===2?11:7)
  if(l===2){
   p.pole(0,0,.003,.007,.044,0xefae71,M.METAL,.045,10,false)
   p.pole(0,0,.085,.007,.05,0xe8bb8c,M.METAL,.05,10,false)
   p.pipe([-.042*d,.02,0],[-.072*d,.026,0],.006,edge,M.METAL)
   p.pipe([-.072*d,.026,0],[-.074*d,.067,0],.006,edge,M.METAL)
   p.pipe([-.074*d,.067,0],[-.042*d,.079,0],.006,edge,M.METAL)
   f.pipe([0,y+.047,0],[-.024*d,y+.047,.048],.0039,iron,M.CHROME)
  }
 }
}
function glassRack(q,x,count,l){
 const p=q.sub(x,.424,0,1.359)
 const n=l===2?13:7
 for(let j=0;j<count;j++){
  const t=p.sub((j-(count-1)/2)*.128,-.013*(j%2))
  for(let d of [-1,1]){
   t.box(.016*d,.01,-.078,.014,.008,.243,bronze,M.METAL)
   t.box(.024*d,.021,-.078,.004,.021,.245,bronze,M.METAL)
  }
  // Profile starts at the mouth of each inverted glass.
  lathe(t,[[.042,-.194],[.046,-.159],[.053,-.104],[.041,-.077],[.007,-.063],
   [.003,-.057],[.003,.008],[.01,.013],[.036,.014],[.036,.018],[.001,.018]],0x314d00,78,n)
  lathe(t,[[.042,-.195],[.041,-.194],[.043,-.187]],0xdce8e0,M.CHROME,n)
  if(l===2)for(let a of [0,1.4,3.331]){
   const g=t.sub(0,0,a)
   g.pipe([.046,-.16,0],[.054,-.105,0],.0014,silver,M.CHROME,.0011,4)
  }
 }
}
function cabinet(p,l,R,end){
 p.box(0,2.942,.06,3.917,3.347,.137,walnut,M.MAPLE)
 p.front(0,2.965,.141,3.864,3.269,0x8f9e9e,M.CHROME)
 p.box(0,2.989,.176,1.981,3.117,.063,0x958475,M.PLANK)
 for(let d of [-1,1]){
  for(let x of [.999,1.878]){
   p.box(x*d,2.949,.297,.096,3.335,.337,oak,M.MAPLE)
   p.box(x*d,2.956,.47,.071,3.332,.014,edge,M.MAPLE)
  }
  for(let j=0;j<7;j++){
   let y=1.401+.447*j
   p.box(1.435*d,y,.282,.831,.022,.309,silver,M.METAL)
   p.box(1.435*d,y-.023,.181,.795,.013,.014,0xd6b788,M.METAL)
   if(!l&&j%2===1)continue
   if(j>4){
    const color=R.pick([0x546f73,0x927153,0x65766c,0x576d7d])
    const x=d*1.434
    p.pole(x,.298,y+.012,.163,.107,color,M.METAL,.127,10)
    p.pole(x,.298,y+.172,.044,.133,copper,M.METAL,.131,10)
    if(l===2)for(let h of [.092,.112,.134])p.pole(x,.298,y+h,.008,.124,bronze,M.METAL,.124,10)
   }else for(let i=0;i<6;i++){
    if(R()<.267)continue
    bottle(p,d*1.439+(i-2.5)*.127,y+.014,.29+R.b(-.039,.047),R,l,i+j)
   }
  }
 }
 for(let y of [1.433,1.925,3.324,4.538]){
  p.box(0,y,.296,y<1.5||y>4?3.881:1.997,.105,.357,oak,M.MAPLE)
  p.box(0,y+.043,.479,y<1.5||y>4?3.897:2.027,.021,.026,edge,M.PLANK)
 }
 for(let i=-2;i<=2;i++){
  if(i%2===0&&end)cooperage(p,i*.356,l)
  else for(let k=-1;k<=1;k++)bottle(p,i*.356+k*.107,1.49,.312,R,l,i+k+4)
 }
 monitor(p,0,2.628,.365,1.684,l,end)
 // Reflected upper clerestory divided into four slender panes.
 for(let i of [-.75,-.25,.25,.75]){
  p.front(i,3.923,.219,.46,1.067,0x788d8d,M.CHROME)
  p.box(i,3.954,.249,.465,.039,.046,bronze,M.METAL)
  if(l===2)for(let y of [3.397,3.993])bottle(p,i,y,.317,R,1,4)
 }
 for(let x of [-.5,0,.5])p.box(x,3.935,.244,.041,1.076,.129,oak,M.MAPLE)
 if(l){
  for(let d of [-1,1]){
   mugs(p,d*.987,l)
   glassRack(p,1.426*d,5,l)
  }
  if(end)glassRack(p,0,14,l)
 }
}
function espresso(p,l){
 p.box(0,1.12,.256,.762,.436,.425,ebony,M.METAL)
 p.box(0,1.291,.402,.774,.154,.283,silver,M.METAL)
 p.box(0,1.15,.467,.682,.174,.036,ebony,M.METAL)
 p.box(0,.968,.465,.745,.029,.319,silver,M.CHROME)
 for(let d of [-1,0,1]){
  p.pipe([d*.184,1.177,.531],[d*.184+.069,1.14,.664],.016,ebony,M.METAL)
  p.pole(d*.184,.534,1.171,.056,.032,silver,M.CHROME,.042,10)
  p.pole(d*.184,.559,.989,.082,.031,paper,M.GLAZE,.046,10)
  if(l===2)for(let i=0;i<4;i++){
   p.disk(d*.184-.071+i*.044,1.291,.55,.013,.013,i===2?0x67ca9a:iron,i===2?M.GLOW:M.METAL,8)
  }
 }
 for(let i=-3;i<=3;i++)for(let j=0;j<(i%3?2:3);j++)
  p.pole(i*.106,.27,1.38+j*.071,.072,.046,paper,M.GLAZE,.033,9)
}
// Low glass-front cooler and stacks of side plates face the front door.
// There is a service station between the first stool and the high top.
export function cooler(f,l){
 f.box(0,.455,0,1.449,.875,.699,silver,M.METAL)
 f.box(0,.061,0,1.377,.099,.665,ebony,M.METAL)
 f.box(0,.929,0,1.507,.073,.748,0x959b9c,M.CHROME)
 f.front(.153,.478,.352,1.072,.779,0x242622,M.METAL)
 f.box(-.565,.482,.355,.269,.756,.028,0x333e42,M.MATTE)
 for(let x of [-.113,.415]){
  f.box(x,.492,.364,.493,.687,.022,0x355454,M.GLASS)
  f.box(x,.479,.381,.497,.033,.016,silver,M.METAL)
  if(!l)continue
  for(let y of [.189,.524])for(let i=-2;i<=2;i++){
   const j=i*.089
   f.front(x+j,y+.092,.389,.074,.183,0x80928e,M.GLASS)
   f.front(x+j,y+.213,.391,.047,.062,0x94a5a4,M.GLASS)
   f.front(x+j+.022,y+.089,.39,.012,.151,0x9eb2b8,M.CHROME)
  }
 }
 if(l){
  for(let j=-16;j<=16;j++)f.box(-.565,.477+j*.021,.374,.269,.008,.018,silver,M.METAL)
  f.box(-.55,.307,.382,.083,.066,.023,iron,M.METAL)
  f.front(-.55,.306,.396,.036,.027,0x7fc6f2,M.GLOW)
 }
 for(let [i,x]of [-.548,-.309,.126,.385].entries()){
  if(i<2){
   for(let k=0;k<9-i*2;k++)f.pole(x,.164,.966+.024*k,.022,.081,paper,M.GLAZE,.116,l===2?16:9)
  }else{
   f.pole(x,-.071,.964,.423,.123,silver,M.CHROME,.122,16)
   for(let y of [.987,1.371])f.pole(x,-.071,y,.021,.13,bronze,M.METAL,.13,16)
   f.pipe([x+.116,1.301,-.062],[x+.157,1.282,-.062],.011,ebony,M.METAL)
  }
 }
 const stem=f.sub(-.058,-.046)
 stem.pole(0,0,.965,.266,.066,0x657573,M.GLAZE,.043,12)
 const R=rng(87361)
 if(l)for(let k=0;k<9;k++){
  const x=R.b(-.374,.372),y=R.b(1.559,2.192),z=R.b(-.239,.178)
  stem.pipe([.005,1.17,0],[x,y,z],.005,0x857339,M.MATTE,.0021,5)
  for(let j=1;j<=9;j++){
   const t=.511+j*.054,a=R.b(0,TAU),h=1.16+(y-1.16)*t
   const u=R.b(.023,.083)*cos(a),v=R.b(.018,.061)*sin(a)
   const X=x*t+u,Z=z*t+v
   stem.pipe([x*t,h,z*t],[X,h+.037,Z],.002,0x918135,M.MATTE,.0011,4,false)
   const m=stem.sub(X,Z,a,h+.04)
   if(l===2){
    for(let i=0;i<4;i++){
     const A=i*TAU*.25
     m.ball(.011*cos(A),.004*sin(2*A),.011*sin(A),.0093,i%3?0xffce18:0xffe249,M.FABRIC,.017,.009,4)
    }
    m.ball(u*.09,.004,v*.09,.008,0xe19417,M.FABRIC,.009,.008,4)
   }else m.ball(0,0,0,.014,0xffd522,M.FABRIC,.016,.017,5)
  }
 }
}

// Three floating shelves with clipped tickets and succulents occupy
// the plaster pier. A narrow lamp lights the register below.
function register(p,l){
 const R=rng(27148)
 p.box(0,2.819,.197,.398,3.827,.358,0xf1ebdb,M.STUCCO)
 for(let [j,y] of [1.973,2.461,2.946].entries()){
  const f=p.sub(0,.469,0,y)
  f.box(0,0,0,.334,.047,.203,oak,M.MAPLE)
  if(!l)continue
  const x=j===1?.09:-.082
  if(j===0)bottle(f,.072,.025,.007,R,l,5)
  else{
   const t=f.sub(-x,0,j*.21,.026)
   t.pole(0,0,0,.086,.042,0x9bab89,M.GLAZE,.053,11)
   for(let u=0;u<10;u++)leaf(t.sub(0,0,2.411*u,.087),R,1,R.b(.026,.061),R.b(.015,.079))
  }
  const g=f.sub(x,0,0,.024)
  g.pole(0,0,.001,.076,.043,0x826440,M.METAL,.049,11)
  g.pole(0,0,.068,.011,.052,edge,M.METAL,.053,11)
  for(let u=0;u<14;u++)leaf(g.sub(0,0,u*2.403,.076),R,1,R.b(.044,.094),R.b(-.034,.088))
 }
 // Fluted plaster panel between the high shelves, below the spring.
 p.box(0,3.81,.393,.411,.82,.037,0xf8efdb,M.STUCCO)
 if(l===2){
  for(let d of [-1,1])for(let k of [0,1])p.box(d*(.156+.038*k),3.81,.412,.022,.806,.027,paper,M.STUCCO)
  for(let j=0;j<8;j++)for(let i=0;i<3;i++){
   const f=p.sub((i-1)*.092,.413,0,3.478+j*.094)
   for(let d of [-1,1])for(let s of [-1,1])f.pipe([0,s*.042,0],[d*.042,0,0],.009,0xe8dcc6,M.STUCCO,.008,5)
   f.ball(0,0,.003,.016,paper,M.STUCCO,.016,.009,6)
  }
 }
 p.box(0,1.674,.403,.082,.119,.053,bronze,M.METAL)
 p.pipe([0,1.68,.406],[0,1.68,.541],.016,iron,M.METAL)
 p.pole(0,.541,1.565,.119,.083,copper,M.METAL,.019,12)
 p.ball(0,1.541,.541,.041,0xffd79b,M.GLOW,.051,.041,9)
 if(!l)return
 const pos=p.sub(-.011,.565,0,.886)
 pos.box(0,.022,.009,.176,.041,.142,ebony,M.METAL)
 pos.box(0,.086,-.007,.061,.15,.043,iron,M.METAL)
 pos.box(0,.194,.019,.255,.151,.022,ebony,M.METAL)
 pos.front(0,.194,.031,.24,.137,0xd4e3df,M.MATTE)
 if(l===2){
  for(let d of [-1,1])for(let j=0;j<4;j++)pos.front(.055*d,.219-.022*j,.032,.096,.016,0xc3d4cf,M.MATTE)
  pos.front(0,.248,.032,.212,.011,0x668890,M.MATTE)
 }
 for(let d of [-1,1]){
  const f=p.sub(.103*d,.442,d*.098,1.057)
  f.box(0,.178,0,.174,.283,.014,walnut,M.MAPLE)
  f.front(0,.166,.008,.153,.247,paper,M.FABRIC)
  f.box(0,.301,.013,.068,.036,.014,silver,M.CHROME)
  for(let i=0;i<13;i++)f.box(-.013,.266-i*.015,.01,R.b(.052,.119),.002,.002,0x998875,M.MATTE)
  const q=p.sub(d*.514,.483,0,3.471)
  trail(q,R,l,6+d)
  for(let j=0;j<4;j++)q.box(d*j*.042,0,.01,.037,R.b(.171,.244),.138,R.pick([0x443434,0x885942,0x727242]),M.FABRIC)
 }
}
function millwork(f,l,R){
 // High glass shelves across two adjoining bays, with a planting
 // near the top of every other vertical stile.
 for(let d of [-1,1]){
  let p=f.sub(d*2.134,0)
  cabinet(p,l,R,d>0)
  if(l)for(const k of [-1,1]){
   const g=p.sub(k*1.447,.248,0,(d===k?4.096:3.652))
   trough(g,.646,l,R,11)
  }
 }
 register(f,l)
 f.pipe([-4.377,3.389,.758],[4.367,3.389,.758],.022,ebony,M.METAL)
 for(let x of [-4.031,0,4.031]){
  f.pipe([x,3.387,.021],[x,3.387,.784],.021,ebony,M.METAL)
  f.pipe([x,3.627,.023],[x,3.39,.616],.014,ebony,M.METAL)
 }
 for(let d of [-1,1]){
  f.pipe([-4.253+d*.211,.052,1.129],[-4.253+d*.211,3.41,.766],.019,iron,M.METAL)
 }
 for(let i=0;i<11;i++){
  let y=.246+i*.297
  f.pipe([-4.464,y,1.13-y*.107],[-4.042,y,1.13-y*.107],.014,iron,M.METAL)
 }
}
function carving(p,l){
 // Horse head above the till, in carved walnut.
 p.box(0,0,0,.18,.228,.084,walnut,M.MAPLE)
 p.pipe([0,-.024,.041],[0,.117,.203],.091,oak,M.PLANK,.068,10)
 p.ball(0,.102,.218,.083,oak,M.PLANK,.081,.097,11)
 p.pipe([0,.104,.23],[0,-.007,.357],.066,oak,M.PLANK,.043,11)
 p.ball(0,-.007,.357,.052,walnut,M.PLANK,.054,.053,11)
 for(let d of [-1,1]){
  p.pipe([d*.049,.137,.181],[d*.059,.225,.209],.026,oak,M.PLANK,.005,6)
  p.ball(d*.064,.103,.261,.012,ebony,M.GLASS,.012,.012,6)
  if(l===2)p.ball(d*.034,.009,.387,.009,ebony,M.MATTE,.012,.008,6)
 }
}
function tulips(q,l){
 // Yellow tulips in the white bottle on the service ledge.
 const r=rng(3683)
 lathe(q,[[.007,.001],[.061,.001],[.069,.012],[.069,.196],[.056,.231],[.028,.25],[.027,.284],[.032,.289],[.031,.301],[.024,.297]],0xf6f0e0,M.GLAZE,l===2?15:9)
 q.pole(0,0,.26,.019,.03,edge,M.FABRIC,.03,9)
 q.pipe([-.017,.264,.021],[-.042,.145,.056],.0028,edge,M.FABRIC,.0031,4)
 q.pipe([.009,.269,.029],[.026,.161,.058],.0026,edge,M.FABRIC,.0032,4)
 for(let j=0;j<8;j++){
  const f=q.sub(0,0,j*2.4),x=r.b(.046,.109),y=r.b(.421,.509)
  f.pipe([.009,.278,0],[x,y,0],.004,0x628439,M.MATTE,.003,6)
  for(let d of [-1,1])leaf(f.sub(.009,.002,d*r.b(.04,.979),.31),r,l,.072,r.b(.076,.126))
  const p=f.sub(x,0,r.b(-1.17,.528),y)
  p.ball(0,.015,0,.024,0xea991b,M.MATTE,.032,.022,8)
  if(l===2)for(let n=0;n<6;n++){
   const t=p.sub(0,0,n*TAU/6)
   t.pipe([.007,-.012,.001],[.019,.034,.003],.011,r.pick([0xf9c32b,0xf2b339,0xfbd053]),M.GLAZE,.015,7)
   t.ball(.022,.035,0,.013,0xffd147,M.MATTE,.014,.014,7)
  }
 }
}
const print=()=>pic('271 drink list',198,268,(c,w,h)=>{
 c.fillStyle='#faf6ed';c.fillRect(0,0,w,h)
 const R=rng(7241)
 c.strokeStyle='#57422e';c.lineWidth=1.4;c.strokeRect(7,7,w-14,h-14)
 textFit(c,'LOCAL UNION',99,28,139,17,'Serif',700,'#363939')
 textFit(c,'2 7 1',99,44,59,14,'Serif',640,'#363939')
 for(let j=0;j<3;j++){
  let y=72+j*62
  textFit(c,['FROM THE BAR','WINE','DRAFT'][j],99,y-4,118,10,'Serif',670,'#8b562c')
  c.fillStyle='#72675d'
  for(let i=0;i<4;i++)for(let x of [17,106]){
   c.fillRect(x,y+7+10*i,R.b(27,54),2.7)
   c.fillRect(x+59,y+7+10*i,5,2.7)
   c.fillRect(x,y+11+10*i,R.b(42,54),1)
  }
 }
})
export function barList(p,l){
 p.box(0,.002,0,.232,.004,.314,walnut,M.MAPLE)
 p.box(.001,.0047,.001,.223,.002,.306,paper,M.FABRIC)
 if(l===2){
  p.flat(0,.0062,0,.219,.298,0xffffff,M.POSTER,print())
  p.box(0,.007,-.148,.052,.004,.014,bronze,M.METAL)
 }
}
function tableCard(p,l){
 p.box(0,.005,0,.134,.009,.074,ebony,M.METAL)
 p.box(0,.088,0,.114,.168,.014,ebony,M.METAL)
 for(let a of [0,pi]){
  const t=p.sub(0,0,a)
  t.front(0,.09,.008,.108,.159,0xd5e8dd,M.MATTE)
  t.disk(0,.132,.0086,.029,.029,0xb89c6a,M.MATTE,8)
  t.disk(0,.132,.0092,.024,.024,0xb25a45,M.MATTE,8)
  if(l===2){
   sign(t,0,.132,.0099,.036,.02,'271',paper,'Serif',740)
   for(let k=0;k<6;k++)t.front(0,.085-.009*k,.009,k===0?.079:k===5?.041:.073,k===0?.004:.002,ebony,M.MATTE)
  }
 }
}
export function barTop(f,l){
 const R=rng(13851)
 tableCard(f.sub(-.481,.094,0,1.097),l)
 tulips(f.sub(.513,.166,.265,1.097),l)
 // Steel drainboard, brass fasteners and a few freshly cut lemons.
 f.box(0,1.098,-.062,8.962,.008,.134,0x908d84,M.METAL)
 if(l===2)for(let j=-95;j<=95;j++)for(let d of [-1,1]){
  f.box(j*.046,1.1025,-.057+.031*d,.027,.0013,.009,0x3f4441,M.MATTE,16)
 }
 for(let j=0;j<3;j++){
  const p=f.sub(.084+.079*j,.103+R.b(-.027,.026),R()*pi,1.133)
  p.ball(0,0,0,.048,0xe3b028,M.MATTE,.035,.036,9)
  p.ball(.046,0,0,.008,0xd59718,M.MATTE,.011,.01,6)
 }
 // Order slip rail and polished shakers on the rear worktop.
 for(let x of [-3.864,1.723,3.585]){
  const p=f.sub(x,-.915,0,.886)
  for(let k of [-1,0,1]){
   const q=p.sub(.103*k,0,R.b(-.169,.121))
   lathe(q,[[.039,.001],[.041,.015],[.027,.122],[.013,.142],[.013,.151],[.029,.176],[.037,.223],[.029,.237]],silver,M.CHROME,l===2?10:6)
  }
 }
}
export function backBar(f,l){
 const p=f.sub(-.479,-1.494)
 const R=rng(7044)
 millwork(p,l,R)
 carving(p.sub(4.319,.149,.27,2.498),l)
 espresso(p.sub(4.629,.022),l)
 for(let k=-1;k<=1;k++){
  const g=p.sub(-2.127+k*.613,.285)
  g.box(0,1.186,.12,.588,.543,.307,ebony,M.METAL)
  g.front(0,1.187,.277,.56,.501,0x4c5451,M.GLASS)
  for(let t of [-.177,-.059,.059,.177]){
   bottle(g,t,.946,.316,R,1,k+3)
   g.box(t,1.29,.312,.05,.103,.168,silver,M.METAL)
   g.front(t,1.399,.314,.067,.035,0x9ec3cd,M.GLOW)
  }
  g.box(0,.923,.259,.589,.054,.408,silver,M.CHROME)
 }
}
