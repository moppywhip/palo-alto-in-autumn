// Robert Rankin's foursquare at 471, and the low salmon-colored
// corner house facing Channing with its long wall along Cowper.
import {Frame,segment} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {profile,sash,lathe} from './carpentry.js'
import {hipped,downspout,sconce,transomDoor} from './woodwork.js'
import {skin,pair,landing,pave,border,curbGate,cart} from './eastHomeParts.js'
import {slider,boxDoor} from './eastHomeModern.js'
import {bush,gardenTree,tuft,pots} from './garden.js'
import {ridgeHip} from './eastHomeCharles.js'
import {railFence} from './eastHomeHomer.js'
import {slats} from './eastHomeContemporary.js'
import {parkKip} from './eastHomeKipling.js'

const h=pi/2,lead=0x494843,linen=0xefe7da,cream=0xf4ebd8,slate=0x8391a4,pewter=0x788176
const iron=0x32302d,dark=0x313736,screen=0x665744,old=0xa6967b,roof=0x5d5c56,bark=0x644e3a
const soil=0x776243,grass=0x6f7839,clay=0xa66041,wood=0x745038,timber=0x805f3b,olive=0x596733
const sage=0x829688,blue=0x738c89,bisque=0xe2ad8b,red=0x964436
const leaf=0x455a27,laurel=0x516730,plaster=0xefd2b7
const brass=0x927038,navy=0x545867,base=0x82664c,steel=0x706f66
function rankinLight(p,l,w,base,k=1,blinds=false){
 const glaze=0x7d8686,high=base+2.32,low=base+.513
 sash(p,0,(high+low)/2,.046,w,high-low,k,cream,l,1,glaze)
 p.box(0,low-.084,.089,w+.268,.128,.166,linen,M.PLANK)
 for(let s of pair)p.box(s*(w/2+.079),(low+high)/2,.086,.123,1.922,.136,cream,M.PLANK)
 if(blinds&&l){
  p.front(0,high-.456,.094,w-.069,.825,0xc3b49f,M.BLINDS,[0,0,1,.9])
  p.box(0,high-.866,.145,w-.052,.036,.051,cream,M.PLANK)
 }
}
function rankinBay(q,l,upper=true){
 let p=[[-1.751,-.673],[-.761,0],[.761,0],[1.751,-.673]]
 for(let i=1;i<p.length;i++){
  const [x0,z0]=p[i-1],[x1,z1]=p[i],A=q.p(x0,0,z0),B=q.p(x1,0,z1)
  let f=segment(q.b,A[0],A[2],B[0],B[2])
  f.box(0,1.739,-.072,f.len+.012,3.378,.169,pewter,M.CLAP)
  f.box(0,.824,.034,f.len+.123,.112,.103,linen,M.PLANK)
  f.box(0,3.326,.028,f.len+.097,.155,.142,cream,M.PLANK)
  if(upper){
   f.box(0,4.67,-.071,f.len+.016,2.637,.179,slate,M.SHAKE)
   f.box(0,3.481,.05,f.len+.113,.154,.142,linen,M.PLANK)
   rankinLight(f,l,f.len-.324,3.363)
  }
  rankinLight(f,l,f.len-.326,.737)
 }
}
function porchSwing(q,l){
 const line=0x493f34
 for(let s of pair){
  q.pipe([s*.548,.147,.251],[s*.507,1.987,0],.011,line,M.IRON,.011,5)
  q.pipe([s*.548,.343,-.248],[s*.507,1.987,0],.011,line,M.IRON,.011,5)
 }
 q.box(0,.112,0,1.269,.117,.61,screen,M.PLANK)
 q.box(0,.247,-.019,1.218,.168,.573,0xd9b994,M.FABRIC)
 q.box(0,.518,-.214,1.221,.553,.137,0xbdac88,M.FABRIC)
 for(let s of pair){
  q.box(.603*s,.356,-.041,.079,.298,.083,screen,M.PLANK)
  q.box(.6*s,.556,.052,.103,.056,.625,screen,M.PLANK)
  if(l===2)q.ball(s*.349,.481,-.058,.189,s>0?0x9b6346:0x938465,M.FABRIC,.176,.136,8)
 }
}
function shade471(q,l){
 // Solid shiplap half-wall, capped in white. The striped cloth belongs
 // on this front wall. Older photos show pickets out at the street.
 skin(q,-1.732,-.032,4.782,.187,.154,1.437,pewter,M.CLAP)
 skin(q,3.614,-.036,1.793,.192,.116,1.441,pewter,M.CLAP)
 for(let [x,w]of [[-1.732,4.816],[3.616,1.827]]){
  q.box(x,1.46,.002,w,.101,.252,cream,M.PLANK)
  q.box(x,1.501,.018,w+.03,.048,.279,linen,M.PLANK)
 }
 for(let x of [-4.112,4.382]){
  q.box(x,.769,-1.586,.178,1.349,3.134,pewter,M.CLAP)
  q.box(x,1.471,-1.594,.236,.122,3.164,linen,M.PLANK)
 }
 for(let [x,z]of [[-4.107,0],[-2.632,0],[.619,0],[4.401,0],[-4.11,-2.31],[4.393,-2.223]]){
  lathe(q,x,z,1.47,1.63,.131,cream,l)
  q.box(x,1.499,z,.327,.091,.327,cream,M.PLANK)
  q.box(x,3.031,z,.41,.098,.409,linen,M.PLANK)
 }
 if(!l)return
 for(let j=0;j<15;j++){
  let x=-2.498+j*.107,c=j%2?linen:red
  q.box(x,1.425,.164,.108,.262,.048,c,M.FABRIC)
  q.box(x,1.549,.001,.108,.036,.356,c,M.FABRIC)
 }
 porchSwing(q.sub(3.518,-1.092,0,.989),l)
 const R=rng(471)
 pots(q,.238,.524,R,l,.644,clay)
 pots(q,.543,1.371,R,l,.973,0x8b5149,.879)
 pots(q,-1.996,-.621,R,l,1.793,0x6d8c63,.958)
 pots(q,2.956,.29,R,l,.713,bark)
 if(l===2){
  q.pole(3.11,-.886,2.733,.581,.021,iron,M.METAL)
  q.ball(3.11,2.675,-.886,.155,0xc39e57,M.METAL,.143,.134,8)
  q.pole(3.109,-.889,2.49,.105,.099,0xd9b667,M.GLOW,.109,9)
 }
}
export const rankinCar=[[466.516,543.444,h+.015,0,0xbdbdb4,.144]]
function rankin471(b,r,l,nav){
 const q=new Frame(b,472.698,548.743,-.0189)
 const R=rng(4712)
 if(nav){
  nav.rect(q,1.625,.826,2.151,1.731,.076)
  nav.rect(q,-6.119,-19.263,2.83,.11,.064)
  parkKip(nav,rankinCar[0])
  return
 }
 const top=6.185
 skin(q,.029,-10.112,7.837,13.441,.099,3.524,pewter,M.CLAP)
 skin(q,.046,-10.075,7.854,13.518,3.454,top,slate,M.SHAKE)
 skin(q,.068,-17.238,7.889,1.357,.103,5.855,slate,M.CLAP)
 skin(q,.147,-1.609,8.505,3.373,.054,.855,pewter,M.CLAP)
 q.box(.163,.841,-1.594,8.541,.137,3.353,steel,M.PLANK)
 hipped(q.sub(-.031,-9.465),10.028,14.563,top,9.177,roof,linen,l,.697)
 q.beam([0,6.266,-15.567],[0,5.761,-18.496],.153,8.341,lead,M.ROOF)
 const bay=q.sub(-2.003,-2.769)
 profile(bay,[[-2.438,6.277],[.009,7.942],[2.417,6.277]],4.525,roof,slate,linen,l,M.SHAKE,M.ROOF,.693)
 bay.box(0,6.205,.333,4.844,.128,.699,linen,M.PLANK)
 skin(bay,0,-.327,3.671,.659,3.547,6.291,slate,M.SHAKE)
 rankinBay(bay,l,false)
 // On the west the two bays sit directly above one another.
 rankinBay(q.sub(-4.563,-8.919,h),l)
 for(let i of pair){
  rankinLight(bay.sub(i*.841,.018),l,.976,3.438)
  let side=q.sub(i*3.949,-10.042,-i*h)
  side.box(0,3.472,.069,13.566,.124,.158,linen,M.PLANK)
  side.box(0,6.059,.053,13.959,.134,.126,cream,M.PLANK)
  for(let u of (i<0?[-5.218,-2.444,4.116]:[-4.26,-1.151,2.003,5.123])){
   rankinLight(side.sub(u,.035),l,1.091,3.366)
   rankinLight(side.sub(u,.037),l,1.102,.81,1,true)
  }
  for(let z of [-6.531,6.456])downspout(side,z,.089,6.148,cream,l,.513)
 }
 const panel=q.sub(2.073,-3.318)
 rankinLight(panel.sub(.172,.079),l,1.031,3.409)
 panel.box(0,3.441,-.015,3.838,.157,.221,cream,M.PLANK)
 panel.box(1.827,4.819,-.019,.159,2.777,.156,cream,M.PLANK)
 // A screen door and inner panel set at different angles. The little
 // square light remains visible through the open dark screen.
 let door=q.sub(1.363,-3.222,0,.856)
 door.box(0,1.102,.109,1.267,2.197,.249,iron,M.PLANK)
 door.box(0,1.054,.247,1.081,2.091,.069,dark,M.PLANK)
 door.box(-.02,1.431,.294,.508,.56,.064,old,M.PLANK)
 for(let s of pair)door.box(.56*s,1.107,.312,.108,2.239,.157,cream,M.PLANK)
 door.box(0,2.239,.316,1.372,.095,.166,cream,M.PLANK)
 door.front(-.02,1.424,.339,.394,.427,0xc0ac83,M.BLINDS,[0,0,1,1])
 if(l){
  door.box(.377,1.041,.32,.06,.188,.057,brass,M.METAL)
  let screen=door.sub(-.58,.275,1.395)
  for(let x of [0,.395,1.048])screen.box(x,1.065,0,.071,2.085,.066,iron,M.PLANK)
  for(let y of [.067,.572,1.978])screen.box(.519,y,0,1.087,.086,.066,iron,M.PLANK)
  door.box(.766,1.544,.237,.149,.396,.091,0x594336,M.PLANK)
  for(let [j,v]of [...'471'].entries())sign(door,.768,1.655-j*.121,.29,.091,.105,v,cream,'Fraunces',650,0)
  sconce(door,.777,1.032,.22,l)
 }
 slider(q.sub(3.046,-3.295),l,0,2.437,.026,1.51,.799,2,cream,.771,0x998a73)
 const porch=q.sub(.021,.02)
 ridgeHip(q.sub(.055,.288),9.837,5.643,2.712,3.129,4.043,roof,linen,l)
 q.box(.048,3.018,-1.626,9.468,.145,3.637,linen,M.PLANK)
 q.box(.036,3.111,.208,9.565,.117,.211,cream,M.PLANK)
 shade471(porch,l)
 landing(q.sub(1.654,.099),l,1.899,1.449,.956,5,0x88917f)
 for(let s of pair){
  const u=1.651+s*1.068
  q.beam([u,1.386,-.096],[u,.67,1.573],.118,.213,linen,M.PLANK)
  q.beam([u,1.034,-.078],[u,.359,1.538],.556,.181,pewter,M.CLAP)
  q.box(u,.433,1.516,.194,.692,.157,cream,M.PLANK)
  q.box(u,.824,1.509,.249,.104,.237,linen,M.PLANK)
 }
 const back=q.sub(.082,-17.924,pi)
 transomDoor(back.sub(-1.479,.02),0,.747,navy,cream,l)
 for(let s of pair)sash(back,s*1.807,4.687,.031,2.084,1.316,3,linen,l,1)
 if(l){
  sash(back,1.881,1.998,.076,2.46,1.747,3,linen,l,1)
  landing(back.sub(-1.471,.124),l,1.529,1.264,.777,4,base)
 }
 const drive=new Frame(b,466.598,541.892,-.0122)
 drive.flat(0,.144,0,2.507,26.163,0x998968,M.CONCRETE)
 for(let j=-5;j<6;j++)drive.flat(0,.146,j*2.123,2.439,.023,0x746754)
 curbGate(q.sub(-6.119,-19.263),l,2.815,1.373,wood)
 q.flat(.465,.131,2.974,10.392,5.38,soil,M.SOIL)
 pave(q.sub(1.667,1.541),1.384,4.216,.146,0xa48d73,M.CONCRETE,4)
 border(q.sub(-2.11,.676),l,4.846,.837,.734,0x425828,0,47118,true)
 border(q.sub(4.773,2.431),l,3.873,2.973,1.436,leaf,0,47129)
 border(q.sub(6.137,-7.44,-h),l,19.76,1.512,1.76,laurel,0,47132,true)
 if(l){
  gardenTree(q,5.291,.85,4.317,1.456,0xa13c2a,47117,l)
  gardenTree(q,3.939,3.27,2.013,.923,0x4d6033,47122,l)
  for(let j=0;j<26;j++){
   let x=R.b(-4.711,.413),z=R.b(1.437,4.772)
   if(j%4)tuft(q,x,.131,z,.229,.242,R.pick([0x805f32,0x838039,0x676735]),R)
   else bush(q,x,.141,z,R.b(.241,.547),R.b(.231,.494),0x546528,R,l)
  }
 }
}


// One story above a raised base. A low stucco wing faces Channing,
// while the square windows with colored casings front Cowper.
function stuccoLight(p,l,x,y,w,h,n=3,shade=0){
 const q=p.sub(x,.03,0,y)
 q.box(0,0,.019,w+.221,h+.212,.137,blue,M.PLANK)
 q.front(0,0,.10,w,h,0x77908d,M.WINDOW,[0,0,1,1])
 q.box(0,-h/2-.162,.052,w+.467,.131,.284,sage,M.PLANK)
 q.box(0,h/2+.127,.073,w+.386,.137,.256,tint(sage,1.127),M.PLANK)
 if(!l)return
 for(let i=0;i<=n;i++){
  q.box(w*(i/n-.5),0,.143,.102,h+.102,.109,sage,M.PLANK)
  if(i<n&&shade){
   q.front(w*((i+.5)/n-.5),h*(1-shade)/2,.113,w/n-.081,h*shade,0xbdb79f,M.BLINDS,[0,0,1,shade])
  }
 }
 for(let i of pair)q.box(0,i*h/2,.142,w,.067,.109,sage,M.PLANK)
 q.box(0,-.052,.147,w,.075,.095,sage,M.PLANK)
 if(l===2){
  for(let i of pair){
   q.box(w*.394*i,-h/2-.28,.104,.141,.174,.154,sage,M.PLANK)
   q.front((w/2+.074)*i,0,.169,.023,h+.059,tint(blue,1.15))
  }
 }
}
function tiles(p,l,w,d,run,Y,T){
 ridgeHip(p,w,d,run,Y,T,0xa06b53,0xb28b67,l,M.TILE)
 if(l){
  for(let s of pair){
   const x=s*w*.5
   p.pipe([x,Y+.06,0],[0,T+.075,-run],.101,0x925e49,M.TILE,.093,8)
  }
  const n=Math.round(w/.576)
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   p.box(u,Y-.252,-.386,.126,.147,.742,0xb68b65,M.PLANK)
  }
 }
}
function gate483(q,l){
 const s=q.sub(-8.931,-.026)
 skin(s,0,-4.013,3.033,7.959,.077,3.319,bisque,M.STUCCO)
 s.box(0,3.411,-4.002,3.236,.199,8.315,0xbc936f,M.STUCCO)
 s.box(0,3.511,-3.989,3.269,.072,8.355,0xc1af92,M.STONE)
 s.box(0,1.364,.041,2.671,2.424,.098,dark,M.PLANK)
 s.box(0,1.319,.108,2.503,2.271,.093,0x839085,M.PLANK)
 s.box(0,2.69,.116,2.879,.182,.227,tint(bisque,1.14),M.STUCCO)
 if(l){
  for(let j=0;j<5;j++)s.box(.618*(j-2),1.328,.184,.062,2.278,.062,sage,M.PLANK)
  for(let y of [.329,1.127,1.91,2.339])s.box(0,y,.173,2.502,.073,.067,sage,M.PLANK)
  for(let j=0;j<4;j++)s.front(.618*(j-1.5),2.128,.173,.482,.303,0x635f52,M.WINDOW)
  s.box(0,1.087,.227,.182,.046,.052,iron,M.METAL)
  sconce(s,-1.449,2.372,.101,l)
  sconce(s,1.446,2.377,.098,l)
 }
 s.flat(0,.142,3.033,2.844,6.151,0xb09f83,M.CONCRETE)
 for(let j=1;j<3;j++)s.flat(0,.146,2.022*j,2.826,.027,0x746551)
}
function porch483(q,l){
 const p=q.sub(-.373,-.117)
 p.box(0,.746,-1.524,3.178,1.378,3.221,plaster,M.STUCCO)
 p.box(0,1.448,-1.536,3.148,.134,3.237,0x996349,M.TILE)
 p.box(0,4.372,-1.433,3.759,.601,3.345,bisque,M.STUCCO)
 p.beam([0,4.71,.213],[0,5.243,-3.054],.192,4.635,0xa66f55,M.TILE)
 p.box(0,4.636,.271,4.513,.158,.211,plaster,M.STUCCO)
 p.box(0,4.296,.273,3.926,.134,.21,plaster,M.STUCCO)
 for(let s of pair){
  let x=1.496*s
  p.box(x,2.763,-.243,.303,2.59,.599,bisque,M.STUCCO)
  p.box(x,2.042,-.198,.518,1.061,.666,plaster,M.STUCCO)
  p.box(x,2.586,-.184,.562,.129,.703,sage,M.STONE)
  p.box(x,3.913,-.202,.453,.193,.674,plaster,M.STUCCO)
  if(l){
   p.beam([x,3.534,.029],[x-.413*s,4.078,.029],.194,.213,plaster,M.STUCCO)
   p.box(x-.179*s,4.005,.013,.542,.214,.262,plaster,M.STUCCO)
  }
  p.box(s*1.424,1.906,-1.597,.158,.854,2.711,bisque,M.STUCCO)
  p.box(s*1.424,2.348,-1.58,.249,.125,2.674,sage,M.PLANK)
 }
 const d=p.sub(.036,-2.638,0,1.515)
 transomDoor(d,0,0,timber,sage,l,3)
 if(l){
  for(let x of [-.97,.97])stuccoLight(d,l,x,1.233,.432,1.661,1)
  p.pole(0,-.938,3.724,.406,.021,iron,M.METAL)
  p.pole(0,-.936,3.415,.321,.112,0xead49a,M.GLOW,.171,7)
  p.pole(0,-.936,3.723,.087,.188,iron,M.METAL,.064,7)
  p.box(1.511,3.242,.101,.374,.166,.064,sage,M.PLANK)
  sign(p,1.511,3.25,.139,.306,.104,'483',cream,'Fraunces',702,4)
 }
 landing(p.sub(0,.093),l,2.054,2.353,1.52,8,0xae8062)
 for(let s of pair){
  const x=s*1.108
  p.box(x,.944,.27,.199,1.852,.264,bisque,M.STUCCO)
  p.box(x,.511,2.113,.183,.916,.215,bisque,M.STUCCO)
  p.beam([x,1.436,.221],[x,.384,2.134],.747,.166,bisque,M.STUCCO)
  p.beam([x,1.883,.094],[x,.873,2.252],.122,.237,sage,M.STONE)
 }
}
function corner483(b,r,l,nav){
 const q=new Frame(b,491.834,548.538,.0025)
 const R=rng(48357)
 if(nav){
  nav.rect(q,-.377,1.139,2.393,2.487,.084)
  nav.rect(q,10.477,-11.994,.121,21.979,.065)
  nav.rect(q,8.59,-1.063,3.865,.131,.058)
  return
 }
 skin(q,-.024,-11.646,13.234,15.894,.092,3.893,bisque,M.STUCCO)
 skin(q,.076,-20.293,5.639,1.684,.064,3.725,bisque,M.STUCCO)
 skin(q,-.022,-3.269,13.301,1.021,.136,4.219,bisque,M.STUCCO)
 skin(q,-4.352,-3.842,5.587,6.947,.053,4.623,bisque,M.STUCCO)
 skin(q,3.778,-3.772,5.743,6.952,.053,4.563,bisque,M.STUCCO)
 const c=0x9d7057
 tiles(q.sub(-.152,-3.466),l,14.561,16.746,5.718,3.884,7.179)
 tiles(q.sub(-4.405,.03),l,6.803,7.629,3.116,4.674,6.064)
 tiles(q.sub(3.839,-.082),l,6.683,7.351,3.173,4.611,6.121)
 q.beam([0,4.615,-17.776],[0,3.608,-21.415],.188,6.017,c,M.TILE)
 // Ridge vents and a chimney just above the Cowper side slope.
 q.box(.648,6.82,-13.127,.768,1.487,.886,0xa16b55,M.BRICK)
 q.box(.648,7.593,-13.126,.916,.159,1.032,0xb88160,M.BRICK)
 q.box(.648,7.722,-13.124,.743,.127,.876,0x836247,M.BRICK)
 for(let s of pair){
  const p=q.sub(s<0?-4.352:3.779,s<0?-.352:-.29)
  stuccoLight(p,l,0,2.967,3.038,1.81,3,.27)
  p.box(0,1.411,.046,5.537,.134,.122,tint(bisque,.879),M.STUCCO)
  for(let x of [-1.643,1.797])sash(p,x,.838,.043,.933,.583,2,sage,l,1)
  p.box(0,4.396,.111,5.788,.169,.271,plaster,M.STUCCO)
  if(l)downspout(p,2.731*s,.119,4.445,0xb6a084,l,.349)
 }
 porch483(q,l)
 gate483(q,l)
 const east=q.sub(6.609,-11.773,-h)
 east.box(0,1.433,.043,15.429,.135,.123,tint(bisque,.928),M.STUCCO)
 east.box(0,3.678,.054,15.538,.201,.246,plaster,M.STUCCO)
 for(let [x,w,y,n]of [[-6.715,1.38,2.653,2],[-2.881,2.371,2.616,3],[.844,1.818,2.664,2],[5.173,2.978,2.768,3]]){
  stuccoLight(east,l,x,y,w,1.503,n,.38)
  sash(east,x,.848,.046,w*.646,.524,2,sage,l,1)
 }
 const end=q.sub(6.647,-2.165,-h)
 stuccoLight(end,l,-.413,2.857,1.716,1.794,2,.096)
 end.box(0,4.364,.041,3.572,.18,.168,plaster,M.STUCCO)
 if(l){
  downspout(east,7.373,.075,3.821,0xb19470,l,.542)
  for(let j=0;j<23;j++)east.box(-7.426+j*.653,3.522,.363,.112,.148,.736,0xb7835c,M.PLANK)
  const west=q.sub(-6.632,-13.481,h)
  for(let x of [-3.413,.35,3.853])stuccoLight(west,l,x,2.623,2.213,1.427,3,.14)
  const rear=q.sub(.065,-21.114,pi)
  boxDoor(rear.sub(1.298,.034,0,.661),l,wood,true)
  landing(rear.sub(1.299,.034),l,1.376,1.166,.676,4)
  stuccoLight(rear,l,-1.153,2.218,1.895,1.456,2,.119)
 }
 // At the back of the vehicles on Cowper a low, open two-bar fence
 // and several hedges wrap the long side yard.
 railFence(q.sub(10.477,-11.994,-h),l,21.979,0xb9a786,.927,2.313,2)
 slats(q.sub(8.599,-1.044),l,3.794,1.139,old,.171)
 q.flat(8.341,.13,-10.731,3.33,18.918,soil,M.SOIL)
 border(q.sub(8.162,-15.485,-h),l,7.683,1.726,1.781,olive,0,48313)
 border(q.sub(8.27,-6.143,-h),l,5.624,.998,.813,leaf,0,48327)
 q.flat(.895,.125,2.801,15.931,6.011,grass,M.GRASS)
 pave(q.sub(-.344,2.358),1.641,3.596,.154,0xbcab91,M.CONCRETE,3)
 for(let [x,z,w,d,t]of [[-4.414,.939,4.944,1.742,1.923],[4.946,1.282,3.033,1.863,1.336],[-4.619,4.363,5.487,1.343,1.565],[3.64,3.798,2.653,1.252,1.26]]){
  border(q.sub(x,z),l,w,d,t,leaf,0,x*482,true)
 }
 if(l){
  for(let i=0;i<25;i++){
   let x=R.b(1.509,6.367),z=R.b(1.823,3.111)
   tuft(q,x,.133,z,.306,.246,R.pick([0x646d37,0x778343,0x5d6746]),R)
  }
  pots(q,-1.778,1.516,R,l,.764,0x99522d)
  cart(east.sub(6.995,.965,.013),l,0x435a57)
 }
}
export const channingEast={50675:rankin471,55909:corner483}
