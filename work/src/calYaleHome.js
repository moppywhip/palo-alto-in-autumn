// The Cambridge corner house has two unequal, intersecting ridges.
// 3DEP resolves the low flanking porches beneath the cross gable.
import {M,pi,rng,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {site,apron,ash,solids} from './calAshPlan.js'
import {pane,downpipe} from './calAshMasonry.js'
import {facet} from './willowApproachCraft.js'
import {bed,lip,hedge} from './calYaleLots.js'
import {residential} from './calYaleSouthParking.js'
import {chair} from './calAshPatios.js'
import {bush} from './garden.js'

const eave=5.425,ridge=7.353,wall=0xe1c48d,darker=0xb49c71
const roof=0x73604b,rafters=0x6b5240,pale=0xf5efdc,frame=0xd6c9b2,door=0x4a3e32
const front=-307.348,rear=-293.364,cross=-303.144,center=-77.728
const half=4.901,thin=3.729,depth=1.503
const yard=apron()
yard.put(ash(null),[-291.737,-92.669,-288.109,-92.643,-287.841,-89.72,
 -287.841,-69.118,-292.789,-69.118,-292.789,-88.017],.15,0xbcb2a1,M.CONCRETE)
yard.slab(-310.479,-306.982,-78.447,-77.116,0xb9ad9b,M.CONCRETE,.153)
yard.slab(-308.146,-303.119,-86.831,-68.715,0xb6a687,M.CONCRETE,.173)
yard.slab(-307.425,-305.516,-82.617,-72.859,0xb9a485,M.PLANK,.232)
yard.slab(-304.915,-296.798,-89.941,-86.26,0xbaac97,M.CONCRETE,.15)
yard.slab(-299.771,-298.467,-92.858,-89.862,0xc5bab0,M.CONCRETE,.152)
// Each cheek of the porch sits behind a separate rectangle of lawn.
for(let [a,b]of [[-86.704,-78.518],[-77.079,-68.571]]){
 yard.slab(-310.473,-308.913,a,b,0x7c9052,M.GRASS,.145)
 bed(yard,-308.916,-308.193,a+.004,b-.004)
}
bed(yard,-307.218,-300.063,-91.047,-89.936)
bed(yard,-298.024,-293.313,-91.311,-88.134)
function hedgeRows(f,l,g){
 residential(f,l,g)
 for(let [x,z,X,Z,w,h]of [
  [-308.617,-85.942,-308.625,-79.016,.723,.489],
  [-308.627,-76.681,-308.595,-69.057,.746,.485],
  [-306.641,-90.489,-300.427,-90.447,.766,.597],
  [-297.605,-90.093,-294.262,-90.186,1.267,.831]
 ])hedge(f,g,l,x,z,X,Z,w,h)
 for(let edge of [[-308.948,-86.717,-308.939,-78.516],[-308.934,-77.035,-308.939,-68.549]])lip(f,g,l,...edge,.132,.04)
}
function archedRoof(f,l,w,d,y,h,c,hip){
 const a=w/2,b=d/2,end=b-hip
 for(let s of [-1,1]){
  const p=[s*a,-b,s*a,b,0,end,0,-end]
  facet(f,p,(x,z)=>h-(h-y)*x*s/a,roof,M.ROOF,.109,rafters)
  f.box(s*a,y-.043,0,.087,.197,d+.047,c,M.PLANK,15)
  if(hip){
   facet(f,[-a,s*b,a,s*b,0,s*end],(x,z)=>y+(b-s*z)*(h-y)/hip,roof,M.ROOF,.109,rafters)
   f.box(0,y-.057,s*b,w,.187,.074,c,M.PLANK,15)
  }else{
   const g=f.sub(0,s*(b-.357),s===1?0:pi)
   g.b.tri(g.p(-a+.203,y-.042,0),g.p(a-.203,y-.042,0),g.p(0,h-.098,0),wall,M.STUCCO)
   for(let t of [-1,1])g.beam([t*a,y,.337],[0,h,.337],.126,.118,c,M.PLANK)
  }
 }
 if(l){
  f.box(0,h-.035,0,.145,.115,2*end+.122,roof,M.ROOF,31)
  for(let side of [-1,1])f.box(side*(a-.039),y-.129,0,.154,.113,d+.016,rafters,M.PLANK,31)
 }
}
function casing(q,l,x,y,w,h,u=0){
 pane(q,l,x,y,.041,w,h,pale,0x516365,2,u||2,false,.074)
 if(!l)return
 for(let s of [-1,1]){
  q.box(x+s*(w*.5+.021),y,.094,.088,h+.117,.105,frame,M.PLANK,13)
  q.box(x,y+s*(h*.5+.027),.092,w+.158,.094,.113,frame,M.PLANK,45)
 }
 if(l===2)q.box(x,y-h*.5-.097,.086,w+.21,.083,.198,pale,M.PLANK,29)
}
function porch(q,l,w){
 q.box(0,1.582,-1.904,w,3.054,3.723,wall,M.STUCCO,15)
 const p=q.sub(0,-1.997)
 archedRoof(p,l,w+.883,4.877,3.015,3.904,pale,1.361)
 casing(q,l,0,1.667,1.741,1.446)
 for(let s of [-1,1]){
  q.box(1.151*s,1.667,.075,.427,1.487,.101,pale,M.PLANK,29)
  if(l>1)for(let y of [1.018,2.326])q.box(1.315*s,y,.134,.063,.087,.054,rafters,M.METAL,31)
 }
 for(let u of [-1,1])q.box(u*(w/2-.063),1.582,.036,.161,2.836,.192,pale,M.PLANK,15)
 casing(q.sub(-w/2,-2.05,pi/2),l,0,1.66,1.722,1.42)
 casing(q.sub(w/2,-2.05,-pi/2),l,0,1.66,1.722,1.42)
}
function balcony(q,l){
 const y=2.856,cap=3.833,pillars=[-4.836,-1.603,1.592,4.836]
 q.box(0,y-.104,-.676,9.897,.207,1.801,pale,M.PLANK,63)
 q.box(0,5.392,-.626,10.189,.18,1.975,pale,M.PLANK,63)
 q.box(0,5.258,.316,10.164,.151,.137,0xcabd9d,M.PLANK,15)
 for(let x of pillars)q.box(x,2.726,.037,.105,5.042,.105,pale,M.PLANK,15)
 for(let h of [cap,2.986])q.box(0,h,.096,9.678,.073,.084,pale,M.PLANK,63)
 if(l){
  for(let i=0;i<48;i++)q.box(-4.734+i*.201,3.428,.08,.066,.856,.059,pale,M.PLANK,15)
  for(let s of [-1,1]){
   const x=4.846*s
   for(let h of [cap,2.986])q.box(x,h,-.699,.073,.071,1.589,pale,M.PLANK,63)
   for(let i=0;i<7;i++)q.box(x,3.424,-.189-i*.18,.058,.841,.061,pale,M.PLANK,15)
   for(let j=0;j<3;j++)q.box(4.368*s,1.473+j*.127,.035,.92,.021,.024,pale,M.PLANK,29)
   for(let h of [.359,1.046])q.box(3.226*s,h,.048,3.151,.091,.089,pale,M.PLANK,63)
   for(let i of [-1,1])q.beam([2.69*s-.961,.699+.323*i,.047+.011*i],[2.69*s+.961,.699-.323*i,.047+.011*i],.078,.081,pale,M.PLANK)
   for(let i=0;i<7;i++)q.box((3.695+.166*i)*s,.699,.047,.047,.678,.061,pale,M.PLANK,15)
  }
  for(let x of [-3.852,2.638,3.778])chair(q.sub(x,-.719,x<0?-.37:.521,y),1,0xc0baa6,'rail',pale)
  const R=rng(2305)
  for(let [i,x]of [-4.387,-3.997,-3.512,-2.873,-2.417,-1.937,.841,3.142,4.409].entries()){
   const h=R.b(4.636,4.894),r=R.b(.078,.122),c=R.pick([0xc98679,0xf3d1a5,0x984a3d,0xd58857])
   q.pole(x,.217,h,5.293-h,.008,rafters,M.METAL,.008,4,false)
   q.pole(x,.217,h-.171,.177,r*1.14,c,M.TILE,r,7,true)
   if(i===7||i===0)bush(q,x,h-.049,.216,.189,.193,0x5b6f37,R,1,0xed7d77)
  }
 }
}
function draw(f,l){
 const a=f.sub(front,center,pi/2),w=half*2,d=rear-front
 const face=a.sub(0,-depth),main=a.sub(0,-d/2)
 main.box(0,2.741,-depth/2,w,5.462,d-depth,wall,M.STUCCO,15)
 main.box(0,.24,-depth/2,w+.097,.367,d+.072-depth,darker,M.STUCCO,15)
 main.box(0,2.792,-depth/2,w+.095,.137,d+.109-depth,pale,M.PLANK,15)
 balcony(a,l)
 archedRoof(main,l,w+.657,d+.713,eave,ridge,pale,0)
 const length=18.081
 const flank=f.sub(cross+thin,center)
 flank.box(0,2.798,0,2*thin,5.596,length,wall,M.STUCCO,15)
 archedRoof(flank,l,thin*2+.717,length+.832,5.554,6.72,pale,2.622)
 for(let s of [-1,1]){
  const side=flank.sub(0,s*length/2,s===1?0:pi)
  for(let x of [-1.943,1.943])for(let y of [1.697,4.232])casing(side,l,x,y,1.839,1.444)
  const q=flank.sub(thin,s*6.775,-pi/2)
  casing(q,l,0,1.583,1.399,1.234)
  casing(q,l,0,4.329,1.604,1.276)
  porch(a.sub(s*6.993,-.302),l,3.933)
  casing(face,l,s*2.679,1.658,1.794,1.377)
  casing(face,l,s*3.683,4.086,1.423,1.367)
  const r=a.sub(s*half,-2.329,-s*pi/2)
  casing(r,l,0,4.448,1.226,.727)
  downpipe(a,l,s*4.937,eave,-.094,pale)
 }
 for(let x of [-.787,.787])face.box(x,4.037,.094,.41,1.984,.093,pale,M.PLANK,29)
 face.box(0,3.977,.107,1.119,2.178,.166,pale,M.PLANK,29)
 face.front(0,3.996,.196,.891,1.927,0x3e4339,M.WINDOW)
 const back=a.sub(0,-d,pi)
 for(let x of [-3.331,0,3.331])for(let y of x?[1.619,4.127]:[4.127])casing(back,l,x,y,1.847,1.383)
 face.box(0,1.341,.076,1.291,2.354,.174,pale,M.PLANK,29)
 face.box(0,1.318,.177,1.116,2.309,.142,door,M.PLANK,29)
 face.front(0,1.842,.249,.717,.786,0x3c4949,M.WINDOW)
 if(l){
  face.box(.426,1.096,.284,.061,.188,.089,rafters,M.METAL,31)
  face.box(-1.074,1.246,.126,.578,.498,.23,0xb79868,M.PLANK,63)
  sign(face,-1.072,1.774,.047,.431,.18,'2305',door,'Sans',540,2)
  face.box(.916,2.038,.091,.135,.235,.184,0x5b4843,M.METAL,31)
  face.front(.916,2.049,.19,.098,.149,0xffe2a4,M.GLOW)
  const pt=t=>[.459*cos(t),5.929+.453*sin(t),.069]
  for(let i=0;i<11;i++)a.pipe(pt(i*pi/11),pt((i+1)*pi/11),.034,pale,M.PLANK,.035,5,false)
  a.box(0,5.921,.056,.956,.054,.102,pale,M.PLANK)
  for(let j=0;j<6;j++){
   const w=.876*Math.sqrt(1-((j+.6)/6)**2),y=5.979+.066*j
   a.front(0,y,.047,w,.066,rafters,M.PLANK)
   a.box(0,y-.009,.072,w,.028,.072,pale,M.PLANK,29)
  }
 }
 hedgeRows(f,l)
}
function walls(f,g){
 solids(g,f,[[front+depth-.23,rear,center-half,center+half],[cross,cross+2*thin,center-9.021,center+9.021],
  [front-.075,front+.157,center-half,center-1.538],[front-.075,front+.157,center+1.538,center+half],
  [front+.312,cross,center-9.024,center-half],[front+.312,cross,center+half,center+9.024]])
 hedgeRows(f,0,g)
}
export const yale2305=site(44345,draw,walls,yard)
