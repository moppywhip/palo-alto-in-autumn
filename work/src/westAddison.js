import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// The two offices share black joinery. The studios to the north have
// different framing colors and sit under one deep, masonry hood.
const eggshell=0xe4dfd4,shale=0x88847c,warm=0xcea683,steel=0x4c5453,basalt=0x2f3130,cedar=0x996547,glassGreen=0x91a298
// Looking down the drive to 945 the face of 941 is vertical boarding.
// Keep the raised front parapet and step the return down to the roof.
function officeReturn(q,w,l){
 const pewter=0x99978e,coal=0x363939
 const windows=[[-12.571,1.251],[-9.173,1.039],[-5.743,1.276],[.887,2.121],[7.432,2.104],[12.447,1.914]]
 q.box(0,2.026,-.121,w+.026,4.052,.231,pewter,M.PLANK)
 cap(q,w,4.057,steel,M.METAL)
 q.box(-w/2+.712,4.469,-.123,1.423,.881,.218,0xb4aea1,M.STUCCO)
 cap(q.sub(-w/2+.712,0),1.446,4.938,steel,M.METAL)
 q.box(0,.273,.006,w,.318,.122,0x716c60,M.STONE)
 for(const [x,d] of windows){
  q.box(x,2.747,.033,d+.174,1.309,.092,steel,M.PLANK)
  grating(q,x,d,2.181,3.311,d>1.7?4:3,coal,23,l,.094,3,.043,0x8b9693)
  q.box(x,2.122,.101,d+.211,.088,.194,coal,M.METAL)
 }
 if(!l)return
 for(let x=-w/2+.103;x<w/2;x+=.321){
  const on=windows.some(([a,d])=>abs(x-a)<d/2+.111)
  if(on)q.box(x,3.647,.018,.041,.469,.047,0x807f78,M.PLANK)
  q.box(x,on?1.262:2.151,.018,.041,on?1.677:3.455,.047,0x706f69,M.PLANK)
 }
 for(let y of [.524,.651])q.beam([-14.831,y,.09],[-6.355,y,.09],.03,.033,steel,M.METAL)
 for(let x of [-12.596,-5.812]){
  q.disk(x,3.554,.035,.155,.151,basalt,M.METAL)
  q.pipe([x,3.561,.045],[x,3.598,.335],.032,coal,M.METAL)
  q.pole(x,.328,3.484,.126,.142,coal,M.METAL,.036,10)
  q.ball(x,3.483,.328,.069,0xffdfb1,M.GLOW,.047)
 }
}
function office(b,r,l){
 const h=4.938,stone=0xb4aea1
 b.poly([r[4]],3.836,0x938778,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  if(i===0)return officeReturn(q,w,l)
  q.box(0,h/2,-.128,w+.038,h,.218,stone,M.STUCCO)
  cap(q,w,h,steel,M.METAL)
  if(i===3){
   q.box(0,.237,.042,w,.303,.112,basalt,M.METAL)
   for(let d of [-1,1]){
    let p=q.sub(d*(w/2-2.071),0)
    p.box(0,2.606,.133,4.198,5.143,.343,0xbfb8aa,M.STUCCO)
    p.box(0,5.175,.228,4.297,.136,.444,steel,M.METAL)
    p.box(0,.281,.187,4.205,.281,.288,basalt,M.METAL)
    grating(p,0,3.091,.772,4.141,3,basalt,23,l,.343,4,.091,0xc6c4bc)
    p.box(0,.653,.368,3.206,.171,.131,basalt,M.METAL)
   }
   grating(q,-.814,2.138,.746,2.947,3,iron,23,l,.038,3,.078,0xa6b1b0)
   door(q,1.056,.081,1.654,2.983,iron,l,'',true,23,false,.241)
   if(l){
    sign(q,1.056,2.692,.199,.676,.213,'941',eggshell,'Sans',572,12)
    sign(q,-.813,1.709,.173,.821,.316,'1185',eggshell,'Sans',720,-3)
    q.box(.212,3.589,.212,.274,.531,.288,iron,M.METAL)
    q.box(.212,3.591,.317,.184,.383,.167,0xffe0ba,M.GLOW)
    for(let d of [-1,1])q.box(.212+.061*d,3.591,.404,.018,.389,.023,iron,M.METAL)
   }
   q.flat(0,.126,.881,w+.137,2.169,0xb8b2a4,M.CONCRETE)
  }else if(i===1){
   grating(q,-1.434,7.436,.853,3.674,5,basalt,23,l,.023,3)
   door(q,3.572,.057,1.296,2.693,steel,l)
   if(l)sign(q,3.572,3.108,.085,.67,.265,'943',iron)
  }else{
   for(let j=-2;j<=2;j++)grating(q,j*5.726,3.117,2.288,3.817,4,basalt,23,l,.021,2)
  }
 })
}
function bottles(q,x,z,l){
 if(!l)return
 q=q.sub(x,z)
 q.box(0,1.323,0,1.121,2.26,.498,0xad795b,M.PLANK)
 for(let j=0;j<5;j++){
  let y=j*.411+.491
  q.box(0,y,.214,1.09,.045,.244,0xdaba92,M.PLANK)
  if(l===2)for(let i=0;i<5;i++){
   let u=(i-2)*.183,h=.091+((i+j)%4)*.041,c=[0xd8cba6,0x8ba39b,0xd7d6d1,0xad876a,0x624c3d][(i+j)%5]
   q.pole(u,.271,y+.031,h,.053,c,M.MATTE,.053,6)
   q.pole(u,.271,y+.029+h,.037,.031,bronze,M.METAL,.027,6)
  }
 }
}
function studioBay(q,w,l,left){
 const trim=left?0x3f302b:0xa46743
 const u=w-1.361
 room(q,w,3.756,5.561,left?0xd9cbbe:0xd9d2c8,left?0xa78b75:0xcbbdb0,eggshell)
 let f=q.sub(left?.593:-.593,0),x=(left?-1:1)*(w*.5-.676)
 glazing(f,0,u,.754,3.763,3,trim,l,.039,2.589,.049,.317)
 f.box(0,.429,0,u+.067,.679,.129,eggshell,M.STUCCO)
 entry(q,x,.052,1.243,3.766,trim,l,'',false,2.596,.164)
 const logo=left?'ELISHA MARIE':'ALWAYS SUMMER'
 if(l){
  sign(q,x,2.826,.131,.591,.192,left?'933':'937',eggshell,'Sans',550,4)
  // Address 935 is shared by several appointment-only services.
  if(!left)sign(q,x,3.158,.131,.583,.192,'935',eggshell,'Sans',550,4)
  f.front(0,1.28,.097,u-.08,.969,glassGreen,M.GLASS)
  sign(f,0,1.932,.116,u*.764,.193,logo,eggshell,left?'Serif':'Sans',560,3)
  if(left)sign(f,0,1.731,.117,1.731,.114,'SKIN  &  BODY',eggshell,'Sans',580,3)
  for(let j=0;j<2;j++)q.box((j-.5)*1.79,3.612,-2.668,.086,.049,3.245,0xffe6c1,M.GLOW)
 }
 if(left){
  bottles(q,.822,-2.389,l)
  counter(q.sub(-.704,-3.574),1.769,1.214,.691,0xb88b73,0xd9c1aa)
  tablet(q,-.976,-3.511,1.213,l,1)
  if(l)pots(q,1.49,-.923,rng(933),l,1.389)
 }else{
  bottles(q,-1.072,-1.497,l)
  q.disk(.181,2.121,-5.543,.801,.801,0xa7a89f,M.METAL,22)
  q.ring(.181,2.121,-5.532,.781,.781,.051,0x997253,M.CHROME,22,0,2*pi)
  let p=q.sub(.518,-3.379)
  p.pole(0,0,.17,.467,.108,silver,M.CHROME)
  p.box(0,.689,0,.663,.197,.634,0x836757,M.FABRIC)
  p.box(0,1.042,-.252,.667,.739,.163,0x9a7459,M.FABRIC)
 }
}
function bayPair(b,r,l){
 const h=4.537,clay=0xe2ded3
 b.poly([r[4]],h-.112,0x99968b,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  cap(q,w,h,ash,M.METAL)
  if(i!==5){
   q.front(0,h/2,-.021,w+.096,h,clay,M.STUCCO)
   if(i===3)door(q,-1.719,.082,1.222,2.638,bronze,l)
   if(w>7)grating(q,0,w-1.111,2.788,3.718,round(w/1.443),steel,23,l,.031,1)
   return
  }
  const width=w-.48
  q.box(0,4.094,.721,w+.127,.788,2.516,clay,M.STUCCO)
  q.box(0,h+.038,1.963,w+.188,.081,.151,ash,M.METAL)
  for(let d of [-1,1])q.box(d*(w*.5-.135),2.011,.814,.287,3.972,2.293,clay,M.STUCCO)
  for(let d of [-1,1])studioBay(q.sub(d*width*.25,0),width/2,l,d<0)
  q.box(0,2.078,.012,.17,3.673,.249,clay,M.STUCCO)
  q.box(0,3.729,.925,.056,.053,1.831,smoke,M.METAL)
  q.flat(0,.133,1.792,w+.008,3.911,0xb7b6ab,M.CONCRETE)
  q.box(.096,.416,.967,5.976,.558,.877,0x80624b,M.SPLITFACE)
  q.box(.096,.712,.962,6.113,.101,.933,0x967a61,M.STONE)
  if(l){
   q.box(.096,.74,.954,5.966,.063,.812,0x554236,M.SOIL)
   let R=rng(1911)
   for(let i=-3;i<=3;i++)bush(q,i*.787,.746,.917,.446,i<1?1.461:.581,0x46654b,R,l)
   for(let i=-6;i<=6;i++)tuft(q,.431+i*.381,.75,1.257,.421,.712,0x859248,R)
   q.box(-4.47,.417,.565,.588,.577,.481,0x74624f,M.PLANK)
   q.box(-4.495,.725,.568,.646,.07,.598,0xb39668,M.PLANK)
  }
 })
}
const ash=0xa7a999,smoke=0x6f7572


function shoe(q,x,y,z,sc,c,l){
 q.box(x,y,z,.327*sc,.042*sc,.117*sc,c,M.FABRIC)
 q.box(x-.047*sc,y+.052*sc,z,.218*sc,.092*sc,.117*sc,c,M.FABRIC)
 if(l<2)return
 q.ball(x+.108*sc,y+.038*sc,z,.096*sc,c,M.MATTE,.049*sc,.059*sc,6)
 q.box(x-.107*sc,y+.09*sc,z,.096*sc,.102*sc,.114*sc,c,M.MATTE)
 q.box(x,y-.006*sc,z,.356*sc,.029*sc,.119*sc,0x292321,M.MATTE)
}
function repairShop(q,l){
 room(q,5.68,3.101,7.223,0xbb916b,0x8d745c,0xa69883)
 q.box(0,2.894,-5.37,3.794,.092,.105,0xffe0b3,M.GLOW)
 counter(q.sub(.594,-2.871),3.829,1.125,.869,0x815332,0xbe9166)
 if(!l)return
 tablet(q,-.661,-2.644,1.121,l)
 for(let i=-2;i<=2;i++)shoe(q,1.023+i*.498,1.17,-2.764,1,i%2?basalt:0x56392c,l)
 for(let j=0;j<5;j++){
  let y=.596+j*.473
  q.box(0,y,-6.728,5.611,.057,.654,0x582e1b,M.PLANK)
  for(let i=-4;i<=4;i++)shoe(q,i*.556,y+.053,-6.629,1.104,(i+j)%2?0x45271d:basalt,l)
 }
 q.box(1.715,1.211,-1.755,.206,1.518,.334,0x2e392f,M.METAL)
 q.box(1.473,2.011,-1.755,.705,.176,.197,0x314139,M.METAL)
 q.box(1.133,1.898,-1.743,.108,.278,.133,steel,M.METAL)
 q.pole(1.128,-1.741,1.643,.186,.018,silver,M.CHROME)
 q.disk(1.827,2.018,-1.582,.155,.155,0x403a31,M.METAL,8)
 q.disk(1.827,2.018,-1.563,.109,.109,smoke,M.METAL,8)
}
function wroughtBench(f,l){
 const rust=0x584735
 for(let i=0;i<5;i++){
  f.box(0,.557,i*.083-.134,1.48,.044,.069,0x806049,M.PLANK)
  f.box(0,.667+i*.091,-.178-.021*i,1.48,.071,.049,0x78543c,M.PLANK)
 }
 for(let d of [-1,1]){
  const p=f.sub(d*.633,0,-d*pi/2)
  p.box(0,.521,0,.47,.059,.06,rust,M.METAL)
  p.beam([.114,.516,0],[.282,1.067,0],.046,.051,rust,M.METAL)
  p.beam([-.209,.146,0],[.119,.537,0],.045,.044,rust,M.METAL)
  p.beam([.224,.146,0],[-.093,.537,0],.055,.056,rust,M.METAL)
  if(l){
   for(let i=0;i<12;i++){
    let u=i*pi/12,v=(i+1)*pi/12
    p.pipe([.198*cos(u)-.015,.562+.172*sin(u),0],[.198*cos(v)-.015,.562+.172*sin(v),0],.018,rust,M.METAL,.018,5)
   }
  }
 }
}
function oldMarket(b,r,l){
 const h=3.601,cherry=0xaa4638,teal=0x297773,butter=0xf0cb7e,black=0x372d23,ochre=0xb89356
 // The lower covered passage to the rear cottage is part of the
 // city outline but has its own roof, gates and pavement at 945.
 const shop={4:r[4].slice(0,10).concat(25.46,665.182,20.17,665.13)}
 b.poly([shop[4]],h-.162,0x827a6e,M.GRAVEL)
 perimeter(b,shop,(q,w,i)=>{
  cap(q,w,h,cherry,M.METAL,.169)
  if(i){
   q.front(0,h/2,-.019,w+.042,h,0xc4c0b7,M.STUCCO)
   if(i===6){
    q.box(2.814,1.646,.078,.956,1.058,.166,0x914032,M.METAL)
    q.pole(3.679,.068,.13,3.389,.029,ash,M.METAL)
    q.pole(-3.673,.113,.126,3.402,.075,cherry,M.METAL)
    q.box(2.962,2.838,.151,1.231,.073,.337,0x74675b,M.METAL)
    if(l){
     for(let s of [-1,1]){
      q.box(2.814+s*.227,1.644,.169,.433,.978,.048,cherry,M.METAL)
      q.box(2.814+s*.072,1.603,.212,.023,.156,.044,iron,M.METAL)
      q.pole(2.814+s*.279,.06,.168,1.154,.027,ash,M.METAL)
      for(let j=0;j<3;j++)q.box(2.814+s*.227,2.008-j*.048,.196,.151,.014,.008,0x71382e,M.METAL)
     }
     q.box(2.927,2.781,.195,.662,.046,.108,0xb1a899,M.GLASS)
     for(let j=0;j<3;j++)q.box(-3.675,.527+j*1.27,.088,.204,.042,.219,0x7d3c32,M.METAL)
    }
   }
   return
  }
  repairShop(q,l)
  q.flat(0,.125,.843,w-.042,2.177,0xbab5a6,M.CONCRETE)
  q.box(-2.802,h/2,0,.413,h,.181,teal,M.STUCCO)
  q.box(-1.058,h/2,0,.296,h,.181,teal,M.STUCCO)
  q.box(2.801,h/2,0,.429,h,.181,teal,M.STUCCO)
  q.box(.851,.862,0,3.617,1.601,.186,teal,M.STUCCO)
  q.box(.851,3.041,0,3.617,1.062,.186,teal,M.STUCCO)
  q.box(-1.926,3.103,0,1.501,.979,.183,teal,M.STUCCO)
  q.box(0,3.654,.008,3.118,.872,.224,teal,M.STUCCO)
  q.box(0,4.101,.016,3.248,.137,.299,cherry,M.METAL)
  q.box(0,3.608,.134,2.677,.431,.133,ochre,M.METAL)
  q.box(0,3.611,.198,2.634,.392,.022,black,M.PLANK)
  sign(q,-.753,3.605,.219,.956,.244,'Village',butter,'Serif',650,1)
  sign(q,.717,3.605,.219,1.054,.267,'Cobbler',butter,'Serif',620,1)
  shoe(q,-.037,3.516,.229,.796,butter,2)
  entry(q,-1.937,.113,1.169,2.675,0x3b3030,l,'949',false,2.194,.167)
  for(let d of [-1,1])q.box(-1.93+d*.684,1.416,.098,.147,2.574,.167,ochre,M.METAL)
  glazing(q,.847,3.517,1.683,2.537,2,ochre,l,.113,0,.069,.486)
  q.box(.842,.692,.126,3.012,.451,.063,0xd3be85,M.PLANK)
  q.beam([-.621,2.962,.091],[-.621,2.687,.957],.065,4.137,0x8e7743,M.METAL)
  q.box(-.621,2.657,.968,4.151,.142,.056,0x675437,M.METAL)
  q.box(-.067,2.226,.952,1.173,.956,.102,black,M.PLANK)
  for(let j=0;j<3;j++)sign(q,-.067,2.512-.286*j,1.015,[1.062,.973,.937][j],[.281,.269,.176][j],['VILLAGE','COBBLER','SHOE  REPAIR'][j],butter,'Sans',730,3)
  if(l){
   q.box(-1.943,.553,.205,.877,.383,.02,0x342625,M.METAL)
   q.disk(-1.941,.879,.197,.134,.134,0xe9cc83,M.FABRIC)
   for(let j=0;j<4;j++)q.box(-2.231+.202*j,.613,.223,.178,.093,.015,[0xb85a4a,0xeac490,0x609d95,0x8e7747][j],M.METAL)
   q.box(.031,2.951,.168,5.334,.034,.041,iron,M.METAL)
   for(let d of [-1,1]){
    q.pipe([d*2.061,3.367,.071],[d*2.061,3.367,.411],.023,iron,M.METAL)
    q.pole(d*2.061,.412,3.227,.156,.073,iron,M.METAL,.024)
   }
   for(let j=0;j<15;j++)q.beam([-2.501+.267*j,2.981,.143],[-2.501+.267*j,2.721,.949],.024,.021,0xab8f64,M.METAL)
  }
  wroughtBench(q.sub(1.235,.529),l)
 })
}
export const emersonStudios={51611:bayPair,51610:office,51623:oldMarket}
export function studioWalls(g){
 const p=new Frame(null,11.31,635.441,pi/2)
 g.rect(p,.096,.967,6.027,.893)
 g.rect(p,-4.462,.562,.593,.505)
 for(let d of [-1,1])g.rect(p,d*5.139,.859,.318,2.307)
 g.rect(new Frame(null,9.044,668.006,pi/2),1.232,.529,1.481,.561)
}
export function studioGuest(dine){
 dine(new Frame(null,9.044,668.006,pi/2).sub(1.482,.654,0,.133),24)
}

