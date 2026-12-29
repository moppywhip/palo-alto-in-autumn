import {M,pi,TAU,sin,rng} from '../palette.js'
import {glazing} from '../display.js'
import {pic,sign} from '../atlas.js'
import {along} from '../stanfordMall/axis.js'
import {soffitLamp,letters} from '../stanfordMall/shopfront.js'
import {handbag,form,folded} from '../stanfordMall/merch.js'
import {rack,rounded,desk} from '../stanfordMall/retail.js'
import {leafPot} from '../stanfordMall/salon.js'
import {drifts} from '../stanfordMall/flowers.js'
import {hermes as u,wellH} from './nPlan.js'
import {sides,bronze,paper,bone,walnut,gold,pane,dado,shopDoor,shell,furnishing,lamps,visit,sofa,sideTable,rug,cabinet} from './promenade.js'
import {jewelry} from './jewelry.js'
import {install,block} from './structures.js'

const chalk=0xeee7db,cognac=0xa96136,sandal=0xd99557,tan=0xe6c599,brass=0xac8655,terracotta=0xa8482d
const tones=[0xdb671f,0x35716e,0xb35632,0x493126,0xe0c38d,0x935748,0x554f70,0xa62623]
const h=4.871,ivory=0xf5eadd,cream=0xe3d9c5,black=0x22221e
function facade(f,_,l){
 const {w}=u
 dado(f,0,w,7.758,chalk,l,1.932,4.684,.011,M.LIMESTONE)
 for(let [a,b]of [[0,1.159],[w-1.155,w]])pane(f,a,b,4.691,chalk,.011,0,.549)
 const t=u.width/2,D=u.entry
 for(let [a,b]of [[1.157,D-t],[D+t,w-1.153]]){
  glazing(f,(a+b)*.5,b-a,.027,4.684,3,bronze,l,-.209,0,.034,.357)
  f.box((a+b)*.5,.039,-.223,b-a,.056,.073,bronze,M.METAL)
 }
 shopDoor(f,u,l,4.683,bronze,-.267,brass,2.592)
 // Flush, fine bronze letters in the light stone above the transom.
 letters(f,D,5.092,.027,1.966,.288,'HERMÈS',black,'Fraunces',595,6,false,.019)
 if(l){
  sign(f,D,4.872,.039,.585,.096,'P A R I S',black,'Sans',570,4)
  sign(f,18.963,1.397,.032,.381,.093,'317B',bronze,'Sans',500,2)
 }
}
function silk(j){
 return pic('Plaza equestrian weave '+j,206,206,(c,w,h)=>{
  let r=rng(2797+j*313)
  const hue=j===1?['#882f1b','#f2861c','#263d39','#f9e4b2']:['#152e68','#58a3a2','#a33423','#eee0ad']
  c.fillStyle=hue[0];c.fillRect(0,0,w,h)
  c.lineWidth=4;c.strokeStyle=hue[3];c.strokeRect(8,8,190,190)
  c.translate(103,103)
  for(let i=0;i<6;i++){
   c.strokeStyle=hue[(i+2)%4];c.lineWidth=3
   c.beginPath();c.moveTo(-57,0);c.bezierCurveTo(-57,-31,-8,-69,12,-91);c.bezierCurveTo(67,-5,50,84,-59,-2);c.stroke()
   for(let j=0;j<12;j++){
    c.beginPath();c.ellipse(r.b(14,68),r.b(-67,-12),3,8,r.b(.3,2.6),0,TAU)
    c.fillStyle=r.pick(hue);c.fill()
   }
   c.rotate(pi/3)
  }
  c.beginPath();c.arc(0,0,29,0,TAU);c.fillStyle=hue[0];c.fill()
  c.beginPath();c.arc(0,0,25,0,TAU);c.strokeStyle=hue[3];c.stroke()
  c.fillStyle=hue[3];c.font='bold 32px serif';c.textAlign='center';c.fillText('H',0,11)
 })
}
function screen(){
 return pic('Plaza rear ceramic veil',196,174,(c,w,h)=>{
  c.fillStyle='#b3b5ae';c.fillRect(0,0,w,h)
  for(let i=0;i<10;i++)for(let j=0;j<9;j++){
   const x=i*20,y=j*20
   c.beginPath();c.moveTo(x+1,y);c.lineTo(x+20,y+3);c.lineTo(x+14,y+15);c.lineTo(x,y+19);c.fillStyle='#f5f1e3';c.fill()
   c.beginPath();c.moveTo(x+1,y);c.lineTo(x+7,y+14);c.lineTo(x,y+19);c.fillStyle='#a3a398';c.fill()
   c.beginPath();c.moveTo(x+12,y+7);c.lineTo(x+20,y+1);c.lineTo(x+16,y+20);c.fillStyle='#c3c6be';c.fill()
  }
 })
}
function reverse(p,w,l){
 // Glazed wall and patterned white screen behind the raised shrub bed
 // facing Quarry Road. The continuous sill has no pedestrian threshold.
 const W=w*.5
 dado(p,-W,W,7.762,chalk,l,2.128,4.792,.013,M.LIMESTONE)
 for(let s of sides)p.box(s*(W-.587),2.396,0,1.179,4.803,.498,chalk,M.LIMESTONE)
 for(let i=0;i<8;i++){
  const q=p.sub((i-3.5)*(w-2.341)/8,0)
  const size=(w-2.341)/8
  glazing(q,0,size,.156,4.784,1,bronze,l,-.162,0,.029,.421)
  if(i>=4){
   q.box(0,2.394,-.369,size,4.786,.064,ivory,M.CUT_STONE)
   if(l)for(let j=0;j<2;j++)sign(q,0,1.362+j*2.267,-.317,size-.012,2.272,screen(),paper)
  }
 }
 letters(p,-.143,5.307,.042,1.971,.274,'HERMÈS',black,'Fraunces',595,6,false,.03)
 if(l)sign(p,-.143,5.053,.056,.63,.082,'P A R I S',black,'Sans',500,3)
}
function lightWell(p,_,l){
 const w=7.574,d=5.378
 for(let i=0;i<4;i++){
  const a=pi*.5*i,x=i%2?d:w,z=i%2?w:d
  const f=p.sub(0,0,a)
  f.b.quad(f.p(-x*.5,h-.017,z*.5),f.p(x*.5,h-.017,z*.5),f.p(x*.41,6.981,z*.41),f.p(-x*.41,6.981,z*.41),ivory,M.STUCCO)
  f.box(0,h+.042,z*.494,x+.061,.089,.109,0xffebc8,M.GLOW)
  f.box(0,6.961,z*.409,x*.83,.163,.165,bronze,M.METAL)
  f.box(0,6.981,z*.455,x+.041,.133,z*.094,0xb9ac98,M.METAL)
 }
 p.flat(0,7.009,0,w*.811,d*.813,0x670000,78,[0,0,1,1])
 for(let j=-2;j<=2;j++)p.box(j*1.051,7.029,0,.047,.069,d*.826,0xc5bdac,M.METAL)
}
function corner(p,l,w,d,j){
 p.box(0,.137,0,w,.246,d,tan,M.LIMESTONE)
 p.box(0,2.417,d*.5-.077,w,4.673,.177,bone,M.TRAVERTINE)
 if(l){
  const t=p.sub(0,d*.5-.177,pi)
  sign(t,0,2.523,.015,2.731,2.731,silk(j),paper)
  for(let x of [-.913,.934])soffitLamp(t,x,4.589,1.149,l,bronze,.079)
 }
 form(p.sub(-.891,-.225,.2,.27),l,j===1?terracotta:0x197d70,j===0,1.068)
 const a=p.sub(.738,-.262,-.29)
 rounded(a,.231,.879,.654,.633,.251,sandal,M.MAPLE,6)
 handbag(a.sub(0,0,0,1.112),j===0?0xfab159:0x7f3c22,l,1.336,2)
}
function chest(p,l,w,d){
 rounded(p,.022,.089,w-.087,d-.069,.184,bronze,M.METAL,5)
 rounded(p,.103,.641,w,d,.179,tan,M.MAPLE,5)
 rounded(p,.741,.093,w+.046,d+.056,.197,cognac,M.MAPLE,6)
 for(let j=0;j<4;j++){
  const q=p.sub(w*(j-1.5)*.234,-.026,sin(j*6.122)*.242,.842)
  if(j%2)handbag(q,tones[j],l,1.124,2)
  else for(let k=0;k<4;k++)folded(q.sub(0,0,0,.073*k),0,0,tones[j+k],l,.406,.071,.359)
 }
}
function inlay(p,l){
 p.pole(0,0,.003,.009,1.365,bronze,M.METAL,1.365,48)
 p.pole(0,0,.013,.008,1.238,chalk,M.TERRAZZO,1.238,48)
 if(!l)return
 for(let i=0;i<40;i++){
  const f=p.sub(0,0,i*pi*.05)
  f.flat(1.074,.024,0,.201,.069,terracotta,M.TERRAZZO)
 }
 for(let s of sides)p.flat(.336*s,.026,0,.132,1.231,cognac,M.TERRAZZO)
 p.flat(0,.027,0,.621,.146,cognac,M.TERRAZZO)
}
export function hermesShop(plan){
 shell(plan,u,{height:h,well:wellH,skip:[3],paving:M.TERRAZZO,finish:0xe1d2b6,wallColor:cream})
 const f=u.q,back=along(f,u.p[3],u.p[4])
 const put=(...r)=>furnishing(plan,u,...r)
 install(plan,f.sub(u.w/2,0),(q,_,l)=>facade(q.sub(-u.w/2,0),_,l),null,10.233)
 install(plan,back,(q,_,l)=>reverse(q,back.len,l),null,11.817)
 install(plan,back.sub(0,.586),(q,_,l)=>{
  q.box(0,.361,0,18.883,.774,1.013,cream,M.LIMESTONE)
  q.flat(0,.751,0,18.754,.846,0x513a2d,M.SOIL)
  if(l)drifts(q,0,.769,0,18.735,.792,l,2,4,.548)
 },null,9.781)
 block(plan,back.sub(0,.584),18.885,1.016)
 install(plan,f.sub(9.834,-13.055),lightWell,null,4.997)
 put(9.742,-3.388,0,2.961,2.961,inlay,null,false)
 for(let j of [0,1])put(j===0?3.331:16.129,-1.614,pi,3.878,1.773,corner,j)
 // Scarf and leather galleries, with a long sight line to the light well.
 for(let [x,z,a,w,k]of [
  [.713,-5.337,-pi*.5,3.971,'bags'],[.739,-10.042,-pi*.5,4.075,'bags'],
  [.793,-15.108,-pi*.5,4.539,'shoes'],[.881,-19.359,-pi*.5,3.324,'folded'],
  [18.918,-4.846,pi*.5,3.626,'perfume'],[18.941,-8.149,pi*.5,2.46,'bags'],
  [20.605,-12.139,-.7768,2.951,'folded'],[23.107,-14.689,-.7768,3.407,'bags'],
  [4.074,-23.93,-.7766,3.991,'shoes'],[7.441,-27.234,-.7766,4.173,'bags'],
  [15.018,-26.996,.7943,5.175,'bags']
 ])put(x,z,a,w,.781,cabinet,[sandal,bronze,tones,k,k==='perfume'?5:3,3.097,tan])
 for(let x of [5.002,14.682]){
  put(x,-5.273,0,3.624,1.207,chest)
  put(x,-8.113,0,3.098,.893,jewelry,[tan,brass,ivory,x<10?1:0])
 }
 for(let x of [5.113,15.187]){
  put(x,-13.194,pi*.5,4.006,.856,chest)
  put(x,-18.308,0,4.235,.819,(q,l,w)=>rack(q,w,l,tones,3,brass,2.013))
 }
 put(9.744,-13.247,.014,7.572,5.936,(q,l,w,d)=>rug(q,w,d,0xc5a47a,0xac7e57,1),null,false)
 for(let s of sides)put(9.96,-13.215+s*1.587,s>0?pi:0,3.31,.941,sofa,[ivory,walnut,1,cream])
 put(9.923,-13.162,0,1.026,1.026,sideTable,[bone,brass])
 for(let x of [7.393,12.318])put(x,-13.137,0,.658,.681,(q,l)=>leafPot(q,l,1.254,ivory))
 put(10.239,-18.912,0,3.354,.94,chest)
 put(13.687,-22.112,-.399,4.539,1.16,(q,l,w,d)=>desk(q,l,w,d,tan,M.MAPLE,bronze,'HERMÈS',bronze))
 put(8.361,-21.948,pi,3.266,.941,sofa,[terracotta,walnut])
 put(9.744,-24.195,0,1.349,1.35,sideTable,[paper,gold])
 put(18.898,-17.662,-.771,3.291,.96,jewelry,[sandal,gold,ivory,0])
 lamps(plan,u,[[2.484,-3.511,2.622,-19.827,7],[6.811,-3.793,6.816,-9.231,3],[15.561,-2.961,15.678,-18.681,8],[9.814,-1.657,9.814,-9.155,4],[5.311,-17.656,18.733,-17.659,6],[4.973,-21.292,12.338,-28.814,5],[12.879,-21.472,20.511,-15.363,5],[9.724,-24.471,15.432,-23.054,3]],h,.082,0xad9274)
 visit(plan,u,[[4.119,-6.631,.663,22],[5.421,-6.316,1.687,27],[16.323,-6.634,-2.387,35],[14.576,-9.263,1.364,28],[2.376,-3.431,-2.228,31],[17.19,-5.263,.062,26],[7.083,-17.158,2.775,30],[8.537,-10.124,-1.366,21],[9.95,-17.614,-1.512,33],[13.093,-20.477,-1.251,36],[12.872,-23.761,1.219,32,bronze],[8.526,-24.511,-2.271,24],[20.056,-13.783,1.226,38]])
}
