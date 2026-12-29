// Three levels facing the south entrance of Macy's. The four open stair
// towers are distinct from the two longer lift houses. Stairs to the upper
// decks are architectural geometry above the ground pedestrian circuit.
import {M,rng,cos,sin,pi,max} from '../palette.js'
import {site,local,point,along,range} from '../stanfordMall/axis.js'
import {sign,pic,textFit} from '../atlas.js'
import {hedge} from '../stanfordMall/walk.js'
import {bays,arrow,stop} from '../stanfordMall/parking.js'
import {ivy} from '../eastBank.js'
import {precast,shadow,iron,eggshell,install,pavement,plinth,block,
        table,slab,workLight,roofRow,guard,stairPair,lampPair} from './structures.js'

const ochre=0xc2804a,terracotta=0xab6d43,alabaster=0xe5dccd
const steel=0x36413b,concrete=0xbcb6a9
const x0=-241.821,x1=-47.722,z0=132.718,z1=206.374
const H=3.317
const quote=0xf3ecdf
const over=0xded4b9,plum=0x844750
const bay=(x1-x0)/25

function safety(q,l){
 q.box(0,1.873,0,.433,.55,.022,quote,M.METAL)
 q.box(0,1.49,0,.431,.162,.023,0xc9bcb0,M.METAL)
 if(!l)return
 const warning=pic('quarry-park-notice',156,200,(g,w,h)=>{
  g.fillStyle='#efe4c3';g.fillRect(0,0,w,h)
  g.fillStyle='#cc9b2e';g.fillRect(0,0,w,36)
  textFit(g,'WARNING',w/2,18,w-12,23,'Sans',860,'#312e25')
  for(let i=0;i<9;i++){g.fillStyle='#847761';g.fillRect(11,47+i*10,w-22-(i===8?33:1),4)}
  g.fillStyle='#f1efe8';g.fillRect(1,143,w-2,56)
  textFit(g,'NOTICE',w/2,153,119,19,'Sans',810,'#3d494a')
  textFit(g,'PARKING FOR',w/2,176,129,12,'Sans',780,'#3d494a')
  textFit(g,'CUSTOMERS ONLY',w/2,191,139,12,'Sans',780,'#3d494a')
 })
 q.front(0,1.874,.013,.427,.544,0xffffff,M.SIGN,warning)
 q.front(0,1.487,.014,.403,.136,0xad3e35)
 sign(q,0,1.487,.017,.37,.096,'FIRE LANE',quote,'Narrow',755,2)
}
function badge(q,l){
 q.box(0,4.32,.47,.194,3.014,1.071,0x7d565d,M.METAL)
 q.box(0,4.32,1.013,.199,3.022,.047,0xb39a85,M.METAL)
 for(let s of [-1,1]){
  const f=q.sub(.1*s,.504,s>0?-pi/2:pi/2)
  f.front(0,4.323,.005,.992,2.951,plum)
  for(let j=0;j<4;j++){
   let y=5.241-.608*j
   if(l)sign(f,.017,y-.029,.016,.536,.513,'PARK'[j],0x382d29,'Sans',865)
   sign(f,0,y,.047,.513,.505,'PARK'[j],quote,'Sans',865)
  }
 }
 if(l)safety(q.sub(0,.018),l)
}
// The upper clerestory has a cast repeating wave in a ribbed panel.
function repeat(q,l,w,c){
 q.box(0,6.813,0,w,1.377,.266,c,M.CONCRETE)
 q.box(0,7.525,0,w,.116,.357,0x9a9084,M.CONCRETE)
 q.box(0,6.236,.128,w,.076,.065,0xa3937f,M.CONCRETE)
 if(!l)return
 const uv=pic('quarry-fluted-band',864,144,(g,W,H)=>{
  g.fillStyle='#cfc2ab';g.fillRect(0,0,W,H)
  for(let j=0;j<4;j++)for(let s of [-1,1]){
   g.beginPath()
   for(let i=0;i<=W;i+=2){
    const y=H*.5+s*(j*9.01+23.37*sin(i*pi/209))
    if(!i)g.moveTo(i,y);else g.lineTo(i,y)
   }
   g.strokeStyle=s>0?'#948572':'#a79982';g.lineWidth=5;g.stroke()
   g.translate(0,-3)
   g.strokeStyle='#e2d4bc';g.lineWidth=2;g.stroke()
   g.translate(0,3)
  }
  for(let j=0;j<W;j+=7){g.fillStyle='rgba(68,54,41,.12)';g.fillRect(j,0,1,H)}
 })
 q.front(0,6.891,.136,w-.023,.973,0xf8f5ed,M.SIGN,uv)
}
function panel(q,[w,i,type,north],l){
 const R=rng(i*87+q.x*.831)
 const outer=type==='green',door=type==='entry'||type==='exit'
 const col=R.pick([concrete,0xb3ab9b,0xb4aa9b,0xafa895])
 q.box(-w*.5,3.748,-.16,.748,7.501,.83,ochre,M.STUCCO)
 if(l){
  q.box(-w*.5,.172,-.138,.786,.319,.862,terracotta,M.CONCRETE)
  q.front(-w*.5,6.262,.257,.723,.026,0x925b3c)
  q.box(-w*.5,7.518,-.16,.77,.05,.846,0x908279,M.METAL)
  if(i%9===5)q.pipe([-w*.5+.428,.16,.091],[-w*.5+.428,7.177,.091],.057,terracotta,M.METAL)
 }
 const opening=w-.73
 if(outer){
  q.box(0,3.628,-.182,opening,7.227,.41,0x907663,M.STUCCO)
  q.box(0,3.173,.021,opening,.142,.174,0x937a65,M.CONCRETE)
  const low=.106
  ivy(q.sub(-opening*.5,.016),l,opening,7.47,u=>max(.042,low+.427*sin(u*2.345)+.116*cos(u*5.271)),.793*i+q.z)
  if(i%2===0&&l)for(let j=0;j<5;j++){
   let x=R.b(-opening*.35,opening*.35),y=R.b(4.949,7.097)
   ivy(q.sub(x,.191),l,.957,y,u=>max(.051,.572+sin(u*3.1)+R()),q.x+j*5)
  }
 }else if(type==='lift'){
  q.box(0,5.369,-2.789,opening,10.696,5.786,0xc68854,M.STUCCO)
  q.box(0,10.748,-2.787,opening+.168,.127,6.084,0x968479,M.METAL)
  for(let j of [3.279,6.596,9.924])q.box(0,j,.107,opening,.026,.014,0x885a37)
  if(l){
   const x=opening*.291
   q.box(x,2.203,.186,.346,.177,.217,steel,M.METAL)
   q.box(x,2.076,.179,.268,.173,.18,0xffefc7,M.GLOW)
   safety(q.sub(-x,.131),l)
  }
 }else{
  q.box(0,3.435,-.097,opening,door?1.204:1.341,.38,door?0xcbc2b2:col,M.CONCRETE)
  for(let y of [2.84,4.169])q.box(0,y,-.061,opening,.096,.464,0xa09584,M.CONCRETE)
  q.box(0,4.232,-.114,opening,.067,.468,0xe2d7c4,M.CONCRETE)
  repeat(q,l,opening,col)
  if(type==='rail'||door){
   for(let j=0;j<8;j++)q.box(0,4.28+j*.238,-.083,opening,.041,.071,steel,M.METAL)
   for(let k=-1;k<=1;k++)q.box(k*opening*.283,5.18,-.115,.068,2,.079,steel,M.METAL)
  }else if(type==='plant'){
   q.box(0,3.576,.254,opening,.575,.415,0xa49785,M.CONCRETE)
   ivy(q.sub(-opening*.5,.285),l,opening,4.281,u=>3.15+.417*cos(3.17*u),q.x)
  }
  if(door){
   const entry=type==='entry'
   q.box(0,3.247,.152,w*.757,.581,.066,over,M.METAL)
   const p=q.sub(0,.191)
   for(let s of [-1,1]){
    if(entry){
     p.box(s*2.417,3.217,0,.45,.442,.084,0x23705b,M.METAL)
     if(l)sign(p,s*2.417,3.206,.061,.293,.281,'↓',quote,'Sans',900)
    }else{
     p.disk(s*2.37,3.238,.027,.182,.182,0xc3342d,0,12)
     p.front(s*2.37,3.251,.031,.243,.052,quote)
    }
   }
   sign(p,0,3.255,.032,entry?2.035:3.41,.276,entry?'ENTER':'DO NOT ENTER',entry?0x2b6258:0x524f46,'Sans',680,4)
   if(north)badge(q.sub(-w*.5,.253),l)
   if(l){
    q.box(0,2.522,-.23,w-.916,.122,.069,0xf5bd3f,M.METAL)
    for(let u of [-1,1])q.pipe([u*2.54,2.561,-.229],[u*2.54,2.982,-.229],.013,iron,M.METAL)
    sign(q,0,2.526,-.186,1.818,.088,'CLEARANCE   7′ 0″',0x3a3834,'Sans',700,3)
   }
  }
 }
}
function flank(plan,A,B,n,sections,north=false){
 const q=along(site(null),A,B),w=q.len/n
 for(let j=0;j<n;j++){
  const p=q.sub((j+.5)*w-q.len*.5,0),mode=sections[j]||'open'
  if(mode==='stair')continue
  install(plan,p,panel,[w,j+1,mode,north],w*.56+.77)
  block(plan,p.sub(-.5*w,-.147),.77,.846)
  if(!['exit','entry'].includes(mode)){
   if(mode==='lift')block(plan,p.sub(0,-2.789),w-.677,5.786)
   else if(mode==='green')block(plan,p,w-.677,.51)
   else if(north||mode==='plant'){
    let a=local(...point(p,-w*.5+.462,.024)),b=local(...point(p,w*.5-.462,.024))
    hedge(plan,a,b,.803,.792,.065,0x4b632f)
    block(plan,p.sub(0,.011),w-.693,.685)
   }
  }
 }
}

function tower(q,[w,number],l){
 const main=number===7||number===16
 const tint=main?alabaster:0xd2c4b0
 for(let s of [-1,1])for(let z of [-4.904,.112])
  q.box(s*(w*.5-.225),4.833,z,.436,9.675,.537,tint,M.CONCRETE)
 for(let y of [H,2*H]){
  q.box(0,y-.136,-4.409,w-.208,.291,1.562,shadow,M.CONCRETE)
  for(let s of [-1,1])q.box(s*(w*.5-.139),y-.157,-2.242,.281,.327,5.537,tint,M.CONCRETE)
  q.box(-w*.376,y-.116,-1.799,w*.25,.26,3.778,steel,M.METAL)
  guard(q.sub(-w*.389,.136,0,y),w*.216,steel,l,1.111)
  if(l)q.box(0,y-.504,-2.386,1.644,.088,.174,0xf7efc9,M.GLOW)
 }
 q.box(0,9.775,-2.375,w+.33,.471,5.814,tint,M.CONCRETE)
 q.box(0,9.913,-2.462,w+.471,.129,6.034,0x756c65,M.METAL)
 if(main){
  const s=number===7?1:-1
  q.box(s*w*.317,5.343,-4.771,2.915,10.689,2.235,0xc9ba9d,M.STUCCO)
  q.box(s*w*.317,10.686,-4.771,3.013,.183,2.478,0x948879,M.METAL)
  for(let i=0;i<3;i++){
   let p=q.sub(s*w*.317,-3.642,0,H*i)
   p.box(0,1.168,0,1.792,2.344,.16,iron,M.METAL)
   for(let j of [-1,1])p.box(j*.38,1.103,.079,.748,2.217,.085,0x9e9d93,M.METAL)
   if(l){
    p.box(.991,1.257,.076,.142,.323,.078,iron,M.METAL)
    p.disk(.991,1.217,.118,.038,.038,0xf4cd7c,M.GLOW,8)
    sign(p,0,2.536,.033,1.156,.138,'ELEVATOR',steel,'Sans',685,4)
   }
  }
 }
 if(l){
  for(let s of [-1,1])q.box(s*1.5,9.456,-2.317,.124,.106,5.739,0x83796b,M.METAL)
  q.box(0,9.344,-2.653,1.416,.056,.123,0xfff1cc,M.GLOW)
  sign(q,w*.5-.22,2.166,.397,.278,.376,'1',0x534c47,'Sans',720)
 }
}
function stairs(plan){
 for(const i of [0,7,16,24]){
  const f=site(null).sub(x1-(i+.5)*bay,z0-.233,pi)
  install(plan,f,tower,[bay,i],6.64)
  for(let s of [-1,1])block(plan,f.sub(s*(bay*.5-.221),.105),.461,.561)
  const right=i===7,main=right||i===16
  for(let j=0;j<2;j++){
   const q=f.sub(main?(right?-1.162:1.162):.052,-1.924,right?pi:0,H*j)
   stairPair(plan,q,H,3.051,2.618,steel,0x978d7b)
  }
  if(main)block(plan,f.sub((right?1:-1)*bay*.317,-4.771),2.91,2.237)
 }
}
function insideFloor(plan){
 const zBays=[z0+5.88,z0+23.76,z0+42.04,z0+60.242]
 for(let j=1;j<=24;j++){
  const X=x0+j*bay
  for(let [k,z]of zBays.entries()){
   if(k===2&&j>=4&&j<=11)continue
   const q=site(null).sub(X,z)
   install(plan,q,(p,_,l)=>{
    p.box(0,H,0,.59,2*H,.589,precast,M.CONCRETE)
    for(let k=1;k<3;k++)p.box(0,k*H-.421,0,.919,.424,.944,0xa39686,M.CONCRETE)
    if(l){
     p.box(0,.779,0,.602,1.558,.601,0xbaa588,M.CONCRETE)
     p.box(0,1.48,0,.611,.134,.61,0xd1aa57,M.METAL)
    }
   },null,.661)
   block(plan,q,.637,.631)
  }
 }
 for(let i=0;i<4;i++){
  let z=z0+(i+.5)*(z1-z0)/4
  for(let j=1;j<=24;j++){
   if(i===2&&j>=3&&j<=12)continue
   let x=x0+j*bay
   install(plan,site(null).sub(x,z),(f,_,l)=>{
    for(let y of [H,2*H]){
     f.box(0,y-.332,0,.337,.286,(z1-z0)*.25,0xb1a99a,M.CONCRETE)
     if(l)for(let v of [-3.881,-1.921,1.992,3.98])f.box(v,y-.253,0,.146,.166,(z1-z0)*.25,0xa9a195,M.CONCRETE)
    }
   },null,10.177)
   if(j%2===1)workLight(plan,x+2.183,z,H,true)
  }
 }
 for(let [k,z]of [135.646,148.748,154.41,167.077,173.479,186.877,192.619,203.17].entries()){
  for(let j=1;j<24;j++){
   const x=x0+j*bay
   // The stair halls, through aisles, portals and vehicle ramp take up
   // whole structural bays. Keep the returns at either end clear.
   if(k===0&&[6,7,8,9,16,17,18].includes(j)||k===7&&[13,14,15].includes(j))continue
   if((k===4||k===5)&&j>=3&&j<=11)continue
   if(k===6&&j>=3&&j<=11)continue
   const driveway=k===0&&[3,12,22].includes(j)
   const lane=k>=1&&k<=6&&(j===1||j===12||j===22||j===23)
   const row=(k===1||k===2)&&[6,17].includes(j)?'axa':j===8&&k===6?'Vs.':'???'
   const w=bay/3
   if(!lane&&!driveway)bays(plan,x,z,0,row,{w,d:5.272,y:.008,rate:k<3?.594:.407,reverse:k%2===1,blocks:k===0})
   if(!lane){
    roofRow(plan,x,z,0,3,w,5.317,H,k<4?.473:.284,k%2===1)
    if(!(j>=20&&k>=5))roofRow(plan,x,z,0,3,w,5.317,H*2,k<4?.178:.047,k%2===1)
   }
  }
 }
 for(let z of [142.208,160.769,179.204,197.416])for(let j of [2.4,12.4,22.56])arrow(plan,x0+bay*j,z,z===160.769||z===197.416?pi:0)
}
// The long ramp cuts through the stack, with daylight between the
// parapets. Its right-hand end is a full storey below the west end.
function ramp(plan){
 const A=-215.426,B=-152.47,N=170.314,S=189.62
 for(let j=0;j<2;j++){
  const y=(2-j)*H
  for(let p of [range(x0,z0,x1,N),range(x0,N,A,S),range(B,N,x1,S),range(x0,S,x1,z1)])slab(plan,p,y)
  for(let i=0;i<3;i++){
   const step=(B-A)/3,x=A+i*step,h=y-H*i/3
   plan.add(x+.5*step,(N+S)*.5,14.9,(b,_,l)=>{
    const q=site(b,h).sub(x,0)
    q.b.quad(q.p(0,0,S),q.p(step,-H/3,S),q.p(step,-H/3,N),q.p(0,0,N),0xb9afa0,M.CONCRETE)
    q.b.quad(q.p(0,-.218,N),q.p(step,-.218-H/3,N),q.p(step,-.218-H/3,S),q.p(0,-.218,S),0x88817c,M.CONCRETE)
    for(let z of [N,S]){
     q.beam([0,.231,z],[step,.231-H/3,z],.83,.236,precast,M.CONCRETE)
     if(l){
      q.beam([0,.968,z],[step,.968-H/3,z],.069,.076,iron,M.METAL)
      for(let k=0;k<8;k++)q.pole(step*k/8,z,.641-H/3*k/8,.31,.028,iron,M.METAL)
     }
    }
    if(l)for(let k=0;k<8;k++)for(let z of [N+2.618,S-2.618])
     q.flat(step*(k+.5)/8,.009-H*(k+.5)/24,z,.093,5.063,0xefe8d3,M.WHITELINE)
   })
  }
 }
 for(let z of [N,S])block(plan,site(null).sub((A+B)*.5,z),B-A,.276)
 block(plan,site(null).sub((A+B)*.5,(N+S)*.5),B-A,S-N)
}

function canopy(q,_,l){
 const c=0xa19a89
 for(let j of [-1,1])for(let k of [-1,1]){
  q.box(8.94*j,2.04,k*3.184,.212,4.081,.216,eggshell,M.METAL)
  q.beam([8.94*j,3.56,k*3.19],[7.761*j,4.07,k*3.19],.121,.121,c,M.METAL)
 }
 q.box(0,4.113,0,19.53,.218,7.139,eggshell,M.METAL)
 if(l)for(let i=-18;i<=18;i++)q.box(i*.513,4.241,0,.119,.081,7.132,c,M.METAL)
}
function access(plan){
 const outer=0xcabfb0
 // Match the ends of the sidewalk against all four service openings.
 for(let [a,b]of [[x0,-218.31],[-210.52,-148.59],[-140.75,-70.97],[-63.25,x1]])
  plinth(plan,a,129.433,b,132.672,.146,outer)
 for(let [x,w]of [[-177.58,11.5],[-102.33,9.42],[-52.26,6.94]]){
  table(plan,x,120.66,x,129.433,w,9)
  for(let s of [-1,1])stop(plan,x+s*(w*.5+1.802),125+s*1.951,s*pi/2,true,3.084)
 }
 for(let x of [-214.4,-67.114])stop(plan,x,131.131,0,true,5.878)
 // The landscaping along Quarry Road is interrupted by the pair of
 // open portal lanes and the western stair, not a continuous hedge.
 for(let [a,b]of [[-241.2,-216.04],[-214.22,-181.56],[-180.102,-137.12],[-126.801,-79.664],[-78.198,-48.14]]){
  const x=(a+b)*.5
  const z=a< -154?210.381:209.345
  hedge(plan,[a,z],[b,z],1.247,.701,.127,0x40582c)
  pavement(plan,range(a,206.861,b,z+.902),0x78533c,.119,M.SOIL,0)
 }
 for(let x=-236.71;x< -55;x+=7.909){
  if(x> -138.21&&x< -126.42)continue
  const z=x< -154?209.16:208.768
  plan.tree(x,z,x< -148?10:1,5.736+sin(x)*1.387,2.721+.55*cos(x),.197)
 }
 for(let [a,b,c,d]of [[-244.34,139,-244.27,153],[-244.21,171,-244.17,203],[-45.418,134,-45.053,177]]){
  hedge(plan,[a,b],[c,d],1.14,.663,.117,0x59713a)
  plinth(plan,a-.844,b,c+.988,d,.114,0x785c41,M.SOIL,0)
 }
}
export function quarryGarage(plan){
 plan.envelope(range(x0,z0,x1,z1),'#c5bbac')
 ramp(plan)
 insideFloor(plan)
 // The two street returns are shorter than the south edge. Panels are
 // ordered in the direction of the outward normal used for their letters.
 flank(plan,[x1,z0],[x0,z0],25,{0:'stair',1:'rail',2:'exit',3:'green',5:'rail',6:'lift',7:'stair',9:'plant',12:'entry',13:'green',14:'green',16:'stair',17:'lift',19:'rail',21:'exit',22:'rail',24:'stair'},true)
 flank(plan,[x0,z1],[x1,z1],25,{0:'rail',1:'green',3:'plant',5:'green',6:'green',8:'rail',13:'entry',14:'exit',15:'rail',18:'green',19:'green',22:'plant'})
 flank(plan,[x0,z0],[x0,z1],10,{1:'rail',2:'plant',3:'exit',4:'entry',5:'green',6:'rail',7:'plant',8:'green'})
 flank(plan,[x1,z1],[x1,z0],10,{0:'rail',1:'plant',2:'exit',3:'entry',6:'green',7:'green',9:'rail'})
 stairs(plan)
 // Four rows of pole lamps and two shaded rows of rooftop spaces.
 for(let j=2;j<=23;j+=3){
  const x=x0+j*bay
  for(let z of [138.577,151.672,189.877,200.302]){
   if(z===138.577&&[8,17].includes(j)||z===189.877&&j>=4&&j<=11||z>189&&j>=20)continue
   lampPair(plan,x,z,pi/2,2*H,5.937,.386)
  }
 }
 install(plan,site(null,2*H).sub(-65.152,196.32),canopy,null,10.891)
 install(plan,site(null,2*H).sub(-52.461,182.817,pi/2),canopy,null,10.891)
 access(plan)
}
