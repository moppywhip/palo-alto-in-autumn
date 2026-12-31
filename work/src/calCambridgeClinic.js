// A one-storey dental office with two short white shelves, the ochre
// door at 409 and protected garden in the middle of the roof.
import {M,pi,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {lightWell} from './calCambridgeRoof.js'
import {ring,perimeter} from './willowApproachCraft.js'
import {site,panel,room,sash,serviceDoor,conduit,ventilator,metal} from './calBirchJoinery.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {bush,tuft} from './garden.js'

const wall=0xada083,white=0xe8e3d3,sand=0xe1dcd3,iron=0x51483d,shadow=0x544f44
const frame=0x74634e,post=0xb2ab9b,door=0xd5ae42
const plan=[.134,-64.665,.067,-91.606,-2.022,-91.606,-2.022,-91.251,-8.991,-91.251,
 -8.991,-91.079,-12.402,-91.079,-12.402,-90.891,-15.256,-90.891,-15.256,-80.919,-13.416,-80.919,-13.416,-64.665]
const court=[-11.248,-87.786,-6.631,-84.863]
const olive=0x82906a

function eastGarden(f,l){
 const [x,z,X,Z]=court,r=rng(9405),c=0x6e7d6e
 f.flat((X+x)*.5,.178,(z+Z)*.5,X-x,Z-z,0x76654b,M.SOIL)
 f.box(-8.568,.316,-86.261,1.922,.302,1.203,0x867763,M.STONE,31)
 f.flat(-8.566,.477,-86.261,1.711,.937,c,M.WINDOW)
 f.pole(-8.628,-86.524,.458,.499,.27,0x726357,M.STONE,.18,8)
 if(!l)return
 f.pole(-8.628,-86.524,.951,.054,.104,0x829793,M.WINDOW,.122,9)
 for(let j=0;j<13;j++){
  const a=pi*2*j/13,u=-8.979+1.624*Math.cos(a),v=-86.343+1.025*Math.sin(a)
  if(j%3===1)bush(f,u,.18,v,.552,r.b(.728,1.684),r.pick([0x455e2c,0x506437,0x676329]),r,l)
  tuft(f,u,.18,v,.436,r.b(.432,.816),r.pick([olive,0x546036]),r)
 }
 for(let [v,a]of [[z,0],[Z,pi]]){
  const q=f.sub(-8.94,v,a)
  sash(q.sub(0,.119),l,[-2.092,-1.121,-.152,.904,2.11],{base:.691,sill:.691,head:2.338,width:.037,transom:0,frame:iron,blind:0x6c705e})
 }
 // Four thin rails are visible above the western part of the skylight.
 for(let j=0;j<4;j++)f.box(x+.147+j*.527,2.91,(z+Z)*.5,.057,.071,Z-z+.114,0x766e5b,M.METAL)
}

function board(q,l,x,y,w,h,label,second){
 q.box(x,y,.044,w,h,.076,0x4b3932,M.METAL)
 if(l){
  q.front(x,y,.084,w-.053,h-.053,0x392d27,M.METAL)
  sign(q,x,y+h*.117,.091,w*.767,h*.184,label,white,'Sans',585,2)
  sign(q,x,y-h*.177,.091,w*.618,h*.148,second,sand,'Sans',588,2)
 }
}

function lobby(q,l){
 const cream=0xd5c598
 const joints=[-1.71,-.579,.511,1.691]
 panel(q,-1.711,1.711,2.195,2.745,0,wall)
 sash(q.sub(0,.034),l,joints,{sill:.813,head:2.209,transom:0,doors:[1],base:.158,frame:post,fill:wall,clear:true})
 q.front(-.034,1.183,.063,1.029,1.999,door,M.METAL)
 q.box(.358,1.084,.111,.056,.239,.063,iron,M.METAL)
 sign(q,-.068,1.661,.081,.318,.112,'409',0x564123,'Sans',662,2)
 if(!l){
  q.front(0,1.379,-.136,3.405,1.837,shadow,M.MATTE)
  return
 }
 room(q,l,-1.702,1.693,2.364,2.492,cream,0xa38c68)
 // A glimpse of the saltwater tank at reception through the sidelight.
 const t=q.sub(-1.157,-1.522,.214)
 t.box(0,.491,0,.961,.694,.447,iron,M.PLANK)
 t.box(0,1.622,.006,.978,.146,.458,iron,M.PLANK)
 t.front(0,1.197,-.199,.93,.748,0x25545f,M.MATTE)
 t.flat(0,.853,0,.952,.421,0xa78561,M.AGGREGATE)
 glass(t,0,.935,.841,1.57,.22,.268)
 for(let u of [-.463,.463])t.box(u,1.184,0,.037,.745,.416,iron,M.METAL,15)
 if(l<2)return
 for(let [x,y,z,c]of [[.177,1.237,.046,0xd99748],[-.014,1.361,.107,0xe3c568],[-.29,1.106,.048,0x4a90b2]]){
  t.disk(x,y,z,.042,.021,c,M.MATTE,8)
  t.disk(x+.025,y+.004,z+.006,.003,.003,iron,M.MATTE,7)
 }
 for(let j=0;j<8;j++){
  const a=j*.434,x=.327*Math.sin(a*3)
  t.pipe([x,.84,.088],[x+.061*Math.cos(a),.978+.08*Math.cos(3*a),.018],.029,j%2?0xa1685a:olive,M.MATTE,.008,5)
 }
}

function caps(f,l){
 for(let [x,z,w,d]of [[-10.694,-91.891,3.733,1.783],[-5.144,-64.421,10.592,.561]]){
  f.box(x,2.374,z,w-.107,.172,d,white,M.STUCCO)
  f.box(x,2.546,z+.025,w,.172,d+.089,0xc8c0ad,M.STUCCO,31)
  f.box(x,2.697,z,w+.158,.181,d+.19,white,M.STUCCO,31)
  const dir=z< -90?-1:1
  f.box(x,2.791,z+.519*d*dir,w+.207,.063,.144,0xe8e3d5,M.METAL)
 }
 if(!l)return
 for(let x of [-11.903,-9.473])f.pole(x,-92.127,2.243,.069,.076,iron,M.METAL,.101,8)
}

function facades(f,l){
 lightWell(f,plan,court,2.742,0xbeb8aa,wall,2.634,0xc8bda7)
 eastGarden(f,l)
 perimeter(f,plan,(q,i)=>{
  if(i!==5)q.front(0,1.386,0,q.len,2.714,wall,M.STUCCO)
 })
 lobby(f.sub(-10.695,-91.079,pi),l)
 caps(f,l)
 board(f.sub(-8.045,-91.251,pi),l,0,1.714,1.326,.564,'DENTISTRY','409 CAMBRIDGE')
 board(f.sub(-3.562,-91.251,pi),l,0,1.592,.939,.542,'DENTAL','405')
 const rear=f.sub(-13.416,-64.665)
 serviceDoor(rear,l,3.963,.151,1.075,2.074,0xaf9f67)
 board(rear,l,6.55,1.983,.742,.446,'RESERVED','PARKING')
 for(let x of [5.37,7.69]){
  sash(rear.sub(x,.107),l,[-.597,0,.597],
   {base:.892,sill:.892,head:2.229,transom:0,frame:sand,width:.052,blind:0xb9b5a9,clear:true})
 }
 const east=f.sub(.134,-64.665,-pi/2-.00246)
 serviceDoor(east,l,24.943,.148,1.114,2.143,0xac9761,true)
 board(east,l,26.079,1.623,.689,.361,'DENTAL','405')
 for(let x of [3.478,8.401,12.338,17.623])sash(east.sub(x,.116),l,[-.791,0,.791],
  {base:1.478,sill:1.478,head:2.368,transom:0,width:.039,frame,blind:0xb2aa97,clear:true})
 if(!l)return
 const west=f.sub(-13.416,-80.919,pi/2)
 conduit(west,l,1.434,.773,2.58)
 for(let x of [3.677,8.077,10.31,14.844])west.front(x,2.107,.039,.708,.261,shadow,M.FLUTED_METAL)
 ventilator(f,l,-6.695,2.757,-80.523,1.11,.993,.244,0xaca598)
 ventilator(f,l,-10.168,2.769,-76.972,.756,.879,.211,0xafa797)
 for(let [u,v]of [[-14.143,-82.127],[-12.658,-79.416],[-3.456,-70.862],[-6.091,-73.312],[-5.352,-69.062]]){
  f.pole(u,v,2.729,.291,.073,metal,M.METAL,.086,7)
  f.pole(u,v,3.009,.056,.132,shadow,M.METAL,.091,8)
 }
}

function frontage(f,l,g){
 if(g){
  g.post(f,-5.07,-92.161,.052)
  g.rect(f,-6.009,-91.749,1.162,.632,.068)
  return
 }
 const R=rng(402)
 for(let [x,s]of [[-6.931,.418],[-6.343,.594],[-5.763,.451],[-2.516,.375],[-12.971,.298]]){
  bush(f,x,.144,x< -11?-91.253:-91.675,s,R.b(.624,1.266),R.pick([0x4e582b,0x66743a,0x61743c]),R,l)
 }
 const signpost=f.sub(-5.07,-92.161,pi)
 signpost.pole(0,0,.135,2.303,.041,0x797873,M.METAL,.038,8)
 signpost.box(0,2.216,.054,.562,.794,.045,white,M.METAL)
 signpost.front(0,2.216,.081,.497,.731,0xf8f6ee,M.METAL)
 sign(signpost,-.088,2.298,.087,.191,.252,'P',0x2a6653,'Sans',770)
 const c=0x2d6053
 signpost.front(.092,2.312,.089,.151,.038,c,M.METAL)
 for(let t of [-1,1])signpost.pipe([.16,2.312,.092],[.114,2.312+t*.042,.092],.016,c,M.METAL,.016,6)
 if(l)sign(signpost,0,2.028,.089,.396,.081,'PARKING',c,'Sans',625,2)
}

export const clinic=site(44739,(b,r,l)=>{
 const f=cal(b)
 facades(f,l)
 frontage(f,l)
},(g,f)=>{
 g.poly(ring(f,plan))
 frontage(f,0,g)
})
