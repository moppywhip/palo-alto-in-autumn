import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {hip,gable,door as panelDoor} from './house.js'

// Service buildings among the smaller houses on both sides of Everett.
// Only the known, retained name on the old plumbing shop is painted on
// the building in this block. The current interiors are workspaces.
const slate=0x575a5a,stone=0xc5baa3,frost=0xe0ddd0,gray=0x8d8e88,charcoal=0x444748
const black=0x242c2a,mint=0x789468,umber=0x6a5344,teak=0xa88663,linen=0xf0ede1
function shadeLine(q,w,h,l,c=slate,d=1.023,step=1.139){
 q.box(0,h,d/2,w,.068,d,c,M.METAL)
 q.box(0,h-.024,d,w+.046,.128,.092,tint(c,.781),M.METAL)
 if(!l)return
 let n=max(1,round(w/step))
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),h-.076,d*.5,.063,.134,d,c,M.METAL)
}
function unit(q,x,z,h,l,w=1.32,d=1.522){
 const p=q.sub(x,z,0,h)
 p.box(0,.383,0,w,.796,d,0x928f84,M.METAL)
 p.box(0,.799,0,w+.07,.076,d+.07,0xcac8c1,M.METAL)
 p.pole(0,0,.842,.041,min(w,d)*.367,0x4b4f4e,M.METAL)
 if(!l)return
 for(let j=0;j<7;j++)p.box(0,.186+j*.077,d*.5,w*.84,.023,.076,0x3e4542,M.METAL)
 p.pole(0,0,.881,.068,.11,silver,M.METAL)
}
function plaster(q,w,h,c,m=M.STUCCO){
 q.box(0,h/2,-.143,w,h,.295,c,m)
 q.box(0,.267,.044,w,.486,.094,tint(c,.693),M.CONCRETE)
}
function oakDesk(f,l,w=1.612){
 f.box(0,.929,0,w,.093,.813,teak,M.PLANK)
 for(let s of [-1,1])f.box(s*w*.417,.489,0,.085,.814,.677,slate,M.METAL)
 if(l){
  f.box(0,1.315,.043,.725,.389,.081,0x313434,M.METAL)
  f.box(0,1.142,.043,.092,.342,.087,silver,M.METAL)
  f.box(.357,1.026,-.193,.119,.218,.117,linen,M.METAL)
  f.pole(0,-.709,.16,.432,.062,slate,M.METAL)
  f.box(0,.631,-.709,.61,.136,.558,0x404c50,M.FABRIC)
  f.box(0,.953,-.934,.613,.672,.098,0x3a4548,M.FABRIC)
 }
}
function barrel(q,w,d,eave,rise,c,l){
 let n=l?24:9
 const p=t=>[w*(t-.5),eave+rise*(1-4*(t-.5)*(t-.5))]
 for(let j=0;j<n;j++){
  const [x,y]=p(j/n),[a,b]=p((j+1)/n)
  q.b.quad(q.p(x,y,0),q.p(a,b,0),q.p(a,b,-d),q.p(x,y,-d),c,M.TIN)
  if(l)q.beam([x,y-.017,0],[x,y-.017,-d],.059,.052,tint(c,.848),M.METAL)
  for(let z of [0,-d])q.b.quad(q.p(x,eave-.061,z),q.p(a,eave-.061,z),q.p(a,b,z),q.p(x,y,z),slate,M.STUCCO)
 }
}
function dahl(b,r,l){
 const e=edge(r[4],6),w=e.w,q=new Frame(b,e.cx,e.cz,e.a)
 const graphite=0x655e57,body=0xa8a699
 // The barrel is concealed at the street by a stepped sign parapet.
 barrel(q.sub(0,-.462),w,33.948,4.036,1.136,0x9c9a8d,l)
 perimeter(b,r,(p,d,i)=>{
  if(i===6)return
  if(i===2){
   plaster(p,d,4.577,body)
   grating(p,-1.168,4.288,.267,3.921,5,black,M.GLASS,l,.031,6,.054,0x9aa5a6)
   door(p,2.322,.064,1.231,2.731,black,l,'',false,M.GLASS)
  }else{
   plaster(p,d,4.353,body)
   if(d>12){
    let n=round(d/3.622)
    for(let j=0;j<n;j++){
     const t=p.sub(((j+.5)/n-.5)*d,0)
     t.box(d/n*.49,2.146,.043,.176,4.265,.195,0x90897d,M.CONCRETE)
     grating(t,0,d/n-.914,2.198,3.529,4,graphite,41,l,.051,2,.042,0xc2c6c6)
    }
    if(i===7)door(p,-d*.5+1.739,.106,1.316,2.737,iron,l)
   }
  }
  cap(p,d,4.444,gray,M.METAL)
 })
 b.poly([r[4]],4.131,0x959081,M.GRAVEL)
 room(q,w-.174,4.03,9.446,0xded9ce,0xb5b1a7,0xece7dc)
 for(let i of [-1,1]){
  const p=q.sub(i*2.794,-.231)
  glazing(p,0,3.187,.284,3.581,4,graphite,l,0,0,.056,.537)
  for(let j=1;j<=5;j++){
   p.box(0,.266+.551*j,.027,3.272,.077,.111,0xd3cebe,M.METAL)
   if(l)for(let x of [-1.421,1.421])p.box(x,.265+.551*j,.129,.118,.089,.122,silver,M.METAL)
  }
  for(let k of [-1,1])p.box(k*1.674,1.834,.029,.172,3.581,.408,slate,M.METAL)
  p.box(0,.17,.012,3.362,.217,.462,0xa6987d,M.CONCRETE)
  for(let j of [1,2]){
   oakDesk(p.sub(.096,-2.948*j),l)
   if(l)tracklights(p,0,-1.969*j,3.711,2.752,3,l)
  }
 }
 const u=q.sub(0,-.488)
 entry(u,0,0,1.336,3.234,black,l,'329',false,2.662)
 for(let s of [-1,1]){
  u.box(.879*s,1.849,.214,.451,3.682,.584,body,M.STUCCO)
  q.box((w*.5-.135)*s,2.271,-.16,.331,4.62,.514,body,M.STUCCO)
  q.box(s*1.027,1.825,-.063,.298,3.647,.448,0x989689,M.STUCCO)
 }
 u.box(0,.127,.251,1.78,.16,.646,0x948d80,M.STONE)
 u.box(0,3.471,.168,1.731,.477,.559,body,M.STUCCO)
 q.flat(0,.131,1.372,w-.192,3.631,0xb5ae9e,M.CONCRETE)
 const claret=0x6b2d25
 q.box(0,4.187,-.181,w,1.281,.48,body,M.STUCCO)
 q.box(0,4.999,-.184,w-.858,.577,.497,body,M.STUCCO)
 q.box(0,5.234,-.174,w-.713,.15,.648,0x726862,M.METAL)
 for(let y of [3.642,4.978])q.box(0,y,.071,w-.641,.079,.218,0xddd4bd,M.STONE)
 sign(q,0,4.695,.113,6.177,.429,'JOHN F. DAHL',claret,'Fraunces',771,4)
 sign(q,0,4.161,.114,7.324,.456,'PLUMBING  &  HEATING',claret,'Narrow',735,7)
 sign(q,0,3.837,.117,1.794,.184,'SINCE 1895',0x453730,'Sans',612,7)
 for(let x of [-2.797,0,2.797])barnLamp(q,x,5.173,.169,l,graphite)
 if(!l)return
 for(let j=0;j<5;j++){
  const p=q.sub(0,-1.341-j*1.771)
  p.box(0,3.792,0,w-.388,.189,.101,0xdad6c8,M.PLANK)
  for(let s of [-1,1])p.beam([s*3.356,3.762,0],[s*4.202,3.092,0],.154,.115,0xe3ddd2,M.PLANK)
 }
 const back=q.sub(0,-9.387)
 back.disk(0,2.138,.045,.647,.647,0xa44534,M.FABRIC)
 back.disk(0,2.138,.058,.458,.458,0xdfd4b3,M.FABRIC)
 counter(back.sub(0,1.047),4.291,1.207,.952,teak,stone)
}
function deck316(b,l){
 const p=new Frame(b,-112.582,-223.539,pi/2)
 p.box(0,3.504,1.139,7.421,.281,2.574,0x766551,M.PLANK)
 p.box(0,4.614,2.403,7.459,.067,.081,slate,M.METAL)
 for(let s of [-1,1]){
  p.box(s*3.618,1.767,2.315,.155,3.471,.154,slate,M.METAL)
  p.box(s*3.65,4.609,1.242,.069,.066,2.338,slate,M.METAL)
  p.box(s*3.664,4.131,2.407,.079,1.037,.067,slate,M.METAL)
 }
 if(l){
  for(let j=0;j<48;j++)p.box((j-23.5)*.152,4.126,2.394,.027,1.023,.036,slate,M.METAL)
  for(let j=0;j<3;j++)p.box(0,3.972+j*.194,2.414,7.446,.033,.033,slate,M.METAL)
 }
 const stairs=p.sub(-1.628,2.437,pi)
 for(let j=0;j<19;j++){
  const x=-j*.271,y=3.411-j*.177
  stairs.box(x,y,-.733,.293,.111,1.451,0x867359,M.PLANK)
 }
 for(let z of [-1.438,-.042]){
  stairs.beam([.258,3.484,z],[-5.073,.034,z],.158,.116,slate,M.METAL)
  stairs.beam([.258,4.444,z],[-5.073,1.002,z],.067,.058,slate,M.METAL)
  for(let j=0;j<=6;j++)stairs.box(-j*.827,3.924-j*.539,z,.071,.997,.071,slate,M.METAL)
 }
}
function studio316(b,r,l){
 const olive=0x87a240,deep=0x4e5554,trim=0x92928e
 perimeter(b,r,(p,w,i)=>{
  const front=i===2,back=i===0
  plaster(p,w,6.741,deep,M.CLAP)
  cap(p,w,6.889,0x4e534f,M.METAL)
  p.box(0,3.547,.042,w,.208,.28,olive,M.METAL)
  if(front||back){
   const a=front?-2.877:2.244
   if(front){
    p.box(a,1.547,.053,1.522,2.742,.221,olive,M.PLANK)
    grating(p,a,1.132,.827,2.704,2,olive,M.GLASS,l,.19,2,.038,0x9cacae)
    p.box(a+.587,1.267,.278,.049,.298,.05,silver,M.METAL)
    shadeLine(p.sub(a,0),2.032,3.082,l,olive,.968)
    sign(p,a,3.291,.104,.609,.277,'320',white,'Sans',651,8)
    grating(p,.216,3.591,.914,2.901,3,charcoal,M.BLINDS,l,.04,2,.061,0xa9afa9)
    door(p,3.461,.039,1.282,2.685,black,l,'316',false,M.WINDOW)
   }else{
    door(p,-2.783,.045,1.548,2.749,charcoal,l,'',false,M.WINDOW)
    door(p.sub(.787,.012,0,3.458),0,.04,1.68,2.576,charcoal,l,'',false,M.WINDOW)
    grating(p,-2.369,2.63,4.403,6.052,3,trim,M.BLINDS,l,.041,2)
   }
   if(front)for(let j=-1;j<=1;j++)grating(p,j*3.132,2.169,4.196,6.164,2,trim,M.WINDOW,l,.052,3,.061,0xb2bbbb)
  }else{
   for(let j=0;j<5;j++){
    let q=p.sub(w*((j+.5)/5-.5),0)
    q.box(-1.902,3.367,.043,.187,6.544,.173,0x414947,M.METAL)
    for(let y of [1.014,4.397])grating(q,0,2.763,y,y+1.591,3,trim,j%2?M.WINDOW:M.BLINDS,l,.038,2,.055,0xb4bdbd)
   }
  }
 })
 b.poly([r[4]],6.667,0x938e82,M.GRAVEL)
 let q=new Frame(b,-102.673,-222.589)
 for(let x of [-4.112,0,4.112])unit(q,x,0,6.62,l)
 deck316(b,l)
 // The green door faces High, the low planting turns into the parking court.
 q.flat(10.429,.132,.021,2.616,10.711,0xb8b4a2,M.CONCRETE)
 const R=rng(320)
 for(let z of [-226.139,-220.617,-217.939])pots(q,10.328,z-q.z,R,l,.91)
}
const white=0xf0ebdf


function cornerDahl(b,r,l){
 const f=new Frame(b,-148.451,-230.099,pi/2)
 const butter=0xe2d4bd,jade=0x5c776b,h=4.466,base=1.23,ash=0x786754
 const w=7.162,d=16.709
 f.box(0,base*.5,0,w,base,d,0xa69b80,M.CLAP)
 f.box(0,2.75,-.913,w,3.441,d-1.826,butter,M.CLAP)
 hip(f,w,d,h,2.534,0x74675a,white,l,M.ROOF)
 // The south half of the Alma front pushes out to the street under a cross ridge.
 const q=f.sub(1.481,8.326)
 q.box(0,2.689,-1.27,4.128,3.341,2.544,butter,M.CLAP)
 gable(q.sub(0,-2.131),4.176,4.306,h+.104,1.328,0x655952,0xe7d4b5,white,l,M.ROOF,0,M.SHAKE,.327)
 for(let s of [-1,1]){
  const u=q.sub(s*.833,0)
  sash(u,1.124,1.816,3.817,l)
  u.box(1.147*s,2.821,.031,.162,3.256,.163,white,M.PLANK)
 }
 sash(q,.714,4.592,5.331,l)
 q.box(0,4.314,.093,4.271,.263,.267,white,M.PLANK)
 const p=f.sub(-2.062,6.653)
 p.box(0,2.765,-.254,3.019,3.441,.433,butter,M.CLAP)
 panelDoor(p.sub(.091,.051),0x5d4231,white,l,base,1.067)
 p.box(0,1.119,.827,3.027,.221,1.712,0xd0c0a0,M.PLANK)
 p.box(0,4.234,.726,3.127,.267,1.933,frost,M.PLANK)
 for(let s of [-1,1]){
  let v=p.sub(1.311*s,1.543)
  v.pole(0,0,base,2.834,.132,white,M.PLANK,.117,11)
  for(let y of [1.292,1.445,3.874,4.037])v.pole(0,0,y,.086,.176,butter,M.PLANK)
  v.beam([0,3.558,0],[-.463*s,4.098,0],.118,.107,white,M.PLANK)
 }
 p.box(.043,3.731,1.645,.757,.234,.104,jade,M.PLANK)
 sign(p,.043,3.734,1.702,.479,.167,'325',white,'Fraunces',595,4)
 const steps=p.sub(.014,1.737)
 for(let j=0;j<6;j++){
  let y=1.096-j*.159
  steps.box(0,y*.5,.319*(j+.5),1.949,y,.324,ash,M.PLANK)
  steps.box(0,y-.038,.319*(j+.5),2.022,.074,.357,0xa99274,M.PLANK)
 }
 for(let s of [-1,1]){
  const v=steps.sub(.974*s,0)
  v.beam([0,2.032,0],[0,1.104,1.964],.104,.111,white,M.PLANK)
  for(let j=0;j<=12;j++)v.box(0,1.54-.073*j,.157*j,j===12||j===0?.133:.036,1.043,j===12||j===0?.137:.038,white,M.PLANK)
 }
 for(let s of [-1,1]){
  let side=f.sub(s*w*.5,-.875,s<0?pi/2:-pi/2)
  for(let j=0;j<4;j++)sash(side.sub((j-1.5)*3.236,0),1.116,1.98,3.861,l)
  side.box(0,base,.047,15.185,.181,.137,white,M.PLANK)
  side.box(0,h-.287,.081,15.055,.227,.153,white,M.PLANK)
 }
 let R=rng(325),v=new Frame(b)
 v.flat(-159.21,.115,-230.036,4.421,7.041,0x788549,M.GRASS)
 v.flat(-159.389,.126,-232.148,4.801,2.035,0xb2a586,M.CONCRETE)
 if(l)for(let x of [-2.344,-.838,.772,2.291])bush(v,-159.127+x,.114,-228.528,.91,R.b(.862,1.516),R.pick([0x5b7345,0x71804d]),R,l)
}
function sash(p,w,b,t,l){
 p.box(0,(b+t)/2,.044,w+.184,t-b+.179,.126,frost,M.PLANK)
 pane(p,0,w,b,t,1,0xc2bdad,M.WINDOW,l,.119,(b+t)*.5,.053,0xacb8b5)
 p.box(0,b-.046,.142,w+.282,.114,.236,white,M.PLANK)
 p.box(0,t+.134,.108,w+.282,.095,.224,white,M.PLANK)
 if(l){
  for(let j of [-1,1])p.box(j*w*.167,(b+3*t)/4,.164,.026,(t-b)/2,.036,white,M.PLANK)
  p.box(0,(b+t)/2,.161,w+.127,.046,.072,white,M.PLANK)
 }
}
function sideShed(b,r,l){
 let e=edge(r[4],2),q=new Frame(b,e.cx,e.cz,e.a)
 perimeter(b,r,(p,d,i)=>{
  plaster(p,d,2.527,0xb0a58f,M.CLAP)
  if(i===2){
   for(let j=0;j<4;j++){
    let f=p.sub((j-1.5)*d*.25,.041)
    f.box(0,1.203,.015,2.708,2.169,.094,0x846e56,M.PLANK)
    f.box(-1.374,1.278,.066,.122,2.418,.107,0xc1af91,M.PLANK)
    if(l)for(let k=0;k<9;k++)f.front(0,.254+k*.215,.068,2.672,.017,0x594b3d,M.PLANK)
   }
  }
 })
 hip(q.sub(0,-1.991),e.w,4.016,2.53,.718,0x6c6558,0xa89980,l,M.ROOF)
}
function overhang(q,w,y,c,d=1.083){
 q.box(0,y,d*.5,w,.181,d,c,M.CONCRETE)
 q.box(0,y+.074,d,w+.046,.097,.092,tint(c,1.111),M.METAL)
}
function high301(b,r,l){
 const dark=0x5a6262,snow=0xe1dfd5,zinc=0x98a09f
 const p=segment(b,-77.426,-273.419,-77.426,-250.818),w=p.len
 const edge301=(f,d)=>{
  f.box(0,3.582,-.171,d,.682,.349,dark,M.METAL)
  f.box(0,7.551,-.235,d,1.397,.512,snow,M.STUCCO)
  f.box(0,8.111,.09,d+.031,.362,.314,0xb3b4ad,M.METAL)
  cap(f,d,8.379,slate,M.METAL)
  f.box(0,4.161,-.244,d,.882,.386,zinc,M.METAL)
  f.box(0,.258,-.172,d,.423,.353,0xafa99a,M.CONCRETE)
  if(l)for(let i=1;i<d/1.522;i++)f.front(-d/2+i*1.522,7.412,.029,.019,1.054,0x8e918e,M.STONE)
 }
 edge301(p,w)
 const upper=(f,d)=>{
  // A strip of shaded glass set behind the white panel faces.
  pane(f,0,d,4.345,6.986,round(d/1.61),dark,M.WINDOW,l,.071,6.515,.059,0x829899)
  f.box(0,4.199,.044,d+.015,.284,.433,zinc,M.METAL)
  shadeLine(f,d+.075,6.911,l,0x7e817e,1.086,1.68)
  if(l){
   for(let i=0;i<d/1.659;i++){
    const x=(i+.217)*1.659-d/2
    f.beam([x,7.307,.092],[x,6.938,1.023],.041,.062,zinc,M.METAL)
   }
  }
 }
 const end=(f,d,h=8.179)=>{
  f.box(0,h/2,-.247,d,h,.498,dark,M.METAL)
  if(l)for(let j=1;j<h/.269;j++)f.front(0,j*.269,.012,d,.016,0x414847,M.METAL)
  for(let j=0;j<d/1.329;j++)f.box(-d/2+(j+.5)*1.329,h/2,.026,.047,h,.082,0x747a78,M.METAL)
 }
 upper(p.sub(-2.674,0),w-5.347)
 end(p.sub(w*.5-2.662,0),5.331)
 const entryX=4.073
 room(p.sub(-2.649,-.336),w-5.277,3.474,6.311,0xcec9b8,0xbfbfb3,0xd2cdbc)
 const left=w*.5+entryX-1.694
 glazing(p,-w/2+left/2,left,.431,3.222,8,dark,l,-.16,2.842,.067,.672)
 entry(p,entryX,-.679,1.894,3.277,dark,l,'',true,2.537)
 for(let s of [-1,1]){
  p.box(entryX+s*1.342,1.809,-.219,.781,3.597,.934,snow,M.STUCCO)
  p.box(entryX+s*1.562,1.792,.181,.313,3.616,.277,0xc8c7bf,M.CONCRETE)
 }
 sign(p,entryX+1.361,1.752,.305,.618,.364,'301',dark,'Sans',616,4)
 p.box(entryX,.133,-.169,2.481,.061,1.017,0xb7b395,M.STONE)
 overhang(p.sub(entryX,.069),4.798,3.226,0x8e9291,1.349)
 counter(p.sub(2.679,-4.821),3.593,1.181,.773,teak,0xe2dbc9)
 tablet(p,2.711,-4.884,1.185,l)
 for(let j=0;j<5;j++){
  const x=j*2.238-9.694
  p.box(x,1.864,-.103,.151,3.243,.284,dark,M.METAL)
  oakDesk(p.sub(x+.37,-3.926),l)
  tracklights(p,x,-2.873,3.296,1.927,2,l)
 }
 let v=new Frame(b)
 // The east step leaves room for the alley approach from Everett.
 const shape=[-77.426,-273.419,-64.326,-273.419,-64.326,-267.222,-61.74,-267.222,-61.74,-250.818,-77.426,-250.818]
 for(let [i,x,z,X,Z]of [[0,-64.326,-273.419,-77.426,-273.419],[1,-64.326,-267.222,-64.326,-273.419],[2,-61.74,-267.222,-64.326,-267.222],[3,-61.74,-250.818,-61.74,-267.222],[4,-77.426,-250.818,-61.74,-250.818]]){
  const q=segment(b,x,z,X,Z),d=q.len
  edge301(q,d)
  if(i===2){end(q,d);continue}
  plaster(q,d,4.293,i===4?dark:snow,M.STUCCO)
  let trim=i===4?3.034:1.391
  upper(q,d-trim)
  for(let s of [-1,1])end(q.sub((d*.5-trim*.25)*s,0),trim*.5)
  if(i===3){
   pane(q,-1.348,d-4.266,.583,3.166,8,dark,M.WINDOW,l,.085,2.513,.052,0x99adb0)
   door(q,6.142,.123,1.453,2.757,black,l,'',false,M.WINDOW)
  }else pane(q,0,d-trim,.453,3.168,round((d-trim)/1.681),dark,M.WINDOW,l,.085,2.58,.056,0x9cafb0)
 }
 b.poly([shape],8.117,0xb8b8ad,M.GRAVEL)
 let roof=v.sub(-70.108,-263.28,0,8.132)
 roof.box(0,1.149,0,7.757,2.213,8.46,0x746858,M.METAL)
 roof.box(0,2.344,0,8.067,.228,8.528,0x8b8274,M.TIN)
 for(let x of [-1.871,1.812])for(let z of [5.16,7.532])unit(roof,x,z,0,l,2.244,2.141)
 roof.box(0,1.109,8.844,7.668,2.171,.227,zinc,M.METAL)
 const R=rng(301)
 for(let x of [-8.537,-5.047]){
  let q=p.sub(x,.37)
  q.box(0,.414,0,3.286,.576,.731,0xb8b7ac,M.CONCRETE)
  if(l)for(let j=0;j<5;j++)bush(q,(j-2)*.568,.616,0,.416,R.b(.423,.757),R.pick([0x507357,0x8a9335]),R,l)
 }
}


// The plane at 291 follows the 1959/2013 lot record. Workspaces, one
// deep-glass office door toward Alma and a second entrance from Everett.
function smartNews(b,r,l){
 let slate=0x4e5859,skin=0xd3c8b8
 const R=rng(291)
 perimeter(b,r,(q,w,i)=>{
  if(i===1){
   room(q,w-.179,3.386,7.041,0xe1d6bf,0xbab2a0,0xd5cfc0)
   let x=2.976
   entry(q,x,-.436,1.342,2.933,slate,l,'291',false,2.496)
   glazing(q,-1.776,6.641,.611,2.873,5,slate,l,-.143,2.379,.061,.663)
   q.box(-1.657,.338,-.133,7.041,.606,.298,slate,M.STONE)
   for(let [a,d]of [[-4.939,.531],[1.911,.759],[4.418,1.539]])q.box(a,1.501,-.181,d,3.016,.594,skin,M.STUCCO)
   q.box(0,3.587,-.184,w,1.462,.397,skin,M.STUCCO)
   sign(q,1.373,3.561,.067,3.244,.454,'SmartNews',0x4e4f54,'Sans',654,-2)
   for(let k=0;k<4;k++)q.box(-.635,3.751-k*.108,.071,.448,.063,.034,[0x6e9d60,0xe4ab37,0xb44948,0x33847e][k],M.METAL)
   shadeLine(q,w,2.942,l,slate,.936)
   counter(q.sub(1.151,-4.533),2.833,1.258,.782,0x9b7950,0xd6cba8)
   if(l){
    tablet(q,1.67,-4.407,1.274,l)
    q.front(-1.427,1.766,-6.961,4.131,1.676,0x919b91,M.FABRIC)
    for(let k=0;k<6;k++)q.front(-3.176+k*.638,1.795,-6.915,.45,1.438,R.pick([0x416859,0xe6af65,0xad4739,0x307874,0xd3c6a4]),M.FABRIC)
    tracklights(q,0,-2.648,3.211,7.712,6,l)
    q.box(-2.842,.578,-3.683,2.744,.413,1.014,0x6c716f,M.FABRIC)
    q.box(-2.842,.99,-4.043,2.744,.836,.38,0x737c79,M.FABRIC)
   }
  }else{
   plaster(q,w,4.238,skin)
   if(i===2){
    for(let j=0;j<5;j++){
     const u=q.sub((j-2)*w/5,0)
     if(j===2){
      door(u,0,.03,1.668,2.71,slate,l,'291',true,M.WINDOW)
      overhang(u,3.642,2.799,slate,1.344)
     }else pane(u,0,3.293,.712,2.845,3,slate,M.WINDOW,l,.066,2.282,.067,0x9eaeae)
     u.box(-w/10,1.744,.034,.216,3.466,.176,0xb7a790,M.CONCRETE)
    }
   }else if(i===3){
    strip(q,0,1.719,8.854,1.177,slate,l,1.441,.05)
    door(q,-4.121,.19,1.321,2.625,slate,l)
   }
  }
  cap(q,w,4.319,0x8b8072,M.METAL)
 })
 b.poly([r[4]],3.977,0xc4bbab,M.GRAVEL)
 const v=new Frame(b)
 for(let i=0;i<3;i++)unit(v,-151.917+2.049*i,-311.399,3.974,l)
 // Low walls frame short walks to the entrance through the front setback.
 v.flat(-149.926,.131,-297.854,21.399,11.621,0x8f8e86,M.ROAD)
 v.flat(-161.687,.129,-308.918,2.554,10.39,0xbbb5a6,M.CONCRETE)
 v.flat(-150.088,.135,-297.888,2.842,11.635,0xc6bca3,M.STONE)
 for(let s of [-1,1]){
  let p=v.sub(-149.957+s*6.104,-302.686)
  p.box(0,.309,0,8.18,.506,1.072,0xb7a589,M.CONCRETE)
  p.flat(0,.565,0,7.855,.949,0x77634e,M.SOIL)
  if(l)for(let k=0;k<11;k++)bush(p,(k-5)*.664,.529,.018,.465,R.b(.528,.831),R.pick([0x647e47,0x68865b,0x8c874d]),R,l)
 }
 for(let s of [-1,1])for(let j=0;j<=3;j++){
  let x=-150.09+s*(1.622+j*2.887)
  v.flat(x,.136,-296.688,.096,4.772,0xf1eedb,M.WHITELINE)
  if(j<3)v.box(x+s*1.443,.202,-298.697,1.768,.142,.186,0xc5bfac,M.CONCRETE)
 }
}
function showroom(b,r,l){
 // Former showroom with shallow office wing extending toward the court.
 let zinc=0x808786,cream=0xe1daca,deep=0x4f5c5c
 perimeter(b,r,(p,w,i)=>{
  const h=4.743,main=i===7
  if(main){
   room(p,w-.311,3.644,7.912,0xd7d6c8,0xa7a69a,0xe4e1d3)
   for(let s of [-1,1]){
    let q=p.sub(s*4.661,0)
    glazing(q,0,6.527,.418,3.694,4,deep,l,-.153,2.779,.063,.681)
    for(let j of [-1,1])q.box(j*3.329,1.838,-.089,.362,3.672,.398,cream,M.STUCCO)
    q.box(0,.271,-.079,6.518,.42,.261,0x938878,M.STONE)
    for(let j of [-1,1])oakDesk(q.sub(j*1.349,-3.317),l,2.157)
    tracklights(q,0,-2.841,3.51,5.461,4,l)
   }
   for(let s of [-1,1])p.box(s*8.121,1.841,-.187,.508,3.719,.556,cream,M.STUCCO)
   entry(p,0,-.259,2.434,3.624,deep,l,'275',true,2.517)
   p.box(0,4.187,-.182,w,1.146,.391,cream,M.STUCCO)
   overhang(p,w,3.591,slate,.872)
   let wall=p.sub(0,-7.711)
   for(let j=0;j<8;j++){
    let q=wall.sub((j-3.5)*1.881,0)
    q.front(0,1.673,0,1.832,2.571,j%2?0x6a7570:0x949b94,M.BLINDS)
    q.box(-.891,1.788,.034,.064,2.996,.077,black,M.METAL)
   }
   counter(p.sub(-.699,-4.331),2.693,1.097,.756,0xad8d72,0xeee4ce)
  }else{
   plaster(p,w,h,0xcac5b6)
   if(i===0||i===1||i===4||i===8){
    let n=round(w/4.441)
    for(let j=0;j<n;j++){
     let q=p.sub(w*((j+.5)/n-.5),0)
     if(i===0&&j===n-2||i===1&&j===1){
      let num=i===1?'258':'247'
      door(q,0,.047,1.767,2.934,deep,l,num,true,M.WINDOW)
      shadeLine(q,w/n,3.232,l,deep,1.476)
     }else{
      pane(q,0,w/n-.549,1.098,3.278,3,zinc,j%3?M.BLINDS:M.WINDOW,l,.041,2.683,.071,0xbac4c6)
      q.box(0,1.042,.111,w/n-.378,.098,.283,0xffeddc,M.CONCRETE)
     }
     q.box(-w/(2*n),2.141,.072,.266,4.262,.196,0xbcb8aa,M.CONCRETE)
    }
   }
  }
  cap(p,w,4.838,zinc,M.METAL)
  p.box(0,4.27,.047,w,.183,.174,0xaaa697,M.CONCRETE)
 })
 let v=new Frame(b)
 v.flat(-160.997,.128,-327.438,3.869,16.646,0xbeb9a6,M.CONCRETE)
 b.poly([r[4]],4.418,0xd4d0bc,M.GRAVEL)
 for(let j=0;j<8;j++){
  let x=-151.453+4.667*j
  unit(v,x,-321.876,4.443,l,1.943,1.506)
  if(j<5)unit(v,x,-332.616,4.427,l)
 }
 for(let z of [-334.6,-319.968]){
  const R=rng(z*51)
  v.box(-160.321,.352,z,1.244,.614,3.011,0xb7b19e,M.CONCRETE)
  if(l)for(let j=-1;j<=1;j++)bush(v,-160.338,.642,z+j*.898,.682,.851,0x62834a,R,l)
 }
}
function victorian115(b,r,l){
 const q=new Frame(b,-132.681,-295.976),d=11.923,w=9.118,h=6.847,c=0xcec2a3
 q.box(0,3.374,-d/2,w,6.76,d,c,M.CLAP)
 q.box(0,2.779,-d-.922,7.716,5.641,2.11,c,M.CLAP)
 hip(q.sub(0,-d/2),w+.021,d+.124,h,2.477,0x686259,frost,l,M.ROOF)
 hip(q.sub(0,-d),7.723,4.233,5.716,1.641,0x6a6458,white,l,M.ROOF)
 for(let s of [-1,1]){
  const p=q.sub(w*.5*s,-d/2,s<0?pi/2:-pi/2)
  for(let j of [-1,0,1])for(let H of [1.536,4.472])sash(p.sub(j*3.384,0),.972,H,H+1.601,l)
  p.box(0,3.559,.072,d,.276,.198,white,M.PLANK)
 }
 for(let x of [-3.113,-.916,1.002,3.114])sash(q.sub(x,0),1.055,4.125,6.074,l)
 for(let x of [-2.482,2.5])sash(q.sub(x,0),1.296,1.308,3.111,l)
 panelDoor(q.sub(0,0),0x573f34,white,l,.675,1.088)
 q.box(0,.364,.743,w,.61,1.673,frost,M.CLAP)
 q.box(0,3.639,.791,w+.39,.256,1.904,white,M.PLANK)
 hip(q.sub(0,.384),w+.031,2.673,3.752,.829,0x686159,white,l,M.ROOF)
 for(let x of [-4.37,-1.211,1.211,4.37]){
  q.pole(x,1.394,.682,2.971,.154,white,M.PLANK,.116,10)
  q.box(x,3.422,1.404,.411,.199,.397,white,M.PLANK)
  q.box(x,.744,1.404,.442,.251,.442,frost,M.PLANK)
 }
 for(let s of [-1,1]){
  let p=q.sub(2.784*s,1.388)
  p.box(0,1.52,0,3.134,.091,.127,white,M.PLANK)
  if(l)for(let i=-8;i<=8;i++)p.box(i*.174,1.051,0,.052,.885,.059,white,M.PLANK)
 }
 for(let j=0;j<4;j++){
  let h=.603-j*.129
  q.box(0,h*.5,1.691+j*.301,1.966,h,.338,stone,M.STONE)
 }
 sign(q,0,3.601,1.759,.644,.198,'115',charcoal,'Fraunces',652,7)
 q.flat(0,.126,2.493,2.224,4.877,0xc6bba7,M.CONCRETE)
 const R=rng(115)
 if(l)for(let s of [-1,1])for(let j=0;j<4;j++)bush(q,s*(1.637+j*.754),.123,2.296,.714,R.b(.427,.911),R.pick([0x6e843d,0x758449]),R,l)
}


function dental(q,w,l){
 const teak=0x836247,trim=0x454b42
 const t=q.sub(-2.857,-.583)
 room(t,3.868,3.147,5.046,0xd7cec1,0xc2baaf,white)
 entry(t,1.072,.028,1.171,2.811,trim,l,'251',false,2.291)
 glazing(t,-.653,2.136,.682,2.781,2,trim,l,0,2.315,.061,.683)
 t.box(-.694,.387,.024,2.267,.619,.228,0xc3b08a,M.STONE)
 counter(t.sub(-.268,-3.344),2.352,1.244,.613,0xad865c,0xe5e1d1)
 tablet(t,-.877,-3.306,1.249,l)
 tracklights(t,0,-2.114,3.027,2.876,3,l)
 t.front(0,2.112,-4.974,2.111,.839,0xafbca2,M.FABRIC)
 if(l)for(let j=0;j<3;j++){
  let p=t.sub(-1.323,-.636-j*.694,pi/2)
  p.box(0,.551,0,.636,.176,.533,0x62736e,M.FABRIC)
  p.box(0,.937,-.173,.621,.684,.158,0x778481,M.FABRIC)
  p.box(0,.362,0,.442,.445,.414,0x4f4942,M.PLANK)
 }
 q.box(0,3.524,-.164,w,1.397,.393,0x98886c,M.PLANK)
 for(let [x,d]of [[-4.953,.413],[2.113,6.058]])q.box(x,1.587,-.291,d,3.16,.599,0xc0ac8b,M.STONE)
 q.box(-2.855,2.896,-.236,3.961,.264,.885,0x826c51,M.PLANK)
 q.box(-2.855,.091,-.211,3.961,.136,.889,0xb7ac96,M.STONE)
 for(let x of [1.738,3.925]){
  pane(q,x,1.752,.879,2.686,2,trim,M.BLINDS,l,.051,2.271,.058,0xb5bab5)
  q.box(x,.819,.136,1.899,.117,.322,0xddd1b4,M.STONE)
 }
 const plaque=q.sub(-.095,.127)
 plaque.box(0,1.977,0,1.391,.834,.124,0xf1ecde,M.STONE)
 sign(plaque,0,2.101,.071,1.116,.184,'TSENG',0x485f5a,'Fraunces',679,11)
 sign(plaque,0,1.908,.071,1.241,.116,'FAMILY DENTISTRY',0x485f5a,'Sans',558,4)
 sign(plaque,0,1.728,.071,.513,.09,'SUITE A',0x6b7362,'Sans',564,4)
 q.box(0,3.459,.741,w+.311,.359,1.616,teak,M.PLANK)
 q.box(0,3.697,.747,w+.341,.119,1.633,0x544b41,M.METAL)
 for(let j=0;j<15;j++)q.box((j-7)*w/14,3.212,.672,.082,.152,1.641,0xad916d,M.PLANK)
}
function engineering(q,w,l){
 const graphite=0x636663,glaze=0xa8b4af
 q.box(0,3.527,-.118,w,.796,.287,0xd7d5c8,M.STUCCO)
 q.box(0,4.074,-.032,w+.081,.469,.321,0xe9e5da,M.METAL)
 q.box(0,4.326,-.074,w+.167,.109,.458,gray,M.METAL)
 room(q,w-.071,3.286,6.839,0xd6cec1,0xb2aca0,0xd7d5c9)
 q.box(0,.368,-.261,w,.474,.382,0xbdbcae,M.CONCRETE)
 for(let j=0;j<3;j++){
  let p=q.sub((j-1)*w/3,0),u=w/3
  for(let s of [-1,1])p.box(s*(u*.5-.206),1.615,-.012,.413,3.236,.372,0xbfbfb5,M.STUCCO)
  if(j===1){
   entry(p,0,-.224,1.784,3.122,graphite,l,'163',true,2.374)
   for(let s of [-1,1])glazing(p,1.291*s,.801,.617,3.116,1,graphite,l,-.208,2.362,.054)
  }else glazing(p,0,u-.691,.617,3.117,3,graphite,l,-.133,2.357,.058,.592)
 }
 q.box(-4.516,3.603,.049,3.687,.483,.104,0x56615e,M.METAL)
 sign(q,-4.517,3.599,.109,3.316,.248,'function engineering',white,'Sans',655,-3)
 overhang(q.sub(0,0),3.624,3.143,gray,.872)
 for(let d of [-1,1]){
  oakDesk(q.sub(d*3.619,-2.995),l,3.757)
  tracklights(q,d*3.641,-2.847,3.143,4.521,5,l)
  let u=q.sub(4.551*d,-5.432)
  u.box(0,1.111,0,3.473,1.452,1.236,tint(steelBlue,.793),M.METAL)
  if(l)for(let j=-2;j<=2;j++)u.box(j*.598,1.24,.646,.497,1.091,.114,j%2?glaze:0x778b88,M.METAL)
 }
 if(l){
  const p=q.sub(0,-6.656)
  p.box(0,1.653,0,4.551,1.894,.087,0xb4b6b0,M.METAL)
  for(let j=0;j<4;j++){
   let v=p.sub((j-1.5)*1.051,.051)
   v.front(0,1.621,.023,.885,1.157,white,M.FABRIC)
   v.ring(-.046,1.668,.031,.311,.276,.034,0x678180,M.METAL,12,0,pi*1.597)
   v.front(0,1.134,.034,.753,.073,0x758987,M.METAL)
  }
 }
}
const steelBlue=0x437582
function healthAndDesign(b,r,l){
 const R=rng(251)
 perimeter(b,r,(q,w,i)=>{
  if(i===9){dental(q,w,l);return}
  if(i===14){engineering(q,w,l);return}
  const high=i===8||i===10||i===11
  plaster(q,w,4.141,high?0xcdb897:0xd8d4c6,high?M.STUCCO:M.CONCRETE)
  cap(q,w,4.203,high?0x8a765d:0x949487,M.METAL)
  if(w<5.7)return
  const n=round(w/3.846)
  for(let j=0;j<n;j++){
   let f=q.sub((j+.5)*w/n-w/2,0)
   if(i===10&&j===1||i===8&&j===2||i===13&&j===0){
    door(f,0,.078,1.35,2.761,slate,l,'',false,M.GLASS)
    shadeLine(f,2.2,2.863,l,0x817763,.94)
   }else if(i===15||i===0||i===4){
    grating(f,0,w/n-.968,2.303,3.311,3,slate,M.GLASS,l,.026,2)
   }else{
    pane(f,0,w/n-.851,1.177,3.041,3,0x626562,high?M.BLINDS:M.WINDOW,l,.047,2.558,.046,0xb6bdba)
    f.box(0,1.161,.117,w/n-.722,.133,.216,0xa19276,M.STONE)
   }
  }
 })
 b.poly([r[4]],3.997,0xaba798,M.GRAVEL)
 const p=new Frame(b,-50.021,-291.853)
 p.flat(0,.128,.092,2.966,3.259,0xbdad96,M.CONCRETE)
 barrel(p.sub(0,-.199),13.281,22.671,4.074,.617,0xccc8bd,l)
 const v=new Frame(b)
 for(let z of [-322.113,-319.779])for(let x of [-62.746,-69.611])unit(v,x,z,3.978,l)
 if(l){
  for(let j=0;j<4;j++)pots(v,-76.32+j*2.621,-313.858,R,l,.96)
  for(let j=0;j<5;j++)bush(v,-57.315,.108,-301.71+j*1.066,.677,R.b(.715,1.112),R.pick([0x61703d,0x536b36]),R,l)
 }
}
function high247(b,r,l){
 let R=rng(247),sand=0xe0dacb,vent=0x6d7674
 perimeter(b,r,(p,w,i)=>{
  plaster(p,w,3.662,sand,M.CLAP)
  cap(p,w,3.752,0x66635e,M.METAL)
  if(i===3){
   door(p,-1.828,.067,1.243,2.647,0x775a41,l,'247',false,M.WINDOW,true,.671)
   grating(p,1.042,3.349,.772,2.759,4,vent,M.BLINDS,l,.074,3,.052,0xb3b9b8)
   shadeLine(p,w,2.962,l,vent,1.124)
   p.box(1.042,.662,.111,3.586,.159,.314,0xb7af94,M.STONE)
   if(l)pots(p,-3.152,.347,R,l,1.141)
  }else if(i===1){
   door(p,0,.041,1.881,2.681,slate,l,'',true,M.GLASS)
   for(let x of [-2.117,2.117])pane(p,x,1.547,.881,2.716,2,vent,M.BLINDS,l,.044)
  }else{
   for(let j=-3;j<=3;j++){
    let q=p.sub(j*4.027,0)
    if(i===0&&j===-1)door(q,0,.052,1.38,2.694,vent,l)
    else grating(q,0,2.491,1.019,2.729,3,vent,i===0?M.BLINDS:M.WINDOW,l,.044,2,.048,0x999d9c)
    q.box(1.997,1.838,.041,.109,3.628,.124,slate,M.METAL)
   }
  }
 })
 b.poly([r[4]],3.645,0xbcb7a8,M.GRAVEL)
 let v=new Frame(b)
 for(let x of [-70.146,-62.419,-54.296])unit(v,x,-341.524,3.654,l)
 v.flat(-77.994,.13,-341.264,1.731,7.289,0xc3b399,M.CONCRETE)
 let f=v.sub(-44.064,-341.374,-pi/2)
 f.box(0,.932,0,7.006,1.738,.12,0x806550,M.PLANK)
 for(let s of [-1,1])f.box(s*3.433,.9,-1.312,.132,1.774,2.745,0x8a6a53,M.PLANK)
 if(l)for(let j=0;j<4;j++)pots(f,(j-1.5)*1.676,-.581,R,l)
}
export const everett={
 51469:studio316,51485:dahl,51472:cornerDahl,64410:sideShed,51478:victorian115,
 51479:high301,59467:smartNews,59466:showroom,51524:high247,51556:healthAndDesign
}
export function everettFoot(g,r){
 const v=new Frame(null)
 switch(r[0]){
 case 51469:
  g.rect(v,-113.831,-223.539,2.519,7.488)
  g.rect(v,-115.762,-222.675,1.547,5.261)
  return false
 case 51472:
  g.rect(v,-157.958,-232.149,2.013,2.012)
  return false
 case 51478:
  g.rect(v,-132.681,-295.211,9.117,1.613)
  g.rect(v,-132.681,-293.927,2.003,1.202)
  return false
 case 59467:
  for(let s of [-1,1])g.rect(v,-149.957+s*6.104,-302.686,8.18,1.072)
  for(let s of [-1,1])for(let j=0;j<3;j++)g.rect(v,-150.09+s*(3.065+j*2.887),-298.697,1.768,.186)
  return false
 case 59466:
  for(let z of [-334.6,-319.968])g.rect(v,-160.321,z,1.244,3.011)
  return false
 case 51479:
  g.poly([-77.426,-273.419,-64.326,-273.419,-64.326,-267.222,-61.74,-267.222,-61.74,-250.818,-77.426,-250.818],.129)
  g.rect(v,-77.796,-268.96,.774,6.732)
  return true
 case 51524:
  g.rect(v,-45.319,-341.374,2.771,7.069)
  return false
 }
 return false
}

