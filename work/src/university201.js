// 201–205 University at Emerson. The shallow metal cornice and the
// projecting corner canopy have different heights in the 3DEP survey.
// The two arcs are the hoods over the porch, below the larger eaves.
import {M,pi,TAU,sin,cos,max,min,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {sign,pic,textFit} from './atlas.js'
import {iron,paper,bronze,silver} from './millwork.js'
import {glazing,glass} from './display.js'
import {araki,chefWalls,chefGuests} from './araki.js'
import {confections,sweetsWalls,counterGuests,outdoor205,cafe205} from './confections.js'

const west=9.16,north=-11.445,back=-23.697,pivot=13.586,east=24.4
const party1=16.878,party2=20.394,porch=-14.878
const ivory=0xe9e6de,silk=0xedeae1,lintel=0xd0cac0,gray=0x736e62,shadow=0x60594e
const salmon=0xd78967,sun=0xe7a17e,clay=0xaf4835,soot=0x282c2d,maroon=0x81251d
const brushed=0x797c78,trim=0x69665d,sand=0xcbc9bf,milk=0xf9f1e4,seal=0xb72323
const base=.162,beam=3.329,wall=5.456,eave=5.752,crown=6.283
const F=(b,x,z,a=0,y=0)=>new Frame(b,x,z,a,y)

export const shops201=['Araki Sushi','Scoop Microcreamery','Oklava Café']
export function at201(x,z){
 if(x<=west||x>=east||z>north||z<back)return -1
 return x<party1?0:x<party2?1:2
}
export const front201=(b,y=0)=>F(b,0,north,0,y)

function signet(){
 return pic('201 seal',126,126,(g,w,h)=>{
  g.fillStyle='#a12728';g.beginPath();g.arc(63,63,62.4,0,TAU);g.fill()
  g.strokeStyle='#f7ece4';g.lineWidth=1.7
  g.beginPath();g.arc(63,63,58,0,TAU);g.stroke()
  textFit(g,'ARAKI',63,57,101,25,'Serif',470,'#fdf1dd',1)
  textFit(g,'SUSHI',63,82,48,11,'Sans',535,'#ffe5c9',5)
  g.strokeStyle='#efca96'
  for(let z of [1,-1]){
   g.beginPath();g.moveTo(63+z*31,82);g.lineTo(63+z*47,82);g.stroke()
  }
  g.beginPath();g.arc(63,30,10,0,pi,true);g.stroke()
 })
}
function sandPier(f,x,z,w,d,t,col=ivory,stone=gray,h=.91){
 f.box(x,(t+h)*.5,z,w,t-h,d,col,M.STUCCO)
 f.box(x,h*.5,z,w+.016,h,d+.014,stone,M.SPLITFACE)
 f.box(x,h+.014,z,w+.026,.035,d+.026,tint(stone,1.15),M.METAL)
}
function tileRoof(f,w,y,c,l){
 const N=l===2?7:4
 const p=t=>[0,y-.826+.764*Math.sin(t*pi*.5),.039+t*t*.882]
 f.box(0,y-.04,.417,w,.08,1.09,c,M.METAL)
 f.box(0,y-.053,.95,w+.012,.043,.046,silver,M.METAL)
 f.box(0,y-.064,.112,w,.168,.254,shadow,M.METAL)
 const n=Math.round(w/.791)
 for(let i=0;i<=n;i++){
  let q=f.sub((w-.168)*(i/n-.5),0)
  q.box(0,y-.623,.035,.044,.813,.078,brushed,M.METAL)
  for(let j=0;j<N;j++)q.beam(p(j/N),p((j+1)/N),.046,.041,silver,M.METAL)
  if(l===2){
   q.box(0,y-1.01,.068,.127,.108,.041,brushed,M.METAL)
   q.disk(0,y-1.012,.091,.013,.013,iron,0,7)
  }
 }
}
function shutter(q,l){
 const w=3.836
 const curve=x=>4.492-.08*x*x
 let n=l===2?22:8
 let prev=-w*.5
 for(let j=0;j<n;j++){
  let u=prev,v=u+w/n
  prev=v
  const A=(x,z,dy=0)=>q.p(x,curve(x)+dy,z)
  q.b.quad(A(u,.016),A(v,.016),A(v,.874),A(u,.874),0x786a55,M.METAL)
  q.b.quad(A(u,.882,-.03),A(v,.882,-.03),A(v,.882,.032),A(u,.882,.032),brushed,M.METAL)
  q.beam([u,curve(u),.901],[v,curve(v),.901],.029,.022,sand,M.METAL)
 }
 for(let x of [-1.743,-1.13,-.558,0,.558,1.13,1.743]){
  const y=curve(x)
  q.pipe([x,y-.084,.016],[x,y-.031,.918],.025,shadow,M.METAL,.02,7)
  if(!l)continue
  if(Math.abs(x)>1.62)q.beam([x,y-.615,.026],[x,y-.054,.592],.044,.067,brushed,M.METAL)
  q.box(x,y-.095,.814,.109,.142,.172,soot,M.METAL)
  q.pipe([x,y-.141,.82],[x,y-.203,.762],.048,soot,M.METAL,.061,7)
  q.pole(x,.771,y-.202,.015,.042,0xffddaf,M.GLOW)
 }
 // Halo-lit letters on short standoffs. The shallow arch follows the
 // wall, separate from the shade and from the ribs under the roof.
 q.box(0,3.52,.079,2.48,.052,.07,0x564237,M.METAL)
 for(let d of [-1,1])q.box(d*.926,3.538,.063,.051,.162,.113,bronze,M.METAL)
 sign(q,.016,3.532,.131,2.638,.352,'ARAKI SUSHI',0x5a392e,'Narrow',700,4)
 sign(q,0,3.554,.146,2.638,.352,'ARAKI SUSHI',milk,'Narrow',689,4,true,true)
 q.disk(0,4.003,.07,.31,.31,0x665a4e,M.METAL,24)
 q.front(0,4.006,.103,.597,.597,0xffffff,M.LIT,signet())
}
function lamp(q,l){
 q.pole(0,0,2.916,.37,.017,iron,M.METAL)
 q.pole(0,0,2.491,.429,.137,paper,M.GLOW,.137,16)
 for(let d of [2.455,2.912])q.pole(0,0,d,.036,.119,iron,M.METAL,.119,16)
 if(l===2)for(let j=0;j<12;j++)q.pole(0,0,2.496+.037*j,.006,.138,0xf2c491,M.METAL,.138,14)
 if(l)for(let a of [0,-pi/2,pi/2,pi]){
  const r=q.sub(0,0,a)
  for(let k=0;k<2;k++)sign(r,0,2.798-k*.192,.139,.138,.171,'寿司'[k],0x362321,'Heiti TC',400,0)
 }
}
function entry(q,x,z,w,h,c,l,num,frost=false){
 // Recessed single leaf. The narrow frame, kick plate and grips are a
 // single articulated object. The fanlight and address stay on the wall.
 const p=q.sub(x,z),b=p.b,t=2.407
 const edge=.052
 for(let d of [-1,1])p.box(d*(w/2+.031),.5*(h+base),0,.064,h-base,.133,c,M.METAL)
 glazing(p,0,w,t,h,1,c,l,0,0,.041,.28)
 sign(p,0,t+(h-t)*.515,.075,num===201?.52:.276,num===201?.179:.117,String(num),paper,'Sans',640,5)
 p.box(0,.166,0,w,.021,.303,silver,M.METAL)
 let start=b.vi
 p.front(0,(base+t)*.5,0,w-.039,t-base-.039,frost?0x62012d:0x670100,78)
 for(let s of [-1,1]){
  p.box(s*(w/2-.03),.5*(t+base),0,.046,t-base-.022,.048,c,M.METAL)
  p.box(w/2-.126,1.094,.071*s,.041,.465,.047,iron,M.METAL)
  for(let y of [.911,1.279])p.pipe([w/2-.127,y,.015*s],[w/2-.127,y,.078*s],.016,c,M.METAL)
 }
 p.box(0,t-.045,0,w-.007,.063,.066,c,M.METAL)
 p.box(0,base+.071,0,w-.007,.122,.06,c,M.METAL)
 if(l===2)p.box(-w/2+.187,t-.083,-.064,.347,.083,.12,c,M.METAL)
 const [X,,Z]=p.p(-w*.5,0,0)
 for(let j=start;j<b.vi;j++){
  b.v[j*5+3]=(num===201?-1:1)*(4096+X);b.v[j*5+4]=4096+Z
 }
}
function arakiGate(b,f,l){
 const w=pivot-west,z=-15.851,d=north-z,thick=.832
 const a=f.sub((west+pivot)*.5,0),e=F(b,west,(z+north)/2,pi/2)
 const side=F(b,west,0,pi/2),room=F(b,0,0)
 // The narrow columns stand free of the rear storefront. In views
 // directly across University one side opening is hidden by the column.
 sandPier(f,west+thick/2,-thick/2,thick,thick,beam,salmon,shadow,.89)
 sandPier(f,pivot-thick/2,-thick/2,thick,thick,beam,salmon,shadow,.89)
 sandPier(side,z+thick/2,-thick/2,thick,thick,beam,salmon,shadow,.89)
 a.box(0,(beam+eave)*.5,-d/2,w,eave-beam,d,salmon,M.STUCCO)
 a.box(0,beam-.04,-d/2,w,.105,d,sun,M.STUCCO)
 const tiles=F(b,west,0)
 tiles.flat(w/2,.169,north-d/2,w,d,maroon,M.AGGREGATE)
 if(l)for(let i=0;i<15;i++)for(let j=0;j<15;j++){
  const v=rng(i*72.27+38*j+651)
  tiles.flat((i+.5)*w/15,.173,north-(j+.5)*d/15,w/15-.006,d/15-.006,tint(clay,v.b(.922,1.091)),M.AGGREGATE)
 }
 for(let q of [a,e]){
  shutter(q,l)
  tileRoof(q.sub(0,0),w+1.687,crown,0x696157,l)
  q.box(0,5.962,-.025,w,.484,.132,0x926246,M.STUCCO)
  for(let j=-3;j<=3;j++)q.box(j*.615,5.931,.036,.037,.588,.048,0x845f4b,M.METAL)
 }
 // Raked fascia, clipped sides, and exposed beams under both projecting roofs.
 a.box(0,6.219,-d/2,w,.119,d,brushed,M.METAL)
 a.box(w/2-.052,5.944,-d/2,.104,.607,d,salmon,M.STUCCO)
 a.box(0,5.944,-d+.052,w,.607,.104,salmon,M.STUCCO)
 if(l){
  for(let x of [10.365,12.337])lamp(f.sub(x,-1.121),l)
  lamp(f.sub(10.287,-2.419),l)
  for(let i=-1;i<=1;i++)for(let q of [a,e]){
   const g=q.sub(i*.854,-.132)
   g.pole(0,0,3.136,.147,.027,soot,M.METAL,.047,9)
   g.pole(0,0,3.24,.057,.063,iron,M.METAL,.068,9)
   g.ball(0,3.093,0,.038,0xffe5bd,M.GLOW,.055,.038,7,4)
  }
  const back=room.sub(11.212,porch)
  back.box(0,3.234,.623,.071,.061,1.185,bronze,M.METAL)
  back.pole(0,.806,3.099,.161,.073,iron,M.METAL)
  for(let [x,y,col] of [[11.412,1.836,0x24758f],[11.822,1.63,0x9f4432],[12.153,1.627,0x9e592e]]){
   room.box(x,y,porch+.032,.204,.334,.012,0xfff6db,M.FABRIC)
   room.front(x,y+.062,porch+.047,.169,.046,col)
   for(let i=0;i<4;i++)room.front(x,y-.011-.024*i,porch+.052,.148-i*.011,.009,shadow)
  }
 }
 const panes=0x939593
 entry(room,10.652,porch,1.155,3.257,panes,l,201,true)
 glazing(room,11.989,1.435,.692,3.253,1,panes,l,porch,2.408,.058,.32)
 room.box(11.987,.395,porch,1.481,.619,.122,0xcac6bb,M.METAL)
 // Seating bay looking out into the covered porch from the dining room.
 let t=F(b,12.749,-13.588,pi/2)
 glazing(t,0,2.609,.811,3.222,3,panes,l,.002,2.393,.056,.262)
 t.box(0,.46,0,2.643,.727,.176,0xb8b1a4,M.METAL)
 room.box(10.051,1.682,-14.957,.147,3.227,.298,sand,M.METAL)
 // Equal heads on the west side and University window align the poster rail.
 for(let [q,x,W] of [[f,15.047,2.94],[side,-17.631,3.598],[side,-21.45,2.492]]){
  q.box(x,.42,-.097,W,.919,.246,0xbebeb4,M.AGGREGATE)
  glazing(q,x,W,.916,beam,3,brushed,l,-.068,2.422,.055,.318)
  for(let i=0;i<3;i++){
   let X=x+W*(i-1)/3
   q.box(X,2.888,-.17,W/3-.041,.827,.02,0xebecdf,M.FABRIC)
   if(l===2)for(let j=0;j<7;j++)q.box(X-.394+.115*j,2.888,-.156,.008,.802,.021,0xd4d4c9,M.FABRIC)
  }
  q.front(x,1.48,.024,.406,.406,0xfcdfcc,M.SIGN,signet())
  for(let signum of [-1,1])sign(q,x+.631*signum,1.502,.013,.706,.105,signum<0?'ARAKI':'SUSHI',paper,'Narrow',500,3)
 }
 sandPier(side,-19.819,-.087,.78,.187,beam,ivory,gray)
 sandPier(side,-23.196,-.083,1.006,.183,beam,ivory,gray)
 let s=side.sub(-19.767,0)
 if(l===2){
  s.box(0,2.711,.082,.409,.624,.183,0xa29f92,M.METAL)
  s.pole(-.078,.142,0,2.539,.027,brushed,M.METAL)
  s.pole(.078,.142,2.883,1.975,.027,ivory,M.METAL)
  for(let j=0;j<9;j++)s.front(0,2.792+j*.017,.179,.303,.008,0x645d56)
 }
}


function lettering(b,f,l){
 const face=pic('Scoop plank',439,117,(c,w,h)=>{
  c.fillStyle='#bd8941';c.fillRect(0,0,w,h)
  const r=rng(203)
  for(let i=0;i<71;i++){
   c.fillStyle=r()<.5?'rgba(94,49,25,.19)':'rgba(253,222,167,.18)'
   c.fillRect(r.b(-50,358),r.b(0,117),r.b(14,272),r.b(.39,1.85))
  }
  textFit(c,'scoop',178,44,306,78,'Script',400,'#281f20',1)
  textFit(c,'M I C R O C R E A M E R Y',183,96,275,13,'Sans',720,'#2d211b')
  c.fillStyle='#f6cf6c'
  c.beginPath();c.moveTo(345,55);c.lineTo(387,55);c.lineTo(368,97);c.closePath();c.fill()
  c.strokeStyle='#513425';c.lineWidth=2.4;c.stroke()
  for(let [x,y,col] of [[356,45,'#ffc186'],[374,51,'#ffd6b3'],[364,32,'#bd6944']]){
   c.fillStyle=col;c.beginPath();c.arc(x,y,16.5,0,TAU);c.fill();c.stroke()
  }
  for(let x of [11,w-12])for(let y of [10,h-11]){
   c.fillStyle='#65452d';c.beginPath();c.arc(x,y,3,0,TAU);c.fill()
  }
 })
 f.box(18.649,3.674,.063,2.826,.676,.156,0x845531,M.PLANK)
 f.front(18.649,3.674,.143,2.806,.652,0xffffff,M.SIGN,face)
 for(let s of [-1,0,1]){
  let x=18.659+s*.866
  f.box(x,4.114,.069,.101,.139,.176,iron,M.METAL)
  f.pipe([x,4.163,.116],[x,4.318,.332],.02,iron,M.METAL)
  f.pipe([x,4.318,.332],[x,4.204,.452],.02,iron,M.METAL)
  f.pole(x,.452,4.083,.141,.129,soot,M.METAL,.059,11)
  if(l)f.pole(x,.452,4.068,.032,.088,0xffefce,M.GLOW)
 }
 const stamp=pic('Scoop window',180,180,(g,w,h)=>{
  g.fillStyle='#f4efe5'
  textFit(g,'HANDCRAFTED',90,37,151,13,'Narrow',645,'#fdf5e5',2)
  textFit(g,'ICE CREAM',90,92,164,31,'Narrow',652,'#fdf4df',5)
  textFit(g,'MADE HERE',90,142,117,13,'Sans',630,'#f1ead6',2)
  g.strokeStyle='#f8efe6';g.lineWidth=2.4
  for(let i of [0,pi]){g.beginPath();g.arc(90,90,83,.375+i,pi-.375+i);g.stroke()}
  for(let i of [-1,1]){g.beginPath();g.moveTo(29,90+i*22);g.lineTo(151,90+i*22);g.stroke()}
 })
 f.front(18.571,1.569,-.059,.658,.657,0xffffff,M.SIGN,stamp)
 if(l){
  sign(f,17.681,2.817,-.045,.443,.167,'Open',0xf8e2d2,'Script',400,0,true)
  // Keep the notice on the fixed lite, clear of the swinging door.
  f.front(19.57,1.101,-.061,.214,.26,paper,M.SIGN,pic('203-window-permit',80,96,(g,w,h)=>{
   g.fillStyle='#f7f5e2';g.fillRect(0,0,w,h)
   g.fillStyle='#215571';g.fillRect(4,4,72,18);g.fillRect(5,73,70,7)
   textFit(g,'NOTICE',40,14,67,13,'Narrow',770,'#f8f7f1',6)
   for(let i=0;i<7;i++)g.fillRect(7,29+i*5,62-i%3*4,2)
  }))
 }
 const ink=0x221d22
 const o=f.sub(22.047,.024)
 sign(o,.012,4.035,.057,2.468,.49,'OKLAVA',0x716559,'Sans',613,9)
 sign(o,0,4.056,.084,2.468,.49,'OKLAVA',ink,'Sans',539,9,false,true)
 sign(o,.884,3.765,.083,.586,.145,'CAFÉ',ink,'Narrow',596,11)
 // Canvas with a shallow scallop per stripe and returns at both ends.
 for(let i=0;i<29;i++){
  let c=i%2===0?ivory:0x38343a,w=.104,x=(i-14)*w
  const pt=(dx,h,z)=>o.p(x+dx,h,z)
  b.quad(pt(-w/2,3.021,1.033),pt(w/2,3.021,1.033),pt(w/2,3.678,.011),pt(-w/2,3.678,.011),c,M.FABRIC)
  o.front(x,2.922,1.035,w+.001,.207,c,M.FABRIC)
  o.disk(x,2.824,1.036,w*.5,.041,c,M.FABRIC,9)
 }
 for(let d of [-1,1]){
  o.pipe([d*1.399,3.132,.043],[d*1.399,3.017,1.041],.018,trim,M.METAL)
  b.tri(o.p(d*1.506,3.678,.014),o.p(d*1.506,2.998,1.034),o.p(d*1.506,2.998,.014),silk,M.FABRIC)
 }
 o.pipe([-1.515,3.011,1.013],[1.515,3.011,1.013],.016,trim,M.METAL)
 sign(o,.445,2.374,-.086,1.367,.346,'OKLAVA',milk,'Serif',394,12)
 o.ring(.416,1.473,-.086,.31,.31,.016,paper,M.MATTE,39,.21,TAU+.093)
 sign(o,.414,1.461,-.081,.497,.327,'kenz',milk,'Script',400,0)
 sign(o,.459,2.095,-.084,1.125,.136,'Baklava, a dessert made of',0xffde8d,'Script',400,1,true)
 sign(o,.449,1.966,-.084,1.134,.138,'thin pastry, nuts and honey',0xffde8d,'Script',400,1,true)
 if(l){
  o.front(1.207,1.38,-.095,.183,.281,0xe9e5df)
  o.box(1.203,.839,-.093,.251,.045,.01,0x50788b)
  for(let j=0;j<7;j++)o.front(1.207,1.467-.031*j,-.088,.152,.009,ink)
 }
}

function envelope(b,l){
 const f=front201(b),e=F(b,west,0,pi/2),A=F(b,0,0)
 const W=east-west,D=north-back,X=west+W*.5,Z=north-D*.5
 // Two roof levels. The taller office building behind Araki starts
 // at the edge of the dining room and shows above the vent stacks.
 A.box(X,4.165,back-1.502,W,8.333,3.033,ivory,M.STUCCO)
 A.box(X,8.321,back-1.523,W+.123,.145,3.131,trim,M.METAL)
 // The roof slab stops behind the two terracotta faces of the corner
 // entry. Its thin edge must never stripe the stucco over the arches.
 A.box(X+.006,5.21,Z-.006,W-.012,.426,D-.012,ivory,M.STUCCO)
 A.box(X,3.521,Z,W-.77,.172,D-.777,0xeee8de,M.STUCCO)
 A.box(east-.072,2.545,Z,.146,5.317,D,silk,M.STUCCO)
 A.box(X,2.698,back+.033,W,5.451,.221,ivory,M.STUCCO)
 A.box(X,base-.042,Z,W,.082,D,shadow,M.AGGREGATE)
 for(let x of [party1,party2]){
  A.box(x,2.541,Z,.185,5.242,D,silk,M.STUCCO)
  A.box(x,.248,Z,.214,.17,D,iron,M.METAL)
 }
 const mid=(pivot+east)/2,len=east-pivot
 f.box(mid,(wall+beam)/2,-.192,len,wall-beam,.385,ivory,M.STUCCO)
 f.box(mid,wall,-.046,len+.01,.107,.218,0xafafa6,M.METAL)
 const side=-15.832,run=side-back
 e.box(side-run/2,(wall+beam)/2,-.174,run,wall-beam,.394,ivory,M.STUCCO)
 tileRoof(e.sub(back+2.37,0),4.619,5.945,brushed,l)
 for(let x of [16.854,20.386,23.981])sandPier(f,x,-.186,x>23?.857:.827,.396,beam,ivory,0x766d5e,.904)
 // Shop doors align with the left bay. Keep the mullions and the
 // short walls beneath the two clear panes distinct from the signs.
 for(let [center,w,t,col,num] of [[17.752,.873,19.929,brushed,203],[21.248,.913,23.601,0x45443e,205]]){
  entry(f,center,-.159,w,beam,col,l,num)
  const from=center+w/2+.032
  let h=num===203?.881:.257
  f.box((from+t)/2,(h+.081)/2,-.142,t-from,h-.081,.174,num===203?0xb6b5ab:0x504a40,M.AGGREGATE)
  glazing(f,(from+t)/2,t-from,h,beam,num===203?2:1,col,l,-.154,num===203?2.409:2.897,.056,.269)
 }
 if(l)for(let i=0;i<3;i++){
  let x=17.81+i*1.919
  A.pole(x,-18.61,5.424,.38,.316,brushed,M.METAL,.301,10)
  A.pole(x,-18.61,5.802,.069,.364,gray,M.METAL,.376,12)
 }
 arakiGate(b,f,l)
 lettering(b,f,l)
}
export function araki201(b,rec,l){
 envelope(b,l)
 araki(b,l)
 confections(b,l)
 cafe205(b,l)
}
export function walls201(g){
 const f=new Frame(null,0,0)
 const rect=(x1,z1,x2,z2,pad=.039)=>g.rect(f,(x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,pad)
 rect(west,-26.347,east,back+.13)
 rect(east-.166,back,east,north)
 for(let x of [party1,party2])rect(x-.094,back,x+.094,north)
 rect(west,-12.277,9.998,north)
 rect(12.745,-12.277,pivot,north)
 rect(west,-15.865,9.995,-15.012)
 rect(west,back,west+.185,-15.602)
 rect(9.894,-15.219,10.111,-14.783)
 rect(11.198,-14.931,12.821,-14.825)
 // Throughout reach of a pedestrian the swinging door is hard against
 // its stop. Protect the open glass and the furthest edge of its pull.
 for(let [X,Z,len,dir] of [[10.0745,porch,1.155,1],[17.3155,north-.159,.873,-1],[20.7915,north-.159,.913,-1]]){
  const end=Z+dir*len
  g.wall(X,Z,X+.013,end,.045)
  g.wall(X+.012,end-dir*.194,X+.012,end-dir*.069,.091)
 }
 rect(12.665,porch,12.829,-12.144)
 rect(pivot-.12,north-.368,17.339,north)
 rect(18.155,north-.367,20.828,north)
 rect(21.669,north-.357,east,north)
 chefWalls(g)
 sweetsWalls(g)
 outdoor205(null,q=>g.rect(q,0,0,.803,1.838,.065))
}
export function guests201(guest){chefGuests(guest);counterGuests(guest)}

