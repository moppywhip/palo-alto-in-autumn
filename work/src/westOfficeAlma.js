import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// The Channing frontage has a double-height opening, brick-faced art
// panel, turned corner windows and small publicly accessible seating area.
const ivory=0xe1dbcb,tan=0xb2a590,putty=0xbab5a9,claret=0x914e3b,copper=0x835539
const wire=0x505655,white=0xebe9df,hard=0x7e827e,cinder=0x3f4847
function walkline(r){
 // Ground-level vestibules and piers sit back below the upper offices.
 return r[4].map((t,i)=>i%2?max(572.219,t):max(-162.486,t))
}
function artSign(q,l){
 if(!l)return
 // Two intertwined metal ribbons set in front of the brick spine.
 let n=l===2?33:16,p=q.sub(0,.137,0,7.013)
 for(let dir of [-1,1]){
  const sample=t=>[dir*.522*cos(t),.373*t,.111+dir*.074*sin(t)]
  for(let j=0;j<n;j++){
   const a=(j/n-.5)*3.153*pi,u=sample(a),v=sample(a+3.153*pi/n)
   p.pipe(u,v,.041,dir<0?0xc5a175:0xcdc4b0,M.CHROME,.039,5)
   if(j%4===2)p.pipe([u[0],u[1],-.164],u,.011,0x65472d,M.METAL)
  }
 }
 for(let j of [-1,1])p.ring(0,j*.94,.226,.31,.344,.022,0xc4a871,M.METAL,14,0,pi*2)
}
function streetbench(b,g){
 let v=new Frame(b,-146.124,572.764,pi)
 if(g){
  g.rect(v,0,.283,2.081,.569)
  g.rect(v,-.547,-.179,3.491,.527)
  return
 }
 v.box(-.547,.442,-.178,3.503,.653,.575,0xabaa9c,M.CONCRETE)
 for(let j=0;j<2;j++)v.box(-2.208,.451,.068+j*.334,.434,.643,.379,0xabaa9c,M.CONCRETE)
 for(let j=-2;j<4;j++)bush(v,j*.54-.753,.724,-.19,.288,.71,0x526b42,rng(917+j),1)
 const color=0x724d39
 v.box(0,.596,.331,2.109,.06,.591,color,M.METAL)
 v.box(0,.811,.066,2.088,.472,.037,color,M.METAL)
 for(let d of [-1,1]){
  v.box(.834*d,.373,.303,.057,.451,.511,color,M.METAL)
  v.box(.834*d,.162,.303,.096,.059,.56,color,M.METAL)
 }
 // Irregular cut slots in the metal back.
 v.front(-.789,.821,.091,.263,.084,wire,M.METAL)
 v.front(.747,.849,.09,.027,.256,wire,M.METAL)
 v.front(.669,.849,.091,.022,.178,wire,M.METAL)
 for(let j=0;j<8;j++){
  const a=j*.128-.359
  v.beam([a,.837+.058*sin(a*9),.091],[a+.128,.837+.058*sin((a+.128)*9),.091],.015,.011,cinder,M.METAL)
 }
}
function officeTop(q,w,h,l){
 const y=h-2.865
 q.box(0,y+1.383,-.192,w+.034,2.937,.418,ivory,M.STUCCO)
 cap(q,w,h,0x6d675f,M.METAL)
 if(w>1.629)grating(q,0,w-.522,y+.286,h-.394,max(1,round(w/1.327)),silver,23,l,.054,3,.062)
}
function podiumFace(q,w,h,l){
 // The planted edge and covered glass doors stand inside the vertical red wall.
 let p=q.sub(0,-.316)
 grating(p,0,w,.147,3.429,4,wire,23,l,.027,3)
 door(p,0,.147,2.297,2.769,wire,l,'',true,23,false,.184)
 if(l)sign(p,0,2.5,.241,.576,.212,'901',white)
 q.box(0,7.092,-.052,w+.026,7.598,.242,claret,M.BRICK)
 q.box(0,3.391,.017,w+.022,.179,.516,tint(claret,.736),M.STONE)
 artSign(q,l)
 officeTop(q,w,h,l)
}
function arcade(q,w,h,l){
 // Use a true reveal with visible side returns and an elliptical soffit line.
 let u=w-.693
 q.box(0,h-3.252,-.143,w+.129,5.388,.318,tan,M.STUCCO)
 let v=reveal(q,0,u,.149,7.548,1.513,0x8f8171)
 for(let d of [-1,1])q.box(w*.486*d,4.733,-.437,.567,9.512,.938,tan,M.STUCCO)
 grating(v,0,u,.173,7.586,8,wire,23,l,.031,4)
 door(v,1.517,.121,2.243,3.236,wire,l,'',true)
 if(l){
  for(let j=-2;j<=2;j++)v.pole(j*1.688,.349,.112,7.527,.088,cinder,M.METAL)
  q.ring(0,6.636,.037,u/2,1.176,.213,0x726254,M.STONE,19)
 }
 officeTop(q,w,h,l)
}
function almaSide(v,w,h,l,i){
 v.front(0,h/2,-.024,w+.067,h,0xbab2a4,M.STUCCO)
 let width=max(.97,w-1.367)
 if(i===11){
  for(let k=0;k<3;k++)light(v,0,width,k*3.236+1.071,l)
 }else{
  for(let k=0;k<2;k++){
   let y=k*3.582+3.417
   v.box(0,y+1.711,.017,width,3.211,.091,0x6a675f,M.STONE)
   grating(v,0,width-.306,y+.097,y+3.133,max(2,round(width/1.151)),wire,23,l,.077,2)
   v.box(0,y+.069,.222,width+.121,.373,.631,tan,M.STONE)
   if(l){
    for(let s=-1;s<=1;s++)v.box(s*(width*.49),y+.631,.532,.067,1.011,.061,wire,M.METAL)
    for(let k=0;k<6;k++)v.box(0,y+.316+k*.166,.558,width,.039,.051,wire,M.METAL)
   }
  }
  for(let d of [-1,1])v.box(d*(width*.5),6.961,.213,.292,7.349,.432,0x9d8e7d,M.STUCCO)
  v.box(0,1.642,.058,width-.098,1.29,.192,0x73716c,M.METAL)
  grating(v,0,width-.193,1.063,2.121,max(2,round(width/1.107)),hard,23,l,.164,1)
 }
 officeTop(v,w,h,l)
}
function light(v,x,W,y,l){
 pane(v,x,W,y,y+1.796,2,silver,23,l,.031,y+1.109)
 if(l)v.box(x,y-.038,.088,W+.164,.085,.235,0xbeb39e,M.STONE)
}
function tower(b,r,l){
 const h=13.753
 r=r.slice()
 r[4]=walkline(r)
 b.poly([r[4]],h-.074,0x8a8174,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===7){podiumFace(q,w,h,l);return}
  if(i===5){arcade(q,w,h,l);return}
  if(i===10||i===11||i===12){almaSide(q,w,h,l,i);return}
  q.front(0,h/2,-.038,w+.107,h+.044,i===6||i===8?claret:tan,i===6||i===8?M.BRICK:M.STUCCO)
  if(i===9){
   q.box(-.483,6.677,.092,3.637,6.767,.214,0xb4a991,M.STONE)
   grating(q,-.483,3.212,3.687,9.876,2,silver,23,l,.186,5,.081)
   q.box(-2.257,5.287,.039,.181,10.533,.373,ivory,M.STONE)
  }else if(w>3){
   let n=round(w/3.422),u=w/n
   for(let k=0;k<n;k++){
    const x=(k+.5-n/2)*u
    if(i===2&&k===4){
     door(q,x,.066,1.459,2.797,wire,l)
     if(l)sign(q,x,2.482,.227,.454,.145,'909',white)
    }else light(q,x,u-.925,1.236,l)
    light(q,x,u-.925,4.461,l)
    light(q,x,u-.925,7.579,l)
   }
  }
  officeTop(q,w,h,l)
 })
 const a=new Frame(b,-147.611,573.78)
 a.flat(0,.117,-.517,31.36,3.124,0xb8b1a5,M.CONCRETE)
 a.flat(-14.684,.113,13.638,4.371,27.389,0xb8b4ab,M.CONCRETE)
 streetbench(b)
}


function bladeShade(q,w,l){
 q.box(0,2.933,.638,w+.147,.073,1.462,0x202121,M.FABRIC)
 q.box(0,2.838,1.342,w+.233,.175,.139,0x282927,M.FABRIC)
 if(l)for(let side of [-1,1]){
  let s=q.sub(w*.5*side,0)
  s.beam([0,2.265,.041],[0,2.88,1.335],.051,.047,0x1f2728,M.METAL)
  s.box(0,2.55,.072,.049,.669,.079,wire,M.METAL)
 }
}
function fascia(q,w,h,l){
 const plaster=0xe2d5bb
 q.box(0,h/2,-.204,w+.034,h,.391,plaster,M.STUCCO)
 q.box(0,h-.561,.035,w+.099,.156,.368,ivory,M.STUCCO)
 q.box(0,h-.766,.154,w+.233,.247,.541,putty,M.STONE)
 q.box(0,h-.89,.184,w+.279,.079,.578,ivory,M.STUCCO)
 q.box(0,h-.983,.116,w+.197,.151,.413,tan,M.STUCCO)
 q.box(0,h-1.081,.084,w+.142,.07,.329,ivory,M.STUCCO)
 cap(q,w,h,ivory,M.STUCCO,.249)
 for(let d of [-1,1]){
  const v=q.sub((w/2-.271)*d,0)
  v.box(0,(h-1.039)*.5,.077,.528,h-1.143,.228,ivory,M.STUCCO)
  v.box(0,h-1.113,.116,.651,.125,.406,putty,M.STONE)
  if(l){
   v.box(0,h-1.213,.076,.686,.061,.358,white,M.STONE)
   v.box(0,.416,.104,.62,.611,.337,putty,M.STUCCO)
  }
 }
}
function logo925(q,l){
 if(!l)return
 let v=q.sub(1.701,.134,0,3.631)
 // The sign and frosted glass are from the 2025 street-facing entrance.
 sign(v,.383,-.035,.012,1.963,.502,'Venafi',0x474340,'Sans',620,0)
 sign(v,.349,0,.069,1.963,.503,'Venafi',0x343354,'Sans',620,0)
 for(let i=0;i<2;i++){
  v.beam([-1.459+i*.177,.311,.051],[-1.084,-.23+i*.171,.051],.083,.073,i?0x693842:0x382135,M.METAL)
  v.beam([-.709-i*.144,.311,.051],[-1.083,-.23+i*.171,.051],.088,.073,i?0x693842:0x382135,M.METAL)
 }
}
function legal(b,r,l){
 let first=r[0]===59741,last=r[0]===59739,h=first?5.49:last?5.427:5.436
 let number=first?'917':last?'925':'921'
 b.poly([r[4]],h-.177,0x968f82,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===(first?3:0)){
   fascia(q,w,h,l)
   let xDoor=1.618,u=w/2-.843
   pane(q,-w/4+.09,u,.355,2.829,2,cinder,23,l,.058,2.285)
   pane(q,w*.25-.058,u,.194,2.848,3,cinder,23,l,.076,2.356)
   door(q,xDoor,.179,1.233,2.807,cinder,l)
   bladeShade(q.sub(-w/4,0),u+.249,l)
   bladeShade(q.sub(w/4,0),u+.282,l)
   if(last)logo925(q,l)
   if(l){
    sign(q,xDoor,2.512,.339,.489,.173,number,white)
    for(let s of [-1,1]){
     let v=q.sub(s*w*.242,.156)
     v.front(0,1.365,.021,u-.116,1.488,last?0x98a5a3:0xabb3ae,M.GLASS)
    }
    if(last){
     q.front(xDoor,1.411,.283,1.093,1.381,0xbcc9c8,M.GLASS)
     sign(q,xDoor,1.589,.287,.794,.206,'Venafi',0x433c62,'Sans',640,0)
    }
   }
   q.flat(0,.114,.912,w+.022,1.866,0xb1afa5,M.CONCRETE)
   for(let s of [-1,1])tuft(q,s*(w/2-.288),.154,.433,.373,.55,0xb89d58,rng(6271+i))
   return
  }
  q.front(0,h/2,-.056,w+.145,h,0xb5a58d,M.STUCCO)
  cap(q,w,h,0xa69e91,M.METAL)
  if(w>18&&i!==(first?2:3))grating(q,0,w-1.121,3.364,4.194,19,hard,23,l,.019,2)
  else if(i===(first?1:2)||last&&i===4){
   door(q,1.681,.012,1.183,2.669,iron,l)
   pane(q,-1.436,2.636,1.153,2.477,3,silver,23,l,.026)
  }
 })
}
function tenantHall(f,u,l){
 room(f,u,3.744,5.859,0xcecabd,0x7d807a,0xf2efea,.157)
 f.front(0,1.945,-5.825,u-.033,3.598,0x985a41,M.BRICK)
 // Yellow sofa glimpsed behind the glass on the right of the entry.
 let p=f.sub(u*.32,-1.177,pi/2)
 p.box(0,.422,0,1.708,.461,.728,0xcfad31,M.FABRIC)
 p.box(0,.756,.316,1.709,.61,.121,0xe6c642,M.FABRIC)
 if(l){
  for(let d of [-1,1])p.box(.844*d,.649,0,.138,.294,.737,0xe7c545,M.FABRIC)
  f.box(-1.446,.716,-1.726,1.246,1.121,.683,0x8e6e51,M.PLANK)
  tablet(f,-1.442,-1.746,1.285,l)
 }
}
function boardroom(f,u,l){
 room(f,u,3.721,5.902,0xd9d4c5,0x6c6c66,0xe9eae6,.15)
 f.front(0,1.915,-5.887,u-.06,3.517,0x95543f,M.BRICK)
 f.box(-u*.49,1.748,-3.155,.056,1.829,3.557,0xdaddd8,M.METAL)
 f.box(0,1.92,-5.809,1.474,.875,.148,iron,M.METAL)
 f.front(0,1.92,-5.727,1.402,.781,0x253439,M.METAL)
 f.box(0,.915,-2.932,1.492,.114,3.189,0x9d6640,M.PLANK)
 f.box(0,3.554,-2.932,.345,.078,2.549,white,M.METAL)
 f.box(0,3.508,-2.932,.303,.035,2.489,0xffe1b6,M.GLOW)
 if(!l)return
 for(let dir of [-1,1]){
  f.box(0,.558,-2.932+dir*1.257,1.114,.823,.086,cinder,M.METAL)
  for(let j=-1;j<=1;j++){
   let p=f.sub(dir*1.025,-2.932+j*.897,pi/2*dir)
   p.box(0,.631,0,.449,.109,.512,0x2d4652,M.FABRIC)
   p.box(0,.933,-.219,.476,.659,.082,0x253e49,M.FABRIC)
   if(l<2)continue
   for(let k=0;k<5;k++)p.box(0,.741+k*.108,-.181,.446,.021,.044,0x42616e,M.FABRIC)
   p.pole(0,0,.203,.386,.044,silver,M.METAL)
   for(let d of [-1,1]){
    p.box(.263*d,.829,0,.031,.042,.382,silver,M.METAL)
    p.box(.263*d,.717,-.164,.026,.243,.035,silver,M.METAL)
   }
  }
 }
}
function tarlton(b,r,l){
 const h=4.436,c=0xc6baa8
 b.poly([r[4]],h,0x82796e,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i!==4)q.front(0,h/2,-.039,w+.093,h,c,M.STUCCO)
  cap(q,w,h,hard,M.METAL)
  if(i===4){
   const n=4,u=w/n
   for(let j=0;j<n;j++){
    let v=q.sub(w*((j+.5)/n-.5),0)
    v.box(-u*.5,2.261,.039,.662,4.527,.243,0x71685f,M.STONE)
    v.box(0,4.067,-.036,u,.767,.221,c,M.STUCCO)
    if(j<2){
     v.box(0,.098,0,u,.195,.278,hard,M.STONE)
     if(j===0)tenantHall(v,u,l)
     else boardroom(v,u,l)
    }else{
     v.front(0,1.834,-.045,u,3.797,c,M.STUCCO)
     grating(v,0,u-.65,.274,3.729,2,silver,23,l,.066,3,.083,0xb3bcbc)
    }
    if(j===0){
     for(let s of [-1,1]){
      let w=(u-.67-1.757)/2,x=s*(.887+w*.5)
      glazing(v,x,w,.187,3.771,1,silver,l,.104,2.685,.068,.353)
      v.box(x,1.151,.075,w,.076,.092,silver,M.METAL)
     }
     entry(v,0,.128,1.771,3.777,silver,l,'955',true,2.626,.182)
     v.box(u*.5,2.465,.175,.581,4.446,.253,0x504f4e,M.STONE)
     if(l)for(let [k,ch]of [...'955'].entries())sign(v,u*.5,3.587-k*.462,.314,.426,.392,ch,white,'Sans',658,1)
    }else if(j===1){
     glazing(v,0,u-.658,.167,3.752,3,silver,l,.083,2.647,.061,.278)
     v.box(0,1.23,.081,u-.667,.078,.132,silver,M.METAL)
    }else if(l)v.front(0,1.261,.216,u-.77,.751,0x9ca69c,M.GLASS)
   }
   q.box(0,3.815,.536,w+.161,.167,1.196,fog,M.METAL)
   q.box(0,3.923,.849,w+.23,.079,.644,white,M.METAL)
  }else if(i===2){
   q.box(0,h-.217,.046,w,.738,.131,claret,M.BRICK)
   grating(q,0,w-1.022,.772,3.421,6,silver,23,l,.049,3)
   door(q,-2.588,.193,1.418,2.757,silver,l)
  }else if(w>16){
   let n=round(w/5),u=w/n
   for(let j=0;j<n;j++){
    let v=q.sub((j+.5-n/2)*u,0)
    if(i===6&&j===2)door(v,0,.027,1.193,2.591,wire,l)
    else grating(v,0,u-.794,1.044,3.128,3,silver,23,l,.036,3)
   }
  }
 })
 let v=new Frame(b,-161.781,652.923)
 v.flat(0,.115,.118,4.327,21.628,0xb8b2a8,M.CONCRETE)
 v.flat(-.921,.114,-15.449,2.919,13.261,0xbcb5ad,M.CONCRETE)
 if(l){
  v.box(.839,.217,-4.77,1.341,.173,2.678,0x84725d,M.CONCRETE)
  v.box(.839,.311,-4.77,1.264,.048,2.599,0x60533c,M.SOIL)
  for(let j=-1;j<=1;j++)bush(v,.838,.328,-4.788+j*.784,.533,.429,0x709446,rng(j+52),l)
 }
}
const fog=0xa8a798
export const southOffices={51633:tower,59741:legal,59740:legal,59739:legal,59738:tarlton}
export function officeWalls(g,r){
 if(r[0]===51633){
  g.poly(walkline(r),.131)
  streetbench(null,g)
  return true
 }
 if(r[0]===59738)g.rect(new Frame(null,-161.781,652.923),.839,-4.77,1.341,2.678)
 return false
}
export function officeGuests(dine,stand){dine(new Frame(null,-145.657,572.419,pi,.137),33)}

