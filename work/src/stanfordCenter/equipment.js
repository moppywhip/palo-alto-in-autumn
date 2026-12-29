import {pi,M,sin,cos,tint} from '../palette.js'
import {roadBike,mountain,gravel} from '../roadbike.js'
import {display,rack,rounded} from '../stanfordMall/retail.js'
import {shoe,bottle,folded,form} from '../stanfordMall/merch.js'
import {sides} from './promenade.js'

const alloy=0xb1aba1,casein=0xe6dabb,pine=0x384940,coal=0x202327,kraft=0xac8052
const maple=0xc49561,oat=0xeae1c8,black=0x181b1e,iron=0x514f48
const race=[0xbe5036,0x9cbb56,0x30555c,0xea9f2b,0x515758,0xc7482f]
const rain=[0x17232e,0x74736a,0x414c60,0xb59c87,0x5b5c4e,0x733821]
const down=[0xb34e2d,0xb24b25,0x749eb9,0xeba936,0x1f4444,0xb16539]
const blanket=[0xe3e7db,0x5a5850,0xddd7ca,0x8b8669,0x254648,0x2a2829,0xc5aa8e]
const fabrics=[down,blanket,race,rain]

function rucksack(q,l,c,k=1){
 rounded(q,.007,.386*k,.303*k,.186*k,.062*k,c,M.FABRIC,6)
 q.ball(0,.401*k,-.01,.147*k,tint(c,.835),M.FABRIC,.073*k,.094*k,8)
 rounded(q.sub(0,.096*k),.039*k,.184*k,.237*k,.084*k,.037*k,tint(c,1.192),M.FABRIC,6)
 if(l<2)return
 for(let s of sides){
  q.pipe([s*.062*k,.365*k,-.071*k],[s*.149*k,.287*k,-.164*k],.021*k,c,M.FABRIC,.031*k,5)
  q.pipe([s*.149*k,.287*k,-.164*k],[s*.127*k,.05*k,-.067*k],.031*k,c,M.FABRIC,.018*k,5)
  q.box(s*.091*k,.297*k,.095*k,.022*k,.157*k,.01*k,black,M.FABRIC)
  q.box(s*.091*k,.259*k,.109*k,.028*k,.039*k,.019*k,iron,M.METAL)
 }
 q.box(0,.153*k,.139*k,.053*k,.039*k,.007*k,kraft,M.MAPLE)
 q.box(0,.463*k,-.054*k,.092*k,.039*k,.021*k,black,M.FABRIC)
}
function boot(f,l,c){
 shoe(f,c,l,1.046,false)
 f.box(0,.133,-.073,.097,.086,.117,tint(c,.721),M.FABRIC)
 f.box(0,.176,-.081,.091,.017,.089,black,M.FABRIC)
 if(l===2)for(let i=0;i<4;i++){
  let y=.124-i*.007,z=.001+i*.023
  f.pipe([-.039,y,z],[.039,y-.005,z+.011],.004,oat,M.FABRIC,.005,5)
 }
}
function helmet(f,l,c){
 f.ball(0,.124,0,.132,c,M.GLAZE,.112,.17,l>1?10:6)
 f.box(0,.111,.161,.202,.016,.084,black,M.MATTE)
 if(l>1)for(let i=-2;i<=2;i++){
  f.ball(i*.039,.231-.01*i*i,.026,.007,coal,M.MATTE,.009,.061,6)
 }
}
function ski(q,l,c){
 for(let s of sides){
  let f=q.sub(s*.057,0,s*.086)
  f.beam([0,.064,.072],[0,1.687,-.122],.029,.098,c,M.FABRIC)
  f.beam([0,1.687,-.122],[0,1.801,-.083],.026,.096,c,M.MATTE)
  f.disk(0,1.795,-.085,.048,.054,c,M.MATTE,7)
  f.box(0,.673,.042,.086,.134,.073,coal,M.PLA)
  f.box(0,.958,.006,.092,.128,.082,coal,M.PLA)
  if(l>1){
   f.beam([0,1.213,-.042],[0,1.544,-.08],.015,.069,tint(c,.33),M.MATTE)
   f.box(0,1.493,-.071,.034,.066,.009,casein,M.MATTE)
  }
 }
}
function shelf(f,l,w,d,k){
 const h=k==='skis'?2.312:k==='bags'?2.06:2.193
 const n=k==='skis'?1:k==='bags'?3:k==='boots'?6:5
 f.box(0,h*.5,.016-d*.5,w,h,.052,iron,M.METAL)
 for(let side of sides)f.box(side*(w*.5-.034),h*.5,-d*.5+.057,.042,h,.105,black,M.METAL)
 f.box(0,h-.022,0,w,.051,d,black,M.METAL)
 f.box(0,.061,0,w,.122,d,maple,M.MAPLE)
 if(!l)return
 f.box(0,h-.056,d*.393,w-.034,.02,.025,oat,M.GLOW)
 for(let i=0;i<n;i++){
  const y=.172+(h-.193)*i/n
  f.box(0,y-.021,0,w,.042,d,maple,M.MAPLE)
  let a=Math.floor((w-.081)/(k==='bags'?.388:k==='skis'?.296:k==='boots'?.319:.348))
  for(let j=0;j<a;j++){
   const index=(i*13+j*3)%blanket.length,c=blanket[index]
   const p=f.sub((j-(a-1)/2)*(w-.077)/a,.007,0,y)
   if(k==='boots')boot(p.sub(0,.037,1.132),l,c)
   else if(k==='bags')rucksack(p,l,(i===1?race:rain)[index%6],1.135)
   else if(k==='skis')ski(p.sub(0,0,0,-.026),l,race[index%6])
   else if(k==='helmets')helmet(p,l,j%2?c:race[index%6])
   else if(k==='bottles'){
    for(let j=-1;j<=1;j++)bottle(p.sub(.103*j,0),i%2?c:down[index%6],l,1.157,2)
   }else{
    for(let step=0;step<3;step++)folded(p.sub(0,0,0,step*.071),0,0,c,l,.278,.069,.308)
   }
  }
 }
}
function pose(p,l,w,d,k){
 p.box(0,.074,0,w,.148,d,maple,M.MAPLE)
 if(l){
  form(p.sub(-w*.182,.061,.152,.151),l,rain[k%6],false,1.043)
  rucksack(p.sub(w*.239,.074,.392,.15),l,race[k%6],1.248)
  boot(p.sub(w*.113,.127,.722,.149),l,kraft)
 }
}
export function equipment(f,l,w,d,kind){
 if(typeof kind==='string'){
  if(kind==='gravel'||kind==='mountain'){
   f.box(0,.069,0,w,.138,d,maple,M.MAPLE)
   if(l)roadBike(f.sub(0,0,0,.149),l,kind==='mountain'?mountain:gravel,kind==='mountain'?3:2)
   f.box(-.594,.306,0,.066,.462,.073,black,M.METAL)
   return
  }
  return shelf(f,l,w,d,kind)
 }
 const [k,i]=kind,fabric=fabrics[i%4]
 if(k==='rack')return rack(f,w-.031,l,fabric,i%3,coal,1.633+(i%2)*.248)
 if(k==='display'){
  display(f,w,d,.849,maple,l,fabric,0,false)
  if(l)rucksack(f.sub(.113,-.119,0,.855),l,race[i%6])
 }else if(k==='boots'){
  f.box(0,.373,0,w,.713,d,black,M.METAL)
  for(let s of sides)f.box(0,.454,s*d*.5,w-.112,.381,.018,pine,M.MAPLE)
  f.box(0,.749,0,w+.01,.071,d+.018,maple,M.MAPLE)
  if(l)for(let j=0;j<4;j++)boot(f.sub(w*(j-1.5)*.227,0,.822,.791),l,blanket[j])
 }else if(k==='bar'){
  f.box(0,.48,0,w,.958,d,maple,M.MAPLE)
  f.box(0,.967,0,w+.039,.041,d+.037,coal,M.MATTE)
  if(l)for(let j=0;j<2;j++){
   let p=f.sub(w*(j-.5)*.565,0,pi,.995)
   p.box(0,.116,0,.051,.226,.042,black,M.METAL)
   p.box(0,.278,.031,.479,.293,.034,black,M.METAL)
   p.box(0,.279,.053,.426,.259,.012,0x91b3b5,M.GLOW)
   p.box(.313,.047,.169,.118,.085,.158,alloy,M.METAL)
  }
 }else if(k==='stand')pose(f,l,w,d,i)
 else if(k==='round'){
  f.pole(0,0,.021,.034,.413,maple,M.MAPLE,.43,11)
  f.pole(0,0,.044,1.462,.044,black,M.METAL,.044,7)
  f.pole(0,0,1.415,.072,.553,iron,M.METAL,.553,12)
  if(l)for(let j=0;j<9;j++){
   const a=j*2*pi/9
   const p=f.sub(.5*sin(a),.5*cos(a),-a)
   p.box(0,.964,.011,.263,.897,.191,fabric[(i+j)%fabric.length],M.FABRIC)
   p.box(0,.833,.101,.032,.581,.026,tint(fabric[(i+j)%fabric.length],.772),M.FABRIC)
  }
 }
}
