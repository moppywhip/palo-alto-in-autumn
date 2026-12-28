// Brownstone and brick building beside 400 University. The upper floors
// are continuous across the offices and the kitchen showroom. The two
// small light courts are cut into different levels of the side walls.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {glazing,entry} from './display.js'
import {silver} from './millwork.js'
import {letters,wall,vault,openings,sides,frameWindow} from './eastMasonry.js'
import {indoorra,step} from './indoorra.js'
import {west,east,front,rear,end,shoulder,split,wing,width} from './university432Plan.js'

const brick=0x9d5e43,returnWall=0xa26447,grout=0x744936,rose=0xb3876e,stone=0xb28161
const frame=0x332c25,bronze=0x533b2c,gold=0xb68c56,plaster=0xe3d1b8
const metal=M.METAL,tile=M.LIMESTONE,masonry=M.BRICK
const U=east-west,W=split-west,H=16.668,S=5.296,R=1.188
const sills=[5.055,8.671,12.273],archH=7.727
const westLine=width+W/2
function lobby(q,l){
 // A shallow stone recess. The lobby beyond the clear double doors
 // is visible from the porch but stays closed to retail traffic.
 const h=3.713
 entry(q,0,.018,1.586,h,frame,l,'',true,2.472,.165)
 for(let s of sides){
  glazing(q,.999*s,.361,.187,h,1,frame,l,.003,2.471,.047,.443)
  q.box(s*1.163,1.922,.055,.069,3.544,.147,bronze,metal)
 }
 q.flat(0,.171,.459,2.139,.726,0x594e44,M.FABRIC)
 q.flat(0,.158,-2.326,3.826,4.638,0x8d7765,tile)
 q.box(0,3.73,-2.328,3.897,.103,4.678,plaster,M.STUCCO,32)
 q.front(0,1.911,-4.599,3.844,3.793,0x8b6a47,M.MAPLE)
 for(let s of sides)q.sub(s*1.899,-2.282,s*pi/2).front(0,1.892,0,4.769,3.766,plaster,tile)
 if(!l)return
 q.box(.112,1.314,-4.553,2.288,2.383,.193,frame,metal,29)
 for(let s of sides){
  q.box(.111+s*.497,1.249,-4.438,.984,2.141,.113,0xb29469,metal,29)
  q.box(s*1.211,1.276,-4.573,.114,.256,.082,frame,metal)
  q.disk(s*1.211,1.297,-4.529,.029,.029,gold,M.GLOW,10)
  const w=q.sub(1.879*s,-2.038,s*pi/2)
  for(let x of [-1.003,.686]){
   w.box(x,1.991,.047,.152,.694,.137,0x6b4a35,metal)
   w.box(x,1.991,.109,.117,.631,.094,0xffe9b4,M.GLOW)
  }
 }
 q.box(.111,2.728,-4.558,.233,.171,.105,frame,metal,29)
 sign(q,.11,2.733,-4.496,.131,.088,'1',0xffbe61,'Sans',525,1,true)
 const mail=q.sub(-1.795,-2.049,-pi/2)
 mail.box(0,1.367,.055,1.339,1.237,.178,frame,metal)
 for(let j=0;j<6;j++)for(let i=-1;i<=1;i++){
  const y=.872+.199*j,x=.426*i
  mail.box(x,y,.148,.411,.187,.037,tint(0x9a805d,.97+.026*i),metal,29)
  mail.front(x,y+.047,.168,.286,.019,0x463b2c,metal)
  mail.disk(x-.159,y-.032,.174,.011,.011,silver,metal,7)
 }
 for(let z of [-.587,-2.404,-3.881]){
  q.box(0,3.657,z,1.136,.07,.416,bronze,metal,47)
  q.box(0,3.622,z,1.043,.036,.332,0xffdfae,M.GLOW,47)
 }
}
function entrance(f,l){
 const x=W/2,d=1.035,u=x-R
 const q=f.sub(x,.111)
 for(let s of sides){
  const k=s*(x-u/2)
  q.box(k,archH/2,-.237,u,archH,.373,grout,tile,31)
  q.box(k,.263,-.036,u-.007,.586,.24,0x694c3e,tile,29)
  for(let j=0;j<9;j++){
   const dy=(archH-.549)/9
   const y=.549+dy*(j+.5)
   q.box(k,y,-.037,u-.005,dy-.028,.219,tint(rose,.996+.027*sin(j*3+s)),tile,29)
   if(l)q.box(k,y+.5*dy-.012,-.073,u-.024,.025,.183,0x936e57,tile,29)
  }
 }
 const p=vault(q,l,0,R*2,.166,S,R,archH,d,rose,tile,0,0)
 const cap=R+.499
 function pt(i,r,z){return q.p(r*cos(i*pi/9),S+r*sin(i*pi/9),z)}
 for(let i=0;i<9;i++){
  const c=tint(stone,1.013+.053*sin(i*13.1104)),h=i===4?cap+.107:cap
  q.b.quad(pt(i+.019,R,.038),pt(i+.014,h,.038),pt(i+.986,h,.038),pt(i+.981,R,.038),c,tile)
  if(!l)continue
  for(let a of [i+.017,i+.983])q.b.quad(pt(a,R,.001),pt(a,R,.038),pt(a,h,.038),pt(a,h,.001),0x815c46,tile)
 }
 for(let s of sides){
  const wall=q.sub(s*(R-.008),-.485,s*pi/2)
  for(let j=0;j<6;j++)wall.front(0,.572+j*.771,.015,.924,.024,0x83583d,tile)
 }
 const glass=0x786e5e
 p.box(0,4.372,.017,R*2,1.354,.194,0x6e4731,tile)
 p.front(0,5.071,-.043,2*R,.452,glass,M.GLASS)
 letters(p,-.014,4.368,.131,1.301,.536,'428',0xdac09a,'Fraunces',460,6)
 p.box(0,S,.039,2*R,.107,.118,frame,metal)
 p.box(0,4.949,.029,2*R,.084,.115,frame,metal)
 const n=l===2?22:12
 const loc=(i,r)=>[r*cos(i*pi/n),S+r*sin(i*pi/n),.025]
 for(let i=0;i<n;i++){
  const a=loc(i,R),b=loc(i+1,R)
  p.b.tri(p.p(0,S,0),p.p(a[0],a[1],0),p.p(b[0],b[1],0),0x6c7167,M.GLASS,[-p.v,0,p.u])
  if(l){
   p.beam(loc(i,R-.039),loc(i+1,R-.039),.054,.071,frame,metal)
   p.beam(loc(i,.614),loc(i+1,.614),.041,.046,bronze,metal)
  }
 }
 for(let j=0;j<5;j++)p.beam(loc(j*n/4,.603),loc(j*n/4,R),.047,.037,frame,metal)
 lobby(p,l)
 if(l){
  q.box(-1.629,1.433,.096,.323,.398,.087,bronze,metal)
  q.front(-1.625,1.429,.143,.257,.363,0x867259,metal)
  q.disk(-1.624,1.479,.15,.079,.079,0x3b3432,metal,12)
  for(let i=0;i<6;i++)q.front(-1.628,1.414-i*.018,.15,.143,.007,frame,metal)
  q.box(1.619,1.354,.088,.662,.698,.066,0x422e24,metal)
  q.front(1.619,1.357,.122,.633,.653,0x684635,metal)
  sign(q,1.619,1.542,.128,.526,.12,'428',0xf5d2a3,'Sans',685,6)
  sign(q,1.619,1.426,.129,.563,.047,'UNIVERSITY AVENUE',0xffe3bd,'Sans',532,5)
  for(let j=0;j<3;j++)q.front(1.623,1.314-.069*j,.129,.426,.013,0xcdb18e,metal)
 }
}
function sash(q,l,j,i){
 const w=q.w,H=q.h-q.s,b=q.s,c=tint(0x6e7c7e,.889+.097*cos(i*1.615+j*.551))
 const y=b+.5*H,bar=q.h-.712
 q.front(0,y,0,w,H,c,M.WINDOW,[0,0,1,1])
 q.box(0,b-.011,.106,w+.142,.089,.299,0x8c6246,tile,29)
 if(!l)return
 for(let k of [-1,0,1])q.box(k*(w/2-.038),y,.041,k===0?.043:.077,H,.094,frame,metal,29)
 for(let y of [bar,b+.048,q.h-.031])q.box(0,y,.038,w-.139,.066,.109,frame,metal)
 for(let s of sides){
  q.box(.252*w*s,bar+.326,.027,.043,.661,.061,frame,metal)
  if(l===2){
   q.front(w*s*.251,b+.094,.097,w*.441,.015,0x726a55,metal)
   q.front(w*s*.252,bar-.046,.099,w*.437,.012,0xb59372,metal)
  }
 }
}
function facade(f,l){
 const first=3.942,outer=W*.5
 const cuts=[]
 for(let i=0;i<3;i++){
  const sill=sills[i]
  const lo=i?([0,8.139,11.677][i]):first,hi=i===0?8.139:i===1?11.677:H
  cuts.length=0
  for(let j=-1;j<=1;j++){
   const x=width/2+step*j
   cuts.push([x-1.413,x+1.413,sill,sill+2.436,.208])
  }
  const windows=openings(f,width,lo,hi,brick,masonry,cuts)
  for(let [j,q]of windows.entries())sash(q,l,j,i)
  if(i){
   const [q]=openings(f.sub(width,0),W,lo,hi,brick,masonry,[[outer-1.392,outer+1.392,sill,sill+2.436,.204]])
   sash(q,l,3,i)
  }
 }
 wall(f,width,U,archH,8.139,brick,masonry)
 f.box(U/2,16.308,.017,U+.078,.158,.239,0x976b4d,tile,29)
 f.box(U/2,16.593,.029,U+.141,.138,.363,0xac805f,tile)
 f.box(U/2,H+.048,-.035,U+.183,.109,.508,0xbd8b66,tile)
 if(l){
  for(let j=0;j<40;j++){
   const x=U*(j+.5)/40
   f.box(x,16.434,.087,.179,.164,.149,0xa56f4d,masonry,29)
  }
  for(let i=-1;i<=2;i++){
   const x=i===2?westLine:width/2+i*step
   for(let j=i===2?1:0;j<=2;j++){
    const y=sills[j]+2.534
    for(let k=-8;k<=8;k++)f.front(x+.166*k,y,.004,.157,.181,tint(0xb17252,1+.076*sin(.964*k)),tile)
   }
  }
 }
 entrance(f.sub(width,0),l)
}

const roof=15.19
function officeStrip(q,w,b,h,l,sill=4.997){
 const n=Math.max(1,Math.round(w/3.285))
 wall(q,0,w,b,h,returnWall,masonry)
 q.box(w/2,h-.019,-.089,w-.026,.126,.296,stone,tile,29)
 if(!l)return
 for(let y of [sill,sill+3.606,sill+7.173]){
  if(y<b||y>h-2.316)continue
  for(let j=0;j<n;j++){
   const x=w*(j+.5)/n,W=w/n*.687
   frameWindow(q,x,y+1.117,W,2.194,bronze,l,2,0x878b87,y+1.683,.004)
   q.box(x,y-.032,.031,W+.104,.082,.191,0xc08a68,tile,29)
  }
 }
}
function sideWall(q,l,w,start,stop,recess,sill){
 const h=16.46
 wall(q,0,w,0,sill,returnWall,masonry)
 wall(q,0,start,sill,h,returnWall,masonry)
 wall(q,stop,w,sill,h,returnWall,masonry)
 q.box(start*.5,h-.008,-.088,start-.019,.117,.332,stone,tile)
 q.box((w+stop)*.5,h-.008,-.084,w-stop-.025,.114,.327,stone,tile)
 q.sub(start,-recess/2,-pi/2).front(0,(sill+h)*.5,0,recess,h-sill,returnWall,masonry)
 q.sub(stop,-recess/2,pi/2).front(0,(sill+h)*.5,0,recess,h-sill,returnWall,masonry)
 officeStrip(q.sub(start,-recess),stop-start,sill,h,l)
 q.flat((start+stop)*.5,sill,-recess/2,stop-start,recess,0x9b8d76,M.GRAVEL)
 if(!l)return
 const left=q.sub(0,-.206,pi)
 for(let [a,b]of [[0,start],[stop,w]]){
  left.front(-(a+b)*.5,(h+roof)*.5,0,b-a,h-roof,0xad8b6a,M.STUCCO)
 }
 for(let x of [start+.063,stop-.063])q.pole(x,-recess+.095,sill,h-sill-.017,.059,0x644938,metal,.059,8)
}
function serviceDoor(p,l,w,double=false){
 p.box(0,1.273,.012,w,2.423,.161,0x412e24,metal)
 p.box(0,1.288,.088,w-.13,2.288,.086,0x735443,metal,29)
 p.box(0,2.552,.142,w+.129,.081,.323,bronze,metal)
 if(!l)return
 p.box(0,2.721,.079,.351,.222,.211,frame,metal)
 p.box(0,2.651,.131,.314,.114,.143,0xffedbf,M.GLOW)
 if(double)p.front(0,1.288,.135,.021,2.264,0x302c26,metal)
 for(let s of double?sides:[1]){
  const x=double?s*.093:s*.387
  p.box(x,1.252,.144,.041,.417,.024,silver,metal)
  p.box(x+s*.054,1.331,.172,.136,.019,.028,silver,metal)
  if(l===2)for(let k=0;k<5;k++)p.front(double?s*w*.251:0,.473+k*.047,.137,double?w*.396:w*.677,.022,frame,metal)
 }
}
function rearWall(b,l){
 const p=(x,z,a=0)=>new Frame(b,x,z,a)
 const westRear=p(west,end),eastRear=p(wing,rear)
 const E=east-wing,W=wing-shoulder,N=end-rear
 officeStrip(eastRear,E,0,16.267,l)
 officeStrip(p(shoulder,end),W,0,16.324,l)
 officeStrip(p(wing,end,-pi/2),N,0,16.411,l)
 wall(westRear,0,shoulder-west,0,5.117,returnWall,masonry)
 wall(p(west,rear,pi/2),0,N,0,5.117,returnWall,masonry)
 wall(p(shoulder,rear,pi/2),0,N,5.117,16.287,returnWall,masonry)
 b.poly([[west,rear,shoulder,rear,shoulder,end,west,end]],5.117,0xad9275,M.ROOF)
 b.poly([[wing,rear,wing,end,shoulder,end,shoulder,rear]],roof,0xb39f87,M.GRAVEL)
 wall(p(west,rear),0,shoulder-west,5.117,16.297,returnWall,masonry)
 serviceDoor(westRear.sub(3.462,0),l,2.032,true)
 serviceDoor(eastRear.sub(1.264,0),l,1.137)
 if(!l)return
 for(let s of [1.822,4.979,6.584]){
  const q=westRear.sub(s,0)
  q.pole(0,.083,.138,s<2?5.263:15.945,.063,0x5e4235,metal,.067,8)
  q.pole(0,.093,.273,.734,.089,bronze,metal,.092,9)
 }
 for(let [i,x]of [3.38,4.534,5.753].entries()){
  let q=eastRear.sub(x,0)
  q.box(0,1.771,.093,.852,1.345,.231,i===0?0x7c7267:0x888578,metal,29)
  q.front(0,1.769,.214,.75,1.251,0x574f44,metal)
  if(l===2)for(let j=0;j<17;j++)q.box(0,1.231+.064*j,.224,.713,.031,.049,0xb0a597,metal,29)
  q.pole(-.097,.107,.156,.987,.031,silver,metal)
  q.pole(.029,.101,.132,1.071,.026,silver,metal)
 }
 for(let x of [2.649,7.482]){
  eastRear.pole(x,.062,.156,16.16,.066,0x765840,metal)
  for(let j=0;j<6;j++)eastRear.pole(x,.062,1.268+2.382*j,.061,.082,bronze,metal)
 }
}
function plantRoom(b,l){
 // Three condenser pairs at the northern end of the duct and the
 // tall, shaded equipment screen in the middle of the service wing.
 const f=new Frame(b,0,0,0,roof),c=0xbdb7a8
 const floor=[west,front,east,front,east,24.417,403.741,24.417,403.741,29.308,east,29.308,east,rear,west,rear,
  west,28.931,390.548,28.931,390.548,24.369,west,24.369]
 b.poly([floor],roof,0xbaac94,M.GRAVEL)
 f.box(401.019,1.091,33.927,8.547,2.185,3.696,0xbeb298,metal,31)
 f.box(401.021,2.238,33.927,8.683,.129,3.802,0xcfcabc,metal)
 f.box(399.831,1.339,27.712,2.666,2.679,3.345,0xada18b,metal,31)
 f.box(399.831,2.709,27.712,2.768,.074,3.399,0xd0cbbb,metal)
 f.sub((east+west)*.5,front+.269).front(0,.733,0,U,1.465,0xae8d73,tile)
 if(!l)return
 for(let [x,z,w,d]of [[393.313,20.384,1.164,7.981],[395.468,23.046,3.148,1.342],[398.237,24.821,1.268,4.572],[395.747,17.949,3.661,1.046]]){
  f.box(x,.402,z,w,.771,d,c,metal,31)
 }
 for(let i=0;i<3;i++){
  const x=395.178+1.364*i
  f.box(x,.469,16.211,1.267,.893,2.107,c,metal,31)
  for(let z of [15.721,16.738]){
   f.pole(x,z,.918,.077,.467,0x56524b,metal,.449,13)
   f.pole(x,z,.983,.031,.392,0x302e2a,metal,.397,13)
   if(l===2)for(let j=0;j<6;j++){
    let a=j*pi/3
    f.beam([x,1.017,z],[x+.44*cos(a),1.017,z+.439*sin(a)],.013,.021,0xb4b6ac,metal)
   }
  }
 }
 for(let i=0;i<7;i++)f.pole(391.234,18.749+i*.846,.01,.488,.227,0xaca490,metal,.227,7)
 for(let i=0;i<23;i++)f.box(399.832,1.332,26.034+i*.154,2.707,2.687,.061,0xcac2af,metal,29)
}
export function office428(b,r,l){
 const f=new Frame(b,east,front,pi)
 indoorra(b,l)
 facade(f,l)
 sideWall(new Frame(b,east,rear,-pi/2),l,rear-front,rear-29.308,rear-24.417,east-403.741,7.922)
 sideWall(new Frame(b,west,front,pi/2),l,rear-front,24.369-front,28.931-front,390.548-west,11.558)
 rearWall(b,l)
 plantRoom(b,l)
}
