// Palo Alto Eyes, 220 Hamilton. The door and the two window exhibits
// reuse the masonry openings at the clock tower. The lower reception
// room and taller optical gallery both face Hamilton.
import {M,pi,TAU,rng,cos,sin} from './palette.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {swingPair} from './doors.js'
import {frontEye,insideEye,eyePiers,eyePortals,doorW,doorH,base,low,high,
 sides,left,right,wall,aisle,stations,fittings,eyeSeats} from './hamilton220Plan.js'
import {framePair} from './university415Frames.js'
import {eyesLogo,eyeGlass,displays,turntable,brass,oak,walnut,navy,
 azure,ice,grey,lamp,m} from './hamilton220Displays.js'

const matte=0xebe5da,floor=0xc0ae95,stone=0xe7e4dd,white=0xfff8e9
const roomTone=0xf0e9dd,timber=0x845d43,iron=0x343538
const porcelain=0xf4efde,blue=0x356989
export function clinicPortal(v,l,index,w){
 const t=frontEye(v.b)
 const door=index===5
 const window=v.sub(0,.012,0,base)
 const c=0x747a76
 // The two black transoms formerly carried the gallery's name.
 if(index!==4){
  v.box(0,3.292,.087,w-.115,.504,.077,0x222e40,m,29)
  eyesLogo(v.sub(0,.129,0,3.292),l,2.609)
  if(l){
   for(let s of sides){
    v.box(0,3.297+.247*s,.128,w-.095,.017,.045,0x878981,m)
    v.box((w/2-.109)*s,3.157,.134,.041,.061,.039,0xa99e88,m)
   }
  }
 }
 if(door){
  swingPair(t,l,null,doorW,doorH,c)
  for(let s of sides){
   const a=(w+doorW)/4
   glass(v,s*a,(w-doorW)/2-.098,.167,2.846,.017,.409)
   v.box(s*a,.204,.051,(w-doorW)/2-.074,.101,.129,c,m,29)
   v.box(s*a,2.578,.017,(w-doorW)/2-.086,.061,.129,c,m,29)
  }
  glass(v,0,doorW,2.632,2.838,.009,.305)
  sign(v,0,2.733,.078,.452,.158,'220',ice,'Sans',602,8)
  if(l){
   const p=v.sub(-1.224,.022)
   p.front(0,1.641,0,.365,.347,navy,m)
   sign(p,0,1.721,.006,.328,.041,'PALO ALTO EYES',ice,'Sans',570,3)
   sign(p,0,1.619,.006,.319,.029,'MO – FR   8:30 – 4:30',ice)
   sign(p,0,1.539,.006,.305,.029,'SAT   8 – 1:30',ice)
   v.front(1.202,1.369,.028,.479,.045,0x80817b,m)
   v.front(-1.194,1.369,.028,.483,.045,0x80817b,m)
  }
 }else{
  glass(v,0,w-.101,.217,2.86,.007,.284)
  for(let s of sides)v.box(s*(w*.5-.425),1.521,.026,.051,2.77,.093,c,m,29)
  v.box(0,.192,.013,w,.069,.132,c,m,29)
  v.box(0,.208,-.194,w-.032,.115,.482,0x584b40,M.PLANK,29)
  if(l)eyeGlass(window,l,index-3)
 }
}
function shell(f,l){
 const draw=(x,X,h,c)=>{
  const w=X-x,middle=(x+X)/2
  f.flat(middle,.002,6.133,w,12.473,c,M.LIMESTONE)
  f.box(middle,h+.041,6.177,w,.087,12.431,roomTone,M.STUCCO,48)
  if(!l)return
  const n=Math.round(w/.813)
  for(let i=1;i<n;i++)f.flat(x+i*w/n,.003,6.118,.008,12.467,0x9d978c,M.STONE)
  for(let j=0;j<14;j++)f.flat(middle,.004,.69+j*.848,w,.009,0xa7a297,M.STONE)
 }
 draw(left,wall,high,floor)
 draw(wall,right,low,0xbfb4a6)
 const w=wall-left,e=right-aisle
 f.box(left-.038,high*.5,5.223,.079,high,10.667,matte,M.STUCCO,15)
 f.box(right+.036,low*.5,5.859,.087,low,11.736,roomTone,M.STUCCO,15)
 f.box(wall-w/2,high*.5,10.577,w,high,.223,matte,M.STUCCO,15)
 f.box(aisle+e/2,low*.5,11.565,e,low,.194,stone,M.STUCCO,15)
 f.box((aisle+wall)/2,high*.5,11.512,aisle-wall,high,2.864,roomTone,M.STUCCO)
 let start=0
 for(let [a,b]of eyePortals){
  if(a>11.1)break
  const mid=(aisle+wall)/2,d=aisle-wall
  f.box(mid,high/2,(a+start)*.5,d,high,a-start,matte,M.STUCCO)
  f.box(mid,3.281,(a+b)/2,d,1.691,b-a-.004,matte,M.STUCCO,61)
  if(l)for(let x of [wall-.009,aisle+.009]){
   f.box(x,2.431,(a+b)/2,.063,.052,b-a+.085,walnut,M.MAPLE)
   for(let z of [a+.014,b-.014])f.box(x,1.218,z,.063,2.434,.074,walnut,M.MAPLE)
  }
  start=b
 }
 // Close the inner faces of the exterior piers. Keep the contact wall
 // behind each glazed storefront sill narrow enough for the display.
 for(let [u,U,d]of eyePiers){
  let x=(u+U)/2,w=U-u,H=u<37?high:low
  f.box(x,H*.5,.066+d*.46,w,H,d-.027,matte,M.STUCCO,15)
  if(l)f.box(x,.061,d-.006,w+.018,.117,.092,walnut,M.PLANK)
 }
 f.box(32.759,3.769,.096,7.769,.743,.219,stone,M.STUCCO,63)
 f.box(38.837,2.892,.104,3.166,.544,.218,roomTone,M.STUCCO,63)
 f.flat(38.839,.006,.816,1.717,1.107,0x3e4756,M.FABRIC)
 // Upper recess of the former gallery windows.
 if(l){
  for(let u of [30.594,34.652]){
   f.box(u,3.019,.105,2.978,.739,.198,matte,M.STUCCO,61)
   f.box(u,2.642,.184,3.01,.041,.187,oak,M.MAPLE)
  }
  f.box((left+wall)/2,3.869,10.31,w,.343,.313,matte,M.STUCCO)
  f.box((left+wall)/2,3.672,10.261,w,.019,.139,lamp,M.GLOW,48)
  f.box(left+.099,3.921,5.287,.208,.351,10.047,matte,M.STUCCO)
  f.box(left+.201,3.733,5.288,.042,.024,10.031,lamp,M.GLOW,48)
  f.box(wall-.082,3.913,5.283,.211,.348,10.054,matte,M.STUCCO)
  f.box(wall-.171,3.746,5.286,.042,.023,10.032,lamp,M.GLOW,48)
  f.box(32.761,.061,10.429,7.738,.119,.083,walnut,M.MAPLE)
  f.box(38.817,.061,11.43,3.202,.12,.111,walnut,M.MAPLE)
 }
}
function spot(f,x,y,z){
 f.pole(x,z,y-.158,.146,.062,grey,m,.059,9)
 f.pole(x,z,y-.172,.015,.056,lamp,M.GLOW,.057,9)
}
function lighting(f,l){
 for(let x of [30.623,34.515]){
  f.box(x,4.068,5.252,.072,.091,10.172,0x4a4946,m)
  for(let z of [1.319,2.731,4.918,6.311,8.5,10.014])spot(f,x,4.073,z)
 }
 for(let x of [29.851,35.598])for(let z of [2.17,5.274,8.127]){
  const q=f.sub(x,z)
  q.pole(0,0,4.066,.059,.105,ice,m,.109,13)
  q.pole(0,0,4.059,.008,.095,lamp,M.GLOW,.095,13)
 }
 for(let z of [1.345,3.669,6.102,8.589,10.823]){
  f.pole(38.842,z,3.114,.053,.18,porcelain,m,.177,14)
  f.pole(38.842,z,3.102,.014,.154,lamp,M.GLOW,.155,14)
 }
 if(l)for(let [x,z]of fittings){
  const v=f.sub(x,z)
  v.pole(0,0,2.601,1.521,.005,brass,m)
  v.pole(0,0,2.367,.242,.043,brass,m,.044,9)
  v.pole(0,0,2.306,.042,.498,0x986d46,m,.501,39)
  v.pole(0,0,2.275,.027,.482,lamp,M.GLOW,.482,39)
  v.pole(0,0,2.264,.091,.413,0xded4bd,m,.415,34)
  v.pole(0,0,2.346,.012,.406,0x897559,m,.406,34)
  for(let s of sides)v.beam([0,2.611,0],[s*.404,2.362,0],.008,.007,brass,m)
 }
}

function seat(q,k,soft,l){
 const c=soft?azure:0x638080
 if(soft){
  q.box(0,.363,-.058,.668,.189,.618,c,M.FABRIC)
  q.box(0,.67,-.29,.65,.537,.118,c,M.FABRIC)
  for(let s of sides){
   q.box(s*.315,.492,-.01,.087,.306,.638,c,M.FABRIC)
   q.box(s*.314,.684,-.053,.077,.037,.593,walnut,M.MAPLE)
   for(let z of [-.229,.225])q.pole(s*.237,z,.003,.316,.025,walnut,M.PLANK,.032,7)
   q.pole(s*.312,-.277,.658,.219,.043,0x546d71,M.FABRIC)
  }
  return
 }
 q.pole(0,0,.011,.044,.276,grey,m,.24,16)
 q.pole(0,0,.054,.283,.051,brass,m,.047,8)
 q.box(0,.362,-.024,.467,.069,.411,timber,M.MAPLE)
 q.box(0,.406,.011,.454,.085,.369,navy,M.FABRIC)
 q.ball(0,.431,0,.248,navy,M.FABRIC,.044,.206,l?14:8)
 for(let s of sides){
  q.pole(s*.186,-.207,.329,.497,.013,iron,m,.014,7)
  q.pole(s*.191,.002,.365,.02,.011,brass,m,.011,6)
 }
 q.beam([0,.632,-.239],[0,.86,-.286],.441,.083,timber,M.MAPLE)
 q.box(0,.774,-.251,.407,.166,.071,c,M.FABRIC)
 if(l)q.box(0,.855,-.277,.44,.018,.082,brass,m)
}
function standGlass(q,l){
 q.pole(0,0,.003,.018,.096,grey,m,.091,11)
 q.pole(0,0,.018,.214,.007,brass,m,.008,8)
 q.disk(0,.277,.003,.103,.128,0xbabfbc,M.CHROME,24)
 q.ring(0,.277,.005,.104,.129,.009,brass,m,26,0,TAU)
 if(l){
  q.sub(0,0,pi).disk(0,.277,.004,.104,.129,walnut,m,22)
  for(let s of sides)q.pipe([s*.119,.161,0],[s*.119,.309,0],.004,brass,m)
 }
}
function fitting(q,l,i){
 for(let s of sides){
  q.box(.567*s,.341,0,.072,.666,.611,walnut,M.MAPLE)
  q.box(.567*s,.059,0,.081,.097,.617,brass,m)
 }
 q.box(0,.704,0,1.456,.084,.826,oak,M.MAPLE)
 q.box(0,.755,0,1.474,.021,.847,white,M.TRAVERTINE)
 if(!l)return
 standGlass(q.sub(.494,.112,-.678,.765),l)
 const v=q.sub(-.435,-.038,-.191)
 v.box(0,.789,0,.412,.049,.294,timber,M.MAPLE)
 v.flat(0,.815,0,.395,.259,0xc7b594,M.FABRIC)
 for(let s of sides){
  framePair(v.sub(s*.092,.041,.05*s,.817),l,3721+i*7+s,false,i===0?4:2)
  framePair(v.sub(s*.092,-.066,.122*s,.817),l,3549+i*2+s,false,i===0?2:9)
 }
 const r=q.sub(.188,-.114,.193)
 r.flat(0,.767,0,.157,.229,ice,M.MATTE)
 for(let j=0;j<8;j++)r.flat(-.009,.768,-.052+j*.016,.116,.004,0x94a3a6)
 r.pipe([.119,.774,.113],[.126,.773,-.037],.006,brass,m)
 const p=q.sub(.018,.117,-.103)
 p.ball(0,.787,0,.088,navy,M.FABRIC,.021,.043,11)
 p.box(0,.777,0,.133,.021,.071,azure,M.FABRIC)
 if(l===2)sign(p,0,.785,.043,.073,.008,'PALO ALTO EYES',ice)
}
function office(q,l,num){
 q.box(0,1.188,.044,1.086,2.379,.081,walnut,M.MAPLE)
 q.box(0,1.154,.091,.975,2.267,.033,oak,M.MAPLE)
 q.box(0,1.44,.112,.719,1.279,.021,0xd1d8d3,M.GLASS)
 q.front(0,1.448,.127,.641,1.196,0xc5c8bc,M.GLAZE)
 if(l){
  q.box(.357,.971,.142,.053,.187,.033,grey,m)
  q.box(.297,.983,.184,.161,.019,.032,brass,m)
  q.box(-.719,1.522,.086,.22,.23,.044,navy,m)
  sign(q,-.717,1.526,.112,.134,.117,num,ice)
 }
}
function rear(f,l){
 const q=f.sub(32.741,10.449,pi)
 office(q.sub(-.186,0),l,'1')
 office(f.sub(38.676,11.45,pi),l,'2')
 // A low panel of oak battens wraps the waiting alcove.
 const s=q.sub(1.731,.083)
 s.box(0,1.367,0,2.944,2.737,.131,timber,M.MAPLE)
 if(l){
  for(let i=-18;i<=18;i++)s.box(i*.076,1.372,.073,.041,2.742,.038,oak,M.MAPLE)
  s.box(0,1.976,.105,2.327,.597,.062,navy,M.MATTE)
  eyesLogo(s.sub(0,.14,0,1.975),l,2.099)
 }
 const k=q.sub(-1.768,.345)
 k.box(0,.477,0,1.593,.891,.47,walnut,M.MAPLE)
 k.box(0,.952,0,1.667,.07,.541,white,M.TRAVERTINE)
 k.box(0,1.789,-.294,1.687,1.627,.039,navy,m)
 if(!l)return
 // Lettering as artwork rather than a calibrated examination chart.
 for(let [i,t]of ['E','P F','L O A','P A L O','A L T O','E Y E S'].entries()){
  const scale=.27*Math.pow(.769,i)
  sign(k,0,2.361-.286*i+.011*i*i,-.269,scale*t.length*.763,scale,t,ice,'Sans',723,6)
 }
 for(let i=0;i<8;i++){
  k.box(-.414+i*.069,1.076,.006,.053,.17,.079,i%3===0?white:blue,M.MATTE,29)
  k.front(-.414+i*.069,1.111,.047,.044,.035,i%3===0?blue:white,m)
 }
 k.pole(.46,.076,.989,.206,.081,ice,M.STONE,.117,11)
 for(let j=0;j<12;j++){
  const x=.46+.17*sin(j),v=.076+.093*cos(j)
  k.beam([.46,1.188,.076],[x,1.379+.081*sin(3*j),v],.048,.012,j%3?0x4a7050:0x6b8755,M.MATTE)
 }
}
function stationScreen(f,l){
 f.box(0,.025,0,.178,.039,.09,grey,m)
 f.box(0,.174,0,.034,.274,.06,grey,m)
 f.box(0,.359,0,.453,.259,.043,iron,m)
 f.front(0,.363,.024,.43,.233,0x8c9a9f,M.GLASS)
 if(l){
  f.front(-.021,.394,.027,.331,.123,0xccd8da,M.MATTE)
  f.front(-.149,.399,.03,.064,.089,azure,M.MATTE)
  for(let i=0;i<6;i++)f.front(.002,.427-i*.012,.031,.161,.007,grey,m)
  f.box(0,.017,.226,.297,.019,.118,0x44464a,m)
 }
}
function reception(f,l){
 const r=rng(22039),u=f.sub(40.401,2.554,pi/2)
 u.box(0,1.061,.045,2.738,2.117,.134,navy,m)
 for(let i=0;i<3;i++){
  const p=u.sub(-.872+i*.864,.113)
  p.box(0,1.442,.021,.751,.922,.068,brass,m)
  p.front(0,1.442,.059,.708,.879,stone,M.MATTE)
  // Geometric lens studies occupy three frames opposite the entry.
  if(l){
   const blue=i===1?0x417d97:navy
   p.disk(-.074,1.388,.064,.251,.258,blue,M.MATTE,34)
   p.disk(.077,1.473,.065,.216,.233,i?0xc78959:0x6798bb,M.MATTE,39)
   p.ring(.011,1.373,.066,.211,.221,.012,lamp,m,32,0,TAU)
  }
 }
 u.box(0,.432,.195,2.827,.754,.394,oak,M.MAPLE)
 u.box(0,.834,.221,2.853,.049,.427,white,M.TRAVERTINE)
 if(l)for(let i=0;i<4;i++){
  const q=u.sub((i-1.5)*.536,.287)
  for(let j of [-1,0,1]){
   const p=q.sub(j*.141,.052,-j*.031)
   p.box(0,.919,0,.119,.116,.071,(i+j)%2?ice:blue,m)
   p.front(0,.923,.038,.094,.027,(i+j)%2?blue:ice,m)
  }
 }
 const margin=f.sub(40.363,8.579,pi/2)
 margin.box(0,1.534,.061,5.7,2.992,.147,0xd1d6ce,M.STUCCO)
 if(l){
  for(let j=-2;j<=2;j++){
   const q=margin.sub(j*1.04,0)
   q.box(0,.547,.196,.966,.984,.464,oak,M.MAPLE)
   q.box(0,1.062,.194,.992,.069,.482,matte,M.TRAVERTINE)
   for(let s of sides){
    q.box(s*.224,.541,.444,.439,.844,.022,timber,M.MAPLE)
    q.box(s*.062,.804,.463,.017,.173,.025,brass,m)
   }
   for(let i=0;i<3;i++){
    const y=1.231+i*.293
    q.box(0,y,.217,.992,.034,.269,white,M.MATTE)
    for(let k=-3;k<=3;k++){
     const i2=(i+j+Math.floor(k*.38)+8)%5
     if((k===2||k===-2)&&r()<.34)continue
     const h=r.b(.13,.193),c=[azure,ice,white,blue,0x5b91b3][i2],x=k*.13
     const u=q.sub(x,r.b(.199,.256),r.b(-.065,.065))
     const ink=c===white||c===ice?navy:white
     u.box(0,y+.017+.5*h,0,.115,h,.145,c,M.MATTE,29)
     u.front(0,y+h*.74,.075,.089,.029,ink,m)
     if(l===2){
      u.front(0,y+.046,.076,.115,.013,[blue,azure,0xaf585b,0x56aba9,0x8463a3][i2],m)
      u.front(.015,y+.067,.076,.041,.008,ink,m)
      u.disk(-.031,y+.072,.077,.011,.012,ink,m,8)
     }
    }
   }
  }
 }
 for(let [i,z] of stations.entries()){
  const q=f.sub(39.626,z)
  q.box(0,.512,0,1.284,.939,.608,walnut,M.MAPLE)
  q.box(0,1.006,0,1.298,.066,.665,white,M.TRAVERTINE)
  q.pole(-.632,0,.028,.949,.309,navy,m,.308,19)
  q.pole(-.644,0,.972,.071,.332,white,M.TRAVERTINE,.333,21)
  if(l){
   const p=q.sub(-.299,.041,i===1?pi:.131,1.042)
   if(i!==2)stationScreen(p,l)
   else standGlass(p,l)
   if(!i){
    q.sub(.094,0,pi).front(0,.668,.306,.965,.246,navy,m)
    q.box(-.641,1.057,-.137,.229,.04,.211,iron,m)
    q.box(-.652,1.133,-.127,.128,.123,.113,navy,m)
    const u=q.sub(-.647,-.187,pi)
    u.front(0,1.134,.005,.104,.059,0x6b9e92,M.GLAZE)
    for(let j=-1;j<=1;j++)u.front(j*.024,1.091,.007,.013,.011,[0xa86d6a,0x8e855c,0x88a87a][j+1],M.MATTE)
    sign(q.sub(.094,0,pi),0,.665,.31,.754,.078,'CHECK IN',white,'Sans',665,6)
   }
  }
 }
 if(l){
  const p=f.sub(40.364,4.768,pi/2)
  p.box(0,1.448,.096,1.422,.903,.146,ice,M.STONE)
  eyesLogo(p.sub(0,.172,0,1.456),l,1.288,true)
  for(let [k,z]of [6.209,8.614,10.271].entries()){
   const q=f.sub(40.09,z,pi/2)
   q.box(0,2.331,.034,1.539,.318,.074,navy,m)
   sign(q,0,2.33,.077,1.233,.101,['RECEPTION','CONTACT LENSES','PICK UP'][k],ice,'Sans',547,4)
  }
 }
}

export function clinic(b,l){
 const f=insideEye(b)
 shell(f,l)
 if(!l)return
 lighting(f,l)
 displays(f,l)
 turntable(f.sub(33.325,7.556),l)
 for(let [i,[x,z]]of fittings.entries())fitting(f.sub(x,z),l,i)
 eyeSeats(b,(q,k,soft)=>seat(q,k,soft,l))
 rear(f,l)
 reception(f,l)
}
