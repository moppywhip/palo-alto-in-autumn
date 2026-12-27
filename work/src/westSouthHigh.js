import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'


// Low postwar industrial buildings between the two parking alleys and High.
// The visual breaks along the street are mostly forecourts and planting.
const frost=0xe0e1d9,aluminum=0xaaa99b,concrete=0xbab7ae,brown=0x5d4e42,flax=0xe1d5bc,ochre=0xc39451,rust=0x9a5434
const leaf=0x6a7e45,canyon=0xba8056,olive=0x545e42,black=0x413a34,cobalt=0x3c595f
function ddcLamp(q,x,z,l){
 if(!l)return
 const p=q.sub(x,z)
 p.pole(0,0,2.453,.711,.013,aluminum,M.CHROME)
 for(let i=0;i<5;i++){
  const v=p.sub(0,0,.161*i)
  v.box(0,2.691-i*.116,0,1.43-i*.071,.101,.396,0xffddab,M.GLOW)
 }
}
function ddcDoors(q,l){
 room(q,20.471,3.707,8.577,0xc2b493,0xc5bfad,0xf1e8cf)
 const frame=0x8d846b
 for(let [x,w,n] of [[-7.095,5.753,4],[-.926,1.517,1],[4.945,10.198,7]]){
  glazing(q,x,w,.256,3.652,n,frame,l,.009,0,.069,.284)
  if(l&&w>2){
   let screen=x+(x>0?.25:-.252)*w
   q.box(screen,2.383,-.074,w*.463,2.364,.024,0xd5ccb0,M.BLINDS)
   q.box(screen,1.214,-.052,w*.463,.076,.039,0xb4ac91,M.METAL)
  }
 }
 q.box(-2.916,1.849,.012,2.605,3.647,.303,canyon,M.BRICK)
 q.box(-2.901,2.172,.203,1.177,1.397,.122,0xb2aa8f,M.STONE)
 if(l){
  sign(q,-2.909,2.516,.281,.771,.192,'DOSTART',0x524e42,'Sans',560,4)
  sign(q,-2.909,2.333,.281,.913,.101,'DEVELOPMENT',0x524e42,'Sans',470,3)
  sign(q,-2.909,1.895,.281,.712,.237,'145',0x564c3d,'Sans',520,4)
 }
 entry(q,.656,.119,1.645,3.714,frame,l,'',true,3.093)
 for(let x of [-10.147,-1.621,1.513,10.144])q.box(x,1.891,.079,.215,3.48,.296,frame,M.METAL)
 q.box(0,.176,.033,20.567,.168,.254,concrete,M.CONCRETE)
 q.box(0,3.817,.511,21.275,.427,1.458,0xdcdacc,M.METAL)
 q.box(0,3.609,.573,21.206,.049,1.443,0x675746,M.METAL)
 if(!l)return
 q.box(0,3.578,.496,3.446,.029,.067,0xffd5a1,M.GLOW)
 for(let i=-2;i<=2;i++)q.box(i*3.922,3.539,-2.911,.104,.078,4.631,0xffe4b9,M.GLOW)
 q.box(-4.653,1.868,-3.105,.211,3.489,5.712,canyon,M.BRICK)
 q.box(3.291,1.953,-5.996,.152,3.61,4.817,flax,M.STUCCO)
 q.box(7.121,1.979,-7.017,7.224,3.719,.21,0xaf4629,M.STUCCO)
 let p=q.sub(6.143,-4.166)
 counter(p,3.788,.959,1.176,0x72472b,0xac724d)
 for(let i=-1;i<=1;i++)for(let d of [-1,1]){
  let t=p.sub(i*.973,d*.864,d>0?0:pi)
  t.box(0,.613,0,.616,.121,.621,black,M.PLANK)
  t.box(0,.946,.291,.517,.565,.101,brown,M.PLANK)
  t.pole(0,0,.161,.396,.061,iron,M.METAL)
 }
 ddcLamp(q,6.135,-4.167,l)
 p=q.sub(-1.161,-2.867,-.151)
 p.box(0,.503,0,1.154,.657,.839,0xb67426,M.FABRIC)
 p.box(0,.992,-.337,1.151,.484,.196,ochre,M.FABRIC)
 for(let d of [-1,1])p.box(d*.516,.805,0,.184,.338,.842,ochre,M.FABRIC)
 q.pole(2.491,-1.166,.167,.581,.263,black,M.STONE,.378)
 q.pole(2.489,-1.155,.651,2.407,.064,0x68533c,M.BARK,.047)
 for(let i=-2;i<=2;i++){
  let x=2.491+.343*i
  q.pipe([2.489,2.017,-1.152],[x,2.389,-1.119],.064,olive,M.BARK,.035)
  q.ball(x,2.688,-1.117,.106,0x68724f,M.MATTE,.537,.134,8)
 }
 
}
function roofBaffle(p,w,d,h,l){
 const v=p.sub(0,0,0,h)
 for(let s of [-1,1]){
  let a=v.sub(0,s*d/2),b=v.sub(s*w/2,0,pi/2)
  for(let [q,len]of [[a,w],[b,d]]){
   q.box(0,.581,0,len,1.163,.061,0x63615b,M.TIN)
   q.box(0,1.117,0,len+.129,.049,.147,brown,M.METAL)
   if(l)for(let i=0;i<=round(len/.236);i++)q.box(i/round(len/.236)*len-len/2,.564,0,.053,1.173,.158,0x56544c,M.METAL)
  }
 }
}
function dostart(b,r,l){
 const h=3.969
 b.poly([r[4]],h-.147,0x998d79,M.GRAVEL)
 const R=rng(145),f=new Frame(b,-103.761,693.201)
 roofBaffle(f.sub(.008,-5.317),11.814,5.131,h-.132,l)
 const court=new Frame(b,-118.195,688.473)
 court.flat(0,.119,0,10.217,9.349,0xa79672,M.GRAVEL)
 court.flat(2.894,.122,.335,2.646,9.252,0xc6bdab,M.CONCRETE)
 court.flat(.521,.126,-3.376,7.356,1.715,0xc6bfaf,M.CONCRETE)
 for(let d of [-1,1])court.box(1.448,.916,2.03*d,.124,1.569,3.074,0x675540,M.PLANK)
 if(l){
  for(let d of [-1,1])for(let j=0;j<13;j++)court.box(1.526,.242+j*.109,2.03*d,.069,.063,3.102,brown,M.PLANK)
  for(let j=-2;j<=2;j++)bush(court,-2.824,.119,j*1.46,.632,1.127,0x767f56,R,l)
 }
 perimeter(b,r,(q,w,i)=>{
  cap(q,w,h,0xd9d4c7,M.METAL)
  if(i===3){
   ddcDoors(q,l)
   if(l)for(let d of [-1,1]){
    for(let j=0;j<9;j++)bush(q,d*(j*.947+2.617),.121,1.083,.454,j%4===1?.776:.578,0x728043,R,l)
    pots(q,d*1.912,.772,R,l,1.031,0x983124)
   }
   q.flat(0,.124,1.185,20.758,2.561,0xbab5a9,M.CONCRETE)
   q.flat(0,.128,1.268,3.666,2.626,0xd2cbb7,M.CONCRETE)
   return
  }
  q.front(0,h/2,-.037,w+.087,h,i===4||i===2?canyon:0xb6b0a1,i===4||i===2?M.BRICK:M.STUCCO)
  if(i===4||i===2||i===1||i===5){
   let c=0x706653
   q.box(0,3.719,.321,w+.094,.317,.857,0xd7d3c9,M.METAL)
   if(i===4)for(let k of [-1,1])grating(q,.853+k*2.881,4.158,.451,3.547,3,c,23,l,.074,1,.074)
   else{
    grating(q,-1.025,w-3.561,.331,3.538,round((w-3.561)/1.139),c,23,l,.061,1,.067)
    door(q,w/2-1.416,.113,1.863,3.461,c,l,'',true)
   }
  }else if(w>10)grating(q,.513,w-2.119,2.435,3.413,round(w/1.932),aluminum,23,l,.079,1,.073)
 })
}


// The orthodontics suite occupies the L bend of a shared medical court.
// Preserve the long parking aisle down the middle, with the entries set back.
function clinic(b,r,l){
 const rear=r[0]===59478,h=3.857,clay=0xb1a38a,ash=0xe1ddcf,sea=0x63877c
 const r0=rng(965)
 b.poly([r[4]],h-.144,0xc3bdb1,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  cap(q,w,h,ash,M.METAL)
  q.front(0,h*.5,-.057,w+.124,h,clay,M.STUCCO)
  if(rear&&i===0||!rear&&i===4){
   let p=q.sub(0,.092)
   q.box(0,3.261,.526,w+.059,.384,1.278,ash,M.METAL)
   q.box(0,3.501,.447,w+.068,.097,1.422,brown,M.METAL)
   q.box(0,.234,.146,w,.309,.314,concrete,M.CONCRETE)
   let groups=rear?3:2,step=w/groups
   for(let j=0;j<groups;j++){
    const f=p.sub((j-(groups-1)/2)*step,0)
    f.box(0,.693,-.087,step,1.095,.277,0x9f7960,M.BRICK)
    f.box(-step*.5+.083,1.681,.101,.183,2.899,.427,concrete,M.CONCRETE)
    f.box(0,2.428,-.028,step-.146,1.293,.118,ash,M.STUCCO)
    grating(f,-.849,step-2.403,1.289,3.018,3,black,23,l,.05,2,.058,0xd4d8d0)
    if(j===(rear?1:0)){
     door(f,step/2-1.221,.211,1.469,3.081,black,l,'',false,23)
     sign(f,step/2-1.237,2.736,.316,.661,.247,rear?'975':'965',frost,'Sans',580,5)
     if(!rear){
      f.box(-.631,1.942,.168,2.314,.554,.127,sea,M.METAL)
      sign(f,-.632,2.048,.245,2.108,.212,'MID PENINSULA',frost,'Sans',525,3)
      sign(f,-.632,1.841,.245,1.691,.146,'ORTHODONTICS',frost,'Sans',515,5)
     }
     if(l)pots(f,-2.419,.634,r0,l,1.391)
    }else grating(f,step/2-1.217,1.305,.79,3,1,black,23,l,.132,2)
    if(l){
     f.box(1.274,1.941,.171,.213,.667,.107,steel,M.METAL)
     f.box(1.274,1.971,.244,.117,.466,.108,0xffdfad,M.GLOW)
    }
   }
   q.flat(0,.138,.627,w,1.205,0xc0bdb2,M.CONCRETE)
   return
  }
  if((rear&&i===3)||(!rear&&i===6))return
  if(!rear&&i===1){
   q.box(0,3.343,.418,w+.266,.444,.983,ash,M.METAL)
   q.box(0,1.729,.017,w+.149,3.139,.099,0xad8666,M.BRICK)
   grating(q,-.768,3.128,.894,3.024,3,black,23,l,.106,2,.053)
   door(q,1.601,.183,1.207,3.012,black,l)
   sign(q,1.638,2.627,.314,.694,.273,'945',frost,'Sans',525,6)
   q.flat(0,.124,.841,w,1.703,concrete,M.CONCRETE)
   if(l)pots(q,-2.041,.557,r0,l,1.303)
  }else if(w>5){
   let n=max(1,round(w/5.776))
   for(let j=0;j<n;j++){
    let u=(j-(n-1)/2)*w/n
    if(j===0&&!rear&&i===0)door(q,u,.047,1.247,2.581,brown,l)
    else grating(q,u,w/n-1.711,1.469,2.945,3,brown,23,l,.032,2)
   }
  }
 })
 if(l)for(let z of rear?[670.357,675.561,681.036,686.028]:[655.682,658.994]){
  for(let x of rear?[-55.591,-49.962,-46.689]:[-72.996,-68.581,-63.518,-54.641]){
   let f=new Frame(b,x,z)
   f.box(0,h-.083,0,1.519,.312,1.961,0x928d7f,M.METAL)
   f.box(0,h+.094,0,1.371,.103,1.761,0xe4e5dd,M.METAL)
  }
 }
}
const steel=0x67685f
function warehouse(b,r,l){
 const h=4.941,body=0xc5c0b5
 b.poly([r[4]],h-.078,0xaeaaa0,M.GRAVEL)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h/2,-.018,w+.074,h,body,M.STUCCO)
  cap(q,w,h,steel,M.METAL)
  q.box(0,.378,.021,w,.543,.086,0x86897c,M.CONCRETE)
  if(i===1){
   q.box(-1.276,2.242,.036,5.718,4.146,.159,steel,M.METAL)
   q.box(-1.276,2.157,.106,5.521,3.952,.081,0xd1d3cc,M.TIN)
   if(l)for(let j=0;j<17;j++)q.box(-1.276,.418+j*.214,.162,5.476,.029,.018,aluminum,M.METAL)
   grating(q,-1.273,5.417,2.621,3.144,7,aluminum,23,l,.181,1,.049)
   strip(q,4.331,1.146,2.546,1.713,black,l,1.19,.101)
   door(q,2.297,.081,1.137,2.861,black,l)
   if(l){
    sign(q,2.265,3.293,.054,1.371,.384,'929',brown,'Sans',560,8)
    q.box(3.993,2.145,.244,1.426,.407,.083,black,M.METAL)
    sign(q,4.006,2.153,.298,1.184,.189,'LaBelle',frost,'Serif',470,3)
   }
   q.box(3.483,3.124,.622,5.039,.153,1.576,aluminum,M.METAL)
   q.flat(-.58,.12,10.077,6.391,20.478,0x706f67,M.ROAD)
  }else if(i===3){
   q.box(.48,1.771,.026,4.664,3.337,.158,brown,M.TIN)
   door(q,3.996,.077,1.289,2.599,brown,l)
  }else grating(q,0,w-3.261,3.483,4.187,round(w/2.259),steel,23,l,.028,1,.057)
 })
}


function fence(f,w,l){
 const count=ceil(w/3.177)
 f.front(0,1.013,0,w,1.684,0x68766c,M.FENCE,[0,0,w*.517,.912])
 if(!l)return
 for(let j=0;j<=count;j++)f.pole((j/count-.5)*w,.023,.131,1.835,.035,steel,M.METAL)
 f.box(0,1.846,.024,w,.038,.043,aluminum,M.METAL)
 f.box(0,.191,.022,w,.029,.037,steel,M.METAL)
}
function parkingGate(q,l){
 fence(q.sub(-6.276,0),9.211,l)
 fence(q.sub(6.586,0),8.922,l)
 fence(q.sub(-10.898,-5.946,-pi/2),11.905,l)
 if(l){
  q.box(-4.103,1.272,.063,.476,.671,.036,flax,M.METAL)
  sign(q,-4.114,1.322,.087,.412,.168,'PRIVATE',0xab3624)
  q.box(-4.119,1.144,.088,.362,.033,.023,0xab3624,M.METAL)
  q.box(-4.119,1.116,.088,.286,.028,.023,0xab3624,M.METAL)
 }
}
function doorPanel(p,w,h,c,l,top=true){
 p.box(0,h/2+.092,.033,w+.227,h+.125,.113,brown,M.METAL)
 p.box(0,h/2+.125,.107,w,h,.067,c,M.METAL)
 if(l)for(let j=1;j<8;j++)p.box(0,.132+h*j/8,.153,w,.026,.021,tint(c,.64),M.METAL)
 if(top)grating(p,0,w-.167,h*.724,h*.864,5,black,23,l,.187,1,.042)
}
const gateRef=b=>new Frame(b,-93.427,644.598,-pi/2)
function garages(b,r,l){
 const first=r[0]===59335,h=first?5.592:4.931,base=first?0xbcb19c:0xd0cec4,trim=0x84867e
 b.poly([r[4]],h-.292,0x9c978b,M.GRAVEL)
 if(first)parkingGate(gateRef(b),l)
 perimeter(b,r,(q,w,i)=>{
  q.front(0,h*.5,-.031,w+.126,h,base,M.STUCCO)
  cap(q,w,h,trim,M.METAL)
  q.box(0,.417,.038,w,.615,.138,steel,M.CONCRETE)
  if(first&&i===2){
   for(let j=-1;j<=1;j++){
    let p=q.sub(6.243*j+.29,.143)
    doorPanel(p,5.211,3.613,0x8e8d80,l,j!==-1)
    p.box(0,4.592,.012,5.741,.943,.157,trim,M.TIN)
    p.box(0,3.89,1.245,6.28,.246,2.761,0xd7d2bf,M.METAL)
    if(l){
     p.box(0,3.761,1.889,2.481,.057,.147,0xffefcf,M.GLOW)
     for(let s of [-1,1])p.beam([s*2.674,4.756,.057],[s*2.674,3.977,2.498],.049,.047,steel,M.METAL)
    }
   }
   door(q,-10.278,.151,1.32,2.863,black,l)
   grating(q,10.561,2.164,1.52,3.101,2,steel,23,l,.123,2)
   if(l){
    sign(q,-10.254,3.343,.052,.83,.291,'946',black)
    sign(q,10.499,3.541,.061,.853,.291,'940',black)
    for(let j=0;j<6;j++)q.flat(-1.981+j*2.807,.129,4.268,.061,4.973,0xb9ab85,M.WHITELINE)
   }
  }else if(!first&&i===0){
   q.box(0,4.621,.043,w,1.112,.191,0xa6a69f,M.TIN)
   q.box(-1.007,3.946,.605,11.171,.321,1.478,0xcfcbbc,M.METAL)
   grating(q,-1.053,10.951,3.161,3.789,6,black,23,l,.074,1,.04,0x96a29f)
   for(let d of [-1,1])doorPanel(q.sub(1.218+d*2.718,.038),5.114,2.963,0xb6b9ad,l,false)
   door(q,-5.391,.162,1.416,3.12,iron,l)
   if(l)sign(q,-5.397,2.699,.267,.669,.235,'960',frost,'Sans',620,7)
   for(let d of [-1,1]){
    q.box(-1+d*5.127,3.924,1.391,.37,.202,.122,steel,M.METAL)
    q.box(-1+d*5.127,3.901,1.449,.288,.129,.047,0xffecc2,M.GLOW)
   }
  }else if(first&&i===0||!first&&i===2){
   grating(q,-1.032,w*.5,2.986,4.109,round(w/2.911),steel,23,l,.041,2)
   doorPanel(q.sub(w*.34,.018),3.411,3.007,steel,l)
   door(q,-w*.417,.087,1.147,2.56,steel,l)
  }else if(i===3){
   q.box(-2.746,2.46,.113,.677,1.75,.256,steel,M.METAL)
   q.pole(-2.931,.166,.117,h-.242,.072,aluminum,M.METAL)
   grating(q,2.397,w*.416,3.144,4.242,5,steel,23,l,.044,2)
  }
 })
}
export const southHigh={59479:dostart,59335:garages,59480:garages,59395:clinic,59478:clinic,59396:warehouse}
export function southHighWalls(g){
 let f=gateRef(null)
 g.rect(f,-6.276,0,9.211,.055)
 g.rect(f,6.586,0,8.922,.055)
 g.rect(f,-10.898,-5.946,.056,11.905)
 const p=new Frame(null,-103.761,693.201)
 for(let d of [-1,1]){
  g.rect(p,-12.986,-4.728+2.03*d,.146,3.142)
  g.rect(p,d*6.348,1.084,8.097,.682)
  g.post(p,d*1.912,.772,.227)
 }
}

