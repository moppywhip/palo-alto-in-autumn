import {M,pi,rng,sin,cos,TAU} from '../palette.js'
import {glazing} from '../display.js'
import {pic,sign} from '../atlas.js'
import {along} from '../stanfordMall/axis.js'
import {chrome,letters,soffitLamp,glow} from '../stanfordMall/shopfront.js'
import {desk,rack} from '../stanfordMall/retail.js'
import {mirror} from '../stanfordMall/fittings.js'
import {form,handbag,shoe,bottle} from '../stanfordMall/merch.js'
import {chanel as u} from './nPlan.js'
import {sides,paper,bone,gold,pane,dado,shopDoor,shell,furnishing,lamps,visit,sofa,sideTable,rug,cabinet} from './promenade.js'
import {jewelry} from './jewelry.js'
import {install,block} from './structures.js'

// Peter Marino’s sequence of salons at 313. The walk turns with the
// corner window before opening on the central shoe salon.
const plaster=0xfaf8f1,onyx=0x191718,silver=0x9d9d94,flax=0xdbd8bd
const tea=0xbab47c,pepper=0xe22d39,fuchsia=0xb40953,powder=0xf1abb5
const looks=[onyx,onyx,silver,plaster,plaster,flax,0xc89752,fuchsia,pepper,powder]
const height=3.928
function fabric(j){
 return pic('Stanford 313 panel '+j,156,192,(c,w,h)=>{
  const r=rng(j+1798)
  c.fillStyle=j===0?'#f9f5e9':'#cdb269';c.fillRect(0,0,w,h)
  for(let i=0;i<713;i++){
   const x=r()*w,y=r()*h
   c.strokeStyle=r.pick(j===0?['#bbb99e','#514f49','#cecab9']:['#31242c','#ede0a3','#947046'])
   c.beginPath();c.moveTo(x,y);c.lineTo(x+r.b(-9,7),y+r.b(-8,11));c.lineWidth=r.b(.4,1.62);c.stroke()
  }
  if(j){
   for(let i=0;i<17;i++){
    c.fillStyle=r.pick(['#3f2f35','#d6a078','#19171a','#ffe4c0','#bd3944'])
    c.beginPath();c.ellipse(79+cos(i*.77)*(21+2*i),91+sin(i*.77)*(23+2*i),6+r()*4,11,i*.658,0,TAU);c.fill()
   }
  }
 })
}
function outside(f,_,l){
 const w=u.w
 dado(f,0,w,7.214,plaster,l,1.722,3.458,0,M.LIMESTONE)
 for(let [a,b]of [[0,6.35],[8.776,w]])dado(f,a,b,3.456,plaster,l,1.62,0,0,M.LIMESTONE)
 const D=u.entry
 for(let s of sides)f.box(D+1.193*s,1.719,-.403,.06,3.441,.807,plaster,M.LIMESTONE)
 f.box(D,3.471,-.334,2.445,.069,.751,plaster,M.MATTE)
 shopDoor(f,u,l,3.428,onyx,-.728,chrome,2.761)
 letters(f,D,3.739,.054,2.241,.311,'CHANEL',onyx,'Sans',690,6,false,.042)
 f.box(2.934,1.196,.016,.394,.277,.052,0xbca45c,M.METAL)
 if(l)sign(f,2.934,1.196,.05,.292,.067,'313',onyx,'Sans',640,4)
 for(let [a,b]of [[0,6.355],[8.772,w]])f.box((a+b)/2,.08,0,b-a,.154,.071,onyx,M.METAL)
}
function windowFront(p,w,l){
 const v=.486,h=3.667,x=-w*.5+3.108
 dado(p,-w*.5,w*.5,7.22,plaster,l,1.463,h,0,M.LIMESTONE)
 for(let [a,b]of [[-w*.5,x-2.544],[x+2.544,w*.5]])dado(p,a,b,h,plaster,l,1.407,0,0,M.LIMESTONE)
 pane(p,x-2.545,x+2.545,v,plaster)
 glazing(p,x,5.066,v,h,1,onyx,l,-.114,0,.072,.381)
 const q=p.sub(x,-1.828)
 q.box(0,1.863,0,5.363,3.739,.208,0xd7d0c6,M.STUCCO)
 q.box(0,.414,.851,5.268,.197,1.771,0xf9ede0,M.LIMESTONE)
 q.box(-1.163,1.009,.149,2.578,.848,.116,pepper,M.MATTE)
 for(let s of sides)q.box(2.592*s,1.862,.854,.144,3.746,1.731,plaster,M.MATTE)
 for(let [j,c]of [pepper,onyx,fuchsia,bone].entries()){
  const x=-1.776+j*1.16
  const t=q.sub(x,.98+.157*cos(j*2.112),.378-j*.171,.515)
  form(t,l,c,j%3===0,1.173,true)
  if(l){
   shoe(t.sub(-.104,.026,.174),onyx,l,.891,true)
   shoe(t.sub(.104,.025,-.163),onyx,l,.891,true)
   handbag(t.sub(.296,.218,-.171,.844),j===1?pepper:onyx,l,.853,j%2)
  }
  soffitLamp(q,x,3.592,1.332,l,onyx,.067)
 }
}
function lightBox(p,l,w,d,[c,kind]){
 p.box(0,1.711,.052-d/2,w,3.521,.091,onyx,M.MAPLE)
 p.box(0,.713,.055,w-.137,1.417,d-.144,c,M.LIMESTONE)
 p.box(0,2.267,-d*.38,w-.171,2.386,.064,bone,M.TRAVERTINE)
 for(let s of sides){
  p.box((w*.5-.042)*s,1.871,0,.094,3.772,d,onyx,M.METAL)
  p.box((w*.5-.099)*s,2.216,.137,.013,2.104,.032,glow,M.GLOW)
 }
 if(kind===1)sign(p,0,2.296,.112,w-.234,1.996,fabric(0),paper)
 for(let j=0;j<3;j++){
  const y=1.214+j*.591
  p.box(0,y,.043,w-.164,.038,d-.054,chrome,M.CHROME)
  for(let s of sides){
   let t=p.sub(s*w*.223,.09,.194*s,y+.019)
   if(kind===1)shoe(t.sub(0,0,-.801),looks[(j+(s===1?3:6))%10],l,1.051,j!==0)
   else handbag(t,looks[(j*3+3+s)%10],l,1.107,j%3)
  }
 }
}
function fitting(p,l,w,d,n){
 p.box(0,1.966,-d*.5,w,height,.125,n%2?plaster:onyx,M.MATTE)
 for(let s of sides)p.box(w*.5*s,1.966,0,.098,height,d+.017,onyx,M.MATTE)
 if(n===0){
  sign(p,0,1.941,.079-d*.5,w-.109,3.452,fabric(1),plaster)
  for(let s of sides)soffitLamp(p,s*.701,height,.16,l,onyx,.098)
  form(p.sub(-.618,.142,0,.049),l,onyx,false,1.112)
  form(p.sub(.713,.167,-.334,.022),l,pepper,true,1.069)
 }else{
  sign(p,0,2.024,.079-d*.5,w-.109,3.173,fabric(0),plaster)
  for(let s of sides)soffitLamp(p,s*.697,height,.195,l,onyx,.082)
  rack(p.sub(0,.026),w-.364,l,n===1?looks:looks.slice(3).reverse(),3,onyx,2.12)
 }
}
function lacquer(p,l,w,d,k){
 p.box(0,.13,0,w*.93,.232,d*.917,gold,M.METAL)
 p.box(0,.486,0,w,.574,d,k===1?onyx:paper,M.TRAVERTINE)
 p.box(0,.791,0,w+.021,.069,d+.027,paper,M.LIMESTONE)
 for(let j=-2;j<=2;j++){
  const x=j*w*.171
  if(k===0)handbag(p.sub(x,.036,-j*.202,.835),looks[(j+2)*2],l,1.096,j%2===0?2:0)
  else for(let i=0;i<2;i++)bottle(p.sub(x,(i-.5)*.343,0,.83),looks[j+2+3*i],l,1.043,(i+j+2)%2)
 }
}
function pendant(q,l,w,d){
 for(let j=0;j<7;j++){
  let h=2.526+.117*cos(j*3.14)
  const f=q.sub((j-3)*.551,sin(j*2.782)*.144)
  f.box(0,(h+height)*.5,0,.014,height-h,.014,onyx,M.METAL)
  f.box(0,h,0,.284,.269,.297,glow,M.GLOW)
  for(let s of sides){
   f.box(0,h+.139*s,0,.313,.023,.32,onyx,M.METAL)
   for(let t of sides)f.box(.139*s,h,.144*t,.019,.277,.02,onyx,M.METAL)
  }
 }
}
export function chanelShop(plan){
 shell(plan,u,{front:2,height,finish:0xe8dfcd,wallColor:plaster,door:-.401})
 const f=u.q,wing=along(f,u.p[1],u.p[2])
 const put=(...r)=>furnishing(plan,u,...r)
 install(plan,f.sub(u.w/2,0),(q,_,l)=>outside(q.sub(-u.w/2,0),_,l),null,5.792)
 install(plan,wing,(q,_,l)=>windowFront(q,wing.len,l),null,6.562)
 block(plan,wing.sub(-wing.len*.5+3.109,-.896),5.388,1.932)
 for(let s of sides)block(plan,f.sub(u.entry+1.222*s,-.405),.108,.8)
 // Leather goods on arrival, turned loggia into Shoes.
 for(let i=0;i<3;i++)put(.521,-2.147-i*2.373,-pi*.5,2.153,.566,lightBox,[paper,0])
 put(3.506,-4.671,pi*.5,3.701,.987,lacquer,0)
 put(3.298,-1.069,pi,3.151,.494,cabinet,[plaster,onyx,looks,'bags',4,3.582])
 put(10.763,-5.926,.722,3.591,.921,sofa,[flax,gold])
 put(12.657,-8.491,pi*.5,2.027,.783,sofa,[flax,gold,0])
 put(12.891,-6.733,0,.703,.707,sideTable,[paper,gold])
 put(7.944,-6.113,0,1.731,.778,jewelry,[paper,onyx,bone,0])
 for(let x of [3.076,8.941])put(x,-7.842,0,4.452,.327,(t,l,w,d)=>{
  t.box(0,height*.5,0,w,height,d,onyx,M.MATTE)
  mirror(t.sub(0,.204),l,w-.322,2.993,onyx)
 })
 // Opposed pleated vitrines and the central tweed banquette.
 for(let s of sides)for(let j=0;j<4;j++){
  let x=s===-1?2.79:15.42
  put(x,-9.929-j*2.233,s*pi*.5,2.133,.717,lightBox,[plaster,1])
 }
 put(8.228,-13.341,0,10.123,7.663,(p,l,w,d)=>rug(p,w,d,0xd9ceb9,onyx,2),null,false)
 for(let s of sides)put(8.521,-13.37+s*.544,s>0?0:pi,3.626,1.016,sofa,[tea,onyx])
 put(8.443,-13.476,0,3.87,.694,pendant,null,false)
 for(let x of [5.215,11.73]){
  put(x,-13.184,0,.831,.878,sideTable,[paper,onyx])
  put(x,-14.537,0,1.259,.798,sofa,[flax,onyx,0])
 }
 // Ready-to-wear, costume jewelry and beauty to either side of the
 // rear salon. The dogleg beyond is the back of house.
 put(8.662,-22.331,0,3.618,1.461,fitting,0)
 for(let s of sides)for(let k=0;k<2;k++)put(8.623+6.192*s,-19.509-k*2.821,s*pi*.5,2.762,.962,fitting,k+1)
 put(9.314,-18.872,0,4.349,1.163,lacquer,0)
 put(11.63,-25.483,0,3.161,.949,lacquer,1)
 put(5.81,-24.431,0,2.893,.78,jewelry,[onyx,gold,paper,0])
 put(10.811,-27.118,0,7.99,.217,(q,l,w,d)=>{
  q.box(0,1.992,0,w,4.011,d,0xbc826e,M.TRAVERTINE)
  q.box(0,1.932,.122,3.293,3.331,.072,paper,M.LIMESTONE)
  letters(q,0,2.113,.181,1.559,.263,'CHANEL',onyx,'Sans',690,6,false)
 })
 put(4.832,-26.339,-.113,3.647,.39,cabinet,[plaster,onyx,looks,'perfume',5,2.836])
 put(15.829,-26.412,0,2.726,.726,(p,l,w,d)=>desk(p,l,w,d,plaster,M.TRAVERTINE,onyx))
 // Continuous partition seals the service corridor.
 const b=[17.357,-28.328],c=[.251,-26.388]
 const t=along(f,c,b)
 block(plan,t,t.len,.23)
 install(plan,t,(p,_,l)=>p.box(0,height*.5,0,t.len+.25,height,.252,onyx,M.MATTE),null,t.len/2+.262)
 lamps(plan,u,[[2.339,-2.029,2.339,-7.055,4],[7.47,-1.847,7.47,-7.669,4],[9.729,-4.226,13.66,-8.117,3],[4.25,-9.087,4.25,-23.73,9],[8.299,-9.183,8.299,-23.83,8],[13.709,-9.022,13.709,-25.827,10],[5.716,-25.112,11.837,-25.112,4],[5.019,-20.839,12.317,-20.839,5],[10.772,-23.513,15.714,-23.513,4]],height,.071,onyx)
 visit(plan,u,[[2.465,-4.199,-.685,34],[9.142,-3.372,.624,28],[5.896,-4.079,.378,22],[4.036,-9.747,2.748,31],[10.423,-11.048,-1.986,35],[6.117,-15.518,-.92,25],[12.468,-17.954,.643,21],[10.239,-20.705,-1.832,33],[9.464,-24.737,-2.043,30]])
}
