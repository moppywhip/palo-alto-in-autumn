// The sign, palm beds and two outdoor dining areas at Valley Way.
// The joint layout changes direction where the arcade turns the corner.
import {pi,sin,cos,rng,round,tint,M} from './palette.js'
import {Frame} from './mesh.js'
import {village,arcadeGrade,valleySide} from './villagePlan.js'
import {fieldstone} from './villageLots.js'
import {sign,pic,textFit} from './atlas.js'
import {bush,tuft,greens,pots} from './garden.js'
import {chair} from './props.js'
import {flowers} from './lotus.js'
const bronze=0x594335,iron=0x282b27,oak=0x75513c,wood=0xbc8151,post=0x755335,
      red=0xb3231a,honey=0xffb018,black=0x2f2923,metal=0x797569,melon=0xe76c17,
      cream=0xffefd4,pearl=0xfbf8ed,sand=0xbaa48e
const pylon=[49.712,118.683,.524]
function lattice(){
 return pic('village lantern lattice',355,424,(c,W,H)=>{
  c.fillStyle='#ffc867';c.fillRect(0,0,W,H)
  c.fillStyle=c.strokeStyle='#443229'
  for(let [a,b]of [[0,119],[304,424]]){
   c.lineWidth=5
   for(let j=-1;j<24;j++){
    let x=W*j/23
    for(let s of [-1,1]){
     c.beginPath()
     c.moveTo(x,a);c.lineTo(x+s*14.926,b);c.stroke()
    }
   }
  }
  for(let y of [118,181,243,304])c.fillRect(0,y-3,W,6)
  c.fillRect(0,0,5,H);c.fillRect(W-5,0,5,H)
  for(let [j,name]of ['TOWN &','COUNTRY','VILLAGE'].entries()){
   c.save();c.translate(W/2,150+61.5*j)
   let a=j===0?.929:j===1?1.067:.97
   c.scale(.974,1.093*a)
   textFit(c,name,0,0,W-13,54,'Fraunces',670,'#3b2922',-1)
   c.restore()
  }
 })
}
function beacon(q,l){
 // Point cloud at 49.71,118.68. Metal fascia and frame around lit glass.
 const base=2.514,top=4.961
 fieldstone(q,0,0,2.47,1.138,.785,l,.264)
 q.box(0,1.638,0,.511,1.748,.624,bronze,M.METAL)
 q.box(0,2.347,0,1.866,.214,.967,0x362b23,M.METAL)
 q.box(0,2.456,0,2.073,.162,1.171,bronze,M.METAL)
 q.box(0,4.984,0,2.667,.167,1.583,0x3b342c,M.METAL)
 for(let i=-2;i<=2;i++)q.box(.438*i,5.119,0,.052,.175,1.189,bronze,M.METAL)
 for(let k=0;k<4;k++){
  const f=q.sub(0,0,k*pi/2),front=k%2===0
  const u=front?.899:.467,U=front?1.224:.662,d=front?.467:.899,D=front?.662:1.224
  const n=[-f.v,-.072,f.u]
  const put=(p,q,r,s,c,m,uv)=>f.b.quad(f.p(...p),f.p(...q),f.p(...r),f.p(...s),c,m,n,uv)
  if(!front){
   put([-u,base,d],[u,base,d],[U,top,D],[-U,top,D],0x674831,M.METAL)
   if(l)for(let j=-7;j<=7;j++)f.beam([j*.061,base,d+.038],[j*.086,top,D+.046],.026,.041,bronze,M.METAL)
  }else{
   put([-u,base,d],[u,base,d],[U,top,D],[-U,top,D],0xe7daca,M.LIT,lattice())
   for(let s of [-1,1])f.beam([s*u,base,d],[s*U,top,D],.149,.096,0x4e3c32,M.METAL)
   if(l)for(let j=1;j<8;j++){
    let t=j/8
    for(let s of [-1,1])f.disk(s*(u+t*(U-u)),base+(top-base)*t,d+(D-d)*t+.082,.017,.017,metal,M.CHROME,8)
   }
  }
 }
}
// Two layers of late-season perennials, with drifts of color and a
// dense band of ground cover around the stacked-stone retaining walls.
const beds=[
 [44.968,111.261,1.114,4.771,1.823,.21,0],[46.967,114.402,.428,4.636,1.448,.17,1],
 [52.649,113.845,-.097,4.761,2.066,.182,1],[48.992,116.978,.489,3.85,1.571,.21,1],
 [64.583,94.082,-1.303,5.462,1.092,.519,1],[60.297,97.504,.097,5.701,1.134,.417,1],
 [55.032,95.347,.788,5.207,.981,.467,1],[53.832,90.922,-.931,3.796,1.258,.398,0],
 [58.116,86.03,-.638,4.54,1.561,.192,0],[60.194,85.315,1.111,2.16,1.002,.297,0],
 [41.637,56.686,1.138,9.977,.976,.497,1],[45.734,64.778,1.121,6.672,.898,.338,1]
]
function border(f,w,d,h,bright,l){
 const r=rng(f.x*11.6+f.z*.29),H=h+.264
 if(h>.286)fieldstone(f,0,0,w,d,h,l,.263)
 else f.box(0,.283+h/2,0,w,h,d,0x9b8266,M.STONE,31)
 f.flat(0,H+.098,0,w-.083,d-.081,0x5e4733,M.SOIL)
 let n=round(w/.388)
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*w/n
  const c=bright?r.pick([0xe96b6a,0xfaf0dc,0xaf1e51,0x9f2441]):0,green=r.pick(greens)
  bush(f,x,H+.093,-d*.093,r.b(.357,.619),r.b(.472,.793),green,r,l,c)
  if(l===2){
   for(let s of [-1,1]){
    tuft(f,x,H+.084,s*d*.319,.637,r.b(.334,.56),r.pick(greens),r)
    if(r()<.43)flowers(f,x,H+.397,d*.369*s,.157,l,r,!!bright)
   }
  }
 }
}
// Individual cloth panels meet at riveted struts. Small scalloped tabs
// hang from the yellow valances along the pizza and roadside storefronts.
function canopy(f,w,h,yellow,l){
 const c=yellow?0xf9b914:0xf8eed8,r=w*.5
 f.pole(0,0,0,h+.457,.035,iron,M.METAL,.032,8)
 f.pole(0,0,h+.389,.123,.048,black,M.METAL,.017,7)
 f.pole(0,0,h-.444,.213,.073,metal,M.METAL,.065,7)
 for(let i=0;i<4;i++){
  let q=f.sub(0,0,i*pi/2),n=yellow?10:6
  function rib(j){
   const x=j*w/n-r
   return q.p(x,h-.082*(1-x*x/(r*r)),r)
  }
  for(let j=0;j<n;j++){
   let x=(j+.5)*w/n-r
   const p=rib(j),P=rib(j+1),tip=q.p(0,h+.429,0)
   q.b.tri(p,P,tip,tint(c,1+.024*sin(j*2+i)),M.FABRIC)
   if(!l)continue
   const a=yellow?.242:.093
   let B=q.p(x+w/(2*n),h-a,r+.007),b=q.p(x-w/(2*n),h-a,r+.007)
   let gap=yellow?.019:.003
   q.b.quad([b[0]+q.u*gap,b[1],b[2]+q.v*gap],[B[0]-q.u*gap,B[1],B[2]-q.v*gap],P,p,c,M.FABRIC)
   if(l===2)q.pipe([x-w/(2*n),p[1]-q.y,r],[x+w/(2*n),P[1]-q.y,r],.009,tint(c,.859),M.FABRIC,.009,4)
  }
  if(l){
   q.pipe([0,h+.39,0],[r,h-.039,r],.021,black,M.METAL,.016,6)
   q.pipe([0,h-.312,0],[r*.684,h+.096,r*.684],.021,black,M.METAL,.015,6)
   q.pipe([0,h+.383,0],[0,h-.105,r],.016,metal,M.METAL,.012,6)
  }
 }
}
const picnic=[
 // Centroids and rotation of the four square parasols off Los Trancos.
 [57.742,89.442,-.741,3.664],[62.059,91.044,.357,3.503],
 [56.607,92.856,.626,3.586],[60.472,95.215,.231,3.071]
]
const yellow=[[38.93,5.767,3.127],[42.208,5.592,3.142]]
const pergola=[[24.269,5.936],[26.67,6.242],[29.169,6.231],[31.692,6.301],[34.156,5.999]]
const pizza=(b)=>village(b,arcadeGrade).sub(valleySide.x,valleySide.z,valleySide.a)
const dinners=[]
function service(q,style){
 let r=rng(519+q.x*93.744),seats=[]
 for(let s of [-1,1])for(let j of [-1,1]){
  let x=j*(style===0?.317:.429)
  let seat=q.sub(x,s*(style===0?.608:.668),s===1?pi:0)
  seats.push({seat,model:r()<.621?r.pick([20,22,23,24,25,26,27,28,29,31,32,33,35]):0})
 }
 dinners.push({q,style,seats})
}
for(let [x,z,a]of picnic)service(village(null,arcadeGrade).sub(x,z,a),1)
for(let [x,z]of yellow)service(pizza(null).sub(x,z),2)
for(let [x,z]of pergola)service(pizza(null).sub(x,z),0)


function table(b,{q,seats,style},l){
 const f=new Frame(b,q.x,q.z,q.a,q.y)
 if(style){
  const C=style===2?melon:iron
  for(let side of [-1,1])for(let j of [-1,1]){
   const x=side*.689
   f.beam([x,.061,.426*j],[x,.727,.287*j],.073,.061,C,M.METAL)
   f.beam([x,.061,.421*j],[x,.061,.712*j],.073,.058,C,M.METAL)
   f.beam([x,.064,.704*j],[x,.437,.751*j],.073,.061,C,M.METAL)
  }
  for(let s of [-1,1]){
   f.box(.0,.394,.68*s,1.831,.053,.278,C,M.METAL,31)
   for(let i=-1;i<=1;i++)f.box(0,.436,.688*s+.088*i,1.835,.038,.081,tint(wood,.974+i*.06),M.PLANK)
  }
  for(let j=-3;j<=3;j++)f.box(0,.745,.106*j,1.837,.048,.101,tint(wood,1+.025*cos(j*4)),M.PLANK)
 }else{
  f.pole(0,0,.005,.052,.327,iron,M.METAL,.261,10)
  f.pole(0,0,.045,.648,.064,iron,M.METAL,.061,8)
  f.box(0,.719,0,1.289,.061,.784,0xa6845e,M.PLANK)
  for(let s of [-1,1])for(let j of [-1,1])chair(f.sub(j*.317,s*.608,s===1?pi:0),l,0xb42421,iron)
 }
 if(!l)return
 const crust=0xbd6e35
 if(!style){
  f.pole(0,0,.758,.018,.251,metal,M.METAL,.269,19)
  f.pole(0,0,.777,.029,.241,crust,M.MATTE,.247,19)
  f.pole(0,0,.807,.014,.216,0xf2bc67,M.MATTE,.207,19)
  if(l===2)for(let k=0;k<14;k++){
   let r=.073+.112*(k%2)
   f.pole(r*cos(k*4.835),r*sin(k*4.835),.822,.009,.027,0xac381b,M.MATTE,.026,7)
  }
 }
 for(let [k,{model}]of seats.entries()){
  if(!model)continue
  let x=(k%2?1:-1)*(style?.528:.461),z=(k>1?1:-1)*.213
  f.pole(x,z,.769,.014,.143,pearl,M.STONE,.161,11)
  if(style){
   f.pole(x,z,.781,.023,.072,crust,M.MATTE,.071,10)
   f.pole(x,z,.803,.032,.085,0x48642f,M.MATTE,.061,8)
   f.ball(x,.838,z,.071,0xce8c35,M.MATTE,.044,.071,8)
  }
  const X=x*(style?.574:1.11),Z=z*.458
  f.pole(X,Z,.768,.182,.043,style?red:0x9eaaaf,M.VINYL,.057,9)
  if(style){
   f.pole(X,Z,.951,.015,.059,pearl,M.MATTE,.059,9)
   f.pipe([X,.963,Z],[X+.016,1.054,Z+.009],.005,red,M.MATTE,.005,4)
  }
 }
}
function shelter(q,l){
 // Paired redwood beams, steel lag bolts and tied bundles of string lights.
 const mid=29.17,width=12.984,d=4.241
 for(let z of [4.047,8.009]){
  q.box(mid,2.692,z,width,.246,.214,post,M.PLANK)
  q.box(mid,2.526,z,width+.12,.118,.228,oak,M.PLANK)
  for(let x of [23.677,27.991,32.711,35.037]){
   q.box(x,1.292,z,.241,2.591,.244,post,M.PLANK)
   q.box(x,.272,z,.304,.519,.302,0x5b4333,M.METAL)
   q.box(x,2.409,z,.266,.147,.283,0x5e472e,M.METAL)
  }
 }
 for(let j=-8;j<=8;j++){
  const x=mid+j*.763
  q.box(x,2.858,6.052,.158,.139,d+.518,tint(oak,.938+.123*cos(j)),M.PLANK)
  if(l)for(let u of [0,.082])q.disk(x,2.61+u,8.128,.023,.023,metal,M.CHROME,7)
 }
 for(let x of [23.521,29.231,34.862]){
  q.box(x,2.357,6.142,.043,.586,.048,iron,M.METAL)
  q.pole(x,6.142,2.021,.187,.197,iron,M.METAL,.061,10)
  q.pole(x,6.142,2.012,.026,.147,0xffebab,M.GLOW,.141,10)
 }
 q.box(mid,2.643,8.367,3.428,.432,.089,0x66241f,M.METAL)
 q.front(mid,2.641,8.417,3.341,.386,0xd3c9c6,M.GLOW)
 sign(q,mid,2.646,8.429,3.334,.32,'Howie’s Artisan Pizza',0x241924,'Fraunces',700,-1,false,true)
 q.box(mid+2.04,2.678,8.204,.457,.342,.119,0x6b452d,M.PLANK)
 sign(q,mid+2.04,2.686,8.27,.372,.282,'60',pearl,'Narrow',653)
 for(let i of [-1,1])q.beam([mid+i*1.44,2.823,7.814],[mid+i*1.554,2.694,8.369],.04,.037,black,M.METAL)
 const r=rng(521)
 for(let x of [24.348,27.607,32.179,34.427]){
  pots(q,x,7.416,r,l,1.071,0xfff5e6,.017)
  if(l)for(let j=0;j<6;j++)flowers(q,x+.184*cos(j),.942+.143*cos(j*2),7.417+.183*sin(j),.162,l,r,true)
 }
}
function corner(b,id,l){
 const f=village(b),p=f.sub(...pylon)
 beacon(p,l)
 const val=f.sub(46.444,110.135,pi/2)
 val.box(0,3.016,0,2.387,.267,.058,0x17543d,M.METAL)
 for(let a of [0,pi])sign(val.sub(0,0,a),0,3.018,.036,1.767,.186,'Valley Way',cream,'Narrow',540,4,false,true)
 for(let [x,z,A,w,d,h,bright]of beds)border(f.sub(x,z,A),w,d,h,bright,l)
 const shop=pizza(b)
 shelter(shop,l)
 for(let [x,z,w]of yellow)canopy(shop.sub(x,z),w,2.497,true,l)
 for(let [x,z,a,w]of picnic)canopy(f.sub(x,z,a,arcadeGrade),w,2.476,false,l)
 if(!l)return
 // Narrow stone slabs staggered across the first two court expansions.
 for(let j=0;j<7;j++){
  for(let i=0;i<25;i++){
   const x=23.51+.811*(i+(j%2)*.5),z=3.677+j*.553
   shop.flat(x,.005,z,.819,.541,tint(0xa89583,.916+.077*sin(i*13+23*j)),M.AGGREGATE)
  }
 }
 const letters=f.sub(62.551,87.336)
 letters.box(0,2.539,0,4.21,.541,.119,iron,M.METAL)
 sign(letters,0,2.531,.064,3.989,.274,'GOTT’S ROADSIDE',cream,'Sans',820,10,true,true)
}
export function roadside(world,insert){
 const f=village(null),q=f.sub(...pylon),nav=world.nav,p=pizza(null)
 const v=f.sub(50.271,86.32)
 insert(v.x,v.z,corner,0,39)
 nav.rect(q,0,0,2.511,1.17,.064)
 for(let [x,z,a,w,d]of beds)nav.rect(f.sub(x,z,a),0,0,w,d,.04)
 for(let z of [4.047,8.009])for(let x of [23.677,27.991,32.711,35.037])nav.post(p,x,z,.181)
 for(let x of [24.348,27.607,32.179,34.427])nav.post(p,x,7.416,.357)
 for(let t of dinners){
  insert(t.q.x,t.q.z,table,t,1.76)
  nav.rect(t.q,0,0,t.style?1.827:1.238,t.style?1.642:1.541,.056)
 }
}
export function roadsideGuests(dine){
 for(let t of dinners)for(let {seat,model}of t.seats)if(model)dine(seat,model)
}
