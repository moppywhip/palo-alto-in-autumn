import {M,rng,pi,TAU,sin,cos,ceil,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {brass,black,chrome,milk,glow} from './shopfront.js'

export const silk=[0xf2ead9,0x688584,0x943a36,0x485564,0x302f2c,0xbc8158,0xd0b3a3,0x626843,0x5b393a,0xfff2d2,0xdca582]
export const suede=[0xb76036,0x312e2c,0xe0cbad,0x975634,0x8c3433,0x354e48,0x58463d,0x363748]
const tan=0xd4a97e,pearl=0xe8dbc8,iron=0x454543
// Small silhouettes visible through the storefronts. No billboard
// clothing. Tapered bags, heels, bottle stoppers and belts cast shadows.
export function handbag(f,c,l,k=1,style=0){
 const w=(style===1?.207:style===2?.377:.287)*k,d=(style===1?.081:.125)*k,h=(style===1?.166:style===2?.286:.208)*k
 const y=.019*k
 f.box(0,y+h*.48,0,w,h*.922,d,c,M.FABRIC)
 f.box(0,y*.537,0,w*.943,y,d*.959,tint(c,.694),M.MATTE)
 f.box(0,y+h*.956,0,w*.992,h*.09,d*.842,tint(c,.741),M.MATTE)
 if(!l)return
 let n=style===2?2:1
 for(let s=0;s<n;s++){
  const z=(s===0?1:-1)*(n===2?d*.272:0)
  if(l<2){
   f.box(0,y+h*1.287,z,w*.588,.02*k,.021*k,c)
   for(let a of [-1,1])f.box(a*w*.26,y+1.111*h,z,w*.062,.31*h,.021*k,c)
  }else{
   let prev
   for(let t=-3;t<=3;t++){
    let p=[sin(t*pi/6)*w*.286,h*(.991+(style===2?.657:.462)*cos(t*pi/6)),z]
    if(prev)f.pipe(prev,p,.011*k,tint(c,.83),M.MATTE,.011*k,4,false)
    prev=p
   }
  }
 }
 const b=style===0?brass:chrome
 for(let s of [-1,1]){
  f.box(.29*w*s,y+.928*h,.463*d,.032*k,.028*k,.031*k,b,M.METAL)
  if(l===2)f.box(w*.416*s,y+.479*h,d*.505,.012*k,.869*h,.009*k,tint(c,.768),M.MATTE)
 }
 f.box(0,y+.694*h,d*.488,w*.692,.47*h,.016*k,tint(c,1.075),M.MATTE)
 f.box(0,y+.479*h,d*.533,.054*k,.028*k,.023*k,b,M.METAL)
}
export function shoe(q,c,l,k=1,heel=true){
 // +z toward the toe, with an arched instep and a separate heel cap.
 const sole=heel?0xc4a381:0xe4e2d5
 let h=heel?.094:.029
 q.box(0,h*k,-.099*k,.071*k,.027*k,.06*k,sole,M.MATTE)
 q.box(0,.014*k,.087*k,.091*k,.016*k,.106*k,sole,M.MATTE)
 q.beam([0,h*k,-.081*k],[0,.014*k,.045*k],.019*k,.083*k,sole,M.MATTE)
 if(heel)q.box(0,.041*k,-.117*k,.017*k,.085*k,.026*k,tint(c,.681),M.MATTE)
 else q.box(0,.054*k,0,.074*k,.065*k,.191*k,tint(c,.852),M.FABRIC)
 if(!l){q.box(0,.048*k,.058*k,.094*k,.057*k,.173*k,c);return}
 q.ball(0,.048*k,.084*k,.054*k,c,M.MATTE,.039*k,.067*k,6)
 q.ball(0,(h+.041)*k,-.107*k,.044*k,c,M.MATTE,.054*k,.042*k,6)
 if(l===2){
  q.ball(0,.046*k,.028*k,.044*k,tan,M.MATTE,.017*k,.026*k,6)
  if(!heel)for(let i=0;i<3;i++)q.box(0,.088*k,(.019-.022*i)*k,.065*k,.008*k,.008*k,milk,M.FABRIC)
  else q.box(0,.079*k,.066*k,.031*k,.021*k,.017*k,brass,M.METAL)
 }
}
export function folded(f,x,z,c,l,w=.383,h=.08,d=.35){
 f.box(x,h*.479,z,w,h*.958,d,c,M.FABRIC,31)
 if(l===2){
  f.box(x,h*.446,z+d*.499,w*.968,h*.369,d*.074,tint(c,1.069),M.FABRIC,31)
  f.box(x-.319*w,h*.477,z+d*.542,.054,h*.729,.008,0xe9e4d7,M.MATTE,31)
 }
}
export function stack(f,c,l,R,n=4){
 const w=R.b(.321,.426),h=R.b(.053,.077)
 for(let i=0;i<n;i++)folded(f.sub(0,0,R.b(-.023,.023),i*h),R.b(-.013,.015),0,tint(c,R.b(.929,1.087)),l,w,h)
}
export function jacket(f,c,l,k=1,long=0,trim=brass){
 const d=.141*k,H=(.629+long)*k,w=.381*k
 f.box(0,H*.435,0,w,H*.87,d,c,M.FABRIC)
 f.box(0,H*.9,0,.786*w,H*.2,d,c,M.FABRIC)
 for(let s of [-1,1]){
  f.beam([s*w*.341,H*.929,0],[s*w*.656,H*.675,.018*k],.156*k,.159*k,c,M.FABRIC)
  f.beam([s*w*.649,H*.721,0],[s*w*.787,H*.186,.029*k],.131*k,.138*k,c,M.FABRIC)
  f.beam([s*w*.26,H*.975,.071*k],[s*w*.064,H*.744,.095*k],.039*k,.029*k,tint(c,.777),M.FABRIC)
 }
 if(l===2){
  f.box(0,H*.338,d*.517,.026*k,H*.627,d*.059,tint(c,.83),M.FABRIC)
  for(let i=0;i<4;i++)f.box(0,(.182+.148*i)*H,d*.597,.014*k,.014*k,.009*k,trim,M.METAL)
  for(let s of [-1,1])f.box(s*w*.326,.182*H,.506*d,.087*k,.113*k,.023*k,tint(c,.92),M.FABRIC)
 }
}
// A wooden shop form on a weighted disc. The purposefully small head
// and jointed wrists are shop fixtures, separate from the actor system.
export function form(p,l,c,skirt=false,k=1,extra=true){
 const ash=0xd9c8b4,linen=0xd7cfbb
 p.pole(0,0,0,.032,.267,chrome,M.METAL,.256,11)
 p.pole(0,0,.026,.824,.018,chrome,M.METAL,.018,6)
 if(!l){p.box(0,1.076*k,0,.41*k,.89*k,.19*k,c);return}
 p.pole(0,0,1.336*k,.174*k,.069*k,ash,M.MATTE,.066*k,8)
 p.ball(0,1.626*k,.012*k,.107*k,ash,M.MATTE,.145*k,.112*k,9)
 if(skirt){
  p.pole(0,0,.41*k,.518*k,.327*k,tint(c,.934),M.FABRIC,.173*k,11)
  p.pole(0,0,.921*k,.398*k,.154*k,c,M.FABRIC,.215*k,10)
  p.box(0,1.311*k,0,.381*k,.129*k,.18*k,c,M.FABRIC)
  p.pole(0,0,.918*k,.056*k,.176*k,iron,M.MATTE,.176*k,10)
  p.box(0,.942*k,.166*k,.087*k,.052*k,.037*k,brass,M.METAL)
 }else{
  jacket(p.sub(0,0,0,.829*k),c,l,.91*k,.004)
  p.pole(0,0,1.424*k,.051*k,.083*k,linen,M.FABRIC,.084*k,7)
 }
 for(let s of [-1,1]){
  const X=s*.099,Y=s===-1?-.038:.048
  p.pipe([s*.084*k,.896*k,0],[X*k,.419*k,Y*k],.085*k,skirt?ash:0x343839,skirt?M.MATTE:M.FABRIC,.063*k,7)
  p.pipe([X*k,.419*k,Y*k],[s*.114*k,.112*k,Y*k],.067*k,skirt?ash:0x35383a,skirt?M.MATTE:M.FABRIC,.041*k,6)
  shoe(p.sub(.116*s*k,Y*k,s*-.086,.032),0x302d2b,l,k,skirt)
  let elbow=s===1?.297:.239
  if(skirt)p.pipe([s*.165*k,1.323*k,0],[s*elbow*k,1.057*k,.045*k],.049*k,ash,M.MATTE,.039*k,7)
  const wrist=[s*.272*k,.864*k,(s===1?.17:.091)*k]
  p.pipe([s*elbow*k,(skirt?1.071:1.029)*k,.034*k],wrist,.04*k,ash,M.MATTE,.028*k,6)
  p.ball(...wrist,.041*k,ash,M.MATTE,.066*k,.032*k,7)
  if(l===2)p.ball(s*.305*k,.925*k,(s===1?.118:.084)*k,.03*k,ash,M.MATTE,.034*k,.038*k,5)
 }
 if(extra)handbag(p.sub(.282*k,.162*k,0,.521*k),tint(c,.708),l,k,1)
}
export function bottle(f,c,l,s=1,shape=0,cap=brass){
 const h=(shape===2?.164:shape===1?.132:.096)*s,w=(shape===2?.043:.056)*s
 const liquid=tint(c,.792)
 if(l===2&&shape===2){
  f.pole(0,0,0,h,w*.68,c,M.METAL,w*.639,6,false)
 }else f.box(0,h*.499,0,w*1.34,h,w,c,M.MATTE,31)
 if(!l)return
 f.box(0,h+.014*s,0,w*.708,.036*s,w*.691,cap,M.METAL,31)
 f.box(0,h+.009*s,0,w*.992,.013*s,w*.846,tint(cap,.779),M.METAL,15)
 if(l===2){
  f.front(0,h*.562,.542*w,w*.894,h*.489,c===black?pearl:milk,M.MATTE)
  for(let i=0;i<2;i++)f.front(0,h*(.521+.107*i),.559*w,w*.627,h*.046,liquid,M.MATTE)
  f.front(-.571*w,h*.469,.506*w,.007*s,h*.783,tint(c,1.288),M.METAL)
 }
}
export function necklace(p,c,l,k=1){
 p.pole(0,0,0,.194*k,.112*k,c,M.MATTE,.071*k,9)
 p.pole(0,0,.191*k,.077*k,.071*k,c,M.MATTE,.057*k,8)
 let old
 for(let i=-4;i<=4;i++){
  let t=i/4
  let a=[.082*sin(t*1.71)*k,(.074+t*t*.121)*k,(.119-.098*t*t)*k]
  if(old)p.pipe(old,a,.0048*k,brass,M.METAL,.0048*k,4,false)
  old=a
 }
 p.ball(0,.071*k,.121*k,.017*k,l===2?0xe9ede8:brass,M.CHROME,.026*k,.018*k,7)
}
