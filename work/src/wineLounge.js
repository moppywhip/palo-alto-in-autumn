// The two sitting areas use different chairs, colours and heights.
import {M,cos,sin,pi,TAU,rng,tint} from './palette.js'
import {pic} from './atlas.js'
import {cushion} from './upholstery.js'
import {lathe} from './tableware.js'
import {plateForTwo,readingLight} from './wineService.js'
import {seats520,tables520} from './ramona520Plan.js'
import {relief} from './ramonaStudio.js'
const walnut=0x4d2b1b,oak=0xac7443,black=0x282224,brass=0xb57c41,coffee=0x39251c
const red=0x94202c,hide=0xb36539,linen=0xffeecb,paper=0xd8be98
const iron=M.METAL
function medallion(j){
 return pic('ramona-weave-'+j,551,689,(p,w,h)=>{
  const r=rng(5201893+j)
  function diamond(x,y,R,c){
   p.beginPath()
   p.moveTo(x-R,y);p.lineTo(x,y-.989*R);p.lineTo(x+R,y);p.lineTo(x,y+.989*R);p.closePath()
   p.fillStyle=c;p.fill()
  }
  const ink='#412826',pale='#d6a977',blue='#4a5054',thread='#9d4734'
  p.fillStyle=j?thread:ink;p.fillRect(0,0,w,h)
  for(let [i,c]of [ink,thread,pale,ink,blue,thread,pale,ink].entries()){
   p.strokeStyle=c;p.lineWidth=3;p.strokeRect(5+6*i,5+6*i,w-10-12*i,h-10-12*i)
  }
  for(let i=0;i<18;i++)for(let k=0;k<23;k++){
   const x=16+30.51*i,y=15+29.961*k,c=(i+k)%2?pale:thread
   diamond(x,y,11,c);diamond(x,y,7,ink)
   diamond(x,y,i%2===0?5:4,c)
   for(let s of [-1,1])for(let t of [-1,1])diamond(x+9*s,y+9*t,3.9,r.pick([pale,blue]))
  }
  for(let i=-1;i<=1;i++){
   const x=.5*w,y=h*.5+i*181
   for(let [k,c]of [pale,ink,thread,blue,pale,ink,thread].entries())diamond(x,y,117-k*15,c)
   for(let j=0;j<12;j++){
    let a=j*TAU/12
    diamond(x+sin(a)*64,y+cos(a)*64,9,ink)
    diamond(x+sin(a)*64,y+cos(a)*64,6,pale)
   }
  }
  for(let j=0;j<42000;j++){
   p.fillStyle=j%3?'#fff2c342':'#18192158'
   p.fillRect(r()*w,r()*h,r.b(.17,1.771),r.b(.377,2.316))
  }
 })
}
function rug(f,l,x,d,w,h,j){
 const q=f.sub(x,-d)
 q.flat(0,.012,0,w,h,0xe6ccbb,M.SIGN,medallion(j))
 if(l===2)for(let i=-1;i<=1;i+=2)for(let k=0;k<69;k++){
  let x=w*(k/70-.485)
  q.flat(x,.009,i*(h*.5+.013),.012,.047+.018*cos(k*4),0xddbf99,M.FABRIC)
 }
}
function chair(q,l,w,d,style){
 const sofa=style==='settee',booth=style==='banquette',plush=sofa&&w>2.1||booth
 const wine=style==='club',c=plush?0xe4b98e:wine?red:hide
 const back=plush?.957:wine?.992:.893
 const arms=sofa?.17:booth?.072:.131
 const many=w>1.7?3:w>1.307?2:1
 const edge=w/2-arms*.48,seatWidth=(w-arms*1.672)/many
 for(let i of [-1,1])for(let s of [-1,1]){
  let u=(w*.5-.086)*i
  q.pole(u,(d*.5-.093)*s,0,.173,.028,walnut,M.PLANK,.037,6)
 }
 cushion(q,l,0,.216,0,w,.199,d-.026,tint(c,.72),-1,0,0,.057,.002)
 for(let i=0;i<many;i++){
  let x=seatWidth*(i-(many-1)/2)
  cushion(q,l,x,.353,.071,seatWidth-.012,.152,d-.169,c,plush?3:-1,.012,0,.062,.008)
  let wide=w/many
  cushion(q,l,(i-(many-1)*.5)*wide,(back+.187)/2,-d*.5+.137,wide-.009,back-.172,.183,c,plush?3:-1,-.134,0,.067,.019)
 }
 for(let s of [-1,1]){
  cushion(q,l,edge*s,.441,.026,arms,.422,d-.083,tint(c,.944),plush?3:-1,-.063,0,.061,.017)
  if(l&&!plush){
   cushion(q,l,edge*s,.634,.021,arms+.005,.089,d-.09,c,-1,0,0,.036,.011)
   if(wine)for(let j=0;j<8;j++)q.ball(edge*s,.331+j*.044,d*.5-.007,.006,brass,M.CHROME,.006,.006,5)
  }
  if(plush&&l){
   cushion(q,l,(edge-.222)*s,.638,-.171,.382,.362,.141,0xf2dbc3,s===1?2:0,-.294,.327*s,.05,.032)
  }
 }
 if(!l||w>1.1)return
 for(let i=0;i<3;i++)q.ball((i-1)*.151,.742,-d*.5+.243,.012,tint(c,.685),M.MATTE,.013,.009,6)
}
export function highChair(q,l){
 const seat=.704,w=.18
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   const F=t===-1
   q.beam([s*.21,.006,t*.225],[s*w,.646,t*.18],.041,.039,walnut,M.PLANK)
   if(F)q.beam([s*w,.613,-.172],[s*.221,1.122,-.235],.038,.04,walnut,M.PLANK)
  }
  q.box(0,.267,s*.206,.422,.033,.037,oak,M.PLANK)
  q.box(s*.201,.279,0,.037,.034,.413,oak,M.PLANK)
 }
 q.box(0,.582,0,.432,.087,.424,coffee,M.PLANK)
 cushion(q,l,0,.658,.009,.439,.091,.422,red,-1,.02,0,.039,.003)
 for(let i=0;i<3;i++)q.box(0,.893+i*.123,-.207-.012*i,.426,.071,.029,walnut,M.PLANK)
 if(l)q.box(0,.283,.219,.417,.011,.027,brass,M.METAL)
}
function table(q,l,w,h,H,j){
 let high=H>.8
 q.box(0,H-.061,0,w-.026,.044,h-.027,coffee,M.PLANK)
 q.box(0,H-.022,0,w,.044,h,high?walnut:0xb37b47,M.MAPLE)
 if(!high){
  for(let s of [-1,1])for(let t of [-1,1]){
   const p=q.sub(s*(w/2-.062),t*(h/2-.083),s===1?0:pi)
   p.pipe([-.126,.341,0],[.061,.036,0],.017,black,iron)
   p.pipe([.061,.02,0],[.032,.019,0],.022,black,iron)
   p.box(-.112,.34,0,.134,.066,.029,black,iron)
  }
  for(let t of [-1,1])q.box(0,.206,t*(h/2-.083),w-.147,.031,.027,black,iron)
 }else{
  q.pole(0,0,0,.059,.287,black,iron,.226,13)
  q.pole(0,0,.042,H-.093,.053,black,iron,.046,8)
 }
 if(l)plateForTwo(q.sub(0,0,0,H),l,j)
}
function mantel(f,l,rear){
 // Recessed firebrick, curved screen and fired blue-and-ocher
 // surrounds. The metal mesh sits in front of the split logs.
 const w=1.644,h=rear?3.414:2.761
 const color=rear?0xb49369:0xd0a471
 const b=f.sub(0,-.146)
 b.box(0,h*.5,-.387,w,h,.606,color,M.STUCCO,63)
 for(let s of [-1,1])b.box(s*.672,.548,-.031,.314,1.088,.382,color,M.STUCCO)
 b.box(0,(h+.954)*.5,-.034,w,h-.941,.389,color,M.STUCCO)
 b.box(0,.062,.089,w+.041,.122,.271,0x855941,M.BRICK)
 b.front(0,.491,-.069,1.062,.981,0x312521,M.BRICK)
 for(let j=-2;j<=2;j++){
  const x=j*.197
  b.pipe([x-.139,.178,-.028],[x+.148,.283,.156],.056,0x483529,M.BARK,.052,9)
  b.pipe([x+.144,.278,.149],[x+.154,.285,.163],.049,0x856444,M.PLANK,.047,8)
 }
 const u=b.sub(0,.205)
 for(let s of [-1,1]){
  u.box(s*.501,.461,0,.037,.776,.04,black,M.METAL)
  u.box(s*.247,.435,.008,.016,.681,.021,black,M.METAL)
 }
 u.ring(0,.762,0,.504,.142,.031,black,M.METAL,16)
 u.box(0,.107,.012,1.113,.044,.058,black,M.METAL)
 if(l){
  for(let i=-19;i<=19;i++){
   let x=i*.025
   u.box(x,.436,0,.003,.673,.007,black,M.METAL)
  }
  for(let j=0;j<23;j++)u.box(0,.106+j*.03,.005,1.012,.002,.008,black,M.METAL)
  const icon=relief()
  for(let s of [-1,1])for(let t of [-1,1])b.front(.136*s,1.457+.136*t,.169,.271,.269,0xefbf9e,M.SIGN,icon)
  if(rear){
   for(let j=0;j<4;j++)b.front(0,1.837+j*.367,.169,.362,.362,0xecc7a4,M.SIGN,icon)
   b.box(0,1.79,.184,1.693,.119,.314,0xa58761,M.TRAVERTINE)
   for(let s of [-1,1]){
    const vase=b.sub(.661*s,.214,0,1.852)
    const navy=0x284957
    lathe(vase,[[.066,0],[.083,.014],[.106,.12],[.105,.153,0xd6a350],[.083,.188],[.056,.209],[.056,.258],[.068,.269,0xd6a350],[.058,.275]],navy,M.GLAZE,13)
   }
   for(let j=-2;j<=1;j++){
    const v=b.sub(j*.224+.115,.218,0,1.853)
    v.pole(0,0,0,.126,.05,j%2?0x8d704b:0x9c472b,M.GLAZE,.03,10)
    v.pole(0,0,.126,.043,.009,0xffc478,M.GLOW)
   }
  }
 }
}
function floorLight(q,l){
 q.pole(0,0,0,.046,.18,black,iron,.129,12)
 q.pole(0,0,.043,1.794,.016,black,iron,.018,8)
 lathe(q,[[.046,1.62],[.123,1.713],[.273,1.826],[.258,1.829],[.123,1.741],[.042,1.661]],0xc47640,M.GLAZE,15)
 q.ball(0,1.821,0,.121,0xfac181,M.GLOW,.059,.122,8)
}
export function lounge520(f,l){
 mantel(f.sub(2.936,-3.106,pi/2),l,false)
 mantel(f.sub(.951,-15.546),l,true)
 if(l){
  rug(f,l,2.043,3.154,2.223,4.826,0)
  rug(f,l,1.381,13.562,4.592,4.353,1)
 }
 for(let [x,d,a,w,h,style]of seats520){
  let q=f.sub(x,-d,a)
  if(style==='stool')highChair(q,l)
  else chair(q,l,h,w,style)
 }
 for(let [j,[x,d,a,w,h,H]]of tables520.entries())table(f.sub(x,-d,a),l,w,h,H,j)
 floorLight(f.sub(3.211,-4.531),l)
 const dark=0x42231e
 for(let [x,d,w,h]of [[3.041,15.598,2.479,.691],[-.652,15.571,1.431,.811],[3.124,1.361,.911,1.382]]){
  const q=f.sub(x,-d)
  q.box(0,.278,0,w,.476,h,dark,M.PLANK)
  q.box(0,.531,0,w+.021,.057,h+.024,walnut,M.MAPLE)
  for(let j=0;j<4;j++){
   const X=(j-1.5)*w*.235
   q.front(X,.266,h*.5+.011,w*.221,.359,0x834021,M.MAPLE)
   if(l)q.ball(X,.403,h*.5+.025,.016,brass,M.METAL,.016,.014,6)
  }
  readingLight(q.sub(w*.119,0,0,.563),l)
 }
}
