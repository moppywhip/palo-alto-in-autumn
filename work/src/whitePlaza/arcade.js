// The vaults and square columns are the surveyed shell. Register the
// real glass, bronze stiles and shop furniture to the existing capitals.
import {pi,M,sin,cos,abs} from '../palette.js'
import {sign,labelUV} from '../atlas.js'
import {glass,glazing} from '../display.js'
import {openPair} from '../stanfordMall/shopfront.js'
import {blockS} from './cardinal.js'
import {book,door,doorSpan,place,wall,solid,half} from './bookPlan.js'

const metal=0x958675,edge=0x5d5246,oak=0x996c43,raw=0xc18b56
function entrance(q,_,l){
 const stone=0xe1cba4
 // The ceiling springs from the upper corners of the rectangular
 // windows. Shorter panes follow the arched intrados over the stiles.
 for(let i=-3;i<=3;i++){
  const x=4.4*i,f=q.sub(x,.004),W=4.024
  if(abs(i)===2){
   openPair(f,0,0,doorSpan,2.203,metal,l,{split:2.23,silver:0xa59074,sliding:true})
   const w=(W-doorSpan)*.5-.036
   for(let s of [-1,1])glazing(f,s*(doorSpan+w+.039)*.5,w,.047,2.185,1,metal,l,.003,.941,.046,.29)
   sign(f,0,2.437,.054,1.759,.18,'STANFORD BOOKSTORE',0xfffaf2,'Fraunces',600,1.4)
   if(l){
    const a=f.sub(.943,-.112,pi)
    a.box(0,2.318,0,.393,.18,.092,0x493733,M.METAL)
    sign(a,0,2.319,.051,.344,.122,'EXIT',0xe2ef9e,'Sans',700,1,true)
   }
  }else{
   glazing(f,0,W,.024,2.207,3,metal,l,0,.948,.047,.321)
   for(let s of [-1,1])f.box(0,.942,.066*s,W,.112,.027,0xafa598,M.METAL)
   f.box(0,.068,0,W,.136,.148,edge,M.METAL)
   if(l){
    sign(f,0,1.686,.042,1.046,.184,'STANFORD',0xf9f7df,'Fraunces',640,1.1)
    sign(f,0,1.535,.043,.827,.069,'B O O K S T O R E',0xfff9ed,'Fraunces',600,.5)
   }
  }
  f.box(0,2.185,.008,W+.14,.074,.129,metal,M.METAL)
  f.box(0,2.234,.065,W+.04,.025,.031,0xc4b9ac,M.METAL)
  glass(f,0,W,2.221,2.98,-.067,.335)
  if(!l)continue
  for(let t=0;t<4;t++){
   const dy=.087*t
   f.box(0,2.248+dy,-.158,W,.018,.064,0xddcfb8,M.MATTE)
  }
  for(let xx of [-.668,.668])f.box(xx,2.601,-.066,.029,.761,.061,metal,M.METAL)
  for(let z of [1.22,3.492]){
   const h=2.982
   f.box(0,h,z,1.382,.026,.062,metal,M.METAL)
   f.box(0,h-.021,z,1.368,.019,.042,0xfff4df,M.GLOW)
  }
 }
 for(let s of [-1,1]){
  const side=q.sub(s*15.278,2.688,s*pi/2)
  side.box(0,1.443,0,4.732,2.89,.13,stone,M.STUCCO)
  for(let i of [-1,0,1]){
   const x=1.208*i
   side.box(x,1.651,.066,.924,1.111,.122,0x7f694e,M.METAL)
   side.front(x,1.651,.131,.834,1.003,0x42382e,M.WINDOW)
   side.box(x,1.061,.146,1.03,.084,.247,0xd4c195,M.LIMESTONE)
   side.box(x,1.65,.143,.035,1.036,.053,metal,M.METAL)
  }
 }
}
// Slats follow the arc of a teak chair. Keep the top of the seat at
// the same 45 cm height used by the occupancy and sitting code.
export function teak(q,l,pale=false){
 const wood=pale?0xb48461:oak,seat=pale?0xd8ae7b:raw
 for(let s of [-1,1]){
  for(let t of [-1,1])
   q.beam([s*.246,.019,t*.213],[s*.206,.436,t*.178],.045,.043,wood,M.MAPLE)
  q.box(0,.242,.19*s,.424,.05,.04,wood,M.MAPLE)
  q.beam([s*.232,.43,.165],[s*.234,.65,.182],.038,.038,wood,M.MAPLE)
  q.box(s*.23,.654,-.02,.057,.041,.47,seat,M.MAPLE)
  q.box(s*.202,.406,0,.045,.056,.446,wood,M.MAPLE)
 }
 if(!l)q.box(0,.438,0,.442,.024,.45,seat,M.MAPLE)
 else for(let i=-4;i<=4;i++)q.box(0,.435,i*.049,.44,.03,.044,seat,M.MAPLE)
 for(let i=-5;i<=5;i++){
  const t=i*.141
  const x=sin(t)*.351,z=.088-.354*cos(t)
  const v=q.sub(x,z,-t)
  v.beam([0,.418,.012],[0,.877,-.057],.034,.038,wood,M.MAPLE)
  v.box(0,.891,-.061,.057,.072,.066,seat,M.MAPLE)
 }
}
export function slatTable(q,l,r=.51){
 const n=l?8:3,w=2*r/(2*n+1)
 for(let s of [-1,1]){
  for(let t of [-1,1])q.beam([s*.234,.016,t*.232],[s*.168,.659,t*.162],.059,.065,oak,M.MAPLE)
  q.box(.158*s,.677,0,.052,.065,r*1.45,oak,M.MAPLE)
  q.box(0,.27,s*.21,.406,.048,.044,oak,M.MAPLE)
 }
 for(let i=-n;i<=n;i++){
  const size=Math.sqrt(r*r-(i*w)**2)
  q.box(i*w,.727,0,w-.006,.052,2*size,i%2?0xc28955:0xb5814e,M.MAPLE)
 }
 for(let i=0;i<24;i++){
  const a=i*pi/12
  q.sub(sin(a)*r,cos(a)*r,-a).box(0,.722,0,r*.267,.063,.021,oak,M.MAPLE)
 }
}
function sandwichBoard(q,coffee,l){
 const white=0xf4f1e8,black=0x2a2624,red=0x932227
 for(let s of [-1,1]){
  const f=q.sub(0,0,s>0?0:pi)
  for(let t of [-1,1]){
   f.beam([.307*t,.012,.319],[.307*t,1.114,.006],.062,.047,white,M.MATTE)
   f.box(.307*t,.024,.316,.089,.047,.091,black,M.MATTE)
   f.box(.307*t,.334,0,.035,.035,.467,metal,M.METAL)
  }
  f.beam([0,.156,.273],[0,1.078,.031],.047,.599,white,M.MATTE)
  if(!l)continue
  const v=(x,y)=>f.p(x,y,.345-.264*y)
  const line=(y,w,h,uv,c)=>f.b.quad(v(-w/2,y),v(w/2,y),v(w/2,y+h),v(-w/2,y+h),c,M.SIGN,null,uv)
  line(.633,.242,.315,blockS(),0xffffff)
  line(.478,.498,.092,labelUV(coffee?'CAFÉ':'BOOKSTORE','Serif',660,1.35,5.162),red)
  line(.361,.438,.061,labelUV(coffee?'SECOND FLOOR':'WELCOME','Sans',690,1.2,6.31),black)
  line(.23,.293,.056,labelUV('OPEN','Sans',693,2.33,5.1),black)
 }
 q.pole(0,0,1.105,.021,.035,metal,M.METAL)
 q.pipe([-.322,1.112,0],[.322,1.112,0],.027,white,M.MATTE,.027,7)
}
export function arcade(plan,seat){
 const q=book()
 place(plan,q,20,entrance)
 let last=-half
 for(let x of [-door,door]){
  wall(plan,q,last,0,x-doorSpan*.5,0,.083)
  for(let s of [-1,1])wall(plan,q,x+s*1.13,0,x+s*2.068,0,.094)
  last=x+doorSpan*.5
 }
 wall(plan,q,last,0,half,0,.083)
 for(let s of [-1,1]){
  const board=q.sub(s*12.18,5.464,-s*.183,-.008)
  place(plan,board,.967,sandwichBoard,s>0)
  solid(plan,board,.635,.637,.046)
  wall(plan,q,s*15.26,0,s*15.26,5.022,.148)
  wall(plan,q,s*15.53,5.018,s*15.53,7.833,.115)
  wall(plan,q,s*6.611+.109,5.235,s*6.611+.109,7.907,.059)
  for(let i of [2.2,6.6,11,15.4]){
   solid(plan,q.sub(i*s,5.047),.438,.438,.045)
   solid(plan,q.sub(i*s,.096),.321,.127,.027)
  }
 }
 for(let [x,z,r,angle]of [[-13.17,3.358,.49,.148],[-4.605,3.381,.524,-.117],[.175,3.393,.483,.057],[4.463,3.229,.511,-.175],[12.816,3.303,.512,.124]]){
  const f=q.sub(x,z,angle)
  place(plan,f,1,(q,r,l)=>slatTable(q,l,r),r)
  plan.nav.push(g=>g.post(f,0,0,r-.026))
  for(let s of [-1,1]){
   const v=f.sub(s*(r+.271),s*.043,s*pi/2)
   place(plan,v,1,(q,_,l)=>teak(q,l))
   solid(plan,v,.458,.424,.03)
   seat(plan,v,s)
  }
 }
}
