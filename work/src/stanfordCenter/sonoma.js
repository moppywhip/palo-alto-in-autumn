// Stepped Azmoor facade, green canvas returns and individual sign
// lamps from the Stanford storefront photographs. All coordinates on
// the sales floor are relative to the joint at the Lovesac window.
import {M,TAU,pi,cos,sin,tint,ceil} from '../palette.js'
import {glazing,tablet} from '../display.js'
import {sign} from '../atlas.js'
import {soffitLamp,brass,chrome,letters,glow} from '../stanfordMall/shopfront.js'
import {casework,desk,rounded} from '../stanfordMall/retail.js'
import {bottle,folded} from '../stanfordMall/merch.js'
import {mixer} from '../stanfordMall/counter.js'
import {ring} from '../stanfordMall/salon.js'
import {edge} from './leases.js'
import {install,block} from './structures.js'
import {kitchen as u} from './gPlan.js'
import {cover} from './via.js'
import {sides,gold,steel,marble,walnut,paper,bronze,pane,lamps,visit,shell,furnishing,shopDoor} from './promenade.js'

const H=4.667,T=8.997,P=pi*.5
const forest=0x075a50,oat=0xe9dfcb,white=0xf2ede3,maple=0x9c5f37,toast=0xb47a4b
const espressoWood=0x543027,oak=0x704326,iron=0x353433,fire=0xb3361c,copper=0xc27849
const sage=0x69827a,ink=0x28374a,maize=0xd29732
const enamel=[sage,fire,iron,0x2f6256,maize,white,0xbc6b33,ink]

export function canvasShade(f,l,x,w,y,h,d,c,trim=iron,b=.097){
 const g=f.sub(x,0,0,y)
 const face=(a,b,c1,d1,c)=>{
  g.b.quad(g.p(...a),g.p(...b),g.p(...c1),g.p(...d1),c,M.FABRIC)
 }
 const a=[-w*.5,0,d],r=[w*.5,0,d],j=[w*.5,h,.009],t=[-w*.5,h,.009]
 face(a,r,j,t,c);face(t,j,r,a,tint(c,.756))
 g.box(0,-b*.5,d,w,b,.039,c,M.FABRIC)
 if(!l)return
 for(let s of [-1,1]){
  const u=s*(w*.5-.032)
  g.pipe([u,.023,d-.028],[u,h-.031,.019],.025,trim,M.METAL,.025,5)
  g.pipe([u,.023,d-.028],[u,-.144,-.026],.019,trim,M.METAL,.019,6)
  g.pipe([u,.019,d-.028],[u+Math.sign(u)*.027,.016,d-.025],.048,trim,M.METAL)
 }
 g.box(0,h,-.018,w+.019,.054,.121,trim,M.METAL)
 if(l===2)for(let j=1;j<3;j++){
  const a=w*(j/3-.5)
  g.pipe([a,.008,d+.003],[a,h,.022],.0047,tint(c,.889),M.FABRIC,.004,4,false)
 }
}
function shopWindow(f,l,i){
 const {len:w}=f,base=i===1?.138:.216
 const e=i===0,a=e?u.entry-u.width/2:base,b=e?u.entry+u.width/2:w-base
 const clear=2.613,height=i===2?8.947:T
 pane(f,0,w,height,oat,.043,clear,.306)
 for(let [p,n]of [[0,base],[w-base,w]])pane(f,p,n,clear,oat,.129,0,.463)
 for(let y of [5.779,6.193,height-.129])f.box(w/2,y,-.015,w,.121,.375,white,M.LIMESTONE)
 for(let [x,X]of e?[[base,a],[b,w-base]]:[[base,w-base]]){
  const m=(x+X)/2
  pane(f,x,X,.296,0xad8774,.011,0,.271)
  glazing(f,m,X-x,.297,clear,Math.ceil((X-x)/2.448),maple,l,-.098,0,.081,.289)
  f.box(m,.363,-.014,X-x,.144,.193,maple,M.MAPLE)
 }
 if(e){
  shopDoor(f,u,l,clear,maple,-.17,gold,2.545)
  f.flat(u.entry,.011,-1.042,u.width-.124,1.589,0x59483a,M.FABRIC)
 }
 const name='WILLIAMS-SONOMA'
 letters(f,w*.483,5.096,.091,i===1?2.337:Math.min(8.152,w*.765),i===1?.188:.466,name,0xe4b966,'Baskerville',568,1,true,.076)
 const rows=i===1?1:i===0?4:5
 for(let j=0;j<rows;j++){
  const W=(w-2*base)/rows,x=base+W*(j+.5)
  canvasShade(f,l,x,W-.038,2.681,1.867,i===1?.981:1.717,forest,steel,.061)
  if(l){
   f.pipe([x,5.802,.112],[x,5.81,.809],.023,white,M.METAL)
   f.pipe([x,5.804,.811],[x,5.708,.692],.053,white,M.METAL,.092,8)
   f.pipe([x,5.712,.695],[x,5.705,.684],.088,glow,M.GLOW,.084,7)
  }
 }
 if(i===2){
  const q=f.sub(w-1.063,0)
  q.box(0,3.49,.88,.058,.087,1.817,brass,M.METAL)
  q.box(0,3.287,.881,.067,.467,1.411,white,M.MAPLE)
  for(let s of sides)sign(q.sub(0,.871,s*P),0,3.276,.041,1.226,.123,name,espressoWood,'Baskerville',530,1)
 }
}
function outside(plan){
 cover(plan,u,H,9.212,oat,M.LIMESTONE,[1,2])
 shell(plan,u,{front:3,height:H,ceiling:0xf5ebd9,paving:M.STRIP_OAK,finish:0xb07a4e,wallColor:0xe0c596,wallMat:M.EGGSHELL})
 for(let i=0;i<3;i++){
  const f=edge(u.q,u.p,i)
  install(plan,f.sub(.5*f.len,0),(p,n,l)=>{
   let g=p.sub(-.5*f.len,0);g.len=f.len
   shopWindow(g,l,n)
  },i,f.len/2+2.216)
 }
 // Two chalkboards, clear of both opened leaves and the through path.
 for(let x of [3.073,6.848]){
  const t=u.q.sub(x,.905,x<4?-.266:.197)
  block(plan,t,.604,.659)
  install(plan,t,(p,_,l)=>{
   for(let s of sides)for(let k of sides){
    p.beam([.287*s,0,.291*k],[.287*s,1.077,0],.049,.063,maple,M.MAPLE)
   }
   p.box(0,.651,.121,.659,.854,.105,toast,M.MAPLE)
   p.box(0,.651,.181,.585,.786,.027,iron,M.MATTE)
   sign(p,0,.867,.197,.504,.071,x<4?'COOKING CLASSES':'WILLIAMS SONOMA',white,'Baskerville',600,1)
   sign(p,0,.701,.198,.455,.111,x<4?'Baking':'Fall',white,'Snell Roundhand',565,1)
   if(l){
    p.box(0,.582,.198,.294,.01,.005,oat)
    for(let i=-1;i<=1;i++)p.ball(i*.091,.422,.196,.071,i===0?maize:copper,M.GLAZE,.081,.029,7)
   }
  },0,.714)
 }
}
function pot(p,l,c,r,k=0){
 const n=l===2?14:l?9:6,h=k===1?.414*r:r*.932
 p.pole(0,0,.002,h,r*.819,c,M.GLAZE,r,n)
 p.pole(0,0,h,.012,r,ink,M.METAL,r,n)
 if(!l)return
 if(k===1){
  p.pole(0,0,h+.012,.009,r*.914,iron,M.MATTE,r*.924,n)
  p.pipe([0,h,r*.886],[0,h+.041,r+.177],.021,steel,M.METAL,.015,6)
 }else{
  p.pole(0,0,h+.008,.027,r*.981,c,M.GLAZE,r*.718,n)
  p.pole(0,0,h+.034,.022,r*.118,chrome,M.CHROME,r*.185,8)
  for(let s of sides){
   p.box(s*(r+.015),h-.023,0,.089,.015,.126,c,M.GLAZE)
   p.box(s*(r+.029),h-.014,0,.03,.007,.073,steel,M.MATTE)
  }
 }
}
function plates(p,l,c,n=5,r=.133){
 const N=l===2?n:1,y=.024*n/N
 for(let j=0;j<N;j++){
  p.pole(0,0,y*j,y-.001,r*.768,c,M.GLAZE,r,l?11:6)
 }
 if(l)p.pole(0,0,N*y-.003,.009,r*.962,tint(c,1.041),M.GLAZE,r*.979,11)
}
function kitchenAid(q,l,c){
 q.box(0,.028,0,.249,.052,.37,c,M.GLAZE)
 q.pole(0,-.125,.043,.309,.056,c,M.GLAZE,.071,9)
 q.pole(0,.051,.045,.169,.061,chrome,M.CHROME,.108,11)
 q.pipe([0,.334,-.182],[0,.334,.093],.072,c,M.GLAZE,.067,11)
 q.pipe([0,.331,.09],[0,.331,.127],.069,chrome,M.CHROME,.046,10)
 if(l){
  q.pipe([-.14,.147,.025],[-.069,.147,.025],.017,chrome,M.CHROME)
  q.pole(0,.047,.176,.125,.015,steel,M.METAL)
  ring(q,.138,.156,.021,.047,chrome,M.CHROME,.009,8)
 }
}
function product(f,l,k,i,c){
 if(!l){f.box(0,.087,0,.219,.175,.201,c,M.GLAZE);return}
 switch(k){
  case 0:plates(f,l,i%3?white:c,i%4+4);break
  case 1:pot(f,l,c,.133,i%4===1?1:0);break
  case 2:for(let j=0;j<2;j++)bottle(f.sub(j*.162-.081,0),i%2?forest:c,l,1.13,j,brass);break
  case 3:for(let j=0;j<4;j++)folded(f.sub(0,0,0,j*.055),0,.016,j%2?white:c,l,.298,.054,.298);break
  case 4:kitchenAid(f,l,c);break
  default:
   f.pole(0,0,0,.171,.056,0xcad5ce,M.GLAZE,.051,8)
   f.pole(0,0,.021,.183,.008,chrome,M.CHROME)
   f.pole(0,0,.193,.117,.05,white,M.GLAZE,.061,7)
 }
}
function goods(p,l,w,d,[k,h=2.594,back=true]){
 const b=h>2.501?5:3,S=(h-.206)/b
 const n=Math.floor(w/.441),c=back?espressoWood:maple
 p.box(0,.105,0,w,.199,d,c,M.MAPLE)
 for(let s of sides)p.box(s*(w*.5-.026),h/2,0,.052,h,d,c,M.MAPLE)
 if(back)p.box(0,h*.5,-d*.485,w,h,.065,c,M.MAPLE)
 for(let i=0;i<=b;i++){
  const y=.192+S*i
  p.box(0,y,0,w,.043,d,maple,M.MAPLE)
  if(l)p.box(0,y,.499*d,w-.032,.031,.027,gold,M.METAL)
  if(i===b)break
  const kind=k===4&&i%2?1:(i===3&&k===0?3:k)
  for(let j=0;j<n;j++){
   const f=p.sub((j+.5-n*.5)*(w-.083)/n,back?.031:0,.123*sin(i*j),y+.022)
   product(f,l,kind,j,enamel[(i*3+k+(j>>1))%8])
  }
  if(l&&back)p.box(0,y+S-.031,.157,w-.127,.014,.027,glow,M.GLOW)
 }
}
function island(q,l,w,d,[k,c=toast,high=.808]){
 casework(q,w,high,d,c,M.MAPLE,oak,espressoWood)
 const n=Math.floor(w/.494)
 for(let j=0;j<n;j++)for(let i of sides){
  const f=q.sub((j+.5-n*.5)*w/n,d*.239*i,i>0?0:pi,high+.008)
  product(f,l,k,j,enamel[(j*3+k)%8])
 }
 if(l){
  q.box(0,high+.241,.098,.02,.463,.02,iron,M.METAL)
  q.box(0,high+.512,.106,.38,.264,.022,white,M.MAPLE)
  sign(q,0,high+.512,.12,.324,.063,['TABLETOP','COOKWARE','PANTRY','LINENS','ELECTRICS','GLASSWARE'][k],espressoWood,'Baskerville',570,1)
 }
}
function autumn(p,l,w,d,k){
 casework(p,w,.569,d,walnut,M.MAPLE,toast)
 for(let i=-1;i<=1;i++){
  const t=p.sub(i*w*.299,.156,0,.578)
  if(k)pot(t,l,enamel[(i+4+k)%8],.154)
  else kitchenAid(t,l,i===0?fire:iron)
  if(l===2){
   for(let j=0;j<6;j++)t.ball(.291+.064*cos(j*TAU/6),.081,.082*sin(j*TAU/6),.062,maize,M.GLAZE,.093,.049,6)
   t.pole(.291,0,.132,.087,.016,0x5b5631,M.MAPLE)
  }
 }
 const f=p.sub(0,-.27,0,.568)
 f.box(0,.263,0,w-.334,.526,.431,toast,M.MAPLE)
 for(let j=-2;j<=2;j++)product(f.sub(j*.41,.016,0,.527),l,k?0:1,j+2,enamel[j+3])
}
function rangeCooker(q,l,w,d){
 casework(q,w,.912,d,iron,M.METAL,chrome)
 for(let k of sides){
  const f=q.sub(w*.232*k,0)
  f.box(0,.353,d*.501,w*.423,.547,.044,chrome,M.CHROME)
  f.box(0,.361,d*.501+.03,w*.329,.375,.026,ink,M.GLAZE)
  f.box(0,.607,d*.5+.053,w*.389,.029,.042,steel,M.METAL)
  for(let b of [-.26,0,.26])f.disk(b,.766,d*.5+.019,.06,.061,steel,M.METAL,8)
  for(let t of sides){
   f.pole(0,.229*t,.914,.026,.174,ink,M.METAL,.177,9)
   if(l)f.pole(0,.229*t,.939,.01,.111,chrome,M.CHROME,.113,9)
  }
 }
 pot(q.sub(-.479,-.187,0,.941),l,copper,.189)
 const f=q.sub(0,0,0,2.421)
 f.box(0,0,0,w+.044,.246,d+.122,chrome,M.METAL)
 f.box(0,1.142,0,.881,2.152,.69,steel,M.METAL)
 for(let s of sides)soffitLamp(f,s*.521,-.116,0,l,chrome,.053)
}
function lesson(p,l,w,d){
 casework(p,w,.908,d,maple,M.MAPLE,marble)
 for(let j=-1;j<=1;j++){
  const t=p.sub(j*.783,.241,0,.914)
  rounded(t,0,.027,.42,.282,.041,toast,M.MAPLE,3)
  t.box(.05,.042,.052,.164,.017,.04,chrome,M.METAL)
  t.box(.191,.042,.052,.117,.021,.04,iron,M.MAPLE)
  for(let i=0;i<3;i++)t.ball(-.103+.056*i,.071,-.018,.038,i===1?maize:fire,M.MATTE,.046,.039,7)
  plates(t.sub(0,-.506),l,white,3,.119)
 }
}
export function grandeCuisine(plan){
 outside(plan)
 const put=(...a)=>furnishing(plan,u,...a)
 for(let [x,z,w,k]of [[1.847,-1.044,3.196,0],[8.273,-1.043,3.534,1],[12.452,-3.58,3.18,2],[16.383,-3.592,3.814,0],[21.21,-3.615,5.122,1]])put(x,z,0,w,1.166,autumn,k)
 for(let [x,z,w,t,k]of [[4.932,-5.443,3.821,0,1],[5.06,-9.312,3.702,0,0],[13.614,-7.164,3.378,0,4],[18.763,-7.161,3.294,0,3],[15.982,-11.176,4.206,0,2],[5.087,-19.87,3.62,0,3],[8.884,-24.769,3.862,0,2]])
  put(x,z,t,w,1.417,island,[k])
 for(let [x,z,w,k,h]of [[1.674,-13.617,2.45,4,2.691],[4.36,-13.617,2.56,1,2.68],[7.367,-13.617,3.114,0,2.65],[11.732,-13.617,2.697,3,2.61],[16.963,-15.66,4.114,1,1.611],[11.347,-19.468,3.374,5,1.597],[16.906,-19.406,4.134,2,1.612],[4.996,-24.615,2.592,2,1.607]])
  put(x,z,0,w,.642,goods,[k,h,h>2])
 for(let [x,z,a,n,k]of [[.648,-4.519,-P,5.234,2],[.657,-10.274,-P,5.524,4],[.652,-18.31,-P,6.715,1],[.651,-24.607,-P,5.257,0],[19.592,-11.891,P,5.59,4],[19.624,-18.795,P,6.185,0],[19.512,-24.832,P,5.824,3],[23.51,-6.497,P,4.011,2]])
  put(x,z,a,n,.65,goods,[k])
 // Follow the checkout opposite the class kitchen with a separate
 // backboard. The register worker can reach the side opening.
 put(11.732,-13.994,pi,2.501,.062,(p,l,w,d)=>{
  p.box(0,1.659,0,w,1.234,d,iron,M.MATTE)
  sign(p,0,1.947,.038,2.021,.186,'WILLIAMS SONOMA',white,'Baskerville',513,1)
  sign(p,0,1.507,.038,1.579,.243,'Palo Alto',oat,'Snell Roundhand',540,2)
  if(l)for(let y of [1.156,2.179])p.box(0,y,.042,2.307,.018,.014,maize,M.METAL)
 })
 put(10.153,-16.378,pi,5.067,1.349,(p,l,w,d)=>{
  desk(p,l,w,d,maple,M.MAPLE,marble,'WILLIAMS-SONOMA',paper)
  tablet(p,-1.255,.047,.961,l)
 })
 put(17.094,-24.251,0,2.093,.946,rangeCooker)
 put(13.551,-25.185,0,3.223,1.099,lesson)
 put(16.542,-21.911,0,3.117,1.146,lesson)
 for(let i=0;i<2;i++){
  const x=4.453+i*9.956
  put(x,-28.417,0,i?10.944:8.174,.331,(p,l,w,d)=>{
   p.box(0,H*.5,0,w,H,d,oak,M.MAPLE)
   letters(p,0,3.209,.207,4.731,.391,i?'COOKING CLASSES':'WILLIAMS-SONOMA',gold,'Baskerville',517,1,true,.057)
   p.box(0,1.336,.19,w-.244,2.574,.18,marble,M.TILE)
   if(i)for(let a=-3;a<=3;a++){
    const f=p.sub(a*1.061,.627,0,2.183)
    f.box(0,.243,0,.789,.044,.051,bronze,M.METAL)
    f.pipe([0,0,0],[0,.243,0],.036,iron,M.METAL)
    f.pipe([0,-.12,-.071],[0,-.12,.061],.207,copper,M.METAL,.218,13)
   }
  })
 }
 put(8.738,-28.429,0,.386,.345,(p,l,w,d)=>p.box(0,H/2,0,w,H,d,espressoWood,M.MAPLE))
 put(4.394,-27.762,0,7.974,.841,goods,[1,1.649,false])
 put(14.349,-27.741,0,9.217,.833,(p,l,w,d)=>{
  casework(p,w,.956,d,oak,M.MAPLE,marble)
  for(let i=-2;i<=2;i++){
   pot(p.sub(.387+i*1.685,0,0,.964),l,enamel[4+i],.156)
   mixer(p.sub(-.32+i*1.685,0,0,.967),l,i+2,chrome)
  }
 })
 for(let x of [8.739,15.891]){
  put(x,-6.808,0,.371,.397,(p,l,w,d)=>{
   p.box(0,H*.5,0,w,H,d,0xeed9c1,M.MAPLE)
   p.box(0,.281,0,w+.062,.562,d+.078,espressoWood,M.MAPLE)
  })
 }
 visit(plan,u,[[2.334,-3.742,-2.023,24],[4.914,-6.948,.188,29],[7.539,-8.692,.576,35],[10.781,-14.841,pi,32,0x252527],[11.154,-17.852,0,26],[7.834,-20.732,.753,37],[16.319,-8.541,2.282,34],[18.825,-12.637,1.53,33],[12.72,-26.19,.167,31,paper],[16.731,-23.102,0,36,white],[15.466,-20.873,pi,27]])
 lamps(plan,u,[1.316,4.362,7.754,10.437,13.467,16.716,18.919].map(x=>[x,x>10.4?-4.246:-.94,x,-27.336,11]),H,.094,bronze)
}
