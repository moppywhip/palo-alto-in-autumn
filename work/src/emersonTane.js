// 461 and 471 Emerson share a two-storey shell. The sushi bar is
// freestanding behind the short row of tables. X points toward University.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {silver,paper,bronze,iron,reveal} from './millwork.js'
import {glazing,entry,glass,room,tablet,counter} from './display.js'
import {pots} from './garden.js'

const start=-38.532,h=pi*.5,dark=0x272927,black=0x1f201d,walnut=0x744629,oak=0xb07641
const bisque=0xd5b587,pine=0xb58153,linen=0xf6e4c0,ash=0xa1998b,plum=0x783a34
const width=5.822,deep=11.417,floor=.162
const tables=[[-1.691,1.726,24,22],[-1.691,3.978],[.216,2.273],[.216,4.372,33,27]]
const stools=[-2.016,-1.232,-.448,.336,1.12]
export function taneGuests(at){
 const f=new Frame(null,9.15,start,h,floor)
 for(let [x,d,a,b]of tables)if(a){
  at(f,x,-d-.64,h-.016,0,a)
  at(f,x,-d+.64,-h+.033,0,b)
 }
 at(f,2.401,-3.076,1.728,1,26)
 at(f,-.112,-8.691,h-.088,1,25)
 for(let j of [0,1,4])at(f,stools[j],-6.729,-h+.131-.066*j,3,23+2*j)
}
function chair(f,l,high){
 let y=high?.719:.426
 for(let s of [-1,1]){
  f.beam([s*.178,.005,-.184],[s*.161,y,-.141],.044,.043,black,M.METAL)
  f.beam([s*.178,.005,.181],[s*.161,y,.147],.044,.043,black,M.METAL)
  if(l===2)f.box(s*.171,.199,0,.021,.027,.351,dark,M.METAL)
 }
 f.box(0,y,0,.417,.068,.386,high?walnut:oak,M.PLANK)
 if(high)f.box(0,.226,.172,.351,.027,.025,iron,M.METAL)
 else{
  for(let x of [-.161,.161])f.beam([x,y,-.16],[x,y+.449,-.227],.032,.035,black,M.METAL)
  f.box(0,y+.393,-.215,.395,.137,.032,oak,M.PLANK)
 }
}
function serving(f,l,r,k){
 f.box(0,.011,0,.336,.017,.237,dark,M.STONE)
 f.box(0,.022,0,.314,.008,.22,0x393b35,M.STONE)
 f.pole(-.231,-.068,.003,.112,.041,black,M.STONE,.039,9)
 if(!l)return
 for(let i of [-1,1])f.box(.192+i*.007,.012,.018,.008,.01,.228,bisque,M.PLANK)
 if(l<2)return
 if(!k){
  f.box(0,.04,0,.207,.028,.088,linen,M.FABRIC)
  return
 }
 for(let j=0;j<6;j++){
  const x=(j%3-1)*.09,z=(j<3?-.046:.046)
  f.pole(x,z,.028,.055,.04,black,M.MATTE,.043,7)
  f.pole(x,z,.082,.005,.039,paper,M.MATTE,.038,7)
  f.box(x,.094,z,.047,.018,.035,r.pick([0xe97f23,0x8cbd4d,0xd8aa32,0xc5342a,0x526336]),M.MATTE)
 }
}
function diningTable(f,l,r,a){
 f.box(0,.739,0,1.147,.077,.762,oak,M.PLANK)
 f.box(0,.357,0,.118,.682,.119,black,M.METAL)
 f.box(0,.028,0,.537,.044,.463,iron,M.METAL)
 for(let d of [-1,1]){
  chair(f.sub(0,d*.64,d>0?pi+.041:-.012),l,false)
  serving(f.sub(0,d*.211,d>0?0:pi,.779),l,r,a)
 }
 f.pole(.474,0,.778,.116,.047,dark,M.STONE,.047,8)
 f.pole(.474,0,.893,.066,.035,black,M.STONE,.026,8)
}
function liveEdge(f,l,r){
 // Thick end grain changes colour and depth across both faces.
 const w=4.642
 for(let j=0;j<9;j++){
  let y=.263+j*.117,p=-w/2
  for(let k=0;k<4;k++){
   const X=k===3?w/2:(w*((k+1)/4-.5)+r.b(-.351,.317))
   f.box((X+p)/2,y,-.487,X-p-.005,.112,.08,r.pick([0x49302a,0x583428,0x683923,0x80452d,0x472d1f]),M.PLANK)
   p=X
  }
 }
 const n=23,d=w/n,y=1.131
 for(let j=0;j<=n;j++){
  if(!j)continue
  let x=-w/2+d*(j-1)
  function pt(i,Y){
   return f.p(x+d*i,Y,.091+.046*sin((j-1+i)*.923)+.021*cos((j-1+i)*2.63))
  }
  f.b.quad(pt(0,y),pt(1,y),f.p(x+d,y,-.777),f.p(x,y,-.777),pine,M.PLANK)
  f.b.quad(pt(0,y-.106),pt(1,y-.106),pt(1,y),pt(0,y),r.pick([0xb57742,0xb5733b,0xad7035,0xba7d47]),M.PLANK)
  if(l===2&&j%9<3){
   const offset=([x,y,z])=>[x-.002,y,z]
   f.b.tri(offset(pt(0,y)),offset(pt(1,y-.079)),offset(pt(1,y)),0x94542f,M.PLANK)
  }
 }
 f.box(0,1.062,-.498,w-.01,.132,.876,walnut,M.PLANK)
 f.box(0,1.274,-.626,w,.216,.535,oak,M.PLANK)
 f.box(0,1.386,-.628,w+.018,.049,.582,silver,M.METAL)
}
function bar(t,l,r){
 const f=t.sub(-.478,-7.26)
 liveEdge(f,l,r)
 if(!l)return
 // Glazed cold case behind the edge of the counter, stainless rails,
 // dividers, chilled ingredients and warm downlight on the working side.
 let p=f.sub(0,-.623,0,1.417)
 p.box(0,.362,0,4.389,.062,.476,0x5f655d,M.METAL)
 p.box(0,.319,.116,4.249,.033,.066,0xffe6b5,M.GLOW)
 for(let x of [-2.173,-.725,.725,2.173])p.box(x,.202,.21,.038,.374,.052,silver,M.METAL)
 glass(p,0,4.304,.006,.347,.215,.192)
 for(let j=0;j<11;j++){
  let x=.376*(j-5)
  p.box(x,.053,.008,.329,.105,.347,0xb9bbb6,M.METAL)
  let c=r.pick([0xf2b659,0xc84a35,0x759037,0xbd612b,0x617033,0xe7d8b4])
  p.box(x,.111,.026,.311,.033,.298,c,M.MATTE)
  if(l===2)for(let i=0;i<10;i++)p.box(x+r.b(-.111,.113),.139,r.b(-.117,.11),.085,.042,.056,tint(c,r.b(.86,1.134)),M.MATTE)
 }
 for(let j=0;j<stools.length;j++){
  let x=stools[j]
  chair(t.sub(x,-6.729,pi+(2-j)*.026,floor),l,true)
  serving(t.sub(x,-7.412,0,1.131),l,r,[0,1,4].includes(j))
 }
 for(let j=-1;j<=1;j++){
  const x=1.376*j,b=2.409+j*.12
  f.pole(x,-.309,b+.558,3.207-b-.558,.009,black,M.METAL)
  f.pole(x,-.309,b,.569,.057,black,M.METAL,.059,9)
  f.pole(x,-.309,b-.012,.017,.049,0xffeacc,M.GLOW,.049,10)
 }
}
function cubbies(t,l,r){
 const back=t.sub(0,-9.935)
 back.box(0,1.767,-.13,width-.141,3.211,.261,ash,M.PLANK)
 for(let j=-10;j<=10;j++)back.box(.263*j,1.711,.013,.26,3.063,.042,tint(ash,r.b(.921,1.057)),M.PLANK)
 counter(back.sub(0,.382),5.28,1.07,.589,pine,0x797267)
 for(let side of [-1,1]){
  const p=back.sub(1.272*side,.198)
  for(let i=0;i<4;i++)p.box(0,1.358+i*.536,0,2.421,.046,.303,bisque,M.PLANK)
  for(let i=0;i<3;i++){
   for(let s of [-1,1])p.box(s*1.18,1.629+i*.536,0,.043,.498,.297,bisque,M.PLANK)
   let x=side*(i===1?.304:-.362)
   p.box(x,1.631+i*.536,0,.039,.516,.276,bisque,M.PLANK)
   if(l===2)for(let j=0;j<6;j++){
    let u=(j-2.5)*.385,y=1.38+i*.536
    if(Math.abs(u-x)<.137||r()<.443)continue
    if(r()<.351){
     p.pole(u,0,y,.127,.069,paper,M.STONE,.097,8)
     for(let k=0;k<7;k++)p.ball(u+.091*cos(k),y+.187+.045*sin(k*1.902),.087*sin(k),.067,r.pick([0x45613a,0x588341,0x526734]),M.MATTE,.082,.064,5)
    }else{
     const col=r.pick([0x353625,0x53412c,0x202522,0x364735,0x293865])
     p.pole(u,0,y,.259,.058,col,M.GLASS,.052,7)
     p.pole(u,0,y+.242,.135,.023,col,M.GLASS,.022,7)
     p.front(u,y+.12,.055,.088,.15,r.pick([paper,linen,0xcbb47e]))
     p.front(u,y+.109,.056,.028,.081,iron)
    }
   }
  }
 }
}

function dining(t,l){
 room(t,width,3.327,deep,ash,0x99978e,0x42382f,floor,.319)
 const r=rng(4461)
 cubbies(t,l,r)
 bar(t,l,r)
 if(!l)return
 const side=t.sub(-width/2,-5.193,-h)
 side.box(0,1.636,.036,9.533,2.991,.092,0x563323,M.PLANK)
 for(let i=0;i<43;i++){
  const x=(i-21)*.217
  side.box(x,1.81,.091,.207,3.061,.061,r.pick([0x8b6341,0x915538,0x784527,0x65482d]),M.PLANK)
 }
 const left=side.sub(-2.965,.138)
 for(let j=-4;j<=4;j++){
  const p=left.sub(j*.392,0)
  p.box(0,1.816,.071,.047,2.966,.137,pine,M.PLANK)
  if(j<4){
   let y=1.475+.311*((j+4)%4)
   p.box(.196,y,.073,.339,.031,.164,pine,M.PLANK)
   p.pole(.205,.079,y+.015,.281,.057,0x384531,M.GLASS,.039,8)
   p.pole(.205,.079,y+.271,.105,.021,0x373827,M.GLASS,.021,7)
   p.front(.205,y+.16,.138,.09,.143,paper)
  }
 }
 for(let [x,d,a]of tables)diningTable(t.sub(x,-d,0,floor),l,r,a)
 for(let j=-14;j<=14;j++)t.box(j*.186,3.273,-5.044,.104,.113,9.373,oak,M.PLANK)
 for(let j=0;j<3;j++)for(let s of [-1,1]){
  let x=1.189*s,z=-1.513-j*1.974
  t.pole(x,z,3.051,.206,.062,black,M.METAL)
  t.pole(x,z,3.039,.013,.049,0xffedca,M.GLOW)
 }
 const opposite=t.sub(width/2,-4.943,h)
 for(let i=0;i<28;i++){
  let x=(i-13.5)*.319
  opposite.box(x,1.719,.014,.314,3.108,.042,tint(ash,r.b(.871,1.111)),M.PLANK)
 }
 const register=t.sub(2.357,-2.414)
 counter(register,.969,1.241,.508,ash,black)
 tablet(register,.014,.082,1.245,l)
 let k=t.sub(2.143,-6.283)
 counter(k,1.352,1.497,.544,oak,walnut)
 k.pole(-.285,.015,1.499,.352,.147,0xd7d5ca,M.STONE,.134,9)
 for(let i=0;i<22;i++){
  let x=-.285+.337*cos(i),z=.257*sin(i),y=1.889+.287*cos(1.63*i)
  k.pipe([-.285,1.563,0],[x,y,z],.007,0x547035,M.MATTE,.005,4)
  k.ball(x,y,z,.079,r.pick([0x4f6433,0x52763c,0x7a933e,plum,paper]),M.FABRIC,.081,.052,6)
 }
}
export function taneRoom(q,l){
 const t=q.sub(start-q.z,0),wood=0x935b34
 dining(t,l)
 const p=reveal(t,0,width,.155,3.428,.297,wood,M.PLANK)
 entry(p,1.742,.009,1.423,3.044,walnut,l,461,false,2.413,.164)
 glazing(p,-.994,3.837,.658,3.159,3,iron,l,.033,2.671,.057,.274)
 t.box(-.984,.369,-.104,3.861,.605,.259,0x3a3933,M.STONE)
 for(let x of [-2.877,.98,2.715]){
  let w=x<2?.156:.474
  t.box(x,1.691,-.141,w,3.041,.345,wood,M.PLANK)
  if(l)t.box(x,1.651,.037,w-.076,2.94,.021,walnut,M.PLANK)
 }
 t.box(0,3.453,.098,5.877,.883,.369,0x32342f,M.PLANK)
 sign(t,-.149,3.459,.301,1.724,.429,'TANE',0xffefd0,'Sans',510,16,true,true)
 t.front(-.333,3.705,.313,.183,.021,0xffddb3,M.GLOW)
 sign(t,1.742,3.456,.301,1.942,.193,'VEGAN IZAKAYA',paper,'Narrow',530,13)
 for(let i=0;i<8;i++)t.box(-2.763+i*.097,1.603,-.046,.055,2.903,.167,wood,M.PLANK,29)
 for(let z of [-.04,.097])t.pole(2.671,z,.665,2.291,.119,wood,M.PLANK)
 if(!l)return
 t.pole(.584,.22,2.209,.699,.194,0xf7d798,M.GLOW,.183,13)
 for(let j=0;j<=6;j++)t.pole(.584,.22,2.209+.116*j,.016,.195,bronze,M.METAL,.195,13)
 t.pole(.584,.22,2.894,.129,.104,black,M.METAL,.104,9)
 pots(t,-2.465,.388,rng(461),l,.84,0x516342,.139)
 t.pipe([.943,2.951,.049],[2.526,2.951,.049],.027,dark,M.METAL)
 for(let j=0;j<5;j++){
  const x=1.187+j*.279,g=t.sub(x,.059,Math.sin(j)*.061)
  g.box(0,2.724,0,.271,.48,.026,0x41403b,M.FABRIC)
  for(let i=-1;i<=1;i++)g.box(i*.097,2.708,.014,.025,.447,.009,0x45443e,M.FABRIC)
 }
}
export function officeLobby(q,l){
 const v=q.sub(.293,0)
 const wall=0xdeceb5,stone=0xe4dfd0,patina=0x474b4c
 const t=reveal(v,0,2.449,.151,3.486,.961,stone)
 room(v,2.466,3.364,6.922,wall,0xa79d8e,0xe6ddc9,.162,.955)
 entry(t,0,.035,2.326,3.469,patina,l,'',true,2.537,.164,true)
 t.box(0,2.938,.103,.79,.297,.029,patina,M.METAL)
 sign(t,0,2.938,.119,.653,.218,'471',paper,'Sans',603,7)
 const side=v.sub(1.216,-3.472,h)
 const rear=v.sub(0,-7.859)
 rear.box(.019,1.441,.074,1.667,2.554,.118,0x705e4a,M.METAL)
 for(let i of [-1,1])rear.box(i*.359,1.384,.118,.708,2.404,.038,0x9e9584,M.METAL)
 rear.box(0,2.821,.073,.272,.109,.046,dark,M.METAL)
 sign(rear,0,2.821,.098,.092,.063,'1',0xff672f,'Narrow',640,4,true)
 rear.box(.983,1.305,.071,.166,.344,.051,silver,M.METAL)
 rear.disk(.983,1.306,.104,.029,.029,0x704d39,M.METAL,9)
 side.box(0,1.292,.062,1.541,1.279,.127,dark,M.METAL)
 if(!l)return
 for(let j=0;j<5;j++){
  v.pole(0,-1.403-j*1.46,3.314,.053,.107,silver,M.METAL,.109,11)
  v.pole(0,-1.403-j*1.46,3.311,.012,.092,0xffebc3,M.GLOW,.089,9)
 }
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  const x=(i-1)*.491,y=.839+.3*j
  side.box(x,y,.139,.471,.287,.061,silver,M.METAL)
  side.front(x,y+.097,.175,.349,.02,black)
  side.disk(x+.178,y-.041,.176,.023,.023,iron,M.METAL,8)
 }
 const box=v.sub(-1.695,.505)
 box.box(0,1.169,.011,.361,2.051,.029,0x8e8d87,M.METAL)
 for(let s of [-1,1]){
  let y=1.164+.498*s
  box.box(0,y,.022,.327,.956,.023,0xbdbbad,M.METAL)
  box.box(.114,y,.043,.031,.125,.016,patina,M.METAL)
  for(let i=-2;i<=2;i++)box.front(.003,y+.317+i*.038,.036,.251,.015,0x807f79,M.METAL)
 }
 box.front(-.023,1.62,.037,.146,.078,0xa34b38)
 const f=v.sub(-1.206,-.368,-h)
 f.box(0,1.409,.037,.279,.462,.077,patina,M.METAL)
 f.front(0,1.508,.079,.181,.129,black)
 for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)f.front(i*.046,1.252+j*.043,.08,.034,.028,silver)
}
