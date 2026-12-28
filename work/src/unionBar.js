// The mirrored back bar has two tall wood cases and open liquor
// shelves in the middle. Framing is in metres from the bartender's side.
import {M,pi,TAU,cos,sin,rng,tint} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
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
export function monitor(f,x,y,z,w,l){
 const h=.5625*w
 f.box(x,y,z,w+.049,h+.067,.113,ebony,M.METAL)
 f.front(x,y,z+.062,w,h,0xb6b9c3,M.LIT,game())
 if(l===2){
  f.box(x,y-h/2-.021,z+.039,w-.016,.011,.037,0x3a3d43,M.METAL)
  f.front(x+w*.42,y-h/2-.021,z+.062,.012,.006,0x87db8b,M.GLOW)
 }
}
function bottle(q,x,y,z,R,l,k){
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
function mugs(q,x,l){
 const f=q.sub(x,.457,0,1.453)
 f.pipe([-.935,0,0],[.935,0,0],.013,silver,M.CHROME)
 for(let j=-6;j<=6;j++){
  let p=f.sub(j*.143,-.021,j%2?.221:-.056)
  p.pole(0,0,-.123,.091,.042,copper,M.METAL,.048,10)
  p.pole(0,0,-.036,.007,.051,0xe5ad72,M.METAL,.051,10)
  if(l===2){
   p.pole(0,0,-.122,.007,.044,0xffbd80,M.METAL,.045,10)
   p.pipe([.03,-.101,0],[.07,-.083,0],.005,copper,M.METAL)
   p.pipe([.069,-.084,0],[.067,-.018,0],.006,copper,M.METAL)
   p.pipe([.067,-.018,0],[.037,-.048,0],.005,copper,M.METAL)
   p.pipe([.053,-.026,0],[.053,.004,.021],.004,silver,M.CHROME)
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
   p.box(1.435*d,y-.023,.181,.795,.013,.014,0xffe9b5,M.GLOW)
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
 monitor(p,0,2.628,.365,1.851,l)
 // Reflected upper clerestory divided into four slender panes.
 for(let i of [-.75,-.25,.25,.75]){
  p.front(i,3.923,.219,.46,1.067,0x788d8d,M.CHROME)
  p.box(i,3.954,.249,.465,.039,.046,bronze,M.METAL)
  if(l===2)for(let y of [3.397,3.993])bottle(p,i,y,.317,R,1,4)
 }
 for(let x of [-.5,0,.5])p.box(x,3.935,.244,.041,1.076,.129,oak,M.MAPLE)
 mugs(p,0,l)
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
export function backBar(f,l){
 const p=f.sub(0,-1.409)
 const R=rng(7044)
 for(let d of [-1,1])cabinet(p.sub(d*2.571,0),l,R,d>0)
 for(let x of [-4.885,0,4.885]){
  const w=x===0?1.165:.593
  for(let i=0;i<4;i++){
   let y=1.56+.508*i
   p.box(x,y,.223,w,.054,.296,walnut,M.MAPLE)
   if(x&&i>1&&l===2)p.box(x,y-.061,.198,.078,.089,.212,bronze,M.METAL)
   for(let k=0;k<(x===0?8:4);k++){
    bottle(p,x-.5*w+.098+.134*k,y+.032,.241,R,l,k)
   }
  }
 }
 // Brass rail above the screens. A narrow ladder stays in the work aisle.
 p.pipe([-5.105,3.389,.758],[5.105,3.389,.758],.022,bronze,M.METAL)
 for(let x of [-4.478,-1.561,1.561,4.478])p.pipe([x,3.389,.341],[x,3.389,.777],.021,bronze,M.METAL)
 for(let d of [-1,1]){
  p.pipe([-4.914+d*.219,.077,1.11],[-4.914+d*.219,3.417,.764],.022,iron,M.METAL)
 }
 for(let i=0;i<11;i++){
  let y=.246+i*.297
  p.pipe([-5.132,y,1.12-y*.104],[-4.691,y,1.12-y*.104],.014,iron,M.METAL)
 }
 espresso(p.sub(3.61,0),l)
}
