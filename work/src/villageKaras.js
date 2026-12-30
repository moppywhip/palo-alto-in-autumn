// The corner bakery has one clear counter turning toward the door, a
// continuous seat ledge along the other window and a pink service wall.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {envelope} from './villageRoom.js'
import {register} from './shopTill.js'
import {glass} from './display.js'
import {vessel} from './ceramic.js'
import {karas,ledge50,track50} from './villageValleyPlan.js'
import {frosting,karaMark,karaMenu} from './villageValleyArt.js'
const oak=0xd5a571,ash=0xb97744,shadow=0x4e342c,pale=0xeab5b7,rose=0xc05777,ivory=0xfef8ec,
 paper=0xfffbfa,steel=0xa8a8a4,dark=0x352b2b,coal=0x282328,glassEdge=0x708e88
const frost=[0xffefbf,0x512715,0xfff2d8,0x45251d,0xf4d972,0x6d3624,0xffe7da,0xe7c696,0xfff9e4,0xffeddc]
const cocoa=[false,true,true,true,false,true,true,false,false,false]
function tiers(){
 // Small painted cake studies for the three-panel print beside the window.
 return pic('50 • cakes',362,220,(c,w,h)=>{
  const light='#fff6ef',icing='#57302c',pink='#e5b7b9',mint='#d8e7d7'
  const ellipse=(x,y,u,v,k)=>{
   c.beginPath();c.ellipse(x,y,u,v,0,0,2*pi);c.fillStyle=k;c.fill()
  }
  const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
  rect(0,0,w,h,'#faf5ef')
  rect(0,18,115,186,mint);rect(251,25,112,103,'#f7dfe3')
  for(let i=0;i<3;i++){
   const y=i===2?97:149,x=[57,183,308][i],base=i===1?'#fffdf7':i===2?'#93b3b0':pink
   ellipse(x,y+25,18,4,base);rect(x-7,y+2,14,22,base)
   ellipse(x,y+2,47,9,'#c4aa9c');ellipse(x,y,47,9,base)
   for(let j=0;j<[2,3,1][i];j++){
    const u=39-8*j,v=y-j*34-5,m=i===2?light:icing
    ellipse(x,v,u,6,m);rect(x-u,v-33,u*2,33,m);ellipse(x,v-32,u,6,i===2?'#fffbf5':'#7d4844')
    for(let t=-2;t<=2;t++){
     const k=[pink,'#f2da9e',mint][(t+j+2)%3]
     if(i===1){
      ellipse(x-5+j*2,v-22,6,6,pink);ellipse(x+4+j*2,v-22,6,6,pink)
      c.beginPath();c.moveTo(x+j*2,v-5);c.lineTo(x-10+j*2,v-20);c.lineTo(x+10+j*2,v-20);c.fill()
     }else ellipse(x+t*u*.366,v-17-7*cos(j+4*t),3.2,3,k)
    }
   }
  }
  textFit(c,'love',184,25,57,21,'Script',440,'#c79656')
  rect(266,148,84,41,icing)
  for(let i=0;i<3;i++)rect(266,153+12*i,84,4,light)
 })
}
function carrier(q,l,w,d,h,i){
 const c=i%3===1?pale:i%3===0?0xf5d1d3:0xedafbc
 q.box(0,h*.453,0,w-.009,h*.907,d-.007,c,M.MATTE)
 q.box(0,h*.883,0,w,h*.214,d,tint(c,1.058),M.MATTE)
 if(!l)return
 for(let k of [-1,1]){
  q.box(.38*k*w,h*.5,.502*d,.017,h+.002,.005,shadow,M.MATTE)
  q.box(.38*k*w,h+.003,0,.017,.004,d,shadow,M.MATTE)
 }
 if(l===2){
  sign(q,0,h*.514,.505*d,w*.626,h*.468,'Kara’s Cupcakes',shadow,'Script',410,0)
  q.sub(0,0,pi).front(0,h*.476,.508*d,w*.327,h*.76,ivory,M.SIGN,karaMark('blade'))
 }
}
function cupcake(p,l,i,j){
 const base=cocoa[i]?i===2?0xa04c39:0x51322a:0xdfbc8a
 const frosting=frost[i],r=.0358+.0025*sin(j*21.112)
 p.pole(0,0,0,.036,r*.742,base,M.MATTE,r,l===2?11:6)
 if(l===1){p.pole(0,0,.036,.029,r,frosting,M.MATTE,r*.63,7);return}
 const smooth=i===3||i===1
 const shape=smooth?[[.91,0],[1,.19],[.948,.553],[.77,.747],[.48,.908],[.12,.982]]
  :[[.85,0],[1,.134],[.937,.26],[.781,.325],[.914,.394],[.881,.478],[.72,.564],[.638,.577],
    [.727,.648],[.64,.741],[.414,.814],[.43,.873],[.321,.944],[.141,1]]
 vessel(p,0,.034,0,r*2,.034,r*2,frosting,smooth?M.GLAZE:M.MATTE,shape,10)
 if(i===3){
  for(let k=0;k<5;k++)p.pole(.016*sin(k*2),.015*cos(k*2),.062,.003,.0027,ivory,M.MATTE,.003,4)
 }else if(i%4===0){
  for(let k=0;k<6;k++)p.pole(.007*cos(k*pi/3),.007*sin(k*pi/3),.069,.003,.004,0x81b6c5,M.MATTE,.005,5)
  p.pole(0,0,.069,.006,.004,ivory,M.MATTE,.004,5)
 }else p.pole(.007,0,.066,.006,.009,i%2?0xe98b4e:rose,M.MATTE,.011,7)
}
function tray(q,l,index){
 q.box(0,.017,-.009,.414,.544*.063,.609,paper,M.MATTE)
 const r=rng(4203+index)
 for(let k=0;k<2;k++){
  const i=index*2+k,x=(k-.5)*.196
  q.box(x,.03,.315,.179,.048,.008,paper,M.MATTE)
  sign(q,x,.031,.32,.169,.026,frosting[i],shadow,'Sans',580,0)
  for(let j=0;j<2;j++){
   const empty=Math.floor(r()*3.719)
   for(let m=0;m<6;m++){
    const u=x+(j-.5)*.092,z=.234-m*.094
    if(m>=6-empty){
     q.pole(u,z,.035,.001,.032,0xdd94a0,M.MATTE,.033,8)
     continue
    }
    cupcake(q.sub(u+.002*sin(index+j+m*4),z,r.b(-1,1),.035),l,i,j*m+index)
   }
  }
 }
}
function jar(q,l,i){
 const r=.079,h=.192+(i%2)*.048
 q.pole(0,0,.006,h,r,0xb8815c,M.GLAZE,r,12)
 q.pole(0,0,.004,.022,r+.003,0x9b9b84,M.GLASS,r+.003,11)
 q.pole(0,0,h,.024,r+.005,steel,M.METAL,r+.005,11)
 q.pole(0,0,h+.027,.025,.019,steel,M.CHROME,.022,8)
 if(l===2){
  for(let j=0;j<6;j++)q.pole(.006*sin(j*2),.004*cos(j),.036+h*j*.125,.013,.077,tint(0xd3985c,1+.14*cos(j)),M.MATTE,.078,11)
  q.box(-.018,h*.63,.077,.016,h*.63,.006,0xd2b597,M.GLAZE)
 }
}
function counter(f,l){
 const q=f.sub(1.131,-3.787,-pi/2)
 // White trays sit under a continuous upper pane. A short inset return
 // faces the entrance and ends in a shelf of folded boxes and jars.
 q.box(0,.356,0,4.728,.676,.761,oak,M.MAPLE)
 q.box(0,.041,0,4.604,.078,.672,shadow,M.PLANK)
 q.box(0,.691,0,4.724,.036,.768,0xe0bd94,M.MAPLE)
 q.box(0,1.093,.371,4.729,.013,.011,glassEdge,M.METAL)
 q.box(0,1.077,-.288,4.729,.043,.161,oak,M.MAPLE)
 glass(q,0,4.711,.698,1.094,.367,.137)
 q.flat(0,1.093,0,4.72,.74,0x180000,78,[0,0,1,1])
 for(let x of [-2.354,0,2.354])q.box(x,.899,.363,.012,.389,.019,glassEdge,M.METAL)
 const p=f.sub(.927,-1.148)
 p.box(0,.234,0,.918,.412,.446,shadow,M.PLANK)
 p.box(0,.496,0,1.142,.387,.527,oak,M.MAPLE)
 p.box(0,.693,0,1.157,.027,.531,ivory,M.MATTE)
 glass(p,0,1.146,.698,1.1,.263,.167)
 p.box(0,1.096,.267,1.155,.018,.016,glassEdge,M.METAL)
 p.flat(0,1.098,0,1.151,.537,0x190000,78,[0,0,1,1])
 if(!l)return
 for(let j=0;j<5;j++)tray(q.sub(-1.259+j*.454,.013,0,.712),l,j)
 for(let i=-2;i<=2;i++){
  carrier(p.sub(i*.212,.029,.033*sin(i),.709),l,.204,.314,.127,i+3)
  if(i===-2||i===1)jar(p.sub(i*.212,0,0,.845),l,i+3)
 }
 for(let s of [-1,1]){
  q.box(0,1.06,s*.299,4.652,.017,.021,0xffedba,M.GLOW)
  const u=q.sub(s*2.355,0,s<0?-pi/2:pi/2)
  glass(u,0,.741,.691,1.091,0,.189)
  u.box(0,1.093,0,.738,.019,.013,glassEdge,M.METAL)
  const v=p.sub(s*.571,0,s<0?pi/2:-pi/2)
  glass(v,0,.529,.692,1.095,0,.132)
  v.box(0,1.095,0,.526,.015,.014,glassEdge,M.METAL)
  p.box(s*.571,.899,.265,.014,.386,.016,glassEdge,M.METAL)
 }
 for(let i=0;i<3;i++){
  const x=-1.892+.216*i
  q.pole(x,-.069,1.094,.009,.092,steel,M.METAL,.092,11)
  jar(q.sub(x,-.069,0,1.1),l,i)
 }
 for(let i=0;i<4;i++)jar(q.sub(1.171+.255*i,.106,0,.717),l,i)
 for(let i=0;i<2;i++)carrier(q.sub(1.131,-.06,0,1.103+i*.114),l,.371,.271,.112,i)
 register(q.sub(1.962,-.149,0,1.107),l,'Kara’s Cupcakes',rose,frosting.slice(0,6))
}
function seats(f,l){
 f.box(4.713,1.005,-2.762,.593,.053,5.029,0xf4dcc2,M.MAPLE)
 f.box(4.668,.96,-2.762,.513,.051,5.016,oak,M.PLANK)
 f.box(4.701,.319,-2.797,.044,.582,4.986,ivory,M.PLANK)
 for(let [i,z]of ledge50.entries()){
  const q=f.sub(4.017+.049*cos(i*pi/4),z,-pi/2+.036*sin(2*i))
  q.pole(0,0,.69,.036,.196,coal,M.MATTE,.206,13)
  q.pole(0,0,.716,.02,.193,0x433335,M.FABRIC,.192,12)
  q.box(0,.791,-.167,.331,.149,.046,ivory,M.GLAZE)
  q.box(0,.783,-.137,.297,.134,.041,dark,M.FABRIC)
  for(let k of [-1,1]){
   q.pipe([k*.166,.004,-.167],[k*.109,.703,.011],.012,steel,M.CHROME,.011,6)
   q.pipe([k*.166,.004,.183],[k*.09,.699,.014],.012,steel,M.CHROME,.011,6)
   q.pipe([k*.156,.207,.127],[k*.156,.207,-.151],.011,steel,M.METAL,.011,5)
  }
  const {reach,top}=karas.footrest
  q.pipe([-.177,top-.015,reach],[.177,top-.015,reach],.015,steel,M.METAL,.015,7)
 }
 // Samples face out, under a clear lid on the exterior half of the
 // ledge. Leave the inside edge free for the seated customer.
 if(!l)return
 const casework=f.sub(4.838,-2.762,-pi/2,1.034)
 casework.box(0,.011,0,4.856,.022,.245,ivory,M.MAPLE)
 casework.flat(0,.206,0,4.862,.252,0x210000,78,[0,0,1,1])
 for(let j of [-1,1]){
  casework.box(0,.206,j*.126,4.867,.011,.007,glassEdge,M.METAL)
  glass(casework,0,4.84,.027,.206,j*.126,.139)
 }
 for(let i=0;i<9;i++){
  const p=casework.sub((i-4)*.554,0,.181*sin(i),.024)
  p.pole(0,0,.001,.012,.071,ivory,M.GLAZE,.08,10)
  cupcake(p.sub(0,0,.226,.014),l,[2,5,1,4,6,2,0,7,8][i],i)
 }
 const dish=f.sub(4.537,ledge50[2],.054,1.032)
 dish.pole(0,0,.004,.021,.104,ivory,M.GLAZE,.117,9)
 cupcake(dish.sub(0,0,.226,.026),l,2,5)
}
function prep(f,l){
 const q=f.sub(-.879,-3.682,-pi/2)
 q.box(0,1.364,0,7.124,2.719,.109,pale,M.PLANK)
 q.box(0,.441,.269,6.981,.887,.592,0xd89961,M.MAPLE)
 q.box(0,.906,.282,6.993,.052,.601,ivory,M.STONE)
 q.box(-2.618,1.417,.692,1.629,2.667,.81,oak,M.PLANK)
 q.box(-2.621,1.371,1.15,1.566,2.739,.093,ash,M.PLANK)
 q.box(-2.62,1.14,.633,1.526,.082,1.194,oak,M.MAPLE)
 q.box(.793,1.955,.074,4.915,1.436,.069,0xe6b5b6,M.GLAZE)
 if(!l)return
 q.front(.793,1.982,.111,4.896,1.211,paper,M.SIGN,karaMenu())
 q.box(.228,1.302,.304,3.834,.044,.412,ivory,M.MAPLE)
 for(let j=0;j<10;j++){
  const x=-1.411+.342*j,m=2+Math.floor(1.927*cos(17*j))
  for(let i=0;i<m;i++)carrier(q.sub(x,.23,0,.945+i*.107),l,.312,.284,.106,j)
 }
 for(let i=0;i<3;i++){
  const p=q.sub(2.318+i*.239,.338,0,.938)
  p.pole(0,0,.004,.241,.09,i===0?steel:coal,M.METAL,.087,11)
  p.pole(0,0,.242,.051,.095,steel,M.METAL,.036,8)
  p.pipe([.08,.053,0],[.147,.088,0],.012,coal,M.METAL)
  p.pipe([.147,.089,0],[.147,.176,0],.012,coal,M.METAL)
  p.pipe([.147,.178,0],[.081,.206,0],.012,coal,M.METAL)
 }
}
export function karasStock(f,l){
 envelope(f,karas,(q,w,d)=>q.flat(0,0,-d/2,w,d,0x62544a,M.STONE),0xe7d8c7,ash,ivory)
 // The two wall bearings differ by 89.15 degrees. Fill the tapered
 // gap beneath the side display with the timber sill.
 f.box(4.949,.154,-3.59,.211,.282,7.205,oak,M.PLANK)
 f.box(4.947,2.58,-3.599,.229,.352,7.203,ivory,M.PLANK)
 f.box(4.954,1.351,-7.216,.268,2.703,.163,ash,M.PLANK)
 f.box(3.257,.47,-6.816,3.098,.914,.716,ivory,M.MAPLE)
 f.box(3.174,.941,-6.817,3.204,.064,.734,0xe6b687,M.MAPLE)
 f.box(-2.671,1.354,-3.751,3.507,2.702,6.918,pale,M.MATTE)
 prep(f,l)
 counter(f,l)
 seats(f,l)
 if(!l)return
 for(let i=0;i<6;i++)f.box(2.011,2.674,-.571-i*1.167,5.922,.152,.137,ivory,M.PLANK)
 for(let v of [.656,3.059,4.207])f.box(v,2.627,-3.605,.055,.068,7.189,steel,M.METAL)
 for(let [x,z] of track50){
  f.pole(x,z,2.439,.214,.051,ivory,M.METAL,.052,8)
  f.pole(x,z,2.422,.022,.042,0xfff6eb,M.GLOW,.043,8)
 }
 f.front(3.026,1.889,-7.191,2.382,1.444,paper,M.SIGN,tiers())
 for(let i=0;i<4;i++)carrier(f.sub(2.315+i*.41,-6.841,sin(i*4)*.093,.979),l,.31,.337,.143,i)
 // Orchid in a cream pot on the end counter.
 f.pole(4.271,-6.781,.977,.17,.098,paper,M.GLAZE,.119,9)
 for(let k of [-1,1]){
  f.pipe([4.273,.981,-6.78],[4.331+.194*k,1.66,-6.774],.009,0x3f5029,M.MATTE)
  for(let j=0;j<4;j++){
   const x=4.331+k*(.194+.044*j),y=1.664-.018*j*j
   for(let a=0;a<5;a++)f.ball(x+.028*cos(a*1.256),y+.024*sin(a*1.256),-6.749,.025,pale,M.MATTE,.022,.016,6)
   f.ball(x,y,-6.725,.013,rose,M.MATTE)
  }
 }
}
