// Apple Stanford Shopping Center, the low pavilion at 379. The datum is
// the middle of the glazed front. Negative z goes under the skylight.
import {M,pi,tint,hypot,ceil} from '../palette.js'
import {appleFrame,applePerimeter,survey} from './anchors.js'
import {install,block} from './structures.js'
import {range} from '../stanfordMall/axis.js'
import {emblem,doorkit,device,campaign,cases} from '../university340.js'
import {sign} from '../atlas.js'
import {ribbon} from './appleArt.js'
import {glass} from '../display.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {fill} from '../stanfordMall/retail.js'
import {drifts} from '../stanfordMall/flowers.js'

const glassHalf=16.002,unit=2.286,front=9.144,service=1.524
const height=5.229,cap=6.694,inside=19.812
const white=0xf4f4eb,stainless=0xb0b2ae,steel=0x606564,black=0x242528
const jade=0x486a68,aluminum=0xbabcbb,stone=0xe8e4d9,dark=0x686768
const oak=0xe6b877,gold=0xd6a66b,feet=0x302f2c,blue=0x2064aa
const both=[-1,1],width=18.288
const panel=(f,x,w,b,t,z,c)=>f.front(x,(b+t)*.5,z,w,t-b,c,M.LIMESTONE)

function curtain(q,n,l){
 const W=n*unit
 // The side faces have a pair of leaves occupying the middle panel.
 // The wide front has a separate transom, a logo and four glass fins.
 for(let s of both){
  doorkit(q,s,l,unit*.5)
  glass(q,s*(W*.25+unit*.25),W*.5-unit*.5-.008,.011,height-.009,0,.392)
  q.box(s*unit*.5,height*.5,-.008,.025,height,.029,jade,M.METAL)
  q.box(s*(W*.25+unit*.25),.032,0,(W-unit)*.5,.049,.042,steel,M.METAL)
 }
 glass(q,0,unit-.024,3.063,height,0,.344)
 q.box(0,3.068,0,unit,.022,.037,steel,M.METAL)
 q.box(0,height-.013,0,W,.034,.084,steel,M.METAL)
 for(let j=0;j<=n;j++){
  const x=(j-n*.5)*unit
  if(!x)continue
  const f=q.sub(x,-.036,pi/2)
  q.box(x,height*.5,0,.014,height,.017,jade,M.METAL)
  if(j===0||j===n||!l)continue
  if(n>5||Math.abs(x)>unit+.005){
   glass(f,-.175,.377,.014,height-.011,0,.286)
   f.box(-.352,height*.5,0,.016,height,.021,jade,M.METAL)
   for(let y of [.117,height-.113]){
    f.box(-.172,y,0,.354,.165,.049,aluminum,M.METAL)
    if(l===2)for(let s of both)f.box(-.17+.12*s,y,0,.037,.041,.055,steel,M.METAL)
   }
  }
 }
 if(n>5){
  emblem(q.sub(0,-.407),l,.00521,4.118)
  for(let x of [-.27,.27])q.pole(x,-.317,4.607,.616,.013,stainless,M.CHROME,.013,6)
 }
}
function portals(plan,q){
 for(let [f,n]of [[q,14],[q.sub(glassHalf,-front/2,-pi*.5),4],[q.sub(-glassHalf,-front/2,pi*.5),4]]){
  const w=(n-1)*unit*.5
  install(plan,f,curtain,n,n*unit*.515)
  for(let s of both){
   block(plan,f.sub(s*(unit+w)*.5,0),w,.074)
   block(plan,f.sub(s*unit*.5,-.562),.065,1.154,.04)
  }
  install(plan,f,(f,_,l)=>{
   f.flat(0,.019,-.502,2.447,.979,0x60605a,M.FABRIC)
   if(l)for(let j=-12;j<=12;j++)f.flat(j*.086,.023,-.503,.003,.911,0x474748,M.METAL)
  },null,1.946)
 }
}
// A thin knife edge, with the steel rising towards the stone core.
// A continuous soffit returns past the glass by one bay on three sides.
function foil(f,_,l){
 const minX=-width,X=width,z=-front,Z=unit,Y=height+.61,T=height+.087
 const p=(x,y,z)=>f.p(x,y,z)
 const quad=(a,b,c,d,m)=>f.b.quad(p(...a),p(...b),p(...c),p(...d),m,M.METAL)
 quad([minX,height,z],[X,height,z],[X,height,Z],[minX,height,Z],stainless)
 quad([minX,height,Z],[X,height,Z],[X,T,Z],[minX,T,Z],aluminum)
 quad([minX,T,Z],[X,T,Z],[X-5,Y,Z-5],[minX+5,Y,Z-5],0xd5d5ce)
 quad([minX+5,Y,Z-5],[X-5,Y,Z-5],[X-5,Y,z],[minX+5,Y,z],0x93918a)
 for(let s of both){
  let x=X*s,u=x-5*s
  quad([x,height,z],[x,height,Z],[x,T,Z],[x,T,z],aluminum)
  quad([x,T,z],[x,T,Z],[u,Y,Z-5],[u,Y,z],stainless)
 }
 if(!l)return
 for(let j=-8;j<8;j++){
  const x=(j+.5)*unit
  f.box(x,height-.027,-3.422,unit-.017,.038,11.412,Math.abs(x)<16?0xeae9dd:0xb5b4ad,M.METAL,32)
  if(Math.abs(x)>16)continue
  for(let z of [-1.665,-4.592,-7.377]){
   const g=f.sub(x,z)
   for(let dx of [-.148,.148])soffitLamp(g,dx,height+.019,0,l,steel,.064)
  }
 }
 for(let k=-7;k<=7;k++){
  f.box(k*unit,height-.031,-3.428,.017,.072,11.413,0x434747,M.METAL)
  if(l===2)for(let z of [-1.166,-3.522,-6.193,-7.91])f.box(k*unit,height-.067,z,.069,.012,.098,steel,M.METAL)
 }
 f.box(0,height-.027,1.143,31.973,.056,2.278,aluminum,M.METAL,32)
}
function skylight(q,_,l){
 // The two roofs are separate. Thin steel beams run over the service
 // hall. The front floor is shaded even in the middle of the day.
 const h=6.282,d=front
 q.flat(0,h,0,32.087,9.273,0x79ff00,78,[0,0,1,1])
 for(let j=-7;j<=7;j++){
  const x=j*unit
  q.box(x,h-.204,0,.116,.393,d+.086,0xd1d2ce,M.METAL)
  q.box(x,h+.018,0,.154,.042,d+.093,0x555857,M.METAL)
  if(l){
   q.box(x,h-.391,0,.133,.066,d+.079,steel,M.METAL)
   q.box(x,h-.428,0,.033,.019,8.972,0xfff2d4,M.GLOW)
   for(let z of [-3.039,-.004,2.993])soffitLamp(q,x,h-.34,z,l,aluminum,.067)
  }
 }
 for(let s of both){
  q.box(0,h-.151,s*4.53,32.252,.43,.142,steel,M.METAL)
  q.box(0,h+.068,s*4.533,32.365,.061,.174,aluminum,M.METAL)
 }
}
function cladding(q,[w,h],l){
 const n=ceil(w/1.587),rows=ceil(h/.817)
 if(!l)return
 for(let j=0;j<n;j++)for(let i=0;i<rows;i++){
  const x=w*((j+.5)/n-.5)
  panel(q,x,w/n-.011,h*i/rows+.006,h*(i+1)/rows-.006,.012,tint(stone,1-.009*((j*9+i*2)%5)))
 }
}
function recess(q,[w,h],l){
 q.box(0,1.54,.033,w,2.456,.081,0xb4b1ab,M.METAL)
 q.box(0,.872,.354,w,.109,.693,oak,M.MAPLE)
 q.box(0,2.849,.235,w,.138,.452,stone,M.STUCCO)
 if(!l)return
 for(let i=0;i<9;i++){
  const f=q.sub(w*((i+.5)/9-.5),.482,0,.932)
  device(f,l,(i+h)%3,(i+h)%4)
 }
 for(let s of both)q.box(w*.5*s,1.74,.091,.026,2.107,.177,steel,M.METAL)
 q.front(0,2.051,.077,w-.019,1.442,white,M.LIT,ribbon(h))
 q.box(0,2.775,.102,w,.032,.043,0xffedca,M.GLOW)
}
function shell(plan,q){
 function wall(x,z,w,d){
  const f=q.sub(x,z)
  block(plan,f,w,d)
  install(plan,f,(g,_,l)=>g.box(0,cap/2,0,w,cap,d,stone,M.LIMESTONE),null,hypot(w,d)*.512)
 }
 wall(0,-21.2185,36.576,2.813)
 for(let s of both){
  wall(s*17.145,-15.24,unit,9.144)
  wall(s*16.57,-9.906,3.436,service)
 }
 wall(0,-9.906,25.098,service)
 for(let z of [-9.144,-10.668]){
  const f=q.sub(0,z,z===-9.144?0:pi)
  for(let s of both){
   install(plan,f.sub(s*16.57,0),cladding,[3.436,cap],2.192)
   install(plan,f.sub(s*10.137,0),cladding,[4.819,cap],2.789)
  }
  install(plan,f.sub(0,0,0,2.911),cladding,[15.434,cap-2.918],8.127)
 }
 for(let s of both){
  install(plan,q.sub(s*width,-15.884,-s*pi/2),cladding,[13.461,cap],7.034)
  const p=q.sub(13.699*s,-9.902)
  install(plan,p,(f,_,l)=>{
   f.box(0,4.823,0,2.317,3.742,1.524,stone,M.LIMESTONE)
   f.box(0,2.938,0,2.335,.073,1.494,0xcccbc4,M.METAL)
   if(l)for(let x of both)soffitLamp(f,.54*x,2.935,0,l,steel,.064)
  },null,1.614)
 }
 // Faceted product panoramas above the front and consultation bars.
 for(let j=-2;j<=2;j++){
  const f=q.sub(j*4.547,-front)
  install(plan,f,recess,[4.533,j+2],2.75)
  block(plan,f.sub(0,.316),4.547,.667)
 }
 for(let j=-2;j<=2;j++){
  const p=q.sub(j*4.57,-inside)
  install(plan,p,(f,j,l)=>{
   f.box(0,1.403,.046,4.56,2.488,.089,0x938475,M.MAPLE)
   f.box(0,.276,.208,4.534,.552,.42,0x8e8880,M.METAL)
   if(l)for(let k=0;k<5;k++)f.box(0,.669+k*.262,.121,4.551,.042,.106,stainless,M.METAL)
   cases(f.sub(0,.087),4.531,l,j%2)
   f.box(0,2.748,.095,4.557,.084,.316,0xffefd4,M.GLOW)
  },j+2,2.647)
  block(plan,p.sub(0,.209),4.57,.418)
 }
 for(let s of both){
  const p=q.sub(s*glassHalf,-15.24,s*pi/2)
  install(plan,p,(f,_,l)=>{
   f.box(0,1.442,.182,7.595,2.661,.366,0xb5b7b5,M.METAL)
   for(let x of both)cases(f.sub(x*1.883,.371),3.767,l,x>0?1:0)
   f.box(0,2.813,.254,7.62,.082,.493,white,M.GLOW)
  },null,4.223)
  block(plan,p.sub(0,.262),7.578,.536)
 }
 for(let s of both){
  const p=q.sub(13.466*s,-inside)
  install(plan,p,(f,_,l)=>{
   f.box(0,1.349,.056,1.53,2.691,.107,0x989b98,M.METAL)
   f.box(0,1.352,.127,1.429,2.593,.043,0xb1b3ad,M.METAL)
   f.box(.548,1.01,.161,.099,.263,.09,dark,M.METAL)
   sign(f,0,1.869,.157,.557,.071,'Employees',white,'Sans',460,1)
  },null,1.562)
 }
 install(plan,q,foil,null,20.81)
 install(plan,q.sub(0,-15.24),skylight,null,17.676)
}

function stool(q,l,c=feet){
 q.pole(0,0,.641,.037,.171,c,M.MAPLE,.176,l===2?18:9)
 q.pole(0,0,.685,.021,.162,c,M.VINYL,.161,13)
 for(let i=0;i<4;i++){
  const p=q.sub(0,0,pi*.5*i)
  p.beam([.103,.656,.103],[.157,0,.157],.023,.027,c,M.METAL)
  if(l)p.pipe([.132,.201,.132],[.132,.201,-.132],.012,c,M.METAL,.012,6)
 }
}
function maple(q,[w,d,h,k,c,chairs],l){
 q.box(0,h-.042,0,w,.084,d,c,M.MAPLE)
 for(let s of both)for(let a of both){
  let p=q.sub((w*.5-.073)*s,(d*.5-.073)*a)
  p.box(0,(h-.083)/2,0,.142,h-.083,.142,c,M.MAPLE)
  if(l)p.box(0,.014,0,.143,.028,.143,0x967149,M.MAPLE)
 }
 q.box(0,h-.111,0,w-.151,.062,d-.144,tint(c,.918),M.MAPLE)
 if(!l)return
 const n=w>4?12:w<1.58?1:k<2?5:4
 if(k>=0){
  q.flat(0,h+.001,0,w-.19,.082,0xba8d62,M.MAPLE)
  for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5)*.946
   q.flat(x,h+.003,0,.143,.056,0x947455,M.MAPLE)
   for(let s of both){
    const p=q.sub(x,d*.261*s,s<0?pi:0,h+.002)
    device(p,l,k,j+(s+1)*3)
    if(k===0&&l===2){
     p.box(-.13,.053,-.058,.063,.105,.017,white,M.MATTE)
     p.front(-.13,.071,-.048,.048,.009,0x9e9990)
    }
   }
  }
 }
 if(chairs){
  for(let s of both)for(let j=0;j<chairs;j++){
   const x=(j+.5-chairs*.5)*.739
   stool(q.sub(x,s*(d*.5+.236)),l)
  }
 }
}
function bar(q,_,l){
 const w=13.372
 q.box(0,.504,0,w-.271,.946,.616,gold,M.MAPLE)
 q.box(0,.982,0,w,.089,.89,oak,M.MAPLE)
 q.box(0,.075,0,w-.294,.146,.641,0x88715b,M.METAL)
 if(!l)return
 q.box(0,2.671,-.411,20.171,.083,.107,steel,M.METAL)
 q.box(0,2.686,-.338,20.163,.053,.061,0xffefd5,M.GLOW)
 for(let j=-2;j<=2;j++){
  const t=q.sub(j*4.018,-.412)
  t.box(0,2.022,0,4.014,1.236,.082,white,M.MATTE)
  t.front(0,2.024,.044,3.99,1.216,white,M.LIT,campaign((j+3)%3))
 }
 sign(q,0,3.271,-.41,1.714,.213,'Genius Bar',steel,'Sans',541,2)
 for(let j=-8;j<=8;j++){
  const f=q.sub(j*.752,.627)
  stool(f,l)
  if(j%2===0)device(q.sub(j*.742,-.022,0,1.029),l,j%4===0?2:1,j+9)
  q.box(.745*j,1.222,-.366,.723,.354,.035,0xb7b8b6,M.METAL)
  q.box(.745*j,1.168,-.319,.702,.039,.056,stainless,M.CHROME)
 }
}
function merchandise(plan,q){
 const table=(x,z,type,w=3.048,chairs=0)=>{
  const f=q.sub(x,z),d=1.372,h=chairs?.979:.852
  install(plan,f,maple,[w,d,h,type,type%2===0?oak:gold,chairs],w*.514+1.494)
  block(plan,f,w,d+(chairs?.748:0),.031)
 }
 const products=[[0,1,0,1,2,4],[4,0,1,2,2,3]]
 for(let j=0;j<6;j++){
  let x=(j-2.5)*4.572
  for(let i=0;i<2;i++)table(x,-3.048-i*3.048,products[i][j])
  table(x,-16.764,j===2||j===4?2:-1,3.048,4)
 }
 for(let s of both){
  table(11.43*s,-13.77,s===1?3:2)
  table(7.62*s,-13.77,1,1.372,1)
 }
 table(0,-13.77,-1,9.144,12)
 const g=q.sub(0,-11.083,pi)
 install(plan,g,bar,null,10.549)
 block(plan,g.sub(0,.211),13.416,1.224,.026)
 for(let [x,z,k,a,s]of [
  [-11.986,-1.957,21,-1.316],[-10.788,-4.246,22,1.731,1],
  [-6.331,-1.947,37,-1.891],[-6.672,-4.206,32,1.664],[-1.986,-4.216,33,1.733,1],
  [2.89,-7.313,34,1.891],[-3.016,-7.198,36,1.641],[3.553,-1.92,25,-1.924],
  [6.834,-1.844,23,-1.461,1],[7.55,-1.942,24,-1.869],[10.484,-7.136,26,1.277],
  [-13.761,-6.683,34,.862,1],[-9.471,-17.085,26,2.776],[-12.311,-18.683,38,-1.644],
  [9.822,-18.559,37,-1.181],[14.753,-15.668,27,.113],[5.881,-13.619,29,-.741,1],
  [3.042,-15.201,28,.614,1],[-8.682,-13.386,30,-.214]
 ])plan.stand(q.sub(x,z,a),k,s?blue:undefined)
 for(let [x,z]of [[-12.616,-4.572],[-4.2,-4.572],[3.627,-4.572],[9.917,-4.572],[0,-1.472],[-12.824,-12.251],[12.309,-13.115]])
  plan.light(...survey(q,x,z),4.29,.634)
}
// Two low stainless steel planters with a clear line from the plaza
// through the outer and inner table aisles. Three panel joints per bay.
function bed(f,_,l){
 f.box(0,.141,0,11.417,.281,1.679,0x949a94,M.METAL)
 f.box(0,.303,0,11.428,.104,1.688,0xc0c1ba,M.METAL)
 f.flat(0,.357,0,11.317,1.553,0x635249,M.SOIL)
 if(l)for(let s of both)for(let i=-4;i<=4;i++)
  f.box(i*1.192,.203,s*.844,.008,.292,.009,0x83847b,M.METAL)
 for(let i=-2;i<=2;i++)drifts(f,2.243*i,.362,0,2.226,1.489,l,3,1023+i,.372)
}
function apron(plan,q){
 const outline=range(-width,-22.625,width,10.183)
 fill(plan,q,outline,0xa7a197,M.AGGREGATE,2.472)
 // Individual setts at the front become half-size tiles under glass.
 for(let [z,r,d,n,m]of [[-9.911,32,19.813,42,26],[5.091,36.576,10.182,16,8]]){
  install(plan,q.sub(0,z),(f,_,l)=>{
   if(!l)return
   for(let i=0;i<n+1;i++)f.flat((i/n-.5)*r,.004,0,.009,d,dark,M.STONE)
   for(let i=0;i<m+1;i++)f.flat(0,.005,(i/m-.5)*d,r,.012,dark,M.STONE)
  },null,.512*hypot(r,d))
 }
 for(let s of both){
  const b=q.sub(10.282*s,7.371)
  block(plan,b,11.433,1.726)
  install(plan,b,bed,null,6.044)
 }
}
export function appleStanford(plan){
 const q=appleFrame(null)
 plan.envelope(applePerimeter.map(v=>survey(q,...v)),'#c3c5bd')
 apron(plan,q)
 shell(plan,q)
 portals(plan,q)
 merchandise(plan,q)
}
