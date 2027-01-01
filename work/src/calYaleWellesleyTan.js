// The two apartments share tan walls, redwood stairs, projecting
// galleries and stone garden walls. Their footprints and offsets differ.
import {M,pi,rng,tint} from './palette.js'
import {ash,site,wall} from './calAshPlan.js'
import {hip,sash,postLight,stovepipe} from './calOxfordNorthJoinery.js'
import {gable} from './calYaleSouthRakes.js'
import {bush,tuft} from './garden.js'
import {span,square} from './willowApproachCraft.js'
import {vehicles,fence} from './calYaleEastBlockDetail.js'
import {tanYard as p,eastYard as e} from './calYaleWellesleyDrive.js'

const iron=0x5a422f,oak=0x804b31,brick=0x845239,wallTan=0xcf9e74,soffit=0xa87c53,
 cream=0xe1c39b,cap=0x755740,door=0x75402d,F=ash(null)
const west=f=>f.sub(-465.643,-19.916,.00745),east=f=>f.sub(-444.683,-18.393,.01271)
function parapet(q,l,x,z,X,Z,h,c=iron){
 const r=span(q,x,z,X,Z),n=Math.ceil(r.len/(l===2?.145:.335))
 r.box(0,h+.939,0,r.len+.085,.058,.062,c,M.METAL)
 r.box(0,h+.114,0,r.len,.043,.042,c,M.METAL)
 for(let j=0;j<=n;j++)
  r.box((j/n-.5)*r.len,h+.492,0,j%n?.026:.052,.862,j%n?.024:.052,c,M.METAL,15)
}
function apartmentDoor(q,l,x,h){
 const r=q.sub(x,.053,0,h)
 r.box(0,1.074,0,1.038,2.113,.132,iron,M.PLANK,29)
 r.front(0,1.032,.072,.914,2.064,door,M.PLANK)
 if(!l)return
 for(let i of [1,-1])for(let j of [1,-1]){
  r.front(.198*i,1.081+.408*j,.077,.312,.718,0x67331e,M.PLANK)
  r.front(.198*i,1.081+.408*j,.084,.264,.652,oak,M.PLANK)
 }
 r.ball(.351,.937,.134,.041,0xe8bf79,M.METAL,.041,.049,6)
 r.front(.351,1.094,.114,.071,.074,0xb19a6c,M.METAL)
 r.box(0,.018,.112,1.138,.039,.176,0x977c58,M.PLANK,31)
 postLight(q,l,x-.632,h+1.897)
}
function slider(q,l,x,y,w){
 const r=q.sub(x,.032,0,y)
 r.box(0,1.011,0,w+.093,2.071,.117,0x604837,M.METAL,29)
 for(let s of [-1,1]){
  const center=w*.239*s
  r.front(center,1.003,.065,w*.474,1.979,0x6c7471,M.WINDOW)
  if(l){
   r.front(center*1.412,1.003,.069,w*.229,1.965,0xb1a590,M.BLINDS)
   r.box(center*(s>0?.101:.136),1.058,.082,.034,.266,.039,iron,M.METAL)
  }
 }
}
function stairs(p,base,a,b,z,d,h){
 const q=base(F),run=.269,step=(h-.152)/17,last=b+16*run
 p.put(q,[a,z,b,z,b,z+d,a,z+d],h,0xb39169,M.PLANK,h-.19)
 for(let i=0;i<16;i++){
  const y=h-step*(i+1)
  p.put(q,square(b+run*(i+.5),z+d/2,run+.007,d-.0016*i),y,0x9e8268,M.CONCRETE,y-.083)
 }
 return (f,l,g)=>{
  const r=base(f)
  if(g){
   wall(g,r,a,z,a,z+d,.069)
   wall(g,r,a,z+d,last,z+d,.059)
   wall(g,r,b,z,last,z,.046)
   return
  }
  r.box((a+b)/2,h-.119,z+d+.019,b-a+.135,.313,.123,oak,M.PLANK,63)
  for(let x of [a,a+.473*(b-a),b])r.box(x,h*.5,z+d-.046,.108,h,.131,soffit,M.PLANK,15)
  parapet(r,l,a,z,a,z+d-.105,h-.005)
  parapet(r,l,a+.022,z+d-.047,b,z+d-.047,h)
  for(let v of [z+.093,z+d-.081]){
   r.beam([b-.035,h-.071,v],[last,.164,v],.149,.136,oak,M.PLANK)
   r.beam([b-.035,h+.914,v],[last,1.176,v],.068,.061,iron,M.METAL)
   for(let i=0;i<=16;i+=(l===2?1:4)){
    r.box(b+run*i,h+.406-i*step,v,.032,1.034,.027,iron,M.METAL,15)
   }
  }
 }
}
const access=stairs(p,west,-6.217,1.934,.006,1.742,2.829)
p.put(west(F),[5.576,-.067,9.436,-.045,9.344,1.732,5.633,1.79],.155,0xb19f86,M.CONCRETE)
p.put(F,[-461.954,-10.104,-461.46,-17.561,-457.934,-19.637,-457.77,-18.202,
 -459.83,-16.684,-460.583,-10.091],.154,0xb4a696,M.CONCRETE)
p.put(F,[-474.22,-17.186,-473.671,-10.153,-462.021,-10.105,-461.887,-17.754,
 -466.292,-18.064,-469.144,-17.563],.133,0x947656,M.SOIL)
p.put(F,[-473.387,-17.195,-473.316,-19.391,-471.819,-19.283,-471.791,-16.867],.149,
 0xb4a390,M.BRICKWALK)
function stone(f,l,g,x,z,X,Z,h){
 const q=span(f,x,z,X,Z)
 if(g){wall(g,f,x,z,X,Z,.146);return}
 q.box(0,.127+h/2,0,q.len,h,.267,0xd4bc99,M.STONE,31)
 if(l)q.box(0,.131+h,0,q.len+.032,.077,.287,0xe0cab0,M.AGGREGATE,31)
}
function westCourt(f,l,g){
 const q=west(f),w=13.103,d=19.876,r=westRear(f)
 if(g){
  g.rect(q,0,-d/2,w,d,.039)
  g.rect(r,0,-4.462,8.287,8.966,.042)
 }else{
  q.box(0,2.626,-d/2,w,5.252,d,wallTan,M.VERTICAL_SIDING,15)
  r.box(0,2.625,-4.467,8.287,5.251,9.021,0xc89670,M.VERTICAL_SIDING,15)
  hip(q.sub(.065,-9.686),l,14.282,21.981,5.316,7.771,cap,soffit,5.353)
  hip(r.sub(-.014,-1.536),l,9.267,15.903,5.284,6.742,cap,soffit,4.233)
  gable(q.sub(2.017,.007),l,8.644,4.426,5.228,6.904,{rake:1.371,
   over:.273,trim:cream,c:cap,side:wallTan,m:M.VERTICAL_SIDING,back:false})
  q.box(4.231,3.926,-.339,4.267,2.632,.709,wallTan,M.VERTICAL_SIDING,15)
  q.box(4.228,2.633,-.146,4.319,.149,.364,oak,M.PLANK)
  q.box(4.114,5.196,.618,4.671,.163,1.341,soffit,M.PLANK)
  for(let h of [.187,2.829]){
   slider(q,l,-4.636,h,2.541)
   apartmentDoor(q,l,.012,h)
  }
  q.box(-2.634,4.036,.793,.119,2.514,1.768,wallTan,M.PLANK)
  q.box(-2.599,1.359,.831,.116,2.677,1.632,soffit,M.PLANK)
  const a=q.sub(w/2,-d/2,-pi/2),b=q.sub(-w/2,-d/2,pi/2)
  for(let x of [-8.522,-4.813,-1.267,2.834,6.473]){
   const westEnd=x<0
   for(let h of [1.513,4.039]){
    sash(a,l,x,h,westEnd?1.491:1.197,1.079,2,westEnd?.416:.703,cream)
    if(x===-4.813||x===2.834)apartmentDoor(b,l,x-.151,h-1.276)
    else sash(b,l,x,h,1.57,1.11,2,x>0?.341:.617,cream)
   }
  }
  const back=r.sub(0,-8.978,pi)
  for(let s of [-1,1])for(let h of [1.517,4.107]){
   sash(back,l,s*1.931,h,1.632,1.181,2,.758,cream)
   const a=r.sub(s*4.143,-4.594,-s*pi/2)
   for(let k of [-1,1])sash(a,l,k*1.91,h,1.756,1.084,2,.629,cream)
  }
  if(l)for(let [x,z,y]of [[-1.192,-7.536,7.016],[-1.514,-14.552,6.978],
   [-3.63,-16.061,6.172],[2.149,-6.437,6.757],[-3.944,-22.132,6.024]])
    stovepipe(q,l,x,z,y,1.231,0x94856f,true)
 }
 access(f,l,g)
 stone(f,l,g,-472.233,-15.852,-465.472,-15.786,1.214)
 stone(f,l,g,-472.363,-15.837,-472.338,-18.743,1.202)
 stone(f,l,g,-465.361,-15.742,-465.349,-17.833,1.138)
 const eastSide=q.sub(w/2,-d/2,-pi/2)
 projection(eastSide,l,g,15.855,1.595,-.883)
 projection(q.sub(-w/2,-d/2,pi/2),l,g,11.831,1.056,-.421)
 if(g)return
 const rgen=rng(44168)
 for(let i=0;i<9;i++)
  bush(f,-474.351+i*1.428,.132,-11.267-rgen()*.758,.622+rgen()*.344,.351+rgen()*.346,
   rgen.pick([0x748547,0x61733f,0x5a7036]),rgen,l)
 for(let x of [-474.131,-465.812,-464.864]){
  bush(f,x,.145,-15.598,.501,1.338,0x5b7c38,rgen,l)
  bush(f,x,.751,-15.564,.416,1.641,0x466435,rgen,l)
 }
 if(l)for(let i=0;i<16;i++)tuft(f,-472.931+7.569*rgen(),.17,-14.211-.929*rgen(),
   .349,.411+rgen()*.314,0x9c934e,rgen)
}
const westRear=f=>f.sub(-468.067,-38.787,.01167)
function projection(q,l,g,w,d,x){
 const a=q.sub(x,0)
 for(let s of [-1,1])for(let t of [.175,.485]){
  const X=s*t*w
  if(g)g.rect(a,X,d-.081,.116,.117,.025)
  else a.box(X,1.462,d-.081,.127,2.759,.128,oak,M.PLANK,15)
 }
 if(g)return
 a.box(0,2.773,d/2,w,.162,d,soffit,M.PLANK,61)
 a.box(0,2.779,d+.012,w+.094,.329,.14,oak,M.PLANK)
 parapet(a,l,-w/2,d-.105,w/2,d-.105,2.855)
 for(let s of [-1,1])parapet(a,l,s*w/2,.012,s*w/2,d-.17,2.851)
}
const inShadow=vehicles([-447.023,-25.441,.013,2,4,.149],[-446.976,-31.374,.013,8,10,.149],
 [-446.762,-37.199,pi+.013,10,1,.149])
e.put(east(F),[-8.978,-5.129,-7.854,-21.964,1.528,-21.777,1.314,-4.983],.149,0x655951,M.ROAD)
e.put(F,[-450.211,-16.015,-449.876,-10.107,-438.284,-10.058,-438.245,-18.847,-445.643,-17.657],
 .135,0x8e7257,M.SOIL)
e.put(F,[-448.981,-10.109,-447.679,-10.1,-447.844,-13.248,-446.563,-15.462,
 -446.526,-17.83,-447.623,-17.767,-447.682,-15.791,-448.971,-13.687],.153,0xb3a38e,M.CONCRETE)
e.put(F,[-450.939,-16.417,-447.944,-16.413,-445.522,-16.263,
 -439.167,-16.014,-439.39,-17.829,-444.211,-18.224,-451.042,-18.017],.158,0xc5ac86,M.CONCRETE)
const rightStairs=stairs(e,east,-4.73,-.257,.084,1.427,2.771)
function eastRoom(q,l,g){
 const w=9.866,d=21.714,split=5.516,end=20.181,pitch=(end-split)/5
 if(g){
  g.rect(q,0,-split/2,w,split,.044)
  g.rect(q,2.381,-13.615,5.121,16.192,.044)
  g.rect(q,-2.588,-20.952,4.745,d-end,.032)
  inShadow.block(g)
 }else{
  q.box(0,3.813,-d/2,w,2.653,d,0xd3a574,M.VERTICAL_SIDING,47)
  q.box(-.009,1.24325,-split/2,w+.027,2.4865,split,wallTan,M.STUCCO,15)
  q.box(2.371,1.239,-13.613,5.161,2.483,16.224,0xcb976a,M.STUCCO,15)
  q.box(-2.572,1.237,-20.943,4.721,2.486,d-end,wallTan,M.STUCCO,15)
  hip(q.sub(-.017,-10.986),l,11.206,23.982,5.245,7.091,0x836449,cream,7.511)
  gable(q.sub(2.414,.346),l,4.572,4.621,5.317,6.199,{rake:1.031,back:false,
   over:.34,trim:cream,c:cap,side:wallTan,m:M.VERTICAL_SIDING})
  q.box(2.421,4.553,.174,4.761,1.532,.379,wallTan,M.VERTICAL_SIDING,29)
  q.box(2.486,5.245,.557,4.961,.184,1.311,soffit,M.PLANK)
  for(let y of [.176,2.772]){
   slider(q,l,-3.578,y,2.02)
   apartmentDoor(q,l,-1.373,y)
  }
  sash(q.sub(0,.407),l,2.515,4.438,2.584,.928,3,.675,cream)
  const drive=q.sub(-w/2,0,pi/2),garden=q.sub(w/2,0,-pi/2),back=q.sub(0,-d,pi)
  for(let [x,W] of [[-3.227,2.41],[-7.025,1.817],[-11.42,1.426],[-15.779,1.535],[-19.45,1.966]]){
   sash(drive,l,x,3.963,W,1.234,2,x< -10?.623:.314,cream)
   for(let j=0;j<2;j++)sash(garden,l,-x,1.387+j*2.484,W*.854,1.273,2,.312+j*.226,cream)
  }
  sash(drive,l,-2.549,1.385,2.016,1.255,2,.713,cream)
  for(let x of [-2.63,2.714])for(let j=0;j<2;j++)
   sash(back,l,x,1.377+j*2.473,1.905,1.196,2,.67-j*.292,cream)
  drive.box(-12.89,2.383,.032,14.919,.253,.186,oak,M.PLANK)
  drive.box(-12.821,1.319,-4.682,14.755,2.401,.114,soffit,M.VERTICAL_SIDING,15)
  if(l)for(let k of [-.941,1.037])stovepipe(q,l,k,-10.117-k*3.517,6.422,.913,0x928771,true)
 }
 for(let i=0;i<=5;i++){
  const z=-split-i*pitch
  if(i===2||i===4){
   if(g)g.rect(q,-4.771,z,.117,.151,.038)
   else q.box(-4.771,1.311,z,.123,2.333,.139,oak,M.PLANK,15)
  }
  if(!l||g)continue
  q.flat(-2.723,.153,z,4.95,.077,0xc1b699,M.WHITELINE)
  if(i===5)continue
  q.box(-.615,.208,z-pitch*.5,.181,.118,1.726,0xc0ae93,M.CONCRETE,31)
  q.box(-2.756,2.432,z-pitch*.5,.142,.157,.692,0xffe0ac,M.GLOW)
 }
}
function eastCourt(f,l,g){
 const q=east(f)
 eastRoom(q,l,g)
 rightStairs(f,l,g)
 fence(f,l,g,-450.276,-13.131,-450.082,-18.122,1.133,oak,.097,.023)
 fence(f,l,g,-450.137,-13.058,-448.87,-12.994,1.143,oak,.093,.019)
 fence(f,l,g,-447.316,-13.001,-438.631,-12.94,1.126,oak,.101,.024)
 fence(f,l,g,-438.572,-13.048,-438.188,-39.788,1.681,brick,.136,.014)
 fence(f,l,g,-438.165,-39.883,-438.042,-45.846,1.692,brick,.166,.016)
 if(g)return
 const r=rng(672338)
 for(let i=0;i<8;i++){
  const x=-446.758+i*1.117
  bush(f,x,.136,-12.173+r()*.478,.693,.374+r()*.523,r.pick([0x516530,0x526d34,0x789047]),r,l)
 }
 for(let [x,z,h] of [[-449.925,-12.658,3.371],[-445.947,-14.023,2.812],
  [-441.963,-13.265,2.926],[-439.379,-13.382,3.974]]){
  const c=r.pick([0x506349,0x435729,0x647b39])
  bush(f,x,.112,z,.574,h*.838,c,r,l)
  bush(f,x,.542*h,z,.482,h*.476,tint(c,1.065),r,l)
 }
 // A weeping evergreen in front of the compact, projecting gable.
 const tree=f.sub(-443.814,-14.861)
 tree.pole(0,0,.068,3.456,.101,oak,M.BARK,.042,l?8:5)
 for(let i=0;i<9;i++){
  const a=2.399*i,h=3.75-i*.281,b=tree.sub(0,0,a)
  b.beam([0,h-.225,0],[.862,h,.021],.067,.058,oak,M.BARK)
  bush(b,.826,h-.41,.011,.646,1.173,0x678242,r,l)
  if(l)bush(b,1.09,h-.849,.068,.381,.863,0x849044,r,l)
 }
}
export const tanCourts=[
 site(44399,westCourt,(f,g)=>westCourt(f,0,g),p),
 {...site(44398,eastCourt,(f,g)=>eastCourt(f,0,g),e),extra(w){inShadow.add(w)}}
]
