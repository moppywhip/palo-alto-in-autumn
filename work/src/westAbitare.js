import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// Abitare North sits atop a raised parking podium. The flats turn in
// opposite directions at the two stairs. Doors here are at the streets,
// not copied from the high, stepped outline of the roof.
const shellColor=0xd3c7b7,wall=0xe6dfd2,old=0xb6a998,alum=0xdad7d0,white=0xf5f2e9
const shadeColor=0xe9e6db,creamTrim=0xf7ebd8,shadow=0x7b6e60,refl=0x89929b
const H=3.164,L=.146,alt=3.108,roof=H+alt*4,sun=0xdec596
const east=-93.465,west=-161.145,high=-72.065,alma=-75.406,d=6.184,n=19
const entryFrame=(b,side)=>new Frame(b,side?east:west,side?high:alma,side?-pi/2:pi/2)
const shift=(east,t)=>east?1.489*t*t-.349*t:.32*t
const width=(east,t)=>east?1.409-.318*t:1.511-.368*t
const mid=(x,z,X,Z)=>[(x+X)/2,(z+Z)/2]
function hood(p,w,l,depth=.846){
 const seg=l?14:6,h=.793
 for(let i=0;i<seg;i++){
  let a=i*pi/(2*seg),b=(i+1)*pi/(2*seg),y=h*cos(a),u=h*cos(b),z=depth*sin(a),v=depth*sin(b)
  p.b.quad(p.p(-w/2,y,z),p.p(w/2,y,z),p.p(w/2,u,v),p.p(-w/2,u,v),shadeColor,M.FABRIC)
  p.b.quad(p.p(-w/2,y-.025,z-.01),p.p(-w/2,u-.025,v-.01),p.p(w/2,u-.025,v-.01),p.p(w/2,y-.025,z-.01),0xc3bcb0,M.FABRIC)
  for(let s of [-1,1])p.b.tri(p.p(s*w/2,0,0),p.p(s*w/2,y,z),p.p(s*w/2,u,v),shadeColor,M.FABRIC)
 }
 p.box(0,-.029,depth,w,.092,.052,shadeColor,M.FABRIC)
 if(l)for(let j=1;j<5;j++){
  let x=(j/5-.5)*w
  for(let i=0;i<seg;i++){
   const a=i*pi/(2*seg),b=(i+1)*pi/(2*seg)
   p.pipe([x,h*cos(a)-.063,depth*sin(a)-.044],[x,h*cos(b)-.063,depth*sin(b)-.044],.017,alum,M.METAL,.017,5)
  }
 }
}
function chair(q,l){
 const c=0x3a3430
 q.pole(0,0,L,.062,.312,0x4a4740,M.METAL,.351,12)
 q.pole(0,0,.202,.332,.079,silver,M.CHROME)
 q.box(0,.601,0,.666,.226,.52,c,M.FABRIC)
 q.box(0,.933,-.278,.698,.574,.186,c,M.FABRIC)
 q.box(0,1.309,-.297,.424,.218,.162,c,M.FABRIC)
 if(l)for(let s of [-1,1]){
  q.box(s*.309,.807,0,.103,.13,.572,c,M.FABRIC)
  q.box(s*.322,.702,.127,.052,.217,.053,silver,M.CHROME)
 }
}
function thread(q,l){
 const w=8.105
 room(q,w,2.987,3.448,0xe3d9cb,0xbfb5a5,0xeae1d2,L)
 const a=q.sub(-2.837,0)
 entry(a,0,.014,1.278,2.749,alum,l,'440',false,2.445,.153)
 glazing(q,.857,w-2.105,.415,2.731,3,alum,l,.048,0,.045,.443)
 q.box(.857,.268,.009,w-2.11,.309,.151,wall,M.STONE)
 q.box(0,3.276,-.192,w,1.097,.523,shellColor,M.STUCCO)
 for(let [x,w]of [[-3.789,.613],[-2.145,.162],[3.971,.254]])q.box(x,1.547,-.211,w,3.068,.624,shellColor,M.STUCCO)
 hood(q.sub(0,.134,0,2.626),6.872,l,.88)
 sign(q,.926,2.104,.117,5.613,.558,'THREADING SALON',0x392919,'Serif',530,4)
 sign(q,.915,2.121,.127,5.613,.558,'THREADING SALON',0xffedcb,'Serif',590,4,true)
 sign(q,-2.831,1.864,.105,1.037,.336,'Elegance',0xd29b42,'Fraunces',610,2)
 // A crescent and three comb-like strokes in the salon's warm gold.
 a.ring(0,1.525,.099,.166,.164,.041,gold,M.METAL,20,-.09,pi*.72)
 for(let j=0;j<3;j++)a.ring(-.053,1.474+j*.031,.101,.101,.072,.013,gold,M.METAL,9,.45,2.74)
 for(let i=0;i<3;i++){
  const x=-1.375+i*2.011,p=q.sub(x,-3.293)
  p.box(0,1.624,0,1.362,2.07,.141,0x534234,M.PLANK)
  p.front(0,1.673,.081,1.149,1.782,0x9eafaf,M.GLASS)
  p.box(0,.869,.275,1.461,.088,.59,0x674834,M.PLANK)
  for(let s of [-1,1])p.box(s*.583,1.847,.106,.061,1.405,.05,0xffedbc,M.GLOW)
  if(l)for(let j=0;j<4;j++){
   let v=p.sub(-.532+j*.142,.259)
   v.pole(0,0,.914,.219,.042,[0x90281d,0xd39145,0x66807b,0xe0d3b6][j],M.MATTE)
   v.pole(0,0,1.124,.064,.022,silver,M.METAL)
  }
  chair(q.sub(x,-1.927,i===1?.694:-.401),l)
 }
 counter(q.sub(3.121,-.98),1.554,1.182,.64,0x765341,0xbfb4a1)
 tablet(q,3.133,-.94,1.194,l)
 if(l){
  for(let x of [-2.812,0,2.282])q.box(x,2.961,-1.658,.508,.068,1.502,0xffefd4,M.GLOW)
  pots(q,-1.33,-.711,rng(440),l,.879)
 }
}
function gate(p,w,l,h=2.656){
 p.box(0,h/2,-.59,w,h,1.042,0x4e4944,M.METAL)
 p.front(0,h/2,-.064,w,h,0x4b4948,M.GLASS)
 for(let y of [.197,.462,2.017,h])p.box(0,y,.059,w,.064,.102,alum,M.METAL)
 const n=max(6,round(w/.178))
 for(let i=0;i<=n;i++)p.box((i/n-.5)*w,h*.5,.045,.036,h,.055,white,M.METAL)
 if(l){
  for(let j=0;j<3;j++)p.box(-w*.34+.138*j,1.227,.077,.051,2.227,.08,white,M.METAL)
  p.box(-w*.34+.083,1.112,.121,.189,.651,.052,alum,M.METAL)
  p.box(-w*.34+.164,1.153,.168,.039,.224,.059,silver,M.CHROME)
 }
}
// The High stair turns right as it climbs between the concave retaining
// walls. Treads and collision have the same measured rise. Walk to the
// gate, which closes off the private residential courts.
function stairs(b,l,side,g){
 const q=entryFrame(b,side),step=d/n,rise=(H-L)/n
 const make=(j,dir,inset=0)=>[shift(side,j/n)+dir*(width(side,j/n)-inset),L+rise*j,-d*j/n]
 for(let j=0;j<n;j++){
  let t=(j+.5)/n,v=L+rise*(j+1),u=shift(side,t),w=width(side,t),off=-step*(j+.5)
  if(!g){
   q.box(u,v/2,off,2*w+.124,v,step+.001,0x827a72,M.STONE)
   if(l)q.box(u,v-.032,off+step*.5,2*w,.053,.014,0x585348,M.METAL)
  }
  for(let s of [-1,1]){
   let [x,y,z]=make(j,s),[X,Y,Z]=make(j+1,s)
   if(g){
    const a=q.p(x,0,z),c=q.p(X,0,Z)
    g.wall(a[0],a[2],c[0],c[2],.077)
    continue
   }
   const left=s===-1&&side
   const c=left?shellColor:wall
   const h=left?H+.91:y+1.01,h2=left?H+.91:Y+1.01
   const at=(xx,vv,zz,k)=>q.p(xx+s*k,vv,zz)
   for(let k of [0,.264])q.b.quad(at(x,0,z,k),at(X,0,Z,k),at(X,h2,Z,k),at(x,h,z,k),c,M.STUCCO)
   q.b.quad(at(x,h,z,0),at(X,h2,Z,0),at(X,h2,Z,.264),at(x,h,z,.264),old,M.STONE)
   if(!j)q.b.quad(at(x,0,z,0),at(x,h,z,0),at(x,h,z,.264),at(x,0,z,.264),c,M.STUCCO)
   q.beam([x+.12*s,h,z],[X+.12*s,h2,Z],.091,.339,old,M.STONE)
   if(l){
    q.pipe([x-.056*s,y+.926,z],[X-.056*s,Y+.926,Z],.027,silver,M.CHROME,.027,6)
    if(j%4===0)q.pipe([x+.034*s,y+.8,z],[x-.056*s,y+.914,z],.023,alum,M.METAL)
   }
  }
 }
 let end=shift(side,1)
 if(g){
  g.rect(q,end,-d-1.165,3.541,.397)
  for(let s of [-1,1])g.rect(q,end+s*(width(side,1)+.162),-d-.57,.288,1.158)
  return
 }
 const p=q.sub(end,-d)
 p.box(0,H*.5,-.611,2*width(side,1)+.279,H,1.221,old,M.CONCRETE)
 for(let s of [-1,1])p.box(s*(width(side,1)+.167),H+.461,-.56,.367,1.034,1.222,shellColor,M.STUCCO)
 gate(p.sub(0,-1.003,0,H),2.431,l,2.153)
 if(l){
  const v=p.sub(-.981,-.904)
  v.box(0,H+1.37,.169,.454,.697,.198,shadow,M.METAL)
  v.box(0,H+1.49,.276,.311,.264,.018,0x333538,M.GLASS)
  for(let i=0;i<4;i++)v.front(0,H+1.162+i*.036,.27,.21,.016,alum)
 }
}
function arcWall(p,r,h,t,l,start=0,end=pi){
 const n=l?18:8
 for(let j=0;j<n;j++){
  let a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n
  let A=[r*cos(a),h*.5,r*sin(a)],B=[r*cos(b),h*.5,r*sin(b)]
  p.beam(A,B,h,t,shellColor,M.STUCCO)
  A[1]=B[1]=h
  p.beam(A,B,.057,t+.04,white,M.STONE)
 }
}
function podium(b,l,side){
 const q=entryFrame(b,side),w=side?14.891:16.361
 const R=rng(side?423:440)
 stairs(b,l,side,null)
 if(side){
  // 440 occupies less than four metres of depth under the southwest
  // terrace. A sweep of low walls carries around to the two gates.
  thread(q.sub(-7.568,.031),l)
  q.box(-13.031,1.948,-1.492,2.982,3.891,3.122,shellColor,M.STUCCO)
  q.box(-2.517,1.961,-2.116,2.142,3.922,4.23,shellColor,M.STUCCO)
  q.box(-7.921,1.497,-5.427,12.694,2.912,3.706,old,M.STUCCO)
  q.box(-7.986,3.088,-3.297,13.513,.281,6.776,shellColor,M.CONCRETE)
  q.box(-8.119,3.806,-.053,13.071,.967,.196,shellColor,M.STUCCO)
  q.box(7.797,1.529,-4.467,10.456,3.06,5.233,shellColor,M.STUCCO)
  q.box(8.166,3.45,-1.439,10.326,1.357,2.926,shellColor,M.STUCCO)
  q.box(11.926,1.739,-.831,1.611,3.466,1.813,shellColor,M.STUCCO)
  q.box(4.666,1.627,-.697,3.422,3.257,1.399,shellColor,M.STUCCO)
  gate(q.sub(8.684,0),4.421,l)
  hood(q.sub(8.706,.087,0,2.55),4.777,l,.789)
  q.box(3.044,.394,-1.416,3.112,.726,2.955,wall,M.STONE)
  q.box(3.418,.779,-1.688,2.619,.085,2.629,0x674932,M.SOIL)
  if(l){
   for(let [x,z]of [[-7.97,-1.293],[-4.601,-1.596],[6.692,-1.354]]){
    let v=q.sub(x,z,0,H)
    gardenTree(v,0,0,R.b(2.561,3.892),1.151,x<0?0xa6693b:0x4e6836,x*511,l)
   }
   for(let j=0;j<3;j++)bush(q,2.239+j*.724,.748,-.673,.533,1.244,0x557037,R,l)
   gardenTree(q,3.65,-1.615,5.916,2.132,0x4d7139,436,l)
   for(let j=0;j<5;j++)bush(q,-11.612+j*1.607,3.364,-1.164,.766,1.073,0x435936,R,l)
   for(let x of [-2.251,3.793]){
    let p=q.sub(x,.019)
    p.box(0,3.108,0,1.228,.343,.046,creamTrim,M.STONE)
    sign(p,0,3.108,.031,1.082,.177,x<0?'436 HIGH':'432 HIGH',shadow,'Serif',600,4)
   }
  }
 }else{
  // Alma has the other two low gates, a long private garage opening
  // and a shaded door by the north return.
  q.box(-8.805,1.717,-3.781,13.467,3.435,7.392,shellColor,M.STUCCO)
  q.box(9.59,1.818,-3.736,16.147,3.634,7.276,shellColor,M.STUCCO)
  q.box(-12.96,1.801,-.028,4.563,3.614,.441,old,M.STUCCO)
  pane(q,-11.17,4.461,.388,2.63,4,alum,23,l,.227,1.991)
  door(q,-7.927,.165,1.726,2.749,alum,l,'423',true,23)
  gate(q.sub(10.697,.019),6.041,l)
  gate(q.sub(-4.017,.021),2.858,l)
  hood(q.sub(-4.077,.042,0,2.687),3.153,l,.691)
  hood(q.sub(10.718,.058,0,2.683),6.148,l,.764)
  for(let x of [-5.947,2.446])sign(q,x,2.884,.107,1.362,.251,x<0?'425 ALMA':'427 ALMA',shadow,'Serif',660,4)
  if(l){
   for(let j=0;j<5;j++){
    let x=j%2?-11.86+j*1.491:4.83+j*1.595
    bush(q,x,3.211,-1.296,1.333,1.031,0x506539,R,l)
   }
   for(let x of [-11.38,9.783])gardenTree(q.sub(x,-1.977,0,H),0,0,4.317,1.447,0xbb6443,x*186,l)
  }
 }
 q.box(-.292,1.434,-11.071,side?26.264:31.243,2.865,7.89,old,M.CONCRETE)
 q.box(-.206,3.035,-10.286,side?26.497:31.451,.241,7.237,wall,M.STUCCO)
}


// Individual volumes follow the offsets on the four upper floors.
// The same upper patios repeat between the two banks of flats.
const plans=[
 [-157.087,-79.678,-147.27,-74.299],
 [-155.347,-83.562,-144.808,-76.257],
 [-150.059,-87.621,-131.194,-79.58],
 [-158.702,-73.442,-152.693,-69.287],
 [-156.698,-69.421,-149.183,-64.925],
 [-151.794,-69.756,-143.79,-61.141],
 [-144.961,-65.511,-131.171,-57.251],
 [-123.387,-79.654,-113.218,-74.307],
 [-121.624,-83.512,-109.281,-76.796],
 [-115.153,-87.587,-101.226,-79.568],
 [-123.497,-73.216,-117.923,-69.608],
 [-121.449,-69.884,-116.243,-64.91],
 [-116.366,-69.986,-109.068,-61.252],
 [-109.693,-65.579,-96.436,-57.241]
]
function window(q,x,y,w,l,number){
 const s=w>1.612
 pane(q,x,w,y,y+1.719,s?2:1,alum,number%3?M.WINDOW:M.BLINDS,l,.021,y+.926,.04,number%2?0xbac3c1:0x919aa0)
 q.box(x,y-.036,.074,w+.127,.076,.152,white,M.STONE)
}
function blocks(b,l){
 const q=new Frame(b)
 for(let [i,[x,z,X,Z]]of plans.entries()){
  const p=q.sub(...mid(x,z,X,Z)),h=roof-H-(i===0?alt:0)
  p.box(0,roof-h*.5,0,X-x,h,Z-z,i%3===1?0xe1d9ca:wall,M.STUCCO)
  p.box(0,roof+.049,0,X-x+.121,.151,Z-z+.114,0xdcd4c7,M.METAL)
  if(l){
   p.box(0,roof+.251,0,.984,.568,.879,0xbab4a9,M.METAL)
   p.pole(1.714,-.61,roof+.064,.782,.107,silver,M.METAL)
   p.pole(1.714,-.61,roof+.814,.127,.132,zinc,M.METAL,.065)
  }
  for(let k=0;k<4;k++){
   const w=k%2?Z-z:X-x,v=k%2?X-x:Z-z
   const a=p.sub(0,0,k*pi*.5).sub(0,v*.5)
   const n=max(1,round(w/2.553))
   for(let j=0;j<n;j++){
    let u=((j+.5)/n-.5)*w
    const [tx,,tz]=a.p(u,0,.301)
    if(plans.some(([x,z,X,Z],t)=>t!==i&&tx>x-.498&&tx<X+.498&&tz>z-.498&&tz<Z+.498))continue
    for(let g=0;g<4;g++){
     if(i===0&&g===0)continue
     const y=H+alt*g
     if((i===13&&k===3)||(i===3&&k===1)){
      if(j===0)continue
      for(let m of [-.555,.555])window(a,u+m,y+.903,.671,l,i+g)
     }else window(a,u,y+.844,j%2?.916:1.306,l,j+g)
    }
   }
   if(l)for(let g=1;g<4;g++)a.box(0,H+alt*g,.006,w,.016,.023,0xcab9a2,M.STUCCO)
  }
 }
}
const zinc=0x989991
function bow(q,l,w=1.682){
 const c=0xe0d8ca
 q.pole(0,0,H,alt*3+.983,w,c,M.STUCCO,w,18)
 q.pole(0,0,H+alt*3+.941,.138,w+.062,wall,M.STONE,w+.064,18)
 const h=H+alt*3+1.091
 for(let i=-4;i<=4;i++){
  let u=q.sub(0,0,i*pi/9).sub(0,w*.983)
  if(i%2===0||i===1&&w<1.45)continue
  for(let j=0;j<3;j++){
   const a=u.sub(0,.014)
   window(a,0,H+alt*j+.687,min(1.031,w*.616),l,i+j)
  }
 }
 for(let j=0;j<3;j++){
  let y=H+alt*j+.683
  window(q,0,y,w*.62,l,j)
 }
 for(let j=0;j<12;j++){
  const a=pi*j/12,b=pi*(j+1)/12
  q.pipe([w*cos(a),h+.117,w*sin(a)],[w*cos(b),h+.117,w*sin(b)],.034,white,M.METAL)
  if(j%2===0)q.pole(w*cos(a),w*sin(a),h-.017,.131,.026,alum,M.METAL)
 }
 q.box(0,roof+.056,.819,w*2+.102,.286,w+.19,wall,M.STUCCO)
 q.box(0,roof-1.439,.007,w*2+.014,3.063,.25,wall,M.STUCCO)
 pane(q,0,w*1.794,H+alt*3+.086,roof-.227,3,alum,23,l,.164,0,.055,refl)
 for(let s of [-1,1])q.box(w*s,roof-1.472,.491,.188,3.016,1.193,c,M.STUCCO)
}
function breezeway(q,width,l){
 for(let j=1;j<=4;j++){
  const y=H+alt*j
  q.box(0,y-.178,0,width,.354,2.112,wall,M.STUCCO)
  if(j===4)continue
  q.box(0,y+.467,0,width,.954,.249,shellColor,M.STUCCO)
  if(l){
   q.box(0,y+1.067,0,width,.059,.075,white,M.METAL)
   for(let k=1;k<width;k++)q.pole(k-width*.5,0,y+.927,.167,.022,alum,M.METAL)
  }
 }
 for(let i=0;i<3;i++)q.box((i-1)*width*.454,H+alt*2.5,0,.23,alt*3,.29,wall,M.STUCCO)
}
function bridges(b,l){
 const q=new Frame(b)
 for(let [x,z,w]of [[-145.269,-74.145,29.426],[-109.69,-74.335,20.649]]){
  breezeway(q.sub(x,z),w,l)
  const p=q.sub(x+8.091,-69.723,pi/2)
  breezeway(p,8.325,l)
 }
 for(let [x,z,a,w]of [[-96.296,-64.957,0,1.625],[-100.785,-86.168,0,1.589],[-101.278,-80.645,0,1.331],[-158.353,-71.414,pi,1.281],[-156.826,-78.161,pi,1.198],[-131.11,-86.176,0,1.571],[-130.942,-63.387,0,1.469]]){
  bow(q.sub(x,z,a-pi/2),l,w)
 }
 for(let [x,z]of [[-100.194,-78.525],[-151.152,-75.128]]){
  let p=q.sub(x,z,x< -120?pi/2:-pi/2,0,H)
  p.pole(0,0,0,4.41,1.589,shellColor,M.STUCCO,1.61,24)
  arcWall(p.sub(0,0,0,3.492),1.592,1.019,.12,l)
  p.pole(0,0,4.552,.145,1.641,creamTrim,M.STONE,1.64,22)
 }
 // Recessed link above the inner facing gardens.
 const t=q.sub(-126.212,-74.108)
 t.box(0,H+4.231,0,6.637,.296,2.016,shellColor,M.STUCCO)
 for(let s of [-1,1]){
  t.box(0,H+4.726,s*.897,6.625,.85,.091,wall,M.STUCCO)
  t.box(0,H+5.294,s*.897,6.625,.055,.079,alum,M.METAL)
  if(l)for(let k=-3;k<=3;k++)t.box(k,H+5.149,s*.897,.041,.368,.041,white,M.METAL)
 }
}
function mall(b,r,l){
 const q=new Frame(b)
 podium(b,l,1)
 podium(b,l,0)
 q.box(-127.478,H*.5,-71.015,38.992,H,27.536,0xbfb296,M.STUCCO)
 q.box(-134.716,H*.5,-86.266,22.86,H,3.974,shellColor,M.STUCCO)
 q.box(-101.61,H*.5,-61.471,8.144,H,8.405,old,M.STUCCO)
 q.box(-150.774,H*.5,-63.341,10.647,H,11.936,old,M.STUCCO)
 // Solid rear wall along the east service alley, including the service
 // seam by the rear of 440. The west half abuts the University block.
 q.box(-106.394,1.457,-57.624,25.944,2.911,.554,0xb5aa98,M.STUCCO)
 q.box(-106.381,2.911,-57.616,26.004,.109,.611,old,M.STONE)
 q.box(-112.417,2.278,-57.618,13.954,4.525,.548,0xbdb3a4,M.STUCCO)
 q.box(-115.053,3.034,-59.451,8.65,.274,3.195,old,M.STUCCO)
 for(let x of [-102.451,-96.733]){
  const p=q.sub(x,-57.321)
  p.box(0,1.343,.019,1.387,2.544,.121,0x655f54,M.METAL)
  p.box(0,1.339,.077,1.216,2.457,.052,0x968e7d,M.METAL)
  p.box(.496,1.168,.127,.072,.311,.069,silver,M.CHROME)
  p.box(.432,1.21,.176,.198,.039,.043,silver,M.CHROME)
  if(l)for(let j=0;j<6;j++)p.front(0,.541+j*.045,.113,.712,.029,0x404440,M.METAL)
 }
 if(l)for(let i=0;i<3;i++){
  const a=q.sub(-117.719+i*.514,-57.201)
  a.box(0,1.462,0,.428,.998,.171,0x868278,M.METAL)
  a.disk(0,1.619,.096,.099,.099,0x363b3d,M.GLASS)
  a.pole(0,0,.151,.826,.058,rail,M.METAL)
 }
 for(let j=0;j<12;j++)q.box(-119.18,1.236,-57.241+j*.209,.136,2.176,.173,j%2?0x685545:0x756054,M.PLANK)
 blocks(b,l)
 bridges(b,l)
 if(l){
  const R=rng(425)
  for(let j=0;j<17;j++)bush(q,-144.417+j*2.201,3.082,-58.613,1.249,R.b(.507,1.534),R.pick([0x576638,0x445637,0x6f7938]),R,l)
  for(let j=0;j<5;j++)bush(q,-120.083+j*1.713,3.086,-71.523,1.286,1.644,0x55673f,R,l)
 }
}
export const homesQ={67644:mall}
export function stairGrade(x,z){
 if(x<west-.251||x>east+.251||z> -69.018||z< -78.149)return null
 const e=x> -129
 let t=(e?east-x:x-west)/d,u=e?high-z:z-alma
 if(t<-.04||t>1.217||abs(u-shift(e,min(1,t)))>width(e,min(1,t))+.223)return null
 return L+(H-L)*max(0,min(n,Math.ceil(t*n)))/n
}
export function measureQ(g,r){
 if(r[0]!==67644)return false
 const q=new Frame(null)
 for(let side of [0,1]){
  const p=entryFrame(null,side)
  stairs(null,0,side,g)
  const lo=side?-14.635:-15.566,hi=side?12.975:17.964
  for(let s of [-1,1]){
   const e=s<0?lo:hi
   let path=[p.p(e,0,0),p.p(e,0,-7.59)]
   for(let j=n;j>=0;j--){
    let t=j/n
    path.push(p.p(shift(side,t)+s*(width(side,t)+.091),0,-d*t))
   }
   g.poly(path.flatMap(([x,y,z])=>[x,z]),.056)
  }
 }
 g.rect(q,-127.513,-71.118,52.945,27.499)
 g.rect(q,-143.837,-86.127,23.994,3.756)
 g.wall(-119.155,-57.239,-119.155,-54.95,.124)
 const herbs=g.city.shrub
 if(herbs)for(let j=herbs.length-3;j>=0;j-=3){
  const x=herbs[j]/8,z=herbs[j+1]/8
  if(x<east&&x>west&&z< -57.338&&z> -87.396&&z> -80.894)herbs.splice(j,3)
 }
 g.city.t=g.city.t.filter(([x,z,,,,,k])=>!(k===3&&x> -159&&x< -115&&z< -73&&z> -88))
 return true
}

