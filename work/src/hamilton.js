// Four corners of Hamilton & Emerson. The street names deliberately stay
// with the correct parcels regardless of which direction the walker faces.
import {Frame,edge,segment} from './mesh.js'
import {pi,TAU,cos,sin,hypot,atan2,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {sign} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,smallPrint,canopy,silver,iron,paper,bronze} from './millwork.js'
import {hotel} from './eastNobu.js'
import {creamery} from './fountain.js'
import {sephora} from './eastClockTower.js'
const light=0xffefd5
export const hamilton={59268:hotel,59402:downing,59270:sephora,59677:creamery}
// The rounded 1909 Downing Block. Each order has its own pilaster profile.
const limestone=0xf0dbb7,tobacco=0xb7845a,sand=0xceaa81,mahogany=0x543b2e
function romanPillar(q,x,y,h,l,second=false,col=limestone){
 const f=q.sub(x,0,0,y),w=second?.343:.427
 f.box(0,h/2,.085,w,h,.342,col,M.STUCCO)
 for(let [v,s,p] of [[.137,.254,.519],[.324,.077,.445],[h-.373,.098,.437],[h-.168,.229,.477],[h-.039,.108,.592]]){
  f.box(0,v,.146,p*(second?.932:1.18),s,p*.761,col,M.STONE)
 }
 if(!l)return
 for(let d of [-1,1]){
  if(second){
   f.disk(d*.187,h-.211,.365,.136,.125,col,M.STONE,10)
   f.disk(d*.187,h-.211,.371,.084,.085,0xa78a68,M.STONE,10)
   f.disk(d*.187,h-.211,.381,.038,.043,col,M.STONE,10)
  }else f.box(.121*d,1.834,.251,.037,2.786,.048,0xeedab5,M.STONE)
 }
}
function downing(b,rec,l){
 const q=new Frame(b,9.14,105.736,pi/2),H=11.64,trim=0xeadabe
 shell(b,rec,l,sand,M.STUCCO,'WN')
 if(l){
  // High openings on the long elevation visible above the roof of
  // the Rose & Crown. The lower service windows face the narrow path.
  const a=new Frame(b,39.708,105.736,pi)
  a.box(15.262,10.188,.006,30.48,2.628,.031,0xdec9ae,M.STUCCO)
  a.box(15.262,8.804,.027,30.5,.211,.145,trim,M.STONE)
  for(let i=0;i<8;i++){
   let x=2.03+i*3.68
   pane(a,x,1.23,5.638,7.719,2,mahogany,M.WINDOW,l,.064,7.136,.056,0x5e6f6d)
   a.box(x,5.558,.079,1.441,.13,.223,limestone,14)
   a.box(x,7.877,.048,1.49,.273,.188,limestone,14)
   if(i%3===0)continue
   a.box(x,2.76,.017,1.1,1.177,.058,tobacco,14)
   pane(a,x,.973,2.258,3.249,3,mahogany,M.GLASS,l,.074,2.941,.045,0x515351)
   a.box(x,2.208,.071,1.187,.091,.196,trim,14)
  }
  a.box(15.274,.359,.023,30.538,.512,.071,0xa18367,M.STUCCO)
  for(let i of [2,3,5,6]){
   let x=i*3.68
   a.pole(x,.131,.126,10.783,.071,0x78726b,17)
   for(let y=1;y<11;y+=2.168)a.pole(x,.131,y,.073,.086,iron,17)
   a.box(x+.192,1.945,.112,.288,.342,.148,0x78726b,17)
   a.box(x+.192,2.093,.207,.219,.057,.062,iron,17)
  }
  for(let j=0;j<2;j++)a.box(15.227,3.98+j*.088,.084,30.511,.025,.047,iron,17)
 }
 const corner=segment(b,9.14,130.047,12.098,133.023),cent=[12.098,130.047],radius=2.973
 const signs=['INSTITUTE  FOR  THE  FUTURE','201   HAMILTON','209','215']
 const glass=0x4a6266
 const ledge=(f,w)=>{
  course(f,0,4.419,-.025,w,trim,[[.054,.113,.38],[.217,.144,.22,.886],[.437,.269,.115],[.633,.114,.261],[.729,.098,.36]],M.STONE)
  course(f,0,8.366,-.026,w,trim,[[0,.111,.342],[.097,.102,.246],[-.145,.235,.147,.891],[.321,.313,.182]],M.STONE)
  course(f,0,H,-.026,w,trim,[[-.188,.341,.257,.815],[.032,.081,.421],[.136,.113,.332]])
 }
 for(let [a,W,N,st] of [[q,24.311,7,0],[new Frame(b,12.09,133.031),27.615,8,1]]){
  let pitch=W/N
  a.front(W/2,7.87,-.026,W,7.814,sand,M.STUCCO)
  a.front(W/2,9.879,.013,W,2.693,0xc6a47c,M.BRICK)
  ledge(a.sub(W/2,0),W)
  for(let i=0;i<N;i++){
   let f=a.sub(pitch*(i+.5),0)
   let x=-pitch*.5,doorway=st?i===3||i===6:i===0||i===4
   f.box(0,10.721,.037,pitch-.519,.618,.094,trim,M.STONE)
   f.front(0,10.712,.088,pitch-.748,.431,tobacco,M.STUCCO)
   f.box(0,3.91,-.038,pitch,.948,.182,0xc79f71,M.BRICK)
   f.box(0,3.947,.049,pitch-.733,.656,.111,sand,M.STUCCO)
   if(!doorway){
    f.box(0,.545,-.091,pitch,.956,.264,tobacco,M.BRICK)
    const R=rng(i+23*st)
    pane(f,0,pitch-.453,.984,3.62,3,mahogany,23,l,-.068,3.012,.067,R.pick([0x879090,0xb5b4ac,0x7c847f,0x535654]))
    f.box(0,1.011,.014,pitch-.459,.127,.277,trim,M.STONE)
    if(l)for(let j=0;j<5;j++)f.front(0,2.796-j*.078,-.017,pitch-.628,.039,0x61746b,M.FABRIC)
   }else{
    let w=pitch-.419
    let t=reveal(f,0,w,.159,3.677,1.175,tobacco,M.STUCCO)
    t.front(0,1.944,-.083,w,3.863,mahogany,M.PLANK)
    door(t,0,0,1.955,3.359,bronze,l,st?i===3?209:215:i?597:595,true,23,true)
    sign(f,0,3.941,.115,w-.135,.283,st?signs[i===3?2:3]:i?'597 EMERSON':signs[0],0x533724,'Sans',556,6)
   }
   if(st&&i<4||!st&&i>3)shade(f,0,3.646,pitch-.47,.098,1.143,0x2e5147,l,'','Sans',0,.414,.201)
   pane(f,0,pitch-.842,5.442,7.906,2,mahogany,23,l,.034,7.111,.083,glass)
   f.box(0,5.328,.057,pitch-.597,.169,.218,trim,M.STONE)
   if(l)for(let s of [-1,1])f.box((pitch/2-.375)*s,6.692,.125,.081,2.575,.135,0x594334,M.PLANK)
   if(i||!st){
    romanPillar(f,x,.149,4.213,l)
    romanPillar(f,x,5.106,3.15,l,true)
   }
  }
  if(st){
   romanPillar(a,W-.104,.164,4.208,l)
   romanPillar(a,W-.104,5.076,3.161,l,true)
  }
 }
 const point=a=>[cent[0]+radius*cos(a),cent[1]+radius*sin(a)]
 const seg=16
 for(let j=0;j<seg;j++){
  const f=segment(b,...point(pi-j*pi/2/seg),...point(pi-(j+1)*pi/2/seg)),w=f.len+.016
  f.front(0,7.941,0,w,7.554,sand,M.STUCCO)
  f.front(0,9.918,.016,w,2.695,0xc5a37b,M.BRICK)
  f.front(0,10.732,.039,w,.668,trim,M.STUCCO)
  f.front(0,10.734,.045,w,.477,tobacco,M.STUCCO)
  f.front(0,6.685,.046,w,2.497,glass,M.GLASS)
  if(j%4===0)f.box(-w/2,6.709,.039,.087,2.531,.136,mahogany,M.PLANK)
  f.box(0,7.287,.065,w,.064,.08,mahogany,M.PLANK,29)
  ledge(f,w+.067)
 }
 const words='DOWNING BLOCK'
 for(let j=0;j<words.length;j++){
  const a=pi*.75+(.5-(j+.5)/words.length)*1.343,f=new Frame(b,...point(a),a-pi/2)
  sign(f,0,10.724,.067,.278,.368,words[j],paper,'Fraunces',720,0)
 }
 corner.front(0,2.344,-.38,4.138,4.402,tobacco,M.STUCCO)
 corner.arch(0,.226,-.228,2.653,3.76,iron,M.GLASS)
 door(corner,0,-.159,2.571,2.971,mahogany,l,201,true,23,true,.523)
 corner.ring(0,2.871,-.035,1.217,1.053,.135,trim,M.STONE,25)
 corner.box(0,2.899,-.091,2.683,.149,.139,trim,M.STONE)
 for(let d of [-1,1]){
  corner.pole(1.627*d,.073,.14,3.981,.225,trim,M.STUCCO,.19,11)
  for(let [y,h,r]of [[.162,.139,.336],[.305,.087,.268],[3.778,.224,.257],[4.018,.107,.328]])corner.pole(1.627*d,.073,y,h,r,trim,M.STONE,r,12)
 }
 corner.box(0,4.211,.165,4.159,.301,.753,mahogany,M.PLANK)
 corner.box(0,4.369,.269,4.375,.153,1.004,trim,M.STONE)
 sign(corner,0,4.194,.561,3.699,.225,'201   HAMILTON   AVENUE',light,'Sans',535,5)
 corner.box(0,4.967,.425,3.802,.343,.531,sand,M.STONE)
 sign(corner,0,4.967,.706,1.663,.251,'1909',bronze,'Fraunces',707,8)
}
