// The glass café turns into the long recessed patio. Above the first
// storey the pale rainscreen is continuous across the sheltered walk.
import {M,pi,rng} from './palette.js'
import {entry,glazing,glass,tablet,counter} from './display.js'
import {sign} from './atlas.js'
import {solids} from './calAshPlan.js'
import {chair} from './calAshPatios.js'
import {span} from './willowApproachCraft.js'
import {sash,aluminum,shutter,service,units} from './calAshMasonry.js'
import {panels,planter} from './calYaleDesk.js'
import {casement,homeFront,level,podium,low,cream,white,grey,cedar,concrete,dark,glassTint,ochre} from './calYalePlace.js'

const east=-217.36,west=-226.637,z=104.581,Z=132.059
const reveal=0x82736d,steel=0x939391,marble=0xcac1b0,drift=0xc6c5bf,reed=0x885e39,black=0x2f3434
const shopZ=131.694,back=120.208,display=-226.503,shopX=-217.697
const P=f=>f.sub(shopX,shopZ,-pi/2)
function cladding(q,l,w,a,b){
 q.front(w/2,(a+b)/2,0,w,b-a,0xe7e4de,M.STUCCO)
 q.box(w/2,b-.083,-.056,w+.083,.183,.192,0xaca59e,M.METAL,31)
 if(!l)return
 // Staggered joints leave two narrow panels beside each projecting
 // casing. A thin grey return faces the camera at oblique angles.
 const cuts=[a,a+1.487,a+3.519,a+4.587,a+6.618,b]
 for(let j=0;j+1<cuts.length;j++){
  const h=cuts[j+1]-cuts[j]
  const n=Math.ceil(w/1.221),p=w/n
  for(let k=0;k<n;k++){
   const x=p*(k+.289+.394*(j%2))
   q.front(x,(cuts[j]+cuts[j+1])*.5,.008,.014,h,0x928f87,M.MATTE)
  }
  if(j)q.front(w/2,cuts[j],.009,w,.014,0x96938b,M.MATTE)
 }
}
function whiteWing(f,l){
 const q=f.sub(east,Z,-pi/2),w=Z-z,h=12.527
 cladding(q,l,w,podium,h)
 const groups=[
  [1.679,1.287,1.337],[5.583,2.657,2.467],[8.185,1.179,1.477],
  [11.479,1.685,1.711],[15.021,2.586,2.293],[17.691,1.147,1.522],
  [20.743,2.584,2.347],[23.827,1.214,1.338],[26.154,1.659,1.722]]
 for(let [i,[u,W,H]]of groups.entries())for(let j=0;j<2;j++){
  const alt=i===6&&j===1||i===8&&j===1
  const a=u+(j===0?0:i%3===0?.311:i===7?-.762:i===2?.557:0)
  casement(q,l,a,podium+(j+1)*level-H-.081,alt?1.729:W,H,i*317+j+22,2)
 }
 q.box(17.387,2.167,-.052,8.738,4.331,.117,cream,M.STUCCO,15)
 q.box(12.317,2.143,-.047,1.461,4.309,.121,0xb3a69a,M.CONCRETE,15)
 for(let [x,b,W,H]of [[13.916,2.851,.858,.598],[16.541,1.387,1.458,1.412],[20.291,1.353,2.431,2.554]])casement(q,l,x,b,W,H,Math.floor(x*997),2)
 q.box(17.401,.237,-.014,8.767,.206,.155,0xcccac1,M.CONCRETE,29)
 const side=f.sub(west,Z)
 cladding(side,l,east-west,podium,h)
 for(let i=0;i<2;i++)for(let x of [2.617,6.294])casement(side,l,x,podium+.908+level*i,1.334,1.601,Math.round(x*711)+i,2)
 const n=f.sub(east,z,pi)
 cladding(n,l,east-west,podium,h)
 for(let i=0;i<2;i++)casement(n,l,3.617,podium+.719+i*level,2.198,1.977,117+i,2)
 const end=f.sub(west,126.879,pi/2)
 cladding(end,l,5.198,podium,h)
 for(let i=0;i<2;i++)casement(end,l,2.873,podium+.771+i*level,1.826,1.966,719+i,2)
 f.flat((west+east)/2,h-.092,(z+Z)/2,east-west,Z-z,0xcac3b7,M.ROOF)
 f.box((east+west)/2,podium-.086,(z+Z)/2,east-west,.174,Z-z,0x845d43,M.PLANK,47)
}
function bar(f,l){
 const q=P(f),w=shopZ-back
 // The suspended face is visible over both the corner pane and single door.
 const window=(a,b,n,v=q)=>{
  if(l)glazing(v,(a+b)/2,b-a,.259,4.101,n,steel,l,0,2.727,.05,.377)
  else v.front((a+b)/2,2.169,-.02,b-a,3.907,glassTint,M.WINDOW)
  v.box((a+b)/2,.173,0,b-a,.173,.211,concrete,M.STONE,31)
 }
 window(0,1.377,1)
 entry(q,2.02,0,1.234,4.103,steel,l,'',false,2.733,.158,true)
 window(2.682,8.315,4)
 q.front(9.927,2.136,-.002,3.278,4.088,0x5b4238,M.PLANK)
 q.box(10.218,2.913,.024,2.954,.092,.101,steel,M.METAL,31)
 if(l){
  q.front(3.785,1.939,.063,.564,.794,cream,M.MATTE)
  sign(q,3.786,2.183,.066,.411,.115,'CAFÉ',sash,'Serif',645,5)
  for(let i=0;i<8;i++)q.front(3.775,2.026-i*.055,.069,.407-(i%3)*.043,.019,black,M.MATTE)
 }
 const a=q.sub(0,0,pi/2),d=shopX-display
 window(-d,0,6,a)
 const s=f.sub(display,shopZ,pi/2)
 window(-4.773,-2.826,1,s)
 entry(s,-2.087,0,1.424,4.098,steel,l,'',false,2.734,.174,true)
 window(-1.362,0,1,s)
 const name="FAMBRINI’S CAFE"
 sign(q,2.016,3.922,.356,3.774,.604,name,0x29221e,'Narrow',703,1,false,true)
 sign(q,2.028,3.953,.383,3.764,.611,name,cream,'Narrow',695,1,false,true)
 if(!l)return
 f.box((display+shopX)/2,.096,(back+shopZ)/2,d,.145,w,0xb1a58e,M.TERRAZZO,31)
 f.box((display+shopX)/2,2.122,back,d,4.239,.131,cedar,M.PLANK,15)
 f.box(display,2.123,123.544,.117,4.228,6.751,0xe4d8bd,M.STUCCO,15)
 const rear=q.sub(6.089,-6.709)
 counter(rear,5.869,1.23,1.027,reed,marble)
 for(let i=0;i<8;i++)rear.box(-2.419+i*.661,.724,.53,.042,.804,.053,0xb89566,M.PLANK,31)
 tablet(rear,2.212,.036,1.236,l)
 rear.box(-1.387,1.326,.114,2.815,.119,.693,steel,M.METAL,63)
 rear.box(-1.391,1.792,.131,2.833,.077,.709,steel,M.METAL,63)
 glass(rear,-1.388,2.733,1.364,1.769,.477,.376)
 for(let j=0;j<6;j++){
  const x=-2.514+j*.436
  rear.pole(x,.135,1.381,.036,.154,cream,M.GLAZE,.168,8,'end')
  rear.pole(x,.134,1.415,.089,.121,[0xa96635,0x99432c,0xbc8432][j%3],M.MATTE,.103,7,'end')
 }
 for(let j=0;j<3;j++){
  const x=-2.038+j*2.036
  rear.box(x,2.827,-2.063,1.763,1.191,.071,0x292e28,M.MATTE,63)
  sign(rear,x,3.241,-2.019,1.225,.114,['COFFEE','BRUNCH','SANDWICHES'][j],cream,'Narrow',661,3)
  if(l===2)for(let i=0;i<8;i++)rear.front(x-.064,3.056-i*.094,-2.018,1.29-i%4*.131,.019,marble,M.MATTE)
  rear.pole(x,.161,2.814,1.319,.012,dark,M.METAL,.013,5,false)
  rear.pole(x,.161,2.588,.327,.213,cream,M.MATTE,.072,9,false)
  rear.pole(x,.161,2.572,.022,.169,0xffd59c,M.GLOW,.179,8,'start')
 }
 for(let j=0;j<4;j++){
  const v=q.sub(.798+2.274*j,-1.838)
  v.pole(0,0,.18,.728,.048,inkBlack,M.METAL,.046,6,false)
  v.pole(0,0,.846,.067,.439,0xe9d5b5,M.STONE,.442,12,'end')
  for(let s of [-1,1])chair(v.sub(0,.697*s,s===1?pi:0,.171),l,dark,'rail')
 }
 panels(q,l,5.499,-4.142,2.196,5,3.993)
}
const inkBlack=0x252924
function lowerWing(f,l){
 const a=-259.917,b=west,u=(a+b)/2,w=b-a
 const front=f.sub(u,126.899),back=f.sub(u,105.981,pi),left=f.sub(a,116.448,pi/2)
 homeFront(front,l,w,9,low,{count:2,rails:[3,6],seed:311})
 homeFront(back,l,w,9,low,{count:2,rails:[2,6],seed:511})
 homeFront(left,l,20.997,6,low,{count:2,rails:[1,4],seed:711})
 front.box(0,2.141,-.146,w,4.327,.299,concrete,M.CONCRETE,15)
 for(let i=0;i<7;i++){
  const v=front.sub((i-3)*4.383,0)
  v.box(0,2.199,.119,3.964,4.268,.215,i===0?cedar:0x885138,M.PLANK,15)
  if(i===0||i===5){
   service(v,l,.526,.253,0x5c493a)
   shutter(v,l,-.706,2.491,.259,.862,.659,aluminum)
  }else{
   v.box(0,2.772,.209,3.172,2.201,.172,grey,M.METAL,31)
   v.front(0,2.785,.302,3.018,2.042,glassTint,M.BLINDS)
   for(let x of [-.673,.673])v.box(x,2.795,.33,.064,2.126,.075,steel,M.METAL,13)
  }
 }
 f.flat(u,low-.051,116.444,w,20.979,0xbfbbb1,M.ROOF)
 f.box(u,4.122,108.173,w,.326,4.426,concrete,M.CONCRETE,63)
 f.box(u,2.054,110.319,w,4.179,.113,0x905338,M.PLANK,15)
 f.box(a,2.06,116.512,.151,4.248,20.934,cedar,M.PLANK,15)
 for(let s of [1.789,7.914])service(left,l,s,.129,0x463b37)
 shutter(left,l,4.916,2.558,.147,2.779,1.818,grey)
 const door=left.sub(-7.89,0)
 door.box(0,2.071,.261,4.217,4.173,.538,aluminum,M.METAL,31)
 door.front(0,2.188,.547,3.93,3.903,0x788480,M.WINDOW)
 entry(door,0,.623,2.373,4.031,aluminum,l,'2500',true,2.756,.159,true)
 sign(door,0,3.688,.723,2.657,.217,'VISTA CENTER',cream,'Sans',640,5)
 for(let i=0;i<5;i++){
  const x=-258.612+6.826*i
  const v=f.sub(x,106.317,pi)
  v.box(0,2.131,0,.442,4.284,.419,concrete,M.CONCRETE,15)
  paneCounter(v.sub(-2.663,-3.853),l)
 }
 units(f,l,low-.083,[[-250.258,111.926,1.516,2.909,.511],[-240.021,111.631,1.67,3.223,.543],
  [-230.033,111.392,1.722,3.19,.534],[-250.201,121.247,1.573,3.07,.528],
  [-240.103,121.279,1.637,3.111,.541],[-229.997,121.293,1.59,3.229,.577]])
}
function paneCounter(q,l){
 q.box(0,2.016,0,4.461,3.866,.201,aluminum,M.METAL,31)
 q.front(0,2.046,.106,4.296,3.667,glassTint,M.WINDOW)
 for(let u of [-.612,.612])q.box(u,2.044,.133,.069,3.757,.096,steel,M.METAL,15)
 q.box(0,2.921,.148,4.324,.096,.106,aluminum,M.METAL,31)
 if(l)for(let x of [-.213,.213])q.box(x,1.442,.194,.036,.466,.068,aluminum,M.METAL,31)
}
export function cafe(f,l,g){
 if(g)return solids(g,f,[[-259.962,west,105.964,127.207],
  [west,east,109.154,back],[display,shopX,back,shopZ],[-260.662,-259.916,106.441,110.651]])
 whiteWing(f,l)
 bar(f,l)
 lowerWing(f,l)
}
