// Facing Kipling south of Homer. The Caulkins cottages were a pair
// from the outset (1897). The brick steps, porch infills and changes in
// paint are from the 2023 resurvey, not the older assessment cards.
import {Frame,segment,unit} from './mesh.js'
import {pi,rng,M,tint} from './palette.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {sash,profile,lathe,spindles} from './carpentry.js'
import {hipped,course,downspout,sconce,transomDoor} from './woodwork.js'
import {bush,tuft,gardenTree,pots} from './garden.js'
import {skin,pair,cart,border,pave,scallops} from './eastHomeParts.js'
import {pickets} from './eastHomeLucy.js'

const h=pi/2,linen=0xf1ece1,paint=0xf7f2e7,white=0xf4f1ee,slate=0x7a91a2
const cocoa=0x573a2b,umber=0x624a35,ash=0xa7997e,bark=0x694e35,denim=0x42546a
const brick=0xb66c4e,bronze=0x584c3a,aluminum=0xb0abad,gun=0x393b42,soot=0x392f28
const spruce=0x556937,moss=0x606c35,vine=0x90a049,loam=0x766045
const twin815=55848,twin817=55816

// Bunched strings of wisteria pods have replaced the spring flowers.
// Woody stems lead to compound leaves on either side of a long raceme.
function wisteria(q,l){
 const R=rng(815)
 const timber=[[-2.303,.183,1.624],[-2.424,.922,1.488],[-1.828,1.413,1.677],[-1.294,2.365,1.064],[-.783,2.986,.791],[.428,3.315,.418],[2.187,3.315,.333]]
 for(let j=1;j<timber.length;j++)q.pipe(timber[j-1],timber[j],.118-.012*j,0x62513b,M.BARK,.105-.012*j,l?7:4)
 if(!l)return
 const clusters=[
  [-2.357,1.013,1.715,.813],[-2.192,1.955,1.446,1.093],[-1.639,2.537,1.161,1.187],
  [-.461,3.023,.726,1.069],[.587,3.37,.438,.938],[1.741,3.255,.264,.874],[2.951,3.244,.341,.754]
 ]
 for(let j=0;j<clusters.length;j++){
  const [x,y,z,w]=clusters[j]
  bush(q,x,y-w*.542,z,w,w*1.159,R.pick([0x5e7031,0x71822d,0x879440,0x889f4d]),R,l)
  for(let k=0;k<(l===2?7:3);k++){
   const u=x+R.b(-w,w),v=z+R.b(.177,.606),Y=y+R.b(-.306,.197)
   const t=R.b(.45,1.062)
   const end=[u+R.b(-.177,.152),Math.max(Y-t,.279),v+.068]
   if(j<4||u<.4||u>1.323){
    q.pipe([x,y,z],[u,Y,v],.014,bark,M.BARK,.008,4)
    q.pipe([u,Y,v],end,.009,tint(vine,.688),M.BARK,.004,4)
    if(l===2)for(let n=0;n<5;n++){
     const a=(n+1)/5,X=u*(1-a)+end[0]*a,H=Y*(1-a)+end[1]*a,Z=v+.068*a
     const b=.117*(1-a*.431)
     for(let s of pair){
      const c=R.pick([vine,0xb49f44,0x84913b,moss,0x919939,0xc89433])
      const p=q.p(X,H,Z),r=q.p(X+s*b*.57,H-.069,Z+.043),m=q.p(X+s*b,H-.109,Z+.093)
      const n=q.p(X+s*b*.68,H-.029,Z+.027)
      q.b.quad(p,n,m,r,c,M.MATTE,unit(-q.v,R.b(.12,.7),q.u))
     }
    }
   }
   if(l===2&&k%4===0){
    q.pipe([u,Y,v],end,.006,0x665132,M.BARK,.003,4)
    for(let s of pair)q.pipe([end[0],end[1]+.255,end[2]],[end[0]+.036*s,end[1]+.045,end[2]+.067],.019,0x9e8351,M.BARK,.011,4)
   }
  }
 }
}
function vent(q,l,w,t){
 q.box(0,.015,0,w+.149,.661,.098,t,M.PLANK)
 q.front(0,.009,.062,w,.512,soot)
 if(l)for(let i=0;i<6;i++)q.box(0,-.205+i*.086,.089,w,.046,.059,t,M.PLANK,31)
}
function casement(f,l,x,y,w,h,n,t,blinds=false){
 sash(f,x,y,.017,w,h,n,t,l,1,0x66767a)
 if(l===2&&blinds){
  const u=f.sub(x,.056)
  u.front(0,y+.33,.006,w-.12,h*.413,0xb3b4a0,M.BLINDS,[0,0,1,.452])
  u.box(0,y+.294,.067,w-.062,.035,.062,t,M.PLANK)
  for(let s of pair)u.front(s*(w/2-.173),y+.817,.053,.027,.198,tint(t,.831))
 }
 if(l)f.box(x,y+h/2+.112,.087,w+.216,.069,.181,t,M.PLANK,31)
}
function angledBay(q,l,s,c,t){
 const center=1.997*s,half=.597,W=1.447
 q.box(center,1.919,-.471,half*2+.01,3.486,.927,c,M.CLAP)
 q.box(center,.403,-.445,half*2+.022,.592,.923,tint(c,.832),M.CLAP)
 casement(q,l,center,2.083,1.008,1.628,1,t,true)
 for(let d of pair){
  const [x,,z]=q.p(center+d*half,0,0),[X,,Z]=q.p(center+d*W,0,-.794)
  const m=d>0?segment(q.b,x,z,X,Z):segment(q.b,X,Z,x,z)
  m.box(0,1.92,-.075,m.len+.013,3.487,.159,c,M.CLAP)
  m.box(0,.396,-.047,m.len+.046,.584,.117,tint(c,.822),M.CLAP)
  casement(m,l,0,2.084,.852,1.627,1,t,false)
  m.box(0,3.118,.065,m.len+.135,.091,.138,t,M.PLANK)
  m.box(0,1.104,.049,m.len+.138,.139,.116,t,M.PLANK)
  if(l){
   m.box(0,3.327,.019,m.len+.068,.224,.101,tint(c,.927),M.CLAP)
   q.box(center+d*half,2.058,.038,.102,2.039,.142,t,M.PLANK)
   q.box(center+d*W,1.983,-.76,.106,2.761,.12,t,M.PLANK)
  }
 }
 q.box(center,1.112,.036,1.334,.118,.121,t,M.PLANK)
 q.box(center,3.119,.047,1.437,.097,.142,t,M.PLANK)
 // Horizontal panel between fascia and cottage sash box.
 skin(q,center,-.525,3.015,1.067,3.25,3.612,c,M.CLAP)
 skin(q,center,-.811,2.764,.105,.123,3.532,c,M.CLAP)
 if(l)q.box(center-s*1.489,1.952,-.739,.103,3.195,.127,t,M.PLANK)
}
function cottageDoor(f,l,t,c,id){
 f.box(0,1.058,.048,1.073,2.142,.137,t,M.PLANK)
 f.box(0,1.044,.131,.884,2.046,.097,c,M.PLANK)
 f.box(0,2.181,.08,1.171,.157,.172,t,M.PLANK)
 f.box(0,1.804,.188,.725,.336,.054,0xa3b1b0,M.WINDOW)
 for(let j=0;j<3;j++)f.front(0,1.069+j*.311,.198,.697,.27,0x82908b,M.WINDOW,[0,0,1,1])
 if(!l)return
 f.front(0,.513,.192,.686,.67,tint(c,.882),M.PLANK)
 for(let s of pair){
  f.front(.368*s,.486,.2,.037,.792,tint(c,1.145))
  f.box(.531*s,1.077,.119,.103,2.176,.113,t,M.PLANK)
 }
 f.box(0,.465,.188,.768,.061,.074,tint(c,1.112),M.PLANK)
 f.ball(-.319,.993,.249,.051,0xc09b5b,M.CHROME,.058,.065,7)
 f.box(0,2.178,.196,.34,.129,.064,bronze,M.PLANK)
 sign(f,0,2.181,.235,.249,.079,id,linen,'Sans',729,36)
 f.box(-.816,1.051,.151,.272,.361,.188,aluminum,M.METAL)
 f.box(-.816,1.22,.182,.324,.056,.229,0x827868,M.METAL)
}
function paving(q,l,pale){
 const hue=pale?0xbc946c:0xc1ab8d
 q.flat(0,.148,0,7.351,4.189,hue,M.HERRINGBONE)
 if(l){
  for(let u of pair)q.box(u*3.601,.153,0,.121,.074,4.2,tint(hue,.898),M.BRICK)
 }
}
function stoop(q,l,s){
 const C=s>0?brick:0xaa896b
 const step=.294
 for(let i=0;i<4;i++){
  const y=.794-i*.159
  q.box(0,(y+.118)/2,(i+.5)*step,1.838,y-.118,step+.012,C,M.BRICK)
  q.box(0,y-.032,(i+.573)*step,1.837,.066,step+.059,tint(C,1.127),M.BRICK)
  if(l===2)for(let u of pair){
   q.box(u*.846,y+.034,(i+.439)*step,.177,.097,step+.075,C,M.BRICK)
   for(let j=1;j<5;j++)q.front(u*.161*j,y-.112,(i+1)*step+.009,.01,.125,tint(C,1.26))
  }
 }
}
function twinPorch(q,l,s,c,t,R){
 const p=q.sub(-2.067*s,-.041)
 p.box(0,.426,-1.021,2.626,.711,2.254,tint(c,.728),M.CLAP)
 q.box(-1.467*s,.716,-.877,4.042,.168,2.133,0x806650,M.PLANK)
 q.box(-1.467*s,3.464,-.992,4.031,.162,2.479,linen,M.PLANK)
 q.box(-1.393*s,3.343,.067,4.187,.142,.212,t,M.PLANK)
 for(let u of [-3.317,-.969,.519]){
  lathe(q,s*u,.052,.78,2.562,.077,t,l,true)
  q.box(s*u,.894,.05,.157,.231,.151,t,M.PLANK)
 }
 stoop(q.sub(-.168*s,.099),l,s)
 casement(p.sub(0,-2.002),l,.014*s,2.082,1.614,1.488,2,t)
 cottageDoor(q.sub(-.172*s,-2.045,0,.803),l,t,s>0?denim:0x736252,s>0?'817':'815')
 if(s>0){
  const r=q.sub(-2.128,.135)
  for(let x of [-1.147,-.494,.027,.542,1.143]){
   r.box(x,1.098,0,.111,.596,.119,t,M.PLANK)
   if(l===2){
    r.box(x,.938,.063,.17,.189,.051,t,M.PLANK)
    r.box(x,1.297,.064,.159,.112,.038,t,M.PLANK)
   }
  }
  for(let y of [.855,1.416])r.box(0,y,.021,2.378,.107,.159,t,M.PLANK)
  if(l){
   for(let u of [-.541,.012,.534]){
    p.box(u,1.112,-1.097,.467,.412,.486,tint(c,.481),M.FABRIC)
    p.box(u,1.345,-1.079,.498,.102,.495,0xbd9e7d,M.FABRIC)
    p.box(u,1.54,-1.286,.474,.384,.118,0x846f5e,M.FABRIC)
   }
  }
 }else{
  p.box(0,1.171,.147,2.417,.761,.156,linen,M.CLAP)
  p.box(0,1.585,.136,2.484,.082,.232,cocoa,M.PLANK)
  if(l===2)pots(q,2.593,-.153,R,l,.993,0xd7ab74,.809)
 }
 const side=q.sub(-3.459*s,-1.074,s*h)
 if(s>0){
  spindles(side,0,.016,.786,2.057,.743,t,l,false)
  for(let u=-.861;u<1;u+=.152)side.box(u,.439,.021,.068,.56,.061,t,M.PLANK)
 }else{
  side.box(0,1.2,.093,2.1,.791,.141,linen,M.CLAP)
  side.box(0,1.622,.076,2.162,.086,.215,t,M.PLANK)
 }
}
function cottageGarden(q,l,s,R){
 paving(q.sub(0,2.31),l,s>0)
 if(s<0){
  cart(q.sub(-3.05,1.153,0),l,0x405944,.949)
  cart(q.sub(-2.432,1.095,-.143),l,0x466378,1.004)
  pickets(q.sub(-3.577,2.353,h),l,4.291,.751,0xb7a78c,1.4)
  q.box(-1.788,.189,2.008,1.623,.162,1.315,ash,M.STONE)
  q.flat(-1.791,.272,2.01,1.452,1.189,loam,M.SOIL)
  bush(q,-1.872,.256,2.021,.86,1.056,0x566133,R,l)
  wisteria(q,l)
 }else{
  q.flat(2.212,.154,2.447,2.834,3.867,0x78874d,M.GRASS)
  q.box(-2.106,.202,.734,2.399,.171,.987,0xad8056,M.BRICK)
  border(q.sub(-2.108,.753),l,2.422,.99,.654,0x475936,0,8176,true)
  gardenTree(q,1.974,2.343,2.228,1.022,0xd3b630,854,l)
  bush(q,3.056,.142,1.351,.51,1.337,0x9b552c,R,l)
  if(l===2)for(let i=0;i<14;i++)tuft(q,R.b(2.383,3.381),.137,R.b(1.772,3.803),.263,.226,R.pick([0x86923f,0x536533]),R)
 }
}
function marguerites(b,r,l,nav){
 const blue=r[0]===twin817,s=blue?1:-1
 const q=blue?new Frame(b,438.826,466.355,h+.014):new Frame(b,438.786,458.499,h+.001)
 const R=rng(r[0]),c=blue?slate:0xe8ddca,t=blue?paint:cocoa
 if(nav){
  nav.rect(q,-.179*s,.767,1.817,1.244,.055)
  if(blue)nav.post(q,1.974,2.343,.109)
  else{
   nav.rect(q,-1.788,2.008,1.623,1.315,.042)
   nav.rect(q,-3.577,2.353,.09,4.291,.039)
   nav.rect(q,-2.827,1.136,1.227,.785,.057)
  }
  return
 }
 skin(q,0,-5.293,6.968,10.687,.111,.773,blue?0x777369:0x9b8a74,M.CLAP)
 skin(q,0,-6.153,6.877,8.215,.738,3.64,c,M.CLAP)
 skin(q,s*1.983,-1.634,2.898,1.682,.76,3.651,c,M.CLAP)
 hipped(q.sub(0,-5.667),7.458,12.003,3.611,5.952,blue?0x85877f:0x6e604d,t,l,.264)
 const bay=q.sub(1.94*s,.082)
 angledBay(q,l,s,c,t)
 profile(bay,[[-1.671,3.609],[0,4.747],[1.654,3.609]],2.202,blue?0x80847b:0x615340,blue?0x667a89:c,t,l,M.SHAKE,M.ROOF,.247)
 bay.box(0,3.55,.134,3.425,.147,.214,t,M.PLANK)
 vent(bay.sub(0,.056,0,3.994),l,.463,t)
 twinPorch(q,l,s,c,t,R)
 for(let side of pair){
  const p=q.sub(3.437*side,-6.115,-side*h)
  for(let u of [side*1.911,-side*1.418])casement(p,l,u,2.192,1.054,1.421,1,t)
  downspout(p,side*3.584,.035,3.583,t,l,.243)
  if(l)course(p,0,.008,7.886,.77,3.487,c,l,.203)
 }
 const rear=blue?15.948:11.568
 skin(q,.044,-(rear+10.19)*.5,blue?4.184:5.734,rear-10.19,.12,blue?2.792:2.86,c,M.CLAP)
 q.beam([.044,3.602,-10.18],[.044,2.805,-rear-.169],.184,blue?4.643:6.102,blue?0x89887a:0x796c56,M.ROOF)
 const back=q.sub(.044,-rear,pi)
 transomDoor(back,0,.221,cocoa,t,l)
 casement(back,l,1.415,1.596,.918,1.141,1,t)
 sconce(back,-.82,1.902,.059,l)
 cottageGarden(q,l,s,R)
}
export const kiplingHouses={[twin815]:marguerites,[twin817]:marguerites,55843:square825}


// 823–825. The eaves above the paired sashes turn the corner through
// 45 degrees, unlike the canted bays of both Caulkins cottages.
const rusticated=0xb8ada0,sand=0xffdaa0,night=0x374050,field=0x847564,coal=0x262528
function mosherPair(p,l,w,gable=true){
 skin(p,0,-.941,w,1.882,.108,5.212,rusticated,M.CLAP)
 p.box(0,1.762,.053,w+.099,.119,.162,linen,M.PLANK)
 p.box(0,1.696,.036,w+.033,.045,.103,tint(linen,.82),M.PLANK)
 p.box(0,4.985,.039,w+.127,.129,.144,night,M.PLANK)
 if(l){
  course(p,0,.008,w,.203,1.662,rusticated,l,.173)
  course(p,0,.009,w,1.881,4.931,rusticated,l,.197)
  for(let s of pair)p.box(s*(w/2-.058),2.66,.015,.117,5.075,.084,tint(rusticated,1.066),M.PLANK)
 }
 casement(p,l,0,3.336,1.877,2.036,2,linen,true)
 sash(p,.001,.969,.028,.684,.791,1,linen,l,1,0x5e686c)
 if(l){
  p.box(0,4.569,.118,2.226,.126,.246,night,M.PLANK)
  p.box(0,4.467,.091,2.124,.092,.212,tint(night,.788),M.PLANK)
  for(let j of [-1,0,1]){
   let x=.976*j
   p.box(x,4.337,.149,.116,.279,.133,night,M.PLANK)
   p.box(x,4.43,.19,.123,.108,.148,night,M.PLANK)
   p.box(x,2.231,.127,.164,.123,.2,linen,M.PLANK)
  }
  for(let j=-2;j<3;j++)p.box(j*.118,.971,.141,.023,.73,.028,coal,M.METAL)
 }
 if(!gable)return
 let half=w/2+.322
 profile(p,[[-half,5.156],[0,6.567],[half,5.156]],3.112,field,sand,night,l,M.SHAKE,M.ROOF,.292)
 for(let d of pair){
  p.box(d*(half-.373),5.145,.248,.91,.139,.358,night,M.PLANK)
  p.box(d*(half-.374),5.036,.186,.678,.084,.281,tint(night,.777),M.PLANK)
  if(l){
   p.box(d*(half-.251),4.931,.067,.143,.23,.163,night,M.PLANK)
   p.box(d*(half-.646),5.079,.169,.244,.081,.224,tint(night,1.27),M.PLANK)
  }
 }
 if(l===2)scallops(p,l,0,5.23,.003,2.211,.382,sand,.128,.093)
 p.box(0,5.617,.046,.938,.714,.116,linen,M.PLANK)
 p.front(0,5.617,.117,.761,.523,0x9ca6a7,M.WINDOW,[0,0,1,1])
}
function mosherChisel(p,l,x,h){
 if(l===2){
  let q=p.sub(x,.029,0,h)
  for(let s of pair){
   q.beam([.045*s,-.311,0],[.347*s,-.034,0],.068,.082,linen,M.PLANK)
   q.box(.198*s,-.062,0,.38,.124,.143,linen,M.PLANK)
   q.pole(.311*s,0,-.2,.142,.028,linen,M.PLANK,.059,7)
   q.ball(.314*s,-.215,0,.038,linen,M.PLANK,.061,.046,6)
  }
 }
}
function timberHood(q,l,R){
 const p=q.sub(.642,2.669)
 for(let s of pair){
  p.box(1.087*s,1.358,0,.094,2.468,.129,linen,M.PLANK)
  p.box(1.08*s,1.344,-.997,.119,2.396,.101,linen,M.PLANK)
  p.box(1.078*s,2.394,-.434,.124,.149,1.346,linen,M.PLANK)
  p.box(0,2.514,-.414+s*.546,3.142,.191,.143,night,M.PLANK)
  p.beam([s*1.076,1.945,0],[s*.834,2.456,0],.105,.111,linen,M.PLANK)
 }
 for(let x=-1.27;x<1.47;x+=.32)p.box(x,2.673,-.416,.069,.155,1.677,night,M.PLANK)
 p.box(1.044,1.852,.104,.531,.221,.072,linen,M.PLANK)
 sign(p,1.044,1.86,.153,.387,.136,'825',coal,'Fraunces',736,12)
 if(!l)return
 for(let i=0;i<4;i++)p.box(0,2.785,.079-i*.311,2.794,.054,.083,tint(night,1.333),M.PLANK)
 const v=[[-1.11,.147,-.23],[-1.053,.783,.035],[-.967,1.623,-.233],[-1.031,2.066,.141],[-1.197,2.495,.206],[-.894,2.911,.267],[-.301,2.648,.288],[.569,2.761,.393],[.717,2.928,-.177],[1.196,2.808,-.183]]
 for(let j=1;j<v.length;j++)p.pipe(v[j-1],v[j],.032-j*.002,bark,M.BARK,.029-j*.002,5)
 for(let i=0;i<16;i++){
  let [x,y,z]=v[5+Math.floor(R()*(v.length-5))],k=R.b(.193,.549)
  let h=R.b(-.128,.33),X=x+R.b(-.26,.391),Z=z+R.b(-.491,.163)
  p.pipe([x,y,z],[X,y+h,Z],.008,loam,M.BARK,.004,4)
  p.b.spray(p.p(X,y+h,Z),p.a+R.b(-.734,.478),R.b(-.399,.191),k,k*1.276,R.b(-1,1),
   R.pick([0x9a9d43,0x98ad5b,0xac992f,0x6f782e]),M.SHRUB,unit(-p.v,.319,p.u),1,i%2)
 }
}
function ironSpear(q,l,w,t=.816){
 q.box(0,.183,.166,w,.182,.317,0xb0a18b,M.CONCRETE)
 q.box(0,.31,-.044,w,.051,.042,coal,M.METAL)
 q.box(0,t+.105,-.044,w,.051,.052,coal,M.METAL)
 for(let s of pair){
  q.box(w*.5*s,.68,0,.122,1.128,.124,0xaeaa9e,M.PLANK)
  q.box(w*.5*s,1.247,0,.177,.071,.177,0xb2aea1,M.PLANK)
  if(l)q.pole(w*.5*s,0,1.281,.065,.125,night,M.METAL,.029,4)
 }
 let n=Math.round(w/.145)
 for(let i=1;i<n;i++){
  const x=w*(i/n-.5)
  q.box(x,t*.5+.263,-.045,.019,t,.023,coal,M.METAL)
  if(l===2){
   q.pole(x,-.044,t+.199,.042,.022,coal,M.METAL,.039,4)
   q.pole(x,-.044,t+.241,.094,.039,coal,M.METAL,.005,4)
  }
 }
}
function southPorch(p,l){
 p.box(0,.937,-.914,3.423,1.78,1.939,rusticated,M.CLAP)
 p.box(0,1.812,-.919,3.376,.142,2.022,night,M.PLANK)
 p.box(0,4.647,-.993,3.49,.155,2.378,linen,M.CLAP)
 p.box(0,4.763,.094,3.494,.17,.166,night,M.PLANK)
 p.box(0,4.909,.071,3.422,.1,.232,tint(night,.844),M.PLANK)
 for(let x of [-1.632,-.099,1.575]){
  lathe(p,x,.021,1.862,2.744,.088,linen,l,true)
  mosherChisel(p,l,x,4.58)
 }
 spindles(p,.728,0,1.875,1.64,.783,linen,l,true)
 transomDoor(p.sub(-.819,-1.857),0,1.885,cocoa,linen,l,0)
 sash(p,.813,3.177,-1.872,.979,2.047,1,paint,l,1,0x68757d)
 if(l){
  p.front(-.831,3.56,-1.699,.764,.549,0x745347,M.WINDOW,[0,0,1,1])
  for(let i=0;i<4;i++)p.box(-.823,2.317+i*.321,-1.704,.723,.191,.034,i%2?0x704837:0x825739,M.PLANK)
  p.ball(-.44,2.846,-1.669,.052,0xa69869,M.CHROME)
  sconce(p,-.112,3.682,-1.759,l)
 }
 // Ten risers and a bottom landing, with the handrail running
 // between the porch and the two lower newels.
 const q=p.sub(-.866,.093)
 for(let j=0;j<10;j++){
  const y=1.887-j*.174
  q.box(0,y*.5,.271*j+.143,1.294,y,.278,0x555d65,M.PLANK)
  q.box(0,y-.029,.271*j+.164,1.337,.062,.323,night,M.PLANK)
 }
 for(let s of pair){
  q.box(s*.716,.673,2.578,.121,1.121,.126,linen,M.PLANK)
  q.box(s*.712,1.264,2.579,.152,.064,.167,linen,M.PLANK)
  q.beam([s*.711,2.768,-.05],[s*.711,1.188,2.647],.098,.129,linen,M.PLANK)
  q.beam([s*.711,1.659,0],[s*.711,.15,2.526],.178,.092,linen,M.PLANK)
  if(l){
   q.box(.718*s,1.571,1.181,.084,1.195,.074,linen,M.PLANK)
   q.pole(.715*s,2.579,1.28,.082,.067,linen,M.PLANK,.046,7)
  }
 }
}
export const kipCars=[[437.683,483.387,pi+.002,2,0xadaca9,.145]]
export function parkKip(nav,car){
 const [x,z,a,k]=car,[L,W]=specs[k]
 nav.rect(new Frame(null,x,z,a),0,0,L-.119,W-.065,.077)
}
function square825(b,r,l,nav){
 const q=new Frame(b,437.98,476.63,h+.007)
 const R=rng(8255),p=q.sub(1.504,-1.556)
 const t=5.117
 const driveway=new Frame(b,434.334,483.298,h+.0068)
 if(nav){
  nav.rect(p,-.872,1.421,1.432,2.788,.07)
  for(let s of pair)nav.rect(q,.642+s*1.084,2.167,.124,1.132,.061)
  nav.rect(q,-3.144,2.516,5.508,.134,.084)
  nav.rect(q,3.561,2.516,3.714,.134,.084)
  parkKip(nav,kipCars[0])
  return
 }
 // Tall basement and a long later extension, with the break in pitch
 // where the original 1898 roof ends.
 skin(q,.221,-10.687,8.734,14.609,.035,5.113,rusticated,M.CLAP)
 skin(q,.263,-16.318,8.563,6.694,.076,4.129,rusticated,M.CLAP)
 skin(q,-.519,-21.019,6.832,4.477,.078,4.123,rusticated,M.CLAP)
 skin(q,-4.149,-10.677,.844,6.173,.1,5.084,rusticated,M.CLAP)
 hipped(q.sub(.217,-9.576),9.44,15.318,t,7.762,field,night,l,.491)
 hipped(q.sub(-.414,-17.268),7.338,12.611,4.242,6.219,0x817561,night,l,.34)
 q.beam([3.337,5.052,-13.157],[3.337,4.168,-20.066],.192,2.888,field,M.ROOF)
 const left=q.sub(-2.08,-.875),right=q.sub(4.031,-3.186,-pi*.246)
 skin(left,0,-1.695,3.998,3.373,.128,5.144,rusticated,M.CLAP)
 mosherPair(left,l,3.98)
 mosherPair(right,l,3.208)
 skin(q,2.567,-3.772,3.365,1.07,.083,5.12,rusticated,M.CLAP)
 southPorch(p,l)
 for(let s of pair){
  const f=q.sub(.222+s*4.366,-10.68,-s*h)
  f.box(0,1.769,.033,14.429,.121,.146,linen,M.PLANK)
  if(s>0){
   for(let x of [3.871,.532,-3.539,-5.747]){
    casement(f,l,x,3.298,x===3.871?1.65:.927,1.793,x===3.871?2:1,linen)
    sash(f,x,1.037,.031,.636,.621,1,linen,l,1,0x514e44)
   }
   downspout(f,5.637,.043,t-.022,0x555354,l)
  }else{
   const w=q.sub(-4.571,-10.677,h)
   for(let x of [-1.748,1.856])casement(w,l,x,3.313,1.321,1.835,1,linen,true)
   downspout(w,-2.906,.037,t,night,l)
  }
 }
 const rear=q.sub(-.519,-23.258,pi)
 transomDoor(rear,0,.346,night,linen,l)
 for(let x of [-1.973,1.813])sash(rear,x,2.192,.037,1.435,1.673,2,linen,l)
 driveway.flat(0,.145,-14.893,3.086,29.846,0xafaa98,M.CONCRETE)
 for(let s of pair)driveway.box(1.547*s,.161,-14.855,.062,.069,29.708,0x998b7c,M.CONCRETE)
 if(l)for(let i=1;i<12;i++)driveway.box(0,.146,-2.683*i,3.026,.009,.029,0x776f5f)
 const path=q.sub(.642,.034)
 pave(path,1.353,3.559,.147,0xc6b19b,M.CONCRETE,2)
 ironSpear(q.sub(-3.145,2.719),l,5.507)
 ironSpear(q.sub(3.564,2.719),l,3.719)
 // Rusted gate wings are open toward the arbor.
 for(let s of pair){
  const g=q.sub(.645+1.022*s,2.369,s*h)
  g.box(0,.241,0,.683,.057,.051,coal,M.METAL)
  g.box(0,1.042,0,.693,.051,.052,coal,M.METAL)
  if(l)for(let i=0;i<6;i++)g.box(i*.131-.341,.689,0,.026,.962,.022,coal,M.METAL)
 }
 for(let s of pair){
  const start=.644+s*.919,n=s<0?5:3
  let v=s<0?-3.12:3.526
  q.flat(v,.136,.821,s<0?5.74:3.893,3.722,loam,M.SOIL)
  for(let i=0;i<n;i++){
   let u=start+s*(.483+i*1.042)
   bush(q,u,.143,1.087,.6,R.b(.701,1.493),R.pick([0x697743,0x8a8749,0x657343]),R,l,0xe7d1ac)
   bush(q,u,.132,2.643,.426,R.b(.386,.781),R.pick([0x687434,0x566133,0x5d662f]),R,l,0x9c76ba)
   if(l===2)for(let j=0;j<6;j++)tuft(q,u+R.b(-.467,.466),.134,R.b(1.531,2.422),.351,.413,R.pick([0x899055,0x777b51]),R)
  }
 }
 bush(q,3.149,.115,-.776,.433,1.746,0x415436,R,l)
 gardenTree(q,3.785,-.52,2.58,.863,0x86862e,8253,l)
 timberHood(q,l,R)
}

