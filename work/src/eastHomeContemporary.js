// Two adjacent contemporary houses that have quite different silhouettes.
// 838 has a nearly flat upper volume and the little projecting wood bay.
// 846 has a shallow ridge above the white lower flat roofs.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,round,ceil,rng,tint} from './palette.js'
import {profile} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {sign} from './atlas.js'
import {ivy} from './eastBank.js'
import {grille} from './eastMasonry.js'
import {skin,pair,landing,pave,border} from './eastHomeParts.js'
import {drive,slider,siding,rail,cooler,touchpad} from './eastHomeModern.js'
import {bush,pots,gardenTree,tuft} from './garden.js'
import {palmCluster} from './eastHomeEight.js'

const h=pi/2,coal=0x292925,dark=0x45443d,ink=0x303232,chalk=0xdcded6,plank=0xa45f36
const timber=0xb66d3c,teak=0x794831,dust=0x908779,oxide=0x914936,olive=0x58643a
function slab(f,x,z,w,d,y,trim,soffit){
 f.box(x,y-.122,z,w,.144,d,soffit,M.PLANK)
 f.box(x,y-.034,z,w+.034,.129,d+.031,trim,M.METAL)
 f.flat(x,y+.037,z,w-.137,d-.149,0xc9c4b6,M.AGGREGATE)
 for(let s of pair){
  f.box(x,y+.048,z+(d-.055)*.5*s,w,.041,.116,tint(trim,1.09),M.METAL)
  f.box(x+(w-.044)*.5*s,y+.04,z,.102,.041,d,tint(trim,1.09),M.METAL)
 }
}
function cleanGlass(q,l,x,y,z,w,h,n=2,drop=0){
 const p=q.sub(x,z)
 p.front(0,y,.011,w+.163,h+.148,coal)
 slider(p,l,0,y,.049,w,h,n,ink,drop,0x98a29c)
 for(let s of pair)p.box(0,y+h*.5*s,.132,w+.176,.047,.123,ink,M.METAL)
}
function garage(q,l,w,t,c,light=true){
 q.front(0,(t+.18)*.5,.013,w+.194,t+.068,coal)
 for(let s of pair)q.box(s*(w*.5+.069),t*.5,.113,.117,t+.07,.213,c,M.METAL)
 q.box(0,t+.057,.126,w+.261,.128,.251,c,M.METAL)
 let n=light?4:6,height=(t-.207)/n
 for(let j=0;j<n;j++){
  let y=.188+height*(j+.5)
  q.front(0,y,.026,w-.083,height-.073,light?tint(0xa7acaa,1.04-j*.057):tint(c,.844+j*.062),light?M.BLINDS:M.PLANK)
  q.box(0,y-height*.5,.061,w,.082,.073,coal,M.METAL)
  if(l>1)for(let i=0;i<3;i++)q.box((i-1)*w*.25,y,.051,.023,height,.049,tint(c,1.449),M.METAL)
 }
}
export function slats(f,l,w,t,c,step=.139,b=.14){
 for(let j=0,n=Math.max(1,round(w/1.941));j<=n;j++){
  let x=(j/n-.5)*w
  f.box(x,(b+t)/2,0,.113,t-b+.096,.105,coal,M.METAL)
 }
 if(l){
  const k=ceil((t-b)/step)
  for(let j=0;j<k;j++)f.box(0,b+(j+.5)*(t-b)/k,.041,w,.737*(t-b)/k,.047,tint(c,.922+(j*37)%7*.025),M.PLANK)
 }else f.front(0,(t+b)*.5,.025,w,t-b,tint(c,.793),M.PLANK)
 f.box(0,t,.039,w+.043,.054,.091,tint(c,.92),M.METAL)
}
function oakDoor(q,l,number){
 q.front(0,1.554,.018,2.249,2.669,coal,M.METAL)
 cleanGlass(q,l,.747,1.536,.044,.565,2.397,1)
 q.box(-.317,1.536,.061,1.198,2.497,.155,0xa96a3e,M.PLANK)
 if(!l)return
 for(let k=1;k<11;k++)q.front(-.318,.297+.222*k,.147,1.174,.012,teak)
 q.box(.122,1.489,.239,.05,.943,.055,0xc3c1b1,M.METAL)
 for(let y of [1.092,1.9])q.box(.122,y,.182,.042,.047,.136,dark,M.METAL)
 touchpad(q.sub(-1.257,.157),l)
 sign(q,1.467,2.013,.142,.542,.166,String(number),coal,'Sans',638,4)
}
function brightWell(q,w,d,c=0x949790){
 q.box(0,.084,0,w+.084,.178,d+.086,ink,M.METAL)
 q.box(0,.213,0,w,.08,d,0x595953,M.METAL)
 q.flat(0,.264,0,w-.063,d-.077,c,M.GLASS)
}
export function cowper838(b,r,l,nav){
 const f=new Frame(b,494.896,502.683,-h-.0108)
 const w=11.078
 if(nav){
  nav.rect(f,-1.511,.871,3.063,1.677,.069)
  nav.rect(f,-3.923,1.634,.14,6.146,.062)
  nav.rect(f,-1.729,5.688,3.973,.137,.057)
  nav.rect(f,2.891,5.688,1.556,.134,.057)
  nav.rect(f,9.045,2.716,.165,8.167,.063)
  return
 }
 // A tall glazed opening beside the broad lower cladding and metal
 // balcony. The car bay is on the right of the recessed entry.
 skin(f,-.224,-8.726,7.844,17.435,.093,3.838,plank,M.PLANK)
 skin(f,5.315,-9.413,3.642,15.823,.113,3.779,teak,M.PLANK)
 skin(f,6.991,-16.346,1.019,2.033,0,3.391,teak,M.PLANK)
 slab(f,-.226,-8.318,8.579,19.302,3.838,dark,0xba7746)
 slab(f,5.428,-9.164,4.558,17.458,3.786,coal,0xaa7145)
 siding(f.sub(-.201,.018),l,7.827,.217,3.572,plank,.098)
 cleanGlass(f,l,.942,1.783,.053,3.392,3.02,3)
 f.box(.943,2.603,.191,3.548,.082,.089,ink,M.METAL)
 oakDoor(f.sub(-2.186,.056),l,838)
 f.box(-2.255,.196,.82,3.161,.209,1.62,0xaa9f8b,M.CONCRETE)
 garage(f.sub(5.521,-1.464),l,3.065,2.719,0x554238,false)
 // Offset upper floor, with the eastern edge stepped back toward the
 // corner and a projecting bay of vertical redwood over the approach.
 skin(f,.418,-7.344,8.618,12.453,3.597,6.894,0x8f583a,M.PLANK)
 skin(f,5.466,-8.854,3.194,9.382,3.619,6.78,0xa56941,M.PLANK)
 slab(f,.337,-7.591,9.161,13.413,6.979,coal,0x755638)
 slab(f,5.586,-9.236,3.724,10.496,6.93,coal,0x755638)
 skin(f,1.84,-.721,3.952,1.219,3.894,6.759,0x9c542f,M.PLANK)
 siding(f.sub(-1.918,-1.102),l,3.711,3.879,6.849,0x7d4e39,.137)
 siding(f.sub(1.84,-.101),l,3.927,3.931,6.742,0xa66336,.092)
 cleanGlass(f,l,-1.744,5.356,-1.049,3.024,2.695,2,.36)
 cleanGlass(f,l,1.827,5.536,-.069,2.974,1.53,3,.19)
 slab(f,1.877,-.318,4.557,2.229,6.886,coal,teak)
 f.box(-1.721,3.985,-.217,3.752,.113,1.895,tint(dark,1.14),M.METAL)
 rail(f.sub(-1.708,.742),l,3.754,3.995,.992,coal,7)
 for(let s of pair)rail(f.sub(-1.727+1.858*s,-.202,h),l,1.846,3.987,1.002,coal,7)
 for(let [x,z] of [[2.782,-7.181],[1.207,-11.603],[-2.29,-8.042]])brightWell(f.sub(x,z,0,7.012),1.101,1.377)
 const south=f.sub(-4.159,-8.68,h),north=f.sub(7.145,-9.484,-h)
 for(let [x,w] of [[-4.551,3.311],[1.43,4.971],[6.117,2.353]])cleanGlass(south,l,x,1.783,.037,w,2.813,3,.13)
 for(let x of [-4.991,1.047,6.144])cleanGlass(north,l,x,1.756,.028,1.557,1.493,2,.3)
 const high=f.sub(-3.894,-7.339,h)
 for(let x of [-4.297,.038,4.196])cleanGlass(high,l,x,5.331,.031,2.418,1.94,2,.235)
 const west=f.sub(1.711,-17.477,pi)
 cleanGlass(west,l,.224,1.829,.021,8.387,2.979,5)
 cleanGlass(west,l,.776,5.406,-3.853,6.519,2.346,4)
 // A planted wall in the rear well, outside sight from most of Cowper.
 if(l){
  const exterior=west.sub(-5.16,1.811,-h)
  exterior.box(1.726,1.734,0,3.674,3.309,.159,0x304135,M.MOSS)
  ivy(exterior,l,3.517,3.439,u=>.176+.073*cos(u*1.961),838)
 }
 drive(f.sub(5.754,-1.396),3.853,9.631,0x938b79)
 pave(f.sub(-2.021,1.577),1.362,3.098,.147,0xb3a28c,M.CONCRETE)
 pave(f.sub(-.399,4.199),4.538,1.264,.149,0xa99982,M.CONCRETE)
 pave(f.sub(1.141,5.355),1.354,3.314,.147,0xb3a28c,M.CONCRETE)
 slats(f.sub(-1.793,5.687),l,4.034,1.418,teak)
 slats(f.sub(2.952,5.687),l,1.791,1.422,teak)
 slats(f.sub(-3.987,1.314,h),l,7.614,1.869,teak)
 slats(f.sub(8.832,.368,-h),l,11.131,1.534,0x724633)
 if(!l)return
 gardenTree(f,2.04,2.919,3.729,1.462,0x8b7a3b,8382,l)
 border(f.sub(.623,2.431),l,2.796,1.934,1.259,0x5c7334,0xcd825e,8383)
 border(f.sub(-2.514,6.877),l,2.831,1.614,.913,0x4e613c,0,8384)
 border(f.sub(-3.687,.364,h),l,6.945,.915,1.706,0x4a6635,0,8385)
 border(f.sub(3.103,6.779),l,1.443,1.629,.811,0x6f803c,0xd8aa64,8386)
 pots(f,-.117,.853,rng(838),l,1.619,0xde8c59)
}


// This house postdates the city's outline file. The lower roof and
// short gabled volume follow the stepped height field of parcel 120-17-014.
// The initial edge at index 1 looks down the drive to Cowper.
export function install846(data){
 if(data.b.some(r=>r[0]===900846))return
 const ring=[485.828,521.407,495.522,521.394,495.428,510.557,475.214,510.619,475.166,522.298,485.881,522.143]
 data.b.push([900846,0,3.711,3.753,ring,1,15.907,[1],'',null,null,['modern',6,[7.479,-6.412,6.768,[-3.124,.267]],null,[],[]]])
}
export function cowper846(b,r,l,nav){
 const f=new Frame(b,495.473,515.966,-h-.00866)
 if(nav){
  nav.rect(f,1.352,.812,3.594,1.51,.064)
  nav.rect(f,-5.816,.73,.14,11.121,.043)
  nav.rect(f,6.134,-2.612,.168,11.514,.058)
  nav.rect(f,.43,6.58,3.391,.139,.049)
  nav.rect(f,4.836,6.554,2.011,.152,.054)
  nav.rect(f,-3.617,6.488,4.079,.122,.049)
  return
 }
 // The left garage is attached. A separate wood-clad bedroom steps
 // out over the side wall, under the short slope of the upper roof.
 skin(f,-.017,-10.14,10.822,20.272,.106,3.676,0xc9cac3,M.STUCCO)
 skin(f,-5.796,-15.2,.819,10.162,.094,3.713,0xa88b6f,M.STUCCO)
 skin(f,1.14,.171,5.734,.362,.116,3.434,0xb27951,M.PLANK)
 slab(f,0,-9.396,11.907,22.162,3.764,ink,0x956840)
 slab(f,-5.761,-14.879,1.941,11.665,3.819,ink,0x895932)
 siding(f.sub(1.131,.365),l,5.701,.166,3.503,0xb27648,.131)
 garage(f.sub(-3.281,.008),l,3.351,2.719,0x343534,true)
 oakDoor(f.sub(.314,.386),l,846)
 cleanGlass(f,l,3.219,1.83,.415,1.186,2.679,1,.083)
 cleanGlass(f,l,4.692,1.817,.048,.752,2.684,1,.554)
 f.box(.441,.209,.899,3.628,.217,1.481,0xb4ae9e,M.STONE)
 for(let i=0;i<7;i++)f.flat(-4.686+i*1.477,3.561,1.049,.083,.089,0xffe2aa,M.GLOW)
 skin(f,-.207,-12.668,7.241,10.278,3.539,6.533,0xb4b4ac,M.STUCCO)
 skin(f,-1.398,-6.712,5.305,2.441,3.585,6.471,0xe0ddd4,M.STUCCO)
 skin(f,-4.284,-10.184,1.183,3.328,3.738,6.343,0xb27043,M.PLANK)
 const ridge=f.sub(-.227,-7.529)
 profile(ridge,[[-4.221,6.414],[.17,7.445],[4.224,6.467]],10.329,0x65635b,0xbbbcb5,coal,l,M.STUCCO,M.ROOF,.561)
 slab(f,-1.389,-6.573,5.851,3.537,6.661,coal,0xcbbca9)
 slab(f,-4.321,-10.286,1.836,3.871,6.419,coal,0xac7544)
 const bay=f.sub(-4.89,-10.121,h)
 siding(bay,l,3.22,3.838,6.344,timber,.112)
 cleanGlass(bay,l,.054,5.046,.044,2.244,1.763,2,.28)
 cleanGlass(f,l,-2.953,5.303,-5.462,1.091,1.646,1,.745)
 cleanGlass(f,l,-1.373,5.097,-5.438,.678,2.261,1,.193)
 cleanGlass(f,l,.541,5.229,-5.413,.817,2.117,1,.38)
 cleanGlass(f,l,2.307,5.076,-7.515,1.481,2.192,1,.167)
 const south=f.sub(-5.461,-9.94,h),north=f.sub(5.418,-10.017,-h)
 for(let x of [-5.471,-2.287,4.261,7.586])cleanGlass(south,l,x,1.769,.068,x<2?1.942:2.159,2.457,2,.17)
 for(let x of [-6.78,-.387,3.281,7.464])cleanGlass(north,l,x,1.773,.043,2.711,2.371,2,.19)
 const top=f.sub(3.417,-12.723,-h)
 for(let x of [-3.081,-.991,2.497])cleanGlass(top,l,x,5.018,.056,1.664,1.761,2,.27)
 const rear=f.sub(0,-20.326,pi)
 cleanGlass(rear,l,-1.053,1.801,.063,6.179,2.821,4,.214)
 cleanGlass(rear,l,4.157,1.801,.063,2.096,2.892,2,.158)
 cleanGlass(rear,l,.173,5.037,-2.443,4.834,2.054,3,.147)
 brightWell(f.sub(-.407,-15.219,0,7.454),1.262,1.178)
 brightWell(f.sub(4.903,-3.121,0,3.789),.827,1.361)
 drive(f.sub(-3.028,.151),4.781,7.212,0xb5b1a9)
 pave(f.sub(.458,1.45),2.183,3.677,.151,0xc3baad,M.CONCRETE,3)
 pave(f.sub(1.867,5.074),4.986,1.024,.149,0xbab3a3,M.CONCRETE)
 pave(f.sub(2.916,6.011),1.817,1.689,.147,0xc8beb0,M.CONCRETE)
 // A low horizontal gate, metal returns and an inset house number.
 slats(f.sub(-5.824,.389,h),l,12.443,1.349,0x83634d)
 slats(f.sub(6.184,-3.818,-h),l,14.771,1.911,0x624737)
 slats(f.sub(-3.548,6.498),l,4.166,1.224,0x433e39)
 slats(f.sub(.419,6.504),l,3.44,1.362,0x75513d)
 slats(f.sub(4.832,6.493),l,2.044,1.372,0x75513d)
 f.box(1.973,.761,6.522,.417,1.28,.257,0x3c3d3a,M.METAL)
 sign(f,1.975,1.136,6.661,.308,.131,'846',0xe5e0d4,'Sans',531,5)
 if(!l)return
 palmCluster(f.sub(4.826,1.974),l,1.71,8461)
 border(f.sub(3.792,2.552),l,3.184,2.251,.93,0x718548,0xc4624a,8462)
 border(f.sub(5.442,4.282,h),l,3.411,1.311,1.982,0x576437,0,8463,true)
 border(f.sub(-5.424,2.726,h),l,4.051,.715,.834,0x4c632f,0,8464)
 border(f.sub(4.782,6.017),l,2.038,.909,.773,0x627636,0xe18e6d,8465,true)
 gardenTree(f,3.444,3.981,3.638,1.455,0xb46e31,8466,l)
 const R=rng(846)
 for(let j=0;j<17;j++)tuft(f,1.859+R()*3.034,.129,3.334+R()*1.796,.193+R()*.366,.338+R()*.262,0x767c3d,R)
 pots(f,1.694,1.333,R,l,1.331,0xe09d7a,.312)
}

