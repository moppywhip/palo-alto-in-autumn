import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// Individual Alma frontage elements. The rear service-lane elevations are
// intentionally plainer than the two ends of the Homer Avenue block.
const fawn=0xccbfa9,honey=0xdfb866,sea=0x829e9d,shellGray=0xaaa89f,buff=0xc8ac8f
const white=0xe9e6db,gray=0x777876,steel=0x919899,ecru=0xe0dcca,beam=0x77796d
function infill(q,w,floors,c,l,tall=false){
 if(w<1.625)return
 const n=max(1,round(w/3.972)),u=w/n
 for(let j=0;j<n;j++){
  let x=u*((j+.5)-n*.5),W=min(2.133,u-.817)
  if(W<.743)continue
  for(let k=0;k<floors;k++){
   let y=4.193+k*3.111+(tall?.217:0)
   pane(q,x,W,y,y+1.841,2,c,23,l,.019,y+1.36,.049)
   if(l)q.box(x,y-.038,.124,W+.21,.123,.257,0xb5aa9c,M.STONE)
  }
 }
}
function longFin(p,t,l){
 p.box(0,t/2,.075,.432,t,.676,honey,M.STUCCO)
 if(l){
  p.box(0,t+.023,.065,.508,.073,.748,0xe4ce9e,M.STONE)
  p.box(0,.242,.034,.472,.344,.751,fawn,M.STONE)
 }
}
function placeEntry(q,w,l){
 // The entrance bay has a warm yellow screen with full-height fins,
 // standing in front of the concrete slabs and interrupted glass sunshades.
 const u=w/5
 grating(q,0,w,.252,3.644,8,steel,23,l,-.143,3,.06,0xa2ada8)
 door(q,-3.667,.067,1.791,3.048,steel,l,'',true)
 q.box(0,3.53,.186,w+.251,.308,.821,0x868781,M.CONCRETE)
 q.box(0,.616,.018,w,.967,.211,0x8c9291,M.STUCCO)
 if(l)sign(q,-3.746,3.291,.275,2.389,.283,'ALMA PLACE',white,'Georgia',615,1)
 for(let j=0;j<5;j++){
  const v=q.sub(u*(j-2),0)
  for(let k=0;k<3;k++){
   let y=3.667+k*3.151
   grating(v,0,u-.016,y,y+2.967,1,silver,23,l,.013,3,.064,0xb3bfbd)
   v.front(0,y+.468,.133,u-.112,.779,sea,M.GLASS)
   v.box(0,y+.019,.157,u+.089,.233,.699,0x94948c,M.CONCRETE)
   if(k===2)v.box(0,y+2.969,.169,u+.104,.146,.883,0x929489,M.CONCRETE)
  }
  longFin(v.sub(-u/2,.186),j===1||j===3?14.703:13.654,l)
 }
 longFin(q.sub(w/2,.176),14.608,l)
 q.front(0,13.718,-.183,w+.132,1.339,0xcfc3aa,M.STUCCO)
}
function place(b,r,l){
 let h=14.408,R=rng(753)
 b.poly([r[4]],h-.098,0x817267,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  let color=i===4||i===16||i===20?0xc8a380:i===10||i===12?honey:i===0?0xb4c4c7:fawn
  if(i===10)placeEntry(q,w,l)
  else{
   q.front(0,h/2,-.013,w+.053,h,color,M.STUCCO)
   if(i===0||i===4||i===16||i===20){
    let W=w-.603
    q.box(0,8.742,.176,w,10.714,.358,i===0?0xb7c6cb:i===20?0xc5bca9:0xceada6,M.STUCCO)
    q.box(0,3.598,.216,w+.187,.279,.596,0x9f9388,M.CONCRETE)
    grating(q,0,W,.864,3.378,round(w/1.082),gray,23,l,.055,3,.078)
    q.front(0,1.481,.173,W-.081,.824,sea,M.GLASS)
    if(l)q.box(0,2.401,.168,W-.188,.059,.171,steel,M.METAL)
    infill(q.sub(0,.387),w,3,white,l)
    for(let k=0;k<=round(w/3.972);k++){
     let x=w*(k/round(w/3.972)-.5)
     q.box(x,8.986,.444,.206,10.21,.203,0xb5a599,M.STUCCO)
    }
   }else if(i===8){
    grating(q,0,w-.27,.158,3.233,4,silver,23,l,.092,3)
    door(q,-.097,.185,2.347,2.841,steel,l,'',true)
    q.box(0,3.341,1.264,w-.161,.231,2.682,0x91928a,M.CONCRETE)
    if(l)sign(q,0,3.344,2.618,2.631,.227,'ALMA PLACE',white,'Serif',650,2)
    infill(q,w,3,white,l)
   }else if(i===22){
    // Service side. The setback lets a row of entrance lights turn the lane.
    infill(q,w,3,white,l)
    for(let j=0;j<8;j++){
     const v=q.sub((j-3.5)*5.914,0)
     if(j===3||j===6)door(v,0,.086,1.229,2.618,gray,l)
     else grating(v,0,4.222,1.332,2.923,4,gray,23,l,.031,2)
     if(l)v.box(0,3.245,.252,4.737,.165,.676,beam,M.CONCRETE)
    }
   }else if(i===21){
    for(let j=-1;j<=1;j++){
     const v=q.sub(j*8.721,0)
     v.box(0,8.758,.246,5.941,10.719,.562,j?0xd6b28e:0xcfc9b3,M.STUCCO)
     infill(v.sub(0,.557),5.734,3,white,l)
    }
   }else if(i===7||i===9||i===12){
    infill(q,w,3,silver,l)
    if(i===12)grating(q,0,w-.171,.949,3.355,3,steel,23,l,.037,3)
   }
  }
  cap(q,w,h,0x9c968a,M.METAL,.142)
 })
 let patio=new Frame(b,-159.705,347.457,pi/2)
 patio.flat(0,.116,0,5.483,6.216,0xc2b19e,M.STONE)
 if(l){
  for(let d of [-1,1]){
   patio.box(2.137*d,.382,0,.665,.629,4.574,0xaaa397,M.CONCRETE)
   for(let j=-2;j<=2;j++)bush(patio,2.137*d,.679,j*.826,.428,R.b(.651,1.181),0x486342,R,l)
   patio.pipe([1.718*d,1.019,-1.894],[1.718*d,1.019,1.713],.038,steel,M.METAL)
   for(let j of [-1,1])patio.pole(1.718*d,1.787*j,.146,.871,.032,steel,M.METAL)
  }
 }
}


function eastArcade(v,l){
 // A tapered street pier stands outside a smaller arch in the glass entry.
 const p=v.sub(0,-.628)
 grating(p,0,8.346,.165,4.163,6,steel,23,l,-.034,3)
 door(p,-1.026,.094,1.596,3.141,0xce4331,l)
 let left=-4.289,right=4.119,base=.164,top=4.35
 const R=3.364,Y=.638
 for(let d of [-1,1]){
  let a=min(d*R,d<0?left:right),b=max(d*R,d<0?left:right)
  p.box((a+b)/2,(top+base)/2,-.021,b-a,top-base,.61,0xb9b19e,M.STUCCO)
 }
 for(let k=0;k<18;k++){
  let a=k*pi/18,z=(k+1)*pi/18,X=R*cos(a),x=R*cos(z)
  p.b.quad(p.p(x,Y+R*sin(z),.334),p.p(X,Y+R*sin(a),.334),p.p(X,top,.334),p.p(x,top,.334),0xbfb9a7,M.STUCCO)
 }
 p.ring(0,Y,.364,R,R,.122,0x948776,M.STONE,22)
 const pillar=v.sub(3.304,.056)
 pillar.beam([0,.068,0],[1.644,4.682,0],.897,.771,0x968d7d,M.STUCCO)
 v.box(-1.017,4.579,.119,7.099,.527,2.366,0x90422a,M.STUCCO)
 if(l)sign(v,-1.069,4.186,1.263,4.38,.311,'801 ALMA',white,'Sans',615,11)
}
function hBay(q,w,h,l){
 const rust=0xb14e32,base=0xb9b5a8,black=0x423b37
 q.box(0,9.22,-.213,w+.11,9.071,.448,rust,M.STUCCO)
 q.box(0,13.787,.112,w+.176,.235,.629,0xac9e8c,M.STONE)
 q.box(-4.672,2.246,-.216,18.984,4.543,.539,0xaea394,M.STONE)
 q.box(-4.616,4.657,-.024,19.018,.269,.447,0x7a7063,M.STONE)
 q.box(13.618,6.915,.13,.267,13.773,.891,base,M.STUCCO)
 let portal=q.sub(9.131,0)
 eastArcade(portal,l)
 for(let i=0;i<4;i++){
  let v=q.sub(-11.139+i*6.194,.056),wide=i===3,win=wide?4.789:3.994
  if(wide)v.box(0,9.145,.023,5.931,9.281,.178,black,M.STUCCO)
  for(let j=0;j<3;j++){
   let y=5.219+j*2.811
   v.box(0,y+.957,.134,win+.149,2.131,.216,0x392e2a,M.METAL)
   pane(v,0,win,y,y+1.905,3,0x2f3232,23,l,.278,y+.531,.088,white)
   if(l)v.front(0,y+.241,.388,win-.123,.432,0xc4c8c2,M.GLASS)
  }
  if(l&&i<3){
   for(let j=-1;j<=1;j++)v.box(j*1.709,1.842,.081,.026,3.492,.038,0x938f84,M.STONE)
   v.box(0,3.843,.038,6.366,.896,.113,0x6f7370,M.METAL)
   for(let k=-12;k<=12;k++)v.box(.242*k,3.872,.202,.025,.848,.114,silver,M.METAL)
   v.box(0,3.336,.169,6.377,.13,.245,steel,M.STONE)
  }
 }
 const extra=q.sub(9.993,.066)
 for(let k=0;k<3;k++)lightPair(extra,5.067+k*2.844,2.411,l)
 if(l){
  sign(q,-1.073,2.758,.203,4.343,.341,'801 ALMA',white,'Sans',616,9)
  for(let j=0;j<6;j++)q.front(-4.271,.62+j*.397,.129,18.372,.024,0x898276,M.STUCCO)
 }
 const plant=q.sub(-4.176,.637)
 plant.box(0,.422,0,17.512,.617,1.017,0xaeaba2,M.STONE)
 plant.box(0,.753,0,17.311,.046,.923,0x514637,M.SOIL)
 const R=rng(801)
 for(let j=0;j<17;j++)bush(plant,j-8,.807,0,.57,R.b(.427,1.057),R.pick([0x646a38,0x397047,0x675e32]),R,l)
}
function lightPair(v,y,w,l){
 v.box(0,y+.941,.009,w+.141,1.982,.167,0x817564,M.METAL)
 pane(v,0,w,y,y+1.871,2,0x4b4540,23,l,.119,y+.543)
}
function apartment801(b,r,l){
 r=r.slice()
 r[4]=entry801(r)
 const h=13.847
 b.poly([r[4]],h-.068,0x99978e,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===0){hBay(q,w,h,l);return}
  let c=i>=22&&i<=45&&i%2===1?0x9d634a:i%4===0?0xb9a890:0xbab4a5
  if(i===1||i===5||i===9||i===13){
   // Long Alma elevation is intentionally almost blind. The window
   // groups are on the diagonal returns between the wall segments.
   q.front(0,h/2,-.016,w+.047,h,c,M.STUCCO)
   q.box(0,.331,.106,w+.029,.433,.262,tint(c,.853),M.STONE)
   for(let d of [-1,1]){
    q.box(w*.308*d,6.913,.013,.03,13.759,.04,0x978e83,M.STUCCO)
    if(i===1&&d===1)continue
    let v=q.sub(w*.314*d,0)
    for(let k=0;k<4;k++){
     let y=1.224+k*3.216
     v.box(0,y+.488,.017,.61,1.167,.132,0x9d9488,M.STUCCO)
     pane(v,0,.448,y,y+.931,1,charcoal,23,l,.098)
     v.box(0,y+1.037,.218,.678,.173,.515,0x8c3927,M.METAL)
    }
   }
   if(l&&i!==1)for(let d of [-1,1]){
    const v=q.sub(d*1.879,.067)
    v.pole(0,0,2.041,.426,.086,0xece7cf,M.GLASS)
    v.pole(0,0,2.399,.053,.107,iron,M.METAL)
   }
  }else{
   q.front(0,h/2,-.044,w+.098,h+.035,c,M.STUCCO)
   if(w>3.582){
    let n=max(1,round(w/3.148)),u=w/n
    for(let j=0;j<n;j++){
     let v=q.sub(u*(j+.5-n/2),0)
     for(let k=0;k<4;k++){
      const y=1.121+k*3.175
      if(k===0&&j===0&&i===46)door(v,0,.076,1.421,2.879,iron,l)
      else lightPair(v,y,min(2.005,u-.623),l)
     }
    }
   }
  }
  cap(q,w,h,0x9b8f80,M.METAL,.161)
 })
 const street=new Frame(b,-149.372,432.793)
 street.flat(0,.115,0,28.587,2.783,0xc1b6a2,M.CONCRETE)
 street.flat(-13.222,.113,36.326,2.377,70.476,0xb2aea4,M.CONCRETE)
 if(l){
  for(let j=0;j<8;j++){
   let p=street.sub(j*3.139-10.643,0)
   p.flat(0,.117,-.017,.016,2.73,0x898277,M.STONE)
  }
 }
}
const charcoal=0x343b3e
function low853(b,r,l){
 const h=3.999,trim=0x704b35
 b.poly([r[4]],h,0x988c79,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.038,w+.082,h+.037,0xd9d3c8,M.STUCCO)
  if(i===2){
   const x=-5.912
   q.box(x,1.66,.083,3.025,3.13,.222,0x795034,M.PLANK)
   door(q,x,.196,1.041,2.907,trim,l,'',false,23,false,1.002)
   shade(q,x,3.717,3.831,.143,1.125,0x463f38,l,'','Sans',0,.334,.197)
   if(l)sign(q,x,2.549,.282,.552,.159,'853',white)
   for(let j=-1;j<=1;j++){
    const v=q.sub(1.991+j*3.976,0)
    pane(v,0,2.505,1.258,2.216,2,iron,23,l,.027)
    v.box(0,1.132,.089,2.579,.252,.143,0xab6039,M.PLANK)
   }
   q.box(0,h,.079,w+.221,.218,.517,trim,M.ROOF)
   if(l)for(let j=0;j<67;j++){
    const x=w*((j+.5)/67-.5)
    q.pipe([x,h-.057,.341],[x,h+.171,-.203],.082,j%2?0xbf7040:0xa15d3c,M.TILE,.097,6)
   }
  }else{
   cap(q,w,h,0xb58d6a)
   if(i===0)for(let j=-1;j<=1;j++){
    let v=q.sub(4.493*j,0)
    if(j===1)door(v,0,.054,1.249,2.661,trim,l)
    else grating(v,0,3.167,1.145,2.583,4,steel,23,l,.017,2)
   }
  }
 })
 let apron=new Frame(b,-162.474,514.72)
 apron.flat(0,.112,0,2.613,16.549,0xbcb3a4,M.CONCRETE)
}
function entry801(r){return r[4].map((n,i)=>i%2===0&&i!==0?max(-162.557,n):n)}
export function apartmentWalls(g,r){if(r[0]!==67219)return false;g.poly(entry801(r),.136);return true}
export const almaHomes={66087:place,67219:apartment801,67220:low853}
export function almaWalls(g){
 let p=new Frame(null,-159.705,347.457,pi/2)
 for(let d of [-1,1])g.rect(p,d*2.137,0,.823,4.574)
 g.rect(new Frame(null,-148.957,434.268,pi+.0149),-4.176,.637,17.521,1.017)
}

