// 355 University. The first floor comes up four feet behind the display.
// City planning elevations A-2.0, floor A-1.0, section and sign schedule.
import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,abs,max,min,rng,tint} from './palette.js'
import {glass,tracklights} from './display.js'
import {silver,bronze,paper,iron,pane} from './millwork.js'
import {sign,pic,textFit} from './atlas.js'
import {tuft,bush} from './garden.js'

const W=11.456,C=W*.5,D=33.85,terrace=6.879,F=.16,R=F+1.2192,H=6.966
const zinc=0x888b89,edge=0xb4b9b8,satin=0xb5b4ad,white=0xefece5,dark=0x25272a
const brass=0xab7c47,cherry=0x88472b,oak=0xcf9765,slate=0x404549,tan=0xc4bfae,pearl=0xeee8d7
const skin=0x82a5a1
const doorL=4.552,doorR=2*C-doorL
export const galleryFrame=(b,y=0)=>new Frame(b,282.694,-11.43,0,y)

// Warm white box letters on red anodised metal. The white hairline is
// recessed from all four sides and separated from the lettering.
const plaque=()=>pic('355 DWR anodized plaque',356,248,(g,w,h)=>{
 g.fillStyle='#e20422';g.fillRect(0,0,w,h)
 g.strokeStyle='#fff7ed';g.lineWidth=3
 g.strokeRect(23,17,w-46,h-34)
 for(let [i,s] of ['DESIGN','WITHIN','REACH'].entries())
  textFit(g,s,w/2,59+66*i,239,42,'Sans',755,'#fffdfa',i===2?34:21)
})
function plantings(f,x,w,l){
 f.box(x,.239,-.386,w,.167,.486,0x22282a,M.METAL)
 f.box(x,.405,-.387,w+.017,.299,.471,slate,M.METAL)
 f.flat(x,.561,-.387,w-.066,.409,0x624535,M.SOIL)
 if(!l)return
 let R=rng(x*48),n=21
 for(let i=1;i<3;i++)f.box(x+w*(i/3-.5),.37,-.144,.019,.406,.024,iron,M.METAL)
 for(let j=0;j<n;j++){
  let k=x+w*((j+.52)/n-.5),z=R.b(-.519,-.266),h=R.b(.43,.789)
  let c=R.pick([0x486322,0x57782a,0x8d9b38,0x929736,0x7c9b38])
  tuft(f,k,.552,z,.405,h,c,R)
  if(l!==2)continue
  for(let i=0;i<13;i++){
   let t=TAU*i/13,a=R.b(.049,.201)
   let dx=cos(t)*a,dz=sin(t)*a,b=R.b(.257,.642)
   const A=f.p(k,.54,z),B=f.p(k+dx*.273+.028,.54+b*.631,z+dz*.245),E=f.p(k+dx*.221-.024,.54+b*.567,z+dz*.315)
   const T=f.p(k+dx,.54+b,z+dz*.78)
   f.b.tri(A,B,E,tint(c,.856),M.GRASS)
   f.b.tri(E,B,T,tint(c,1.258),M.GRASS)
  }
 }
}
function facade(f,l){
 for(let s of [-1,1]){
  let x=C+(C-.114)*s
  f.box(x,3.524,-.129,.223,6.919,.498,zinc,M.METAL)
  f.box(x+s*.097,3.482,.13,.034,6.96,.033,edge,M.METAL)
  f.box(x,3.455,.121,.225,.018,.022,slate,M.METAL)
 }
 f.box(C,H-.105,-.184,W,.227,.599,zinc,M.METAL)
 f.box(C,H+.022,-.192,W+.028,.051,.681,edge,M.METAL)
 // Triplets of glass lites flanking the entrance, eight full-height fins,
 // horizontal silicone joint just above the door head.
 for(let s of [-1,1]){
  const u=s<0?.237:doorR,w=doorL-.237
  plantings(f,u+w/2,w-.034,l)
  glass(f,u+w/2,w,.156,H-.188,-.054,.664)
  f.box(u+w*.5,F,-.048,w,.115,.107,zinc,M.METAL)
  for(let j=0;j<4;j++){
   let x=u+w*j/3
   f.box(x,3.482,-.122,.055,6.655,.179,slate,M.METAL)
   f.box(x,3.489,-.038,.024,6.665,.047,zinc,M.METAL)
   if(l)f.box(x,3.483,-.303,.026,6.675,.181,skin,M.GLASS)
  }
 }
 const w=doorR-doorL
 glass(f,C,w,3.428,H-.189,-.054,.667)
 f.box(C,3.429,-.046,W-.427,.032,.033,0x526a68,M.METAL)
 f.box(C,3.471,.003,w+.119,.127,.173,satin,M.METAL)
 f.box(C,.164,-.062,w+.107,.026,.382,edge,M.LIMESTONE)
 f.box(C,4.605,.022,1.317,.919,.14,0x902433,M.METAL)
 f.front(C,4.605,.096,1.317,.919,paper,M.LIT,plaque())
 for(let s of [-1,1]){
  const x=C+s*w*.25
  glass(f,x,w*.5-.014,.191,3.411,-.011,.429)
  // Unframed entry, patch fittings and continuous steel pulls.
  f.box(x,3.381,-.009,w*.5-.027,.043,.038,silver,M.CHROME)
  f.box(x,.232,-.007,w*.5-.023,.102,.039,satin,M.METAL)
  f.box(x+s*w*.249,1.791,0,.022,3.22,.028,skin,M.GLASS)
  f.box(x-s*w*.246,1.811,-.01,.012,3.208,.021,skin,M.GLASS)
  if(!l)continue
  for(let y of [3.293,.31])f.box(x+s*.483,y,.002,.189,.121,.052,silver,M.METAL)
  for(let d of [-1,1])f.pole(C+s*.057,d*.124,.811,1.787,.022,satin,M.CHROME,.022,10)
  for(let y of [.921,2.487])f.pipe([C+s*.057,y,-.124],[C+s*.057,y,.124],.02,edge,M.CHROME)
  f.disk(C+s*.127,1.369,.031,.038,.038,silver,M.CHROME,10)
 }
 if(!l)return
 for(let s of [-1,1])f.box(C+s*1.659,H-.096,.119,.015,.202,.016,slate)
 sign(f,C,3.492,.09,.238,.099,'355',0x242626,'Sans',632,11)
 for(let j=0;j<4;j++)f.front(doorR+.36,1.476-j*.078,-.047,.356-j*.046,.014,white,M.STUCCO)
}


// The terraces and overhanging office are visible from the other side
// of University, especially from below the CVS canopy.
function office(f,l){
 let q=f.sub(0,-terrace)
 const d=D-terrace
 f.box(C,H-.099,-terrace/2,W,.207,terrace,0xb5aea5,M.GRAVEL)
 q.box(C,H+1.643,-d/2-.066,W,3.82,d-.138,0xc0b8ac,M.STUCCO)
 q.box(C,10.455,-d*.501,W+.042,.233,d+.031,0x918e85,M.GRAVEL)
 q.box(C,10.493,-.041,W+.031,.144,.21,silver,M.METAL)
 q.box(1.763,8.712,-.018,3.524,3.524,.136,zinc,M.METAL)
 const x=3.487+(W-3.616)*.5
 pane(q,x,W-3.621,6.881,9.442,6,slate,M.WINDOW,l,.041,0,.054)
 pane(q,x,W-3.621,9.949,10.383,6,slate,M.GLASS,l,.049)
 q.box(x,9.688,.037,W-3.59,.384,.11,zinc,M.METAL)
 q.box(x,6.871,.054,W-3.597,.206,.145,edge,M.METAL)
 if(!l)return
 for(let y of [7.613,9.435])q.box(1.746,y,.052,3.461,.016,.013,iron,M.METAL)
 for(let x of [.913,2.653])q.box(x,8.749,.052,.018,3.503,.017,iron,M.METAL)
 pane(q,5.775,1.935,6.953,9.391,2,slate,M.WINDOW,l,.153,8.934,.061)
 for(let s of [-1,1])q.pole(5.775+s*.086,.291,7.614,.937,.015,edge,M.CHROME)
 for(let x of [2.874,5.776,8.43]){
  let v=q.sub(x,-20.949)
  v.box(0,10.853,0,1.957,.758,1.34,0xb5ac9e,M.METAL)
  for(let i of [-1,1])v.pole(i*.477,0,11.224,.079,.386,slate,M.METAL,.408,12)
 }
}


// Upholstery with welted edges. Rounded cushion superellipsoid with
// an optional centre depression and cant; avoid duplicate pole faces.
function cushion(f,x,y,z,w,h,d,c,l,tilt=0){
 const n=l===2?22:12,v=l===2?10:6,co=cos(tilt),si=sin(tilt)
 function e(a,k){return Math.sign(a)*Math.pow(abs(a),k)}
 function p(j,i){
  const a=TAU*j/n,b=pi*(i/v-.5)
  const q=i&&i!==v?e(cos(b),.522):0
  const xx=e(cos(a),.416)*q,zz=e(sin(a),.416)*q
  let yy=e(sin(b),.508)
  return f.p(x+xx*w/2,y+(yy*h*co-zz*d*si)/2,z+(zz*d*co+yy*h*si)/2)
 }
 for(let j=0;j<n;j++)for(let k=0;k<v;k++){
  const a=p(j,k),b=p(j,k+1),A=p(j+1,k),B=p(j+1,k+1)
  if(k===0||k===v-1)f.b.tri(a,k===0?b:B,k===0?B:A,c,M.FABRIC)
  else f.b.quad(a,b,B,A,tint(c,.852+.151*k/v),M.FABRIC)
 }
}
function sofa(q,l,color,throwColor){
 q.box(0,.268,0,2.212,.146,.887,tint(color,.813),M.FABRIC)
 for(let s of [-1,1]){
  for(let u of [-1,1])q.pole(s*.974,u*.341,.009,.198,.036,dark,M.METAL,.041)
  cushion(q,s*.488,.414,.101,.978,.219,.741,color,l)
  cushion(q,s*.495,.631,-.284,.994,.594,.264,color,l,-.114)
  cushion(q,s*1.068,.518,0,.184,.499,.907,color,l)
 }
 cushion(q,.633,.697,-.046,.501,.443,.177,throwColor,l,-.151)
 cushion(q,-.527,.642,-.018,.61,.308,.174,0xede4d9,l,-.178)
}
function club(q,l,color){
 // Sculpted walnut shell on the five-way swivel stand, curved headrest.
 for(let i=0;i<5;i++){
  let a=i*TAU/5
  q.pipe([0,.129,0],[.337*cos(a),.039,.337*sin(a)],.03,slate,M.METAL,.016)
  q.pole(.337*cos(a),.337*sin(a),0,.065,.016,iron,M.METAL)
 }
 q.pole(0,0,.104,.212,.033,iron,M.CHROME)
 cushion(q,0,.298,0,.772,.092,.763,cherry,l,-.134)
 cushion(q,0,.392,.011,.791,.186,.748,color,l,-.126)
 for(let s of [-1,1]){
  q.pipe([s*.142,.269,-.252],[s*.176,.767,-.447],.027,dark,M.METAL)
  q.pipe([s*.266,.313,-.14],[s*.391,.545,.038],.032,dark,M.METAL,.051)
  cushion(q,s*.376,.571,-.032,.132,.092,.42,color,l,-.044)
  for(let j=0;j<2;j++)q.ball(s*.154,.484,-.044+j*.161,.025,color,M.FABRIC,.012,.024,5)
 }
 for(let j=0;j<2;j++){
  let y=.598+j*.299
  cushion(q,0,y,-.395-j*.099,.742,.305,.103,cherry,l,-.354)
  cushion(q,0,y,-.305-j*.114,.737,.302,.163,color,l,-.354)
  for(let s of [-1,1])q.ball(s*.15,y,-.222-j*.114,.023,color,M.FABRIC,.023,.013,5)
 }
}
function table(q,l,r=.429){
 q.pole(0,0,.347,.038,r,0xf9f3e7,M.LIMESTONE,r*.989,24)
 q.pole(0,0,0,.031,r*.519,white,M.LIMESTONE,r*.467,18)
 q.pole(0,0,.028,.071,r*.45,white,M.LIMESTONE,r*.151,18)
 q.pole(0,0,.099,.221,r*.161,white,M.LIMESTONE,.052,18)
 q.pole(0,0,.304,.048,.051,white,M.LIMESTONE,.217,18)
 if(l===2){
  q.box(-.086,.404,.064,.191,.037,.256,0xe29a46,M.PLANK)
  q.sub(-.091,.076,.22).box(0,.435,0,.214,.034,.257,0x313337,M.PLANK)
  q.pole(.148,-.128,.386,.112,.057,tan,M.STONE,.076,14)
  q.pole(.148,-.128,.492,.072,.076,tan,M.STONE,.029,14)
 }
}
function lamp(q,l,y=1.224){
 q.pole(0,0,0,.037,.176,brass,M.METAL,.149,16)
 q.pole(0,0,.037,y,.013,brass,M.CHROME)
 q.ball(0,y+.146,0,.181,pearl,M.GLOW,.191,.181,16)
}
function pot(q,l,seed,s=.52){
 const a=rng(seed)
 q.pole(0,0,.009,s,.231,0xcab7a0,M.STONE,.284,13)
 q.pole(0,0,s,.025,.261,0x4b3931,M.SOIL,.264)
 for(let j=0;j<11;j++){
  const t=TAU*j/11,r=a.b(.087,.402),h=a.b(.509,1.255),k=j%3===1?0x4d783c:0x344f2a
  q.pipe([0,s*.61,0],[r*cos(t),s+h,r*sin(t)],.009,k,M.PLANK)
  const u=q.sub(.78*r*cos(t),.78*r*sin(t),t)
  u.ball(0,s+h*.914,0,.065,k,M.GRASS,.201,.038)
 }
 bush(q,0,s-.091,0,.322,.649,0x53632f,a,l)
}


function pendant(f,x,y,z,r,h,c,shape,l){
 const mount=shape===3?brass:dark,n=l===2?15:9
 f.pole(x,z,y+h*.473,5.086-y-h*.473,.006,mount,M.METAL,.006,5)
 f.pole(x,z,5.043,.047,.047,mount,M.METAL)
 f.pole(x,z,y+h*.411,.112,.022,mount,M.METAL)
 if(shape===3){
  f.pole(x,z,y-.029,.058,r,slate,M.METAL,r*.81,n)
  f.pole(x,z,y+.023,.097,r*.822,slate,M.METAL,r*.237,n)
  f.pole(x,z,y-.031,.018,r*.913,pearl,M.GLOW,r*.913,n)
 }else{
  f.ball(x,y,z,r,c,shape===1?M.METAL:M.GLOW,h*.5,r,n)
  if(l===2&&shape===2)for(let j=-4;j<=4;j++){
   let u=j/5,a=r*Math.sqrt(1-u*u)
   f.pole(x,z,y+u*h*.5,.007,a+.003,0xb5a492,M.STUCCO,a+.003,n)
  }
  if(l===2&&shape===1){
   for(let j=0;j<n;j++){
    let t=TAU*j/n,cosA=cos(t),sinA=sin(t)
    f.pipe([x+cosA*r*.79,y-h*.236,z+sinA*r*.79],[x+cosA*r*1.164,y+h*.116,z+sinA*r*1.164],.022,c,M.METAL,.033,4)
   }
  }
 }
}
const opal=0xfff5e5,linen=0xe6d8b2
function cascade(f,l){
 // Irregular drops front to back keep each shade visible in silhouette
 // from the entry and from across the street.
 for(let [x,y,d,r,h,c,k=0] of [
  [5.588,4.124,2.713,.243,.471,opal],[6.381,3.769,2.772,.329,.491,linen,2],
  [7.168,4.175,2.677,.185,.331,opal],[7.596,3.712,2.619,.164,.562,opal],
  [6.463,4.328,3.817,.132,.448,opal],[7.088,3.369,3.828,.291,.574,opal],
  [5.511,3.751,4.169,.124,.352,linen],[6.049,3.411,4.534,.237,.445,dark,1],
  [7.926,3.498,4.691,.282,.435,linen,2],[8.522,3.074,3.765,.131,.264,opal],
  [8.782,3.735,3.291,.349,.679,opal],[8.113,4.327,3.776,.16,.992,opal],
  [9.254,3.997,3.789,.164,.193,slate,3],[9.923,3.614,3.179,.202,.464,opal],
  [7.842,2.753,2.834,.184,.344,opal],[8.272,2.636,3.444,.255,.228,slate,3],
  [8.321,2.248,4.401,.164,.494,opal],[8.663,2.713,2.932,.213,.605,linen,2],
  [9.748,2.312,4.312,.269,.458,linen,2],[9.126,2.116,3.623,.18,.353,opal],
  [9.73,2.925,2.635,.164,.448,brass,1],[10.117,2.483,3.255,.266,.365,opal]
 ])pendant(f,x,y,-d,r,h,c,k,l)
}


function stair(q,l){
 let d=3.521,run=1.927,x=5.879,w=1.853
 for(let j=0;j<7;j++){
  let a=(j+.5)/7,b=F+(j+1)*(R-F)/7
  q.box(x,b*.5,-d-run*a,w,b,run/7,oak,M.MAPLE)
  q.box(x,b-.024,-d-run*a,w+.033,.048,run/7+.033,0xd2b28d,M.PLANK)
  q.box(x,b-.048,-d-run*j/7+.006,w,.021,.039,0x6e5c47,M.STONE)
 }
 for(let s of [-1,1]){
  let X=x+s*w*.5
  let u=q.sub(X,-d-run/2,s*pi*.5)
  // A light line on the polished top edge of the safety glass, with
  // dark mounts beneath it and steel fasteners at the base.
  q.beam([X,F+.981,-d],[X,R+.998,-d-run],.043,.044,skin,M.GLASS)
  q.pipe([X,F+.881,-d+.571],[X,F+.881,-d],.026,satin,M.CHROME)
  q.pipe([X,F+.881,-d],[X,R+.898,-d-run],.027,satin,M.CHROME)
  q.pipe([X,R+.898,-d-run],[X,R+.898,-6.871],.026,satin,M.CHROME)
  q.box(X,.645,-d-run*.747,.022,.852,run*.521,cherry,M.PLANK)
  q.beam([X,F,-d],[X,R,-d-run],.15,.061,edge,M.METAL)
  for(let k=0;k<=2;k++){
   let t=F+.131+k*.6096
   q.pole(X,-d-k*run/2,t-.069,.849,.017,slate,M.CHROME)
   q.pole(X,-d-k*run/2,t,.024,.032,silver,M.METAL)
  }
  q.box(X,R+1.01,-6.371,.022,.021,1.846,skin,M.GLASS)
 }
}
function gallery(q,l){
 const d=5.423
 q.box(C,F-.042,-D/2,W-.057,.086,D,0x9c9288,M.CONCRETE)
 q.box(C,(R+F)/2,-(D+d)/2,W-.059,R-F,D-d,white,M.STUCCO)
 q.flat(C,R+.004,-(D+d)/2,W-.066,D-d,0xd7ad87,M.MAPLE)
 q.box(C,5.886,-D/2,W-.036,.232,D-.061,white,M.STUCCO)
 q.box(C,5.698,-.611,W-.082,1.76,1.107,oak,M.PLANK)
 q.box(C,4.813,-.612,W-.079,.047,1.091,0xdbb99b,M.MAPLE)
 q.box(C,3.342,-D+.037,W,6.69,.161,white,M.STUCCO)
 for(let s of [-1,1]){
  q.box(C+s*(C-.055),3.406,-D/2,.096,6.814,D,white,M.STUCCO)
  q.box(C+s*(C-.183),5.577,-.569,.264,2.088,.951,oak,M.PLANK)
 }
 stair(q,l)
 if(!l)return


 // White-painted web joists, track lights and wood at the entry soffit.
 for(let j=0;j<7;j++){
  let z=-1.838-j*4.208
  for(let y of [5.064,5.774])q.box(C,y,z,W-.073,.071,.124,white,M.METAL)
  for(let i=0;i<22;i++)q.beam([i*W/22,i%2?5.759:5.091,z],[(i+1)*W/22,i%2?5.091:5.759,z],.037,.031,white,M.METAL)
  tracklights(q,5.779,z-.27,5.027,10.953,8,l,white)
  if(j)for(let x of [1.316,3.711,8.341,10.403]){
   q.pole(x,z,4.674,.431,.011,edge,M.METAL)
   q.pole(x,z,4.629,.101,.427,0xb1a898,M.METAL,.217,16)
   q.pole(x,z,4.615,.021,.415,opal,M.GLOW,.419,16)
  }
 }
 for(let x of [.296,W-.305])for(let j=0;j<6;j++)q.box(x,3.341,-1.619-j*4.218,.286,6.34,.381,0xdfdace,M.STUCCO)
 for(let j=0;j<38;j++)q.box(.238+j*.299,5.621,-.051,.009,1.511,.01,0x9d7452,M.PLANK)
 q.box(C,.172,-1.918,2.222,.027,1.827,0x544d47,M.FABRIC)
 for(let i=0;i<18;i++)q.box(C,.19,-1.116-i*.096,2.173,.019,.012,0x433f3c,M.FABRIC)
 // Accessibility lift and back partition on the left.
 q.box(2.09,2.182,-8.349,3.516,1.623,2.713,0xe1d5c6,M.STUCCO)
 q.box(2.09,1.778,-6.926,2.072,1.976,.078,slate,M.METAL)
 pane(q,2.09,1.879,1.446,2.771,2,edge,M.GLASS,l,-6.852)
 for(let x of [1.067,3.473])q.box(x,1.97,-6.971,.162,1.12,.083,edge,M.METAL)
 // Upper gallery edge and guard rails.
 for(let [x,w]of [[2.576,4.501],[9.026,4.468]]){
  for(let y of [R+.045,R+.943]){
   q.box(x,y,-d,w,.054,.05,silver,M.CHROME)
   q.box(x,y+.054,-d,w,.013,.023,skin,M.GLASS)
  }
  for(let j=0;j<=3;j++)q.box(x+w*(j/3-.5),R+.494,-d,.021,.953,.019,edge,M.CHROME)
 }
 // Gallery displays. Full depth allows the tall windows to show changing
 // perspectives on the rooms when approaching either end of the block.
 const u=q.sub(0,0,0,R+.006)
 u.flat(8.941,.007,-8.406,3.345,3.351,0xd6c3a9,M.FABRIC)
 sofa(u.sub(9.405,-10.11,-.262),l,0xb8ae99,0x913813)
 club(u.sub(7.88,-7.222,-2.194),l,0x362c27)
 table(u.sub(9.158,-8.483),l)
 lamp(u.sub(10.696,-9.491),l,1.353)
 pot(u.sub(10.512,-6.637),l,374,.483)
 u.box(6.628,1.544,-11.973,3.452,3.083,.158,0xd59868,M.PLANK)
 u.box(8.324,1.544,-12.973,.126,3.083,2.047,0xd59868,M.PLANK)
 u.front(6.276,1.719,-11.889,1.126,1.452,white,M.STUCCO)
 u.front(6.432,1.667,-11.885,.68,1.017,0x383533)
 u.disk(6.367,1.921,-11.881,.281,.281,0xb33b1f)
 for(let j=0;j<3;j++){
  let z=-13.048-6.243*j,x=j%2?5.843:2.771
  let t=u.sub(x,z,j%2?-.341:.119)
  sofa(t,l,j%2?0xb5b5a3:0x91341e,0xb18261)
  table(t.sub(.672,1.421),l)
  lamp(t.sub(-1.536,.633),l)
  club(t.sub(-.836,1.793,-1.884),l,0x7a675d)
  pot(u.sub(9.732,z-2.984),l,74+j)
 }
 // Printed carpet, stacked monographs, two lounge vignettes and lighting
 // hung in the entrance void.
 let a=q.sub(0,0,0,F+.006)
 a.flat(2.134,.004,-2.917,3.287,3.379,0xd6c5a9,M.FABRIC)
 a.flat(8.986,.005,-3.087,3.261,3.269,0xccd1c2,M.FABRIC)
 for(let j=0;j<11;j++)a.flat(.728+.28*j,.006,-2.927,.017,3.329,0x93706a,M.FABRIC)
 sofa(a.sub(1.996,-4.259,.195),l,0xc5b398,0xc94722)
 lamp(a.sub(.739,-3.731),l,1.329)
 club(a.sub(1.228,-1.891,-1.323),l,0x2d2826)
 table(a.sub(2.405,-2.794),l,.559)
 pot(a.sub(3.625,-4.783),l,142)
 club(a.sub(9.9,-3.714,.771),l,0xe0d9ca)
 club(a.sub(7.801,-3.648,-.447),l,0xa56640)
 table(a.sub(8.828,-2.536),l)
 cascade(q,l)
}
export function dwr(b,rec,l){
 const f=galleryFrame(b)
 const rear=f.sub(9.962,-D-3.611,pi)
 rear.box(0,3.552,0,2.971,7.102,7.238,0xc3b9ac,M.STUCCO)
 rear.box(0,7.152,0,3.047,.111,7.282,0x978b78,M.GRAVEL)
 rear.box(.337,1.174,3.622,1.317,2.305,.086,0x857b75,M.METAL)
 rear.box(.337,2.532,3.699,1.732,.132,.374,slate,M.METAL)
 rear.box(.337,2.465,3.745,.673,.047,.183,pearl,M.GLOW)
 if(l)rear.box(.837,.984,3.719,.145,.043,.089,edge,M.CHROME)
 facade(f,l)
 office(f,l)
 gallery(f,l)
}

