// The mirrored back bar has two tall wood cases and open liquor
// shelves in the middle. Framing is in metres from the bartender's side.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {trough,leaf,trail} from './unionCraft.js'
import {cellar,wrapPaper} from './unionCellar.js'
import {lathe,surface} from './tableware.js'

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
 let r=R.b(.032,.049),h=R.b(.132,.209),n=l===2?12:8
 const p=q.sub(x,z,l===2?R.b(-.409,.508):0,y)
 const neck=h+(shape===3?.071:.041)
 const shoulder=shape===2?.008:.022
 lathe(p,[[.001,0],[r-.006,0],[r,.007],[r,h-shoulder],[r*.953,h],
  [.017,neck-.008],[.014,neck],[.014,neck+.061],[.003,neck+.064]],c,M.GLAZE,n)
 if(l<2)return
 const style=shape+6
 const trim=shape===1||shape===3?0x8b2521:shape===2?0x262629:shape===5?0xc4601a:shape?ebony:edge
 wrapPaper(p,r,.034,h*(shape===3?.573:.608),style,n)
 p.pole(0,0,neck+.035,.033,.0165,trim,M.METAL,.017,n)
 p.pole(0,0,.008,.005,r+.0008,0x493729,M.GLAZE,r+.0008,n,false)
 p.pole(0,0,neck+.052,.004,.0177,edge,M.CHROME,.0177,n,false)
 if(shape===0||shape===3){
  p.pole(0,0,neck-.009,.024,.018,shape===0?paper:trim,M.MATTE,.016,n,false)
  p.pole(0,0,neck-.007,.005,.0187,bronze,M.METAL,.0187,n,false)
 }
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
// Hang by the loop. Rotate the copper profile and its rolled rim about
// the same point as the handle so the curved base faces the room.
function hungMug(q,angle,l){
 const u=cos(angle),v=sin(angle)
 const tilt=(x,y,z)=>[x,u*y-v*z,v*y+u*z]
 const profile=[[.002,-.048],[.037,-.048],[.043,-.045,edge],[.048,-.029],[.051,.008],
   [.046,.039],[.049,.042,0xf1b47d],[.049,.047,0xe8a063],[.044,.047,copper],
   [.043,.042],[.044,.013,0x773823],[.04,-.038,0x833620],[.003,-.04,0x6b3622]]
 lathe(q,profile,copper,M.METAL,l===2?13:7,(a,r,y,c,o)=>[...tilt(cos(a)*r,y,sin(a)*r),c,o])
 const points=[[0,-.032,-.044],[0,-.035,-.068],[0,-.017,-.079],[0,.027,-.076],[0,.035,-.045]]
 for(let j=1;j<points.length;j++)q.pipe(tilt(...points[j-1]),tilt(...points[j]),.006,edge,M.CHROME,.006,6)
}
function mugs(q,x,l){
 const f=q.sub(x,.482,0,1.649)
 f.pipe([0,-.33,0],[0,.244,0],.006,bronze,M.METAL,.006,7)
 for(let j=0;j<4;j++){
  const y=.165-j*.134
  const p=f.sub(0,.079,.469*sin(j+x),y)
  hungMug(p,1.059+.152*sin(j+2*x),l)
  p.pipe([0,.063,-.108],[0,.062,-.007],.005,bronze,M.METAL,.005,7)
 }
}
function shelfCups(p,l){
 p.box(3.308,1.368,.485,.818,.022,.107,walnut,M.MAPLE)
 for(let j=0;j<6;j++){
  const x=2.962+j*.137
  const f=p.sub(x,.543,1.023*sin(j*5),1.285)
  p.pole(x,.509,1.333,.073,.004,bronze,M.METAL,.005,6)
  hungMug(f,1.227+.393*sin(j*23),l)
 }
}
function glassRack(q,x,count,l,depth=.312){
 const p=q.sub(x,depth,0,1.359)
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
  if(i%2===0&&end)cooperage(p.sub(i*.323,0,0,1.896),0,l)
  for(let k=-1;k<=1;k++)bottle(p,i*.356+k*.107,1.49,.312,R,l,i+k+4)
 }
 monitor(p,0,2.628,.365,1.684,l,end)
 // Reflected upper clerestory divided into four slender panes.
 for(let i of [-.75,-.25,.25,.75]){
  p.front(i,3.923,.219,.46,1.067,0x788d8d,M.CHROME)
  p.box(i,3.954,.249,.465,.039,.046,bronze,M.METAL)
  if(l===2)for(let y of end?[3.993]:[3.397,3.993])bottle(p,i,y,.317,R,1,4)
 }
 for(let x of [-.5,0,.5])p.box(x,3.935,.244,.041,1.076,.129,oak,M.MAPLE)
 if(l){
  for(let d of [-1,1]){
   mugs(p,d*.987,l)
   if(d<0)glassRack(p,1.426*d,5,l)
  }
  if(end){
   glassRack(p,-.666,4,l)
   // A second row hangs in front of the dark space by the taps.
   // Each stem slides back between two parallel brass guides.
   glassRack(p,-1.089,9,l,.463)
   p.box(-1.091,1.366,.501,1.197,.026,.043,bronze,M.METAL)
   for(let x of [-1.624,-.583])p.box(x,1.38,.504,.044,.074,.056,iron,M.METAL)
  }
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
  const x=R.b(-.428,.412),y=R.b(1.654,2.224),z=R.b(-.239,.178)
  stem.pipe([.005,1.17,0],[x,y,z],.005,0x857339,M.MATTE,.0021,5)
  for(let j=1;j<=14;j++){
   const t=.526+j*.034,a=R.b(0,TAU),h=1.16+(y-1.16)*t
   const u=R.b(.023,.083)*cos(a),v=R.b(.018,.061)*sin(a)
   const X=x*t+u,Z=z*t+v
   stem.pipe([x*t,h,z*t],[X,h+.037,Z],.002,0x918135,M.MATTE,.0011,4,false)
   const m=stem.sub(X,Z,a,h+.04)
   if(l===2){
    for(let i=0;i<4;i++){
     const A=i*TAU*.25
     m.ball(.014*cos(A),.004*sin(2*A),.014*sin(A),.0136,i%3?0xffd032:0xffe675,M.FABRIC,.018,.012,4)
    }
    m.ball(u*.09,.004,v*.09,.008,0xe19417,M.FABRIC,.009,.008,4)
   }else m.ball(0,0,0,.014,0xffd522,M.FABRIC,.016,.017,5)
  }
 }
}

// Three floating shelves with clipped tickets and succulents occupy
// the plaster pier. A narrow lamp lights the register below.
const till=()=>pic('271 till',304,172,(g,w,h)=>{
 g.fillStyle='#eff3f0';g.fillRect(0,0,w,h)
 g.fillStyle='#314859';g.fillRect(0,0,w,21)
 textFit(g,'LU 271',34,11,46,12,'Serif',740,'#ffdfac')
 textFit(g,'BAR',255,11,48,10,'Narrow',680,'#ffffff')
 const labels=['TOAST','BURGER','SIDES','COFFEE','WINE','DRAFT','JUICE','WATER']
 for(let k=0;k<8;k++){
  const x=9+(k%2)*88,y=29+Math.floor(k/2)*34
  g.fillStyle=['#d3e2df','#fae4c6','#d8dfef','#e5ded7'][k>>1]
  g.fillRect(x,y,83,29)
  textFit(g,labels[k],x+41,y+15,68,11,'Narrow',630,'#2f383e')
 }
 g.fillStyle='#ccd8d9';g.fillRect(188,21,2,h)
 for(let i=0;i<5;i++){
  g.fillStyle='#a1abb2';g.fillRect(199,37+16*i,51+i%2*21,3)
  g.fillRect(280,37+16*i,9,3)
 }
 g.fillStyle='#43735b';g.fillRect(199,131,96,29)
 textFit(g,'SEND',247,146,71,12,'Narrow',700,'#ffffff')
})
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
  pos.front(0,.194,.032,.238,.135,0xffffff,M.LIT,till())
  const printer=pos.sub(.202,-.038,-.024)
  printer.box(0,.057,0,.125,.114,.148,0x373633,M.MATTE)
  printer.front(0,.079,.075,.089,.013,0x111719,M.MATTE)
  printer.front(.036,.039,.076,.013,.005,0x8bba84,M.GLOW)
  printer.box(0,.114,.033,.083,.003,.044,0x252523,M.MATTE)
  printer.box(0,.138,.039,.072,.043,.002,paper,M.FABRIC)
  for(let i=0;i<4;i++)printer.front(-.006,.151-i*.006,.0407,.049-i%2*.008,.0015,0x5b5d56,M.MATTE)
  const cord=[[0,.084,-.026],[.084,.023,-.059],[.124,.013,-.071],[.134,.026,-.054]]
  for(let i=1;i<cord.length;i++)pos.pipe(cord[i-1],cord[i],.004,ebony,M.MATTE,.004,5)
  const reader=pos.sub(-.232,.011,-.126)
  reader.box(0,.014,0,.092,.026,.128,ebony,M.METAL)
  reader.flat(0,.028,-.024,.074,.04,0x7da8aa,M.MATTE)
  for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)reader.box(j*.022,.029,.017*k,.015,.006,.011,k===2?j<0?0xa33c33:0x5e9479:0x615e59,M.MATTE)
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
  const x=-4.253+d*.211
  f.pipe([x,.04,1.129],[x,3.458,.762],.018,iron,M.METAL)
  f.pipe([x,.093,.972],[x,3.446,.59],.013,iron,M.METAL)
  f.pipe([x-.016,.064,1.129],[x+.016,.064,1.129],.063,ebony,M.MATTE,.063,14)
  f.pipe([x-.018,.064,1.129],[x+.018,.064,1.129],.026,silver,M.CHROME,.026,12)
  f.pipe([x,3.452,.575],[x,3.459,.768],.017,iron,M.METAL)
  f.pipe([x-.032,3.441,.758],[x+.032,3.441,.758],.037,iron,M.METAL,.037,11)
  for(let y of [.331,1.189,2.229,3.119])f.pipe([x,y,1.121-y*.107],[x,y,.986-y*.115],.011,iron,M.METAL)
 }
 for(let i=0;i<11;i++){
  let y=.246+i*.297
  f.pipe([-4.464,y,1.13-y*.107],[-4.042,y,1.13-y*.107],.014,iron,M.METAL)
 }
}
function carving(p,l){
 // The walnut head sits directly on the white pier. Each section
 // narrows from the cheekbone to the bridge of the nose.
 const sections=[
  [-.061,-.005,.089,.143,0],[.019,.002,.087,.159,0],
  [.105,.047,.078,.143,.119],[.165,.076,.079,.112,.241],
  [.209,.069,.089,.109,.363],[.238,.063,.075,.091,.487],
  [.267,.044,.059,.071,.617],[.325,-.003,.045,.061,.551],
  [.368,-.042,.052,.058,.376],[.394,-.054,.046,.047,.254],
  [.413,-.059,.028,.037,.228],[.421,-.063,.003,.004,0]
 ]
 const n=l===2?16:10
 surface(p,n,sections.length-1,(s,t,j,k)=>{
  const [z,y,w,h,slope]=sections[j],a=s*TAU
  const v=h*sin(a),c=j>7?0x714129:0x966042
  return [w*cos(a),y-v,z+slope*v,tint(c,.896+.113*cos(k*5.6))]
 },M.PLANK)
 for(let d of [-1,1]){
  p.ball(d*.057,.055,.193,.039,oak,M.PLANK,.066,.071,9)
  p.ball(d*.071,.101,.248,.011,0x211410,M.GLAZE,.013,.012,7)
  p.pipe([d*.069,.121,.222],[d*.063,.115,.272],.016,walnut,M.PLANK,.006,8)
  p.pipe([d*.038,.147,.173],[d*.059,.245,.178],.028,oak,M.PLANK,.003,7)
  if(l<2)continue
  p.pipe([d*.039,.164,.193],[d*.058,.225,.185],.012,walnut,M.PLANK,.003,6)
  p.ball(d*.041,-.036,.392,.012,0x452719,M.PLANK,.014,.011,7)
  p.ball(d*.037,-.038,.398,.009,ebony,M.MATTE,.008,.007,6)
  p.pipe([d*.048,-.066,.373],[d*.011,-.081,.419],.004,ebony,M.MATTE,.002,5)
  for(let j=0;j<7;j++){
   const z=.009+.024*j,h=.165+.027*sin(j*.472)
   p.pipe([0,h,z],[d*.062,h-.027,z-.035],.014,walnut,M.PLANK,.011,6)
   p.pipe([d*.062,h-.027,z-.035],[d*.081,h-.082,z-.072],.011,walnut,M.PLANK,.002,6)
  }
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
 for(let x of [-4.236,1.019,3.137]){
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
 carving(p.sub(4.306,.097,-.095,2.659),l)
 espresso(p.sub(4.629,.022),l)
 cellar(f,l)
 if(l){
  shelfCups(f.sub(0,-1.494),l)
 }
}
