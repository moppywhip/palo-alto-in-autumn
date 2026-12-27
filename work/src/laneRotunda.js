import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,abs,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {bronze,paper,pane,door,tiles} from './millwork.js'
import {bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {aged,lantern} from './laneDetails.js'

import {clamp,mix} from './palette.js'
import {missionSlope,missionHip} from './laneTiles.js'
const gray=0xaaa493,clay=0xb67858,plaster=0xf3eada,cream=0xeee9db
const porch=1.046,eave=6.287,roof=0x70675b,trim=0xe7ddc9,shingle=0x756958
const glassDark=0x6c6961,sill=0xd4c3ab,step=0x956553,black=0x343431
const west=(b,x,z)=>new Frame(b,x,z,pi/2)
const stoopX=183.269,stoopZ=219.361,reach=181.452,entrance=186.081
function stripSteps(f,l,w,d,y,t,n,c,rim,banister=false){
 for(let j=0;j<n;j++){
  let z=d*(1-(j+.5)/n),h=mix(y,t,(j+1)/n)
  f.box(0,h/2,z,w,h,d/n+.001,c,M.BRICKWALK,29)
  f.box(0,h-.014,z+d/(2*n),w+.012,.032,.043,rim,M.STONE,29)
 }
 if(!banister)return
 for(let s of [-1,1]){
  let x=s*(w/2-.046)
  f.beam([x,y+1.096,d],[x,t+.921,0],.098,.149,trim,M.PLANK)
  f.beam([x,y+.536,d],[x,t+.338,0],.793,.105,cream,M.CLAP)
  f.box(x,y+.522,d,.167,1.107,.154,trim,M.PLANK)
  f.box(x,y+1.107,d,.214,.081,.247,trim,M.PLANK)
 }
}
function oldWindow(q,l,w,b,t,n=1,col=cream){
 q.box(0,(b+t)/2,-.008,w+.166,t-b+.199,.157,col,M.PLANK)
 pane(q,0,w,b,t,n,col,23,l,.081,b+(t-b)*.517,.052,0x858075)
 q.box(0,b-.042,.063,w+.307,.094,.263,sill,M.PLANK)
 q.box(0,t+.097,.061,w+.292,.086,.246,col,M.PLANK)
 if(l===2){
  q.box(0,t+.159,.074,w+.367,.037,.266,cream,M.PLANK)
  q.front(0,b-.149,.068,w+.134,.097,tint(col,.838),M.PLANK)
 }
}
function bay(a,l){
 a.box(0,5.198,.364,1.529,1.736,.762,gray,M.CLAP)
 oldWindow(a.sub(0,.756),l,1.197,4.479,5.927)
 for(let s of [-1,1]){
  let u=a.sub(1.021*s,.368,-s*.993)
  u.box(0,5.184,0,.951,1.806,.166,gray,M.PLANK)
  oldWindow(u.sub(0,.072),l,.683,4.488,5.932,1,trim)
  a.box(1.264*s,5.212,.068,.108,1.901,.122,trim,M.PLANK)
 }
 a.box(0,6.18,.478,3.083,.131,1.207,cream,M.PLANK)
 a.box(0,6.283,.486,3.141,.09,1.239,0x736954,M.ROOF)
 a.box(0,4.206,.474,2.864,.132,1.11,trim,M.PLANK)
}
function sarto(b,r,l){
 let f=west(b,entrance,stoopZ),w=10.581,d=22.247,R=rng(635)
 f.box(0,eave/2,-d/2,w,eave,d,gray,M.CLAP)
 f.box(0,.525,-d/2,w+.014,1.041,d+.031,stone,M.SPLITFACE)
 f.box(0,4.018,-13.554,w+1.562,7.534,3.482,gray,M.CLAP)
 for(let s of [-1,1]){
  let q=f.sub(s*w/2,-d*.5,-s*pi/2)
  for(let x of [-8.428,-4.583,.361,4.323,8.09]){
   oldWindow(q.sub(x,0),l,1.298,1.811,3.316)
   if(l)oldWindow(q.sub(x,0),l,1.092,4.249,5.701,1,trim)
  }
  for(let h of [1.107,3.835,6.177])q.box(0,h,.019,d,.108,.129,cream,M.PLANK)
  q.box(d*.5-.105,3.547,.034,.214,5.648,.083,trim,M.PLANK)
 }
 for(let s of [-1,1]){
  bay(f.sub(2.121*s,0),l)
  oldWindow(f.sub(s*2.604,.019),l,1.607,1.707,3.481,1,s>0?aged:cream)
 }
 let doorBase=f.sub(-.118,.093,0,porch-.139)
 door(doorBase,0,.004,1.309,2.479,0x484039,l,'',false,23,true,.935)
 doorBase.box(0,2.585,.034,1.768,.148,.243,cream,M.PLANK)
 for(let s of [-1,1])doorBase.box(s*.718,1.327,.076,.122,2.479,.166,cream,M.PLANK)
 f.box(1.174,2.405,.071,.513,.367,.105,bronze,M.METAL)
 f.front(1.174,2.408,.137,.461,.297,0x756349,M.METAL)
 sign(f,1.174,2.433,.146,.394,.087,'HERITAGE',cream,'Sans',557,4)
 sign(f,1.174,2.318,.146,.199,.063,'635',cream,'Sans',516,4)
 lantern(f,-1.111,2.945,.316,l)
 f.box(.022,.534,1.217,11.071,1.001,3.201,stone,M.STONE)
 f.box(.022,porch-.081,1.378,11.181,.159,2.909,0xab9784,M.PLANK)
 let a=west(b,stoopX,stoopZ)
 stripSteps(a,l,2.088,stoopX-reach,.144,porch,5,0xb2a38e,trim,true)
 for(let s of [-1,1]){
  a.box(s*3.273,1.43,-.109,4.471,.808,.162,0xd0ccbf,M.CLAP)
  a.box(s*3.273,1.851,-.109,4.492,.087,.213,cream,M.PLANK)
  a.box(s*3.273,1.172,-.113,4.503,.103,.24,trim,M.PLANK)
  a.box(s*5.465,1.447,-1.413,.161,.791,2.687,0xd0ccbf,M.CLAP)
  a.box(s*5.465,1.867,-1.416,.223,.099,2.742,trim,M.PLANK)
  for(let x of [1.101*s,5.454*s]){
   let q=a.sub(x,-.201)
   q.box(0,1.471,0,.289,.929,.307,cream,M.CLAP)
   q.box(0,2.818,0,.168,1.917,.192,cream,M.PLANK)
   for(let y of [1.908,3.642,3.706])q.box(0,y,0,.277,.086,.277,trim,M.PLANK)
   q.box(0,3.754,0,.503,.078,.482,cream,M.PLANK)
  }
 }
 a.box(0,3.848,-1.421,11.742,.212,3.241,trim,M.PLANK)
 a.box(0,3.975,.17,11.916,.113,.169,cream,M.PLANK)
 let P=a.sub(0,.297)
 b.quad(P.p(-6.042,4.017,0),P.p(6.042,4.017,0),P.p(4.96,4.472,-3.165),P.p(-4.96,4.472,-3.165),roof,M.ROOF)
 for(let s of [-1,1]){
  b.tri(P.p(s*6.042,4.017,0),P.p(s*6.042,4.017,-3.165),P.p(s*4.96,4.472,-3.165),roof,M.ROOF)
  P.beam([s*6.01,4.051,.031],[s*4.934,4.508,-3.174],.082,.156,shingle,M.ROOF)
 }
 // Main gable and lower intersecting rear gable, returning behind the bay.
 let y=10.067
 b.tri(f.p(-5.555,eave-.011,.004),f.p(5.555,eave-.011,.004),f.p(0,y,.004),gray,M.SHAKE)
 for(let s of [-1,1]){
  let x=s*5.818
  oldWindow(f.sub(.606*s,.078),l,.918,6.777,7.943,1,cream)
  b.quad(f.p(x,6.168,.732),f.p(0,y,.732),f.p(0,y,-10.872),f.p(x,6.168,-10.872),roof,M.ROOF,[s*.557,.831,0])
  f.beam([x,6.155,.712],[0,y,.712],.232,.213,cream,M.PLANK)
  f.beam([x*.939,6.171,.483],[0,y-.309,.484],.109,.442,trim,M.PLANK)
  f.box(x,6.093,-5.227,.181,.218,11.869,cream,M.PLANK)
  b.quad(f.p(x,5.991,-10.826),f.p(0,8.079,-10.826),f.p(0,8.079,-22.553),f.p(x,5.991,-22.553),roof,M.ROOF,[s*.321,.947,0])
  b.tri(f.p(x,6.168,-10.824),f.p(0,6.168,-10.824),f.p(0,y,-10.824),gray,M.CLAP)
  b.tri(f.p(x,5.992,-22.191),f.p(0,5.992,-22.191),f.p(0,8.088,-22.191),gray,M.CLAP)
 }
 for(let s of [-1,1]){
  f.box(3.511*s,.175,3.998,4.294,.102,2.337,0x59503d,M.SOIL)
  for(let j=0;j<7;j++){
   let x=(1.595+j*.619)*s
   bush(f,x,.176,R.b(3.276,4.321),.558,R.b(.611,.981),R.pick([0x446039,0x5d7331,0x2c5128]),R,min(1,l),j%3===0?0xf1c072:0)
   tuft(f,x,.148,R.b(4.495,4.911),.601,.517,0x75873d,R)
  }
 }
 f.flat(0,.168,5.679,2.041,2.363,0xb98062,M.BRICKWALK)
 let signpost=f.sub(4.628,4.821)
 signpost.box(0,.944,0,.066,1.598,.083,0x354450,M.METAL)
 signpost.box(0,1.268,0,1.161,.676,.067,0x254b6e,M.METAL)
 signpost.front(0,1.312,.036,1.081,.016,0xb7c9cf)
 sign(signpost,0,1.448,.042,.944,.154,'SARTO',paper,'Sans',628,8)
 sign(signpost,0,1.201,.042,.863,.119,'ASSOCIATES',paper,'Sans',605,3)
}
const stone=0xb6a896
function sartoWalls(g){
 let f=west(null,entrance,stoopZ)
 g.rect(f,0,-11.137,10.639,22.274)
 g.rect(f,0,-13.554,12.191,3.523)
 for(let s of [-1,1]){
  g.rect(f,s*3.48,4.118,4.357,2.017)
  g.wall(stoopX,stoopZ+s*5.456,entrance,stoopZ+s*5.456,.122)
  g.wall(stoopX,stoopZ+s*1.014,stoopX,stoopZ+s*5.456,.161)
  g.wall(stoopX,stoopZ+s*1.014,reach,stoopZ+s*1.014,.134)
 }
 return true
}

// Elmer Grey's 1916 octagon faces the *corner*, not the grid.
// The portico, stairs and sawn timber doors share a radial construction.
const arcX=200.233,arcZ=262.374,radius=10.743,platform=.864
const archBay=pi/10,portX=184.197,portZ=248.021,entryGrade=1.022
const spring=3.293,mortar=0xdec7a8,light=0xf4e5cc,pot=0xac5f41
function crest(q,w,l){
 const y=7.968,a=w*.5
 q.disk(0,y,.021,a*1.154,1.157,0xddccaf,M.STONE,20)
 q.disk(0,y,.025,a*1.063,1.051,0x9d8c76,M.STONE,24)
 q.disk(0,y,.032,a,1.004,0xa19789,M.GLASS,28)
 q.ring(0,y,.062,a,1.011,.062,light,M.STONE,26,0,TAU)
 if(l)for(let j=0;j<=6;j++){
  let t=j/3-1,h=2.01*Math.sqrt(1-t*t)
  q.front(t*a,y,.041,.026,h+.054,glassDark,M.METAL)
  q.front(0,y+t,.047,h*a+.033,.025,glassDark,M.METAL)
 }
 for(let s of [-1,1]){
  q.beam([0,9.131,.091],[1.082*s,8.816,.093],.157,.303,light,M.STONE)
  q.beam([0,9.254,.086],[1.151*s,8.928,.081],.073,.376,mortar,M.STONE)
  q.beam([0,9.07,.076],[1.079*s,8.713,.08],.111,.196,plaster,M.STUCCO)
  q.beam([0,6.932,.049],[.952*s,7.152,.083],.132,.189,mortar,M.STONE)
  q.box(s*.969,8.671,.011,.159,.39,.164,light,M.STONE)
 }
}
function clerestory(b,l){
 let C=new Frame(b,203.744,257.471),e=9.638,r=8.713
 const span=2*r*Math.tan(pi/8),over=r+.746,crestH=12.419
 C.pole(0,0,4.374,5.154,r-.066,plaster,M.STUCCO,r-.066,24)
 for(let j=0;j<8;j++){
  let q=C.sub(0,0,j*pi/4).sub(0,r)
  q.box(0,(e+4.339)/2,-.419,span+.023,e-4.339,.839,plaster,M.STUCCO,13)
  q.box(0,e-.136,.342,span+.558,.199,.874,cream,M.PLANK)
  crest(q,1.982,l)
  q.pole(span/2-.122,.048,5.316,e-5.571,.089,0xe7dbbe,M.METAL,.074,7)
  let w=over*2*Math.tan(pi/8)
  missionSlope(q.sub(0,.746),min(1,l),w,e,r-1.135,crestH-e,w*.416,w*.416)
  if(l)for(let k=0;k<12;k++)q.box((k-5.5)*w/12,e-.306,.422,.088,.169,.764,cream,M.PLANK)
 }
 // A short, circular lantern projects above the hips with a rim of tiles.
 C.pole(0,0,11.741,1.572,2.276,cream,M.STUCCO,2.204,32)
 C.pole(0,0,13.313,.118,2.299,step,M.STONE,2.581,32)
 C.pole(0,0,13.431,.108,2.583,light,M.STONE,2.676,32)
 C.pole(0,0,13.538,.439,2.706,pot,M.TILE,1.529,32)
 C.pole(0,0,13.975,.178,1.541,0xa25439,M.TILE,.021,32)
 for(let i=0;i<16;i++){
  let q=C.sub(0,0,i*pi/8).sub(0,2.231)
  q.disk(0,12.815,.018,.293,.293,0x564538,M.GLASS)
  q.ring(0,12.815,.027,.299,.299,.085,mortar,M.STONE,18,0,TAU)
 }
 if(l)for(let i=0;i<76;i++){
  let q=C.sub(0,0,i*TAU/76)
  q.pipe([0,13.593,2.734],[0,13.987,1.519],.079,i%4?pot:0xc06e47,M.STUCCO,.042,5)
 }
}
function churchLight(q,l,w,y=1.833,t=4.161,flat=false){
 const h=t-y
 q.box(0,y-.021,.059,w+.269,.144,.243,sill,M.STONE)
 q.box(0,t+.062,.047,w+.247,.118,.207,flat?cream:sill,M.STONE)
 if(!flat)q.box(0,t+.131,.065,w+.309,.076,.262,light,M.STONE)
 for(let s of [-1,1])q.box((w/2+.031)*s,(y+t)/2,.043,.084,h,.081,flat?plaster:tint(sill,.946),M.STONE)
 q.front(0,(y+t)/2,.038,w,h,flat?0xbcb7b1:0xb4a698,flat?M.WINDOW:M.GLASS,[0,0,1,1])
 if(l===2){
  for(let s of [-1,1])q.front(s*w*.347,y+h*.527,.044,w*.074,h*.866,0x988371,M.MATTE)
  for(let j=0;j<7;j++)q.front(0,y+h*j/6,.053,w,.019,glassDark,M.METAL)
 }
 let n=w>1.39?5:3
 for(let j=0;j<=n;j++){
  q.box((j/n-.5)*w,(y+t)/2,.052,j&&j<n?.027:.047,h,.056,glassDark,M.METAL,29)
 }
}
function rafterEnds(q,l,w,y,d=.72){
 q.box(0,y-.153,d/2,w,.082,d+.043,light,M.PLANK,47)
 q.box(0,y-.057,d-.091,w,.136,.176,cream,M.PLANK)
 if(l){
  let n=round(w/.505)
  for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*w,y-.238,d/2,.077,.132,d+.082,trim,M.PLANK,45)
 }
}
function annex(b,l){
 let Q=west(b,182.483,236.937),w=15.206,d=24.637,y=6.129
 Q.box(.013,1.644,-d/2,w-.011,3.275,d,plaster,M.STUCCO)
 Q.box(0,.347,-d/2,w+.027,.687,d+.043,cream,M.STUCCO)
 Q.box(0,y/2,-3.711,w,y,7.401,cream,M.STUCCO)
 Q.box(-.571,4.495,-17.411,14.049,2.424,14.162,plaster,M.STUCCO)
 Q.box(0,4.417,-d/2,w-.02,2.45,d-.129,plaster,M.STUCCO)
 missionHip(Q.sub(0,-3.712),l,w+1.228,8.841,y,1.772,1.812,4.312)
 missionHip(Q.sub(0,-14.691),min(1,l),w+1.366,21.035,5.838,1.293,3.717,3.753)
 Q.box(0,7.144,-14.51,7.659,.581,9.714,0x979588,M.METAL)
 for(let j=0;j<4;j++)Q.box(-2.312+j*1.482,7.431,-14.477,1.336,.132,8.485,0xd8d8d3,M.GLASS)
 let W=Q.sub(0,.012)
 for(let j=0;j<6;j++)churchLight(W.sub((j-2.5)*2.346,0),l,1.103,.91,3.849,true)
 rafterEnds(W,l,w+1.143,y,.654)
 for(let s of [-1,1]){
  let q=W.sub(s*w/2,-d/2,-s*pi/2)
  for(let j=0;j<10;j++)if(s<0||j>2)churchLight(q.sub((j-4.5)*2.325,0),l,1.157,1.813,3.895,true)
  if(s<0)rafterEnds(q,l,d,5.843,.55)
 }
 // Openwork clay lozenges around the clerestory's circular lights.
 for(let j=0;j<6;j++){
  let x=(j-2.5)*2.346
  W.disk(x,5.281,.018,.469,.469,sill,M.STONE,18)
  W.disk(x,5.281,.033,.377,.377,0x756a5a,M.STONE,17)
  W.disk(x,5.281,.047,.302,.302,0x494034,M.GLASS,18)
  W.ring(x,5.281,.063,.473,.473,.088,cream,M.STUCCO,24,0,TAU)
  if(!l)continue
  for(let k=-3;k<=3;k++)for(let i=-1;i<=1;i++){
   let a=x+(k+.5*i)*.289
   if(abs(a-x)<.59||k===-3&&i<0||k===3&&i>0)continue
   W.disk(a,5.273+i*.392,.043,.109,.207,0x99492f,M.TILE,4)
   W.disk(a,5.281+i*.392,.051,.078,.132,0x653524,M.TILE,4)
  }
 }
}
function porticoArches(q,l,w,sw,base,top,rad,sp=spring,depth=.913){
 arcade(q,w,base,sp,rad,top,depth,l,plaster,true)
 for(let s of [-1,1]){
  let a=q.sub(s*(w+sw)/4,-depth/2),b=(sw-w)/2
  a.box(0,top/2,0,b+.007,top,depth,plaster,M.STUCCO)
  a.box(0,(base+.643)/2,0,b+.081,base+.643,depth+.078,cream,M.STUCCO)
  a.box(0,sp-.072,0,b+.113,.136,depth+.141,light,M.STONE)
  a.box(0,sp+.026,0,b+.188,.059,depth+.21,cream,M.STONE)
  if(l)a.box(0,sp-.204,0,b+.048,.141,depth+.065,mortar,M.STONE)
 }
}
function porticoDoor(q,l,w,y){
 q.box(0,y+1.515,.076,w+.492,3.132,.161,0x70432d,M.PLANK)
 let t=2.789
 door(q.sub(0,.216,0,y-.151),0,0,w,t+.126,0x74462b,l,'',true,23,true,.393)
 for(let s of [-1,1]){
  let x=s*(w*.5+.168)
  q.box(x,y+t*.5,.174,.167,t,.223,0x593622,M.PLANK)
  q.box(x,y+t-.054,.189,.248,.139,.286,0x876045,M.PLANK)
  q.box(x,y+.158,.186,.234,.313,.253,0x593622,M.PLANK)
  if(l)for(let j=0;j<8;j++){
   q.front(s*w*.25,y+.392+j*.272,.324,w*.396,.025,bronze,M.METAL)
   if(j<3)q.front(s*w*(.129+.121*j),y+1.366,.327,.021,1.934,bronze,M.METAL)
  }
 }
 q.box(0,y+t+.137,.186,w+.729,.269,.305,0x6c432d,M.PLANK)
 q.box(0,y+t+.269,.198,w+.877,.078,.418,0x835336,M.PLANK)
}
function entranceWest(b,l){
 let Q=west(b,portX,portZ),d=4.133,w=6.962,y=5.174
 let plane=.429
 Q.box(0,2.648,-d-.564,w,5.288,1.146,plaster,M.STUCCO)
 Q.box(0,2.527,-11.825,w,5.014,14.611,plaster,M.STUCCO)
 Q.box(0,plane/2,.541,w+.251,plane,5.394,step,M.BRICKWALK)
 Q.box(0,entryGrade/2,-2.631,w+.238,entryGrade,3.164,step,M.BRICKWALK)
 stripSteps(Q.sub(0,3.213),l,w+.333,.521,.142,plane,2,step,sill)
 stripSteps(Q.sub(0,-1.116),l,w,.983,plane,entryGrade,4,step,light)
 porticoDoor(Q.sub(0,-4.112),l,1.973,entryGrade)
 let P=Q.sub(0,.011)
 for(let s of [-1,1]){
  porticoArches(P.sub(s*2.568,0),l,1.327,1.823,plane,y,.741,2.966,.861)
  let F=Q.sub(w/2*s,-2.388,-s*pi/2)
  if(s>0){
   porticoArches(F,l,2.023,3.416,plane,y,1.071,3.044,.68)
   F.box(0,.717,-.339,2.155,.482,.693,plaster,M.STUCCO)
  }else{
   F.box(0,2.543,-.232,d,5.125,.463,plaster,M.STUCCO)
   churchLight(F.sub(0,-.502,pi),l,1.122,1.849,4.041,true)
  }
  let x=s*3.054
  Q.pipe([x,1.391,.023],[x,1.981,-1.069],.025,black,M.METAL)
  Q.pipe([x,1.978,-1.069],[x,1.978,-3.509],.025,black,M.METAL)
  for(let z of [.019,-1.053,-3.375])Q.pole(x,z,z===.019?.417:1.005,.988,.021,black,M.METAL,.021,7)
 }
 porticoArches(P,l,2.641,3.318,plane,y,1.329,3.045,.86)
 Q.box(0,5.074,-2.174,w+.08,.15,4.402,cream,M.PLANK)
 lantern(Q,0,3.928,-1.461,l,.811,black)
 rafterEnds(Q,l,w+.944,y,.647)
 missionHip(Q.sub(0,-2.551),l,w+1.291,6.43,y,1.286,3.623,3.189)
 missionHip(Q.sub(0,-12.279),min(1,l),w+1.344,18.279,y,1.248,4.083,4.638)
 const plaque=Q.sub(4.82,.174)
 plaque.box(0,.867,.051,2.457,1.504,.401,0xdfd2be,M.TRAVERTINE)
 plaque.box(0,1.616,.052,2.489,.087,.442,0xece1cd,M.CONCRETE)
 sign(plaque,.915,1.448,.286,.543,.136,'661',black,'Sans',650,2)
 sign(plaque,-.091,.993,.292,2.024,.415,'Elevance',0x273555,'Sans',684,-1)
 sign(plaque,.402,.702,.292,1.137,.211,'Health',0x273555,'Sans',631,-1)
}
function bend(Q,l){
 const w=radius*2*Math.tan(archBay/2),y=5.405,stem=8.031
 const p=(i,r,h)=>Q.p(-sin(i*archBay)*r,h,cos(i*archBay)*r)
 for(let j=0;j<5;j++){
  let q=Q.sub(0,0,(j+.5)*archBay).sub(0,radius)
  if(j===0||j===4){
   q.box(0,y/2,-1.996,w+.029,y,3.977,plaster,M.STUCCO)
   churchLight(q,l,1.227)
  }else{
   let d=radius-stem
   porticoArches(q,l,j===2?2.59:2.513,w,.267,y,j===2?1.364:1.253,spring,1.055)
   let back=q.sub(0,-d+.011)
   back.box(0,2.592,-.464,2*stem*Math.tan(archBay/2)+.042,5.21,.928,plaster,M.STUCCO)
   if(j===2)porticoDoor(back,l,1.712,platform)
   else churchLight(back,l,1.174,1.201,3.769)
   if(j===2)lantern(q,0,4.213,-1.687,l,.853,black)
   // Four treads follow each chord across the openings.
   stripSteps(q.sub(0,-1.019),l,w,.967,.203,platform,4,step,light)
   q.box(0,platform/2,-1.871,w-.225,platform,1.797,step,M.BRICKWALK)
   if(j!==2){
    let x=(j===1?1:-1)*1.096
    q.pipe([x,1.33,.108],[x,1.835,-1.028],.019,black,M.METAL)
    q.pipe([x,1.831,-1.037],[x,1.831,-1.998],.02,black,M.METAL)
    for(let z of [.094,-1.034,-1.937])q.pole(x,z,z>0?.294:.853,1.009,.019,black,M.METAL)
   }
  }
  q.box(0,y-.131,-1.32,w+.382,.218,4.205,cream,M.PLANK)
  rafterEnds(q,l,w+.168,y,.654)
  missionSlope(q.sub(0,.658),l,2*(radius+.658)*Math.tan(archBay/2),y,4.883,1.765,.773,.773)
  for(let k=0;k<3;k++){
   let i=j+k/3,r=11.115,R=13.973
   Q.b.quad(p(i+1/3,R,.184),p(i,R,.184),p(i,r-.428,.184),p(i+1/3,r-.428,.184),step,M.BRICKWALK)
  }
 }
}
function archedHall(b,l){
 let y=5.405,Q=new Frame(b,arcX,arcZ),h=4.963
 bend(Q,l)
 // Straight returns on Forest and Bryant, behind the curved portico.
 let L=new Frame(b,206.787,273.253),R=west(b,189.351,256.746)
 for(let [q,w,n] of [[L,13.113,5],[R,11.273,5]]){
  q.box(0,y/2,-3.307,w,y,6.609,plaster,M.STUCCO)
  for(let j=0;j<n;j++)churchLight(q.sub(((j+.5)/n-.5)*(w-.752),0),l,1.268)
  q.box(0,.396,-.019,w,.792,.093,cream,M.STUCCO)
  rafterEnds(q,l,w+1.292,y,.661)
  let W=w+1.342
  missionSlope(q.sub(0,.662),l,W,y,4.877,1.761,.671,.671)
 }
 let T=new Frame(b,209.61,258.039)
 T.box(0,4.767,0,8.129,9.524,29.103,plaster,M.STUCCO)
 missionHip(T,min(l,1),9.339,30.392,9.524,1.677)
 T.box(-6.594,h/2,-.361,10.762,h,18.436,plaster,M.STUCCO)
 for(let j=0;j<11;j++){
  let U=T.sub(4.071,(j-5)*2.435,-pi/2)
  churchLight(U,l,1.193)
  churchLight(U,min(l,1),1.017,6.304,8.197,true)
 }
 clerestory(b,l)
}
function rampGarden(b,l){
 let R=rng(661),q=west(b,184.718,256.912)
 q.box(0,.239,0,11.061,.438,.241,0xd3c4ad,M.STONE)
 q.box(0,.315,-2.374,10.99,.52,4.472,0x69563d,M.SOIL)
 q.box(0,.417,1.932,10.863,.54,.249,sill,M.STONE)
 q.box(0,.281,1.964,10.833,.429,3.713,0x836044,M.SOIL)
 for(let i=0;i<10;i++){
  let x=(i-4.5)*1.093
  bush(q,x,.514,R.b(-1.868,-.572),.832,R.b(.832,1.289),R.pick([0x49703b,0x827434,0xa4984a]),R,min(l,1))
  tuft(q,x,.681,R.b(-2.648,-1.175),.859,R.b(.775,1.237),0x738442,R)
  bush(q,x,.501,R.b(1.523,2.914),.671,.612,0x62713b,R,min(l,1),i%3?0:0xb597bd)
  if(l)tuft(q,x,.496,1.948,.691,.873,0x929046,R)
 }
 for(let y of [.617,1.244])q.box(0,y,.139,11.117,.054,.049,black,M.METAL)
 for(let j=0;j<36;j++)q.box((j/35-.5)*11.117,.817,.127,.032,.893,.026,black,M.METAL)
 for(let j=0;j<11;j++){
  let x=201.134+j*1.011
  bush(new Frame(b),x,.132,273.823,.528,.931,0x49652b,R,min(l,1))
 }
 let Q=west(b,182.511,236.416)
 Q.box(0,.325,.703,14.873,.457,1.405,0x846447,M.SOIL)
 Q.box(0,.319,1.438,14.978,.514,.105,trim,M.STONE)
 for(let i=0;i<18;i++){
  let x=(i-8.5)*.806
  bush(Q,x,.546,.643,.606,R.b(.526,.858),0x53663c,R,min(l,1),i%4?0:0xf4f6e8)
 }
}
function rotunda(b,r,l){
 annex(b,l)
 entranceWest(b,l)
 archedHall(b,l)
 rampGarden(b,l)
}
function rotundaWalls(g){
 const W=west(null,portX,portZ),Q=new Frame(null,arcX,arcZ)
 g.rect(W,0,-11.233,6.944,14.839)
 g.rect(new Frame(null,194.833,236.937),0,0,24.813,15.206)
 g.rect(new Frame(null,189.722,236.417),0,0,17.332,14.949)
 for(let s of [-1,1]){
  g.rect(W,3.197*s,-2.028,.631,4.082)
  g.rect(W,1.475*s,-.434,.398,.962)
 }
 g.rect(W,4.866,.273,2.48,.485)
 g.rect(new Frame(null,185.206,256.897),0,0,8.132,10.991)
 g.rect(new Frame(null,206.753,258.739),0,0,12.966,30.184)
 g.rect(new Frame(null,194.882,256.841),0,0,10.781,11.15)
 g.rect(new Frame(null,206.219,273.915),0,0,11.566,1.209)
 let w=radius*2*Math.tan(archBay/2)
 for(let i=0;i<5;i++){
  let q=Q.sub(0,0,(i+.5)*archBay).sub(0,radius)
  g.rect(q,0,-5.811,w-.201,6.643)
  if(i===0||i===4)g.rect(q,0,-1.816,w,3.641)
  else for(let s of [-1,1])g.rect(q,(w-.437)*s*.5,-.536,.528,1.242)
 }
 return true
}
export function rotundaGrade(x,z){
 if(z<213.28||z>275.467||x<179.096||x>201.183)return null
 if(z>213.897&&z<224.817&&x<entrance+.021){
  if(x>=stoopX)return porch
  if(abs(z-stoopZ)<1.154&&x>reach-.119)return mix(.148,porch,clamp((x-reach+.173)/(stoopX-reach)))
 }
 if(abs(z-portZ)<3.539&&x>=180.458&&x<=188.409){
  if(x<=181.493)return mix(.143,.429,clamp((x-180.481)/.561))
  return mix(.429,entryGrade,clamp((x-portX+.031)/1.047))
 }
 if(x>189.092&&x<200.411&&z>262.131){
  let u=arcX-x,v=z-arcZ,a=atan2(u,v)
  if(a<archBay||a>4*archBay)return null
  let s=abs(a-(Math.floor(a/archBay)+.5)*archBay),r=hypot(u,v)*cos(s)
  if(r<7.611||r>13.542)return null
  return mix(.184,platform,clamp((radius+.041-r)/1.016))
 }
 return null
}
export const rotundaRow={51659:sarto,51684:rotunda}
export function rotundaBlocks(g,r){
 if(r[0]===51659)return sartoWalls(g)
 if(r[0]===51684)return rotundaWalls(g)
}

