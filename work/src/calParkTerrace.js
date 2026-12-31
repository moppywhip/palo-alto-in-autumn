// Yellow homes north of California Avenue Plaza. Their front canopies
// form the landings for opposing flights of steps. The low roofs between
// them are punctuated by taller, nearly flat third-storey dormers.
import {M,pi,rng} from './palette.js'
import {inside} from './mesh.js'
import {bush,pots,tuft} from './garden.js'
import {door} from './millwork.js'
import {site,extent,local,floor,solid,west,east,glass} from './calParkFrame.js'

const sun=0xe7d796,lemon=0xe9dca8,butter=0xf2e7b3,ochre=0xc8b878
const white=0xf6f0da,gray=0x878579,glassColor=0x6a726b
const roof=0x706e61,trim=0xeee7d2,soil=0x674932
const walk=[
 328.21,-9.72,364.39,-9.72,365.13,-10.08,365.77,-10.72,366.011,-11.54,366.011,-14.15,
 364.311,-14.15,364.311,-18.188,331.838,-19.117,331.838,-14.15,328.21,-14.15
]
function grade(x,z){
 const [u,v]=local(x,z)
 return inside(u,v,walk)?.146:null
}

function hip(q,w,d,y,Y,dx,dz){
 const v=(u,k,h)=>[[-u,-k],[-u,k],[u,k],[u,-k]].map(([x,z])=>q.p(x,h,z))
 const edge=v(w/2,d/2,y),upper=v(w/2-dx,d/2-dz,Y)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  q.b.quad(edge[i],edge[j],upper[j],upper[i],i%2?roof:0x747260,M.SHAKE)
  q.b.tube(edge[i],upper[i],.045,.045,gray,M.METAL,5,false)
 }
 q.b.quad(...upper,0x87857b,M.ROOF)
 q.box(0,y-.079,0,w,.168,d,trim,M.PLANK,47)
 q.box(0,y-.009,0,w+.063,.047,d+.056,0xaba99b,M.METAL,15)
 // Keep the clerestory frames seated on the individual faces of the hip.
 return ([x,,z])=>{
  const X=x-q.x,Z=z-q.z
  const tx=(w*.5-Math.abs(q.u*X+q.v*Z))/dx,tz=(d*.5-Math.abs(q.u*Z-q.v*X))/dz
  return y+(Y-y)*Math.min(1,tx,tz)
 }
}
function frame(q,l,x,y,w,h,n=2,slider=false){
 q.front(x,y,.014,w+.155,h+.172,ochre,M.STUCCO)
 glass(q,l,x,y,.027,w,h,n,white,glassColor,slider?M.GLASS:M.BLINDS,.052)
 if(l){
  q.box(x,y+h/2+.059,.057,w+.149,.085,.166,trim,M.PLANK)
  q.box(x,y-h/2-.058,.049,w+.148,.097,.153,white,M.PLANK)
  for(let s of [-1,1])q.box(x+(w+.078)*.5*s,y,.059,.093,h+.043,.116,trim,M.PLANK)
 }
}
function cap(q,x,w,d,y=1.183){
 q.box(x,y,0,w+.049,.087,d+.069,white,M.STUCCO)
 q.box(x,y-.115,0,w+.029,.127,d+.026,0xe1dcc7,M.STUCCO)
}
function parapet(q,x,w,h,d=.239,c=lemon){
 q.box(x,(h+.074)*.5,0,w,h-.091,d,c,M.STUCCO,31)
 cap(q,x,w,d,h)
}
function trimPost(q,x,v,h){
 q.box(x,h*.5,v,.101,h,.099,white,M.PLANK,31)
 q.box(x,h-.075,v,.24,.156,.186,trim,M.PLANK)
 q.box(x,.351,v,.151,.407,.144,0xd0c8b7,M.STUCCO)
}

function steps(f,l,g,x,s){
 // Both flights are visible from the fountain, one on each side of
 // the entry. The stairs and homes are within the private garden wall.
 const q=f.sub(x,1.265)
 if(g){
  g.rect(q,3.422*s,0,3.969,1.561,.046)
  for(let side of [-1,1])g.rect(q,side*1.218,.672,.175,.176,.035)
  return
 }
 q.box(0,2.929,-.114,3.127,.271,1.886,lemon,M.STUCCO)
 q.box(0,3.393,.724,3.156,.664,.245,sun,M.STUCCO)
 cap(q.sub(0,.724),0,3.162,.251,3.798)
 trimPost(q,-1.223,.612,2.823)
 trimPost(q,1.227,.613,2.823)
 const cover=q.sub(-s*1.48,-.101,s*west)
 cover.box(0,3.433,0,1.741,.649,.187,sun,M.STUCCO)
 cap(cover,0,1.734,.247,3.795)
 const a=1.517,b=5.448,n=l?17:9
 const x0=i=>s*(a+(b-a)*i/n)
 const level=i=>3.065-(3.065-.151)*i/n
 for(let j=0;j<n;j++){
  q.box((x0(j)+x0(j+1))*.5,level(j)-.114,0,(b-a)/n+.003,.239,1.412,0xbcb4a3,M.CONCRETE)
 }
 q.beam([s*a,2.811,0],[s*b,.012,0],.176,1.398,ochre,M.STUCCO)
 for(let side of [-1,1]){
  const z=.689*side
  q.beam([s*1.459,3.193,z],[s*5.494,.476,z],.943,.191,sun,M.STUCCO)
  q.beam([s*1.445,3.776,z],[s*5.494,1.064,z],.137,.219,white,M.PLANK)
  q.beam([s*1.461,3.877,z],[s*5.501,1.166,z],.086,.236,trim,M.PLANK)
  if(l)q.beam([s*1.562,3.815,z*.833],[s*5.457,1.207,z*.833],.035,.04,gray,M.METAL)
 }
 q.box(5.521*s,.587,.681,.222,1.099,.261,butter,M.STUCCO)
 q.box(-.273*s,2.812,-.265,.527,.075,.126,0xffe4b1,M.GLOW)
 q.box(0,3.395,.858,.201,.179,.039,ochre,M.STONE)
}
function tower(q,l,x,w,d,n=1){
 const upper=q.sub(x,.092)
 upper.box(0,6.612,-d/2,w,2.476,d,sun,M.STUCCO)
 hip(upper.sub(0,-d/2),w+.288,d+.254,7.957,8.423,Math.min(1.717,w*.359),1.596)
 const reverse=upper.sub(0,-d,pi)
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*w/n
  frame(upper,l,u,6.945,n===1?1.162:1.311,1.293,1)
  frame(reverse,l,u,6.919,1.548,1.139)
 }
 for(let s of [-1,1]){
  const side=upper.sub(s*w*.5,-d/2,s*east)
  for(let t of [-1,1])frame(side,l,3.048*t,6.971,1.433,1.193,2)
  upper.box(w*.495*s,6.724,.015,.117,2.341,.139,lemon,M.STUCCO)
 }
 if(!l)return
 for(let s of [-1,1]){
  const p=upper.sub(s*.273*w,-5.583)
  p.pole(0,0,8.211,.412,.131,gray,M.METAL,.139,6)
  p.pole(0,0,8.585,.067,.191,0xbcb9a8,M.METAL,.18,6)
 }
}

function lightwell(q,l,x,z,a,elevation){
 const t=q.sub(x,z,a)
 const p=(u,v,h)=>t.p(u,elevation(t.p(u,0,v))+h,v)
 const corners=[[-.673,.571],[.673,.571],[.673,-.571],[-.673,-.571]]
 const top=corners.map(([u,v])=>p(u,v,.133))
 t.b.quad(...top,0xa7b3b5,M.GLASS)
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  t.b.quad(p(...corners[i],-.036),p(...corners[j],-.036),top[j],top[i],white,M.METAL)
  t.b.tube(top[i],top[j],.046,.046,trim,M.METAL,5,false)
 }
 if(l)t.b.tube(p(0,-.578,.143),p(0,.578,.143),.031,.031,trim,M.METAL,6,false)
}
function roofline(q,l){
 const left=hip(q.sub(-9.517,-6.697),11.519,13.721,5.562,7.044,5.66,4.607)
 const middle=hip(q.sub(-1.04,-6.727),8.666,13.804,5.504,7.452,1.212,6.527)
 const right=hip(q.sub(10.811,-6.751),9.304,13.971,5.517,6.192,2.493,2.928)
 tower(q,l,-6.593,4.839,13.304)
 tower(q,l,5.774,8.744,13.585,2)
 lightwell(q,l,-11.554,-3.443,.725,left)
 lightwell(q,l,-11.341,-8.983,1.921,left)
 lightwell(q,l,-2.243,-3.583,0,middle)
 lightwell(q,l,12.166,-3.175,-.614,right)
}
function rear(q,l,g,x,w){
 const r=q.sub(x,-13.309,pi)
 for(let i of [-1,1]){
  const u=i*w*.247
  solid(r,g,u-(w*.247-.131),1.368,u+(w*.247-.117),1.606,1.426,lemon)
  solid(r,g,u+w*.247-.218,.014,u+w*.247+.019,1.516,1.411,lemon)
  if(g)continue
  const t=r.sub(u,0)
  cap(t.sub(0,1.484),0,w*.495-.212,.26,1.426)
  frame(t,l,.478,4.374,1.769,1.242)
  frame(t,l,.727,1.693,1.536,1.417)
  door(t,-1.024,.066,1.083,2.492,trim,l,'',false,M.GLASS)
 }
}
function sideEnd(q,l,w){
 for(let y of [1.648,4.376]){
  frame(q,l,-w*.269,y,1.634,1.207)
  frame(q,l,w*.281,y,1.521,1.179)
 }
 q.box(-.261,2.763,.056,.099,5.335,.113,white,M.METAL)
 q.box(-.262,5.376,.075,.252,.207,.202,white,M.METAL)
}

function compound(f,l,g){
 // The boundary wall stops at the two stair approaches. Private
 // patios remain screened while the entire public sidewalk stays open.
 const runs=[
  [330.28,337.014,-14.163],[338.582,342.68,-14.148],[342.649,353.42,-14.732],
  [353.396,358.971,-14.159],[360.779,363.889,-14.258]
 ]
 const r=rng(100)
 for(let [x,X,z] of runs){
  const w=X-x,a=f.sub((x+X)/2,z)
  if(g){g.rect(a,0,0,w,.246,.069);continue}
  parapet(a,0,w,1.183,.254,sun)
  for(let j=0;j<Math.floor(w/.773);j++){
   const u=-w/2+.372+j*.773
   if(l&&j%3)tuft(a,u,.139,.226,.483,.423,0x8c9557,r)
   if(r()>.65)bush(a,u,.167,-.542,.593,r.b(.948,1.559),r.pick([0x637742,0x5d733b,0x637948]),r,l)
  }
 }
 for(let [x,z,Z] of [
  [330.38,-23.014,-14.152],[337.045,-16.108,-14.151],[338.694,-15.836,-14.161],
  [342.675,-14.779,-14.129],[353.364,-14.798,-14.151],[358.926,-16.009,-14.175],
  [360.86,-16.167,-14.241],[363.79,-18.028,-14.212]
 ]){
  const q=f.sub(x,(z+Z)*.5,west)
  if(g)g.rect(q,0,0,Z-z,.256,.048)
  else parapet(q,0,Z-z,1.179,.262,sun)
 }
 if(g)return
 floor(f,walk,.146,0xbeb5a5,M.CONCRETE)
 for(let j=0;j<16;j++)f.flat(328.663+j*2.372,.149,-11.942,.021,4.426,0x898373,M.CONCRETE)
 f.flat(347.205,.149,-11.991,37.828,.018,0x958b76,M.CONCRETE)
 for(let u of [337.813,359.85]){
  f.flat(u,.151,-15.458,1.54,2.745,0xc6b59b,M.CONCRETE)
  for(let i=0;i<6;i++)f.flat(u,.154,-14.272-.429*i,1.519,.021,gray,M.CONCRETE)
 }
 for(let x of [333.285,340.961,346.367,352.277,356.185]){
  const z=x>346&&x<354?-14.578:-14.143
  f.box(x,.191,z+.279,1.617,.107,.519,soil,M.SOIL)
  for(let j=0;j<4;j++)bush(f,x-.596+j*.383,.233,z+.289,.316,r.b(.338,.827),r.pick([0x546431,0x7b853b,0x434e27]),r,l,j%3?0:0xf3bb6a)
 }
}
function front(f,l,g){
 const q=f.sub(348.369,-18.421,.021)
 compound(f,l,g)
 solid(q,g,-15.064,-13.287,15.169,-1.547,5.443,sun)
 solid(q,g,-2.614,-1.544,2.592,-.036,2.924,butter)
 solid(q,g,-15.053,-1.535,15.168,.004,5.447,sun,M.STUCCO,2.843,63)
 rear(q,l,g,-9.473,11.071)
 rear(q,l,g,.487,8.784)
 rear(q,l,g,10.013,10.12)
 steps(q,l,g,-5.562,-1)
 steps(q,l,g,5.402,1)
 for(let x of [-14.677,-10.427,-2.839,2.837,10.347,14.789]){
  if(g)g.rect(q,x,-.121,.162,.17,.055)
  else trimPost(q,x,-.129,2.855)
 }
 if(g)return
 // Three ground level recesses, identified by the return of the white
 // fascia, porches in shade and windows set back from the yellow face.
 q.box(0,2.871,-.733,30.369,.163,1.618,ochre,M.STUCCO)
 q.box(0,2.878,.011,30.255,.184,.111,lemon,M.STUCCO)
 for(let [x,w,h,n]of[[-12.576,1.947,1.16,2],[-6.364,2.364,1.317,3],[-.245,1.553,1.226,2],[6.491,2.636,1.303,3],[12.669,1.674,1.174,2]]){
  frame(q,l,x,4.489,w,h,n)
 }
 const inset=q.sub(0,-1.535)
 for(let x of [-12.492,-5.524,5.448,12.413]){
  frame(inset,l,x,1.527,2.333,1.864,3,true)
  inset.box(x,2.641,.104,.377,.151,.231,white,M.STUCCO)
  inset.front(x,2.611,.231,.239,.097,0xffdeab,M.GLOW)
 }
 for(let [x,s]of [[-8.04,-1],[8.093,1]]){
  door(inset,x,.067,1.105,2.541,white,l,'',false,M.GLASS)
  door(q.sub(x+s*(-3.913),.022,0,2.927),0,0,1.084,2.418,white,l,'',false,M.GLASS)
  q.box(x,5.353,.032,.069,.177,.157,ochre,M.STUCCO)
 }
 frame(q.sub(0,-.026),l,-1.351,1.746,1.819,1.252)
 frame(q.sub(0,-.026),l,1.238,1.752,1.787,1.22)
 sideEnd(q.sub(-15.074,-6.736,west),l,13.12)
 sideEnd(q.sub(15.177,-6.787,east),l,13.11)
 for(let u of [-14.685,-2.595,2.533,14.866])q.box(u,4.165,.058,.114,2.607,.096,lemon,M.METAL)
 roofline(q,l)
}
function park(f,l,g){
 const q=f.sub(339.943,-35.312,.089)
 solid(q,g,-5.349,-13.232,5.473,-1.557,5.394,sun)
 solid(q,g,-5.338,-1.552,5.463,.071,5.397,lemon,M.STUCCO,2.782,63)
 rear(q,l,g,.013,10.826)
 steps(q,l,g,2.328,-1)
 const westSide=q.sub(-5.349,-6.772,west)
 for(let [x,w,z] of [[-3.984,4.627,1.724],[2.412,5.994,2.106]]){
  solid(westSide,g,x-w/2,z-.228,x+w/2,z,1.321,lemon)
  for(let s of [-1,1])solid(westSide,g,x+s*(w/2-.112)-.119,.022,x+s*(w/2-.112)+.119,z-.041,1.328,lemon)
  if(!g){
   cap(westSide.sub(0,z-.104),x,w,.237,1.321)
   const r=rng(59265+Math.round(x))
   for(let i=0;i<5;i++)bush(westSide,x+(i-2)*.844,.156,z-.621,.571,r.b(.846,1.682),0x637542,r,l)
  }
 }
 for(let x of [-4.917,-.586,5.023]){
  if(g)g.rect(q,x,-.109,.166,.163,.043)
  else trimPost(q,x,-.119,2.838)
 }
 if(g)return
 const pitch=hip(q.sub(-1.89,-6.55),7.223,13.625,5.423,6.532,1.807,3.611)
 tower(q,l,3.049,4.667,13.386)
 sideEnd(westSide,l,13.232)
 sideEnd(q.sub(5.484,-6.777,east),l,13.232)
 frame(q.sub(0,.079),l,-2.706,4.361,1.832,1.23)
 frame(q.sub(0,.079),l,2.647,4.335,2.228,1.371)
 frame(q.sub(0,-1.535),l,-2.557,1.577,2.055,1.683)
 door(q,2.439,-1.469,1.087,2.537,white,l,'',false,M.GLASS)
 pots(q,-4.187,-.56,rng(103),l,1.34,0xe78b59)
 lightwell(q,l,-1.243,-8.159,west,pitch)
}

export const terraceSites=[
 site(59265,8.423,park),
 site(59266,8.423,front,{grade,extent:extent(328.21,-19.12,366.02,-9.72)})
]
