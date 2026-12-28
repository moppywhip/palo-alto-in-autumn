// Upper floors of the old company building seen behind University.
// The gallery steps back between the early office and the taller plant.
import {Frame} from './mesh.js'
import {pi,min,round,tint,M} from './palette.js'
import {reveal,pane,silver,iron} from './millwork.js'
import {walls} from './laneDetails.js'
import {sign} from './atlas.js'
import {condenser,loadingLane} from './universityLoading.js'
const stucco=0xead2ac,relief=0xc69c6b,sand=0xd7b181,steel=M.METAL
const metal=0x858b86,sash=0x497071,shade=0x535555
function cornice(q,x,X,h,l){
 const w=X-x,c=(x+X)/2
 q.box(c,h-.532,.057,w,.716,.189,sand,M.STONE)
 q.box(c,h-.715,.103,w+.095,.069,.199,relief,M.STONE)
 q.box(c,h-.274,.126,w+.123,.081,.231,relief,M.STONE)
 q.box(c,h-.136,.137,w+.207,.163,.337,sand,M.STONE)
 q.box(c,h-.046,.061,w+.242,.071,.584,0x968d7b,steel)
 if(l)for(let i=1;i<w/2.442;i++)q.box(x+i*2.442,h-.465,.159,.16,.192,.096,relief,M.STONE)
}
function frame(q,w,y,h,c){
 for(let s of [-1,1])q.box(s*(w/2+.299),y+h*.5,.029,.598,h,.129,c,M.STONE)
 q.box(0,y+h+.301,.032,w+.927,.602,.141,c,M.STONE)
 q.box(0,y+h+.662,.039,w+.116,.127,.135,c,M.STONE)
}
function bay(q,w,y,h,l){
 const v=reveal(q,0,w,y,y+h,.251,0xd5be99)
 pane(v,0,w,y+.029,y+h-.011,2,sash,M.WINDOW,l,0,y+h-.651,.065,0xb3b9b5)
 if(l){
  for(let j=1;j<7;j++)if(j!==3)v.box((j/6-.5)*w,y+h-.332,.051,.044,.646,.062,sash,steel)
  for(let s of [-1,1])q.box(s*(w/2+.112),y+h*.5,.022,.225,h+.225,.131,relief,M.STONE)
  q.box(0,y+h+.112,.027,w+.261,.225,.143,relief,M.STONE)
 }
 q.box(0,y-.123,.022,w+.341,.242,.178,relief,M.STONE)
}
function cased(q,l,w,y,h){
 const v=reveal(q,0,w,y,y+h,.751,0xaf9e81,M.CONCRETE)
 pane(v,0,w,y+.033,y+h-.036,4,sash,M.WINDOW,l,0,y+h-.621,.068,0x7f8683)
 if(l<2)return
 v.box(0,y+.031,.651,w+.202,.084,.252,tint(sand,.855),M.STONE)
 for(let s of [-1,1])v.box(s*w*.474,y+h*.499,.039,.122,h,.122,0x434844,steel)
}
function machinery(q,l,w,y,h){
 const v=reveal(q,0,w,y,y+h,2.12,0xbda688)
 v.front(0,y+h/2,0,w,h,0x353a39)
 const z=v.sub(.409,1.221)
 z.box(0,y+.628,0,1.893,1.256,1.337,0x8c8f8b,steel)
 z.box(-.681,y+.651,.653,.56,.969,.142,0x717673,steel)
 z.box(-.681,y+.753,.739,.456,.401,.043,0x4a4f4c,steel)
 z.box(.322,y+.514,.647,1.167,1.024,.055,0xa9aaa4,steel)
 z.beam([0,y+1.216,.45],[0,y+1.832,-.465],.455,1.858,metal,steel)
 if(!l)return
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)z.box(-.819+i*.127,y+.669+j*.151,.763,.091,.088,.035,0xbab9ae,steel)
 for(let j=1;j<=6;j++)z.box(.319,y+.081+j*.137,.69,1.091,.03,.041,0xc4c4bd,steel)
 for(let s of [-1,1]){
  v.pole(s*1.526,.547,y,h,.052,iron,steel)
  v.box(s*1.446,y+.563,1.371,.153,1.109,.628,shade,steel)
 }
 v.pipe([-1.83,y+h-.283,.587],[1.831,y+h-.283,.587],.046,0x667878,steel)
}
function grille(q,l,w,y,h){
 q.box(0,y+h/2,.041,w,h,.072,shade,steel)
 if(!l)return
 const n=round(h/(l===2?.091:.19))
 for(let i=1;i<n;i++)q.box(0,y+h*i/n,.077,w-.103,h/n*.572,.048,metal,steel)
 for(let j of [-1,0,1])q.box(j*(w-.045)/2,y+h/2,.078,.058,h,.094,0x727169,steel)
}
function service(q,l,w,h){
 q.box(0,.169,.078,w+.168,.076,.296,0x9e9487,M.CONCRETE)
 q.box(0,h*.5+.097,.02,w+.23,h+.131,.095,0x5f5746,steel)
 q.box(0,h*.5+.093,.074,w,h,.079,0x343539,steel)
 for(let s of [-1,1]){
  q.box(s*w/4,h*.5+.136,.116,w/2-.035,h-.122,.038,0x818078,steel)
  if(!l)continue
  q.box(s*w/4,.361,.124,w/2-.061,.313,.051,0x716d62,steel)
  q.box(s*.112,1.126,.147,.093,.273,.081,silver,steel)
  q.pipe([s*.112,1.361,.206],[s*.112,.916,.206],.021,silver,steel)
  for(let y of [.922,1.353])q.pipe([s*.112,y,.127],[s*.112,y,.205],.024,iron,steel)
 }
 q.box(0,h+.193,.109,w+.268,.108,.346,tint(relief,.838),M.STONE)
 if(l){
  q.box(0,h+.429,.071,.421,.084,.176,iron,steel)
  q.box(0,h+.369,.095,.354,.076,.137,0xffe4b5,M.GLOW)
  q.box(w*.252,1.651,.129,.378,.196,.031,0xc9bb9c,M.MATTE)
  sign(q,w*.252,1.651,.149,.326,.073,'NO PARKING',0x822d22,'Narrow',610,2)
 }
}
function eastWing(b,l){
 const g=new Frame(b),X=217.61,L=248.967,Z=49.532,F=64.282,H=16.126,w=L-X
 // The two open vent shafts stack above the ground-level bays.
 const q=new Frame(b,0,Z,pi),columns=[225.879,240.687]
 const on=[-L,-X],cuts=columns.map(x=>[-x,3.822])
 g.box((L+X)/2,7.478,(Z+F)/2,w,14.956,F-Z,stucco,M.STUCCO,29)
 g.flat((L+X)/2,14.96,(Z+F)/2,w,F-Z,0x8a8882,M.GRAVEL)
 for(let s of [-1,1])g.box(s<0?X+.133:L-.133,15.549,(Z+F)/2,.266,1.184,F-Z+.043,stucco,M.STUCCO)
 g.box((L+X)/2,15.533,F-.1,w-.523,1.171,.277,sand,M.STONE)
 q.box(-(L+X)/2,15.394,-.145,w-.084,1.276,.242,stucco,M.STUCCO)
 walls(q,...on,0,6.42,[],stucco)
 walls(q,...on,6.42,10.441,cuts.map(([x,k])=>[x,k,6.657,9.229]),stucco)
 walls(q,...on,10.441,H,cuts.map(([x,k])=>[x,k,11.087,13.783]),stucco)
 cornice(q,-L,-X,H,l)
 for(let [a,e]of [[X,223.416],[228.313,238.207],[243.159,L]]){
  const u=-(a+e)/2,k=e-a
  for(let [y,h,z,c]of [[.466,.865,.071,0xa99278],[4.76,.257,.159,relief],[4.939,.076,.109,sand],[9.968,.109,.084,sand]])
   q.box(u,y,z*.5,k,h,z,c,M.STONE)
 }
 for(let [i,x]of columns.entries()){
  const t=q.sub(-x,0),w=3.822
  frame(t,w,.223,13.56,relief)
  cased(t,l,w,6.657,2.572)
  machinery(t,l,w,11.087,2.696)
  if(i){
   service(t.sub(-.698,0),l,1.788,2.719)
   grille(t.sub(1.058,0),l,1.277,.527,2.412)
  }else{
   grille(t,l,3.649,.334,2.823)
   t.box(0,.216,.074,3.875,.142,.24,0xb29b76,M.STONE)
  }
  if(l)grille(t,l,w-.137,3.419,.86)
 }
 for(let [x,X]of [[218.941,222.029],[229.927,232.711],[234.008,236.913],[244.47,247.205]]){
  const p=q.sub(-(x+X)/2,0)
  p.box(0,2.67,.036,X-x+.383,1.519,.118,0xd3b68e,M.STONE)
  grille(p.sub(0,.067),l,X-x,2.089,1.241)
 }
 if(!l)return
 // Pale rain leaders, collars, wall packs and a horizontal service run.
 for(let x of [218.237,228.944,237.479,247.948]){
  const p=q.sub(-x,0)
  p.pole(0,.158,.244,4.46,.074,0x907d64,steel)
  p.pipe([0,.266,.152],[0,.216,.294],.068,0x8c7a60,steel)
  for(let i=0;i<3;i++)p.box(0,.612+i*1.889,.153,.186,.071,.171,0x786c5b,steel)
 }
 q.pipe([-248.822,4.197,.136],[-217.701,4.197,.136],.029,metal,steel)
 for(let j=0;j<9;j++){
  const p=q.sub(-218.905-j*3.394,0)
  p.box(0,4.198,.128,.081,.135,.097,shade,steel)
  if(j%3===1){
   p.box(0,3.868,.137,.32,.176,.141,0x9f8563,steel)
   p.box(0,3.793,.183,.229,.093,.12,0xffedc7,M.GLOW)
  }
 }
}

function gallery(b,l){
 const f=new Frame(b),X=193.474,a=200.964,L=217.61,z=49.487,Z=52.071,F=64.71,w=L-a
 const q=new Frame(b,0,z,pi),p=q.sub(0,z-Z),y=6.347
 f.box((X+a)/2,7.479,(z+F)/2,a-X,14.958,F-z,stucco,M.STUCCO,29)
 f.box((a+L)/2,7.467,(Z+F)/2,w,14.934,F-Z,stucco,M.STUCCO,17)
 f.box((a+L)/2,2.199,(z+Z)/2,w,4.398,Z-z,stucco,M.STUCCO,17)
 for(let x of [X+.092,a-.098])f.box(x,15.273,(F+z)/2,.183,1.081,F-z-.054,stucco,M.STUCCO)
 f.box((L+X)/2,15.222,F-.081,L-X-.122,.946,.162,sand,M.STONE)
 f.box((L+a)/2,15.287,Z+.247,L-a-.055,.997,.457,stucco,M.STUCCO)
 const short=[-199.025,-195.329],long=[-215.063,-209.627,-204.047]
 const courses=(t,u,v,g,n)=>{
  for(let [b,B,Y,h]of [[g,10.394,6.846,2.544],[10.394,15.762,11.358,2.602]]){
   const holes=n.map(x=>[x,2.418,Y,Y+h])
   walls(t,u,v,b,B,holes,stucco)
   for(let [x,W]of holes)bay(t.sub(x,0),W,Y,h,l)
  }
  t.box((u+v)/2,10.018,.034,v-u,.148,.126,0xddbc92,M.STONE)
  cornice(t,u,v,15.85,l)
 }
 courses(p,-L,-a,4.398,long)
 courses(q,-a,-X,0,short)
 q.front(-(a+L)/2,2.217,0,w,4.434,stucco,M.STUCCO)
 q.box(-(a+L)/2,4.346,.047,w,.181,.209,relief,M.STONE)
 q.box(-(a+L)/2,5.328,-.083,w,1.946,.223,stucco,M.STUCCO)
 q.box(-(a+L)/2,y-.043,-.024,w+.119,.161,.356,relief,M.STONE)
 for(let u of [a+.179,a+5.611,a+11.037,L-.156])q.box(-u,5.303,.054,.369,2.06,.168,sand,M.STONE)
 for(let x of [197.41,207.534,214.041]){
  const p=q.sub(-x,0)
  service(p,l,2.265,2.719)
  grille(p,l,2.487,3.109,.654)
 }
 q.box(-(L+X)/2,.323,.005,L-X,.544,.114,0x897762,M.STONE)
 if(!l)return
 for(let x of [195.041,200.032,202.992,210.521,216.1]){
  const t=q.sub(-x,0)
  t.box(0,2.016,.022,1.517,2.393,.099,relief,M.STONE)
  grille(t.sub(0,.088),l,1.286,1.04,1.885)
 }
 for(let x of [198.316,202.978,207.264,212.918])condenser(f.sub(x,56.837,0,14.884),l,2.902,5.032,1.213,-1)
}
function rooftop(b,l){
 const f=new Frame(b)
 // Tall grouped chillers on channel bases and the lighter duct run
 // separating the narrow eastern cabinet from the four long ones.
 for(let [i,x]of [220.618,225.431,230.169,234.292,246.47].entries()){
  const p=f.sub(x,i===4?61.712:58.718,pi,14.947),len=i===4?4.297:9.071
  const c=i===4?0xb9baba:0x8c9791
  p.box(0,.489,0,2.648,.976,len,shade,steel)
  p.box(0,1.814,0,2.975,2.392,len,c,steel)
  p.box(0,3.02,0,3.088,.143,len+.048,0x8a928c,steel)
  if(!l)continue
  grille(p.sub(0,len*.5),l,2.733,.671,2.167)
  for(let s of [-1,1]){
   const t=p.sub(s*1.487,0,s<0?pi/2:-pi/2)
   t.front(0,1.829,.013,len-.11,2.024,0x495753,steel)
   for(let j=0;j<=len/.768;j++)t.box(j*.768-len*.5+.032,1.791,.032,.067,2.103,.074,0x99a69e,steel)
  }
  for(let j=-1;j<=1;j++){
   const z=j*len*.322
   p.pole(0,z,3.086,.085,min(1.131,len*.132),shade,steel,min(1.131,len*.132),13)
   p.pole(0,z,3.168,.044,.217,metal,steel,.243,9)
   if(l===2)for(let k=0;k<4;k++)p.sub(0,z,k*pi/2).box(len*.066,3.206,0,len*.079,.02,.057,metal,steel)
  }
 }
 f.box(240.616,16.277,58.469,5.243,2.601,6.315,0xabafae,steel)
 f.box(240.616,17.566,58.512,5.359,.093,6.37,0x8c9694,steel)
 if(!l)return
 const t=f.sub(0,51.321,0,15.006)
 for(let x of [219.634,227.621,236.964,245.635]){
  const p=t.sub(x,0,pi)
  for(let s of [-1,1])p.box(.903*s,1.27,0,.076,2.535,.097,0x434a4a,steel)
  p.box(0,2.366,0,2.098,.084,.105,iron,steel)
  p.box(0,1.597,-.087,1.813,1.354,1.574,0x52605c,steel)
  grille(p.sub(0,.716),l,1.586,1.064,.898)
  p.pipe([.959,1.485,-.488],[.959,1.485,.716],.108,metal,steel)
  p.pole(.966,.69,.211,1.358,.083,metal,steel)
 }
 for(let y of [.603,.963])t.pipe([218.16,y,-.96],[246.319,y,-.96],.096,0xb9bfba,steel)
 for(let x=218.441;x<246.613;x+=1.777)t.box(x,.605,-.95,.093,1.214,.14,0x7d8582,steel)
 for(let x of [224.043,232.415,242.414]){
  t.pipe([x,.468,2.418],[x,.468,.108],.159,0xb4b4ac,steel)
  t.pole(x,.126,.322,1.481,.141,x>240?0xe2a733:silver,steel)
  t.pipe([x,1.656,.137],[x,1.656,2.717],.142,0xb4b4ac,steel)
 }
 f.pipe([215.18,16.309,54.716],[219.044,16.309,54.716],.598,0x9ca3a3,steel,.598,10)
}
export function telephoneRear(b,l){
 loadingLane(new Frame(b),l)
 gallery(b,l)
 eastWing(b,l)
 rooftop(b,l)
}
