// Public aisles and furniture estimated from the six Palo Alto gallery
// photos. X points at Emerson, Z at University in this part of town.
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,sin,cos,rng,tint,round,abs,clamp} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glass,tablet} from './display.js'
import {silver,paper,bronze,iron} from './millwork.js'
import {river,cane,flowers,ceilingBouquet} from './lotus.js'

const base=.162
const cream=0xf4e6d1,dark=0x40281f,teak=0xa96339,bamboo=0xe1ba7b,leather=0xe7d6b8
const slate=0x332623,legs=0x47291b,metal=0x888880,brass=0xc89a5b
const staffColor=0x232022
const ice=0xf7eae2,green=0x3c492d,ink=0x362114
const p0=b=>new Frame(b,0,0,0,base)
const fullSeat=(f,n)=>{
 // Frame facing the table, seat surface at 44.5 cm.
 if(n===0)return f.sub(0,-.594,0)
 if(n===1)return f.sub(0,.594,pi)
 if(n===2)return f.sub(-.579,0,-pi/2)
 return f.sub(.579,0,pi/2)
}
function seating(b,desk,seat){
 const p=p0(b)
 function add(f,type,i,people=0){
  desk(f,type,i,people)
  const place=(q,k,kind=0)=>seat(q,kind,i,k,!!(people&1<<k))
  if(type===0||type===1){
   for(let j=0;j<2;j++)place(fullSeat(f,j),j)
   if(type===0)place(fullSeat(f,3),3)
  }
  if(type===2||type===3){
   place(fullSeat(f,3),3,type===3?2:0)
   place(fullSeat(f,2),2,type===3?0:2)
  }
  if(type===4)for(let j=0;j<4;j++){
   let q=f.sub((j&1?.316:-.316),j>1?.642:-.642,j>1?pi:0)
   place(q,j,2)
  }
 }
 add(p.sub(-23.05,-12.963),2,0,12)
 add(p.sub(-23.05,-15.682),2,1,0)
 add(p.sub(-20.713,-12.779,.249),0,2,11)
 add(p.sub(-20.648,-15.516,-.164),0,3,0)
 add(p.sub(-18.382,-12.798,-.112),1,4,3)
 add(p.sub(-18.445,-15.389,.136),1,5,0)
 for(let i=0;i<6;i++){
  add(p.sub(-10.414,-19.716-i*2.201),3,6+i,[12,0,12,4,0,12][i])
  add(p.sub(-13.491,-19.936-i*2.294),4,12+i,[3,15,0,6,0,13][i])
 }
 for(let i=0;i<10;i++){
  const v=p.sub(-16.417,-21.189-.964*i,pi/2,.262)
  seat(v,1,18+i,0,[1,2,5,7].includes(i))
 }
}
const lobby=b=>p0(b).sub(-13.498,-16.141,-pi/4)
const line=b=>p0(b).sub(-17.514,-25.479,-pi/2)
export function hanoiSolids(g){
 const p=p0(null)
 const rect=(x,z,w,d,r=.068)=>g.rect(p,x,z,w,d,r)
 // The back of house has no entrance from the dining room.
 rect(-16.751,-37.126,15.137,6.852)
 rect(-21.197,-25.485,6.326,16.72)
 rect(-17.721,-18.556,.898,2.353)
 rect(-17.529,-25.48,1.092,10.789)
 rect(-16.208,-16.11,1.786,.784)
 rect(-23.803,-14.503,.595,5.721)
 rect(-9.65,-25.242,.615,13.662)
 rect(-13.49,-25.679,1.554,13.609)
 rect(-16.697,-30.871,.338,.351)
 rect(-16.697,-20.095,.338,.351)
 g.rect(lobby(null),0,0,2.925,1.079)
 seating(null,(f,t)=>{
  if(t===4)return
  if(t<2)g.post(f,0,0,.452)
  else g.rect(f,0,0,.861,.933)
 },(q,k)=>{
  if(k===2)return
  g.rect(q,0,0,.458,.492,.065)
 })
}
export function hanoiPeople(guest){
 const types=[32,23,28,21,33,24,31,26,30,25,34,27,29,20,35,22]
 let n=2
 seating(null,()=>{},(q,t,i,j,on)=>{
  if(on){
   const k=types[(n++)%types.length]
   guest(q,0,0,pi/2,0,k,k===27?.91:.976)
  }
 })
 const v=p0(null)
 guest(lobby(null),.83,.206,pi/2,0,33,.979)
 guest(lobby(null),.051,.216,pi/2+.211,0,21,.991)
 guest(v,-16.232,-16.925,1.531,2,35,.956,staffColor)
 guest(v,-16.536,-15.204,-1.353,2,30,1)
 guest(v,-18.884,-22.363,.077,3,32,.978,staffColor)
 guest(v,-18.823,-26.646,.013,1,27,1,staffColor)
 guest(v,-18.94,-29.979,-2.941,3,23,1,cream)
 guest(v,-21.728,-18.507,-1.6,3,34,1,cream)
}
function hoop(q,X,Y,Z,w,h,r,c,N=16){
 let start=[X+w,Y,Z]
 for(let j=1;j<=N;j++){
  let a=j*TAU/N,last=[X+w*cos(a),Y+h*sin(a),Z]
  q.pipe(start,last,r,c,M.MAPLE,r,6);start=last
 }
}
function chair(v,t,l){
 if(t===2)return
 const stool=t===1
 v.pole(0,0,.364,.073,.236,legs,M.MAPLE,.232,14)
 v.pole(0,0,.415,.043,.231,stool?green:leather,M.FABRIC,.222,16)
 if(stool){
  v.box(0,.859,-.24,.471,.056,.04,legs,M.MAPLE)
  for(let i=0;i<4;i++)v.box(0,.539+i*.114,-.237,.434,.048,.038,legs,M.MAPLE)
  if(l===2)for(let j=0;j<16;j++){
   let a=j*TAU/16,k=a+TAU/16
   v.pipe([.226*sin(a),.042,.226*cos(a)],[.226*sin(k),.042,.226*cos(k)],.017,iron,M.METAL,.017,5)
  }
 }else{
  v.front(0,.727,-.224,.413,.481,paper,M.SIGN,cane())
  v.sub(0,-.227,pi).front(0,.727,0,.413,.481,paper,M.SIGN,cane())
  if(l===2){
   hoop(v,0,.727,-.225,.205,.232,.023,legs,17)
   hoop(v,0,.727,-.224,.183,.211,.006,bamboo,17)
  }
 }
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   const x=s*.139,X=s*.169,z=d*.144,Z=d*.179
   v.beam([X,stool?-.259:0,Z],[x,.436,z],.035,.038,legs,M.MAPLE)
  }
  if(stool)v.beam([s*.147,.356,-.132],[s*.211,.894,-.24],.042,.043,legs,M.MAPLE)
  else v.pipe([s*.123,.401,-.143],[s*.158,.573,-.22],.016,legs,M.MAPLE,.028,6)
 }
}


function pho(v,l,i){
 const a=v.sub(0,.218,i*.294)
 const dish=0xebe8d5
 a.pole(0,0,.001,.031,.069,dish,M.STONE,.085,12)
 a.pole(0,0,.031,.064,.082,dish,M.STONE,.129,14)
 a.pole(0,0,.091,.016,.128,0x597d81,M.STONE,.13,16)
 a.pole(0,0,.102,.012,.13,dish,M.STONE,.13,16)
 a.pole(0,0,.114,.001,.119,0xb67831,M.MATTE,.119,16)
 if(l===2){
  let r=rng(i+185.21)
  for(let j=0;j<12;j++){
   let t=j*2.3996,R=.028*r.b(1,3)
   let x=cos(t)*R,z=sin(t)*R
   if(j%3)a.ball(x,.119,z,.028,r.pick([0x90a84d,0x80934c,0xefcd80,0xd19368,0x984323]),M.MATTE,.009,.021,5)
   else{
    for(let d of [-1,1]){
     let u=a.sub(x,z,d*.154+t)
     u.pipe([-.03,.118,.019],[.022,.121,-.021],.003,0xefd497,M.MATTE,.003,5)
     u.pipe([.022,.121,-.021],[.038,.121,.007],.003,0xefd497,M.MATTE,.003,5)
    }
   }
  }
  for(let d of [-1,1])a.pipe([-.139,.117,-.031+d*.007],[.141,.128,.031+d*.007],.004,legs,M.MAPLE,.006,6)
  // The porcelain spoon, a side of herbs and a small tea glass.
  a.pipe([.081,.119,-.039],[.152,.164,-.067],.007,dish,M.STONE,.011)
  v.pole(-.164,.187,.003,.103,.033,i%2?0xd3cab2:0xb87f4c,M.MATTE,.041,8)
  v.pole(-.164,.187,.102,.007,.041,cream,M.STONE,.04,8)
  if(i%2)v.pole(-.154,.187,.106,.086,.003,teak,M.PLANK)
 }
}
function condiments(f,l){
 f.box(0,.047,0,.226,.094,.116,teak,M.MAPLE)
 f.box(.038,.131,0,.122,.076,.061,0xe9e8de,M.FABRIC)
 for(let j=0;j<9;j++){
  let x=-.074+.019*(j%3),z=-.014+.012*(j/3|0)
  f.pipe([x,.074,z],[x*.961,.218+.034*sin(j),z+.014],.005,dark,M.PLANK,.005,4)
 }
 for(let s of [-1,1]){
  const x=.16*s
  f.pole(x,0,.003,.118,.031,s>0?0xa9321b:0x532211,M.STONE,.034,8)
  f.pole(x,0,.121,.044,.035,s>0?0x93ab54:0xb25829,M.MATTE,.011,9)
 }
}
function roundTable(q,t,i,people,l){
 const w=t===4?1.344:.805
 if(t<2){
  q.pole(0,0,.69,.064,.44,teak,M.MAPLE,.441,26)
  q.pole(0,0,.751,.006,.438,i%3?0xca8a55:0xb47150,M.MAPLE,.437,26)
 }else{
  q.box(0,.706,0,w,.068,.891,dark,M.MAPLE)
  q.box(0,.737,0,w+.011,.037,.907,t===4?bamboo:0xdab17d,M.MAPLE)
 }
 let p=q.sub(0,0,0,.757)
 for(let s of t===4?[-1,1]:[0]){
  q.pole(s*.432,0,0,.697,.054,iron,M.METAL,.049,8)
  q.pole(s*.432,0,.016,.038,.225,iron,M.METAL,.222,12)
 }
 if(l===2){
  if(t>=2)condiments(t===4?p.sub(.534,0,-pi/2):p.sub(0,.347),l)
  else if(people)condiments(p.sub(-.317,0,pi/2),l)
 }
 for(let j=0;j<4;j++)if(people&(1<<j)){
  let q=t===4?p.sub(j&1?.306:-.306,0,j>1?0:pi):p.sub(0,0,[pi,0,pi/2,-pi/2][j])
  pho(q,l,i*4+j)
 }
}
function panels(f,len,h,l){
 let r=rng(len*h)
 const w=.47
 f.box(0,h*.5,-.056,len,h,.117,teak,M.MAPLE)
 f.box(0,.062,.017,len,.124,.069,0x2b1e1d,M.MATTE)
 f.box(0,h+.002,-.021,len+.02,.042,.184,0x41322d,M.STONE)
 if(l===2){
  for(let i=0;i<6;i++){
   let x=0
   while(x<len){
    const d=Math.min(len-x,r.b(.41,1.001)),a=(h-.131)/6
    f.box(x+d/2-len/2,.122+a*(i+.5),.012,d-.004,a-.007,.014,tint(teak,r.b(.81,1.339)),M.MAPLE)
    x+=d
   }
  }
 }
}
function banquette(f,len,l){
 panels(f,len,1.085,l)
 let n=round(len/.66)
 f.box(0,.203,.229,len,.387,.502,legs,M.MAPLE)
 for(let j=0;j<n;j++){
  let q=f.sub(((j+.5)/n-.5)*len,0)
  q.box(0,.419,.28,len/n-.009,.089,.506,leather,M.FABRIC)
  q.box(0,.695,.091,len/n-.008,.466,.133,leather,M.FABRIC)
  q.box(0,.931,.096,len/n-.006,.022,.146,teak,M.MAPLE)
  if(l===2)q.box(0,.468,.273,len/n-.021,.011,.49,cream,M.FABRIC)
 }
}
function booth(q,l){
 for(let j of [-1,1]){
  let f=q.sub(0,j*.991,j>0?pi:0)
  banquette(f,1.478,l)
  f.box(0,.589,-.123,1.499,1.093,.062,teak,M.MAPLE)
  for(let s of [-1,1])f.box(s*.73,.247,.285,.023,.412,.498,teak,M.MAPLE)
 }
}
function waiting(v,l){
 panels(v.sub(0,-.218),2.924,1.108,l)
 v.box(0,.509,-.38,2.94,1.056,.241,teak,M.MAPLE)
 v.box(0,1.101,-.348,2.977,.062,.434,slate,M.STONE)
 v.box(0,.213,.106,2.918,.352,.687,0xe4c298,M.MAPLE)
 v.box(0,.431,.123,2.882,.113,.649,0xe5d9c6,M.FABRIC)
 v.box(0,.721,-.113,2.892,.498,.124,leather,M.FABRIC)
 for(let s of [-1,1]){
  v.box(s*1.369,.561,.033,.162,1.102,.925,teak,M.MAPLE)
  v.box(s*1.369,1.103,.041,.201,.059,.979,slate,M.STONE)
  v.box(s*1.36,1.18,-.348,.021,.124,.046,metal,M.METAL)
 }
 glass(v,0,2.738,1.131,1.537,-.33,.193)
 v.box(0,1.538,-.33,2.749,.016,.019,silver,M.METAL)
}
function host(q,l){
 // Two heights at the host stand. Book, queue tablet and orchid stems.
 q.box(0,.43,0,1.761,.824,.763,teak,M.MAPLE)
 panels(q.sub(0,.312),1.77,.878,l)
 for(let i of [-1,1])panels(q.sub(i*.812,0,-i*pi/2),.75,.861,l)
 q.box(0,.885,0,1.816,.051,.803,cream,M.STONE)
 panels(q.sub(.361,.009),1.048,1.27,l)
 q.box(.367,1.274,-.038,1.078,.049,.372,dark,M.MAPLE)
 tablet(q,.415,-.296,.913,l)
 q.box(-.532,.918,0,.412,.016,.294,dark,M.MAPLE)
 q.box(-.533,.931,-.003,.389,.017,.278,paper,M.FABRIC)
 for(let i=0;i<6;i++)q.box(-.534,.939,i*.031-.078,.323,.002,.002,legs)
 let a=q.sub(.591,.011,0,1.303)
 a.pole(0,0,0,.194,.061,cream,M.STONE,.073,11)
 const r=rng(78559)
 for(let i=0;i<11;i++){
  let x=r.b(-.191,.176),z=r.b(-.076,.098),y=r.b(.239,.619)
  a.pipe([0,.149,0],[x,y,z],.002,0x52562c,M.PLANK,.003,4)
  flowers(a,x,y,z,.119,l,r,true)
 }
}
function landscape(p,l){
 const v=p.sub(-24.076,-14.493,-pi/2)
 v.box(0,1.571,0,5.673,3.271,.073,cream,M.STUCCO)
 v.box(0,2.107,.055,5.401,1.858,.046,legs,M.MAPLE)
 v.front(0,2.107,.083,5.334,1.796,paper,M.POSTER,river())
 banquette(v.sub(0,.089),5.517,l)
}


function backsplash(p,W,H,l){
 p.box(0,H/2,-.104,W,H,.188,0xb5aea3,1)
 if(l!==2)return
 // Offset white ceramic tile with a dark grout line.
 for(let j=0;j<H/.113-1;j++){
  let start=-W/2
  for(let i=0;start<W/2-.002;i++){
   let w=Math.min(W/2-start,i===0&&j%2?.135:.27)
   if(w>.012)p.box(start+w/2,(j+.5)*.113,.008,w-.006,.107,.034,0xece9da,M.MATTE,1)
   start+=w
  }
 }
}
function serving(f,l){
 const q=f.sub(0,0,0,.807)
 for(let j=-1;j<=1;j++){
  const a=q.sub(j*.761,0)
  const s=j===1?0xcebaa1:silver
  a.pole(0,0,0,.581,.261,s,M.CHROME,.261,19)
  a.pole(0,0,.582,.037,.278,silver,M.METAL,.281,19)
  a.pole(0,0,.62,.032,.28,silver,M.CHROME,.135,17)
  a.pole(0,0,.652,.037,.063,iron,M.METAL,.057,9)
  for(let k of [-1,1])a.box(.296*k,.482,0,.11,.092,.156,iron,M.METAL)
 }
}
function oak(q,l){
 // The ceiling of the pass is lined in timber and inset with pairs of lamps.
 q.box(0,3.033,-.244,11.603,.425,2.466,teak,M.MAPLE)
 if(l===2){
  for(let j=0;j<14;j++)q.box(0,2.816,.891-.174*j,11.585,.019,.169,tint(teak,1+.166*sin(32*j)),M.MAPLE)
 }
 q.box(0,2.841,.926,11.625,.149,.149,teak,M.MAPLE)
 for(let j of [-1,1]){
  q.box(j*5.745,2.838,-.163,.213,.187,2.297,teak,M.MAPLE)
  q.box(j*5.395,1.411,.806,.306,2.822,.331,teak,M.MAPLE)
  if(l===2)for(let k=0;k<19;k++)q.box(j*5.395,.1+.145*k,.806,.319,.132,.349,tint(teak,1.012+.141*sin(k*22.09)),M.MAPLE)
 }
 for(let j=0;j<6;j++){
  let f=q.sub((j-2.5)*1.595,.487)
  f.box(0,2.792,0,.386,.04,.189,0x4f4134,17)
  for(let d of [-1,1]){
   f.pole(d*.085,0,2.767,.012,.068,0xffecc3,M.GLOW,.069,10)
  }
  f.pole(0,-1.308,2.788,.024,.054,0xffd390,M.GLOW,.058,9)
 }
}
function kitchen(p,l){
 const q=line(p.b)
 oak(q,l)
 panels(q.sub(0,.593),10.546,1.002,l)
 q.box(0,.524,0,10.619,1.036,1.181,teak,M.MAPLE)
 q.box(0,1.047,0,10.621,.063,1.237,dark,M.MAPLE)
 q.box(0,1.091,0,10.628,.042,1.252,bamboo,M.MAPLE)
 q.box(0,1.143,-.188,10.656,.046,.091,slate,M.STONE)
 glass(q,0,10.186,1.152,1.495,-.214,.154)
 q.box(0,1.499,-.214,10.194,.029,.034,silver,M.CHROME)
 for(let i=-2;i<=2;i++)q.box(i*2.549,1.302,-.214,.027,.357,.036,silver,M.METAL)
 for(let i of [1,2,5,7])pho(q.sub(-4.29+i*.964,.151,pi,1.112),l,i+9)
 for(let i of [-2,0,2])condiments(q.sub(i*1.927-.224,.037,0,1.112),l)
 // Steam pans and their lids, racks and stacks of bowls.
 q.box(0,.411,-.851,10.587,.83,.663,metal,M.METAL)
 for(let j=0;j<12;j++){
  const a=q.sub((j-5.5)*.813,-.853)
  a.box(0,.889,0,.773,.119,.583,silver,M.METAL)
  for(let s of [-1,1]){
   let v=a.sub(.191*s,0)
   v.box(0,.952,0,.316,.064,.461,iron,M.METAL)
   v.box(0,.981,0,.299,.035,.434,[0x7c4f32,0x839133,0x57642a,0xf3cf88,0xe6dfcb][(j+s+1)%5],M.MATTE)
   if(l===2){
    v.box(.012,1.027,-.194,.027,.02,.144,cream,M.STONE)
    v.box(.023,1.011,-.061,.076,.016,.126,cream,M.STONE)
   }
  }
  if(j%3===0)for(let k=0;k<6;k++)a.pole(.166,.459,.876+.041*k,.084,.094,cream,M.STONE,.136,12)
 }
 for(let j of [-1,1])q.box(j*5.271,1.311,-3.628,.224,3.344,5.632,cream,M.STUCCO)
 backsplash(q.sub(0,-5.332),10.368,3.344,l)
 q.box(0,.402,-4.789,10.552,.812,1.073,silver,M.METAL)
 for(let j of [-1,1])serving(q.sub(j*2.995,-4.76),l)
 q.box(0,2.291,-4.779,10.679,.394,1.091,silver,M.METAL)
 q.box(0,2.815,-4.979,10.681,.758,.659,metal,M.CHROME)
 q.box(0,2.064,-4.258,10.215,.067,.116,0xffe4bd,M.GLOW)
 for(let i=0;i<5;i++){
  let v=q.sub((i-2)*1.651,-1.4)
  v.box(0,2.22,-.091,1.613,.914,.095,0x221e1e,M.METAL)
  v.box(0,2.754,-.104,.076,.431,.091,iron,M.METAL)
  v.front(0,2.217,-.039,1.566,.868,i===2?0x20202c:0x342d26,M.GLASS)
  if(i===2){
   const uv=pic('chef185',285,161,(c,w,h)=>{
    c.fillStyle='#201f22';c.fillRect(0,0,w,h)
    const r=rng(9133)
    for(let j=0;j<3;j++){
     c.fillStyle=['#eee8c7','#c48f55','#ddd9b5'][j];c.beginPath();c.arc(59,76,54-j*9,0,TAU);c.fill()
    }
    for(let j=0;j<84;j++){
     let a=j*2.4,t=r.b(0,36)
     c.fillStyle=r.pick(['#77372a','#f0aa4d','#aabb67','#6b9136'])
     c.beginPath();c.ellipse(61+cos(a)*t,78+sin(a)*t,11,6,r()*pi,0,TAU);c.fill()
    }
    textFit(c,'PHỞ',196,64,91,41,'Sans',700,'#f2c572',7)
    textFit(c,'HÀ NỘI',196,105,112,23,'Sans',500,'#fff2d9',11)
   })
   v.front(0,2.218,-.027,1.557,.866,paper,M.LIT,uv)
  }
 }
 // Wrap the open noodle station back to the window-side tables.
 let v=p.sub(-21.126,-17.251)
 v.box(0,.571,0,5.92,1.146,.152,cream,M.STUCCO)
 v.box(0,2.798,0,5.92,1.086,.152,cream,M.STUCCO)
 v.box(0,1.144,.026,5.942,.097,.296,slate,M.STONE)
 v.box(0,.076,.051,5.949,.152,.124,legs,M.MAPLE)
 for(let k of [-1,1])v.box(k*2.683,1.47,0,.516,2.663,.154,cream,M.STUCCO)
 v.box(0,1.697,0,.037,1.127,.047,iron,M.METAL)
 glass(v,0,4.821,1.155,2.254,.003,.24)
 backsplash(v.sub(0,-2.714),5.991,3.382,l)
 v.box(0,.388,-2.262,5.896,.777,.904,silver,M.METAL)
 serving(v.sub(.192,-2.201),l)
 v.box(0,2.145,-2.167,4.587,.494,.779,silver,M.CHROME)
 v.box(0,1.892,-1.772,4.224,.038,.073,0xffe4ac,M.GLOW)
 let h=p.sub(-18.135,-18.555,-pi/2)
 h.box(0,1.608,0,2.762,3.316,.199,cream,M.STUCCO)
 h.box(0,.496,.407,2.351,.982,.834,teak,M.MAPLE)
 h.box(0,.987,.433,2.378,.078,.883,slate,M.STONE)
}


function vine(f,w,d,l,r){
 f.box(0,2.968,0,w,.057,d,0x26614f,M.METAL)
 const N=round(w/.213)
 for(let j=0;j<N;j++){
  let q=f.sub(w*((j+.5)/N-.5),0)
  if(l===2)q.box(0,2.921,0,.018,.085,d+.136,0x226152,M.METAL)
  for(let k=0;k<3;k++){
   let z=r.b(-.584,.584)*d,y=r.b(2.751,2.937)
   q.ball(0,y,z,.192,r.pick([0x4b6635,0x345337,0x214331,0x607038]),M.MATTE,r.b(.147,.233),.192,5)
   if(l===2){
    for(let m=0;m<6;m++){
     let a=r()*TAU
     let v=q.sub(.087*sin(a),z+.089*cos(a),a)
     const leaf=r.pick([0x4c7749,0x65752d,0x3d5c32,0x346131,0x99a55b,0x3d6124])
     v.b.quad(v.p(-.061,y-.179,.203),v.p(.039,y-.212,.218),v.p(.026,y-.113,.063),v.p(-.071,y-.064,.086),leaf,M.MATTE)
     v.b.tri(v.p(-.061,y-.179,.203),v.p(.039,y-.212,.218),v.p(0,y-.314,.277),leaf,M.MATTE)
    }
   }
   if(r()<.415)flowers(q,r.b(-.12,.12),y-.147,z+r.b(-.105,.105),r.b(.129,.261),l,r)
   if(j%3===0&&k===2){
    let len=r.b(.423,.731)
    q.pipe([0,y,z],[.154,y-len,z+.054],.009,green,0,.004,4)
    for(let j=0;j<4;j++)flowers(q,.154-j*.031,y-len+.119*j,z,.119+.016*j,l,r)
   }
  }
 }
}
function ceiling(p,footprint,l){
 let bowl=p.sub(-12.269,-14.528,0,-base)
 let hole=Array.from({length:44},(_,j)=>{
  let a=j*TAU/44
  return [bowl.x+2.109*sin(a),bowl.z+2.109*cos(a)]
 }).flat()
 // Downward surface with a real opening at the center of the turret.
 const b=p.b,j=b.vi
 b.poly([footprint,hole],3.471,0xf9edde,M.STUCCO)
 for(let i=j;i<b.vi;i++)b.n[i*4+1]=-126
 ceilingBouquet(bowl,l)
 let r=rng(129118)
 for(let x=-23.343;x< -9.875;x+=1.861){
  for(let z=-12.387;z> -33.414;z-=2.082){
   if(Math.hypot(x-bowl.x,z-bowl.z)<2.286||x< -16.1&&z< -17.33||x> -15.631&&x< -10.456&&z< -18.326)continue
   p.pole(x,z,3.272,.044,.103,0xc3b6a2,17,.103,9)
   p.pole(x,z,3.269,.009,.077,0xffe5c6,M.GLOW,.077,10)
  }
 }
 for(let i=0;i<6;i++){
  const v=p.sub(-12.574,-19.54-i*2.197)
  v.box(0,3.168,-.955,5.904,.303,.215,cream,M.STUCCO)
  for(let s of [-1,1]){
   v.box(s*2.94,3.138,0,.335,.353,2.234,cream,M.STUCCO)
   v.pole(s*2.934,-.31,2.929,.039,.058,0xffe8bc,M.GLOW,.063,9)
   v.box(s*2.003,3.048,0,.024,.295,.026,0x344328,M.METAL)
  }
  vine(v,4.611,.763,l,r)
 }
 vine(p.sub(-20.474,-17.27),5.312,.77,l,r)
 vine(p.sub(-17.829,-18.656,-pi/2),2.875,.67,l,r)
 for(let i of [-1,1]){
  const v=p.sub(-19.525,-14.297+i*1.31)
  v.box(0,3.251,0,6.313,.044,.043,iron,17)
  for(let x of [-2.681,-2.32,-.341,.621,1.98,2.335]){
   v.pole(x,0,3.146,.141,.036,iron,17,.036,7)
   v.pole(x,0,3.143,.009,.027,0xffdfa1,M.GLOW,.021,8)
  }
 }
 for(let [x,z] of [[-18.56,-14.09],[-15.35,-15.503],[-16.196,-31.959],[-16.261,-23.062],[-16.164,-18.313],[-21.531,-12.253]]){
  p.box(x,3.294,z,.493,.029,.437,silver,M.METAL)
  if(l===2)for(let j=-5;j<=5;j++)p.box(x,3.271,z+j*.034,.451,.014,.023,metal,M.METAL)
 }
}
function back(p,l){
 const v=p.sub(-13.702,-33.791)
 v.box(0,1.637,-.096,9.207,3.332,.285,cream,M.STUCCO)
 panels(v,9.067,.914,l)
 for(let i of [-1,1]){
  v.box(i*2.483,1.087,.064,1.112,2.208,.115,legs,M.MAPLE)
  v.box(i*2.483,1.042,.137,.941,2.092,.063,ice,M.MATTE)
  v.box(i*2.483,1.589,.179,.275,.278,.029,slate,M.METAL)
  v.box(i*2.483-.31,.985,.229,.133,.029,.131,silver,M.CHROME)
  if(l===2)sign(v,i*2.483,1.589,.206,.218,.118,'WC',paper,'Sans',540)
 }
 for(let i=-1;i<=1;i++){
  const q=v.sub(.806*i,.103)
  q.box(0,1.883,0,.714,1.173,.063,legs,M.MAPLE)
  q.box(0,1.883,.041,.669,1.115,.032,0xfff1cb,1)
  q.disk(0,1.929,.068,.288,.288,[0xb22421,0xc47a4c,0x427067][i+1],M.FABRIC,28)
  q.ring(0,1.929,.07,.254,.254,.011,cream,0,26,0,TAU)
  sign(q,0,1.93,.081,.322,.198,['PHỞ','HÀ','NỘI'][i+1],paper,'Sans',780)
 }
}
export function diningRoom(b,l,footprint){
 const p=p0(b)
 b.poly([footprint],base,0xe6d8c2,M.TERRAZZO)
 ceiling(p,footprint,l)
 back(p,l)
 landscape(p,l)
 banquette(p.sub(-9.454,-25.321,pi/2),13.423,l)
 host(p.sub(-16.208,-16.11),l)
 waiting(lobby(b),l)
 kitchen(p,l)
 seating(b,(q,t,i,k)=>{
  if(t===4)booth(q,l)
  roundTable(q,t,i,k,l)
 },(q,t)=>chair(q,t,l))
}

