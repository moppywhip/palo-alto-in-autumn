// The backbar is open on both floors of shelving. A beer tower and a
// rack of inverted stems sit between the two rows of televisions.
import {pi,sin,cos,M,rng,tint} from './palette.js'
import {sign,textFit,pic} from './atlas.js'

export const fir=0x487467,lightFir=0x73917b,ink=0x282526,walnut=0x74442b,
 butcher=0xad784d,brass=0xc6a062,silver=0xadb3ad,maple=0xc18d56

function hour(){
 return pic('the-pro-amateur-hour',386,217,(g,w,h)=>{
  g.fillStyle='#faeee1';g.fillRect(0,0,w,h)
  const pen='#203828'
  textFit(g,'The Pro',w*.5,36,94,40,'Script',750,pen,-2,true)
  textFit(g,'AMATEUR',w*.5,111,272,54,'Narrow',830,pen,2)
  textFit(g,'HOUR',w*.5,165,188,41,'Narrow',810,pen,2)
  for(let s of [-1,1]){
   g.strokeStyle='#826433'
   g.beginPath();g.moveTo(193+109*s,155);g.lineTo(193+146*s,155)
   g.moveTo(193+112*s,163);g.lineTo(193+137*s,163);g.lineWidth=4;g.stroke()
  }
 })
}
export function screen(f,l,y,w,k){
 const h=w*.5625,L=k===2
 f.box(0,y,0,w+.053,h+.063,.094,0x1d1e1e,M.METAL)
 if(L){
  if(l)f.front(0,y,.049,w,h,0xc2cdca,M.LIT,hour())
 }else f.front(0,y,.049,w,h,k?0xc49d6b:0x448444,k?M.COURT:M.GRIDIRON,[0,0,1,1])
 if(l){
  f.box(0,y-h*.5-.029,.036,.086,.024,.031,ink,M.METAL)
  f.front(0,y-h*.5-.03,.054,.031,.006,0xff8665,M.GLOW)
 }
}
function paneled(q,l,w,n){
 q.box(0,.547,-.164,w,.893,.324,fir,M.EGGSHELL)
 q.box(0,.081,-.121,w,.161,.263,walnut,M.MAPLE)
 if(!l)return
 for(let y of [.182,.942])q.box(0,y,-.014,w,.089,.086,tint(fir,.963),M.EGGSHELL)
 for(let j=0;j<=n;j++){
  let u=(j/n-.5)*(w-.067)
  q.box(u,.564,-.012,.057,.723,.066,tint(fir,.914),M.EGGSHELL)
  if(j%4===2){
   q.box(u-.111,.71,.004,.069,.124,.019,ink,M.METAL)
   for(let h of [.686,.737])q.disk(u-.111,h,.016,.015,.016,0x4e4234,M.METAL,8)
  }
 }
}
function spout(q,l){
 q.pipe([0,1.223,-.003],[0,1.223,.151],.019,silver,M.CHROME)
 q.pole(0,.131,1.168,.071,.014,silver,M.CHROME)
 q.pole(0,.108,1.232,.178,.016,ink,M.METAL,.032,8)
 if(l===2){
  q.pole(0,.108,1.313,.07,.031,brass,M.METAL)
  q.pole(0,.108,1.387,.013,.034,silver,M.CHROME)
 }
}
function taps(q,l){
 q.box(0,1.228,0,1.663,.114,.128,brass,M.CHROME)
 for(let x of [-.683,.683])q.pole(x,0,1.042,.217,.048,brass,M.CHROME)
 for(let x of [-.853,.853])q.ball(x,1.228,0,.081,brass,M.CHROME)
 if(!l)return
 for(let i=-5;i<=5;i++)spout(q.sub(.139*i,0),l)
 q.box(0,1.061,.184,1.812,.019,.308,silver,M.METAL)
 if(l===2)for(let i=0;i<9;i++)q.box(0,1.073,.052+i*.031,1.763,.003,.011,ink,M.METAL)
}
const brown=[0x94471e,0x692513,0x212824,0x3f401d,0x382f21,0x867441,0xaf7648,0xb7b3a2]
function whiskey(p,l,h,j,R){
 const H=R.b(.228,.347),B=H*.669,c=R.pick(brown),r=R.b(.037,.051),neck=r*.46
 p.pole(0,0,h,B,r,c,M.METAL,r,7)
 p.pole(0,0,h+B,H*.131,r,c,M.METAL,neck,7)
 p.pole(0,0,h+H*.792,H*.19,neck,c,M.METAL,neck,7)
 p.pole(0,0,h+H*.97,.027,neck*1.162,R.pick([brass,0x872b1a,0x352920]),M.CHROME,neck,6)
 const tag=R.pick([0xffefcb,0xddd1a4,0xd7c9aa,0x322a25,0x8a3426,0xbb9a68,0xdba449])
 p.pole(0,0,h+H*.124,H*.344,r+.0019,tag,M.MATTE,r+.0019,7)
 if(j%3!==1){
  p.front(0,h+.309*H,r+.003,.043,.015,tag===0x322a25?0xf0ce96:0x685335)
  p.front(0,h+.237*H,r+.003,.031,.007,0xa16337)
 }
}
function gallery(f,l){
 const z=8.263,p=f.sub(4.712,-z,pi/2),w=7.986,R=rng(683597)
 for(let x of [-3.386,1.067]){
  p.box(x,2.311,0,.597,3.057,.574,fir,M.EGGSHELL)
  for(let s of [-1,1]){
   let t=p.sub(x,.291*s,s>0?0:pi)
   if(!l)continue
   for(let y of [1.269,2.072,2.263,2.904,3.082,3.665])t.box(0,y,0,.603,.062,.069,lightFir,M.EGGSHELL)
   for(let X of [-.271,.271])t.box(X,2.465,0,.057,2.387,.06,lightFir,M.EGGSHELL)
  }
 }
 for(let x of [-2.492,3.717]){
  p.box(x,2.906,0,.071,3.726,.143,ink,M.METAL)
  if(l)for(let y of [1.218,1.626,2.132,2.528])p.ball(x,y,.076,.021,brass,M.CHROME,.019,.016,5)
 }
 for(let i=0;i<2;i++){
  let h=i===0?1.994:2.583
  p.box(0,h,0,w,.104,.746,maple,M.MAPLE)
  if(l){
   p.box(0,h-.059,0,w-.203,.009,.074,0xffde99,M.GLOW)
   for(let s of [-1,1])p.box(0,h+.052,s*.392,w,.031,.046,brass,M.METAL)
  }
  if(l<2)continue
  for(let j=0;j<58;j++){
   let x=.134*(j-28.5)
   if(Math.abs(x+3.386)<.36||Math.abs(x-1.067)<.359||Math.abs(x+2.492)<.082||x>3.635)continue
   if(i===1||x>1.099||x<-2.1){
    if(R()>.103)whiskey(p.sub(x,R.b(-.017,.282),R.b(-.391,.374)),l,h+.064,j,R)
   }else if(j%2===0){
    let t=p.sub(x,0)
    for(let k of [-.143,.142]){
     t.pole(k,.177,h+.063,.14,.032,0xc6b89c,M.CHROME,.043,8)
     t.pole(k,.177,h+.196,.013,.044,silver,M.CHROME,.046,8)
    }
   }
  }
 }
 if(l){
  // The stems lock into pairs of channels screwed to the shelf.
  for(let j=0;j<17;j++){
   let x=(j-8)*.159-.563
   if(l===2)for(let k of [-.048,.048])p.box(x+k,1.898,.038,.019,.033,.612,brass,M.METAL)
   for(let z of l===2?[-.083,.071,.229]:[.118]){
    p.pole(x,z,1.917,.008,.041,silver,M.CHROME,.04,7)
    p.pole(x,z,1.823,.1,.006,brass,M.CHROME,.005,6)
    p.pole(x,z,1.731,.099,.039,0xb8ab95,M.CHROME,.014,7)
   }
  }
 }
 taps(p.sub(-.636,.236),l)
 // The red buzzers, narrow pass and street sign are visible from the
 // Dugout but hidden from the other face by the cupboards.
 const post=p.sub(-3.386,-.359,pi)
 if(l){
  post.box(0,1.626,-.032,.53,.192,.079,0x625d50,M.METAL)
  for(let s of [-1,0,1]){
   post.disk(.145*s,1.636,.046,.065,.067,ink,M.METAL,12)
   post.ball(.145*s,1.636,.062,.047,0xce241e,M.METAL,.047,.028,8)
  }
  let t=f.sub(4.711,-4.546)
  t.box(0,1.665,0,.177,.973,.035,0x195341,M.METAL)
  let mark=pic('pro-stanford',62,306,(g,w,h)=>{
   g.translate(w*.51,h*.5);g.rotate(pi*.5)
   textFit(g,'STANFORD  CT',0,0,286,41,'Sans',730,'#f6ecdc',3)
  })
  sign(t,0,1.665,.022,.14,.911,mark)
  const mesh=pic('pro-chicken-wire',127,112,(g,w,h)=>{
   g.strokeStyle='#e2d1b0';g.lineWidth=1.82
   for(let i=-1;i<=7;i++)for(let j=-1;j<=5;j++){
    g.beginPath();let x=(j+.5*(i%2))*w/5,y=i*h/6
    for(let a=0;a<7;a++)g.lineTo(x+14.77*sin(a*pi/3),y+11.97*cos(a*pi/3))
    g.stroke()
   }
  })
  const screen=p.sub(-2.585,-.313,pi)
  screen.box(0,1.129,0,.951,.085,.099,butcher,M.MAPLE)
  for(let s of [-1,1])screen.box(.486*s,1.533,0,.047,.887,.075,butcher,M.MAPLE)
  for(let j=0;j<2;j++)for(let k=0;k<2;k++)screen.front((j-.5)*.471,1.537+(k-.5)*.347,.026,.477,.35,0xb8ae92,M.SIGN,mesh)
 }
 for(let s of [-1,1])for(let [j,x] of [-2.416,-.659,1.616,3.371].entries()){
  let t=p.sub(x,s*.481,s===1?0:pi)
  t.box(0,4.568,-.324,.041,2.109,.044,ink,M.METAL)
  screen(t,l,3.394,1.616,[2,0,1,2][j])
 }
}
export function island(f,l){
 let side=f.sub(1.804,-8.351,pi/2),front=f.sub(3.405,-4.391),rear=f.sub(5.131,-8.342,-pi/2)
 paneled(side,l,7.847,11)
 paneled(front,l,3.091,5)
 paneled(rear,l,7.962,9)
 side.box(0,1.024,0,8.143,.09,.788,butcher,M.MAPLE)
 rear.box(0,1.024,-.064,8.231,.093,.796,0x84533a,M.MAPLE)
 front.box(0,1.023,.026,3.996,.092,.738,0xa36e42,M.MAPLE)
 f.box(3.434,.571,-12.261,3.383,1.084,.362,butcher,M.MAPLE)
 if(l){
  for(let i=0;i<10;i++)side.box(0,1.072,-.338+.075*i,7.735,.003,.073,tint(butcher,i%2?.981:1.021),M.MAPLE)
  side.pipe([-3.733,.329,.353],[3.911,.329,.353],.023,brass,M.CHROME)
  for(let j=-3;j<=3;j++)side.pipe([j,.304,.101],[j,.304,.384],.016,brass,M.CHROME)
  const pass=f.sub(4.042,-8.452,pi/2)
  pass.box(0,.509,-.039,7.746,1.022,.857,silver,M.METAL)
  for(let j=-3;j<4;j++){
   let d=j*1.03
   pass.box(d,1.038,.027,.755,.027,.657,0xd7d1bf,M.CHROME)
   pass.box(d,1.069,.061,.641,.031,.468,0x443b36,M.METAL)
   pass.box(d,1.091,.065,.575,.031,.417,0x7c7771,M.METAL)
   pass.box(d,.647,.401,.995,.651,.052,silver,M.METAL)
   pass.box(d,.854,.478,.622,.04,.071,ink,M.METAL)
   if(l===2)for(let k=0;k<=3;k++)pass.pole(d+.223,.149*k-.198,1.094,.093,.06,0xe2d8c3,M.CHROME,.074,8)
  }
 }
 gallery(f,l)
}
