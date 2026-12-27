// Four corners of Hamilton & Emerson. The street names deliberately stay
// with the correct parcels regardless of which direction the walker faces.
import {Frame,edge,segment} from './mesh.js'
import {pi,TAU,cos,sin,hypot,atan2,max,min,abs,round,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,smallPrint,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed} from './garden.js'
import {creamery} from './fountain.js'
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
function clockFace(){
 return pic('hamiltonClock',256,256,(g,w,h)=>{
  g.fillStyle='#45443a';g.beginPath();g.arc(128,128,127,0,TAU);g.fill()
  g.fillStyle='#fbeac6';g.beginPath();g.arc(128,128,119,0,TAU);g.fill()
  g.save();g.translate(128,128)
  for(let j=0;j<60;j++){
   g.fillStyle=j%5?'#ae9a74':'#37332b'
   g.fillRect(j%5?-1:-3,-110,j%5?2:6,j%5?5:16)
   g.rotate(pi/30)
  }
  g.fillStyle='#302d29'
  g.save();g.rotate(2.035);g.fillRect(-5,-61,10,76);g.restore()
  g.rotate(3.87);g.fillRect(-3,-94,6,106)
  g.beginPath();g.arc(0,0,9,0,TAU);g.fill()
  g.restore()
 })
}
function sephora(b,rec,l){
 const stone=0xc2b8a5,trim=0xdfd4bc,metal=0x596167,ink=0x1e1d20
 shell(b,rec,l,stone,M.STONE,'SW')
 const f=new Frame(b,9.205,151.717,pi),e=f.sub(0,0,-pi/2),r=6.372
 // The transparent clock stage is open on four sides.
 let center=f.sub(-r/2,-r/2)
 for(let j=0;j<4;j++){
  const q=center.sub(0,0,j*pi/2).sub(0,r/2)
  if(j===0||j===3){
   q.box(0,4.098,-.109,r,.783,.514,0x958c7c,M.STONE)
   pane(q,0,r-1.311,4.544,13.422,5,metal,16,l,-.441,0,.08,0x758c98)
   for(let y of [5.839,7.326,8.014,10.32,11.036,12.691])q.box(0,y,-.377,5.281,.106,.151,metal,M.METAL)
   if(l)for(let x of [-2.097,-1.042,0,1.042,2.097])q.box(x,8.934,-.307,.029,8.858,.167,0x828781,M.METAL)
  }
  q.box(0,13.577,0,r,.628,.581,stone,M.STONE)
  q.box(0,16.435,0,r+.054,.421,.68,stone,M.STONE)
  q.box(0,16.753,0,r+.148,.18,.773,trim,M.STONE)
  q.box(0,16.937,0,r+.318,.224,.984,0xa09a8e,M.STONE)
  if(j===0||j===3){
   q.front(0,15.039,.101,2.25,2.25,0xffffff,M.LIT,clockFace())
   q.box(0,15.032,-.162,5.438,.141,.142,metal,M.METAL)
  }
  q.box(-2.864,8.182,-.259,.673,16.514,.708,stone,M.STONE)
  if(j===0||j===3)q.box(2.867,8.182,-.248,.677,16.504,.722,stone,M.STONE)
 }
 for(let [a,N,W,d]of [[f,7,31.841,-1],[e,4,16.45,1]]){
  let pitch=W/N
  let h=a.sub(d*(r+W/2),0)
  h.front(0,9.088,-.159,W,10.27,stone,M.STONE)
  course(h,0,13.83,-.092,W,trim,[[0,.621,.412],[.424,.142,1.127,.851],[.563,.16,1.395],[.764,.231,1.57,.78],[-4.65,.336,.384],[-4.423,.118,.582]],M.STONE)
  for(let j=0;j<N;j++){
   let q=a.sub((r+pitch*(j+.5))*d,0),retail=(a===f?j<4:j<3)
   if(l)for(let k=-1;k<=1;k++)q.box(k*pitch/3,13.885,.417,.286,.678,1.32,stone,M.STONE)
   let recess=reveal(q,0,pitch-.63,.148,4.283,.768,stone,M.STONE)
   if(a===f&&(j===4||j===6))door(recess,0,.011,2.486,4.077,metal,l,j===4?220:228,true,23)
   else pane(recess,0,pitch-.656,.239,4.063,3,metal,retail?55:56,l,.003,2.878)
   q.box(0,4.21,-.182,pitch,.433,.407,stone,M.STONE)
   for(let h of [6.875,11.462]){
    let w=pitch*.749
    pane(q,0,w,h-1.31,h+1.211,3,metal,23,l,-.069,h+.521,.072,0x83959e)
    q.box(0,h-1.4,.015,w+.23,.163,.226,trim,M.STONE)
    q.box(0,h+1.288,.005,w+.234,.136,.235,trim,M.STONE)
   }
   q.box(pitch*d/2,4.396,-.059,.617,8.761,.963,stone,M.STONE)
   q.box(pitch*d/2,.539,.082,.764,.864,.971,0x81776a,M.STONE)
   if(retail){
    q.box(0,3.612,-.021,pitch-.689,1.013,.239,ink,M.METAL)
    if(j%3===1)sign(q,0,3.629,.108,pitch-.86,.487,'SEPHORA',paper,'Sans',492,12,true)
    else for(let k=-3;k<=3;k++)q.front(k*.458,3.617,.113,.213,1.003,paper)
   }
  }
  let g=a.sub(d*r/2,-1.64)
  g.front(0,1.951,-.116,r-.546,3.821,ink,M.METAL)
  door(g,0,.042,2.838,3.344,iron,l,200,true,55)
  for(let s of [-1,1])pane(g,s*1.964,1.047,.211,3.406,1,iron,55,l,.031)
  a.box(r*d/2,4.052,.026,r-.569,.974,.211,ink,M.METAL)
  sign(a,r*d/2,4.069,.143,4.746,.608,'SEPHORA',paper,'Sans',478,18,true,true)
 }
}
function hotel(b,rec,l){
 const q=new Frame(b,-26.915,151.29,pi)
 const ash=0x9c6b47,soffit=0xd29a69,walnut=0x654634,metal=0x343e3d,glass=0x829592,chalk=0xe6dfce
 const w=30.799
 // The broad face and wrap-around horizontal balcony slabs are set behind
 // the Hamilton property line. A mosaic of El Palo Alto faces Emerson.
 q.box(0,13.645,-10.725,w,19.299,19.57,0x928d82,M.STUCCO)
 q.box(0,23.653,-9.617,32.868,.568,25.409,walnut,M.PLANK)
 q.box(0,23.819,-9.62,33.261,.157,25.569,0x664938,M.METAL)
 if(l)for(let j=-17;j<=17;j++)q.box(j*.93,23.312,-9.126,.868,.145,24.345,j%7?soffit:ash,M.PLANK)
 for(let k=0;k<7;k++){
  const y=4.022+k*2.742,d=k===6
  let f=q.sub(0,-1.915,0,y),width=w-(d?.474:1.951)
  let N=8,pitch=width/N
  f.box(0,0,1.049,width+.332,.212,2.979,chalk,M.STONE)
  f.box(0,-.105,1.166,width+.144,.056,2.549,copperDark,M.PLANK)
  for(let i=0;i<N;i++){
   let x=(i-(N-1)*.5)*pitch
   let c=f.sub(x,.091)
   pane(c,0,pitch-.279,.114,2.637,d?2:3,metal,23,l,.037,2.183,.043,glass)
   c.box(pitch*.5-.012,1.381,.072,.244,2.627,.201,walnut,M.PLANK)
   if(l>1){
    c.box(-pitch*.435,1.328,.103,.127,2.423,.062,0xbdb4a5,M.FABRIC)
    if(i%4!==1)c.front(.384,1.151,.133,.141,.048,metal)
    if((i+k)%3===0){
     c.pole(.678,1.069,.113,.421,.221,0x55483a,M.METAL,.278,8)
     bush(c,.678,.494,1.069,.326,.389,0x627143,rng(k*7+i),1)
    }
   }
  }
  let ends=width/2
  const balcony=(v,len,n)=>{
   v.box(0,1.144,0,len,.061,.066,metal,M.METAL)
   v.box(0,.214,0,len,.035,.042,metal,M.METAL)
   for(let j=0;j<=n;j++)v.box(len*(j/n-.5),.649,0,.049,1.095,.052,metal,M.METAL,29)
   if(l===2)for(let j=-1;j<2;j++)v.box(0,.642+.247*j,0,len,.012,.031,metal,M.METAL,29)
  }
  balcony(f.sub(0,2.465),width,26)
  for(let d of [-1,1])balcony(f.sub(ends*d,1.218,-pi*.5*d),2.512,3)
 }
 const east=q.sub(-w/2,-10.019,pi/2)
 east.front(0,13.571,.014,16.044,19.277,0x96b0a3,M.STONE)
 east.front(-4.147,13.527,.069,8.617,18.261,0x97ae9d,M.SIGN,pic('redwood-mosaic',257,486,(g,w,h)=>{
  const R=rng(68)
  g.fillStyle='#c8d5cc';g.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=4){
   let taper=(y/h)**.786
   let l=23*taper+(1-taper)*.91
   let spread=y>438?l*.39:taper*R.b(49,110)
   for(let x=0;x<w;x+=4){
    let k=Math.abs(x-124+6*sin(y*.012))
    g.fillStyle=k<l*.38?R.pick(['#796555','#7b6a59','#5b5645']):k<spread&&R()>.117?R.pick(['#42624e','#56684f','#477265','#819175','#a1a88b']):R.pick(['#d4ddd2','#c5d3ce','#c8d5cd','#c4d1c8'])
    g.fillRect(x,y,3.94,3.94)
   }
  }
 }))
 for(let [x,w] of [[2.272,4.551],[8.259,2.978]]){
  east.box(x,13.537,.064,w,19.02,.314,chalk,M.STUCCO)
  if(x<4)for(let i=0;i<7;i++){
   east.box(x,4.049+i*2.741,.469,w-.218,.188,1.247,chalk,M.STONE)
   pane(east,x,w-.697,4.233+i*2.741,6.704+i*2.741,2,metal,23,l,.251,0,.06,0x7b8580)
  }
 }
 east.box(5.913,13.54,.306,2.707,18.987,.693,ash,M.PLANK)
 // A dark timber screen and copper band above the glazed lobby.
 q.box(.086,2.102,-10.522,30.901,4.11,20.283,0x574536,M.STONE)
 q.box(0,3.786,-9.809,31.515,1.041,21.375,copperDark,M.PLANK)
 const e=new Frame(b,-11.132,161.24,-pi/2)
 const h=new Frame(b,-26.976,150.138,pi)
 for(let [a,W,n] of [[h,31.319,8],[e,22.258,6]]){
  let D=W/n
  for(let j=0;j<n;j++){
   let f=a.sub((j-(n-1)/2)*D,0)
   let front=a===h?j===1:j===3
   if(!front){
    pane(f,0,D-.111,.259,3.249,3,metal,a===h?57:56,l,.128,2.773,.049,0xa49984)
    if(l)for(let k=0;k<15;k++)f.box((k/15-.463)*D,1.806,.266,.068,2.912,.091,walnut,M.PLANK,29)
    if(j%3===0&&l)bed(f,0,.139,.498,D-.311,.668,l,rng(j+12))
   }else{
    f.front(0,1.766,.063,D,3.268,0x322b29,M.STONE)
    door(f,0,.118,2.053,3.223,walnut,l,a===h?180:'',true,16,true)
    canopy(f,0,3.316,4.139,.121,1.365,metal,l,.162)
    sign(f,0,3.944,.318,3.073,.466,'N O B U',0xffd28c,'Fraunces',543,4,true,true)
   }
   f.box(-D*.5,1.91,.091,.227,3.837,.318,0x524638,M.STONE)
   if(!front)for(let j=-2;j<=2;j++)f.box(D*j/5,3.812,.179,D*.195,1.103,.231,j%2?0x9c6548:ash,M.PLANK,29)
  }
 }
 east.box(-7.714,2.001,.435,4.225,3.649,.732,0x8d7055,M.STONE)
 sign(east,-7.599,2.326,.823,2.949,.446,'N O B U',paper,'Fraunces',438,8,true)
}
const copperDark=0x865138
