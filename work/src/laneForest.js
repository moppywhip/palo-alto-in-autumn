import {Frame} from './mesh.js'
import {pi,min,max,abs,round,ceil,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {shell,pane,door,shade,blade} from './millwork.js'
import {glass,glazing,entry} from './display.js'
import {pots,bush} from './garden.js'
import {panel,lantern} from './laneDetails.js'

import {ribbon} from './laneGlass.js'

import {mix,clamp} from './palette.js'
// Waverley between the post office and Forest. Each of the five
// façades has distinct setbacks and floor levels.
const putty=0xd8c4a3,lintel=0xdfd9c6,white=0xeee7d6,ochre=0xd8b65e,slate=0x6e6457
const clay=0xa4755b,stone=0xb7a78d,sea=0x365059,wood=0x6a4633,ironwork=0x454446
const red=0x9e472f,blue=0x657d84,flax=0xe9dfb9,glassBlue=0x6b8187
const east=(b,x,z)=>new Frame(b,x,z,-pi/2)
function window(q,l,w,y,t,n=2,bar=.67,frame=lintel,glass=0xada798){
 q.box(0,(t+y)/2,.012,w+.216,t-y+.184,.122,0x817660,M.STONE,29)
 pane(q,0,w,y,t,n,frame,23,l,.076,bar?y+bar*(t-y):0,.051,glass)
 if(!l)return
 q.box(0,y-.061,.073,w+.264,.119,.262,frame,M.PLANK,29)
 q.box(0,t+.073,.064,w+.177,.096,.151,frame,M.PLANK,29)
 for(let s of [-1,1])q.box(s*(w/2+.039),(y+t)/2,.08,.089,t-y+.043,.119,frame,M.PLANK,29)
}
function hipped(f,l,w,d,y,h,c=slate,t=white){
 let r=min(w,d)*.489
 f.box(0,y-.14,0,w-.088,.233,d-.094,t,M.PLANK)
 for(let s of [-1,1])for(let [q,u,v] of [[f.sub(0,s*d/2,s>0?0:pi),w,d],[f.sub(s*w/2,0,-s*pi/2),d,w]]){
  let a=u/2
  q.b.quad(q.p(-a,y,0),q.p(a,y,0),q.p(a-r,y+h,-r),q.p(-a+r,y+h,-r),c,M.ROOF)
  q.beam([-a,y+.035,0],[-a+r,y+h+.035,-r],.084,.166,tint(c,.877),M.ROOF)
  q.box(0,y-.038,.086,u,.14,.163,t,M.PLANK)
  if(l){
   let n=round(u/.835)
   for(let j=0;j<n;j++)q.box(((j+.49)/n-.5)*u,y-.259,-.269,.069,.135,.544,t,M.PLANK)
  }
 }
 f.box(0,y+h,0,w-2*r+.063,.091,d-2*r+.063,c,M.ROOF)
}
function verandaSteps(q,l,w,d,b,n,c){
 for(let j=0;j<n;j++){
  let z=d*(1-(j+.5)/n),y=mix(.142,b,(j+1)/n)
  q.box(0,y/2,z,w,y,d/n+.009,c,M.STONE,29)
  if(l)q.box(0,y-.019,z+d/(n*2),w+.037,.044,.069,lintel,M.STONE,29)
 }
 for(let s of [-1,1]){
  q.beam([s*w*.49,1.121,d],[s*w*.49,b+.931,0],.082,.098,white,M.PLANK)
  q.box(s*w*.49,.691,d,.118,1.187,.116,white,M.PLANK)
  q.box(s*w*.49,1.286,d,.154,.071,.157,lintel,M.PLANK)
 }
}
function balustrade(q,l,w,y,h=.941,c=white){
 for(let t of [y+.099,y+h])q.box(0,t,0,w,.089,.093,c,M.PLANK)
 for(let s of [-1,1])q.box(s*w/2,y+h*.531,0,.142,h+.124,.141,c,M.PLANK)
 if(l){
  let n=round(w/.155)
  for(let i=1;i<n;i++)q.box((i/n-.5)*w,y+h*.496,.003,.044,h-.101,.055,c,M.PLANK,13)
 }
}
function dormer(q,l,y,w,h,d){
 q.box(0,y+h/2,-d/2,w,h,d,0xd5cba9,M.CLAP)
 window(q,l,w*.878,y+.149,y+h-.141,3,0,white,0x747263)
 hipped(q.sub(0,-d/2),0,w+.471,d+.474,y+h+.087,.644)
}
function bungalow(b,r,l){
 const rear=r[0]===64477,x=rear?309.648:325.786,z=rear?237.216:233.207
 const w=rear?9.214:8.115,d=rear?11.056:14.01,y=rear?3.296:3.713
 let f=east(b,x,z),R=rng(x)
 f.box(0,y*.5,-d/2,w,y,d,rear?0xd1c6a4:0xe2ded1,M.CLAP)
 hipped(f.sub(0,-d/2),l,w+.879,d+.963,y,.481*w/2)
 f.box(0,.313,-d/2,w+.088,.624,d+.083,stone,M.STONE)
 if(!rear){
  // Lower porch with tapered uprights and a small dormer behind it.
  f.box(0,.359,1.216,w+.042,.651,2.601,putty,M.CLAP)
  hipped(f.sub(0,.672),l,w+.821,4.965,3.318,1.066)
  dormer(f.sub(.814,-.563),l,3.679,2.241,.842,2.572)
  for(let s of [-1,1]){
   f.box(s*3.859,.907,2.2,.512,1.619,.504,putty,M.BRICK)
   f.box(s*3.859,1.703,2.2,.66,.111,.671,white,M.PLANK)
   f.box(s*3.859,2.47,2.2,.243,1.484,.218,white,M.PLANK)
   f.box(s*3.859,3.033,2.2,.343,.193,.344,lintel,M.PLANK)
   balustrade(f.sub(2.479*s,2.187),l,2.417,.67,.851)
   window(f.sub(s*2.384,.031),l,1.912,1.148,2.741,3,.837,white)
   balustrade(f.sub(s*3.871,1.126,-s*pi/2),l,2.187,.694,.886)
  }
  verandaSteps(f.sub(0,2.509),l,2.254,.911,.704,3,stone)
  f.flat(0,.149,3.963,2.129,1.919,0xc5b598,M.CONCRETE)
  lantern(f,-.922,2.418,.329,l)
  door(f.sub(0,.044,0,.544),0,.012,1.197,2.294,0x534537,l,'640',false,23,true,.551)
  for(let s of [-1,1])for(let j=0;j<3;j++)bush(f,s*(1.878+j*.783),.135,3.097,.616,R.b(.526,1.086),0x5b692e,R,min(l,1))
 }else{
  f.box(0,.322,.455,3.044,.617,1.002,stone,M.STONE)
  for(let s of [-1,1])window(f.sub(2.838*s,0),l,1.96,.982,2.477,3)
  door(f.sub(0,.079,0,.409),0,0,1.173,2.335,wood,l,'646',false,23)
 }
 for(let s of [-1,1]){
  let q=f.sub(s*w/2,-d/2,-s*pi/2)
  for(let i=-1;i<=1;i++)window(q.sub(i*d*.288,0),max(0,l-1),1.267,1.071,2.517)
 }
}
function yellow(b,r,l){
 let q=east(b,323.889,248.302),w=10.639,d=12.104,y=7.019,R=rng(650)
 q.flat(-7.629,.156,-8.116,3.272,28.184,0xc1b9ac,M.CONCRETE)
 q.box(0,y*.5,-d/2,w,y,d,ochre,M.CLAP)
 q.box(0,.497,-d/2,w+.045,.945,d+.017,0x8e8071,M.BRICK)
 q.box(.892,3.477,-17.57,8.973,6.941,11.456,ochre,M.CLAP)
 hipped(q.sub(0,-d/2),l,w+1.166,d+1.262,y,2.616)
 hipped(q.sub(.892,-17.593),min(l,1),10.013,12.216,6.991,1.843)
 q.box(-4.804,4.538,-7.881,1.119,8.959,.644,clay,M.BRICK)
 q.box(-4.819,9.019,-7.885,1.208,.141,.766,0xa98e78,M.BRICK)
 dormer(q.sub(0,-.833),l,7.077,3.062,1.029,3.873)
 for(let s of [-1,1]){
  let a=q.sub(s*w/2,-d/2,-s*pi/2)
  dormer(a.sub(-.431,-.927),min(l,1),7.058,2.719,.976,3.173)
  for(let j=0;j<3;j++)for(let h of [1.644,4.672])window(a.sub((j-1)*4.082,0),l,1.116,h,h+1.669,1,.543)
  for(let H of [.997,3.877,6.761])a.box(0,H,.049,d,.106,.117,white,M.PLANK)
  a.box(s*5.972,3.626,.063,.191,6.168,.135,white,M.PLANK)
  let back=q.sub(.892+s*4.489,-17.571,-s*pi/2)
  for(let x of [-3,1,4])for(let h of [1.451,4.566])window(back.sub(x,0),max(0,l-1),1.157,h,h+1.512,1,.614)
 }
 let f=q.sub(0,2.287)
 f.box(0,.529,-1.142,10.57,1.026,2.342,putty,M.CLAP)
 f.box(0,1.007,-1.141,10.741,.166,2.493,white,M.PLANK)
 f.box(0,3.922,-1.126,10.926,.263,2.731,white,M.PLANK)
 f.box(0,4.112,-1.181,10.868,.187,2.621,lintel,M.PLANK)
 verandaSteps(f.sub(0,.107),l,2.264,1.782,1.087,5,stone)
 f.flat(0,.149,2.912,2.418,1.998,0xc6b594,M.CONCRETE)
 for(let s of [-1,1]){
  let x=4.952*s
  for(let dx of [x,1.406*s]){
   f.pole(dx,-.25,1.017,2.772,.181,white,M.PLANK,.139,11)
   f.box(dx,1.256,-.25,.409,.384,.413,lintel,M.STONE)
   f.box(dx,3.732,-.25,.409,.206,.431,white,M.PLANK)
   f.box(dx,3.558,-.25,.349,.108,.344,lintel,M.PLANK)
  }
  balustrade(f.sub(3.172*s,-.224),l,3.373,1.055,.889)
  balustrade(f.sub(x,-1.156,-s*pi/2),l,2.309,1.051,.968)
  balustrade(f.sub(x,-1.141,-s*pi/2),l,2.412,4.16,.928)
  window(q.sub(s*3.186,0),l,2.112,1.494,3.334,3,.721,white)
  window(q.sub(s*2.964,0),l,1.183,4.611,6.393,1,.542,white)
  for(let j=0;j<5;j++)bush(f,s*(1.649+j*.897),.132,1.064,.598,R.b(.504,.898),R.pick([0x4d6128,0x52732a]),R,min(l,1),j%2?0:0xe3c6d3)
 }
 balustrade(f.sub(0,-.119),l,10.139,4.166,.922)
 door(q.sub(0,.078,0,.936),0,0,1.744,2.461,0x554032,l,'650',true,23,true,.356)
 door(q.sub(0,.06,0,4.001),0,0,1.966,2.441,white,l,'',true,23,false,.221)
 lantern(f,0,3.359,-1.256,l,.252)
 let G=q.sub(-6.221,-18.212)
 G.box(0,1.526,-2.732,5.871,3.052,6.079,ochre,M.CLAP)
 G.box(0,1.322,.369,5.161,2.392,.137,white,M.PLANK)
 hipped(G.sub(0,-2.718),min(l,1),6.481,6.541,3.112,1.128)
 for(let j=1;j<6;j++)G.front(0,.173+j*.375,.449,5.112,.032,0xa8a292,M.PLANK)
}
function apartments(b,r,l){
 let q=east(b,326.894,206.862),y=6.839,d=20.773,w=9.348
 q.box(0,y/2,-d/2,w,y,d,0xe1d7b2,M.STUCCO)
 q.box(-.247,3.496,-10.42,w-.199,6.993,d-.011,0xd9cfaf,M.STUCCO)
 q.box(-1.098,3.449,-22.641,5.382,6.891,5.661,0xe5dbbc,M.STUCCO)
 q.flat(0,.151,1.717,9.719,3.458,0xb2a895,M.CONCRETE)
 q.box(.069,7.012,-d/2,w+.241,.416,d+.123,0xe2d8b6,M.STUCCO)
 q.box(.069,7.248,-d/2,w+.359,.096,d+.218,0x98866a,M.METAL)
 q.box(0,7.063,0,3.602,.691,.313,0xe2d6b6,M.STUCCO)
 for(let [x,w,n] of [[-3.272,1.682,2],[-1.069,1.652,2],[.864,.771,1],[3.126,1.56,2]]){
  window(q.sub(x,.015),l,w,x===.864?5.48:4.51,6.061,n,0,0x696e68)
  for(let s of [-1,1])if(n>1)q.box(x+s*(w/2+.179),5.311,.061,.228,1.669,.111,0x596960,M.PLANK,29)
 }
 for(let x of [-3.161,1.032,3.193])window(q.sub(x,0),l,x===-3.161?1.878:1.064,.893,2.426,2,0,0x5c675f)
 door(q.sub(-1.164,.105),0,0,1.167,2.49,0x3c473d,l,'628',false,23,true,.491)
 shade(q,-1.164,3.057,1.882,.088,.827,0x374e4d,l,'','Sans',white,.512,.151)
 q.box(4.979,1.831,-5.356,1.331,3.648,10.618,flax,M.STUCCO)
 shade(q,4.939,2.869,1.296,.063,.542,0x374e4d,l,'','Sans',white,.417,.19)
 for(let s of [-1,1]){
  let a=q.sub(s*4.713,-d/2,-s*pi/2)
  for(let j=-2;j<=2;j++)for(let y of [.971,4.215])if(y>3||s<0||j>0)window(a.sub(j*3.937,0),min(l,1),1.501,y,y+1.433,2,0,0x535f5c)
 }
}
function blueGlass(v,l,w,h,t,z=.115,c=ironwork){
 ribbon(v.sub(0,z),l,w,h,t,round(w/1.939),c,glassBlue,.012)
}
function wil(b,r,l){
 // Two commercial floors. The screened loggia on level three is
 // several metres deep with an opening above it and a glass balustrade.
 const q=east(b,330.102,220.242),w=15.193,d=32.137,panel=0xc5bfb0,zinc=0x717977,slab=0xaba99c
 q.box(0,5.761,-18.102,w,11.522,28.069,panel,M.CONCRETE)
 q.box(0,3.684,-2.041,w,7.369,4.088,panel,M.CONCRETE)
 q.box(.472,13.521,-19.691,w-.964,4.124,24.961,panel,M.CONCRETE)
 q.box(0,7.711,-28.419,7.586,15.422,7.515,panel,M.CONCRETE)
 q.box(-4.817,16.696,-28.618,5.206,2.669,7.08,zinc,M.METAL)
 for(let y of [3.692,7.436,11.441,15.231]){
  let x=y>12?.33:y>10?-1.203:0,t=y>12?-19.151:y>10?-15.611:-16.026
  q.box(x,y,t,y>12?w-.379:y>10?w-2.248:w+.131,.335,y>12?25.884:32.572,slab,M.CONCRETE)
 }
 for(let s of [-1,1]){
  let v=q.sub(s*w*.5,-18.053,-s*pi/2)
  for(let i=0;i<3;i++){
   let y=.619+i*3.824
   for(let [x,w] of [[-10.314,5.672],[-1.38,9.143],[8.417,7.132]]){
    blueGlass(v.sub(x,0),min(l,1),w,y,y+2.786,.129)
   }
  }
  let p=q.sub(s*7.102+.472,-18.856,-s*pi/2)
  for(let x of [-7.849,1.195,8.817])blueGlass(p.sub(x,.034),min(l,1),6.213,12.049,14.831)
 }
 for(let [x,w]of [[-6.627,1.631],[-3.316,4.681],[.603,2.805]]){
  blueGlass(q.sub(x,0),l,w,.242,3.485,.147,sea)
 }
 q.box(3.615,1.828,.041,2.708,3.204,.133,0x33464a,M.METAL)
 door(q.sub(3.624,.147),0,0,2.366,3.39,ironwork,l,'636',true,23,false,.115)
 q.box(2.404,2.268,.17,.124,2.289,.117,white,M.STONE)
 q.box(3.653,3.315,.441,2.643,.151,.912,slab,M.CONCRETE)
 blueGlass(q.sub(-2.167,0),l,10.609,3.926,7.194,.134)
 blueGlass(q.sub(4.204,0),l,1.942,3.885,7.215,.173)
 q.box(-3.151,3.971,.182,8.271,.453,.102,0x2e393d,M.METAL)
 sign(q,-6.581,3.977,.243,1.36,.42,'WiL',white,'Sans',745,-2)
 sign(q,-3.132,3.971,.244,5.247,.291,'WORLD INNOVATION LAB',white,'Sans',492,2)
 // Slim vitrined stair tower at the northern end of the frontage.
 let T=q.sub(6.249,.179)
 T.box(0,7.061,-1.732,2.882,14.103,3.494,slab,M.CONCRETE)
 T.front(0,8.617,.065,2.495,10.471,0x526675,M.GLASS)
 for(let z of [3.327,7.533,11.296,13.894])T.box(0,z,.101,2.486,.116,.103,ironwork,M.METAL)
 blueGlass(T,l,2.427,.218,3.263,.191)
 for(let s of [-1,1])T.box(s*1.241,8.439,.087,.121,10.947,.089,ironwork,M.METAL)
 blueGlass(q.sub(-1.534,-4.003),l,11.49,7.646,11.237)
 for(let s of [-1,1]){
  let x=s*5.973-1.499
  q.box(x,9.478,-2.026,.285,3.788,4.249,slab,M.CONCRETE)
 }
 q.box(-1.661,11.307,-1.869,11.898,.217,4.169,white,M.CONCRETE)
 q.box(-1.622,11.192,-2.115,8.046,.071,2.21,0x7d959b,M.GLASS)
 q.box(-1.616,8.134,.172,11.728,1.114,.043,0x8ca2a8,M.GLASS)
 q.box(-1.618,8.693,.173,11.772,.044,.055,0xb7bbb3,M.METAL)
 for(let x of [-7.465,-.24,3.407])q.box(x,9.515,.086,.143,3.927,.331,zinc,M.METAL)
 q.box(2.068,9.504,-1.881,4.557,.207,4.213,zinc,M.METAL)
 blueGlass(q.sub(-.537,-7.087),l,12.067,11.701,15.233)
 q.box(-1.411,12.201,.271,11.947,1.181,.033,0x8da3a3,M.GLASS)
 q.box(-1.412,12.791,.239,11.952,.049,.061,zinc,M.METAL)
 for(let j of [-3.618,.277])q.box(j,13.329,-5.058,.229,4.014,7.211,slab,M.CONCRETE)
 // Deep rooftop solar banks, staggered at the north stair.
 for(let j=0;j<16;j++){
  let x=j%2?2.192:-3.237,z=-8.986-Math.floor(j*.5)*2.969
  q.box(x,15.768,z,5.213,.072,2.736,0x293744,M.GLASS)
  q.box(x,15.572,z,.113,.347,2.533,zinc,M.METAL)
  if(l)for(let s of [-1,1])q.box(x+s*2.595,15.808,z,.089,.041,2.751,zinc,M.METAL)
 }
}
function waveNav(g,r){
 const id=r[0]
 if(id===66780){g.poly(r[4]);return true}
 if(id===51755){
  let f=east(null,326.894,206.862)
  g.rect(f,0,-10.396,9.368,20.792)
  g.rect(f,-1.098,-22.641,5.382,5.661)
  g.rect(f,4.979,-5.356,1.331,10.618)
  return true
 }
 if(id===64477||id===64476){
  let rear=id===64477,f=rear?east(null,309.648,237.216):east(null,325.786,233.207)
  if(rear){
   g.rect(f,0,-5.542,9.231,11.087)
   g.rect(f,0,.459,3.049,1.042)
  }else{
   g.rect(f,0,-7.021,8.124,14.042)
   for(let s of [-1,1]){
    g.rect(f,s*2.531,2.588,2.823,1.048)
    g.wall(325.818,233.207-s*3.918,328.211,233.207-s*3.918,.127)
    g.wall(328.127,233.207-s*1.131,329.208,233.207-s*1.131,.086)
   }
  }
  return true
 }
 if(id===64478){
  let f=east(null,323.889,248.302)
  g.rect(f,0,-6.052,10.639,12.111)
  g.rect(f,.892,-17.57,8.973,11.456)
  g.rect(f,-6.221,-20.963,5.871,6.187)
  for(let s of [-1,1]){
   g.rect(f,s*3.334,3.017,4.532,1.642)
   g.wall(323.945,248.302-s*5.052,326.172,248.302-s*5.052,.144)
   g.wall(326.237,248.302-s*1.112,327.931,248.302-s*1.112,.089)
  }
  return true
 }
}
export function forestGrade(x,z){
 if(x<323.758||x>329.297||z<228.98||z>253.827)return null
 if(z>=242.979&&z<253.644){
  if(x<=326.296)return 1.081
  if(abs(z-248.302)<1.171&&x<=328.127)return mix(1.081,.143,clamp((x-326.273)/1.839))
 }
 if(z>229.181&&z<237.233&&x>325.797){
  if(x<=328.325)return .704
  if(abs(z-233.207)<1.197&&x<=329.256)return mix(.704,.141,clamp((x-328.318)/.927))
 }
 return null
}
export const forestWave={51755:apartments,66780:wil,64476:bungalow,64477:bungalow,64478:yellow,64479:forestCourt}
export function forestBlocks(g,r){return waveNav(g,r)||forestWalls(g,r)}

// The Forest Avenue condominium block. The west wing turns 45 degrees
// over the Gilman stair. Balconies recede into a staggered set of courts.
const pale=0xeaddc6,sand=0xd6bd9d,taupe=0xc8ac8b,jade=0x41695f
const cantera=0xb6a18d,honey=0xe2c59d,sauce=0xb65632
const floor2=3.493,period=3.142
function loggia(q,l,w,d,n,c=sand,open=true){
 let y0=floor2,y1=y0+period*n
 // q is at the front edge of this bay. Set glazing back at the rear.
 for(let s of [-1,1])q.box(s*(w/2-.143),(y1+y0)/2,-d/2,.284,y1-y0,d+.161,c,M.STUCCO)
 q.box(0,(y1+y0)/2,-d-.039,w,y1-y0,.143,c,M.STUCCO)
 for(let j=0;j<n;j++){
  let y=y0+period*j,v=q.sub(0,-d+.093)
  q.box(0,y+.029,-d/2,w,.23,d+.163,c,M.STUCCO)
  pane(v,0,w-.744,y+.137,y+2.696,w>4?3:2,ironwork,23,l,.114,0,.049,0x95978e)
  if(!open||j===0&&w<4.836){
   q.box(0,y+.639,0,w,1.038,.229,c,M.STUCCO)
   q.box(0,y+1.151,0,w,.066,.268,tint(c,.834),M.STONE)
   if(w>4.443)q.box(0,y+1.926,.043,.214,1.667,.294,c,M.STUCCO)
  }else{
   q.box(0,y+1.098,0,w-.22,.056,.059,jade,M.METAL)
   q.box(0,y+.199,0,w-.21,.065,.058,jade,M.METAL)
   if(l){
    let count=round(w/.128)
    for(let m=1;m<count;m++)q.box(w*(m/count-.5),y+.629,.023,.024,.902,.024,m%9?jade:ironwork,M.METAL,13)
   }
  }
  if(l)q.pole(0,-d/2,y+2.861,.137,.157,white,M.METAL,.133,7)
 }
 q.box(0,y1-.038,-d/2,w+.127,.247,d+.292,c,M.STUCCO)
}
function blockBay(q,l,w,n,cols=2,c=pale){
 let h=period*n
 q.box(0,floor2+h/2,-.656,w,h,1.312,c,M.STUCCO)
 for(let j=0;j<n;j++){
  let y=floor2+j*period
  for(let i=0;i<cols;i++){
   let x=((i+.5)/cols-.5)*(w-.684)
   let a=(w-.676)/cols
   window(q.sub(x,0),max(0,l-1),a*.656,y+.627,y+2.458,a>2.173?2:1,0,0x746250)
  }
 }
 q.box(0,floor2+h+.021,-.332,w+.117,.133,.781,c,M.STONE)
 q.box(0,floor2+h+.132,-.044,w+.141,.146,.561,0xb97755,M.TILE)
}
function frontSuite(q,l,w,num='',name='',blade=false){
 q.box(0,1.726,-.264,w,3.33,.55,cantera,M.AGGREGATE)
 q.box(0,3.354,-.054,w,.131,.315,tint(cantera,.867),M.STONE)
 if(!num){
  let n=ceil(w/1.462)
  for(let j=0;j<n;j++){
   let x=((j+.5)/n-.5)*(w-.5)
   pane(q,x,(w-.5)/n-.149,.396,2.936,1,0x654c3e,23,l,.047,0,.052,0x858179)
   if(l)for(let k=0;k<14;k++)q.front(x,.473+k*.168,.061,(w-.5)/n-.219,.108,0x9e9b8a,M.METAL)
  }
  return
 }
 q.box(0,1.432,.037,w-.711,2.583,.142,0x644a36,M.PLANK)
 q.front(0,1.507,.112,w-.96,2.137,0x655446,M.GLASS)
 let double=w>3.802
 door(q,0,.161,double?1.916:1.208,2.588,0x42372c,l,num,double,23,true,.242)
 let s=double?1.301:.937
 for(let k of [-1,1])if(w/2-.303>s+.248)pane(q,k*s,.433,.311,2.562,1,0x473b32,23,l,.138,0,.031)
 if(blade){
  shade(q,0,3.361,min(w-.149,4.138),.057,.948,sauce,l,'','Sans',0,.546,.264)
  sign(q,0,2.703,1.025,min(w*.66,num.length*.214),.174,num,white,'Sans',600,5)
 }
 if(name){
  q.box(w*.415,1.55,.112,.69,.396,.073,0x685441,M.METAL)
  sign(q,w*.415,1.562,.161,.623,.231,name,white,'Sans',543,1)
 }
}
function forestElevations(b,l){
 // Narrow western entrance under the gable, angular tower next door and
 // taller balconies in front of the residential lobby.
 const south=(x,z=271.114,a=0)=>new Frame(b,x,z,a)
 let q=south(282.126,270.876)
 frontSuite(q,l,5.751,'375','Spotnana',true)
 let p=q.sub(0,.171),h=floor2+4*period
 loggia(p,l,5.694,2.374,4,pale,false)
 p.box(.43,9.691,-.193,.409,12.394,.535,pale,M.STUCCO)
 for(let s of [-1,1]){
  p.beam([s*3.201,h-.118,.077],[0,h+2.421,.095],.343,.577,pale,M.STUCCO)
  p.beam([s*3.222,h+.081,.088],[0,h+2.582,.243],.159,.511,sauce,M.TILE)
  p.b.quad(p.p(s*3.182,h+.072,.095),p.p(0,h+2.571,.095),p.p(0,h+2.571,-7.447),p.p(s*3.182,h+.072,-7.447),sauce,M.TILE)
  p.sub(s*1.879,-1.462).box(0,h+.074,0,.117,.628,2.973,white,M.PLANK)
 }
 p.b.tri(p.p(-2.992,h-.389,-2.487),p.p(2.992,h-.389,-2.487),p.p(0,h+2.261,-2.487),warmSand,M.STUCCO)
 for(let j=-4;j<=4;j++)p.box(j*.534,h-.366,.099,.119,.829,.285,pale,M.STUCCO)
 let F=south(286.149,270.934)
 frontSuite(F,l,2.316)
 blockBay(F,l,2.223,4,1,pale)
 let A=south(289.465,271.104,-.631)
 frontSuite(A,l,3.488)
 loggia(A,l,3.486,1.721,4,honey,true)
 let B=south(291.924,270.786,.523)
 blockBay(B,l,2.818,4,1,pale)
 frontSuite(B,l,2.817)
 let L=south(296.751,272.224)
 frontSuite(L,l,5.696,'365','365 FOREST',true)
 frontSuite(L.sub(-3.803,-.218),l,1.92)
 frontSuite(L.sub(3.917,-.162),l,2.041)
 loggia(L.sub(-2.344,0),l,4.704,3.091,4,pale,false)
 loggia(L.sub(2.347,0),l,4.707,3.089,4,pale,false)
 let J=south(302.977,271.084)
 frontSuite(J,l,3.228)
 blockBay(J,l,3.246,4,1,pale)
 let C=south(307.826,272.262)
 frontSuite(C,l,5.747)
 loggia(C,l,5.764,2.804,4,sand,true)
 let entry=south(312.316,272.167)
 frontSuite(entry,l,3.407,'385','DAILY POST',true)
 blockBay(entry,l,3.321,3,2,pale)
 for(let s of [-1,1]){
  entry.pole(s*.583,-.793,12.746,3.377,.219,pale,1,.219,9)
  entry.pole(s*.583,-.793,16.123,.281,.248,ironwork,17,.242,9)
 }
 let U=south(317.162,270.833)
 frontSuite(U,l,6.488)
 loggia(U,l,6.414,2.726,3,pale,true)
 blockBay(U.sub(0,-2.603),l,6.138,4,2,pale)
 let P=south(324.823,270.633)
 frontSuite(P,l,8.727)
 blockBay(P,l,8.758,2,4,pale)
 blockBay(P.sub(-2.673,-.517),l,3.732,3,1,sand)
 for(let j=0;j<2;j++)loggia(P.sub(1.563+j*1.873,.122),l,2.057,1.211,2,pale,true)
}
const warmSand=0xdcc69f
function eastCorner(b,l){
 let q=east(b,329.361,264.37)
 frontSuite(q.sub(.884,0),l,5.026,'680    690','',true)
 frontSuite(q.sub(-3.78,0),l,4.296)
 q.box(0,6.538,-3.759,11.909,6.387,7.552,pale,1)
 for(let y of [4.224,7.374]){
  window(q.sub(-3.186,.029),l,.829,y,y+1.26,1,0,wood)
  window(q.sub(1.634,.029),l,.854,y,y+1.796,1,0,wood)
 }
 window(q.sub(-1.834,.029),l,.881,4.19,5.413,1,0,wood)
 window(q.sub(-.508,.029),l,.882,4.19,5.414,1,0,wood)
 q.box(-1.37,9.864,-.016,9.544,.164,.376,groundCream,M.STONE)
 let R=q.sub(-1.367,-4.258)
 R.box(0,11.121,-1.22,7.666,2.934,2.371,sand,1)
 balustrade(q.sub(-1.892,-.543),l,7.925,9.907,.925,ironwork)
 for(let s of [-1,1]){
  R.pole(s*2.134,-1.647,12.078,1.474,.142,stone,17,.149,9)
  R.pole(s*2.134,-1.647,13.544,.192,.193,ironwork,17,.196,7)
 }
 let J=q.sub(5.056,-.04)
 J.box(0,8.177,-2.714,2.94,9.522,5.568,putty,1)
 J.box(0,1.731,-2.963,2.978,3.577,4.139,putty,1)
 J.front(0,1.599,.179,2.448,2.819,0x4d4238,M.GLASS)
 for(let i=0;i<5;i++)J.box(0,.167+i*.091,1.327-i*.251,2.663,.329,.321,stone,M.STONE)
 J.box(0,1.796,.21,.101,2.561,.054,stone,M.STONE)
 J.box(1.413,1.613,.026,.276,3.419,.371,0x8d7560,1)
 for(let y of [4.139,7.139,10.159])window(J.sub(.236,.102),l,.738,y,y+1.452,1,0,ironwork)
}
const groundCream=0xebe2d0
function garage675(q,l){
 q.box(0,1.769,-.486,8.783,3.481,.975,sand,M.AGGREGATE)
 q.front(-1.11,1.552,.056,5.751,2.825,0x393632,M.MATTE)
 q.front(3.139,1.56,.064,1.732,2.846,0x4f3e31,M.MATTE)
 for(let j=0;j<30;j++)q.box(-3.908+j*.192,1.543,.149,.044,2.767,.059,ironwork,M.METAL,13)
 for(let y of [.271,1.478,2.881])q.box(-1.082,y,.151,5.861,.077,.086,ironwork,M.METAL)
 sign(q,3.11,2.424,.176,.632,.154,'675',white,'Sans',548,5)
}
function forestCourt(b,r,l){
 shell(b,[64479,3,3.379,0,r[4]],0,cantera,M.AGGREGATE,[])
 const f=new Frame(b)
 let apricot=0xcfb692
 f.box(283.556,9.374,250.113,31.204,12.234,14.31,warmSand,1)
 f.box(271.96,9.471,260.601,9.442,12.293,12.054,apricot,1)
 f.box(292.451,9.373,262.004,25.092,12.172,11.821,pale,1)
 f.box(313.372,7.592,263.342,24.302,8.632,10.842,apricot,1)
 f.box(304.971,13.299,262.464,11.916,4.566,9.261,apricot,1)
 f.box(318.547,1.812,258.729,14.567,3.504,.539,cantera,1)
 for(let y of [4.17,7.297,10.376]){
  const q=new Frame(b,311.417,257.979,pi)
  for(let j=-3;j<=3;j++)window(q.sub(j*3.068,0),max(0,l-1),1.452,y,y+1.678,2,0,wood)
 }
 const west=(x,z,a=pi/2)=>new Frame(b,x,z,a)
 let a=west(265.929,247.637)
 garage675(a,l)
 loggia(a.sub(-1.113,0),l,5.764,1.469,4,pale,false)
 blockBay(a.sub(3.114,-.02),l,2.838,4,1,pale)
 let B=west(265.038,255.749,pi*.748)
 loggia(B,l,4.828,2.361,4,sand,true)
 frontSuite(B,l,4.758)
 let W=west(264.637,260.582)
 loggia(W,l,5.613,1.923,4,sand,false)
 frontSuite(W,l,5.713)
 let C=west(264.664,266.069)
 frontSuite(C,l,5.646,'675','',true)
 blockBay(C,l,5.671,4,3,honey)
 C.box(2.298,16.307,-.47,.824,1.777,1.181,sand,1)
 C.pole(2.319,-.458,16.873,.593,.202,ironwork,M.METAL)
 let q=new Frame(b,268.464,268.902,-.226)
 blockBay(q,l,6.429,4,2,honey)
 frontSuite(q,l,6.502)
 let k=new Frame(b,274.084,266.017,-.822)
 loggia(k,l,7.443,1.293,4,pale,true)
 let j=new Frame(b,278.757,268.677,.874)
 blockBay(j,l,4.728,4,1,sand)
 frontSuite(j,l,4.739)
 for(let i=0;i<3;i++)j.pole(.772*i-1.232,-.347,15.813,1.924,.219,stone,M.CONCRETE,.263,8)
 let N=new Frame(b,282.585,242.793,pi)
 for(let i=0;i<10;i++)for(let h of [4.32,7.474,10.588,13.743])window(N.sub((i-4.5)*3.197,0),0,1.78,h,h+1.344,2,0,wood)
 for(let j=0;j<6;j++)N.box((j-2.5)*5.221,1.419,-.096,4.776,2.71,.522,0x56473d,M.METAL)
 forestElevations(b,l)
 eastCorner(b,l)
 let R=rng(365)
 for(let x of [282.125,290.939,299.844,307.173,316.772,322.346])for(let s of [-1,1])pots(f,x+s*(x<286?1.834:1.017),x<286||x>315?271.562:273.004,R,l,1.016,0xc68a7a,.146)
 for(let [x,z]of [[264.18,254.891],[264.017,258.592],[270.687,269.17],[275.303,267.538]])for(let i=-1;i<=1;i++)bush(f,x+i*.519,.135,z,.577,R.b(.566,1.009),0x526332,R,min(1,l))
}
function forestWalls(g,r){
 if(r[0]!==64479)return
 let F=new Frame(null)
 g.poly(r[4])
 g.rect(F,330.017,259.321,1.374,2.819)
 g.rect(F,273.684,265.036,6.082,4.117)
 g.wall(264.441,251.916,263.392,257.514,.323)
 g.wall(263.421,257.501,264.69,267.934,.407)
 g.wall(277.719,269.821,291.216,271.193,.26)
 g.wall(291.221,271.185,310.735,272.183,.111)
 for(let x of [282.125,290.939,299.844,307.173,316.772,322.346])for(let s of [-1,1])g.disc(x+s*(x<286?1.834:1.017),x<286||x>315?271.562:273.004,.419)
 return true
}

