// The former Verizon showroom. See references/steam.md for the ARB
// elevations and area schedule. No store imagery behind the glazing.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {Frame} from './mesh.js'
import {glass} from './display.js'
import {sign} from './atlas.js'

const granite=0x615954,smoke=0xada89f,white=0xf1ede4,straw=0xe2d9c8,cap=0xada18e,wall=M.STUCCO
const zinc=0x999e9e,alum=0xbec1bd,coal=0x393c3f,steel=M.METAL,chrome=M.CHROME
const opening=7.472,returnX=1.416,lite=-.209,setback=1.242
function tile(q,x,z,w,d,n){
 for(let j=0;j<n;j++){
  let sw=w/n
  q.box(x+w*((j+.5)/n-.5),.087,z,sw-.005,.159,d,tint(granite,1+.057*cos(j*3.69)),M.AGGREGATE,31)
 }
}
function fascia(q,l){
 for(let s of [-1,1]){
  q.box(s*7.872,2.986,-.207,.794,5.978,.533,smoke,wall)
  q.box(s*7.851,.484,-.111,.841,.653,.431,granite,M.AGGREGATE)
  q.box(s*7.841,.825,-.088,.853,.053,.428,0x887d71,M.AGGREGATE)
  q.box(s*7.476,2.367,-.719,.083,2.985,1.412,smoke,wall)
 }
 q.box(0,5.052,-.166,16.522,2.112,.481,straw,wall)
 q.box(0,4.071,.104,16.548,.288,.601,white,wall)
 q.box(0,3.876,-.697,15.021,.168,1.797,white,wall)
 q.box(0,3.782,-.234,14.981,.097,.157,coal,steel)
 q.box(0,6.076,.014,16.554,.079,.264,cap,steel)
 if(l){
  for(let i=-3;i<=3;i++)q.box(i*2.379,5.1,.079,.014,1.776,.011,0xc7bcac,wall)
  for(let d of [-1,1])q.box(d*7.798,2.37,.067,.014,2.984,.014,0x837c73,wall)
  q.box(0,4.219,.299,16.535,.027,.218,cap,steel)
  q.box(0,3.957,.418,16.48,.02,.049,0xcac6b9,steel)
 }
 for(let j=-1;j<=1;j++){
  q.pole(j*.912,-.649,3.767,.044,.095,0x656461,steel,.098,11)
  q.pole(j*.912,-.649,3.761,.009,.073,0xfff2db,M.GLOW,.074,12)
 }
}
function windows(q,l){
 const w=opening-returnX
 for(let s of [-1,1]){
  const x=s*(returnX+w/2)
  const bay=q.sub(x,lite)
  // Polished granite plinth with individual joints and setting blocks.
  for(let j=0;j<5;j++){
   const a=(j-2)*w*.2
   bay.box(a,.361,.043,w*.2-.006,.416,.254,tint(granite,.964+.058*cos(j*7.98)),M.AGGREGATE)
   if(l)bay.box(a,.584,.052,w*.2-.005,.043,.284,0x81776f,M.SLATE)
  }
  glass(bay,0,w,.618,3.789,0,.622)
  bay.box(0,.632,.001,w,.055,.084,alum,chrome)
  for(let j=-2;j<=2;j++){
   let u=j*w/4
   bay.box(u,2.19,.004,.026,3.121,.038,coal,steel)
   if(l){
    bay.box(u,2.19,.024,.011,3.103,.014,zinc,chrome)
    for(let y of [.684,3.696])bay.box(u,y,.014,.157,.075,.061,alum,chrome)
   }
  }
  if(l)for(let i=-8;i<=8;i++)
   bay.front(.331*i,1.126,.034,.047,.046,0xd4d2ca,M.MATTE)
  const edge=q.sub(s*returnX,-(setback-lite)*.5,s*pi/2)
  glass(edge,0,setback+lite,.195,3.733,0,.552)
  edge.box(0,.205,0,setback+lite,.082,.072,zinc,steel)
  tile(q,s*returnX*.5,-.688,returnX,1.439,3)
 }
 // The transom is above the pair of inactive glass doors.
 const f=q.sub(0,-setback)
 glass(f,0,2*returnX,.244,3.737,0,.531)
 for(let y of [.212,2.546,3.74])f.box(0,y,.012,2.849,.093,.106,zinc,steel)
 f.box(0,1.389,.007,.026,2.339,.035,zinc,steel)
 for(let s of [-1,1]){
  for(let x of [.982,returnX])f.box(x*s,1.382,.022,.042,2.348,.073,alum,steel)
  for(let y of [.294,2.459])f.box(s*.508,y,.014,.932,.086,.077,alum,steel)
  if(l){
   for(let v of [-1,1])f.pole(.11*s,v*.112,.834,.766,.018,zinc,chrome,.019,9)
   for(let y of [.912,1.511])f.pipe([s*.11,y,-.117],[s*.11,y,.117],.019,zinc,chrome)
   f.box(s*.11,1.21,.134,.064,.125,.024,coal,steel)
   f.box(s*.981,2.37,.061,.277,.064,.116,0x93999b,steel)
  }
 }
 sign(f,0,2.922,.044,.862,.275,'219',white,'Sans',600,7,false,true)
}
function mezzanine(q,l){
 q.box(0,2.877,-25.013,15.942,.179,9.126,tint(smoke,.773),M.CONCRETE)
 q.box(0,2.854,-20.433,15.764,.237,.137,white,wall)
 q.box(0,1.484,-21.361,15.793,2.766,.172,0xc1b5a2,wall)
 q.box(0,3.639,-20.494,15.817,.064,.069,coal,steel)
 for(let j=-7;j<=7;j++)q.box(1.096*j,3.32,-20.495,.039,.678,.046,coal,steel)
 for(let x of [-4,2.85,4.12]){
  q.box(x,1.343,-21.248,1.173,2.383,.129,coal,M.VINYL)
  q.box(x,1.325,-21.165,1.079,2.298,.064,0x947963,M.MAPLE)
  q.box(x+.396,1.216,-21.065,.192,.028,.181,alum,steel)
 }
 if(l)for(let j=0;j<18;j++){
  const h=.154*j,z=-15.11-j*.309
  q.box(-6.613,.229+h,z,1.911,.212,.322,0x96938e,M.CONCRETE)
  q.box(-6.613,.332+h,z+.106,1.907,.023,.086,0xbfb19d,steel)
  if(j%3===0)q.box(-5.676,h+.812,z,.046,1.105,.044,coal,steel)
 }
 q.pipe([-5.676,1.346,-15.044],[-5.676,4.059,-20.477],.027,coal,steel)
}
function room(q,l){
 q.box(0,.071,-15.489,15.221,.172,28.677,0xa69380,M.CONCRETE)
 q.flat(0,.159,-.713,14.958,.876,0x968a7a,M.CONCRETE)
 q.box(0,2.924,-29.44,15.427,5.807,.188,0x928678,wall)
 q.box(0,4.517,-8.989,15.525,.189,17.829,0x898781,M.STUCCO)
 q.box(0,4.022,-1.573,15.39,.839,.122,white,wall)
 q.box(0,5.563,-23.281,15.574,.118,12.593,0x87827b,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*7.585,2.787,-14.97,.162,5.562,29.297,0xd4cec3,wall)
  q.box(s*7.465,.299,-10.723,.125,.296,20.768,0x6b655f,M.VINYL)
 }
 mezzanine(q,l)
 if(!l)return
 const r=rng(219)
 // Dropped tracks, empty mounting channels and a few brass floor boxes.
 for(let x of [-5.7,-3.08,-.74,1.62,4.069,6.253]){
  q.box(x,3.886,-9.302,.071,.082,15.483,coal,steel)
  for(let i=0;i<7;i++){
   const z=-2.042-i*2.33
   q.pole(x,z,3.846,.69,.014,alum,steel,.014,6)
   q.pole(x,z,3.637,.182,.083,white,steel,.067,9)
   q.pole(x,z,3.621,.017,.063,i===0||i===5?0xfff3d5:0x5c5a56,i===0||i===5?M.GLOW:steel,.062,9)
   q.pole(x,z,3.798,.062,.024,coal,steel,.024,6)
  }
 }
 for(let j=-3;j<=3;j++){
  const z=-9.423+2.561*j
  q.box(0,4.334,z,15.066,.194,.198,tint(white,.884),wall)
  for(let x of [-3.138,3.138])q.box(x,.158,z,.304,.026,.214,0xad9260,steel)
 }
 for(let s of [-1,1])for(let i=0;i<5;i++){
  const z=-2.849-i*2.738
  q.box(7.447*s,1.648,z,.095,2.329,2.685,tint(0xb6b2a8,r.b(.871,1.16)),M.VINYL)
  for(let j=-1;j<=1;j++)q.box(7.39*s,1.619,z+j*.976,.048,2.104,.039,zinc,steel)
  if(i%2===0)q.box(7.345*s,.84,z,.088,.167,.248,white,M.MATTE)
 }
 for(let i=0;i<3;i++){
  let p=q.sub(3.109+i*.714,-7.438+.018*i,.147*i)
  p.box(0,.26,0,.686,.217,1.078,0xc9af8b,M.PLANK)
  for(let j=0;j<5-i;j++){
   p.box(0,.499+j*.247,0,.626,.239,.989,tint(0xc2a27a,r.b(.956,1.074)),M.MATTE)
   p.box(0,.623+j*.247,0,.093,.011,.994,0xbb9d7c,M.MATTE)
   p.front(.146,.494+j*.247,.5,.214,.083,0xf3e7d9,M.MATTE)
  }
 }
 // Blue edge tape under the strips of floor-protection paper.
 for(let j=0;j<3;j++){
  q.flat(.965*(j-1),.162,-7.423,.956,11.776,tint(0xab906f,.916+j*.039),M.MATTE)
  for(let s of [-1,1])q.flat(.965*(j-1)+s*.465,.164,-7.423,.025,11.78,0x475873,M.FABRIC)
 }
}
export function showroom219(b,l){
 const q=new Frame(b,39.01,-11.47)
 fascia(q,l);windows(q,l);room(q,l)
}
