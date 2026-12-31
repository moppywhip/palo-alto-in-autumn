// Six residential bays facing El Camino, five over the inner court
// and the two projecting towers facing Grant. The upper balconies sit
// back inside the cedar facing. The lower ones extend to the face of
// the shaded pavement. Each return has its own depth and glazing line.
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {glass} from './display.js'
import {sash,guard} from './calBirchJoinery.js'
import {tuft,bush} from './garden.js'
import {flax} from './calBirchGardens.js'

const cream=0xeeeae0,mull=0x373936,white=0xe0ddd3,alloy=0xa89f91,sea=0xaabbb7,light=0xc7d2c7
const amber=0xc3865b,pale=0xd39a68,oak=0xa37150,silver=0xaeb4aa,steel=0x68685f
const lobby=0x334740,screen=0x7a8580
const G=4.361,U=7.679,H=11.922
function rail(f,l,x,z,w,y,c){
 f.box(x,y+.537,z,w,1.053,.048,c,M.GLASS,19)
 f.box(x,y+.023,z+.008,w,.051,.067,steel,M.METAL,51)
 f.box(x,y+1.069,z,w,.032,.059,silver,M.CHROME,51)
 if(!l)return
 const n=Math.ceil(w/1.449)
 for(let i=1;i<n;i++)f.front(x+w*(i/n-.5),y+.523,z+.026,.016,1.027,tint(c,.821),M.METAL)
 glass(f,x,w,y+.023,y+1.077,z+.03,.139)
}
function landingGlass(f,l,x,z,w,y,Y,n,blind,seed){
 const h=Y-y,u=(y+Y)*.5
 f.front(x,u,z-.118,w+.129,h+.095,screen,M.WINDOW)
 glass(f,x,w,y,Y,z,.282)
 f.box(x,u,z-.067,w+.14,h+.146,.129,mull,M.METAL,12)
 const step=w/n
 for(let i=0;i<=n;i++){
  const a=x+i*step-w*.5
  f.box(a,u,z+.029,.062,h+.045,.068,mull,M.METAL,15)
  if(i===n||!l)continue
  if(blind&&(seed+i)%3===0){
   const d=.398+((seed+i)%4)*.201
   f.front(a+.499*step,Y-d*.5,z-.067,step-.067,d,0xc5bdb0,M.FABRIC)
   f.front(a+.5*step,Y-d,z-.057,step-.071,.024,silver,M.METAL)
  }
 }
 for(let b of [y,Y])f.box(x,b,z+.012,w+.069,.067,.097,mull,M.METAL,51)
}
function bay(f,l,w,side,j,grant=false){
 const r=w*.5,open=grant?.862:.978
 const a=side*(w*.182),d=w*.399,c=side*w*.062
 // The lower recess has a full-height sliding wall and long glass guard.
 f.box(0,G-.342,-1.323,w,.701,2.764,white,M.METAL,51)
 f.box(0,G-.27,-2.237,w,.779,1.967,alloy,M.CONCRETE,3)
 f.box(0,6.003,-2.128,w-.114,3.411,.399,cream,M.STUCCO,13)
 landingGlass(f,l,0,-1.804,w-1.12,G+.047,U-.214,4,true,j)
 rail(f,l,0,0,w-.5,G+.015,light)
 // Narrow stair window beside the recessed upper balcony.
 const above=U+.231,top=H-1.173
 f.box(0,U-.031,-1.011,w-.293,.416,2.004,oak,M.PLANK,51)
 f.box(0,H-.701,-1.066,w-.362,.902,2.151,pale,M.PLANK,51)
 f.box(a,9.385,-2.12,d+.167,3.031,.311,amber,M.PLANK,15)
 landingGlass(f,l,a,-1.851,d-.134,above,top,2,false,j)
 const edge=side<0?r-.144:-r+.144
 const left=side<0?a+d*.5:a-d*.5,x=(edge+left)*.5
 f.box(x,9.38,-.891,Math.abs(edge-left),2.926,1.777,amber,M.PLANK,13)
 const win=-side*w*.116
 f.box(win,9.388,.021,.984,2.711,.088,oak,M.PLANK,51)
 landingGlass(f,l,win,.199,.87,8.083,10.617,1,false,j)
 rail(f,l,a,.046,d,above,sea)
 f.box(0,H-.227,-1.043,w+.001,.512,2.395,cream,M.METAL,51)
 // The white frames have a graphite reveal inside each jamb.
 for(let sign of [-1,1]){
  f.box(sign*(r-.174),8.013,-1.117,.337,7.174,2.589,white,M.METAL,15)
  if(l){
   const q=f.sub(sign*(r-.351),-1.109,sign*pi/2)
   q.front(0,7.978,0,2.366,6.979,0x999688,M.STUCCO)
   for(let Y of [5.826,8.691,10.57])f.front(sign*(r-.166),Y,.18,.299,.012,0xaaa399,M.MATTE)
  }
 }
 if(!l)return
 for(let i=-2;i<=2;i++){
  const x=(i+.022)*w/5.081
  f.front(x,G-.362,.063,.011,.624,alloy,M.MATTE)
 }
 for(let [y,x,z]of [[U-.256,-.926,-.96],[H-1.147,a,-.971]]){
  f.pole(x,z,y-.024,.026,.078,0x3c3b32,M.METAL,.078,8)
  f.pole(x,z,y-.031,.009,.049,0xffe1a6,M.GLOW,.049,8)
 }
 if((j%5===3||grant)&&l===2){
  const p=f.sub(-side*(w*.29),-.921,0,G)
  p.pole(0,0,.003,.364,.125,0x82634f,M.STONE,.164,8)
  flax(p.sub(0,0,0,.348),l,rng(221+j),0,0,.619,false)
 }
}
function frame(f,l,w,n,rear=false,grant=false){
 const d=w/n
 for(let i=0;i<n;i++){
  const leg=f.sub((i-(n-1)*.5)*d,0)
  bay(leg,l,d-.012,i%2?-1:1,i,grant)
 }
 if(!rear&&!grant){
  f.box(0,3.567,-1.028,w,.561,2.219,0xadaba4,M.CONCRETE,51)
 }
}
function shop(f,l,i,w){
 const glassLine=0,hi=3.296,tone=i===4?0x38525c:i===5?0x647a7a:0x5b6a66
 const n=w/6,joints=Array.from({length:7},(_,i)=>n*(i-3))
 sash(f,l,joints,{base:.158,sill:.204,head:hi,doors:[2,3],transom:2.532,frame:steel,width:.055,coating:.369,clear:true})
 // The unopened retail bays are lit by reflected street light.
 // Slim return walls reveal the thickness of the recessed vestibules.
 f.box(0,1.791,-1.927,w-.016,3.532,.189,tone,M.STUCCO,1)
 f.box(0,1.726,-.934,w-.026,3.39,1.776,cream,M.STUCCO,12)
 f.flat(0,.168,-.951,w-.091,1.863,0x8d887a,M.STONE)
 if(l){
  f.front(0,1.77,-1.781,w-.67,2.753,tone,M.WINDOW)
  f.box(0,3.218,-.866,1.568,.049,.076,0xffebcf,M.GLOW)
  for(let x of [-1.916,1.916])f.box(x,2.989,glassLine+.921,.449,.027,.176,mull,M.METAL,47)
 }
 if(i===4){
  // Announced space at suite 107. The studio was still pre-opening.
  for(let s of [-1,1]){
   const x=s*1.991
   f.front(x,1.382,-.122,1.703,2.104,0xeae5da,M.MATTE)
   sign(f,x,1.736,-.115,1.429,.174,'JETSET',0x294657,'Sans',767,5)
   sign(f,x,1.547,-.115,1.031,.075,'PILATES',0x294657,'Sans',649,6)
   if(l)sign(f,x,1.054,-.111,1.212,.068,'COMING SOON',0x294657,'Sans',579,4)
  }
 }else if(i===3||i===5){
  f.front(-1.916,1.452,-.081,.721,1.028,white,M.MATTE)
  f.front(-1.916,1.617,-.074,.713,.139,0x66252b,M.MATTE)
  if(l)sign(f,-1.916,1.611,-.067,.606,.067,'FOR LEASE',cream,'Sans',723,3)
 }
 if(!l)return
 if(i===0)sign(f,-w*.5-.409,2.71,.472,.612,.218,'2515',mull,'Sans',713,5)
 if(i===4)sign(f,0,2.944,.063,.488,.125,'107',cream,'Sans',733,4)
 if(i===5){
  f.box(2.66,1.126,.089,.317,.293,.263,0xae3926,M.METAL)
  f.front(2.66,1.442,.092,.394,.174,0x9d2d22,M.MATTE)
  sign(f,2.66,1.442,.096,.32,.092,'FDC',cream,'Sans',751,1)
 }
}
function arcade(f,l,g){
 const z=135.998,length=40.804,w=length/6
 const p=f.sub(-175.259,z,pi/2)
 const rand=rng(2585)
 for(let j=0;j<=6;j++){
  const a=p.sub(j*w,0)
  if(g){
   g.rect(a,0,1.052,.826,2.149,.037)
  }else{
   a.box(0,1.936,.894,.86,3.691,2.271,cream,M.STUCCO,15)
   a.box(0,2.94,1.968,.869,.65,.214,white,M.STUCCO,15)
   a.box(0,1.446,.332,.884,2.681,.893,white,M.STUCCO,13)
   if(j>0&&j<6&&j!==3){
    const q=a.sub(0,2.009)
    q.box(0,.391,0,1.116,.516,.951,0x847b71,M.CONCRETE,31)
    q.flat(0,.654,0,.997,.841,0x625541,M.PEBBLE)
    if(j===2||j===4){
     q.pole(0,0,.627,1.776,.046,0x69523a,M.BARK,.026,7)
     for(let s of [-1,1])q.beam([s*.274,.593,0],[s*.044,1.361,.073],.039,.042,0x6b4932,M.PLANK)
     bush(q,0,1.951,.004,.387,.837,j===2?0x82602a:0x943f29,rand,l?1:0)
    }else flax(q.sub(0,0,0,.663),l,rand,0,0,.581,false)
   }
  }
  if(j<6&&!g)shop(a.sub(w*.5,.038),l,j,w-.788)
 }
 if(g){
  guard(g,p,0,.109,length,.109,.087)
 }else frame(f.sub(-177.494,z+length/2,pi/2),l,length,6)
}


function deck(f,l){
 // Broad banks of solar panels follow the long roof rather than the
 // orientation of the street. Leave the plant corridor open between.
 f.box(-167.048,11.891,161.259,20.087,.219,48.123,0xdeddd7,M.ROOF,31)
 for(let x of [-176.839,-157.311])f.box(x,12.07,161.239,.203,.31,48.043,0xd2d0c9,M.METAL,31)
 for(let [x,w]of [[-174.457,2.253],[-161.832,5.006]]){
  for(let j=0;j<6;j++){
   const z=141.427+j*6.841
   f.box(x,12.097,z,w,.218,6.317,0x424a4b,M.METAL,31)
   if(!l)continue
   for(let i=-2;i<=2;i++)f.flat(x,12.209,z+1.054*i,w,.027,0x777d78,M.METAL)
   for(let i=1,n=w<3?2:4;i<n;i++)f.flat(x+(i/n-.5)*w,12.212,z,.027,6.308,0x777d78,M.METAL)
  }
 }
 for(let j=0;j<8;j++){
  const x=-168.021+(j%2)*.413,z=141.241+j*5.15
  f.box(x,12.427,z,1.899,.907,2.813,0xd2cec4,M.METAL,31)
  f.pole(x,z,12.81,.121,.653,steel,M.METAL,.652,9)
 }
}
function court(f,l){
 frame(f.sub(-156.784,156.268,-pi/2),l,40.361,5,true)
 const q=f.sub(-158.344,156.366,-pi/2)
 q.box(0,1.842,-.182,40.962,3.473,.362,0xbfbab2,M.GROUND_FACE,15)
 q.box(0,3.713,.617,40.926,.334,1.937,0xa2a198,M.CONCRETE,51)
 for(let i=-2;i<=2;i++){
  const x=i*8.039,p=q.sub(x,0)
  p.box(-3.514,1.988,.989,.384,3.671,.622,cream,M.CONCRETE,15)
  p.front(.113,1.809,.035,6.207,3.182,0x657376,M.WINDOW)
  sash(p.sub(.113,.13),l,[-3.051,-1.974,-.984,.009,.957,1.992,3.051],
   {base:.158,sill:.226,head:3.3,transom:2.426,doors:[2,3],frame:steel,clear:true})
  p.box(-.212,3.434,.434,2.068,.083,.977,cream,M.METAL)
  p.box(-.212,3.389,.71,.371,.028,.092,0xffe7c3,M.GLOW)
 }
}
function tower(f,l,x,s){
 const q=f.sub(x,186.979)
 q.box(0,7.861,-4.422,7.991,7.964,5.114,0xeae7de,M.STUCCO,15)
 frame(q,l,8.032,1,false,true)
 const p=q.sub(s*3.997,-4.207,-s*pi/2)
 p.box(0,7.924,.012,6.251,7.531,.149,0xe1ded3,M.METAL,15)
 p.front(-s*.336,8.015,.099,2.965,6.801,0xcf9671,M.PLANK)
 for(let y of [6.084,9.697])landingGlass(p,l,.368*s,.234,.967,y-1.274,y+1.261,1,false,1)
 if(l)for(let y of [4.448,7.855,11.439])p.front(0,y,.089,6.21,.012,0x9f9b92,M.MATTE)
 q.box(0,3.68,-.421,8.036,.603,1.127,0xabaaa2,M.CONCRETE,51)
 q.box(0,1.755,-.807,7.831,3.315,.196,0x385454,M.STUCCO,13)
 q.front(0,1.811,-.694,7.813,3.249,0x436365,M.WINDOW)
 sash(q.sub(0,-.604),l,[-3.811,-2.49,-1.271,0,1.221,2.451,3.823],
   {base:.154,sill:.196,head:3.326,doors:s===1?[2,3]:[],transom:2.557,clear:true,frame:mull,coating:.363})
}
function outer(f,l){
 const q=f.sub(-175.082,181.466,pi/2)
 q.box(0,1.799,-.278,9.719,3.516,.532,0xbcb8aa,M.CONCRETE,13)
 q.front(.063,1.674,.033,9.615,3.08,lobby,M.WINDOW)
 sash(q.sub(0,.12),l,[-4.73,-3.094,-1.413,.121,1.679,3.225,4.758],
  {base:.151,sill:.219,head:3.291,transom:2.486,clear:true,frame:steel})
 q.box(-3.741,1.948,.204,.442,3.677,.469,body,M.CONCRETE,15)
 q.box(.101,3.49,.942,9.752,.341,2.004,cream,M.CONCRETE,51)
 f.box(-166.906,2.172,186.912,2.394,4.105,.508,white,M.STUCCO,15)
 f.box(-166.925,7.602,186.641,2.622,8.847,.618,cream,M.STUCCO,15)
 f.box(-158.965,1.921,182.008,.384,3.689,9.919,white,M.CONCRETE,15)
}
const body=0xb0aa9f
function garden(f,l,g){
 const r=rng(25152585)
 for(let [x,z,w,d]of [[-176.673,181.717,1.82,8.486],[-172.338,187.43,7.513,1.644],
  [-168.964,189.303,4.037,1.771],[-162.419,192.118,6.263,1.556],
  [-176.063,192.019,4.565,1.302]]){
  if(g){g.rect(f,x,z,w,d,.021);continue}
  const h=z>189?.298:.717
  f.box(x,(h+.107)*.5,z,w,h-.107,d,0x928578,M.CONCRETE,31)
  f.flat(x,h+.005,z,w-.176,d-.164,0x675141,M.SOIL)
  const n=Math.ceil(Math.max(w,d)*1.345)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5,u=x+(w>d?w*t:r.b(-.282,.282)),v=z+(d>w?d*t:r.b(-.282,.282))
   if((i+2)%4===0)bush(f,u,h-.033,v,.429,.711,0x614432,r,l?1:0)
   else flax(f.sub(0,0,0,h),l,r,u,v,r.b(.586,1.048),i%3!==0)
   if(l)tuft(f,u+.147,h+.005,v-.186,.261,.489,0x807b45,r)
  }
 }
}
export function spine(f,l,g){
 arcade(f,l,g)
 garden(f,l,g)
 if(g){
  g.rect(f,-167.012,159.834,16.351,53.426,.029)
  guard(g,f,-158.238,135.876,-158.238,176.714,.107)
  guard(g,f,-158.941,176.945,-158.941,186.973,.198)
  guard(g,f,-175.216,176.747,-175.216,186.192,.096)
  guard(g,f,-175.316,186.476,-158.847,186.476,.15)
  guard(g,f,-166.912,186.542,-166.912,187.112,1.033)
  for(let j=-2;j<=2;j++)g.rect(f,-157.351,156.366-j*8.039+3.514,.619,.383,.063)
  return
 }
 court(f,l)
 deck(f,l)
 tower(f,l,-172.065,-1)
 tower(f,l,-161.765,1)
 outer(f,l)
 // Clad service core closing the bent connection to the office lobby.
 f.box(-167.42,1.894,134.62,16.641,3.626,3.383,0xbebcaf,M.CONCRETE,15)
 f.box(-166.807,7.249,135.551,18.071,8.946,1.531,cream,M.STUCCO,15)
 f.box(-166.791,7.713,177.739,18.502,8.117,2.247,white,M.STUCCO,15)
 f.box(-176.121,1.809,135.122,.951,3.522,1.658,white,M.STUCCO,15)
}
