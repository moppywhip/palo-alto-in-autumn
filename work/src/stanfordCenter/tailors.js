// The middle of Building J. The portico steps back at Peserico, and
// a recessed service door is tucked into the narrow strip at its east.
import {M,pi,tint,sin} from '../palette.js'
import {glazing} from '../display.js'
import {form,folded,shoe,handbag} from '../stanfordMall/merch.js'
import {rack,display,rounded,desk} from '../stanfordMall/retail.js'
import {letters,chrome,brass,glow,soffitLamp} from '../stanfordMall/shopfront.js'
import {cover} from './via.js'
import {install,block} from './structures.js'
import {steel,sides,paper,walnut,bronze,pane,shopDoor,shell,furnishing,lamps,visit,rug,stool,sofa,cabinet,sideTable} from './promenade.js'
import {zegna,peserico} from './jPlan.js'
const P=pi*.5,h=3.813,T=6.663
const ink=0x25272a,umber=0x4c342d,ochre=0xd1944c,fern=0x425047,twill=0xb69572,peat=0x564739,ash=0x8c7d6f
const chalk=0xf6f0de,clay=0xbcaa96,pearl=0xe2ded4,sand=0xeed7b0,dove=0x88888a,taupe=0x907a6c
const suits=[0xa08c75,0x84674e,0x463e34,0x454242,0x68665e,0x737e84,0x3f495e,0x324154,0x1c2734]
const cashmere=[0xeee5d2,0xe4dac9,0xc5b194,0xd1c3b4,0xb2a599,0x927d70,0x86564b,0x6d4740,0x655345]
const linen=[0xeeebdf,0xeee7d5,0xd6c7ba,0xd3c8bd,0xe1b8a3,0xbbad9c,0xac9483,0x847c75,0x444248]
function entry(f,u,l){
 const {w,entry,width}=u,z=u===zegna
 const a=entry-width/2,b=entry+width/2,c=z?ink:pearl
 const border=z?.386:.223,metal=z?peat:chrome
 for(let [x,X]of [[0,border],[w-border,w]]){
  pane(f,x,X,T,c,.071,0,.37,z?M.METAL:M.LIMESTONE)
  if(l)for(let j=0;j<6;j++)f.box((x+X)*.5,.354+j*1.107,.071,X-x,.014,.023,metal,M.METAL)
 }
 pane(f,border,w-border,T,c,.043,h,.309,z?M.METAL:M.LIMESTONE)
 for(let [x,X]of [[border,a],[b,w-border]]){
  const mid=(x+X)*.5
  glazing(f,mid,X-x,.096,h,X-x>1.043?2:1,metal,l,-.089,0,.057,.318)
  f.box(mid,.1,-.119,X-x,.216,.307,c,M.LIMESTONE)
 }
 shopDoor(f,u,l,h,metal,-.191,z?amber:steel,2.907)
 f.flat(entry,.011,-1.077,width-.103,1.567,z?umber:taupe,M.FABRIC)
 if(z){
  f.box(w/2,5.847,1.387,w-.009,1.867,3.143,0x312d29,M.METAL)
  f.box(w/2,6.866,1.353,w-.009,.166,3.262,steel,M.METAL)
  f.box(w/2,4.861,1.389,w-.009,.119,3.141,umber,M.METAL)
  for(let i=0;i<5;i++)soffitLamp(f,.854+i*1.439,4.801,1.467,l,umber,.073)
  letters(f,w/2,4.269,.078,2.966,.534,'ZEGNA',paper,'Baskerville',630,4,true,.061)
  // Hit-and-miss bronze screen with warm slits of light.
  const n=38
  for(let i=0;i<n;i++){
   const g=f.sub((i+.5)*w/n,3.009,.282)
   g.box(0,5.894,0,.056,1.706,.139,bronze,M.METAL)
   if(l)for(let j=0;j<3;j++){
    const v=sin(16*i+3*j)
    g.box(.077,5.331+j*.558+.061*v,.008,.077,.256+v*.111,.062,0xc4914b,(i+j*j)%5===0?M.GLOW:M.METAL)
   }
  }
 }else{
  letters(f,w*.5,4.507,.063,3.861,.452,'P E S E R I C O',umber,'Sans',390,5,false,.057)
  f.box(w*.5,h+.124,.224,w-.187,.241,.559,pearl,M.LIMESTONE)
  f.box(w*.5,h+.084,.518,w-.24,.018,.054,taupe,M.METAL)
  for(let j=0;j<6;j++)soffitLamp(f,.761+j*1.14,h+.013,.192,l,chrome,.048)
  // The surveyed 1.912 m service strip lies between 153 and 149.
  pane(f,w,w+1.912,T,pearl,-.864,0,.341,M.TRAVERTINE)
  const x=w+.935
  f.box(x,1.163,-.82,1.279,2.325,.139,steel,M.METAL)
  f.box(x,1.146,-.729,1.191,2.253,.046,taupe,M.METAL)
  f.box(x+.509,.941,-.647,.046,.246,.105,chrome,M.METAL)
  for(let j=0;j<7;j++)f.box(x,.199+.058*j,-.694,.926,.038,.043,umber,M.METAL)
  f.box(x,2.539,-.674,1.184,.104,.387,steel,M.METAL)
  f.box(x,2.481,-.608,.757,.028,.13,glow,M.GLOW)
  f.box(x,6.673,-10.479,1.901,.186,19.25,0xc1b9ae,M.ROOF)
 }
 f.box(w/2,T,-.02,w,.097,.368,steel,M.METAL)
}
const amber=0xd1b07a
function windows(p,l,w,d,[color,other,woman]){
 const trim=woman?taupe:umber
 rounded(p,.034,.139,w,d,.065,woman?pearl:trim,M.LIMESTONE)
 if(w>1.8){
  form(p.sub(-.273,0,-.345,.173),l,color,woman,.999,false)
  form(p.sub(.532,-.381,.137,.173),l,other,false,.974,true)
 }else{
  form(p.sub(0,-.074,.199,.173),l,color,woman,1.026,true)
 }
 const x=w*.5-.274
 if(!l)return
 if(w>1.8){
  const g=p.sub(-x,.215,0,.171)
  g.pole(0,0,0,.543,.212,trim,M.MAPLE,.214,13)
  if(woman)handbag(g.sub(0,0,.139,.551),other,l,1.175,1)
  else for(let i=0;i<2;i++)shoe(g.sub(i*.137-.061,0,.46,.545),0x483022,l,1.024,false)
 }
 for(let i=0;i<4;i++)soffitLamp(p,w*((i+.5)*.244-.492),h,.232,l,trim,.05)
}
function wardrobe(p,l,w,d,[colors,c,wood,shoes=0]){
 p.box(0,h/2,-d*.5+.041,w,h,.092,wood,M.MAPLE)
 p.box(0,1.532,-d*.5+.107,w-.135,2.549,.071,c,M.FABRIC)
 for(let s of sides)p.box(s*(w*.5-.045),1.578,0,.091,3.157,d,wood,M.MAPLE)
 for(let b of [.243,2.375,2.928]){
  p.box(0,b,0,w,.063,d,wood,M.MAPLE)
  if(b>1)p.box(0,b-.037,.196,w-.188,.027,.051,glow,M.GLOW)
 }
 if(shoes){
  for(let i=0;i<3;i++)p.box(0,.795+i*.523,0,w-.125,.064,d,wood,M.MAPLE)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const f=p.sub((j-1.5)*w*.223,.039,0,.288+.523*i)
   for(let s of sides)shoe(f.sub(s*.091,0,-.718),[umber,0x82543a,ash,c,ink][(i+j)%5],l,1.078,false)
  }
 }else{
  rack(p,w-.34,l,colors,0,amber,2.105,true)
  for(let j=0;j<4;j++)folded(p.sub(0,0,0,.284),(j-1.5)*w*.219,.027,colors[2*j],l,.392,.114,.369)
 }
 if(l)for(let i=0;i<3;i++){
  const c=i===0?sand:i===1?umber:ochre
  p.box((i-1)*w*.256,2.532,0,.446,.225,.416,c,M.MAPLE)
  p.box((i-1)*w*.256,2.635,0,.459,.044,.426,tint(c,1.13),M.MAPLE)
 }
}
function panels(p,l,w,d,[name,c,m,brand]){
 p.box(0,h*.5,0,w,h,d,c,m)
 for(let s of sides){
  const f=p.sub(s*w*.311,d*.5)
  f.box(0,1.344,0,1.672,2.702,.185,ink,M.METAL)
  for(let i=0;i<16;i++){
   const g=f.sub((i-7.5)*.099,.071,.08*sin(i*.745))
   g.pole(0,0,.071,2.543,.071,brand,M.FABRIC,.063,l?7:5)
  }
  f.box(0,2.693,.025,1.76,.097,.277,brand,M.MAPLE)
 }
 letters(p,0,2.576,d*.5+.014,2.111,.289,name,brand,'Baskerville',513,4,true,.029)
}
function shop(plan,u){
 const {q,w}=u,z=u===zegna
 cover(plan,u,h,T,pearl,M.LIMESTONE)
 shell(plan,u,{height:h,ceiling:chalk,finish:z?0xaf7e51:0xd9c5af,paving:z?M.PARQUET:M.LIMESTONE,wallColor:z?umber:pearl,wallMat:z?M.MAPLE:M.EGGSHELL})
 install(plan,q.sub(w*.5,0),(p,_,l)=>entry(p.sub(-w*.5,0),u,l),null,w*.5+3.642)
 if(!z){
  plan.envelope([[-214.714,11.268],[-212.802,11.268],[-212.802,-8.834],[-214.714,-8.834]],'#b2a191')
  block(plan,q.sub(w+.956,-10.472),1.887,19.308)
 }
 return (...args)=>furnishing(plan,u,...args)
}
export function mensTailoring(plan){
 const u=zegna,put=shop(plan,u)
 put(1.492,-1.257,0,2.037,1.442,windows,[suits[7],suits[1],false])
 put(6.041,-1.271,0,2.258,1.638,windows,[suits[2],twill,false])
 for(let j=0;j<5;j++){
  const z=-3.731-j*2.801
  put(.809,z,-P,2.796,.958,wardrobe,[[suits,cashmere,suits,cashmere,suits][j],j%2?umber:peat,j===4?umber:walnut,j===2])
  put(6.819,z,P,2.781,.894,wardrobe,[[cashmere,suits,cashmere,suits,suits][j],j%2?peat:ash,j===4?walnut:umber,j===3])
 }
 put(3.962,-4.481,.042,2.469,1.07,(p,l,w,d)=>display(p,w,d,.913,umber,l,suits,0,true))
 put(3.806,-4.605,0,4.351,3.321,(p,l,w,d)=>rug(p,w,d,0xb89871,umber,2),0,false)
 put(3.604,-8.088,.077,2.162,.988,(p,l,w,d)=>display(p,w,d,.719,twill,l,cashmere,0))
 put(3.863,-12.795,0,4.922,4.369,(p,l,w,d)=>rug(p,w,d,0xaca796,0x654637,1),0,false)
 for(let [x,z,a,c]of [[2.858,-11.662,.174,fern],[4.717,-11.684,-.18,fern],[3.715,-13.65,pi,0x413d33]]){
  const w=a===pi?2.601:1.101
  const q=put(x,z,a,w,.83,sofa,[c,walnut,1])
  if(a===pi)plan.bench(q.sub(0,.184),2,1.146,.481)
 }
 put(3.839,-12.601,0,.749,.749,sideTable,[twill,umber])
 put(3.835,-16.666,0,2.667,.875,(q,l,w,d)=>desk(q,l,w,d,walnut,M.MAPLE,amber,'ZEGNA',paper))
 put(3.791,-18.512,0,7.164,.39,panels,['ZEGNA',umber,M.MAPLE,twill])
 visit(plan,u,[[1.895,-6.198,1.548,34],[3.907,-7.203,-2.524,26],[5.797,-14.369,-1.211,31],[4.481,-17.549,-.466,32,ink]])
 lamps(plan,u,[[1.775,-1.076,1.775,-17.68,12],[5.813,-1.012,5.813,-17.513,12],[3.789,-2.223,3.789,-16.312,7]],h,.074,bronze)
}
export function knitwear(plan){
 const u=peserico,put=shop(plan,u)
 put(1.794,-1.225,0,2.783,1.585,windows,[dove,sand,true])
 put(6.279,-1.211,0,1.025,1.446,windows,[linen[3],peat,true])
 put(1.469,-4.009,-P,2.788,.841,(p,l,w,d)=>rack(p,w-.096,l,linen,3,chrome,1.693))
 put(3.55,-4.393,0,1.39,.872,(p,l,w,d)=>display(p,w,d,.807,taupe,l,cashmere,1))
 for(let i=0;i<5;i++){
  const left=.637,right=6.555
  const rail=(p,l,w,d)=>{
   const a=tint(pearl,.89+.024*i)
   p.box(0,h*.5,-d*.5+.021,w,h,.061,a,M.EGGSHELL)
   p.box(0,2.569,0,w,.064,d,taupe,M.MAPLE)
   p.box(0,2.529,.18,w-.189,.032,.061,glow,M.GLOW)
   rack(p,w-.396,l,i%2?cashmere:linen,i%3===0?2:3,chrome,1.982,true)
   for(let j=0;j<4;j++){
    let f=p.sub((j-1.5)*w*.21,.053,0,2.618)
    if(j===1||j===2)handbag(f,linen[i+j],l,.856,1)
    else folded(f,0,0,cashmere[i+j],l,.366,.203,.291)
   }
  }
  const z=-3.913-i*2.957
  put(right,z,P,2.836,.77,i===3?cabinet:rail,i===3?[clay,chrome,cashmere,'bags',4,2.456,sand]:null)
  if(i>0)put(left,z,-P,2.887,.784,i===1?cabinet:rail,i===1?[pearl,chrome,linen,'shoes',4,2.447,taupe]:null)
 }
 put(3.521,-8.423,P,2.812,1.158,(f,l,w,d)=>display(f,w,d,.789,clay,l,linen,1,true))
 put(3.474,-8.398,0,3.641,4.62,(p,l,w,d)=>rug(p,w,d,0xc7b2a2,0x947d72),0,false)
 put(3.481,-12.194,0,1.971,.812,sofa,[pearl,ash,1])
 put(4.939,-12.012,0,.573,.573,sideTable,[chalk,taupe])
 put(2.043,-12.151,0,.51,.534,stool,[taupe,brass])
 put(2.746,-16.421,0,2.492,.871,(q,l,w,d)=>desk(q,l,w,d,pearl,M.LIMESTONE,clay,'PESERICO',ink))
 put(3.592,-18.392,0,6.692,.413,panels,['PESERICO',pearl,M.LIMESTONE,taupe])
 plan.bench(u.q.sub(3.479,-12.012),2,.842,.473)
 visit(plan,u,[[5.363,-5.474,-1.38,30],[1.738,-7.811,1.336,25],[4.725,-8.455,2.143,28],[2.664,-17.285,-.095,36,clay]])
 lamps(plan,u,[[1.596,-1.043,1.596,-17.586,9],[3.427,-.551,3.427,-17.462,8],[5.54,-.477,5.54,-17.384,9]],h,.061,chrome)
}
