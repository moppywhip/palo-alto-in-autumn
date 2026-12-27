import {M,pi,cos,sin,abs,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {silver} from './millwork.js'
import {glass} from './display.js'
import {bush,pots} from './garden.js'
import {milk,white,ivory,basalt,wheat,linen,malt,bronzeS,pale} from './westEncRooms.js'

// The November 2026 guest plan puts the lobby between the Cardinal Lounge
// and the meeting area. The ground at the entry is free underneath the
// long porte cochère. These interfaces are shared with the route checks.
const west=-27.537,east=-8.29,N=27.041,S=38.702,D=.204
const ceiling=0xc79268,trim=0x694333,carpet=0x877468,oak=0xa36649
const amber=0xfde6bc,dark=0x38302c
const chestnut=0x884a34,brass=0xb09154,sand=0xddd1bd
const entrance=(N+S)*.5,glassGap=1.318
const deskLocations=[-18.471,-15.165]
const hearth=[[-18.108,29.264,-.262,0x8f7562,29],[-17.059,29.28,.131,0x8f7562],[-15.02,29.437,.073,0xa7714e,22],[-13.756,29.312,.612,0xa7714e],[-23.543,28.216,-.148,0xd7c4a5],[-24.655,28.474,-.512,0xb7653b,27],[-25.161,29.813,-1.142,0xe0c8ab],[-24.063,37.284,2.911,0xd2bea5,32],[-11.219,36.722,2.986,0xa76753],[-10.096,36.65,3.347,0xaf6b5b,24]]
const brassStools=[[-16.041,29.635],[-17.451,30.539],[-14.484,30.69],[-23.719,29.471],[-10.688,35.648]]
const screens=[[-19.62,28.792,pi*.5],[-12.429,28.884,pi*.5],[-21.316,37.14,pi*.5],[-12.107,37.092,pi*.5],[-22.211,28.621,pi*.5],[-22.18,37.117,pi*.5]]
const stations=[[-18.49,37.534,-1.421,21],[-14.836,37.647,-1.973,32],[-15.121,35.163,1.415,33],[-14.321,35.041,1.783,34],[-25.319,31.701,.203,23],[-23.908,31.467,2.695,31],[-29.178,35.009,-1.894,22],[-30.647,36.376,-.365,33],[-7.157,30.01,1.315,24],[-13.945,32.002,-2.006,26],[-14.601,31.31,.482,25]]
const potsIn=[[-23.208,27.637],[-26.669,36.282],[-12.808,37.899],[-9.179,28.494]]
const carts=[[-28.876,25.729],[-28.855,24.913],[-28.918,40.349],[-28.873,41.176]]
const columns=[[-38.206,28.701],[-38.206,37.122],[-27.889,28.132],[-27.889,37.604]]
const apronX=-41.389,radius=6.181
export function lobbyGuests(f,dine,stand){
 for(let [x,z,a,,k]of hearth)if(k)dine(f.sub(x,z,a,D+.029),k)
 for(let [x,z,a,k]of stations)stand(f.sub(x,z,a),k)
}
export function lobbyFoot(g,f){
 g.rect(f,(east+west)*.5,N,east-west,.208)
 g.rect(f,(east+west)*.5,S,east-west,.201)
 for(let x of [west,east])for(let [a,b]of [[N,entrance-glassGap],[entrance+glassGap,S]])g.rect(f,x,(a+b)*.5,.36,b-a)
 for(let [x,z]of columns)g.post(f,x,z,.456)
 for(let [x,z]of potsIn)g.post(f,x,z,.426)
 for(let [x,z]of carts)g.rect(f,x,z,1.244,.71)
 for(let s of [-1,1])g.rect(f,-28.075,entrance+s*3.315,.653,2.053)
 g.post(f,apronX,entrance,radius)
 for(let x of deskLocations)g.rect(f,x,36.267,2.549,1.159)
 for(let [x,z,a]of hearth)g.rect(f.sub(x,z,a),0,0,.814,.823)
 for(let [x,z]of brassStools)g.post(f,x,z,.271)
 for(let [x,z,a]of screens)g.rect(f.sub(x,z,a),0,0,2.973,.066)
 g.rect(f,-23.922,36.916,3.375,1.927)
 g.post(f,-16.078,28.92,.186)
 g.rect(f,-20.849,27.211,1.597,.431)
 g.rect(f,-16.041,27.194,6.096,.354)
}
function folded(q,x,z,l){
 let p=q.sub(x,z)
 p.pole(0,0,D,.147,.938,bronzeS,M.METAL,.945,14)
 p.box(0,.632,-.087,2.36,.744,.829,oak,M.PLANK)
 p.box(0,1.035,-.094,2.399,.099,.863,0x8f7d6b,M.LIMESTONE)
 let n=l?18:7
 for(let j=0;j<n;j++){
  let a=(j/n-.5)*2.468,b=((j+1)/n-.5)*2.468
  let X=.975*sin(a)*1.278,Z=.973*cos(a)-.397
  let Y=.975*sin(b)*1.278,V=.973*cos(b)-.397
  p.beam([X,.615,Z],[Y,.615,V],.728,.167,tint(malt,j%2===0?.877:.913),M.PLANK)
  p.beam([X,1.044,Z],[Y,1.044,V],.094,.243,0xb9ab97,M.TRAVERTINE)
  p.beam([X,.283,Z],[Y,.283,V],.095,.212,basalt,M.METAL)
 }
 if(!l)return
 p.box(-.296,1.284,.03,.053,.41,.112,basalt,M.METAL)
 p.box(-.296,1.469,.03,.552,.335,.066,dark,M.METAL)
 p.front(-.296,1.464,.066,.488,.274,0x504d48,M.METAL)
 p.box(.153,1.151,.284,.19,.141,.165,bronzeS,M.METAL)
 p.front(.154,1.16,.378,.153,.082,0xc6d7b3,M.GLOW)
 p.pole(.856,-.006,1.092,.156,.071,ivory,M.TRAVERTINE,.096)
 bush(p,.856,1.215,-.006,.137,.172,0x526532,rng(x),l,0xe5ded2)
}
function divider(q,l){
 for(let s of [-1,1]){
  q.box(s*1.461,1.448,0,.054,2.464,.094,ivory,M.PLANK)
  q.box(0,1.441+s*1.198,0,2.976,.057,.097,white,M.PLANK)
 }
 if(!l)return
 // A folding screen of linked hexagons rather than opaque dividers.
 for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++){
  let x=.411*i,y=1.441+j*.811
  let coords=[[x-.188,y+.185],[x,y+.392],[x+.188,y+.185],[x+.188,y-.185],[x,y-.392],[x-.188,y-.185],[x-.188,y+.185]]
  for(let k=1;k<coords.length;k++){
   let [x,y]=coords[k-1],[X,Y]=coords[k]
   q.beam([x,y,0],[X,Y,0],.039,.083,k%2?white:sand,M.PLANK)
  }
 }
}
function seat(p,c,l){
 p.box(0,.37,-.018,.827,.29,.768,tint(c,.752),M.FABRIC)
 p.box(0,.606,.027,.729,.157,.704,c,M.FABRIC)
 p.box(0,.822,-.33,.813,.697,.164,c,M.FABRIC)
 p.box(0,.979,-.214,.679,.355,.123,tint(c,1.105),M.FABRIC)
 for(let s of [-1,1]){
  p.box(s*.371,.69,.029,.114,.367,.691,c,M.FABRIC)
  if(l)for(let t of [-1,1])p.box(s*.346,.273,t*.295,.051,.115,.057,bronzeS,M.PLANK)
 }
}

function lobbyGlass(f,x,s,l){
 let y=2.755,h=5.15,p=f.sub(x,entrance,s*pi*.5)
 for(let d of [-1,1]){
  let span=(S-N)*.5-glassGap
  let center=d*(glassGap+span*.5)
  glass(p,center,span,.209,5.271,.034,.257)
  glass(p.sub(0,0,pi),-center,span,.209,5.271,.034,.247)
  for(let i=0;i<=3;i++)p.box(d*(glassGap+span*i/3),y,0,.055,h,.138,bronzeS,M.METAL)
  for(let y of [.286,2.786,3.594,5.203])p.box(center,y,0,span,.07,.142,bronzeS,M.METAL)
  if(l)for(let b of [-1,1]){
   let q=p.sub(d*(glassGap+.602),b*.137,b<0?pi:0)
   for(let x of [-.588,.588])q.box(x,1.397,0,.069,2.381,.076,dark,M.METAL)
   q.box(0,.296,0,1.173,.139,.082,bronzeS,M.METAL)
   q.front(0,1.454,.061,1.152,.045,linen,M.FABRIC)
  }
 }
 p.box(0,2.724,0,5.208,.249,.253,dark,M.METAL)
 for(let a of [0,pi])glass(p.sub(0,0,a),0,2.649,2.825,5.269,.032,.269)
 p.box(0,4.204,0,2.684,.102,.136,basalt,M.METAL)
 p.box(0,4.051,.029,.046,2.459,.116,dark,M.METAL)
 p.flat(0,D+.01,-.027,3.428,2.248,dark,M.FABRIC)
 if(l){
  p.box(0,2.613,.141,.216,.076,.057,dark,M.METAL)
  p.box(0,2.604,-.136,.253,.083,.068,dark,M.METAL)
  p.box(-1.913,1.683,.226,.223,.264,.019,0x44688b,M.METAL)
  p.ring(-1.926,1.648,.239,.046,.043,.014,linen,M.PLANK,12,.271,4.815)
  p.disk(-1.931,1.766,.241,.018,.018,linen,M.PLANK,9)
  p.beam([-1.93,1.739,.24],[-1.92,1.67,.24],.013,.008,linen)
  p.front(-1.899,1.675,.243,.061,.014,linen)
  p.beam([-1.871,1.675,.241],[-1.85,1.628,.242],.012,.011,linen)
  sign(p,1.921,1.712,.227,.931,.167,'Sheraton',ivory,'Georgia',620,0)
 }
}
function lantern(p,l){
 // Suspended brass and parchment vanes over the travertine walk.
 let n=l?22:6
 for(let i=0;i<n;i++){
  let a=2.4*i,r=1.347*Math.sqrt((i+.5)/n),h=4.381+.638*sin(a*.41)
  let f=p.sub(r*cos(a),1.29*r*sin(a),a+.291)
  f.box(0,(h+6.963)*.5,0,.009,6.963-h,.009,dark,M.METAL)
  for(let s of [-1,1]){
   f.beam([0,h,0],[.189*s,h+.13,.034],.019,.158,s===1?amber:wheat,M.GLOW)
   if(l)f.beam([.19*s,h+.129,.034],[.311*s,h+.106,0],.019,.132,brass,M.METAL)
  }
 }
}

function skylight(f,l){
 // Square ridge, pyramidal glazing and a suspended light over the lobby.
 let q=f.sub(-16.798,entrance)
 const peak=8.002,k=2.895
 for(let i=0;i<4;i++){
  let v=q.sub(0,0,i*pi/2)
  v.b.tri(v.p(-k,6.072,k),v.p(k,6.072,k),v.p(0,peak,0),0x9aafbf,M.GLASS)
  v.box(0,5.874,k,k*2+.09,.538,.145,ceiling,M.PLANK)
  v.box(0,6.055,k,k*2+.248,.124,.249,chestnut,M.METAL)
  v.box(0,5.752,k-.087,k*2,.096,.066,amber,M.GLOW)
  v.beam([-k,6.05,k],[0,peak+.022,0],.133,.13,dark,M.METAL)
  if(l)for(let j=-3;j<=3;j++){
   let x=j*k/4,z=Math.abs(x)
   v.beam([x,6.026,k],[x,peak-z/k*(peak-6.041),z],.073,.053,bronzeS,M.METAL)
  }
 }
 for(let s of [-1,1]){
  let x=s<0?-27.508:-13.951,X=s<0?-19.676:-8.107
  f.box((x+X)*.5,5.658,entrance,X-x,.309,11.641,ceiling,M.PLANK)
  f.box(-16.786,5.658,entrance+s*4.341,5.843,.309,2.979,ceiling,M.PLANK)
 }
 let start=-26.615
 if(l)for(let i=0;i<10;i++)for(let j of [-2,-1,0,1,2]){
  let x=start+i*1.87,z=entrance+j*2.479
  if(abs(x+16.736)<3.046&&abs(j)<2)continue
  f.pole(x,z,5.458,.06,.125,bronzeS,M.METAL,.134,8)
  f.pole(x,z,5.448,.038,.093,amber,M.GLOW,.096,8)
 }
 lantern(q,l)
}
function canopyCart(q,l){
 q.box(0,.387,0,.681,.088,1.198,0x81745f,M.FABRIC)
 q.box(0,.331,0,.702,.059,1.211,silver,M.CHROME)
 for(let d of [-1,1]){
  for(let s of [-1,1]){
   q.pole(s*.295,d*.552,.354,1.523,.02,silver,M.CHROME)
   q.pipe([s*.295,1.878,d*.552],[0,2.023,d*.552],.019,silver,M.CHROME)
   if(l)q.pipe([s*.259,.261,d*.478],[s*.316,.261,d*.478],.061,basalt,M.METAL)
  }
  q.pipe([-.299,.711,.548*d],[.299,.711,.548*d],.016,silver,M.CHROME)
 }
 q.pipe([0,2.019,-.551],[0,2.019,.551],.022,silver,M.CHROME)
}
export function topiary(p,l,k=1){
 const q=p.sub(0,0,0,0),R=rng(q.z*238+q.x)
 q.pole(0,0,0,.068*k,.579*k,0x9e7962,M.TRAVERTINE,.603*k,16)
 q.pole(0,0,.059*k,.336*k,.556*k,0xb1886b,M.TRAVERTINE,.691*k,16)
 q.pole(0,0,.395*k,.297*k,.691*k,0xc3a083,M.TRAVERTINE,.618*k,16)
 q.pole(0,0,.683*k,.066*k,.631*k,0xab846c,M.TRAVERTINE,.658*k,16)
 q.pole(0,0,.738*k,.015*k,.607*k,0x5e4335,M.SOIL,.619*k,16)
 q.pole(0,0,.738*k,1.967*k,.064*k,0x5e4735,M.BARK,.039*k,7)
 for(let j=0;j<3;j++){
  let y=(1.086+j*.649)*k,w=(.58-.061*j)*k
  q.ball(0,y,0,w,0x41532e,M.MOSS,.32*k,w,l?9:6)
  if(l)bush(q,0,y-.316*k,0,w,.661*k,0x536733,R,1)
 }
}
function fountain(f,l){
 let p=f.sub(apronX,entrance)
 p.pole(0,0,.058,.349,radius,0xdecaa9,M.TRAVERTINE,radius,40)
 p.pole(0,0,.397,.076,radius-.183,sand,M.TRAVERTINE,radius-.185,40)
 p.pole(0,0,.463,.059,3.73,0xaea491,M.TRAVERTINE,3.749,40)
 p.pole(0,0,.514,.024,3.526,0x59787f,M.TILE,3.526,40)
 p.pole(0,0,.537,.024,3.319,0x8aa8a4,M.GLASS,3.319,40)
 for(let j=0;j<10;j++){
  let a=pi*((j+.5)/10*1.329+.336)
  topiary(p.sub(cos(a)*4.91,sin(a)*4.91,0,.471),l,.808)
 }
 p.pole(0,0,.541,.184,.231,0x595754,M.METAL,.118)
 p.pole(0,0,.648,2.176,.104,0x8daaad,M.GLASS,.178)
 if(l){
  let R=rng(24036)
  for(let j=0;j<36;j++){
   let q=p.sub(0,0,j*2.4),r=R.b(.361,1.211),h=R.b(1.968,3.192)
   q.pipe([.051,.68,0],[r*.243,h-.133,0],.012,0x97afb3,M.GLASS,.008,5)
   for(let i=0;i<16;i++){
    let t=R(),y=.527+(h-.527)*(1-t*t),x=.241*r+t*.74*r
    q.ball(x,y,R.b(-.088,.088),R.b(.011,.016),i%4===0?0xdee6e3:0xb3c1c0,M.GLASS,.021,.014,4)
   }
  }
 }
}
function canopy(f,l){
 let q=f.sub(-34.384,entrance)
 q.box(0,5.657,0,13.997,.714,11.834,ceiling,M.PLANK)
 q.box(-6.916,5.642,0,.252,.958,11.921,ivory,M.STUCCO)
 q.box(-6.954,5.636,0,.266,.984,4.47,white,M.STUCCO)
 for(let s of [-1,1])q.box(9.485,5.668,s*5.871,33.258,.739,.219,milk,M.STUCCO)
 q.flat(.066,6.035,0,13.915,11.594,0x995e50,M.ROOF)
 for(let [x,z]of columns){
  f.pole(x,z,.195,4.658,.422,ivory,M.STUCCO,.423,16)
  f.pole(x,z,4.847,.404,.382,basalt,M.METAL,.118,12)
  f.pole(x,z,5.149,.232,.114,bronzeS,M.METAL,.279,12)
 }
 let p=q.sub(-7.103,0,pi*.5)
 sign(p,0,5.647,.05,4.177,.732,'Sheraton',0x363940,'Georgia',650,0,false,true)
 for(let [x,z]of carts)canopyCart(f.sub(x,z,pi*.5),l)
 for(let t of [-1,1]){
  let u=f.sub(-28.074,entrance+t*3.315,pi*.5)
  u.box(0,.626,0,2.143,.101,.681,basalt,M.FABRIC)
  for(let s of [-1,1])for(let d of [-1,1])u.box(.982*s,.351,.273*d,.068,.369,.06,chestnut,M.PLANK)
 }
 let row=f.sub(-30.79,entrance,pi*.5)
 row.flat(0,D+.014,-.964,10.542,.424,0xecbb46,M.WHITELINE)
 if(l){
  for(let j=0;j<6;j++)for(let i=0;i<5;i++)q.pole((j-2.5)*2.472,(i-2)*2.499,5.271,.05,.097,amber,M.GLOW,.102,7)
  for(let i=0;i<59;i++)q.box(-6.805+i*.231,5.281,0,.023,.046,11.513,0x7b5339,M.PLANK)
  for(let d of [-1,1]){
   row.flat(0,D+.014,.559+d*.992,6.358,.084,0x446aa3,M.WHITELINE)
   row.flat(3.139*d,D+.014,.546,.082,1.988,0x446aa3,M.WHITELINE)
  }
  for(let j=-2;j<=2;j++)row.sub(j*1.189,.559,-.584).flat(0,D+.013,0,.071,2.241,white,M.WHITELINE)
 }
 fountain(f,l)
}
function readingRooms(f,l){
 let q=f.sub(-16.041,N)
 // Thin brass frames, dark oak and tall lamps face the reception desks.
 q.box(0,1.658,.167,5.967,2.872,.112,0x765d49,M.PLANK)
 q.box(0,1.647,.238,5.918,2.741,.059,0xb0a392,M.TRAVERTINE)
 q.box(0,3.048,.306,6.109,.137,.512,milk,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*2.981,1.59,.278,.134,2.807,.541,milk,M.STUCCO)
  q.box(s*1.592,1.697,.276,.031,2.528,.043,brass,M.METAL)
 }
 if(l){
  let lamp=f.sub(-16.078,28.92)
  lamp.pole(0,0,.225,.074,.181,brass,M.METAL,.176)
  lamp.pole(0,0,.294,1.589,.022,brass,M.METAL)
  lamp.pole(0,0,1.808,.251,.281,amber,M.GLOW,.244,11)
  for(let s of [-1,1])lamp.pole(0,0,1.928+s*.121,.014,s<0?.284:.246,brass,M.METAL,undefined,11)
  let p=f.sub(-20.848,N)
  p.box(0,1.722,.14,1.586,2.461,.137,trim,M.PLANK)
  p.box(0,1.72,.206,1.453,2.327,.063,0x935838,M.PLANK)
  for(let j=0;j<4;j++){
   let y=.751+j*.561
   p.box(0,y,.296,1.489,.057,.226,oak,M.PLANK)
   for(let i=0;i<5;i++){
    let x=.259*(i-2),k=[0x58423a,0x79634e,0xe7dbcd,0xa38755,0x667576][(i+j)%5]
    p.box(x,y+.178,.331,.144,.311,.097,k,M.FABRIC)
    p.front(x,y+.254,.387,.13,.014,linen)
   }
  }
  p.box(0,2.94,.341,1.583,.053,.322,oak,M.PLANK)
  p.box(0,2.909,.428,1.371,.022,.055,amber,M.GLOW)
 }
 // A dark carpet inset surrounds the two chairs near each end of the lobby.
 if(l>1)for(let [x,z,w,d]of [[-16.178,29.355,7.342,3.923],[-23.941,29.301,4.481,3.826],[-23.981,36.83,4.672,3.126],[-10.637,36.412,3.178,3.623]]){
  let p=f.sub(x,z)
  for(let s of [-1,1]){
   p.flat(s*(w*.5-.093),D+.014,0,.026,d-.129,0xbca689,M.FABRIC)
   p.flat(0,D+.014,s*(d*.5-.093),w-.143,.026,0xbca689,M.FABRIC)
  }
  let n=Math.floor(w/.667),m=Math.floor(d/.667)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)p.sub((i-.5*n+.5)*.667,(j-.5*m+.5)*.667,.785).flat(0,D+.013,0,.189,.189,(i+j)%2?0xa38b73:0x6e5e56,M.FABRIC)
 }
}
export function lobby(f,l){
 canopy(f,l)
 for(let z of [N,S]){
  let p=f.sub((west+east)*.5,z,z===S?pi:0)
  p.box(0,1.671,0,east-west,3.38,.216,ivory,M.STUCCO)
  p.box(0,4.461,0,east-west,2.181,.126,0x697373,M.GLASS)
  p.box(0,3.463,.063,east-west,.144,.251,milk,M.STUCCO)
  p.box(0,.293,.093,east-west,.207,.129,basalt,M.PLANK)
  if(l)for(let j=-4;j<=4;j++)p.box(j*2.052,4.441,.064,.052,2.241,.081,basalt,M.METAL)
 }
 lobbyGlass(f,west,1,l);lobbyGlass(f,east,-1,l)
 skylight(f,l)
 for(let [x,z]of potsIn)pots(f,x,z,rng(x+z),l,1.14,0xe2c8a9,D)
 for(let [x,z,w,d]of [[-16.178,29.355,7.342,3.923],[-23.941,29.301,4.481,3.826],[-23.981,36.83,4.672,3.126],[-10.637,36.412,3.178,3.623]])f.flat(x,D+.009,z,w,d,carpet,M.FABRIC)
 for(let x of deskLocations)folded(f.sub(x,36.21,pi),0,0,l)
 for(let [x,z,a,c]of hearth)seat(f.sub(x,z,a),c,l)
 for(let [x,z]of brassStools){
  f.pole(x,z,D,.462,.217,brass,M.METAL,.262,8)
  f.pole(x,z,D+.471,.031,.251,sand,M.TRAVERTINE,.25,8)
 }
 readingRooms(f,l)
 let q=f.sub(-16.847,38.535,pi)
 q.box(0,1.708,0,8.324,3.02,.136,white,M.TRAVERTINE)
 q.box(0,3.108,.591,7.027,.268,1.311,linen,M.STUCCO)
 for(let s of [-1,1])q.box(s*3.406,1.651,.297,.174,2.93,.645,ivory,M.STUCCO)
 q.box(0,1.51,.066,6.564,2.446,.13,0x9c7864,M.SPLITFACE)
 q.box(0,1.934,.154,2.895,.722,.105,0x593d30,M.PLANK)
 sign(q,0,1.931,.218,2.351,.372,'Sheraton',milk,'Georgia',620,0,false,true)
 if(l){
  for(let i=-2;i<=2;i++)q.box(i*1.568,2.962,.886,.138,.034,.167,amber,M.GLOW)
  for(let [x,z,a]of screens)divider(f.sub(x,z,a),l)
 }else for(let [x,z,a]of screens)f.sub(x,z,a).box(0,1.364,0,2.965,2.396,.091,pale,M.FENCE)
}
