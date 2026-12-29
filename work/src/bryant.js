// A small group within Professorville's National Register district. Street
// elevations inferred from PAST's exterior record and the public restoration
// photographs. Interiors and private details are deliberately left out.
import {Frame,edge,segment,unit} from './mesh.js'
import {M,pi,TAU,cos,sin,hypot,atan2,abs,max,min,clamp,floor,round,rng,mix,tint,blend,cream,coal,gold,rail,brick} from './palette.js'
import {greens,blooms,bush,tuft,pots,bed,fence,gardenTree} from './garden.js'
import {sash,spindles,lathe,stairs,pediment,skirt,profile} from './carpentry.js'
const parchment=0xf4efe3,clap=0xeed898,cedar=0x946342,lichen=0x827856
const blue=0x8799a6,brass=0xcb903e,white=0xeee9d9,umber=0x524133,plum=0x4b3131
export const historic={50677:turret,50636:smith,50678:murray,67629:palmHouse,50561:cypressHouse,50679:cornerHouse,50605:porticoHouse}
function vintageDoor(f,x,z,y,t,c,l,hood=false){
 let q=f.sub(x,z,0,y),w=1.08
 q.box(0,1.27,.08,1.365,2.573,.207,t,M.PLANK)
 q.box(0,1.17,.177,w,2.348,.103,c,M.PLANK)
 q.box(0,.066,.142,1.469,.127,.367,0xbdb19d,M.STONE)
 if(!l)return
 q.front(0,1.64,.232,.781,1.137,tint(c,1.333),M.PLANK)
 q.front(0,1.64,.237,.718,1.04,0x998e79,M.WINDOW,[0,0,1,1])
 for(let d of [-1,1]){
  q.box(d*.611,1.263,.183,.057,2.411,.049,t,M.PLANK)
  q.box(d*.213,.588,.231,.359,.746,.047,tint(c,1.21),M.PLANK)
  q.front(d*.213,.588,.258,.31,.691,c,M.PLANK)
  q.front(d*.123,1.633,.242,.021,1.082,c)
 }
 if(hood){
  q.arch(0,2.137,.126,1.262,1.142,t,M.PLANK,18)
  q.disk(0,2.587,.153,.522,.521,0x353633,M.GLASS,18)
  q.ring(0,2.561,.187,.527,.52,.093,t,M.PLANK,18)
  for(let j=-3;j<=3;j++)q.beam([0,2.556,.181],[.521*sin(j*.445),2.569+.512*cos(j*.445),.181],.024,.027,t,M.PLANK)
  q.box(0,2.44,.192,1.316,.19,.111,t,M.PLANK)
 }
 if(l===2){
  q.box(.452,1.046,.249,.093,.242,.041,brass,M.METAL)
  q.ball(.452,1.059,.301,.057,brass,M.CHROME)
  q.front(0,1.679,.241,.718,.029,c)
  q.box(0,.912,.256,.261,.074,.027,brass,M.METAL)
 }
}
function hoodLamp(q,x,z,y,l){
 if(!l)return
 q.pole(x,z,y-.46,.48,.019,coal,M.METAL)
 q.pole(x,z,y-.775,.314,.146,0xffdca7,M.GLOW,.159,6)
 q.pole(x,z,y-.581,.143,.209,coal,M.METAL,.036,6)
 q.pole(x,z,y-.841,.105,.05,coal,M.METAL,.181,6)
 for(let i=0;i<6;i++)q.pole(x+.145*sin(i*pi/3),z+.145*cos(i*pi/3),y-.762,.252,.017,coal,M.METAL,.017,5)
}
function turret(b,rec,l,nav){
 const q=new Frame(b,190.347,763.987,1.56734),r=rng(3517),t=parchment
 const entrance=-.753,top=1.564
 if(nav){
  nav.rect(q,entrance,1.257,2.517,2.445)
  nav.rect(q,-5.942,4.992,.573,8.791)
  nav.rect(q,3.01,10.495,5.211,.508)
  nav.post(q,-2.334,10.495,.441)
  nav.post(q,-4.124,2.985,.085)
  nav.post(q,4.414,3.239,.081)
  return
 }
 // LiDAR planes +.72 u +12.30 and -.71 u +9.33 meet about two metres
 // left of centre. A hipped return frames the short windowed dormer.
 const main=q.sub(-1.987,-9.916)
 q.box(-.854,4.707,-10.891,7.932,6.662,16.829,clap,M.CLAP)
 q.box(.088,4.118,-10.841,9.559,5.609,16.257,clap,M.CLAP)
 q.box(3.274,4.098,-9.707,4.428,5.21,13.997,clap,M.SHAKE)
 q.box(0,.777,-9.673,10.776,1.527,17.366,lichen,M.SHAKE)
 q.box(.935,4.229,-8.493,9.911,6.421,10.138,clap,M.CLAP)
 q.box(-1.287,7.817,-10.263,7.345,.512,16.969,clap,M.SHAKE)
 q.box(-1.302,7.989,-10.063,7.332,.204,16.927,t,M.PLANK)
 q.box(-1.302,8.146,-10.063,7.623,.128,17.142,t,M.PLANK)
 const ridge0=main.p(0,10.846,6.62),ridge1=main.p(0,10.846,-8.22)
 for(let d of [-1,1]){
  let A=main.p(d*3.944,8.196,8.618),B=main.p(d*3.944,8.196,-8.826)
  let n=unit(.673*d*main.u,1,.673*d*main.v)
  b.tri(A,B,ridge1,cedar,M.ROOF,n,[0,0,6.921,0,6.699,1.94])
  b.tri(A,ridge1,ridge0,cedar,M.ROOF,n,[0,0,6.699,1.94,.804,1.94])
  main.beam([d*3.938,8.108,-8.832],[d*3.938,8.108,8.627],.192,.23,t,M.PLANK)
  for(let [p,z] of [[ridge0,8.618],[ridge1,-8.826]]){
   if(d>0)continue
   b.tri(main.p(-3.944,8.196,z),main.p(3.944,8.196,z),p,cedar,M.ROOF,unit(-main.v*Math.sign(z),.722,main.u*Math.sign(z)),[0,0,3.339,0,1.661,1.397])
  }
  const v=q.sub(d<0?-4.836:5.929,-10.374,-pi/2*d)
  for(let j=0;j<5;j++)for(let k=0;k<2;k++){
   let x=2.668*(j-2)
   if(k===1&&d>0&&j<1)continue
   sash(v,x,2.912+k*3.089,.017,1.282,1.634,1,t,l,1,blue)
  }
 }
 for(let [x,h,z] of [[-4.836,7.841,-10.352],[5.921,7.192,-10.352]]){
  let f=q.sub(x,z,x>0?-pi/2:pi/2)
  f.box(0,h/2,-.725,13.214,h,1.421,clap,M.CLAP)
  f.box(0,h-.083,.052,13.592,.179,.416,t,M.PLANK)
  f.box(0,1.492,.022,13.283,.164,.167,t,M.PLANK)
  f.box(0,.816,-.083,13.231,1.451,.195,lichen,M.SHAKE)
  f.box(0,4.369,.078,13.266,.147,.179,clap,M.PLANK)
  if(x>0)skirt(f,0,13.69,7.206,.463,-5.096,1.699,cedar,t,l)
 }
 main.box(0,10.848,-.773,.17,.13,14.967,tint(cedar,.88),M.ROOF)
 main.box(0,9.116,6.529,2.84,1.086,1.939,clap,M.SHAKE)
 pediment(main,0,9.238,7.568,3.573,1.336,2.271,t,clap,cedar,l,M.SHAKE)
 for(let x of [-.396,.396])sash(main,x,9.306,7.641,.516,.783,1,t,l,-2,blue)
 skirt(main,0,8.331,7.973,8.377,7.717,.372,cedar,t,l)
 // Polygonal ground-floor bay, rounded corner tower and tapering shingle cap.
 const a=q.sub(-4.362,-2.376)
 const bay=(n,R,y,h,c,m)=>{
  const half=pi/n,dx=2*R*Math.tan(half)
  for(let i=0;i<n;i++){
   let v=a.sub(0,0,i*2*half).sub(0,R)
   v.front(0,y+h/2,0,dx+.012,h,c,m)
   if((i<3||i>n-3)&&n===8){
    sash(v,0,3.009,.01,dx*.814,1.764,1,t,l,1,blue)
    v.box(dx*.496,2.938,0,.104,2.907,.141,t,M.PLANK)
   }
  }
 }
 bay(8,1.287,1.502,2.967,clap,M.CLAP)
 a.pole(0,0,.011,1.595,1.382,lichen,M.SHAKE,1.382,16)
 a.pole(0,0,4.241,.789,1.307,clap,M.SHAKE,1.363,24)
 a.pole(0,0,4.996,3.275,1.317,clap,M.SHAKE,1.317,28)
 for(let [y,h,R] of [[1.499,.153,1.441],[4.296,.164,1.476],[4.452,.107,1.391],[4.964,.119,1.399],[5.192,.088,1.36],[7.668,.104,1.398],[7.827,.115,1.453],[8.003,.127,1.494],[8.154,.14,1.567]])a.pole(0,0,y,h,R,t,M.PLANK,R+.028,28)
 for(let i=-2;i<=1;i++){
  let v=a.sub(0,0,i*pi*.278).sub(0,1.311)
  sash(v,0,6.419,.005,.83,1.949,1,t,l,1,0x819399)
  v.box(.492,6.416,-.018,.091,2.295,.083,t,M.PLANK)
 }
 for(let [y,h,r0,r1] of [[8.277,.291,1.513,1.258],[8.566,2.437,1.258,.035]]){
  for(let i=0;i<24;i++){
   const U=i/24*TAU,V=(i+1)/24*TAU
   const pt=(v,t,r)=>a.p(sin(v)*r,t,cos(v)*r)
   b.quad(pt(U,y,r0),pt(V,y,r0),pt(V,y+h,r1),pt(U,y+h,r1),cedar,M.ROOF,null,[i/7,0,(i+1)/7,h*.39])
  }
 }
 a.pole(0,0,10.947,.29,.026,umber,M.METAL)
 a.ball(0,11.113,0,.083,0xcaa16a,M.METAL)
 // Right return is a glazed sewing room cantilevered above the verandah.
 let v=q.sub(3.446,-.167)
 v.box(0,5.987,-1.932,4.543,2.776,3.882,clap,M.SHAKE)
 v.box(0,7.367,-1.951,4.679,.242,4.079,t,M.PLANK)
 v.box(0,7.516,-1.953,4.914,.11,4.281,t,M.PLANK)
 v.box(0,7.585,-1.937,5.136,.061,4.475,0x776953,M.ROOF)
 for(let k of [-1,1]){
  sash(v,k*.968,6.354,.021,1.749,1.602,2,t,l,-3,0xb2b7a2)
  let e=v.sub(k*2.275,-1.742,-k*pi/2)
  sash(e,0,6.354,.021,2.907,1.599,3,t,l,-3,0xb5b7a4)
  e.box(-1.636*k,5.998,.049,.138,2.758,.147,t,M.PLANK)
  v.box(k*2.169,6.03,.038,.161,2.718,.127,t,M.PLANK)
 }
 v.box(0,5.443,-1.521,4.661,.121,3.201,t,M.PLANK)
 if(l===2)for(let j=-23;j<=23;j++)v.box(j*.091,5.06,.022,.039,.681,.03,tint(clap,.946),M.PLANK,29)
 sash(q,-1.406,6.641,-1.776,2.012,1.978,2,t,l,1,0x95a1aa)
 for(let j=0;j<6;j++){
  let x=-3.27+j*1.39
  if(l)q.box(x,7.881,-1.649,.174,.26,.457,t,M.PLANK)
 }
 // Keep the front open all the way back to the door.
 q.box(.982,.852,-1.334,9.774,1.498,2.864,lichen,M.SHAKE)
 q.box(1.004,top-.093,-1.173,9.734,.187,2.629,t,M.PLANK)
 q.box(1.252,3.053,-2.589,8.537,3.059,.382,clap,M.CLAP)
 vintageDoor(q,entrance,-2.378,top,t,0x533f31,l,true)
 for(let [x,w] of [[-2.261,.687],[.876,.889],[3.419,2.73]])sash(q,x,3.067,-2.383,w,1.704,x>2?3:1,t,l,1,blue)
 q.box(.817,4.427,-1.201,9.839,.219,2.872,t,M.PLANK)
 skirt(q,-.796,5.497,4.568,.436,-2.347,1.271,cedar,t,l)
 pediment(q,entrance,4.599,.548,4.439,1.443,2.819,t,clap,cedar,l)
 for(let x of [-3.51,-2.156,.649,3.293,5.447]){
  q.box(x,1.972,-.051,.349,.836,.364,t,M.PLANK)
  q.box(x,2.383,-.051,.412,.09,.419,t,M.PLANK)
  lathe(q,x,-.051,2.418,1.944,.161,t,l,true)
  for(let d of [-1,1]){
   if(!l)continue
   q.beam([x,3.932,-.056],[x+.541*d,4.323,-.055],.091,.146,t,M.PLANK)
   q.beam([x,4.142,-.05],[x+.42*d,4.342,-.051],.09,.168,t,M.PLANK)
   q.ring(x+.492*d,3.925,-.016,.331,.329,.037,t,M.PLANK,8,d>0?pi/2:0,d>0?pi:pi/2)
  }
 }
 spindles(q,-2.822,-.056,top,1.28,.916,t,l)
 spindles(q,1.966,-.056,top,2.543,.916,t,l)
 spindles(q,4.375,-.056,top,2.072,.916,t,l)
 stairs(q.sub(entrance,.104),2.414,top,l,t,true,.294,0x9f9587)
 hoodLamp(q,entrance,-.844,4.292,l)
 if(!l)return
 for(let d of [-1,1])pots(q,entrance+d*.874,-1.409,r,l,.773,0x883529,top+.002)
 gardenBay(q,l,r)
}
function gardenBay(q,l,r){
 gardenTree(q,-4.124,2.985,4.195,1.901,0xa1382b,6721,l,0xc34b36)
 gardenTree(q,4.414,3.239,4.856,2.782,0x899635,6724,l)
 const path=q.sub(-.758,2.693)
 for(let d of [-1,1]){
  let t=path.sub(d*1.576,7.803)
  t.box(0,.461,0,.69,.726,.692,white,M.STUCCO)
  t.box(0,.821,0,.791,.105,.795,white,M.STONE)
  t.box(0,.937,0,.659,.158,.67,white,M.STUCCO)
  t.box(0,1.021,0,.762,.052,.762,white,M.STONE)
  t.box(0,1.117,0,.573,.151,.573,white,M.STUCCO)
  t.box(0,1.212,0,.639,.079,.639,white,M.STONE)
  if(d===1){
   let v=t.sub(2.551,0)
   v.box(0,.391,0,4.536,.557,.381,white,M.STUCCO)
   v.box(0,.69,0,4.555,.105,.461,white,M.STONE)
  }
 }
 path.flat(0,.141,4.819,2.379,9.874,0xc0b5a0,M.CONCRETE)
 path.flat(1.441,.14,1.876,2.921,1.293,0xbbab94,M.CONCRETE)
 for(let j=0;j<7;j++)path.flat(0,.145,.58+j*1.355,2.381,.017,0x907d6d)
 for(let s of [-1,1]){
  let X=s<0?-4.621:3.871
  q.flat(X,.128,2.268,s<0?3.853:5.765,5.418,0x735034,M.SOIL)
  for(let k=0;k<14;k++){
   let x=X+r.b(-1.114,1.07),z=r.b(.399,3.943)
   bush(q,x,.119,z,r.b(.621,1.031),r.b(.616,1.154),r.pick(greens),r,l,k%4?0:r.pick(blooms))
  }
  for(let k=0;k<12;k++){
   const x=-.774+s*r.b(1.541,2.364),z=2.778+k*.608
   tuft(q,x,.131,z,.739,r.b(.25,.582),r.pick(greens),r)
  }
 }
 for(let k=0;k<18;k++){
  const H=1.526+sin(k*.67)*.11
  bush(q,-6.331,.122,-1.42+.664*k,1.038,H+.371,0x47612f,r,l)
 }
 q.flat(7.139,.124,-1.837,2.755,28.19,0xae997d,M.GRAVEL)
 for(let t of [-.829,.829])q.flat(7.118+t,.143,-1.839,.44,28.187,0xc2b5a0,M.CONCRETE)
}
// The gambrel runs into the lot. The shallow upper pitches are measured at
// 0.66 and -0.63. The asymmetrical bay and red casings sit under a deep flare.
function smith(b,rec,l,nav){
 const q=new Frame(b,189.833,782.356,1.57297),r=rng(9319)
 const shake=0x916d53,edge=0x803932,light=0xd39469,roof=0x5c5552
 if(nav){nav.rect(q,-5.14,-1.681,1.611,1.717);return}
 q.box(.102,1.836,-7.737,8.567,3.558,14.252,shake,M.SHAKE)
 q.box(.385,3.31,-9.409,8.34,1.424,11.771,shake,M.SHAKE)
 q.box(-1.153,2.204,-9.889,6.899,4.179,9.42,shake,M.SHAKE)
 q.box(2.44,1.488,-14.947,4.933,2.715,1.428,shake,M.SHAKE)
 q.box(.951,.319,-7.763,7.164,.521,14.012,0x896553,M.BRICK)
 profile(q,[[-5.234,3.955],[-4.496,4.851],[-3.505,6.742],[-.552,8.685],[2.787,6.518],[4.507,4.478],[5.162,3.955]],15.286,roof,shake,edge,l,M.SHAKE,M.ROOF,.281)
 q.box(0,3.668,-7.53,10.193,.647,15.424,0x533528,M.PLANK)
 q.box(0,3.853,.066,10.427,.17,.421,edge,M.PLANK)
 q.box(.718,2.046,-.541,5.572,3.367,.902,shake,M.SHAKE)
 q.box(.711,1.976,-.201,5.609,.167,.625,edge,M.PLANK)
 for(let d of [-1,1]){
  let t=q.sub(.712+d*2.758,.085)
  t.box(0,2.002,0,.216,2.892,.268,edge,M.PLANK)
  t.box(0,.586,.054,.338,.169,.335,light,M.PLANK)
  if(l)for(let j=0;j<4;j++)t.box(0,3.045+j*.093,.042,.248+.043*j,.068,.26+.04*j,j%2===0?edge:light,M.PLANK)
 }
 sash(q,.693,2.398,.054,4.965,1.835,4,edge,l,1,0x949a8d)
 sash(q,.416,4.914,.022,1.626,1.811,2,edge,l,1,0x919b97)
 q.box(.447,4.015,.172,1.891,.114,.49,edge,M.PLANK)
 if(l)for(let i=-1;i<=1;i++)q.beam([i*.772+.455,3.577,.083],[i*.772+.455,4.002,.302],.096,.093,edge,M.PLANK)
 for(let [x,y] of [[-2.928,4.756],[3.242,4.754],[-.524,7.678]])sash(q,x,y,.029,.408,.857,1,edge,l,1,0x9caca4)
 if(l)for(let j=0;j<7;j++)q.front(-.523,7.419+j*.087,.11,.436,.046,edge,M.PLANK)
 for(let d of [-1,1]){
  let v=q.sub(d*4.779,-8.157,-d*pi/2)
  const x=d*1.268
  v.box(0,2.171,-.544,12.263,3.571,1.074,shake,M.SHAKE)
  for(let k of [-3.36,0,3.455])sash(v,k,2.177,0,1.734,1.563,2,edge,l,1,blue)
  let t=v.sub(x,-.123)
  t.box(0,5.05,-.973,5.399,2.237,1.983,shake,M.SHAKE)
  skirt(t,0,5.774,6.226,.212,-2.158,1.299,roof,edge,l)
  if(l)for(let i=-1;i<=1;i++)sash(t,i*1.647,5.127,.032,1.341,1.457,2,edge,l,1,blue)
 }
 let door=q.sub(-3.47,-1.693)
 door.box(0,1.876,-.251,2.69,3.157,.421,shake,M.SHAKE)
 vintageDoor(door,0,-.008,.701,edge,0x51352b,l)
 door.box(0,.453,.595,2.663,.525,1.393,0xa06442,M.BRICK)
 for(let d of [-1,1]){
  door.box(1.234*d,2.115,1.232,.184,3.005,.199,edge,M.PLANK)
  door.box(1.236*d,3.067,1.232,.279,.344,.271,light,M.PLANK)
 }
 stairs(door.sub(-1.269,.668,pi/2),1.438,.744,l,edge,false,.294,0x99573e)
 q.flat(-5.83,.142,5.43,2.594,13.996,0xb3aa93,M.GRAVEL)
 for(let d of [-1,1])q.flat(-5.83+d*.721,.15,5.585,.465,13.838,0xcabd9d,M.CONCRETE)
 if(!l)return
 q.flat(.148,.141,1.178,10.103,2.436,0x5f462d,M.SOIL)
 for(let j=-4;j<=4;j++)bush(q,j*1.088,.132,r.b(.548,1.814),r.b(.689,1.181),r.b(1.236,2.214),r.pick(greens),r,l)
 gardenTree(q,-3.876,2.32,4.788,2.224,0x798d30,1171,l)
 gardenTree(q,5.272,2.534,5.197,2.791,0xbd7829,1244,l)
 for(let j=0;j<14;j++){
  let x=r.b(-3.334,4.422),z=r.b(2.661,6.024)
  tuft(q,x,.138,z,.758,r.b(.26,.611),r.pick(greens),r)
 }
}
function diamonds(f,x,y,w,h,t){
 // Leaded top lights clipped at each individual sash boundary.
 const ny=3,nx=4
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  let a=x+w*((i+.5)/nx-.5),k=y+h*((j+.5)/ny-.5)
  for(let s of [-1,1])for(let d of [-1,1])f.beam([a+s*w/(nx*2),k,.061],[a,k+d*h/(ny*2),.061],.013,.013,t,M.PLANK)
 }
}
function murray(b,rec,l,nav){
 const q=new Frame(b,190.229,746.73,1.5863),r=rng(375)
 const shake=0x65574a,shadows=0x49473d,green=0x434237,t=0xf1eddf,rust=0xa65a3a,roof=0x705a4e
 if(nav){nav.rect(q,1.137,.953,2.443,1.793);return}
 q.box(-1.338,2.344,-6.244,14.468,4.651,8.201,shake,M.SHAKE)
 q.box(-5.36,1.942,-10.582,7.985,3.893,8.416,shake,M.SHAKE)
 q.box(-1.211,.563,-5.501,16.224,1.095,8.683,rust,M.BRICK)
 // Ridge runs along the rear of the upper windows, two pitches to each eave.
 let v=q.sub(-8.968,-6.087,pi/2)
 profile(v,[[-5.311,4.442],[-3.685,6.861],[.008,9.085],[3.889,6.909],[5.169,4.144]],15.201,roof,shake,t,l,M.SHAKE,M.ROOF,.242)
 q.box(-1.386,4.191,-1.025,15.749,.289,.657,t,M.PLANK)
 q.box(-1.352,4.036,-.999,15.769,.128,.681,white,M.PLANK)
 q.box(6.941,3.286,-5.36,4.169,6.531,7.079,shake,M.SHAKE)
 q.box(6.911,6.598,-5.339,4.747,.246,7.762,t,M.PLANK)
 skirt(q,6.868,4.751,6.748,-1.397,-6.772,.481,roof,t,l)
 sash(q,7.777,5.066,-1.797,1.932,2.098,2,t,l,2,0x928879)
 sash(q,7.811,2.515,-1.797,1.689,1.937,2,t,l,2,0x9eaaa2)
 q.box(-6.272,7.569,-7.819,.796,3.543,.711,0x9d543a,M.BRICK)
 q.box(-6.272,9.271,-7.81,.92,.212,.832,0x875241,M.BRICK)
 for(let i of [-1,0,1]){
  const a=q.sub(-1.255+i*4.698,-1.227),W=i?2.573:3.572
  a.box(0,5.624,-1.295,W,2.661,2.611,shake,M.SHAKE)
  for(let k of [-1,1])a.box(k*(W/2-.069),5.758,.043,.135,2.564,.129,t,M.PLANK)
  if(i){
   profile(a,[[-1.432,6.837],[-.718,7.923],[0,8.399],[.718,7.923],[1.432,6.837]],2.893,roof,shake,t,l,M.SHAKE,M.ROOF,.152)
  }else skirt(a,0,3.905,6.984,.219,-2.473,.974,roof,t,l)
  let n=i?2:3
  for(let j=0;j<n;j++){
   let x=1.033*(j-(n-1)*.5)
   sash(a,x,5.706,.033,.858,1.926,1,t,l,1,0x97a199)
   if(l===2)diamonds(a.sub(0,.029),x,6.243,.814,.757,t)
  }
 }
 // Under the eave is one very broad porch. The brick walk is offset.
 q.box(-1.169,2.443,-2.189,14.732,3.791,.309,shake,M.SHAKE)
 q.box(-6.285,2.311,-2.116,5.356,3.573,.521,shake,M.SHAKE)
 sash(q,-6.632,2.547,-1.851,2.478,1.717,3,t,l,1,blue)
 for(let [x,n]of[[-1.613,2],[3.798,2]])sash(q,x,2.315,-2.008,2.264,1.861,n,t,l,1,blue)
 vintageDoor(q,1.115,-2.004,.977,t,0x43362d,l)
 const p=q.sub(1.162,-.047)
 p.box(0,.511,-.983,9.942,.903,2.186,0x70513e,M.STONE)
 p.box(0,.947,-.992,10.101,.138,2.238,rust,M.BRICK)
 p.box(0,3.583,-.986,10.246,.254,2.371,t,M.PLANK)
 p.box(0,3.727,-.986,10.369,.056,2.463,t,M.PLANK)
 skirt(p,0,10.435,3.759,.243,-2.117,.476,roof,t,l)
 for(let i of [-4.723,-2.419,-1.182,1.182,2.498,4.73]){
  lathe(p,i,-.134,.964,2.512,.108,t,l)
  p.box(i,3.407,-.17,.286,.118,.335,t,M.PLANK)
 }
 stairs(p.sub(0,.085),2.137,1.001,l,rust,false,.295,rust)
 hoodLamp(p,0,-1.081,3.445,l)
 for(let d of [-1,1]){
  const f=q.sub(d<0?-8.995:9.047,-5.678,d<0?pi/2:-pi/2)
  for(let x of [-2.206,.011,2.031])for(let y of [2.348,5.166])sash(f,x,y,.021,1.064,1.768,1,t,l,1,blue)
 }
 if(!l)return
 p.flat(0,.142,6.779,1.763,11.462,rust,M.BRICKWALK)
 for(let d of [-1,1])p.flat(.945*d,.151,6.774,.138,11.621,tint(rust,.84),M.BRICK)
 for(let d of [-1,1]){
  p.box(3.119*d,.788,.092,3.441,.923,.05,green,M.PLANK)
  for(let j=0;j<3;j++)p.box(3.119*d,.638+j*.249,.173,3.464,.033,.036,t,M.PLANK)
  for(let j=0;j<12;j++)p.box(3.119*d+(j-5.5)*.309,.874,.181,.045,.693,.033,t,M.PLANK)
  for(let j=0;j<6;j++)bush(p,d*(1.853+.695*j),.106,r.b(.441,1.438),r.b(.556,.851),r.b(.984,1.96),r.pick(greens),r,l)
 }
 gardenTree(p,-5.941,3.672,4.112,2.801,0x8b922c,8951,l)
 gardenTree(p,6.769,2.088,6.189,3.076,0x426334,9295,l)
 for(let j=0;j<16;j++)bush(p,-9.512,.119,-6+j,1.317,2.116,0x5d7339,r,l)
 q.flat(-10.404,.134,1.136,2.541,22.866,0xa28969,M.GRAVEL)
}
function canaryPalm(q,x,z,l){
 const t=q.sub(x,z),r=rng(512)
 t.pole(0,0,.109,1.382,.58,0x805236,M.BARK,.437,13)
 t.pole(0,0,1.469,.862,.439,0x704329,M.BARK,.251,13)
 if(l===2)for(let j=0;j<10;j++)for(let i=0;i<11;i++){
  let a=(i+j*.463)*TAU/11
  let v=t.sub(0,0,a).sub(0,.536-.011*j)
  v.box(0,.161+.147*j,0,.259,.142,.073,tint(0x95603a,r.b(.79,1.24)),M.BARK)
  v.beam([-.116,.213+.147*j,.051],[0,.157+.147*j,.056],.04,.027,0xb38a5e,M.PLANK)
 }
 // Each frond follows a parabolic arc under its own weight.
 for(let k=0;k<39;k++){
  let a=k*2.4-.01,v=t.sub(0,0,a),D=2.871-k*.039+r.b(-.374,.374),H=2.357+k*.093+r.b(-.617,.193)
  let sag=2.445-k*.044,c=r.pick([0x4d6334,0x849c42,0x56692e,0x728633,0x6b7c2e])
  const p=u=>[.272*u*u,2.067+u*(H-2.034)+4*sag*(1-u)*u,D*u]
  let N=l===2?6:3
  for(let j=0;j<N;j++){
   let L=j/N,R=(j+1)/N
   const X=p(L),Y=p(R)
   v.pipe(X,Y,.026-.014*L,c,M.PLANK,.026-.014*R,4,false)
   let v1=sin(L*pi)**.54*.453,v2=sin(R*pi)**.54*.453
   let pp=(a,s)=>v.p(a[0]+s,a[1],a[2])
   v.b.quad(pp(X,-v1),pp(X,v1),pp(Y,v2),pp(Y,-v2),c,M.PALM,unit(sin(a),.5,cos(a)),[0,L,1,R])
   if(l===2&&j>0){
    for(let d of [-1,1])for(let u=0;u<4;u++){
     let A=p(L+u/4/N)
     v.pipe(A,[A[0]+v1*d*.817,A[1]-.409,A[2]+.36],.017,c,M.PLANK,.003,3,false)
    }
   }
  }
 }
}
function palmHouse(b,rec,l,nav){
 let q=new Frame(b,155.154,752.049,-pi/2-.0115),r=rng(1224)
 const slate=0x7f8b8f,t=parchment,window=0x80939f,roof=0x696253
 if(nav){nav.rect(q,-2.365,5.366,11.985,.13);nav.post(q,-.424,2.541,.527);nav.rect(q,5.326,1.077,3.582,1.721);return}
 q.box(0,2.115,-6.069,15.238,4.137,10.133,slate,M.SHAKE)
 q.box(3.437,3.299,-10.523,6.453,6.387,8.081,slate,M.SHAKE)
 q.box(-1.047,4.544,-6.51,12.108,3.542,8.51,slate,M.SHAKE)
 q.box(-.268,1.878,-1.21,8.335,3.601,1.147,slate,M.SHAKE)
 q.box(-.405,.537,-3.41,13.766,.969,5.692,slate,M.CLAP)
 q.box(-.133,3.211,-1.437,15.827,.189,2.622,t,M.PLANK)
 let v=q.sub(-7.619,-5.571,pi/2)
 profile(v,[[-6.143,3.51],[-4.622,6.383],[.212,7.804],[6.077,6.177]],15.238,roof,slate,t,l,M.SHAKE,M.ROOF,.141)
 q.box(-1.442,7.538,-6.021,.817,1.928,.734,0x925339,M.BRICK)
 q.box(-1.442,8.476,-6.021,.954,.189,.866,t,M.STONE)
 for(let d of [-1,1]){
  let side=q.sub(7.619*d,-5.571,-pi*d/2)
  side.box(0,1.844,-.154,12.19,3.447,.303,slate,M.SHAKE)
  side.box(-.5,.918,.032,11.512,.088,.163,t,M.PLANK)
  for(let x of [-3.288,.114,3.488])sash(side,x,2.223,.013,1.252,1.58,1,t,l,1,blue)
  for(let x of [-2.164,1.789])sash(side,x,5.185,.018,1.815,1.685,2,t,l,1,window)
  if(l){
   side.box(-d*5.871,2.011,.057,.121,3.211,.131,t,M.PLANK)
   for(let j=-1;j<=1;j++)side.front(.423,6.831+j*.115,.046,.745,.081,0x463b31)
  }
 }
 q.box(0,3.584,-.218,16.315,.187,1.669,t,M.PLANK)
 q.box(0,3.71,-.272,16.278,.113,1.855,roof,M.ROOF)
 skirt(q,0,16.444,3.757,.631,-1.089,.602,roof,t,l)
 let left=q.sub(-5.029,.006)
 left.box(0,2.085,-1.317,4.312,2.712,2.511,slate,M.SHAKE)
 left.box(0,.945,-.271,4.411,.254,.532,t,M.PLANK)
 left.box(0,3.354,-.317,4.655,.123,.693,t,M.PLANK)
 sash(left,0,2.156,0,1.764,1.693,1,t,l,1,window)
 for(let d of [-1,1]){
  let u=left.sub(d*1.489,-.172,-d*.302)
  u.box(0,2.141,-.138,1.235,2.188,.186,slate,M.SHAKE)
  sash(u,0,2.167,.026,.946,1.685,1,t,l,1,window)
 }
 for(let x of [-4.99,4.588]){
  let a=q.sub(x,-.176)
  a.box(0,5.269,-2.033,3.581,2.722,4.378,slate,M.SHAKE)
  a.box(0,4.073,-.429,3.737,.268,1.279,t,M.PLANK)
  a.box(0,4.268,-.564,3.864,.113,1.593,slate,M.SHAKE)
  a.box(0,6.64,-1.703,4.117,.141,4.331,t,M.PLANK)
  skirt(a,0,4.412,6.748,.699,-4.722,.677,roof,t,l)
  sash(a,0,5.361,.168,1.831,1.625,1,t,l,1,window)
  if(l)for(let i=-3;i<=3;i++)a.box(i*.517,3.906,-.228,.098,.154,1.346,t,M.PLANK)
 }
 let middle=q.sub(-.076,-1.973)
 middle.box(0,5.67,-.329,4.062,1.718,.699,slate,M.SHAKE)
 middle.box(0,6.54,-.308,4.507,.151,1.574,t,M.PLANK)
 skirt(middle,0,4.605,6.612,.517,-3.68,.942,roof,t,l)
 sash(middle,0,5.81,.051,2.586,1.087,2,t,l,1,blue)
 for(let x of [.137,2.126]){
  sash(q,x,2.394,-.612,1.224,.938,1,t,l,0,blue)
  if(l===2)diamonds(q.sub(0,-.576),x,2.395,1.192,.921,t)
 }
 const a=q.sub(5.294,0)
 a.box(0,.818,-.427,4.027,.675,1.204,slate,M.CLAP)
 a.box(0,1.154,-.622,4.257,.101,1.986,0xa19686,M.PLANK)
 vintageDoor(a,-.663,-.971,1.186,white,plum,l)
 for(let d of [-1,1]){
  a.box(d*1.817,.873,.053,.607,1.397,.626,slate,M.CLAP)
  a.box(d*1.817,1.604,.053,.677,.127,.706,t,M.PLANK)
  lathe(a,d*1.821,.061,1.626,1.916,.152,t,l)
 }
 stairs(a.sub(0,.137),3.045,1.181,l,t,false,.281,0x838e8d)
 if(!l)return
 a.flat(0,.145,4.321,2.251,5.211,0xbeb7a3,M.CONCRETE)
 for(let x of [1.116,1.989]){
  let w=q.sub(x,.787,.113)
  for(let d of [-1,1])w.beam([d*.291,.152,.246],[d*.291,.947,-.151],.041,.052,rail,M.METAL)
  w.box(0,.571,0,.638,.095,.523,0x787d7b,M.FABRIC)
  w.box(0,.865,-.219,.608,.519,.079,0x79898e,M.FABRIC)
 }
 canaryPalm(q,-.424,2.541,l)
 for(let [x,z]of[[-7.894,1.299],[-2.219,.994],[2.207,.933],[7.293,1.349]]){
  bush(q,x,.136,z,.824,1.255,r.pick(greens),r,l)
  tuft(q,x+.146,.138,z+.821,.946,.599,0x63753e,r)
 }
 fence(q.sub(-2.365,5.366),11.985,0,0x93644a,r,l,.686)
 for(let d of [-1,1]){
  q.box(5.326+d*1.627,.912,1.299,.14,1.449,.124,t,M.PLANK)
  q.beam([5.326+d*1.627,1.617,1.29],[5.326+d*1.627,2.146,0],.105,.109,t,M.PLANK)
 }
 q.flat(-9.904,.142,-4.834,2.59,23.34,0xab9682,M.CONCRETE)
 bed(q,-6.886,.143,3.637,2.156,1.148,l,r,0xf3bcaa)
}
// The broad, continuous dormer here is a shallow second roof projecting
// through the older one. The high ridge is 5.4 m behind the street wall.
function cypressHouse(b,rec,l,nav){
 let q=new Frame(b,152.174,734.339,-pi/2-.0038),t=0xebe7d6,cream=0xccc7b5
 const roof=0x66594e,cedar=0xa68e76,r=rng(50561)
 if(nav){
  nav.rect(q,0,1.643,2.504,3.332)
  for(let d of [-1,1])nav.rect(q,d*1.621,3.347,1.213,5.455)
  return
 }
 q.box(0,1.897,-6.173,11.496,3.654,8.835,cream,M.CLAP)
 q.box(-1.556,1.639,-10.564,6.148,3.151,5.977,t,M.CLAP)
 q.box(3.356,1.852,-15.475,4.193,3.566,10.608,cream,M.CLAP)
 q.box(3.358,3.624,-15.475,4.682,.145,11.156,roof,M.ROOF)
 q.box(0,.548,-2.801,11.554,1.034,5.591,cedar,M.SHAKE)
 const cross=q.sub(-5.748,-5.133,pi/2)
 profile(cross,[[-5.93,3.608],[-3.247,7.22],[0,9.106],[3.394,7.115],[5.694,3.583]],11.496,roof,cream,t,l,M.CLAP,M.ROOF,.272)
 q.box(-.931,8.773,-5.345,.812,1.279,.688,0x974e37,M.BRICK)
 q.box(-.931,9.332,-5.345,.948,.147,.756,0x965338,M.BRICK)
 for(let d of [-1,1]){
  let side=q.sub(d*5.748,-5.237,-d*pi/2)
  for(let x of [-2.614,1.781]){
   sash(side,x,2.27,0,1.627,1.768,2,t,l,1)
   sash(side,x,5.421,0,1.321,1.526,1,t,l,1)
  }
  sash(side,0,7.529,0,1.486,1.146,2,t,l,2)
 }
 q.box(0,3.587,.109,11.734,.272,.956,t,M.PLANK)
 q.box(0,5.184,-2.114,9.049,2.982,3.767,cream,M.CLAP)
 skirt(q,0,9.704,6.529,.261,-2.997,.912,roof,t,l)
 q.box(0,6.385,-.103,9.627,.148,.543,t,M.PLANK)
 for(let x of [-3.104,0,3.119])sash(q,x,5.177,-.222,x?1.915:.913,1.849,x?2:1,t,l,1,blue)
 for(let d of [-1,1]){
  const bay=q.sub(3.862*d,-.254)
  bay.box(0,2.346,-.559,3.122,2.428,1.523,cream,M.CLAP)
  for(let x of [-1.462,1.462])bay.box(x,2.235,.21,.219,2.789,.135,t,M.PLANK)
  sash(bay,0,2.257,.216,2.582,1.759,3,t,l,1,blue)
  for(let x of [1.918,5.574])lathe(q,x*d,.017,.971,2.534,.156,t,l)
 }
 q.box(0,1,-.779,11.687,.116,1.916,t,M.PLANK)
 let door=q.sub(0,-1.71)
 door.box(0,2.269,.042,2.496,2.537,.173,t,M.PLANK)
 door.box(0,2.207,.14,1.247,2.338,.086,0xe7e0ce,M.PLANK)
 for(let d of [-1,1]){
  sash(door,d*.886,2.284,.163,.341,1.926,1,t,l,-2,blue)
  door.front(d*.167,2.642,.189,.181,.903,0x655846,M.GLASS)
  if(l)door.box(d*.28,1.667,.201,.533,.805,.041,0xd9d4c5,M.PLANK)
 }
 q.box(0,.583,.767,2.821,1.041,1.346,0x9c5033,M.BRICK)
 stairs(q.sub(0,1.418),2.821,1.059,l,t,false,.309,0x975032)
 if(!l)return
 q.flat(-.305,.143,6.881,1.643,8.079,0xbfb499,M.CONCRETE)
 for(let d of [-1,1]){
  for(let i=0;i<11;i++){
   let u=1.474+r.b(.16,.36),v=1.135+i*.461
   bush(q,u*d,.162,v,.653,r.b(2.372,3.345),r.pick([0x45552d,0x4c6032,0x475d32]),r,l)
  }
  bed(q,d*3.721,.139,2.317,2.653,1.743,l,r,0xe7cca9)
  bed(q,d*4.128-.305,.139,9.656,5.967,1.584,l,r,0xc37563)
  q.box(d*.891-.305,.139,7.119,.109,.131,7.87,0x9a5f45,M.BRICK)
  if(l===2)for(let i=0;i<8;i++)tuft(q,d*r.b(.988,2.133),.145,r.b(5.446,9.554),.687,.573,r.pick(greens),r)
 }
 q.flat(6.939,.143,-2.203,2.126,26.157,0xa9a48c,M.CONCRETE)
 gardenTree(q,-5.023,6.968,4.187,1.484,0x8f6433,123,l)
 hoodLamp(q,0,-.812,3.557,l)
}
// At Addison, the east-west wing intersects a larger gambrel. The brick
// inglenook is on the Bryant elevation, sheltered by that projection.
function cornerHouse(b,rec,l,nav){
 const q=new Frame(b,191.611,722.906,pi/2+.0213)
 const r=rng(11035),redwood=0x855d48,sh=0x654337,t=0xe7decf,red=0x904033,brick=0x91442f,roof=0x655348
 if(nav){
  nav.rect(q,-3.258,1.039,2.687,2.098)
  nav.rect(q,-5.65,9.813,8.187,1.278)
  nav.rect(q,3.571,9.813,5.722,1.278)
  nav.rect(q,-10.3,.001,1.347,19.318)
  return
 }
 q.box(.67,1.954,-7.442,11.287,3.771,11.1,redwood,M.SHAKE)
 q.box(-5.625,1.87,-7.873,8.178,3.64,7.974,redwood,M.SHAKE)
 q.box(1.999,1.917,-1.114,5.914,3.632,2.231,redwood,M.SHAKE)
 const main=q.sub(.113,-.004)
 profile(main,[[-5.17,3.719],[-3.262,7.389],[0,9.851],[3.28,7.407],[5.214,3.719]],13.176,roof,redwood,t,l,M.SHAKE,M.ROOF,.176)
 // Retain the side gable, but clip the intersecting face inside the ridge.
 const side=q.sub(-9.701,-7.915,pi/2)
 profile(side,[[-4.224,3.712],[-2.741,7.051],[0,8.779],[2.843,7.019],[4.289,3.712]],7.921,roof,redwood,t,l,M.SHAKE,M.ROOF,.202)
 q.box(-8.923,8.48,-7.487,.855,1.463,.743,brick,M.BRICK)
 q.box(-8.923,9.176,-7.487,.978,.172,.882,brick,M.BRICK)
 q.box(1.949,2.314,-.001,3.667,2.705,.62,brick,M.BRICK)
 q.box(1.844,1.004,-.113,4.104,.339,1.212,tint(brick,.81),M.BRICK)
 q.box(1.913,1.176,-.037,3.882,.154,1.016,tint(brick,1.231),M.BRICK)
 q.box(1.944,3.286,.41,3.909,.452,.248,brick,M.BRICK)
 for(let j=-5;j<=5;j++){
  let x=j*.311+1.94
  q.box(x,2.416,.353,.181,1.491,.242,tint(brick,1.037),M.BRICK)
  q.box(x,1.782,.396,.254,.374,.208,brick,M.BRICK)
  if(l)q.box(x,3.156,.434,.216,.265,.229,tint(brick,1.082),M.BRICK)
 }
 for(let x of [-2.147,2.178]){
  sash(main,x,5.492,.009,1.105,1.856,1,t,l,4,blue)
  if(l===2){
   main.box(x,5.493,.054,.973,.051,.075,red,M.PLANK)
   for(let d of [-1,1])main.box(x+d*.477,5.493,.05,.047,1.741,.051,red,M.PLANK)
  }
 }
 sash(main,0,7.935,.002,2.622,.759,4,t,l,0,blue)
 main.box(0,7.926,.077,1.242,.752,.077,t,M.PLANK)
 for(let j of [-1,1])for(let k of [-1,1])main.front(j*.298,7.926+k*.17,.119,.492,.245,0xd8c7ad,M.PLANK)
 main.box(0,3.609,.046,10.132,.176,.303,sh,M.PLANK)
 let w=q.sub(-6.958,-3.852)
 w.box(0,2.306,.013,5.184,2.271,.121,t,M.PLANK)
 for(let i of [-1,1])sash(w,i*1.68,2.318,.079,1.444,1.863,1,t,l,4,blue)
 sash(w,0,2.302,.086,1.612,1.912,2,red,l,1,blue)
 w.box(0,5.21,-.857,2.097,1.696,1.264,redwood,M.SHAKE)
 sash(w,0,5.226,-.223,1.318,1.278,2,t,l,-2,blue)
 skirt(w,0,2.617,6.07,.087,-2.567,.676,roof,sh,l)
 q.box(-2.669,.681,-.738,4.433,1.182,1.83,sh,M.CLAP)
 q.box(-2.669,1.307,-.738,4.658,.121,2.072,0xaa9b8d,M.PLANK)
 q.box(-2.342,3.553,-.71,4.702,.189,2.242,t,M.PLANK)
 q.box(-2.356,3.461,.084,4.501,.111,.267,sh,M.PLANK)
 for(let x of [-4.626,-4.286,-.921])lathe(q,x,.039,1.36,2.109,.115,t,l)
 const entry=q.sub(-2.527,-1.844)
 entry.front(0,2.397,.069,2.776,2.13,0x4d3730,M.PLANK)
 entry.box(0,2.372,.098,1.624,2.032,.146,0x5e3830,M.PLANK)
 entry.disk(0,2.663,.185,.302,.431,0x7a7871,M.WINDOW,24)
 entry.ring(0,2.663,.204,.293,.413,.06,red,M.PLANK,32,0,TAU)
 entry.ring(0,2.663,.209,.348,.473,.067,t,M.PLANK,32,0,TAU)
 for(let d of [-1,1])entry.box(d*.467,2.663,.202,.239,.186,.079,t,M.PLANK)
 entry.box(1.192,2.648,.112,.642,.131,.091,brass,M.METAL)
 stairs(q.sub(-2.754,.281),2.756,1.339,l,red,false,.286,0xaaa294)
 for(let d of [-1,1]){
  const face=d<0?side:q.sub(6.323,-7.394,-pi/2)
  for(let x of [-2.385,.016,2.429])sash(face,x,2.184,.009,1.787,1.779,2,t,l,3,blue)
  if(d<0){
   for(let x of [-1.885,1.847])sash(face,x,5.301,.008,1.178,1.756,1,t,l,4,blue)
   sash(face,0,7.54,.004,1.93,1.021,3,t,l,1,blue)
   face.box(.481,3.792,.17,.104,6.923,.19,sh,M.PLANK)
  }
 }
 let d=q.sub(5.379,-4.491,-pi/2)
 d.box(0,5.322,-1.827,2.949,1.862,2.072,redwood,M.SHAKE)
 skirt(d,0,3.446,6.231,-.538,-3.18,.721,roof,sh,l)
 sash(d,0,5.382,-.78,1.934,1.333,3,t,l,-2)
 if(!l)return
 hoodLamp(q,-3.029,-.514,3.501,l)
 const trail=q.sub(-1.406,6.83,-.316)
 trail.flat(0,.144,0,1.496,9.317,0xc0b39f,M.CONCRETE)
 for(let s of [-1,1]){
  for(let j=0;j<6;j++)bush(q,-2.852+s*(1.981+r()*.81),.127,1+j*.736,r.b(.479,.897),r.b(.457,1.315),r.pick(greens),r,l,j%2?0:0xad5245)
  if(l===2)for(let j=0;j<7;j++)tuft(q,s*(1.452+j*.541),.14,.773+r(),.652,.806,0x7c914c,r)
 }
 bed(q,2.652,.142,2.741,6.037,1.762,l,r,0xe0a76a)
 bed(q,-7.533,.142,-1.888,4.056,1.667,l,r)
 function hedge(t,w,h){
  if(!t.b.growth)t.box(0,.123+h*.486,0,w,h*.916,1.003,0x36472b,M.MOSS)
  let m=round(w/.78)
  for(let i=0;i<m;i++)bush(t,(i+.5)*w/m-w/2,.178,.033,.778,h*r.b(.952,1.187),r.pick([0x424e23,0x375339,0x384e2b,0x4b622a]),r,l)
 }
 hedge(q.sub(-5.65,9.813),8.187,1.37)
 hedge(q.sub(3.571,9.813),5.722,1.363)
 hedge(q.sub(-10.446,.107,pi/2),19.457,1.838)
 gardenTree(q,2.668,7.164,4.031,1.834,0xa66c2c,152,l)
 q.flat(8.091,.141,-4.548,2.669,31.872,0xae9d86,M.CONCRETE)
 for(let j=0;j<4;j++)bush(q,5.273,.175,.559+j*1.642,.774,1.778,0x41512c,r,l)
}
function porticoHouse(b,rec,l,nav){
 const q=new Frame(b,156.829,787.339,-pi/2-.011),r=rng(92),t=0xf7f3e7,stucco=0xe9e4d6,green=0x256354
 const slate=0x495768,roof=0x706a63
 if(nav){
  nav.rect(q,0,.549,3.286,1.098)
  nav.post(q,2.988,4.016,.056)
  return
 }
 q.box(-.577,1.871,-6.526,11.998,3.605,8.548,stucco,M.STUCCO)
 q.box(2.472,1.754,-11.067,5.981,3.375,10.653,stucco,M.STUCCO)
 let main=q.sub(-6.652,-6.424,pi/2)
 profile(main,[[-4.967,3.469],[0,5.263],[4.594,3.522]],12.228,roof,stucco,t,l,M.STUCCO,M.ROOF,.238)
 let wing=q.sub(2.382,-6.443)
 profile(wing,[[-3.346,3.422],[0,4.922],[3.237,3.408]],10.108,roof,stucco,t,l,M.STUCCO)
 q.box(-4.658,4.728,-6.754,.893,2.014,.716,t,M.STUCCO)
 q.box(-4.658,5.688,-6.754,1.071,.137,.806,0xcfc6b1,M.STONE)
 q.box(0,.508,-1.446,5.264,.846,2.956,stucco,M.STUCCO)
 q.box(0,.953,-1.112,5.54,.144,2.502,slate,M.STONE)
 q.box(0,3.744,-1.238,5.057,.21,3.131,t,M.PLANK)
 pediment(q,0,3.983,.168,5.647,1.335,4.967,t,t,roof,l,M.STUCCO)
 q.box(0,3.916,.213,5.172,.232,.189,t,M.PLANK)
 const door=q.sub(0,-2.236)
 door.box(0,2.237,.044,2.634,2.564,.119,t,M.PLANK)
 door.box(0,2.171,.133,1.143,2.341,.094,green,M.PLANK)
 door.box(0,2.106,.195,.967,1.931,.041,0x226960,M.PLANK)
 door.box(0,1.124,.195,.982,.189,.055,0xd9af63,M.METAL)
 door.box(-.413,2.084,.233,.081,.243,.041,0xc38e49,M.METAL)
 door.ball(-.419,2.092,.283,.063,brass,M.METAL)
 for(let s of [-1,1]){
  for(let x of [1.659,2.279])lathe(q,x*s,.059,1.014,2.748,.171,t,l)
  q.box(1.942*s,3.668,.039,1.011,.158,.548,t,M.PLANK)
  q.box(1.975*s,.966,-.141,1.386,.189,.931,t,M.STONE)
  sash(door,.897*s,2.164,.138,.42,2.006,1,t,l,-2,blue)
  door.box(1.389*s,2.206,.141,.42,2.347,.141,green,M.PLANK)
  sash(door,3.728*s,2.119,.015,1.795,1.911,2,t,l,-3,blue)
  for(let x of [-1,1])door.box(s*3.728+x*1.226,2.116,.096,.492,2.125,.139,0xbbc3b9,M.PLANK)
  if(l===2)for(let j=0;j<24;j++)door.front(1.389*s,1.184+j*.087,.221,.353,.062,0x307369,M.PLANK)
  let side=q.sub(s*5.999-.577,-5.977,-s*pi/2)
  for(let x of [-1.927,1.854])sash(side,x,2.119,0,1.727,1.866,2,t,l,2)
  if(l)for(let j=0;j<4;j++)side.front(-.27,4.066+j*.069,.097,.669,.041,0xa79b85)
 }
 stairs(q.sub(0,.063),2.294,1.017,l,t,false,.293,slate)
 if(!l)return
 hoodLamp(q,0,-1.147,3.763,l)
 q.flat(0,.143,4.27,1.926,5.666,slate,M.STONE)
 for(let s of [-1,1]){
  bed(q,s*3.998,.146,-1.08,2.933,1.772,l,r,0xeacfc4)
  for(let j=0;j<9;j++){
   let x=s*r.b(1.467,1.689),z=.717+j*.599
   bush(q,x,.168,z,r.b(.513,.701),r.b(.516,.919),r.pick([0x52702f,0x50632e,0x495e31]),r,l,j%3?0:0xeabdb1)
   tuft(q,s*(abs(x)+.782),.139,z,.959,.687,0x647642,r)
  }
  q.box(s*1.009,.15,4.111,.129,.099,5.783,0x955546,M.BRICK)
 }
 gardenTree(q,-4.622,1.691,5.491,2.899,0x81923b,717,l)
 q.pole(2.988,4.016,.156,4.669,.036,t,M.METAL,.029,9)
 q.ball(2.988,4.755,4.016,.081,brass,M.CHROME)
}
