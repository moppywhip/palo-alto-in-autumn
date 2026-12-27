// A single surveyed roof outline spans the old gym, the 1902 house and
// the Acme Glass shop. Model their three different street setbacks separately.
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'
import {glazing,entry,tracklights,room} from './display.js'
const snow=0xeee9dc,charcoal=0x293432
const east=(b,x,z)=>new Frame(b,x,z,pi/2)
function remnant(f,l){
 // Tall double-stroke channel lettering photographed on the frontage at 611.
 const paths=[
  [[0,0],[0,.844],[.061,.974],[.14,1],[.252,.993],[.328,.943],[.363,.8],[.348,.631],[.272,.54],[0,.54],[.226,.54],[.374,0]],
  [[0,1],[0,.16],[.032,.062],[.115,.008],[.24,0],[.318,.05],[.36,.163],[.36,1]],
  [[0,0],[0,1],[.227,.566],[.439,1],[.439,0]],
  [[.008,0],[0,.964],[.074,1],[.245,.989],[.339,.938],[.365,.813],[.358,.64],[.253,.549],[0,.538],[.226,.544],[.321,.487],[.378,.349],[.347,.176],[.291,.061],[.14,.012],[.008,0]],
  [[0,1],[0,.125],[.053,.04],[.158,.007],[.314,.017]],
  [[.341,.006],[.039,.007],[0,.087],[0,.557],[.314,.561],[0,.557],[0,.923],[.055,.996],[.342,1]]
 ]
 for(let i=0;i<6;i++){
  let v=f.sub((i-2.5)*.497-.193,.186)
  for(let j=1;j<paths[i].length;j++){
   let [x0,y0]=paths[i][j-1],[x1,y1]=paths[i][j]
   v.beam([x0,y0*1.343,0],[x1,y1*1.343,0],.097,.124,0x8e302f,M.METAL)
   if(l===2)v.beam([x0,y0*1.343,.066],[x1,y1*1.343,.066],.036,.025,0xf88c73,M.METAL)
  }
 }
}
function formerGym(b,l){
 const f=east(b,9.032,187.435),wood=0xa17856,c=0xc3c3b8,w=19.922
 // A narrow clerestory over a deep steel frame, with a raised skylight.
 f.box(0,3.674,-15.714,w,7.332,17.557,c,M.STUCCO)
 f.box(0,8.019,-12.771,3.029,1.693,23.348,0x9e9e95,M.METAL)
 f.box(0,8.881,-12.799,3.329,.118,23.448,0xa8ada6,M.METAL)
 for(let s of [-1,1])f.box(s*9.336,3.677,-3.55,1.241,7.321,7.18,c,M.STUCCO)
 f.box(0,6.419,-3.381,w,1.942,7.072,c,M.STUCCO)
 f.box(0,6.352,.172,w-.543,1.473,.093,0x9b9d93,M.STUCCO)
 for(let x of [-5.379,0,5.379])f.box(x,6.346,.208,x?5.123:5.355,1.374,.137,c,M.STUCCO)
 course(f,0,7.02,.188,w,snow,[[0,.045,.093],[.069,.092,.124],[.189,.141,.198,.821],[.377,.185,.254],[.489,.053,.286]])
 for(let s of [-1,1]){
  let x=s*9.316
  f.box(x,3.655,.101,1.043,6.792,.349,c,M.STUCCO)
  f.box(x,.241,.171,1.162,.243,.314,0xa98468,M.BRICK)
  for(let d of [-1,1])f.front(x+d*.24,6.216,.29,.223,.737,0xaaa99f,M.STONE)
  f.front(x,5.238,.284,.296,.268,0x806450,M.STONE)
  f.front(x,4.877,.284,.185,.278,0xaaa99f,M.STONE)
 }
 const ink=0x3d4749,cream=0xefe8d4
 room(f,17.534,5.548,6.875,0xbfbaad,0xaba08b,0x5b5b53,.161,.079)
 f.box(0,3.46,-.168,17.638,.207,.475,ink,M.METAL)
 f.box(0,3.545,.071,17.647,.074,.113,snow,M.METAL)
 f.box(0,3.213,-1.969,17.465,.201,3.698,0x918576,M.STUCCO)
 for(let i=0;i<3;i++){
  let x=(i-1)*5.813
  if(l){
   glazing(f,x,5.813,3.553,5.449,9,snow,l,-.043,0,.065,.469)
   tracklights(f,x,-2.877,3.085,5.36,4,l,snow)
   f.box(x,4.452,-6.789,5.709,1.913,.182,0x384348,M.METAL)
  }else pane(f,x,5.812,3.553,5.449,9,snow,23,l,0,0,.065)
 }
 for(let j of [-1,1])f.box(2.904*j,1.78,-.535,.153,3.112,.704,ink,M.METAL)
 for(let [start,end,num] of [[-8.683,-1.414,'611'],[-1.294,5.556,'619']]){
  let x=(start+end)*.5
  for(let [a,k] of [[start,x-.589],[x+.589,end]]){
   let s=(a+k)*.5
   f.box(s,.282,-.885,k-a,.445,.419,wood,M.BRICK)
   if(l)glazing(f,s,k-a,.49,3.257,2,ink,l,-.803,2.629,.034,.399)
   else pane(f,s,k-a,.49,3.257,2,ink,23,l,-.803)
  }
  entry(f,x,-.917,1.178,3.233,snow,l,num,false,2.503)
  if(l){
   f.front(x,1.676,-.884,.222,.294,snow,M.MATTE)
   f.front(x,1.727,-.876,.185,.044,0xb85b4d,M.MATTE)
   for(let k=0;k<4;k++)f.front(x,1.657-k*.022,-.872,.166,.007,0x77716b)
  }
 }
 f.box(-1.348,1.789,-.83,.122,3.12,.152,ink,M.METAL)
 // The former tenant’s unlit sign hangs above a vacant floor.
 remnant(f.sub(0,.164,0,5.619),l)
 const q=f.sub(7.154,-.842)
 q.box(0,1.756,-.367,3.213,3.08,.265,ink,M.METAL)
 if(l)for(let i=0;i<18;i++)q.box(i*.162-1.399,1.712,-.208,.089,2.911,.109,tint(ink,i%3?.883:1.07),M.PLANK)
 for(let i=-1;i<=1;i++)q.pole(i*.843,.31,.16,.737,.114,0xc6c8c4,M.STONE,.122,9)
 f.box(0,.089,-.664,17.766,.153,1.781,0xc7bca2,M.CONCRETE)
}
const salt=0xf5eee1,ash=0xa7b2b1,storm=0x566064,slate=0x474b50,putty=0xd7d0c3
function sash(f,x,w,b,t,l,fan=false){
 let h=t-b,y=(b+t)/2
 f.box(x,y,.044,w+.157,h+.168,.142,putty,M.PLANK)
 f.box(x,y,.098,w+.046,h+.071,.081,slate,M.PLANK)
 pane(f,x,w-.04,b,t,1,salt,23,l,.151,b+h*.52,.043,0x737e82)
 f.box(x,b-.068,.111,w+.21,.071,.228,salt,M.PLANK)
 if(l){
  const n=fan?5:3
  for(let i=1;i<n;i++)f.box(x+(i/n-.5)*(w-.039),b+.763*h,.189,.023,.471*h,.044,salt,M.PLANK)
  if(fan){
   f.disk(x,t,.139,w*.565,w*.582,salt,M.PLANK,24)
   f.disk(x,t,.161,w*.47,w*.47,0x76868a,M.GLASS,24)
   // Lower half is masked by the sash below the radial fanlight.
   f.front(x,t-w*.249,.172,w*.962,w*.502,0x909b99,M.GLASS)
   for(let j=0;j<9;j++){
    let a=j*pi/8
    f.beam([x,t,.2],[x+.515*w*cos(a),t+.515*w*sin(a),.2],.032,.027,salt,M.PLANK)
   }
   f.box(x,t,.198,w+.074,.058,.087,salt,M.PLANK)
  }
 }
}
function gable(f,width,base,h,d,l,dormer=false){
 const a=width/2
 const peak=base+h
 f.b.tri(f.p(-a,base,0),f.p(a,base,0),f.p(0,peak,0),ash,M.CLAP)
 f.box(0,base-.462,-d/2,width,.934,d,ash,M.CLAP)
 for(let s of [-1,1]){
  let r=f.p(s*(a+.283),base-.229,.376),b=f.p(0,peak+.102,.376)
  const R=f.p(s*(a+.283),base-.229,-d),B=f.p(0,peak+.102,-d)
  if(s<0)f.b.quad(r,b,B,R,slate,M.ROOF)
  else f.b.quad(b,r,R,B,slate,M.ROOF)
  f.beam([s*(a+.298),base-.256,.389],[0,peak+.113,.385],.183,.105,snow,M.PLANK)
  f.beam([s*(a+.346),base-.2,.433],[0,peak+.19,.426],.053,.062,slate,M.PLANK)
  if(l)f.box(s*(a-.038),base-.298,.253,.212,.303,.356,putty,M.PLANK)
 }
 if(!dormer){
  f.box(0,base+.71,.028,.596,1.326,.116,salt,M.PLANK)
  f.box(0,base+.718,.089,.448,1.249,.024,storm,M.PLANK)
  if(l)for(let j=0;j<13;j++)f.box(0,base+.173+j*.093,.114,.46,.035,.052,0x778283,M.PLANK)
 }else for(let d of [-1,1])sash(f,d*.409,.617,base-.652,base+.104,l)
}
function balusters(f,a,b,h,rail=putty){
 let length=hypot(a[0]-b[0],a[2]-b[2]),n=ceil(length/.148)
 for(let i=0;i<=n;i++){
  const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n,z=a[2]+(b[2]-a[2])*i/n,w=i===0||i===n?.106:.035
  f.box(x,y+h/2,z,w,h,w,rail,M.PLANK,29)
 }
 f.beam([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.082,.102,snow,M.PLANK)
}
function stair(f,l){
 const top=1.322
 f.box(0,top*.5,.692,2.035,top,1.532,0x9ba29d,M.CLAP)
 for(let j=0;j<7;j++){
  const z=1.565+j*.294,y=1.324-j*.173
  f.box(0,y*.5,z,2.018,y,.317,0xc9c7b9,M.PLANK)
  f.box(0,y,z,2.073,.037,.339,storm,M.PLANK)
 }
 for(let s of [-1,1]){
  let x=s*.978
  if(l){
   balusters(f,[x,top,.229],[x,top,1.583],.812)
   balusters(f,[x,top,1.58],[x,.234,3.596],.812)
  }
  f.box(x,.655,3.612,.177,1.019,.181,putty,M.PLANK)
  f.box(x,1.198,3.612,.232,.056,.232,salt,M.PLANK)
  f.box(x,1.277,3.612,.194,.103,.193,snow,M.PLANK)
 }
}
function victorian(b,l){
 const f=east(b,14.307,205.025)
 // The unusual central dormer and the paired gables are visible over the gym wall.
 f.box(0,3.793,-9.197,15.157,7.573,18.344,ash,M.CLAP)
 f.box(0,7.619,-9.103,15.668,.244,19.147,salt,M.PLANK)
 f.box(0,7.772,-9.172,15.884,.112,19.254,slate,M.ROOF)
 for(let s of [-1,1]){
  let rim=s<0?.61:-18.717
  let v=f.sub(0,rim,s<0?0:pi)
  v.b.quad(v.p(-8,7.8,0),v.p(8,7.8,0),v.p(5.106,10.198,-5.103),v.p(-5.106,10.198,-5.103),0x666a67,M.SHAKE)
 }
 for(let s of [-1,1]){
  let v=f.sub(s*7.99,-9.057,-s*pi/2)
  v.b.quad(v.p(-9.654,7.8,0),v.p(9.654,7.8,0),v.p(4.551,10.198,-2.903),v.p(-4.551,10.198,-2.903),0x626564,M.SHAKE)
  for(let j=0;j<5;j++)for(let y of [1.693,4.861])sash(v.sub(0,-.401),-6.943+3.396*j,1.05,y,y+1.647,l)
 }
 f.flat(0,10.193,-9.047,10.218,9.19,slate,M.SHAKE)
 gable(f.sub(0,-.567),2.517,8.821,1.188,5.118,l,true)
 for(let side of [-1,1]){
  const u=side*3.453,depth=side<0?1.081:1.377
  let q=f.sub(u,depth)
  q.box(0,3.767,-depth*.5,4.536,7.519,depth+.126,ash,M.CLAP)
  q.box(0,.644,.046,4.529,1.267,.226,0x879294,M.CLAP)
  q.box(0,1.339,.129,4.693,.148,.213,salt,M.PLANK)
  q.box(0,4.061,.077,4.748,.196,.386,snow,M.PLANK)
  q.box(0,7.666,.059,4.841,.205,.447,salt,M.PLANK)
  if(l)for(let i=-2;i<=2;i++){
   q.box(i*.976,3.882,.237,.078,.247,.094,putty,M.PLANK)
   q.box(i*.976,7.491,.231,.076,.253,.091,tint(putty,.827),M.PLANK)
  }
  gable(q.sub(0,.079),4.567,7.74,1.923,6.401,l)
  // Bay windows at the raised first floor. Narrow return lights flank a wide central sash.
  let v=q.sub(0,.394)
  v.box(0,2.721,-.139,2.413,2.625,.356,putty,M.CLAP)
  for(let s of [-1,1]){
   let corner=v.sub(s*1.605,-.118,s*.389)
   corner.box(0,2.721,-.063,.928,2.602,.194,putty,M.CLAP)
   sash(corner,0,.634,1.76,3.596,l)
   sash(q.sub(0,.102),s*1.129,.781,4.604,6.408,l)
  }
  sash(v,0,1.6,1.78,3.631,l)
  sash(q.sub(0,.102),0,1.069,4.573,6.408,l,true)
  q.box(0,4.214,.174,3.251,.076,.166,snow,M.PLANK)
  q.disk(0,4.205,.257,.116,.116,putty,M.STONE)
  // Recessed end porches are visible only through a pair of arches.
  const wing=f.sub(6.637*side,.267)
  wing.box(0,4.122,-.047,1.867,7.271,.228,ash,M.CLAP)
  for(let y of [1.287,4.482]){
   wing.arch(0,y,.082,1.339,2.363,0x3c4748,M.GLASS)
   archBand(wing,0,y+1.693,.128,1.34,.668,.102,putty,M.PLANK,l,16)
   for(let s of [-1,1])wing.box(s*.709,y+.883,.123,.086,1.787,.107,putty,M.PLANK)
   if(l)balusters(wing,[-.729,y,.263],[.731,y,.263],.906)
  }
  for(let d of [-1,1])wing.beam([d*.779,7.129,.166],[d*.416,7.608,.513],.134,.122,salt,M.PLANK)
 }
 f.box(0,2.685,.026,2.211,2.732,.219,charcoal,M.PLANK)
 for(let s of [-1,1]){
  let q=f.sub(s*.514,.132)
  sash(q,0,.812,5.123,6.671,l)
  q.box(0,2.595,.026,.912,2.405,.094,storm,M.PLANK)
  q.front(0,2.938,.084,.689,1.126,0x475863,M.GLASS)
  q.box(0,1.951,.077,.696,.566,.038,putty,M.PLANK)
  q.ball(-s*.353,2.384,.157,.037,gold,M.CHROME)
 }
 f.box(0,4.058,.432,2.47,.213,1.543,salt,M.PLANK)
 f.box(0,6.835,.368,2.448,.159,1.187,putty,M.PLANK)
 sign(f,0,3.753,.177,.631,.154,'625',salt,'Narrow',640,19)
 stair(f,l)
 // Public frontage precedes a low white fence, drought-tolerant planting and a small gate.
 f.flat(0,.149,2.619,15.244,5.196,0xc4baa5,M.CONCRETE)
 const R=rng(625)
 for(let side of [-1,1]){
  let u=side*4.629
  let q=f.sub(u,4.706)
  q.box(0,.546,0,5.704,.121,.078,salt,M.PLANK)
  q.box(0,.215,0,5.706,.077,.077,salt,M.PLANK)
  for(let i=-3;i<=3;i++)q.box(i*.923,.516,0,.111,.724,.12,salt,M.PLANK)
  if(l){
   for(let i=-17;i<=17;i++)q.box(i*.162,.464,.056,.063,.627,.047,snow,M.PLANK,29)
   bed(f,u,.163,3.383,5.289,2.004,l,R)
   for(let j=-2;j<=2;j++)tuft(f,u+j*.86,.176,4.163,.831,.546,0xa1a373,R)
   pots(f,side*1.272,3.763,R,l,1.053,0xf1d792)
  }
 }
}


function acmeWord(){
 // Pump-like lettering of the original glass shop sign. Coordinates are
 // shared by each repeated letter so the narrow curved corners line up.
 return pic('west-acme-glass',386,55,(p,w,h)=>{
  const glyphs={
   A:[[1,41,1,13,2,8,5,5,9,4,13,5,16,9,17,13,17,41],[1,25,17,25]],
   C:[[17,4,10,4,5,5,2,9,1,13,1,32,3,37,7,40,16,40]],
   M:[[1,41,1,10,3,6,6,4,11,6,12,10,12,41],[12,10,14,6,17,4,22,6,23,10,23,41]],
   E:[[17,4,8,4,4,5,2,8,1,14,1,32,4,38,9,40,17,40],[2,22,16,22]],
   G:[[17,4,10,4,4,6,1,12,1,32,3,38,9,40,17,40,17,23,11,23]],
   L:[[1,4,1,32,2,37,6,40,15,40]],
   S:[[17,4,9,4,4,5,1,9,1,14,5,19,14,25,17,29,17,34,13,39,9,40,1,40]],
   O:[[9,4,5,5,2,8,1,13,1,31,3,37,6,40,11,40,15,38,17,33,17,12,15,7,12,5,9,4]]
  }
  for(let layer of [0,1,2]){
   p.lineJoin='round'
   p.lineCap='round'
   p.lineWidth=[6.9,5.5,2.8][layer]
   p.strokeStyle=['#2b2721','#562121','#77201f'][layer]
   let x=11
   for(let c of 'ACME GLASS CO'){
    if(c===' '){x+=17;continue}
    for(let stroke of glyphs[c]){
     p.beginPath()
     p.moveTo(x+stroke[0],stroke[1]+6)
     for(let i=2;i<stroke.length;i+=2)p.lineTo(x+stroke[i],stroke[i+1]+6)
     p.stroke()
    }
    x+=c==='M'?36:29
   }
  }
 })
}
function acme(b,l){
 const f=east(b,9.325,217.134)
 const w=9.076,claret=0x9f2925,vit=0xede4bb,trim=0xa5a69e
 f.box(0,3.07,-14.201,w,6.14,19.902,0x9d978e,M.STUCCO)
 for(let d of [-1,1]){
  f.box(d*4.326,3.081,-2.103,.441,6.162,4.289,vit,M.STUCCO)
  let side=f.sub(d*4.545,-12.029,-d*pi/2)
  // Vine branches trace across the otherwise blank side wall toward the alley.
  if(l)for(let i=0;i<8;i++){
   let vine=side.sub(d*(6+i*.794),.019)
   for(let j=0;j<7;j++){
    let x=.27*sin(j+.709*i),X=.27*sin(j+1+.709*i)
    vine.beam([x,.13+j*.837,.012],[X,.967+j*.837,.012],.03,.028,0x5a5441,M.BARK)
    if(l===2)vine.beam([x,.13+j*.837,.013],[x-.447,.846+j*.837,.016],.015,.018,0x554d40,M.BARK)
   }
  }
 }
 f.box(0,4.828,-2.128,w,2.708,4.441,vit,M.METAL)
 f.box(0,6.177,-2.032,w+.067,.079,4.568,0x755047,M.METAL)
 // Vitrolite, about twenty inches to a side. Return the red border down to the sidewalk.
 const size=w/18
 for(let j=0;j<=11;j++)for(let i=0;i<18;i++){
  const d=min(i,17-i),red=!d||j===0||j===6||j===11&&d<4||j===10&&d<3
  if(j>0&&j<6&&d)continue
  if(j===0&&i>7&&i<10)continue
  let z=.113+(j===6?.017:0)
  f.front((i-8.5)*size,(j+.5)*size+.124,z,l?size-.007:size,l?size-.006:size,tint(red?claret:vit,l&&i%6===j%4?.956:1),M.METAL)
 }
 for(let d of [-1,1]){
  let q=f.sub(d*3.414,.124)
  let a=q.p(-.318,4.499,.007),b=q.p(0,4.187,.007),c=q.p(.318,4.499,.007),u=q.p(0,4.811,.007)
  q.b.quad(a,b,c,u,claret,M.METAL)
 }
 f.box(0,4.144,.302,5.963,.231,.376,trim,M.CHROME)
 for(let i=0;i<3;i++)f.box(0,4.084+i*.064,.49,5.973,.026,.043,snow,M.CHROME)
 sign(f,0,4.579,.408,5.734,.811,acmeWord())
 const store=f.sub(0,-.07)
 room(store,8.442,3.563,4.232,0x8e9894,0x78695c,salt)
 for(let s of [-1,1]){
  let x=2.277*s
  f.box(x,.835,-.052,3.562,.515,.326,snow,M.METAL)
  if(l){
   glazing(f,x,3.541,1.071,3.164,s<0?1:2,trim,l,.012,0,.038,.351)
   if(s<0){
    for(let t of [-1,1])f.beam([x+t*1.611,.977,-.201],[x+t*.316,3.312,-.201],.166,.164,0xd5d4c9,M.METAL)
    f.box(x-.217,1.403,-1.025,1.843,1.873,.822,snow,M.METAL)
    f.box(x-.306,1.507,-.61,.015,1.665,.013,trim,M.METAL)
   }else{
    for(let k=0;k<37;k++)f.box(x-.877,1.053+k*.053,-.131,1.69,.039,.061,0xaaa9a1,M.METAL)
    f.box(3.134,1.142,-.741,1.729,.973,.594,putty,M.STONE)
   }
  }else pane(f,x,3.532,1.063,3.161,1,trim,23,l,.026)
 }
 const v=reveal(f,0,1.079,.166,3.185,.546,trim,M.METAL,.107)
 door(v,0,-.049,1.007,3.16,trim,l,'',false,23)
 sign(v,0,2.696,.074,.544,.158,'635',snow,'Sans',553,6)
}
export function eastTrio(b,r,l){
 formerGym(b,l)
 victorian(b,l)
 acme(b,l)
}
export function houseWalls(g){
 const f=east(null,14.307,205.025)
 g.rect(f,0,1.805,2.066,3.698)
 for(let s of [-1,1]){
  g.rect(f,s*4.629,4.706,5.721,.131)
  g.post(f,s*1.272,3.763,.336)
 }
}

