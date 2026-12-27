// Timber grocery shelves, lit refrigeration and frozen food cases.
import {pi,sin,cos,max,min,round,rng,tint,M} from './palette.js'
import {landscapePrint,wrapper,products,scheme,marketCard,chalkboard} from './marketLabels.js'
import {sign} from './atlas.js'
const oak=0x925329,birch=0xd89e61,coal=0x25221c,dove=0xf1e6d7,
      steel=0x9c9c98,brass=0xd3914a,power=0xfff7da
const can=k=>k>=4&&k<8||k===19||k===20||k===23||k===45||k===40
const bottle=k=>k>=48||k===0||k===44
const bag=k=>k>11&&k<19||k>34&&k<40
function packaged(v,x,y,z,w,h,d,k,l,r){
 const [c,accent,letter]=scheme(k),uv=wrapper(k)
 if(bottle(k)){
  let rad=w*.432,a=y+h*.683
  let color=k>=52?r.pick([0x3c4531,0x51422f,0x2e252d]):k>=48?r.pick([0xe59532,0xf0c953,0xc8d2cf]):k===44?dove:0x4e5c27
  v.pole(x,z,y,a-y,rad,color,M.VINYL,rad,7)
  v.pole(x,z,a,h*.118,rad,color,M.VINYL,rad*.42,7)
  v.pole(x,z,a+h*.111,h*.182,rad*.417,color,M.VINYL,rad*.385,6)
  v.pole(x,z,a+h*.271,h*.052,rad*.436,k>=52?accent:c,M.METAL,rad*.431,6)
  v.front(x,y+h*.363,z+rad*.963,w*.641,h*.362,0xfbe8cb,M.SIGN,uv)
 }else if(can(k)){
  let rad=w*.479
  v.pole(x,z,y,h,rad,c,M.METAL,rad,7)
  v.pole(x,z,y+h,h*.056,rad,steel,M.METAL,rad*.998,7)
  v.front(x,y+h*.537,z+rad,w*.801,h*.786,0xf4eee4,M.SIGN,uv)
 }else if(bag(k)){
  let b=v.b
  const p=(u,t,z1)=>v.p(x+w*u,y+t*h,z+z1*d)
  b.quad(p(-.414,0,.457),p(.421,.018,.467),p(.472,.738,.426),p(-.472,.784,.431),dove,M.SIGN,null,uv)
  b.quad(p(-.472,.784,.431),p(.472,.738,.426),p(.404,1,-.099),p(-.407,.991,-.093),accent,M.FABRIC)
  for(let s of [-1,1])b.quad(p(s*.437,.005,-.37),p(.414*s,.016,.457),p(s*.474,.746,.433),p(s*.409,.988,-.187),tint(c,.73),M.MATTE)
  v.box(x,y+h*.983,z-.097*d,w*.816,.021,d*.18,c,M.MATTE,31)
 }else{
  v.box(x,y+h/2,z,w,h,d,c,M.MATTE,31)
  v.front(x,y+h*.486,z+d*.5+.002,w*.956,h*.961,0xfff6de,M.SIGN,uv)
  if(w>.117)v.front(x,y+h*.982,z+d*.5+.002,w*.917,.011,accent,M.MATTE)
 }
}
function row(v,w,d,y,h,k,l,r){
 const width=bottle(k)?.112:can(k)?.126:bag(k)?.179:r.b(.13,.179)
 const n=max(3,round((w-.049)/width)),W=(w-.039)/n,H=h*r.b(.73,.941)
 const z=d*.278
 if(!l){
  v.box(0,y+H/2,z,w-.022,H,d*.298,scheme(k)[0],M.MATTE,31)
  return
 }
 // A dark second row prevents full shelves turning transparent at grazing angles.
 const c=scheme(k)[0]
 v.box(0,y+H*.422,z-.157,w-.063,H*.819,.147,tint(c,.669),M.MATTE,31)
 for(let i=0;i<n;i++){
  let x=W*(i+.5-n*.5),height=H*r.b(.981,1.015)
  if(i&&i+1<n&&r()<.041)continue
  if(l===2)packaged(v,x,y,d*.378+r.b(-.019,.02),W-.006,height,.133,k,l,r)
  else v.box(x,y+height/2,d*.369,W-.01,height,.127,tint(c,r.b(.82,1.167)),M.MATTE,31)
 }
 if(l===2){
  const a=w*.27
  for(let s of w>1.421?[-1,1]:[0]){
   v.box(s*a,y-.021,d*.508,.169,.069,.009,r()<.616?0xf9d76e:dove,M.MATTE,31)
   v.front(s*a-.015,y-.013,d*.508+.006,.115,.008,coal,M.MATTE)
   v.front(s*a-.025,y-.031,d*.508+.007,.088,.006,0x714e33,M.MATTE)
  }
 }
}
export function groceryShelf(f,o,l){
 const {kind,w,d,variant:k}=o
 const tinted=kind==='bottles',end=kind==='end',cold=kind==='cold'
 let r=rng(76.56+f.x*.56+f.z*41)
 let rows=cold?6:end?4:tinted?4:5,h=cold?2.221:end?1.367:tinted?1.677:1.625,dy=(h-.16)/rows
 const wood=cold?0xe8ded1:tinted?0x714224:oak
 f.box(0,.083,0,w-.06,.164,d-.078,cold?0xc9c3b4:0x61412c,M.METAL)
 f.box(0,h*.5,cold?-d*.432:0,w,h,.087,cold?0x28221c:wood,M.PLANK,15)
 for(let j=0;j<=rows;j++){
  const Y=.154+j*dy
  f.box(0,Y,0,w,cold?.051:.038,d,wood,cold?M.METAL:M.PLANK)
  if(!l)continue
  for(let s of cold?[1]:[-1,1]){
   f.box(0,Y,d*.5*s,w,.054,.019,cold?0x343332:tint(wood,1.396),M.PLANK)
   if(cold){
    f.box(0,Y-.043,.29,w-.041,.036,.039,power,M.GLOW)
    f.box(0,Y+.013,d*.5+.017,w,.014,.021,steel,M.METAL)
   }
  }
 }
 const count=max(1,round(w/(cold?1.478:1.375))),a=w/count
 for(let i=0;i<=count;i++){
  const x=i*a-w*.5
  f.box(x,h*.5,0,i===0||i===count?.082:.042,h+.088,d-.047,wood,cold?M.METAL:M.PLANK)
  if(i===count)continue
  for(let s of cold?[0]:[0,pi]){
   const v=f.sub(x+a*.5,0,s)
   for(let j=0;j<rows;j++){
    let idx=cold?36+(k*4+Math.floor(i*.615)+j*3)%16:tinted?52+(i+j)%4:(k*5+Math.floor(i*.73)+j*3+(s?9:0))%28
    row(v,a-.062,d,.181+j*dy,dy-.044,idx,l,r)
   }
   if(!cold&&!end&&l){
    let idx=tinted?52+i%4:(k*5+i*7+(s?9:0))%28
    if(i%3!==1)row(v,a-.084,d,h+.023,.261,idx,l,r)
    else{
     v.box(0,h+.017,.39*d,.018,.569,.019,iron,M.METAL)
     marketCard(v,0,h+.254,d*.463,.311,products[idx][0],idx,l)
    }
   }
  }
 }
 if(!cold){
  f.box(0,h,.001,w+.049,.041,d+.029,wood,M.PLANK)
  if(!end&&l){
   let U=f.sub(-w*.5-.047,0,pi/2)
   const n=round(d/.178)
   for(let i=0;i<n;i++)U.box(d*((i+.5)/n-.5),h*.51,.016,d/n-.008,h*.967,.052,oak,M.PLANK)
   if(l===2)chalkboard(U,0,1.168,.047,d*.748,.599,['PASTA','GRAINS','BAKING','SNACKS','TEA','COFFEE','WINE'][k]||'PANTRY','',k)
  }
  return
 }
 // Framed local scenes above the cases, painted on the soffit.
 f.box(0,2.293,0,w+.037,.133,d+.219,dove,M.METAL)
 f.box(0,2.233,.576,w,.034,.095,power,M.GLOW)
 f.box(0,2.32,.582,w,.074,.098,0xc9ad85,M.METAL)
 f.box(0,2.841,-.047,w-.033,1.05,.776,0xdcb877,M.STUCCO)
 let artCount=max(1,round(w/3.88))
 for(let i=0;i<artCount;i++){
  let x=((i+.5)/artCount-.5)*w
  if(i%3===1||artCount===1)sign(f,x,2.876,.366,min(w/artCount*.846,3.638),.579,['Fresh produce','Fruit & Greens','Dairy','Cheese'][k],0x742722,'Script',400,3,false,true)
  else{
   const a=w/ artCount-.104
   f.box(x,2.847,.347,a,1.017,.067,wood,M.PLANK)
   f.front(x,2.844,.382,a-.098,.936,0xffffff,M.SIGN,landscapePrint((i+2*k)%5))
  }
 }
}
const iron=0x393733
export function freezer(f,o,l){
 let {w,d,variant:k}=o,n=round(w/1.474),r=rng(925*k+11)
 f.box(0,.438,0,w,.848,d,0xf2eadb,M.METAL)
 f.box(0,.786,0,w+.051,.201,d+.083,steel,M.METAL)
 f.box(0,.859,0,w-.204,.114,d-.137,0x514736,M.MATTE)
 f.box(0,.845,0,w,.876,.128,0xd5b577,M.PLANK)
 for(let s of [-1,1]){
  const q=f.sub(0,0,s<0?pi:0)
  q.box(0,.42,d*.5,w,.148,.037,0xb44129,M.METAL)
  q.box(0,.837,d*.5+.036,w,.081,.041,0x493a2b,M.METAL)
  q.box(0,1.282,.165,w,.058,.359,oak,M.PLANK)
  q.box(0,1.218,.241,w,.036,.037,power,M.GLOW)
  for(let j=0;j<n;j++){
   let x=(j+.5-n/2)*w/n,W=w/n-.066
   q.box(x,1.101,.013,W,.297,.039,red,M.PLANK)
   let idx=28+(j+k+(s>0?0:1))%8
   sign(q,x,1.114,.039,W-.22,.186,products[idx][0],dove,'Fraunces',720,4)
   if(!l)continue
   const v=q.sub(x,0)
   for(let i=0;i<6;i++)for(let a=0;a<2;a++){
    const p=v.sub((i-2.5)*W/6,.216+.251*a,r.b(-.106,.106))
    p.box(0,.924,0,W/6-.01,.053,.248,scheme(idx)[0],M.MATTE,31)
    p.flat(0,.952,0,W/6-.026,.237,0xfff5e7,M.SIGN,wrapper(idx))
   }
   v.box(0,.858,d*.5,.169,.063,.184,dove,M.STONE)
   row(v,W,.577,1.317,.285,(k*7+j+19)%28,l,r)
  }
 }
}
const red=0xa52a1c


