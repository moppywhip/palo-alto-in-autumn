import {curve,lineOf,thread} from './tailor.js'
import {Frame,Batch} from './mesh.js'
import {M,pi,TAU,cos,sin,min,max,smooth,mix,rng,tint} from './palette.js'
import {portrait} from './portrait.js'
import {outerwear} from './windbreaker.js'
import {bicycle,bind,loft} from './person.js'
export const playerModels=[64,65]
const canvas=0xb7683d,leather=0x744932,edge=0x7e3926,jute=0xe8be7f,brass=0xc69a52
export function player(id,l){
 const b=new Batch(98200),onBike=id===65,tone=0xce9575,hair=0x281c18
 portrait(b,l,tone,hair,onBike)
 outerwear(b,l,tone,onBike)
 if(onBike)bicycle(b,l,0x872f23)
 pack(b,l,onBike?0:15)
 return b
}
function pack(b,l,bone){
 const start=b.vi,q=new Frame(b,0,0,pi*.5)
 const seam=(a,h,r,c=leather,m=77)=>b.tube(a,h,r,r,c,m,l===2?9:5,true)
 const n=l===2?36:16
 loft(b,[[.959,-.166,.056,.116],[.97,-.182,.078,.143],[.999,-.181,.086,.149],
 [1.152,-.177,.09,.145],[1.301,-.182,.084,.137],[1.369,-.176,.075,.126],[1.393,-.174,.053,.094]],
 canvas,77,n,0,.615)
 loft(b,[[.949,-.174,.054,.115],[.958,-.183,.072,.129],[.981,-.184,.085,.147],[1.028,-.184,.087,.152]],leather,77,n,0,.59)
 loft(b,[[1.212,-.194,.092,.136],[1.227,-.195,.093,.143],[1.32,-.187,.086,.152],[1.374,-.174,.078,.136],[1.391,-.173,.041,.125]],0xc76b3b,77,n,0,.59)
 loft(b,[[1.048,-.269,.015,.091],[1.064,-.267,.031,.109],[1.133,-.266,.029,.107],[1.174,-.264,.023,.1]],canvas,77,n,0,.5)
 if(l)for(let s of [-1,1]){
  let prev
  for(let [x,y,z] of [[-.178,1.048,.117],[-.029,1.077,.153],[.043,1.11,.155],[.108,1.269,.131],[.112,1.335,.129],[.081,1.401,.12],[.044,1.431,.114],[-.012,1.448,.112],[-.058,1.441,.113],[-.125,1.401,.114],[-.164,1.313,.116]]){
   const p=[x,y,z*s]
   if(prev){
    seam(prev,p,.024,0x523c32)
    b.ball(p,.024,.024,.024,0x503c34,77,10,6)
    seam([prev[0],prev[1],prev[2]+.022*s],[x,y,z*s+.022*s],.005,0xb4814c)
   }
   prev=p
  }
  let x=s*.085
  q.box(x,1.236,.28,.024,.147,.011,leather,77)
  q.box(x,1.205,.288,.029,.031,.008,brass,M.METAL)
  q.box(x,1.206,.295,.019,.016,.006,leather,77)
  q.ball(x,1.176,.292,.0032,brass,M.METAL)
  if(l===2){
   for(let i=0;i<9;i++)q.front(x,1.227+i*.007,.287,.0023,.003,jute)
   q.box(s*.112,1.139,.283,.014,.021,.009,0xc8ae81,M.METAL)
  }
 }
 if(l){
  q.box(0,1.3,.284,.079,.052,.005,0xe5ce97,77)
  q.box(0,1.301,.287,.071,.044,.004,0x263c33,77)
  for(let d=0;d<3;d++){
   const h=1.294+d*.008,r=.023-.006*d
   b.tri(q.p(-r,h-.004,.291),q.p(r,h-.004,.291),q.p(0,h+.009,.291),0xe5dcb9,77,[-1,0,0])
  }
  q.box(0,1.29,.291,.003,.012,.004,jute)
  for(let s of [-1,1]){
   seam([-.201,1.353,s*.087],[-.214,1.415,s*.056],.009)
   seam([-.214,1.415,s*.056],[-.213,1.422,0],.009)
  }
 }
 if(l===2)trimmings(q)
 bind(b,start,bone)
}
function trimmings(q){
 // Rolled front pocket, contrasting leather binding and a brass zipper.
 const pocket=(t,y=1.157,z=.300)=>q.p(t*.096,y-.009*t*t,z-.012*t**4)
 const seam=(f,r,c)=>thread(q.b,lineOf(36,v=>f(v*2-1)),r,c,77,6)
 seam(x=>pocket(x,1.162,.298),.0041,edge)
 seam(x=>pocket(x,1.156,.298),.0024,0x43362e)
 seam(x=>pocket(x,1.145,.301),.00186,0xdf8348)
 seam(x=>pocket(x,1.069,.299),.0027,0x9b5130)
 seam(x=>pocket(x*1.277,1.228,.29),.0038,0x75381e)
 seam(x=>pocket(x*1.276,1.235,.291),.0014,0xea9957)
 seam(x=>pocket(x*1.333,1.022,.273),.0024,0x633b26)
 for(let i=-15;i<=15;i++){
  const t=i/15,p=pocket(t)
  q.b.tube(p,[p[0]-.0018,p[1]-.002,p[2]-.00031],.00108,.00108,i%2?0xb59768:0x806547,17,5,false)
  for(let [y,z] of [[1.154,.295],[1.078,.295],[1.016,.273]]){
   q.b.tube(pocket(t,y,z),pocket(t+.037,y,z),.000696,.00069,0xe4b382,77,4,false)
  }
 }
 q.box(.057,1.153,.303,.012,.013,.006,brass,M.METAL)
 q.pipe([.057,1.151,.305],[.073,1.121,.308],.0039,brass,M.METAL,.0044,6)
 q.pipe([.072,1.124,.308],[.088,1.076,.309],.0033,0x463127,77,.0049,7)
 // Enamel pin. A small orange sun over two layers of hills.
 q.disk(-.059,1.108,.302,.0168,.0168,0xc9ad79,17,20)
 q.disk(-.059,1.108,.303,.0144,.0144,0x223d4a,77,20)
 q.disk(-.063,1.113,.304,.0051,.0051,0xf7bd51,77,14)
 for(let d of [-1,1]){
  let c=-.059+.0047*d
  q.b.tri(q.p(c-.008,1.102,.305),q.p(c+.008,1.102,.305),q.p(c+.002,1.112,.305),d===1?0xc8d0a6:0x789e8e,77,[-1,0,0])
 }
 // Side bottle in a gathered sleeve with a loop cap.
 const t=q.sub(.154,.186)
 t.pole(0,0,1.058,.167,.034,0x889994,17,.034,22)
 t.pole(0,0,1.225,.018,.034,0x93a99c,17,.027,24)
 t.pole(0,0,1.242,.026,.027,0x263537,77,.027,22)
 t.pole(0,0,1.241,.005,.028,0xe3c899,17,.028,22)
 t.ring(0,1.267,0,.015,.018,.009,0x2f3935,77,15)
 t.pole(0,0,1.028,.025,.026,edge,77,.043,24)
 t.pole(0,0,1.053,.123,.043,0x9c522e,77,.037,24)
 for(let y of [1.072,1.156,1.169])t.pole(0,0,y,.006,y>1.09?.039:.044,leather,77,y>1.09?.039:.044,18)
 for(let d of [-1,1]){
  let x=.084*d
  q.box(x,1.205,.3,.006,.029,.007,brass,17)
  q.box(x,1.191,.299,.02,.005,.011,0xd5b487,17)
  q.box(x,1.221,.299,.02,.005,.011,0xd5b487,17)
  q.box(x,1.291,.286,.023,.047,.008,leather,77)
  q.ball(x,1.302,.293,.003,brass,17)
  q.front(x,1.261,.293,.026,.005,0x874a32)
  q.pipe([d*.121,1.36,.223],[d*.139,1.263,.254],.004,0x90512e,77)
  q.pipe([d*.138,1.265,.254],[d*.142,1.035,.246],.004,0x76432c,77)
 }
}
