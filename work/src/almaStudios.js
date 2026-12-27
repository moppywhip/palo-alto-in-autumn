// The L-shaped building is three addresses. Street numbers on this
// stretch of Alma increase to the south. North is toward Addison.
import {Frame} from './mesh.js'
import {M,pi,round,min,tint,rng} from './palette.js'
import {openings,letters} from './eastMasonry.js'
import {iron,paper,silver,pane,shade} from './millwork.js'
import {glazing,room,entry} from './display.js'
import {pic,sign,textFit} from './atlas.js'
import {bush,tuft} from './garden.js'

const floor=.152,deck=1.134,run=.281,rise=(deck-floor)/6
const stairStart=770.115,landing=stairStart-6*run
const brown=0xb7a18c,trim=0xaa947f,reed=0xc1ab97,shadow=0x655444,concrete=0xb9ad95
const alley=-132.102,lot=-142.532,first=718.259,split=758.09,end=773.372

export function almaWalls(g){
 const f=new Frame(null)
 g.rect(f,(lot+alley)/2,(split+end)/2,alley-lot,end-split,.048)
 g.rect(f,(lot-133.359)/2,(first+split)/2,-133.359-lot,split-first,.07)
 g.poly([lot,759.665,-157.83,759.665,-157.83,765.241,-157.01,765.241,-157.01,767.077,-154.918,767.077,-154.918,769.551,lot,769.551],.065)
 g.wall(-156.971,767.061,-156.971,landing,.078)
 g.wall(-156.971,landing,-156.401,landing,.08)
 for(let x of [-156.401,-154.961])g.wall(x,landing,x,stairStart,.065)
}
export function almaGrade(x,z){
 if(z>=767&&z<=stairStart&&x> -156.485&&x< -154.91)return floor+rise*min(6,Math.ceil((stairStart-z)/run))
 if((x>=-161.56&&x<=lot&&z>=758.11&&z<773.325)||(x>-144.67&&x<lot&&z>716&&z<758.11))return floor
 return null
}
export function almaStudios(b,rec,l){
 const f=new Frame(b)
 // The pavers run continuously around the basement wing to the
 // glazed former vehicle door, with no curb at the porch.
 f.flat((lot-161.56)*.5,floor,765.718,lot+161.56,15.214,0xb8ac9b,M.HERRINGBONE,[-64,0,-63,1])
 for(let v of [761.205,764.11,767.021]){
  f.flat(-159.581,.158,v,3.762,.083,0xeee3cd,M.WHITELINE)
  f.box(-158.661,.228,v-1.392,.179,.153,1.453,v>765?0x666e73:concrete,M.CONCRETE)
 }
 f.box(-157.89,.223,768.174,.183,.159,1.477,0x4582a1,M.CONCRETE)
 frontOffice(f,l)
 workrooms(f,l)
}

// 1027 A. Double-hung wood sashes. The tall lights at the corner
// are above a half-basement. Blinds vary with the occupant and sun.
function sash(q,l,id='',raised=.036){
 const w=q.w,b=q.s,t=q.h,h=t-b,y=(b+t)/2
 const glass=0xc7d4c6,casing=0xb6a089
 pane(q,0,w,b,t,1,trim,M.WINDOW,l,0,y+.04,.049,glass)
 if(!l)return
 for(let s of [-1,1]){
  q.box((w+.052)*s/2,y,.106,.082,h+.112,.059,casing,M.VINYL)
  q.box(0,y+s*h*.5,.068,w,.049,.086,trim,M.VINYL)
 }
 q.box(0,t+.026,.115,w+.144,.077,.062,casing,M.VINYL)
 q.box(0,b-.046,.105,w+.18,.067,.16,trim,M.VINYL)
 q.front(0,b-.105,.122,w+.033,.059,shadow,M.VINYL)
 if(l===2){
  const sh=(1-raised)*h-.092
  q.front(0,t-.051-sh*.5,.016,w-.082,sh,id?0xc6beab:0xcac2b2,M.FABRIC,null,[.98,.96,.83,.78])
  for(let i=.083;i<sh;i+=.055)
   q.front(0,t-i,.024,w-.094,.014,0xa29583,M.METAL)
  q.box(.31*w,(t+b)/2,.052,.009,h*.872,.009,reed)
 }
 if(id)sign(q,0,t-.262,.109,w-.052,.211,id,paper,'Sans',590,4)
}
function notices(v,l){
 if(!l)return
 v.box(0,2.447,.036,.237,.347,.04,0x125999,M.METAL)
 v.box(0,1.603,.021,.404,.53,.034,paper,M.METAL)
 if(l===2){
  v.front(0,2.453,.064,.221,.328,0xffffff,M.SIGN,pic('alma-access',134,195,(c,w,h)=>{
   c.fillStyle='#155da0';c.fillRect(0,0,w,h)
   c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=8
   c.beginPath();c.arc(42,18,10,0,2*pi);c.fill()
   c.beginPath();c.moveTo(40,18);c.lineTo(47,71);c.lineTo(83,71);c.lineTo(98,102);c.lineTo(110,95);c.moveTo(45,51);c.lineTo(73,51);c.stroke()
   c.beginPath();c.arc(49,81,32,.124,4.23);c.stroke()
   for(let [i,t] of ['PARKING','ONLY','MINIMUM','FINE $250'].entries())textFit(c,t,w*.5,128+17*i,w-9,16,'Sans',670,'#fff',7)
  }))
  v.front(0,1.604,.043,.401,.529,0xffffff,M.SIGN,pic('alma-notice',180,228,(c,w,h)=>{
   c.fillStyle='#f6f5ea';c.fillRect(0,0,w,h)
   c.strokeStyle='#121c21';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6)
   for(let [i,t] of ['UNAUTHORIZED VEHICLES','PARKED IN DESIGNATED','ACCESSIBLE SPACES','WITHOUT A PLACARD','OR LICENSE PLATE','WILL BE TOWED','AT OWNER’S EXPENSE'].entries())
    textFit(c,t,w/2,21+29*i,w-21,18,'Narrow',735,'#23283a',5)
  }))
 }
}

function stoop(f,l){
 let q=f.sub(-155.674,landing),w=1.457
 // Six successive risers and a short rail return to the wall.
 q.box(-.268,deck*.5,-.676,1.986,deck,1.36,0xab9980,M.CONCRETE)
 q.box(-.267,deck-.015,-.691,1.965,.04,1.362,0x968675,M.CONCRETE)
 for(let j=0;j<6;j++){
  const h=deck-rise*j
  q.box(0,(h+.071)/2,(j+.5)*run,w,h-.071,run+.002,0x9b856f,M.STUCCO)
  q.box(0,h-.002,(j+.51)*run,w+.027,.036,run+.04,0xad9a82,M.CONCRETE)
  if(l)q.flat(0,h+.019,(j+.91)*run,w-.035,.045,0x6c6257,M.METAL)
 }
 for(let s of [-1,1]){
  let x=.734*s,z=run*6
  q.box(x,.193,z/2,.121,.187,z,trim,M.STUCCO)
  q.beam([x,deck+.088,-.009],[x,.291,z+.02],.137,.133,reed,M.VINYL)
  for(let e of [-.062,.062])q.b.tri(q.p(x+e,.27,0),q.p(x+e,deck+.11,0),q.p(x+e,.28,z),trim,M.STUCCO,[Math.sign(e),0,0])
 }
 const left=-.732
 q.box(-1.275,.92,-.661,.116,1.58,1.416,brown,M.STUCCO)
 q.box(-.976,.931,0,.623,1.62,.122,brown,M.STUCCO)
 q.box(left,1.642,0,.121,3.136,.122,trim,M.VINYL)
 q.box(-1.276,1.675,-.633,.121,3.063,.113,trim,M.VINYL)
 q.beam([left,deck+.908,0],[left,.989,1.716],.087,.081,reed,M.VINYL)
 q.box(left,.696,1.645,.109,1.062,.116,trim,M.VINYL)
 q.box(-.998,deck+.904,.006,.617,.087,.085,reed,M.VINYL)
 q.box(-1.276,deck+.904,-.669,.092,.082,1.417,reed,M.VINYL)
 if(!l)return
 for(let j=1;j<12;j++){
  const u=j/12
  q.box(left,deck+.506-u*1.039,u*1.665,.044,.785,.05,trim,M.VINYL)
  q.box(-1.278,deck+.723,-1.32*u,.041,.352,.048,trim,M.VINYL)
 }
 for(let j=1;j<=4;j++)q.box(left-j*.11,deck+.715,0,.041,.352,.04,trim,M.VINYL)
 for(let side of [-1,1]){
  let x=.579*side
  q.pipe([x,deck+.919,-.13],[x,1.106,1.783],.021,reed,M.METAL)
  if(side===1){
   for(let z of [.09,1.58])q.pipe([x,deck+.855-.482*z,z],[x+.162,deck+.855-.482*z,z],.019,reed,M.METAL)
  }else{
   q.pole(x,1.783,.16,.952,.021,reed,M.METAL)
   q.pipe([x,deck+.922,-.137],[x-.116,deck+.922,-.131],.02,reed,M.METAL)
  }
 }
 q.flat(.021,.157,1.985,.973,.509,0x46423a,M.FABRIC)
}

function gable(f,from,to,center,span,top,fall,rafters,l){
 let w=to-from,R=span/2,y=top-fall,rise=fall/R
 let q=f.sub(from,center)
 for(let s of [-1,1]){
  let a=q.p(0,top,0),b=q.p(w,top,0),c=q.p(w,y,s*R),d=q.p(0,y,s*R)
  q.b.quad(a,b,c,d,0x857b6e,M.ROOF,[0,1/Math.hypot(rise,1),s*rise/Math.hypot(rise,1)])
  q.b.quad(q.p(0,top-.078,0),q.p(w,top-.078,0),q.p(w,y-.078,s*R),q.p(0,y-.078,s*R),0x79604e,M.VINYL,[0,-.974,-s*.22])
  q.box(w*.5,y-.074,s*R,w+.058,.167,.093,trim,M.VINYL)
  q.box(w*.5,y-.01,s*(R+.043),w+.048,.046,.053,reed,M.METAL)
  for(let x of [-.013,w+.013])q.beam([x,top-.055,0],[x,y-.055,R*s],.109,.16,trim,M.VINYL)
  if(!l)continue
  let n=round((w-.092)/rafters)
  for(let j=0;j<n;j++){
   const x=(j+.519)*w/n
   q.beam([x,y-.124+.787*rise,s*(R-.787)],[x,y-.124,s*R],.09,.124,brown,M.VINYL)
  }
 }
 q.box(w/2,top+.016,0,w+.063,.059,.146,shadow,M.ROOF)
}

function frontOffice(f,l){
 // Chamfer-free walls. Each of the porch steps back on a different
 // axis from the offset of the small ground-level storefront.
 let e=3.678,door=767.077,south=769.551,north=759.665
 let q=f.sub(-154.918,south),w=lot+154.918
 let windows=openings(q,w,0,e,brown,M.STUCCO,[
  [.342,1.111,1.937,3.18],[1.689,2.442,1.943,3.184],
  [3.88,4.73,2.549,3.034],[7.586,8.344,1.958,3.173]],.087)
 for(let [i,v] of windows.entries())sash(v,l,'',i<1?.278:i===2?.88:.048)
 q.box(w/2,1.075,-.008,w+.052,.055,.155,reed,M.VINYL)
 q.box(w/2,.846,-.01,w-.033,.197,.095,trim,M.STUCCO)
 for(let [i,u]of [1.33,3.782,6.035,7.822,9.719,11.606].entries()){
  q.front(u,.474,.023,.316,.636,i===0?0x2b2121:0x594942)
  if(!l)continue
  for(let s of [-1,1])q.box(u+s*.176,.473,.038,.053,.658,.065,shadow,M.VINYL)
  q.front(u,.502,.049,.281,.569,0x676960,M.BLINDS)
  q.box(u,.821,.057,.431,.084,.108,trim,M.VINYL)
 }
 // Galvanized conductor through to the rear ceiling, main line,
 // red valve wheel, paired hose taps and two small utility vents.
 if(l){
  for(let u of [.074,10.51]){
   q.pipe([u,3.31,.052],[u,3.53,.526],.031,trim,M.METAL)
   q.pole(u,.052,.328,3.019,.03,reed,M.METAL)
   q.pole(u,.053,.525,.239,.033,0x9b291e,M.METAL)
   q.pipe([u,.357,.052],[u,.182,.256],.036,shadow,M.METAL)
  }
  q.pipe([.259,.816,.103],[.868,.816,.11],.022,0x746353,M.METAL)
  for(let u of [.278,.631,.861]){
   q.pole(u,.117,.159,.684,.022,0x74655d,M.METAL)
   q.pipe([u,.826,.09],[u,.826,.242],.024,silver,M.CHROME)
   q.disk(u,.826,.258,.052,.052,0x982c16,M.METAL,9)
  }
  q.pole(4.787,.05,.187,3.41,.016,shadow,M.METAL)
 }
 q=f.sub(-154.918,door,pi/2)
 windows=openings(q,south-door,0,e,brown,M.STUCCO,[[.252,1.032,1.958,3.178],[1.38,2.16,1.956,3.18]],.103)
 for(let [j,v]of windows.entries())sash(v,l,j?'':'1027A')
 notices(q.sub(2.332,.02),l)
 q.box(1.202,1.076,-.005,2.563,.064,.163,reed,M.VINYL)

 q=f.sub(-157.01,door)
 const [panel]=openings(q,2.092,0,e,brown,M.STUCCO,[[.812,1.837,deck,3.196]],.166)
 pane(panel,0,1.012,deck,3.196,3,trim,M.WINDOW,l,0,1.38,.044,0xd7cfc0)
 if(l){
  panel.box(0,1.252,.024,1.02,.226,.08,reed,M.VINYL)
  for(let i=1;i<6;i++)panel.box(0,1.369+i*.302,.041,.972,.029,.064,reed,M.VINYL)
  panel.box(.384,2.158,.089,.044,.267,.032,shadow,M.METAL)
  panel.ball(.384,2.158,.145,.046,0xba9563,M.CHROME)
  panel.box(.597,2.284,.187,.061,.073,.048,reed,M.METAL)
  panel.box(.594,2.284,.215,.04,.045,.012,0x6c5a47)
 }
 f.sub(-157.01,765.241,pi/2).front(.918,e/2,.002,1.836,e,brown,M.STUCCO)
 f.sub(-157.83,765.241).front(.41,1.74,.002,.82,3.48,brown,M.STUCCO)
 stoop(f,l)
 // Short porch projection between the two front walls. Low beam,
 // fascia and paired downlights sit below the principal soffit.
 q.box(.553,3.349,.813,3.473,.125,1.788,trim,M.VINYL)
 q.box(.543,3.293,1.604,3.425,.183,.134,reed,M.VINYL)
 if(l){
  q.box(1.327,3.266,.527,.305,.082,.273,shadow,M.METAL)
  q.disk(1.326,3.245,.687,.103,.034,0xffe5be,M.GLOW)
  for(let u=-.886;u<2.267;u+=.516)q.box(u,3.302,.917,.094,.105,1.691,trim,M.VINYL)
 }
 q=f.sub(-157.83,north,pi*.5)
 const [left,right]=openings(q,765.241-north,0,3.546,brown,M.STUCCO,[
  [1.02,2.017,.161,2.485],[2.077,4.985,.668,2.48]],.098)
 pane(left,0,left.w,.167,2.48,1,trim,M.WINDOW,l,0,.47,.062,0xa3b7a7)
 pane(right,0,right.w,.67,2.48,1,trim,M.BLINDS,l,0,0,.073,0xdaddcd)
 right.front(0,1.553,.028,right.w-.085,1.725,0xbbc2b8,M.VINYL,null,[.983,.977,.799,.806])
 left.front(0,1.346,.027,left.w-.137,1.753,0x799083,M.MATTE)
 right.box(0,.626,.071,right.w+.157,.072,.165,reed,M.VINYL)
 shade(q,3.002,2.753,4.564,.006,1.067,0x2e2c2e,l,'','Sans',0,.401,.182)
 if(l){
  left.box(.379,1.147,.104,.128,.19,.127,shadow,M.METAL)
  q.box(5.012,.211,.725,.182,.168,1.57,0xd2c3a9,M.CONCRETE)
  for(let x of [1.756,3.633,4.896])q.pipe([x,3.377,.495],[x,3.295,.611],.05,0xede4d2,M.METAL,.079)
 }
 q=f.sub(lot,north,pi)
 q.front((lot+157.83)/2,e/2,0,lot+157.83,e,brown,M.STUCCO)
 for(let i=0;i<4;i++){
  let x=2.074+3.462*i
  pane(q,x,1.473,1.82,3.09,2,trim,M.BLINDS,l,.021,2.394,.071)
 }
 // The two wings have dissimilar eaves and roof heights. The lower
 // flat fascia on Alma overlaps only the northern half of the gable.
 const ridge=764.592
 gable(f,-155.529,lot-.016,ridge,11.09,4.645,1.119,.548,l)
 const endwall=f.sub(-154.921,north,pi*.5)
 endwall.b.tri(endwall.p(0,3.663,0),endwall.p(south-north,3.663,0),endwall.p(ridge-north,4.623,0),brown,M.STUCCO,[-1,0,0])
 endwall.front(3.706,3.623,0,7.412,.127,brown,M.STUCCO)
 f.box(-156.535,3.519,762.251,3.674,.138,6.776,brown,M.VINYL)
 f.box(-156.542,3.606,762.25,3.716,.061,6.819,reed,M.ROOF)
 if(l){
  for(let x of [-155.008,-155.819,-156.642,-157.562])f.box(x,3.424,765.437,.096,.134,.527,trim,M.VINYL)
  f.box(-158.305,3.424,762.181,.109,.139,6.909,reed,M.VINYL)
  f.box(-147.326,4.707,764.99,.452,1.168,.682,0x815642,M.BRICK)
  f.box(-147.326,5.292,764.99,.568,.119,.771,0x656052,M.CONCRETE)
  f.box(-147.326,5.461,764.99,.45,.239,.547,iron,M.METAL)
 }
}

const clay=0xc0ad92,oyster=0xcfc4b1,zinc=0x8d8a7a,green=0x3a504b
function roofVent(v,l){
 v.box(0,.426,0,1.031,.867,1.692,0xa39d90,M.METAL)
 v.box(0,.872,0,1.149,.081,1.777,0xccc8bc,M.METAL)
 if(!l)return
 for(let s of [-1,1]){
  let q=v.sub(s*.52,0,-s*pi/2)
  q.front(0,.51,.009,1.44,.527,0x464e4b)
  for(let j=0;j<7;j++)q.box(0,.296+j*.071,.026,1.46,.023,.061,silver,M.METAL)
 }
 v.pole(0,0,.904,.025,.361,0x54534b,M.METAL)
 v.pole(0,0,.928,.024,.104,zinc,M.METAL)
}
function skylight(v,l){
 v.box(0,.078,0,1.018,.161,3.247,silver,M.METAL)
 v.box(0,.162,0,.946,.091,3.146,0x9baca1,M.GLASS)
 if(l){
  for(let j=-3;j<=3;j++)v.box(0,.203,j*.531,1.074,.055,.055,0xf0e8d6,M.METAL)
  v.box(0,.204,0,.043,.049,3.15,silver,M.METAL)
 }
}
function annex(f,l){
 const q=f.sub(lot,split,pi/2)
 // The white glass sectional behind the cottage, opening across
 // the south court. Reflections slide past a small desk and shelves.
 let [v]=openings(q,end-split,0,4.174,brown,M.STUCCO,[[11.734,14.947,floor,3.057]],.178)
 room(v,v.w+.039,3.352,3.56,0xded9ca,0x968474,paper,floor)
 glazing(v,0,v.w,floor,3.03,4,0xd3d0c9,l,0,0,.048,.414)
 for(let i=0;i<6;i++)v.box(0,.159+i*.579,0,v.w+.023,.049,.102,0xc6c9bf,M.METAL)
 v.box(0,.287,0,v.w,.127,.119,0xb5bcb6,M.METAL)
 v.box(0,2.673,-.093,v.w,.556,.015,0xb3baab,M.FABRIC)
 if(l){
  v.box(-.064,.938,-1.608,1.944,.059,.933,0xbc8c59,M.PLANK)
  for(let s of [-1,1])v.box(.823*s-.076,.505,-1.597,.062,.829,.761,0xa57e54,M.PLANK)
  v.box(.376,1.321,-1.709,.61,.391,.067,iron,M.METAL)
  v.pole(.376,-1.728,.959,.301,.031,silver,M.METAL)
  v.box(.376,.987,-1.728,.262,.034,.181,silver,M.METAL)
  for(let i=0;i<4;i++)v.box(-.716,1.197+i*.351,-3.336,1.365,.037,.29,0x9a835e,M.PLANK)
 }
 f.sub(alley,end,-pi/2).front((end-split)/2,2.087,0,end-split,4.174,brown,M.STUCCO)
 f.sub(alley,split,pi).front(.635,2.087,0,1.271,4.174,brown,M.STUCCO)
 const a=f.sub(lot,end)
 a.front((alley-lot)/2,2.087,0,alley-lot,4.174,brown,M.STUCCO)
 a.box(5.25,4.212,0,10.583,.138,.311,reed,M.METAL)
 a.flat(5.211,4.163,-7.637,10.529,15.319,0xd6d1c5,M.GRAVEL)
 a.box(5.224,2.869,.159,10.505,2.559,.274,0x526343,M.MOSS)
 if(l){
  const r=rng(215.273)
  for(let u=.212;u<10.47;u+=.276){
   bush(a,u,3.57,.291,r.b(.38,.561),r.b(.627,.97),r.pick([0x6c8036,0x727c41,0x70823e]),r,l)
  }
  a.pole(.481,.134,.111,3.591,.075,zinc,M.METAL)
  q.box(11.221,1.255,.035,.186,.216,.116,0x40413f,M.METAL)
 }
}

function westBay(f,w,l,firstSuite){
 const [gl,door,hi]=openings(f,w,0,3.987,clay,M.STUCCO,[
  [.562,w*.479,.398,2.886],[w*.516,w*.516+1.103,.161,2.847,.286],
  [w*.516+1.154,w-.31,.86,2.839]],.138)
 pane(gl,0,gl.w,.408,2.879,3,green,M.BLINDS,l,0,2.343,.047,0xbcd0c9)
 pane(door,0,1.09,.169,2.85,1,green,M.WINDOW,l,0,2.366,.069,0xc3ccbd)
 pane(hi,0,hi.w,.87,2.829,2,green,M.BLINDS,l,0,2.356,.052,0xcecdc1)
 door.box(0,.332,.034,1.094,.315,.117,green,M.METAL)
 gl.box(0,.393,.076,gl.w+.111,.122,.232,reed,M.STONE)
 hi.box(0,.824,.096,hi.w+.074,.131,.193,reed,M.STONE)
 if(firstSuite)sign(door,0,2.591,.079,.716,.192,'1019',paper,'Sans',546,9)
 f.box(w*.5,3.562,.146,w-.15,.127,.52,tint(clay,.812),M.METAL)
 if(!l)return
 f.box(w*.5-.214,3.436,.082,.304,.226,.164,iron,M.METAL)
 f.front(w*.5-.214,3.409,.174,.241,.12,0xffe2b5,M.GLOW)
 f.box(w*.472,1.212,.026,.166,.257,.067,green,M.METAL)
 f.box(w*.472,1.229,.069,.088,.041,.016,0xccccac)
 door.pole(.415,.133,.978,.459,.021,silver,M.CHROME)
 for(let y of [1,1.413])door.pipe([.416,y,.021],[.416,y,.136],.017,silver,M.CHROME)
 f.box(.232,.141,.408,.247,.079,.574,concrete,M.CONCRETE)
 f.pole(.215,.091,.174,3.479,.059,zinc,M.METAL)
}

// Roof lights, flues and the offset service yard use the measured
// positions. The partitions in the long west wall are estimates.
function workrooms(f,l){
 annex(f,l)
 let q=f.sub(lot,first,pi/2),w=split-first
 f.flat(lot-1.068,.148,737.046,2.14,42.09,0xb6ac96,M.AGGREGATE)
 for(let [left,right]of [[0,8.135],[8.135,16.161],[16.161,24.67],[24.67,32.128],[32.128,w]])
  westBay(q.sub(left,0),right-left,l,left===24.67)
 let a=f.sub(-133.359,first,pi),t=-133.359-lot
 let [gl,v,d]=openings(a,t,0,3.987,clay,M.STUCCO,[
  [.883,3.703,.729,2.863],[4.186,5.802,.15,2.886,.544],[6.194,t-.351,.585,2.882]],.19)
 for(let u of [gl,d]){
  pane(u,0,u.w,u.s,u.h,3,green,M.BLINDS,l,0,2.421,.058,0xd1dad0)
  u.box(0,u.s-.052,.163,u.w+.186,.087,.323,oyster,M.STONE)
 }
 room(v,v.w+.026,3.06,2.774,0xe5dbc7,0xa59f93,paper,.148)
 entry(v,0,0,v.w,2.858,green,l,'',true,2.379)
 letters(a,1.325,3.318,.036,1.163,.373,'100',green,'Sans',553,19)
 a.box(4.976,3.112,.417,2.026,.125,1.167,green,M.METAL)
 if(l)for(let u of [4.153,5.818])a.pipe([u,3.801,.019],[u,3.166,.908],.015,zinc,M.METAL)
 let rear=f.sub(-133.359,split,-pi*.5)
 rear.front(w/2,3.987/2,0,w,3.987,clay,M.STUCCO)
 for(let j=0;j<5;j++){
  let u=4.597+j*7.87
  pane(rear,u,3.735,2.036,2.958,4,green,M.BLINDS,l,.012,0,.06)
  rear.box(u-2.633,1.337,.023,1.112,2.402,.071,0x857966,M.METAL)
  if(!l)continue
  rear.box(u-2.978,1.277,.127,.22,.056,.098,silver,M.METAL)
  rear.box(u-2.503,2.594,.184,1.64,.089,.571,0x6b6355,M.METAL)
  rear.pole(u+1.994,.055,.155,3.932,.055,0x8b8271,M.METAL)
  for(let y of [.726,2.43,3.498])rear.box(u+1.997,y,.037,.151,.044,.171,silver,M.METAL)
 }
 rear.box(1.973,1.248,1.427,3.761,2.334,3.012,0x746c5d,M.CLAP)
 rear.box(1.974,2.454,1.478,3.916,.113,3.112,0x968a79,M.METAL)
 q.flat(w*.5,3.943,-t*.5,w,t,0xd3d1c6,M.GRAVEL)
 for(let z of [0,-t])q.box(w*.5,4.005,z,w+.186,.136,.204,oyster,M.METAL)
 for(let x of [0,w])q.box(x,4.031,-t*.5,.157,.142,t+.17,tint(oyster,1.043),M.METAL)
 for(let z of [723.75,730.14,736.651,743.096,749.581])skylight(f.sub(-137.997,z,0,3.944),l)
 skylight(f.sub(-138.361,756.126,pi/2,3.941),l)
 for(let z of [721.24,725.634,744.341,751.742])roofVent(f.sub(-136.509,z,0,3.941),l)
 if(!l)return
 const r=rng(100)
 a.flat(4.81,.153,3.103,2.519,6.209,0xb9b29f,M.CONCRETE)
 for(let u of [.093,6.335]){
  a.box(u+1.199,.159,.442,2.41,.081,.815,0x695134,M.SOIL)
  for(let j=0;j<7;j++)tuft(a,u+.287+j*.297,.197,.519,.417,r.b(.314,.546),0x6e7942,r)
 }
}
