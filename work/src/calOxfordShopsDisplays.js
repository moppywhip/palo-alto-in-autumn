// The four narrow shopfronts change depth with each tenancy. In
// particular the 2119 doorway sits a full metre behind the dress form.
import {M,pi,tint,rng,sin,cos} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {bush} from './garden.js'
import {room,entry,displayCase,counter,tablet,tracklights} from './display.js'
import {span} from './willowApproachCraft.js'
import {roadBike,mountain,classic} from './roadbike.js'
import {black,cocoa,cream,paint,tin,panel,baseWindow,neon} from './calOxfordShopsFront.js'
const navy=0x293349,rose=0xac4b5d,silver=0xafa89f
function cosmetics(q,l){
 if(!l)return
 room(q.sub(15.989,-.082),4.393,2.971,7.442,0x534544,0xc7c0af,black)
 const p=q.sub(14.134,-4.629,-pi/2)
 p.box(0,1.318,0,5.203,2.343,.367,black,M.METAL,29)
 for(let x of [16.975,15.286,13.987])q.box(x,2.846,-4.574,.061,.059,5.883,0xffedeb,M.GLOW)
 for(let t=0;t<5;t++){
  const a=q.sub(16.042,-2.162-t*1.104,t%2?.365:-.365)
  a.box(0,2.804,0,3.394,.049,.054,0xe7ddee,M.GLOW)
 }
 for(let [x,z,a,w]of [[17.58,-4.607,pi/2,5.482],[16.966,-.894,0,1.373],[15.288,-4.388,0,1.243]]){
  const f=q.sub(x,z,a)
  displayCase(f,0,0,w,1.013,.734,.409,l,silver)
  f.box(0,.281,0,w-.05,.252,.709,black,M.METAL,15)
  if(l===2)for(let i=.142;i<w-.039;i+=.317)for(let y of [.446,.884]){
   const h=.226+sin(i*37)*.056
   f.pole(i-w/2,0,y,h,.077,i%1<.3?0x537778:0x9a97b7,M.GLASS,.052,5)
  }
 }
 if(l===2){
  const r=rng(3271)
  for(let i=0;i<5;i++){
   const y=.433+i*.396
   p.box(0,y,.236,5.046,.045,.224,silver,M.METAL)
   for(let j=-9;j<10;j++)p.box(j*.261,y+.125,.243,.217,.232,.155,
    r.pick([0xa5504b,0xbd7c50,0xe2dec8,0xb56d7e,0x527c8a]),M.MATTE,29)
  }
 }
}
function flames(q,l){
 cosmetics(q,l)
 for(let [x,X]of [[13.759,15.062],[16.613,18.101]]){
  baseWindow(q,l,(x+X)/2,X-x,.043,.513,2.512,black,0xa58264)
  if(l){
   for(let j of [x+.074,X-.075])q.front(j,1.515,.071,.024,1.861,0xceb9ff,M.GLOW)
   for(let y of [2.452,.573])q.front((x+X)/2,y,.071,X-x-.131,.021,0xc2caf1,M.GLOW)
  }
 }
 panel(q,l,13.736,18.197,.052,2.507)
 entry(q,15.828,-1.447,1.107,2.51,black,l,'2115',false,2.253,.155)
 for(let [x,X,z,Z] of [[15.058,15.282,.059,-1.443],[16.375,16.627,-1.443,.059]]){
  const a=span(q,x,z,X,Z)
  baseWindow(a,l,0,a.len,0,.479,2.514,black,0x996949)
 }
 if(!l)return
 neon(q,l,17.366,1.758,.106,1.142,.552,'SMOKE',0xee6c9c,'#ac4782')
 neon(q,l,15.814,2.783,.101,.704,.314,'OPEN',0xcf7bd5,'#8276ad',true)
 sign(q,16.998,2.892,.115,1.093,.214,'FLAMES',0xf25074,'Narrow',760,1,true)
 sign(q,16.998,2.703,.115,.947,.087,'SMOKE SHOP',0xeaa09a,'Narrow',760,2,true)
 const stand=q.sub(18.391,1.922,pi/2+.152)
 for(let a of [0,pi]){
  const t=stand.sub(0,0,a)
  for(let s of [-1,1])t.beam([s*.287,.14,.271],[s*.287,1.264,.013],.069,.079,cream,M.MATTE)
  t.beam([0,.266,.241],[0,1.239,.023],.071,.556,cream,M.MATTE)
  if(l===2){
   const art=pic('Oxford smoke placard',108,169,g=>{
    g.fillStyle='#973544';g.fillRect(0,0,108,169)
    for(let [y,s]of [[31,'VAPE'],[72,'SMOKE'],[111,'SHOP']])textFit(g,s,54,y,97,27,'Narrow',808)
    g.fillStyle='#eed3c4';g.fillRect(13,146,82,2)
   })
   const y=(x,h,z)=>t.p(x,h,z)
   t.b.quad(y(-.243,.291,.29),y(.243,.291,.29),y(.243,1.214,.082),y(-.243,1.214,.082),cream,M.SIGN,null,art)
  }
 }
}
function dress(q,l,c){
 const r=q.sub(0,0,0,.17)
 r.pole(0,0,.025,.721,.023,tin,M.METAL)
 r.pole(0,0,.021,.044,.158,tin,M.METAL,.125,7)
 r.pole(0,0,.679,.673,.199,c,M.FABRIC,.124,9)
 r.pole(0,0,1.35,.256,.124,c,M.FABRIC,.173,9)
 r.ball(0,1.612,0,.204,c,M.FABRIC,.144,.109,8)
 r.pole(0,0,1.618,.183,.063,cream,M.MATTE,.053,8)
 for(let s of [-1,1])r.ball(.214*s,1.623,0,.066,c,M.FABRIC,.086,.077,6)
 if(l===2)r.pole(0,0,1.334,.057,.13,tint(c,.636),M.MATTE,.134,9)
}
function tailoring(q,l){
 const color=0x96372d
 panel(q,l,18.218,22.51,.031,2.55)
 q.box(18.156,1.576,-.502,.188,2.982,1.248,0xc2b298,M.STUCCO,15)
 q.box(18.405,1.481,-1.165,.447,2.753,.118,paint,M.STUCCO)
 entry(q,19.164,-1.126,1.107,2.562,tin,l,'',false,2.244,.155)
 const t=span(q,19.724,-1.139,21.587,.015)
 baseWindow(t,l,0,t.len,0,.567,2.534,black,color)
 baseWindow(q,l,22.071,.934,.028,.561,2.561,black,color)
 if(!l)return
 room(q.sub(20.383,-.099),4.203,2.961,5.154,0xdcc8a6,0xab8167,0xccbea8)
 tracklights(q,20.729,-1.756,2.852,3.133,3,l)
 dress(q.sub(22.014,-.486,.132),l,0xc07086)
 dress(q.sub(21.467,-2.814,-.407),l,0x5b8070)
 counter(q.sub(19.887,-3.105),1.922,1.053,.582,0x805032,0xba996e)
 t.front(0,1.618,.018,t.len-.131,1.632,0xd4cdbc,M.BLINDS)
 sign(t,0,2.106,.028,1.854,.293,'Designer’s Tailoring',color,'Serif',687,1,false,true)
 sign(t,0,1.894,.028,1.667,.122,'Professional Alterations',0x8b6745,'Sans',654)
 sign(t,0,1.704,.028,1.241,.174,'321-1570',color,'Sans',627,6)
 neon(q,l,19.16,2.403,-1.049,.658,.245)
 sign(q,19.163,2.047,-1.092,.54,.132,'2119',cream,'Sans',738,6)
 const r=rng(714)
 q.box(18.513,.337,-.039,.403,.373,.396,0x99533b,M.STONE,31)
 bush(q,18.515,.416,-.043,.327,1.228,0x497345,r,1)
}
function bikes(q,l){
 const base=0xaa7654
 panel(q,l,22.561,27.206,.023,2.492)
 baseWindow(q,l,23.65,2.07,.049,.51,2.519,black,base)
 entry(q,25.312,-.051,1.079,2.544,tin,l,'',false,2.187,.156)
 baseWindow(q,l,26.477,1.196,.036,.536,2.368,black,base)
 q.box(26.462,2.449,-.017,1.276,.146,.151,paint,M.PLANK)
 q.box(22.531,1.544,-.042,.162,2.927,.327,black,M.METAL,15)
 if(!l)return
 room(q.sub(24.889,-.083),4.529,2.942,7.132,0x9a6e4d,0x807165,0xcebdac)
 tracklights(q,24.813,-2.316,2.821,3.848,4,l)
 tracklights(q,24.813,-5.394,2.821,3.848,4,l)
 counter(q.sub(24.287,-5.911),2.82,1.071,.713,0x804e2e,0xac9677)
 const tires=q.sub(22.722,-3.604,-pi/2)
 tires.front(0,1.563,.014,6.863,2.723,0x916244,M.PLANK)
 tires.box(0,2.229,.149,5.634,.047,.048,tin,M.METAL)
 if(l===2){
  for(let j=-3;j<4;j++){
   const t=tires.sub(j*.775,.183)
   t.box(0,2.151,-.051,.043,.189,.115,tin,M.METAL)
   for(let k=0;k<12;k++){
    const p=n=>[.329*cos(n*pi/6),1.768+.329*sin(n*pi/6),0]
    t.pipe(p(k),p(k+1),.037,black,M.MATTE,.036,5,false)
   }
  }
  for(let [x,z,a,c]of [[26.385,-2.784,1.424,0xb66543],[25.758,-3.466,1.573,0x236f79],[26.002,-5.656,1.102,0xa09888]])
   roadBike(q.sub(x,z,a,.156),1,mountain,2,c)
 }
 roadBike(q.sub(23.891,-.922,.24,.161),1,classic,2,0x32a8aa)
 for(let [y,t,w,h] of [[2.191,'E-BIKES',1.863,.324],[1.817,'SALES',1.34,.238],[1.58,'&',.39,.219],[1.353,'REPAIR',1.22,.235]])
  sign(q,23.572,y,.073,w,h,t,cream,'Sans',811,4)
 for(let x of [23.126,26.47])sign(q,x,.769,.075,1.005,.339,'OPEN',x<24?0xc9beff:0xffb3c2,'Narrow',671,5,true)
 neon(q,l,25.293,2.374,.031,.87,.32)
 q.front(24.359,1.706,.091,.552,.665,0xc86a42)
 sign(q,24.359,1.743,.099,.527,.088,'BIKE SALES',cream,'Narrow',711)
}
function repair(q,l){
 const sand=0xc5ae8a,beige=0xdfc6a4
 for(let [u,U] of [[27.108,27.494],[28.578,28.971],[30.858,31.676]]){
  q.box((u+U)/2,1.559,-.151,U-u,3.099,.489,sand,M.STUCCO,15)
  q.box((u+U)/2,.3,.062,U-u,.541,.151,beige,M.BRICK,29)
 }
 q.box(29.448,2.901,-.106,4.321,.439,.413,sand,M.STUCCO,15)
 entry(q,28.036,-.127,1.027,2.681,cream,l,'',false,2.248,.155)
 baseWindow(q,l,29.923,1.891,-.114,.556,2.684,navy,beige)
 if(!l)return
 room(q.sub(29.347,-.147),4.282,2.812,5.558,0x706353,0x756c65,0xc5b9a2)
 tracklights(q,29.359,-2.731,2.697,2.585,4,l,black)
 counter(q.sub(28.95,-2.721),2.769,1.05,.711,navy,0x99836b)
 tablet(q,29.142,-2.652,1.069,l)
 const m=q.sub(29.923,-.023)
 for(let x of [-.862,.862])m.front(x,1.619,0,.014,1.954,0x787fe8,M.GLOW)
 for(let y of [.65,2.584])m.front(0,y,0,1.738,.014,0x787fe8,M.GLOW)
 text(m)
 for(let [x,y,label,bg]of [[-.461,.986,'5G',0x395e89],[.459,1.121,'Wi-Fi',0x388ba1]]){
  m.front(x,y,-.033,.684,.679,cream,M.METAL)
  m.front(x,y,-.021,.638,.641,bg)
  sign(m,x,y+.152,-.009,.524,.106,'UNLIMITED',cream,'Narrow',691)
  sign(m,x,y-.042,-.009,.581,.203,label,cream,'Sans',726)
 }
 q.front(28.036,.701,-.026,.768,.744,0x376e96)
 for(let [s,y]of [['CELL PHONE',.964],['REPAIR',.827],['ANY MAKE',.537],['OR MODEL',.428]])
  sign(q,28.031,y,-.017,.712,.121,s,cream,'Narrow',782)
 sign(q,28.012,1.719,-.047,.826,.146,'Fast Repair',0xa1c283,'Sans',711)
 q.box(28.042,1.343,-.103,.284,.368,.026,cream,M.MATTE)
 function text(t){
  sign(t,0,2.487,.004,.582,.157,'2127',cream,'Narrow',792,4)
  sign(t,-.358,2.193,.002,.604,.266,'Fast',0xbba764,'Serif',566)
  sign(t,.366,2.191,.002,.787,.261,'Repair',0x678dde,'Narrow',653)
  sign(t,0,1.779,.002,1.126,.253,'WE FIX',0xc53144,'Narrow',661)
 }
}
export function businesses(q,l){
 flames(q,l)
 tailoring(q,l)
 bikes(q,l)
 repair(q,l)
}
